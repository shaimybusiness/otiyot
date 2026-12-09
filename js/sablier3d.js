/* =====================================================================
   OTIYOT · Sablier 3D (Three.js r160)
   Géométrie reconstruite (tour de révolution), verre à transmission physique,
   bois et or PBR, sable vert en haut / doré en bas, filet de grains vert → or.
   Le niveau du sable suit exactement la progression du site (#prog --p),
   en volume réel du verre et pas en hauteur.
   ===================================================================== */
import * as THREE from './three.module.min.js';
import {RoomEnvironment} from './RoomEnvironment.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- silhouette du verre (rayon intérieur selon la hauteur) ---------- */
const HB = 1.55;          // demi-hauteur du verre (du col au bout d'une ampoule)
const RMAX = 1.0, RNECK = 0.065, WALL = 0.035;
function rIn(y) {          // y de -HB à +HB, col en 0
  const t = cl(Math.abs(y) / HB, 0, 1);
  const a = Math.min(1, t / 0.8);
  let g = Math.pow((1 - Math.cos(Math.PI * a)) / 2, 0.62);
  if (t > 0.8) { const b = (t - 0.8) / 0.2; g = 1 - 0.16 * b * b; }
  return RNECK + (RMAX - RNECK) * g;
}
/* volumes cumulés (∫ π r² dy) pour placer le sable selon le vrai volume */
const NV = 600, CUM = new Float64Array(NV + 1);
for (let i = 1; i <= NV; i++) { const y = (i - 0.5) / NV * HB, r = rIn(y); CUM[i] = CUM[i - 1] + Math.PI * r * r * (HB / NV); }
const VB = CUM[NV];                     // volume d'une ampoule
const VS = VB * 0.74;                   // volume total de sable
function levelFromNeck(v) {             // hauteur depuis le col contenant le volume v
  let lo = 0, hi = NV; while (lo < hi) { const m = (lo + hi) >> 1; if (CUM[m] < v) lo = m + 1; else hi = m; }
  return lo / NV * HB;
}
function levelFromEnd(v) {              // hauteur depuis le bout de l'ampoule contenant v
  let lo = 0, hi = NV; while (lo < hi) { const m = (lo + hi) >> 1; if (CUM[NV] - CUM[m] > v) lo = m + 1; else hi = m; }
  return HB - lo / NV * HB;
}

/* ---------- textures dessinées (bois gravé, sable fait de petites lettres) ---------- */
function woodTexture() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 256; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#3a1c0e'); g.addColorStop(.5, '#5e2f17'); g.addColorStop(1, '#341809');
  x.fillStyle = g; x.fillRect(0, 0, 2048, 256);
  for (let i = 0; i < 140; i++) {           // veines
    x.strokeStyle = `rgba(${20 + Math.random() * 40},${8 + Math.random() * 14},4,${.18 + Math.random() * .25})`;
    x.lineWidth = .6 + Math.random() * 1.8; x.beginPath(); const y0 = Math.random() * 256;
    for (let X = 0; X <= 2048; X += 32) x.lineTo(X, y0 + Math.sin(X / 140 + i) * 5 + Math.sin(X / 37 + i * 3) * 1.5);
    x.stroke();
  }
  for (let i = 0; i < 40; i++) { x.strokeStyle = 'rgba(160,90,50,.10)'; x.lineWidth = 2; x.beginPath(); const y0 = Math.random() * 256; for (let X = 0; X <= 2048; X += 48) x.lineTo(X, y0 + Math.sin(X / 90 + i) * 4); x.stroke(); }
  // gravure : frise discrète de losanges au centre du bandeau
  x.save(); x.globalAlpha = .55;
  for (let X = 0; X < 2048; X += 64) {
    x.strokeStyle = 'rgba(18,7,2,.8)'; x.lineWidth = 2.2;
    x.beginPath(); x.moveTo(X + 32, 104); x.lineTo(X + 52, 128); x.lineTo(X + 32, 152); x.lineTo(X + 12, 128); x.closePath(); x.stroke();
    x.strokeStyle = 'rgba(200,130,80,.35)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(X + 33, 106); x.lineTo(X + 51, 128); x.stroke();
    x.fillStyle = 'rgba(18,7,2,.7)'; x.beginPath(); x.arc(X, 128, 3, 0, 7); x.fill();
  }
  x.strokeStyle = 'rgba(18,7,2,.7)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, 92); x.lineTo(2048, 92); x.moveTo(0, 164); x.lineTo(2048, 164); x.stroke();
  x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
