# lays a drawn face over the modelled one: finds the same 478 points on both, bends the drawing to fit, keeps the paint and drops the paper and hair
# python3 facebake.py name image [x0,y0,x1,y1] -> work/face/<name>.png + preview
import sys,os,json,numpy as np,cv2
import mh,ras,lm
from cast import CAST
from whole import cast
from scipy.interpolate import RBFInterpolator
W,H=384,512;SW,SH=.1125,.15 # texture size, and how much of the body height it covers
CLEAN='-hair' not in sys.argv # the drawing shows the whole forehead
MX=float(next((a[3:] for a in sys.argv if a.startswith('mx=')),1));BODY=next((a[5:] for a in sys.argv if a.startswith('body=')),None);RAW='-raw' in sys.argv
ARG=lambda k,d:float(next((a[len(k)+1:] for a in sys.argv if a.startswith(k+'=')),d));BROW=ARG("brow",.6);LASH=ARG('lash',.75)
from paths import WORK
OUT=WORK+'face/';os.makedirs(OUT,exist_ok=True)
T=np.vstack([mh.tris(['body']),mh.tris(['helper-l-eye','helper-r-eye'])]);LA=mh.tris(['helper-l-eyelashes-1','helper-l-eyelashes-2','helper-r-eyelashes-1','helper-r-eyelashes-2'])
def model(name):
    return cast(name)
def shot(v,ey,k=2):
    col=np.ones((len(v),3))*[222,186,160]
    lip=np.maximum(mh.mask('mouth/mouth-upperlip-volume-incr'),mh.mask('mouth/mouth-lowerlip-volume-incr'));col-=lip[:,None]*[60,90,80]
    brow=mh.mask('eyebrows/eyebrows-trans-up');col-=np.clip(brow*2-1.2,0,1)[:,None]*[150,130,110]
    for g in('l','r'):
        for f in mh.F[f'helper-{g}-eye']:
            col[f]=[235,230,222]
        ids=np.array(sorted({i for f in mh.F[f'helper-{g}-eye'] for i in f}));c=v[ids].mean(0);r=np.linalg.norm(v[ids]-c,axis=1).max()
        for i in ids:
            if np.hypot(*(v[i]-c)[:2])<r*.5 and v[i,2]>c[2]:col[i]=[40,28,22]
        for q in(1,2):
            for f in mh.F[f'helper-{g}-eyelashes-{q}']:col[f]=[20,14,14]
    # the picture is centred on the window that the texture covers, with room round it
    return np.asarray(ras.draw(v,np.vstack([T,LA]),0,h=SH*1.4,cy=ey,W=int(W*k*1.6),H=int(H*k*1.4),col=col))
