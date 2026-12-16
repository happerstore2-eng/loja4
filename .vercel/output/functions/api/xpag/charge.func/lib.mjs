const BASE = process.env.XPAG_BASE || 'https://api.xpag.global';
export const ID = process.env.XPAG_CLIENT_ID || '';
export const SECRET = process.env.XPAG_CLIENT_SECRET || '';
export const SANDBOX = ID.startsWith('xpagsandbox');
export const ENABLED = !!(ID && SECRET);
export async function xpag(path, opts = {}) {
  const r = await fetch(BASE + path, { ...opts, headers: { 'Content-Type': 'application/json', 'X-Client-Id': ID, 'X-Client-Secret': SECRET, ...(opts.headers || {}) } });
  let data = null; try { data = await r.json(); } catch { data = { ok: false, error: 'bad response' }; }
  return { status: r.status, data };
}
export function readBody(req) {
  return new Promise((ok, ko) => { const c = []; req.on('data', d => c.push(d)); req.on('end', () => ok(Buffer.concat(c))); req.on('error', ko); });
}
export function send(res, code, obj) {
  res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(obj));
}
/* precio de venta en USD por clave de producto (igual al catálogo de la tienda) */
export const USD = {
  'chanel-25-mini': 349, 'chanel-25-mini-kit': 349, 'chanel-25-mini-white': 349, 'chanel-25-mini-white-kit': 349,
  'chanel-25-mini-silver': 349, 'chanel-25-mini-silver-kit': 349, 'chanel-25-mini-burgundy': 349, 'chanel-25-mini-burgundy-kit': 349,
  'lv-neverfull-gm': 1155, 'lv-neverfull-noir': 1525, 'lv-boulogne': 1350, 'louis-vuitton-alma-bb-bag': 280, 'louis-vuitton-pochette-felicie': 815,
  'coach-tabby-26-brown': 237.5, 'medium-le-city-bag-in-black-balenciaga': 1495, 'celine-classique-triomphe-bag-in-natural-calfskin-leather': 2175,
  'gucci-dionysus-super-mini-supreme-bag': 420, 'gucci-ophidia-mini-bag': 425, 'mini-ysl-vanity-bag-in-lambskin-leather': 625,
  'saint-laurent-le-37-leather-bucket-bag': 1450, 'saint-laurent-le-5-a-7-hobo-bag': 1250, 'saint-laurent-le-5-a-7-hobo-bag-black': 1250,
  'saint-laurent-medium-kate-shoulder-bag': 1225, 'prada-bonnie-medium-suede-handbag': 1850
};
export async function usdMxn() {
  try { const r = await fetch('https://open.er-api.com/v6/latest/USD'); const j = await r.json(); const v = j && j.rates && j.rates.MXN; if (v > 10 && v < 40) return v; } catch {}
  return 18.5;
}

/* planilha de pedidos (Google Apps Script web app) */
export async function sheet(payload) {
  const url = process.env.SHEET_WEBHOOK_URL, token = process.env.SHEET_TOKEN;
  if (!url || !token) return;
  try {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 6000);
    await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ token, ...payload }), redirect: 'follow', signal: ac.signal });
    clearTimeout(t);
  } catch (e) { console.warn('[sheet]', e && e.message); }
}

/* pedidos no /admin (backend Panthari) */
export async function adminOrder(payload) {
  const url = process.env.ORDER_INGEST_URL || 'https://shop.usepanthari.com/api/fn/order-ingest', token = process.env.ORDER_INGEST_TOKEN;
  if (!token) return;
  const body = JSON.stringify({ store_id: 'luxbagmx', ...payload });
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 10000);
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-ingest-token': token }, body, signal: ac.signal });
      clearTimeout(t);
      if (r.ok) return;
      const txt = (await r.text()).slice(0, 200);
      console.warn('[admin-order]', attempt, r.status, txt);
      if (r.status >= 400 && r.status < 500 && r.status !== 429) return;
    } catch (e) { console.warn('[admin-order]', attempt, e && e.message); }
    if (attempt < 2) await new Promise((res) => setTimeout(res, 600));
  }
}

