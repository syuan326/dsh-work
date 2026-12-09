import { createHash } from 'node:crypto';
import { lstat, mkdir, mkdtemp, open, readdir, readFile, rename, rm } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, resolve } from 'node:path';

const workspaces = ['personal', 'work'];
const specs = [
  ...workspaces.flatMap(scope => [
    [`split_notes_${scope}`, ['state']],
    [`split_plans_${scope}`, ['state']],
    [`split_planner_${scope}`, ['events', 'tasks', 'save_receipts']],
    [`workspace_desk_${scope}`, ['state']],
  ]),
  ['personal_ledger', [], true],
];
const format = 'dsh-personal-workspace-backup-v1';
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const snapshotPattern = /^workspace-(\d{4}-\d{2}-\d{2})$/;
const expectedNames = specs.map(([name]) => `${name}.json`);
const clock = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
});

export function scheduledDay(now) {
  const parts = Object.fromEntries(clock.formatToParts(now).map(({ type, value }) => [type, value]));
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  // Before 03:00, the latest due snapshot belongs to the previous local day.
  return Number(parts.hour) >= 3 ? date : new Date(Date.parse(date) - 86_400_000).toISOString().slice(0, 10);
}

export function backupDirectory(configured, profile, env = process.env) {
  const base = profile?.dir || env.DSH_PROFILE_DIR || profile?.home || env.DSH_HOME;
  const directory = configured || (base && isAbsolute(base) ? join(base, 'backups', 'personal-workspace') : '');
  if (!isAbsolute(directory) || resolve(directory) === dirname(resolve(directory))) throw new Error('Backup needs an absolute, dedicated directory');
  return resolve(directory);
}

// These are domain snapshots, not copies of live files. No HTTP, model, credentials,
// mailbox tables or filesystem discovery. Read all committed domain views in one turn.
export function captureDomains(storageDomain) {
  return specs.map(([name, tables, hasGlobal]) => {
    const domain = storageDomain.get(name);
    if (!domain) throw new Error(`Backup storage domain unavailable: ${name}`);
    return [`${name}.json`, JSON.stringify({
      unit: { name, version: 1 },
      global: hasGlobal ? domain.global.get() : null,
      tables: Object.fromEntries(tables.map(table => [table, Object.fromEntries(domain.table(table).entries())])),
    }) + '\n'];
  });
}

async function ensurePrivate(directory) {
  const stat = await lstat(directory);
  if (!stat.isDirectory() || (process.platform !== 'win32' && ((stat.mode & 0o077) || stat.uid !== process.getuid()))) {
    throw new Error('Backup directory must be private and owned by this process user');
  }
}

async function syncDir(path) {
  if (process.platform === 'win32') return;
  const fd = await open(path, 'r');
  try { await fd.sync(); } finally { await fd.close(); }
}

async function putFile(directory, name, data) {
  const fd = await open(join(directory, name), 'wx', 0o600);
  try { await fd.writeFile(data); await fd.sync(); } finally { await fd.close(); }
}

async function existingSnapshot(directory, day) {
  try { await ensurePrivate(directory); } catch (error) { if (error.code === 'ENOENT') return false; throw error; }
  const marker = join(directory, 'manifest.json');
  if (!(await lstat(marker)).isFile()) throw new Error('Invalid backup manifest file');
  const manifest = JSON.parse(await readFile(marker, 'utf8'));
  if (manifest.format !== format || manifest.scheduled_date !== day || !Array.isArray(manifest.files) ||
      manifest.files.length !== expectedNames.length || !expectedNames.every(name => manifest.files.some(file => file?.name === name && /^[0-9a-f]{64}$/.test(file.sha256)))) {
    throw new Error('Invalid backup manifest');
  }
  if ((await readdir(directory)).length !== expectedNames.length + 1) throw new Error('Unexpected files in backup snapshot');
  for (const name of expectedNames) {
    const stat = await lstat(join(directory, name));
    if (!stat.isFile() || stat.size !== manifest.files.find(file => file.name === name).bytes) throw new Error('Incomplete backup snapshot');
  }
  return true;
}

// Rotate only completed snapshots owned by this format. Ignore unrelated data,
// symlinks, and incomplete generations. Run only after a successful publication.
async function rotate(directory, retain) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const day = snapshotPattern.exec(entry.name)?.[1];
    if (!day || !entry.isDirectory()) continue;
    const path = join(directory, entry.name);
    try { if (await existingSnapshot(path, day)) found.push(entry.name); } catch { /* not a complete snapshot */ }
  }
  for (const name of found.sort().reverse().slice(retain)) {
    const path = join(directory, name);
    if (dirname(path) === directory && basename(path) === name && snapshotPattern.test(name)) {
      await rm(path, { recursive: true });
    }
  }
}

export async function writeSnapshot({ directory, storageDomain, day, now, retain = 30 }) {
  directory = resolve(directory);
  if (!datePattern.test(day) || !Number.isSafeInteger(retain) || retain < 1) throw new Error('Invalid backup slot or retention');
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await ensurePrivate(directory);
  const final = join(directory, `workspace-${day}`);
  if (await existingSnapshot(final, day)) {
    await rotate(directory, retain);
    return { created: false };
  }
  const files = captureDomains(storageDomain);
  const payload = {
    format, scheduled_date: day, created_at: now.toISOString(),
    files: files.map(([name, data]) => ({ name, bytes: Buffer.byteLength(data), sha256: createHash('sha256').update(data).digest('hex') })),
  };
  const stage = await mkdtemp(join(directory, '.pending-'));
  let published = false;
  try {
    for (const [name, data] of files) await putFile(stage, name, data);
    await putFile(stage, 'manifest.json', JSON.stringify(payload, null, 2) + '\n');
    await syncDir(stage);
    try { await rename(stage, final); } catch (error) {
      if (['EEXIST', 'ENOTEMPTY', 'EPERM'].includes(error.code) && await existingSnapshot(final, day)) return { created: false };
      throw error;
    }
    published = true;
    await syncDir(directory);
    await rotate(directory, retain);
    return { created: true };
  } finally {
    if (!published && dirname(stage) === directory && basename(stage).startsWith('.pending-')) await rm(stage, { recursive: true, force: true });
  }
}

export function startBackup({ directory, storageDomain, now = () => new Date(), onError, onSaved, every = setInterval }) {
  let active, lastDay, stopped = false, reported = false;
  function tick() {
    if (active || stopped) return active;
    const instant = now(), day = scheduledDay(instant);
    if (day === lastDay) return;
    active = writeSnapshot({ directory, storageDomain, day, now: instant }).then(result => {
      lastDay = day;
      reported = false;
      if (result.created) onSaved?.(day);
    }, error => {
      if (!reported) onError?.(error);
      reported = true;
    }).finally(() => { active = undefined; });
    return active;
  }
  const timer = every(tick, 30_000);
  timer.unref?.();
  void tick();
  return async () => { stopped = true; clearInterval(timer); await active; };
}
