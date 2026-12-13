# Nappe musicale originale générée par calcul (aucun droit à payer) : accords lents, basse, petites cloches aux changements de plan.
import numpy as np, wave, sys, json
SR=48000
def note(f,dur,amp=1.0,det=0.0):
    t=np.arange(int(dur*SR))/SR
    s=np.zeros_like(t)
    for k,(h,a) in enumerate([(1,1),(2,.35),(3,.18),(4,.08)]):
        for d in (-det,det):
            s+=a*np.sin(2*np.pi*f*h*(1+d)*t+k)
    return s*amp
def env(n,a,r):
    e=np.ones(n);ai=int(a*SR);ri=int(r*SR)
    e[:ai]=np.linspace(0,1,ai)**2;e[-ri:]=np.linspace(1,0,ri)**2;return e
def main(total,starts,out):
    N=int(total*SR);L=np.zeros(N);R=np.zeros(N)
    hz=lambda m:440*2**((m-69)/12)
    # Dm  Bb  F  C  (ré mineur, grave et recueilli)
    prog=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64],[50,57,62,65]]
    seg=total/len(prog)
    for i,ch in enumerate(prog):
        st=int(i*seg*SR);d=seg+2.5;n=int(d*SR)
        for j,m in enumerate(ch):
            s=note(hz(m),d,0.06 if j else 0.08,0.0016+0.0006*j)*env(n,1.8,2.4)
            e=min(N,st+n)-st
            pan=0.35+0.1*j
            L[st:st+e]+=s[:e]*(1-pan);R[st:st+e]+=s[:e]*pan
    # basse continue
    t=np.arange(N)/SR
    bass=0.09*np.sin(2*np.pi*hz(38)*t)*(0.75+0.25*np.sin(2*np.pi*t/9))
    L+=bass;R+=bass
    # cloches douces aux changements de plan
    for s0 in starts[1:]:
        st=int(s0*SR);d=4.0;tt=np.arange(int(d*SR))/SR
        b=sum(a*np.sin(2*np.pi*hz(86)*h*tt) for h,a in [(1,1),(2.76,.4),(5.4,.15)])*np.exp(-tt*1.6)*0.05
        e=min(N,st+len(b))-st;L[st:st+e]+=b[:e]*0.7;R[st:st+e]+=b[:e]
    # léger écho
    dl=int(0.37*SR)
    L[dl:]+=0.28*R[:-dl];R[dl:]+=0.28*L[:-dl]
    m=np.max(np.abs(np.stack([L,R])));L/=m/0.6;R/=m/0.6
    fade=np.minimum(1,np.minimum(t/1.5,(total-t)/2.0));L*=fade;R*=fade
    x=(np.stack([L,R],1)*32767).astype(np.int16)
    w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(x.tobytes());w.close()
if __name__=='__main__':
    j=json.load(open(sys.argv[1]));main(j['total'],j['starts'],sys.argv[2])
