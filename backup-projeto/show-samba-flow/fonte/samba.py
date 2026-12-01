import numpy as np, wave
SR=44100; BPM=100; Q=60/BPM; S16=Q/4; DUR=12.0
N=int(SR*DUR); L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(7)
def add(sig,t,gain=1.0,pan=0.0):
    i=int(t*SR); 
    if i>=N: return
    s=sig[:N-i]*gain; L[i:i+len(s)]+=s*(1-pan)/1.0*0.5*2**.5; R[i:i+len(s)]+=s*(1+pan)/1.0*0.5*2**.5
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def surdo(open_=True):
    n=int(SR*(0.9 if open_ else 0.25)); t=np.arange(n)/SR
    f=55+45*np.exp(-t/0.04); ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)*env(n,.002,.35 if open_ else .07)
    s+=0.15*rng.standard_normal(n)*env(n,.001,.01); return s
def shaker(acc):
    n=int(SR*.06); s=rng.standard_normal(n); s=np.diff(np.concatenate([[0],s]))  # highpass
    return s*env(n,.003,.018)*(0.5 if acc else 0.22)
def tamborim():
    n=int(SR*.09); t=np.arange(n)/SR
    s=0.7*np.sin(2*np.pi*1350*t)*env(n,.0005,.03)+0.4*np.diff(np.concatenate([[0],rng.standard_normal(n)]))*env(n,.0005,.012)
    return s
def ks(freq,dur=0.6,bright=0.5,decay=0.996):
    n=int(SR*dur); p=int(SR/freq); buf=rng.uniform(-1,1,p); out=np.zeros(n)
    for i in range(n):
        out[i]=buf[i%p]; buf[i%p]=decay*(bright*buf[i%p]+(1-bright)*buf[(i+1)%p]) if False else decay*0.5*(buf[i%p]+buf[(i+1)%p])
    return out
# faster KS (vectorized per period)
def pluck(freq,dur=0.5,decay=0.993):
    n=int(SR*dur); p=max(2,int(round(SR/freq))); buf=rng.uniform(-1,1,p); out=np.empty(n); k=0
    while k<n:
        m=min(p,n-k); out[k:k+m]=buf[:m]; buf=decay*0.5*(buf+np.roll(buf,-1)); k+=m
    return out*env(n,.001,dur*0.6)
mid=lambda m:440*2**((m-69)/12)
# progression (one chord per bar of 4 beats): D6, B7, Em7, A7
chords=[[62,66,69,71],[59,63,66,69],[64,67,71,74],[57,61,64,67]]
roots=[38,35,40,33]
cav_pat=[1,0,1,1,0,1,0,1, 1,0,1,1,0,1,1,0]   # 16 sixteenths per bar
tam_pat=[1,0,1,1,0,1,0,1, 0,1,1,0,1,0,1,0]
start=0.0
bars=int((DUR-start)/(4*Q))+1
for b in range(bars):
    t0=start+b*4*Q; ch=chords[b%4]
    for st in range(16):
        t=t0+st*S16+(0.012 if st%2 else 0)   # leve swing
        if t>DUR-0.2: continue
        add(shaker(st%4==3),t,1.0,0.5)
        if b>=0 and tam_pat[st]: add(tamborim(),t,0.35,-0.45)
        if b>=1 and cav_pat[st]:
            for j,m in enumerate(ch): add(pluck(mid(m+12),.25,.985),t+j*0.006,0.16,0.25)
    for beat in range(4):
        t=t0+beat*Q
        if t>DUR-0.2: continue
        add(surdo(open_=(beat%2==1)),t,0.9 if beat%2 else 0.45,0)
        if b>=1:  # baixo (7 cordas)
            m=roots[b%4]+(0 if beat%2==0 else 7)
            add(pluck(mid(m),.55,.996),t,0.55,-0.1)
# fade out final
fo=int(SR*1.2); L[-fo:]*=np.linspace(1,0,fo); R[-fo:]*=np.linspace(1,0,fo)
fi=int(SR*.05); L[:fi]*=np.linspace(0,1,fi); R[:fi]*=np.linspace(0,1,fi)
st=np.stack([L,R],1); st=np.tanh(st/np.abs(st).max()*1.6)*0.85
wave_data=(st*32767).astype('<i2')
w=wave.open('samba.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(wave_data.tobytes()); w.close()
print('ok')
