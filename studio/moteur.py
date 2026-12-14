# Moteur de motion design Otiyot : des calques (textes, boutons, images, minuteur, cercles) animés par le code,
# composés image par image et exportés en MP4 1080x1920. Les vidéos se décrivent par des données (voir formats/).
import os, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT=os.environ.get('OTIYOT_ROOT','/home/claude/otiyot')
W,H,FPS=1080,1920,30
_FD=os.path.join(os.path.dirname(os.path.abspath(__file__)),'fonts')
def _f(n): p='/root/.fonts/'+n; return p if os.path.exists(p) else os.path.join(_FD,n)
FONTS={'serif_fr':_f('CormorantGaramond[wght].ttf'),'serif_he':_f('FrankRuhlLibre[wght].ttf'),
       'sans':_f('Heebo[wght].ttf'),'david':_f('DavidLibre-Bold.ttf'),'stam':ROOT+'/fonts/StamAshkenazCLM.ttf'}
VERT=(13,48,40);OR=(200,155,82);OR_C=(230,201,126);IVOIRE=(248,245,237);CREME=(234,219,195);NOIR=(10,10,10)
DEG=[(247,233,190),(230,201,126),(200,155,82),(138,102,41)]
def font(key,size,wght=None):
    f=ImageFont.truetype(FONTS.get(key,key),size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f
def ease_out(x): x=min(1,max(0,x)); return 1-(1-x)**3
def ease_io(x): x=min(1,max(0,x)); return x*x*(3-2*x)
def is_he(t): return any('֐'<=c<='׿' for c in t)
# ---------- sprites (RGBA uint8 -> float32 prémultiplié) ----------
def to_sprite(im):
    a=np.asarray(im.convert('RGBA')).astype(np.float32)/255
    rgb=a[...,:3][...,::-1]*a[...,3:4]  # BGR prémultiplié
    return np.concatenate([rgb,a[...,3:4]],axis=2)
def gold_fill(mask):
    w,h=mask.size;bb=mask.getbbox() or (0,0,w,h)
    grad=Image.new('RGB',(1,256))
    for i in range(256):
        u=i/255;st=[0,.35,.7,1]
        for k in range(3):
            if st[k]<=u<=st[k+1]:
                a=(u-st[k])/(st[k+1]-st[k]);grad.putpixel((0,i),tuple(int(DEG[k][j]+(DEG[k+1][j]-DEG[k][j])*a) for j in range(3)));break
    g=Image.new('RGB',(w,h),DEG[1]);g.paste(grad.resize((w,max(1,bb[3]-bb[1]))),(0,bb[1]))
    out=Image.new('RGBA',(w,h));out.paste(g,(0,0),mask);return out
def text_sprite(text,size=80,key=None,color=IVOIRE,maxw=900,wght=500,gold=False,shadow=True,align='center',lh=1.22,glow=False,panneau=False,rtl=None):
    rtl=is_he(text) if rtl is None else rtl;direction='rtl' if rtl else 'ltr'
    key=key or ('serif_he' if rtl else 'serif_fr')
    f=font(key,size,wght);tmp=ImageDraw.Draw(Image.new('L',(1,1)))
    lines=[]
    for para in text.split('\n'):
        cur=''
        for w in para.split(' '):
            t=(cur+' '+w).strip()
            if tmp.textlength(t,font=f,direction=direction)<=maxw or not cur: cur=t
            else: lines.append(cur);cur=w
        lines.append(cur)
    pad=60;lw=int(max(tmp.textlength(l,font=f,direction=direction) for l in lines))+2*pad
    hh=int(len(lines)*size*lh+2*pad)
    mask=Image.new('L',(lw,hh));d=ImageDraw.Draw(mask);y=pad+size*lh/2
    for l in lines:
        x=lw/2 if align=='center' else (lw-pad if rtl else pad)
        anc='mm' if align=='center' else ('rm' if rtl else 'lm')
        d.text((x,y),l,font=f,fill=255,anchor=anc,direction=direction);y+=size*lh
    im=Image.new('RGBA',(lw,hh))
    if panneau:
        lw2,hh2=max(lw,maxw+120),hh+40;im=Image.new('RGBA',(lw2,hh2));big=Image.new('L',(lw2,hh2));big.paste(mask,((lw2-lw)//2,20));mask=big;lw,hh=lw2,hh2
        d2=ImageDraw.Draw(im);d2.rounded_rectangle([12,12,lw-12,hh-12],radius=44,fill=(8,22,17,150),outline=(200,155,82,110),width=2)
    if shadow:
        sh=mask.filter(ImageFilter.GaussianBlur(10)).point(lambda v:int(v*.7));s=Image.new('RGBA',(lw,hh),(0,0,0,0));s.putalpha(sh);im=Image.alpha_composite(im,s)
    if glow:
        gl=mask.filter(ImageFilter.GaussianBlur(18)).point(lambda v:int(v*.45));g=Image.new('RGBA',(lw,hh),(230,190,110,0));g.putalpha(gl);im=Image.alpha_composite(im,g)
    if gold: im=Image.alpha_composite(im,gold_fill(mask))
    else:
        c=Image.new('RGBA',(lw,hh),tuple(color)+(0,));c.putalpha(mask);im=Image.alpha_composite(im,c)
    return to_sprite(im)
def pill_sprite(text,w=380,h=130,fill=(255,255,255,18),border=(230,201,126,170),color=IVOIRE,size=66,key='sans',wght=700):
    sc=2;im=Image.new('RGBA',(w*sc+40,h*sc+40));d=ImageDraw.Draw(im)
    d.rounded_rectangle([20,20,20+w*sc,20+h*sc],radius=h*sc//2,fill=fill,outline=border,width=3*sc)
    f=font(key,size*sc,wght);d.text((20+w*sc/2,20+h*sc/2),text,font=f,fill=tuple(color)+(255,),anchor='mm',direction='rtl' if is_he(text) else 'ltr')
    im=im.resize((w+20,h+20),Image.LANCZOS);return to_sprite(im)
def image_sprite(path,w,h,radius=40,border=True):
    im=Image.open(path).convert('RGB');k=max(w/im.width,h/im.height);im=im.resize((int(im.width*k)+1,int(im.height*k)+1),Image.LANCZOS)
    x0=(im.width-w)//2;y0=(im.height-h)//2;im=im.crop((x0,y0,x0+w,y0+h))
    m=Image.new('L',(w,h));ImageDraw.Draw(m).rounded_rectangle([0,0,w-1,h-1],radius=radius,fill=255)
    out=Image.new('RGBA',(w+60,h+60));sh=Image.new('L',(w+60,h+60));ImageDraw.Draw(sh).rounded_rectangle([30,40,30+w,40+h],radius=radius,fill=160);sh=sh.filter(ImageFilter.GaussianBlur(18))
    s=Image.new('RGBA',out.size,(0,0,0,0));s.putalpha(sh);out=Image.alpha_composite(out,s)
    rgba=im.convert('RGBA');rgba.putalpha(m);out.alpha_composite(rgba,(30,30))
    if border:
        d=ImageDraw.Draw(out);d.rounded_rectangle([30,30,30+w-1,30+h-1],radius=radius,outline=(200,155,82,150),width=3)
    return to_sprite(out)
# ---------- fonds ----------
def fond(kind='vert',img=None,dark=0.55):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    vig=np.clip(1-0.6*(((xx-W/2)/(W*0.8))**2+((yy-H*0.45)/(H*0.7))**2),0.3,1)[...,None]
    if img:
        im=cv2.imread(img);k=max(W/im.shape[1],H/im.shape[0]);im=cv2.resize(im,(int(im.shape[1]*k)+1,int(im.shape[0]*k)+1),interpolation=cv2.INTER_AREA)
        y0=(im.shape[0]-H)//2;x0=(im.shape[1]-W)//2;b=im[y0:y0+H,x0:x0+W].astype(np.float32)*dark
    elif kind=='tableau':
        rng=np.random.default_rng(4);n=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),2.2)*7+cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),40)*30
        b=np.stack([30+n*.7,52+n,40+n*.8],2)  # BGR vert tableau
    elif kind=='noir': b=np.full((H,W,3),14,np.float32)
    else: b=np.full((H,W,3),(40,48,13),np.float32)  # BGR de #0D3028
    return np.clip(b*vig,0,255)
