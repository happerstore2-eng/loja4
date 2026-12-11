import { ENABLED, xpag, readBody, send, USD, usdMxn, sheet, adminOrder, genericName, baseKey, adminKey, MXN_FIX } from './lib.mjs';
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'method not allowed' });
  if (!ENABLED) return send(res, 503, { ok: false, error: 'checkout no disponible' });
  let b; try { b = JSON.parse((await readBody(req)).toString('utf8') || '{}'); } catch { return send(res, 400, { ok: false, error: 'json inválido' }); }
  const items = Array.isArray(b.items) ? b.items.slice(0, 20) : [];
  if (!items.length) return send(res, 400, { ok: false, error: 'carrito vacío' });
  const GIFT = new Set(['gift-earrings', 'chanel-gucci-earrings-kit']);
  let usd = 0, varUsd = 0, fixedMxn = 0, paidQty = 0, giftQty = 0; const lines = [];
  for (const it of items) {
    const q = Math.max(1, Math.min(10, parseInt(it.qty, 10) || 1));
    if (GIFT.has(it.key)) { if (giftQty < 5) { giftQty += q; lines.push(q + 'x Aretes de regalo (gratis)'); } continue; }
    const p = USD[it.key];
    if (p == null) return send(res, 400, { ok: false, error: 'producto no disponible: ' + clean(it.key, 60) });
    if (MXN_FIX[it.key] != null) fixedMxn += MXN_FIX[it.key] * q; else varUsd += p * q;
    paidQty += q;
    lines.push(q + 'x ' + genericName(it.key));
  }
  if (!paidQty) return send(res, 400, { ok: false, error: 'carrito vacío' });
  const fx = await usdMxn();
  usd = Math.round((varUsd + fixedMxn / fx) * 100) / 100;
  const total = Math.round(Number(b.total) * 100) / 100;
  if (!(total >= fixedMxn + varUsd * fx * 0.97 - 0.05 && total <= fixedMxn + varUsd * fx * 1.35 + 0.05)) return send(res, 409, { ok: false, error: 'El precio cambió. Recarga la página e inténtalo de nuevo.' });
  const c = b.customer || {};
  const name = clean(c.name, 80), email = clean(c.email, 120);
  if (name.length < 3 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return send(res, 400, { ok: false, error: 'datos de contacto incompletos' });
  const method = b.method === 'OXXO' ? 'OXXO' : 'SPEI';
  if (method === 'OXXO' && (total < 10 || total > 10000)) return send(res, 400, { ok: false, error: 'OXXO acepta pagos de $10 a $10,000 MXN' });
  const external_id = 'LBMX-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const order = {
    external_id, method, total, currency: 'MXN', usd, fx, items: items.map(i => (GIFT.has(i.key) ? { key: 'gift-earrings', name: 'Aretes de regalo', qty: i.qty, free: true } : { key: baseKey(i.key), name: genericName(i.key), qty: i.qty })),
    customer: { name, email, phone: clean(c.phone, 30), street: clean(c.street, 120), colonia: clean(c.colonia, 80), cp: clean(c.cp, 10), city: clean(c.city, 80), state: clean(c.state, 40), notes: clean(c.notes, 160) },
    created_at: new Date().toISOString()
  };
  const body = {
    currency: 'MXN', amount: total, external_id, name,
    webhook_url: 'https://loja-4-mx.vercel.app/api/xpag/webhook'
  };
  if (method === 'OXXO') { body.method = 'OXXO'; body.payerData = { name, email }; body.generateCheckout = false; }
  const r = await xpag('/cashin', { method: 'POST', body: JSON.stringify(body) });
  console.log('[order]', JSON.stringify({ ...order, xpag_status: r.status, xpag: { ok: r.data && r.data.ok, error_code: r.data && r.data.error_code, transaction_id: r.data && r.data.transaction_id } }));
  if (!r.data || r.data.ok === false) return send(res, 502, { ok: false, error: 'No pudimos generar el pago. Inténtalo de nuevo en unos minutos.', code: r.data && r.data.error_code });
  const d = r.data;
  const cu = order.customer;
  await adminOrder({ event: 'created', external_id, order: {
    created_at: order.created_at, method, total, fx, usd,
    items: items.map(i => (GIFT.has(i.key) ? { key: 'gift-earrings', name: 'Aretes de regalo', qty: i.qty, unit_usd: 0, image: clean(i.image, 400) } : { key: adminKey(i.key), name: genericName(i.key), qty: i.qty, unit_usd: USD[i.key], image: clean(i.image, 400) })),
    customer: cu, tracking: (() => { const ck = String(req.headers.cookie || ''); const g = (n) => { const m = ck.match(new RegExp('(?:^|;\\s*)' + n + '=([^;]+)')); return m ? decodeURIComponent(m[1]) : ''; };
      return { ip: String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(), ua: String(req.headers['user-agent'] || '').slice(0, 400), fbp: g('_fbp'), fbc: g('_fbc'), ttp: g('_ttp'), ttclid: g('ttclid'), url: 'https://' + host + '/pago' }; })(),
    transaction_id: d.transaction_id || '', reference: d.reference || (d.payee_data && d.payee_data.reference) || '',
    payment: { method, amount: total, currency: 'MXN', reference: d.reference || (d.payee_data && d.payee_data.reference) || '', clabe: d.clabe || '', bank_name: d.bank_name || '', beneficiary: d.beneficiary || '', barcode: (d.payee_data && d.payee_data.barcode) || '', checkout_url: d.checkout_url || d.url || '', expires: d.expiration_date || d.expires_at || d.expiration || '' }
  } });
  await sheet({ event: 'created', row: {
    'Pedido': external_id, 'Criado em': order.created_at, 'Status': d.status || 'pending', 'Método': method, 'Total MXN': total,
    'Total USD': usd, 'Câmbio': Math.round(fx * 10000) / 10000, 'Itens': lines.join(', '), 'Nome': cu.name, 'Email': cu.email, 'Telefone': cu.phone,
    'Rua': cu.street, 'Colonia': cu.colonia, 'CP': cu.cp, 'Cidade': cu.city, 'Estado': cu.state, 'Notas': cu.notes,
    'Transaction ID': d.transaction_id || '', 'Referência': d.reference || (d.payee_data && d.payee_data.reference) || ''
  } });
  return send(res, 200, {
    ok: true, external_id, method, amount: d.amount ?? total, currency: 'MXN', status: d.status || 'pending',
    transaction_id: d.transaction_id, request_number: d.request_number, reference: d.reference || (d.payee_data && d.payee_data.reference),
    clabe: d.clabe, bank_name: d.bank_name, beneficiary: d.beneficiary, barcode: d.payee_data && d.payee_data.barcode, checkout_url: d.checkout_url || d.url || null,
    sandbox: !!d.sandbox
  });
}
