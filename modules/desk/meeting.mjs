import { createHash } from 'node:crypto';

export const kinds = ['decision', 'task', 'risk', 'question', 'waiting'];
export const digest = text => createHash('sha256').update(text).digest('hex');
export function fail(code, message) { throw Object.assign(new Error(message), { code }); }
export function fields(value, allowed) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some(key => !allowed.includes(key))) fail('VALIDATION', '含无效参数或未知字段。');
}
export function text(value, max, label) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) fail('VALIDATION', `${label}不能为空或超过 ${max} 个字符。`);
  return value.trim();
}
function modelInput(value) {
  if (value === undefined) return null;
  fields(value, ['provider', 'model']);
  return { provider:text(value.provider,256,'供应商'), model:text(value.model,512,'模型') };
}
export function previewInput(args) {
  fields(args, ['title', 'source', 'consent', 'model', 'expected_default']);
  if (args.consent !== true) fail('CONSENT_REQUIRED', '请先同意把选中的纪要文本交给所选 DSH 模型处理。');
  const model = modelInput(args.model), expectedDefault = modelInput(args.expected_default);
  if (model && expectedDefault) fail('VALIDATION','请指定模型或跟随默认，不能同时提供两种选择。');
  const title = text(args.title, 200, '纪要名称').replace(/\s+/gu, ' ');
  const source = text(args.source, 50000, '纪要原文').replace(/\r\n?/g, '\n');
  return { title, source, hash: digest(source), model, expectedDefault };
}
function dateInEvidence(value, evidence) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) return null;
  const [y, m, d] = value.split('-');
  const month = `(?:${m}|${Number(m)})`, day = `(?:${d}|${Number(d)})`;
  const literal = new RegExp(`(?<![0-9])(?:${y}[-/.]${month}[-/.]${day}|${y}\\s*年\\s*${month}\\s*月\\s*${day}\\s*日)(?![0-9])`, 'u');
  return literal.test(evidence) ? value : null;
}
export function normalizeExtracted(result, source, id) {
  if (!result || !Array.isArray(result.items) || result.items.length > 30) fail('MODEL_RESULT', '模型没有返回有效的纪要条目，请重试。');
  let rejected = 0;
  const unique = new Set(), items = [];
  for (const raw of result.items) {
    if (!raw || !kinds.includes(raw.kind) || typeof raw.title !== 'string' || !raw.title.trim() || raw.title.length > 200 ||
        typeof raw.evidence !== 'string' || !raw.evidence.trim() || raw.evidence.length > 600) { rejected++; continue; }
    const evidence = raw.evidence.trim(), title = raw.title.trim().replace(/\s+/gu, ' ');
    if (!source.includes(evidence)) { rejected++; continue; }
    const key = JSON.stringify([raw.kind, title, evidence]);
    if (unique.has(key)) continue;
    unique.add(key);
    const person = typeof raw.person === 'string' && raw.person.trim().length <= 120 && evidence.includes(raw.person.trim()) ? raw.person.trim() || null : null;
    const due_on = dateInEvidence(raw.due_on, evidence);
    items.push({ id: id(), kind: raw.kind, title, evidence, person, due_on });
  }
  if (!items.length && rejected) fail('MODEL_RESULT', '没有可核对的原文出处，未保存预览；请重试。');
  return { items, rejected };
}

export function renderMeetingNote(entries) {
  const groups = [['decision','决议'],['risk','风险'],['question','待确认']];
  return groups.flatMap(([kind,label]) => {
    const matches = entries.filter(entry => entry.kind === kind);
    return matches.length ? [`## ${label}`, ...matches.map(entry => `- ${entry.title}\n\n${entry.evidence.split('\n').map(line => '> ' + line).join('\n')}`)] : [];
  }).join('\n\n');
}