const HEB = 'אבגדהוזחטיכלמנסעפצקרשת';
function sandTexture(base, tones) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { x.fillStyle = tones[(Math.random() * tones.length) | 0]; x.globalAlpha = .35 + Math.random() * .5; x.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 900; i++) {          // le « sable » : des milliers de petites lettres
    x.globalAlpha = .35 + Math.random() * .55; x.fillStyle = tones[(Math.random() * tones.length) | 0];
    x.font = `${7 + Math.random() * 7}px "Stam Otiyot", "Frank Ruhl Libre", serif`;
    x.save(); x.translate(Math.random() * 512, Math.random() * 512); x.rotate(Math.random() * 6.3); x.fillText(HEB[(Math.random() * HEB.length) | 0], 0, 0); x.restore();
  }
  x.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t;
}
function radialTexture(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* ---------- géométries ---------- */
function glassGeometry() {
  const pts = []; const S = 140;
  for (let i = 0; i <= S; i++) { const y = -HB - .02 + (2 * HB + .04) * i / S; pts.push(new THREE.Vector2(rIn(y) + WALL, y)); }
  return new THREE.LatheGeometry(pts, 96);
}
function topSandGeometry(h) {           // sable du haut : du col jusqu'à h, creux en entonnoir
  if (h < 0.02) return null;
  const pts = [new THREE.Vector2(0.0005, 0.0)], S = 50;
  for (let i = 0; i <= S; i++) { const y = h * i / S; pts.push(new THREE.Vector2(Math.max(.001, rIn(y) - .006), y)); }
  const R = rIn(h) - .006, dip = Math.min(.22, h * .35 + .03);
  for (let i = 1; i <= 16; i++) { const k = i / 16; pts.push(new THREE.Vector2(R * (1 - k), h - dip * Math.pow(k, 1.6))); }
  return new THREE.LatheGeometry(pts, 72);
}
function bottomSandGeometry(h) {        // sable du bas : du fond jusqu'à h (depuis le bout), monticule
  if (h < 0.004) return null;
  const y0 = -HB, top = -HB + h, pts = [new THREE.Vector2(0.0005, y0)], S = 40;
  for (let i = 0; i <= S; i++) { const y = y0 + h * i / S; pts.push(new THREE.Vector2(Math.max(.001, rIn(y) - .006), y)); }
  const R = rIn(top) - .006, mound = Math.min(.34, .06 + h * .3);
  for (let i = 1; i <= 18; i++) { const k = i / 18; pts.push(new THREE.Vector2(R * (1 - k), top + mound * (1 - Math.pow(1 - k, 1.8)))); }
  const g = new THREE.LatheGeometry(pts, 72); g.userData = {top, mound, R}; return g;
}

/* ---------- le composant ---------- */
export function mount(canvas, opts = {}) {
  const getP = opts.getP || (() => 0);
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'high-performance'});
  let quality = Math.min(2, devicePixelRatio || 1);
  renderer.setPixelRatio(quality);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(renderer), 0.04).texture; scene.environment = env;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0, 0.55, 11.2); camera.lookAt(0, -0.05, 0);

  // lumières : chaude en haut à gauche, verte très légère à droite
  scene.add(new THREE.AmbientLight(0x2a3a30, 0.35));
  const key = new THREE.DirectionalLight(0xffd8a0, 3.2); key.position.set(-5, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x5fd08f, 0.9); rim.position.set(6, 1.5, -2); scene.add(rim);
  const front = new THREE.DirectionalLight(0xfff1dc, 0.6); front.position.set(0, 1, 8); scene.add(front);
  const glow = new THREE.PointLight(0xffb84d, 1.6, 4.5, 2); glow.position.set(0, -1.2, 0.4); scene.add(glow);

  const root = new THREE.Group(); scene.add(root);

  // matériaux
  const wood = new THREE.MeshStandardMaterial({map: woodTexture(), roughness: .42, metalness: 0, envMapIntensity: .7});
  wood.bumpMap = wood.map; wood.bumpScale = 1.2;
  const goldM = new THREE.MeshStandardMaterial({color: 0xd9a650, metalness: 1, roughness: .22, envMapIntensity: 1.4});
  const goldDim = new THREE.MeshStandardMaterial({color: 0xb98a3e, metalness: 1, roughness: .32, envMapIntensity: 1.1});
  // verre : reflets ajoutés à la scène (le centre reste limpide, les bords brillent) + très léger voile + liseré lumineux
  const glassM = new THREE.MeshPhysicalMaterial({color: 0x000000, roughness: .06, metalness: 0, clearcoat: .5, clearcoatRoughness: .05, envMapIntensity: .5, specularIntensity: .8,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide});
  const glassBack = new THREE.MeshPhysicalMaterial({color: 0x000000, roughness: .1, metalness: 0, envMapIntensity: .22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide});
  const glassTint = new THREE.MeshBasicMaterial({color: 0xd8efe2, transparent: true, opacity: .03, depthWrite: false, side: THREE.DoubleSide});
  const rimM = new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.0-abs(dot(normalize(vN),normalize(vV))),3.0);gl_FragColor=vec4(vec3(1.0,0.9,0.72)*f*0.42,1.0);}`});
  const greenM = new THREE.MeshStandardMaterial({map: sandTexture('#0b3d25', ['#0f4e2f', '#16613b', '#0a2f1d', '#2b8a57', '#07261a', '#3fae73']), roughness: .92, metalness: .05, envMapIntensity: .5});
  const goldSandM = new THREE.MeshStandardMaterial({map: sandTexture('#b3832f', ['#f6d58a', '#e2b45e', '#c8963f', '#8f6122', '#ffe9b0']), roughness: .55, metalness: .35, emissive: new THREE.Color(0x8a5512), emissiveIntensity: .38, envMapIntensity: .9});
  greenM.bumpMap = greenM.map; greenM.bumpScale = .6; goldSandM.bumpMap = goldSandM.map; goldSandM.bumpScale = .5;

  // socles : bandeau de bois + bagues dorées + plateau doré
  const CAPR = 1.2, CAPH = .42;
  function makeCap(sign) {
    const g = new THREE.Group(); const yc = sign * (HB + .03 + CAPH / 2);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(CAPR, CAPR, CAPH, 96, 1, true), wood); body.position.y = yc; g.add(body);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(CAPR + .07, CAPR + .07, .07, 96), goldM); plate.position.y = yc + sign * (CAPH / 2 + .035); g.add(plate);
    const lip = new THREE.Mesh(new THREE.CylinderGeometry(CAPR + .03, CAPR + .05, .06, 96), goldM); lip.position.y = yc - sign * (CAPH / 2 + .02); g.add(lip);
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(CAPR + .015, .028, 16, 120), goldM); r1.rotation.x = Math.PI / 2; r1.position.y = yc + sign * (CAPH / 2 - .02); g.add(r1);
    const r2 = r1.clone(); r2.position.y = yc - sign * (CAPH / 2 - .02); g.add(r2);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(CAPR - .02, CAPR - .02, .02, 96), goldDim); inner.position.y = yc - sign * (CAPH / 2 + .045); g.add(inner);
    return g;
  }
  root.add(makeCap(1), makeCap(-1));

  // sable
  const topMesh = new THREE.Mesh(new THREE.BufferGeometry(), greenM), botMesh = new THREE.Mesh(new THREE.BufferGeometry(), goldSandM);
  root.add(topMesh, botMesh);

  // verre (deux couches pour l'épaisseur)
  const gGeo = glassGeometry();
  const glassB = new THREE.Mesh(gGeo, glassBack); glassB.renderOrder = 1; root.add(glassB);
  const tint = new THREE.Mesh(gGeo, glassTint); tint.renderOrder = 2; root.add(tint);
  const glass = new THREE.Mesh(gGeo, glassM); glass.renderOrder = 4; root.add(glass);
  const rimG = new THREE.Mesh(gGeo, rimM); rimG.renderOrder = 5; rimG.scale.setScalar(1.003); root.add(rimG);

  // filet de grains : vert au-dessus du col, or en dessous
  const N = (innerWidth < 700 ? 700 : 1400);
  const pg = new THREE.BufferGeometry(), seed = new Float32Array(N), off = new Float32Array(N * 2), pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { seed[i] = Math.random(); off[i * 2] = (Math.random() - .5); off[i * 2 + 1] = (Math.random() - .5); }
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('seed', new THREE.BufferAttribute(seed, 1)); pg.setAttribute('off', new THREE.BufferAttribute(off, 2));
  const pMat = new THREE.ShaderMaterial({
    uniforms: {uT: {value: 0}, uTop: {value: 1}, uBot: {value: -1.5}, uOn: {value: 1}, uPx: {value: 1}},
    vertexShader: `attribute float seed;attribute vec2 off;uniform float uT,uTop,uBot,uOn,uPx;varying float vMix;varying float vA;
      void main(){float l=fract(uT*0.55+seed);vec3 p;float sz;
        if(seed<0.18){ // grains qui convergent vers le col, dans le sable du haut
          float k=fract(uT*0.3+seed*5.0);float y=mix(min(uTop,0.5),0.02,k);float r=(1.0-k)*0.18;
          p=vec3(off.x*r,y,off.y*r);vMix=0.0;sz=1.6;vA=0.7*uOn*step(0.05,uTop);
        }else{
          float y=mix(0.0,uBot,pow(l,1.55));float spread=0.010+0.018*l;
          p=vec3(off.x*spread,y,off.y*spread);vMix=smoothstep(0.0,0.35,-y);sz=1.2+1.1*fract(seed*7.0);vA=uOn*(1.0-smoothstep(0.92,1.0,l));
        }
        vec4 mv=modelViewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=sz*uPx*(9.0/-mv.z);}`,
    fragmentShader: `varying float vMix;varying float vA;void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;
      vec3 g=vec3(0.18,0.62,0.36);vec3 o=vec3(1.0,0.80,0.42);vec3 col=mix(g,o,vMix);float a=smoothstep(0.5,0.0,d)*vA;gl_FragColor=vec4(col*(1.0+vMix*0.6),a);}`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const stream = new THREE.Points(pg, pMat); stream.frustumCulled = false; stream.renderOrder = 3; root.add(stream);

  // éclats lumineux sur le tas doré
  const NS = 260, sg = new THREE.BufferGeometry(), sp = new Float32Array(NS * 3), ss = new Float32Array(NS);
  for (let i = 0; i < NS; i++) ss[i] = Math.random();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('seed', new THREE.BufferAttribute(ss, 1));
  const sMat = new THREE.ShaderMaterial({uniforms: {uT: {value: 0}, uPx: {value: 1}},
    vertexShader: `attribute float seed;uniform float uT,uPx;varying float vA;void main(){vA=pow(max(0.0,sin(uT*(1.5+seed*2.0)+seed*40.0)),8.0);vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=(1.5+2.5*vA)*uPx*(9.0/-mv.z);}`,
    fragmentShader: `varying float vA;void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;gl_FragColor=vec4(1.0,0.92,0.7,smoothstep(0.5,0.0,d)*vA);}`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending});
  const sparks = new THREE.Points(sg, sMat); sparks.frustumCulled = false; root.add(sparks);

  // halo doré doux autour du tas et du col
  const haloTex = radialTexture([[0, 'rgba(255,200,110,.55)'], [.4, 'rgba(255,190,90,.16)'], [1, 'rgba(255,190,90,0)']]);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}));
  halo.scale.set(2.4, 1.4, 1); root.add(halo);
  const neckHalo = new THREE.Sprite(new THREE.SpriteMaterial({map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5}));
  neckHalo.scale.set(.5, .5, 1); root.add(neckHalo);

  // ombre de contact sous le socle
  const shTex = radialTexture([[0, 'rgba(0,0,0,.75)'], [.55, 'rgba(0,0,0,.3)'], [1, 'rgba(0,0,0,0)']]);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.MeshBasicMaterial({map: shTex, transparent: true, depthWrite: false}));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -(HB + .03 + CAPH + .09); scene.add(shadow);

  /* ---------- niveau du sable ---------- */
  let shown = -1;
  function setLevel(p) {
    p = cl(p, 0, 1); if (Math.abs(p - shown) < 1e-5) return; shown = p;
    const hT = p >= 1 ? 0 : levelFromNeck((1 - p) * VS);
    const hB = p <= 0 ? 0 : levelFromEnd(p * VS);
    const gT = topSandGeometry(hT), gB = bottomSandGeometry(hB);
    topMesh.geometry.dispose(); botMesh.geometry.dispose();
    topMesh.geometry = gT || new THREE.BufferGeometry(); botMesh.geometry = gB || new THREE.BufferGeometry();
    const peak = gB ? gB.userData.top + gB.userData.mound : -HB + .02;
    pMat.uniforms.uTop.value = hT; pMat.uniforms.uBot.value = peak; pMat.uniforms.uOn.value = p >= 1 ? 0 : 1;
    halo.position.set(0, peak - .12, 0); halo.material.opacity = gB ? .9 : .35; glow.position.y = peak + .1;
    neckHalo.material.opacity = p >= 1 ? 0 : .55;
    // éclats posés sur la surface du tas
    if (gB) { const {top, mound, R} = gB.userData; for (let i = 0; i < NS; i++) { const k = Math.sqrt(Math.random()), a = Math.random() * 6.283, r = R * k; const y = top + mound * (1 - Math.pow(k, 1.8)) + .004; sp[i * 3] = Math.cos(a) * r; sp[i * 3 + 1] = y; sp[i * 3 + 2] = Math.sin(a) * r; } }
    else for (let i = 0; i < NS * 3; i++) sp[i] = 0;
    sg.attributes.position.needsUpdate = true; sparks.visible = !!gB;
  }

  /* ---------- taille ---------- */
  function resize() {
    const w = canvas.clientWidth || 300, h = canvas.clientHeight || 400;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < .62 ? 30 : 26; camera.updateProjectionMatrix();
    pMat.uniforms.uPx.value = sMat.uniforms.uPx.value = renderer.getPixelRatio() * h / 600;
  }
  resize(); addEventListener('resize', resize);

  /* ---------- interaction : souris (perspective) et doigt (rotation avec inertie) ---------- */
  let rotY = -0.35, vel = 0, tiltX = 0, tiltT = 0, yawT = 0, yaw = 0, drag = null;
  const host = opts.host || canvas;
  host.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { const r = host.getBoundingClientRect(); yawT = ((e.clientX - r.left) / r.width - .5) * .7; tiltT = ((e.clientY - r.top) / r.height - .5) * .16; }
  }, {passive: true});
  host.addEventListener('pointerleave', () => { yawT = 0; tiltT = 0; });
  canvas.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') drag = {x: e.clientX, t: performance.now()}; });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, now = performance.now(); rotY += dx * .012; vel = dx * .012 / Math.max(8, now - drag.t) * 16; drag.x = e.clientX; drag.t = now; }, {passive: true});
  const end = () => { drag = null; }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

  /* ---------- boucle ---------- */
  let p = cl(getP(), 0, 1), running = false, last = 0, T = 0, frames = 0, fpsT = 0;
  setLevel(p);
  function frame(now) {
    if (!running) return;
    const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; T += dt;
    // le sable rejoint la vraie progression en douceur
    const target = cl(getP(), 0, 1); p += (target - p) * Math.min(1, dt * 2.2); if (Math.abs(target - p) < 1e-5) p = target; setLevel(p);
    if (!drag) { rotY += (RM ? 0 : dt * .16) + vel; vel *= .94; }
    yaw += (yawT - yaw) * Math.min(1, dt * 3); tiltX += (tiltT - tiltX) * Math.min(1, dt * 3);
    root.rotation.y = rotY + yaw; root.rotation.x = tiltX;
    pMat.uniforms.uT.value = RM ? 0 : T; sMat.uniforms.uT.value = T;
    halo.material.opacity = shown > 0 ? .78 + Math.sin(T * 1.3) * .06 : 0;
    renderer.render(scene, camera);
    // qualité automatique : on baisse la résolution si l'appareil peine
    frames++; fpsT += dt; if (fpsT > 2) { const fps = frames / fpsT; frames = 0; fpsT = 0; if (fps < 40 && quality > 1) { quality = Math.max(1, quality - .5); renderer.setPixelRatio(quality); resize(); } }
    requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; last = 0; requestAnimationFrame(frame); }
  function stop() { running = false; }
  new IntersectionObserver(es => es[0].isIntersecting ? start() : stop(), {rootMargin: '150px'}).observe(canvas);
  renderer.render(scene, camera);
  return {setP: v => { p = v; setLevel(v); renderer.render(scene, camera); }, start, stop, renderer};
}
