import test from 'node:test';
import assert from 'node:assert/strict';
import {createMailCore} from '../core.mjs';
const fallback={provider:'test-provider',model:'test-model'};
const defaultApproval = {...fallback,mode:'default'};
const ui={source:'ui'};
function table(){const rows=new Map();return {get:k=>rows.has(k)?structuredClone(rows.get(k)):undefined,entries:()=>rows.entries(),put:async(k,v)=>rows.set(k,structuredClone(v)),delete:async k=>rows.delete(k),update:async(k,fn)=>rows.set(k,fn(rows.get(k)))};}
async function setup(extra={}){const stores=Object.fromEntries(['personal','work'].map(scope=>{let options={};return [scope,{accounts:table(),messages:table(),drafts:table(),state:table(),options:{get:()=>options,set:async v=>options=v}}]}));const secrets=new Map(),credentials={get:async(s,id)=>secrets.get(`${s}:${id}`),set:async(s,id,v)=>secrets.set(`${s}:${id}`,v),delete:async(s,id)=>secrets.delete(`${s}:${id}`)};let sends=0;
const core=await createMailCore({stores,credentials,transport:{sync:async()=>({messages:[{uid:1,subject:'Hello',sender:'sender@example.com',to:'me@example.com',date:'2026-01-01',message_id:'<x@example.com>',body:'x'.repeat(25000)}],uidvalidity:'11',last_uid:1,skipped:[]}),send:async()=>{sends++;return {status:'accepted'}},...extra.transport},analyze:extra.analyze,defaultModel:()=>fallback,...extra.core});
const account=async(scope='personal')=>(await core.call(scope,'account_save',{account:{username:'me@example.com',imap_host:'imap.example.com',smtp_host:'smtp.example.com',enabled:true},secret:'TOP_SECRET'},{source:'ui'})).account;
return {core,stores,secrets,account,sends:()=>sends};}
test('account credentials never enter rows; tool cannot configure',async()=>{const f=await setup(),a=await f.account();assert.ok(a.id.startsWith('personal_'));assert.equal(a.has_secret,true);assert.ok(!JSON.stringify([...f.stores.personal.accounts.entries()]).includes('TOP_SECRET'));const denied=await f.core.call('personal','settings_save',{auto_sync:true},{source:'tool'});assert.equal(denied.error.code,'USER_ONLY');const changed=await f.core.call('personal','account_save',{account:{...a,imap_host:'new.example.com'}},{source:'ui'});assert.equal(changed.error.code,'REAUTHORIZE_REQUIRED');const stale=await f.core.call('personal','account_save',{account:{...a,version:999},secret:'NEW'},{source:'ui'});assert.equal(stale.error.code,'VERSION_CONFLICT');});
test('scope isolation, sync dedup, bounded list and read pagination',async()=>{const f=await setup(),a=await f.account();await f.account('work');await f.core.call('personal','sync',{});await f.core.call('personal','sync',{});const list=await f.core.call('personal','list',{});assert.equal(list.total,1);assert.equal(list.messages[0].body,undefined);assert.equal((await f.core.call('work','list',{})).total,0);const id=list.messages[0].id;assert.equal((await f.core.call('work','read',{id})).error.code,'SCOPE_MISMATCH');const read=await f.core.call('personal','read',{id});assert.equal(read.mail.body.length,12000);assert.equal(read.next_offset,12000);assert.equal((await f.core.call('personal','read',{id,limit:20001})).error.code,'INVALID_ARGUMENT');assert.equal((await f.core.call('personal','list',{limit:101})).error.code,'INVALID_ARGUMENT');assert.equal((await f.core.call('work','sync',{account_id:a.id})).error.code,'SCOPE_MISMATCH');});
test('draft reply defaults mailbox; version conflicts and approved sending',async()=>{const f=await setup(),a=await f.account();await f.core.call('personal','sync',{});const mail=(await f.core.call('personal','list',{})).messages[0];const d=(await f.core.call('personal','draft',{operation:'save',reply_to_id:mail.id,body:'Reply'})).draft;assert.equal(d.mailbox_id,a.id);assert.deepEqual(d.to,['sender@example.com']);assert.equal((await f.core.call('personal','draft',{operation:'save',id:d.id,version:0,body:'stale'})).error.code,'VERSION_CONFLICT');const p=(await f.core.call('personal','send_preview',{draft_id:d.id,version:d.version})).preview;assert.equal(f.sends(),0);assert.equal((await f.core.call('personal','send',{...p})).error.code,'APPROVAL_REQUIRED');const sent=await f.core.call('personal','send',{...p},{approved:true});assert.equal(sent.status,'accepted');assert.equal(f.sends(),1);assert.equal((await f.core.call('personal','send',{...p},{approved:true})).error.code,'VERSION_CONFLICT');});
test('unknown submission is durable and cannot resend or edit',async()=>{const f=await setup({transport:{send:async()=>{throw Error('TOP_SECRET')}}});const a=await f.account(),d=(await f.core.call('personal','draft',{operation:'save',mailbox_id:a.id,to:['you@example.com'],subject:'Hi',body:'B'})).draft;const r=await f.core.call('personal','send',{draft_id:d.id,version:d.version,account_version:a.version},{approved:true});assert.equal(r.status,'unknown');const again=await f.core.call('personal','send',{draft_id:d.id,version:r.draft.version,account_version:a.version},{approved:true});assert.equal(again.error.code,'INVALID_STATE');assert.ok(!JSON.stringify(r).includes('TOP_SECRET'));});
test('analyze requires consent and preserves manual labels',async()=>{let callback;const f=await setup({analyze:async req=>{callback=req;return {summary:'summary',category:'通知',tags:['A'],model:'native',usage:{inputTokens:3}}}});await f.account();await f.core.call('personal','sync',{});const id=(await f.core.call('personal','list',{})).messages[0].id;assert.equal((await f.core.call('personal','analyze',{id})).error.code,'CONSENT_REQUIRED');await f.core.call('personal','settings_save',{options:{analysis_consent:true,tags:['A','B']},analysis_confirmation:defaultApproval},{source:'ui'});await f.core.call('personal','classify',{id,category:'重要'},{source:'ui'});await f.core.call('personal','tag',{id,tags:['B']},{source:'ui'});await f.core.call('personal','analyze',{id});const m=(await f.core.call('personal','read',{id})).mail;assert.equal(m.category,'重要');assert.deepEqual(m.tags,['B','A']);assert.deepEqual(callback.options.tools,[]);assert.equal((await f.core.call('personal','analyze',{mail_ids:Array(11).fill(id)})).error.code,'INVALID_ARGUMENT');});
test('sync lock and error redaction; account delete preserves history',async()=>{let release;const f=await setup({transport:{sync:async()=>new Promise(resolve=>release=()=>resolve({messages:[],uidvalidity:'1',last_uid:0,skipped:[]}))}});const a=await f.account();const first=f.core.call('personal','sync',{});await new Promise(resolve=>setImmediate(resolve));const second=await f.core.call('personal','sync',{});assert.equal(second.errors[0].code,'BUSY');release();await first;const m={id:'personal_mail_test',scope:'personal',mailbox_id:a.id};await f.stores.personal.messages.put(m.id,m);const bad=await f.core.call('personal','account_delete',{account_id:a.id,purge:true},{source:'ui'});assert.equal(bad.error.code,'CONFIRM_REQUIRED');await f.core.call('personal','account_delete',{account_id:a.id},{source:'ui'});assert.ok(f.stores.personal.messages.get(m.id));assert.equal(f.secrets.size,0);});

