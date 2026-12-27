# people of the cast -> one small binary: shared topology, weights and paint masks; per person half a body, mirrored in the game
import numpy as np,json,base64,sys,os,pickle
import mh,hand,ras,arms
from paths import WORK,GAME
from cast import CAST
from scipy.spatial import cKDTree
import meshoptimizer as mo
B=dict(hip=0,ch=1,hd=2,uL=3,fL=4,hL=5,tL=9,sL=10,oL=11)
from whole import bmap,cast
NV=len(mh.V0);W=np.zeros((NV,15))
for b,l in mh.WT.items():
    m=bmap(b)
    if m is None:continue
    for i,w in l:
        for k,q in m.items():W[i,B[k]]+=w*q
body=np.array(sorted({i for f in mh.F['body'] for i in f}));ti=np.array(sorted({i for f in mh.F['helper-tights'] for i in f}))
half=mh.V0[:,0]>=-1e-6
# the middle line belongs to both sides: a point there has the right arm's weights too, none of which we keep
kd=cKDTree(mh.V0[body]);d,j=kd.query(mh.V0[ti],k=6);w=1/(d+.02);w/=w.sum(1,keepdims=True);W[ti]=(W[body][j]*w[...,None]).sum(1)
s=W.sum(1,keepdims=True);W=np.where(s>1e-6,W/np.maximum(s,1e-6),0)
def two(w):
    o=np.argsort(-w)[:2];a,b=o;q=w[a]+w[b]
    if q<1e-6:return 0,0,0.
    return int(a),int(b),float(w[b]/q)
BW=[two(W[i]) for i in range(NV)]
REF=mh.person(gender=.6,age=.6,muscle=.6,weight=.45,prop=.8);REF[:,1]-=REF[body][:,1].min()
# ---------- what can be seen from outside at all, and how open it lies to the sky
def openness(v,t,n=96,S=420):
    f=WORK+'ao.npy'
    if os.path.exists(f):return np.load(f)
    N=ras.normals(v,t);i=np.arange(n)+.5;ph=np.arccos(1-2*i/n);th=np.pi*(1+5**.5)*i;D=np.stack([np.cos(th)*np.sin(ph),np.cos(ph),np.sin(th)*np.sin(ph)],1)
    acc=np.zeros(len(v));wt=np.zeros(len(v));seen=np.zeros(len(v))
    for d in D:
        a=np.array([0,1,0.]) if abs(d[1])<.9 else np.array([1,0,0.]);x=np.cross(a,d);x/=np.linalg.norm(x);y=np.cross(d,x);
        for zone in(0,1): # whole figure, then the head on its own at a finer scale
            sel=v[:,1]>13.6 if zone else np.ones(len(v),bool);P=np.stack([v@x,v@y,v@d],1);lo=P[sel][:,:2].min(0);hi=P[sel][:,:2].max(0);sc=(S-4)/(hi-lo).max();q=(P[:,:2]-lo)*sc+2
            zb=np.full((S,S),-1e9);X=q[t];Z=P[t][:,:,2];ar=(X[:,1,0]-X[:,0,0])*(X[:,2,1]-X[:,0,1])-(X[:,2,0]-X[:,0,0])*(X[:,1,1]-X[:,0,1])
            for k in np.nonzero((np.abs(ar)>1e-9)&(X.min(1)>=0).all(1)&(X.max(1)<S-1).all(1))[0]:
                a3=X[k];x0,y0=np.ceil(a3.min(0)-.5).astype(int);x1,y1=np.floor(a3.max(0)+.5).astype(int);gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w1=((gx-a3[0,0])*(a3[2,1]-a3[0,1])-(a3[2,0]-a3[0,0])*(gy-a3[0,1]))/ar[k];w2=((a3[1,0]-a3[0,0])*(gy-a3[0,1])-(gx-a3[0,0])*(a3[1,1]-a3[0,1]))/ar[k];w0=1-w1-w2;m=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6)
                if m.any():zz=w0*Z[k,0]+w1*Z[k,1]+w2*Z[k,2];sb=zb[y0:y1+1,x0:x1+1];m&=zz>sb;sb[m]=zz[m]
            c=N@d;ix=np.clip(np.round(q).astype(int),0,S-1);vis=(P[:,2]>zb[ix[:,1],ix[:,0]]-(.10 if zone else .3))&(c>0)
            use=sel if zone else ~(v[:,1]>13.6);acc[use]+=(vis*c)[use];wt[use]+=np.maximum(c,0)[use]
    r=acc/np.maximum(wt,1e-6);np.save(f,r);return r
