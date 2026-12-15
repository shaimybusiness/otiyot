# Bibliothèque de composants motion design du Studio IA Otiyot (master skill, déc. 2026).
# Palette officielle, fonds (noir + grille en perspective, blanc + grille papier, parchemin), éléments animés
# (TEXT_REVEAL flou→net, POP, SLIDE), chronomètres (A anneau or, D chiffre géant, E segments), contour or,
# caméra (CAMERA_PUSH, SHAKE), transitions (QUESTION_TRANSITION), flash or, progression 1/3.
# Tout est calculé ici : aucun coût externe. Voir docs/references-motion.md pour l'origine de chaque composant.
import os, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
import moteur
from moteur import W, H, FPS, font, is_he, to_sprite, poser, ROOT
# ---- palette officielle (RGB pour PIL, BGR pour OpenCV) ----
P = {'noir':(8,10,9),'blanc':(255,255,255),'vert':(16,45,36),'vert_p':(7,29,22),'or':(198,161,91),'or_l':(224,191,119),'parch':(232,213,176)}
def bgr(c): return (c[2],c[1],c[0])
moteur.DEG = [(244,222,165),(224,191,119),(198,161,91),(138,106,50)]  # dégradé or du skill
def ease_out(x): x=min(1,max(0,x)); return 1-(1-x)**3
def ease_io(x): x=min(1,max(0,x)); return x*x*(3-2*x)
def back_out(x,s=1.5): x=min(1,max(0,x))-1; return 1+(s+1)*x**3+s*x**2
# ---------------- textes ----------------
def texte(t,size=80,couleur=None,gold=False,cle=None,wght=600,maxw=920,glow=False,ombre=False,lh=1.18,rtl=None):
    c = couleur or P['blanc']
    return moteur.text_sprite(t,size,key=cle,color=c,maxw=maxw,wght=wght,gold=gold,shadow=ombre,glow=glow,lh=lh,rtl=rtl)
