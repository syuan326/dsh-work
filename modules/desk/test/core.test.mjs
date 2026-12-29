import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { createDesk } from '../core.mjs';
import { createMeetingModels } from '../meeting-models.mjs';
import { normalizeExtracted } from '../meeting.mjs';
import { createUiHandler, meetingExtractor } from '../io.mjs';
import { createPlannerCore } from '../../planner/core.mjs';
import { createNotesCore } from '../../notes/core.mjs';

const lines = ['确认只做季度版。','小林负责复核合同，2026年12月8日截止。','等小吴回邮件，2026-12-04 再问。','客户还未确认材料。'];
const defaultModel = {provider:'default',model:'baseline'}, alternate = {provider:'alternate',model:'larger'};
const args = { title:'报价复盘', source:lines.join('\n'), consent:true };
const extraction = { items:[
  { kind:'decision', title:'只做季度版', evidence:lines[0] },
  { kind:'task', title:'复核合同', evidence:lines[1], person:'小林', due_on:'2026-12-08' },
  { kind:'waiting', title:'等邮件回复', evidence:lines[2], person:'小吴', due_on:'2026-12-04' },
  { kind:'question', title:'材料待确认', evidence:lines[3] },
] };
function table() {
  const records = new Map();
  return { get:k=>structuredClone(records.get(k)), entries:()=>records.entries(), async put(k,v){ records.set(k,structuredClone(v)); } };
}
function setup() {
  const stores={work:table(),personal:table()}, noteStores={work:table(),personal:table()};
  const planner=createPlannerCore({stores:{work:{tasks:table()},personal:{tasks:table()}}});
  const notes=createNotesCore({stores:noteStores});
  let seq=0, selectedDefault=defaultModel;
  const requests=[];
  const models=createMeetingModels({agentDefaultModel:{currentSelection:()=>selectedDefault},llm:{
    listProviders:()=>[{id:'default',name:'Default provider'},{id:'alternate',name:'Alternate provider'},{id:'offline'}],
    async listModels(provider){
      if(provider==='offline') throw new Error('internal details');
      return [{id:provider==='default'?'baseline':'larger',name:'Display model',secret:'do not expose'}];
    },
  }});
  const make=({ addTask, ...overrides }={})=>createDesk({stores,
    models, extract:async({selection})=>{requests.push(selection);return extraction;}, id:()=>`id-${++seq}`, now:()=>new Date('2026-12-03T18:12:00Z'),
    saveNote:(scope,request_id,item)=>notes.call(scope,'save',{request_id,item}),
    addTask:addTask||((...a)=>planner.importMeetingTask(...a)), ...overrides,
  });
  return { stores,planner,notes,make, requests, setDefault:value=>{selectedDefault=value;}, count:()=>requests.length };
}
const code = (envelope,expected)=>assert.equal(envelope.error?.code,expected,JSON.stringify(envelope));
const call = async (desk,scope,action,args,options)=>{
  const result=await desk.call(scope,action,args,options);
  assert.equal(result.ok,true,JSON.stringify(result));
  return result.value;
};

test('extraction verifies verbatim evidence, and leaves unsupported people and dates empty',()=>{
  const candidates = [...extraction.items, {kind:'task',title:'伪造',evidence:'无此原文'}, {kind:'task',title:'材料确认',evidence:lines[3],person:'臆造的人',due_on:'2026-12-01'}];
  const result=normalizeExtracted({items:candidates},args.source,()=> 'id');
  assert.equal(result.rejected,1);
  assert.equal(result.items[1].person,'小林');
  assert.equal(result.items[1].due_on,'2026-12-08');
  assert.equal(result.items.at(-1).person,null);
  assert.equal(result.items.at(-1).due_on,null);
  assert.equal(result.items.some(x=>x.title==='伪造'),false);
});

test('a preview requires consent, is scoped, does not persist the whole source, and is reused after restart',async()=>{
  const f=setup(), desk=f.make();
  const withSecrets={...args,source:args.source+'\n另有无关细节：仅存在于原文。'};
  code(await desk.call('work','meeting_preview',{...withSecrets,consent:false}),'CONSENT_REQUIRED');
  assert.equal(f.count(),0);
  const [a,b]=await Promise.all([call(desk,'work','meeting_preview',withSecrets),call(desk,'work','meeting_preview',withSecrets)]);
  assert.deepEqual(a,b);
  assert.equal(f.count(),1);
  assert.doesNotMatch(JSON.stringify(f.stores.work.get('current')),/仅存在于原文/);
  code(await desk.call('personal','meeting_get',{id:a.id}),'NOT_FOUND');
  assert.deepEqual((await call(desk,'personal','meeting_list')).items,[]);
  assert.deepEqual((await f.planner.call('work','list',{kind:'tasks'})).value.items,[]);
  await desk.close();
  const restarted=f.make();
  assert.deepEqual(await call(restarted,'work','meeting_preview',{...withSecrets,title:'另一个标题'}),{...a,reused:true});
  assert.equal(f.count(),1);
  assert.equal((await call(restarted,'work','waiting_list')).today,'2026-12-04');
});

