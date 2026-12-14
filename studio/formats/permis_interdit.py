# Format « Permis ou interdit ? » (catégorie 1 du master skill) — univers FULL WHITE.
# Hook → question → choix (PERMIS / INTERDIT [/ ÇA DÉPEND] ou OUI / NON) → chronomètre anneau or 5 s → révélation
# → 2-3 cartes d'explication avec la source → CTA. Couleurs : OUI/PERMIS encadré vert forêt, NON/INTERDIT blanc à contour or.
# Une vidéo halakhique n'est jamais publiée sans validation du rav (champ « validation » du contenu).
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
NOIR_T=(12,14,13)
def produire(d,lang,out_mp4):
    he=lang=='he';L=d[lang];el=[];av=[];ap=[];cues=[];cam=Camera();silences=[]
    T=lambda s,*a,**k: texte(s,*a,rtl=he,**k)
    serif='serif_he' if he else 'serif_fr'
    fond_img=fond_blanc_grille()
    # HOOK
    el.append(El(T(L['hook'],108,couleur=NOIR_T,cle=serif,wght=700,maxw=940,lh=1.08),W/2,900,0.05,1.6,'reveal'))
    cues+=[(0.0,sons.impact()),(0.1,sons.whoosh(0.3))];cam.push(0,1.6,1.05,1.0)
    t=1.6;cam.glisse(t)
    # QUESTION
    el.append(El(T(L['etiquette'],40,cle='sans',wght=700,couleur=P['or']),W/2,330,t,99,'fade'))
    el.append(El(T(L['question'],88,couleur=NOIR_T,cle=serif,wght=650,maxw=940,lh=1.12),W/2,620,t+0.05,99,'reveal'))
    cues+=[(t,sons.whoosh(0.3))]
    # CHOIX
    ch=L['choix'];n=len(ch);bonne=d['reponse_index'];tc=t+1.6
    bw=300 if n==3 else 400;gap=24;tot=n*bw+(n-1)*gap;xs=[W/2-tot/2+bw/2+i*(bw+gap) for i in range(n)]
    if he: xs=xs[::-1]
    sty=[('vert',None,P['blanc']),('blanc',P['or'],NOIR_T),('blanc',P['or'],NOIR_T)]
    for i,txt in enumerate(ch):
        s=d.get('styles',[0,1,2])[i];fd,bd,co=sty[s]
        fill=P['vert']+(255,) if fd=='vert' else (255,255,255,255)
        sp=cadre(txt,bw,140,fill,(bd+(255,)) if bd else None,co,size=54 if n==3 else 60,pointille=(s==2))
        y=1180
        rev=tc+0.5+5
        el.append(El(sp,xs[i],y,tc+0.15*i,rev if i!=bonne else rev+0.01,'pop'))
        cues.append((tc+0.15*i,sons.pop()))
        if i==bonne: bx=xs[i];bsp=sp
        else:
            pale=cadre(txt,bw,140,(255,255,255,255),(215,212,205,255),(185,182,176),size=54 if n==3 else 60)
            el.append(El(pale,xs[i],y,rev,rev+2.2,'fade',duree=0.2))
    go=tc+0.5;rev=go+5;silences.append((go,rev))
    av.append(lambda img,tt:chrono_a(img,tt,go,5,W/2,1560,100,coul_chiffre=NOIR_T,piste=(222,222,218)))
    for k in range(5): cues.append((go+k,sons.tic() if k%2==0 else sons.toc()))
    cues+=[(go,sons.montee(5)),(rev,sons.impact()),(rev,sons.ding())]
    el.append(El(bsp,bx,1180,rev,rev+2.2,'fade',duree=0.05,pulse=(rev,)))
    ap.append(lambda img,tt:contour_or(img,tt,rev,bx,1180,bw*0.62,105,0.4,rev+2.2,ep=6,glow=0.3,coul=P['or']))
    ap.append(lambda img,tt:flash_or(img,tt,rev,0.35,0.12))
    cam.choc(rev,7).push(rev,rev+0.8,1.0,1.06,bx,1180).push(rev+2.0,rev+2.3,1.06,1.0,bx,1180)
    el.append(El(T(L['reponse'],76,cle='sans',wght=800,couleur=P['vert'],maxw=960),W/2,1420,rev+0.3,rev+2.2,'reveal'))
    # cartes d'explication (la question reste en haut)
    t=rev+2.3
    for i,txt in enumerate(L['cartes']):
        du=L['durees'][i] if i<len(L.get('durees',[])) else 3.8
        sp=cadre('',940,420,(255,255,255,255),P['or']+(255,),NOIR_T,ep=2,rayon=36)
        el.append(El(sp,W/2,1160,t,t+du,'fade',duree=0.25))
        el.append(El(T(txt,66,couleur=NOIR_T,cle=serif,wght=600,maxw=820,lh=1.12),W/2,1160,t+0.1,t+du,'reveal'))
        cues.append((t,sons.whoosh(0.25)));t+=du
    el.append(El(T(L['source'],34,cle='sans',wght=500,couleur=(120,118,112),maxw=960),W/2,1440,rev+2.3,t,'fade'))
    # CTA
    el.append(El(T(L['cta'],70,cle='sans',wght=800,couleur=NOIR_T,maxw=960),W/2,1160,t,t+3.2,'pop'))
    el.append(El(T(L['rav'],40,cle='sans',wght=500,couleur=(120,118,112),maxw=960),W/2,1330,t+0.4,t+3.2,'fade'))
    el.append(El(texte('OTIYOT 613',34,cle='sans',wght=700,couleur=P['or']),W/2,1700,t+0.8,t+3.2,'fade'))
    cues+=[(t,sons.reussite())];total=t+3.2
    # la question et l'étiquette disparaissent avec la fin
    for e in el:
        if e.t1==99: e.t1=total
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=96,vol_musique=0.06,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2)},open(out_mp4+'.json','w'))
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,sys.argv[2],sys.argv[3]))
