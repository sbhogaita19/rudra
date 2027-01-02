/* Rudra, steps from Google.

   This file is not part of the app. It is the code to paste into a free
   Cloudflare Worker so Rudra can read your steps from Google Health.
   Cloudflare dashboard, Workers and Pages, Create, Worker, paste all of
   this over what is there, Deploy, then copy the address it gives you
   (it ends .workers.dev) into Rudra, Plan, Steps from Google.

   A free Cloudflare Worker. The browser cannot call the Google Health API
   directly (no CORS headers), so this passes the page's own Google access
   token through to health.googleapis.com. It holds no secrets of its own:
   the token comes from the phone, and only the steps and identity paths are
   forwarded. Deploy it on the free Workers plan, then paste its address into
   Rudra, Plan, Steps from Google. */

const ALLOW_ORIGIN = 'https://sbhogaita19.github.io';
const UPSTREAM = 'https://health.googleapis.com';
const ALLOWED = ['/v4/users/me/dataTypes/steps', '/v4/users/me/identity'];

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin === ALLOW_ORIGIN ? ALLOW_ORIGIN : ALLOW_ORIGIN,
    'Access-Control-Allow-Headers': 'authorization,content-type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
    'Cache-Control': 'no-store'
  };
}

function send(obj, status, h) {
  return new Response(JSON.stringify(obj), {
    status: status,
    headers: Object.assign({ 'Content-Type': 'application/json' }, h)
  });
}

export default {
  async fetch(request) {
    const h = cors(request.headers.get('Origin') || '');

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (request.method !== 'GET' && request.method !== 'POST') return send({ error: 'only GET and POST' }, 405, h);

    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/health/, '');

    if (path === '/' || path === '' || path === '/ping') return send({ ok: true, service: 'rudra-steps' }, 200, h);

    const allowed = ALLOWED.some(p => path === p || path.startsWith(p + '/') || path.startsWith(p + ':'));
    if (!allowed) return send({ error: 'path not allowed' }, 400, h);

    const auth = request.headers.get('Authorization') || '';
    if (!/^Bearer [A-Za-z0-9._~+\/-]+=*$/.test(auth)) return send({ error: 'no bearer token' }, 401, h);

    const init = {
      method: request.method,
      headers: {
        'Authorization': auth,
        'Accept': 'application/json',
        'Accept-Language': 'en-GB'
      }
    };
    if (request.method === 'POST') {
      init.headers['Content-Type'] = 'application/json';
      init.body = await request.text();
    }

    const up = await fetch(UPSTREAM + path + url.search, init);
    const body = await up.text();
    return new Response(body, {
      status: up.status,
      headers: Object.assign({ 'Content-Type': up.headers.get('Content-Type') || 'application/json' }, h)
    });
  }
};
