import json,sys,subprocess,numpy as np,soundfile as sf
FS=32000
V=json.load(open('vocal_notes.json'))
SRC='/home/claude/jun4given/rhythm-cat/songs'
def load(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(FS),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32)
# vowel targets: (F1,F2,F3, gain)
M=(300,1250,2600,.35); E=(480,2150,2900,1.0); A=(820,1450,2650,1.0); U=(480,950,2500,.85)
def lerp(a,b,x): return a+(b-a)*x
def traj(u,short):
    # u in [0,1] -> formant set; 'mew' for short notes, 'meow' otherwise
    keys=[(0,M),(.12,E),(.3,E),(.55,A),(1,U)] if not short else [(0,M),(.18,E),(.7,E),(1,U)]
    for (u0,a),(u1,b) in zip(keys,keys[1:]):
        if u<=u1:
            x=(u-u0)/max(1e-9,u1-u0);return [lerp(a[i],b[i],x) for i in range(4)]
    return list(keys[-1][1])
def meow(f0,dur,rng):
    dur=max(.12,dur);n=int(dur*FS);t=np.arange(n)/FS;u=t/dur
    short=dur<.28
    # pitch contour in semitones
    c=np.interp(u,[0,.15,.35,.85,1],[-1.8,.4,0,0,-1.6 if not short else -2.4])
    vib=np.where(u>.3,np.sin(2*np.pi*5.6*t)*.22*np.clip((dur-.35)/.4,0,1),0)
    f=f0*2**((c+vib)/12)
    ph=2*np.pi*np.cumsum(f)/FS
    fr=np.array([traj(x,short) for x in np.linspace(0,1,64)])
    F=[np.interp(u,np.linspace(0,1,64),fr[:,k]) for k in range(4)]
    out=np.zeros(n)
    H=int(6000/f0)
    for h in range(1,max(2,H)+1):
        hf=h*f
        a=sum(g/(1+((hf-Fk)/bw)**2) for Fk,bw,g in ((F[0],110,1.0),(F[1],180,.55),(F[2],260,.28)))
        a=a*h**-.35*F[3]
        out+=a*np.sin(h*ph+rng.uniform(0,6.28))
    # breath noise
    out+=rng.standard_normal(n)*.004
    env=np.minimum(1,t/.018)*np.minimum(1,(dur-t)/.07)
    env*=np.interp(u,[0,.1,.2,1],[.45,.8,1,.9])
    return out*np.clip(env,0,1)
def render(sid):
    notes=V[sid]['vocal'];rng=np.random.default_rng(7)
    ms=[n[2] for n in notes];med=float(np.median(ms));shift=12 if med<74 else 0
    ref=load(f'{SRC}/{sid}-voice.mp3');L=len(ref)
    x=np.zeros(L+FS)
    for T,D,m,sec in notes:
        nt=meow(440*2**((m+shift-69)/12),D*.95,rng)
        i=int(T*FS); seg=nt
        x[i:i+len(seg)]+=seg[:max(0,len(x)-i)]
        # soft doubled voice for width
        j=i+int(.011*FS);seg2=meow(440*2**((m+shift-69)/12+.07/12),D*.95,rng)*.35
        x[j:j+len(seg2)]+=seg2[:max(0,len(x)-j)]
    # light echo + reverb
    d=int(.23*FS);y=x.copy();y[d:]+=x[:-d]*.18
    irn=int(.9*FS);ir=rng.standard_normal(irn)*np.exp(-np.arange(irn)/FS/.3);ir/=np.sqrt((ir**2).sum())
    wet=np.convolve(y,ir)[:len(y)]*.12
    y=y+wet;y=y[:L]
    r_ref=np.sqrt(np.mean(ref[ref**2>1e-6]**2));r_y=np.sqrt(np.mean(y[y**2>1e-6]**2))
    y*=r_ref/r_y*1.05
    pk=np.abs(y).max()
    if pk>.98:y*=.98/pk
    sf.write(f'{sid}-meow.wav',y.astype(np.float32),FS)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{sid}-meow.wav','-ac','1','-b:a','80k',f'{sid}-meow.mp3'])
    print(sid,'shift',shift,'notes',len(notes),'len',round(L/FS,2))
for sid in (sys.argv[1:] or list(V)): render(sid)
