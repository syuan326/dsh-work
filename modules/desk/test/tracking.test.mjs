import test from 'node:test';
import assert from 'node:assert/strict';
import { applyTracking, trackingActions } from '../tracking.mjs';

const today = '2026-12-01';
const now = '2026-12-01T10:00:00.000Z';
const later = '2026-12-01T11:00:00.000Z';
const uuid = n => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const waiting = (title, follow_up_on, status) => ({ title, follow_up_on, status });
const renewal = (title, expires_on, options) => ({ title, expires_on, ...options });

function fixture() {
  const state = { waiting: [], renewals: [] };
  let sequence = 0;
  const run = (action, args = {}, env = {}) => applyTracking(action, args, state, { today, now, id: () => uuid(++sequence), ...env });
  return { state, run, waiting: item => run('waiting_save', { item }).item, renewal: item => run('renewal_save', { item }).item };
}

test('tracking actions and new record contracts', () => {
  assert.deepEqual(trackingActions, ['waiting_list', 'waiting_save', 'renewal_list', 'renewal_save']);
  const { state, run, waiting, renewal } = fixture();
  assert.deepEqual(run('waiting_list'), { today, items: [] });
  assert.deepEqual(run('renewal_list'), { today, items: [] });
  const row = waiting({ title: '  等报价  ', person: ' 小王 ', note: null, follow_up_on: '' });
  assert.deepEqual(row, { title: '等报价', person: '小王', note: '', follow_up_on: null, status: 'open', id: uuid(1), version: 1, created_at: now, updated_at: now, due: false });
  assert.equal(Object.hasOwn(state.waiting[0], 'due'), false);
  assert.deepEqual(renewal({ title: '月度服务', expires_on: today, amount: '0.00' }), {
    title: '月度服务', expires_on: today, cancel_by: null, amount: '0.00', auto_renew: false, note: '', status: 'active',
    id: uuid(2), version: 1, created_at: now, updated_at: now, deadline: today, days_left: 0,
  });
  assert.equal(Object.hasOwn(state.renewals[0], 'deadline'), false);
  assert.equal(Object.hasOwn(state.renewals[0], 'days_left'), false);
  assert.throws(() => run('not_supported'), { code: 'VALIDATION' });
});

test('waiting views distinguish due, future, undated and done rows without mutation', () => {
  const { state, run, waiting: save } = fixture();
  for (const item of [waiting('未定日期'), waiting('明天', '2026-12-02'), waiting('今天', today), waiting('昨晚已完成', '2026-11-30', 'done'), waiting('逾期', '2026-11-29')]) save(item);
  const before = structuredClone(state);
  const pick = args => run('waiting_list', args).items.map(x => [x.title, x.due]);
  assert.deepEqual(pick(), [['逾期', true], ['今天', true], ['明天', false], ['未定日期', false]]);
  assert.deepEqual(pick({ view: 'due' }), [['逾期', true], ['今天', true]]);
  assert.deepEqual(pick({ view: 'all' }), [['逾期', true], ['昨晚已完成', false], ['今天', true], ['明天', false], ['未定日期', false]]);
  const result = run('waiting_list').items;
  result[0].title = 'Changed';
  result.push({});
  assert.deepEqual(state, before);
});

test('renewal deadlines use the earlier date and report signed calendar days', () => {
  const { state, run, renewal: save } = fixture();
  for (const item of [
    renewal('远期', '2027-01-01'), renewal('窗口末日', '2026-12-31'),
    renewal('晚取消日', '2026-12-03', { cancel_by: '2026-12-04', auto_renew: true }),
    renewal('今天取消', '2026-12-20', { cancel_by: today, auto_renew: false }),
    renewal('逾期未取消', '2026-12-20', { cancel_by: '2026-11-30' }),
    renewal('已停用', '2026-11-29', { status: 'inactive' }),
  ]) save(item);
  const before = structuredClone(state);
  const pick = args => run('renewal_list', args).items.map(x => [x.title, x.deadline, x.days_left]);
  const upcoming = [['逾期未取消', '2026-11-30', -1], ['今天取消', today, 0], ['晚取消日', '2026-12-03', 2], ['窗口末日', '2026-12-31', 30]];
  assert.deepEqual(pick({ view: 'upcoming' }), upcoming);
  assert.deepEqual(pick({ view: 'upcoming', days: 0 }), upcoming.slice(0, 2));
  assert.deepEqual(pick(), [...upcoming, ['远期', '2027-01-01', 31]]);
  assert.deepEqual(pick({ view: 'all' }), [['已停用', '2026-11-29', -2], ...pick()]);
  assert.deepEqual(run('renewal_list', { view: 'upcoming', days: 5 }, { today: '2026-11-28' }).items.map(x => x.days_left), [2, 3, 5]);
  assert.deepEqual(state, before);
  const leap = save(renewal('Leap', '2028-03-01', { cancel_by: '2028-02-29' }));
  assert.equal(run('renewal_list', { view: 'active' }, { today: '2028-02-28' }).items.find(x => x.id === leap.id).days_left, 1);
});

