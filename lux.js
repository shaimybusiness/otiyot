/* =====================================================================
   OTIYOT · version LUXE
   Textes, vrais objets 3D, nom qui se compose en lettres. La structure,
   le rouleau, le panier, le certificat et les langues restent ceux du site.
   ===================================================================== */
(function(){
'use strict';
const $=id=>document.getElementById(id),H=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
H.classList.add('lux');

/* ---------------- textes : français, anglais, hébreu ---------------- */
Object.assign(D0,/*TEXTES*/{
h_eb:['Un Sefer Torah pour nos soldats','A Sefer Torah for our soldiers','ספר תורה לחיילינו'],
hero_h:['Ils veillent sur nous.<br>Écrivons pour eux.','They watch over us.<br>Let us write for them.','הם שומרים עלינו.<br>נכתוב למענם.'],
h_p:['Un Sefer Torah écrit à la main, lettre après lettre, en l’honneur de nos soldats. Prenez une lettre. Donnez-lui un nom.','A Sefer Torah written by hand, letter by letter, in honour of our soldiers. Take a letter. Give it a name.','ספר תורה שנכתב ביד, אות אחר אות, לכבוד חיילינו. קחו אות. תנו לה שם.'],
st_a:['Le parchemin','The parchment','הקלף'],
st_at:['Chaque lettre<br>porte toutes les autres.','Every letter<br>carries all the others.','כל אות<br>נושאת את כולן.'],
st_ap:['Qu’une seule lettre manque, et le Sefer Torah n’est pas cachère. Aucune n’est petite. La vôtre non plus.','If a single letter is missing, the Sefer Torah is not kosher. No letter is small. Neither is yours.','אם חסרה אפילו אות אחת, ספר התורה אינו כשר. אין אות קטנה. גם לא שלכם.'],
st_b:['Nos Chayalim','Our Chayalim','חיילינו'],
st_bt:['Leur courage,<br>brodé sur le velours.','Their courage,<br>embroidered on velvet.','האומץ שלהם,<br>רקום על הקטיפה.'],
st_bp:['À la mémoire de ceux qui sont tombés. Pour la force de ceux qui tiennent. Pour l’unité d’Israël.','In memory of those who fell. For the strength of those who stand. For the unity of Israel.','לזכר הנופלים. לחיזוק העומדים על המשמר. לאחדות ישראל.'],
st_c:['Votre lettre','Your letter','האות שלכם'],
of_h:['Choisissez votre part','Choose your share','בחרו את חלקכם'],
mf_t:['Écrire un Sefer Torah est la dernière des 613 mitsvot. Peu d’entre nous peuvent l’accomplir seuls. Ensemble, chacun y a sa place.','Writing a Sefer Torah is the last of the 613 mitzvot. Few of us could fulfil it alone. Together, everyone has a place in it.','כתיבת ספר תורה היא האחרונה בתרי״ג המצוות. מעטים יכולים לקיים אותה לבדם. ביחד, לכל אחד יש בה מקום.'],
p1d:['Au nom d’une personne que vous aimez.','In the name of someone you love.','על שם אדם שאתם אוהבים.'],
p2d:['Une ligne entière, au nom d’une famille.','A whole line, in the name of a family.','שורה שלמה, על שם משפחה.'],
p_cold:['Une colonne entière du Sefer Torah, à votre nom.','A whole column of the Sefer Torah, in your name.','עמוד שלם בספר התורה, על שמכם.'],
gc_p:['Écrivez un prénom. Regardez-le devenir lettres.','Write a first name. Watch it become letters.','כתבו שם. ראו אותו הופך לאותיות.'],
lx_ph:['Un prénom, un nom…','A first name, a name…','שם פרטי, שם משפחה…'],
lx_al:['Prénom à écrire en lettres hébraïques','Name to write in Hebrew letters','שם לכתיבה באותיות'],
lx_b:['Inscrire ce nom','Inscribe this name','לכתוב את השם'],
ab_h:['Un Sefer Torah écrit<br>par tout un peuple','A Sefer Torah written<br>by an entire people','ספר תורה שנכתב<br>על ידי עם שלם'],
c1h:['Un nouveau Sefer Torah','A new Sefer Torah','ספר תורה חדש'],
c1p:['Un sofer l’écrira à la main, sur parchemin, comme on le fait depuis toujours. Nous le finançons ensemble, et il entrera dans l’Arche au nom de tous.','A sofer will write it by hand, on parchment, as it has always been done. We fund it together, and it will enter the Ark in everyone’s name.','סופר סת״ם יכתוב אותו ביד, על קלף, כפי שנעשה מאז ומעולם. אנחנו מממנים אותו יחד, והוא ייכנס לארון הקודש בשם כולנו.'],
c2h:['Pour nos Chayalim','For our Chayalim','לחיילינו'],
c2p:['Il est dédié aux soldats tombés depuis le 7 octobre, pour l’élévation de leur âme. Et à ceux qui, ce soir encore, montent la garde.','It is dedicated to the soldiers who have fallen since October 7, for the elevation of their souls. And to those who, tonight again, stand guard.','הוא מוקדש לחיילים שנפלו מאז השבעה באוקטובר, לעילוי נשמתם. ולאלה שגם הלילה עומדים על המשמר.'],
c3h:['Une lettre pour chacun','A letter for everyone','אות לכל אחד'],
c3p:['Religieux ou non, à Jérusalem ou à l’autre bout du monde : une lettre vous attend, et elle peut porter le nom de votre choix.','Religious or not, in Jerusalem or across the world: a letter is waiting for you, and it can carry the name you choose.','דתיים או לא, בירושלים או בקצה השני של העולם: אות אחת מחכה לכם, והיא יכולה לשאת את השם שתבחרו.'],
ch_p:['Ils ont un prénom, une mère, un rire. Touchez une photo pour les regarder.','They have a name, a mother, a laugh. Tap a photo to see them.','יש להם שם, אמא, צחוק. געו בתמונה כדי להביט בהם.'],
so_p:['Devarim 31, 19 · la dernière mitsva de la Torah, écrite cette fois en leur honneur.','Deuteronomy 31:19 · the last mitzvah of the Torah, written this time in their honour.','דברים ל״א, י״ט · המצווה האחרונה בתורה, והפעם לכבודם.'],
pr_eb:['L’avancement','Progress','ההתקדמות'],
pr_h:['L’encre avance grâce à vous','The ink moves forward, thanks to you','הדיו מתקדמת בזכותכם'],
pr_p2:['Chaque don noircit une lettre de plus sur ce parchemin, jusqu’à la toute dernière.','Every gift inks one more letter on this parchment, up to the very last.','כל תרומה מוסיפה אות של דיו על הקלף, עד האות האחרונה.'],
st_h:['Trois gestes, une mitsva','Three gestures, one mitzvah','שלוש פעולות, מצווה אחת'],
s1p:['Déroulez le Sefer Torah et touchez la lettre qui vous parle. Une seule, ou plusieurs.','Unroll the Sefer Torah and touch the letter that speaks to you. One, or several.','גללו את ספר התורה וגעו באות שמדברת אליכם. אחת, או כמה.'],
s2p:['Donnez-lui un nom : le vôtre, celui d’un enfant, d’un parent disparu, d’un soldat.','Give it a name: yours, a child’s, a departed parent’s, a soldier’s.','תנו לה שם: שלכם, של ילד, של הורה שהלך לעולמו, של חייל.'],
s3p:['Validez votre don. Le nom apparaît sur le rouleau, et votre certificat est prêt à partager.','Confirm your gift. The name appears on the scroll, and your certificate is ready to share.','אשרו את התרומה. השם מופיע בגלילה, והתעודה שלכם מוכנה לשיתוף.'],
sf_h:['Des noms, côte à côte','Names, side by side','שמות, זה לצד זה'],
sf_p:['Des familles qui ne se connaissent pas, réunies dans un même texte.','Families who have never met, brought together in one text.','משפחות שלא מכירות זו את זו, יחד בתוך טקסט אחד.'],
ct_h:['Parlons-en','Let’s talk','בואו נדבר'],
qd_1:['Pour ceux qui sont tombés','For those who fell','לזכר הנופלים'],
qd_2:['Pour ceux qui tiennent','For those who stand guard','לחיזוק העומדים על המשמר'],
qd_3:['Pour ceux qui les attendent','For those who wait for them','למען הממתינים להם בבית'],
qd_b:['Écrire en leur honneur','Write in their honour','לכתוב לכבודם'],
ct_na:['Une question, une dédicace particulière ?\nÉcrivez-nous sur WhatsApp.','A question, a special dedication?\nWrite to us on WhatsApp.','שאלה, הקדשה מיוחדת?\nכתבו לנו בוואטסאפ.'],
wa:['Écrire sur WhatsApp','Write on WhatsApp','לכתוב בוואטסאפ'],
tag:['Une lettre. Un nom. Pour toujours.','One letter. One name. Forever.','אות אחת. שם אחד. לנצח.'],
ft:['Un Sefer Torah écrit par tout un peuple,<br>pour ses soldats.','A Sefer Torah written by an entire people,<br>for its soldiers.','ספר תורה שנכתב על ידי עם שלם,<br>למען חייליו.']
}/*FIN*/);

/* ---------------- la page accueille les objets 3D ---------------- */
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e};
const toile=cls=>{const d=el('div','lxo '+(cls||''));d.setAttribute('aria-hidden','true');const c=document.createElement('canvas');d.appendChild(c);return d};
const POSES=[];const pose=(type,hote,zone,o,cls,avant)=>{if(!hote)return;const d=toile(cls);hote.insertBefore(d,avant===undefined?hote.firstChild:avant);POSES.push([type,d.firstChild,zone||hote,o])};
/* les trois parts : la paracha complète n'est plus proposée */
{const q=$('pmin');if(q)q.closest('.pbig').remove()}
const parts=[...document.querySelectorAll('#lettres.pan>div:not(.pfree)')];
['lettre','ligne','colonne'].forEach((k,i)=>pose(k,parts[i],parts[i],{l:'א'},'lxo-part'));
[['p1d',0],['p2d',1]].forEach(([k,i])=>{const p=parts[i];if(!p||p.querySelector('.pdesc'))return;const s=el('span','pdesc');s.dataset.i=k;p.insertBefore(s,p.querySelector('.btn'))});
/* le projet */
[...document.querySelectorAll('#gcol .gpk')].forEach((c,i)=>pose(['rouleau','plaque','lettre'][i],c,c,{l:'ש'},'lxo-pj'));
/* une lettre, un nom */
let NOM=null,NV3=null;
(function(){const g=$('gcol'),t=g&&g.querySelector('.gct');if(!t)return;
  const z=el('div','lxz'),fond=toile('lxz-c'),sc=el('div','lxz-s'),f=el('form','lxz-f');sc.setAttribute('aria-hidden','true');
  f.innerHTML='<input id="lxn" type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" data-p="lx_ph" data-al="lx_al"><button class="btn gf" type="submit"><span data-i="lx_b"></span></button>';
  /* les lettres au trait d'or : des colonnes qui glissent en sens contraire et mènent au titre */
  const cols=el('div','lxa'),AB='אבגדהוזחטיכלמנסעפצקרשת',NC2=innerWidth<700?5:innerWidth<1100?6:8;cols.setAttribute('aria-hidden','true');
  cols.innerHTML=Array.from({length:NC2},(_,c)=>'<div>'+Array.from({length:11},(_,i)=>`<span style="--i:${c+i}">${AB[(c*7+i*5+3)%22]}</span>`).join('')+'</div>').join('');
  g.insertBefore(z,t);z.append(fond,cols,t,sc,f);NOM={z,c:fond.firstChild,sc,f};
  const repli=el('span','lxz-r he','אותיות');sc.appendChild(repli);
  const lettres=()=>{const L=heb($('lxn').value);return L.length?L.slice(0,16):[...'אותיות']};
  let tm=0;$('lxn').addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const L=lettres();repli.textContent=L.join('');if(NV3)NV3.ecrire(L)},130)});
  f.addEventListener('submit',e=>{e.preventDefault();const v=$('lxn').value.trim();if(!v){$('lxn').focus();return}
    /* on ouvre la fenêtre d'achat habituelle, déjà remplie avec ce nom */
    let i,n=0;do{i=Math.floor(Math.random()*GT)}while((d[i]||inCart(i))&&++n<60);goTo(i);choose(i);const w=$('who');if(w){w.value=v;nmUp()}});
  NOM.lettres=lettres;
  /* le défilement entraîne les colonnes, avec un peu d'inertie ; au repos elles respirent à peine */
  let vu=0,k=null,der=0;const D=[...cols.children],pas=n=>{if(!vu)return;const dt=Math.min(.05,(n-der)/1000||.016);der=n;const r=cols.getBoundingClientRect(),but=(innerHeight-r.top)/(innerHeight+r.height)-.5;
    k=k==null||RM?but:k+(but-k)*(1-Math.exp(-dt*7));D.forEach((e,i)=>{const s=i%2?-1:1;e.style.transform=`translate3d(0,${((s*k*.62*r.height)+(RM?0:Math.sin(n/2600+i*1.7)*7)).toFixed(2)}px,0)`});requestAnimationFrame(pas)};
  new IntersectionObserver(es=>{const o=es[0].isIntersecting;if(o)cols.classList.add('on');if(o&&!vu){vu=1;requestAnimationFrame(pas)}else if(!o)vu=0}).observe(cols)})();

