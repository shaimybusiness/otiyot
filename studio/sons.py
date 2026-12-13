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