def cadre(t,w,h,fond,bord=None,coul=(255,255,255),size=64,cle='sans',wght=700,rayon=30,ep=4,pointille=False):
    """Encadré de réponse (OUI/NON, PERMIS/INTERDIT…) dessiné à 2x puis réduit."""
    k=2;im=Image.new('RGBA',(w*k+40,h*k+40));d=ImageDraw.Draw(im)
    box=[20,20,20+w*k,20+h*k]
    if fond: d.rounded_rectangle(box,radius=rayon*k,fill=fond)
    if bord:
        if pointille:
            x0,y0,x1,y1=box;step=18*k
            for x in range(int(x0),int(x1),step): d.line([(x,y0),(min(x+step//2,x1),y0)],fill=bord,width=ep);d.line([(x,y1),(min(x+step//2,x1),y1)],fill=bord,width=ep)
            for y in range(int(y0),int(y1),step): d.line([(x0,y),(x0,min(y+step//2,y1))],fill=bord,width=ep);d.line([(x1,y),(x1,min(y+step//2,y1))],fill=bord,width=ep)
        else: d.rounded_rectangle(box,radius=rayon*k,outline=bord,width=ep*k)
    f=font(cle,size*k,wght);d.text((20+w*k/2,20+h*k/2),t,font=f,fill=tuple(coul)+(255,),anchor='mm',direction='rtl' if is_he(t) else 'ltr')
    im=im.resize((w+20,h+20),Image.LANCZOS);return to_sprite(im)
# ---------------- éléments animés ----------------
class El:
    """Un élément posé de t0 à t1. anim : 'reveal' (flou→net + montée), 'pop' (échelle avec léger rebond),
    'slide' (arrive de côté), 'fade'. sortie : fondu de sortie (s)."""
    def __init__(s,sp,cx,cy,t0,t1,anim='reveal',sortie=0.25,k=1.0,dx=0,dy=40,duree=0.45,pulse=()):
        s.sp=sp;s.cx,s.cy,s.t0,s.t1=cx,cy,t0,t1;s.anim=anim;s.so=sortie;s.k=k;s.dx=dx;s.dy=dy;s.d=duree;s.pulse=pulse
        if anim=='reveal':
            s.flous=[cv2.GaussianBlur(sp,(0,0),r) for r in (16,8,3)]
    def dessiner(s,img,t):
        if t<s.t0 or t>s.t1: return
        u=(t-s.t0)/s.d;a=ease_out(u);sp=s.sp;k=s.k;x=s.cx;y=s.cy
        if s.so and t>s.t1-s.so: a*=max(0,(s.t1-t)/s.so)
        if s.anim=='reveal':
            y+=s.dy*(1-ease_out(u))
            if u<1: sp=s.flous[min(2,int(u*3))]
        elif s.anim=='pop': k*=0.6+0.4*back_out(u)
        elif s.anim=='slide': x+=s.dx*(1-ease_out(u))
        for tp in s.pulse:
            if tp<=t<=tp+0.45: k*=1+0.1*np.sin((t-tp)/0.45*np.pi)
        poser(img,sp,x,y,a,k)
# ---------------- fonds ----------------
def _vignette(force=0.55):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    return np.clip(1-force*(((xx-W/2)/(W*0.85))**2+((yy-H*0.45)/(H*0.72))**2),0.25,1)[...,None]
def fond_noir_grille():
    """Noir profond + grille en perspective très fine (sol), halo vert forêt très discret."""
    img=np.zeros((H,W,3),np.float32)+np.array(bgr(P['noir']),np.float32)
    ov=np.zeros((H,W,3),np.uint8);hz=int(H*0.62);vx=W/2;c=(46,52,40)
    for i in range(-12,13): cv2.line(ov,(int(vx),hz),(int(vx+i*190),H),c,1,cv2.LINE_AA)
    y=hz+6;g=6.0
    while y<H: cv2.line(ov,(0,int(y)),(W,int(y)),c,1,cv2.LINE_AA);g*=1.32;y+=g
    m=np.clip((np.arange(H)-hz)/(H-hz),0,1)[:,None,None]
    img+=ov.astype(np.float32)*m*0.9
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);halo=np.exp(-(((xx-W/2)/(W*0.7))**2+((yy-H*0.42)/(H*0.35))**2))[...,None]
    img+=halo*np.array(bgr(P['vert']),np.float32)*0.9
    return np.clip(img*_vignette(0.45),0,255)
def fond_blanc_grille():
    """Blanc pur + grille papier fine, coins légèrement assombris."""
    img=np.full((H,W,3),255,np.float32)
    for x in range(0,W,54): img[:,x]-=10
    for y in range(0,H,54): img[y,:]-=10
    return np.clip(img*(0.94+0.06*_vignette(0.6)),0,255)
def parchemin(w,h,seed=1):
    """Bande de parchemin réaliste (fibres, taches, bords plus sombres), RGBA uint8."""
    rng=np.random.default_rng(seed);base=np.array(P['parch'],np.float32)
    n1=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),25)*16
    n2=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),2)*5
    fib=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),sigmaX=18,sigmaY=1.2)*7
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32);bord=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy))
    sombre=np.clip(1-bord/38,0,1)**2*55
    v=(n1+n2+fib-sombre)[...,None];rgb=np.clip(base+v*np.array([1,0.95,0.8]),0,255)
    a=np.full((h,w),255,np.uint8);out=np.dstack([rgb.astype(np.uint8),a])
    return Image.fromarray(out,'RGBA')
