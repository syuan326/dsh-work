import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, createLedgerCore, validateState } from '../core.mjs';

const today = '2026-11-19';
const tomorrow = '2026-11-20';
const fixtureTime = '2026-11-19T15:59:59Z';
const conflict = { code: 'CONFLICT' };
const insufficient = { code: 'INSUFFICIENT_AVAILABLE' };
const badArgs = { code: 'VALIDATION_ERROR' };
const tx = (type, amount_cents, date = today) => ({ type, amount_cents, date, category: type === 'income' ? '工资' : '餐饮' });
function fixture(initial = createInitialState()) {
  let state = initial, time = fixtureTime, sequence = 0, rejectWrite = false;
  const store = { get: () => state, set: async newState => { if (rejectWrite) throw new Error('disk'); state = newState; } };
  const core = createLedgerCore({ store, now: () => new Date(time) });
  const call = (action, args) => core.call(action, args);
  const write = async (action, args) => {
    const confirmation = action === 'delete' ? { fingerprint: (await call('delete_preview', args)).fingerprint } : {};
    return call(action, { idempotency_key: `key-${++sequence}`, ...args, ...confirmation });
  };
  return {
    call, write, state: () => state, changeTime: value => { time = value; }, failWrites: value => { rejectWrite = value; },
    entry: (type, cents, date) => write('create', tx(type, cents, date)),
    goal: (title, target_cents) => write('save', { kind: 'goals', data: { title, target_cents, start_month: '2020-01' } }),
    move: (type, amount_cents, goal_id) => write('savings_move', { type, amount_cents, ...(goal_id === undefined ? {} : { goal_id }) }),
  };
}
const balance = (book_balance_cents, reserved_cents, available_cents, allocated_cents, unallocated_cents, depositable_cents = Math.max(0, available_cents)) =>
  ({ book_balance_cents, reserved_cents, available_cents, allocated_cents, unallocated_cents, depositable_cents });
const backup = records => ({ app: 'pardo-secretary-ledger', version: 2, records });
const backupEntry = (id, type, amount, day) => ({ kind: 'entries', id, data: { ...tx(type, amount, day), description: '' } });
const existing = (id, type, amount, day) => ({ id, resource: 'ledger_entries', version: 1,
  workspace_id: 'personal', created_at: fixtureTime, updated_at: fixtureTime,
  ...tx(type, amount, day), description: '' });
const preview = (env, payload) => env.call('import_preview', { payload });
const apply = async (env, payload, p = null) => env.write('import_apply', { payload, fingerprint: (p ?? await preview(env, payload)).fingerprint });

test('manual savings and goal allocations keep book balance and ordinary reports unchanged', async () => {
  const env = fixture();
  const first = await env.goal('新台式', 150), second = await env.goal('旅行', 500);
  await env.entry('income', 1000);
  const before = await env.call('summary');
  assert.deepEqual((await env.call('planning')).savings, balance(1000, 0, 1000, 0, 0));
  const deposit = { type: 'deposit', amount_cents: 400, idempotency_key: 'stable-deposit' };
  const confirmed = await env.call('savings_move', deposit);
  assert.equal(confirmed.movement.version, 1);
  assert.deepEqual(confirmed.savings, balance(1000, 400, 600, 0, 400));
  assert.deepEqual(await env.call('savings_move', deposit), confirmed);
  await assert.rejects(env.call('savings_move', { ...deposit, amount_cents: 399 }), conflict);
  await env.move('allocate', 225, first.id);  // no target cap
  await env.move('allocate', 100, second.id);
  const view = await env.call('planning');
  assert.deepEqual(view.savings, balance(1000, 400, 600, 325, 75));
  assert.deepEqual(view.goals.map(g => [g.saved_cents, g.remaining_cents, g.done]), [[225, 0, true], [100, 400, false]]);
  for (const g of view.goals) {
    assert.equal(Object.hasOwn(g, 'forecast_month'), false);
    assert.equal(Object.hasOwn(g, 'recent_monthly_surplus_cents'), false);
  }
  await assert.rejects(env.move('allocate', 76, second.id), conflict);
  await assert.rejects(env.move('withdraw', 76), conflict);
  await assert.rejects(env.move('release', 101, second.id), conflict);
  await assert.rejects(env.write('delete', { kind: 'goals', id: first.id, version: 1 }), /释放/);
  await env.move('release', 225, first.id);
  await env.write('delete', { kind: 'goals', id: first.id, version: 1 });
  await env.move('withdraw', 300);
  assert.deepEqual((await env.call('planning')).savings, balance(1000, 100, 900, 100, 0));
  assert.deepEqual(await env.call('summary'), before);
  assert.equal((await env.call('query')).total, 1);
});

