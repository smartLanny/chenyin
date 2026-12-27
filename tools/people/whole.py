# a person of the cast at height 1, with the head brought to its proper size. used by bake.py and facebake.py alike
import numpy as np,mh
from cast import CAST,HEADS
from scipy.spatial import cKDTree
def bmap(b):
    if '.R' in b:return None
    n=b.replace('.L','')
    if n in('root','spine05') or n.startswith('pelvis'):return{'hip':1}
    if n=='spine04':return{'hip':.62,'ch':.38}
    if n=='spine03':return{'hip':.2,'ch':.8}
    if n in('spine02','spine01','breast','clavicle'):return{'ch':1}
    if n=='shoulder01':return{'ch':.72,'uL':.28}
    if n=='neck01':return{'ch':.8,'hd':.2}
    if n=='neck02':return{'ch':.42,'hd':.58}
    if n=='neck03':return{'ch':.08,'hd':.92}
    if n.startswith('upperarm'):return{'uL':1}
    if n.startswith('lowerarm'):return{'fL':1}
    if n=='wrist' or 'finger' in n or 'metacarpal' in n:return{'hL':1}
    if n.startswith('upperleg'):return{'tL':1}
    if n.startswith('lowerleg'):return{'sL':1}
    if n=='foot' or n.startswith('toe'):return{'oL':1}
    return{'hd':1}
body=np.array(sorted({i for f in mh.F['body'] for i in f}));NV=len(mh.V0)
_h=np.zeros(NV);_a=np.zeros(NV)
for b,l in mh.WT.items():
    n=b.replace('.L','').replace('.R','')
    m=bmap(n)
    for i,w in l:_a[i]+=w;_h[i]+=w*(m or {}).get('hd',0)
HW=np.where(_a>1e-6,_h/np.maximum(_a,1e-6),-1)
_no=np.nonzero(HW<0)[0];_kd=cKDTree(mh.V0[body]);HW[body]=np.maximum(HW[body],0);HW[_no]=np.where(np.isin(_no,body),HW[_no],HW[body][_kd.query(mh.V0[_no])[1]])
_lip=np.maximum(mh.mask('mouth/mouth-upperlip-volume-incr'),mh.mask('mouth/mouth-lowerlip-volume-incr'));_mid=body[np.abs(mh.V0[body][:,0])<1e-4]
# forearms a little longer for those whose hands hung too high
FORE={'shan':1.10,'gao':1.13,'lao':1.09,'du':1.05}
_fw={}
for sd in 'LR':
    a=np.zeros((NV,2))
    for b,l in mh.WT.items():
        if not b.endswith('.'+sd):continue
        k=0 if b.startswith('lowerarm') else 1 if b.startswith('wrist') or 'finger' in b or 'metacarpal' in b else None
        if k is None:continue
        for i,w in l:a[i,k]+=w
    a/=np.maximum(_a,1e-6)[:,None];n=np.nonzero((_a<1e-6)&~np.isin(np.arange(NV),body))[0];a[n]=a[body][_kd.query(mh.V0[n])[1]];_fw[sd]=a
def fore(v,k):
    v=v.copy()
    for sd in 'LR':
        e=mh.bone(v,'lowerarm01.'+sd)[0];w=mh.bone(v,'wrist.'+sd)[0];d=w-e;l=np.linalg.norm(d);d=d/l;t=np.clip((v-e)@d/l,0,1);q=_fw[sd];v+=d*((k-1)*l*(t*q[:,0]+q[:,1]))[:,None]
    return v
def chin(v):
    ly=(v[body][:,1]*_lip[body]).sum()/_lip[body].sum();m=v[_mid];q=m[(m[:,1]<ly-.011)&(m[:,1]>ly-.035)];c=q[q[:,2].argmax()];return m[(m[:,2]>c[2]-.02)&(m[:,1]>c[1]-.03)][:,1].min()
def eye(v):return v[14598:14670].mean(0)
def raw(name):
    v=mh.person(**CAST[name]);lo=v[body][:,1].min();H=v[body][:,1].max()-lo;return(v-[0,lo,0])/H,H
def cast(name,full=False):
    v,H=raw(name);e=eye(v)[1]-chin(v);t=HEADS.get(name,.0640);t,kx=t if isinstance(t,tuple) else(t,.72);s=t/e;sx=1-(1-s)*kx;p=mh.bone(v,'neck03.L' if 'neck03.L' in mh.SK['bones'] else 'neck03')[0]*[0,1,1];dy=(1-s)*(1-p[1]);w=HW[:,None];v=v*(1-w)+((v-p)*[sx,s,sx]+p+[0,dy,0])*w
    if name in FORE:v=fore(v,FORE[name])
    return(v,H,s,sx) if full else v
if __name__=='__main__':
    for n in CAST:
        a,_=raw(n);v,H,s,sx=cast(n,True);b=v[body];bi=lambda y0,y1,lim=9:2*max(b[(b[:,1]>y0)&(b[:,1]<y1)&(np.abs(b[:,0])<lim)][:,0])
        ch=chin(v);print(n,'eye-chin %.4f -> %.4f  scale %.3f %.3f  heads %.2f -> %.2f  crown %.3f'%(eye(a)[1]-chin(a),eye(v)[1]-ch,s,sx,1/(1-chin(a)),1/(1-ch),b[:,1].max()),'neck03 %.3f'%mh.bone(v,'neck03')[0][1])
