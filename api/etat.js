// GET /api/etat : les lettres déjà prises (sans données personnelles), pour les bloquer sur le site.
const { redis, json, pret, MODE, P } = require('./_base');
module.exports = async (req, res) => {
  if (!pret()) return json(res, 200, { pret: false, mode: MODE, prises: [] });
  try {
    const l = await redis(['LRANGE', P + 'ventes', '0', '-1']);
    const prises = (l || []).map((s) => { try { const v = JSON.parse(s); return { p: v.plages, n: v.dedicace || '', t: v.date }; } catch (e) { return null; } }).filter(Boolean);
    json(res, 200, { pret: true, mode: MODE, prises }, 'public, s-maxage=5, stale-while-revalidate=30');
  } catch (e) { json(res, 200, { pret: false, mode: MODE, prises: [], erreur: 'base' }); }
};
