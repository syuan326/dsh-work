import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { apply } from '../planning-tools.mjs';
import { createLedgerCore, createInitialState } from '../core.mjs';
import { createToolDefinitions } from '../tools.mjs';

const date = '2026-12-01';
const ref = ({ id, version }) => ({ id, version });
function fixture() {
  let state = createInitialState();
  const core = createLedgerCore({ store: { get: () => state, set: s => { state = s; } }, now: () => new Date('2026-12-02T00:00Z') });
  const tools = {}, gates = {};
  apply({ personalLedger: core, effect: fn => fn(), agentPresets: { composedPreset: ctx => ctx.id },
    tools: { register(tool) {
      gates[tool.name] = tool.execute;
      tools[tool.name] = args => tool.execute(args, { agent: { ctx: { id: 'personal-mode' } } });
      assert.equal(tool.parameters.additionalProperties, false);
      assert.equal(tool.isConcurrencySafe(), ['ledger_planning', 'preview_ledger_plan_delete'].includes(tool.name));
    } } });
  return { core, tools, gates };
}
test('all planning tools including query are personal-only', async () => {
  const { gates } = fixture();
  const patch = readFileSync(new URL('../../../cordis.patch.yml', import.meta.url), 'utf8');
  const rows = patch.split(/^    - id: /m).filter(row => row.includes('@syuan326/dsh-personal-workspace/planning-tools'));
  assert.equal(rows.length, 1);
  assert.match(rows[0], /^preset-personal-mode\n/);
  assert.equal(Object.keys(gates).length, 8);
  for (const tool of createToolDefinitions(() => {})) assert.ok(!Object.hasOwn(gates, tool.name));
  for (const execute of Object.values(gates)) {
    for (const id of ['work-mode', 'standard', 'chat', 'minimal', 'ptc', 'cordis', 'other', undefined]) {
      await assert.rejects(execute({}, { agent: { ctx: { id } } }), /无权/);
    }
    await assert.rejects(execute({}), /无权/);
    await assert.rejects(execute({}, { agent: { ctx: { get id() { throw Error(); } } } }), /无权/);
  }
});
test('goal patch, replay, reserve limits and funded goal protection', async () => {
  const { core, tools: t } = fixture();
  await core.call('create', { type: 'income', category: '工资', date, amount_cents: 10000, idempotency_key: 'seed' });
  const g = await t.save_ledger_goal({ title: '旅行', amount: '90', note: '保留', deadline: date, idempotency_key: 'g' });
  const patch = { ...ref(g), deadline: null, amount: '99.01', idempotency_key: 'patch' };
  const updated = await t.save_ledger_goal(patch);
  assert.equal(updated.note, '保留');
  assert.equal(updated.target_cents, 9901);
  assert.equal(updated.deadline, null);
  assert.deepEqual(await t.save_ledger_goal(patch), updated);
  await assert.rejects(t.save_ledger_goal({ ...patch, idempotency_key: 'stale' }), /更新/);
  const move = (type, amount, key = type) => t.move_ledger_savings({ type, amount, idempotency_key: key,
    ...(['allocate', 'release'].includes(type) ? { goal_id: g.id } : {}) });
  await move('deposit', '70');
  await move('allocate', '60');
  assert.equal((await t.ledger_planning({})).goals[0].saved_cents, 6000);
  await assert.rejects(move('withdraw', '11', 'tooMuch'), /不足/);
  const target = { ...ref(updated), kind: 'goals' };
  await assert.rejects(t.preview_ledger_plan_delete(target), /释放/);
  await move('release', '60');
  await move('withdraw', '70');
  const { fingerprint } = await t.preview_ledger_plan_delete(target);
  await t.delete_ledger_plan({ ...target, fingerprint, idempotency_key: 'del' });
  assert.deepEqual((await t.ledger_planning({})).goals, []);
});
test('settlement edit, preview fingerprint, reversal and parent deletion', async () => {
  const { core, tools: t } = fixture();
  const r = await t.save_ledger_reimbursement({ title: '报销', amount: '20', date, idempotency_key: 'r' });
  const input = { owner_kind: 'reimbursements', owner_id: r.id, owner_version: r.version, amount: '10', date, sync_entry: true, category: '其他收入', idempotency_key: 's' };
  const s = await t.save_ledger_settlement(input);
  const edit = { ...input, ...ref(s.settlement), owner_version: s.owner_version, amount: '12', idempotency_key: 'edit' };
  const edited = await t.save_ledger_settlement(edit);
  assert.equal((await core.call('query')).income_cents, 1200);
  const target = { kind: 'settlements', ...ref(edited.settlement) };
  const p = await t.preview_ledger_plan_delete(target);
  assert.equal(p.entries_deleted, 1);
  await assert.rejects(t.delete_ledger_plan({ ...target, fingerprint: 'wrong', idempotency_key: 'bad' }), /预览/);
  await t.delete_ledger_plan({ ...target, fingerprint: p.fingerprint, idempotency_key: 'undo' });
  assert.equal((await core.call('query')).total, 0);
  const owner = (await t.ledger_planning({})).reimbursements[0];
  const paid = await t.save_ledger_settlement({ ...input, owner_version: owner.version, idempotency_key: 'again' });
  const parent = { kind: 'reimbursements', id: r.id, version: paid.owner_version };
  const preview = await t.preview_ledger_plan_delete(parent);
  assert.equal(preview.entries_retained, 1);
  await t.delete_ledger_plan({ ...parent, fingerprint: preview.fingerprint, idempotency_key: 'remove' });
  assert.equal((await core.call('query')).income_cents, 1000);
  assert.deepEqual((await t.ledger_planning({})).settlements, []);
});
test('debt directions, installment amounts and restricted resources', async () => {
  const { tools: t } = fixture();
  const base = { title: '账单', amount: '10', idempotency_key: 'd' };
  await assert.rejects(t.save_ledger_debt({ ...base, kind: 'loan' }));
  const loan = await t.save_ledger_debt({ ...base, kind: 'loan', direction: 'in' });
  assert.equal((await t.save_ledger_debt({ ...ref(loan), closed: true, idempotency_key: 'close' })).closed, true);
  const d = await t.save_ledger_debt({ ...base, kind: 'installment', periods: 3, idempotency_key: 'i' });
  const input = { owner_kind: 'debts', owner_id: d.id, owner_version: d.version, date, sync_entry: false, idempotency_key: 'pay' };
  await assert.rejects(t.save_ledger_settlement({ ...input, amount: '3' }), /分期/);
  await t.save_ledger_settlement({ ...input, amount: '3.33' });
  assert.equal((await t.ledger_planning({})).debts[1].remaining_cents, 667);
  await assert.rejects(t.delete_ledger_plan({ ...ref(d), kind: 'entries', fingerprint: 'x', idempotency_key: 'bad' }), /entries|goals/);
  await assert.rejects(t.save_ledger_goal({ ...base, kind: 'entries' }));
});
