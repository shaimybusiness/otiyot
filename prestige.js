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
function buildCh(){const w=$('chc');if(!w)return;const st=w.closest('.chs');let mode='';
  /* ordinateur : un mur de photos courbe, trois rangées droites derrière le téléphone ; téléphone : une couronne de photos sous l'iPhone */
  const faire=()=>{const m=innerWidth<1000?'t':'o';if(m===mode)return;mode=m;const rows=m==='t'?1:3,cols=m==='t'?10:18,step=360/cols;let h='',k=0;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const n=(c*(rows>1?3:1)+r*4)%10+1,nn=String(n).padStart(2,'0');
      h+='<button class="chk" type="button" data-n="'+(n-1)+'" data-th="'+c*step+'" data-r="'+r+'" aria-label="Photo '+n+'/10" tabindex="'+(k<10?0:-1)+'"><img src="img/g'+nn+(m==='t'?'-m':'-s')+'.webp" alt="" loading="lazy" decoding="async" draggable="false"></button>';k++}
    w.innerHTML=h;CH.cards=[...w.children].map(el=>({el,th:+el.dataset.th,r:+el.dataset.r}))};
  faire();
  st.addEventListener('pointerdown',e=>{CH.drag={x:e.clientX,y:e.clientY,t:performance.now(),touch:e.pointerType!=='mouse',axis:null};CH.moved=0});
  addEventListener('pointermove',e=>{const d=CH.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(d.touch&&!d.axis){if(Math.abs(dx)+Math.abs(dy)<6)return;d.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'}
    if(d.touch&&d.axis==='y'){CH.drag=null;return}
    if(Math.abs(dx)+Math.abs(dy)>4)CH.moved=1;
    const now=performance.now(),dt=Math.max(8,now-d.t);CH.yaw-=dx*.11;CH.vy=-dx*.11/dt*16;d.x=e.clientX;d.t=now},{passive:true});
  addEventListener('pointerup',()=>{CH.drag=null});addEventListener('pointercancel',()=>{CH.drag=null});
  w.addEventListener('click',e=>{const b=e.target.closest('.chk');if(!b)return;if(CH.moved){e.preventDefault();return}
    const g=document.querySelector('#gal .gt[data-n="'+b.dataset.n+'"]:not([aria-hidden])')||document.querySelector('#gal .gt[data-n="'+b.dataset.n+'"]');if(g)g.click()});
  new IntersectionObserver(es=>{CH.on=es[0].isIntersecting;if(CH.on){CH.last=0;requestAnimationFrame(chLoop)}},{rootMargin:'100px'}).observe(st);
  addEventListener('resize',()=>{faire();chLoop(performance.now(),true)})}
function chLoop(now,once){if(!CH.on&&!once)return;const dt=CH.last?Math.min(.05,(now-CH.last)/1000):.016;CH.last=now;
  const sph=$('chc'),W=sph.clientWidth,H=sph.clientHeight,mob=innerWidth<1000;
  if(!CH.drag){CH.yaw+=CH.vy+(RM?0:dt*(mob?4:1.6));CH.vy*=.93}
  let R,P,cw,y0=0;
  if(mob){cw=Math.min(W*.56,H*.94*1.5);R=cw*1.66;P=W*2.4}
  else{R=W*.9;P=R*1.3;const m=P/(P+R),g=14;y0=(H/1.24-2*g)/3/m+g/m;cw=(y0-g/m)*1.5}
  if(CH.P!==P){CH.P=P;sph.style.perspective=P+'px'}if(CH.cw!==cw){CH.cw=cw;sph.style.setProperty('--cw',cw.toFixed(1)+'px')}
  for(const c of CH.cards){const a=((c.th+(mob?-1.5:1)*CH.yaw)%360+540)%360-180,lim=mob?88:66;
    if(Math.abs(a)>lim){if(c.vis!==0){c.el.style.visibility='hidden';c.vis=0}continue}
    if(c.vis!==1){c.el.style.visibility='visible';c.vis=1}
    if(mob){const k=Math.cos(a*Math.PI/180);c.el.style.transform='translateZ('+(-R).toFixed(0)+'px) rotateY('+a.toFixed(2)+'deg) translateZ('+R.toFixed(0)+'px)';c.el.firstChild.style.opacity=(.25+.75*Math.pow(Math.max(0,k),1.6)).toFixed(3);c.el.style.zIndex=Math.round(k*100)}
    else c.el.style.transform='translateY('+((c.r-1)*y0).toFixed(1)+'px) rotateY('+(-a).toFixed(2)+'deg) translateZ('+(-R).toFixed(0)+'px)'}
  if(!once)requestAnimationFrame(chLoop)}
function chUpd(){}


/* ---------------- le film dans un iPhone, comme dans la galerie Photos ---------------- */
function initPhone(){const v=$('vpub'),f=$('vfr'),pp=$('vpp'),st=$('vstrip'),ph=$('vph'),cur=$('vcur'),dur=$('vdur');if(!v||!st)return;
  const fmt=x=>{x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
  const D=()=>isFinite(v.duration)&&v.duration>0?v.duration:80;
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
    sh.innerHTML='<div class="sh-hd"><img src="img/pub-poster.jpg?v=21" alt=""><div><b>'+T('v_sfilm')+'</b><small>'+host+'</small></div><button type="button" class="sh-x" aria-label="'+T('v_close')+'"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>'+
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
    roll(s,3);if(window.savInk)savInk(v);f.style.setProperty('--r',(v>0?3.3+v/100*82.3:0).toFixed(2)+'%');ink.style.setProperty('--w',Math.max(3.5,v)+'%')};
  new MutationObserver(upd).observe(pr,{attributes:true,attributeFilter:['style']});if(pc)new MutationObserver(upd).observe(pc,{childList:true,characterData:true,subtree:true});
  let tick=null;
  new IntersectionObserver(es=>{es.forEach(e=>{f.classList.toggle('on',e.isIntersecting);if(sm)sm.classList.toggle('on',e.isIntersecting);
    if(e.isIntersecting){if(!shown){shown=true;last=-1;setTimeout(upd,250)}
      if(!tick&&!RM)tick=setInterval(()=>{if(cur)roll(cur,1)},7000)}
    else if(tick){clearInterval(tick);tick=null}})},{threshold:.3}).observe(f);
  upd()}