/* ---------------- choisir une paracha ---------------- */
(function(){const sel=$('nSel');if(!sel)return;const T={t:['Choisir une paracha','Choose a parasha','בחרו פרשה'],f:['Fermer','Close','סגירה']},X=k=>T[k][LI[lang]];
  const fl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',cx='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const b=el('button','lxp'),q=el('div','lxq');b.type='button';b.setAttribute('aria-haspopup','dialog');sel.closest('.nv2').prepend(b);
  q.innerHTML='<div class="lxq-f"></div><div class="lxq-b" role="dialog" aria-modal="true" aria-labelledby="lxqh"><div class="lxq-t"><h3 id="lxqh"></h3><button type="button">'+cx+'</button></div><div class="lxq-l" role="tablist"></div><div class="lxq-g"></div></div>';document.body.appendChild(q);
  const L=q.querySelector('.lxq-l'),G=q.querySelector('.lxq-g'),bx=q.querySelector('.lxq-t button');let k=0,liv=0;
  const livre=i=>BKS.findIndex((_,n)=>i<BKS[n+1]);
  const bouton=()=>{b.innerHTML='<b lang="he">'+PS[k][2]+'</b>'+(lang==='he'?'':'<span>'+PS[k][1]+'</span>')+fl;b.setAttribute('aria-label',X('t')+' · '+pname(k))};
  const liste=()=>{L.innerHTML=[0,1,2,3,4].map(n=>`<button type="button" role="tab" data-b="${n}" aria-selected="${n===liv}">${BK[n][LI[lang]].split(' — ')[0]}</button>`).join('');
    let h='';for(let i=BKS[liv];i<BKS[liv+1];i++)h+=`<button type="button" data-k="${i}" aria-current="${i===k}"><b lang="he">${PS[i][2]}</b>${lang==='he'?'':'<span>'+PS[i][1]+'</span>'}</button>`;G.innerHTML=h;G.scrollTop=0};
  const ouvre=()=>{liv=livre(k);$('lxqh').textContent=X('t');bx.setAttribute('aria-label',X('f'));liste();q.classList.add('on');bx.focus({preventScroll:true})},ferme=()=>{q.classList.remove('on');b.focus({preventScroll:true})};
  b.onclick=ouvre;bx.onclick=ferme;q.querySelector('.lxq-f').onclick=ferme;
  L.onclick=e=>{const c=e.target.closest('[data-b]');if(c){liv=+c.dataset.b;liste();L.children[liv].focus({preventScroll:true})}};
  G.onclick=e=>{const c=e.target.closest('[data-k]');if(!c)return;ferme();glide(PC[+c.dataset.k]*STEP,1500)};
  q.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();ferme()}else if(e.key==='Tab'){const F=[...q.querySelectorAll('button')],a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
  addEventListener('ot:paracha',e=>{k=e.detail;bouton()});bouton()})();