test('savings movement validation, serial writes and rollback protect immutable history', async () => {
  const env = fixture();
  const goal = await env.goal('电脑', 10);
  await env.entry('income', 100);
  for (const args of [
    { type: 'deposit', amount_cents: 0 }, { type: 'withdraw', amount_cents: 0.5 },
    { type: 'withdraw', amount_cents: 1, goal_id: null }, { type: 'deposit', amount_cents: 5, date: tomorrow },
    { type: 'allocate', amount_cents: 4 }, { type: 'release', amount_cents: 4, goal_id: '!bad!' },
  ]) await assert.rejects(env.write('savings_move', args), badArgs);
  await assert.rejects(env.move('allocate', 1, 'missing'), { code: 'NOT_FOUND' });
  const jobs = await Promise.allSettled([env.move('deposit', 60), env.move('deposit', 60)]);
  assert.equal(jobs.filter(r => r.status === 'fulfilled').length, 1);
  const { movement } = jobs.find(r => r.status === 'fulfilled').value;
  assert.equal(jobs.find(r => r.status === 'rejected').reason.code, insufficient.code);
  await assert.rejects(env.write('delete', { kind: 'savings_movements', id: movement.id, version: 1 }), { code: 'NOT_FOUND' });
  await assert.rejects(env.write('save', { kind: 'savings_movements', id: movement.id, version: 1, data: { type: 'deposit', amount_cents: 1 } }), { code: 'NOT_FOUND' });
  const args = { type: 'allocate', amount_cents: 60, goal_id: goal.id, idempotency_key: 'retry-allocation' };
  env.failWrites(true);
  await assert.rejects(env.call('savings_move', args), { code: 'STORAGE_ERROR' });
  assert.equal(env.state().savings_movements.length, 1);
  assert.equal(Object.hasOwn(env.state().receipts, args.idempotency_key), false);
  env.failWrites(false);
  await env.call('savings_move', args);
  assert.equal((await env.call('planning')).goals[0].saved_cents, 60);
});

test('future postings constrain depositable without inflating today, using Shanghai midnight', async () => {
  const env = fixture();
  const income = await env.entry('income', 1000);
  await env.entry('expense', 700, tomorrow);
  await env.entry('income', 1500, '2026-11-21');
  assert.deepEqual((await env.call('planning')).savings, balance(1000, 0, 1000, 0, 0, 300));
  await assert.rejects(env.move('deposit', 301), e => e.code === insufficient.code && e.message.includes(tomorrow) && e.message.includes('¥0.01'));
  await env.move('deposit', 300);
  await assert.rejects(env.entry('expense', 1), insufficient); // sufficient today, not on future expense date
  await assert.rejects(env.entry('expense', 1, tomorrow), insufficient);
  await assert.rejects(env.write('save', { kind: 'entries', id: income.id, version: 1, data: tx('income', 1000, '2026-11-21') }), insufficient);
  await assert.rejects(env.write('delete', { kind: 'entries', id: income.id, version: 1 }), insufficient);
  env.changeTime('2026-11-19T16:00:00Z');
  assert.equal((await env.call('options')).today, tomorrow);
  assert.deepEqual((await env.call('planning')).savings, balance(300, 300, 0, 0, 300));
  env.changeTime('2026-11-20T16:00:00Z');
  assert.deepEqual((await env.call('planning')).savings, balance(1800, 300, 1500, 0, 300));
});

