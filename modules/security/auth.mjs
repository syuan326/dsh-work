// A required WebRoute supplies its own Peer. Only a legacy two-argument
// handler needs admission; never replace a rejected Peer with another one.
export function requireOwner(connection, req, peer, reply) {
  function deny(status) {
    reply(status, { ok: false, error: { code: 'UNAUTHORIZED', message: '仅允许已认证的 DSH 所有者访问' } });
    return undefined;
  }

  if (peer === undefined) {
    let admission;
    try {
      admission = connection?.admit?.({ headers: req.headers, method: req.method, url: req.url });
    } catch {
      return deny(503);
    }
    const status = admission?.rejection;
    if (status !== undefined) return deny([401, 403, 503].includes(status) ? status : 403);
    peer = admission?.peer;
  }

  // Authorize the Host principal, not a browser object, client header or ID.
  if (peer?.principal?.kind !== 'owner' || peer.signal?.aborted !== false) return deny(403);
  return peer;
}
