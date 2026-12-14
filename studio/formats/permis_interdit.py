# Format « Permis ou interdit ? » (catégorie 1 du master skill) — univers FULL WHITE, UNE vidéo bilingue :
# chaque texte en français en grand, l'hébreu juste en dessous en plus petit (réponses : les deux langues dans le même carré).
# Rythme : hook stroboscopique → question en balayage → choix → chrono anneau or 5 s calé sur le tempo → révélation
# (choc, onde, contour or, flash) → cartes d'explication qui glissent → CTA. Halakha jamais publiée sans relecture du rav.
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
NOIR_T=(12,14,13);GRIS=(110,108,102)
def produire(d,lang,out_mp4):
    F=d['fr'];Hh=d['he'];el=[];av=[];ap=[];cues=[];cam=Camera();silences=[];BPM=112
    fond_img=fond_blanc_grille()
    av.append(lambda img,t:grille_anim(img,t,50,clair=True))
    # HOOK stroboscopique (0-1,7 s)
    mots=d.get('hook_flash',[[F['choix'][0]+' ?',Hh['choix'][0]+'?'],[F['choix'][1]+' ?',Hh['choix'][1]+'?']])
    t=0.0
    for i,(a,b) in enumerate(mots[:3]):
        e,_=bi(a,b,W/2,H*0.46,t,t+0.34,150,ratio=0.5,cle='sans',couleur=NOIR_T if i%2==0 else P['or'],wght=800,anim='pop',retard=0.04)
        for x in e: x.so=0.06;x.d=0.12
        el+=e;cues+=[(t,sons.impact() if i==0 else sons.pop())];cam.choc(t,6);t+=0.34
    e,_=bi(F['hook'],Hh['hook'],W/2,H*0.46,t,t+1.0,96,ratio=0.66,cle='serif_fr',couleur=NOIR_T,wght=700);el+=e
    cues.append((t,sons.whoosh(0.3)));t+=1.0;cam.glisse(t)
    # QUESTION (reste jusqu'à la fin)
    e,_=bi(F['etiquette'],Hh['etiquette'],W/2,250,t,99,38,ratio=0.85,cle='sans',couleur=P['or'],wght=700,anim='fade');el+=e
    e,ybas=bi(F['question'],Hh['question'],W/2,580,t+0.05,99,90,ratio=0.68,cle='serif_fr',couleur=NOIR_T,wght=700,maxw=960);el+=e
    cues.append((t,sons.whoosh(0.3)))
    # CHOIX bilingues
    n=len(F['choix']);bonne=d['reponse_index'];tc=t+1.0
    bw=310 if n==3 else 420;bh=190;gap=24;tot=n*bw+(n-1)*gap;xs=[W/2-tot/2+bw/2+i*(bw+gap) for i in range(n)];Y=1110
    sty=[('vert',None,P['blanc']),('blanc',P['or'],NOIR_T),('blanc',P['or'],NOIR_T)]
    go=tc+0.6;rev=go+5
    for i in range(n):
        s=d.get('styles',[0,1,2])[i];fd,bd,co=sty[s]
        fill=P['vert']+(255,) if fd=='vert' else (255,255,255,255)
        sp=cadre_bi(F['choix'][i],Hh['choix'][i],bw,bh,fill,(bd+(255,)) if bd else None,co,size=56 if n==3 else 62,ratio=0.72,pointille=(s==2))
        el.append(El(sp,xs[i],Y,tc+0.12*i,rev if i!=bonne else rev+2.4,'pop',pulse=(rev,) if i==bonne else ()))
        cues.append((tc+0.12*i,sons.pop()))
        if i!=bonne:
            pale=cadre_bi(F['choix'][i],Hh['choix'][i],bw,bh,(255,255,255,255),(220,218,212,255),(190,188,182),size=56 if n==3 else 62,ratio=0.72)
            el.append(El(pale,xs[i],Y,rev,rev+2.4,'fade',duree=0.15))
        else: bx=xs[i]
    silences.append((go,rev))
    av.append(lambda img,tt:chrono_a(img,tt,go,5,W/2,1500,96,coul_chiffre=NOIR_T,piste=(226,226,222)))
    for k in range(5):
        cues.append((go+k,sons.tic() if k%2==0 else sons.toc()))
        ap.append(lambda img,tt,a=go+k:onde(img,tt,a,W/2,1500,96,170,0.5,P['or'],2))
    cues+=[(go,sons.montee(5)),(rev,sons.impact()),(rev,sons.ding())]
    ap.append(lambda img,tt:contour_or(img,tt,rev,bx,Y,bw*0.62,bh*0.68,0.35,rev+2.4,ep=6,glow=0.3,coul=P['or']))
    ap.append(lambda img,tt:onde(img,tt,rev,bx,Y,120,520,0.8,P['or'],5))
    ap.append(lambda img,tt:flash_or(img,tt,rev,0.3,0.12))
    cam.choc(rev,9).push(rev,rev+0.7,1.0,1.07,bx,Y).push(rev+2.1,rev+2.4,1.07,1.0,bx,Y)
    e,_=bi(F['reponse'],Hh['reponse'],W/2,1390,rev+0.25,rev+2.4,80,ratio=0.7,cle='sans',couleur=P['vert'],wght=800);el+=e
    # CARTES qui glissent (gauche / droite)
    t=rev+2.4;cam.glisse(t)
    for i,(cf,chh) in enumerate(zip(F['cartes'],Hh['cartes'])):
        du=d.get('durees_cartes',[2.9]*9)[i];sens=1 if i%2==0 else -1
        carte=cadre('',960,470,(255,255,255,255),P['or']+(255,),NOIR_T,ep=2,rayon=36)
        el.append(El(carte,W/2,1150,t,t+du,'slide',dx=sens*W,duree=0.35,sortie=0.15))
        e,_=bi(cf,chh,W/2,1150,t+0.2,t+du,62,ratio=0.74,cle='serif_fr',couleur=NOIR_T,wght=600,maxw=840)
        for x in e: x.so=0.15
        el+=e;cues.append((t,sons.whoosh(0.25)));t+=du
    e,_=bi(F['source'],Hh['source'],W/2,1450,rev+2.6,t,30,ratio=0.9,cle='sans',couleur=GRIS,wght=500,anim='fade');el+=e
    # CTA
    e,_=bi(F['cta'],Hh['cta'],W/2,1140,t,t+2.6,74,ratio=0.7,cle='sans',couleur=NOIR_T,wght=800,anim='pop');el+=e
    e,_=bi(F['rav'],Hh['rav'],W/2,1330,t+0.35,t+2.6,40,ratio=0.75,cle='sans',couleur=GRIS,wght=500,anim='fade');el+=e
    el.append(El(texte('OTIYOT 613',34,cle='sans',wght=800,couleur=P['or']),W/2,1700,t+0.6,t+2.6,'fade'))
    cues+=[(t,sons.reussite())];total=t+2.6
    for x in el:
        if x.t1==99: x.t1=total
    cam.beat(BPM,1.7,total,0.010).derive(1.7,total,0.008)
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam,fondu_debut=0)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=BPM,vol_musique=0.07,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2),'langues':'FR + HE dessous'},open(out_mp4+'.json','w'))
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,'bi',sys.argv[-1]))
