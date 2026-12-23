const MINUTE = 60_000;

export const NOTIFICATION_SOURCE = 'personal-workspace';
export const NOTIFICATION_KEY_PREFIX = 'workspace:planner';

const SCOPE_LABEL = { personal: '个人空间', work: '工作空间' };
const KIND_LABEL = { events: '日程', tasks: '待办' };

export function bellKeyForReminder(scope, reminderId) {
  return `${NOTIFICATION_KEY_PREFIX}:${scope}:${reminderId}`;
}

function partsOf(iso, timezone) {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return null;
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);
    const get = (type) => parts.find((part) => part.type === type)?.value || '';
    return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}`;
  } catch {
    return null;
  }
}

function formatLead(offsetMinutes) {
  if (offsetMinutes === 0) return '到点提醒';
  if (offsetMinutes % 1440 === 0) return `提前 ${offsetMinutes / 1440} 天提醒`;
  if (offsetMinutes % 60 === 0) return `提前 ${offsetMinutes / 60} 小时提醒`;
  return `提前 ${offsetMinutes} 分钟提醒`;
}

export function formatReminderNotification(reminder, { scope, timezone = 'Asia/Shanghai' } = {}) {
  const kind = reminder.kind === 'tasks' ? 'tasks' : 'events';
  const titleText = String(reminder.title || '').trim() || '未命名';
  const startText = partsOf(reminder.start, timezone) || String(reminder.start || '');
  const lead = formatLead(Number(reminder.offset_minutes) || 0);
  const scopeText = SCOPE_LABEL[scope] || scope;
  const body =
    kind === 'tasks'
      ? `${scopeText} · 待办截止于 ${startText} · ${lead}`
      : `${scopeText} · 日程将于 ${startText} 开始 · ${lead}`;
  return {
    key: bellKeyForReminder(scope, reminder.id),
    title: `${KIND_LABEL[kind]}提醒：${titleText}`,
    body,
    level: 'info',
    source: NOTIFICATION_SOURCE,
    deliverAt: new Date(reminder.run_at).toISOString(),
  };
}

function normalizeReminder(raw, scope) {
  if (!raw || typeof raw !== 'object') return null;
  if (scope !== 'personal' && scope !== 'work') return null;
  if (typeof raw.id !== 'string' || !raw.id || raw.id.length > 128) return null;
  if (raw.kind !== 'events' && raw.kind !== 'tasks') return null;
  if (typeof raw.title !== 'string') return null;
  if (!Number.isFinite(Date.parse(raw.run_at)) || !Number.isFinite(Date.parse(raw.start))) return null;
  if (!Number.isFinite(Number(raw.offset_minutes)) || Number(raw.offset_minutes) < 0) return null;
  return {
    id: raw.id,
    kind: raw.kind,
    owner_id: typeof raw.owner_id === 'string' ? raw.owner_id : '',
    title: raw.title,
    run_at: new Date(raw.run_at).toISOString(),
    start: new Date(raw.start).toISOString(),
    offset_minutes: Number(raw.offset_minutes),
  };
}

function normalizeEntry(entry) {
  if (!entry || typeof entry !== 'object') return null;
  if (typeof entry.key !== 'string' || !entry.key) return null;
  if (entry.scope !== 'personal' && entry.scope !== 'work') return null;
  if (typeof entry.planner_id !== 'string' || typeof entry.title !== 'string') return null;
  if (entry.kind !== 'events' && entry.kind !== 'tasks') return null;
  if (!Number.isFinite(Date.parse(entry.run_at)) || !Number.isFinite(Date.parse(entry.start))) return null;
  if (!Number.isFinite(Number(entry.offset_minutes)) || Number(entry.offset_minutes) < 0) return null;
  return {
    key: entry.key,
    scope: entry.scope,
    planner_id: entry.planner_id,
    kind: entry.kind,
    owner_id: typeof entry.owner_id === 'string' ? entry.owner_id : '',
    title: entry.title,
    run_at: entry.run_at,
    start: entry.start,
    offset_minutes: Number(entry.offset_minutes),
  };
}

function sameEntry(a, b) {
  return (
    a.key === b.key &&
    a.scope === b.scope &&
    a.planner_id === b.planner_id &&
    a.kind === b.kind &&
    a.owner_id === b.owner_id &&
    a.title === b.title &&
    a.run_at === b.run_at &&
    a.start === b.start &&
    a.offset_minutes === b.offset_minutes
  );
}

/**
 * Reconciles future planner reminders into the notification bell.
 *
 * State is intentionally owned here rather than in the bell: it prevents a
 * deleted or canceled bell item from being recreated for the same reminder,
 * and lets pending notifications be withdrawn when the source reminder is
 * removed, completed, or rescheduled.
 */
export function createReminderSync({
  planner,
  bell,
  state,
  timezone = 'Asia/Shanghai',
  scopes = ['personal', 'work'],
  now = () => Date.now(),
  lookbackMs = 2 * MINUTE,
} = {}) {
  async function syncOnce(nowMs = now()) {
    const current = await state.load();
    const tracked = new Map();
    for (const raw of Array.isArray(current?.entries) ? current.entries : []) {
      const entry = normalizeEntry(raw);
      if (entry) tracked.set(entry.key, entry);
    }

    const upcoming = new Map();
    const scannedScopes = new Set();
    for (const scope of scopes) {
      let result;
      try {
        result = await planner.call(scope, 'reminders', {
          at: new Date(nowMs - lookbackMs).toISOString(),
        });
      } catch {
        continue;
      }
      if (!result?.ok || !Array.isArray(result.value?.items)) continue;
      scannedScopes.add(scope);
      for (const raw of result.value.items) {
        const reminder = normalizeReminder(raw, scope);
        if (!reminder) continue;
        const key = bellKeyForReminder(scope, reminder.id);
        if (key.length > 160 || upcoming.has(key)) continue;
        upcoming.set(key, { scope, reminder });
      }
    }

    let changed = false;
    for (const [key, entry] of [...tracked]) {
      if (!scannedScopes.has(entry.scope)) continue;
      if (upcoming.has(key)) continue;
      const runAt = Date.parse(entry.run_at);
      if (runAt > nowMs) {
        // Still in the future but no longer produced by the planner: the
        // reminder was removed, completed, or edited. Withdraw only pending.
        try {
          await bell.removeByKey(key, { onlyPending: true });
        } catch {
          continue;
        }
      }
      tracked.delete(key);
      changed = true;
    }

    for (const [key, live] of upcoming) {
      const { scope, reminder } = live;
      const payload = formatReminderNotification(reminder, { scope, timezone });
      const entry = {
        key,
        scope,
        planner_id: reminder.id,
        kind: reminder.kind,
        owner_id: reminder.owner_id,
        title: reminder.title,
        run_at: payload.deliverAt,
        start: reminder.start,
        offset_minutes: reminder.offset_minutes,
      };
      const existing = tracked.get(key);
      if (existing && sameEntry(existing, entry)) continue;
      try {
        await bell.upsert(payload);
      } catch {
        continue;
      }
      tracked.set(key, entry);
      changed = true;
    }

    if (changed) await state.save({ version: 1, entries: [...tracked.values()] });
    return { upcoming: upcoming.size, tracked: tracked.size, changed };
  }

  return { syncOnce };
}