test('accounts expose safe sync state, and partial rejection is reported',async()=>{const f=await setup({transport:{send:async()=>({status:'accepted',accepted_count:1,rejected_count:1})}});const a=await f.account();const accounts=(await f.core.call('personal','accounts',{})).accounts;assert.equal(accounts[0].sync.status,'idle');assert.equal(accounts[0].sync.skipped,0);assert.ok(!JSON.stringify(accounts).includes('TOP_SECRET'));const d=(await f.core.call('personal','draft',{operation:'save',mailbox_id:a.id,to:['you@example.com'],subject:'Hi',body:'B'})).draft;const r=await f.core.call('personal','send',{draft_id:d.id,version:d.version,account_version:a.version},{approved:true});assert.equal(r.status,'accepted');assert.match(r.detail,/1 个收件人被拒绝/);assert.equal(r.draft.rejected_count,1);});

test('analysis model is configurable per space and validated', async () => {
  let seen;
  const f = await setup({ analyze: async request => { seen = request.options; return { summary: 's', category: '通知', tags: [], model: 'x', usage: null }; } });
  await f.account();
  await f.core.call('personal', 'sync', {});
  const id = (await f.core.call('personal', 'list', {})).messages[0].id;
  const bad = await f.core.call('personal', 'settings_save', { options: { analysis_model: 'deepseek-flash' } }, { source: 'ui' });
  assert.equal(bad.error.code, 'INVALID_OPTIONS');
  assert.equal((await f.core.call('personal', 'settings_save', { options: { analysis_consent: true, tags: [] } }, ui)).error.code, 'CONSENT_REQUIRED');
  const route={mode:'explicit',provider:'ai',model:'deepseek-flash'};
  const saved=await f.core.call('personal', 'settings_save', { options: { analysis_consent: true, analysis_provider: route.provider, analysis_model: route.model, tags: [] }, analysis_confirmation:route }, ui);
  assert.deepEqual(saved.analysis.route,route);
  await f.core.call('personal', 'analyze', { mail_id: id });
  assert.equal(seen.analysis_provider, 'ai');
  assert.equal(seen.analysis_model, 'deepseek-flash');
  const work = await f.core.call('work', 'options', {});
  assert.equal(work.options.analysis_provider, '');
});


