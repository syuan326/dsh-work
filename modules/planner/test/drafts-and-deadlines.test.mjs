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
  const peer = { principal: { kind: 'owner' }, signal: new AbortController().signal };
  const handler = createUiHandler({ core, connection: { admit: () => ({ peer }) } });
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


const forms = runInNewContext(client.slice(client.indexOf('    const split ='),client.indexOf("    return {\n      inject:")) +
  '\n({ initialPlannerForm, mergePlannerDraft, eventInstant, eventWall, changeEventMode, taskDeadline, changeTaskMode, createDecision, taskGroupTarget, formatEventDates, noteTaskDraft });');
const zone = 'America/New_York';

test('date-only tasks use valid local dates, remain exclusive with due_at and require no timed reminders', async () => {
  const {core,stores} = setup(), tool = toolDefinition(core,'personal');
  assert.ok(tool.parameters.properties.item.properties.due_on);
  for (const fields of [{due_on:'2030-02-29'},{due_on:'2030-1-2'},{due_on:0},{due_on:'2030-01-01',due_at:'2030-01-01T12:00Z'},{due_on:'2030-01-01',reminder_minutes:[5]}]) {
    assert.equal((await tool.execute({action:'save',kind:'tasks',item:{title:'invalid',...fields}})).error.code,'VALIDATION');
  }
  const {item} = (await tool.execute({action:'save',kind:'tasks',item:{title:'floating',due_on:'2030-01-01'}})).value;
  assert.equal(item.due_at,null);
  const range = (from,to) => tool.execute({action:'list',kind:'tasks',from,to}).then(r=>r.value.total);
  assert.equal(await range('2030-01-01T00:00Z','2030-01-01T05:00Z'),0);
  assert.equal(await range('2030-01-02T04:00Z','2030-01-02T05:00Z'),1);
  assert.equal(await range('2030-01-02T05:00Z','2030-01-02T06:00Z'),0);
  assert.equal((await tool.execute({action:'status',kind:'tasks',id:item.id,version:1,status:'done'})).value.item.due_on,item.due_on);
  assert.equal((await tool.execute({action:'reminders',at:'2029-12-31T00:00Z'})).value.total,0);
  const old = (await core.call('personal','save',save({title:'old',due_at:'2030-01-01T18:00Z'}))).value.item;
  delete stores.personal.tasks.rows.get(old.id).due_on;
  const updated = (await core.call('personal','status',{kind:'tasks',id:old.id,status:'done',version:1})).value.item;
  assert.equal(updated.due_on,null); assert.equal(updated.due_at,old.due_at);
});

test('meeting import accepts a floating date while retries never overwrite previous imports', async () => {
  const {core} = setup(), id = 'meeting-' + 'e'.repeat(64), due_on = '2032-02-29';
  const first = await core.importMeetingTask('work',id,{title:'date',due_on});
  assert.equal(first.item.due_on,due_on);
  assert.deepEqual(await core.importMeetingTask('work',id,{title:'changed'}),first);
  const old = 'meeting-' + 'f'.repeat(64);
  await core.importMeetingTask('work',old,{title:'original'});
  assert.equal((await core.importMeetingTask('work',old,{title:'updated',due_on})).item.due_on,null);
});

test('floating deadlines group by calendar date and follow timed tasks on the same day', () => {
  const result = groupTaskDeadlines([{id:'day',due_on:'2030-01-01'}, {id:'next',due_on:'2030-01-02'},
    {id:'time',due_at:'2030-01-02T04:59Z'}, {id:'late',due_on:'2029-12-31'}, {id:'done',due_on:'2029-12-31',status:'done'}], zone,'2030-01-02T01:00Z');
  assert.deepEqual(plain(result.dueToday.map(x=>x.id)),['time','day']);
  assert.equal(result.later[0].id,'next'); assert.equal(result.overdue[0].id,'late'); assert.equal(result.finished[0].id,'done');
  const form = forms.initialPlannerForm('tasks',result.dueToday[1],zone);
  assert.deepEqual(plain(forms.taskDeadline({...form,due_local:'2030-01-02T09:00'},zone)),{due_on:'2030-01-01',due_at:null});
  assert.deepEqual(plain(forms.taskDeadline({...form,date_only:false,due_local:'2030-01-02T09:00'},zone)),{due_on:null,due_at:'2030-01-02T14:00:00.000Z'});
});

test('three-way merge keeps external deadline, priority, status, reminders and edits to different fields', () => {
  const item = {title:'original',description:'old',due_at:'2030-01-01T09:00Z',version:1};
  const form = {...forms.initialPlannerForm('tasks',item,zone),description:'draft'};
  const latest = {...item,due_at:'2030-01-03T09:00Z',priority:'high',status:'done',reminder_minutes:[0,15],version:2};
  const merged = forms.mergePlannerDraft('tasks',{item,form},latest,zone);
  assert.equal(merged.conflicts.length,0);
  assert.deepEqual(plain(merged.form),plain({...forms.initialPlannerForm('tasks',latest,zone),description:'draft'}));
  const conflict = {...latest,description:'external',due_at:null,due_on:'2030-01-05',reminder_minutes:[]};
  const draft = {item,form:{...form,due_at:'',due_local:'2030-01-04T09:00'}};
  const unresolved = forms.mergePlannerDraft('tasks',draft,conflict,zone,{description:'mine'});
  assert.equal(unresolved.form,null);
  assert.deepEqual(plain(unresolved.conflicts.map(c=>c.label)),['description','friendlyDue']);
  const resolved = forms.mergePlannerDraft('tasks',draft,conflict,zone,{description:'mine',friendlyDue:'theirs'});
  assert.equal(resolved.form.description,'draft');
  assert.deepEqual(plain(forms.taskDeadline(resolved.form,zone)),{due_on:'2030-01-05',due_at:null});
});