test('only confirmed selected items are written; retry and new key cannot duplicate them', async()=>{
  const f=setup(),desk=f.make(), preview=await call(desk,'work','meeting_preview',args);
  const selected=preview.items.slice(0,3).map(x=>x.id);
  const apply={id:preview.id,selected_ids:selected,request_id:'original'};
  code(await desk.call('work','meeting_apply',apply),'CONSENT_REQUIRED');
  code(await desk.call('work','meeting_apply',{...apply,selected_ids:['another']},{confirmed:true}),'VALIDATION');
  const result=await call(desk,'work','meeting_apply',apply,{confirmed:true});
  assert.equal(result.applied.length,3);
  const reopened = await call(f.make(),'work','meeting_get',{id:preview.id});
  assert.equal(reopened.applied,true);
  assert.deepEqual(reopened.results,result.applied);
  assert.deepEqual(await call(desk,'work','meeting_apply',{...apply,selected_ids:[...selected].reverse(),request_id:'new-key'},{confirmed:true}),result);
  code(await desk.call('work','meeting_apply',{...apply,selected_ids:[preview.items[3].id]},{confirmed:true}),'SELECTION_LOCKED');
  const archived=(await f.notes.call('work','list',{tag:'meeting-minutes'})).value.notes;
  assert.equal(archived.length,1);
  const note=(await f.notes.call('work','get',{id:archived[0].id})).value;
  assert.match(note.content,/确认只做季度版/);
  assert.doesNotMatch(note.content,/客户还未确认材料/);
  const tasks=(await f.planner.call('work','list',{kind:'tasks'})).value.items;
  assert.equal(tasks.length,1);
  assert.equal(tasks[0].due_at,null);
  assert.equal(tasks[0].due_on,'2026-12-08');
  assert.match(tasks[0].description,/原文日期：2026-12-08/);
  assert.equal((await call(desk,'work','waiting_list',{view:'due'})).items[0].person,'小吴');
  assert.deepEqual((await call(desk,'personal','waiting_list')).items,[]);
});

test('interrupted task admission resumes the same selection without duplicating cross-domain writes',async()=>{
  const f=setup(), desk=f.make({addTask:async(...input)=>{
    await f.planner.importMeetingTask(...input);
    throw new Error('simulated late storage failure');
  }});
  const preview=await call(desk,'work','meeting_preview',args), selected=preview.items.map(x=>x.id);
  const apply={id:preview.id,selected_ids:selected,request_id:'fault'};
  code(await desk.call('work','meeting_apply',apply,{confirmed:true}),'APPLY_INCOMPLETE');
  await desk.close();
  const restarted=f.make(), recovered=await call(restarted,'work','meeting_get',{id:preview.id});
  assert.deepEqual(recovered.locked_ids,selected);
  assert.equal(recovered.applied,false);
  code(await restarted.call('work','meeting_apply',{...apply,selected_ids:selected.slice(0,2)},{confirmed:true}),'SELECTION_LOCKED');
  await call(restarted,'work','meeting_apply',apply,{confirmed:true});
  assert.equal((await f.planner.call('work','list',{kind:'tasks'})).value.total,1);
  assert.equal((await f.notes.call('work','list')).value.notes.length,1);
  assert.equal((await call(restarted,'work','waiting_list')).items.length,1);
});

test('tracking requests are idempotent by scope and persist the earlier cancellation date',async()=>{
  const f=setup(), desk=f.make();
  const save={item:{title:'订阅',expires_on:'2026-12-30',cancel_by:'2026-12-05',amount:'12.05'},request_id:'renewal'};
  const first=await call(desk,'personal','renewal_save',save);
  assert.equal(first.item.deadline,'2026-12-05');
  assert.deepEqual(await call(f.make(),'personal','renewal_save',save),first);
  code(await desk.call('personal','renewal_save',{...save,item:{...save.item,amount:'22.00'}}),'IDEMPOTENCY_CONFLICT');
  assert.equal((await call(desk,'personal','renewal_list',{view:'upcoming',days:1})).items[0].days_left,1);
  assert.deepEqual((await call(desk,'work','renewal_list')).items,[]);
});

