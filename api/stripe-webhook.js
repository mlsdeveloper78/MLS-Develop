// Reçoit la confirmation de paiement de Stripe et débloque le contact pour l'entrepreneur.
// Si le chantier est déjà complet (3 entrepreneurs), le paiement est remboursé automatiquement.
const crypto = require('crypto');
const { sb, readRaw } = require('./_lib');

function verify(raw, header, secret) {
  if (!header || !secret) return false;
  let t = null; const v1 = [];
  for (const part of header.split(',')) {
    const i = part.indexOf('=');
    const k = part.slice(0, i), v = part.slice(i + 1);
    if (k === 't') t = v;
    if (k === 'v1') v1.push(v);
  }
  if (!t || !v1.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${t}.`).update(raw).digest('hex');
  return v1.some(sig => sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)));
}

async function refund(paymentIntent) {
  const p = new URLSearchParams();
  p.append('payment_intent', paymentIntent);
  p.append('reason', 'requested_by_customer');
  const r = await fetch('https://api.stripe.com/v1/refunds', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: p
  });
  if (!r.ok) console.error('refund failed', await r.text());
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const raw = await readRaw(req);
  if (!verify(raw, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET)) {
    return res.status(400).send('signature');
  }
  let ev;
  try { ev = JSON.parse(raw.toString('utf8')); } catch { return res.status(400).send('json'); }

  try {
    if (ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') {
      const s = ev.data.object;
      if (s.payment_status !== 'paid') return res.status(200).json({ received: true, pending: true });
      const m = s.metadata || {};
      const result = await sb('rpc/grant_lead', {
        method: 'POST',
        body: { p_annonce: m.annonce_id, p_pro: m.pro_id, p_session: s.id, p_pi: s.payment_intent, p_amount: s.amount_total }
      });
      if (result !== 'ok' && s.payment_intent) await refund(s.payment_intent);
    }
    return res.status(200).json({ received: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server' });
  }
};

module.exports.config = { api: { bodyParser: false } };
