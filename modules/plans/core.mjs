import { randomUUID, createHash } from 'node:crypto';

export const SCOPES = ['personal', 'work'];
export const ACTIONS = ['summary', 'calendar', 'usage', 'save', 'delete', 'checkin', 'undo_checkin'];
export const UI_ACTIONS = [...ACTIONS, 'backup_export', 'backup_preview', 'backup_restore'];
export const LIMITS = { plans: 200, checkins: 50000, receipts: 2000, bytes: 16 * 1024 * 1024 };
export const BACKUP_BODY_BYTES = LIMITS.bytes + 8192;
const DAY = 86400000;
const EMPTY = () => ({ plans: [], checkins: [], receipts: [] });
const clone = value => structuredClone(value);
const fail = (code, message) => { throw Object.assign(new Error(message), { code }); };
const object = value => value && typeof value === 'object' && !Array.isArray(value);
function exact(value, keys) {
  if (!object(value) || Object.keys(value).some(k => !keys.includes(k))) fail('VALIDATION', '参数包含未知字段或不是对象');
}
function text(value, max, fallback) {
  if (value === undefined && fallback !== undefined) return fallback;
  if (typeof value !== 'string' || value.length > max) fail('VALIDATION', `文本长度不能超过 ${max}`);
  return value;
}
function day(value) {
  if (typeof value !== 'string' || !/^20\d\d-\d{2}-\d{2}$/.test(value)) fail('VALIDATION', '日期必须为 YYYY-MM-DD，年份限 2000–2099');
  const ms = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== value) fail('VALIDATION', '日期不存在');
  return value;
}
const shift = (date, n) => new Date(Date.parse(date + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
const weekday = date => (new Date(date + 'T00:00:00Z').getUTCDay() + 6) % 7;
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  return object(value) ? Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])])) : value;
}
export function matches(plan, date, history = false) {
  if (plan.status !== 'active') {
    const cutoff = plan._paused_at || plan._completed_at;
    if (!history || !cutoff || date > cutoff) return false;
  }
  if (history && (plan._paused_ranges || []).some(r => r.start <= date && date <= r.end)) return false;
  return plan.start_date <= date && (!plan.end_date || date <= plan.end_date) && (plan.frequency === 'daily' || plan.weekdays.includes(weekday(date)));
}
function wasScheduled(plan, date, hasCheckin) {
  // A persisted check-in is evidence that this date was actionable before a
  // pause/backdated projection changed. Never invent an unlogged paused day.
  return hasCheckin || matches(plan, date, true);
}
function cleanItem(raw) {
  exact(raw, ['id', 'title', 'description', 'content', 'start_date', 'end_date', 'frequency', 'weekdays', 'status', 'reminder_enabled']);
  if (raw.reminder_enabled !== undefined && raw.reminder_enabled !== false) fail('VALIDATION', '没有自动提醒，不支持开启 reminder_enabled');
  const title = text(raw.title, 120).trim();
  if (!title) fail('VALIDATION', '标题不能为空');
  const start_date = day(raw.start_date), end_date = raw.end_date == null ? null : day(raw.end_date);
  if (end_date && end_date < start_date) fail('VALIDATION', '结束日期不能早于开始日期');
  const frequency = raw.frequency ?? 'daily', status = raw.status ?? 'active';
  if (!['daily', 'weekly'].includes(frequency) || !['active', 'paused', 'completed'].includes(status)) fail('VALIDATION', '周期或状态无效');
  const days = raw.weekdays ?? [];
  if (!Array.isArray(days) || days.length > 7 || days.some(n => !Number.isInteger(n) || n < 0 || n > 6)) fail('VALIDATION', '星期须为 0（周一）到 6（周日）');
  const weekdays = frequency === 'daily' ? [] : [...new Set(days)].sort();
  if (frequency === 'weekly' && !weekdays.length) fail('VALIDATION', '每周计划至少选择一天');
  return { title, description: text(raw.description, 4000, ''), content: text(raw.content, 50000, ''), start_date, end_date, frequency, weekdays, status };
}
function statsFor(plans, checkins, today, trends) {
  const recentStart = shift(today, -6), previousStart = shift(today, -13);
  return Object.fromEntries(plans.map(plan => {
    const logs = new Map(checkins.filter(c => c.plan_id === plan.id).map(c => [c.date, c.status]));
    const recent = { done: 0, scheduled: 0 }, previous = { done: 0, scheduled: 0 };
    let scheduled_count = 0, done_count = 0, skipped_count = 0, longest_streak = 0, run = 0;
    const last = plan.end_date && plan.end_date < today ? plan.end_date : today;
    for (let date = plan.start_date; date <= last; date = shift(date, 1)) {
      const status = logs.get(date);
      if (!wasScheduled(plan, date, logs.has(date))) continue;
      scheduled_count++;
      if (trends && date >= previousStart) {
        const period = date >= recentStart ? recent : previous;
        period.scheduled++;
        if (status === 'done') period.done++;
      }
      if (status === 'done') { done_count++; run++; }
      else { if (status === 'skipped') skipped_count++; run = 0; }
      longest_streak = Math.max(longest_streak, run);
    }
    if (trends) trends[plan.id] = { recent, previous };
    return [plan.id, { scheduled_count, done_count, skipped_count, completion_rate: scheduled_count ? Math.round(done_count / scheduled_count * 100) : 0, current_streak: run, longest_streak, today_status: logs.get(today) ?? null }];
  }));
}
function transition(previous, item, today) {
  const ranges = clone(previous?._paused_ranges || []);
  if (previous?.status === 'paused' && item.status !== 'paused') {
    const start = previous._paused_at, end = shift(today, -1);
    if (start && start <= end) ranges.push({ start, end });
  }
  if (previous?.status === 'completed' && item.status === 'active') {
    const start = previous._completed_at ? shift(previous._completed_at, 1) : today, end = shift(today, -1);
    if (start <= end) ranges.push({ start, end });
  }
  if (item.status === 'paused') item._paused_at = previous?._paused_at || today;
  if (item.status === 'completed') item._completed_at = previous?._completed_at || today;
  if (ranges.length) item._paused_ranges = ranges;
  return item;
}
function usage(state) {
  const counts = { plans: state.plans.length, checkins: state.checkins.length, receipts: state.receipts.length, bytes: Buffer.byteLength(JSON.stringify(state)) };
  return { counts, limits: { ...LIMITS } };
}
function backupId(id) {
  if (typeof id !== 'string' || !id || id.length > 128) fail('BACKUP_INVALID', '计划备份包含无效记录编号');
}
function backupVersion(version) {
  if (!Number.isSafeInteger(version) || version < 1) fail('BACKUP_INVALID', '计划备份包含无效版本');
}
function backupIso(stamp) {
  if (typeof stamp !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(stamp) || !Number.isFinite(Date.parse(stamp)) || new Date(stamp).toISOString() !== stamp) fail('BACKUP_INVALID', '计划备份包含无效时间');
}
function validatePlan(plan) {
  const { id, version, created_at, updated_at, _paused_at, _completed_at, _paused_ranges, ...fields } = plan;
  backupId(id); backupVersion(version); backupIso(created_at); backupIso(updated_at);
  if (JSON.stringify(canonical(fields)) !== JSON.stringify(canonical(cleanItem(fields)))) fail('BACKUP_INVALID', '计划备份包含不完整的计划');
  if (_paused_at !== undefined) day(_paused_at);
  if (_completed_at !== undefined) day(_completed_at);
  if (_paused_ranges !== undefined) {
    if (!Array.isArray(_paused_ranges)) fail('BACKUP_INVALID', '暂停历史无效');
    for (const r of _paused_ranges) { exact(r, ['start', 'end']); if (day(r.start) > day(r.end)) fail('BACKUP_INVALID', '暂停日期范围无效'); }
  }
}
function validateCheckin(item) {
  exact(item, ['plan_id', 'date', 'status', 'note', 'version']);
  backupId(item.plan_id); day(item.date); backupVersion(item.version); text(item.note, 1000);
  if (!['done', 'skipped'].includes(item.status)) fail('BACKUP_INVALID', '打卡状态无效');
}
function validateBackup(backup, scope, timezone) {
  exact(backup, ['format', 'version', 'module', 'scope', 'exported_at', 'timezone', 'state']);
  if (backup.format !== 'dsh-workspace-backup' || backup.version !== 1 || backup.module !== 'plans' || backup.scope !== scope) fail('BACKUP_SCOPE', '请选择同一分区、同一模块的 v1 计划备份');
  if (backup.timezone !== timezone) fail('BACKUP_TIMEZONE', '备份时区与当前计划时区不同；请先核对配置');
  backupIso(backup.exported_at);
  const state = backup.state;
  exact(state, ['plans', 'checkins', 'receipts']);
  if (!['plans', 'checkins', 'receipts'].every(key => Array.isArray(state[key]))) fail('BACKUP_INVALID', '备份数据不完整');
  const report = usage(state);
  if (Object.keys(report.counts).some(key => report.counts[key] > LIMITS[key])) fail('CAPACITY', '备份超过此版本的容量上限');
  const plans = new Set(), checkins = new Set(), receipts = new Set();
  for (const plan of state.plans) {
    if (!object(plan)) fail('BACKUP_INVALID', '计划记录无效');
    validatePlan(plan);
    if (plans.has(plan.id)) fail('BACKUP_INVALID', '备份计划编号重复');
    plans.add(plan.id);
  }
  for (const item of state.checkins) {
    validateCheckin(item);
    const key = JSON.stringify([item.plan_id, item.date]);
    if (!plans.has(item.plan_id) || checkins.has(key)) fail('BACKUP_INVALID', '打卡所属计划不存在或日期重复');
    checkins.add(key);
  }
  for (const r of state.receipts) {
    exact(r, ['key', 'fingerprint', 'value']);
    if (typeof r.key !== 'string' || !/^[A-Za-z0-9._:-]{1,128}$/.test(r.key) || receipts.has(r.key) || typeof r.fingerprint !== 'string' || !/^[0-9a-f]{64}$/.test(r.fingerprint)) fail('BACKUP_INVALID', '防重复写入回执无效');
    receipts.add(r.key);
    const v = r.value;
    if (!object(v)) fail('BACKUP_INVALID', '回执内容无效');
    if (Object.hasOwn(v, 'plan')) {
      if (!object(v.plan)) fail('BACKUP_INVALID', '回执计划无效');
      validatePlan(v.plan);
      if (Object.hasOwn(v, 'item')) {
        exact(v, ['item', 'plan']); validateCheckin(v.item);
        if (v.item.plan_id !== v.plan.id) fail('BACKUP_INVALID', '回执打卡与计划不匹配');
      } else {
        exact(v, ['deleted', 'plan_id', 'date', 'plan']); day(v.date);
        if (typeof v.deleted !== 'boolean' || v.plan_id !== v.plan.id) fail('BACKUP_INVALID', '撤销回执无效');
      }
    } else if (Object.hasOwn(v, 'item')) {
      exact(v, ['item']); if (!object(v.item)) fail('BACKUP_INVALID', '回执计划无效'); validatePlan(v.item);
    } else {
      exact(v, ['deleted', 'id']); backupId(v.id); if (v.deleted !== true) fail('BACKUP_INVALID', '删除回执无效');
    }
  }
  return report;
}
export function createPlansCore({ stores, timezone = 'Asia/Shanghai', now = () => new Date() }) {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' });
  let queue = Promise.resolve();
  const backupPreviews = new Map(); // One short-lived browser preview per module and space.
  function todayAt() {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(now())).map(p => [p.type, p.value]));
    return day(`${parts.year}-${parts.month}-${parts.day}`);
  }
  async function run(scope, action, args) {
    if (!SCOPES.includes(scope) || !UI_ACTIONS.includes(action)) fail('VALIDATION', '空间或操作无效');
    const table = stores[scope];
    const state = clone(table.get('current') || EMPTY());
    if (action === 'usage') { exact(args, []); return usage(state); }
    if (action === 'backup_export') {
      exact(args, []);
      return { format: 'dsh-workspace-backup', version: 1, module: 'plans', scope, timezone, exported_at: new Date(now()).toISOString(), state };
    }
    if (action === 'backup_preview' || action === 'backup_restore') {
      exact(args, action === 'backup_preview' ? ['backup'] : ['backup', 'confirmation_id']);
      const report = validateBackup(args.backup, scope, timezone);
      const fingerprint = createHash('sha256').update(JSON.stringify(args.backup)).digest('hex');
      const empty = state.plans.length === 0 && state.checkins.length === 0 && state.receipts.length === 0;
      if (action === 'backup_preview') {
        const confirmation_id = empty ? randomUUID() : null;
        if (empty) backupPreviews.set(scope, { confirmation_id, fingerprint, expires: Date.now() + 10 * 60_000 });
        return { ...report, scope, confirmation_id, can_restore: empty };
      }
      const preview = backupPreviews.get(scope);
      if (!preview || preview.confirmation_id !== args.confirmation_id || preview.fingerprint !== fingerprint || preview.expires <= Date.now()) {
        fail('BACKUP_CHANGED', '备份或预览已变化或过期，请重新预览');
      }
      if (!empty) {
        if (JSON.stringify(canonical(state)) === JSON.stringify(canonical(args.backup.state))) return { restored: true, unchanged: true, scope };
        fail('BACKUP_NOT_EMPTY', '当前分区已有计划、打卡或回执，不允许覆盖或合并');
      }
      await table.put('current', args.backup.state);
      return { restored: true, scope };
    }
    exact(args, action === 'summary' ? [] : action === 'calendar' ? ['year', 'month'] : action === 'save' ? ['item', 'version', 'request_id'] : action === 'delete' ? ['id', 'version', 'request_id'] : action === 'checkin' ? ['id', 'date', 'status', 'note', 'version', 'request_id', 'today_only'] : ['id', 'date', 'version', 'request_id']);
    const write = !['summary', 'calendar'].includes(action);
    let fingerprint;
    if (write) {
      if (typeof args.request_id !== 'string' || !/^[A-Za-z0-9._:-]{1,128}$/.test(args.request_id)) fail('REQUEST_ID_REQUIRED', '写入前请先生成并保存稳定 request_id（1–128 ASCII 字母数字或 ._:-），重试使用同键同参数');
      fingerprint = createHash('sha256').update(JSON.stringify(canonical({ action, args }))).digest('hex');
      const receipt = state.receipts.find(r => r.key === args.request_id);
      if (receipt) {
        if (receipt.fingerprint !== fingerprint) fail('IDEMPOTENCY_CONFLICT', '请求键已用于不同参数或操作');
        return clone(receipt.value);
      }
      if (state.receipts.length >= LIMITS.receipts) fail('CAPACITY', '幂等收据容量已满；为避免重复写入不会自动淘汰');
    }
    const today = todayAt();
    if (action === 'checkin' && args.today_only !== undefined) {
      if (args.today_only !== true) fail('VALIDATION', 'today_only 只允许 true');
      if (args.date !== today) fail('DAY_CHANGED', '日期已变更，请刷新后重新确认今天的打卡。');
    }
    if (!write) {
      const plans = state.plans.slice().sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id));
      const trends = action === 'summary' ? Object.create(null) : null;
      const stats = statsFor(plans, state.checkins, today, trends);
      if (action === 'summary') {
        const today_checkins = Object.fromEntries(state.checkins.filter(c => c.date === today).map(c => [c.plan_id, c.status]));
        return { plans, stats, trends: { ...trends }, today, today_scheduled: plans.filter(p => wasScheduled(p, today, Object.hasOwn(today_checkins, p.id))).map(p => p.id), today_checkins, timezone };
      }
      const { year, month } = args;
      if (!Number.isInteger(year) || year < 2000 || year > 2099 || !Number.isInteger(month) || month < 1 || month > 12) fail('VALIDATION', '年月限 2000–2099 年、1–12 月');
      const prefix = `${year}-${String(month).padStart(2, '0')}`;
      const checkins = state.checkins.filter(c => c.date.startsWith(prefix)), days = {};
      for (let n = 1; n <= new Date(Date.UTC(year, month, 0)).getUTCDate(); n++) {
        const date = `${prefix}-${String(n).padStart(2, '0')}`;
        const logged = Object.fromEntries(checkins.filter(c => c.date === date).map(c => [c.plan_id, c.status]));
        const scheduled = plans.filter(p => date <= today ? wasScheduled(p, date, Object.hasOwn(logged, p.id)) : matches(p, date)).map(p => p.id);
        days[date] = { scheduled, checkins: Object.fromEntries(scheduled.filter(id => Object.hasOwn(logged, id)).map(id => [id, logged[id]])) };
      }
      return { year, month, days, checkins, stats };
    }
    const timestamp = new Date(now()).toISOString();
    let value;
    const id = action === 'save' ? args.item?.id : args.id;
    if (id !== undefined && (typeof id !== 'string' || !id || id.length > 128)) fail('VALIDATION', '计划 ID 无效');
    let plan = state.plans.find(p => p.id === id);
    if (action !== 'save' || id !== undefined) {
      if (!plan) fail('NOT_FOUND', '计划不存在');
      if (!Number.isSafeInteger(args.version) || args.version !== plan.version) fail('VERSION_CONFLICT', '计划版本已变化，请刷新后重试');
    } else if (args.version !== undefined) fail('VALIDATION', '新建计划不能指定 version');
    if (action === 'save') {
      const item = cleanItem(args.item);
      if (plan && state.checkins.some(c => c.plan_id === plan.id) && ['start_date', 'end_date', 'frequency', 'weekdays'].some(k => JSON.stringify(plan[k]) !== JSON.stringify(item[k]))) fail('CYCLE_FROZEN', '已有打卡后不能修改日期或周期；请新建计划保留历史');
      if (!plan && state.plans.length >= LIMITS.plans) fail('CAPACITY', '最多保存 200 个计划');
      const saved = { ...transition(plan, item, today), id: plan?.id || randomUUID(), version: (plan?.version || 0) + 1, created_at: plan?.created_at || timestamp, updated_at: timestamp };
      if (plan) state.plans[state.plans.indexOf(plan)] = saved; else state.plans.push(saved);
      value = { item: saved };
    } else if (action === 'delete') {
      state.plans = state.plans.filter(p => p.id !== id);
      state.checkins = state.checkins.filter(c => c.plan_id !== id);
      value = { deleted: true, id };
    } else {
      const date = day(args.date);
      if (date > today || date < shift(today, -365)) fail('VALIDATION', '只能记录或撤销今天及过去 365 天内的打卡');
      const existing = state.checkins.find(c => c.plan_id === id && c.date === date);
      if (action === 'checkin') {
        if (!['done', 'skipped'].includes(args.status)) fail('VALIDATION', '打卡状态只能为 done/skipped');
        if (!(date < today ? wasScheduled(plan, date, !!existing) : matches(plan, date))) fail('NOT_SCHEDULED', '该日期不在计划执行日内');
        const note = text(args.note, 1000, '');
        if (!existing && state.checkins.length >= LIMITS.checkins) fail('CAPACITY', '打卡记录容量已满');
        const item = { plan_id: id, date, status: args.status, note, version: (existing?.version || 0) + 1 };
        if (existing) state.checkins[state.checkins.indexOf(existing)] = item; else state.checkins.push(item);
        value = { item };
      } else {
        state.checkins = state.checkins.filter(c => !(c.plan_id === id && c.date === date));
        value = { deleted: !!existing, plan_id: id, date };
      }
      plan.version++;
      plan.updated_at = timestamp;
      value.plan = clone(plan);
    }
    state.receipts.push({ key: args.request_id, fingerprint, value: clone(value) });
    if (Buffer.byteLength(JSON.stringify(state)) > LIMITS.bytes) fail('CAPACITY', '存储容量超过 16 MiB');
    await table.put('current', state);
    return clone(value);
  }
  return {
    call(scope, action, args = {}) {
      let input;
      try { input = clone(args); } catch { return Promise.resolve({ ok: false, error: { code: 'VALIDATION', message: '参数必须为可序列化数据' } }); }
      const result = queue.then(() => run(scope, action, input)).then(value => ({ ok: true, value }), error => ({ ok: false, error: { code: error.code || 'STORAGE_ERROR', message: error.code ? error.message : '存储失败，请使用同一请求键重试' } }));
      queue = result.then(() => undefined);
      return result;
    },
    async idle() { await queue; },
  };
}
