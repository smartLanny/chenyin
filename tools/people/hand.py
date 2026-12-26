# fingers: the open hand of the base mesh closed round a haft, or hanging easy
import mh,numpy as np
def rot(ax,a):
    ax=ax/np.linalg.norm(ax);c,s=np.cos(a),np.sin(a);x,y,z=ax
    return np.array([[c+x*x*(1-c),x*y*(1-c)-z*s,x*z*(1-c)+y*s],[y*x*(1-c)+z*s,c+y*y*(1-c),y*z*(1-c)-x*s],[z*x*(1-c)-y*s,z*y*(1-c)+x*s,c+z*z*(1-c)]])
FB=[f'finger{f}-{k}.L' for f in range(1,6) for k in(1,2,3)]
def frame(v):
    j=lambda b:mh.bone(v,b)[0]
    w=j('wrist.L');i=j('finger2-1.L');m=j('finger3-1.L');p=j('finger5-1.L')
    Y=-(m-w);Y/=np.linalg.norm(Y);Z=i-p;Z-=Y*(Z@Y);Z/=np.linalg.norm(Z);X=np.cross(Y,Z);return w,np.stack([X,Y,Z],1) # canonical: X back of the hand (left), -Y fingers, Z thumb side
def pose(v,curl,thumb,spread=0.):
    '''curl: per finger 2..5 three angles; thumb: list of (axis in hand frame, angle) per bone'''
    w,R=frame(v);X,Y,Z=R.T;n=-X # out of the palm
    M={}
    for f in range(2,6):
        P=np.eye(4);c=curl[f-2]
        for k in range(3):
            h,t=mh.bone(v,f'finger{f}-{k+1}.L');d=t-h;d/=np.linalg.norm(d);h2=(P@np.r_[h,1])[:3];d2=P[:3,:3]@d;ax=np.cross(d2,n) if k==0 else ax0
            if k==0:ax0=ax=ax/np.linalg.norm(ax);r=rot(ax,c[0])@rot(n,spread*(f-3.4))
            else:r=rot(ax,c[k])
            T=np.eye(4);T[:3,:3]=r;T[:3,3]=h2-r@h2;P=T@P;M[f'finger{f}-{k+1}.L']=P
    P=np.eye(4)
    for k in range(3):
        h,t=mh.bone(v,f'finger1-{k+1}.L');h2=(P@np.r_[h,1])[:3];r=np.eye(3)
        for ax,a in thumb[k]:r=rot(R@np.array(ax,float),a)@r
        T=np.eye(4);T[:3,:3]=r;T[:3,3]=h2-r@h2;P=T@P;M[f'finger1-{k+1}.L']=P
    o=np.c_[v,np.ones(len(v))];d=np.zeros_like(v);W=np.zeros(len(v))
    for b,m in M.items():
        if b not in mh.WT:continue
        ix=np.array([a for a,_ in mh.WT[b]]);ww=np.array([c for _,c in mh.WT[b]]);d[ix]+=(o[ix]@m.T)[:,:3]*ww[:,None];W[ix]+=ww
    return v*(1-W)[:,None]+d
D=np.radians
# loosely round a haft of about 3.4 cm
GRIP=dict(curl=[D(np.array(c)) for c in([44,70,42],[54,74,44],[60,76,46],[64,74,46])],thumb=[[((0,1,0),D(-30)),((1,0,0),D(14))],[((0,1,0),D(-26)),((1,0,0),D(12))],[((0,1,0),D(-36))]],spread=-.045)
REST=dict(curl=[D(np.array(c)) for c in([10,20,12],[16,25,14],[21,28,16],[25,30,18])],thumb=[[((0,1,0),D(-6)),((1,0,0),D(8))],[((1,0,0),D(8))],[((0,1,0),D(-10))]],spread=-.045)
if __name__=='__main__':
    import ras
    from cast import CAST
    v=mh.person(**CAST['xun'])/10;T=mh.tris(['body']);w,R=frame(v);c=((v[T].mean(1)-w)@R);T=T[(c[:,1]<.09)&(v[T].mean(1)[:,0]>.3)]
    ims=[]
    for nm,P in(('open',None),('grip',GRIP),('rest',REST)):
        q=v if P is None else pose(v*1.,**P);q=(q-w)@R
        for a in(90,-90,180,0):ims.append(ras.draw(q,T,a,h=.3,cy=-.06,W=360,H=360))
    ras.sheet(ims,'work/hand.jpg',4)
