import { UI_ACTIONS, BACKUP_BODY_BYTES } from './core.mjs';
export function createUiHandler({ connection, core }) {
  return async (req, res, peer) => {
    const reply = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(JSON.stringify(body));
    };
    if (!peer) {
      const admission = connection.admit({ headers: req.headers });
      if (admission.rejection) return reply(admission.rejection, { ok: false, error: { code: 'UNAUTHORIZED', message: '请从已登录的 DSH 页面访问' } });
      peer = admission.peer;
    }
    if (!peer) return reply(403, { ok: false, error: { code: 'UNAUTHORIZED', message: '请从已登录的 DSH 页面访问' } });
    if (req.method !== 'POST' || req.headers['x-dsh-plans-ui'] !== '1' || !/^application\/json(?:\s*;|$)/i.test(String(req.headers['content-type']))) return reply(403, { ok: false, error: { code: 'INVALID_REQUEST', message: '请求格式无效' } });
    const match = new URL(req.url, 'http://local').pathname.match(/^\/api\/split-plans\/(personal|work)\/([a-z_]+)$/);
    if (!match || !UI_ACTIONS.includes(match[2])) return reply(404, { ok: false, error: { code: 'NOT_FOUND', message: '操作不存在' } });
    try {
      const limit = ['backup_preview', 'backup_restore'].includes(match[2]) ? BACKUP_BODY_BYTES : 262144;
      const declared = req.headers['content-length'];
      if (declared !== undefined && (!/^\d+$/.test(String(declared)) || Number(declared) > limit)) return reply(413, { ok: false, error: { code: 'TOO_LARGE', message: '请求内容过大' } });
      const chunks = [];
      let bytes = 0;
      for await (const chunk of req) {
        bytes += Buffer.byteLength(chunk);
        if (bytes > limit) return reply(413, { ok: false, error: { code: 'TOO_LARGE', message: '请求内容过大' } });
        chunks.push(Buffer.from(chunk));
      }
      const args = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
      if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('Invalid arguments');
      const result = await core.call(match[1], match[2], args);
      reply(result.ok ? 200 : 400, result);
    } catch {
      reply(400, { ok: false, error: { code: 'REQUEST_FAILED', message: '请求无效或存储失败，请使用同一请求键重试' } });
    }
  };
}
