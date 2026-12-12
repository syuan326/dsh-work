import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createInitialState, createLedgerCore } from '../core.mjs';

const client = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const viewHelpers = client.match(/^    (function previousPeriodEnd\([\s\S]*?^    function budgetCategoryRows\([\s\S]*?^    })$/m);
assert.ok(viewHelpers, 'pure ledger view helpers are available');
const { balanceCards, balanceBridge, budgetCategoryRows, savingsLimit } = runInNewContext(`const MAX_CENTS = 100_000_000_000_000;\n${viewHelpers[1]}\n({ balanceCards, balanceBridge, budgetCategoryRows, savingsLimit })`);

function setup() {
  let state = createInitialState();
  const store = { get: () => state, set: async value => { state = value; } };
  const core = createLedgerCore({ store, now: () => new Date('2026-11-19T02:00:00Z') });
  let sequence = 0;
  const entry = (date, amount_cents, category = '餐饮', type = 'expense') => core.call('save', {
    kind: 'entries', data: { date, amount_cents, category, type, description: 'fixture' }, idempotency_key: `entry-${++sequence}`,
  });
  return { core, entry };
}

const plain = (result) => JSON.parse(JSON.stringify(result));

test('opening and closing balances use the selected period, not later transactions or the period net', async () => {
  const { core, entry } = setup();
  await entry('2026-09-30', 100_000, '工资', 'income');
  await entry('2026-10-31', 10_000);
  await entry('2026-11-30', 30_000);
  await entry('2027-01-01', 700);
  const october = await core.call('summary', { start: '2026-10-01', end: '2026-10-31' });
  assert.deepEqual(plain(balanceCards(october).slice(2)), [
    { key: 'balance', cents: -10_000, caption: '2026-10-01 – 2026-10-31' },
    { key: 'periodEndBalance', cents: 100_000, caption: '2026-09-30' },
    { key: 'allBalance', cents: 59_300, captionKey: 'allDates' },
  ]);
  assert.equal(balanceBridge(october).at(-1).cents, 90_000);
  const quarter = await core.call('summary', { start: '2026-10-01', end: '2026-12-31' });
  assert.equal(balanceCards(quarter)[3].cents, 100_000);
  assert.equal(balanceBridge(quarter).at(-1).cents, 60_000);
  const empty = await core.call('summary', { start: '2026-12-01', end: '2026-12-31' });
  assert.equal(balanceCards(empty)[2].cents, 0);
  assert.equal(balanceCards(empty)[3].cents, 60_000);
  assert.equal(balanceBridge(empty).at(-1).cents, 60_000);
});

test('a balance snapshot does not change reports until an adjustment is confirmed', async () => {
  const { core, entry } = setup();
  await entry('2026-10-31', 100_000, '工资', 'income');
  await entry('2026-11-02', 10_000);
  const date = '2026-11-18';
  const saved = await core.call('save_balance_snapshot', {
    date, actual_cents: 88_000, expected_version: null, idempotency_key: 'snapshot',
  });
  assert.equal(saved.difference_cents, -2_000);
  assert.equal((await core.call('summary')).closing_balance_cents, 90_000);
  const adjustment = { date, expected_version: saved.snapshot.version, reason: 'fixture', idempotency_key: 'adjustment' };
  await assert.rejects(core.call('apply_balance_adjustment', { ...adjustment, expected_book_balance_cents: 91_000 }), { code: 'CONFLICT' });
  const args = { ...adjustment, expected_book_balance_cents: 90_000 };
  const confirmed = await core.call('apply_balance_adjustment', args);
  assert.equal(confirmed.difference_cents, 0);
  assert.deepEqual(await core.call('apply_balance_adjustment', args), confirmed);
  assert.equal((await core.call('query')).total, 2);
  assert.deepEqual(plain(balanceBridge(await core.call('summary'))), [
    { key: 'periodEndBalance', cents: 100_000, caption: '2026-10-31' },
    { key: 'normalNet', cents: -10_000, signed: true },
    { key: 'balanceAdjustments', cents: -2_000, signed: true },
    { key: 'closingBalance', cents: 88_000, caption: '2026-11-30' },
  ]);
});

test('period budget rows show actual spend including spending without a category budget', async () => {
  const { core, entry } = setup();
  await entry('2026-10-31', 20_000, '工资', 'income');
  await entry('2026-11-03', 6_800);
  await entry('2026-11-04', 600, '其他');
  await entry('2026-11-05', 1_000);
  await entry('2026-12-04', 2_000);
  await core.call('save', {
    kind: 'budgets', data: { month: '2026-11', amounts: { 餐饮: 7_000, 学习: 500, 不显示: 0 } }, idempotency_key: 'budget-nov',
  });
  await core.call('save', {
    kind: 'budgets', data: { month: '2026-12', amounts: { 餐饮: 3_000 } }, idempotency_key: 'budget-dec',
  });
  const summary = await core.call('summary', { start: '2026-11-01', end: '2026-11-30' });
  assert.deepEqual(summary.budgets.map((budget) => budget.month), ['2026-11']);
  const [november] = summary.budgets;
  assert.deepEqual(plain(budgetCategoryRows(november.amounts, november.spent_by_category, 'zh')), [
    { name: '餐饮', limit: 7_000, spent: 7_800, remaining: -800 },
    { name: '其他', limit: 0, spent: 600, remaining: -600 },
    { name: '学习', limit: 500, spent: 0, remaining: 500 },
  ]);
});

test('saved transaction details come from the confirmed reply without changing list filters', () => {
  assert.match(client, /setNotice\(\{ key: success, entry: success === 'entrySaved' \? value : null\b/);
  const entrySave = client.split('\n').find((line) => line.includes("kind === 'entries' ? 'entrySaved'"));
  assert.ok(entrySave);
  const callback = entrySave.slice(entrySave.indexOf('() =>'));
  assert.doesNotMatch(callback, /set(?:Offset|Filters|DraftFilters|Tab|Period)\(|setMonth\(f\.date/);
  assert.match(client, /button\('viewEntry', \(\) => setEntryPreview\(notice\.entry\), \{ ref: viewSavedEntryButton/);
  assert.match(client, /viewSavedEntryButton\.current\.focus\(\)/);
  assert.match(client, /entryPreview \? h\(Modal,/);
});

test('savings controls use the Host limits, not period totals or the goal target', () => {
  const savings = { available_cents: 5000, depositable_cents: 1700, reserved_cents: 4000, unallocated_cents: 650 };
  const goal = { target_cents: 2000, saved_cents: 3350 };
  assert.equal(savingsLimit(savings, 'deposit'), 1700);
  assert.equal(savingsLimit(savings, 'withdraw'), 650);
  assert.equal(savingsLimit(savings, 'allocate', goal), 650);
  assert.equal(savingsLimit(savings, 'release', goal), 3350);
  assert.equal(savingsLimit(null, 'release', goal), 0);
  assert.equal(savingsLimit(savings, 'release', null), 0);
});


const deleteAndEntry = client.slice(client.indexOf('    function deleteErrorKey('), client.indexOf('    async function call('));
const { deleteErrorKey, consumeQueuedEntry } = runInNewContext(`${deleteAndEntry}\n({ deleteErrorKey, consumeQueuedEntry })`);

test('business conflicts show specific corrective actions rather than a stale record message', () => {
  assert.equal(deleteErrorKey({ code: 'CONFLICT', reason: 'FUNDED_GOAL' }), 'fundedGoalDelete');
  assert.equal(deleteErrorKey({ code: 'CONFLICT', reason: 'LINKED_ENTRY' }), 'linkedEntry');
  assert.equal(deleteErrorKey({ code: 'CONFLICT' }), 'deleteStale');
  assert.equal(deleteErrorKey({ code: 'INSUFFICIENT_AVAILABLE' }), 'deleteBlocked');
});

test('quick entry survives an open editor, pending discard and a failed open, then opens exactly once', () => {
  let queued = true;
  const opened = [];
  const consume = (blocked, open = kind => opened.push(kind)) => consumeQueuedEntry({ queued, ready: true, ...blocked }, open, () => { queued = false; });
  for (const name of ['editor', 'savingsEditor', 'confirmDelete', 'entryPreview', 'discard']) consume({ [name]: {} });
  consume({ ready: false });
  consume({}, () => false);
  assert.equal(queued, true);
  assert.deepEqual(opened, []);
  consume({});
  consume({});
  assert.deepEqual(opened, ['entries']);
  assert.equal(queued, false);
});
