/* =====================================================================
   OTIYOT · Atelier 3D (Three.js r160)
   Un seul moteur 3D partagé par toute la page : chaque objet est calculé
   puis recopié dans son propre canevas. Rien ne tourne hors de l'écran.
   - mantle()  : le manteau de velours du Sefer Torah de l'accueil
   - vue(...)  : lettres Stam, parchemins, Sefer Torah, plaque, nom en lettres
   ===================================================================== */
import * as THREE from './three.module.min.js';
import {GLYPHES} from './lettres-stam.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = innerWidth < 760 || innerWidth < innerHeight;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const lisse = (v, c, dt, k) => v + (c - v) * (1 - Math.exp(-dt * k));

/* ---------- moteur ---------- */
const R = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
R.setPixelRatio(1);
R.outputColorSpace = THREE.SRGBColorSpace;
R.toneMapping = THREE.ACESFilmicToneMapping;
R.toneMappingExposure = 1.05;
const GLC = R.domElement;
let gw = 0, gh = 0, perdu = false;
GLC.addEventListener('webglcontextlost', e => { e.preventDefault(); perdu = true; document.documentElement.classList.remove('lx3d'); window.LXM = null; });
/* le canevas du moteur ne fait que grandir : pas de réallocation à chaque objet */
function rendre(scene, cam, w, h, ctx, x, y, dw, dh) {
  if (w > gw || h > gh) { gw = Math.max(gw, w); gh = Math.max(gh, h); R.setSize(gw, gh, false); }
  R.setViewport(0, 0, w, h); R.setScissor(0, 0, w, h); R.setScissorTest(true);
  R.setClearColor(0, 0); R.clear(); R.render(scene, cam);
  ctx.drawImage(GLC, 0, gh - h, w, h, x, y, dw, dh);
}

/* ---------- studio photo : quelques panneaux de lumière dans une pièce sombre ---------- */
function studio(fond, force, face) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(24, 16, 24), new THREE.MeshBasicMaterial({color: fond, side: THREE.BackSide})));
  const pan = (w, h, x, y, z, i, c) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c || 0xffffff).multiplyScalar(i * force), side: THREE.DoubleSide}));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  pan(7, 4, -7, 6, 5, 9, 0xfff4e2); pan(2, 9, 9, 1, 3, 6); pan(1.2, 10, -10, 0, -2, 5);
  pan(9, 2, 0, 7.5, 0, 5); pan(5, 1.4, 2, -6, 6, 1.6, 0xffe2b0); pan(3, 5, 4, 3, 10, 2.2);
  if (face) pan(14, 9, 1, 2, 11, face, 0xfff0d8);
  const g = new THREE.PMREMGenerator(R), t = g.fromScene(s, .03).texture; g.dispose(); return t;
}
const ENV = studio(0x3b3b39, 1), ENV_NOIR = studio(0x0d0d0c, 1, .95);

/* ---------- matières ---------- */
const ENCRE = new THREE.MeshPhysicalMaterial({color: 0x0b0c0b, roughness: .42, clearcoat: .7, clearcoatRoughness: .2, envMapIntensity: .5});
const OR = new THREE.MeshStandardMaterial({color: 0xc89b52, metalness: 1, roughness: .26, envMapIntensity: 1.15});
const OR_MAT = new THREE.MeshStandardMaterial({color: 0xcda25a, metalness: 1, roughness: .4, envMapIntensity: 1});
const ACIER = new THREE.MeshStandardMaterial({color: 0xd6d9d8, metalness: 1, roughness: .36, envMapIntensity: 1.7});

