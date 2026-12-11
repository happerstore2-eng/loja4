import { SANDBOX, xpag, readBody, send } from './lib.mjs';
export default async function handler(req, res) {
  if (!SANDBOX) return send(res, 404, { ok: false });
  let b = {}; try { b = JSON.parse((await readBody(req)).toString('utf8') || '{}'); } catch {}
  const r = await xpag('/sandbox/simulate', { method: 'POST', body: JSON.stringify(b) });
  return send(res, r.status, r.data);
}
