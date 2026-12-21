export const UI_ACTIONS = new Set([
  'options', 'query', 'summary', 'planning', 'export', 'import_preview', 'import_apply', 'save_options', 'save', 'delete_preview', 'delete', 'settle', 'create',
  'reconcile', 'save_balance_snapshot', 'apply_balance_adjustment', 'savings_move',
]);
const MAX_BODY = 22 * 1024 * 1024;
export function createUiHandler({ connection, call }) {
  return async (req, res, peer) => {
    const reply = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(JSON.stringify(body));
    };
    // DSH 0.3 supplies the admitted Peer as the third WebRoute argument.
    // Keep the old admission fallback for older DSH hosts.
    if (!peer) {
      const admission = connection.admit({ headers: req.headers });
      if (admission.rejection) return reply(admission.rejection, { ok: false, error: { code: 'UNAUTHORIZED', message: '仅已认证的用户页面可访问个人账本' } });
      peer = admission.peer;
    }
    // The 0.3 WebRoute peer is the authenticated page peer, but it is not
    // necessarily the same object as connection.browserPeer. `auth: required`
    // already performed the admission; identity comparison here rejected
    // valid ledger requests.
    if (req.method !== 'POST' || req.headers['x-dsh-ledger-ui'] !== '1' || !String(req.headers['content-type']).startsWith('application/json')) return reply(403, { ok: false, error: { code: 'USER_ONLY', message: '请从账本页面操作' } });
    try {
      let size = 0;
      const chunks = [];
      for await (const chunk of req) {
        size += Buffer.byteLength(chunk);
        if (size > MAX_BODY) return reply(413, { ok: false, error: { code: 'TOO_LARGE', message: '请求不能超过22 MiB' } });
        chunks.push(Buffer.from(chunk));
      }
      const payload = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      if (!payload || typeof payload !== 'object' || Array.isArray(payload) || !UI_ACTIONS.has(payload.action)) throw new Error('未知账本操作');
      const value = await call(payload.action, payload.args ?? {});
      reply(200, { ok: true, value });
    } catch (error) {
      const code = String(error.code ?? 'INVALID_REQUEST');
      const reason = ['FUNDED_GOAL', 'LINKED_ENTRY'].includes(error.reason) ? error.reason : undefined;
      reply(code === 'CONFLICT' || code === 'INSUFFICIENT_AVAILABLE' ? 409 : 400, { ok: false, error: { code, reason, message: String(error.message ?? '账本操作失败') } });
    }
  };
}