/* ---------------- parchemin : lettres peintes en noir (de haut à droite vers le bas à gauche) + passage doré lettre par lettre ---------------- */
const SAVT=[12,18,23,29,34,39,44,54,59,64,69,74,84,89,95,100,89,111,116,122,127,132,115,132,133,144,149,154,160,165,171,163,170,180,183,190,192,197,202,194,198,202,210,216,221,227,232,222,234,256,260,265,270,278,283,289,294,286,303,308,319,325,331,342,348,359,365,372,383,389,394,396,405,410,415,420,405,430,436,441,452,458,464,469,475,475,499,504,509,514,523,528,534,539,546,558,564,569,576,586,591,597,605,615,620,631,636,641,647,652,657,668,674,679,686,697,702,708,714,719,720,743,748,754,759,747,769,775,781,791,796,801,806,812,817,828,834,840,845,857,862,867,878,883,889,894,900,905,916,921,926,931,934,941,947,952,957,963,988,994,994,995,1003,1014,1020,1025,1031,1036,1048,1053,1058,1063,1068,1079,1084,1090,1095,1101,1106,1087,1117,1122,1127,1132,1137,1142,1147,1158,1163,1168,1173,1178,1183,1194,1201,1207,1195,1209,1231,1237,1243,1249,1260,1261,1266,1280,1294,1299,1304,1300,1313,1318,1323,1333,1338,1344,1348,1352,1359,1370,1370,1375,1381,1387,1387,1387,1394,1405,1409,1418,1418,1422,1426,1427,1433,1438,1444,1433,1436,1444,1450,1451,1474,1480,1487,1481,1493,1499,1505,1510,1520,1525,1530,1536,1546,1551,1556,1561,1574,1579,1585,1590,1596,1601,1574,1613,1619,1625,1631,1636,1632,1648,1652,1656,1668,1674,1680,1686,1692,1718,1724,1729,1735,1741,1749,1755,1760,1779,1790,1795,1800,1809,1813,1818,1810,1828,1834,1839,1844,1849,1854,1831,1865,1870,1876,1881,1887,1899,1906,1915,1921,1926,1931,1936,1928,1961,1966,1971,1976,1978,1985,1991,1997,2003,2015,2021,2027,2038,2043,2049,2054,2063,2069,2080,2085,2091,2096,2101,2112,2117,2116,2124,2129,2134,2139,2149,2154,2160,2166,2173,2179,2206,2213,2207,2222,2227,2232,2237,2246,2251,2256,2262,2251,2272,2278,2283,2289,2300,2306,2311,2316,2327,2332,2337,2342,2354,2359,2363,2368,2373,2383,2389,2395,2401,2406,2412,2418,2424,2449,2456,2467,2472,2477,2483,2493,2499,2505,2514,2515,2521,2533,2538,2544,2549,2554,2559,2565,2575,2581,2587,2598,2625,2630,2630,2636,2646,2652,2657,2662,2668,2693,2691,2697,2701,2705,2707,2711,2717,2723,2724,2734,2740,2746,2752,2755,2762,2767,2773,2778,2784,2790,2795,2808,2813,2819,2825,2831,2836,2842,2848,2853,2859,2862,2863,2867,2872,2877,2882,2892,2898,2903,2910,2937,2943,2945,2952,2957,2963,2968,2973,2979,2988,2994,2999,3005,3006,3016,3022,3027,3032,3037,3043,3054,3059,3063,3068,3073,3084,3090,3091,3096,3106,3111,3116,3122,3129,3138,3142,3147,3153,3181,3186,3191,3196,3201,3210,3215,3222,3234,3241,3250,3254,3259,3265,3270,3261,3266,3271,3276,3281,3291,3298,3305,3315,3320,3326,3331,3337,3347,3349,3353,3358,3363,3368,3372,3374,3384,3392,3397,3424,3429,3435,3440,3445,3451,3435,3445,3460,3465,3470,3479,3485,3490,3496,3488,3490,3520,3530,3536,3542,3547,3559,3564,3570,3575,3575,3586,3590,3595,3602,3608,3614,3619,3625,3608,3634,3639,3644,3636,3668,3674,3680,3685,3695,3700,3705,3710,3713,3721,3728,3734,3741,3746,3912,3917,3922,3927,3932,3937,3939,3947,3953,3958,3963,3954,3973,3978,3982,3991,3997,4002,4007,4012,4023,4027,4032,4037,4043,4048,4060,4065,4070,4067,4080,4085,4091,4093,4101,4103,4107,4113,4119,4125,4130,4156,4160,4172,4176,4181,4187,4183,4197,4203,4207,4218,4223,4228,4233,4238,4243,4254,4259,4264,4270,4281,4285,4287,4293,4298,4304,4314,4320,4326,4331,4343,4348,4353,4357,4358,4362,4368,4373,4399,4401,4405,4410,4407,4417,4421,4422,4427,4432,4438,4443,4432,4454,4454,4457,4464,4472,4480,4479,4488,4488,4501,4506,4511,4516,4527,4532,4538,4543,4527,4545,4554,4559,4564,4569,4574,4575,4580,4585,4596,4602,4608,4594,4602,4614,4643,4648,4647,4653,4665,4672,4684,4692,4699,4703,4708,4719,4723,4728,4733,4721,4740,4747,4753,4763,4769,4780,4785,4790,4795,4800,4806,4805,4817,4822,4827,4830,4838,4842,4847,4852,4854,4857,4862,4875,4886,4888,4892,4896,4903,4915,4921,4926,4931,4936,4932,4947,4951,4956,4965,4971,4976,4981,4987,4992,5002,5007,5012,5017,5022,5034,5039,5045,5055,5060,5064,5070,5075,5080,5090,5095,5100,5105,5129,5131,5136,5141,5146,5151,5156,5161,5141,5161,5162,5172,5177,5182,5187,5193,5202,5207,5212,5217,5222,5227,5237,5242,5246,5247,5256,5262,5268,5274,5281,5280,5291,5296,5300,5308,5314,5317,5327,5333,5338,5344,5328,5350,5353,5376,5382,5388,5394,5400,5411,5416,5416,5421,5426,5431,5441,5446,5451,5456,5462,5472,5477,5472,5488,5493,5498,5504,5509,5514,5491,5525,5531,5537,5548,5553,5558,5563,5568,5573,5563,5583,5585,5589,5592,5594,5618,5618,5623,5629,5628,5636,5647,5654,5660,5666,5662,5678,5684,5690,5701,5706,5712,5718,5730,5735,5740,5746,5751,5762,5767,5772,5783,5789,5794,5806,5812,5824,5830,5836,5824,5862,5867,5872,5878,5884,5888,5899,5905,5911,5916,5922,5927,5904,5938,5943,5948,5953,5958,5963,5974,5979,5984,5989,6001,6006,6012,6022,6027,6033,6039,6044,6055,6057,6060,6064,6068,6074,6080,6077,6082,6105,6111,6116,6121,6127,6132,6110,6115,6134,6143,6148,6151,6154,6159,6163,6156,6168,6171,6302,6308,6314,6320,6325,6343,6349,6354,6360,6365,6375,6380,6386,6394,6399,6405,6410,6416,6407,6425,6429,6434,6439,6448,6453,6459,6464,6469,6468,6480,6485,6489,6500,6503,6507,6517,6522,6527,6533,6539,6546,6553,6564,6569,6593,6598,6602,6607,6597,6600,6613,6618,6622,6627,6632,6638,6650,6658,6664,6666,6676,6683,6695,6700,6705,6711,6702,6716,6721,6726,6736,6741,6747,6741,6757,6763,6776,6783,6783,6787,6791,6796,6806,6813,6836,6838,6842,6846,6840,6847,6852,6858,6863,6852,6855,6873,6879,6886,6895,6901,6906,6915,6921,6927,6931,6933,6939,6948,6952,6957,6962,6967,6977,6983,6977,6987,6991,7002,7007,7012,7019,7027,7031,7036,7040,7044,7052,7057,7081,7086,7092,7097,7103,7109,7113,7124,7130,7136,7142,7145,7152,7156,7163,7196,7202,7208,7213,7219,7225,7236,7241,7246,7253,7256,7262,7268,7265,7280,7284,7286,7291,7296,7290,7302,7324,7331,7334,7447,7453,7460,7465,7471,7483,7489,7495,7501,7482,7511,7516,7522,7528,7529,7535,7540,7545,7567,7568,7574,7579,7585,7591,7597,7577,7585,7594,7607,7607,7612,7616,7625,7630,7636,7641,7653,7659,7664,7670,7683,7687,7691,7693,7702,7707,7712,7718,7706,7729,7734,7740,7746,7748,7758,7765,7771,7779,7785,7790,7812,7817,7820,7823,7827,7838,7842,7845,7849,7856,7867,7872,7876,7887,7894,7906,7913,7917,7923,7930,7936,7946,7951,7956,7963,7975,7977,7980,7984,7990,7995,8000,8005,8015,8020,8027,8024,8033,8056,8063,8071,8078,8082,8092,8097,8102,8107,8112,8117,8122,8127,8138,8143,8148,8153,8138,8163,8169,8173,8176,8178,8184,8189,8195,8208,8209,8215,8221,8232,8238,8243,8249,8260,8266,8271,8276,8274,8279,8300,8301,8306,8308,8318,8322,8323,8327,8332,8336,8333,8340,8344,8366,8373,8379,8382,8385,8390,8401,8408,8416,8422,8431,8436,8441,8439,8450,8455,8461,8466,8476,8480,8485,8491,8496,8501,8511,8516,8520,8516,8523,8544,8549,8554,8560,8564,8570,8579,8584,8590,8595,8601,8611,8616,8621,8626,8633,8645,8651,8657,8662,8667,8672,8677,8688,8695,8700,8705,8715,8720,8726,8733,8744,8745,8749,8754,8760,8765,8788,8793,8799,8788,8809,8814,8807,8822,8834,8839,8845,8850,8856,8858,8866,8866,8869,8874,8880,8885,8891,8897,8900,8908,8914,8915,8925,8928,8933,8939,8944,8949,8955,8967,8971,8968,8977,8989,8986,8993,8994,8998,8996,9003,9008,9031,9036,9036,9041,9047,9053,9054,9055,9057,9059,9061,9071,9074,9078,9084,9089,9088,9093,9097,9105,9111,9116,9128,9134,9140,9145,9163,9168,9180,9185,9190,9196,9178,9198,9207,9210,9212,9217,9223,9225,9235,9241,9247,9252,9255,9275,9274,9277,9281,9279,9283,9286,9285,9296,9303,9314,9319,9321,9326,9330,9341,9347,9353,9364,9369,9374,9379,9385,9389,9393,9398,9407,9413,9425,9430,9435,9440,9445,9453,9455,9461,9467,9479,9481,9485,9485,9491,9496,9494,9519,9523,9529,9528,9534,9539,9541,9551,9548,9554,9558,9558,9564,9566,9575,9582,9580,9588,9593,9594,9603,9607,9606,9613,9624,9630,9635,9634,9640,9646,9651,9663,9662,9668,9675,9676,9681,9683,9693,9693,9698,9697,9699,9704,9709,9714,9715,9724,9723,9729,9733,9738,9740,9763,9764,9766,9770,9775,9782,9786,9791,9791,9795,9807,9813,9817,9817,9821,9826,9831,9843,9841,9848,9848,9852,9857,9868,9875,9887,9893,9900,9905,9912,9919,9922,9927,9930,9936,9941,9943,9948,9953,9957,9966,9971,9976,9978,9981,9982,9985,9999];
const SAVLT=[649,82,12,18,637,87,11,15,626,87,11,15,616,87,11,15,605,87,11,15,594,87,11,15,583,87,11,15,565,80,11,22,554,80,11,22,544,80,11,22,533,80,11,22,523,80,11,22,502,86,11,25,491,86,11,25,480,86,11,25,469,86,11,25,496,63,2,3,446,89,11,16,435,89,11,16,424,89,11,16,413,89,11,16,402,89,11,16,442,57,3,3,406,53,6,4,404,75,3,3,379,78,12,31,368,78,12,31,356,78,12,31,345,78,12,31,334,78,12,31,323,78,12,31,344,97,3,3,328,53,3,3,302,89,14,13,301,97,3,4,287,40,4,2,280,89,11,15,269,89,11,15,259,89,11,15,278,48,4,4,271,59,4,3,261,60,6,3,242,86,12,19,231,86,12,19,219,86,12,19,208,86,12,19,197,86,12,19,221,81,4,5,195,78,5,6,651,111,10,14,642,111,10,14,632,111,10,14,622,111,10,14,604,106,11,21,594,106,11,21,583,106,11,21,572,106,11,21,590,118,5,6,552,112,11,13,542,112,11,13,519,106,13,20,506,106,13,20,494,106,13,20,472,112,13,16,460,112,13,16,436,110,13,19,424,110,13,19,411,110,13,19,388,112,12,17,376,104,12,21,365,104,12,21,366,104,3,4,344,113,11,15,334,113,11,15,323,113,11,15,313,113,11,15,346,102,4,3,291,112,12,15,280,112,12,15,268,112,12,15,245,110,12,16,233,110,12,16,222,110,12,16,210,110,12,16,198,110,12,16,203,118,3,5,652,129,11,21,642,129,11,21,631,129,11,21,621,129,11,21,602,130,12,28,591,130,12,28,580,130,12,28,568,130,12,28,554,137,13,14,530,128,12,26,518,128,12,26,506,128,12,26,493,137,13,17,473,137,10,14,463,137,10,14,449,131,13,18,432,138,15,12,412,137,11,14,402,130,10,15,380,133,11,18,369,133,11,18,358,133,11,18,348,133,11,18,337,133,11,18,326,133,11,18,303,131,12,19,291,131,12,19,280,131,12,19,265,137,13,15,244,134,12,19,233,134,12,19,221,134,12,19,210,134,12,19,198,134,12,19,200,147,3,3,651,160,11,17,640,160,11,17,630,160,11,17,619,160,11,17,646,166,3,5,598,159,13,17,585,159,13,17,573,159,13,17,553,160,11,17,542,160,11,17,532,160,11,17,521,160,11,17,510,160,11,17,499,160,11,17,476,160,12,23,464,160,12,23,452,160,12,23,440,160,12,23,418,160,11,16,407,160,11,16,397,160,11,16,374,157,12,22,362,157,12,22,351,157,12,22,340,157,12,22,328,157,12,22,317,157,12,22,296,160,11,15,285,160,11,15,274,160,11,15,264,160,11,15,263,152,3,5,243,157,11,18,232,157,11,18,221,157,11,18,210,157,11,18,199,157,11,18,650,182,11,13,637,181,11,11,635,191,13,7,640,199,2,3,617,180,13,17,595,179,12,21,583,179,12,21,572,179,12,21,560,179,12,21,549,179,12,21,527,182,11,20,516,182,11,20,506,182,11,20,495,182,11,20,485,182,11,20,462,184,12,22,450,184,12,22,439,184,12,22,428,184,12,22,416,184,12,22,405,184,12,22,448,194,4,5,385,182,11,21,374,182,11,21,364,182,11,21,354,182,11,21,344,182,11,21,333,182,11,21,323,182,11,21,300,183,11,19,289,183,11,19,279,183,11,19,269,183,11,19,258,183,11,19,248,183,11,19,223,186,13,20,211,186,13,20,198,186,13,20,226,181,4,5,199,180,3,5,651,204,13,18,638,204,13,18,626,204,13,18,614,204,13,18,591,227,13,7,592,232,7,7,580,229,10,1,553,235,6,7,521,229,12,11,510,229,11,7,500,229,11,7,512,237,3,2,482,229,10,12,472,229,10,12,461,230,10,10,442,229,8,10,432,230,10,10,416,230,14,13,415,235,3,4,402,230,11,5,386,231,14,10,366,230,9,5,366,236,9,5,354,230,12,9,342,230,12,9,331,229,9,5,331,236,9,5,334,223,2,3,313,230,16,7,294,230,10,12,287,227,6,18,267,237,10,4,269,231,7,5,258,231,9,10,253,224,3,3,248,230,8,10,235,230,12,13,224,230,12,13,212,230,12,13,239,236,2,3,234,236,2,3,217,238,3,2,201,223,10,15,202,237,4,4,651,244,13,16,639,244,13,16,626,244,13,16,642,259,5,2,613,247,11,14,601,250,11,12,590,246,10,16,579,247,10,17,558,246,11,36,548,246,11,36,537,246,11,36,526,246,11,36,505,246,11,18,495,246,11,18,484,246,11,18,473,252,11,12,447,248,12,17,436,248,12,17,424,248,12,17,413,248,12,17,402,248,12,17,391,248,12,17,448,259,10,5,366,252,11,12,355,252,11,12,342,250,12,14,330,250,12,14,318,250,12,14,331,259,3,3,296,252,10,12,290,253,4,6,278,252,11,12,253,251,13,13,240,251,13,13,228,251,13,13,216,251,13,13,204,251,11,13,652,270,12,19,640,270,12,19,629,270,12,19,617,270,12,19,606,270,12,19,588,270,12,18,576,270,12,18,565,270,12,18,526,274,11,13,506,275,11,12,495,275,11,12,485,275,11,12,466,275,10,13,457,275,10,13,447,275,10,13,466,282,4,6,425,266,11,22,415,266,11,22,404,266,11,22,393,266,11,22,383,266,11,22,372,266,11,22,423,282,3,3,350,267,12,19,339,267,12,19,327,267,12,19,316,267,12,19,305,267,12,19,279,275,13,14,264,266,16,16,246,269,11,18,235,269,11,18,225,269,11,18,214,269,11,18,203,269,11,18,224,283,3,4,654,293,10,17,644,293,10,17,635,293,10,17,625,293,10,17,624,290,3,5,605,297,11,12,592,293,13,21,580,293,13,21,567,293,13,21,543,298,13,12,531,298,13,12,518,298,13,12,496,296,11,17,485,296,11,17,474,296,11,17,464,296,11,17,445,295,11,16,429,299,16,11,409,294,11,16,398,294,11,16,388,294,11,16,377,294,11,16,366,294,11,16,344,298,12,12,332,298,12,12,338,310,5,2,320,298,11,12,309,298,11,12,298,298,11,12,288,298,11,12,268,291,10,17,258,291,10,17,244,298,13,15,231,298,13,15,216,294,13,14,204,294,13,14,650,312,14,20,637,312,14,20,654,328,3,4,619,316,10,18,609,316,10,18,599,316,10,18,589,316,10,18,570,315,11,20,560,315,11,20,549,315,11,20,538,315,11,20,563,315,3,5,516,319,12,15,504,319,12,15,493,319,12,15,481,319,12,15,458,315,11,19,447,315,11,19,436,315,11,19,425,315,11,19,405,322,9,9,394,320,11,12,383,320,11,12,372,322,10,10,349,321,11,13,339,321,11,13,328,321,11,13,318,321,11,13,308,321,11,13,287,322,11,10,275,321,12,13,263,321,12,13,251,321,12,13,239,321,12,15,227,321,12,15,215,321,12,15,203,321,12,15,654,344,10,11,637,343,16,13,618,340,11,15,607,340,11,15,597,340,11,15,581,335,15,20,562,343,13,14,550,343,13,14,537,343,13,14,520,344,11,11,523,356,3,4,503,337,16,15,481,343,11,13,470,343,11,13,459,343,11,13,449,343,11,13,438,343,11,13,427,343,11,13,416,343,11,13,395,345,10,11,381,340,13,16,368,340,13,16,345,336,14,17,292,345,9,8,281,345,10,11,284,340,4,4,268,345,12,14,248,340,11,15,237,340,11,15,226,340,11,15,215,340,11,15,205,342,9,13,655,368,9,4,662,374,2,3,646,368,10,11,640,368,5,4,630,366,8,17,629,375,3,3,616,363,13,17,603,363,13,17,591,363,13,17,594,363,3,3,570,368,10,11,557,360,13,19,544,360,13,19,532,360,13,19,531,374,3,4,512,366,10,13,502,366,10,13,489,361,12,19,478,361,12,19,466,361,12,19,455,361,12,19,443,361,12,19,417,368,11,11,406,368,11,11,395,368,11,11,382,364,12,16,370,364,12,16,358,364,12,16,346,364,12,16,335,344,12,35,323,344,12,35,312,344,12,35,307,368,10,11,307,374,3,4,296,363,10,17,286,363,10,17,276,363,10,17,266,363,10,17,245,368,11,14,232,367,12,12,221,367,12,12,205,363,14,19,653,387,11,16,642,387,11,16,640,381,4,5,623,390,11,13,612,390,11,13,601,388,11,16,590,388,11,16,579,388,11,16,568,388,11,16,548,390,11,12,536,390,10,12,526,390,10,12,514,390,11,13,515,384,3,3,491,385,12,17,479,385,12,17,468,385,12,17,462,398,5,4,445,383,16,18,434,390,12,13,413,386,10,18,404,386,10,18,394,386,10,18,384,391,9,12,375,391,9,12,351,387,13,16,338,387,13,16,341,384,3,3,326,385,10,19,306,391,10,11,296,391,10,11,285,391,10,12,271,391,13,12,258,391,13,12,243,391,6,10,234,388,7,13,221,388,11,19,210,388,11,19,655,414,11,13,644,414,11,13,634,414,11,13,624,413,10,11,613,410,10,19,594,409,10,17,584,409,10,17,567,413,16,13,544,415,11,10,528,410,15,18,516,414,3,5,502,405,12,19,492,410,12,17,480,410,12,17,469,410,12,17,489,414,10,39,479,414,10,39,469,414,10,39,459,414,10,39,449,414,10,39,425,411,13,15,412,411,13,15,399,414,11,11,377,408,11,18,366,408,11,18,356,408,11,18,345,408,11,18,332,412,12,15,312,414,9,11,311,420,3,6,300,410,10,16,290,410,10,16,280,410,10,16,270,410,10,16,260,410,10,16,261,421,2,6,233,414,16,12,220,407,12,19,208,407,12,19,656,439,10,12,646,439,10,12,633,430,11,20,622,430,11,20,611,430,11,20,600,430,11,20,637,451,3,3,614,446,6,4,581,429,10,24,571,429,10,24,561,429,10,24,541,438,11,15,530,438,11,15,519,438,11,15,508,438,11,15,528,444,4,5,523,445,3,4,462,446,4,4,436,435,12,17,424,435,12,17,413,435,12,17,401,435,12,17,378,438,12,16,366,438,12,16,355,429,9,21,346,429,9,21,347,445,5,6,322,439,12,14,314,430,10,20,304,430,10,20,287,438,13,14,276,438,12,13,264,438,12,13,253,438,12,13,242,438,12,13,280,433,4,5,223,439,10,15,214,439,10,15,204,439,10,15,222,447,4,3,654,463,12,11,642,460,11,14,630,456,11,17,620,456,11,17,600,462,9,9,589,458,11,17,578,458,11,17,568,458,11,17,567,455,3,3,545,462,11,12,530,453,14,21,517,453,14,21,506,462,10,12,494,462,11,12,656,488,10,12,648,488,6,11,635,484,11,17,624,484,11,17,614,484,11,17,603,484,11,17,604,493,2,3,582,486,11,11,572,486,11,11,561,486,11,11,550,486,11,11,572,482,3,3,530,478,10,21,521,478,10,21,511,478,10,21,491,481,11,17,481,481,11,17,470,481,11,17,460,481,11,17,449,481,11,17,423,484,16,14,421,477,4,5,408,486,12,14,397,486,12,14,386,486,12,14,374,486,12,14,350,486,10,16,340,486,10,16,330,486,10,16,339,482,4,3,310,487,10,11,298,487,11,11,287,487,11,11,286,494,3,5,266,488,11,9,265,493,3,4,253,486,12,13,241,486,12,13,228,481,12,18,217,487,11,10,206,487,11,10,656,511,9,11,644,506,14,17,624,509,9,13,615,509,9,13,602,501,12,20,590,501,12,20,603,516,4,6,570,510,10,10,560,507,10,15,550,507,10,15,528,503,11,19,517,503,11,19,507,503,11,19,497,503,11,19,486,503,11,19,476,503,11,19,454,506,12,15,442,506,12,15,431,506,12,15,420,506,12,15,396,510,12,12,394,522,3,3,384,507,12,19,373,507,12,19,362,507,12,19,350,507,12,19,329,510,10,12,317,505,12,22,305,505,12,22,294,505,12,22,271,511,9,10,260,506,10,17,250,506,10,17,243,511,6,9,243,522,4,2,230,511,11,9,220,510,11,13,209,510,11,13,657,535,9,10,656,544,4,3,644,512,11,33,634,512,11,33,643,543,3,3,620,530,9,18,612,530,9,18,609,535,10,4,600,534,12,13,588,534,12,13,576,534,12,13,565,534,12,13,592,544,3,2,546,534,5,5,547,542,4,3,539,534,6,5,521,533,16,13,506,533,13,12,487,532,15,13,495,547,5,3,471,524,14,14,478,541,3,3,447,531,11,20,436,531,11,20,426,531,11,20,416,531,11,20,394,534,12,13,382,534,12,13,370,534,12,13,359,534,12,13,396,540,3,4,359,542,3,5,337,530,10,16,328,530,10,16,318,530,10,16,308,530,10,16,296,535,10,11,299,546,3,3,284,534,11,13,273,534,11,13,251,534,13,12,238,534,13,12,226,534,13,12,257,541,6,4,243,528,2,3,213,531,11,15,657,559,10,11,647,559,10,11,651,565,4,5,635,559,11,12,608,559,16,11,597,557,10,20,569,554,15,14,553,555,15,15,543,556,10,13,533,556,10,13,524,556,10,13,501,550,10,18,492,550,10,18,482,550,10,18,472,550,10,18,500,563,3,5,456,557,11,12,442,553,13,16,430,553,13,16,409,556,10,12,395,557,13,12,374,552,11,18,364,552,11,18,354,552,11,18,343,552,11,18,332,552,11,18,322,552,11,18,326,553,3,4,299,556,11,13,288,556,11,13,277,556,11,13,276,564,3,4,255,558,11,11,248,558,7,9,237,552,10,18,227,552,10,18,226,565,3,3,216,555,9,15,207,555,9,15,183,550,3,2,659,583,8,10,658,590,3,3,648,582,10,11,638,582,10,11,622,582,14,11,598,582,11,12,587,577,11,18,576,577,11,18,566,577,11,18,555,577,11,18,568,588,3,3,534,580,10,15,524,580,10,15,515,580,10,15,495,574,11,21,484,574,11,21,473,574,11,21,462,574,11,21,451,574,11,21,440,574,11,21,420,571,11,22,409,571,11,22,399,571,11,22,388,571,11,22,378,571,11,22,354,578,12,14,342,578,12,14,330,578,12,14,311,580,10,13,301,580,10,13,292,580,10,13,280,577,11,15,270,577,11,15,259,577,11,15,239,579,11,14,228,579,11,14,218,579,11,14,207,579,11,14,663,611,4,5,656,606,10,9,646,604,11,16,636,604,11,16,626,604,11,16,615,604,11,16,605,604,11,16,595,604,11,16,639,596,2,3,598,595,4,5,596,610,3,10,572,603,10,11,561,599,11,18,550,599,11,18,540,599,11,18,529,599,11,18,512,603,7,8,501,601,11,16,490,601,11,16,480,601,11,16,469,601,11,16,459,601,11,16,439,603,10,11,430,602,9,10,421,602,9,10,420,609,4,5,398,599,13,15,385,599,13,15,373,599,13,15,362,602,10,11,346,594,15,16,353,611,3,2,327,603,11,11,318,594,10,19,308,594,10,19,292,603,11,13,277,600,15,19,278,610,2,3,253,595,13,19,240,595,13,19,228,595,13,19,216,595,13,19,254,609,4,5,205,603,10,12,201,597,6,5,654,628,13,13,641,628,13,13,628,625,12,17,616,625,12,17,604,625,12,17,582,626,10,10,573,626,10,10,576,616,3,3,561,626,11,10,552,626,10,11,542,626,10,11,520,621,11,16,510,621,11,16,499,621,11,16,489,621,11,16,477,620,11,16,456,624,10,11,446,624,10,11,461,619,3,5,424,624,11,13,413,624,11,13,402,624,11,13,391,624,11,13,380,624,11,13,369,624,11,13,421,620,3,3,346,619,12,20,334,619,12,20,322,619,12,20,300,618,11,23,290,618,11,23,280,618,11,23,269,618,11,23,259,618,11,23,249,618,11,23,273,632,3,3,226,624,13,12,227,620,3,2,215,625,11,9,213,630,5,4,206,624,8,10,659,649,9,6,658,655,10,7,650,649,7,5,633,649,16,12,641,645,3,3,620,648,10,14,596,640,13,21,583,640,13,21,571,647,13,12,558,647,13,12,570,655,3,3,534,647,11,12,522,647,13,12,509,647,13,12,488,647,10,10,475,644,12,14,464,644,12,14,452,644,12,14,428,647,11,11,417,642,12,15,406,642,12,15,394,642,12,15,383,642,12,15,362,646,10,12,352,646,10,12,342,646,10,12,318,647,12,10,306,647,12,10,295,647,12,10,270,647,13,11,258,647,13,11,232,646,13,12,220,646,13,12,207,646,13,12,237,658,3,2,658,668,11,16,648,668,11,16,635,672,13,12,624,671,10,11,614,664,10,20,604,664,10,20,581,670,11,12,569,665,12,16,557,665,12,16,546,665,12,16,534,665,12,16,523,665,12,16,572,677,7,5,502,666,11,17,491,666,11,17,481,666,11,17,471,666,11,17,460,666,11,17,450,666,11,17,428,664,11,20,417,664,11,20,406,664,11,20,396,664,11,20,371,668,12,13,360,668,12,13,348,668,12,13,328,668,11,10,317,668,11,10,305,665,11,15,294,665,11,15,283,665,11,15,261,668,10,13,261,674,3,4,252,666,9,14,243,666,9,14,232,664,13,15,219,664,13,15,207,664,13,15,220,675,2,4,207,676,4,3,659,695,11,11,647,694,11,14,636,694,11,14,626,694,11,14,615,694,11,14,604,694,11,14,652,701,3,4,644,689,2,3,603,688,3,3,582,694,11,11,571,694,11,11,568,699,3,2,559,693,10,12,550,693,10,12,540,693,10,12,558,688,3,4,534,694,4,4,522,693,12,12,252,690,13,11,240,690,13,11,228,690,11,12,218,690,11,12,207,690,11,12,674,725,4,3,659,717,11,11,649,717,9,11,637,715,11,13,626,715,11,13,605,708,11,23,595,708,11,23,584,708,11,23,566,714,11,14,556,714,11,14,544,715,12,13,533,715,12,13,521,715,12,13,544,711,3,2,506,716,5,15,494,704,10,25,485,704,10,25,475,704,10,25,455,715,11,11,444,707,11,24,433,707,11,24,422,707,11,24,411,707,11,24,418,721,4,3,390,711,10,19,380,711,10,19,371,711,10,19,346,708,15,17,347,722,3,3,332,715,14,12,314,715,10,11,304,715,10,11,292,715,11,10,281,715,11,10,266,711,13,16,253,711,13,16,239,715,12,12,218,711,11,15,207,711,11,15,660,735,10,15,650,735,10,15,640,735,10,15,630,735,10,15,654,732,4,6,647,744,5,6,618,739,10,11,609,739,10,11,599,739,10,11,590,738,7,6,579,733,10,17,565,736,12,13,540,731,15,18,523,733,15,16,513,737,9,10,513,743,3,5,487,737,11,11,471,735,16,13,450,736,12,12,438,736,12,12,427,736,12,12,416,736,12,12,438,731,2,3,405,728,10,22,396,728,10,22,386,728,10,22,365,729,11,18,354,733,11,19,343,733,11,19,358,731,3,4,321,729,13,19,308,729,13,19,281,737,15,11,268,737,11,12,272,732,4,4,263,737,5,7,251,737,11,11,241,737,9,10,220,737,11,11,205,737,14,11,661,760,10,14,661,766,3,4,650,760,9,8,641,760,9,8,657,765,2,3,641,766,3,3,627,751,12,19,616,751,12,19,604,751,12,19,631,766,3,6,625,764,3,3,585,759,9,13,570,758,14,11,559,758,10,11,539,758,10,14,528,750,10,22,518,750,10,22,498,755,13,16,485,755,13,16,476,758,9,9,467,758,9,9,460,754,14,41,447,754,14,41,432,758,9,14,423,758,9,14,413,754,11,17,402,754,11,17,392,754,11,17,370,757,12,15,358,757,12,15,375,753,3,3,353,758,6,8,341,758,11,11,320,751,10,18,310,751,10,18,297,758,12,10,282,759,14,11,270,758,6,7,260,758,9,11,251,758,9,11,244,758,6,11,234,756,9,14,217,758,9,11,206,758,10,9,660,780,9,11,648,779,12,12,636,779,12,12,624,779,12,12,613,779,12,12,602,775,10,17,592,775,10,17,570,780,10,15,557,777,13,15,544,777,13,15,532,777,13,15,532,787,2,3,514,776,10,14,504,776,10,14,487,777,16,14,423,778,10,11,409,771,12,20,397,771,12,20,386,771,12,20,374,771,12,20,362,771,12,20,340,776,11,18,330,780,10,12,320,780,10,12,309,774,3,3,297,779,13,13,285,779,13,13,272,779,13,13,284,786,3,5,249,780,10,10,245,785,3,6,237,777,11,13,226,777,11,13,216,777,11,13,233,787,3,5,205,780,9,12,660,802,11,10,644,802,15,11,643,802,3,3,406,799,13,15,393,799,13,15,381,795,12,18,369,795,12,18,358,795,12,18,333,797,13,17,320,797,13,17,308,797,13,17,296,797,13,17,339,811,4,4,276,803,10,12,264,794,12,19,252,794,12,19,244,803,5,4,238,803,10,11,226,803,11,12,216,803,11,12,205,803,11,12,667,817,3,3,660,824,10,11,648,819,12,16,636,819,12,16,624,819,12,16,612,819,12,16,600,819,12,16,645,818,3,3,630,831,2,3,611,832,4,3,581,824,10,10,584,835,3,3,570,814,10,19,561,814,10,19,543,815,11,20,532,815,11,20,521,815,11,20,509,825,12,16,485,824,12,14,473,824,12,14,461,824,12,14,449,824,12,14,424,825,11,11,418,825,5,10,407,824,10,11,406,832,4,3,385,823,11,15,374,823,11,15,363,823,11,15,352,823,11,15,380,819,3,5,329,818,12,23,318,818,12,23,306,818,12,23,294,818,12,23,293,832,3,3,269,825,11,9,254,820,14,16,240,820,14,16,225,815,12,21,214,815,12,21,202,815,12,21,660,845,11,11,649,845,11,11,648,852,3,3,638,842,9,14,629,842,9,14,608,846,9,7,603,846,3,4,595,841,5,8,584,844,10,15,567,845,16,11,547,842,11,15,538,845,10,12,528,845,10,12,504,846,16,13,492,837,11,16,464,843,16,13,454,846,9,10,445,846,9,10,430,837,13,19,418,845,11,12,404,845,13,11,383,846,12,11,377,846,6,4,361,842,15,14,348,845,12,10,326,846,9,10,325,852,3,5,315,841,9,16,306,841,9,16,293,845,10,12,284,845,10,12,274,845,10,12,264,845,10,12,245,846,6,9,230,846,14,11,217,846,14,11,226,837,4,3,207,847,9,15,660,867,10,10,642,864,16,15,626,867,15,10,616,861,9,17,607,861,9,17,587,864,11,36,576,864,11,36,566,864,11,36,556,864,11,36,545,864,11,36,535,864,11,36,524,864,11,36,514,864,11,36,492,861,11,17,482,861,11,17,471,861,11,17,461,861,11,17,495,862,4,4,440,867,11,11,428,865,11,13,422,867,5,8,417,859,4,6,410,867,10,10,396,867,12,11,385,867,12,11,373,867,12,11,344,868,16,10,347,878,5,4,332,868,12,11,320,868,12,11,297,868,12,12,286,868,12,12,274,868,12,12,262,868,12,12,239,865,11,13,228,865,11,13,217,865,11,13,206,865,11,13,215,876,4,4,205,874,3,3,657,882,14,17,662,895,3,4,649,889,8,10,648,896,2,3,624,889,9,11,616,889,9,11,615,896,4,3,604,885,10,14,595,885,10,14,585,885,10,14,596,896,2,3,580,889,4,8,569,887,10,13,523,889,11,10,509,888,13,11,496,888,13,11,495,894,3,5,487,888,7,4,473,884,12,15,450,885,14,14,437,885,11,15,420,883,14,16,408,888,11,18,390,880,10,20,380,880,10,20,371,880,10,20,377,896,2,3,351,888,11,13,340,888,11,13,329,888,11,13,318,888,11,13,297,889,11,10,291,889,6,5,279,889,10,11,264,889,14,11,258,889,6,5,247,886,10,16,224,889,12,12,216,888,9,12,207,888,9,12,218,884,3,3,204,896,3,3,660,910,10,10,650,907,10,13,640,907,10,13,628,901,10,18,618,901,10,18,607,910,9,9,587,901,11,19,576,901,11,19,565,901,11,19,554,907,12,14,542,907,12,14,522,904,11,17,511,904,11,17,500,904,11,17,490,904,11,17,476,909,12,11,451,909,12,12,439,909,12,12,427,906,11,15,416,906,11,15,406,906,11,15,395,906,11,15,385,906,11,15,363,910,10,9,346,904,16,17,341,910,4,8,328,909,12,12,308,909,11,12,298,910,10,12,283,908,14,13,270,906,12,15,248,911,10,10,250,902,4,5,237,909,11,12,226,909,11,12,216,909,11,12,205,909,11,12,659,927,11,13,648,927,11,13,637,927,11,13,660,936,10,7,616,923,12,19,604,923,12,19,625,937,2,4,586,928,16,12,564,930,11,11,553,922,11,19,543,922,11,19,532,922,11,19,519,930,12,11,519,936,2,3,502,935,4,5,501,931,4,3,495,931,4,3,482,925,12,18,470,925,12,18,458,925,12,18,446,925,12,18,434,925,12,18,433,936,3,5,412,924,10,16,401,930,10,9,400,936,6,5,378,930,11,10,373,930,5,7,361,930,10,10,349,924,11,17,339,924,11,17,328,924,11,17,315,931,11,10,292,923,9,17,283,923,9,17,293,938,2,3,272,931,9,11,244,928,15,16,255,924,3,2,241,937,4,4,240,932,3,3,228,932,10,11,234,932,3,2,216,931,11,5,206,931,11,5,661,951,10,10,652,952,7,3,654,958,3,3,639,951,12,12,627,951,12,12,615,951,12,12,618,944,3,3,616,958,3,4,612,957,2,4,604,951,9,5,604,958,3,5,576,951,16,11,577,956,2,3,564,951,11,12,552,951,11,10,545,951,6,4,547,959,4,3,534,950,10,12,529,943,2,4,509,951,10,11,496,938,12,24,485,938,12,24,461,947,13,15,448,947,12,13,437,949,9,12,428,949,9,12,390,950,10,11,378,950,11,9,354,950,11,13,344,950,11,13,333,950,11,13,322,950,11,13,361,951,4,4,322,942,3,5,301,952,8,10,296,943,4,3,288,952,12,10,277,952,12,10,267,952,10,10,265,959,4,2,240,953,14,15,228,944,12,20,217,944,12,20,205,944,12,20,204,958,3,3,661,974,9,10,666,970,3,3,661,980,3,3,650,973,9,4,656,978,3,5,646,964,6,7,639,974,8,4,645,979,2,4,616,966,15,18,603,974,11,11,581,969,10,16,571,974,9,3,567,968,10,16,557,968,10,16,548,968,10,16,524,973,12,10,512,965,11,23,501,965,11,23,478,968,11,16,468,968,11,16,457,968,11,16,447,968,11,16,435,972,11,10,430,972,4,11,418,950,10,29,409,950,10,29,388,970,13,14,375,970,13,14,352,973,11,10,345,973,6,9,332,972,11,11,322,972,11,11,311,972,11,11,298,973,4,4,292,973,9,12,277,969,14,15,266,973,11,9,242,973,9,3,241,979,4,3,229,973,11,10,233,967,3,3,217,966,10,13,205,973,11,3,214,978,2,5,662,994,10,13,652,994,10,13,642,995,8,10,646,988,3,4,630,994,10,11,621,994,10,11,620,1001,3,4,594,995,14,13,605,995,3,3,591,995,5,9,581,987,9,14,585,1002,3,2,567,994,12,11,569,989,2,4,544,994,12,11,532,994,10,3,540,999,2,5,520,994,10,11,508,994,10,3,507,1000,11,5,492,994,3,8,481,986,9,11,485,1000,3,3,468,994,11,11,445,993,9,9,433,993,10,12,423,993,10,12,428,988,3,3,411,991,12,13,399,991,12,13,388,991,12,13,362,991,14,12,370,987,4,3,357,992,4,3,343,993,4,4,338,999,9,4,328,990,8,6,328,999,2,6,304,993,9,4,303,1000,10,3,293,993,9,3,298,997,4,4,293,987,4,4,281,993,10,3,271,993,8,3,259,1000,10,3,258,992,10,7,239,993,10,10,245,993,3,4,232,993,5,6,220,987,10,17,210,993,9,10,209,1000,3,4,660,1017,12,10,662,1025,3,2,659,1010,3,3,646,1012,11,20,636,1012,11,20,622,1017,9,10,614,1017,9,10,606,1017,6,3,607,1023,3,4,595,1016,10,12,570,1017,11,10,556,1016,12,11,553,1017,3,3,553,1029,3,2,542,1016,9,11,531,1016,10,11,520,1015,10,12,497,1016,9,11,504,1016,2,3,487,1015,9,11,489,1027,4,3,478,1008,8,12,467,1016,11,10,443,1015,12,11,428,1015,13,11,406,1014,9,8,390,1011,15,14,378,1013,11,11,367,1013,11,11,351,1013,15,12,338,1012,15,11,337,1006,4,4,328,1008,2,3,315,1015,13,10,304,1014,10,11,295,1014,10,11,291,1014,9,12,280,1006,10,19,271,1006,10,19,261,1006,10,19,243,1011,11,15,232,1011,11,15,222,1011,11,15,221,1007,3,3,213,1011,8,13,214,1020,3,5,205,1014,8,13,178,1014,4,4];
function initSavInk(){const f=document.querySelector('.savi');if(!f)return;const im=f.querySelector('img');
  const N=SAVLT.length/4,IW=851,IH=1203,RMv=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ink=document.createElement('canvas'),gold=document.createElement('canvas');ink.className='savc savci';gold.className='savc savcg';
  f.insertBefore(gold,im.nextSibling);f.insertBefore(ink,gold);
  const mask=new Image();mask.decoding='async';new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();mask.src='img/sefer-encre.webp?v=4'}},{rootMargin:'1400px 0px'}).observe(f);
  let k=1,bm=null,gm=null,painted=0,target=0,anim=null,vis=false,sweep=null,ready=false;
  const tint=(fill)=>{const c=document.createElement('canvas');c.width=ink.width;c.height=ink.height;const x=c.getContext('2d');x.drawImage(mask,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=fill(x,c);x.fillRect(0,0,c.width,c.height);return c};
  const box=i=>{const j=i*4;return[(SAVLT[j]-1)*k,(SAVLT[j+1]-1)*k,(SAVLT[j+2]+2)*k,(SAVLT[j+3]+2)*k]};
  const paint=(a,b)=>{const x=ink.getContext('2d');for(let i=a;i<b;i++){const[bx,by,bw,bh]=box(i);x.drawImage(bm,bx,by,bw,bh,bx,by,bw,bh);x.drawImage(bm,bx,by,bw,bh,bx+.45*k,by,bw,bh)}};
  const size=(force)=>{if(!mask.naturalWidth)return;const r=f.getBoundingClientRect();if(!r.width)return;const d=Math.min(2,devicePixelRatio||1);const w=Math.round(r.width*d),h=Math.round(r.width*IH/IW*d);
    if(ink.width===w&&ready&&!force)return;ink.width=gold.width=w;ink.height=gold.height=h;k=w/IW;
    bm=tint((x,c)=>{const g=x.createLinearGradient(0,0,c.width,c.height);g.addColorStop(0,'#0A0A0A');g.addColorStop(.5,'#141210');g.addColorStop(1,'#0A0A0A');return g});
    gm=tint((x,c)=>{const g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'#F7E9BE');g.addColorStop(.5,'#E6C97E');g.addColorStop(1,'#F7E9BE');return g});ready=true;const p=painted;painted=0;paint(0,p);painted=p};
  /* l'encre avance vers la cible, lettre par lettre */
  const step=()=>{anim=null;if(!ready)return;if(painted>=target){if(painted>target){ink.getContext('2d').clearRect(0,0,ink.width,ink.height);painted=0;paint(0,target);painted=target}return}
    const n=Math.max(2,Math.ceil((target-painted)/38));const b=Math.min(target,painted+n);paint(painted,b);painted=b;anim=requestAnimationFrame(step)};
  window.savInk=v=>{target=Math.round(Math.max(0,Math.min(100,v))/100*N);if(!ready)return;if(RMv){ink.getContext('2d').clearRect(0,0,ink.width,ink.height);painted=0;paint(0,target);painted=target;return}if(!anim)anim=requestAnimationFrame(step)};
  /* la vague : une plume invisible lit le parchemin de droite à gauche, ligne après ligne, à vitesse constante ;
     chaque lettre se soulève doucement, se gorge d'encre noire bordée d'un fil d'or, puis sèche et redevient grise */
  const LIFE=700,DUR=9000,PAUSE=2200,AMP=.2,RISE=.2;let t0=0;
  const eo=x=>1-Math.pow(1-x,3),eio=x=>.5-.5*Math.cos(Math.PI*x);
  const frame=now=>{sweep=null;if(!vis||!ready)return;const g=gold.getContext('2d');g.clearRect(0,0,gold.width,gold.height);
    if(!t0)t0=now;const e=now-t0;
    if(e<DUR+LIFE){for(let i=0;i<N;i++){const u=(e-SAVT[i]*DUR/1e4)/LIFE;if(u<=0||u>=1)continue;
        const ez=u<RISE?eo(u/RISE):1-eio((u-RISE)/(1-RISE));if(ez<=.01)continue;
        const sc=1+AMP*ez,j=i*4,sx=(SAVLT[j]-1)*k,sy=(SAVLT[j+1]-1)*k,sw=(SAVLT[j+2]+2)*k,sh=(SAVLT[j+3]+2)*k,dw=sw*sc,dh=sh*sc,dx=sx+sw/2-dw/2,dy=sy+sh/2-dh/2-ez*1.1*k;
        g.globalAlpha=.16*ez;g.drawImage(bm,sx,sy,sw,sh,dx,dy+1.6*k*ez,dw,dh);
        g.globalAlpha=Math.pow(ez,1.15);g.drawImage(bm,sx,sy,sw,sh,dx,dy,dw,dh)}
      g.globalAlpha=1}
    else if(e>DUR+LIFE+PAUSE){t0=now}
    sweep=requestAnimationFrame(frame)};
  const go=()=>{if(!RMv&&vis&&!sweep)sweep=requestAnimationFrame(frame)};
  new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis){size();go()}})).observe(f);
  addEventListener('resize',()=>{if(vis)size()},{passive:true});
  const onload=()=>{size(true);if(target&&!anim)anim=requestAnimationFrame(step);go()};
  if(mask.complete&&mask.naturalWidth)onload();else{mask.addEventListener('load',onload);mask.addEventListener('error',()=>{setTimeout(()=>{mask.src='img/sefer-encre.webp?v=4&r='+Date.now()},1500)},{once:true})}}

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
  splitManif();buildCols();initSavInk();initSav();initHid();initHold();
  buildCh();initPhone();initPhoneBar();initTilt();/* initScatter() : en pause à la demande de Shai */
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);upd();
  // après un changement de langue, on redécoupe le manifeste
  if(typeof window.setLang==='function'){const _s=window.setLang;window.setLang=function(l){_s.apply(this,arguments);splitManif();upd()}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
