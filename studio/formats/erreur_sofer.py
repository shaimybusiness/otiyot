# Format « L'erreur du Sofer » (catégorie 2 du master skill) — univers PARCHEMIN sur noir, UNE vidéo bilingue
# (français en grand, hébreu juste en dessous plus petit).
# Rythme : hook (lettre d'or qui claque) → pour chaque niveau : titre plein écran → deux bandes A/B qui arrivent
# en sens opposés (B = simulation pédagogique, UNE lettre changée) → chiffres géants → révélation (contour or,
# onde, zoom, choc) → explication → CTA. Les lettres sont posées une à une par le code (police Stam) : différence exacte.
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
ENCRE=(22,17,12,255)
def bande(mots,taille,seed,changer=None,par=None,larg=980):
    f=font('stam',taille);gap=taille*0.42;esp=taille*0.06;lg=lambda l:f.getlength(l)
    tw=sum(sum(lg(l) for l in m)+esp*(len(m)-1) for m in mots)+gap*(len(mots)-1)
    k=min(1.0,(larg-90)/tw)
    if k<1: return bande(mots,int(taille*k),seed,changer,par,larg)
    h=int(taille*1.9);im=parchemin(larg,h,seed);d=ImageDraw.Draw(im);x=larg/2+tw/2;y=h/2;pos=None
    for i,m in enumerate(mots):
        for j,l in enumerate(m):
            if changer==(i,j): l=par
            w=lg(l);cx=x-w/2;d.text((cx,y),l,font=f,fill=ENCRE,anchor='mm')
            if changer==(i,j): pos=(cx-larg/2,0)
            x-=w+esp
        x+=esp;x-=gap
    return to_sprite(im.filter(ImageFilter.GaussianBlur(0.6))),pos,taille
