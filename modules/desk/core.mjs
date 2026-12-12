import { randomUUID } from 'node:crypto';
import { applyTracking, trackingActions } from './tracking.mjs';
import { digest, fail, fields, normalizeExtracted, previewInput, renderMeetingNote, text } from './meeting.mjs';
import { sameModel } from './meeting-models.mjs';
import { collectToday } from './today.mjs';

export const SCOPES = ['personal', 'work'];
export const ACTIONS = [...trackingActions, 'today', 'search', 'meeting_models', 'meeting_list', 'meeting_get', 'meeting_preview', 'meeting_apply'];
export const WRITES = new Set(['waiting_save', 'renewal_save', 'meeting_apply']);
const MAX_RECEIPTS = 1500, MAX_MEETINGS = 250, MAX_STATE_BYTES = 12 * 1024 * 1024;
const ERRORS = new Set(['VALIDATION','NOT_FOUND','VERSION_CONFLICT','CAPACITY','CLOSING','CONSENT_REQUIRED','MODEL_RESULT','MODEL_FAILED','MODEL_CHANGED','MODEL_UNAVAILABLE','MODEL_CATALOG_FAILED','BUSY','IDEMPOTENCY_CONFLICT','SELECTION_LOCKED','APPLY_INCOMPLETE']);
const canonical = v => Array.isArray(v) ? v.map(canonical) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(key => [key,canonical(v[key])])) : v;
const requestId = value => {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9._:-]{1,128}$/.test(value)) fail('VALIDATION', '需要可安全重试的 request_id。');
  return value;
};
const publicMeeting = ({ id, title, items, created_at, locked_ids, applied, rejected, analysis_model }) => ({ id, title, items, created_at, locked_ids, applied: !!locked_ids && applied.length === locked_ids.length, results: applied, rejected, analysis_model: analysis_model ?? null });
const emptyState = () => ({ waiting: [], renewals: [], meetings: [], receipts: [] });