# ---------- calques ----------
class Calque:
    def __init__(s,sprite,cx,cy,t0,t1,entree='monte',sortie=0.3,echelle=1.0,dy=34,pulse=None):
        s.sp=sprite;s.cx,s.cy,s.t0,s.t1=cx,cy,t0,t1;s.e=entree;s.so=sortie;s.k=echelle;s.dy=dy;s.pulse=pulse
    def etat(s,t):
        if t<s.t0 or t>s.t1: return None
        u=(t-s.t0)/0.5;a=ease_out(u)
        if s.so and t>s.t1-s.so: a*=max(0,(s.t1-t)/s.so)
        k=s.k;dy=0
        if s.e=='monte': dy=s.dy*(1-ease_out(u))
        elif s.e=='pop': k*= 0.86+0.14*ease_out((t-s.t0)/0.35)+0.05*np.sin(min(1,(t-s.t0)/0.35)*np.pi)
        elif s.e=='fondu': pass
        if s.pulse and s.pulse[0]<=t<=s.pulse[0]+0.5: k*=1+0.08*np.sin((t-s.pulse[0])/0.5*np.pi)
        return a,k,dy
def poser(img,sp,cx,cy,a,k):
    if a<=0.003: return
    if abs(k-1)>0.002: sp=cv2.resize(sp,(max(1,int(sp.shape[1]*k)),max(1,int(sp.shape[0]*k))),interpolation=cv2.INTER_LINEAR)
    h,w=sp.shape[:2];x0=int(cx-w/2);y0=int(cy-h/2)
    xa,ya=max(0,x0),max(0,y0);xb,yb=min(W,x0+w),min(H,y0+h)
    if xa>=xb or ya>=yb: return
    s=sp[ya-y0:yb-y0,xa-x0:xb-x0]
    img[ya:yb,xa:xb]=img[ya:yb,xa:xb]*(1-s[...,3:4]*a)+s[...,:3]*255*a