async function ui({ path='work/waiting_list', input={}, header='1', admit=true }={},desk) {
  const peer = { principal: { kind: 'owner' }, signal: new AbortController().signal };
  const req=Object.assign(Readable.from([Buffer.from(JSON.stringify(input))]),{url:`/api/workspace-desk/${path}`,method:'POST',headers:{'content-type':'application/json','x-dsh-desk-ui':header}});
  const output={};
  await createUiHandler({desk,connection:{browserPeer:peer,admit:()=>({peer:admit?peer:{}})}})(req,{writeHead:(status,headers)=>Object.assign(output,{status,headers}),end:raw=>{output.body=JSON.parse(raw);}});
  return output;
}
test('owner-only HTTP route authorizes confirmed selection and fences invalid peers',async()=>{
  const f=setup(),desk=f.make();
  assert.equal((await ui({admit:false},desk)).status,403);
  assert.equal((await ui({header:'0'},desk)).status,403);
  const preview=(await ui({path:'work/meeting_preview',input:args},desk)).body.value;
  const apply={id:preview.id,selected_ids:[preview.items[0].id],request_id:'browser'};
  assert.equal((await ui({path:'personal/meeting_apply',input:apply},desk)).status,404);
  const result=await ui({path:'work/meeting_apply',input:apply},desk);
  assert.equal(result.status,200);
  assert.equal(result.headers['Cache-Control'],'no-store');
  assert.equal(result.body.value.applied.length,1);
});

test('browser model directory exposes only labels and IDs, while a stale or unknown choice does not send data',async()=>{
  const f=setup(),desk=f.make();
  const result=await ui({path:'work/meeting_models'},desk);
  assert.equal(result.status,200);
  assert.deepEqual(result.body.value.default,defaultModel);
  assert.deepEqual(result.body.value.providers[1].models,[{id:'larger',name:'Display model'}]);
  assert.equal(result.body.value.providers[2].unavailable,true);
  assert.doesNotMatch(JSON.stringify(result),/internal details|do not expose/);
  for (const input of [{...args,model:alternate,consent:false},{...args,model:{...alternate,model:'invented'}},{...args,expected_default:alternate},{...args,model:alternate,expected_default:defaultModel}]) {
    assert.equal((await ui({path:'work/meeting_preview',input},desk)).body.ok,false);
  }
  assert.equal(f.count(),0);
  const value=await call(desk,'work','meeting_preview',{...args,expected_default:defaultModel});
  assert.deepEqual(value.analysis_model,defaultModel);
  f.setDefault(alternate);
  code(await desk.call('work','meeting_preview',{...args,expected_default:defaultModel}),'MODEL_CHANGED');
  assert.equal(f.count(),1);
});

test('selecting a different model replaces only the unconfirmed draft and preserves one transcript identity',async()=>{
  const f=setup(),desk=f.make();
  const first=await call(desk,'work','meeting_preview',args);
  const next=await call(desk,'work','meeting_preview',{...args,model:alternate});
  assert.deepEqual(f.requests,[defaultModel,alternate]);
  assert.equal(next.id,first.id);
  assert.deepEqual(next.analysis_model,alternate);
  assert.notEqual(next.items[0].id,first.items[0].id);
  assert.equal((await call(desk,'work','meeting_preview',{...args,model:alternate})).reused,true);
  code(await desk.call('work','meeting_apply',{id:first.id,selected_ids:[first.items[0].id],request_id:'old-tab'},{confirmed:true}),'VALIDATION');
  await call(desk,'work','meeting_apply',{id:next.id,selected_ids:[next.items[0].id],request_id:'approved'},{confirmed:true});
  const locked=await call(f.make(),'work','meeting_preview',args);
  assert.equal(locked.reused,true);
  assert.equal(locked.applied,true);
  assert.deepEqual(locked.analysis_model,alternate);
  assert.equal(f.count(),2);
});

test('confirming a draft during a different model call prevents replacement',async()=>{
  const f=setup();
  let release,start;
  const started=new Promise(resolve=>{start=resolve;}), wait=new Promise(resolve=>{release=resolve;});
  const desk=f.make({extract:async({selection})=>{
    if(selection.provider===alternate.provider){start();await wait;}
    return extraction;
  }});
  const a=await call(desk,'work','meeting_preview',args);
  const changing=call(desk,'work','meeting_preview',{...args,model:alternate});
  await started;
  try { await call(desk,'work','meeting_apply',{id:a.id,selected_ids:[a.items[0].id],request_id:'racing-tab'},{confirmed:true}); }
  finally { release(); }
  const locked=await changing;
  assert.equal(locked.applied,true);
  assert.equal(locked.reused,true);
  assert.deepEqual(locked.analysis_model,defaultModel);
});

test('model adapter sends only supplied minutes, with no tools',async()=>{
  const signal=new AbortController().signal;
  const result=await meetingExtractor({llm:{
    async prepareCall(config){assert.deepEqual(config,{...alternate,maxTokens:6000});return {config,async *stream(input){
      assert.deepEqual(input.tools,[]);
      assert.deepEqual(JSON.parse(input.messages[0].content[0].text),{title:args.title,source:args.source});
      yield {type:'text-delta',text:JSON.stringify(extraction)};
      yield {type:'finish',reason:{kind:'stop'}};
    }};},
  }})({...args,signal,selection:alternate});
  assert.deepEqual(result,extraction);
});
