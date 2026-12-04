import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createPlannerCore } from '../core.mjs';
import { toolDefinition } from '../tools.mjs';
import { createUiHandler } from '../ui-api.mjs';

function memoryTable() {
  const rows = new Map();
  return { rows, get: key => structuredClone(rows.get(key)), entries: () => rows.entries(), put: async (key, value) => rows.set(key, structuredClone(value)), delete: async key => rows.delete(key) };
}
function setup() {
  const stores = Object.fromEntries(['personal', 'work'].map(scope => [scope, { tasks:memoryTable(), events:memoryTable(), receipts:memoryTable() }]));
  const open = () => createPlannerCore({ stores, timezone: 'America/New_York' });
  return { stores, open, core:open() };
}
const save = (item, key, version) => ({ kind:'tasks', item, request_id:key, ...(version !== undefined ? {version} : {}) });

test('save survives committing with a lost response across reopen and cannot create another task', async () => {
  const { stores, open, core } = setup(), tasks = stores.work.tasks;
  const put = tasks.put;
  tasks.put = async (...args) => { await put(...args); throw Error('lost response after commit'); };
  const args = save({ title:'private original' }, 'one-browser-save');
  assert.equal((await core.call('work','save',args)).error.code,'INTERNAL');
  tasks.put = put;
  const reopened = open(), retry = await reopened.call('work','save',args);
  assert.equal(retry.value.replayed,true);
  const { id } = retry.value.item;
  assert.equal(tasks.rows.size,1);
  assert.equal(Object.hasOwn(retry.value.item,'_planner_save_receipt'),false);
  assert.equal((await reopened.call('work','get',{ kind:'tasks', id })).value.item.id,id);
  assert.equal((await reopened.call('personal','get',{ kind:'tasks', id })).error.code,'NOT_FOUND');
  assert.equal((await reopened.call('work','save',save({title:'different'},args.request_id))).error.code,'IDEMPOTENCY_CONFLICT');
  assert.equal((await reopened.call('personal','save',args)).ok,true);
});

test('rollback before commit safely reapplies reservation; later edits and deletion never replay stale content', async () => {
  const { stores, core, open } = setup(), tasks = stores.work.tasks;
  const put = tasks.put;
  tasks.put = async () => { throw Error('failed before commit'); };
  const create = save({ title:'old content' }, 'first');
  assert.equal((await core.call('work','save',create)).error.code,'INTERNAL');
  assert.equal(tasks.rows.size,0);
  tasks.put = put;
  const afterRestart = open();
  const { id } = (await afterRestart.call('work','save',create)).value.item;
  const update = save({ id, title:'new content' }, 'update', 1);
  assert.equal((await afterRestart.call('work','save',update)).value.item.version,2);
  assert.deepEqual((await afterRestart.call('work','save',create)).value,{ item:null, saved:{id,version:1}, replayed:true });
  assert.equal((await afterRestart.call('work','delete',{ kind:'tasks',id,version:2 })).ok,true);
  assert.deepEqual((await open().call('work','save',update)).value,{ item:null, saved:{id,version:2}, replayed:true });
  assert.equal(tasks.rows.size,0);
  assert.doesNotMatch(JSON.stringify([...stores.work.receipts.rows.values()]),/old content|new content/);
});

test('desk source deduplication and old unkeyed tools remain compatible after a keyed edit', async () => {
  const { core } = setup(), id = 'meeting-' + 'a'.repeat(64);
  const { item } = await core.importMeetingTask('work', id, { title:'created by desk' });
  const input = save({ ...item, title:'edited' }, 'edit-meeting', item.version);
  const tool = toolDefinition(core,'work');
  const saved = await tool.execute({action:'save',...input});
  assert.equal(saved.value.item.source_id,id);
  assert.equal(saved.value.item.source_type,'workspace-meeting');
  assert.deepEqual(await core.importMeetingTask('work',id,{title:'do not duplicate'}),{item:saved.value.item});
  assert.equal((await tool.execute({action:'status',kind:'tasks',id,version:2,status:'done'})).value.item.status,'done');
  assert.equal((await tool.execute({action:'list',kind:'tasks',query:'edited',status:'done'})).value.timezone,'America/New_York');
  assert.equal((await tool.execute({action:'list',kind:'tasks',query:'edited',status:'open'})).value.total,0);
  assert.equal((await tool.execute({action:'save',kind:'tasks',item:{ title:'old caller' }})).ok,true);
});

