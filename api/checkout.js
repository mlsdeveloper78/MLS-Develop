// Crée la page de paiement Stripe quand un entrepreneur veut débloquer un contact.
const { sb, getUser, readJson, bearer } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  try {
    const user = await getUser(bearer(req));
    if (!user) return res.status(401).json({ error: 'auth' });

    const { annonce_id } = await readJson(req);
    if (!/^[0-9a-f-]{36}$/i.test(annonce_id || '')) return res.status(400).json({ error: 'bad_request' });

    const [prof] = await sb(`profiles?id=eq.${user.id}&select=role,company,email`);
    if (!prof || !['pro', 'admin'].includes(prof.role)) return res.status(403).json({ error: 'not_pro' });

    const [a] = await sb(`annonces?id=eq.${annonce_id}&select=id,title,price,published`);
    if (!a || !a.published || !a.price) return res.status(409).json({ error: 'closed' });

    const taken = await sb(`unlocks?annonce_id=eq.${annonce_id}&select=pro_id`);
    if (taken.some(u => u.pro_id === user.id)) return res.status(409).json({ error: 'duplicate' });
    if (taken.length >= 3) return res.status(409).json({ error: 'full' });

    const site = (process.env.SITE_URL || `https://${req.headers.host}`).replace(/\/$/, '');
    const p = new URLSearchParams();
    p.append('mode', 'payment');
    p.append('line_items[0][quantity]', '1');
    p.append('line_items[0][price_data][currency]', 'eur');
    p.append('line_items[0][price_data][unit_amount]', String(a.price * 100));
    p.append('line_items[0][price_data][product_data][name]', `Contact chantier MLS Develop – ${a.title}`.slice(0, 250));
    p.append('metadata[annonce_id]', a.id);
    p.append('metadata[pro_id]', user.id);
    p.append('payment_intent_data[metadata][annonce_id]', a.id);
    p.append('payment_intent_data[metadata][pro_id]', user.id);
    p.append('payment_intent_data[description]', `MLS Develop – contact ${a.id}`);
    p.append('client_reference_id', user.id);
    if (prof.email) p.append('customer_email', prof.email);
    p.append('success_url', `${site}/?paid=1#pro`);
    p.append('cancel_url', `${site}/?cancel=1#pro`);
    p.append('locale', 'auto');

    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: p
    });
    const s = await r.json();
    if (!r.ok) { console.error('stripe', s); return res.status(502).json({ error: 'stripe' }); }
    return res.status(200).json({ url: s.url });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server' });
  }
};
