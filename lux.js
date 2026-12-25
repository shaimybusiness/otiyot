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
ct_na:['Une question, une dédicace particulière ? Écrivez-nous sur WhatsApp.','A question, a special dedication? Write to us on WhatsApp.','שאלה, הקדשה מיוחדת? כתבו לנו בוואטסאפ.'],
wa:['Écrire sur WhatsApp','Write on WhatsApp','לכתוב בוואטסאפ'],
tag:['Une lettre. Un nom. Pour toujours.','One letter. One name. Forever.','אות אחת. שם אחד. לנצח.'],
ft:['Un Sefer Torah écrit par tout un peuple, pour ses soldats.','A Sefer Torah written by an entire people, for its soldiers.','ספר תורה שנכתב על ידי עם שלם, למען חייליו.']
}/*FIN*/);

/* ---------------- la page accueille les objets 3D ---------------- */
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e};
const toile=cls=>{const d=el('div','lxo '+(cls||''));d.setAttribute('aria-hidden','true');const c=document.createElement('canvas');d.appendChild(c);return d};
const POSES=[];const pose=(type,hote,zone,o,cls,avant)=>{if(!hote)return;const d=toile(cls);hote.insertBefore(d,avant===undefined?hote.firstChild:avant);POSES.push([type,d.firstChild,zone||hote,o])};
/* les quatre parts */
const parts=[...document.querySelectorAll('#lettres.pan>div:not(.pfree)')];
['lettre','ligne','colonne','sefer'].forEach((k,i)=>pose(k,parts[i],parts[i],{l:'א'},'lxo-part'));
[['p1d',0],['p2d',1]].forEach(([k,i])=>{const p=parts[i];if(!p||p.querySelector('.pdesc'))return;const s=el('span','pdesc');s.dataset.i=k;p.insertBefore(s,p.querySelector('.btn'))});
/* le projet */
[...document.querySelectorAll('#gcol .gpk')].forEach((c,i)=>pose(['rouleau','plaque','lettre'][i],c,c,{l:'ש'},'lxo-pj'));
/* les trois gestes */
[...document.querySelectorAll('#etapes .no.nl')].forEach((n,i)=>pose('lettre',n,n.closest('.col'),{l:'אבג'[i],or:1},'lxo-et'));
/* une lettre, un nom */
let NOM=null,NV3=null;
(function(){const g=$('gcol'),t=g&&g.querySelector('.gct');if(!t)return;
  const z=el('div','lxz'),fond=toile('lxz-c'),sc=el('div','lxz-s'),f=el('form','lxz-f');sc.setAttribute('aria-hidden','true');
  f.innerHTML='<input id="lxn" type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" data-p="lx_ph" data-al="lx_al"><button class="btn gf" type="submit"><span data-i="lx_b"></span></button>';
  g.insertBefore(z,t);z.append(fond,t,sc,f);NOM={z,c:fond.firstChild,sc,f};
  const repli=el('span','lxz-r he','אותיות');sc.appendChild(repli);
  const lettres=()=>{const L=heb($('lxn').value);return L.length?L.slice(0,16):[...'אותיות']};
  let tm=0;$('lxn').addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const L=lettres();repli.textContent=L.join('');if(NV3)NV3.ecrire(L)},130)});
  f.addEventListener('submit',e=>{e.preventDefault();const v=$('lxn').value.trim();if(!v){$('lxn').focus();return}
    /* on ouvre la fenêtre d'achat habituelle, déjà remplie avec ce nom */
    let i,n=0;do{i=Math.floor(Math.random()*GT)}while((d[i]||inCart(i))&&++n<60);goTo(i);choose(i);const w=$('who');if(w){w.value=v;nmUp()}});
  NOM.lettres=lettres})();

/* ---------------- langue : on réapplique tous les textes ---------------- */
setLang(lang);

/* ---------------- lumière de l'accueil : elle suit doucement la souris ---------------- */
window.LXL=0;
if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){let but=0,af=0;const st=$('stick');
  const pas=()=>{af=0;const e=but-window.LXL;if(Math.abs(e)<.012)return;window.LXL+=e*.09;SCF=1;af=requestAnimationFrame(pas)};
  st.addEventListener('pointermove',e=>{but=e.clientX/innerWidth*2-1;if(!af&&scrollY<innerHeight*3)af=requestAnimationFrame(pas)},{passive:true})}

/* ---------------- chargement de la 3D, après le texte et l'image d'ouverture ---------------- */
const gl=(()=>{try{const c=document.createElement('canvas');return !!c.getContext('webgl2')}catch(e){return false}})();
if(!gl)H.classList.add('lxsans');
if(gl){addEventListener('lx:manteau',()=>{SCF=1});
  const go=()=>import('./js/atelier3d.js').then(m=>m.demarrer()).then(A=>{H.classList.add('lx3d');
    POSES.forEach(([k,c,z,o],i)=>setTimeout(()=>{try{A.objet(k,c,z,o)}catch(e){console.warn('3D',k,e)}},i*60));
    if(NOM){NV3=A.nom(NOM.c,NOM.z,NOM.sc);
      new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();NV3.ecrire(NOM.lettres())}},{threshold:.35}).observe(NOM.sc)}
  }).catch(e=>{H.classList.add('lxsans');console.warn('3D',e)});
  if(document.readyState==='complete')setTimeout(go,60);else addEventListener('load',()=>setTimeout(go,60))}
})();
