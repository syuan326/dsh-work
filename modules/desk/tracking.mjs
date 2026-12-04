const DAY_MS = 86_400_000;
const MAX_RECORDS = 500;
const MAX_DAYS = 365;
const MAX_TITLE = 200;
const MAX_PERSON = 120;
const MAX_NOTE = 4000;

export const trackingActions = Object.freeze(['waiting_list', 'waiting_save', 'renewal_list', 'renewal_save']);

function fail(code, message) {
  throw Object.assign(new Error(message), { code });
}
const invalid = message => fail('VALIDATION', message);
const lexical = (a, b) => a < b ? -1 : a > b ? 1 : 0;

function exact(value, fields, label) {
  if (value === null || typeof value !== 'object' ||
      ![null, Object.prototype].includes(Object.getPrototypeOf(value)) ||
      Object.keys(value).some(field => !fields.includes(field))) {
    invalid(`${label} 必须是对象且只能包含支持的字段`);
  }
}

function text(value, label, max, required = false) {
  if (!required && value == null) return '';
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) {
    invalid(`${label} 必须是${required ? '非空' : ''}文本且不超过 ${max} 字符`);
  }
  return value.trim();
}

function day(value, label, required = false) {
  if (!required && (value == null || value === '')) return null;
  if (typeof value !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) invalid(`${label} 必须是有效的 YYYY-MM-DD 日期`);
  const parsed = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) invalid(`${label} 必须是有效的 YYYY-MM-DD 日期`);
  return value;
}

function amountOf(value) {
  if (value == null || value === '') return null;
  if (typeof value !== 'string' || value.trim() !== value || !/^(?:0|[1-9][0-9]{0,8})(?:\.[0-9]{1,2})?$/.test(value)) {
    invalid('amount 必须是人民币元非负十进制字符串，整数最多 9 位，小数最多 2 位');
  }
  return value;
}

function choice(value, options, label) {
  if (!options.includes(value)) invalid(`${label} 必须是 ${options.join('/')} 之一`);
  return value;
}

function waitingFields(raw) {
  exact(raw, ['id', 'title', 'person', 'follow_up_on', 'note', 'status'], 'item');
  return {
    title: text(raw.title, 'title', MAX_TITLE, true),
    person: text(raw.person, 'person', MAX_PERSON),
    follow_up_on: day(raw.follow_up_on, 'follow_up_on'),
    note: text(raw.note, 'note', MAX_NOTE),
    status: choice(raw.status === undefined ? 'open' : raw.status, ['open', 'done'], 'status'),
  };
}

function renewalFields(raw) {
  exact(raw, ['id', 'title', 'expires_on', 'cancel_by', 'auto_renew', 'amount', 'note', 'status'], 'item');
  const autoRenew = raw.auto_renew === undefined ? false : raw.auto_renew;
  if (typeof autoRenew !== 'boolean') invalid('auto_renew 必须是布尔值');
  return {
    title: text(raw.title, 'title', MAX_TITLE, true),
    expires_on: day(raw.expires_on, 'expires_on', true),
    cancel_by: day(raw.cancel_by, 'cancel_by'),
    auto_renew: autoRenew,
    amount: amountOf(raw.amount),
    note: text(raw.note, 'note', MAX_NOTE),
    status: choice(raw.status === undefined ? 'active' : raw.status, ['active', 'inactive'], 'status'),
  };
}

function validId(value) {
  if (typeof value !== 'string' || value.length > 128 || !value.trim()) invalid('id 无效');
  return value;
}