export function createDesk({ stores, extract, models, addTask, saveNote, planner, plans, notes, timezone = 'Asia/Shanghai', now = () => new Date(), id = randomUUID }) {
  const clock = new Intl.DateTimeFormat('en-CA', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const queues = new Map(), previews = new Map(), calls = new Set(), stop = new AbortController();
  let closing = false;
  function enqueue(scope, fn) {
    const promise = (queues.get(scope) || Promise.resolve()).then(fn);
    queues.set(scope, promise.then(() => undefined, () => undefined));
    return promise;
  }
  function time() {
    const date = new Date(now());
    const parts = Object.fromEntries(clock.formatToParts(date).map(p => [p.type,p.value]));
    return { today: `${parts.year.padStart(4, '0')}-${parts.month}-${parts.day}`, now: date.toISOString(), id };
  }
  async function stateOf(scope) { return structuredClone(await stores[scope].get('current') || emptyState()); }
  async function persist(scope, state) {
    if (Buffer.byteLength(JSON.stringify(state), 'utf8') > MAX_STATE_BYTES) fail('CAPACITY', '本分区办公台容量已满；未覆盖旧记录。');
    await stores[scope].put('current', state);
  }
  async function preview(scope, args, signal) {
    const { title, source, hash, model, expectedDefault } = previewInput(args);
    const selection = await models.resolve(model, expectedDefault);
    const analysis_model = { provider:selection.provider, model:selection.model };
    const reuse = candidate => candidate && (candidate.locked_ids ||
      (candidate.analysis_model ? sameModel(candidate.analysis_model, analysis_model) : !model));
    const reuseResult = candidate => ({ ...publicMeeting(candidate), reused:true });
    const existing = (await stateOf(scope)).meetings.find(m => m.hash === hash);
    if (reuse(existing)) return reuseResult(existing);
    const active = previews.get(scope);
    if (active?.hash === hash && sameModel(active.model, analysis_model)) return active.promise;
    if (active) fail('BUSY', '本分区已有纪要正在拆解，请稍后重试。');
    const promise = (async () => {
      if (!existing && (await stateOf(scope)).meetings.length >= MAX_MEETINGS) fail('CAPACITY', '本分区最多保存 250 份纪要预览。');
      if (signal.aborted) fail('MODEL_FAILED', '纪要拆解已取消。');
      let extracted;
      try { extracted = await extract({ title, source, signal, selection }); }
      catch { fail('MODEL_FAILED', '所选模型未能完成纪要拆解，请重试或改选模型。'); }
      if (signal.aborted) fail('MODEL_FAILED', '纪要拆解已取消。');
      const { items, rejected } = normalizeExtracted(extracted, source, id);
      if (!items.length) return { id:null, title, items, applied:false, locked_ids:null, rejected, analysis_model, reused:false };
      return enqueue(scope, async () => {
        if (signal.aborted) fail('MODEL_FAILED', '纪要拆解已取消。');
        const state = await stateOf(scope);
        // Never reset an already-confirmed selection, even if confirmation arrived during extraction.
        const previous = state.meetings.find(m => m.hash === hash);
        if (reuse(previous)) return { ...reuseResult(previous), discarded:true };
        if (!previous && state.meetings.length >= MAX_MEETINGS) fail('CAPACITY', '本分区最多保存 250 份纪要预览。');
        const draft = { id:previous?.id ?? id(), title, hash, items, rejected, analysis_model, created_at:time().now, locked_ids:null, apply_request_id:null, applied:[] };
        // Replace only an unconfirmed draft. Old item IDs cannot approve the replacement.
        state.meetings = [draft, ...state.meetings.filter(m => m !== previous)];
        await persist(scope, state);
        return { ...publicMeeting(draft), reused:false };
      });
    })();
    previews.set(scope, { hash, model:analysis_model, promise });
    try { return await promise; }
    finally { if (previews.get(scope)?.promise === promise) previews.delete(scope); }
  }
  async function applyMeeting(scope, state, args, context) {
    fields(args, ['id','selected_ids','request_id']);
    const key = requestId(args.request_id);
    const meeting = state.meetings.find(m => m.id === text(args.id,128,'纪要 ID'));
    if (!meeting) fail('NOT_FOUND', '没有找到本分区的该份纪要。');
    if (!Array.isArray(args.selected_ids) || !args.selected_ids.length || args.selected_ids.length > 30 || args.selected_ids.some(entry => typeof entry !== 'string')) fail('VALIDATION', '请选择至少一条本纪要中的有效记录。');
    const selected = new Set(args.selected_ids);
    const items = meeting.items.filter(item => selected.has(item.id));
    if (items.length !== selected.size || selected.size !== args.selected_ids.length) fail('VALIDATION', '所选记录包含重复或不属于这份纪要的标识。');
    const selectedIds = items.map(item => item.id);
    if (state.receipts.some(r => r.key === key) || state.meetings.some(m => m !== meeting && m.apply_request_id === key)) fail('IDEMPOTENCY_CONFLICT','此请求标识已用于其他写入。');
    if (meeting.locked_ids) {
      if (JSON.stringify(meeting.locked_ids) !== JSON.stringify(selectedIds)) fail('SELECTION_LOCKED','已确认过不同的选择。请恢复之前的选择，不会再次创建已保存项。');
      if (meeting.applied.length === items.length) return { applied: meeting.applied };
    } else {
      meeting.locked_ids = selectedIds;
      meeting.apply_request_id = key;
      // Persist the user's selection before touching any other storage domain.
      await persist(scope, state);
    }
    const pending = () => items.filter(item => !meeting.applied.some(r => r.id === item.id));
    const saved = (item, target_id) => ({ id: item.id, kind: item.kind, status: 'saved', target_id });
    try {
      const entriesForNote = pending().filter(item => item.kind !== 'waiting' && item.kind !== 'task');
      if (entriesForNote.length) {
        const result = await saveNote(scope, `meeting-${digest(meeting.id)}`, {
          title: `纪要 · ${meeting.title}`.slice(0,200), content: renderMeetingNote(entriesForNote), tags: ['meeting-minutes'], pinned: false, archived: false,
        });
        if (!result.ok) fail('APPLY_INCOMPLETE', '纪要笔记暂未完成。请检查笔记容量或存储状态后继续原选择。');
        meeting.applied.push(...entriesForNote.map(item => saved(item, result.value.item.id)));
        await persist(scope, state);
      }
      for (const item of pending()) {
        const note = [`来自纪要：${meeting.title}`, item.person && `相关人：${item.person}`, item.due_on && `原文日期：${item.due_on}`, `原文：${item.evidence}`].filter(Boolean).join('\n');
        if (item.kind === 'task') {
          const key = `meeting-${digest(`${meeting.id}/${item.id}`)}`;
          const result = await addTask(scope, key, { title: item.title, description: note, tags: ['meeting-minutes'], project: meeting.title, ...(item.due_on ? { due_on: item.due_on } : {}) });
          meeting.applied.push(saved(item, result.item.id));
        } else {
          const result = applyTracking('waiting_save', { item: { title: item.title, person: item.person, follow_up_on: item.due_on, note } }, state, context);
          meeting.applied.push(saved(item, result.item.id));
        }
        await persist(scope, state);
      }
    } catch (error) {
      fail('APPLY_INCOMPLETE', error?.code === 'APPLY_INCOMPLETE' ? error.message : '部分所选项目可能已保存。请原样重试已确认的选择，不会重复创建已记录项。');
    }
    return { applied: meeting.applied };
  }
  async function search(scope, state, args) {
    fields(args, ['query']);
    const query = text(args.query, 120, '搜索关键词').toLowerCase();
    const matches = row => [row.title, row.description, row.project, row.note, row.person, row.content, ...(row.tags || [])]
      .some(value => typeof value === 'string' && value.toLowerCase().includes(query));
    const read = async (service, action, params) => {
      const result = await service.call(scope, action, params);
      if (!result.ok) throw new Error();
      return result.value;
    };
    const section = async (name, load) => {
      try {
        const found = await load();
        const items = found.slice(0, 10).map(({id, title}) => ({id, title}));
        return [name, { count: found.length, items }];
      } catch { return [name, { unavailable: true }]; }
    };
    // Project titles only. Never query another partition, mailbox or financial data.
    const sections = await Promise.all([
      ...['tasks', 'events'].map(kind => section(kind, async () =>
        (await read(planner, 'list', { kind })).items.filter(matches))),
      section('notes', async () => (await read(notes, 'list', { query, archived: 'all' })).notes),
      section('plans', async () => (await read(plans, 'summary', {})).plans.filter(matches)),
      section('waiting', () => state.waiting.filter(matches)),
      section('subscriptions', () => state.renewals.filter(matches)),
    ]);
    return { sections: Object.fromEntries(sections) };
  }
  async function run(scope, action, args) {
    const state = await stateOf(scope);
    if (action === 'meeting_list') {
      fields(args, []);
      return { items: state.meetings.slice(0,30).map(m => {
        const { id, title, created_at, locked_ids, applied } = publicMeeting(m);
        return { id, title, created_at, locked_ids, applied };
      }) };
    }
    if (action === 'meeting_get') {
      fields(args, ['id']);
      const id = text(args.id,128,'纪要 ID'), meeting = state.meetings.find(m => m.id === id);
      if (!meeting) fail('NOT_FOUND','没有找到本分区的该份纪要。');
      return publicMeeting(meeting);
    }
    const context = time();
    if (action === 'search') return search(scope, state, args);
    if (action === 'today') {
      fields(args, ['days']);
      const days = args.days === undefined ? 7 : args.days;
      if (![0, 1, 3, 7, 30].includes(days)) fail('VALIDATION', '订阅窗口限 0、1、3、7 或 30 天。');
      return collectToday({ scope, state, context, clock, timezone, planner, plans, days });
    }
    if (action === 'meeting_apply') return applyMeeting(scope,state,args,context);
    if (!WRITES.has(action)) return applyTracking(action,args,state,context);
    const { request_id, ...input } = args;
    const key = requestId(request_id), mark = digest(JSON.stringify(canonical({ action, input })));
    const prior = state.receipts.find(receipt => receipt.key === key);
    if (prior) {
      if (prior.mark !== mark) fail('IDEMPOTENCY_CONFLICT','此请求标识已用于其他写入。');
      return prior.value;
    }
    if (state.meetings.some(m => m.apply_request_id === key)) fail('IDEMPOTENCY_CONFLICT','此请求标识已用于其他写入。');
    if (state.receipts.length >= MAX_RECEIPTS) fail('CAPACITY','本分区写入收据已达上限，未覆盖旧记录。');
    const value = applyTracking(action,input,state,context);
    state.receipts.push({ key, mark, value });
    await persist(scope,state);
    return value;
  }
  return {
    call(scope, action, args = {}, { signal, confirmed = false } = {}) {
      const error = (code,message) => ({ ok:false,error:{code,message} });
      if (closing) return Promise.resolve(error('CLOSING','办公台正在关闭。'));
      if (!SCOPES.includes(scope) || !ACTIONS.includes(action) || !args || typeof args !== 'object' || Array.isArray(args)) return Promise.resolve(error('VALIDATION','分区、操作或参数无效。'));
      if (action === 'meeting_apply' && !confirmed) return Promise.resolve(error('CONSENT_REQUIRED','请在对应分区的办公台勾选并确认。'));
      let input;
      try { input = structuredClone(args); } catch { return Promise.resolve(error('VALIDATION','参数必须可序列化。')); }
      const operation = (action === 'meeting_models'
        ? Promise.resolve().then(() => { fields(input, []); return models.list(); })
        : action === 'meeting_preview'
        ? preview(scope,input,AbortSignal.any([stop.signal, signal ?? stop.signal]))
        : enqueue(scope,()=>run(scope,action,input)))
        .then(value=>({ok:true,value:structuredClone(value)}), e=>error(ERRORS.has(e?.code) ? e.code : 'STORAGE_ERROR', ERRORS.has(e?.code) ? e.message : '存储暂不可用，请使用相同参数和请求标识重试。'));
      calls.add(operation);
      operation.then(()=>calls.delete(operation),()=>calls.delete(operation));
      return operation;
    },
    async close() { closing = true; stop.abort(); await Promise.allSettled([...calls]); },
  };
}
