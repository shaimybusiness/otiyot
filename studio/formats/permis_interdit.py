# Format « Permis ou interdit ? » — style « tableau vert » (fond vert forêt, texte or et blanc), UNE vidéo bilingue
# (français en grand, hébreu juste en dessous plus petit ; réponses : les deux langues dans le même carré).
# Rythme posé et lisible : hook → question → choix → chrono 5 s → révélation → 3 explications → morale → CTA (partage + site).
# Une réponse halakhique n'est jamais publiée sans relecture du rav (champ validation du contenu).
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
CREME=(246,240,225);GRIS=(176,190,180)
def produire(d,lang,out_mp4):
    F=d['fr'];Hh=d['he'];el=[];av=[];ap=[];cues=[];cam=Camera();silences=[]
    fond_img=fond_vert();av.append(lambda img,t:lumiere(img,t));av.append(lambda img,t:poussiere(img,t))
    # HOOK
    e,_=bi(F['hook'],Hh['hook'],W/2,H*0.45,0.1,2.7,104,ratio=0.62,cle='serif_fr',gold=True,glow=True,wght=700,maxw=960);el+=e
    cues+=[(0.0,sons.impact()),(0.1,sons.whoosh(0.4))];cam.push(0,2.7,1.06,1.0)
    t=2.8;cam.glisse(t)
    # QUESTION
    e,_=bi(F['etiquette'],Hh['etiquette'],W/2,270,t,99,40,ratio=0.85,cle='sans',couleur=P['or_l'],wght=700,anim='fade');el+=e
    e,_=bi(F['question'],Hh['question'],W/2,600,t+0.2,99,88,ratio=0.66,cle='serif_fr',couleur=CREME,wght=700,maxw=960);el+=e
    cues+=[(t,sons.whoosh(0.35))]
    n=len(F['choix']);bonne=d['reponse_index'];tc=t+2.2
    bw=300 if n==3 else 420;bh=200;gap=26;tot=n*bw+(n-1)*gap;xs=[W/2-tot/2+bw/2+i*(bw+gap) for i in range(n)];Y=1120
    ch=d.get('chrono',5);dm=d.get('duree_morale',3.4);go=tc+0.9;rev=go+ch;fin_rev=rev+2.8
    for i in range(n):
        s=d.get('styles',[0,1,2])[i]
        if s==0: sp=cadre_bi(F['choix'][i],Hh['choix'][i],bw,bh,P['or']+(255,),None,P['vert_p'],size=58 if n==3 else 64,ratio=0.72)
        else: sp=cadre_bi(F['choix'][i],Hh['choix'][i],bw,bh,(255,255,255,14),P['or_l']+(255,),CREME,size=58 if n==3 else 64,ratio=0.72,pointille=(s==2))
        el.append(El(sp,xs[i],Y,tc+0.2*i,rev if i!=bonne else fin_rev,'pop',pulse=(rev,) if i==bonne else ()))
        cues.append((tc+0.2*i,sons.pop()))
        if i!=bonne:
            pale=cadre_bi(F['choix'][i],Hh['choix'][i],bw,bh,(255,255,255,6),(120,140,128,255),(120,140,128),size=58 if n==3 else 64,ratio=0.72)
            el.append(El(pale,xs[i],Y,rev,fin_rev,'fade',duree=0.25))
        else: bx=xs[i]
    silences.append((go,rev))
    av.append(lambda img,tt:chrono_a(img,tt,go,ch,W/2,1520,100,coul_chiffre=CREME,piste=(60,80,66)))
    for k in range(ch): cues.append((go+k,sons.tic() if k%2==0 else sons.toc()))
    cues+=[(go,sons.montee(ch)),(rev,sons.impact()),(rev,sons.ding())]
    ap.append(lambda img,tt:contour_or(img,tt,rev,bx,Y,bw*0.62,bh*0.66,0.45,fin_rev,ep=6,glow=0.6))
    ap.append(lambda img,tt:onde(img,tt,rev,bx,Y,120,520,0.9))
    ap.append(lambda img,tt:flash_or(img,tt,rev,0.4,0.2))
    cam.choc(rev,7).push(rev,rev+1.0,1.0,1.06,bx,Y).push(fin_rev-0.5,fin_rev,1.06,1.0,bx,Y)
    e,_=bi(F['reponse'],Hh['reponse'],W/2,1420,rev+0.35,fin_rev,92,ratio=0.66,cle='serif_fr',gold=True,glow=True,wght=700);el+=e
    # EXPLICATIONS (la question reste en haut)
    t=fin_rev;cam.glisse(t)
    for i,(cf,chh) in enumerate(zip(F['cartes'],Hh['cartes'])):
        du=d.get('durees_cartes',[3.9]*9)[i]
        carte=cadre('',960,480,(255,255,255,12),P['or']+(255,),CREME,ep=2,rayon=36)
        el.append(El(carte,W/2,1160,t,t+du,'fade',duree=0.35,sortie=0.3))
        e,_=bi(cf,chh,W/2,1160,t+0.25,t+du,64,ratio=0.72,cle='serif_fr',couleur=CREME,wght=600,maxw=840)
        for x in e: x.so=0.3
        el+=e;cues.append((t,sons.whoosh(0.3)));t+=du
    e,_=bi(F['source'],Hh['source'],W/2,1470,fin_rev+0.2,t,30,ratio=0.9,cle='sans',couleur=GRIS,wght=500,anim='fade');el+=e
    # MORALE
    for x in el:
        if x.t1==99: x.t1=t
    e,_=bi(F['morale'],Hh['morale'],W/2,H*0.44,t+0.1,t+dm,82,ratio=0.66,cle='serif_fr',gold=True,glow=True,wght=700,maxw=960);el+=e
    cues.append((t,sons.ding()));cam.push(t,t+dm,1.0,1.04);t+=dm+0.1
    # CTA
    e,_=bi(F['cta'],Hh['cta'],W/2,860,t,t+3.6,74,ratio=0.66,cle='sans',couleur=CREME,wght=800,anim='pop');el+=e
    e,_=bi(F.get('cta2','Prends ta lettre du Sefer Torah · otiyot613'),Hh.get('cta2','קחו אות בספר התורה · otiyot613'),W/2,1110,t+0.5,t+3.6,48,ratio=0.75,cle='sans',couleur=P['or_l'],wght=700);el+=e
    e,_=bi(F['rav'],Hh['rav'],W/2,1330,t+0.9,t+3.6,34,ratio=0.85,cle='sans',couleur=GRIS,wght=500,anim='fade');el+=e
    el.append(El(texte('OTIYOT 613',36,cle='sans',wght=800,couleur=P['or']),W/2,1700,t+0.9,t+3.6,'fade'))
    cues+=[(t,sons.reussite())];total=t+3.6
    cam.derive(0,total,0.006)
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=92,vol_musique=0.06,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2),'langues':'FR + HE dessous'},open(out_mp4+'.json','w'))
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,'bi',sys.argv[-1]))