/* ---------- lettres Stam en volume ---------- */
const GEO = {};
function lettreGeo(c) {
  if (GEO[c]) return GEO[c];
  const g = GLYPHES[c]; if (!g) return null;
  const p = new THREE.ShapePath();
  for (const k of g[1]) {
    if (k[0] === 'M') p.moveTo(k[1], k[2]);
    else if (k[0] === 'L') p.lineTo(k[1], k[2]);
    else if (k[0] === 'Q') p.quadraticCurveTo(k[1], k[2], k[3], k[4]);
    else p.bezierCurveTo(k[1], k[2], k[3], k[4], k[5], k[6]);
  }
  const e = new THREE.ExtrudeGeometry(p.toShapes(false), {depth: .11, bevelEnabled: true, bevelThickness: .02, bevelSize: .011, bevelOffset: -.004, bevelSegments: MOB ? 3 : 5, curveSegments: MOB ? 5 : 8});
  e.computeBoundingBox(); const b = e.boundingBox;
  e.translate(-(b.min.x + b.max.x) / 2, 0, -(b.min.z + b.max.z) / 2);
  e.userData = {w: b.max.x - b.min.x, cy: (b.min.y + b.max.y) / 2, h: b.max.y - b.min.y};
  return GEO[c] = e;
}
function lettre(c, faces) {
  const g = lettreGeo(c), m = new THREE.Mesh(g, faces || [ENCRE, OR]), o = new THREE.Group();
  m.position.y = -g.userData.cy; o.add(m); o.userData = g.userData; return o;
}
const HREF = lettreGeo('ה').userData;

/* ---------- parchemin : surface qui s'enroule aux deux bouts ---------- */
const VERSET = 'ועתה כתבו לכם את השירה הזאת ולמדה את בני ישראל שימה בפיהם למען תהיה לי השירה הזאת לעד בבני ישראל';
let polices = null;
const police = () => polices || (polices = document.fonts.load('60px "Stam Otiyot"', 'א').catch(() => 0));
function texParch(w, h, dessin) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#eadfc4'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const px = Math.random() * w, py = Math.random() * h, r = h * (.1 + Math.random() * .35), g = x.createRadialGradient(px, py, 0, px, py, r); const s = Math.random() < .5; g.addColorStop(0, s ? 'rgba(255,248,228,.16)' : 'rgba(168,128,72,.09)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(120,86,44,${(Math.random() * .07).toFixed(3)})`; x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 14, 1); }
  x.fillStyle = '#1b130b'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.textAlign = 'right';
  dessin(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/* une colonne de texte justifiée, comme dans un vrai Sefer Torah */
function colonne(x, x0, x1, y0, y1, n, depart) {
  const mots = VERSET.split(' '), lh = (y1 - y0) / n, L = x1 - x0; let k = depart || 0;
  x.font = `${lh * .74}px "Stam Otiyot"`;
  for (let r = 0; r < n; r++) {
    const l = []; let w = 0; const esp = lh * .26;
    for (;;) { const m = mots[k % mots.length], mw = x.measureText(m).width; if (l.length && w + mw + esp * l.length > L) break; l.push([m, mw]); w += mw; k++; }
    const g = l.length > 1 ? (L - w) / (l.length - 1) : 0; let px = x1;
    for (const [m, mw] of l) { x.fillText(m, px, y0 + (r + .5) * lh); px -= mw + g; }
  }
}
function surface(L, H, plat, r0, tours, onde) {
  const N = 220, M = 6, P = [];
  const demi = s => { let X = 0, Z = 0, th = 0; const o = [[0, 0]], n = N / 2, ds = (L / 2) / n; for (let i = 1; i <= n; i++) { const q = i * ds; if (q > plat / 2) { const v = (q - plat / 2) / (L / 2 - plat / 2), r = r0 * (1 - .34 * v); th += ds / r; } else th = onde * Math.sin(q / (plat / 2) * Math.PI) * -1; X += Math.cos(th) * ds; Z += Math.sin(th) * ds; o.push([X * s, Z]); } return o; };
  const g = demi(-1), d = demi(1); for (let i = N / 2; i > 0; i--) P.push(g[i]); for (const q of d) P.push(q);
  const pos = [], uv = [], idx = [];
  P.forEach((p, i) => { for (let j = 0; j <= M; j++) { pos.push(p[0], H * (j / M - .5), p[1]); uv.push(i / N, j / M); } });
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
const parch = t => new THREE.MeshStandardMaterial({map: t, color: 0xfff1d6, roughness: .82, side: THREE.DoubleSide, envMapIntensity: 1.25});

/* ---------- le vrai Sefer Torah : photo du manteau posée sur un volume de tissu ---------- */
const MRX = .172, MRZ = .112, MTOP = .305, MBOT = -.4215, IH = 415 / 395, ITOP = .5 + 8 / 395, WL = 107 / 395, WR = 112 / 395, AXL = .555, AXR = .445, RIM = .205;
const image = src => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; });
const texImg = i => { const t = new THREE.Texture(i); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
const IMGS = Promise.all([image('img/21.webp?v=1203'), image('img/01.webp?v=1203'), image('img/02.webp?v=1203')]);
let MANT = null;
function manteau(im) {
  if (MANT) return MANT;
  const map = texImg(im); map.wrapS = THREE.RepeatWrapping;
  /* la broderie argentée est reconnue dans la photo : elle devient du métal, le reste du velours */
  const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * im.height / im.width); const x = c.getContext('2d', {willReadFrequently: true});
  x.drawImage(im, 0, 0, c.width, c.height); const D = x.getImageData(0, 0, c.width, c.height), d = D.data;
  for (let i = 0; i < d.length; i += 4) { const M = Math.max(d[i], d[i + 1], d[i + 2]), m = Math.min(d[i], d[i + 1], d[i + 2]), a = cl((m - 70) / 90, 0, 1) * cl(1 - (M - m) / 60, 0, 1); d[i] = a * 255; d[i + 1] = 235 - a * 125; d[i + 2] = a * 150; d[i + 3] = 255; }
  x.putImageData(D, 0, 0); const mr = new THREE.CanvasTexture(c); mr.wrapS = THREE.RepeatWrapping; mr.anisotropy = 4;
  const NU = MOB ? 120 : 200, NV = 44, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NU; i++) { const t = i / NU * Math.PI * 2;
    for (let j = 0; j <= NV; j++) { const v = j / NV, b = 1 - v, ep = v > .965 ? Math.sqrt(1 - Math.pow((v - .965) / .035, 2) * .55) : 1;
      /* plis du velours : presque nuls en haut, plus libres vers les franges */
      const pli = 1 + (.004 + .02 * b * b) * (Math.sin(t * 9 + 1.2) * .6 + Math.sin(t * 14 + 4) * .4) + .02 * b;
      pos.push(MRX * Math.sin(t) * ep * pli, MBOT + (MTOP - MBOT) * v, MRZ * Math.cos(t) * ep * pli); uv.push(t / (Math.PI * 2) + .5, v); } }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({map, metalnessMap: mr, roughnessMap: mr, metalness: 1, roughness: 1, bumpMap: mr, bumpScale: 1.1, sheen: .55, sheenColor: new THREE.Color(0x3f8a5c), sheenRoughness: .42, transparent: true, alphaTest: .35, envMapIntensity: .9});
  const dessus = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshPhysicalMaterial({color: 0x0c2a18, roughness: .95, sheen: .6, sheenColor: new THREE.Color(0x3f8a5c)}));
  dessus.rotation.x = -Math.PI / 2; dessus.scale.set(MRX * .68, MRZ * .68, 1); dessus.position.y = MTOP - .001;
  const grp = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(G, mat)); g.add(dessus.clone()); return g; };
  return MANT = {grp};
}

