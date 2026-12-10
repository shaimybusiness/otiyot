/* =====================================================================
   OTIYOT · version PRESTIGE (essai)
   Sablier 3D, manifeste qui s'encre, colonnes de lettres, Sefer Torah qui tourne,
   titres qui s'encrent, frise des étapes. Le reste du site (rouleau, panier,
   certificat, langues) reste inchangé.
   ===================================================================== */
(function(){
'use strict';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=id=>document.getElementById(id);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const vh=()=>innerHeight;

/* ---------------- manifeste : les mots s'encrent un à un ---------------- */
let MW=[];
function splitManif(){const p=$('mft');if(!p)return;const txt=p.textContent.trim();
  p.innerHTML=txt.split(/\s+/).map(w=>'<span>'+w+'</span>').join(' ');MW=[...p.children]}

/* ---------------- colonnes de lettres géantes ---------------- */
const AB='אבגדהוזחטיכלמנסעפצקרשת';
function buildCols(){const w=$('gcw');if(!w)return;let h='';const n=innerWidth<700?5:7;
  for(let c=0;c<n;c++){let col='';for(let i=0;i<13;i++){const L=AB[(c*7+i*5+3)%AB.length];col+='<span class="'+((c+i)%4===0?'f':'')+'">'+L+'</span>'}
    h+='<div class="gcc" style="--c:'+c+'">'+col+'</div>'}
  w.innerHTML=h;gcFade();if(!w._rs){w._rs=1;addEventListener('resize',gcFade);addEventListener('load',gcFade);setTimeout(gcFade,1200);setTimeout(gcFade,3000)}}
/* sur téléphone : les lettres continuent un peu, puis partent en flou et s'effacent vers le milieu de la carte 01 */
function gcFade(){const s=$('gcol'),k=document.querySelector('#gcol .gpk');if(!s||!k)return;let o=s.querySelector('.gcfade');
  if(innerWidth>900){if(o)o.style.display='none';return}
  if(!o){o=document.createElement('div');o.className='gcfade';o.setAttribute('aria-hidden','true');s.insertBefore(o,s.firstChild.nextSibling)}
  o.style.display='';const sr=s.getBoundingClientRect(),kr=k.getBoundingClientRect(),start=kr.top-sr.top-120,mid=kr.top-sr.top+kr.height*.5;
  o.style.top=Math.max(0,start)+'px';o.style.setProperty('--m',Math.round(mid-start)+'px')}

/* ---------------- sablier ---------------- */
const SB={c:null,x:null,W:440,H:640,dpr:1,p:0,pt:0,parts:[],dust:[],run:false,t:0,cum:null};
const CX=220,NECK=321,TOPG=98,BOTG=544,R=134,NW=6.5;
function hwT(t){ // demi-largeur intérieure ; t=0 au col, t=1 au bout de l'ampoule
  t=cl(t,0,1);const a=Math.min(1,t/0.8);let g=Math.pow((1-Math.cos(Math.PI*a))/2,0.62);
  if(t>0.8){const b=(t-0.8)/0.2;g=1-0.2*b*b}
  return NW+(R-NW)*g}
function prep(){const N=400,cum=new Float32Array(N+1);for(let i=1;i<=N;i++){const t=(i-.5)/N,w=hwT(t);cum[i]=cum[i-1]+w*w}SB.cum=cum}
function tFor(frac){const c=SB.cum,N=c.length-1,tgt=frac*c[N];let lo=0,hi=N;while(lo<hi){const m=(lo+hi)>>1;if(c[m]<tgt)lo=m+1;else hi=m}return lo/N}
function tFromTop(frac){ // volume compté depuis le haut de l'ampoule (t=1) vers le col
  const c=SB.cum,N=c.length-1,tgt=frac*c[N];let lo=0,hi=N;while(lo<hi){const m=(lo+hi)>>1;if(c[N]-c[m]>tgt)lo=m+1;else hi=m}return lo/N}
const yTop=t=>NECK-t*(NECK-TOPG), yBot=t=>NECK+t*(BOTG-NECK);
function glassPath(x,inset){const k=inset||0;x.beginPath();const S=90;
  for(let i=0;i<=S;i++){const t=1-i/S;x.lineTo(CX-hwT(t)+k,yTop(t))}
  for(let i=0;i<=S;i++){const t=i/S;x.lineTo(CX-hwT(t)+k,yBot(t))}
  for(let i=S;i>=0;i--){const t=i/S;x.lineTo(CX+hwT(t)-k,yBot(t))}
  for(let i=0;i<=S;i++){const t=i/S;x.lineTo(CX+hwT(t)-k,yTop(t))}
  x.closePath()}
function gold(x,y0,y1){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#FBE7AE');g.addColorStop(.35,'#D9AE62');g.addColorStop(.62,'#8E6326');g.addColorStop(1,'#E2BC72');return g}
function goldH(x){const g=x.createLinearGradient(CX-160,0,CX+160,0);g.addColorStop(0,'#6E4A1A');g.addColorStop(.25,'#E9C680');g.addColorStop(.45,'#FFF1C4');g.addColorStop(.7,'#B98A40');g.addColorStop(1,'#5C3D14');return g}
function cap(x,yT,yB,top){ // cylindre bois + bagues dorées
  const rx=152,ry=24;
  // flanc bois
  const wg=x.createLinearGradient(CX-rx,0,CX+rx,0);wg.addColorStop(0,'#1E0E07');wg.addColorStop(.2,'#5A2E18');wg.addColorStop(.42,'#8A4C2A');wg.addColorStop(.6,'#5C2F19');wg.addColorStop(1,'#170A05');
  x.fillStyle=wg;x.beginPath();x.moveTo(CX-rx,yT);x.lineTo(CX-rx,yB);x.ellipse(CX,yB,rx,ry,0,Math.PI,0,true);x.lineTo(CX+rx,yT);x.closePath();x.fill();
  // veines du bois
  x.save();x.clip();x.globalAlpha=.22;x.strokeStyle='#2A1208';x.lineWidth=1;
  for(let i=0;i<14;i++){const yy=yT+6+i*(yB-yT-12)/14;x.beginPath();x.moveTo(CX-rx,yy+Math.sin(i)*2);
    x.bezierCurveTo(CX-60,yy+3*Math.sin(i*1.7),CX+40,yy-3*Math.cos(i*1.3),CX+rx,yy+Math.cos(i)*2);x.stroke()}
  x.restore();
  // bagues dorées haut et bas du flanc
  const ring=(y,h)=>{x.fillStyle=goldH(x);x.beginPath();x.moveTo(CX-rx-2,y);x.lineTo(CX-rx-2,y+h);x.ellipse(CX,y+h,rx+2,ry+1,0,Math.PI,0,true);x.lineTo(CX+rx+2,y);x.ellipse(CX,y,rx+2,ry+1,0,0,Math.PI,false);x.closePath();x.fill()};
  ring(yT-2,7);ring(yB-6,7);
  // face supérieure (ellipse dorée)
  const ey=top?yT-2:yT-2;
  const fg=x.createRadialGradient(CX-40,ey-8,10,CX,ey,rx+4);fg.addColorStop(0,'#FFF0C2');fg.addColorStop(.45,'#D8AA5C');fg.addColorStop(1,'#7A5220');
  x.fillStyle=fg;x.beginPath();x.ellipse(CX,ey,rx+2,ry+1,0,0,Math.PI*2);x.fill();
  if(top){x.fillStyle='rgba(40,20,8,.55)';x.beginPath();x.ellipse(CX,ey,rx-14,ry-5,0,0,Math.PI*2);x.fill();
    const ig=x.createLinearGradient(CX-rx,0,CX+rx,0);ig.addColorStop(0,'#3A1D0E');ig.addColorStop(.5,'#7A4424');ig.addColorStop(1,'#2A1409');x.fillStyle=ig;x.beginPath();x.ellipse(CX,ey+1,rx-18,ry-7,0,0,Math.PI*2);x.fill()}
  // reflet
  x.globalAlpha=.5;x.strokeStyle='rgba(255,240,200,.8)';x.lineWidth=1;x.beginPath();x.ellipse(CX,ey,rx+1,ry,0,Math.PI*1.08,Math.PI*1.6);x.stroke();x.globalAlpha=1}
function sand(x,p){
  const FILL=.8, pv=Math.max(p,.035);
  const tT=tFor((1-p)*FILL);          // niveau du haut (t depuis le col)
  const tB=tFromTop(pv*FILL);         // niveau du bas (t depuis le col, côté bas)
  const yL=yTop(tT), yLB=yBot(tB);
  x.save();glassPath(x,3);x.clip();
  // --- sable du haut : vert émeraude, creux en entonnoir
  if(p<.999){const dip=Math.min(22,(yL<NECK-30)?16+tT*8:4);
    const g=x.createLinearGradient(0,yL,0,NECK);g.addColorStop(0,'#6FC48E');g.addColorStop(.25,'#2F8A57');g.addColorStop(1,'#0B3F25');
    x.fillStyle=g;x.beginPath();const w=hwT(tT);x.moveTo(CX-w-4,yL);x.quadraticCurveTo(CX-w*.35,yL+2,CX,yL+dip);x.quadraticCurveTo(CX+w*.35,yL+2,CX+w+4,yL);x.lineTo(CX+w+4,NECK+2);x.lineTo(CX-w-4,NECK+2);x.closePath();x.fill();
    // grain + éclats
    x.globalCompositeOperation='lighter';
    for(let i=0;i<70;i++){const yy=yL+4+Math.random()*(NECK-yL-6),t=(NECK-yy)/(NECK-TOPG),ww=hwT(t)-4;const xx=CX+(Math.random()*2-1)*ww;
      x.fillStyle='rgba(170,240,190,'+(Math.random()*.25)+')';x.fillRect(xx,yy,1.2,1.2)}
    x.globalCompositeOperation='source-over'}
  // --- sable du bas : or, monticule
  const g2=x.createLinearGradient(0,yLB-30,0,BOTG);g2.addColorStop(0,'#FFE29A');g2.addColorStop(.35,'#E8B458');g2.addColorStop(1,'#8A5A1E');
  x.fillStyle=g2;const wb=hwT(tB),mound=Math.min(34,(BOTG-yLB)*.9+6);
  x.beginPath();x.moveTo(CX-wb-6,yLB+mound*.35);x.quadraticCurveTo(CX-wb*.3,yLB-mound*.25,CX,yLB-mound*.55);x.quadraticCurveTo(CX+wb*.3,yLB-mound*.25,CX+wb+6,yLB+mound*.35);
  x.lineTo(CX+R+10,BOTG+4);x.lineTo(CX-R-10,BOTG+4);x.closePath();x.fill();
  x.globalCompositeOperation='lighter';
  for(let i=0;i<90;i++){const xx=CX+(Math.random()*2-1)*(wb+4),yy=yLB-mound*.4+Math.random()*(BOTG-yLB+mound*.4);x.fillStyle='rgba(255,230,160,'+(Math.random()*.35)+')';x.fillRect(xx,yy,1.3,1.3)}
  // lueur dorée
  const gl=x.createRadialGradient(CX,yLB,4,CX,yLB,120);gl.addColorStop(0,'rgba(255,200,90,.35)');gl.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=gl;x.fillRect(CX-130,yLB-120,260,240);
  x.globalCompositeOperation='source-over';
  x.restore();
  return {peak:yLB-mound*.55, topEmpty:p>=.999}}
function stream(x,peak,dt,run){
  // filet continu
  const g=x.createLinearGradient(0,NECK,0,peak);g.addColorStop(0,'rgba(255,214,120,.9)');g.addColorStop(1,'rgba(255,214,120,.35)');
  x.strokeStyle=g;x.lineWidth=1.4;x.beginPath();x.moveTo(CX,NECK-6);x.lineTo(CX+Math.sin(SB.t*9)*.4,peak);x.stroke();
  // grains qui tombent
  if(run){for(let i=0;i<3;i++)SB.parts.push({x:CX+(Math.random()-.5)*2.4,y:NECK-4,vy:.6+Math.random()*1.2,a:1,s:.8+Math.random()*1.2})}
  x.globalCompositeOperation='lighter';
  for(const q of SB.parts){q.vy+=.16*dt;q.y+=q.vy*dt;q.x+=(Math.random()-.5)*.35;
    if(q.y>peak-2){q.dead=1;if(Math.random()<.5)SB.parts.push({x:q.x,y:peak-1,vy:-(.5+Math.random()*1.2),vx:(Math.random()-.5)*2.2,a:.9,s:.9,b:1})}
    if(q.b){q.x+=q.vx*dt;if(q.vy>0&&q.y>peak){q.dead=1}}
    x.fillStyle='rgba(255,'+(200+((q.s*30)|0))+',120,'+q.a+')';x.fillRect(q.x,q.y,q.s,q.s*1.6)}
  SB.parts=SB.parts.filter(q=>!q.dead&&q.y<BOTG);if(SB.parts.length>260)SB.parts.splice(0,SB.parts.length-260);
  const ng=x.createRadialGradient(CX,NECK,1,CX,NECK,26);ng.addColorStop(0,'rgba(255,215,130,.55)');ng.addColorStop(1,'rgba(255,215,130,0)');x.fillStyle=ng;x.fillRect(CX-30,NECK-30,60,60);
  x.globalCompositeOperation='source-over'}
function glass(x){
  // vitre : léger voile + contour lumineux + reflets
  glassPath(x,0);x.fillStyle='rgba(220,240,230,.045)';x.fill();
  const og=x.createLinearGradient(CX-R,0,CX+R,0);og.addColorStop(0,'rgba(255,255,255,.55)');og.addColorStop(.5,'rgba(255,255,255,.12)');og.addColorStop(1,'rgba(255,255,255,.38)');
  x.strokeStyle=og;x.lineWidth=1.6;x.stroke();
  x.save();glassPath(x,0);x.clip();
  const hl=(side,yy0,yy1,al,wd)=>{x.beginPath();for(let i=0;i<=40;i++){const y=yy0+(yy1-yy0)*i/40,t=y<NECK?(NECK-y)/(NECK-TOPG):(y-NECK)/(BOTG-NECK);x.lineTo(CX+side*(hwT(t)-wd),y)}
    x.strokeStyle='rgba(255,255,255,'+al+')';x.lineWidth=wd;x.lineCap='round';x.stroke()};
  hl(-1,TOPG+30,NECK-40,.32,7);hl(-1,NECK+40,BOTG-24,.26,7);hl(1,TOPG+50,NECK-60,.14,4);hl(1,NECK+60,BOTG-40,.12,4);
  const sg=x.createLinearGradient(CX-R,0,CX-R+60,0);sg.addColorStop(0,'rgba(255,255,255,.10)');sg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=sg;x.fillRect(CX-R,TOPG,60,BOTG-TOPG);
  x.restore()}
function frame(now){
  const x=SB.x;if(!x)return;const dt=SB.last?Math.min(3,(now-SB.last)/16.7):1;SB.last=now;SB.t+=dt*.016;
  SB.p+=(SB.pt-SB.p)*.06;
  x.setTransform(SB.dpr,0,0,SB.dpr,0,0);x.clearRect(0,0,SB.W,SB.H);
  // ombre au sol
  const sh=x.createRadialGradient(CX,612,10,CX,612,200);sh.addColorStop(0,'rgba(0,0,0,.55)');sh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh;x.beginPath();x.ellipse(CX,614,200,30,0,0,Math.PI*2);x.fill();
  const r=sand(x,SB.p);
  if(!r.topEmpty)stream(x,r.peak,dt,SB.run&&!RM);
  glass(x);
  cap(x,548,600,false);
  cap(x,44,96,true);
  // poussière dorée
  x.globalCompositeOperation='lighter';
  for(const d of SB.dust){d.y-=d.v*dt;d.x+=Math.sin(SB.t*.8+d.o)*.15;if(d.y<20){d.y=620;d.x=40+Math.random()*360}
    x.fillStyle='rgba(255,215,140,'+(.25+.25*Math.sin(SB.t*2+d.o))+')';x.beginPath();x.arc(d.x,d.y,d.s,0,7);x.fill()}
  x.globalCompositeOperation='source-over';
  if(SB.run&&!RM)requestAnimationFrame(frame)}
function sizeSab(){const c=SB.c;if(!c)return;const w=c.clientWidth||300;SB.dpr=Math.min(2.5,(devicePixelRatio||1))*w/SB.W;c.width=Math.round(SB.W*SB.dpr);c.height=Math.round(SB.H*SB.dpr);if(!SB.run)frame(performance.now())}
function readP(){const pr=$('prog');if(!pr)return 0;const v=parseFloat(pr.style.getPropertyValue('--p'))||0;return cl(v/100,0,1)}
function initSab3d(){const c3=$('sab3d');const ok=(()=>{try{const t=document.createElement('canvas');return !!(t.getContext('webgl2')||t.getContext('webgl'))}catch(e){return false}})();
  if(!c3||!ok){initSab();return}
  let started=false;const go=()=>{if(started)return;started=true;import('./js/sablier3d.js').then(m=>{m.mount(c3,{getP:readP,host:$('prog')});c3.closest('.sabv').classList.add('ready')}).catch(()=>{c3.hidden=true;$('sabc').hidden=false;initSab()})};
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();go()}},{rootMargin:'900px 0px'}).observe($('prog'))}
function initSab(){SB.c=$('sabc');if(SB.c)SB.c.hidden=false;if(!SB.c)return;SB.x=SB.c.getContext('2d');prep();
  for(let i=0;i<26;i++)SB.dust.push({x:40+Math.random()*360,y:Math.random()*620,v:.15+Math.random()*.35,s:.6+Math.random()*1.3,o:Math.random()*6});
  sizeSab();addEventListener('resize',sizeSab);
  const pr=$('prog');new MutationObserver(()=>{SB.pt=readP()}).observe(pr,{attributes:true,attributeFilter:['style']});SB.pt=readP();
  new IntersectionObserver(es=>{const on=es[0].isIntersecting;if(on&&!SB.run){SB.run=true;SB.last=0;requestAnimationFrame(frame)}else if(!on)SB.run=false},{rootMargin:'120px'}).observe(SB.c);
  if(RM){SB.p=SB.pt;frame(performance.now())}}


