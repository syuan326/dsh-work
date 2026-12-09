import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { scheduledDay, writeSnapshot } from '../modules/backup/index.mjs';

test('the latest backup slot rolls over at 03:00 Shanghai time', () => {
  assert.equal(scheduledDay(new Date('2026-12-08T18:59:59Z')), '2026-12-08');
  assert.equal(scheduledDay(new Date('2026-12-08T19:00:00Z')), '2026-12-09');
});

test('a private snapshot contains only approved domains and does not overwrite the same day', async t => {
  const parent = resolve(tmpdir());
  const dir = await mkdtemp(join(parent, 'dsh-work-backup-test-'));
  t.after(async () => {
    assert.equal(dirname(resolve(dir)), parent);
    assert.match(basename(dir), /^dsh-work-backup-test-[A-Za-z0-9]+$/);
    await rm(dir, { recursive: true, force: true });
  });
  const expected = ['personal_ledger'];
  for (const scope of ['personal', 'work']) {
    expected.push(`split_notes_${scope}`, `split_plans_${scope}`, `split_planner_${scope}`, `workspace_desk_${scope}`);
  }
  const seen = [];
  const storageDomain = { get(name) {
    assert.ok(expected.includes(name), `unexpected storage domain: ${name}`);
    seen.push(name);
    return {
      global: { get: () => ({ sample: name }) },
      table: table => new Map([['fixture', { sample: `${name}/${table}` }]]),
    };
  } };
  const day = '2026-12-09', now = new Date('2026-12-08T19:00:00Z');
  const args = { directory: dir, storageDomain, day, now };
  assert.deepEqual(await writeSnapshot(args), { created: true });
  const snapshot = join(dir, `workspace-${day}`);
  const manifest = JSON.parse(await readFile(join(snapshot, 'manifest.json'), 'utf8'));
  assert.equal(manifest.scheduled_date, day);
  assert.deepEqual(seen.sort(), expected.sort());
  const names = expected.map(name => `${name}.json`);
  assert.deepEqual((await readdir(snapshot)).sort(), [...names, 'manifest.json'].sort());
  assert.deepEqual(manifest.files.map(file => file.name).sort(), names.sort());
  for (const file of manifest.files) {
    const path = join(snapshot, file.name), bytes = await readFile(path);
    assert.equal(file.bytes, bytes.length);
    assert.equal(file.sha256, createHash('sha256').update(bytes).digest('hex'));
    if (process.platform !== 'win32') assert.equal((await stat(path)).mode & 0o777, 0o600);
  }
  if (process.platform !== 'win32') assert.equal((await stat(snapshot)).mode & 0o777, 0o700);
  assert.deepEqual(await writeSnapshot({ ...args, storageDomain: { get() { assert.fail('unexpected second capture'); } } }), { created: false });
});
