import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const helpers = source.slice(source.indexOf('    function planDayStatus('), source.indexOf('    const monthOf ='));
const views = sessionStorage => runInNewContext(`${helpers}\n({ planDayStatus, trendText, storeDraft })`, { sessionStorage });

test('inline images accept only absolute HTTPS URLs without credentials', () => {
  const helper = source.slice(source.indexOf('    function imageSource('), source.indexOf('    function inline('));
  const imageSource = runInNewContext(`${helper}\nimageSource`, { URL });
  assert.equal(imageSource('https://example.test/photo.png?size=large#view'), 'https://example.test/photo.png?size=large#view');
  assert.equal(imageSource('HTTPS://example.test/%E5%9B%BE.png'), 'https://example.test/%E5%9B%BE.png');
  for (const url of ['http://example.test/photo.png', '//example.test/photo.png', './photo.png', 'file:///tmp/photo.png', 'data:image/png,foo', 'javascript:alert', 'https://example.test:bad', 'https://user:pw@example.test/photo.png']) {
    assert.equal(imageSource(url), null, url);
  }
});

test('today and calendar use the same state; inactivity never implies a missed check-in', () => {
  const { planDayStatus, trendText } = views();
  const today = '2026-11-19';
  const plan = { status: 'active', start_date: '2026-11-01', end_date: '2026-11-30' };
  const state = (date, scheduled, status = 'active', logged) => planDayStatus({ ...plan, status }, date, today, scheduled, logged);
  assert.equal(state(today, false), 'off');
  assert.equal(state(today, true), 'pending');
  assert.equal(state(today, false, 'paused'), 'paused');
  assert.equal(state(today, false, 'completed'), 'completed');
  assert.equal(state(today, true, 'paused', 'done'), 'done');
  assert.equal(state('2026-11-18', true, 'completed', 'skipped'), 'skipped');
  assert.equal(state('2026-10-31', false), 'upcoming');
  assert.equal(state('2026-12-01', false), 'ended');
  assert.equal(state('2026-11-20', true), 'scheduled');
  assert.equal(trendText({ scheduled: 0, done: 0 }, key => key), 'noSchedule');
  assert.equal(trendText({ scheduled: 3, done: 2 }), '2/3 (67%)');
});

test('draft writes and cleanup report failures, then recover when storage becomes available', () => {
  const fail = () => { throw new Error('quota'); };
  const storage = { setItem: fail, removeItem: fail };
  const { storeDraft } = views(storage);
  assert.equal(storeDraft('key', 'text'), false);
  assert.equal(storeDraft('key', null), false);
  storage.setItem = (key, text) => { storage[key] = text; };
  storage.removeItem = key => { delete storage[key]; };
  assert.equal(storeDraft('key', 'text'), true);
  assert.equal(storage.key, 'text');
  assert.equal(storeDraft('key', null), true);
  assert.equal(storage.key, undefined);
});
