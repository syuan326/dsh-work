import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { createToolDefinitions, toCents } from '../tools.mjs';
import { apply as registerPlanning } from '../planning-tools.mjs';
import { createUiHandler } from '../ui-api.mjs';
import { createLedgerCore, createInitialState } from '../core.mjs';

const peer = { id: 'browser', principal: { kind: 'owner' }, signal: new AbortController().signal };
async function request(handler, payload, override = {}) {
  const req = Readable.from([Buffer.from(JSON.stringify(payload))]);
  req.method = 'POST';
  req.headers = { 'content-type': 'application/json', 'x-dsh-ledger-ui': '1' };
  Object.assign(req, override);
  let status, value;
  const res = { writeHead(code) { status = code; }, end(body) { value = JSON.parse(body); } };
  await handler(req, res);
  return { status, value };
}
const connection = { browserPeer: peer, admit: () => ({ peer }) };

test('amount conversion accepts ordinary decimals and rejects ambiguous/unsafe inputs', () => {
  for (const [raw, expected] of [['36.50',3650], ['100',10000], ['0.01',1], ['0002.1',210]]) assert.equal(toCents(raw), expected);
  for (const raw of ['0','-2','1.001','1e2','Infinity','NaN','1,000','9007199254740991',36.5]) assert.throws(() => toCents(raw));
});

test('basic ledger tools exclude planning and share operations with the UI', async () => {
  const calls = [];
  const call = async (action, args) => { calls.push({ action, args }); return { action, args }; };
  const tools = createToolDefinitions(call);
  assert.deepEqual(tools.map(t => t.name), ['ledger_options','ledger_query','ledger_summary','create_ledger_entry']);
  const create = tools.find(t => t.name === 'create_ledger_entry');
  const args = { type: 'expense', category: '餐饮', amount: '36.50', description: '午餐', idempotency_key: 'lunch-1' };
  const result = await create.execute(args, { signal: new AbortController().signal });
  assert.equal(result.args.amount_cents, 3650);
  assert.equal(result.args.idempotency_key, 'lunch-1');
  const handler = createUiHandler({ connection, call });
  const response = await request(handler, { action: 'create', args: { ...result.args } });
  assert.equal(response.status, 200);
  assert.deepEqual(calls[0], calls[1]);
  await assert.rejects(create.execute({ ...args, action: 'delete' }), /未知/);
  await assert.rejects(create.execute({ ...args, amount: '0.001' }), /金额/);
  await assert.rejects(tools[1].execute({ limit: 1000 }), /100/);
  await assert.rejects(create.execute({ type: 'expense' }), /缺少/);
});

test('HTTP rejects unauthenticated/missing-principal/CSRF requests without invoking core', async () => {
  let invoked = false;
  const call = () => { invoked = true; };
  const payload = { action: 'delete', args: {} };
  let handler = createUiHandler({ connection: { ...connection, admit: () => ({ rejection: 401 }) }, call });
  assert.equal((await request(handler, payload)).status, 401);
  handler = createUiHandler({ connection: { ...connection, admit: () => ({ peer: { id: 'api' } }) }, call });
  assert.equal((await request(handler, payload)).status, 403);
  handler = createUiHandler({ connection, call });
  assert.equal((await request(handler, payload, { headers: { 'content-type': 'application/json' } })).status, 403);
  assert.equal((await request(handler, payload, { method: 'GET' })).status, 403);
  assert.equal((await request(handler, { action: 'unknown' })).status, 400);
  assert.equal(invoked, false);
});

test('LLM writes persist across reopening and UI reads exactly the same ledger', async () => {
  let durable = createInitialState();
  const store = { get: () => structuredClone(durable), set: async value => { durable = structuredClone(value); } };
  const now = () => new Date('2026-11-19T04:00:00Z');
  const first = createLedgerCore({ store, now });
  const tools = createToolDefinitions((action, args) => first.call(action, args));
  const write = tools.find(t => t.name === 'create_ledger_entry');
  await write.execute({ type: 'income', category: '工资', amount: '40', date: '2026-10-31', idempotency_key: 'opening-credit' });
  const args = { type: 'expense', category: '餐饮', amount: '36.50', description: '午餐', idempotency_key: 'user-lunch-1' };
  const created = await write.execute(args);
  assert.equal(created.amount_cents, 3650);
  assert.equal(created.date, '2026-11-19');
  assert.equal((await write.execute(args)).id, created.id);
  const reopened = createLedgerCore({ store, now });
  const handler = createUiHandler({ connection, call: (action, data) => reopened.call(action, data) });
  const queried = await request(handler, { action: 'query', args: { start: '2026-11-01', end: '2026-11-30' } });
  assert.equal(queried.value.value.total, 1);
  assert.equal(queried.value.value.items[0].id, created.id);
  const summarized = await request(handler, { action: 'summary', args: {} });
  assert.equal(summarized.value.value.expense_cents, 3650);
  await assert.rejects(write.execute({ ...args, category: '不存在', idempotency_key: 'bad-class' }), /分类/);
  const uiFailure = await request(handler, { action: 'create', args: { type: 'expense', category: '不存在', amount_cents: 3650, idempotency_key: 'bad-class-ui' } });
  assert.equal(uiFailure.value.ok, false);
  assert.match(uiFailure.value.error.message, /分类/);
  assert.equal((await reopened.call('query', { type: 'expense' })).total, 1);
});

test('HTTP failures remain explicit and version conflicts return 409', async () => {
  const handler = createUiHandler({ connection, call: () => { throw Object.assign(new Error('版本已变化'), { code: 'CONFLICT' }); } });
  const response = await request(handler, { action: 'save', args: {} });
  assert.equal(response.status, 409);
  assert.equal(response.value.ok, false);
  assert.equal(response.value.error.message, '版本已变化');
});

