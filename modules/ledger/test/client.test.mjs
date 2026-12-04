import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createInitialState, createLedgerCore } from '../core.mjs';

const client = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const viewHelpers = client.match(/^    (function balanceCards\([\s\S]*?^    function budgetCategoryRows\([\s\S]*?^    })$/m);
assert.ok(viewHelpers, 'pure ledger view helpers are available');
const { balanceCards, budgetCategoryRows } = runInNewContext(`${viewHelpers[1]}\n({ balanceCards, budgetCategoryRows })`);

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

test('period end uses the last cumulative point, not later transactions or the period net', async () => {
  const { core, entry } = setup();
  await entry('2026-09-30', 100_000, '工资', 'income');
  await entry('2026-10-31', 10_000);
  await entry('2026-11-30', 30_000);
  await entry('2027-01-01', 700);
  const october = await core.call('summary', { start: '2026-10-01', end: '2026-10-31' });
  assert.deepEqual(plain(balanceCards(october).slice(2)), [
    { key: 'balance', cents: -10_000, caption: '2026-10-01 – 2026-10-31' },
    { key: 'periodEndBalance', cents: 90_000, caption: '2026-10-31' },
    { key: 'allBalance', cents: 59_300, captionKey: 'allDates' },
  ]);
  const quarter = await core.call('summary', { start: '2026-10-01', end: '2026-12-31' });
  assert.equal(balanceCards(quarter)[3].cents, 60_000);
  const empty = await core.call('summary', { start: '2026-12-01', end: '2026-12-31' });
  assert.equal(balanceCards(empty)[2].cents, 0);
  assert.equal(balanceCards(empty)[3].cents, 60_000);
});

test('period budget rows show actual spend including spending without a category budget', async () => {
  const { core, entry } = setup();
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
  assert.match(client, /setNotice\(\{ key: success, entry: success === 'entrySaved' \? value : null \}\)/);
  const entrySave = client.split('\n').find((line) => line.includes("kind === 'entries' ? 'entrySaved'"));
  assert.ok(entrySave);
  const callback = entrySave.slice(entrySave.indexOf('() =>'));
  assert.doesNotMatch(callback, /set(?:Offset|Filters|DraftFilters|Tab|Period)\(|setMonth\(f\.date/);
  assert.match(client, /button\('viewEntry', \(\) => setEntryPreview\(notice\.entry\), \{ ref: viewSavedEntryButton/);
  assert.match(client, /viewSavedEntryButton\.current\.focus\(\)/);
  assert.match(client, /entryPreview \? h\(Modal,/);
});
