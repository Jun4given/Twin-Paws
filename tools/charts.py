import json,random
S=json.load(open('build/songs.json'))
MAP={'easy':'kitten','medium':'cat','hard':'hunter'}
SPEED={'easy':.8,'medium':1.3,'hard':2.1}   # max cat travel (half-widths per second) the chart may ask for
out=[]
for s in S:
    o={k:s[k] for k in ('id','name','color','icon','bpm','length')};o['charts']={}
    for d,src in MAP.items():
        ch=s['charts'][src];rnd=random.Random(s['id']+d)
        ms=[n[5] for n in ch if n[4]<=1] or [60]
        lo,hi=min(ms),max(ms)
        prev=[[.5,-9],[.5,-9]];res=[];drum=[0,0]
        for t,side,te,ty,k,m in ch:
            if k<=1: tgt=.15+.7*((m-lo)/max(1,hi-lo))
            else: drum[side]^=1; tgt=.28 if drum[side] else .72
            px,pt=prev[side];dt=max(.05,t-pt);lim=SPEED[d]*dt
            if pt<0: lim=1
            x=min(max(tgt,px-lim),px+lim);x=min(.85,max(.15,x))
            x2=x
            if ty==2: x2=.8 if x<.5 else .2
            res.append([round(t,3),side,round(x,3),ty,round(te,3),round(x2,3),k])
            prev[side]=[x2 if te else x, te if te else t]
        o['charts'][d]=res
    out.append(o)
json.dump(out,open('v2/charts.json','w'),separators=(',',':'))
print(len(open('v2/charts.json').read()))
