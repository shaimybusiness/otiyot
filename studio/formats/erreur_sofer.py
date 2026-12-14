# Format « L'erreur du Sofer » (catégorie 2 du master skill) — univers PARCHEMIN sur fond noir.
# Hook (lettre d'or) → 1 à 3 niveaux : deux bandes de parchemin A/B (B = simulation pédagogique avec UNE lettre changée),
# chronomètre à chiffres géants, révélation (contour or + zoom + explication) → CTA.
# Les lettres sont posées une à une par le code (police Stam) : la différence est exacte et vérifiable.
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
ENCRE=(22,17,12,255)
def bande(mots,taille,seed,changer=None,par=None,larg=980):
    """Bande de parchemin avec les mots (ordre hébreu). changer=(i_mot,i_lettre) remplacé par `par`.
    Renvoie (sprite, x,y de la lettre changée par rapport au centre, hauteur de lettre)."""
    f=font('stam',taille);gap=taille*0.42;esp=taille*0.06
    larg_l=lambda l:f.getlength(l)
    tw=sum(sum(larg_l(l) for l in m)+esp*(len(m)-1) for m in mots)+gap*(len(mots)-1)
    k=min(1.0,(larg-90)/tw)
    if k<1: return bande(mots,int(taille*k),seed,changer,par,larg)
    h=int(taille*1.9);im=parchemin(larg,h,seed);d=ImageDraw.Draw(im)
    x=larg/2+tw/2;y=h/2;pos=None
    for i,m in enumerate(mots):
        for j,l in enumerate(m):
            if changer==(i,j): l=par
            w=larg_l(l);cx=x-w/2;d.text((cx,y),l,font=f,fill=ENCRE,anchor='mm')
            if changer==(i,j): pos=(cx-larg/2,0)
            x-=w+esp
        x+=esp;x-=gap
    im=im.filter(ImageFilter.GaussianBlur(0.6))
    return to_sprite(im),pos,taille
def produire(d,lang,out_mp4):
    he=lang=='he';L=d[lang];el=[];av=[];ap=[];cues=[];cam=Camera();silences=[]
    T=lambda s,*a,**k: texte(s,*a,rtl=he,**k)
    fond_img=fond_noir_grille()*0.55
    # HOOK : une lettre d'or + la phrase
    el.append(El(texte(d.get('lettre_hook','א'),520,cle='stam',gold=True,glow=True),W/2,820,0.0,2.0,'pop',duree=0.6))
    el.append(El(T(L['hook1'],84,wght=800,cle='sans',maxw=980),W/2,1260,0.35,2.0,'reveal'))
    el.append(El(T(L['hook2'],76,gold=True,wght=800,cle='sans',maxw=980),W/2,1380,0.9,2.0,'reveal'))
    cues+=[(0.0,sons.impact()),(0.35,sons.whoosh(0.35)),(0.9,sons.pop())];cam.push(0,2.0,1.08,1.0,W/2,820)
    t=2.05;cam.glisse(t)
    YA,YB=760,1180;n=len(d['niveaux'])
    for i,nv in enumerate(d['niveaux']):
        mots=nv['mots'];ch=(nv['changer'][0],nv['changer'][1]);par=nv['par'];seed=30+i
        spA,_,tl=bande(mots,nv.get('taille',150),seed)
        spB,pos,tl=bande(mots,nv.get('taille',150),seed,ch,par)
        lab=L['niveaux'][i] if i<len(L['niveaux']) else L['niveaux'][-1]
        t0=t;dur=nv['duree'];go=t0+0.7;rev=go+dur;fin=rev+3.2
        el.append(El(T(lab,56,cle='sans',wght=700,couleur=P['or_l']),W/2,300,t0,fin,'reveal'))
        el.append(El(spA,W/2,YA,t0+0.05,fin,'slide',dx=W*0.9,duree=0.5))
        el.append(El(spB,W/2,YB,t0+0.2,fin,'slide',dx=-W*0.9,duree=0.5))
        el.append(El(texte('A',40,cle='sans',wght=700,couleur=P['or']),W/2,YA-150,t0+0.4,fin,'fade'))
        el.append(El(texte('B',40,cle='sans',wght=700,couleur=P['or']),W/2,YB-150,t0+0.55,fin,'fade'))
        el.append(El(T(L['simulation'],28,cle='sans',wght=400,couleur=(140,138,128)),W/2,YB+140,t0+0.6,fin,'fade'))
        av.append(lambda img,tt,a=go,du=dur:chrono_d(img,tt,a,du,W/2,1560,120))
        bx,by=W/2+pos[0],YB+pos[1]
        ap.append(lambda img,tt,a=rev,b=fin,x=bx,y=by,r=tl*0.55:contour_or(img,tt,a,x,y,r,r*1.25,0.45,b,ep=9,glow=0.35,coul=P['or']))
        ap.append(lambda img,tt,a=rev:flash_or(img,tt,a,0.4,0.22))
        el.append(El(T(nv[lang],58,cle='sans',wght=700,maxw=940),W/2,1520,rev+0.5,fin,'reveal'))
        ap.append(lambda img,tt,a=t0,b=fin,k=i+1:progression(img,tt,a,b,n,k,W/2,1830))
        cam.push(rev,rev+1.0,1.0,1.12,bx,by).push(rev+2.3,rev+2.9,1.12,1.0,bx,by);cam.choc(rev,8)
        cues+=[(t0,sons.whoosh(0.3)),(t0+0.2,sons.whoosh(0.3)),(go,sons.montee(dur))]
        for k in range(int(dur)): cues.append((go+k,sons.tic() if k%2==0 else sons.toc()))
        cues+=[(rev,sons.impact()),(rev,sons.ding()),(rev+0.5,sons.craie(0.4))];silences.append((go,rev))
        t=fin;cam.glisse(t)
    el.append(El(T(L['fin1'],88,wght=800,cle='sans',maxw=980),W/2,840,t+0.05,t+3.4,'pop'))
    el.append(El(T(L['cta'],72,gold=True,wght=800,cle='sans',maxw=980,glow=True),W/2,1000,t+0.5,t+3.4,'reveal'))
    el.append(El(texte('OTIYOT 613',34,cle='sans',wght=600,couleur=(150,150,142)),W/2,1700,t+0.9,t+3.4,'fade'))
    cues+=[(t,sons.reussite())];total=t+3.4
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=92,vol_musique=0.07,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2)},open(out_mp4+'.json','w'))
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,sys.argv[2],sys.argv[3]))