/* manteau de l'accueil : même repère que le décor de la page, l'image retombe au pixel près */
async function initManteau() {
  const [m] = await IMGS, s = new THREE.Scene(); s.environment = ENV;
  const inc = new THREE.Group(), g = manteau(m).grp(); inc.add(g); s.add(inc);
  const cle = new THREE.DirectionalLight(0xfff1dc, 2.1), amb = new THREE.HemisphereLight(0xffffff, 0x1b2a20, .75); s.add(cle, amb);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  window.LXM = (ctx, dpr, S, cx, cy, rot, elev, lift, lx, large) => {
    if (perdu) return false;
    const w = S * .56 * large, h = S * .84, k = Math.min(1, 1500 / Math.max(w * dpr, h * dpr)) * dpr, oy = cy - (MTOP + .05 + lift) * S;
    cam.left = -w / 2; cam.right = w / 2; cam.top = h / 2; cam.bottom = -h / 2; cam.updateProjectionMatrix();
    inc.rotation.x = elev; g.rotation.y = rot; inc.scale.set(S * large, S, S);
    /* centre du cadre = oy + h/2 à l'écran */
    inc.position.y = (oy + h / 2) - (cy - lift * S * Math.cos(elev));
    cam.near = -S * 2; cam.far = S * 2; cam.updateProjectionMatrix();
    cle.position.set(-2.4 + lx * 3, 2.6, 3.4);
    rendre(s, cam, Math.round(w * k), Math.round(h * k), ctx, cx - w / 2, oy, w, h); return true;
  };
  window.dispatchEvent(new Event('lx:manteau'));
}

