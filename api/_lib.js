// Outils partagés par les fonctions serveur (fichier ignoré comme route car il commence par "_").
const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ANON_KEY = process.env.SUPABASE_ANON_KEY;

async function sb(path, { method = 'GET', body } = {}) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: Object.assign(
      { apikey: SERVICE_KEY, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      // Anciennes clés (JWT "eyJ…") : aussi en Authorization. Nouvelles clés "sb_secret_…" : apikey suffit.
      String(SERVICE_KEY || '').startsWith('eyJ') ? { Authorization: `Bearer ${SERVICE_KEY}` } : {}
    ),
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`supabase ${r.status} ${text}`);
  return text ? JSON.parse(text) : null;
}

async function getUser(token) {
  if (!token) return null;
  const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${token}` }
  });
  if (!r.ok) return null;
  const u = await r.json();
  return u && u.id ? u : null;
}

async function readRaw(req) {
  const chunks = [];
  for await (const c of req) chunks.push(typeof c === 'string' ? Buffer.from(c) : c);
  return Buffer.concat(chunks);
}

async function readJson(req, limit = 200000) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  const raw = await readRaw(req);
  if (raw.length > limit) throw new Error('too large');
  return raw.length ? JSON.parse(raw.toString('utf8')) : {};
}

function bearer(req) {
  return (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
}

module.exports = { sb, getUser, readRaw, readJson, bearer };
