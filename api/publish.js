// Publication d'une annonce sans connexion préalable.
// Le client remplit le formulaire ; on crée (ou retrouve) son compte avec son e-mail,
// on enregistre les photos et l'annonce. Le gestionnaire l'appelle ensuite pour vérifier.
const { sb, readJson } = require('./_lib');

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const TRADES = /^[a-z_]{2,30}$/;
const hits = new Map(); // limite simple par adresse IP (par instance)

function authHeaders(extra) {
  return Object.assign({ apikey: KEY, 'Content-Type': 'application/json' },
    String(KEY || '').startsWith('eyJ') ? { Authorization: `Bearer ${KEY}` } : {}, extra || {});
}
async function gotrue(path, body) {
  const r = await fetch(`${URL_}/auth/v1/${path}`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, d };
}
function normPhone(v) {
  let p = String(v || '').replace(/[\s.\-\/()]/g, '');
  if (p.startsWith('00')) p = '+' + p.slice(2); else if (p.startsWith('0')) p = '+32' + p.slice(1); else if (/^32\d/.test(p)) p = '+' + p;
  return /^\+\d{8,15}$/.test(p) ? p : null;
}
const s = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

async function findOrCreateUser(email) {
  const c = await gotrue('admin/users', { email, email_confirm: true });
  if (c.ok && c.d && c.d.id) return { id: c.d.id, created: true };
  // Déjà inscrit : on récupère son identifiant sans lui envoyer d'e-mail.
  const g = await gotrue('admin/generate_link', { type: 'magiclink', email });
  const id = g.d && (g.d.id || (g.d.user && g.d.user.id));
  if (g.ok && id) return { id, created: false };
  throw new Error(`user ${c.status} ${JSON.stringify(c.d).slice(0, 200)} / ${g.status}`);
}

async function uploadPhoto(uid, dataUrl, i) {
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || '');
  if (!m) return null;
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > 1500000) return null;
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
  const path = `${uid}/${Date.now().toString(36)}${i}${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const r = await fetch(`${URL_}/storage/v1/object/photos/${path}`, {
    method: 'POST', headers: authHeaders({ 'Content-Type': `image/${m[1]}`, 'x-upsert': 'false' }), body: buf
  });
  if (!r.ok) throw new Error('photo ' + r.status);
  return `${URL_}/storage/v1/object/public/photos/${path}`;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  try {
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
    const now = Date.now(); const list = (hits.get(ip) || []).filter(t => now - t < 3600e3);
    if (list.length >= 5) return res.status(429).json({ error: 'slow_down' });

    const b = await readJson(req, 4000000);
    if (b.website) return res.status(200).json({ ok: true }); // piège à robots
    if (typeof b.t === 'number' && b.t < 4000) return res.status(400).json({ error: 'too_fast' });

    const email = s(b.email, 160).toLowerCase();
    const phone = normPhone(b.phone);
    const trades = Array.isArray(b.trades) ? b.trades.filter(t => TRADES.test(t)).slice(0, 12) : [];
    const row = {
      trades, title: s(b.title, 120), description: s(b.description, 4000), commune: s(b.commune, 80),
      cp: s(b.cp, 10) || null, budget: s(b.budget, 40) || null, delai: s(b.delai, 40) || null,
      date_souhaitee: /^\d{4}-\d{2}-\d{2}$/.test(b.date_souhaitee || '') ? b.date_souhaitee : null,
      lang: b.lang === 'nl' ? 'nl' : 'fr', contact_name: s(b.name, 100), contact_phone: phone,
      contact_email: email, contact_pref: b.pref === 'nl' ? 'nl' : 'fr'
    };
    if (!trades.length || !row.title || row.description.length < 20 || !row.commune || !row.contact_name ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || b.consent !== true)
      return res.status(400).json({ error: 'bad_request' });

    list.push(now); hits.set(ip, list);
    const u = await findOrCreateUser(email);
    const [prof] = await sb(`profiles?id=eq.${u.id}&select=id`);
    if (!prof) {
      await sb('profiles', { method: 'POST', body: {
        id: u.id, role: 'client', full_name: row.contact_name, email, phone, lang: row.lang, terms_at: new Date().toISOString()
      } });
    }
    let photos = [], warn = false;
    for (const [i, p] of (Array.isArray(b.photos) ? b.photos.slice(0, 6) : []).entries()) {
      try { const url = await uploadPhoto(u.id, p, i); if (url) photos.push(url); } catch (e) { console.error(e); warn = true; }
    }
    await sb('annonces', { method: 'POST', body: Object.assign({ client_id: u.id, photos }, row) });
    return res.status(200).json({ ok: true, warn });
  } catch (e) {
    console.error('publish', e);
    return res.status(500).json({ error: 'server' });
  }
};