/* nomes genéricos (checkout xpag, planilha e /admin) */
export const GENERIC = {"chanel-25-mini": {"name": "Handbag - Model: Black - BG-051", "mxn": 4900, "handle": "bg-051"}, "chanel-25-mini-white": {"name": "Handbag - Model: White - BG-052", "mxn": 7632.27, "handle": "bg-052"}, "chanel-25-mini-silver": {"name": "Handbag - Model: Silver - BG-053", "mxn": 7632.27, "handle": "bg-053"}, "chanel-25-mini-burgundy": {"name": "Handbag - Model: Burgundy - BG-054", "mxn": 7632.27, "handle": "bg-054"}, "lv-neverfull-gm": {"name": "Handbag - Model: Beige - BG-055", "mxn": 25258.67, "handle": "bg-055"}, "lv-neverfull-noir": {"name": "Handbag - Model: Black - BG-056", "mxn": 33350.19, "handle": "bg-056"}, "lv-boulogne": {"name": "Handbag - Model: Brown - BG-057", "mxn": 29523.12, "handle": "bg-057"}, "coach-tabby-26-brown": {"name": "Handbag - Model: Taupe - BG-058", "mxn": 5193.88, "handle": "bg-058"}, "medium-le-city-bag-in-black-balenciaga": {"name": "Handbag - Model: Black - BG-059", "mxn": 32694.12, "handle": "bg-059"}, "celine-classique-triomphe-bag-in-natural-calfskin-leather": {"name": "Handbag - Model: Tan - BG-060", "mxn": 47565.02, "handle": "bg-060"}, "gucci-dionysus-super-mini-supreme-bag": {"name": "Handbag - Model: Beige - BG-061", "mxn": 9184.97, "handle": "bg-061"}, "gucci-ophidia-mini-bag": {"name": "Handbag - Model: Beige - BG-062", "mxn": 9294.32, "handle": "bg-062"}, "louis-vuitton-alma-bb-bag": {"name": "Handbag - Model: Brown - BG-063", "mxn": 4900, "handle": "bg-063"}, "mini-ysl-vanity-bag-in-lambskin-leather": {"name": "Handbag - Model: Black - BG-064", "mxn": 13668.11, "handle": "bg-064"}, "prada-bonnie-medium-suede-handbag": {"name": "Handbag - Model: Brown - BG-065", "mxn": 40457.61, "handle": "bg-065"}, "saint-laurent-le-5-a-7-hobo-bag": {"name": "Handbag - Model: Brown - BG-066", "mxn": 27336.22, "handle": "bg-066"}, "saint-laurent-medium-kate-shoulder-bag": {"name": "Handbag - Model: Black - BG-067", "mxn": 26789.5, "handle": "bg-067"}, "saint-laurent-le-37-leather-bucket-bag": {"name": "Handbag - Model: Black - BG-068", "mxn": 31710.05, "handle": "bg-068"}, "louis-vuitton-pochette-felicie": {"name": "Handbag - Model: Brown - BG-069", "mxn": 17823.24, "handle": "bg-069"}, "saint-laurent-le-5-a-7-hobo-bag-black": {"name": "Handbag - Model: Black - BG-070", "mxn": 27336.22, "handle": "bg-070"}};
export const baseKey = (k) => String(k || '').replace(/-kit$/, '');
export const genericName = (k) => (GENERIC[baseKey(k)] || {}).name || 'Handbag - Model: Classic - BG-' + String(Math.abs([...String(k)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % 900 + 100);
export const adminKey = (k) => { const g = GENERIC[baseKey(k)]; return g ? 'admin:' + g.handle : baseKey(k); };

/* precios fijos en MXN (no dependen del tipo de cambio) */
export const MXN_FIX = { 'chanel-25-mini': 4900, 'chanel-25-mini-kit': 4900, 'chanel-25-mini-white': 4900, 'chanel-25-mini-white-kit': 4900, 'chanel-25-mini-silver': 4900, 'chanel-25-mini-silver-kit': 4900, 'chanel-25-mini-burgundy': 4900, 'chanel-25-mini-burgundy-kit': 4900, 'louis-vuitton-alma-bb-bag': 4900 };
