# opens the painted sheets that are packed inside the scripts, and puts them back
# python3 sheets.py unpack faces DIR   -> DIR/<name>.jpg, 384x512, one face each        python3 sheets.py pack faces DIR
# python3 sheets.py unpack aying DIR   -> DIR/{colour,normal,face}.webp, the guide's cloth and hair, her face   python3 sheets.py pack aying DIR
# colours of faces.js are already toned for the light of the game: paint on what is unpacked, do not tone again
import sys,re,os,io,base64
from PIL import Image
from paths import GAME
do,what,D=sys.argv[1:4];os.makedirs(D,exist_ok=True)
F=GAME+dict(faces='faces.js',aying='guide_art.js')[what];s=open(F,encoding='utf8').read()
PAT=re.compile(r'"(\w+)":\{"s":[^{}]*?"u":"data:image/(jpeg);base64,([^"]+)"' if what=='faces' else r"\b([cnf]):'data:image/(webp);base64,([^']+)'")
NAME=(lambda k:k+'.jpg') if what=='faces' else (lambda k:dict(c='colour',n='normal',f='face')[k]+'.webp')
n=0
def one(m):
    global n
    p=os.path.join(D,NAME(m[1]));old=base64.b64decode(m[3])
    if do=='unpack':open(p,'wb').write(old);n+=1;return m[0]
    # a painted copy may come back as .png; what was not touched goes back bit for bit
    q=os.path.splitext(p)[0]+'.png';src=q if os.path.exists(q) else p
    if not os.path.exists(src):return m[0]
    if src==p and open(p,'rb').read()==old:return m[0]
    a=Image.open(io.BytesIO(old));im=Image.open(src)
    if im.size!=a.size:raise SystemExit(f'{src}: size {im.size}, must be {a.size}')
    b=io.BytesIO()
    if what=='faces':im.convert('RGB').save(b,'JPEG',quality=88,optimize=True,subsampling=1)
    else:im.convert('RGBA' if m[1]=='f' else 'RGB').save(b,'WEBP',quality=dict(c=84,n=90,f=92)[m[1]],method=6,exact=True)
    n+=1;return m[0].replace(m[3],base64.b64encode(b.getvalue()).decode())
t=PAT.sub(one,s)
if do=='pack':open(F,'w',encoding='utf8').write(t)
print(do,n,'sheets',F)
