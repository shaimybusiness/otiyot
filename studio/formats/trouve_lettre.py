# Format « 3 secondes pour trouver » (catégorie 3 du master skill) — univers FULL BLACK.
# Hook → consigne → 1 à 3 niveaux (grilles de lettres Stam, chronomètre à segments, révélation : contour or + zoom) → CTA.
# La lettre différente est placée au hasard (jamais au centre) ; sa position est écrite dans les métadonnées (.json).
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
GRILLES={20:(4,5),30:(5,6),48:(6,8),60:(6,10),96:(8,12),150:(10,15)}
def grille(n,cible,leurre,rng,larg=940,haut=1060):
    cols,rows=GRILLES.get(n,(int(np.sqrt(n*0.66)),int(np.ceil(n/int(np.sqrt(n*0.66))))))
    cw,ch=larg/cols,haut/rows;size=int(min(cw,ch)*0.84)
    # position de la cible : hors du tiers central
    cand=[(r,c) for r in range(rows) for c in range(cols) if not (rows*0.33<=r<rows*0.67 and cols*0.33<=c<cols*0.67)]
    rc=cand[rng.integers(len(cand))]
    im=Image.new('RGBA',(int(larg),int(haut)));d=ImageDraw.Draw(im);f=font('stam',size)
    for r in range(rows):
        for c in range(cols):
            x=(c+0.5)*cw;y=(r+0.5)*ch
            d.text((x,y),cible if (r,c)==rc else leurre,font=f,fill=(240,238,230,255),anchor='mm')
    return to_sprite(im),((rc[1]+0.5)*cw-larg/2,(rc[0]+0.5)*ch-haut/2),size,{'ligne':rc[0]+1,'colonne':rc[1]+1,'lignes':rows,'colonnes':cols}
def produire(d,lang,out_mp4):
    he=lang=='he';L=d[lang];rng=np.random.default_rng(d.get('graine',7));el=[];av=[];ap=[];cues=[];cam=Camera();meta=[]
    fond_img=fond_noir_grille();GX,GY=W/2,1060
    # HOOK (0-1,4 s)
    el.append(El(texte(L['hook1'],112,wght=800,cle='sans',maxw=980),W/2,820,0.05,1.45,'pop'))
    el.append(El(texte(L['hook2'],120,gold=True,wght=800,cle='sans',maxw=980,glow=True),W/2,960,0.35,1.45,'pop'))
    cues+=[(0.0,sons.impact()),(0.35,sons.whoosh(0.3))];cam.push(0,1.4,1.06,1.0)
    # CONSIGNE (1,4-2,9 s)
    t=1.45
    el.append(El(texte(L['consigne'],70,wght=700,cle='sans',maxw=960,rtl=he),W/2,700,t,t+1.5,'reveal'))
    el.append(El(texte(d['niveaux'][0]['cible'],420,cle='stam',gold=True,glow=True),W/2,1050,t+0.25,t+1.5,'pop'))
    cues+=[(t,sons.whoosh(0.3)),(t+0.25,sons.pop())]
    t+=1.55;cam.glisse(t)
    silences=[]
    for i,nv in enumerate(d['niveaux']):
        sp,(ox,oy),size,pos=grille(nv['n'],nv['cible'],nv['leurre'],rng);meta.append(pos)
        lab=L['dernier'] if (i==len(d['niveaux'])-1 and i>0) else L['niveau'].format(n=i+1)
        t0=t;dur=nv['duree'];rev=t0+0.55+dur;fin=rev+1.5
        el.append(El(texte(lab,54,cle='sans',wght=700,couleur=P['or_l']),W/2,250,t0,fin,'reveal'))
        el.append(El(texte(L['consigne_court'].format(c=nv['cible']),48,cle='sans',wght=500,couleur=(200,200,192),rtl=he),W/2,335,t0+0.1,fin,'fade'))
        el.append(El(sp,GX,GY,t0+0.1,fin,'pop',duree=0.35))
        tx,ty=GX+ox,GY+oy
        ap.append(lambda img,tt,a=rev,b=fin:plein(img,tt,a,b-0.05,P['noir'],0.62))
        el2=El(texte(nv['cible'],size,cle='stam',gold=True,glow=True),tx,ty,rev,fin,'fade',duree=0.15,pulse=(rev,))
        ap.append(lambda img,tt,e=el2:e.dessiner(img,tt))
        ap.append(lambda img,tt,a=rev,b=fin,x=tx,y=ty,r=size*0.72:contour_or(img,tt,a,x,y,r,r*1.1,0.4,b))
        av.append(lambda img,tt,a=t0+0.55,du=dur:chrono_e(img,tt,a,du,W/2,1700,84))
        ap.append(lambda img,tt,a=t0,b=fin,k=i+1,n=len(d['niveaux']):progression(img,tt,a,b,n,k,W/2,1830))
        ap.append(lambda img,tt,a=rev:flash_or(img,tt,a,0.4,0.25))
        cam.push(rev,rev+1.2,1.0,1.18,tx,ty).push(fin-0.02,fin,1.0,1.0);cam.choc(rev,10)
        cues+=[(t0+0.1,sons.whoosh(0.3)),(t0+0.55,sons.montee(dur))]
        for k in range(int(dur)): cues.append((t0+0.55+k,sons.tic() if k%2==0 else sons.toc()))
        cues+=[(rev,sons.impact()),(rev,sons.ding())];silences.append((t0+0.55,rev))
        t=fin;cam.glisse(t)
    # CTA
    el.append(El(texte(L['fin1'],92,wght=800,cle='sans',maxw=980),W/2,820,t+0.05,t+3.2,'pop'))
    el.append(El(texte(L['cta'],78,gold=True,wght=800,cle='sans',maxw=980,glow=True),W/2,980,t+0.5,t+3.2,'reveal'))
    el.append(El(texte('OTIYOT 613',34,cle='sans',wght=600,couleur=(150,150,142)),W/2,1700,t+0.9,t+3.2,'fade'))
    cues+=[(t,sons.reussite()),(t+0.5,sons.pop())];total=t+3.2
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=108,vol_musique=0.08,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2),'reponses':meta},open(out_mp4+'.json','w'),ensure_ascii=False)
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,sys.argv[2],sys.argv[3]))