# ---------------- chronomètres ----------------
def _chiffre(img,n,cx,cy,size,coul,a=1.0):
    f=font('sans',size,700);m=Image.new('L',(size*2,size*2));ImageDraw.Draw(m).text((size,size),str(n),font=f,fill=255,anchor='mm')
    mm=np.asarray(m).astype(np.float32)[...,None]/255*a;x0,y0=int(cx-size),int(cy-size)
    xa,ya=max(0,x0),max(0,y0);xb,yb=min(W,x0+2*size),min(H,y0+2*size)
    if xa<xb and ya<yb: img[ya:yb,xa:xb]=img[ya:yb,xa:xb]*(1-mm[ya-y0:yb-y0,xa-x0:xb-x0])+np.array(bgr(coul),np.float32)*mm[ya-y0:yb-y0,xa-x0:xb-x0]
def chrono_a(img,t,t0,dur,cx,cy,r=110,coul_chiffre=None,piste=(60,60,60)):
    """TYPE A — anneau or qui se vide, chiffre au centre."""
    if not (t0<=t<=t0+dur+0.3): return
    u=min(1,(t-t0)/dur);a=min(1,(t-t0)/0.25)*(1 if t<=t0+dur else max(0,1-(t-t0-dur)/0.3))
    ov=img.copy();cv2.circle(ov,(int(cx),int(cy)),r,piste,8,cv2.LINE_AA)
    cv2.ellipse(ov,(int(cx),int(cy)),(r,r),-90,0,360*(1-u),bgr(P['or']),10,cv2.LINE_AA)
    if t<t0+dur:
        n=int(np.ceil(dur-(t-t0)));fr=(t-t0)%1;s=1+0.25*max(0,1-fr/0.2)
        _chiffre(ov,n,cx,cy,int(r*0.95*s),coul_chiffre or P['blanc'])
    img[:]=img*(1-a)+ov*a
def chrono_e(img,t,t0,dur,cx,cy,r=96,seg=24):
    """TYPE E — anneau de segments lumineux qui s'éteignent un à un."""
    if not (t0<=t<=t0+dur+0.3): return
    u=min(1,(t-t0)/dur);a=min(1,(t-t0)/0.2)*(1 if t<=t0+dur else max(0,1-(t-t0-dur)/0.3))
    ov=img.copy();on=int(round(seg*(1-u)))
    for i in range(seg):
        ang=-90+i*360/seg;c=bgr(P['or_l']) if i<on else (55,58,52)
        cv2.ellipse(ov,(int(cx),int(cy)),(r,r),ang,2,360/seg-4,c,12,cv2.LINE_AA)
    if t<t0+dur: _chiffre(ov,int(np.ceil(dur-(t-t0))),cx,cy,int(r*0.8),P['blanc'])
    img[:]=img*(1-a)+ov*a
def chrono_d(img,t,t0,dur,cx,cy,size=150,coul=None):
    """TYPE D — chiffre géant qui claque à chaque seconde."""
    if not (t0<=t<t0+dur): return
    e=t-t0;n=int(np.ceil(dur-e));fr=e%1;k=1.35-0.35*ease_out(fr/0.25);a=min(1,fr/0.08)*(1 if fr<0.8 else max(0,(1-fr)/0.2))
    _chiffre(img,n,cx,cy,int(size*k),coul or P['or_l'],a)
