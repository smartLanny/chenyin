# all finished faces -> docs/faces.js
import glob,json,base64,io,os
from paths import WORK,GAME
from PIL import Image
# the light of the game is brighter than paper: paint a little deeper, and warmer
TONE={};DEF=(.865,.830,.835);RAWS=('heng','zhu')
tone=lambda n:(.93,.93,.93) if n in RAWS else TONE.get(n,DEF)
o={};tot=0
for f in sorted(glob.glob(WORK+'face/*.json')):
    n=os.path.basename(f)[:-5];j=json.load(open(f));b=io.BytesIO();Image.open(f[:-5]+'.png').convert('RGB').point([round(x*t) for t in tone(n) for x in range(256)]).save(b,'JPEG',quality=86,optimize=True,subsampling=1);tot+=b.tell()
    o[n]=dict(s=[round(x*t) for x,t in zip(j['skin'],tone(n))],y=j['cy'],w=j['w'],h=j['h'],u='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode())
open(GAME+'faces.js','w').write("// Painted faces, laid over the heads of body.js. Made by tools/people/facebake.py and facepack.py; do not edit\n'use strict';\nG.FACES="+json.dumps(o,separators=(',',':'))+';\n');print(list(o),tot//1024,'KB')