/* ---------------- le panier : un panneau à part, blanc et uni, et un seul bouton en haut de la page ---------------- */
(function(){const hc=document.querySelector('header .hcta');if(!hc)return;
  const T={p:['Panier','Basket','סל'],v:['Votre panier','Your basket','הסל שלכם'],a:['Ajouté à votre panier','Added to your basket','נוסף לסל שלכם'],vide:['Votre panier est vide.','Your basket is empty.','הסל שלכם ריק.'],
    pay:['Passer au paiement','Go to payment','מעבר לתשלום'],re:['Choisir une autre lettre','Choose another letter','לבחור אות נוספת'],pour:['Pour %','For %','עבור %'],nom:['Un nom · % lettres','A name · % letters','שם · % אותיות'],lt:['% lettres','% letters','% אותיות'],
    lg:['Une ligne entière','A whole line','שורה שלמה'],co:['Une colonne entière','A whole column','עמוד שלם'],ot:['Retirer','Remove','הסרה'],f:['Fermer','Close','סגירה']},X=(k,v)=>T[k][LI[lang]].replace('%',v);
  const ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8.5h13l1 11.5h-15zM8.8 8.5V7a3.2 3.2 0 0 1 6.4 0v1.5"/></svg>',ck='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',cx='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const b=el('button','lxb'),q=el('div','lxk');b.type='button';b.setAttribute('aria-haspopup','dialog');hc.after(b);
  q.innerHTML='<div class="lxk-f"></div><div class="lxk-b" role="dialog" aria-modal="true" aria-labelledby="lxkh" tabindex="-1"></div>';document.body.appendChild(q);const B=q.querySelector('.lxk-b');let neuf=0,rendu=null;
  /* ce que contient chaque ligne du panier */
  const quoi=x=>x.gift?['₪',t('gift'),'']:x.par!=null?[PS[x.par][2][0],t('ppar',lang==='he'?PS[x.par][2]:PS[x.par][1]),'']:x.col!=null?[LT(x.ids[0]),X('co'),'']:x.line?[LT(x.ids[0]),X('lg'),loc(x.ids[0])]:x.name?[LT(x.ids[0]),X('nom',x.ids.length),x.word]:x.ids.length>1?[LT(x.ids[0]),X('lt',x.ids.length),loc(x.ids[0])]:[LT(x.ids[0]),t('plet'),loc(x.ids[0])];
  const maj=()=>{const n=cart.length;H.classList.toggle('lxplein',n>0);b.innerHTML=ic+'<span>'+X('p')+'</span><i>'+n+'</i>';b.setAttribute('aria-label',X('v')+' · '+n);if(q.classList.contains('on'))corps()};
  const corps=()=>{const n=cart.length;B.innerHTML='<div class="lxk-t"><h3 id="lxkh">'+(neuf&&n?'<span>'+ck+'</span>':'')+X(neuf&&n?'a':'v')+'</h3><button type="button" class="lxk-x" aria-label="'+X('f')+'">'+cx+'</button></div>'+
    (n?'<ul>'+cart.map((x,i)=>{const [g,a,c]=quoi(x);return `<li><b class="lxk-g" lang="he">${g}</b><div><strong>${a}</strong>${c?`<small${x.name?' class="he" lang="he"':''}>${c}</small>`:''}${x.who?`<small>${X('pour',esc(x.who))}</small>`:''}</div><div class="lxk-p"><span>${fP(x.price)} ₪</span><button type="button" data-r="${i}">${X('ot')}</button></div></li>`}).join('')+'</ul><div class="lxk-s"><span>'+t('total')+'</span><b>'+fP(tot())+' ₪</b></div><button type="button" class="lxk-1">'+X('pay')+'</button>':'<p>'+X('vide')+'</p>')+'<button type="button" class="lxk-2">'+X('re')+'</button>'};
  const ouvre=k=>{neuf=k;rendu=document.activeElement;corps();q.classList.add('on');B.focus({preventScroll:true})},ferme=()=>{if(!q.classList.contains('on'))return;q.classList.remove('on');const r=rendu&&rendu.isConnected&&rendu.offsetParent?rendu:b;r.focus({preventScroll:true})};
  b.onclick=()=>ouvre(0);
  q.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r){cart.splice(+r.dataset.r,1);neuf=0;updCart();B.focus({preventScroll:true})}else if(e.target.closest('.lxk-x,.lxk-f'))ferme();else if(e.target.closest('.lxk-1')){ferme();pay()}
    else if(e.target.closest('.lxk-2')){ferme();const s=$('rouleau').getBoundingClientRect();if(s.top>innerHeight*.5||s.bottom<innerHeight*.5)jump('rouleau')}});
  q.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();ferme()}else if(e.key==='Tab'){const F=[...B.querySelectorAll('button')],a=F[0],z=F[F.length-1],d=document.activeElement;if(e.shiftKey&&(d===a||d===B)){e.preventDefault();z.focus()}else if(!e.shiftKey&&d===z){e.preventDefault();a.focus()}}});
  /* le calcul du panier reste celui du site ; on ajoute seulement l'affichage */
  const u0=updCart;updCart=function(){u0();maj()};
  const p0=pay;pay=function(){maj();ferme();return p0.apply(this,arguments)};
  const l0=addL;addL=function(i,now){l0(i,now);if(!now)ouvre(1)};
  const r0=addRow;addRow=function(i){r0(i);if(!$('mask').classList.contains('on'))ouvre(1)};
  const c0=addCol;addCol=function(k,now){c0(k,now);if(!now)ouvre(1)};
  new MutationObserver(maj).observe(H,{attributes:true,attributeFilter:['lang']});maj()})();