/* ---------- vues ---------- */
const VUES = new Set(); let boucle = 0, dernier = 0, plafond = MOB ? 1.75 : 2, lent = 0, nb = 0;
const oeil = new IntersectionObserver(es => { for (const e of es) { const v = e.target._vue; if (!v) continue; v.vis = e.isIntersecting; if (v.vis && !boucle) { dernier = 0; boucle = requestAnimationFrame(tour); } } }, {rootMargin: '80px'});
function tour(now) {
  boucle = 0; const brut = dernier ? (now - dernier) / 1000 : .016, dt = Math.min(.05, brut); dernier = now; let on = false;
  /* si l'appareil peine, on baisse un peu la finesse plutôt que la fluidité */
  if (brut < .3) { lent += brut; if (++nb === 45) { if (lent / 45 > .027 && plafond > 1) plafond = Math.max(1, plafond - .25); lent = nb = 0; } }
  if (!perdu) for (const v of VUES) { if (!v.vis || document.hidden) continue; on = true; peindre(v, dt); }
  if (on && !RM) boucle = requestAnimationFrame(tour);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && !boucle) { dernier = 0; boucle = requestAnimationFrame(tour); } });
function peindre(v, dt) {
  const c = v.c, w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
  const d = Math.min(devicePixelRatio || 1, v.max || 9, plafond), W = Math.round(w * d), H = Math.round(h * d);
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; v.cam.aspect = w / h; /* l'objet tient toujours en entier, même dans une vignette étroite */ if (v.large) v.cam.position.z = Math.max(v.z0, v.large / (2 * Math.tan(v.cam.fov * Math.PI / 360) * v.cam.aspect)); v.cam.updateProjectionMatrix(); }
  v.t += dt; v.px = lisse(v.px, v.ix, dt, 5); v.py = lisse(v.py, v.iy, dt, 5); v.f(v, dt, w, h);
  v.x.clearRect(0, 0, W, H); rendre(v.s, v.cam, W, H, v.x, 0, 0, W, H);
  if (!v.ok) { v.ok = 1; c.classList.add('ok'); c.parentElement.classList.add('ok3d'); }
}
function vue(c, zone, o) {
  const v = {c, x: c.getContext('2d'), s: new THREE.Scene(), cam: new THREE.PerspectiveCamera(o.fov || 22, 1, .1, 60), t: Math.random() * 5, ix: 0, iy: 0, px: 0, py: 0, vis: false, f: o.f, max: o.max, large: o.large, z0: o.z || 5};
  v.s.environment = o.noir ? ENV_NOIR : ENV; v.cam.position.z = o.z || 5;
  const l = new THREE.DirectionalLight(0xfff3e0, o.lum == null ? 1.6 : o.lum); l.position.set(-3, 4, 5); v.s.add(l);
  if (o.init) o.init(v);
  zone.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = zone.getBoundingClientRect(); v.ix = cl((e.clientX - r.left) / r.width * 2 - 1, -1, 1); v.iy = cl((e.clientY - r.top) / r.height * 2 - 1, -1, 1); }, {passive: true});
  zone.addEventListener('pointerleave', () => { v.ix = v.iy = 0; });
  c._vue = v; VUES.add(v); oeil.observe(c); return v;
}
const balance = (o, v, amp) => { o.rotation.y = (RM ? -.35 : Math.sin(v.t * .55) * amp) + v.px * .5; o.rotation.x = .06 + v.py * .18; o.position.y = RM ? 0 : Math.sin(v.t * .8) * .018; };

