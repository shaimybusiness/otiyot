// POST /api/vente : bloque les lettres d'un panier d'un seul coup (personne d'autre ne peut les prendre) et enregistre la vente.
const { redis, plages, json, corps, pret, MODE, P, TOTAL } = require('./_base');
const LUA = `
local conf = {}
for i = 2, #ARGV do if redis.call('SISMEMBER', KEYS[1], ARGV[i]) == 1 then conf[#conf+1] = ARGV[i] end end
if #conf > 0 then return conf end
for i = 2, #ARGV, 5000 do redis.call('SADD', KEYS[1], unpack(ARGV, i, math.min(i+4999, #ARGV))) end
redis.call('RPUSH', KEYS[2], ARGV[1])
return {}`;
const txt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { ok: false });
  if (!pret()) return json(res, 503, { ok: false, raison: 'base' });
  let b; try { b = await corps(req); } catch (e) { return json(res, 413, { ok: false }); }
  const items = Array.isArray(b.items) ? b.items.slice(0, 50) : [];
  const ids = [], lignes = [];
  for (const it of items) {
    const l = (Array.isArray(it.ids) ? it.ids : []).map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < TOTAL);
    ids.push(...l);
    lignes.push({ ids: l.length, plages: plages(l), dedicace: txt(it.who, 80), quoi: txt(it.quoi, 30) || (l.length ? 'Lettre' : 'Don libre'), prix: Math.max(0, Math.round(Number(it.prix) || 0)), glyphes: String(it.glyphes || '').replace(/[^\u05D0-\u05EA]/g, '').slice(0, 400), ou: txt(it.ou, 80) });
  }
  const uniq = [...new Set(ids)];
  if (uniq.length !== ids.length) return json(res, 400, { ok: false, raison: 'doublon' });
  if (!lignes.length) return json(res, 400, { ok: false, raison: 'vide' });
  if (uniq.length > 200000) return json(res, 400, { ok: false });
  const vente = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    date: new Date().toISOString(), mode: MODE,
    plages: plages(uniq), lettres: uniq.length,
    montant: lignes.reduce((t, l) => t + l.prix, 0),
    dedicace: lignes.map((l) => l.dedicace).filter(Boolean)[0] || '',
    lignes,
    email: txt(b.email, 120), tel: txt(b.tel, 30), langue: txt(b.lang, 5),
    paiement: MODE === 'reel' ? 'En attente' : 'Démo'
  };
  try {
    const conf = await redis(['EVAL', LUA, '2', P + 'prises', P + 'ventes', JSON.stringify(vente), ...uniq.map(String)]);
    if (Array.isArray(conf) && conf.length) return json(res, 409, { ok: false, raison: 'prises', conflits: conf.map(Number).slice(0, 500) });
    json(res, 200, { ok: true, id: vente.id, mode: MODE });
  } catch (e) { json(res, 500, { ok: false, raison: 'base' }); }
};