function save(rows, args, fields, env) {
  exact(args, ['item', 'version'], '参数');
  const item = fields(args.item);
  const update = args.item.id !== undefined;
  let index = -1;
  if (update) {
    const recordId = validId(args.item.id);
    if (!Number.isSafeInteger(args.version) || args.version < 1) invalid('更新须提供正整数 version');
    index = rows.findIndex(row => row.id === recordId);
    if (index < 0) fail('NOT_FOUND', '记录不存在');
    if (rows[index].version !== args.version) fail('VERSION_CONFLICT', '记录已变化，请读取最新版本后重试');
    if (args.version === Number.MAX_SAFE_INTEGER) fail('CAPACITY', '记录版本已达上限');
  } else {
    if (args.version !== undefined) invalid('新建记录不能指定 version');
    if (rows.length >= MAX_RECORDS) fail('CAPACITY', `每类记录最多 ${MAX_RECORDS} 条`);
  }
  const previous = rows[index];
  const id = previous?.id ?? validId(env.id());
  if (!previous && rows.some(row => row.id === id)) fail('VERSION_CONFLICT', '生成的记录 ID 已存在，请重新发起操作');
  const record = {
    ...item,
    id,
    version: previous ? previous.version + 1 : 1,
    created_at: previous?.created_at ?? env.now,
    updated_at: env.now,
  };
  if (previous) rows[index] = record;
  else rows.push(record);
  return record;
}

function withDue(row, today) {
  return { ...row, due: row.status === 'open' && row.follow_up_on != null && row.follow_up_on <= today };
}

function withDeadline(row, today) {
  const deadline = row.cancel_by != null && row.cancel_by < row.expires_on ? row.cancel_by : row.expires_on;
  const days_left = (Date.parse(deadline + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / DAY_MS;
  return { ...row, deadline, days_left };
}

function waitingList(rows, args, today) {
  exact(args, ['view'], '参数');
  const view = choice(args.view === undefined ? 'open' : args.view, ['due', 'open', 'all'], 'view');
  const items = rows.map(row => withDue(row, today))
    .filter(row => view === 'all' || (view === 'due' ? row.due : row.status === 'open'))
    .sort((a, b) => lexical(a.follow_up_on ?? '\uffff', b.follow_up_on ?? '\uffff') || lexical(a.title, b.title) || lexical(a.id, b.id));
  return { today, items };
}

function renewalList(rows, args, today) {
  exact(args, ['view', 'days'], '参数');
  const view = choice(args.view === undefined ? 'active' : args.view, ['upcoming', 'active', 'all'], 'view');
  const days = args.days === undefined ? 30 : args.days;
  if (!Number.isSafeInteger(days) || days < 0 || days > MAX_DAYS) invalid(`days 必须是 0 至 ${MAX_DAYS} 的整数`);
  const items = rows.map(row => withDeadline(row, today))
    .filter(row => view === 'all' || (row.status === 'active' && (view !== 'upcoming' || row.days_left <= days)))
    .sort((a, b) => a.days_left - b.days_left || lexical(a.title, b.title) || lexical(a.id, b.id));
  return { today, items };
}

/**
 * Synchronous, scoped tracking reducer. The caller owns isolation, validation of
 * its { waiting, renewals } state container, cloning, commits and idempotency.
 * It supplies a scope-local today (YYYY-MM-DD), a current ISO timestamp now,
 * and id() returning a new UUID. Queries do not need now or id().
 *
 * Save takes { item, version? }, replaces the editable fields, and returns
 * { item } with metadata and display-only due or deadline/days_left. New items
 * omit id and version; updates send item.id and the current version. Optional
 * text is stored as '', absent optional dates/amount as null, auto_renew as false.
 * List returns { today, items }; waiting is ordered by follow-up (undated last),
 * renewal by earliest deadline, with deterministic title and id tie-breakers.
 * Negative days_left denotes overdue; zero denotes a deadline today.
 * Returned items have no shared mutable fields with persisted rows.
 */
export function applyTracking(action, args, state, env) {
  const today = day(env.today, 'today', true);
  switch (action) {
    case 'waiting_list': return waitingList(state.waiting, args, today);
    case 'waiting_save': return { item: withDue(save(state.waiting, args, waitingFields, env), today) };
    case 'renewal_list': return renewalList(state.renewals, args, today);
    case 'renewal_save': return { item: withDeadline(save(state.renewals, args, renewalFields, env), today) };
    default: return invalid('不支持的跟进或续期操作');
  }
}
