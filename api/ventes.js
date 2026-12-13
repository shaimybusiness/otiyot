// GET /api/ventes?cle=… : toutes les ventes avec les détails, pour le tableau de bord (protégé par une clé).
const { redis, json, pret, MODE, P, TOTAL } = require('./_base');
module.exports = async (req, res) => {
  const cle = process.env.OTIYOT_CLE_TABLEAU || '';
  const q = new URL(req.url, 'http://x').searchParams.get('cle') || '';
  if (!cle || q !== cle) return json(res, 403, { ok: false });
  if (!pret()) return json(res, 200, { pret: false, mode: MODE, total: TOTAL, ventes: [] });
  try {
    const l = await redis(['LRANGE', P + 'ventes', '0', '-1']);
    const ventes = (l || []).map((s) => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
    json(res, 200, { pret: true, mode: MODE, total: TOTAL, ventes });
  } catch (e) { json(res, 500, { ok: false, raison: 'base' }); }
};
