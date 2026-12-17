import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { RESUME_CARD_TAG } from '../modules/notes/tools.mjs';

const planner = readFileSync(new URL('../modules/planner/client.js', import.meta.url), 'utf8');
const notes = readFileSync(new URL('../modules/notes/client.js', import.meta.url), 'utf8');

test('all workspace pages use the same heading and bundled stylesheet', () => {
  const ui = readFileSync(new URL('../scripts/workspace.css', import.meta.url), 'utf8');
  const bundle = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
  for (const name of ['mail', 'planner', 'plans', 'notes', 'ledger', 'desk']) {
    const source = readFileSync(new URL(`../modules/${name}/client.js`, import.meta.url), 'utf8');
    assert.match(source, /className:\s*['"][^'"]*dwp-page/);
    assert.match(source, /h\('header',\s*\{\s*className:\s*'dwp-heading'/);
  }
  assert.ok(bundle.includes('const workspaceCss = ' + JSON.stringify(ui)));
  assert.equal((bundle.match(/` \+ workspaceCss;/g) || []).length, 6);
  assert.match(bundle, /className: 'sm-page sm-embed'/);
  assert.match(ui, /@container dwp-pane/);
});
test('workspace headings omit repeated intros while operation-specific guidance stays in place', () => {
  const source = (name) => readFileSync(new URL(`../modules/${name}/client.js`, import.meta.url), 'utf8');
  for (const name of ['mail', 'planner', 'plans', 'notes', 'ledger', 'desk']) {
    const ui = source(name);
    const title = ui.split('\n').find(line => line.includes('dwp-copy'));
    assert.ok(title, `${name} still has a page title`);
    assert.match(title, /h\('h1',/);
    assert.doesNotMatch(title, /h\('p',/);
    assert.doesNotMatch(ui, /\bdwp-footer\b|\bpl-footer\b/);
  }
  assert.match(source('mail'), /t\('analysisModelHint'\).*t\('analysisConsent'\)/);
  assert.match(planner, /h\('summary', null, t\('overview'\)\).*t\('overviewHelp'\)/);
  assert.match(source('plans'), /t\('month'\).*t\('checkinHelp'\)/);
  assert.match(source('desk'), /function Subscriptions[\s\S]*?t\('subscriptionHelp'\)/);
});

test('today dashboard keeps a scannable hero, grouped row actions and responsive two-column sections', () => {
  const desk = readFileSync(new URL('../modules/desk/client.js', import.meta.url), 'utf8');
  assert.match(desk, /className: 'wd-card wd-hero wd-stack'/);
  assert.match(desk, /className: 'wd-summary'/);
  assert.match(desk, /className: 'wd-quick'/);
  assert.match(desk, /className: 'wd-today-grid'/);
  assert.match(desk, /className: 'wd-card-head'/);
  assert.match(desk, /className: 'wd-row-actions'/);
  assert.match(desk, /className: 'wd-empty'/);
  assert.match(desk, /@container wd-pane \(max-width:800px\)\{\.wd-today-grid\{grid-template-columns:minmax\(0,1fr\)\}/);
});

test('subscription tab reuses scoped renewal controls independently of ledger data', () => {
  const desk = readFileSync(new URL('../modules/desk/client.js', import.meta.url), 'utf8');
  const ledger = readFileSync(new URL('../modules/ledger/client.js', import.meta.url), 'utf8');
  const bundle = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
  assert.match(ledger, /subscriptions: '订阅'/);
  assert.match(ledger, /tabs\.map[\s\S]*showTab\(tabs\[index\]\)/);
  assert.match(ledger, /subscriptionsVisited && h\('section',[^\n]*'tabpanel'[^\n]*\n\s+h\(Subscriptions, \{ locale, active: subscriptionsActive, intent: subscriptionIntent \}\)/);
  assert.match(bundle, /create_ledger\(require, desk\.Subscriptions\)/);
  assert.match(desk, /\['personal', 'work'\]\.map\(space => h\(Records, \{ key: space, t, scope: space, active: active && scope === space, kind: 'renewal'/);
  assert.match(desk, /useList\(scope, kind \+ '_list', active/);
  assert.match(desk, /choices: \['today', 'meeting', 'waiting'\], selected: area/);
  assert.match(desk, /go\('personal-ledger', \{ area: 'subscriptions', scope \}\)/);
  assert.match(ledger, /setSubscriptionIntent\(intent\)/);
  assert.doesNotMatch(desk, /active: area === 'renewal'/);
});

// Exercise the pure calendar projection in the Client factory, without loading React or a DOM.
const projection = planner.match(/^    (function formatDay\([\s\S]*?^    function groupMonthOccurrences\([\s\S]*?^    })$/m);
assert.ok(projection, 'month projection is available');
const groupMonth = runInNewContext(projection[1] + '\ngroupMonthOccurrences');

test('all-day spans are clipped to the visible month with an exclusive end', () => {
  const away = { all_day: true, start: '2026-11-30', end: '2026-12-03' };
  const outside = { all_day: true, start: '2026-11-29', end: '2026-12-01' };
  const next = { all_day: true, start: '2027-01-01', end: '2027-01-02' };
  const boxes = groupMonth('2026-12', 31, [outside, away, next]);
  assert.deepEqual([...boxes.keys()], ['2026-12-01', '2026-12-02']);
  assert.equal(boxes.get('2026-12-01')[0].occurrence, away);
  assert.equal(boxes.get('2026-12-01')[0].continues, true);
});

test('timed spans follow the event time zone and do not occupy an exclusive midnight', () => {
  const starts = '2026-12-01T15:00:00Z'; // 23:00 in Shanghai
  const atMidnight = { occurrence_start: starts, occurrence_end: '2026-12-01T16:00:00Z', timezone: 'Asia/Shanghai' };
  const afterMidnight = { ...atMidnight, occurrence_end: '2026-12-01T16:30:00Z' };
  const boxes = groupMonth('2026-12', 31, [atMidnight, afterMidnight]);
  assert.deepEqual([...boxes.keys()], ['2026-12-01', '2026-12-02']);
  assert.equal(boxes.get('2026-12-01').length, 2);
  assert.equal(boxes.get('2026-12-02').length, 1);
  assert.equal(boxes.get('2026-12-02')[0].occurrence, afterMidnight);
  assert.equal(boxes.get('2026-12-02')[0].continues, true);
});

test('month fetch failure is distinct from a successful empty result', () => {
  assert.match(planner, /occurrences: result \? result\.occurrences \|\| \[\] : null, failure/);
  assert.match(planner, /visibleMonth\?\.failure.*onClick: loadMonth/);
  assert.match(planner, /monthOccurrences && byDate\.size === 0/);
});

test('note recovery is reachable from dialogs and replays the original request', () => {
  assert.match(notes, /!modalOpen&&h\(Recovery/);
  assert.match(notes, /h\(Editor,\{[^\n]*pending,recovery,(?:navigationId,)?onChange/);
  assert.match(notes, /className:'sn-modal-body'[^\n]*!confirm&&recovery/);
  assert.match(notes, /className:'sn-modal-body'[^\n]*,recovery,h\('strong'/);
  assert.match(notes, /onRetry\(pending\.action,pending\.args,true\)/);
  assert.match(notes, /args:isRetry\?args:\{\.\.\.args,request_id:crypto\.randomUUID\(\)\}/);
  assert.match(notes, /if\(!locked&&!discard\)onSave\(\)/);
});

test('resume card template, exact tag filter and editor use the same card tag as the tool', () => {
  const frontendTag = notes.match(/const CARD_TAG = '([^']+)'/);
  assert.equal(frontendTag?.[1], RESUME_CARD_TAG);
  const template = notes.match(/(const cardSections = [^\n]+\n\s+const cardTemplate = [^\n]+)/);
  assert.ok(template);
  const format = runInNewContext(template[1] + '\ncardTemplate');
  assert.deepEqual(format(x => x).match(/^## .+$/gm), ['## cardProgress', '## cardNext', '## cardWaiting', '## cardLinks']);
  assert.match(notes, /cards\?\{tag:CARD_TAG\}/);
  assert.match(notes, /result\.notes\.filter\(n=>n\.tags\.includes\(tagQuery\)\)/);
  assert.match(notes, /draft\.card\?\[CARD_TAG,\.\.\.tags\.filter\(tag=>tag!==CARD_TAG\)\]/);
});

test('the notes reader uses the confirmed write result even when excluded by filters', () => {
  assert.match(notes, /await load\(result\.item\?\.id[^\n]*cardsOnly,result\.item\?\?null\)/);
  assert.match(notes, /setNote\(savedNote\)/);
  assert.match(notes, /!visible\.some\(n=>n\.id===savedNote\.id\)[^\n]+hiddenByFilters/);
});
