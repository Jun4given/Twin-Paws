import sys,types,json,math
sys.modules['pyworld']=types.ModuleType('pyworld')
SM='/home/claude/jun4given/rhythm-cat/tools/song-maker'
sys.path.insert(0,SM)
import os;os.chdir(SM)
import gen
from songs_def import SONGS
out={}
for song in SONGS:
    spb=60/song['bpm'];tonic=song['tonic'];bar0=0;voc=[]
    for sname,nb in song['struct']:
        lines=song['lines'].get(sname,[])
        if lines:
            span=max(st+sum(b for _,b in gen.parse_phrase(ph,tonic)) for _,ph,st in lines)
            period=math.ceil(span/16)*16
            for r in range(0,nb*4,period):
                for text,ph,st in lines:
                    if r+st>=nb*4: continue
                    segs,times=gen.plan_line(text,gen.parse_phrase(ph,tonic),(bar0*4+r+st)*spb,spb)
                    voc+= [[round(T,4),round(D,4),m,sname] for T,D,m in times]
        bar0+=nb
    out[song['id']]=dict(vocal=sorted(voc),bpm=song['bpm'],tonic=tonic,scale=song['scale'])
g=json.load(open('imported/golden.json'))['events']
out['golden']=dict(vocal=g['vocal'],bpm=g['bpm'],tonic=None,scale=None)
json.dump(out,open('/home/claude/twinpaws/meow/vocal_notes.json','w'))
for k,v in out.items(): print(k,len(v['vocal']),v['vocal'][:3])