/* ---------------- Nos Chayalim : galerie flottante (on est au centre d'une sphère de photos) ---------------- */
const CH={cards:[],yaw:0,pitch:0,vy:0,vp:0,drag:null,moved:0,on:false,last:0};
function buildCh(){const w=$('chc');if(!w)return;const mob=innerWidth<760;
  const rows=mob?[-60,-45,-30,-15,0,15,30,45]:[-42,-24,-6,12,30],step=mob?26:17,cols=Math.round(360/step);let h='',k=0;
  rows.forEach((ph,r)=>{for(let c=0;c<cols;c++){const n=((c*3+r*7+(c*r)%5)%10)+1,nn=String(n).padStart(2,'0');
    const th=c*step+(r%2?step/2:0);
    h+='<button class="chk" type="button" data-n="'+(n-1)+'" data-th="'+th+'" data-ph="'+ph+'" aria-label="Photo '+n+'/10" tabindex="'+(k<10?0:-1)+'"><img src="img/g'+nn+'-s.webp" alt="" loading="eager" decoding="async" draggable="false"></button>';k++}});
  w.innerHTML=h;CH.cards=[...w.children].map(el=>({el,th:+el.dataset.th,ph:+el.dataset.ph}));
  const st=w.closest('.chs');
  st.addEventListener('pointerdown',e=>{CH.drag={x:e.clientX,y:e.clientY,t:performance.now(),touch:e.pointerType!=='mouse',axis:null};CH.moved=0});
  addEventListener('pointermove',e=>{const d=CH.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(d.touch&&!d.axis){if(Math.abs(dx)+Math.abs(dy)<6)return;d.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'}
    if(d.touch&&d.axis==='y'){CH.drag=null;return}
    if(Math.abs(dx)+Math.abs(dy)>4)CH.moved=1;
    const now=performance.now(),dt=Math.max(8,now-d.t);
    CH.yaw-=dx*.11;CH.vy=-dx*.11/dt*16;if(!d.touch){CH.pitch=cl(CH.pitch+dy*.07,-16,16);CH.vp=dy*.07/dt*16}
    d.x=e.clientX;d.y=e.clientY;d.t=now},{passive:true});
  addEventListener('pointerup',()=>{CH.drag=null});addEventListener('pointercancel',()=>{CH.drag=null});
  w.addEventListener('click',e=>{const b=e.target.closest('.chk');if(!b)return;if(CH.moved){e.preventDefault();return}
    const g=document.querySelector('#gal .gt[data-n="'+b.dataset.n+'"]:not([aria-hidden])')||document.querySelector('#gal .gt[data-n="'+b.dataset.n+'"]');if(g)g.click()});
  new IntersectionObserver(es=>{CH.on=es[0].isIntersecting;if(CH.on){CH.last=0;requestAnimationFrame(chLoop)}},{rootMargin:'100px'}).observe(st);
  addEventListener('resize',()=>chLoop(performance.now(),true))}
function chLoop(now,once){if(!CH.on&&!once)return;const dt=CH.last?Math.min(.05,(now-CH.last)/1000):.016;CH.last=now;
  if(!CH.drag){CH.yaw+=CH.vy+(RM?0:dt*2.2);CH.vy*=.93;CH.pitch+=CH.vp;CH.vp*=.9;CH.pitch*=.985}
  const W=innerWidth,H=innerHeight,mob=W<760,R=mob?H*1.05:Math.max(W*.95,H*1.25),P=R*(mob?.55:.5);
  const sph=$('chc');sph.style.perspective=P+'px';sph.style.setProperty('--cw',(R*(mob?.22:.2)).toFixed(0)+'px');
  const sy=(scrollY*.012)%360;
  for(const c of CH.cards){let a=((c.th+CH.yaw+sy)%360+540)%360-180;const ph=c.ph+CH.pitch;
    if(Math.abs(a)>98){if(c.vis!==0){c.el.style.visibility='hidden';c.vis=0}continue}
    if(c.vis!==1){c.el.style.visibility='visible';c.vis=1}
    const d=Math.hypot(a*.9,ph),o=d<9?.12:(d<22?.12+.88*(d-9)/13:1);
    c.el.style.opacity=o.toFixed(3);const bl=mob?0:(ph>0?cl((ph-22)/12,0,1.6):cl((-ph-14)/26,0,1.5));if(c.bl!==bl){c.el.style.filter=bl>0.05?'blur('+bl.toFixed(1)+'px)':'';c.bl=bl}
    c.el.style.transform='rotateY('+a.toFixed(2)+'deg) rotateX('+(-ph).toFixed(2)+'deg) translateZ('+(-R).toFixed(0)+'px)';
    c.el.style.pointerEvents=o<.5?'none':'auto'}
  if(!once)requestAnimationFrame(chLoop)}
function chUpd(){}


/* ---------------- le film dans un iPhone, comme dans la galerie Photos ---------------- */
function initPhone(){const v=$('vpub'),f=$('vfr'),pp=$('vpp'),st=$('vstrip'),ph=$('vph'),cur=$('vcur'),dur=$('vdur');if(!v||!st)return;
  const fmt=x=>{x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
  const D=()=>isFinite(v.duration)&&v.duration>0?v.duration:50;
  const paint=()=>{const k=cl(v.currentTime/D(),0,1);ph.style.left=(k*100).toFixed(2)+'%';cur.textContent=fmt(v.currentTime);dur.textContent=fmt(D());st.setAttribute('aria-valuenow',Math.round(v.currentTime));st.setAttribute('aria-valuemax',Math.round(D()))};
  ['timeupdate','loadedmetadata','seeked'].forEach(e=>v.addEventListener(e,paint));
  const sync=()=>f.classList.toggle('pl',!v.paused);v.addEventListener('play',sync);v.addEventListener('pause',sync);
  
  let drag=false,was=false;const seek=e=>{const r=st.getBoundingClientRect();let k=cl((e.clientX-r.left)/r.width,0,1);v.currentTime=k*D();paint()};
  st.addEventListener('pointerdown',e=>{e.stopPropagation();drag=true;was=!v.paused;v.pause();st.setPointerCapture(e.pointerId);seek(e)});
  st.addEventListener('pointermove',e=>{if(drag)seek(e)});
  const up=e=>{if(!drag)return;drag=false;if(was){const q=v.play();if(q&&q.catch)q.catch(()=>{})}};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  st.addEventListener('click',e=>e.stopPropagation());
  st.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){v.currentTime=Math.min(D(),v.currentTime+5);e.preventDefault()}if(e.key==='ArrowLeft'){v.currentTime=Math.max(0,v.currentTime-5);e.preventDefault()}});
  /* lecture automatique avec le son dès que le téléphone est à l'écran ; si le navigateur refuse le son avant un premier geste, on lance sans le son et on l'active au premier toucher / clic / touche */
  const b=$('vsnd');let userMuted=true,inView=false,userPaused=false;
  const lab=()=>{f.classList.toggle('snd',!v.muted);if(b){const s=b.querySelector('span');if(s){s.dataset.i=v.muted?'v_on':'v_off';try{s.innerHTML=t(s.dataset.i)}catch(_){}}}};
  const start=()=>{if(!inView||userPaused)return;v.muted=userMuted;const q=v.play();if(q&&q.catch)q.catch(()=>{v.muted=true;userMuted=true;lab();const q2=v.play();if(q2&&q2.catch)q2.catch(()=>{})});lab()};
  new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(inView)start();else if(!FULL){v.pause()}},{threshold:.5}).observe(f);
  /* gros bouton « Activer le son » */
  if(!f.querySelector('.iph-sndp')){f.insertAdjacentHTML('beforeend','<button class="iph-sndp" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z" fill="currentColor"/><path d="M15.6 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span data-i="v_on">'+(()=>{try{return t('v_on')}catch(_){return 'Activer le son'}})()+'</span></button>')}
  const sp=f.querySelector('.iph-sndp');
  sp.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();if(v.muted){userMuted=false;userPaused=false;v.muted=false;const q=v.play();if(q&&q.catch)q.catch(()=>{})}else{userMuted=true;v.muted=true}lab();syncSnd()},true);
  const syncSnd=()=>{const on=!v.muted;sp.setAttribute('aria-label',on?(()=>{try{return t('v_off')}catch(_){return 'Couper le son'}})():(()=>{try{return t('v_on')}catch(_){return 'Activer le son'}})());if(FULL&&FULL.s)FULL.s.classList.toggle('on',on)};
  v.addEventListener('volumechange',()=>{lab();syncSnd()});
  /* ---- agrandir : la vidéo sort du téléphone et prend l'écran sous la barre Otiyot ; on défile → elle y retourne ---- */
  let FULL=null;const xb=$('vexp');
  const hdB=()=>{const h=document.querySelector('header');if(!h)return 0;const r=h.getBoundingClientRect();return Math.max(0,r.bottom)};
  const box=(o,r,rad)=>{o.style.top=r.top+'px';o.style.left=r.left+'px';o.style.width=r.width+'px';o.style.height=r.height+'px';o.style.borderRadius=rad};
  const target=()=>{const top=hdB(),gap=Math.max(64,Math.round(innerHeight*.09));return{top,left:0,width:innerWidth,height:innerHeight-top-gap}};
  const onS=()=>{if(FULL&&Math.abs(scrollY-FULL.y)>10)shrink()};
  const onK=e=>{if(e.key==='Escape')shrink()};
  const onR=()=>{if(FULL&&FULL.open)box(FULL.o,target(),'0 0 22px 22px')};
  function grow(){if(FULL)return;const r=f.getBoundingClientRect();
    const o=document.createElement('div');o.className='vfull';o.setAttribute('role','dialog');o.setAttribute('aria-label','Otiyot');
    o.innerHTML='<button class="vf-snd" type="button" aria-label="Son"><svg class="i-mu" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z" fill="currentColor"/><path d="M16 9.5l5 5m0-5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><svg class="i-so" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z" fill="currentColor"/><path d="M15.6 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button><button class="vf-min" type="button" aria-label="Réduire la vidéo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4.5v5h-5M14.5 4.5v5h5M9.5 19.5v-5h-5M14.5 19.5v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    box(o,r,getComputedStyle(f).borderRadius||'28px');document.body.appendChild(o);o.insertBefore(v,o.firstChild);
    document.documentElement.classList.add('vfull-on');
    o.querySelector('.vf-min').addEventListener('click',e=>{e.stopPropagation();shrink()});
    const s=o.querySelector('.vf-snd');s.classList.toggle('on',!v.muted);
    s.addEventListener('click',e=>{e.stopPropagation();if(v.muted){userMuted=false;v.muted=false;const q=v.play();if(q&&q.catch)q.catch(()=>{})}else{userMuted=true;v.muted=true}});
    o.addEventListener('click',()=>{if(v.paused){userPaused=false;const q=v.play();if(q&&q.catch)q.catch(()=>{})}else{userPaused=true;v.pause()}});
    FULL={o,s,y:scrollY,open:false};
    if(v.paused&&!userPaused){const q=v.play();if(q&&q.catch)q.catch(()=>{})}
    requestAnimationFrame(()=>requestAnimationFrame(()=>{o.classList.add('on');box(o,target(),'0 0 22px 22px');FULL.open=true;FULL.y=scrollY}));
    setTimeout(()=>{if(FULL)FULL.y=scrollY;addEventListener('scroll',onS,{passive:true})},450);
    addEventListener('keydown',onK);addEventListener('resize',onR)}
  function shrink(){if(!FULL)return;const F=FULL;FULL=null;removeEventListener('scroll',onS);removeEventListener('keydown',onK);removeEventListener('resize',onR);
    F.o.classList.remove('on');F.o.classList.add('off');box(F.o,f.getBoundingClientRect(),getComputedStyle(f).borderRadius||'28px');
    const done=()=>{if(!F.o.isConnected)return;f.insertBefore(v,f.firstChild);F.o.remove();document.documentElement.classList.remove('vfull-on');if(inView&&!userPaused){const q=v.play();if(q&&q.catch)q.catch(()=>{})}};
    let tt=setTimeout(done,520);F.o.addEventListener('transitionend',e=>{if(e.target===F.o&&e.propertyName==='height'){clearTimeout(tt);done()}})}
  if(xb)xb.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();grow()},true);
  if(b){b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();userMuted=!v.muted;v.muted=userMuted;if(!userMuted&&v.paused){const q=v.play();if(q&&q.catch)q.catch(()=>{})}lab()},true)}
  const tog=e=>{e.stopImmediatePropagation();e.preventDefault();if(v.paused){userPaused=false;v.muted=userMuted;const q=v.play();if(q&&q.catch)q.catch(()=>{})}else{userPaused=true;v.pause()}flash();lab()};
  pp.removeEventListener&&0;
  const g=$('vbig');if(g&&!g.querySelector('.i-pa'))g.insertAdjacentHTML('beforeend','<svg class="i-pa" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1.1" fill="currentColor"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.1" fill="currentColor"/></svg>');
  const flash=()=>{if(!g)return;g.classList.remove('fl');void g.offsetWidth;g.classList.add('fl')};
  [pp,g].forEach(x=>x&&x.addEventListener('click',tog,true));
  f.addEventListener('click',e=>{if(e.target.closest('.iph-ctl,.iph-top,.iph-sndp,.iph-info,.iph-sheet,.iph-toast'))return;if(f.classList.contains('trash')){e.stopImmediatePropagation();return}tog(e)},true);
  paint();sync();lab();syncSnd()}



