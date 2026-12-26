# 标题字体（站酷小薇）有三个字画错了：己画成巳，庭多了病字头，怀画成杯。这里补正，并给改过的字体换个名字，免得和原版混淆。
from array import array
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates


def fix(src, dst):
    f = TTFont(src, recalcTimestamp=False); g = f['glyf']; cm = f.getBestCmap()
    def put(ch,c,e,fl):
        n=cm[ord(ch)];G=g[n];G.coordinates=GlyphCoordinates(c);G.endPtsOfContours=e;G.flags=array('B',fl);G.numberOfContours=len(e)
        if hasattr(G,'program'):G.program.fromBytecode(b'')
        G.recalcBounds(g)
    def get(ch):
        c,e,fl=g[cm[ord(ch)]].getCoordinates(g);return [tuple(p) for p in c],list(e),list(fl)
    # 己: 已 with its left stroke brought down to the middle bar
    c,e,fl=get('已');c=[(x,476) if x<290 and 540<y<625 else (x,y) for x,y in c];adv=f['hmtx'][cm[ord('已')]];put('己',c,e,fl);f['hmtx'][cm[ord('己')]]=adv
    # 庭: without the two strokes on the left
    c,e,fl=get('庭');s=0;C=[];E=[];F=[]
    for k in e:
        P=c[s:k+1]
        if not(max(p[0] for p in P)<215 and max(p[1] for p in P)-min(p[1] for p in P)<170):C+=P;F+=fl[s:k+1];E.append(len(C)-1)
        s=k+1
    put('庭',C,E,F)
    # 怀: the heart radical instead of the tree
    c,e,fl=get('怀')
    for i in range(86,91):c[i]=(240,c[i][1])
    for i in range(3,8):c[i]=(330,c[i][1])
    for i in range(10,17):c[i]=(c[i][0],c[i][1]+100)
    c[9]=(330,632)
    for i in range(e[0]+1,e[1]+1):c[i]=(c[i][0]+8,c[i][1]+152)
    put('怀',c,e,fl)
    for n in f['name'].names:
        if n.nameID in (1, 3, 4, 6, 16):
            n.string = 'ChenyinTitle' if n.nameID == 6 else 'Chenyin Title'
        elif n.nameID == 0:
            n.string = n.toUnicode() + '. Modified for the game Chenyin: three glyphs redrawn, renamed.'
    f.save(dst)