/* ---------------- pages : dès que le geste est fini, la page la plus logique vient se poser, en douceur ---------------- */
parts.forEach(p=>{const b=p.querySelector('.btn');if(b)b.dataset.i='buy'});
const PAGES=['#rouleau','.lxz','#apropos','#chayalim','#quote','#prog','#etapes','#sefer'].map(s=>document.querySelector(s)).filter(Boolean);
PAGES.forEach(e=>e.classList.add('lxpg'));
/* pendant un trajet commandé (menu, rouleau) ou une saisie au clavier, rien ne retient la page */
const LIBRE=new Set(),libre=(k,o)=>{o?LIBRE.add(k):LIBRE.delete(k)};
if(!RM)(function(){const der=$('contact');let doigt=0,tab=0,att=0,af=0,y0=scrollY,sens=1,moi=0;
  /* chaque arrêt : le haut d'une page, et ce qu'elle a de plus que l'écran (on peut le lire sans être ramené) */
  const arrets=()=>{const h=innerHeight,max=H.scrollHeight-h,L=[...PAGES,der].filter(Boolean).map(e=>Math.round(e.getBoundingClientRect().top+scrollY));
    const T=[Math.round(rollY()),...L,max].filter((v,i,a)=>!i||v>a[i-1]+h*.2);
    return T.map((t,i)=>({t,z:i<T.length-1?Math.max(0,T[i+1]-t-h):0}))};
  const fin=()=>{if(af){cancelAnimationFrame(af);af=0;moi=0;H.style.scrollBehavior=''}};
  const glisse=y=>{const a=scrollY,e=y-a;if(Math.abs(e)<2)return;const d=Math.min(780,360+Math.abs(e)*.75);let t0=0;fin();moi=1;H.style.scrollBehavior='auto';
    const pas=n=>{t0=t0||n;const k=Math.min(1,(n-t0)/d),u=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo(0,a+e*u);if(k<1)af=requestAnimationFrame(pas);else fin()};af=requestAnimationFrame(pas)};
  const pose=()=>{if(doigt||tab||tweening||AUTO||LIBRE.size||$('mask').classList.contains('on')||(window.visualViewport&&visualViewport.scale>1.02))return;
    const A=arrets(),y=scrollY;if(y<A[0].t-2)return;let i=0;while(i<A.length-1&&A[i+1].t<=y+2)i++;
    const c=A[i],s=A[i+1],bas=c.t+c.z;if(!s||y<=bas+2)return;
    const k=(y-bas)/(s.t-bas);
    if(sens>0)glisse(k>.07?s.t:bas);else glisse(1-k>.07?(c.z<innerHeight*.2?c.t:bas):s.t)};
  const arme=()=>{clearTimeout(att);att=setTimeout(pose,130)};
  addEventListener('scroll',()=>{const y=scrollY;if(y!==y0){sens=y>y0?1:-1;y0=y}if(!moi)arme()},{passive:true});
  addEventListener('touchstart',()=>{doigt=1;tab=0;fin();clearTimeout(att)},{passive:true,capture:true});
  ['touchend','touchcancel'].forEach(k=>addEventListener(k,e=>{doigt=e.touches.length;if(!doigt)arme()},{passive:true,capture:true}));
  addEventListener('wheel',e=>{tab=0;if(Math.abs(e.deltaY)>=4){fin();arme()}},{passive:true,capture:true});
  addEventListener('pointerdown',e=>{tab=0;fin();if(e.pointerType==='mouse'){doigt=1;clearTimeout(att)}},{passive:true,capture:true});
  ['pointerup','pointercancel','blur'].forEach(k=>addEventListener(k,e=>{if(e.pointerType==='mouse'||k==='blur'){doigt=0;if(k!=='blur')arme()}},{passive:true,capture:k!=='blur'}));
  /* au clavier, la tabulation montre l'élément choisi : on ne le déplace pas */
  addEventListener('keydown',e=>{fin();tab=e.key==='Tab'?1:0},{capture:true})})();
