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
      { id:'active', title:'Daily', version:3, status:'active', content:'not returned' },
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
  assert.equal(value.sections.tasks.overdue, 1);
  assert.ok(value.sections.tasks.items.every(row => !row.overdue));
  assert.deepEqual(value.sections.plans.items, [{ id:'active', title:'Daily', version:3, checkin:'done' }]);
  assert.equal(value.sections.waiting.items[0].title, 'Work followup');
  assert.deepEqual(Object.keys(value.sections.subscriptions.items[0]).sort(), ['deadline','id','overdue','title']);
  assert.equal(value.sections.subscriptions.items[0].deadline, '2026-12-01');
  assert.doesNotMatch(JSON.stringify(value), /not returned|Different space/);
  const tool = toolDefinitions(desk, 'work').find(t => t.name === 'desk_work_today');
  assert.equal(tool.isConcurrencySafe(), true);
  assert.deepEqual((await tool.execute({})).value, value);
  assert.deepEqual(stores.work.get(), before);
});

test('high priority and date-only tasks survive a backlog, bounded in the local day', async () => {
  const items = Array.from({ length: 15 }, (_, i) => ({ id: `late-${i}`, due_on: '2026-12-02' }));
  items.push({ id: 'later', due_on:'2026-12-04' }, { id: 'date', due_on:'2026-12-03', version: 3 },
    { id: 'urgent', priority:'high', due_at:'2026-12-03T23:59:59+08:00', version: 8 },
    { id: 'timed', due_at:'2026-12-02T16:00:00Z' }, { id:'no-date' });
  const planner = { call: async () => ({ok:true, value:{items, occurrences:[]}}) };
  const desk = createDesk({ stores:{ personal:memory() }, planner, now:() => new Date('2026-12-02T16:00:00Z') });
  const { tasks } = (await desk.call('personal','today')).value.sections;
  assert.equal(tasks.count,18);
  assert.equal(tasks.overdue,15);
  assert.equal(tasks.items.length,12);
  assert.deepEqual(tasks.items.slice(0,3).map(row=>row.id), ['urgent','timed','date']);
  assert.equal(tasks.items[0].version,8);
  assert.equal(tasks.items[2].due_on,'2026-12-03');
});

test('subscription window includes the cancellation boundary and rejects unsupported values', async () => {
  const desk = createDesk({ stores:{ personal:memory() }, now:() => new Date('2026-12-03T08:00:00Z') });
  assert.ok((await desk.call('personal','renewal_save',{item:{title:'Dec',expires_on:'2026-12-20',cancel_by:'2026-12-10'},request_id:'add'})).ok);
  assert.equal((await desk.call('personal','today')).value.sections.subscriptions.count,1);
  assert.equal((await desk.call('personal','today',{days:3})).value.sections.subscriptions.count,0);
  assert.equal((await desk.call('personal','today',{days:0})).value.sections.subscriptions.count,0);
  assert.equal((await desk.call('personal','today',{days:-1})).error.code,'VALIDATION');
});

test('search returns titles only, never reads across scopes, tolerates partial failure and caps groups', async () => {
  const calls=[];
  const planner={async call(scope, action, {kind}) {
    calls.push(scope);
    if (kind==='events') throw new Error('private failure details');
    return {ok:true,value:{items:Array.from({length:15},(_,id)=>({id,title:`Item ${id}`,description:'SERVER private description'}))}};
  }};
  const notes={async call(scope, action, args) {
    calls.push(scope); assert.equal(args.query,'server');
    return {ok:true,value:{notes:[{id:'n',title:'Note',excerpt:'secret'}]}};
  }};
  const desk=createDesk({stores:{personal:memory(),work:memory()},planner,notes});
  await desk.call('work','waiting_save',{item:{title:'server other space'},request_id:'work'});
  await desk.call('personal','waiting_save',{item:{title:'server home'},request_id:'personal'});
  const tool=toolDefinitions(desk,'personal').find(t=>t.name==='desk_personal_search');
  assert.ok(tool.isConcurrencySafe());
  const {sections}= (await tool.execute({query:' Server '})).value;
  assert.deepEqual(calls,['personal','personal','personal']);
  assert.equal(sections.tasks.count,15); assert.equal(sections.tasks.items.length,10);
  assert.equal(sections.events.unavailable,true); assert.equal(sections.plans.unavailable,true);
  assert.deepEqual(sections.notes.items,[{id:'n',title:'Note'}]);
  assert.equal(sections.waiting.items[0].title,'server home');
  assert.doesNotMatch(JSON.stringify(sections),/secret|private|other space/);
  for(const args of [{query:' '},{query:'x'.repeat(121)},{query:'x',scope:'work'}]) assert.equal((await desk.call('personal','search',args)).error.code,'VALIDATION');
});
