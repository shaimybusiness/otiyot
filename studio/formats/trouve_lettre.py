# Format « 3 secondes pour trouver » (catégorie 3 du master skill) — univers FULL BLACK, UNE vidéo bilingue
# (français en grand, hébreu juste en dessous plus petit).
# Rythme : hook qui claque → consigne → pour chaque niveau : titre plein écran (NIVEAU 2) → grille de lettres Stam,
# chrono à segments, ondes à chaque seconde → révélation (assombrissement, contour or, zoom, choc) → CTA.
# La lettre différente est placée au hasard (jamais au centre) ; sa position est écrite dans <sortie>.json.
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from composants import *
import sons
GRILLES={20:(4,5),30:(5,6),48:(6,8),60:(6,10),96:(8,12),150:(10,15)}
def grille(n,cible,leurre,rng,larg=940,haut=1060):
    cols,rows=GRILLES.get(n,(int(np.sqrt(n*0.66)),int(np.ceil(n/int(np.sqrt(n*0.66))))))
    cw,ch=larg/cols,haut/rows;size=int(min(cw,ch)*0.84)
    cand=[(r,c) for r in range(rows) for c in range(cols) if not (rows*0.33<=r<rows*0.67 and cols*0.33<=c<cols*0.67)]
    rc=cand[rng.integers(len(cand))]
    im=Image.new('RGBA',(int(larg),int(haut)));d=ImageDraw.Draw(im);f=font('stam',size)
    for r in range(rows):
        for c in range(cols):
            d.text(((c+0.5)*cw,(r+0.5)*ch),cible if (r,c)==rc else leurre,font=f,fill=(246,240,225,255),anchor='mm')
    return to_sprite(im),((rc[1]+0.5)*cw-larg/2,(rc[0]+0.5)*ch-haut/2),size,{'ligne':rc[0]+1,'colonne':rc[1]+1,'lignes':rows,'colonnes':cols}
