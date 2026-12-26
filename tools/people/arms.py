# brings the arms of the base mesh from its wide rest pose down towards the sides, keeping the flesh of the shoulder whole
import numpy as np,mh
from scipy.sparse import csr_matrix,diags
from scipy.spatial.transform import Rotation as Ro
nz=lambda a:a/np.linalg.norm(a)
NV=len(mh.V0)
def basis(dr,front):
    Y=-nz(dr);Z=nz(front-Y*(front@Y));return np.stack([np.cross(Y,Z),Y,Z],1)
def swing(a,b,k=1.):
    c=np.cross(a,b);s=np.linalg.norm(c);return Ro.from_rotvec(c/max(s,1e-9)*np.arctan2(s,a@b)*k).as_matrix()
# weights of the left arm, from the full skeleton
_W=None
def weights(tights,body):
    global _W
    if _W is not None:return _W
    from scipy.spatial import cKDTree
    w=np.zeros((NV,4)) # trunk, shoulder blade, upper arm, lower arm and hand
    for b,l in mh.WT.items():
        if '.R' in b:k=0
        elif b.startswith('shoulder01'):k=1
        elif b.startswith('upperarm'):k=2
        elif b.startswith('lowerarm') or b.startswith('wrist') or 'finger' in b or 'metacarpal' in b:k=3
        else:k=0
        for i,q in l:w[i,k]+=q
    kd=cKDTree(mh.V0[body]);d,j=kd.query(mh.V0[tights],k=6);q=1/(d+.02);q/=q.sum(1,keepdims=True);w[tights]=(w[body][j]*q[...,None]).sum(1)
    s=w.sum(1,keepdims=True);w=np.where(s>1e-6,w/np.maximum(s,1e-6),[1,0,0,0]);_W=w;return w
_A=None
def adj():
    global _A
    if _A is None:
        E=set()
        for g in('body','helper-tights'):
            for f in mh.F[g]:
                n=len(f)
                for a in range(n):
                    i,j=f[a],f[(a+1)%n]
                    if i!=j:E.add((min(i,j),max(i,j)))
        E=np.array(list(E));i=np.r_[E[:,0],E[:,1]];j=np.r_[E[:,1],E[:,0]];M=csr_matrix((np.ones(len(i)),(i,j)),(NV,NV));d=np.asarray(M.sum(1)).ravel();_A=(diags(1/np.maximum(d,1))@M,d>0,np.array([M.indices[M.indptr[k]] if M.indptr[k+1]>M.indptr[k] else k for k in range(NV)]))
    return _A
def smooth(v,n):
    A,ok,_=adj();u=v.copy()
    for _ in range(n):u=np.where(ok[:,None],u*.5+.5*(A@u),u)
    return u
def frames(s,N,nb):
    t=s[nb]-s;t-=N*(t*N).sum(1,keepdims=True);t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-12);return np.stack([t,N,np.cross(t,N)],2)
def lower(v,j,normals,body,tights,A=27,BEND=32,n=14):
    # j: c (root of the shoulder blade), s, e, w and the front directions cu, cf
    u=nz(j['e']-j['s']);f=nz(j['w']-j['e']);a=np.radians(A);u1=nz(np.array([np.sin(a),-np.cos(a),-.02]))
    Rs=swing(u,u1,.38);c=j['c'];s1=c+Rs@(j['s']-c);B0=basis(u,j['cu']);Z1=np.array([-.30,0,1.]);B1=basis(u1,Z1);Ru=B1@B0.T;e1=s1+Ru@(j['e']-j['s'])
    f1=nz(u1*np.cos(np.radians(BEND))+B1[:,2]*np.sin(np.radians(BEND)));cf1=-nz(u1-f1*(u1@f1));F0=basis(f,j['cf']);F1=basis(f1,cf1);Rf=F1@F0.T;w1=e1+Rf@(j['w']-j['e'])
    W=weights(tights,body);T=[(np.eye(3),np.zeros(3),np.zeros(3)),(Rs,c,c),(Ru,j['s'],s1),(Rf,j['e'],e1)]
    def lbs(p,side=1):
        o=np.zeros_like(p)
        for k,(R,b,t) in enumerate(T):o+=W[:,k:k+1]*((p-b)@R.T+t)
        return o
    v1=lbs(v);A_,ok,nb=adj();arm=W[:,1:].sum(1)
    # flesh: what the plain bending squeezes or tears is laid out evenly again, then the old relief is put back on
    s0=smooth(v,n);N0=normals(s0);d=np.einsum('nij,ni->nj',frames(s0,N0,nb),v-s0);s2=smooth(v1,n);N2=normals(s2);v2=s2+np.einsum('nij,nj->ni',frames(s2,N2,nb),d)
    # where: round the shoulder and the crook of the arm, fading out to the hand
    ds=np.linalg.norm(v-j['s'],axis=1);de=np.linalg.norm(v-j['e'],axis=1);k=np.maximum(np.clip((.125-ds)/.04,0,1),np.clip((.055-de)/.02,0,1));k=np.where(v[:,0]>-1e-6,k,0)*np.clip(arm*30+np.clip((.10-ds)/.03,0,1),0,1);k=smooth(np.repeat(k[:,None],3,1),4)[:,:1]
    out=np.where(v[:,:1]>-1e-6,v1*(1-k)+v2*k,v);return out,lbs,dict(s=s1,e=e1,w=w1,cu=B1[:,2],cf=cf1,Rf=Rf)
