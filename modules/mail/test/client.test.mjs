import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const client = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const helperSource = client.slice(client.indexOf('    const recoverable ='), client.indexOf('    const sameAnalysisRoute'));
function helpers(rows, enabled = true) {
  const requireStorage = () => { if (!enabled) throw Error('storage unavailable'); };
  const sessionStorage = {
    getItem: key => { requireStorage(); return rows.get(key); },
    setItem: (key, value) => { requireStorage(); rows.set(key, value); },
    removeItem: key => { requireStorage(); rows.delete(key); },
  };
  return runInNewContext(`${helperSource}\n({draftSnapshot,readCompose,retainCompose})`, {sessionStorage});
}
const editable = {id:'work_draft_1', version:4, mailbox_id:'work_account_1', reply_to_id:'work_mail_1', subject:'Subject', body:'Draft body'};

test('unsaved compose recovery keeps pending edits per scope and stores no credentials or approvals', () => {
  const rows=new Map(), first=helpers(rows);
  const candidate={...editable, secret:'secret fixture', password:'credential fixture', status:'accepted', confirmation_id:'unauthorized preview fixture', account_version:9};
  const snapshot=first.draftSnapshot('work',candidate,'sam@example.test, ');
  assert.equal(first.retainCompose('work',snapshot),true);
  assert.deepEqual(JSON.parse(rows.values().next().value),{draft:editable,recipientText:'sam@example.test, '});
  assert.equal(first.readCompose('personal'),null);
  assert.equal(first.draftSnapshot('personal',candidate,''),null);
  const restarted=helpers(rows);
  assert.equal(restarted.readCompose('work').draft.body,'Draft body');
  assert.equal(restarted.readCompose('work').draft.version,4);
  assert.equal(restarted.retainCompose('work',null),true);
  assert.equal(helpers(rows).readCompose('work'),null);
});

test('disabled session storage falls back to the same-application memory cache', () => {
  const runtime=helpers(new Map(),false);
  const snapshot=runtime.draftSnapshot('work',editable,'new@example.test');
  assert.equal(runtime.retainCompose('work',snapshot),false);
  assert.equal(runtime.readCompose('work'),snapshot);
  assert.equal(runtime.readCompose('personal'),null);
  assert.equal(runtime.retainCompose('work',null),false);
  assert.equal(runtime.readCompose('work'),null);
});

test('UI recovery guards draft replacement and never restores sending authority', () => {
  assert.match(client,/const compose = initial => \{ if\(blockedCompose\(\)\)return/);
  assert.match(client,/const openDraft = async id => \{\s*if\(blockedCompose\(\)\)return/);
  assert.match(client,/const restoreDraft[\s\S]*?setEditor\(\{\.\.\.saved\.draft,_recipientText:saved\.recipientText,_restored:true/);
  assert.match(client,/\[dirty, setDirty\] = useState\(!initial.id \|\| initial._restored === true\)/);
  assert.match(client,/disabled: !!io.busy \|\| dirty \|\| !draft.id \|\| locked[\s\S]*?'send_preview'/);
});
