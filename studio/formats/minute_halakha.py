# Format « La minute Halakha » : question, image, OUI/NON, minuteur 5 s avec tic-tac, révélation, explication en cartes, nuance, question finale.
import sys, json, os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from moteur import *
import sons
def produire(d,lang,out_mp4):
    he=lang=='he';L=d[lang];cl=[];cues=[]
    fond_img=fond(img=ROOT+'/img/velours-vide.webp',dark=0.42)
    T=d['temps']
    cl.append(Calque(text_sprite(L['etiquette'],40,key='sans',wght=600,color=OR_C,shadow=False),W/2,200,0.2,T['fin']-0.2,'fondu'))
    cl.append(Calque(text_sprite(L['question1'],64 if not he else 62,wght=500,maxw=980),W/2,340,0.35,T['fin']-0.6))
    cl.append(Calque(text_sprite(L['question2'],84 if not he else 80,wght=650,gold=True,glow=True,maxw=1000),W/2,470,1.1,T['fin']-0.6,'pop'))
    cues+= [(0.35,sons.souffle(0.45)),(1.1,sons.pop())]
    img=image_sprite(ROOT+'/studio/ressources/sefer-torah.webp',470,560)
    cl.append(Calque(img,W/2,930,1.6,T['revele']+1.6,'monte',sortie=0.5))
    oui=pill_sprite(L['oui']);non=pill_sprite(L['non'])
    ouiG=pill_sprite(L['oui'],fill=(200,155,82,255),border=(247,233,190,255),color=(13,48,40))
    xo,xn=(W/2+215,W/2-215) if he else (W/2-215,W/2+215)
    cl+= [Calque(oui,xo,1350,3.2,T['revele']+1.6,'pop'),Calque(non,xn,1350,3.5,T['revele'],'pop',sortie=0.25),
          Calque(ouiG,xo,1350,T['revele'],T['revele']+1.6,'fondu',pulse=(T['revele'],))]
    non_pale=pill_sprite(L['non'],fill=(255,255,255,8),border=(150,150,140,90),color=(150,150,140))
    cl.append(Calque(non_pale,xn,1350,T['revele'],T['revele']+1.6,'fondu'))
    cues+= [(3.2,sons.pop()),(3.5,sons.pop())]
    t0=T['minuteur']
    for k in range(5): cues.append((t0+k,sons.tic() if k%2==0 else sons.toc()))
    cues+= [(T['revele'],sons.ding()),(T['revele'],sons.souffle(0.4))]
    cl.append(Calque(text_sprite(L['reponse'],96 if not he else 86,wght=650,gold=True,glow=True),W/2,1580,T['revele']+0.1,T['revele']+1.6,'pop'))
    # cartes d'explication
    t=T['revele']+1.8
    for i,txt in enumerate(L['cartes']):
        dur=L.get('durees',[4.2]*9)[i]
        cl.append(Calque(text_sprite(txt,70 if not he else 64,maxw=820,wght=500,panneau=True),W/2,1040,t,t+dur))
        cues.append((t,sons.souffle(0.35)));t+=dur
    cl.append(Calque(text_sprite(L['morale'],80 if not he else 72,maxw=880,wght=600,gold=True,glow=True),W/2,960,t,T['fin']-0.4))
    cl.append(Calque(text_sprite(L['rav'],56 if not he else 52,maxw=880,wght=500,color=CREME),W/2,1200,t+1.2,T['fin']-0.4))
    cues.append((t,sons.ding()))
    cl.append(Calque(text_sprite(L['cta'],60 if not he else 56,key='sans',wght=600),W/2,1500,t+2.4,T['fin']-0.3,'pop'))
    cl.append(Calque(text_sprite('otiyot613.vercel.app',36,key='sans',wght=400,color=CREME),W/2,1640,t+2.8,T['fin']-0.3,'fondu'))
    dessins=[lambda img,tt:minuteur(img,tt,t0,5,W/2,1600)]
    tmp=out_mp4+'.v.mp4';rendre(tmp,T['fin'],fond_img,cl,dessins,flash=[(T['revele'],(82,155,200))])
    wav=out_mp4+'.wav';sons.mixer(T['fin'],cues,wav)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-i',wav,'-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',out_mp4],check=True)
    os.remove(tmp);os.remove(wav)
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));produire(d,sys.argv[2],sys.argv[3])