/* ---------------- barre du bas de l'iPhone : partager, j'aime, infos, poubelle ---------------- */
function initPhoneBar(){const f=$('vfr'),v=$('vpub');if(!f||!v)return;const bar=f.querySelector('.iph-bar');if(!bar||bar.dataset.ok)return;bar.dataset.ok=1;bar.removeAttribute('aria-hidden');
  const T=(k,d)=>{try{return t(k)}catch(_){return d||k}};
  const site=()=>{try{return CONFIG.site||location.origin}catch(_){return location.origin}};
  const svgs=[...bar.querySelectorAll(':scope>svg')],names=['share','like','info','del'],lab=['v_share','v_like','v_info','v_del'];
  const B={};svgs.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.className='ib ib-'+names[i];b.dataset.al=lab[i];b.setAttribute('aria-label',T(lab[i]));g.replaceWith(b);b.appendChild(g);B[names[i]]=b});
  /* j'aime : un cœur plein, blanc */
  const hp='M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z';
  B.like.querySelector('svg').insertAdjacentHTML('beforeend','<path class="hf" d="'+hp+'" fill="currentColor"/>');B.like.setAttribute('aria-pressed','false');
  const stop=e=>{e.stopPropagation()};
  bar.addEventListener('click',stop);
  B.like.addEventListener('click',()=>{const on=B.like.getAttribute('aria-pressed')!=='true';B.like.setAttribute('aria-pressed',String(on));B.like.classList.remove('pop');void B.like.offsetWidth;if(on)B.like.classList.add('pop')});
  /* infos : une bulle comme sur iOS */
  const info=document.createElement('div');info.className='iph-info';info.hidden=true;info.setAttribute('role','dialog');f.appendChild(info);info.addEventListener('click',stop);
  const fillInfo=()=>{info.innerHTML='<b>'+T('v_it')+'</b><small>'+T('v_im')+'</small><p>'+T('v_ip')+'</p>'};
  const closeInfo=()=>{if(info.hidden)return;info.classList.remove('on');setTimeout(()=>{if(!info.classList.contains('on'))info.hidden=true},220)};
  B.info.addEventListener('click',()=>{if(!info.hidden){closeInfo();return}closeSheet();fillInfo();info.hidden=false;{const fr=f.getBoundingClientRect(),ir=B.info.getBoundingClientRect();info.style.setProperty('--ab',(fr.bottom-ir.top+10)+'px');const br=info.getBoundingClientRect();info.style.setProperty('--ax',(ir.left+ir.width/2-br.left)+'px')}requestAnimationFrame(()=>info.classList.add('on'))});
  document.addEventListener('pointerdown',e=>{if(!info.hidden&&!info.contains(e.target)&&!B.info.contains(e.target))closeInfo()},true);
  /* partager : la feuille de partage, avec la vraie vidéo quand le téléphone le permet */
  let FILE=null,loading=null;
  const prep=()=>{if(FILE||loading)return;const src=v.currentSrc||v.getAttribute('src');if(!src)return;loading=fetch(src).then(r=>r.blob()).then(bl=>{try{FILE=new File([bl],'otiyot-le-film.mp4',{type:'video/mp4'})}catch(_){}}).catch(()=>{}).finally(()=>{loading=null})};
  v.addEventListener('loadstart',()=>{FILE=null});
  const txt=()=>T('v_st'),url=()=>site();
  const sh=document.createElement('div');sh.className='iph-sheet';sh.hidden=true;sh.setAttribute('role','dialog');f.appendChild(sh);sh.addEventListener('click',stop);
  const ic={wa:'<svg viewBox="0 0 24 24"><path d="M12 3.2a8.7 8.7 0 0 0-7.5 13.2L3.3 20.8l4.5-1.2A8.7 8.7 0 1 0 12 3.2z" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M9.2 7.9c.3 0 .5.1.6.4l.8 1.8c.1.2 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.5-.2.7-.1l1.8.8c.3.1.4.4.4.6 0 1.2-1 2-2.1 1.9-3.6-.4-6.4-3.2-6.8-6.8-.1-1.1.7-2.1 1.8-2.2z" fill="#fff"/></svg>',
    ig:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.7" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.8" cy="7.2" r="1.1" fill="#fff"/></svg>',
    fb:'<svg viewBox="0 0 24 24"><path d="M13.4 20v-6.6h2.3l.4-2.7h-2.7V9c0-.8.3-1.3 1.4-1.3h1.4V5.3c-.3 0-1.1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v2.1H8.6v2.7h2.3V20z" fill="#fff"/></svg>',
    ms:'<svg viewBox="0 0 24 24"><path d="M12 4.5c-4.7 0-8.5 3-8.5 6.8 0 2.2 1.3 4.1 3.3 5.4L6 19.6l3.4-1.8c.8.2 1.7.3 2.6.3 4.7 0 8.5-3 8.5-6.8S16.7 4.5 12 4.5z" fill="#fff"/></svg>',
    ml:'<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.2" fill="none" stroke="#fff" stroke-width="1.7"/><path d="m4.5 7.5 7.5 5.6 7.5-5.6" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg>'};
  const fillSheet=()=>{const host=site().replace(/^https?:\/\//,'');
    sh.innerHTML='<div class="sh-hd"><img src="img/pub-poster.jpg?v=1203" alt=""><div><b>'+T('v_sfilm')+'</b><small>'+host+'</small></div><button type="button" class="sh-x" aria-label="'+T('v_close')+'"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>'+
    '<div class="sh-apps">'+[['wa','WhatsApp'],['ig','Instagram'],['fb','Facebook'],['ms',T('v_smsg')],['ml',T('v_smail')]].map(([k,n])=>'<button type="button" class="sh-app" data-a="'+k+'"><i class="sh-ic sh-'+k+'">'+ic[k]+'</i><span>'+n+'</span></button>').join('')+'</div>'+
    '<div class="sh-list"><button type="button" data-a="cp"><span>'+T('v_scopy')+'</span><svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 15.5V7a2 2 0 0 1 2-2h8.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button><button type="button" data-a="more"><span>'+T('v_smore')+'</span><svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18" cy="12" r="1.6" fill="currentColor"/></svg></button></div>'};
  function openSheet(){closeInfo();fillSheet();prep();sh.hidden=false;requestAnimationFrame(()=>sh.classList.add('on'))}
  function closeSheet(){if(sh.hidden)return;sh.classList.remove('on');setTimeout(()=>{if(!sh.classList.contains('on'))sh.hidden=true},320)}
  const toast=m=>{let q=f.querySelector('.iph-toast');if(!q){q=document.createElement('div');q.className='iph-toast';q.setAttribute('role','status');f.appendChild(q)}q.textContent=m;q.classList.remove('on');void q.offsetWidth;q.classList.add('on')};
  const track=w=>{try{window.otTrack&&otTrack('partage',{type:'film_'+w})}catch(_){}};
  const nativeFile=async()=>{if(FILE&&navigator.canShare&&navigator.canShare({files:[FILE]})){await navigator.share({files:[FILE],text:txt()+'\n'+url()});return true}return false};
  const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch(_){return false}};
  sh.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('sh-x')){closeSheet();return}const a=b.dataset.a,full=txt()+'\n'+url();
    try{
      if(a==='wa'){track('whatsapp');if(await nativeFile())return closeSheet();window.open('https://wa.me/?text='+encodeURIComponent(full),'_blank','noopener');return closeSheet()}
      if(a==='ig'){track('instagram');if(await nativeFile())return closeSheet();await copy(full);toast(T('v_sig'));setTimeout(()=>window.open('https://www.instagram.com/','_blank','noopener'),700);return closeSheet()}
      if(a==='fb'){track('facebook');window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url()),'_blank','noopener');return closeSheet()}
      if(a==='ms'){track('sms');location.href='sms:?&body='+encodeURIComponent(full);return closeSheet()}
      if(a==='ml'){track('email');location.href='mailto:?subject='+encodeURIComponent('Otiyot')+'&body='+encodeURIComponent(full);return closeSheet()}
      if(a==='cp'){track('copie');if(await copy(full))toast(T('v_sok'));return closeSheet()}
      if(a==='more'){track('plus');if(await nativeFile())return closeSheet();if(navigator.share){await navigator.share({title:'Otiyot',text:txt(),url:url()});return closeSheet()}if(await copy(full))toast(T('v_sok'));return closeSheet()}
    }catch(err){if(err&&err.name==='AbortError')return}});
  B.share.addEventListener('click',()=>{sh.hidden?openSheet():closeSheet()});
  /* poubelle : la vidéo est aspirée dans la corbeille, puis en ressort 3 secondes plus tard */
  let busy=false;
  B.del.addEventListener('click',()=>{if(busy)return;busy=true;closeInfo();closeSheet();
    const was=!v.paused;const vr=v.getBoundingClientRect(),br=B.del.getBoundingClientRect();
    const ox=((br.left+br.width/2-vr.left)/vr.width*100).toFixed(1)+'%',oy=((br.top+br.height/2-vr.top)/vr.height*100).toFixed(1)+'%';
    v.style.transformOrigin=ox+' '+oy;f.classList.add('trash');B.del.classList.add('gulp');
    const K=[{transform:'scale(1,1)',opacity:1,filter:'blur(0px)',borderRadius:'0px',offset:0},{transform:'scale(.42,.86)',opacity:1,filter:'blur(0px)',borderRadius:'22px',offset:.35},{transform:'scale(.1,.34)',opacity:.95,filter:'blur(.6px)',borderRadius:'30px',offset:.72},{transform:'scale(.01,.02)',opacity:0,filter:'blur(2px)',borderRadius:'40px',offset:1}];
    const KR=K.map(k=>Object.assign({},k,{offset:1-k.offset})).reverse();
    const D=RM?1:820;
    const a1=v.animate(K,{duration:D,easing:'cubic-bezier(.55,.05,.7,.35)',fill:'forwards'});
    a1.onfinish=()=>{v.pause();setTimeout(()=>{B.del.classList.remove('gulp');B.del.classList.add('spit');
      const a2=v.animate(KR,{duration:D,easing:'cubic-bezier(.25,.7,.35,1)',fill:'forwards'});
      a2.onfinish=()=>{a1.cancel();a2.cancel();v.style.transformOrigin='';f.classList.remove('trash');B.del.classList.remove('spit');busy=false;if(was){const q=v.play();if(q&&q.catch)q.catch(()=>{})}}},3000)}});
}