def produire(d,lang,out_mp4):
    F=d['fr'];Hh=d['he'];el=[];av=[];ap=[];cues=[];cam=Camera();silences=[];BPM=100
    fond_img=fond_vert()
    av.append(lambda img,t:lumiere(img,t));av.append(lambda img,t:poussiere(img,t))
    # HOOK
    el.append(El(texte(d.get('lettre_hook','א'),560,cle='stam',gold=True,glow=True),W/2,780,0.0,2.8,'pop',duree=0.5))
    e,_=bi(F['hook1'],Hh['hook1'],W/2,1240,0.4,2.8,74,ratio=0.66,wght=800,maxw=1000);el+=e
    e,_=bi(F['hook2'],Hh['hook2'],W/2,1500,1.1,2.8,72,ratio=0.66,gold=True,wght=800);el+=e
    cues+=[(0.0,sons.impact()),(0.3,sons.whoosh(0.3)),(0.8,sons.pop())];cam.choc(0,8).push(0,2.8,1.08,1.0,W/2,780)
    t=2.9;cam.glisse(t)
    YA,YB=780,1160;n=len(d['niveaux'])
    for i,nv in enumerate(d['niveaux']):
        lf=F['niveaux'][min(i,len(F['niveaux'])-1)];lh=Hh['niveaux'][min(i,len(Hh['niveaux'])-1)]
        el+=slam(lf,lh,t,1.0,130 if len(lf)<12 else 100);cues.append((t,sons.impact()));cam.choc(t,6);t+=1.0
        mots=nv['mots'];ch=(nv['changer'][0],nv['changer'][1]);seed=30+i
        spA,_,tl=bande(mots,nv.get('taille',150),seed);spB,pos,tl=bande(mots,nv.get('taille',150),seed,ch,nv['par'])
        t0=t;dur=nv['duree'];go=t0+0.7;rev=go+dur;fin=rev+3.4
        e,_=bi(lf,lh,W/2,300,t0,fin,48,ratio=0.8,couleur=P['or_l'],wght=700,anim='fade');el+=e
        el.append(El(spA,W/2,YA,t0,fin,'slide',dx=W*0.9,duree=0.35))
        el.append(El(spB,W/2,YB,t0+0.1,fin,'slide',dx=-W*0.9,duree=0.35))
        el.append(El(texte('A',40,cle='sans',wght=800,couleur=P['or']),W/2,YA-150,t0+0.3,fin,'fade'))
        el.append(El(texte('B',40,cle='sans',wght=800,couleur=P['or']),W/2,YB-150,t0+0.4,fin,'fade'))
        e,_=bi(F['simulation'],Hh['simulation'],W/2,YB+150,t0+0.45,fin,28,ratio=0.9,couleur=(176,190,180),wght=500,anim='fade');el+=e
        av.append(lambda img,tt,a=go,du=dur:chrono_d(img,tt,a,du,W/2,1580,120))
        bx,by=W/2+pos[0],YB+pos[1]
        ap.append(lambda img,tt,a=rev,b=fin,x=bx,y=by,r=tl*0.55:contour_or(img,tt,a,x,y,r,r*1.25,0.35,b,ep=9,glow=0.35,coul=P['or']))
        ap.append(lambda img,tt,a=rev,x=bx,y=by:onde(img,tt,a,x,y,60,380,0.7))
        ap.append(lambda img,tt,a=rev:flash_or(img,tt,a,0.35,0.22))
        e,_=bi(nv['fr'],nv['he'],W/2,1560,rev+0.35,fin,56,ratio=0.72,wght=700,maxw=940);el+=e
        ap.append(lambda img,tt,a=t0,b=fin,k=i+1:progression(img,tt,a,b,n,k,W/2,1840))
        cam.push(rev,rev+0.8,1.0,1.04,bx,by).push(rev+1.9,rev+2.4,1.04,1.0,bx,by);cam.choc(rev,10)
        cues+=[(t0,sons.whoosh(0.25)),(t0+0.1,sons.whoosh(0.25)),(go,sons.montee(dur))]
        for k in range(int(dur)): cues.append((go+k,sons.tic() if k%2==0 else sons.toc()))
        cues+=[(rev,sons.impact()),(rev,sons.ding()),(rev+0.35,sons.craie(0.35))];silences.append((go,rev))
        t=fin;cam.glisse(t)
    # LEÇON SOURCÉE puis MORALE
    t1=t;dm=d.get('duree_morale',3.6);e,ins,t=lecon(d,t);el+=e;cues+=[(x,sons.whoosh(0.3)) for x in ins]
    el+=source_bas(d,t1+0.2,t+dm)
    e,_=bi(F.get('morale','Une seule lettre change le sens : chaque lettre du Sefer Torah compte.'),Hh.get('morale','אות אחת משנה את המשמעות: כל אות בספר התורה חשובה.'),W/2,H*0.44,t+0.1,t+dm,78,ratio=0.66,cle='serif_fr',gold=True,glow=True,wght=700,maxw=960);el+=e
    cues.append((t,sons.ding()));t+=dm+0.1
    e,_=bi(F['fin1'],Hh['fin1'],W/2,760,t,t+3.6,100,ratio=0.6,wght=800,couleur=(246,240,225),anim='pop');el+=e
    e,_=bi(F['cta'],Hh['cta'],W/2,1010,t+0.4,t+3.6,72,ratio=0.68,gold=True,glow=True,wght=800);el+=e
    e,_=bi(F.get('cta2','Prends ta lettre du Sefer Torah · otiyot613'),Hh.get('cta2','קחו אות בספר התורה · otiyot613'),W/2,1230,t+0.9,t+3.6,46,ratio=0.75,couleur=P['or_l'],wght=700);el+=e
    el.append(El(texte('OTIYOT 613',36,cle='sans',wght=800,couleur=P['or']),W/2,1700,t+0.9,t+3.6,'fade'))
    cues+=[(t,sons.reussite())];total=t+3.6
    cam.derive(0,total,0.006)
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=88,vol_musique=0.06,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2),'langues':'FR + HE dessous'},open(out_mp4+'.json','w'))
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,'bi',sys.argv[-1]))
