# Master visuel commun (sans texte) : 1080x1920, 30 i/s. Les scènes, leurs mouvements et les fondus sont ici ; les textes de chaque langue sont posés ensuite.
import os
ROOT=os.environ.get('OTIYOT_ROOT','/home/claude/otiyot')
import cv2, numpy as np, subprocess, sys, json
W,H,FPS=1080,1920,30
IMG=ROOT+'/img/'
def load(f):
    im=cv2.imread(IMG+f,cv2.IMREAD_COLOR)
    return im
def cover(im,scale=1.18):
    h,w=im.shape[:2]; k=max(W/w,H/h)*scale
    return cv2.resize(im,(int(w*k+.5),int(h*k+.5)),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
vig=1-0.55*(((xx-W/2)/(W*0.75))**2+((yy-H*0.48)/(H*0.62))**2)
vig=np.clip(vig,0.25,1)[...,None]
ease=lambda t:t*t*(3-2*t)
def kb(base,t,z0,z1,dx0,dy0,dx1,dy1):
    # t in [0,1] ; zoom z ; décalage en fraction de la marge
    e=ease(t); z=z0+(z1-z0)*e
    bh,bw=base.shape[:2]
    sw,sh=W/z,H/z  # zone source visible (en pixels de base) pour un zoom relatif à la base
    sw=min(sw,bw);sh=min(sh,bh)
    mx,my=(bw-sw)/2,(bh-sh)/2
    cx=bw/2+(dx0+(dx1-dx0)*e)*mx; cy=bh/2+(dy0+(dy1-dy0)*e)*my
    x0,y0=cx-sw/2,cy-sh/2
    M=np.float32([[W/sw,0,-x0*W/sw],[0,H/sh,-y0*H/sh]])
    return cv2.warpAffine(base,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
# --- scènes -------------------------------------------------------------
noir=cover(load('fond-noir.webp'),1.0)
parch=cover(load('sefer-avance.webp'),1.25)
# encre : masque des lettres (alpha) aligné sur le parchemin
enc=cv2.imread(IMG+'sefer-encre.webp',cv2.IMREAD_UNCHANGED)[:,:,3]
enc=cv2.resize(enc,(parch.shape[1],parch.shape[0]),interpolation=cv2.INTER_AREA).astype(np.float32)/255
soldats=cover(load('scene-m.webp'),1.12)
plaque=cover(load('velours-plaque.webp'),1.0)
mur=cover(load('scene8-m.webp'),1.02)
logo=cover(load('velours-logo.webp'),1.06)
# lettre א dorée (Stam) pour l'accroche
from PIL import Image, ImageDraw, ImageFont, ImageFilter
def lettre_or(size=600):
    f=ImageFont.truetype(ROOT+'/fonts/StamAshkenazCLM.ttf',size)
    m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);d.text((W/2,H*0.36),'א',font=f,fill=255,anchor='mm')
    m=np.array(m).astype(np.float32)/255
    g=np.zeros((H,W,3),np.float32)
    t=np.clip((yy-H*0.28)/(H*0.28),0,1)[...,None]
    top=np.array([190,233,247],np.float32); mid=np.array([82,155,200],np.float32); bot=np.array([41,102,138],np.float32) # BGR de F7E9BE,C89B52,8A6629
    g=np.where(t<.5,top+(mid-top)*(t*2),mid+(bot-mid)*((t-.5)*2))
    glow=cv2.GaussianBlur(m,(0,0),28)[...,None]
    return g, m[...,None], glow
G,GM,GG=lettre_or()
SC=[ # (durée s, fonction t->image)
 (4.0,'accroche'),(6.5,'parchemin'),(7.0,'soldats'),(7.0,'plaque'),(6.5,'mur'),(7.0,'logo')]
XF=0.8
def scene(name,t,dur):
    u=t/dur
    if name=='accroche':
        b=kb(noir,u,1.0,1.08,0,0,0,0).astype(np.float32)
        a=np.clip((t-0.3)/1.6,0,1); a=ease(a)
        s=1.0+0.06*(1-a)
        Mg=cv2.getRotationMatrix2D((W/2,H*0.36),0,s)
        gm=cv2.warpAffine(GM,Mg,(W,H))[...,None] if GM.ndim==3 else cv2.warpAffine(GM,Mg,(W,H))
        gm=gm.reshape(H,W,1);gg=cv2.warpAffine(GG,Mg,(W,H)).reshape(H,W,1)
        b=b+gg*np.array([60,150,220],np.float32)*0.55*a
        b=b*(1-gm*a)+G*gm*a
        return b
    if name=='parchemin':
        img=parch.astype(np.float32)
        # encre noire qui se pose de haut en bas
        r=ease(min(1,u*1.15)); hh=img.shape[0]
        ramp=np.clip((r*hh*0.95-np.arange(hh)[:,None])/40,0,1).astype(np.float32)
        ink=enc*ramp
        img=img*(1-ink[...,None]*0.9)
        return kb(img,u,1.0,1.10,0,-0.6,0,0.2)
    if name=='soldats': return kb(soldats,u,1.0,1.09,0,0.3,0,-0.2).astype(np.float32)
    if name=='plaque': return kb(plaque,u,1.0,1.08,0.55,0.1,0.75,0).astype(np.float32)
    if name=='mur': return kb(mur,u,1.06,1.0,0.6,-0.2,0.4,0.1).astype(np.float32)
    if name=='logo':
        b=kb(logo,u,1.0,1.06,0,0,0,0).astype(np.float32)
        return b*0.7
def main(out):
    starts=[];t=0
    for d,n in SC: starts.append(t); t+=d-XF
    total=t+XF
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out+'.tmp.mp4'],stdin=subprocess.PIPE)
    n=int(round(total*FPS))
    for f in range(n):
        tt=f/FPS; acc=None; wsum=0
        for (d,nm),s in zip(SC,starts):
            if s-1e-6<=tt<s+d:
                w=1.0
                if tt<s+XF and s>0: w=ease((tt-s)/XF)
                im=scene(nm,tt-s,d)
                acc=im*w if acc is None else acc*(1-w)+im*w
        img=acc*vig
        # fondu d'entrée et de sortie
        g=min(1,tt/0.6,(total-tt)/0.9)
        img=np.clip(img*max(0,g),0,255).astype(np.uint8)
        p.stdin.write(img.tobytes())
    p.stdin.close();p.wait()
    import os;os.replace(out+'.tmp.mp4',out)
    json.dump({'total':total,'starts':starts,'scenes':SC,'xf':XF},open(out+'.json','w'))
if __name__=='__main__':
    if len(sys.argv)>2 and sys.argv[2]=='stills':
        for nm,tt,d in [('accroche',2.5,4),('parchemin',4,6.5),('soldats',3,7),('plaque',3,7),('mur',3,6.5),('logo',3,7)]:
            cv2.imwrite(f'/tmp/st_{nm}.jpg',np.clip(scene(nm,tt,d)*vig,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,85])
    else: main(sys.argv[1])