# ---------------- contour or, flash, progression ----------------
def contour_or(img,t,t0,cx,cy,rx,ry,dur=0.5,t1=1e9,ep=7,glow=1.2,coul=None):
    """GOLD_OUTLINE — ellipse dorée qui se dessine, avec halo (glow plus faible sur fond clair)."""
    if t<t0 or t>t1: return
    u=ease_io((t-t0)/dur);a=1 if t<t1-0.25 else max(0,(t1-t)/0.25);c=bgr(coul or P['or_l'])
    lay=np.zeros_like(img);cv2.ellipse(lay,(int(cx),int(cy)),(int(rx),int(ry)),0,-95,-95+360*u,c,ep,cv2.LINE_AA)
    if glow>0:
        small=cv2.resize(lay,(W//4,H//4),interpolation=cv2.INTER_AREA);g=cv2.resize(cv2.GaussianBlur(small,(0,0),5),(W,H))
        img+=g*glow*a
    m=(lay.max(axis=2,keepdims=True)/255.0)*a
    img[:]=img*(1-m)+lay/np.maximum(lay.max(axis=2,keepdims=True),1)*np.array(c,np.float32)*m
def flash_or(img,t,tf,d=0.45,force=0.35):
    if tf<=t<tf+d: img+=np.array(bgr(P['or_l']),np.float32)*(1-(t-tf)/d)*force
def progression(img,t,t0,t1,n,actif,cx,cy,fond_clair=False):
    """PROGRESS_DOTS — n pastilles, celles déjà jouées en or."""
    if not (t0<=t<=t1): return
    for i in range(n):
        x=int(cx+(i-(n-1)/2)*44);c=bgr(P['or']) if i<actif else ((205,205,200) if fond_clair else (70,72,66))
        cv2.circle(img,(x,int(cy)),9 if i==actif-1 else 7,c,-1,cv2.LINE_AA)
def plein(img,t,t0,t1,coul,a_max=0.55):
    """Assombrit / éclaircit tout l'écran (focus sur la réponse)."""
    if t0<=t<=t1: a=min(1,(t-t0)/0.3,(t1-t)/0.3)*a_max;img[:]=img*(1-a)+np.array(bgr(coul),np.float32)*a
# ---------------- caméra et transitions ----------------
class Camera:
    """CAMERA_PUSH (zooms doux vers un point), SHAKE (micro-vibration aux impacts), QUESTION_TRANSITION (glissé flou)."""
    def __init__(s): s.pushs=[];s.chocs=[];s.glisses=[]
    def push(s,t0,t1,z0,z1,cx=W/2,cy=H/2): s.pushs.append((t0,t1,z0,z1,cx,cy));return s
    def choc(s,t,force=14): s.chocs.append((t,force));return s
    def glisse(s,t,sens=1): s.glisses.append((t,sens));return s
    def appliquer(s,img,t):
        z=1.0;cx,cy=W/2,H/2
        for t0,t1,z0,z1,px,py in s.pushs:
            if t>=t0: u=ease_io((t-t0)/(t1-t0)) if t<t1 else 1.0;z=z0+(z1-z0)*u;cx,cy=px,py
        ox=oy=0.0
        for tc,f in s.chocs:
            if tc<=t<tc+0.35: d=1-(t-tc)/0.35;ox+=np.sin(t*95)*f*d;oy+=np.cos(t*80)*f*d
        flou=0
        for tg,sens in s.glisses:
            if tg-0.16<=t<=tg+0.16: v=(t-tg)/0.16;ox+=sens*(-v)*W*0.35*(1-abs(v)) ;flou=max(flou,int(70*(1-abs(v))))
        if z!=1.0 or ox or oy:
            M=np.float32([[z,0,(1-z)*cx+ox],[0,z,(1-z)*cy+oy]])
            img=cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        if flou>2: img=cv2.blur(img,(flou,1))
        return img
# ---------------- rendu ----------------
def rendre(out,total,fond_img,elements,dessins_avant=(),dessins_apres=(),camera=None,fondu_fin=0.4,fondu_debut=0.2):
    """Compose chaque image : fond → dessins_avant → éléments → dessins_apres → caméra. Écrit un MP4 1080x1920 30 i/s."""
    tmp=out+'.part.mp4'
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','22','-maxrate','1100k','-bufsize','2200k','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
    for f in range(int(round(total*FPS))):
        t=f/FPS;img=fond_img.copy()
        for d in dessins_avant: d(img,t)
        for e in elements: e.dessiner(img,t)
        for d in dessins_apres: d(img,t)
        if camera: img=camera.appliquer(img,t)
        g=min(1,(t/fondu_debut) if fondu_debut>0 else 1,(total-t)/fondu_fin)
        p.stdin.write(np.clip(img*g,0,255).astype(np.uint8).tobytes())
    p.stdin.close();p.wait();os.replace(tmp,out)
def assembler(video,wav,out):
    tmp=out+'.part.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',video,'-i',wav,'-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',tmp],check=True)
    os.replace(tmp,out)