/* ---------------- accueil : partie de l'écran cachée par la barre du navigateur (Safari, WhatsApp…) ---------------- */
function initHid(){const st=document.querySelector('.stick');if(!st)return;let last=-1;
  const vv=window.visualViewport;
  const f=()=>{const vis=vv?vv.height:innerHeight;const h=Math.max(0,Math.round(st.offsetHeight-vis));const v=h>240?0:h;if(v!==last){last=v;st.style.setProperty('--hid',v+'px')}};
  f();addEventListener('resize',f,{passive:true});addEventListener('orientationchange',()=>setTimeout(f,300));if(vv){vv.addEventListener('resize',f,{passive:true})}
  addEventListener('scroll',f,{passive:true});setTimeout(f,600);setTimeout(f,1800)}


/* ---------------- accueil : la première image tient l'écran un instant ; un deuxième geste lance le défilement ---------------- */
function initHold(){if(RM)return;const H0=document.documentElement;if(H0.classList.contains('auto'))return;
  let rel=false,acc=0,y0=null,away=false,rt=0;const THR=150,atTop=()=>scrollY<=2;
  const hint=()=>{const s=document.querySelector('.stick');if(!s)return;s.classList.remove('hnud');void s.offsetWidth;s.classList.add('hnud')};
  addEventListener('wheel',e=>{if(rel||!atTop()||e.deltaY<=0||e.ctrlKey)return;acc+=Math.min(60,e.deltaY);if(acc<THR){e.preventDefault();if(acc<=60)hint()}else rel=true},{passive:false});
  addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchmove',e=>{if(rel||!atTop()||y0===null)return;const dy=y0-e.touches[0].clientY;if(dy<=0)return;if(dy<THR*.9){e.preventDefault()}else{rel=true}},{passive:false});
  addEventListener('touchend',()=>{if(!rel&&atTop()&&y0!==null){acc+=1;if(acc>=2)rel=true;else hint()}y0=null},{passive:true});
  addEventListener('keydown',e=>{if(rel||!atTop())return;if(['ArrowDown','PageDown',' ','Spacebar'].includes(e.key)){if(acc<THR){acc=THR;e.preventDefault();hint()}else rel=true}});
  addEventListener('scroll',()=>{if(scrollY>60)away=true;clearTimeout(rt);if(away&&atTop())rt=setTimeout(()=>{if(atTop()){rel=false;acc=0;away=false}},500)},{passive:true});
  /* plus de remontée automatique de la page ; l'aimantation vers le rouleau ouvert se fait en douceur */
  const tw=window.tweenTo;if(typeof tw==='function'){window.tweenTo=function(y,d){if(d===600&&y<scrollY)return;if(d===700)d=1200;return tw(y,d)}}}

