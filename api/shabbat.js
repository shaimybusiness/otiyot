// Horaires de Shabbat pour les villes Otiyot, lus chez Hebcal.com (licence CC BY 4.0, gratuit, sans clé).
// GET /api/shabbat            -> le prochain Shabbat
// GET /api/shabbat?date=AAAA-MM-JJ  -> le Shabbat de la semaine de cette date
// Méthode : allumage = valeurs par défaut Hebcal (Israël 20 min avant le coucher, Jérusalem 40, Haïfa 30, diaspora 18) ;
// sortie = tsét hakokhavim, soleil à 8,5° sous l'horizon (M=on). Rien n'est calculé ici : tout vient de Hebcal.
const { json } = require('./_base');
const VILLES = [
  { id: 'jerusalem', nom: 'Jérusalem', he: 'ירושלים', pays: 'IL', g: 281184 },
  { id: 'tel-aviv', nom: 'Tel-Aviv', he: 'תל אביב', pays: 'IL', g: 293397 },
  { id: 'netanya', nom: 'Netanya', he: 'נתניה', pays: 'IL', g: 294071 },
  { id: 'ashdod', nom: 'Ashdod', he: 'אשדוד', pays: 'IL', g: 295629 },
  { id: 'ashkelon', nom: 'Ashkelon', he: 'אשקלון', pays: 'IL', g: 295620 },
  { id: 'haifa', nom: 'Haïfa', he: 'חיפה', pays: 'IL', g: 294801 },
  { id: 'bnei-brak', nom: 'Bnei Brak', he: 'בני ברק', pays: 'IL', g: 295514 },
  { id: 'raanana', nom: 'Raanana', he: 'רעננה', pays: 'IL', g: 293807 },
  { id: 'paris', nom: 'Paris', he: 'פריז', pays: 'FR', g: 2988507 },
  { id: 'marseille', nom: 'Marseille', he: 'מרסיי', pays: 'FR', g: 2995469 },
  { id: 'lyon', nom: 'Lyon', he: 'ליון', pays: 'FR', g: 2996944 },
  { id: 'nice', nom: 'Nice', he: 'ניס', pays: 'FR', g: 2990440 },
  { id: 'strasbourg', nom: 'Strasbourg', he: 'שטרסבורג', pays: 'FR', g: 2973783 },
  { id: 'toulouse', nom: 'Toulouse', he: 'טולוז', pays: 'FR', g: 2972315 },
  { id: 'bordeaux', nom: 'Bordeaux', he: 'בורדו', pays: 'FR', g: 3031582 },
  { id: 'londres', nom: 'Londres', he: 'לונדון', pays: 'GB', g: 2643743 },
  { id: 'manchester', nom: 'Manchester', he: 'מנצ׳סטר', pays: 'GB', g: 2643123 },
];
const heure = (iso) => (/T(\d{2}:\d{2})/.exec(iso || '') || [])[1] || '';
async function une(v, d) {
  const u = new URL('https://www.hebcal.com/shabbat');
  u.searchParams.set('cfg', 'json'); u.searchParams.set('geonameid', String(v.g)); u.searchParams.set('M', 'on');
  u.searchParams.set('leyning', 'off'); u.searchParams.set('hdp', '1');
  if (v.pays === 'IL') u.searchParams.set('i', 'on');
  if (d) { u.searchParams.set('gy', d.slice(0, 4)); u.searchParams.set('gm', String(+d.slice(5, 7))); u.searchParams.set('gd', String(+d.slice(8, 10))); }
  const r = await fetch(u, { headers: { 'User-Agent': 'otiyot613 (shabbat)' } });
  if (!r.ok) throw new Error('hebcal ' + r.status);
  const j = await r.json();
  const it = Array.isArray(j.items) ? j.items : [];
  const c = it.filter((x) => x.category === 'candles'), h = it.filter((x) => x.category === 'havdalah');
  const p = it.find((x) => x.category === 'parashat');
  const loc = j.location || {};
  // l'allumage du vendredi = le dernier allumage avant la havdala de Shabbat
  const hv = h[h.length - 1] || null;
  const cv = hv ? c.filter((x) => x.date < hv.date).pop() : c[0];
  return {
    id: v.id, nom: v.nom, he: v.he, pays: v.pays, geonameid: v.g,
    lieu: String(loc.title || ''), tzid: String(loc.tzid || ''),
    entree: heure(cv && cv.date), sortie: heure(hv && hv.date), entree_iso: (cv && cv.date) || '', sortie_iso: (hv && hv.date) || '',
    paracha: p ? String(p.title || '') : '', paracha_he: p ? String(p.hebrew || '') : '', date_he: p ? String(p.hdate || '') : '',
    fetes: it.filter((x) => x.category === 'holiday').map((x) => String(x.title || '')),
  };
}
module.exports = async (req, res) => {
  const q = new URL(req.url, 'http://x').searchParams;
  const d = /^\d{4}-\d{2}-\d{2}$/.test(q.get('date') || '') ? q.get('date') : '';
  const out = await Promise.all(VILLES.map((v) => une(v, d).then((x) => x, (e) => ({ id: v.id, nom: v.nom, pays: v.pays, erreur: String(e.message || e) }))));
  const ok = out.filter((x) => !x.erreur);
  const pi = ok.find((x) => x.pays === 'IL'), pd = ok.find((x) => x.pays !== 'IL');
  const shabbat = ((ok.find((x) => x.sortie_iso) || {}).sortie_iso || '').slice(0, 10);
  json(res, 200, {
    source: 'Hebcal.com (CC BY 4.0)',
    methode: 'Allumage : valeurs Hebcal par défaut (Israël 20 min avant le coucher du soleil, Jérusalem 40, Haïfa 30 ; diaspora 18). Sortie : tsét hakokhavim, soleil 8,5° sous l’horizon.',
    shabbat, paracha_israel: pi ? pi.paracha : '', paracha_israel_he: pi ? pi.paracha_he : '',
    paracha_diaspora: pd ? pd.paracha : '', paracha_diaspora_he: pd ? pd.paracha_he : '',
    date_he: pi ? pi.date_he : (pd ? pd.date_he : ''), recupere_le: new Date().toISOString(),
    erreurs: out.length - ok.length, villes: out,
  }, 'public, s-maxage=3600, stale-while-revalidate=86400');
};