(function(){const tw=window.tweenTo;let v=0;window.tweenTo=function(y,d){libre('trajet',1);cancelAnimationFrame(v);tw(y,d);const suit=()=>{v=requestAnimationFrame(()=>tweening?suit():libre('trajet',0))};suit()};
  addEventListener('focusin',e=>{if(e.target.matches('input,textarea,select'))libre('saisie',1)});addEventListener('focusout',()=>setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('input,textarea,select'))libre('saisie',0)},300))})();

/* ---------------- menus : on arrive toujours sur le premier texte de la section, juste sous l'en-tête ----------------
   L'arrivée est recalculée à chaque image : si une photo ou le film change la hauteur de la page en route, on arrive quand même juste. */
(function(){const j0=jump,hd=document.querySelector('header');let garde=0;
  const haut=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y};
  const texte=s=>s.classList.contains('lxpg')||s.id==='contact'?null:[...s.querySelectorAll('.eb,h1,h2,h3')].find(e=>e.offsetParent&&e.offsetHeight>2)||s;
  const cible=e=>Math.max(0,Math.min(H.scrollHeight-innerHeight,e.classList.contains('lxpg')||e.id==='contact'?haut(e):Math.round(haut(e)-hd.offsetHeight-(innerWidth<900?28:44))));
  const stop=()=>{if(!garde)return;garde=0;cancelAnimationFrame(TW);H.style.scrollBehavior='';tweening=0;libre('trajet',0)};
  ['wheel','touchstart','pointerdown','keydown'].forEach(k=>addEventListener(k,stop,{passive:true,capture:true}));
  const va=(s,net)=>{const e=texte(s)||s,y0=scrollY,d=net?0:Math.min(1700,650+Math.abs(cible(e)-y0)*.12);let t0=0;
    cancelAnimationFrame(TW);garde=1;tweening=1;libre('trajet',1);H.style.scrollBehavior='auto';
    const pas=n=>{if(!garde)return;t0=t0||n;const k=d?Math.min(1,(n-t0)/d):1,u=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,y=cible(e);
      if(k<1)scrollTo(0,y0+(y-y0)*u);else if(Math.abs(scrollY-y)>1)scrollTo(0,y);
      if(n-t0<d+1200)TW=requestAnimationFrame(pas);else stop()};TW=requestAnimationFrame(pas)};
  jump=function(id){const s=$(id);if(id==='rouleau'||!s){stop();return j0(id)}menu(0);va(s,RM)};
  /* lien direct vers une section, par exemple …/#contact */
  const h=location.hash.slice(1),s=h&&/^[\w-]+$/.test(h)&&$(h);if(s){const go=()=>setTimeout(()=>h==='rouleau'?j0(h):va(s,1),80);document.readyState==='complete'?go():addEventListener('load',go,{once:true})}})();

