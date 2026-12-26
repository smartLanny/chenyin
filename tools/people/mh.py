# loads the MakeHuman base mesh and its CC0 targets, mixes a person out of them
import numpy as np, json, os, functools
from paths import WORK,MHDATA as D
def _obj():
    v=[];vt=[];g=None;F={};FT={}
    for l in open(D+'3dobjs/base.obj'):
        if l.startswith('v '):v.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '):vt.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('g '):g=l.split()[1]
        elif l.startswith('f '):
            q=[x.split('/') for x in l.split()[1:]];F.setdefault(g,[]).append([int(x[0])-1 for x in q]);FT.setdefault(g,[]).append([int(x[1])-1 for x in q])
    return np.array(v),np.array(vt),F,FT
V0,VT,F,FT=_obj()
def tris(groups):
    o=[]
    for g in groups:
        for q in F[g]:
            o.append((q[0],q[1],q[2]))
            if len(q)==4 and q[3]!=q[0]:o.append((q[0],q[2],q[3]))
    return np.array(o)
@functools.lru_cache(None)
def target(n):
    p=D+'targets/'+n+'.target';ix=[];d=[]
    for l in open(p):
        if l[0]=='#' or not l.strip():continue
        a=l.split();ix.append(int(a[0]));d.append([float(x) for x in a[1:4]])
    return np.array(ix,int),np.array(d).reshape(-1,3)
def mask(n):
    i,d=target(n);m=np.zeros(len(V0));
    if len(i):m[i]=np.linalg.norm(d,axis=1)
    return m/max(m.max(),1e-9)
def person(gender=1.,age=.5,muscle=.5,weight=.5,height=.5,prop=.5,race=(('asian',1.),),extra=None):
    # gender 1 = man; age .5 = 25 years, 1 = 90; the rest 0..1 round .5
    v=V0.copy()
    def add(n,w):
        if abs(w)<1e-5:return
        i,d=target(n)
        if len(i):v[i]+=d*w
    G=[('male',gender),('female',1-gender)];
    if age>=.5:A=[('young',1-(age-.5)*2),('old',(age-.5)*2)]
    else:
        # 0 baby, .1875 child, .5 young
        A=[('child',(.5-age)/.3125),('young',1-(.5-age)/.3125)] if age>.1875 else [('baby',1-age/.1875),('child',age/.1875)]
    M=[('minmuscle',max(0,1-muscle*2)),('averagemuscle',1-abs(muscle*2-1)),('maxmuscle',max(0,muscle*2-1))]
    W=[('minweight',max(0,1-weight*2)),('averageweight',1-abs(weight*2-1)),('maxweight',max(0,weight*2-1))]
    for g,a in G:
        for y,b in A:
            for r,c in race:add(f'macrodetails/{r}-{g}-{y}',a*b*c)
            for m,c in M:
                for w,d in W:
                    k=a*b*c*d
                    if k<1e-5:continue
                    add(f'macrodetails/universal-{g}-{y}-{m}-{w}',k)
                    H=('maxheight',height*2-1) if height>.5 else ('minheight',1-height*2)
                    n=f'macrodetails/height/{g}-{y}-{m}-{w}-{H[0]}'
                    if H[1] and os.path.exists(D+'targets/'+n+'.target'):add(n,k*H[1])
                    P=('idealproportions',prop*2-1) if prop>.5 else ('uncommonproportions',1-prop*2)
                    n=f'macrodetails/proportions/{g}-{y}-{m}-{w}-{P[0]}'
                    if P[1] and os.path.exists(D+'targets/'+n+'.target'):add(n,k*P[1])
    for n,w in (extra or {}).items():add(n,w)
    return v
SK=json.load(open(D+'rigs/default.mhskel'))
WT=json.load(open(D+'rigs/default_weights.mhw'))['weights']
def joint(v,n):return v[SK['joints'][n]].mean(0)
def bone(v,b):q=SK['bones'][b];return joint(v,q['head']),joint(v,q['tail'])