test('legacy consent fails closed; drift stops manual and automatic analysis until reconfirmed', async () => {
  let route = fallback, uid = 0;
  const seen=[];
  const f=await setup({core:{defaultModel:()=>route},analyze:async request=>{
    await request.guard(); seen.push(request.selection);
    return { summary:'s',category:'通知',tags:[] };
  },transport:{sync:async()=>({messages:[{uid:++uid}],last_uid:uid,uidvalidity:'1',retry_uids:[],skipped:[]})}});
  await f.account();
  await f.stores.personal.options.set({analysis_consent:true,auto_analyze:true});
  const legacy=await f.core.call('personal','sync',{}, {source:'automatic'});
  assert.equal(legacy.results[0].analysis_errors[0].code,'CONSENT_REQUIRED');
  assert.equal(seen.length,0);
  const id=(await f.core.call('personal','list')).messages[0].id;
  assert.equal((await f.core.call('personal','options')).analysis.needs_confirmation,true);
  const confirm = (selection, scope='personal') => f.core.call(scope,'settings_save',{options:{analysis_consent:true,auto_analyze:true},analysis_confirmation:{...selection,mode:'default'}},ui);
  assert.equal((await confirm(route)).analysis.confirmed,true);
  await f.core.call('personal','analyze',{id},{source:'tool'});
  assert.deepEqual(seen,[fallback]);
  route={provider:'another-provider',model:'another-model'};
  assert.equal((await confirm(fallback)).error.code,'MODEL_CHANGED');
  assert.equal((await f.core.call('personal','analyze',{id},ui)).error.code,'CONSENT_REQUIRED');
  const synced=await f.core.call('personal','sync',{}, {source:'automatic'});
  assert.equal(synced.imported,1);
  assert.equal(seen.length,1);
  route=fallback;
  assert.equal((await f.core.call('personal','options')).analysis.confirmed,false);
  await confirm(route,'work');
  assert.equal((await f.core.call('personal','options')).analysis.confirmed,false);
  assert.equal((await confirm(route)).analysis.confirmed,true);
  await f.core.call('personal','sync',{}, {source:'automatic'});
  assert.equal(seen.length,2);
});

test('analysis rechecks approval after model preparation and stale UI routes fail closed', async () => {
  let route=fallback, dispatched=0;
  const f=await setup({core:{defaultModel:()=>route},analyze:async request=>{
    route={...fallback,model:'new-model'};
    await request.guard(); dispatched++;
    return {summary:'s',category:'通知',tags:[]};
  }});
  await f.account();await f.core.call('personal','sync');
  const id=(await f.core.call('personal','list')).messages[0].id;
  await f.core.call('personal','settings_save',{options:{analysis_consent:true},analysis_confirmation:defaultApproval},ui);
  assert.equal((await f.core.call('personal','analyze',{id,analysis_route:{...defaultApproval,model:'old-ui'}},ui)).error.code,'CONSENT_REQUIRED');
  assert.equal((await f.core.call('personal','analyze',{id,analysis_route:defaultApproval},ui)).error.code,'CONSENT_REQUIRED');
  assert.equal(dispatched,0);
  assert.equal((await f.core.call('personal','read',{id})).mail.analysis_error,undefined);
});

test('persists a complete retry queue and reports unattempted new mail separately', async () => {
  const backlog=Array.from({length:220},(_,i)=>i+1);
  let seen;
  const f=await setup({transport:{sync:async (_account,_secret,_previous,options)=>{
    seen=options.retryUids;
    return {messages:[],uidvalidity:'1',last_uid:230,skipped:[{uid:230}],retry_uids:backlog,fresh_remaining:4};
  }}});
  const a=await f.account();
  const sync=await f.core.call('personal','sync');
  assert.equal(sync.results[0].retry_remaining,220);
  assert.equal(sync.results[0].fresh_remaining,4);
  assert.deepEqual(f.stores.personal.state.get(a.id).retry_uids,backlog);
  await f.core.call('personal','sync');
  assert.deepEqual(seen,backlog);
  const accounts=await f.core.call('personal','accounts');
  assert.equal(accounts.accounts[0].sync.retry,220);
  assert.equal(accounts.accounts[0].sync.fresh_remaining,4);
});
