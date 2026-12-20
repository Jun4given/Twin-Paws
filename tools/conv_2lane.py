import re,json,sys
s=open(sys.argv[1]).read()
SONGS=json.loads(re.search(r'const SONGS=(\[.*?\]);\n',s,re.S).group(1))
GAP={'kitten':.30,'cat':.20,'hunter':.14}
out=[]
for so in SONGS:
    o={k:so[k] for k in ('id','name','color','icon','bpm','length')}
    o['charts']={}
    for d,ch in so['charts'].items():
        notes=sorted(ch,key=lambda n:(n[0],n[1]))
        last_end=[-9,-9]; res=[]; nh=0
        for t,l,te,k,m in notes:
            side=0 if l<2 else 1
            if t-last_end[side]<GAP[d]: continue
            typ=0
            if te: 
                typ=1
                if te-t>=0.9:
                    nh+=1
                    if nh%2==0: typ=2   # every 2nd long hold becomes a slide
            res.append([round(t,3),side,round(te,3) if te else 0,typ,k,m])
            last_end[side]=te if te else t
        o['charts'][d]=res
        L=sum(1 for n in res if n[1]==0); both=sum(1 for i in range(1,len(res)) if abs(res[i][0]-res[i-1][0])<.01)
        print(so['id'],d,len(ch),'->',len(res),'L',L,'R',len(res)-L,'chords',both,'holds',sum(n[3]==1 for n in res),'slides',sum(n[3]==2 for n in res))
    out.append(o)
open('songs.json','w').write(json.dumps(out,separators=(',',':')))
