import crypto from 'node:crypto';
import { SECRET, xpag, readBody, send, sheet, adminOrder } from './lib.mjs';
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { ok: false });
  const raw = await readBody(req);
  let ev = {}; try { ev = JSON.parse(raw.toString('utf8')); } catch { return send(res, 400, { ok: false }); }
  const sig = String(req.headers['x-webhook-signature'] || '');
  let verified = false, how = '';
  if (sig) {
    const exp = crypto.createHmac('sha256', SECRET).update(raw).digest('hex');
    verified = sig.length === exp.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(exp)); how = 'signature';
  } else if (ev.transaction_id) {
    /* sin firma: se confirma consultando la transacción directamente en xpag */
    const r = await xpag('/consult-transaction?transaction_id=' + encodeURIComponent(String(ev.transaction_id)));
    const d = r.data || {}; const t = d.transaction || (Array.isArray(d.transactions) ? d.transactions[0] : null) || d;
    verified = d.ok !== false && String(t.status || '') === String(ev.status || '') && Number(t.amount) === Number(ev.amount); how = 'lookup';
  }
  if (!verified) { console.warn('[webhook] rejected', how || 'no-signature', ev.transaction_id || ''); return send(res, 401, { ok: false }); }
  console.log('[webhook] ' + how, JSON.stringify({ status: ev.status, amount: ev.amount, fee: ev.fee, net_amount: ev.net_amount, external_id: ev.external_id, transaction_id: ev.transaction_id, e2e: ev.e2e, method: ev.method, sandbox: !!ev.sandbox }));
  await adminOrder({ event: 'status', external_id: ev.external_id, transaction_id: ev.transaction_id, status: ev.status, amount: ev.amount, fee: ev.fee, net_amount: ev.net_amount });
  await sheet({ event: 'status', external_id: ev.external_id, transaction_id: ev.transaction_id, row: {
    'Status': ev.status || '', 'Taxa xpag': ev.fee ?? '', 'Líquido MXN': ev.net_amount ?? '',
    ...(ev.status === 'confirmed' ? { 'Pago em': new Date().toISOString() } : {})
  } });
  const url = process.env.PUSHCUT_URL;
  if (url && ev.status === 'confirmed') {
    try { await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'luxbagmx: pago confirmado', text: (ev.external_id || '') + ' · $' + ev.amount + ' MXN · ' + (ev.method || '') }) }); } catch {}
  }
  return send(res, 200, { ok: true });
}