test('updates require matching versions and retain identity and creation time', () => {
  const { state, run, waiting: save, renewal: renew } = fixture();
  const row = save({ title: '等报价', person: '小王', follow_up_on: today });
  const edit = { id: row.id, title: '收到报价', status: 'done' };
  const updated = run('waiting_save', { item: edit, version: 1 }, { now: later, id: () => assert.fail('update must not generate an ID') }).item;
  assert.equal(updated.id, row.id);
  assert.equal(updated.created_at, now);
  assert.equal(updated.updated_at, later);
  assert.equal(updated.version, 2);
  assert.equal(updated.follow_up_on, null);
  assert.equal(updated.person, '');
  assert.equal(updated.due, false);
  const before = structuredClone(state);
  assert.throws(() => run('waiting_save', { item: edit }), { code: 'VALIDATION' });
  assert.throws(() => run('waiting_save', { item: edit, version: 1 }), { code: 'VERSION_CONFLICT' });
  assert.throws(() => run('waiting_save', { item: { ...edit, id: uuid(88) }, version: 1 }), { code: 'NOT_FOUND' });
  assert.throws(() => run('waiting_save', { item: { title: '新建' }, version: 1 }), { code: 'VALIDATION' });
  assert.throws(() => run('waiting_save', { item: { title: '不会覆盖已有记录' } }, { id: () => row.id }), { code: 'VERSION_CONFLICT' });
  assert.deepEqual(state, before);
  const subscribed = renew(renewal('会员', '2026-12-30'));
  const changed = run('renewal_save', { item: { id: subscribed.id, title: '会员', expires_on: '2026-12-30', cancel_by: today, status: 'inactive' }, version: 1 }).item;
  assert.equal(changed.version, 2);
  assert.equal(changed.deadline, today);
  assert.deepEqual(run('renewal_list').items, []);
  assert.equal(run('renewal_list', { view: 'all' }).items[0].status, 'inactive');
});

test('input validation rejects malformed field values and does not write or allocate IDs', () => {
  const { state, run } = fixture();
  const bad = [
    ['waiting_list', { days: 3 }], ['waiting_list', { view: 'active' }], ['waiting_list', []],
    ['waiting_save', { item: { title: ' ' } }], ['waiting_save', { item: { title: 'x'.repeat(201) } }],
    ['waiting_save', { item: { title: '测试', due: true } }], ['waiting_save', { item: { title: '测试', follow_up_on: '2026-02-29' } }],
    ['waiting_save', { item: { title: '测试', person: 'x'.repeat(121) } }], ['waiting_save', { item: { title: '测试', note: 'x'.repeat(4001) } }],
    ['waiting_save', { item: { title: '测试', status: 'active' } }], ['waiting_save', { item: { title: '测试', id: null }, version: 1 }],
    ['renewal_save', { item: { title: '有效期缺失' } }], ['renewal_save', { item: renewal('格式错误', '2026-6-01') }],
    ['renewal_save', { item: renewal('自算字段', today, { deadline: today }) }],
    ['renewal_save', { item: renewal('不能推断布尔值', today, { auto_renew: 'false' }) }],
    ...[-1, 1, '-1', '1.222', '1e2', '01', '1.', '1,000', '1000000000', '1\n'].map(amount => ['renewal_save', { item: renewal('格式错误', today, { amount }) }]),
    ...[null, -1, 366, 1.5, '30'].map(days => ['renewal_list', { view: 'upcoming', days }]),
  ];
  for (const [action, args] of bad) assert.throws(() => run(action, args, { id: () => assert.fail('invalid input must not generate an ID') }), { code: 'VALIDATION' });
  assert.throws(() => run('renewal_list', {}, { today: '2026-02-30' }), { code: 'VALIDATION' });
  assert.deepEqual(state, { waiting: [], renewals: [] });
  assert.equal(run('renewal_save', { item: renewal('Valid', today, { amount: '999999999.99' }) }).item.amount, '999999999.99');
});

test('record limits are independent and allow updates at capacity', () => {
  const { state, run, waiting: save, renewal: renew } = fixture();
  const row = save({ title: '待跟进' });
  const subscribed = renew(renewal('到期', today));
  state.waiting.push(...Array.from({ length: 499 }, (_, i) => ({ ...state.waiting[0], id: uuid(1000 + i) })));
  assert.throws(() => save({ title: '超出容量' }), { code: 'CAPACITY' });
  assert.equal(run('waiting_save', { item: { id: row.id, title: '仍可更新' }, version: 1 }).item.version, 2);
  assert.equal(renew(renewal('非同类记录', today)).version, 1);
  state.renewals.push(...Array.from({ length: 498 }, (_, i) => ({ ...state.renewals[0], id: uuid(2000 + i) })));
  assert.throws(() => renew(renewal('续期也有容量限制', today)), { code: 'CAPACITY' });
  state.renewals[0].version = Number.MAX_SAFE_INTEGER;
  assert.throws(() => run('renewal_save', { item: { id: subscribed.id, title: '版本也有限', expires_on: today }, version: Number.MAX_SAFE_INTEGER }), { code: 'CAPACITY' });
  assert.equal(state.waiting.length, 500);
  assert.equal(state.renewals.length, 500);
});
