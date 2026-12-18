// Cloudflare Worker: returns email/phone ONLY after Turnstile verifies the visitor.
// Secrets (set in Cloudflare dashboard > Worker > Settings > Variables and Secrets):
//   TURNSTILE_SECRET  – the Turnstile *secret* key (type: Secret)
//   CONTACT_EMAIL     – your email
//   CONTACT_PHONE     – your phone
//   ALLOWED_ORIGINS   – comma list of sites allowed to call this, e.g.
//                       https://baconkinh.github.io,http://localhost:8000

const json = (obj, status, headers) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : (allowed[0] || 'null'),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return json({ error: 'method not allowed' }, 405, cors);
    if (!allowed.includes(origin)) return json({ error: 'forbidden' }, 403, cors);

    let body;
    try { body = await request.json(); } catch { return json({ error: 'bad request' }, 400, cors); }
    const token = body && body.token;
    if (typeof token !== 'string' || !token || token.length > 2048) return json({ error: 'bad request' }, 400, cors);

    // Ask Cloudflare whether this token is genuine. This is the real bot check.
    const form = new FormData();
    form.append('secret', env.TURNSTILE_SECRET);
    form.append('response', token);
    const ip = request.headers.get('CF-Connecting-IP');
    if (ip) form.append('remoteip', ip);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const out = await res.json();
    if (!out.success) return json({ error: 'verification failed' }, 403, cors);

    return json({ email: env.CONTACT_EMAIL, phone: env.CONTACT_PHONE }, 200, cors);
  },
};
