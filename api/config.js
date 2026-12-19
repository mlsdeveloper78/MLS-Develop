// Donne au site les réglages publics (ces deux clés ne sont pas secrètes).
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.status(200).json({
    supabaseUrl: process.env.SUPABASE_URL || null,
    anonKey: process.env.SUPABASE_ANON_KEY || null,
    ai: !!process.env.ANTHROPIC_API_KEY
  });
};
