// Traduction automatique FR/NL et aperçu IA du projet (optionnel : nécessite ANTHROPIC_API_KEY).
const { getUser, readJson, bearer } = require('./_lib');

const MODEL = process.env.AI_MODEL || 'claude-sonnet-5-5';

async function ask(prompt, maxTokens) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json'
    },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, messages: [{ role: 'user', content: prompt }] })
  });
  const d = await r.json();
  if (!r.ok) throw new Error('ai ' + JSON.stringify(d));
  const text = (d.content || []).map(c => c.text || '').join('');
  const i = text.indexOf('{'), j = text.lastIndexOf('}');
  if (i < 0 || j < i) throw new Error('no json');
  return JSON.parse(text.slice(i, j + 1));
}

const clip = (s, n) => String(s || '').slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(501).json({ error: 'ai_off' });
  try {
    const user = await getUser(bearer(req));
    if (!user) return res.status(401).json({ error: 'auth' });
    const b = await readJson(req, 50000);

    if (b.mode === 'translate') {
      const to = b.to === 'nl' ? 'néerlandais (Belgique)' : 'français (Belgique)';
      const r = await ask(`Traduis cette annonce de travaux de construction en ${to}. Garde le sens exact, les mesures et le vocabulaire du bâtiment. Réponds uniquement en JSON : {"title":"...","desc":"..."}.

TITRE:
${clip(b.title, 200)}

DESCRIPTION:
${clip(b.desc, 3000)}`, 2000);
      return res.status(200).json({ title: clip(r.title, 200), desc: clip(r.desc, 4000) });
    }

    if (b.mode === 'preview') {
      const lang = b.lang === 'nl' ? 'néerlandais' : 'français';
      const other = b.lang === 'nl' ? 'français' : 'néerlandais';
      const r = await ask(`Tu es architecte d'intérieur et illustrateur. Un client à Bruxelles décrit des travaux. Imagine le RÉSULTAT FINAL une fois les travaux terminés.
Type de travaux : ${clip(b.trades, 300)}
Titre : ${clip(b.title, 200)}
Description : ${clip(b.desc, 3000)}
Souhaits de style : ${clip(b.wish, 300) || 'non précisés, propose un style actuel et sobre'}
Réponds uniquement en JSON :
{"resume":"2 à 3 phrases en ${lang}","resume_tr":"la même chose en ${other}","palette":[{"nom":"nom court en ${lang}","hex":"#RRGGBB"}],"materiaux":["4 à 6 matériaux ou finitions, en ${lang}"],"svg":"<svg ...>...</svg>"}
Règles pour le svg : illustration soignée en couleurs plates du résultat terminé, vue en perspective simple, viewBox="0 0 600 400", xmlns="http://www.w3.org/2000/svg". Uniquement rect, path, polygon, polyline, circle, ellipse, line, g et linearGradient. Aucun texte, aucun script, aucune image, aucun lien. Moins de 14000 caractères. 4 couleurs de palette.`, 8000);
      const svg = String(r.svg || '');
      if (!svg.startsWith('<svg') || svg.length > 40000 || /<script|<foreignObject|<image|\son\w+\s*=|href\s*=/i.test(svg)) {
        return res.status(502).json({ error: 'svg' });
      }
      return res.status(200).json({
        svg,
        resume: clip(r.resume, 600),
        resume_tr: clip(r.resume_tr, 600),
        palette: (Array.isArray(r.palette) ? r.palette : []).slice(0, 5).map(c => ({ nom: clip(c && c.nom, 40), hex: clip(c && c.hex, 7) })),
        materiaux: (Array.isArray(r.materiaux) ? r.materiaux : []).slice(0, 6).map(x => clip(x, 80))
      });
    }
    return res.status(400).json({ error: 'mode' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server' });
  }
};