test('event editor preserves explicit folds and precision, rejects DST gaps/folds, merges end independently', () => {
  const item = {title:'event',timezone:zone,start:'2030-11-03T01:30:00.123-05:00',end:'2030-11-03T03:00:00-05:00'};
  const form = forms.initialPlannerForm('events',item,zone);
  assert.equal(forms.eventWall(form,'start'),'2030-11-03T01:30:00.123');
  assert.equal(forms.eventInstant(form,'start'),item.start);
  for (const start_local of ['2030-03-10T02:30','2030-11-03T01:30']) assert.equal(forms.eventInstant({...form,start_local},'start'),null);
  const mine = {...form,start:'',start_local:'2030-11-03T02:30'};
  const latest = {...item,end:'2030-11-03T04:00:00-05:00',repeat:{frequency:'daily',count:5}};
  const merged = forms.mergePlannerDraft('events',{item,form:mine},latest,zone).form;
  assert.equal(forms.eventInstant(merged,'start'),'2030-11-03T07:30:00.000Z');
  assert.equal(forms.eventInstant(merged,'end'),latest.end);
  assert.equal(merged.frequency,'daily'); assert.equal(merged.count,5);
  assert.equal(forms.mergePlannerDraft('events',{item,form:mine},{...latest,timezone:'Asia/Shanghai'},zone).form,null);
  const day = forms.changeEventMode(merged,true);
  assert.equal(day.start,'2030-11-03'); assert.equal(day.end,'2030-11-04');
  assert.equal(forms.eventInstant(forms.changeEventMode(day,false),'start'),'2030-11-03T14:00:00.000Z');
});


test('quick create waits for a successful zone load and never displaces an active editor', () => {
  for (const timezone of [null,'','Invalid/Zone',undefined]) assert.equal(forms.createDecision(false,false,timezone,''),'wait');
  assert.equal(forms.createDecision(false,true,zone,''),'wait');
  assert.equal(forms.createDecision(false,false,zone,'list failed'),'wait');
  assert.equal(forms.createDecision(false,false,zone,''),'open');
  assert.equal(forms.createDecision(true,false,zone,''),'blocked');
  assert.equal(forms.createDecision(true,true,null,''),'blocked');
  for (const group of ['dueToday','overdue','open']) assert.deepEqual(plain(forms.taskGroupTarget(group)),{group,query:'',status:'open'});
  assert.equal(forms.taskGroupTarget('done'),null);
});

test('mode switch uses only the visible date and merge never shows hidden values', () => {
  const item = {title:'original',due_at:'2030-01-01T01:00Z',reminder_minutes:[15]};
  const before = {...forms.initialPlannerForm('tasks',item,zone),due_on:'2020-02-01'};
  const day = forms.changeTaskMode(before,true,zone);
  assert.equal(day.due_on,'2029-12-31'); assert.equal(day.due_at,''); assert.equal(day.reminder_minutes,'');
  const precise = forms.changeTaskMode({...day,due_on:'2030-01-04'},false,zone);
  assert.equal(precise.due_local,'2030-01-04T09:00'); assert.equal(precise.due_on,'');
  assert.equal(forms.changeTaskMode({...precise,due_local:'2030-01-05T16:00'},true,zone).due_on,'2030-01-05');
  const stale = {...day,due_at:item.due_at,due_local:'2020-02-02T10:00',reminder_minutes:'15'};
  const merged = forms.mergePlannerDraft('tasks',{item,form:stale},{...item,due_at:null,due_on:'2030-01-02',reminder_minutes:[]},zone);
  assert.deepEqual(plain(merged.conflicts),[{label:'friendlyDue',mine:'2029-12-31',theirs:'2030-01-02'}]);
});

test('event date display prefers occurrence timestamps and falls back to source timestamps', () => {
  const item = {timezone:zone,start:'2030-01-01T17:00Z',end:'2030-01-01T18:00Z'};
  const occurrence = {...item,occurrence_start:'2030-01-08T17:00Z',occurrence_end:'2030-01-08T18:00Z'};
  assert.match(forms.formatEventDates(item,'en-US'),/Jan 1, 2030/);
  const text = forms.formatEventDates(occurrence,'en-US');
  assert.match(text,/Jan 8, 2030/); assert.doesNotMatch(text,/Jan 1, 2030/);
  assert.match(forms.formatEventDates({...occurrence,all_day:true},'en-US'),/Jan 8, 2030/);
});

test('note navigation pre-fills title and source only, without writing or overwriting a draft', () => {
  const note = {id:'note-42',title:'Review this',content:'never copy full content'};
  const {draft} = forms.noteTaskDraft(note,zone,[]);
  assert.equal(draft.item,null); assert.equal(draft.source_type,'note'); assert.equal(draft.source_id,note.id);
  assert.equal(draft.form.title,note.title); assert.equal(draft.form.description,'');
  assert.doesNotMatch(JSON.stringify(draft),/never copy full content/);
  assert.equal(forms.noteTaskDraft(note,zone,[draft]).error,'draftBlocked');
  assert.equal(forms.noteTaskDraft({id:'',title:'invalid'},zone,[]).error,'invalidNote');
});