test('pre-existing deficits stay readable, can be repaired incrementally, and cannot worsen on any day', async () => {
  const initial = createInitialState();
  delete initial.savings_movements;
  initial.entries.push(existing('old-expense', 'expense', 200), existing('future-income', 'income', 100, tomorrow),
    existing('future-expense', 'expense', 500, '2026-11-21'), existing('later-income', 'income', 1000, '2026-11-22'));
  assert.equal(validateState(initial), initial);
  const env = fixture(initial);
  assert.deepEqual((await env.call('planning')).savings, balance(-200, 0, -200, 0, 0));
  await assert.rejects(env.move('deposit', 1), insufficient);
  await assert.rejects(env.entry('expense', 1, tomorrow), insufficient);
  await assert.rejects(env.write('save', { kind: 'entries', id: 'old-expense', version: 1, data: tx('expense', 201) }), insufficient);
  await assert.rejects(env.write('save', { kind: 'entries', id: 'future-income', version: 1, data: tx('income', 100, '2026-11-21') }), insufficient);
  await env.write('save', { kind: 'entries', id: 'old-expense', version: 1, data: tx('expense', 200) }); // no worsening
  await env.entry('income', 150);
  assert.equal((await env.call('planning')).savings.available_cents, -50);
  await env.entry('income', 100);
  assert.deepEqual((await env.call('planning')).savings, balance(50, 0, 50, 0, 0, 0));
  env.changeTime('2026-11-20T16:00:00Z');
  assert.equal((await env.call('planning')).savings.available_cents, -350);
  await env.entry('income', 375, '2026-11-21');
  await env.move('deposit', 25);
  assert.deepEqual((await env.call('planning')).savings, balance(25, 25, 0, 0, 25));
});

test('confirmed balance adjustments count in A and cannot make C negative', async () => {
  const env = fixture();
  await env.entry('income', 1000);
  await env.move('deposit', 750);
  let snapshot = await env.write('save_balance_snapshot', { date: today, actual_cents: 749, expected_version: null });
  const adjust = () => env.write('apply_balance_adjustment', { date: today, expected_version: snapshot.snapshot.version,
    expected_book_balance_cents: 1000, reason: '对账' });
  assert.deepEqual((await env.call('planning')).savings, balance(1000, 750, 250, 0, 750));
  await assert.rejects(adjust(), insufficient);
  assert.equal(env.state().balance_adjustments.length, 0);
  snapshot = await env.write('save_balance_snapshot', { date: today, actual_cents: 800, expected_version: 1 });
  await adjust();
  assert.deepEqual((await env.call('planning')).savings, balance(800, 750, 50, 0, 750));
  const summary = await env.call('summary');
  assert.equal(summary.income_cents, 1000);
  assert.equal(summary.adjustment_cents, -200);
});

test('settlement sync, editing, and undo cannot bypass the funds check', async () => {
  const env = fixture();
  await env.entry('income', 1000);
  await env.move('deposit', 800);
  const borrow = await env.write('save', { kind: 'debts', data: { title: '借入', total_cents: 300, kind: 'loan', direction: 'in' } });
  const data = (owner, cents, sync_entry = true, owner_version = 1) => ({ owner_kind: 'debts', owner_id: owner.id, amount_cents: cents, date: today, sync_entry, owner_version });
  await assert.rejects(env.write('settle', { data: data(borrow, 300) }), insufficient);
  const pending = await env.write('settle', { data: data(borrow, 300, false) });
  await assert.rejects(env.write('settle', { id: pending.settlement.id, version: 1, data: data(borrow, 300, true, 2) }), insufficient);
  assert.equal(env.state().settlements[0].sync_entry, false);
  const loan = await env.write('save', { kind: 'debts', data: { title: '借出', total_cents: 400, kind: 'loan' } });
  const returned = await env.write('settle', { data: data(loan, 400) });
  await env.entry('expense', 500);
  const payment = returned.settlement;
  await assert.rejects(env.write('delete', { kind: 'settlements', id: payment.id, version: 1 }), insufficient);
  await assert.rejects(env.write('settle', { id: payment.id, version: 1, data: data(loan, 400, false, 2) }), insufficient);
  assert.equal(env.state().settlements.length, 2);
  assert.deepEqual((await env.call('planning')).savings, balance(900, 800, 100, 0, 800));
});