def build():
    T=mh.tris(['body']);TE=mh.tris(['helper-l-eye','helper-r-eye']);ao=openness(REF,np.vstack([T,TE]))
    keep=(ao[T]>.035).any(1)&half[T].all(1);T=T[keep]
    # keep only what hangs together with the outside
    ref=REF[T].mean(1);W3=W[T].mean(1);head=(W3[:,B['hd']]>.45);hnd=(W3[:,B['hL']]>.5);foot=(W3[:,B['oL']]>.5)
    def dec(sel,n,v=REF):
        t=T[sel] if sel is not None else TT;idx=np.ascontiguousarray(t.reshape(-1).astype(np.uint32));pos=np.ascontiguousarray((v/10).astype(np.float32))
        u,inv=np.unique(idx,return_inverse=True);p=np.ascontiguousarray(pos[u]);ii=np.ascontiguousarray(inv.astype(np.uint32));out=np.zeros(len(ii),np.uint32);k=mo.simplify(out,ii,p,target_index_count=n*3,target_error=1.,options=mo.SIMPLIFY_LOCK_BORDER);return u[out[:k]].reshape(-1,3)
    parts=[('head',head,2150),('hand',hnd,760),('foot',foot&~hnd,330),('rest',~(head|hnd|foot),1250)]
    P={}
    for n,sel,k in parts:P[n]=dec(sel,k);print(n,sel.sum(),'->',len(P[n]))
    TT=mh.tris(['helper-tights']);TT=TT[half[TT].all(1)]
    P['shell']=TT;print('shell',len(TT));P['eye']=mh.tris(['helper-l-eye']);P['lash']=mh.tris(['helper-l-eyelashes-1','helper-l-eyelashes-2'])
    return P,ao
P,ao=build()
order=['head','rest','hand','foot','eye','lash','shell'];rng={};vr={}
used=[];tri=[];mp={}
for n in order:
    t=P[n];a=len(tri);vr[n]=[len(used)]
    for q in t:
        for i in q:
            if (i if n!='shell' else i) not in mp:mp[i]=len(used);used.append(i)
        tri.append([mp[i] for i in q])
    rng[n]=[a*3,(len(tri)-a)*3];vr[n].append(len(used))
used=np.array(used);tri=np.array(tri);print('half verts',len(used),'half tris',len(tri),'shell first',min(mp[i] for i in P['shell'].reshape(-1)))
# ---------- masks for paint
M=lambda *n:np.clip(sum(mh.mask(x) for x in n),0,1)
def msk(*n):
    m=np.zeros(NV)
    for x in n:m=np.maximum(m,mh.mask(x))
    return m
lip=msk('mouth/mouth-upperlip-volume-incr','mouth/mouth-lowerlip-volume-incr');brow=msk('eyebrows/eyebrows-trans-up');lid=msk('eyes/l-eye-eyefold-convex','eyes/l-eye-bag-incr')
FT=mh.tris(['body']);FN={}
def fulln(v):return ras.normals(v,FT),ras.normals(v,mh.tris(['helper-tights']))
def quat(R):
    from scipy.spatial.transform import Rotation as Ro
    q=Ro.from_matrix(R).as_quat();return[round(float(x),5) for x in q]
def nz(a):return a/np.linalg.norm(a)
def basis(dr,front):
    Y=-nz(dr);Z=nz(front-Y*(front@Y));return np.stack([np.cross(Y,Z),Y,Z],1)
