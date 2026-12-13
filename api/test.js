// GET /api/test?cle=…&action=vendre|effacer : outils d'essai, seulement en mode démo et avec la clé du tableau de bord.
const { redis, plages, json, pret, MODE, P } = require('./_base');
module.exports = async (req, res) => {
  const cle = process.env.OTIYOT_CLE_TABLEAU || '';
  const q = new URL(req.url, 'http://x').searchParams;
  if (!cle || q.get('cle') !== cle || MODE !== 'demo') return json(res, 403, { ok: false });
  if (!pret()) return json(res, 503, { ok: false, raison: 'base' });
  try {
    if (q.get('action') === 'effacer') { await redis(['DEL', P + 'prises', P + 'ventes']); return json(res, 200, { ok: true, efface: true }); }
    if (q.get('action') === 'vendre') {
      const ids = [0, 1, 2];
      const v = { id: 'test' + Date.now().toString(36), date: new Date().toISOString(), mode: MODE, plages: plages(ids), lettres: 3, montant: 78, dedicace: 'Essai Claude', lignes: [{ ids: 3, plages: plages(ids), dedicace: 'Essai Claude', quoi: 'Lettres', prix: 78, glyphes: 'ברא', ou: 'Bereshit · Colonne 1 · ligne 1' }], email: '', tel: '', langue: 'fr', paiement: 'Démo' };
      const dejà = await redis(['SISMEMBER', P + 'prises', '0']);
      if (dejà === 1) return json(res, 200, { ok: true, deja: true });
      await redis(['SADD', P + 'prises', '0', '1', '2']); await redis(['RPUSH', P + 'ventes', JSON.stringify(v)]);
      return json(res, 200, { ok: true, vente: v.id });
    }
    json(res, 400, { ok: false });
  } catch (e) { json(res, 500, { ok: false, raison: 'base' }); }
};