# ---------- éléments dessinés à chaque image ----------
def minuteur(img,t,t0,dur,cx,cy,r=118):
    if not (t0<=t<=t0+dur+0.35): return
    u=min(1,(t-t0)/dur);a=min(1,(t-t0)/0.3)*(1 if t<=t0+dur else max(0,1-(t-t0-dur)/0.35))
    ov=img.copy()
    cv2.circle(ov,(int(cx),int(cy)),r,(70,92,60),10,cv2.LINE_AA)
    cv2.ellipse(ov,(int(cx),int(cy)),(r,r),-90,0,360*(1-u),(82,155,200),12,cv2.LINE_AA)
    n=max(1,int(np.ceil(dur-(t-t0)))) if t<t0+dur else 0
    if n:
        f=font('sans',120,700);m=Image.new('L',(300,300));ImageDraw.Draw(m).text((150,150),str(n),font=f,fill=255,anchor='mm')
        mm=np.asarray(m).astype(np.float32)[...,None]/255
        x0,y0=int(cx-150),int(cy-150);ov[y0:y0+300,x0:x0+300]=ov[y0:y0+300,x0:x0+300]*(1-mm)+np.array(IVOIRE[::-1],np.float32)*mm
    img[:]=img*(1-a)+ov*a
def cercle(img,t,t0,cx,cy,rx,ry,dur=0.6):
    if t<t0: return
    u=ease_io((t-t0)/dur);ov=img.copy()
    cv2.ellipse(ov,(int(cx),int(cy)),(int(rx),int(ry)),-100,0,360*u,(82,155,200),9,cv2.LINE_AA)
    img[:]=ov
def soulignement(img,t,t0,x0,x1,y,dur=0.5,col=(82,155,200)):
    if t<t0: return
    u=ease_io((t-t0)/dur);cv2.line(img,(int(x0),int(y)),(int(x0+(x1-x0)*u),int(y)),col,6,cv2.LINE_AA)
# ---------- rendu ----------
def rendre(out,total,fond_img,calques,dessins=(),flash=()):
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    for f in range(int(round(total*FPS))):
        t=f/FPS;img=fond_img.copy()
        for c in calques:
            e=c.etat(t)
            if e: a,k,dy=e;poser(img,c.sp,c.cx,c.cy+dy,a,k)
        for d in dessins: d(img,t)
        for (tf,col) in flash:
            if tf<=t<tf+0.5: img=img+np.array(col,np.float32)*(1-(t-tf)/0.5)*0.18
        g=min(1,t/0.35,(total-t)/0.5)
        p.stdin.write(np.clip(img*g,0,255).astype(np.uint8).tobytes())
    p.stdin.close();p.wait()
