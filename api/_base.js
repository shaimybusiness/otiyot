// Petite base partagée par les fonctions /api (Upstash Redis via son API REST, sans dépendance).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const MODE = (process.env.OTIYOT_MODE || 'demo') === 'reel' ? 'reel' : 'demo';
const P = 'otiyot:' + MODE + ':';
const TOTAL = 304850; // lettres du texte du site
const pret = () => !!(URL_ && TOKEN);
async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || ('redis ' + r.status));
  return j.result;
}
// ids triés -> plages [[début, fin], ...]
function plages(ids) {
  const s = [...new Set(ids)].sort((a, b) => a - b), out = [];
  for (const i of s) { const l = out[out.length - 1]; if (l && i === l[1] + 1) l[1] = i; else out.push([i, i]); }
  return out;
}
const deplier = (pl) => { const o = []; for (const [a, b] of pl) for (let i = a; i <= b; i++) o.push(i); return o; };
function json(res, code, data, cache) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cache || 'no-store');
  res.end(JSON.stringify(data));
}
async function corps(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  let t = ''; for await (const c of req) t += c; if (t.length > 2e6) throw new Error('trop gros');
  try { return JSON.parse(t || '{}'); } catch (e) { return {}; }
}
module.exports = { redis, plages, deplier, json, corps, pret, MODE, P, TOTAL };
