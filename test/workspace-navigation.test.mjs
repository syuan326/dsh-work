import test from 'node:test';
import assert from 'node:assert/strict';
import { createWorkspaceNavigation } from '../scripts/workspace-navigation.mjs';

test('workspace navigation hands a target to exactly the selected panel', () => {
  const nav = createWorkspaceNavigation();
  let selected, consumed;
  const dispose = nav.subscribe('work-desk', () => { consumed = nav.take('work-desk'); });
  nav.open({ selectPanel: panel => { selected = panel; } }, 'work-desk', { area: 'waiting', id: 'target' });
  assert.equal(selected, 'work-desk');
  assert.deepEqual(consumed, { area: 'waiting', id: 'target' });
  assert.equal(nav.take('work-desk'), null);
  dispose();
  nav.open({ selectPanel() {} }, 'work-desk', { id: 'later' });
  assert.equal(nav.take('personal-desk'), null);
  assert.deepEqual(nav.take('work-desk'), { id: 'later' });
});

test('failed, superseded and expired navigation never leaks stale selection', () => {
  let now = 10;
  const nav = createWorkspaceNavigation(() => now);
  const layout = { selectPanel(panel) { if (panel === 'absent') throw new Error('not registered'); } };
  nav.open(layout, 'work-tasks', { id: 'first' });
  nav.open(layout, 'personal-ledger', { area: 'subscriptions', scope: 'work' });
  assert.equal(nav.take('work-tasks'), null);
  assert.deepEqual(nav.take('personal-ledger'), { area: 'subscriptions', scope: 'work' });
  assert.throws(() => nav.open(layout, 'absent', { id: 'no' }), /not registered/);
  assert.equal(nav.take('absent'), null);
  nav.open(layout, 'work-notes', { id: 'older' });
  now += 15_000;
  assert.equal(nav.take('work-notes'), null);
  assert.equal(nav.takeArea('work-desk'), null);
});

test('embedded panels route through their host desk and preserve target intent', () => {
  const nav = createWorkspaceNavigation();
  let selected, area;
  const stop = nav.subscribeArea('work-desk', () => { area = nav.takeArea('work-desk'); });
  nav.open({ selectPanel: panel => { selected = panel; } }, 'work-tasks', { create: true });
  assert.equal(selected, 'work-desk');
  assert.equal(area, 'tasks');
  assert.deepEqual(nav.take('work-tasks'), { create: true });
  stop();
});
