# Bibliothèque sonore calculée (aucun droit) : tic, ding de révélation, souffle, pop, nappe ; mixage et normalisation.
import numpy as np, wave
SR=48000
def _t(d): return np.arange(int(d*SR))/SR
def tic(): t=_t(0.06);return (np.sin(2*np.pi*2400*t)*np.exp(-t*90)+0.5*np.sin(2*np.pi*1200*t)*np.exp(-t*60))*0.35
def toc(): t=_t(0.07);return (np.sin(2*np.pi*1600*t)*np.exp(-t*80))*0.3
def ding():
    t=_t(2.2);f=1318.5;return sum(a*np.sin(2*np.pi*f*h*t) for h,a in [(1,1),(2.0,.35),(2.76,.25),(5.4,.08)])*np.exp(-t*2.2)*0.22
def souffle(d=0.5):
    t=_t(d);n=np.random.default_rng(1).normal(0,1,len(t));k=int(SR*0.002);n=np.convolve(n,np.ones(k)/k,'same')
    return n*np.sin(np.pi*t/d)**2*0.25
def pop(): t=_t(0.12);f=520*np.exp(-t*18);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)*0.3
def craie(d=0.5):
    t=_t(d);n=np.random.default_rng(3).normal(0,1,len(t));hp=n-np.convolve(n,np.ones(6)/6,'same')
    return hp*(0.5+0.5*np.abs(np.sin(2*np.pi*7*t)))*np.sin(np.pi*t/d)*0.12
def nappe(total,racine=50,vol=0.05):
    t=_t(total);hz=lambda m:440*2**((m-69)/12);s=np.zeros_like(t)
    for m,a in [(racine,1),(racine+7,.7),(racine+12,.5),(racine+15,.4)]:
        for d in (-0.0015,0.0015): s+=a*np.sin(2*np.pi*hz(m)*(1+d)*t)
    s*=0.75+0.25*np.sin(2*np.pi*t/7);s*=np.minimum(1,np.minimum(t/2,(total-t)/2.5));return s/np.max(np.abs(s))*vol
def mixer(total,cues,out,musique=True,racine=50):
    N=int(total*SR);L=np.zeros(N);R=np.zeros(N)
    if musique: m=nappe(total,racine);L+=m;R+=m
    for t0,son in cues:
        st=int(t0*SR);e=min(N,st+len(son))-st
        if e>0: L[st:st+e]+=son[:e];R[st:st+e]+=son[:e]
    pk=max(1e-6,np.max(np.abs(np.stack([L,R]))));g=min(1,0.8/pk);L*=g;R*=g
    x=(np.stack([L,R],1)*32767).astype(np.int16)
    w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(x.tobytes());w.close()
# --- ajouts déc. 2026 (master skill Studio IA) : whoosh, impact, montée de suspense, réussite, pulsation légère ---
def whoosh(d=0.35):
    t=_t(d);n=np.random.default_rng(7).normal(0,1,len(t));out=np.zeros_like(n);y=0.0
    a=np.linspace(0.02,0.35,len(t))  # filtre passe-bas qui s'ouvre
    for i in range(len(n)): y+=a[i]*(n[i]-y);out[i]=y
    return out*np.sin(np.pi*t/d)**1.5*0.55
def impact():
    t=_t(0.7);f=90*np.exp(-t*6)+38;s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)
    n=np.random.default_rng(9).normal(0,1,len(t))*np.exp(-t*40)*0.25;return (s+n)*0.5
def montee(d=3.0):
    t=_t(d);f=220*2**(t/d*1.2);s=np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+np.sin(2*np.pi*np.cumsum(f*1.5)/SR)*0.25
    return s*(t/d)**2*0.12
def reussite():
    out=np.zeros(int(1.4*SR))
    for k,m in enumerate([76,79,83,88]):
        t=_t(1.4-k*0.08);f=440*2**((m-69)/12);s=(np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t))*np.exp(-t*3.2)*0.12
        st=int(k*0.08*SR);out[st:st+len(s)]+=s[:len(out)-st]
    return out
def pulsation(total,bpm=100,vol=0.07,racine=45):
    N=int(total*SR);s=np.zeros(N);beat=60/bpm;hz=lambda m:440*2**((m-69)/12)
    k=_t(0.25);kick=np.sin(2*np.pi*np.cumsum(60*np.exp(-k*20)+42)/SR)*np.exp(-k*14)
    h=_t(0.05);hat=np.random.default_rng(2).normal(0,1,len(h));hat=(hat-np.convolve(hat,np.ones(4)/4,'same'))*np.exp(-h*90)*0.25
    i=0;tt=0.0
    while tt<total:
        st=int(tt*SR)
        if i%2==0:
            e=min(N,st+len(kick))-st;s[st:st+e]+=kick[:e]*0.8
        st2=int((tt+beat/2)*SR);e=min(N,st2+len(hat))-st2
        if e>0: s[st2:st2+e]+=hat[:e]
        tt+=beat;i+=1
    t=_t(total);pad=sum(a*np.sin(2*np.pi*hz(m)*t) for m,a in [(racine,1),(racine+7,.6),(racine+12,.4)])*0.18
    s+=pad*(0.7+0.3*np.sin(2*np.pi*t/8));s*=np.minimum(1,np.minimum(t/1.0,(total-t)/1.5))
    return s/max(1e-6,np.max(np.abs(s)))*vol
def mixer2(total,cues,out,bpm=100,vol_musique=0.07,silences=()):
    # comme mixer, avec une pulsation légère ; la musique se coupe pendant les silences [(t0,t1)] (tension avant une révélation)
    N=int(total*SR);m=pulsation(total,bpm,vol_musique);t=np.arange(N)/SR
    for a,b in silences: m*=np.where((t>=a)&(t<b),0.25,1.0)
    L=m.copy();R=m.copy()
    for t0,son in cues:
        st=int(t0*SR);e=min(N,st+len(son))-st
        if e>0: L[st:st+e]+=son[:e];R[st:st+e]+=son[:e]
    pk=max(1e-6,np.max(np.abs(np.stack([L,R]))));g=min(1,0.85/pk);L*=g;R*=g
    x=(np.stack([L,R],1)*32767).astype(np.int16)
    w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(x.tobytes());w.close()