def miniature(mp4,t,out_jpg):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(t),'-i',mp4,'-frames:v','1','-vf','scale=360:-2','-q:v','4',out_jpg],check=True)
# ================= ajouts : bilingue FR (grand) + HE (dessous, plus petit), rythme =================
def _wipe(sp,u,rtl=False,bord=60):
    """Révèle un sprite de gauche à droite (ou de droite à gauche pour l'hébreu) avec un bord doux."""
    if u>=1: return sp
    w=sp.shape[1];x=np.arange(w,dtype=np.float32)
    if rtl: x=w-1-x
    m=np.clip(((w+bord)*ease_out(u)-x)/bord,0,1)[None,:,None]
    return sp*m
class ElW(El):
    """Texte qui se dévoile en balayage (sens de lecture) avec une légère montée."""
    def __init__(s,sp,cx,cy,t0,t1,rtl=False,duree=0.5,dy=24,sortie=0.2):
        El.__init__(s,sp,cx,cy,t0,t1,'fade',sortie=sortie,dy=dy,duree=duree);s.rtl=rtl
    def dessiner(s,img,t):
        if t<s.t0 or t>s.t1: return
        u=(t-s.t0)/s.d;a=1.0
        if s.so and t>s.t1-s.so: a=max(0,(s.t1-t)/s.so)
        poser(img,_wipe(s.sp,u,s.rtl),s.cx,s.cy+s.dy*(1-ease_out(u)),a,1.0)
def bi(fr,he,cx,cy,t0,t1,size=80,ratio=0.6,cle='sans',cle_he=None,couleur=None,couleur_he=None,gold=False,wght=700,maxw=940,anim='wipe',ecart=None,retard=0.18,glow=False):
    """Deux éléments : le français en grand, l'hébreu juste en dessous en plus petit. Renvoie (liste d'éléments, y du bas)."""
    cf=couleur or P['blanc'];ch=couleur_he or cf
    a=texte(fr,size,couleur=cf,gold=gold,cle=cle,wght=wght,maxw=maxw,glow=glow,rtl=False)
    kh=cle_he or ('serif_he' if cle in ('serif_fr',None) else cle)
    b=texte(he,int(size*ratio),couleur=ch,gold=gold,cle=kh,wght=wght,maxw=maxw,rtl=True)
    ha=a.shape[0]-120;hb=b.shape[0]-120;e=ecart if ecart is not None else size*0.28
    ya=cy-(hb+e)/2;yb=ya+ha/2+e+hb/2
    if anim=='wipe': els=[ElW(a,cx,ya,t0,t1),ElW(b,cx,yb,t0+retard,t1,rtl=True)]
    else: els=[El(a,cx,ya,t0,t1,anim),El(b,cx,yb,t0+retard,t1,anim)]
    return els,yb+hb/2
