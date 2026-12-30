import test from 'node:test';
import assert from 'node:assert/strict';
import { createLedgerCore, createInitialState } from '../core.mjs';
import { createToolDefinitions } from '../tools.mjs';
import { apply as registerBudget } from '../budget-tools.mjs';
import { readFileSync } from 'node:fs';

function fixture() {
  let state = createInitialState();
  const core = createLedgerCore({ store: { get: () => state, set: value => { state = value; } } });
  const tools = [];
  registerBudget({ personalLedger: core, effect: fn => fn(), agentPresets: { composedPreset: ctx => ctx.id },
    tools: { register: tool => tools.push(tool) } });
  return Object.fromEntries(tools.map(t => [t.name, args => t.execute(args, { agent: { ctx: { id: 'personal-mode' } } })]));
}
const month = '2026-12';
const input = { month, amounts: { 餐饮: '20.01', 交通: '10' }, idempotency_key: 'new' };
test('monthly patch, receipt replay, stale versions and deletion preserve transactions', async () => {
  const t = fixture();
  await t.create_ledger_entry({ type: 'income', category: '工资', date: '2026-12-01', amount: '100', idempotency_key: 'income' });
  const b = await t.create_ledger_budget(input);
  assert.deepEqual(await t.create_ledger_budget(input), b);
  await assert.rejects(t.create_ledger_budget({ ...input, idempotency_key: 'duplicate' }), /已有预算/);
  const target = { month, id: b.id, version: b.version };
  const patch = { ...target, amounts: { 交通: '0', 购物: '1.5' }, idempotency_key: 'patch' };
  const updated = await t.update_ledger_budget(patch);
  assert.deepEqual(await t.update_ledger_budget(patch), updated);
  assert.deepEqual(updated.amounts, { 餐饮: 2001, 交通: 0, 购物: 150 });
  const summary = () => t.ledger_summary({ start: '2026-12-01', end: '2026-12-31' });
  assert.equal((await summary()).budgets[0].total_cents, 2151);
  await assert.rejects(t.delete_ledger_budget({ ...target, idempotency_key: 'stale' }), /更新/);
  const del = { ...target, version: updated.version, idempotency_key: 'delete' };
  await assert.rejects(t.delete_ledger_budget({ ...del, month: '2026-11' }), /月份/);
  assert.deepEqual(await t.delete_ledger_budget(del), { deleted: b.id, month });
  assert.equal((await t.delete_ledger_budget(del)).deleted, b.id);
  assert.deepEqual((await summary()).budgets, []);
  assert.equal((await summary()).income_cents, 10000);
});
test('invalid input cannot write', async () => {
  const t = fixture();
  for (const amounts of [{}, [], null, { 工资: '1' }, { 交通: '-1' }, { 交通: '1.001' }, { 交通: 0 }]) {
    await assert.rejects(t.create_ledger_budget({ ...input, amounts }));
  }
  await assert.rejects(t.create_ledger_budget({ ...input, month: '2026-13' }));
  await assert.rejects(t.create_ledger_budget({ ...input, kind: 'entries' }));
  await t.create_ledger_budget(input);
});
test('all budget actions are exclusive writes', () => {
  const tools = createToolDefinitions(() => {}, { budgetOnly: true });
  assert.equal(tools.length, 3);
  assert.ok(tools.every(t => !t.isConcurrencySafe()));
});

test('only personal-mode mounts basic and budget tools; missing or wrong preset fails closed', async () => {
  const patch = readFileSync(new URL('../../../cordis.patch.yml', import.meta.url), 'utf8');
  const mounts = patch.split(/^    - id: /m).filter(row => row.includes('@syuan326/dsh-personal-workspace/budget-tools'));
  assert.equal(mounts.length, 1);
  assert.match(mounts[0], /^preset-personal-mode\n/);
  const tools = [];
  registerBudget({ effect: fn => fn(), agentPresets: { composedPreset: ctx => ctx.id },
    tools: { register: tool => tools.push(tool) } });
  assert.equal(tools.length, 7);
  for (const tool of tools) {
    for (const id of ['standard', 'work-mode', 'chat', 'minimal', 'ptc', 'cordis', 'custom', undefined]) {
      await assert.rejects(tool.execute({}, { agent: { ctx: { id } } }), /无权/);
    }
    await assert.rejects(tool.execute({}), /无权/);
  }
  assert.deepEqual(tools.map(t => t.name).filter(n => n.endsWith('_ledger_budget')).sort(),
    ['create_ledger_budget', 'delete_ledger_budget', 'update_ledger_budget']);
});