/* ---------------- en leur honneur : une photo, le verset, trois dédicaces, un geste ---------------- */
(function(){const s=$('quote'),q=$('qq');if(!s||!q)return;
  const ph=el('div','lxh-ph');ph.innerHTML='<picture><source media="(max-width:700px)" srcset="img/g04-m.webp"><img src="img/g04.webp" alt="" loading="lazy" decoding="async"></picture>';s.prepend(ph);
  const he=el('div','lxh-he');he.lang='he';he.textContent=D0.so_q[2].replace(/[״"”“]/g,'').trim();q.before(he);
  const d=el('ul','lxh-d');d.innerHTML=[1,2,3].map(i=>`<li data-i="qd_${i}"></li>`).join('');
  const b=el('button','btn lxh-b');b.type='button';b.dataset.i='qd_b';b.onclick=()=>jump('rouleau');s.append(d,b);
  if(RM)return;let vu=0,af=0;const pas=()=>{af=0;if(!vu)return;const r=s.getBoundingClientRect();ph.style.setProperty('--qy',(Math.max(-1,Math.min(1,r.top/innerHeight))*-26).toFixed(1)+'px')};
  new IntersectionObserver(E=>{vu=E[0].isIntersecting}).observe(s);addEventListener('scroll',()=>{if(vu&&!af)af=requestAnimationFrame(pas)},{passive:true})})();

/* ---------------- les noms : chaque place montre un nom, puis un autre, jamais deux fois le même en même temps ---------------- */
(function(){const h=$('hall'),s=$('sefer');if(!h||!s)return;const mq=matchMedia('(max-width:900px)'),D=11;let file=[];
  const pose=()=>{const n=[...new Set([...h.querySelectorAll('span')].map(e=>e.textContent))].concat(file).filter((v,i,a)=>a.indexOf(v)===i);
    const k=Math.min(n.length,mq.matches?10:innerHeight<=800?12:15);file=n.slice(k);
    h.innerHTML=n.slice(0,k).map((x,i)=>`<span><i class="${RM?'':'lxnm'}" style="font-style:normal;--d:${(-D*((i*7)%k)/k-.6).toFixed(2)}s">${esc(x)}</i></span>`).join('')};
  h.addEventListener('animationiteration',e=>{if(!file.length)return;file.push(e.target.textContent);e.target.textContent=file.shift()});
  const d0=draw;draw=function(){file=[];d0();pose()};mq.addEventListener('change',pose);
  new IntersectionObserver(E=>s.classList.toggle('vu',E[0].isIntersecting)).observe(s)})();

/* ---------------- langue : on réapplique tous les textes ---------------- */
setLang(lang);

/* ---------------- lumière de l'accueil : elle suit doucement la souris ---------------- */
window.LXL=0;
if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){let but=0,af=0;const st=$('stick');
  const pas=()=>{af=0;const e=but-window.LXL;if(Math.abs(e)<.012)return;window.LXL+=e*.09;SCF=1;af=requestAnimationFrame(pas)};
  st.addEventListener('pointermove',e=>{but=e.clientX/innerWidth*2-1;if(!af&&scrollY<innerHeight*3)af=requestAnimationFrame(pas)},{passive:true})}

/* ---------------- décor vivant, très discret : la flamme et les rayons respirent lentement, le soldat se balance à peine ----------------
   La photo reste la photo : un petit programme graphique la déforme très légèrement, zone par zone. */
(function(){if(RM)return;const B=$('sbg'),im=B&&B.querySelector('img'),ST=$('stick');if(!im)return;const c=el('canvas','lxd');c.setAttribute('aria-hidden','true');
  const g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return;B.appendChild(c);
  /* repères relevés sur chaque photo, en parts de sa largeur et de sa hauteur */
  const LIEUX={large:{fl:[82/1100,411/619],fh:30/619,so:[973/1100,490/619],sh:366/619,sl:72/1100,ra:[0,-.03]},haut:{fl:[49/619,613/1100],fh:42/1100,so:[485/619,666/1100],sh:432/1100,sl:92/619,ra:[-.03,-.03]}};
  const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
  const FS=`precision highp float;varying vec2 v;uniform sampler2D im;uniform vec4 cad;uniform float t,as;uniform vec2 fl,so,ra;uniform float fh,sh,sl;
float h1(float x){return fract(sin(x*127.1)*43758.5);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec2 u=cad.xy+v*cad.zw,o=u;
 /* le soldat : un balancement à peine sensible */
 float h=(so.y-u.y)/sh,dx=(u.x-so.x)/sl,m=(1.-smoothstep(1.05,1.75,abs(dx)))*smoothstep(.02,.2,h)*(1.-smoothstep(1.04,1.25,h));
 float bal=sin(t*.9);o.x-=m*h*h*bal*sh*.0045/as;o.y-=m*h*(bal*.5+.5)*sh*.001;
 /* la flamme : elle reste droite et respire lentement, sans vague ni sursaut */
 vec2 f=vec2((u.x-fl.x)*as,fl.y-u.y)/fh;float fm=(1.-smoothstep(.5,1.05,abs(f.x)))*smoothstep(-.08,.12,f.y)*(1.-smoothstep(1.7,2.6,f.y));
 float vif=.5+.3*sin(t*1.1)+.2*sin(t*1.73+2.),cl=clamp(f.y,0.,1.6);
 o.x-=fm*sin(t*.6)*.035*cl*cl*fh/as;o.y+=fm*cl*fh*(vif-.5)*.07;
 vec3 c=texture2D(im,clamp(o,.0005,.9995)).rgb;
 /* sa lumière respire avec elle */
 float gl=exp(-dot(f-vec2(0.,.5),f-vec2(0.,.5))*.11);c+=vec3(1.,.62,.26)*gl*(vif-.5)*.07;
 float lu=dot(c,vec3(.33));vec2 la=vec2(f.x,f.y*1.3);c*=1.+(vif-.5)*.06*exp(-dot(la,la)*.012)*smoothstep(.02,.4,lu);
 /* les rayons du soleil */
 vec2 r=vec2((u.x-ra.x)*as,u.y-ra.y);float d=length(r),a=atan(r.y,r.x);
 float ry=n1(a*13.+t*.16)*.5+n1(a*29.-t*.23+7.)*.32+n1(a*6.-t*.09+3.)*.4-.6;
 float ch=(1.-smoothstep(.12,.95,d))*(1.-smoothstep(so.y-.12,so.y,u.y));c+=vec3(1.,.95,.86)*ry*ch*.24*(.35+lu);
 gl_FragColor=vec4(c,1.);}`;
  const mk=(ty,s)=>{const o=g.createShader(ty);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o};
  let U={},ok=0,src='',vu=1,der=0,seul=0,W=0,HH=0;
  const cad=()=>{W=B.clientWidth;HH=B.clientHeight;const dp=Math.min(devicePixelRatio||1,1.5);c.width=Math.round(W*dp);c.height=Math.round(HH*dp);g.viewport(0,0,c.width,c.height);
    const iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(W/iw,HH/ih),op=getComputedStyle(im).objectPosition.split(' ').map(x=>parseFloat(x)/100),vw=W/(iw*s),vh=HH/(ih*s);
    g.uniform4f(U.cad,(1-vw)*op[0],(1-vh)*op[1],vw,vh);const L=iw>ih?LIEUX.large:LIEUX.haut;g.uniform1f(U.as,iw/ih);['fl','so','ra'].forEach(k=>g.uniform2f(U[k],...L[k]));['fh','sh','sl'].forEach(k=>g.uniform1f(U[k],L[k]))};
  const tex=()=>{src=im.currentSrc;g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);cad()};
  const init=()=>{const P=g.createProgram();g.attachShader(P,mk(g.VERTEX_SHADER,VS));g.attachShader(P,mk(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    ['cad','t','as','fl','so','ra','fh','sh','sl'].forEach(k=>U[k]=g.getUniformLocation(P,k));g.bindTexture(g.TEXTURE_2D,g.createTexture());[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(x=>g.texParameteri(g.TEXTURE_2D,x[0],x[1]));tex();ok=1;go()};
  const go=()=>{if(ok&&vu&&!seul){seul=1;requestAnimationFrame(tour)}};
  const tour=n=>{if(!ok||!vu||document.hidden){seul=0;return}requestAnimationFrame(tour);if(n-der<48)return;der=n;g.uniform1f(U.t,(n/1000)%3600);g.drawArrays(g.TRIANGLES,0,3);c.classList.add('on')};
  new IntersectionObserver(e=>{vu=e[0].isIntersecting;go()}).observe(ST);document.addEventListener('visibilitychange',go);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=0;c.classList.remove('on')});
  const pret=()=>{try{ok?tex():init()}catch(e){console.warn('décor',e);c.remove()}};
  im.addEventListener('load',()=>{if(!g.isContextLost()&&im.currentSrc!==src)pret()});if(im.complete&&im.naturalWidth)pret();
  let rs=0;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(ok&&(B.clientWidth!==W||B.clientHeight!==HH))cad()},120)})})();

