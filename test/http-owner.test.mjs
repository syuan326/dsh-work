import test from 'node:test';
import assert from 'node:assert/strict';
import { createUiHandler as desk } from '../modules/desk/io.mjs';
import { createUiHandler as ledger } from '../modules/ledger/ui-api.mjs';
import { createUiHandler as mail, createConfirmations } from '../modules/mail/ui-api.mjs';
import { createUiHandler as notes } from '../modules/notes/ui-api.mjs';
import { createUiHandler as planner } from '../modules/planner/ui-api.mjs';
import { createUiHandler as plans } from '../modules/plans/ui-api.mjs';

const owner = (interactions = 'answer') => ({ principal: { kind: 'owner' }, interactions, signal: new AbortController().signal });
const routes = [
  ['desk', desk, '/api/workspace-desk/work/waiting_list'],
  ['ledger', ledger, '/api/personal-ledger', { action: 'options' }],
  ['mail', mail, '/api/split-mail/work/accounts'],
  ['notes', notes, '/api/split-notes/personal/list'],
  ['planner', planner, '/api/split-planner/work/list'],
  ['plans', plans, '/api/split-plans/personal/summary'],
];

for (const [name, create, url, body = {}] of routes) {
  async function check(peer, admission, expected) {
    let admissions = 0, calls = 0, reads = 0, replies = 0, status, result;
    const connection = { browserPeer: owner(), admit() {
      admissions++;
      if (admission instanceof Error) throw admission;
      return admission;
    } };
    const call = async () => { calls++; return { ok: true }; };
    const handler = create({ connection, call, core: { call }, desk: { call } });
    const req = { method: 'POST', url,
      headers: { 'content-type': 'application/json', [`x-dsh-${name}-ui`]: '1', 'remote-user': 'owner' },
      async *[Symbol.asyncIterator]() { reads++; yield Buffer.from(JSON.stringify(body)); },
    };
    await handler(req, { writeHead(code) { status = code; }, end(raw) { replies++; result = JSON.parse(raw); } }, peer);
    assert.equal(status, expected);
    assert.equal(replies, 1);
    assert.equal(admissions, peer === undefined ? 1 : 0);
    assert.equal(reads, expected === 200 ? 1 : 0);
    assert.equal(calls, expected === 200 ? 1 : 0);
    if (expected !== 200) assert.equal(result.error.code, 'UNAUTHORIZED');
  }

  test(`${name}: accept live owners independently of browserPeer or interaction mode`, async () => {
    for (const peer of [owner(), owner('none')]) {
      await check(peer, { rejection: 401 }, 200);
      await check(undefined, { peer }, 200);
    }
  });

  test(`${name}: reject before reading the body, without re-admitting a supplied peer`, async () => {
    for (const peer of [null, {}, { principal: { kind: 'owner' } },
      { ...owner(), principal: { kind: 'guest' } }, { ...owner(), signal: AbortSignal.abort() }]) {
      await check(peer, { peer: owner() }, 403);
      await check(undefined, { peer }, 403);
    }
    await check(undefined, undefined, 403);
    await check(undefined, new Error('admission unavailable'), 503);
    for (const rejection of [401, 403, 503]) await check(undefined, { rejection }, rejection);
  });
}

test('mail: even two valid owners cannot share a send confirmation', async () => {
  const first = owner(), second = owner();
  let sent = 0;
  const handler = mail({ connection: { admit: () => ({ peer: first }) }, confirmations: createConfirmations(),
    core: { async call(scope, action) {
      if (action === 'send') sent++;
      return { ok: true, preview: { account_version: 1 } };
    } },
  });
  async function request(action, args, peer) {
    const req = { method: 'POST', url: `/api/split-mail/personal/${action}`,
      headers: { 'content-type': 'application/json', 'x-dsh-mail-ui': '1' },
      async *[Symbol.asyncIterator]() { yield Buffer.from(JSON.stringify(args)); },
    };
    let response;
    await handler(req, { writeHead() {}, end(raw) { response = JSON.parse(raw); } }, peer);
    return response;
  }
  const preview = await request('send_preview', {}, undefined);
  const denied = await request('send', { confirmation_id: preview.value.confirmation_id }, second);
  assert.equal(denied.error.code, 'CONFIRMATION_INVALID');
  assert.equal(sent, 0);
  const retry = await request('send_preview', {}, first);
  assert.equal((await request('send', { confirmation_id: retry.value.confirmation_id }, undefined)).ok, true);
  assert.equal(sent, 1);
});