def produire(d,lang,out_mp4):
    F=d['fr'];Hh=d['he'];rng=np.random.default_rng(d.get('graine',7));el=[];av=[];ap=[];cues=[];cam=Camera();meta=[];BPM=118
    fond_img=fond_vert();GX,GY=W/2,1080
    av.append(lambda img,t:lumiere(img,t));av.append(lambda img,t:poussiere(img,t))
    # HOOK (0-1,3 s) : deux coups
    e,_=bi(F['hook1'],Hh['hook1'],W/2,H*0.42,0.0,2.3,120,ratio=0.6,wght=800,couleur=(246,240,225),anim='pop',retard=0.05);el+=e
    e,_=bi(F['hook2'],Hh['hook2'],W/2,H*0.56,0.5,2.3,124,ratio=0.6,gold=True,glow=True,wght=800,anim='pop',retard=0.05);el+=e
    cues+=[(0.0,sons.impact()),(0.5,sons.impact())];cam.choc(0,8).choc(0.5,8).push(0,2.3,1.06,1.0)
    t=2.4;cam.glisse(t)
    # CONSIGNE
    e,_=bi(F['consigne'],Hh['consigne'],W/2,640,t,t+2.6,68,ratio=0.68,wght=700,couleur=(246,240,225));el+=e
    el.append(El(texte(d['niveaux'][0]['cible'],420,cle='stam',gold=True,glow=True),W/2,1180,t+0.4,t+2.6,'pop'))
    cues+=[(t,sons.whoosh(0.3)),(t+0.4,sons.pop())];t+=2.7
    silences=[];n=len(d['niveaux'])
    for i,nv in enumerate(d['niveaux']):
        # titre plein écran qui claque
        lab_f=F['dernier'] if (i==n-1 and i>0) else F['niveau'].format(n=i+1)
        lab_h=Hh['dernier'] if (i==n-1 and i>0) else Hh['niveau'].format(n=i+1)
        el+=slam(lab_f,lab_h,t,1.0,140 if len(lab_f)<12 else 96);cues+=[(t,sons.impact())];cam.choc(t,6);t+=1.0
        sp,(ox,oy),size,pos=grille(nv['n'],nv['cible'],nv['leurre'],rng);meta.append(pos)
        t0=t;dur=nv['duree'];go=t0+0.5;rev=go+dur;fin=rev+2.2
        e,_=bi(F['consigne_court'].format(c=nv['cible']),Hh['consigne_court'].format(c=nv['cible']),W/2,330,t0,fin,52,ratio=0.75,couleur=P['or_l'],wght=700,anim='fade');el+=e
        el.append(El(sp,GX,GY,t0,fin,'pop',duree=0.28))
        tx,ty=GX+ox,GY+oy
        ap.append(lambda img,tt,a=rev,b=fin:plein(img,tt,a,b-0.05,P['vert_p'],0.6))
        el2=El(texte(nv['cible'],size,cle='stam',gold=True,glow=True),tx,ty,rev,fin,'fade',duree=0.12,pulse=(rev,))
        ap.append(lambda img,tt,e=el2:e.dessiner(img,tt))
        ap.append(lambda img,tt,a=rev,b=fin,x=tx,y=ty,r=size*0.72:contour_or(img,tt,a,x,y,r,r*1.1,0.3,b))
        ap.append(lambda img,tt,a=rev,x=tx,y=ty:onde(img,tt,a,x,y,60,360,0.7))
        av.append(lambda img,tt,a=go,du=dur:chrono_e(img,tt,a,du,W/2,1720,80))
        for k in range(int(dur)): ap.append(lambda img,tt,a=go+k:onde(img,tt,a,W/2,1720,80,150,0.45,P['or'],2))
        ap.append(lambda img,tt,a=t0,b=fin,k=i+1:progression(img,tt,a,b,n,k,W/2,1840))
        ap.append(lambda img,tt,a=rev:flash_or(img,tt,a,0.35,0.28))
        cam.push(rev,rev+0.9,1.0,1.2,tx,ty).push(fin-0.02,fin,1.0,1.0);cam.choc(rev,12)
        cues+=[(t0,sons.whoosh(0.25)),(go,sons.montee(dur))]
        for k in range(int(dur)): cues.append((go+k,sons.tic() if k%2==0 else sons.toc()))
        cues+=[(rev,sons.impact()),(rev,sons.ding())];silences.append((go,rev))
        t=fin;cam.glisse(t)
    # LEÇON SOURCÉE puis MORALE
    tl=t;dm=d.get('duree_morale',3.4);e,ins,t=lecon(d,t);el+=e;cues+=[(x,sons.whoosh(0.3)) for x in ins]
    el+=source_bas(d,tl+0.2,t+dm)
    e,_=bi(F.get('morale','Un œil attentif : c’est le premier outil du Sofer.'),Hh.get('morale','עין חדה: הכלי הראשון של הסופר.'),W/2,H*0.44,t+0.1,t+dm,80,ratio=0.66,cle='serif_fr',gold=True,glow=True,wght=700,maxw=960);el+=e
    cues.append((t,sons.ding()));t+=dm+0.1
    # CTA
    e,_=bi(F['fin1'],Hh['fin1'],W/2,760,t,t+3.6,100,ratio=0.62,wght=800,couleur=(246,240,225),anim='pop');el+=e
    e,_=bi(F['cta'],Hh['cta'],W/2,1010,t+0.4,t+3.6,80,ratio=0.66,gold=True,glow=True,wght=800);el+=e
    e,_=bi(F.get('cta2','Prends ta lettre du Sefer Torah · otiyot613'),Hh.get('cta2','קחו אות בספר התורה · otiyot613'),W/2,1230,t+0.9,t+3.6,46,ratio=0.75,couleur=P['or_l'],wght=700);el+=e
    el.append(El(texte('OTIYOT 613',36,cle='sans',wght=800,couleur=P['or']),W/2,1700,t+0.9,t+3.6,'fade'))
    cues+=[(t,sons.reussite()),(t+0.4,sons.pop())];total=t+3.6
    cam.derive(0,total,0.006)
    vid=out_mp4+'.v.mp4';rendre(vid,total,fond_img,el,av,ap,cam)
    wav=out_mp4+'.wav';sons.mixer2(total,cues,wav,bpm=100,vol_musique=0.06,silences=silences)
    assembler(vid,wav,out_mp4);os.remove(vid);os.remove(wav)
    json.dump({'duree':round(total,2),'langues':'FR + HE dessous','reponses':meta},open(out_mp4+'.json','w'),ensure_ascii=False)
    return total
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));print(produire(d,'bi',sys.argv[-1]))
