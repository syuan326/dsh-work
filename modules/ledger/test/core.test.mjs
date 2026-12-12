import test from 'node:test';
import assert from 'node:assert/strict';
import { createLedgerCore,createInitialState,validateState } from '../core.mjs';
function setup(initial = createInitialState()) { let state = initial, reject = false, clock = '2026-11-19T02:00:00Z'; const store = { get: () => state, set: async s => { if (reject) throw new Error('disk failed'); state = s; } }; return { core: createLedgerCore({ store, now: () => new Date(clock) }), get: () => state, fail: v => reject = v, setClock: v => clock = v }; }
test('stored documents must already contain schema defaults',async()=>{const {core,get}=setup();await core.call('save',{kind:'debts',data:{title:'分期',total_cents:100,periods:3},idempotency_key:'debt'});const damaged=structuredClone(get());delete damaged.debts[0].kind;delete damaged.debts[0].direction;assert.throws(()=>validateState(damaged),{code:'VALIDATION_ERROR'});const damagedOptions=createInitialState();delete damagedOptions.options.budget_alerts;assert.throws(()=>validateState(damagedOptions),{code:'VALIDATION_ERROR'});});
test('global report overflow is rejected before committing the offending entry',async()=>{const {core}=setup();const payload={app:'pardo-secretary-ledger',version:2,records:Array.from({length:90},(_,i)=>({kind:'entries',id:`safe${i}`,data:entry(100_000_000_000_000)}))};const p=await core.call('import_preview',{payload});await core.call('import_apply',{payload,fingerprint:p.fingerprint,idempotency_key:'safe-import'});await assert.rejects(core.call('create',{...entry(100_000_000_000_000),date:'2026-12-01',idempotency_key:'overflow-entry'}),{code:'AMOUNT_OVERFLOW'});assert.equal((await core.call('query')).total,90);assert.equal((await core.call('summary',{start:'2026-11-01',end:'2026-11-30'})).income_cents,9_000_000_000_000_000);});
const entry=(amount=100)=>({type:'income',category:'工资',description:'入账',date:'2026-11-19',amount_cents:amount});
const expense=(amount=100)=>({...entry(amount),type:'expense',category:'餐饮',description:'午饭'});
test('budget totals cannot persist a state whose summary overflows', async () => {
  const { core, get } = setup();
  const amounts = Object.fromEntries(Array.from({ length: 91 }, (_, i) => [`分类${i}`, 100_000_000_000_000]));
  await assert.rejects(core.call('save', { kind: 'budgets', data: { month: '2026-11', amounts }, idempotency_key: 'oversized-budget' }), { code: 'AMOUNT_OVERFLOW' });
  assert.equal(get().budgets.length, 0);
  assert.equal((await core.call('summary')).budgets.length, 0);
});
test('initial validation and timezone options',async()=>{const {core}=setup();assert.equal(validateState(createInitialState()).schema_version,1);assert.equal((await core.call('options')).today,'2026-11-19');});
test('create exact cents, idempotent replay and key conflict',async()=>{const {core}=setup();const args={...entry(3650),idempotency_key:'entry1'};const first=await core.call('create',args);assert.equal(first.amount_cents,3650);assert.equal(first.origin,'ai');assert.deepEqual(await core.call('create',args),first);await assert.rejects(core.call('create',{...args,amount_cents:1}),{code:'CONFLICT'});assert.equal((await core.call('query')).total,1);});
test('mutation is durable before acknowledgment and failed write does not leak',async()=>{const env=setup();env.fail(true);await assert.rejects(env.core.call('create',{...entry(),idempotency_key:'fail'}),/disk failed/);assert.equal(env.get().entries.length,0);assert.equal((await env.core.call('query')).total,0);env.fail(false);await env.core.call('create',{...entry(),idempotency_key:'fail'});assert.equal(env.get().entries.length,1);});
test('serial updates have optimistic version conflicts',async()=>{const {core}=setup();const r=await core.call('create',{...entry(),idempotency_key:'new'});const results=await Promise.allSettled(['a','b'].map(key=>core.call('save',{kind:'entries',id:r.id,version:1,data:entry(200),idempotency_key:key})));assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.equal(results.find(r=>r.status==='rejected').reason.code,'CONFLICT');});
test('validation rejects fractional cents, unknown field and impossible date',async()=>{const {core}=setup();for(const d of [{...entry(),amount_cents:1.5},{...entry(),bad:true},{...entry(),date:'2026-02-30'}])await assert.rejects(core.call('create',{...d,idempotency_key:'bad'}),{code:'VALIDATION_ERROR'});});
test('summary empty buckets, carry and full-month budget usage',async()=>{const {core}=setup();await core.call('create',{...entry(1000),type:'income',category:'工资',date:'2026-10-30',idempotency_key:'carry'});await core.call('create',{...expense(150),idempotency_key:'expense'});await core.call('save',{kind:'budgets',data:{month:'2026-11',amounts:{餐饮:1000}},idempotency_key:'budget'});const summary=await core.call('summary',{start:'2026-11-01',end:'2026-11-10'});assert.equal(summary.count,0);assert.equal(summary.daily.length,10);assert.equal(summary.series[0].cumulative_cents,1000);assert.equal(summary.budgets[0].spent_cents,150);assert.equal(summary.budgets[0].daily_cents,77);});
test('installment settlement exact final remainder, version, deletion behavior',async()=>{const {core}=setup();await core.call('create',{...entry(100),idempotency_key:'fund-payments'});let debt=await core.call('save',{kind:'debts',data:{title:'电脑',total_cents:100,periods:3},idempotency_key:'debt'});const pay=async(amount,key)=>{const r=await core.call('settle',{data:{owner_kind:'debts',owner_id:debt.id,owner_version:debt.version,amount_cents:amount,date:'2026-11-19'},idempotency_key:key});debt.version=r.owner_version;return r;};await assert.rejects(pay(34,'wrong'),/本期应还/);await pay(33,'p1');await pay(33,'p2');const last=await pay(34,'p3');assert.equal((await core.call('planning')).debts[0].done,true);assert.equal((await core.call('query')).expense_cents,100);await confirmedDelete(core,'settlements',last.settlement,'undo');assert.equal((await core.call('planning')).debts[0].remaining_cents,34);const refreshed=(await core.call('planning')).debts[0];await confirmedDelete(core,'debts',refreshed,'delete-debt');const expenses=await core.call('query',{type:'expense'});assert.equal(expenses.total,2);assert.equal(expenses.items[0].settlement_id,undefined);});
test('loan out receipt syncs income and linked entries cannot be edited',async()=>{const {core}=setup();const d=await core.call('save',{kind:'debts',data:{title:'借出',kind:'loan',direction:'out',total_cents:100},idempotency_key:'loan'});await core.call('settle',{data:{owner_kind:'debts',owner_id:d.id,owner_version:1,amount_cents:50,date:'2026-11-19'},idempotency_key:'pay'});const r=(await core.call('query')).items[0];assert.equal(r.type,'income');await assert.rejects(core.call('delete',{kind:'entries',id:r.id,version:r.version,idempotency_key:'blocked'}),{code:'CONFLICT'});});
test('roundtrip v2 import skips identical rows and rejects dangling links',async()=>{const a=setup();await a.core.call('create',{...entry(),idempotency_key:'a'});const payload=await a.core.call('export');const b=setup();const preview=await b.core.call('import_preview',{payload});assert.equal(preview.new,1);await b.core.call('import_apply',{payload,fingerprint:preview.fingerprint,idempotency_key:'imp'});assert.equal((await b.core.call('import_preview',{payload})).unchanged,1);const bad=structuredClone(payload);bad.records[0].data.settlement_id='missing';await assert.rejects(setup().core.call('import_preview',{payload:bad}));});
test('historic removed classification retained on unchanged edit',async()=>{const {core}=setup();await core.call('create',{...entry(200),idempotency_key:'fund-edit'});const r=await core.call('create',{...expense(),idempotency_key:'e'});const o=await core.call('options');await core.call('save_options',{data:{income_categories:o.income_categories,expense_categories:['其他'],budget_alerts:false},version:1,idempotency_key:'opts'});await core.call('save',{kind:'entries',id:r.id,version:1,data:expense(200),idempotency_key:'edit'});await assert.rejects(core.call('create',{...expense(),idempotency_key:'new'}),/分类/);});
test('prototype-named idempotency keys are own durable receipts',async()=>{const {core,get}=setup();for(const key of ['constructor','toString','__proto__']){const args={...entry(),idempotency_key:key};const a=await core.call('create',args);assert.deepEqual(await core.call('create',args),a);assert.equal(Object.hasOwn(get().receipts,key),true);}assert.equal((await core.call('query')).total,3);});
test('persisted receipts require safe JSON result and valid fingerprint',()=>{for(const receipt of [{fingerprint:'bad',result:{}},{fingerprint:'a'.repeat(64)},{fingerprint:'a'.repeat(64),result:Infinity},{fingerprint:'a'.repeat(64),result:undefined}]){const s=createInitialState();s.receipts.x=receipt;assert.throws(()=>validateState(s),{code:'VALIDATION_ERROR'});}const compatible=createInitialState();delete compatible.options_initialized;assert.equal(validateState(compatible),compatible);});
test('import conflicts are previewed and applied atomically without overwriting',async()=>{const {core}=setup();const saved=await core.call('create',{...entry(),idempotency_key:'existing'});const payload=await core.call('export');payload.records[0].data.amount_cents=999;payload.records.push({kind:'entries',id:'newImport',data:entry(10)});const preview=await core.call('import_preview',{payload});assert.equal(preview.can_apply,false);await assert.rejects(core.call('import_apply',{payload,fingerprint:preview.fingerprint,idempotency_key:'conflict-import'}),{code:'CONFLICT'});const q=await core.call('query');assert.equal(q.total,1);assert.equal(q.items[0].amount_cents,saved.amount_cents);});
test('v2 import preserves previously configured options even on empty ledger',async()=>{const {core}=setup();await core.call('save_options',{data:{income_categories:['自定义收入'],expense_categories:['自定义支出'],budget_alerts:false},version:1,idempotency_key:'configure'});const payload={app:'pardo-secretary-ledger',version:2,options:{income_categories:['工资'],expense_categories:['其他'],budget_alerts:true},records:[]};await core.call('import_apply',{payload,fingerprint:(await core.call('import_preview',{payload})).fingerprint,idempotency_key:'import-empty'});assert.deepEqual((await core.call('options')).income_categories,['自定义收入']);});
test('failed settlement commit preserves both owner and associated entry',async()=>{const env=setup();const d=await env.core.call('save',{kind:'debts',data:{title:'分期',kind:'loan',direction:'out',total_cents:100,periods:2},idempotency_key:'owner'});env.fail(true);await assert.rejects(env.core.call('settle',{data:{owner_kind:'debts',owner_id:d.id,owner_version:1,amount_cents:50,date:'2026-11-19'},idempotency_key:'payment'}),{code:'STORAGE_ERROR'});assert.equal(env.get().debts[0].version,1);assert.equal(env.get().settlements.length,0);assert.equal(env.get().entries.length,0);});
test('sum over JS safe integer range fails instead of silently rounding',async()=>{const {core}=setup();const payload={app:'pardo-secretary-ledger',version:2,records:Array.from({length:91},(_,i)=>({kind:'entries',id:`x${i}`,data:entry(100_000_000_000_000)}))};await assert.rejects(core.call('import_preview',{payload}),{code:'AMOUNT_OVERFLOW'});});

