import { ENABLED, xpag, send } from './lib.mjs';
export default async function handler(req, res) {
  if (!ENABLED) return send(res, 503, { ok: false });
  const u = new URL(req.url, 'http://x'); const tx = (u.searchParams.get('tx') || '').replace(/[^\w-]/g, '').slice(0, 80);
  if (!tx) return send(res, 400, { ok: false });
  const r = await xpag('/consult-transaction?transaction_id=' + encodeURIComponent(tx));
  const d = r.data || {}; const t = d.transaction || (Array.isArray(d.transactions) ? d.transactions[0] : null) || d;
  return send(res, 200, { ok: d.ok !== false, status: t.status || 'pending' });
}