/* ---------------- avancement : le parchemin vivant (passage doré + barre d'encre + pourcentage) ---------------- */
function initSav(){const pr=$('prog'),f=document.querySelector('.savi');if(!pr||!f)return;const qd=new URLSearchParams(location.search).get('avance'),QD=(qd!==null&&qd!==''&&!isNaN(+qd))?Math.max(0,Math.min(100,+qd)):null;
  const sm=pr.querySelector('.savm'),n=pr.querySelector('.savn'),ink=pr.querySelector('.savb .ink'),bar=pr.querySelector('.savr'),pc=$('pc');let shown=false,last=-1,cur='';
  const fmt=v=>{try{return v.toLocaleString(LOC[lang],{minimumFractionDigits:v<10?1:0,maximumFractionDigits:v<10?(v<1?2:1):0})}catch(_){return v.toFixed(1)}};
  /* compteur à rouleaux : chaque chiffre tourne comme un compteur avant de s'arrêter */
  const build=s=>{n.innerHTML=[...s].map((ch,i)=>/\d/.test(ch)?'<span class="svr" style="--i:'+i+'"><span class="svs">'+'0123456789012345678901234567890123456789'.split('').map(x=>'<b>'+x+'</b>').join('')+'</span></span>':'<span class="svc">'+ch+'</span>').join('');cur=s};
  const roll=(s,turns)=>{if(s!==cur||!n.querySelector('.svr'))build(s);const ds=[...s].filter(c=>/\d/.test(c));n.querySelectorAll('.svs').forEach((r,k)=>{const d=+ds[k];r.style.transition='none';r.style.transform='translateY(0)';void r.offsetWidth;r.style.transition='';r.style.transform='translateY(-'+(((turns-k%2)*10+d)*1.14).toFixed(2)+'em)'})};
  const upd=()=>{const v=QD!==null?QD:cl(parseFloat(pr.style.getPropertyValue('--p'))||0,0,100);if(v===last&&shown)return;last=v;const s=fmt(v);
    if(bar){bar.setAttribute('aria-valuenow',v.toFixed(2));bar.setAttribute('aria-valuetext',s+' %')}
    if(!shown){build(s);return}
    roll(s,3);f.style.setProperty('--r',(v>0?3.3+v/100*82.3:0).toFixed(2)+'%');ink.style.setProperty('--w',Math.max(3.5,v)+'%')};
  new MutationObserver(upd).observe(pr,{attributes:true,attributeFilter:['style']});if(pc)new MutationObserver(upd).observe(pc,{childList:true,characterData:true,subtree:true});
  let tick=null;
  new IntersectionObserver(es=>{es.forEach(e=>{f.classList.toggle('on',e.isIntersecting);if(sm)sm.classList.toggle('on',e.isIntersecting);
    if(e.isIntersecting){if(!shown){shown=true;last=-1;setTimeout(upd,250)}
      if(!tick&&!RM)tick=setInterval(()=>{if(cur)roll(cur,1)},7000)}
    else if(tick){clearInterval(tick);tick=null}})},{threshold:.3}).observe(f);
  upd()}