async function confirmedDelete(core, kind, row, idempotency_key) {
  const args = { kind, id: row.id, version: row.version };
  const { fingerprint } = await core.call('delete_preview', args);
  return core.call('delete', { ...args, fingerprint, idempotency_key });
}

test('deletion preview counts linked records, keeps detached entries, and rejects stale or unconfirmed deletes', async () => {
  const { core, get } = setup();
  const owner = await core.call('save', { kind: 'reimbursements', data: { title: '车费', date: '2026-11-19', total_cents: 500 }, idempotency_key: 'owner' });
  const payment = async (version, sync_entry) => core.call('settle', { data: { owner_kind: 'reimbursements', owner_id: owner.id, owner_version: version, amount_cents: 100, date: '2026-11-19', sync_entry }, idempotency_key: `settle-${version}` });
  const { settlement } = await payment(1, true);
  const target = { kind: 'settlements', id: settlement.id, version: 1 };
  const before = structuredClone(get());
  const preview = await core.call('delete_preview', target);
  assert.deepEqual(get(), before);
  assert.deepEqual([preview.settlements_deleted, preview.entries_deleted, preview.entries_retained, preview.balance_before_cents, preview.balance_after_cents, preview.all_dates_delta_cents], [1, 1, 0, 100, 0, -100]);
  await assert.rejects(core.call('delete', { ...target, idempotency_key: 'missing' }), { code: 'CONFLICT' });
  await payment(2, false);
  await assert.rejects(core.call('delete', { ...target, fingerprint: preview.fingerprint, idempotency_key: 'old' }), { code: 'CONFLICT' });
  const args = { kind: 'reimbursements', id: owner.id, version: 3 };
  const impact = await core.call('delete_preview', args);
  assert.deepEqual([impact.settlements_deleted, impact.entries_deleted, impact.entries_retained, impact.balance_after_cents, impact.all_dates_delta_cents], [2, 0, 1, 100, 0]);
  const request = { ...args, fingerprint: impact.fingerprint, idempotency_key: 'remove' };
  const result = await core.call('delete', request);
  assert.deepEqual(await core.call('delete', request), result);
  assert.equal(get().settlements.length, 0);
  assert.equal(get().entries.length, 1);
  assert.equal(get().entries[0].settlement_id, undefined);
});

test('future transaction deletion separates current balance from all dates and expires across midnight', async () => {
  const { core, setClock } = setup();
  const row = await core.call('create', { ...entry(1200), date: '2026-11-20', idempotency_key: 'future' });
  const target = { kind: 'entries', id: row.id, version: row.version };
  const impact = await core.call('delete_preview', target);
  assert.deepEqual([impact.entries_deleted, impact.balance_before_cents, impact.balance_after_cents, impact.all_dates_delta_cents], [1, 0, 0, -1200]);
  setClock('2026-11-19T16:00:00Z');
  await assert.rejects(core.call('delete', { ...target, fingerprint: impact.fingerprint, idempotency_key: 'old' }), { code: 'CONFLICT' });
  assert.equal((await core.call('delete_preview', target)).balance_before_cents, 1200);
});
