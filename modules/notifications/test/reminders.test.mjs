import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bellKeyForReminder,
  createReminderSync,
  formatReminderNotification,
} from '../core.mjs';

function memoryState(initial = { version: 1, entries: [] }) {
  let current = structuredClone(initial);
  return {
    async load() {
      return structuredClone(current);
    },
    async save(value) {
      current = structuredClone(value);
    },
    dump() {
      return structuredClone(current);
    },
  };
}

function fakeBell() {
  const items = new Map();
  const calls = [];
  return {
    calls,
    items,
    async upsert(input) {
      calls.push(['upsert', structuredClone(input)]);
      const existing = items.get(input.key);
      const item = existing
        ? { ...existing, ...input }
        : { ...input, status: Date.parse(input.deliverAt) > Date.now() ? 'snoozed' : 'unread' };
      items.set(input.key, item);
      return item;
    },
    async removeByKey(key, opts) {
      calls.push(['removeByKey', key, structuredClone(opts)]);
      if (items.has(key)) {
        items.delete(key);
        return { removedCount: 1 };
      }
      return { removedCount: 0 };
    },
  };
}

function fakePlanner(remindersByScope) {
  const calls = [];
  return {
    calls,
    async call(scope, action, args) {
      calls.push([scope, action, args]);
      if (action !== 'reminders') return { ok: false, error: { code: 'VALIDATION' } };
      const data = remindersByScope[scope];
      if (data instanceof Error) throw data;
      const from = Date.parse(args.at);
      const items = (typeof data === 'function' ? data(args) : data || []).filter((item) => {
        const runAt = Date.parse(item.run_at);
        return runAt >= from && runAt < from + 7 * 86_400_000;
      });
      return { ok: true, value: { items: structuredClone(items) } };
    },
  };
}

const NOW = Date.parse('2026-12-23T10:00:00+08:00');
const reminder = (overrides = {}) => ({
  id: 'task-1:2026-12-23T11:00:00.000Z:15',
  kind: 'tasks',
  owner_id: 'task-1',
  title: '交报告',
  run_at: '2026-12-23T02:45:00.000Z',
  start: '2026-12-23T03:00:00.000Z',
  offset_minutes: 15,
  ...overrides,
});

test('planner reminders are scheduled into the bell once with stable keys', async () => {
  const planner = fakePlanner({
    personal: [reminder()],
    work: [
      reminder({
        id: 'event-1:2026-12-24T01:00:00.000Z:0',
        kind: 'events',
        owner_id: 'event-1',
        title: '周会',
        run_at: '2026-12-24T01:00:00.000Z',
        start: '2026-12-24T01:00:00.000Z',
        offset_minutes: 0,
      }),
    ],
  });
  const bell = fakeBell();
  const state = memoryState();
  const sync = createReminderSync({ planner, bell, state, timezone: 'Asia/Shanghai', now: () => NOW });

  const result = await sync.syncOnce(NOW);
  assert.equal(result.upcoming, 2);
  assert.equal(bell.calls.filter(([name]) => name === 'upsert').length, 2);

  const personalKey = bellKeyForReminder('personal', reminder().id);
  const payload = bell.calls[0][1];
  assert.equal(payload.key, personalKey);
  assert.equal(payload.source, 'personal-workspace');
  assert.equal(payload.deliverAt, '2026-12-23T02:45:00.000Z');
  assert.equal(payload.title, '待办提醒：交报告');
  assert.match(payload.body, /个人空间/);
  assert.match(payload.body, /2026-12-23 11:00/);
  assert.match(payload.body, /提前 15 分钟提醒/);

  // Same source state: no duplicate pushes.
  const again = await sync.syncOnce(NOW + 1_000);
  assert.equal(again.changed, false);
  assert.equal(bell.calls.filter(([name]) => name === 'upsert').length, 2);
  assert.equal(state.dump().entries.length, 2);
});

test('title edits update the existing keyed notification, deletions withdraw only pending items', async () => {
  let current = [reminder()];
  const planner = fakePlanner({ personal: () => current, work: [] });
  const bell = fakeBell();
  const state = memoryState();
  const sync = createReminderSync({ planner, bell, state, now: () => NOW });

  await sync.syncOnce(NOW);
  const key = bellKeyForReminder('personal', reminder().id);

  current = [reminder({ title: '交最终报告' })];
  await sync.syncOnce(NOW + 1_000);
  const upserts = bell.calls.filter(([name]) => name === 'upsert');
  assert.equal(upserts.length, 2);
  assert.equal(upserts[1][1].title, '待办提醒：交最终报告');
  assert.equal(bell.items.get(key).title, '待办提醒：交最终报告');

  // Source disappears while still in the future -> pending bell item removed.
  current = [];
  await sync.syncOnce(NOW + 2_000);
  const removals = bell.calls.filter(([name]) => name === 'removeByKey');
  assert.equal(removals.length, 1);
  assert.deepEqual(removals[0].slice(1), [key, { onlyPending: true }]);
  assert.equal(bell.items.has(key), false);
  assert.equal(state.dump().entries.length, 0);
});

test('deleted bell items stay deleted, and delivered notifications are kept when the reminder ages out', async () => {
  let current = [reminder()];
  const planner = fakePlanner({ personal: () => current, work: [] });
  const bell = fakeBell();
  const state = memoryState();
  const sync = createReminderSync({ planner, bell, state, now: () => NOW });

  await sync.syncOnce(NOW);
  const key = bellKeyForReminder('personal', reminder().id);
  // User deletes the future bell item by hand.
  bell.items.delete(key);
  await sync.syncOnce(NOW + 1_000);
  assert.equal(bell.items.has(key), false, 'tracked reminder must not be recreated after user deletion');
  assert.equal(bell.calls.filter(([name]) => name === 'upsert').length, 1);

  // Time advances past the reminder run time; it leaves the planner's future
  // window after the lookback grace period.
  const afterRun = NOW + 50 * 60_000;
  bell.items.set(key, { key, status: 'unread' });
  await sync.syncOnce(afterRun);
  assert.equal(state.dump().entries.length, 0);
  assert.equal(bell.items.has(key), true);
  assert.equal(bell.calls.filter(([name]) => name === 'removeByKey').length, 0);
});

test('a failed planner scan keeps existing tracking and bell history', async () => {
  let current = [reminder()];
  const planner = fakePlanner({ personal: () => current, work: [] });
  const bell = fakeBell();
  const state = memoryState();
  const sync = createReminderSync({ planner, bell, state, now: () => NOW });
  await sync.syncOnce(NOW);

  const failing = fakePlanner({ personal: new Error('storage busy'), work: [] });
  const sync2 = createReminderSync({ planner: failing, bell, state, now: () => NOW });
  await sync2.syncOnce(NOW + 1_000);
  assert.equal(state.dump().entries.length, 1);
  assert.equal(bell.calls.filter(([name]) => name === 'removeByKey').length, 0);
});

test('notification formatting uses the workspace timezone and lead wording', () => {
  const event = {
    id: 'e1:start:60',
    kind: 'events',
    title: '晨会',
    run_at: '2026-12-23T00:00:00.000Z',
    start: '2026-12-23T01:00:00.000Z',
    offset_minutes: 60,
  };
  const payload = formatReminderNotification(event, { scope: 'work', timezone: 'Asia/Shanghai' });
  assert.equal(payload.title, '日程提醒：晨会');
  assert.match(payload.body, /工作空间/);
  assert.match(payload.body, /2026-12-23 09:00/);
  assert.match(payload.body, /提前 1 小时提醒/);
  assert.equal(payload.key, 'workspace:planner:work:e1:start:60');
});