/* catalogue des objets */
const OBJETS = {
  lettre: (c, z, o) => vue(c, z, {z: 5, large: 1.75, noir: o.or, init: v => { v.o = lettre(o.l, o.or ? [OR_MAT, OR] : null); v.o.scale.setScalar(1.55 / Math.max(v.o.userData.h, .5)); v.s.add(v.o); }, f: v => balance(v.o, v, .62)}),
  ligne: (c, z) => vue(c, z, {z: 5, large: 2.55, lum: 2.2, init: v => { const t = texParch(2048, 300, (x, w, h) => { x.font = '170px "Stam Otiyot"'; const s = VERSET.split(' ').slice(1, 6).join(' '); let f = 170; while (x.measureText(s).width > w * .5) x.font = `${--f}px "Stam Otiyot"`; x.textAlign = 'center'; x.fillText(s, w / 2, h * .54); });
    v.o = new THREE.Mesh(surface(3.55, .52, 1.95, .12, 1, .16), parch(t)); v.s.add(v.o); }, f: v => { balance(v.o, v, .3); v.o.rotation.x += .1; }}),
  colonne: (c, z) => vue(c, z, {z: 5, large: 1.95, lum: 2.2, init: v => { const t = texParch(2048, 1130, (x, w, h) => colonne(x, w * .33, w * .67, h * .1, h * .9, 15));
    v.o = new THREE.Mesh(surface(3.1, 1.5, 1.2, .15, 1, .1), parch(t)); v.s.add(v.o); }, f: v => { balance(v.o, v, .36); }}),
  sefer: (c, z) => vue(c, z, {z: 5, fov: 12.6, lum: 2.2, init: v => { v.o = new THREE.Group(); v.s.add(v.o); IMGS.then(([m, l, r]) => {
      v.m = manteau(m).grp(); v.o.add(v.m); v.r = [];
      [[l, -.124, WL, AXL], [r, .124, WR, AXR]].forEach(([im, ax, w, a]) => { const t = texImg(im); [[0, RIM], [(ITOP - MBOT) / IH, 1]].forEach(([a0, a1]) => { const g = new THREE.PlaneGeometry(w, IH * (a1 - a0)), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - a1 + u.getY(i) * (a1 - a0));
        const p = new THREE.Mesh(g, new THREE.MeshBasicMaterial({map: t, transparent: true, toneMapped: false})); p.position.y = ITOP - IH * (a0 + a1) / 2; p.userData = {ax, dx: (.5 - a) * w}; v.o.add(p); v.r.push(p); }); }); }); },
    f: v => { if (!v.m) return; const a = (RM ? -.3 : Math.sin(v.t * .5) * .42) + v.px * .5; v.m.rotation.y = a; v.o.position.y = RM ? 0 : Math.sin(v.t * .8) * .006; for (const p of v.r) { p.position.x = p.userData.ax * Math.cos(a) + p.userData.dx; p.position.z = -p.userData.ax * Math.sin(a); } }}),
  rouleau: (c, z) => vue(c, z, {z: 5, large: 1.42, fov: 15, lum: 2, init: v => { v.o = new THREE.Group(); v.s.add(v.o);
      const h = .475 * IH, b = .5, t = texParch(1536, 768, (x, w, H) => { colonne(x, w * .54, w * .92, H * .1, H * .9, 11); colonne(x, w * .08, w * .46, H * .1, H * .9, 11, 7); });
      const g = new THREE.PlaneGeometry(b * 2, h, 40, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getX(i) / b; p.setZ(i, -.07 * (1 - k * k)); } g.computeVertexNormals();
      const s = new THREE.Mesh(g, parch(t)); s.position.y = ITOP - .268 * IH - h / 2; v.o.add(s);
      IMGS.then(([, l, r]) => [[l, -b, WL, AXL], [r, b, WR, AXR]].forEach(([im, ax, w, a]) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, IH), new THREE.MeshBasicMaterial({map: texImg(im), transparent: true, toneMapped: false})); q.position.set(ax + (.5 - a) * w, ITOP - IH / 2, .03); v.o.add(q); })); },
    f: v => { v.o.rotation.y = (RM ? 0 : Math.sin(v.t * .5) * .14) + v.px * .16; v.o.rotation.x = v.py * .06; }}),
  plaque: (c, z) => vue(c, z, {z: 5, large: 1.95, lum: 1.4, init: v => { v.o = new THREE.Group(); v.s.add(v.o);
      const L = 1.5, H = .86, r = .4, s = new THREE.Shape(); s.moveTo(-L / 2 + r, -H / 2); s.lineTo(L / 2 - r, -H / 2); s.absarc(L / 2 - r, 0, H / 2, -Math.PI / 2, Math.PI / 2); s.lineTo(-L / 2 + r, H / 2); s.absarc(-L / 2 + r, 0, H / 2, Math.PI / 2, Math.PI * 1.5);
      const tr = new THREE.Path(); tr.absarc(-L / 2 + .15, 0, .05, 0, 7); s.holes.push(tr);
      const k = document.createElement('canvas'); k.width = 1024; k.height = 588; const x = k.getContext('2d'); x.fillStyle = '#777'; x.fillRect(0, 0, 1024, 588);
      for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},.035)`; x.fillRect(Math.random() * 1024, Math.random() * 588, 40 + Math.random() * 160, 1); }
      x.strokeStyle = '#fff'; x.lineWidth = 11; x.lineJoin = 'round'; const et = (cx, cy, R0) => [-1, 1].forEach(q => { x.beginPath(); for (let i = 0; i < 3; i++) { const a = q * Math.PI / 2 + i * Math.PI * 2 / 3; x[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * R0, cy + Math.sin(a) * R0); } x.closePath(); x.stroke(); }); et(555, 190, 92);
      x.fillStyle = '#fff'; x.direction = 'rtl'; x.textAlign = 'center'; x.font = '700 104px "Frank Ruhl Libre","David Libre",serif'; x.fillText('עם ישראל חי', 555, 424);
      const b = new THREE.CanvasTexture(k); b.wrapS = b.wrapT = THREE.RepeatWrapping; b.repeat.set(1 / L, 1 / H); b.offset.set(.5, .5); b.anisotropy = 8;
      const face = ACIER.clone(); face.bumpMap = b; face.bumpScale = 3.2; face.color.set(0xe2e5e3); face.roughness = .46;
      const g = new THREE.ExtrudeGeometry(s, {depth: .035, bevelEnabled: true, bevelThickness: .018, bevelSize: .02, bevelSegments: 5, curveSegments: 36});
      const p1 = new THREE.Mesh(g, [face, ACIER]), p2 = new THREE.Mesh(g, [ACIER, ACIER]); p2.position.set(.05, .1, -.13); p2.rotation.z = .2; v.o.add(p1, p2);
      const cv = new THREE.CatmullRomCurve3([[-.6, 0, .1], [-.68, .3, .06], [-.5, .75, -.1], [-.1, 1.25, -.3], [.3, 1.6, -.5]].map(q => new THREE.Vector3(...q))), n = 34, bi = new THREE.InstancedMesh(new THREE.SphereGeometry(.026, 14, 10), ACIER, n), m4 = new THREE.Matrix4();
      cv.getSpacedPoints(n - 1).forEach((q, i) => bi.setMatrixAt(i, m4.makeTranslation(q.x, q.y, q.z))); v.o.add(bi); v.o.rotation.z = -.1; v.cam.position.y = .1; },
    f: v => { balance(v.o, v, .42); v.o.position.y -= .06; }})
};

/* ---------- « Une lettre, un nom » : le nom saisi se compose en lettres 3D ---------- */
function nomVue(c, zone, scene) {
  const v = vue(c, zone, {z: 12, fov: 26, max: MOB ? 1.5 : 1.6, init: v => {
    v.s.fog = new THREE.Fog(0xe9e9e7, 11, 23); v.mots = new THREE.Group(); v.s.add(v.mots); v.L = []; v.fond = [];
    const AB = 'אבגדהוזחטיכלמנסעפצקרשת', n = innerWidth <= 820 ? 0 : 18;
    for (let i = 0; i < n; i++) { const o = lettre(AB[(i * 7 + 3) % 22]), k = i / n, cote = i % 2 ? 1 : -1;
      o.userData = {x: cote * (MOB ? .25 + (i * .37 % 1) * .8 : .52 + (i * .618 % 1) * .62), y: ((i * .377 + .1) % 1) * 2 - 1, z: -1.5 - (i * .53 % 1) * 8, v: .1 + (i * .29 % 1) * .16, r: i};
      if (MOB) { o.userData.y = (i % 2 ? 1 : -1) * (.74 + (i * .29 % 1) * .3); o.userData.z -= 2.5; } o.scale.setScalar(MOB ? .8 + (i * .41 % 1) * .5 : 1.1 + (i * .41 % 1) * .9); v.fond.push(o); v.s.add(o); } }, f: (v, dt, w, h) => {
    const Hw = 2 * 12 * Math.tan(13 * Math.PI / 180), u = Hw / h, r = scene.getBoundingClientRect(), q = c.getBoundingClientRect();
    /* lettres du fond : elles dérivent lentement et suivent le défilement */
    const def = cl((innerHeight - q.top) / (innerHeight + q.height), 0, 1) - .5;
    for (const o of v.fond) { const d = o.userData, pz = (12 - d.z) / 12, sy = Hw / 2 * pz, sx = sy * w / h; o.position.set(d.x * sx + v.px * -.25, d.y * sy + def * (3.4 + d.z * .22) * 1.2 + (RM ? 0 : Math.sin(v.t * .35 + d.r) * .12), d.z); o.rotation.set(Math.sin(v.t * .2 + d.r) * .16, RM ? d.r : v.t * d.v + d.r, Math.sin(d.r) * .14); }
    /* le nom, écrit de droite à gauche */
    const ec = .14; let tot = 0; const viv = v.L.filter(l => !l.fin); viv.forEach(l => { tot += (l.o ? l.o.userData.w : .34) + ec; }); tot -= ec;
    const px = Math.min(r.height * .74 / HREF.h, r.width * .94 / Math.max(tot, .5)); v.ech = v.ech ? lisse(v.ech, px * u, dt, 5) : px * u;
    v.mots.position.set(((r.left + r.width / 2) - (q.left + q.width / 2)) * u, -((r.top + r.height / 2) - (q.top + q.height / 2)) * u, 0); v.mots.scale.setScalar(v.ech);
    v.mots.rotation.y = v.px * .22; v.mots.rotation.x = v.py * .1;
    let x = tot / 2; viv.forEach(l => { const W = l.o ? l.o.userData.w : .34; l.tx = x - W / 2; x -= W + ec; });
    v.L = v.L.filter(l => { l.age += dt; if (!l.o) return !l.fin; const k = l.fin ? 0 : cl((l.age - l.ret) / (RM ? .01 : 1.1), 0, 1), e = 1 - Math.pow(1 - k, 4); l.e = l.fin ? lisse(l.e, 0, dt, 9) : e;
      l.x = l.x == null ? l.tx : lisse(l.x, l.tx == null ? l.x : l.tx, dt, 7); const o = l.o, a = 1 - l.e;
      o.position.set(l.x + a * l.dx, a * l.dy + (RM ? 0 : Math.sin(v.t * .9 + l.g) * .012), a * (l.fin ? -2 : 3.2)); o.rotation.y = a * 2.6 * l.dx + (RM ? 0 : Math.sin(v.t * .6 + l.g * .55) * .2); o.rotation.x = a * l.dy * 1.4; o.scale.setScalar(Math.max(.001, Math.min(1, l.e * 1.3)));
      if (l.fin && l.e < .03) { v.mots.remove(o); return false; } return true; }); }});
  v.ecrire = L => { const viv = v.L.filter(l => !l.fin); let k = 0; while (k < viv.length && k < L.length && viv[k].c === L[k]) k++;
    viv.slice(k).forEach(l => { l.fin = 1; });
    L.slice(k).forEach((ch, j) => { const e = {c: ch, age: 0, ret: j * .09, e: 0, g: k + j, dx: (j % 2 ? 1 : -1) * (.4 + Math.random() * .5), dy: (Math.random() - .5) * 1.2}; if (ch !== ' ' && GLYPHES[ch]) { e.o = lettre(ch); /* même ligne d'écriture pour tout le nom */ e.o.children[0].position.y = -HREF.cy; e.o.scale.setScalar(.001); v.mots.add(e.o); } v.L.push(e); });
    if (RM) { v.vis = true; for (let i = 0; i < 40; i++) peindre(v, .05); } };
  return v;
}

export async function demarrer() {
  await police();
  await initManteau().catch(() => 0);
  return {objet: (type, c, zone, o) => OBJETS[type](c, zone || c, o || {}), nom: nomVue};
}
