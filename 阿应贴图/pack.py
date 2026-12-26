# packs the pieces of 阿应 into guide_art.js. real art in OUT wins over the stand-ins in tex/
import sys,os,io,base64
from PIL import Image,ImageFilter
import numpy as np
D=os.path.dirname(os.path.abspath(__file__));OUT=sys.argv[1] if len(sys.argv)>1 else '';DST=sys.argv[2] if len(sys.argv)>2 else D+'/../src/guide_art.js'
R={'skirt':(0,0,2048,640),'hair-long-a':(0,640,512,1024),'hair-long-b':(512,640,512,1024),'hair-cap':(1024,640,1024,384),'hair-fringe':(1024,1024,512,512),'sleeve':(1536,1024,512,512),'trim':(1024,1536,1024,128),'yunjian':(0,1664,1024,256),'bodice':(1024,1664,512,256),'belt':(1536,1664,512,256),'sash':(0,1920,512,128),'shawl':(512,1920,512,128),'petal-gold':(1024,1920,256,128),'petal-cream':(1280,1920,256,128),'petal-orange':(1536,1920,256,128),'petal-peony':(1792,1920,256,128)}
TURN={'petal-gold','petal-cream','petal-orange','petal-peony'}
def f(n):
    for d in(OUT,D+'/tex'):
        p=os.path.join(d,n+'.png') if d else ''
        if p and os.path.exists(p): return p
# the game's own light pushes orange toward red, so painted oranges are laid on softer than they should look; combed glints are calmed
def grade(n,c):
    a=np.asarray(c).astype(np.float32)
    if n.startswith('hair'):
        b=np.asarray(c.filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(9))).astype(np.float32);d=(a-b).mean(-1,keepdims=True);k=np.clip((d-14)/26,0,1);a=a*(1-k*.62)+b*k*.62
    if n.startswith('hair') or n=='sash':
        g=a.mean(-1,keepdims=True);a=g+(a-g)*(.80 if n!='sash' else .80);a=a*.89+np.array([255,222,190],np.float32)*.11
    return Image.fromarray(a.clip(0,255).astype(np.uint8))
def seam(im,m=48): # left and right edge meet behind her head
    a=np.asarray(im).astype(np.float32);w=a.shape[1];o=a.copy();e=(a[:,:1]+a[:,-1:])/2
    for i in range(m):
        t=(1-i/m)**2*1.
        o[:,i]=a[:,i]*(1-t*.5)+a[:,w-1-i]*t*.5;o[:,w-1-i]=a[:,w-1-i]*(1-t*.5)+a[:,i]*t*.5
    return o
KN={'sleeve':.45,'bodice':.45,'shawl':.6,'trim':.35}
C=Image.new('RGB',(2048,2048),(200,120,80));N=np.zeros((1024,1024,3),np.uint8);N[...]=(128,128,128)
for n,(x,y,w,h) in R.items():
    c=Image.open(f(n)).convert('RGB');g=Image.open(f(n+'-height'));s=Image.open(f(n+'-shade')).convert('L')
    a=np.asarray(g).astype(np.float32);a=a[...,0] if a.ndim==3 else a;a/=65535. if a.max()>256 else 255.
    g=Image.fromarray(a);sz=(h,w) if n in TURN else (w,h)
    c=c.resize(sz,Image.LANCZOS);g=g.resize(sz,Image.BILINEAR);s=s.resize(sz,Image.LANCZOS)
    real=OUT and f(n).startswith(OUT)
    if real:c=grade(n,c)
    if n=='hair-cap':c=Image.fromarray(seam(c).astype(np.uint8));g=Image.fromarray(seam(g));s=Image.fromarray(seam(s).astype(np.uint8))
    if n in TURN:c,g,s=[i.transpose(Image.ROTATE_90) for i in(c,g,s)] # base of the petal at the left
    C.paste(c,(x,y));w2,h2=w//2,h//2;a=np.asarray(g.resize((w2,h2),Image.BILINEAR))
    wrap=n in('skirt','hair-cap','sleeve','yunjian','belt','trim');p=np.pad(a,((3,3),(3,3)),'edge')
    if wrap:p[:,:3]=np.pad(a,((3,3),(0,0)),'edge')[:,-3:];p[:,-3:]=np.pad(a,((3,3),(0,0)),'edge')[:,:3]
    k=np.array([1,4,6,4,1])/16.;p=np.apply_along_axis(lambda v:np.convolve(v,k,'same'),0,p);p=np.apply_along_axis(lambda v:np.convolve(v,k,'same'),1,p);p=p[2:-2,2:-2]
    gx=(p[1:-1,2:]-p[1:-1,:-2])*5.*(KN.get(n,1) if real else 1);gy=(p[2:,1:-1]-p[:-2,1:-1])*5.*(KN.get(n,1) if real else 1);l=np.sqrt(gx*gx+gy*gy+1)
    N[y//2:y//2+h2,x//2:x//2+w2]=np.stack([-gx/l*127+128,-gy/l*127+128,np.asarray(s.resize((w2,h2),Image.LANCZOS))],-1).clip(0,255)
F=Image.new('RGBA',(2048,1024),(0,0,0,0));F.paste(Image.open(f('face-base')).convert('RGBA').resize((1024,1024),Image.LANCZOS),(0,0))
for i,n in enumerate(['eye-open','iris','eye-closed','eye-joy','brow','mouth-smile','mouth-talk','mouth-oh','mouth-sad','eye-white','eye-wide','white-wide']):
    im=np.asarray(Image.open(f(n)).convert('RGBA').resize((256,256),Image.LANCZOS)).copy()
    # colour bleeds outwards under the clear parts so that edges do not go dark
    m=im[...,3]>8;col=im[...,:3][m].mean(0) if m.any() else [0,0,0];r=im[...,:3].astype(np.float32);al=im[...,3:].astype(np.float32)/255
    q=Image.fromarray((r*al).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5));qa=np.asarray(Image.fromarray((al[...,0]*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(np.float32)/255
    bl=np.where(qa[...,None]>.02,np.asarray(q)/np.maximum(qa[...,None],.02),col);r=np.where(al>.6,r,bl);F.paste(Image.fromarray(np.concatenate([r.clip(0,255),al*255],-1).astype(np.uint8),'RGBA'),(1024+i%4*256,i//4*256))
def b(im,**k):
    o=io.BytesIO();im.save(o,'WEBP',**k);return 'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
a,n,c=b(C,quality=82,method=6),b(Image.fromarray(N),quality=90,method=6),b(F,quality=92,method=6,exact=True)
C.save(D+'/atlas.png');Image.fromarray(N).save(D+'/nrm.png');F.save(D+'/face.png')
rects=','.join("'%s':[%d,%d,%d,%d]"%(k,*v) for k,v in R.items())
open(DST,'w').write("// painted sheets of 阿应, packed by art/pack.py. do not edit by hand\n'use strict';\nG.YART={R:{%s},c:'%s',n:'%s',f:'%s'};\n"%(rects,a,n,c));print(len(a)//1024,len(n)//1024,len(c)//1024,'KB')