/* ---------------- « En leur honneur » : les lettres s'éparpillent sous la souris / le doigt ---------------- */
const SC={q:null,L:[],run:false,lastMove:0,px:-1e4,py:-1e4,inside:false};
function scSplit(){const q=$('qq');if(!q)return false;if(q.querySelector('.sc')&&SC.L.length&&SC.L[0].el.isConnected)return true;
  const seg=(typeof Intl!=='undefined'&&Intl.Segmenter)?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
  q.querySelectorAll('.w').forEach(w=>{const txt=w.textContent;const parts=seg?[...seg.segment(txt)].map(x=>x.segment):Array.from(txt);
    w.innerHTML=parts.map(ch=>'<span class="sc">'+ch.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>').join('')});
  const qr=q.getBoundingClientRect();SC.L=[...q.querySelectorAll('.sc')].map(el=>{const r=el.getBoundingClientRect();return{el,cx:r.left-qr.left+r.width/2,cy:r.top-qr.top+r.height/2,x:0,y:0,r:0,vx:0,vy:0,vr:0}});
  SC.q=q;return true}
function scLoop(now){if(!SC.run)return;const q=SC.q;if(!q||!SC.L.length){SC.run=false;return}
  const qr=q.getBoundingClientRect(),px=SC.px-qr.left,py=SC.py-qr.top,R=Math.max(70,Math.min(120,qr.width*.09));
  const back=now-SC.lastMove>1400;let moving=false;
  for(const l of SC.L){
    if(SC.inside){const dx=l.cx+l.x-px,dy=l.cy+l.y-py,d=Math.hypot(dx,dy);
      if(d<R&&d>0.01){const f=(1-d/R)*3.2;l.vx+=dx/d*f;l.vy+=dy/d*f;l.vr+=(Math.random()-.5)*f*2.4}}
    if(back){l.vx+=-l.x*.045;l.vy+=-l.y*.045;l.vr+=-l.r*.045}
    l.vx*=.86;l.vy*=.86;l.vr*=.86;l.x+=l.vx;l.y+=l.vy;l.r+=l.vr;
    if(back&&Math.abs(l.x)<.3&&Math.abs(l.y)<.3&&Math.abs(l.vx)<.05){l.x=l.y=l.r=l.vx=l.vy=l.vr=0}
    if(l.x||l.y)moving=true;
    l.el.style.transform=(l.x||l.y||l.r)?'translate('+l.x.toFixed(1)+'px,'+l.y.toFixed(1)+'px) rotate('+l.r.toFixed(1)+'deg)':''}
  if(moving||SC.inside)requestAnimationFrame(scLoop);else SC.run=false}
function scStart(){if(!SC.run){SC.run=true;requestAnimationFrame(scLoop)}}
function initScatter(){const sec=$('quote');if(!sec||RM)return;
  const mv=e=>{const q=$('qq');if(!q)return;const r=q.getBoundingClientRect(),pad=40;
    SC.inside=e.clientX>r.left-pad&&e.clientX<r.right+pad&&e.clientY>r.top-pad&&e.clientY<r.bottom+pad;
    if(!SC.inside)return;if(!scSplit())return;SC.px=e.clientX;SC.py=e.clientY;SC.lastMove=performance.now();scStart()};
  sec.addEventListener('pointermove',mv,{passive:true});sec.addEventListener('pointerdown',mv,{passive:true});
  sec.addEventListener('pointerleave',()=>{SC.inside=false;SC.lastMove=0;scStart()});
  addEventListener('resize',()=>{SC.L=[]})}


/* ---------------- cartes du projet : inclinaison 3D qui suit la souris ou le doigt ---------------- */
function initTilt(){if(RM)return;document.querySelectorAll('.gpk').forEach(c=>{
  const mv=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x<0||x>1||y<0||y>1)return;
    c.style.setProperty('--rx',((.5-y)*14).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*18).toFixed(2)+'deg');c.style.setProperty('--gx',(x*100).toFixed(1)+'%');c.style.setProperty('--gy',(y*100).toFixed(1)+'%');c.classList.add('tl')};
  const out=()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.classList.remove('tl')};
  c.addEventListener('pointermove',mv);c.addEventListener('pointerdown',mv);c.addEventListener('pointerleave',out);c.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setTimeout(out,600)});c.addEventListener('pointercancel',out)})}