/* ---------------- chargement de la 3D, après le texte et l'image d'ouverture ---------------- */
const gl=(()=>{try{const c=document.createElement('canvas');return !!c.getContext('webgl2')}catch(e){return false}})();
if(!gl)H.classList.add('lxsans');
if(gl){addEventListener('lx:manteau',()=>{SCF=1});
  const go=()=>import('./js/atelier3d.js').then(m=>m.demarrer()).then(A=>{H.classList.add('lx3d');
    POSES.forEach(([k,c,z,o],i)=>setTimeout(()=>{try{A.objet(k,c,z,o)}catch(e){console.warn('3D',k,e)}},i*60));
    if(NOM){NV3=A.nom(NOM.c,NOM.z,NOM.sc);
      new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();NV3.ecrire(NOM.lettres())}},{threshold:.35}).observe(NOM.sc)}
  }).catch(e=>{H.classList.add('lxsans');console.warn('3D',e)});
  /* la 3D attend que la page soit affichée : au premier geste, sinon après un court repos */
  let parti=0;const gestes=['scroll','pointerdown','touchstart','wheel','keydown'],part=()=>{if(parti)return;parti=1;gestes.forEach(e=>removeEventListener(e,part));go()};
  const arme=()=>{gestes.forEach(e=>addEventListener(e,part,{passive:true}));setTimeout(part,1600)};
  if(document.readyState==='complete')arme();else addEventListener('load',arme)}

/* ---------------- hors de l'écran, les animations se reposent ---------------- */
(function(){const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lxz0',!e.isIntersecting)),{rootMargin:'240px 0px'});document.querySelectorAll('main>section,main>div').forEach(s=>o.observe(s))})();

/* ---------------- le film ne se charge qu'à son approche ---------------- */
(function(){const v=$('vpub');if(!v)return;const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();v.poster=v.dataset.poster;v.preload='metadata';if(v.paused&&!v.readyState)v.load()},{rootMargin:'1200px 0px'});o.observe(v.closest('section')||v)})();
})();