test('savings writes require an admitted owner and AI cannot bypass the activity funds guard', async () => {
  let durable = createInitialState();
  const store = { get: () => durable, set: async value => { durable = value; } };
  const core = createLedgerCore({ store, now: () => new Date('2026-11-19T04:00:00Z') });
  const call = (action, args) => core.call(action, args);
  const deposit = { action: 'savings_move', args: { type: 'deposit', amount_cents: 250, idempotency_key: 'deposit' } };
  const invalid = createUiHandler({ connection: { ...connection, admit: () => ({ rejection: 401 }) }, call });
  assert.equal((await request(invalid, deposit)).status, 401);
  const forbidden = createUiHandler({ connection: { ...connection, admit: () => ({ peer: { id: 'api' } }) }, call });
  assert.equal((await request(forbidden, deposit)).status, 403);
  const handler = createUiHandler({ connection, call });
  assert.equal((await request(handler, deposit, { headers: { 'content-type': 'application/json' } })).status, 403);
  assert.equal(durable.savings_movements.length, 0);
  const tools = createToolDefinitions(call);
  const ai = tools.find(t => t.name === 'create_ledger_entry');
  const scoped = new Map();
  registerPlanning({ personalLedger: core, effect: fn => fn(), agentPresets: { composedPreset: ctx => ctx.id },
    tools: { register: tool => scoped.set(tool.name, tool) } });
  const planning = scoped.get('ledger_planning');
  assert.ok(!tools.some(t => t.name.includes('savings')));
  await ai.execute({ type: 'income', category: '工资', amount: '3.00', idempotency_key: 'income' });
  assert.equal((await request(handler, deposit)).status, 200);
  assert.equal((await planning.execute({}, { agent: { ctx: { id: 'personal-mode' } } })).savings.available_cents, 50);
  const expense = { type: 'expense', category: '餐饮', amount: '1.00', idempotency_key: 'overspending' };
  await assert.rejects(ai.execute(expense), { code: 'INSUFFICIENT_AVAILABLE' });
  const { amount: _, ...args } = expense;
  const failure = await request(handler, { action: 'create', args: { ...args, amount_cents: 100 } });
  assert.equal(failure.status, 409);
  assert.equal(failure.value.error.code, 'INSUFFICIENT_AVAILABLE');
  assert.equal(durable.entries.length, 1);
  assert.equal(durable.savings_movements.length, 1);
});


test('HTTP deletion requires a fresh preview, including the current balance', async () => {
  let state = createInitialState();
  const core = createLedgerCore({ store: { get: () => state, set: async next => { state = next; } }, now: () => new Date('2026-11-19T02:00:00Z') });
  const handler = createUiHandler({ connection, call: (action, args) => core.call(action, args) });
  const income = key => core.call('create', { type: 'income', category: '工资', amount_cents: 800, idempotency_key: key });
  const row = await income('first');
  const args = { kind: 'entries', id: row.id, version: row.version };
  const preview = async () => (await request(handler, { action: 'delete_preview', args })).value.value;
  const remove = fingerprint => request(handler, { action: 'delete', args: { ...args, fingerprint, idempotency_key: 'delete' } });
  const impact = await preview();
  assert.equal(impact.target.id, row.id);
  assert.equal((await remove()).status, 409);
  await income('second');
  assert.equal((await remove(impact.fingerprint)).status, 409);
  assert.equal(state.entries.length, 2);
  assert.equal((await remove((await preview()).fingerprint)).status, 200);
  assert.equal(state.entries.length, 1);
});


test('HTTP distinguishes newly funded goals and settlement-linked transactions from stale versions', async () => {
  let state = createInitialState();
  const core = createLedgerCore({ store: { get: () => state, set: async next => { state = next; } }, now: () => new Date('2026-11-19T02:00:00Z') });
  const handler = createUiHandler({ connection, call: (action, args) => core.call(action, args) });
  let i = 0;
  const write = (action, args) => core.call(action, { ...args, idempotency_key: `intent-${++i}` });
  await write('create', { type: 'income', category: '工资', amount_cents: 500 });
  const goal = await write('save', { kind: 'goals', data: { title: '旅行', start_month: '2026-01', target_cents: 500 } });
  const target = { kind: 'goals', id: goal.id, version: goal.version };
  const { fingerprint } = await core.call('delete_preview', target);
  await write('savings_move', { type: 'deposit', amount_cents: 100 });
  await write('savings_move', { type: 'allocate', goal_id: goal.id, amount_cents: 100 });
  const blocked = await request(handler, { action: 'delete', args: { ...target, fingerprint, idempotency_key: 'funded' } });
  assert.equal(blocked.status, 409);
  assert.equal(blocked.value.error.reason, 'FUNDED_GOAL');
  const debt = await write('save', { kind: 'debts', data: { title: '电脑', total_cents: 100, periods: 1 } });
  await write('settle', { data: { owner_kind: 'debts', owner_id: debt.id, owner_version: debt.version, date: '2026-11-01', amount_cents: 100 } });
  const linked = state.entries.find(row => row.settlement_id);
  const denied = await request(handler, { action: 'delete_preview', args: { kind: 'entries', id: linked.id, version: linked.version } });
  assert.equal(denied.status, 409);
  assert.equal(denied.value.error.reason, 'LINKED_ENTRY');
  const stale = await request(handler, { action: 'delete_preview', args: { ...target, version: 999 } });
  assert.equal(stale.status, 409);
  assert.equal(stale.value.error.reason, undefined);
});