/* ---------------- noms des familles : deuxième rangée qui défile en sens inverse ---------------- */
function initHall2(){const h=$('hall');if(!h)return;const w=h.closest('.hallw');if(!w)return;let h2=w.querySelector('.hall2');
  if(!h2){h2=document.createElement('div');h2.className='hall hall2';h2.setAttribute('aria-hidden','true');w.appendChild(h2)}
  const copy=()=>{const sp=[...h.children].map(x=>x.outerHTML);const half=sp.slice(0,Math.ceil(sp.length/2)).reverse();h2.innerHTML=half.join('')+half.join('')};
  copy();new MutationObserver(copy).observe(h,{childList:true})}

/* ---------------- défilement : tout est piloté par une seule boucle ---------------- */
let ticking=false;
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(upd)}}
function prog(el,a,b){const r=el.getBoundingClientRect();return cl((vh()*a-r.top)/(vh()*b),0,1)}
function upd(){ticking=false;const H=vh();
  // titres qui s'encrent
  document.querySelectorAll('h2.ink').forEach(h=>{const r=h.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)return;h.style.setProperty('--ink',RM?1:cl((H*.92-r.top)/(H*.42),0,1).toFixed(3))});
  // manifeste
  const m=$('manif');if(m&&MW.length){const r=m.getBoundingClientRect();if(r.bottom>0&&r.top<H){const k=RM?1:cl((H*.8-r.top)/(r.height*.75+H*.1),0,1),n=Math.round(k*MW.length*1.05);MW.forEach((w,i)=>w.classList.toggle('on',i<n))}}
  // colonnes de lettres
  const g=$('gcol');if(g){const r=g.getBoundingClientRect();if(r.bottom>0&&r.top<H){const k=(H-r.top)/(H+r.height);g.style.setProperty('--k',(RM?.5:k).toFixed(4))}}
  // le projet : trois cartes qui viennent s'empiler
  const tr=$('apropos');if(tr){const r=tr.getBoundingClientRect();if(r.bottom>0&&r.top<H){const k=RM?1:cl(-r.top/Math.max(1,r.height-H),0,1);
      const cs=tr.querySelectorAll('.stc');cs.forEach((el,i)=>{const a=i===0?1:cl((k-(.08+(i-1)*.34))/.26,0,1),e=a*a*(3-2*a);
        let dn=0;for(let j=i+1;j<cs.length;j++){const b=cl((k-(.08+(j-1)*.34))/.26,0,1);dn+=b*b*(3-2*b)}
        el.style.setProperty('--in',e.toFixed(4));el.style.setProperty('--dn',dn.toFixed(4))})}}
  // frise des étapes
  const e=$('etapes');if(e&&!e._sl){const c0=e.querySelector('.cols .col');if(c0){const hh=getComputedStyle(c0,'::after').height;if(hh&&hh!=='auto'){e.style.setProperty('--slh',hh);e._sl=1;addEventListener('resize',()=>{e._sl=0})}}}if(e){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H){const k=RM?1:cl((H*.85-r.top)/(H*.7),0,1);e.style.setProperty('--k',k.toFixed(3));e.style.setProperty('--k1',cl(k*4,0,1).toFixed(3));e.style.setProperty('--k2',cl(k*4-1,0,1).toFixed(3));e.style.setProperty('--k3',cl(k*4-2,0,1).toFixed(3));e.querySelectorAll('.cols .col').forEach(c=>{const t=c.getBoundingClientRect().top;c.style.setProperty('--kc',(RM?1:cl((H*.92-t)/(H*.32),0,1)).toFixed(3))})}}
}
function init(){
  document.documentElement.classList.add('prestige','zones');
  splitManif();buildCols();initSav();initHid();initHold();
  buildCh();initPhone();initPhoneBar();initTilt();/* initScatter() : en pause à la demande de Shai */
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);upd();
  // après un changement de langue, on redécoupe le manifeste
  if(typeof window.setLang==='function'){const _s=window.setLang;window.setLang=function(l){_s.apply(this,arguments);splitManif();upd()}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
