// Ponte do cliente antigo (supabase-js) para o backend Panthari.
// Só libera o necessário para os pixels; o resto continua desligado como antes.
const BACKEND = 'https://shop.usepanthari.com';
const RPC_OK = new Set(['list_active_pixels']);
const FN_OK = new Set(['pixel-events']);

function readBody(req) {
  return new Promise((resolve) => { const c = []; req.on('data', (d) => c.push(d)); req.on('end', () => resolve(Buffer.concat(c).toString('utf8'))); req.on('error', () => resolve('')); });
}
function send(res, status, body) {
  res.statusCode = status; res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(typeof body === 'string' ? body : JSON.stringify(body));
}

export default async function handler(req, res) {
  const url = new URL(req.url, 'http://x');
  const p = String(url.searchParams.get('p') || '');
  if (req.method === 'OPTIONS') return send(res, 204, '');
  let m;
  try {
    if ((m = p.match(/^rest\/v1\/rpc\/([a-z_]+)$/)) && RPC_OK.has(m[1])) {
      const raw = req.method === 'POST' ? await readBody(req) : '';
      let args = {}; try { args = raw ? JSON.parse(raw) : {}; } catch {}
      const r = await fetch(BACKEND + '/api/rpc', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: m[1], args }) });
      return send(res, r.status, await r.text());
    }
    if ((m = p.match(/^functions\/v1\/([a-z-]+)$/)) && FN_OK.has(m[1]) && req.method === 'POST') {
      const raw = await readBody(req);
      const ip = String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '').split(',')[0].trim();
      const r = await fetch(BACKEND + '/api/fn/' + m[1], { method: 'POST', headers: { 'content-type': 'application/json', 'x-client-ip': ip, 'x-client-ua': String(req.headers['user-agent'] || '') }, body: raw || '{}' });
      return send(res, r.status, await r.text());
    }
  } catch (e) {
    return send(res, 502, { message: 'backend unavailable' });
  }
  return send(res, 503, { message: 'disabled', code: 'disabled' });
}