def bake(name,img,box=None,skin=None,body=None):
    v=model(body or name);e=v[14598:14670].mean(0);cy=e[1]-.021
    k=2;R=shot(v,cy,k);m=lm.marks(R)
    if m is None:raise SystemExit('no face found on the model '+name)
    im=cv2.cvtColor(cv2.imread(img),cv2.COLOR_BGR2RGB)
    if box:x0,y0,x1,y1=box;im=im[y0:y1,x0:x1]
    f=1200/max(im.shape[:2]);im=cv2.resize(im,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC if f>1 else cv2.INTER_AREA);d=lm.marks(im)
    if d is None: # a mask: set it by the pupils (y 470), the chin (y 800) and the middle line that every drawing keeps to
        g=im.shape[0]/1024;e2=v[14598:14670].mean(0);S=R.shape[0]/(SH*1.4);ep=R.shape[0]/2-(e2[1]-cy)*S;ch=m[152,1];ky=(800-470)*g/(ch-ep);d=np.stack([512*g+(m[:,0]-R.shape[1]/2)*ky*MX,470*g+(m[:,1]-ep)*ky],1);print('set by the lines')
    # model pixels -> texture pixels
    s=k;ox=(R.shape[1]-W*k)/2;oy=(R.shape[0]-H*k)/2;M=(m[:,:2]-[ox,oy])/k
    I=np.setdiff1d(np.arange(478),[]);rb=RBFInterpolator(M[I],d[I,:2],kernel='thin_plate_spline',smoothing=3,degree=1)
    gx,gy=np.meshgrid(np.arange(W)+.5,np.arange(H)+.5);q=rb(np.stack([gx.ravel(),gy.ravel()],1)).reshape(H,W,2).astype(np.float32)
    sc=np.sqrt(abs(np.linalg.det(np.linalg.lstsq(np.c_[M,np.ones(478)],d[:,:2],rcond=None)[0][:2])));src=im if sc<1.3 else cv2.GaussianBlur(im,(0,0),sc*.35)
    t=cv2.remap(src,q[...,0],q[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    # inside of the face, a little past the outline that was found
    OV=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
    ov=np.zeros((H,W),np.uint8);cv2.fillPoly(ov,[np.round(M[OV]).astype(np.int32)],255)
    return dict(tex=t,oval=ov,M=M,R=R,v=v,cy=cy,name=name,off=(ox,oy))
def skin_tone(t,ov):
    e=cv2.erode(ov,np.ones((41,41)));p=t[e>0].astype(float);l=p.mean(1);g=p[(l>np.percentile(l,45))&(l<np.percentile(l,85))];return np.median(g,0)
def finish(o,hair=None):
    t=o['tex'].astype(np.float32);ov=o['oval'];c=skin_tone(o['tex'],ov);M=o['M']
    # what is not skin, brow, eye or lip near the rim is hair or paper: paint skin there
    lab=cv2.cvtColor(o['tex'],cv2.COLOR_RGB2LAB).astype(np.float32);cl=cv2.cvtColor(np.uint8([[c]]),cv2.COLOR_RGB2LAB)[0,0].astype(np.float32)
    dark=(lab[...,0]<cl[0]*.72)|(np.hypot(lab[...,1]-cl[1],lab[...,2]-cl[2])>26)
    keep=np.zeros((H,W),np.uint8)
    for ids in([70,63,105,66,107,55,65,52,53,46],[300,293,334,296,336,285,295,282,283,276],[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249],[61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146],[168,193,122,196,3,51,5,4,1,281,248,419,351,417,48,115,220,45,275,440,344,278,294,327,2,98,64]):
        h=cv2.convexHull(np.round(M[ids]).astype(np.int32));cv2.fillPoly(keep,[h],255)
    keep=cv2.dilate(keep,np.ones((13,13)))
    top=np.zeros((H,W),bool);by=min(M[105][1],M[334][1]);yy=np.arange(H)[:,None]
    rim=cv2.erode(ov,np.ones((25,25)))==0
    bad=(dark&(keep==0)&(rim if CLEAN else rim|(yy<by-10)))|(ov==0);bad=cv2.dilate(bad.astype(np.uint8),np.ones((5,5)))>0;bad&=keep==0
    o['bad']=bad
    f=cv2.inpaint(o['tex'],(bad&(cv2.dilate(ov,np.ones((9,9)))>0)).astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32)
    w=cv2.GaussianBlur(cv2.erode(ov,np.ones((31,31))).astype(np.float32)/255,(0,0),9)[...,None];w=np.maximum(w,cv2.GaussianBlur(keep.astype(np.float32)/255,(0,0),4)[...,None]*(ov[...,None]>0))
    # even out the broad light and shade of the drawing: the game lights the face itself
    lum=f.mean(2);sm=cv2.GaussianBlur(np.where(keep>0,c.mean(),lum).astype(np.float32),(0,0),45);g=np.clip(c.mean()/np.maximum(sm,20),.75,1.35)**.6;f=f*g[...,None]
    r=f*w+c*(1-w)
    # drawn to be read from some way off: brows a third heavier, one dark stroke along the upper lid that runs on past the corner
    bm=np.zeros((H,W),np.uint8)
    for ids in([70,63,105,66,107,55,65,52,53,46],[300,293,334,296,336,285,295,282,283,276]):cv2.fillPoly(bm,[cv2.convexHull(np.round(M[ids]).astype(np.int32))],255)
    bm=cv2.GaussianBlur(cv2.dilate(bm,np.ones((9,7))).astype(np.float32)/255,(0,0),2.2)[...,None];dk=cv2.erode(r.astype(np.float32),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,7)));r=r*(1-bm*BROW)+np.minimum(dk,r)*bm*BROW
    lm_=np.zeros((H,W),np.uint8)
    for ids,q in(([33,246,161,160,159,158,157,173],-1),([263,466,388,387,386,385,384,398],1)):
        P=M[ids].copy();P[:,1]-=1.2;t=P[0]+[q*7,-2.5];P=np.vstack([t,P]);cv2.polylines(lm_,[np.round(P*8).astype(np.int32)],False,255,4,cv2.LINE_AA,3)
    lm_=cv2.GaussianBlur(lm_.astype(np.float32)/255,(0,0),1.0)[...,None]*LASH;r=r*(1-lm_)+np.array([34,24,22.])*lm_
    return np.clip(r,0,255).astype(np.uint8),c
if __name__=='__main__':
    name=sys.argv[1];box=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 and sys.argv[3][0].isdigit() else None
    o=bake(name,sys.argv[2],box,body=BODY);r,c=finish(o)
    if RAW:r=o['tex']
    cv2.imwrite(OUT+name+'.png',cv2.cvtColor(r,cv2.COLOR_RGB2BGR))
    json.dump(dict(skin=[round(float(x)) for x in c],cy=round(float(o['cy']),5),w=SW,h=SH),open(OUT+name+'.json','w'))
    ox,oy=o['off'];R=o['R'][int(oy):int(oy)+H*2,int(ox):int(ox)+W*2];R=cv2.resize(R,(W,H),interpolation=cv2.INTER_AREA);A=R.copy();[cv2.circle(A,(int(x),int(y)),1,(255,0,0),-1) for x,y in o['M']]
    pv=np.hstack([A,o['tex'],r,cv2.addWeighted(R,.5,r,.5,0)]);cv2.imwrite(OUT+name+'_pv.jpg',cv2.cvtColor(pv,cv2.COLOR_RGB2BGR));print(name,'skin',c.round())