test('backup roundtrips movements by ID, including released history of deleted goals', async () => {
  const source = fixture();
  await source.entry('income', 1000);
  await source.move('deposit', 500);
  const deleted = await source.goal('已删除', 100), live = await source.goal('保留', 100);
  await source.move('allocate', 100, deleted.id);
  await source.move('release', 100, deleted.id);
  await source.write('delete', { kind: 'goals', id: deleted.id, version: 1 });
  await source.move('allocate', 250, live.id);
  const payload = await source.call('export');
  assert.equal(payload.records.filter(r => r.kind === 'savings_movements').length, 4);
  const dest = fixture();
  const p = await preview(dest, payload);
  assert.equal(p.can_apply, true);
  assert.equal(p.counts.savings_movements, 4);
  await apply(dest, payload, p);
  assert.deepEqual(await dest.call('planning'), await source.call('planning'));
  assert.equal((await preview(dest, payload)).unchanged, payload.records.length);
  await apply(dest, payload);
  assert.equal(dest.state().savings_movements.length, 4);
  const conflictBackup = structuredClone(payload);
  conflictBackup.records.find(r => r.data.type === 'deposit').data.amount_cents = 501;
  assert.equal((await preview(dest, conflictBackup)).can_apply, false);
  await assert.rejects(apply(dest, conflictBackup), conflict);
  assert.equal(dest.state().savings_movements[0].amount_cents, 500);
});

test('import validates net savings allocation, projected availability, and current state at apply', async () => {
  const env = fixture();
  const goal = await env.goal('目标', 50);
  await env.entry('income', 100);
  await env.move('deposit', 25);
  const row = (id, type, amount_cents, goal_id) => ({ kind: 'savings_movements', id, data: { type, amount_cents, ...(goal_id ? { goal_id } : {}) } });
  await assert.rejects(preview(env, backup([row('too-much', 'allocate', 26, goal.id)])), /超过已储蓄/);
  await assert.rejects(preview(env, backup([row('negative-goal', 'release', 1, goal.id)])), /不能为负/);
  await assert.rejects(preview(env, backup([row('orphan', 'allocate', 1, 'missing')])), /目标不存在/);
  await assert.rejects(preview(env, backup([{ ...row('edited', 'deposit', 1), version: 2 }])), badArgs);
  const payload = backup([backupEntry('future-withdrawal', 'expense', 70, tomorrow)]);
  const p = await preview(env, payload);
  assert.equal(p.can_apply, true);
  await env.move('deposit', 10);
  const after = await preview(env, payload);
  assert.equal(after.can_apply, false);
  assert.match(after.conflicts[0].reason, /活动可用金额不足/);
  assert.equal(after.conflicts[0].code, insufficient.code);
  await assert.rejects(apply(env, payload, p), insufficient);
  assert.equal(env.state().entries.length, 1);
  const funded = backup([backupEntry('dated-income', 'income', 5, tomorrow), ...payload.records]);
  assert.equal((await preview(env, funded)).can_apply, true); // final net of all rows, not import order
  await apply(env, funded);
  assert.deepEqual((await env.call('planning')).savings, balance(100, 35, 65, 0, 35, 0));
});