def cadre_bi(fr,he,w,h,fond,bord=None,coul=(255,255,255),size=60,ratio=0.62,rayon=28,ep=3,pointille=False):
    """Encadré de réponse bilingue : français en grand, hébreu en dessous plus petit, dans le même carré."""
    k=2;im=Image.new('RGBA',(w*k+40,h*k+40));d=ImageDraw.Draw(im);box=[20,20,20+w*k,20+h*k]
    if fond: d.rounded_rectangle(box,radius=rayon*k,fill=fond)
    if bord:
        if pointille:
            x0,y0,x1,y1=box;st=18*k
            for x in range(int(x0),int(x1),st): d.line([(x,y0),(min(x+st//2,x1),y0)],fill=bord,width=ep*k);d.line([(x,y1),(min(x+st//2,x1),y1)],fill=bord,width=ep*k)
            for y in range(int(y0),int(y1),st): d.line([(x0,y),(x0,min(y+st//2,y1))],fill=bord,width=ep*k);d.line([(x1,y),(x1,min(y+st//2,y1))],fill=bord,width=ep*k)
        else: d.rounded_rectangle(box,radius=rayon*k,outline=bord,width=ep*k)
    f1=font('sans',size*k,800);f2=font('sans',int(size*ratio)*k,600)
    d.text((20+w*k/2,20+h*k*0.40),fr,font=f1,fill=tuple(coul)+(255,),anchor='mm')
    d.text((20+w*k/2,20+h*k*0.76),he,font=f2,fill=tuple(coul)+(215,),anchor='mm',direction='rtl')
    im=im.resize((w+20,h+20),Image.LANCZOS);return to_sprite(im)
def onde(img,t,t0,cx,cy,r0=80,r1=420,d=0.7,coul=None,ep=4):
    """TAP_RIPPLE : anneau qui s'élargit et s'efface."""
    if not (t0<=t<t0+d): return
    u=(t-t0)/d;r=int(r0+(r1-r0)*ease_out(u));a=(1-u)**1.5
    ov=img.copy();cv2.circle(ov,(int(cx),int(cy)),r,bgr(coul or P['or_l']),ep,cv2.LINE_AA);img[:]=img*(1-a)+ov*a
def grille_anim(img,t,vitesse=60,clair=False):
    """Grille en perspective qui défile vers le spectateur (fond vivant)."""
    hz=int(H*0.64);c=(205,205,198) if clair else (52,58,46);vx=W/2
    for i in range(-12,13): cv2.line(img,(int(vx),hz),(int(vx+i*190),H),c,1,cv2.LINE_AA)
    ph=(t*vitesse/40)%1
    for k in range(18):
        z=(k+ph)/18;y=hz+(H-hz)*z**2.2
        cv2.line(img,(0,int(y)),(W,int(y)),c,1,cv2.LINE_AA)
def slam(fr,he,t0,d=0.7,size=150,coul=None,cle='sans'):
    """Titre plein écran qui claque (NIVEAU 2…) : grossit puis s'efface très vite."""
    els,_=bi(fr,he,W/2,H*0.47,t0,t0+d,size,ratio=0.5,cle=cle,couleur=coul or P['or_l'],anim='pop',retard=0.06)
    for e in els: e.so=0.18;e.d=0.22
    return els
def _camera_beat(s,bpm,t0,t1,force=0.012): s.beats=getattr(s,'beats',[])+[(bpm,t0,t1,force)];return s
Camera.beat=_camera_beat
_app0=Camera.appliquer
def _appliquer(s,img,t):
    z=1.0
    for bpm,t0,t1,f in getattr(s,'beats',[]):
        if t0<=t<t1: ph=((t-t0)*bpm/60)%1;z+=f*max(0,1-ph/0.35)**2
    for t0,t1,amp in getattr(s,'derives',[]):
        if t0<=t<t1: z+=amp*np.sin((t-t0)*0.9)
    if z!=1.0:
        M=np.float32([[z,0,(1-z)*W/2],[0,z,(1-z)*H/2]]);img=cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return _app0(s,img,t)
Camera.appliquer=_appliquer
def _camera_derive(s,t0,t1,amp=0.012): s.derives=getattr(s,'derives',[])+[(t0,t1,amp)];return s
Camera.derive=_camera_derive
# ================= style « tableau vert » (préféré de Shai) : fond vert forêt propre, lumière douce, poussière d'or =================
def fond_vert():
    """Vert forêt profond, dégradé doux + grain très fin (comme un tableau de qualité), sans carreaux."""
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    haut=np.array(bgr((24,62,49)),np.float32);bas=np.array(bgr((9,30,23)),np.float32)
    t=(yy/H)[...,None];img=haut*(1-t)+bas*t
    rng=np.random.default_rng(5);g=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),1.2)*3.0+cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),60)*10
    img+=g[...,None]*np.array([0.8,1.0,0.85],np.float32)
    return np.clip(img*_vignette(0.5),0,255)
_HALO=None
def lumiere(img,t,force=1.0):
    """Halo doré très doux qui se déplace lentement (respiration de la lumière)."""
    global _HALO
    if _HALO is None:
        yy,xx=np.mgrid[0:H//4,0:W//4].astype(np.float32);_HALO=(xx,yy)
    xx,yy=_HALO;cx=W/8+W/10*np.sin(t*0.35);cy=H/9+H/14*np.cos(t*0.27)
    h=np.exp(-(((xx-cx)/(W/7))**2+((yy-cy)/(H/9))**2))*0.10*force
    img+=cv2.resize(h,(W,H))[...,None]*np.array(bgr(P['or_l']),np.float32)
_POUSS=None
def poussiere(img,t,n=55):
    """Poussière d'or qui flotte lentement (très discrète)."""
    global _POUSS
    if _POUSS is None:
        r=np.random.default_rng(11);_POUSS=(r.uniform(0,W,n),r.uniform(0,H,n),r.uniform(0.6,2.2,n),r.uniform(8,26,n),r.uniform(0,6.28,n))
    x0,y0,s,v,ph=_POUSS
    ys=(y0-t*v)%H;xs=x0+np.sin(t*0.5+ph)*14
    for x,y,r,p in zip(xs,ys,s,ph):
        a=0.35+0.35*np.sin(t*1.3+p)
        cv2.circle(img,(int(x),int(y)),max(1,int(r)),tuple(float(c)*a for c in bgr(P['or_l'])),-1,cv2.LINE_AA)
def balayage(sp,t,t0,d=1.2):
    """LIGHT_SWEEP : reflet clair qui traverse un texte doré (renvoie un sprite modifié)."""
    if not (t0<=t<t0+d): return sp
    u=(t-t0)/d;w=sp.shape[1];x=np.arange(w,dtype=np.float32);c=(u*1.4-0.2)*w
    m=np.exp(-((x-c)/(w*0.08))**2)[None,:,None]*0.6
    out=sp.copy();out[...,:3]=np.minimum(out[...,3:4],out[...,:3]+m*out[...,3:4]);return out
# ================= leçon sourcée (exigence de fond) =================
def lecon(d,t,size=70):
    """Écrans d'enseignement avant la morale. d['lecon'] = [{fr,he,duree,lettre?}], facultatif (pas de lettre hébraïque dans fr : la police serif ne l'a pas ; utiliser lettre) ; d['fr'|'he']['source'] en bas.
    Renvoie (éléments, instants d'apparition, nouvel instant t)."""
    els=[];inst=[]
    L=d.get('lecon',[])
    if not L: return els,inst,t
    t0=t
    for e in L:
        du=e.get('duree',4.2)
        x,_=bi(e['fr'],e['he'],W/2,H*(0.53 if e.get('lettre') else 0.46),t+0.1,t+du,size,ratio=0.7,cle='serif_fr',couleur=(246,240,225),wght=600,maxw=900)
        els+=x;inst.append(t)
        if e.get('lettre'): els.append(El(texte(e['lettre'],260,cle='stam',gold=True,glow=True),W/2,590,t+0.1,t+du,'pop'))
        t+=du
    if d['fr'].get('etiquette_lecon'):
        x,_=bi(d['fr']['etiquette_lecon'],d['he']['etiquette_lecon'],W/2,330,t0,t,44,ratio=0.8,couleur=P['or_l'],wght=700,anim='fade');els+=x
    return els,inst,t
def source_bas(d,t0,t1):
    """Source de l'enseignement, petite, sous la leçon et la morale."""
    if not d['fr'].get('source'): return []
    return bi(d['fr']['source'],d['he']['source'],W/2,1470,t0,t1,32,ratio=0.9,couleur=(176,190,180),wght=500,anim='fade')[0]
