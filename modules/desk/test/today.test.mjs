import test from 'node:test';
import assert from 'node:assert/strict';
import { dayBounds } from '../today.mjs';
import { createDesk } from '../core.mjs';
import { toolDefinitions } from '../index.mjs';

function memory() {
  let state;
  return { get: () => structuredClone(state), put: async (_key, val) => { state = structuredClone(val); } };
}

test('today bounds use local midnight even on a DST transition', () => {
  const clock = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year:'numeric', month:'2-digit', day:'2-digit' });
  assert.deepEqual(dayBounds(clock, '2026-03-08'), { from: '2026-03-08T05:00:00.000Z', to: '2026-03-09T04:00:00.000Z' });
  assert.deepEqual(dayBounds(clock, '2026-11-01'), { from: '2026-11-01T04:00:00.000Z', to: '2026-11-02T05:00:00.000Z' });
});

test('a cross-zone event links to the date used by its calendar', async () => {
  const occurrence = { id:'tokyo', title:'Tokyo late slot', timezone:'Asia/Tokyo', occurrence_start:'2026-12-03T15:30:00.000Z', occurrence_end:'2026-12-03T15:55:00.000Z' };
  const planner = { async call(_scope, action) { return { ok:true, value:action === 'calendar' ? { occurrences:[occurrence] } : { items:[] } }; } };
  const desk = createDesk({ stores:{ work:memory() }, planner, now:() => new Date('2026-12-03T08:00:00Z') });
  const { value } = await desk.call('work','today');
  assert.equal(value.today, '2026-12-03');
  assert.equal(value.sections.events.items[0].calendar_date, '2026-12-04');
});

test('today is a bounded same-space projection, keeps partial results, and does not mutate', async () => {
  const calls = [], stores = { work: memory(), personal: memory() };
  const planner = { async call(scope, action, args) {
    calls.push([scope, action, args]);
    if (action === 'calendar') return { ok: false };
    const tasks = [
      { id: 'overdue', title: 'Earlier', due_at: '2026-12-02T15:59:59.000Z', description: 'not returned' },
      ...Array.from({ length: 12 }, (_, i) => ({ id: `today-${i}`, title: `Today ${i}`, due_at: '2026-12-02T16:00:00.000Z' })),
      { id: 'tomorrow', title: 'Tomorrow', due_at: '2026-12-03T16:00:00.000Z' },
      { id: 'undated', title: 'Undated', due_at: null },
    ];
    return { ok: true, value: { items: tasks } };
  } };
  const plans = { async call(scope, action, args) {
    calls.push([scope, action, args]);
    return { ok: true, value: { today:'2026-12-03', today_scheduled:['active','paused'], today_checkins:{active:'done'}, plans:[
      { id:'active', title:'Daily', status:'active', content:'not returned' },
      { id:'paused', title:'Paused', status:'paused' },
    ] } };
  } };
  const desk = createDesk({ stores, planner, plans, now: () => new Date('2026-12-03T08:00:00Z') });
  assert.ok((await desk.call('work', 'waiting_save', { item:{ title:'Work followup', follow_up_on:'2026-12-03' }, request_id:'work' })).ok);
  assert.ok((await desk.call('personal', 'waiting_save', { item:{ title:'Different space', follow_up_on:'2026-12-01' }, request_id:'personal' })).ok);
  assert.ok((await desk.call('work', 'renewal_save', { item:{ title:'Work renewal', expires_on:'2026-12-11', cancel_by:'2026-12-01', amount:'20' }, request_id:'renewal' })).ok);
  const before = stores.work.get();
  const { ok, value } = await desk.call('work', 'today');
  assert.equal(ok, true);
  assert.deepEqual(calls, [
    ['work', 'calendar', { from:'2026-12-02T16:00:00.000Z', to:'2026-12-03T16:00:00.000Z' }],
    ['work', 'list', { kind:'tasks', status:'open' }], ['work','summary',{}],
  ]);
  assert.deepEqual(value.sections.events, { unavailable:true });
  assert.equal(value.sections.tasks.count, 13);
  assert.equal(value.sections.tasks.items.length, 12);
  assert.deepEqual(value.sections.tasks.items[0], { id:'overdue', title:'Earlier', due_at:'2026-12-02T15:59:59.000Z', overdue:true });
  assert.deepEqual(value.sections.plans.items, [{ id:'active', title:'Daily', checkin:'done' }]);
  assert.equal(value.sections.waiting.items[0].title, 'Work followup');
  assert.deepEqual(Object.keys(value.sections.subscriptions.items[0]).sort(), ['deadline','id','overdue','title']);
  assert.equal(value.sections.subscriptions.items[0].deadline, '2026-12-01');
  assert.doesNotMatch(JSON.stringify(value), /not returned|Different space/);
  const tool = toolDefinitions(desk, 'work').find(t => t.name === 'desk_work_today');
  assert.equal(tool.isConcurrencySafe(), true);
  assert.deepEqual((await tool.execute({})).value, value);
  assert.deepEqual(stores.work.get(), before);
});
