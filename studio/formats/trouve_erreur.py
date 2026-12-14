# Format « Trouve l'erreur » : tableau noir, deux mots hébreux, minuteur 5 s, cercle sur la lettre qui change, explication, morale, question.
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from moteur import *
import sons
CRAIE=(236,236,226)
def mot(lettres,y,t0,t1,sp,cl,cues,taille=300):
    # lettres dans l'ordre hébreu (droite -> gauche) ; renvoie les positions x
    n=len(lettres);xs=[W/2+((n-1)/2-i)*sp for i in range(n)]
    for i,(l,x) in enumerate(zip(lettres,xs)):
        cl.append(Calque(text_sprite(l,taille,key='stam',color=CRAIE,shadow=False),x,y,t0+0.18*i,t1,'fondu'))
        cues.append((t0+0.18*i,sons.craie(0.3)))
    return xs
def produire(d,lang,out_mp4):
    he=lang=='he';L=d[lang];T=d['temps'];cl=[];cues=[];dessins=[]
    fond_img=fond('tableau')
    cl.append(Calque(text_sprite(L['etiquette'],40,key='sans',wght=600,color=OR_C,shadow=False),W/2,200,0.2,T['fin']-0.2,'fondu'))
    cl.append(Calque(text_sprite(L['accroche1'],80 if not he else 74,wght=600,gold=True,glow=True,maxw=1000),W/2,330,0.4,T['cartes']-0.2,'pop'))
    cl.append(Calque(text_sprite(L['accroche2'],62,wght=500,maxw=1000),W/2,450,1.3,T['cartes']-0.2))
    cues+=[(0.4,sons.souffle(0.45)),(1.3,sons.pop())]
    sp=d['espacement'];tl=d.get('taille',300);ya,yb=d.get('lignes',[800,1140])
    xa=mot(d['mot1'],ya,2.0,T['cartes'],sp,cl,cues,tl)
    xb=mot(d['mot2'],yb,2.7,T['cartes'],sp,cl,cues,tl)
    k=d['index_lettre'];rev=T['revele']
    for (lt,x,y) in [(d['mot1'][k],xa[k],ya),(d['mot2'][k],xb[k],yb)]:
        cl.append(Calque(text_sprite(lt,tl,key='stam',gold=True,glow=True,shadow=False),x,y,rev,T['cartes'],'fondu',pulse=(rev,)))
        dessins.append(lambda img,t,x=x,y=y:cercle(img,t,rev,x,y+10,int(112*tl/300),150) if t<T['cartes']-0.3 else None)
    cues+=[(rev,sons.ding()),(rev,sons.craie(0.6))]
    cl.append(Calque(text_sprite(L['sens1'],58,key='sans',wght=600,color=OR_C),W/2,ya+200,rev+0.9,T['cartes']-0.1))
    cl.append(Calque(text_sprite(L['sens2'],58,key='sans',wght=600,color=OR_C),W/2,yb+200,rev+1.3,T['cartes']-0.1))
    cues+=[(rev+0.9,sons.pop()),(rev+1.3,sons.pop())]
    t0m=T['minuteur']
    for i in range(5): cues.append((t0m+i,sons.tic() if i%2==0 else sons.toc()))
    dessins.append(lambda img,t:minuteur(img,t,t0m,5,W/2,1600))
    t=T['cartes']
    for i,txt in enumerate(L['cartes']):
        du=L['durees'][i]
        cl.append(Calque(text_sprite(txt,70 if not he else 64,maxw=820,wght=500,panneau=True),W/2,960,t,t+du))
        cues.append((t,sons.souffle(0.35)));t+=du
    cl.append(Calque(text_sprite(L['morale'],84 if not he else 76,maxw=900,wght=600,gold=True,glow=True),W/2,900,t,T['fin']-0.4,'pop'))
    cl.append(Calque(text_sprite(L['morale2'],56 if not he else 52,maxw=880,wght=500,color=CREME),W/2,1120,t+1.0,T['fin']-0.4))
    cues.append((t,sons.ding()))
    cl.append(Calque(text_sprite(L['cta'],58 if not he else 54,key='sans',wght=600,maxw=900),W/2,1480,t+2.2,T['fin']-0.3,'pop'))
    cl.append(Calque(text_sprite('otiyot613.vercel.app',36,key='sans',wght=400,color=CREME),W/2,1620,t+2.6,T['fin']-0.3,'fondu'))
    tmp=out_mp4+'.v.mp4';rendre(tmp,T['fin'],fond_img,cl,dessins,flash=[(rev,(82,155,200))])
    wav=out_mp4+'.wav';sons.mixer(T['fin'],cues,wav)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-i',wav,'-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',out_mp4],check=True)
    os.remove(tmp);os.remove(wav)
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));produire(d,sys.argv[2],sys.argv[3])