test('HTTP precise link and retry share the same scoped core', async () => {
  const { core } = setup();
  const handler = createUiHandler({core,connection:{browserPeer:'ui',admit:()=>({peer:'ui'})}});
  async function call(scope, action, data) {
    const req = (async function* () { yield Buffer.from(JSON.stringify(data)); })();
    Object.assign(req, { method:'POST', url:`/api/split-planner/${scope}/${action}`, headers:{'x-dsh-planner-ui':'1','content-type':'application/json'} });
    const res={status:0,data:null,writeHead(status){this.status=status;},end(body){this.data=JSON.parse(body);}};
    await handler(req,res); return res;
  }
  const write = save({ title:'only work' }, 'http-save');
  const a = await call('work','save',write), b = await call('work','save',write);
  assert.equal(b.status,200); assert.deepEqual(a.data.value.item,b.data.value.item);
  const id = a.data.value.item.id;
  assert.equal((await call('work','get',{kind:'tasks',id})).data.value.item.id,id);
  assert.equal((await call('personal','get',{kind:'tasks',id})).data.error.code,'NOT_FOUND');
});

const client = readFileSync(new URL('../client.js',import.meta.url),'utf8');
const excerpt = client.slice(client.indexOf('    function formatDay('),client.indexOf("    return {\n      inject:"));
const { createPlannerDraftStore, groupTaskDeadlines, dueInstant } = runInNewContext(excerpt + '\n({ createPlannerDraftStore, groupTaskDeadlines, dueInstant });');
const plain = value => JSON.parse(JSON.stringify(value));

test('drafts and original pending args recover by space, kind and object; browser-storage failures preserve tab memory', () => {
  const map = new Map(); let blocked = false;
  const storage = { get length(){return map.size;}, key:i=>[...map.keys()][i], getItem:key=>map.get(key), setItem:(key,value)=>map.set(key,value), removeItem:key=>map.delete(key) };
  const open = () => createPlannerDraftStore(() => { if (blocked) throw Error('unavailable'); return storage; });
  let store = open();
  const original = { item:{id:'shared',version:2}, form:{title:'unsaved editor'}, pending:{kind:'tasks',version:2,request_id:'stable',item:{id:'shared',title:'pending payload'}}, updated:1 };
  assert.equal(store.save('work','tasks',original),true);
  store.save('work','tasks',{ item:null, form:{title:'other editor'},updated:2 });
  store.save('work','tasks',{ item:{id:'different'}, form:{title:'other record'},updated:3 });
  store.save('personal','tasks',{ item:{id:'shared'},form:{title:'personal'},updated:4 });
  store.save('work','events',{ item:{id:'shared'},form:{title:'event'},updated:5 });
  store = open();
  assert.deepEqual(plain(store.list('work','tasks').map(x=>x.form.title)),['other record','other editor','unsaved editor']);
  assert.deepEqual(plain(store.list('work','tasks').find(x=>x.item?.id==='shared').pending),original.pending);
  assert.equal(store.list('personal','tasks')[0].form.title,'personal');
  assert.equal(store.list('work','events')[0].form.title,'event');
  blocked = true;
  assert.equal(store.save('work','tasks',original),false);
  assert.equal(store.list('work','tasks')[0].pending.request_id,'stable');
  assert.equal(store.clear('work','tasks','shared'),false);
  blocked = false;
  assert.ok(!store.list('work','tasks').some(x=>x.item?.id==='shared'));
});

test('deadline grouping respects configured midnight boundaries and leaves completed tasks separate', () => {
  const date = '2030-01-02T02:00:00Z'; // Jan 1 at 9pm in New York.
  const groups = groupTaskDeadlines([
    {id:'late',due_at:'2030-01-02T04:59:00Z'}, {id:'early',due_at:'2030-01-01T05:00:00Z'},
    {id:'previous',due_at:'2030-01-01T04:59:00Z'}, {id:'upcoming',due_at:'2030-01-02T05:00:00Z'},
    {id:'none',due_at:null}, {id:'done',status:'done',due_at:'2030-01-01T04:59:00Z'},
  ],'America/New_York',date);
  assert.deepEqual(plain(Object.fromEntries(Object.entries(groups).map(([key,rows])=>[key,rows.map(row=>row.id)]))),{
    overdue:['previous'],dueToday:['early','late'],later:['upcoming'],noDueDate:['none'],finished:['done'],
  });
  assert.equal(dueInstant('2030-01-01T00:30','America/New_York'),'2030-01-01T05:30:00.000Z');
  assert.equal(dueInstant('2030-03-10T02:30','America/New_York'),null);
  assert.equal(dueInstant('2030-11-03T01:30','America/New_York'),null);
});
