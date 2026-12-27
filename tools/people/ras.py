# a plain shaded picture of a mesh, for looking at shapes
import numpy as np
from PIL import Image
def normals(v,t):
    n=np.zeros_like(v);f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    for k in range(3):np.add.at(n,t[:,k],f)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def draw(v,t,an=0,h=2.,cy=1.,W=400,H=700,col=None,n=None,el=0,cx=0,flat=False,bg=60):
    a=np.radians(an);R=np.array([[np.cos(a),0,-np.sin(a)],[0,1,0],[np.sin(a),0,np.cos(a)]]);e=np.radians(el);R=np.array([[1,0,0],[0,np.cos(e),-np.sin(e)],[0,np.sin(e),np.cos(e)]])@R
    n=normals(v,t) if n is None else n;p=(v-[0,cy,0])@R.T;m=n@R.T;s=H/h;x=(p[:,0]-cx)*s+W/2;y=H/2-p[:,1]*s;z=p[:,2]
    L=np.array([.45,.6,.75]);L/=np.linalg.norm(L)
    im=np.full((H,W,3),float(bg));zb=np.full((H,W),-1e9);c=np.ones((len(v),3))*200 if col is None else col
    X=x[t];Y=y[t];Z=z[t];ar=(X[:,1]-X[:,0])*(Y[:,2]-Y[:,0])-(X[:,2]-X[:,0])*(Y[:,1]-Y[:,0])
    for i in np.nonzero(np.abs(ar)>1e-9)[0]:
        a0,b0=X[i],Y[i];x0=max(0,int(np.ceil(a0.min()-.5)));x1=min(W-1,int(np.floor(a0.max()+.5)));y0=max(0,int(np.ceil(b0.min()-.5)));y1=min(H-1,int(np.floor(b0.max()+.5)))
        if x1<x0 or y1<y0:continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w1=((gx-a0[0])*(b0[2]-b0[0])-(a0[2]-a0[0])*(gy-b0[0]))/ar[i];w2=((a0[1]-a0[0])*(gy-b0[0])-(gx-a0[0])*(b0[1]-b0[0]))/ar[i];w0=1-w1-w2
        k=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6)
        if not k.any():continue
        zz=w0*Z[i,0]+w1*Z[i,1]+w2*Z[i,2];sub=zb[y0:y1+1,x0:x1+1];k&=zz>sub
        if not k.any():continue
        sub[k]=zz[k];ti=t[i]
        nn=(w0[...,None]*m[ti[0]]+w1[...,None]*m[ti[1]]+w2[...,None]*m[ti[2]]) if not flat else np.broadcast_to(np.cross(p[ti[1]]-p[ti[0]],p[ti[2]]-p[ti[0]]),w0.shape+(3,))
        nn=nn/np.maximum(np.linalg.norm(nn,axis=-1,keepdims=True),1e-9);l=.28+.72*np.clip(nn@L,0,1);cc=w0[...,None]*c[ti[0]]+w1[...,None]*c[ti[1]]+w2[...,None]*c[ti[2]]
        im[y0:y1+1,x0:x1+1][k]=(cc*l[...,None])[k]
    return Image.fromarray(np.clip(im,0,255).astype(np.uint8))
def sheet(ims,f,cols=None):
    cols=cols or len(ims);w,h=ims[0].size;r=(len(ims)+cols-1)//cols;o=Image.new('RGB',(w*cols,h*r))
    for i,m in enumerate(ims):o.paste(m,((i%cols)*w,(i//cols)*h))
    o.save(f,quality=90)