def make(name):
    v,H,_,_=cast(name,True)
    J=lambda b,k=0:mh.bone(v,b)[k]
    g=hand.pose(v.copy(),**hand.GRIP);r=hand.pose(v.copy(),**hand.REST)
    hip=J('upperleg01.L');kn=J('lowerleg01.L');an=J('foot.L');sh=J('upperarm01.L');el=J('lowerarm01.L');wr,HR=hand.frame(v);nk=J('neck03');toe=mh.joint(v,'l-toe-3-1') if 'l-toe-3-1' in mh.SK['joints'] else mh.bone(v,'toe3-1.L')[0]
    u=nz(el-sh);f=nz(wr-el);cu=nz(f-u*(f@u));cf=-nz(u-f*(u@f));Z0=np.array([0,0,1.])
    # how far the hand is already turned against the forearm in the rest pose
    fr=basis(f,cf);tw=np.degrees(np.arctan2((fr.T@HR[:,2])[0],(fr.T@HR[:,2])[2]))
    J0=dict(c=J('shoulder01.L'),s=sh,e=el,w=wr,cu=cu,cf=cf);nrm=lambda p:np.where((np.arange(NV)>=15328)[:,None],ras.normals(p,mh.tris(['helper-tights'])),ras.normals(p,FT))
    v0=v;kn_=[(hand_tip(v,g,k)) for k in(2,3,4,5)];pal=np.mean([mh.bone(v,f'finger{k}-1.L')[0] for k in(2,3,4,5)],0)
    v,lbs,J1=arms.lower(v,J0,nrm,body,ti);hs=np.arange(NV)<13380;hs&=W[:,B['hL']]>.02;g=np.where(hs[:,None],lbs(g),v);r=np.where(hs[:,None],lbs(r),v)
    ft=toe-an;ft[1]=0;ft=nz(ft);ch=np.array([0,.636,-.012]);knuck=mh.bone(v0,'finger3-1.L')[0]
    # middle of the closed fist: between the palm and the finger tips, in the frame of the hand
    pc=HR.T@((.62*pal+.38*wr)-wr);fist=pc+np.array([-.0125,0,0]);HR=J1['Rf']@HR;fr=basis(J1['w']-J1['e'],J1['cf']);sh,el,wr,cu,cf=J1['s'],J1['e'],J1['w'],J1['cu'],J1['cf']
    bind={0:hip*[0,1,1],1:ch,2:nk*[0,1,1],3:sh,4:el,5:wr,9:hip,10:kn,11:an};bq={3:basis(el-sh,cu),4:fr,5:HR,9:basis(kn-hip,Z0),10:basis(an-kn,Z0),11:np.stack([np.cross([0,1,0],ft),[0,1,0],ft],1)}
    dim=dict(hipy=hip[1],shw=sh[0],shy=sh[1],shz=sh[2],hdy=nk[1],hdz=nk[2],ul=np.linalg.norm(el-sh),fl=np.linalg.norm(wr-el),tl=np.linalg.norm(kn-hip),sl=np.linalg.norm(an-kn),hw=hip[0],ank=an[1],fist=[round(float(x),5) for x in fist],eye=[round(float(x),5) for x in v[14598:14670].mean(0)],er=round(float(np.linalg.norm(v[14598:14670]-v[14598:14670].mean(0),axis=1).max()),5))
    nb,ns=fulln(v);ne=ras.normals(v,mh.tris(['helper-l-eye']));N=np.where((np.arange(NV)>=15328)[:,None],ns,nb);N[14598:14670]=ne[14598:14670];N[14742:14867]=[.25,.2,.95];Ng=fulln(g)[0];Nr=fulln(r)[0]
    return dict(v=v,N=N,g=g,Ng=Ng,r=r,Nr=Nr,bind={k:[round(float(x),5) for x in b] for k,b in bind.items()},bq={k:quat(b) for k,b in bq.items()},dim={k:(round(float(x),5) if not isinstance(x,list) else x) for k,x in dim.items()},tw=tw,H=H)
def hand_tip(v,g,k):
    ix=np.array([a for a,_ in mh.WT[f'finger{k}-3.L']]);return g[ix].mean(0)
if __name__=='__main__':
    names=sys.argv[1].split(',') if len(sys.argv)>1 else list(CAST)
    hv=np.arange(*vr['hand']);blob=bytearray();meta={'n':len(used),'t':rng,'vr':vr,'hv':[int(hv.min()),int(hv.max())+1],'p':{}}
    def put(a):
        while len(blob)%4:blob.append(0)
        o=len(blob);blob.extend(a.tobytes());return o
    meta['ix']=put(tri.astype(np.uint16));meta['bw']=put(np.array([[BW[i][0],BW[i][1],round(BW[i][2]*255)] for i in used],np.uint8))
    aoo=np.where(used<13380,np.clip(ao[np.minimum(used,len(ao)-1)],0,1),1.)
    meta['mk']=put(np.stack([aoo*255,lip[used]*255,brow[used]*255,lid[used]*255],1).round().astype(np.uint8))
    for n in names:
        q=make(n);pq=lambda a:np.round(a*32767/1.02).astype(np.int16);nq=lambda a:np.round(a*127).astype(np.int8);v=q['v'][used];N=q['N'][used];mid=mh.V0[used][:,0]<1e-6;v[mid,0]=0;N[mid,0]=0;N/=np.linalg.norm(N,axis=1,keepdims=True)
        meta['p'][n]=dict(v=put(pq(v)),N=put(nq(N)),g=put(pq(q['g'][used[hv]])),gN=put(nq(q['Ng'][used[hv]])),r=put(pq(q['r'][used[hv]])),rN=put(nq(q['Nr'][used[hv]])),b=q['bind'],q=q['bq'],d=q['dim']);print(n,'H %.2f'%(q['H']/10),'twist %.0f'%q['tw'],{k:q['dim'][k] for k in('hipy','shw','shy','hdy','ul','fl','tl','sl')})
    # eyes and lashes: small separate pieces
    js="// Bodies and faces of the cast, mixed from the CC0 base mesh and targets of MakeHuman (makehumancommunity.org). Made by tools/people/bake.py; do not edit\n'use strict';\nG.BODY="+json.dumps(meta,separators=(',',':'))+";G.BODY.b64='"+base64.b64encode(bytes(blob)).decode()+"';\n"
    open(GAME+'body.js','w').write(js);print('body.js',len(js)//1024,'KB; blob',len(blob)//1024)
