# Pose les textes d'une langue sur le master commun, ajoute la musique, exporte le MP4 final (1080x1920, H.264 + AAC).
import os
ROOT=os.environ.get('OTIYOT_ROOT','/home/claude/otiyot')
import json, sys, os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1080,1920
F={'fr':{'serif':'/root/.fonts/CormorantGaramond[wght].ttf','sans':'/root/.fonts/Heebo[wght].ttf'},
   'he':{'serif':'/root/.fonts/FrankRuhlLibre[wght].ttf','sans':'/root/.fonts/Heebo[wght].ttf'}}
OR=[(247,233,190),(230,201,126),(200,155,82),(138,102,41)]
IV=(248,245,237)
def font(path,size,wght=None):
    f=ImageFont.truetype(path,size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f
def wrap(d,txt,f,maxw,direction):
    words=txt.split(' ');lines=[];cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=f,direction=direction)<=maxw or not cur: cur=t
        else: lines.append(cur);cur=w
    lines.append(cur);return lines
def degrade(mask):
    # remplit le masque avec le dégradé or (haut clair -> bas foncé)
    bb=mask.getbbox()
    if not bb: return Image.new('RGBA',(W,H))
    g=Image.new('RGB',(W,H));px=g.load()
    y0,y1=bb[1],bb[3]
    grad=Image.new('RGB',(1,256))
    for i in range(256):
        u=i/255;stops=[0,.35,.7,1]
        for k in range(3):
            if stops[k]<=u<=stops[k+1]:
                a=(u-stops[k])/(stops[k+1]-stops[k]);c=tuple(int(OR[k][j]+(OR[k+1][j]-OR[k][j])*a) for j in range(3));break
        grad.putpixel((0,i),c)
    grad=grad.resize((W,max(1,y1-y0)))
    g.paste(grad,(0,y0))
    out=Image.new('RGBA',(W,H));out.paste(g,(0,0),mask);return out
def caption(item,lang):
    st=item['style'];txt=item['t'];rtl=(lang=='he' and any('֐'<=c<='׿' for c in txt))
    direction='rtl' if rtl else 'ltr'
    fp=F[lang]
    spec={'accroche':(fp['serif'],128 if lang=='fr' else 112,0.585,'or',600),
          'sous-accroche':(fp['serif'],66 if lang=='fr' else 58,0.655,'iv',500),
          'texte':(fp['serif'],84 if lang=='fr' else 72,0.72,'iv',500),
          'texte-or':(fp['serif'],86 if lang=='fr' else 74,0.72,'or',600),
          'cta-titre':(fp['serif'],190 if lang=='fr' else 170,0.40,'or',600),
          'cta':(fp['sans'],60 if lang=='fr' else 58,0.53,'iv',500),
          'cta-lien':(fp['sans'],40,0.585,'iv2',400)}[st]
    path,size,yc,col,wg=spec
    f=font(path,size,wg)
    im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
    lines=wrap(d,txt,f,W*0.80,direction)
    lh=size*1.18;y=H*yc-(len(lines)-1)*lh/2
    mask=Image.new('L',(W,H));dm=ImageDraw.Draw(mask)
    for ln in lines:
        dm.text((W/2,y),ln,font=f,fill=255,anchor='mm',direction=direction)
        y+=lh
    if st in ('texte','texte-or'):
        bb=mask.getbbox()
        if bb:
            sc=Image.new('L',(W,H));ds=ImageDraw.Draw(sc)
            ds.rounded_rectangle([bb[0]-70,bb[1]-50,bb[2]+70,bb[3]+50],radius=60,fill=150)
            sc=sc.filter(ImageFilter.GaussianBlur(40))
            scr=Image.new('RGBA',(W,H),(6,14,11,0));scr.putalpha(sc);im=Image.alpha_composite(im,scr)
    # ombre douce pour la lisibilité
    sh=mask.filter(ImageFilter.GaussianBlur(14)).point(lambda v:int(v*0.85))
    shadow=Image.new('RGBA',(W,H),(0,0,0,0));shadow.putalpha(sh)
    im=Image.alpha_composite(im,shadow)
    if col=='or':
        glow=mask.filter(ImageFilter.GaussianBlur(22)).point(lambda v:int(v*0.35))
        gl=Image.new('RGBA',(W,H),(230,190,110,0));gl.putalpha(glow);im=Image.alpha_composite(im,gl)
        im=Image.alpha_composite(im,degrade(mask))
    else:
        c=IV if col=='iv' else (220,214,200)
        fill=Image.new('RGBA',(W,H),c+(0,));fill.putalpha(mask);im=Image.alpha_composite(im,fill)
    if st=='cta':
        # fine ligne dorée sous le CTA
        dd=ImageDraw.Draw(im);yl=H*0.53+size*0.85
        dd.line([(W/2-120,yl),(W/2+120,yl)],fill=(200,155,82,200),width=2)
    return im
def main(concept,lang,master,music,out):
    c=json.load(open(concept));items=c[lang]['textes']
    tmp=os.path.dirname(out)+f'/caps_{lang}';os.makedirs(tmp,exist_ok=True)
    args=['ffmpeg','-y','-loglevel','error','-i',master,'-i',music]
    filt=[];last='0:v'
    for k,it in enumerate(items):
        p=f'{tmp}/c{k:02d}.png';caption(it,lang).save(p)
        dur=it['a']-it['de']
        args+=['-loop','1','-t',f'{dur:.2f}','-i',p]
        idx=k+2
        filt.append(f"[{idx}:v]format=rgba,fade=t=in:st=0:d=0.55:alpha=1,fade=t=out:st={dur-0.45:.2f}:d=0.45:alpha=1,setpts=PTS+{it['de']:.2f}/TB[c{k}]")
        filt.append(f"[{last}][c{k}]overlay=x=0:y='26*max(0\\,1-(t-{it['de']:.2f})/0.7)':enable='between(t,{it['de']:.2f},{it['a']:.2f})':eof_action=pass[v{k}]")
        last=f'v{k}'
    filt.append(f'[{last}]format=yuv420p[vout]')
    args+=['-filter_complex',';'.join(filt),'-map','[vout]','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','19','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',out+'.tmp.mp4']
    subprocess.run(args,check=True);os.replace(out+'.tmp.mp4',out)
if __name__=='__main__': main(*sys.argv[1:6])
