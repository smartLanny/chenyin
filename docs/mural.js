// what is painted on the walls of the empty grave: the people who will walk him out, not one of them with a face yet
'use strict';
{
const T=THREE,S=G.TOMB,INK='#231a19',SK='#c9ab86',C={och:'#9a7440',gre:'#4c7560',blu:'#41608a',pur:'#6f5a5c',lim:'#cfc2a6',brn:'#664d3a',gry:'#77736c'};
const N=2048,H=1024,CW=256,CH=512;                    // eight cells across, two down; a figure is drawn in a box 100 wide, 200 high
const draw=()=>{const cv=document.createElement('canvas');cv.width=N;cv.height=H;const x=cv.getContext('2d');x.lineCap=x.lineJoin='round';const R=RNG(515);
  const cell=(i,f,flip)=>{x.save();x.translate((i%8)*CW,(i/8|0)*CH);x.scale(2.56,2.56);f();x.restore()};
  // a brush never keeps one width: the same line twice, a hair apart
  const ink=(p,w=1.5,a=.9)=>{w*=.8;x.strokeStyle=INK;x.globalAlpha=a;x.lineWidth=w;x.stroke(p);x.globalAlpha=a*.5;x.save();x.translate(.5,.42);x.lineWidth=w*.7;x.stroke(p);x.restore();x.globalAlpha=1};
  const fill=(p,c,sh=.3)=>{x.fillStyle=c;x.fill(p);if(sh){x.save();x.clip(p);x.strokeStyle='#1c1210';for(const[w,a]of[[15,.10],[8,.13],[4,.14]]){x.globalAlpha=a*sh/.3;x.lineWidth=w;x.stroke(p)}x.restore();x.globalAlpha=1}};
  const P=d=>new Path2D(d),shape=(d,c,w=1.5,sh)=>{const p=P(d);fill(p,c,sh);ink(p,w)},line=(d,w=1.1,a=.8)=>ink(P(d),w,a);
  // a wide sleeve from shoulder to wrist, hanging a little; the hand comes out of it
  const sleeve=(a,b,c,col,o={})=>{const w0=o.w0||10,w1=o.w1||7,dr=o.drop??9;const n=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]};const n0=n(a,b),n1=n(b,c),m=[(n0[0]+n1[0])/2,(n0[1]+n1[1])/2];const s=(m[1]>0?1:-1);
    const d=`M${a[0]-n0[0]*w0*s} ${a[1]-n0[1]*w0*s}Q${b[0]-m[0]*w0*s} ${b[1]-m[1]*w0*s} ${c[0]-n1[0]*w1*.8*s} ${c[1]-n1[1]*w1*.8*s}L${c[0]+n1[0]*w1*.6*s} ${c[1]+n1[1]*w1*.6*s+dr}Q${b[0]+m[0]*w0*s} ${b[1]+m[1]*w0*s+dr*.9} ${a[0]+n0[0]*w0*s} ${a[1]+n0[1]*w0*s+3}Q${a[0]-(b[0]-a[0])*.32} ${a[1]-(b[1]-a[1])*.34} ${a[0]-n0[0]*w0*s} ${a[1]-n0[1]*w0*s}Z`;
    if(!o.nohand){const h=new Path2D();h.ellipse(c[0]+(c[0]-b[0])*.10,c[1]+(c[1]-b[1])*.10+1,4.2,3.6,0,0,TAU);fill(h,o.sk||SK,0);ink(h,1.1)}const p=P(d);fill(p,col);ink(p,1.5);line(`M${(a[0]+b[0])/2} ${(a[1]+b[1])/2+2}Q${b[0]} ${b[1]+dr*.55} ${c[0]-(c[0]-b[0])*.25} ${c[1]+dr*.4}`,.9,.6);line(`M${b[0]-(b[0]-a[0])*.2} ${b[1]-2}q3 4 1 9`,.8,.5)};
  // when everyone was there he came back and gave them faces: eyes lowered, nobody's twice. the one he only outlined he left as he was
  const seen=G.seven&&G.seven.seen();let nf=0;const face=(cx,cy)=>{const n=nf++,b=[-.5,.5,0,-.9,.3][n%5],e=[1.5,-1.3,1.1,-1.1][n%4],m=[-.9,1,.2][n%3];
    line(`M${cx-1.6} ${cy-1.8+b}q2.800 ${-1.7-b} 5.600 ${-.2-b}M${cx+6.500} ${cy-2-b*.4}q1.800 -1.200 3.400 ${b*.6}`,1.1,.85);line(`M${cx-1} ${cy+1.500}q2.300 ${e} 4.600 .2M${cx+6.700} ${cy+1.500}q1.400 ${e*.8} 2.900 -.1`,1.35,.95);line(`M${cx+5.600} ${cy+2.400}q2.600 3.300 .1 4`,.85,.7);line(`M${cx+2.600} ${cy+9.200}q2.300 ${m} 4.400 -.2`,1.25,.85)};
  // he looks to the right. everything but the eyes, the nose and the mouth
  const head=(cx,cy,k,o)=>{const f=P(`M${cx-8} ${cy-6}C${cx-9} ${cy+5} ${cx-5} ${cy+13} ${cx+2} ${cy+14}C${cx+9} ${cy+13.500} ${cx+11.500} ${cy+5} ${cx+10.500} ${cy-4}C${cx+10} ${cy-12} ${cx-7} ${cy-13} ${cx-8} ${cy-6}Z`);fill(f,o.pale?C.lim:SK,.16);ink(f,1.35);
    const e=P(`M${cx-7.500} ${cy-1}c-4 -1 -4.500 6 -.5 6.500`);fill(e,o.pale?C.lim:SK,0);ink(e,1);if(seen&&!o.pale)face(cx,cy);
    if(o.hat==='cap'){shape(`M${cx-10} ${cy-3}C${cx-11} ${cy-11} ${cx-8} ${cy-14} ${cx-6} ${cy-14}C${cx-8} ${cy-25} ${cx+5} ${cy-27} ${cx+6} ${cy-15}C${cx+11} ${cy-13} ${cx+12} ${cy-8} ${cx+11} ${cy-4}C${cx+4} ${cy-8} ${cx-3} ${cy-8} ${cx-10} ${cy-3}Z`,'#2a2526',1.4,0);line(`M${cx-9} ${cy-5}c-8 2 -12 8 -13 16M${cx-9} ${cy-6}c-10 -1 -15 3 -18 9`,2.6,.95)}
    else if(o.hat==='bun'){shape(`M${cx-10} ${cy+3}C${cx-14} ${cy-8} ${cx-8} ${cy-15} ${cx} ${cy-15}C${cx+8} ${cy-15} ${cx+12} ${cy-10} ${cx+11} ${cy-4}C${cx+4} ${cy-10} ${cx-4} ${cy-7} ${cx-6} ${cy+4}Z`,'#2a2526',1.3,0);shape(`M${cx-3} ${cy-14}C${cx-13} ${cy-18} ${cx-11} ${cy-31} ${cx-1} ${cy-30}C${cx+8} ${cy-29} ${cx+7} ${cy-17} ${cx+2} ${cy-14}Z`,'#2a2526',1.3,0);line(`M${cx-12} ${cy-24}l22 5`,1.6)}
    else if(o.hat==='helm'){shape(`M${cx-12} ${cy+12}C${cx-13} ${cy-4} ${cx-11} ${cy-15} ${cx+1} ${cy-17}C${cx+12} ${cy-15} ${cx+13} ${cy-6} ${cx+12} ${cy-4}C${cx+4} ${cy-9} ${cx-4} ${cy-8} ${cx-6} ${cy+1}L${cx-4} ${cy+13}Z`,o.hc||C.och,1.5);line(`M${cx-11} ${cy-6}C${cx-4} ${cy-13} ${cx+6} ${cy-13} ${cx+12} ${cy-7}M${cx+1} ${cy-17}v-6`,1.4);shape(`M${cx-2} ${cy-22}c-8 -3 -13 3 -20 1c4 6 14 9 21 5Z`,C.gre,1.1)}
    else if(o.hat==='hood'){shape(`M${cx-10} ${cy+12}C${cx-15} ${cy-4} ${cx-10} ${cy-18} ${cx+2} ${cy-19}C${cx+13} ${cy-17} ${cx+13} ${cy-8} ${cx+11} ${cy-4}C${cx+4} ${cy-10} ${cx-4} ${cy-8} ${cx-5} ${cy+2}L${cx-3} ${cy+14}Z`,o.hc||C.lim,1.4)}};
  // a round-collared gown to the ankle, belted low, walking
  const man=o=>{const c=o.c,L=o.long??176,b=o.bare;x.save();if(o.lean){x.translate(50,190);x.rotate(o.lean);x.translate(-50,-190)}o.back&&o.back();
    const bt=q=>shape(`M${q-5} ${L-6}L${q-6} 187C${q-6} 193 ${q+12} 193.500 ${q+15} 190C${q+15} 185 ${q+7} 184 ${q+6} ${L-6}Z`,b?C.lim:'#322a2a',1.3,0);bt(38);bt(59);
    const body=`M46 52C38 53 34 58 33 66C31 84 34 94 34 104C32 126 29 150 27 ${L}C36 ${L+4} 42 ${L-1} 50 ${L+3}C58 ${L+5} 66 ${L} 73 ${L+1}C73 150 69 126 67 105C69 92 68 76 66 65C64 57 60 53 56 52Z`;
    shape(body,b?C.lim:c,1.7);if(o.tr)shape(`M27 ${L-5}C40 ${L+1} 60 ${L-1} 73 ${L-4}V${L+1}C60 ${L+2} 40 ${L+5} 27 ${L}Z`,o.tr,1);
    line(`M46 108C44 130 40 150 41 ${L-2}M53 108C54 130 56 150 55 ${L}M61 108C63 126 66 146 66 ${L-3}M38 109C36 124 33 140 32 ${L-8}`,1.05,.72);line('M40 72C42 82 40 92 41 101M60 70C58 82 61 92 59 101M48 80q3 10 1 20',.9,.5);
    shape('M33 101C44 106 58 106 68.500 101L68.500 107C58 112 44 112 33 107Z',b?C.lim:'#2e2425',1.2,0);if(!b)for(const q of[38,46,54,62]){x.fillStyle='#a98a52';x.fillRect(q,105,3.4,3.4)}line('M36 109c-3 8 0 16 -3 24M39 110c-1 7 2 12 0 18',1.3,.8);
    shape('M44 53C46 60 57 60 59 53L57 49H46Z',o.in||C.lim,1.1,0);head(o.hx||53,37,1,o);o.front&&o.front();x.restore()};
  const pole=(d,w=3.2,c='#5b4030')=>{const p=P(d);x.strokeStyle=INK;x.lineWidth=w+2;x.stroke(p);x.strokeStyle=c;x.lineWidth=w;x.stroke(p)};
  // 0 the one in front with the lantern
  cell(0,()=>man({c:C.gre,hat:'cap',front(){pole('M60 88L92 34');line('M92 34v9',1.2);shape('M84 44H100C103 54 102 66 99 72H85C81 66 81 54 84 44Z','#d9b26a',1.4,.12);line('M88 44c-3 9 -3 19 0 28M92 44v28M96 44c3 9 3 19 0 28',.8,.6);shape('M86 40H98V44H86ZM87 72H97V75H87Z','#3a2a26',1,0);line('M92 75v14M90 76v10M94 76v11',1);sleeve([40,66],[42,88],[60,87],C.gre);sleeve([63,66],[72,82],[74,66],C.gre,{drop:12})}}));
  // 1 the drum, slung
  cell(1,()=>man({c:C.och,hat:'cap',lean:.03,front(){const e=new Path2D();e.ellipse(72,104,17,21,0,0,TAU);const q=P('M66 84C80 80 92 84 94 104C92 124 80 128 66 124Z');fill(q,C.brn);ink(q,1.5);fill(e,'#d8c7a0',.2);ink(e,1.7);for(let i=0;i<14;i++){const a=i/14*TAU;x.fillStyle=INK;x.beginPath();x.arc(72+Math.cos(a)*14.500,104+Math.sin(a)*18,1.1,0,7);x.fill()}line('M44 56C52 70 62 78 70 84',2.2);sleeve([38,67],[34,90],[56,100],C.och);sleeve([62,66],[80,72],[84,58],C.och,{drop:12});pole('M86 58L70 88',2.4)}}));
  // 2 the banner that goes before the dead
  cell(2,()=>man({c:C.blu,hat:'cap',back(){pole('M70 190V6',3.4);pole('M52 10H88',2.6);shape('M54 12H86C88 40 84 66 88 92C80 88 78 98 70 93C64 98 60 90 52 95C56 66 52 40 54 12Z',C.lim,1.4,.2);line('M60 24h20M60 34h20M64 46q6 8 12 0M62 62q8 -9 16 0M66 74q4 6 8 0',1.2,.55);line('M52 12c-6 14 -2 30 -8 44M88 12c6 14 2 30 8 44',2)},front(){sleeve([40,66],[46,92],[66,96],C.blu);sleeve([63,65],[74,78],[70,84],C.blu)}}));
  // 3 a woman with what he will eat
  cell(3,()=>man({c:C.pur,hat:'bun',in:'#d8c7a0',tr:C.gre,long:182,front(){shape('M27 104C40 92 60 92 73 104C78 130 78 156 77 182C60 187 40 186 23 182C22 156 23 130 27 104Z',C.och,1.6);line('M40 100C36 130 33 158 34 182M50 97V184M60 100C64 130 67 158 66 182',1,.6);line('M34 98C46 94 56 94 66 98',2.2);sleeve([38,66],[36,86],[62,82],C.pur,{drop:15});sleeve([62,66],[68,82],[80,80],C.pur,{drop:15});shape('M60 76H96L93 81H63Z',C.brn,1.3,0);shape('M66 76C66 66 78 66 78 76Z','#8fa08c',1.2,.2);shape('M82 76V66C81 62 91 62 90 66V76Z',C.lim,1.2,.2);line('M66 95C58 112 70 128 60 150M70 96C76 110 68 124 78 144',2.4,.55)}}));
  // 4 the bell carried between two: here, the one behind
  cell(4,()=>man({c:C.brn,hat:'cap',front(){pole('M4 62H98',4);line('M84 64v10',2);shape('M74 74H94C96 88 97 100 101 108H67C71 100 72 88 74 74Z','#5f7f70',1.7,.35);line('M73 84H95M72 96H97M80 76V95M88 76V95',1,.7);sleeve([40,67],[40,84],[50,66],C.brn);sleeve([62,66],[72,82],[66,66],C.brn)}}));
  // 5 the digger
  cell(5,()=>man({c:C.gry,hat:'hood',hc:C.och,long:150,front(){pole('M18 118L74 52',3.6);shape('M72 58L78 48C88 40 96 40 97 44C97 54 90 62 82 64Z','#8b8d8c',1.5,.3);sleeve([40,67],[30,88],[34,99],C.gry);sleeve([62,66],[74,80],[60,69],C.gry);line('M30 151L28 182M44 152V184M58 152V184M70 151L70 182',1.2)}}));
  // 6 an old woman who has done this many times
  cell(6,()=>man({c:C.pur,hat:'hood',hc:C.lim,lean:.07,tr:C.brn,hx:56,front(){pole('M84 188C86 140 80 100 84 60C84 52 74 50 74 58',3.4);sleeve([42,68],[44,92],[68,96],C.pur,{drop:13});sleeve([62,67],[76,82],[82,88],C.pur,{drop:13})}}));
  // 7 the child who holds the oil
  cell(7,()=>{x.translate(14,48);x.scale(.74,.74);man({c:C.och,hat:'bun',front(){sleeve([40,66],[44,88],[66,84],C.och);sleeve([62,66],[70,82],[76,82],C.och);shape('M66 78H90C88 88 70 88 66 78Z','#5f7f70',1.4,.3);shape('M78 77C72 70 78 66 78 58C84 66 86 72 80 77Z','#d9a24a',1,0)}})});
  // 8, 9 four men and the box
  x.save();x.translate(0,CH);x.scale(2.56,2.56);for(const[q,c]of[[-4,C.gre],[104,C.blu]]){x.save();x.translate(q,0);man({c,hat:'cap',long:160,front(){}});x.restore()}
  pole('M2 66H198',5);shape('M44 74L52 60C80 54 124 54 156 62L160 76L154 116L50 112Z','#3b2521',2,.35);shape('M44 74L52 60C80 54 124 54 156 62L160 76C120 68 80 68 44 74Z','#55342c',1.6,.2);line('M60 76L58 112M100 71V114M142 74L144 115',2.4,.9);line('M50 92C84 90 124 91 157 96',1.2,.6);line('M60 60V66M142 58V66',3);x.strokeStyle='#a98a52';x.lineWidth=1.4;x.stroke(P('M76 82q6 -7 12 0t12 0t12 0t12 0M76 102q6 -7 12 0t12 0t12 0t12 0'));
  for(const[q,c]of[[14,C.och],[86,C.pur]]){x.save();x.translate(q,4);man({c,hat:'cap',front(){sleeve([40,66],[38,86],[48,62],c);sleeve([62,66],[72,82],[62,62],c)}});x.restore()}x.restore();
  // 10 he keeps the door
  cell(10,()=>man({c:C.och,hat:'helm',hc:'#6f7f8a',long:166,back(){pole('M84 190V22',3.4);shape('M84 24C74 12 78 4 84 0C90 4 94 12 84 24Z','#9aa0a2',1.5,.2);line('M84 26c-8 6 -4 14 -10 20M84 26c8 6 4 14 10 20',2)},front(){shape('M33 66C36 58 64 58 67 66C70 82 68 94 67 102H33C31 92 31 80 33 66Z','#6f7f8a',1.6);const cx=[41,59];for(const q of cx){const e=new Path2D();e.arc(q,78,7.5,0,TAU);fill(e,'#a98a52',.3);ink(e,1.3)}line('M34 90H67M50 60V102M36 96H66',1.2);for(let r=0;r<4;r++)for(let i=0;i<7-0;i++)line(`M${33+i*5-(r%2)*2} ${113+r*8}q2.500 6 5 0`,1,.75);shape('M30 112C44 118 56 118 71 112L73 146C58 151 42 151 28 146Z','rgba(111,127,138,.55)',1.5);sleeve([36,68],[24,88],[36,102],C.gre,{w0:12});sleeve([66,68],[80,84],[82,74],C.gre,{w0:12});shape('M26 62C30 54 42 54 44 62C42 70 30 72 26 62ZM58 62C60 54 72 54 75 62C72 72 60 70 58 62Z','#a98a52',1.5)}}));
  // 11 a man the painter outlined and never came back to
  cell(11,()=>man({c:C.lim,bare:1,pale:1,hat:'hood',hc:C.lim,front(){sleeve([39,66],[33,86],[34,106],C.lim,{sk:C.lim});sleeve([62,66],[69,86],[67,106],C.lim,{sk:C.lim})}}));
  // 12–14 a tree, a stone, someone old enough not to be in a hurry
  x.save();x.translate(4*CW,CH);x.scale(2.56,2.56);{pole('M58 192C60 150 48 128 60 96C66 78 58 60 66 40',9,C.brn);pole('M58 104C40 92 34 74 20 66',5,C.brn);pole('M62 82C84 74 94 56 112 52',5.500,C.brn);pole('M66 44C60 30 68 20 62 10',4,C.brn);const lf=(X,Y,s)=>{for(let i=0;i<9;i++){const a=R()*TAU,r=R()*13*s,px=X+Math.cos(a)*r*1.3,py=Y+Math.sin(a)*r;const e=new Path2D();e.ellipse(px,py,6.4*s,3*s,R()*3,0,TAU);fill(e,i%3?C.gre:'#6e8a5c',.2);ink(e,.9,.8)}};
    for(const[a,b,s]of[[20,62,1.1],[8,74,.9],[34,50,1],[62,16,1.2],[80,24,1.1],[48,30,1],[112,48,1.2],[126,60,1],[98,38,1],[70,56,.8]])lf(a,b,s);shape('M78 192C74 176 82 160 92 160C98 146 116 148 118 162C132 162 138 178 134 192Z',C.blu,1.8);line('M94 162C92 174 98 180 94 190M116 164C112 174 120 180 116 190M104 152q4 12 0 22',1.2,.7);shape('M20 192C18 182 26 176 34 178C42 172 50 182 48 192Z',C.gre,1.5);
    x.save();x.translate(156,14);x.scale(.92,.92);man({c:C.och,hat:'hood',hc:C.gry,front(){sleeve([40,66],[36,90],[58,92],C.och,{drop:18});sleeve([62,66],[70,86],[62,92],C.och,{drop:18});line('M60 56c2 10 -2 18 1 26M57 56c0 8 -3 14 -1 22',1)}});x.restore();shape('M224 192C222 176 236 168 246 172C250 160 272 164 272 178C284 180 284 188 282 192Z',C.gre,1.6);line('M244 174q-4 10 2 17M268 174q4 8 -1 16',1)}x.restore();
  // 15 clouds to walk on
  cell(15,()=>{for(const[a,b,s]of[[30,40,1],[66,92,1.15],[34,150,.9]]){x.save();x.translate(a,b);x.scale(s,s);shape('M-24 6C-34 6 -32 -8 -20 -6C-18 -18 0 -18 2 -7C10 -14 22 -6 18 4C30 2 32 12 22 13C6 9 -8 15 -24 6Z',C.lim,1.4,.25);line('M-16 -2c4 -5 11 -2 9 3c-2 4 -7 2 -6 -1M4 -2c4 -4 11 0 8 4M-30 10C-44 14 -50 8 -58 14',1.2,.8);x.restore()}});
  return cv};
// ---------------------------------------------------------------- where they go. a stretch of fresh plaster first [lower left, lower right, height], then the people on it: [first cell, cells, lower left as you face the wall, along the wall, height, turned round]
const L=[],BG=[];const put=(c,n,p,d,h,flip)=>L.push({c,n,p,d,w:h*.5*n,h,flip}),bg=(p,q,h)=>BG.push({p,q,h});
{const W=S.ramp[2]+.352,y=z=>S.rampY(z)+.45,rm=(x,z0,z1,h)=>x<0?bg([x,y(z0),z0],[x,y(z1),z1],h):bg([x,y(z1),z1],[x,y(z0),z0],h);
 // both lines walk north, out of the grave. the wall runs out before they do
 rm(-W,179.1,169.6,2.75);rm(-W,166.8,163.2,1.9);rm(W,179.1,175,2.75);rm(W,172.2,164.2,2.3);
 const left=(z,L0)=>{for(const[c,n,h]of L0){const w=h*.5*n;put(c,n,[-W,y(z-w/2)+.12,z],[0,0,-1],h);z-=w+.1}},right=(z,L0)=>{for(const[c,n,h]of L0){const w=h*.5*n;put(c,n,[W,y(z-w/2)+.12,z-w],[0,0,1],h,1);z-=w+.1}};
 left(178.9,[[0,1,2.3],[2,1,2.4],[4,1,2.2],[8,2,2.3],[3,1,2.2],[7,1,2.2]]);left(166.5,[[6,1,1.6],[1,1,1.55],[11,1,1.5]]);right(178.8,[[1,1,2.3],[5,1,2.2],[0,1,2.3]]);right(171.9,[[2,1,2.1],[3,1,2],[4,1,1.95],[6,1,1.85],[7,1,1.8],[11,1,1.75]]);
 // the two at the door that was bricked up
 bg([-4.78,5.94,179.248],[-2.5,5.94,179.248],3.9);bg([2.5,5.94,179.248],[4.78,5.94,179.248],3.9);put(10,1,[-4.58,6.02,179.248],[1,0,0],3.6);put(10,1,[2.72,6.02,179.248],[1,0,0],3.6,1);
 // his own room
 bg([-5.152,3.46,226.6],[-5.152,3.46,217.4],4.4);bg([5.152,3.46,217.4],[5.152,3.46,226.6],4.4);put(12,3,[-5.152,3.56,226.3],[0,0,-1],3.7);put(11,1,[-5.152,3.56,219.4],[0,0,-1],2.8);put(12,3,[5.152,3.56,218.4],[0,0,1],3.7,1);put(3,1,[5.152,3.56,224.6],[0,0,1],2.8,1);
 // first well: they wait their turn
 bg([-4.852,3.46,207.6],[-4.852,3.46,199.2],3.3);bg([4.852,3.46,199.2],[4.852,3.46,207.6],3.3);for(const[c,z,h]of[[3,207.3,2.6],[6,205.7,2.55],[1,204.1,2.6],[7,202.6,2.6],[0,201.1,2.65]])put(c,1,[-4.852,3.56,z],[0,0,-1],h);for(const[c,z,h]of[[5,199.5,2.6],[4,201,2.6],[2,202.6,2.75],[11,204.4,2.5],[11,205.9,2.5]])put(c,1,[4.852,3.56,z],[0,0,1],h,1);
 // the yard, and the room somebody dug
 bg([5.152,5.96,180.2],[5.152,5.96,190.4],3.5);for(const[c,z,h]of[[0,180.6,2.7],[8,182.2,2.7],[15,184.7,2.9],[6,186.2,2.65],[3,187.8,2.7]])put(c,c===8?2:1,[5.152,6.05,z],[0,0,1],h,1);bg([-5.152,5.96,184.4],[-5.152,5.96,180.2],3.4);for(const[c,z]of[[2,184.2],[1,182.6]])put(c,1,[-5.152,6.05,z],[0,0,-1],2.7);
 bg([-12.952,5.95,189.3],[-12.952,5.95,183.5],2.9);for(const z of[188.95,186])put(11,1,[-12.952,5.98,z],[0,0,-1],2.35)}
const limed=tx=>{const m=G.worldMat();m.uniforms.uMu={value:tx};
  const sw=(s,a,b)=>{if(!s.includes(a))throw new Error('mural: '+a);return s.replace(a,b)};
  m.vertexShader=sw(sw(m.vertexShader,'void main(){','attribute vec4 aMu; varying vec4 vMu;\nvoid main(){'),'vec3 p=position, n=aN.xyz;','vMu=aMu; vec3 p=position, n=aN.xyz;');
  // it lies on the plaster and goes where the plaster goes. where it was painted the lime was laid thicker, so more of it has held
  m.fragmentShader=sw(sw(sw(m.fragmentShader,'void main(){\n  vec3 V','uniform sampler2D uMu; varying vec4 vMu;\nvoid main(){\n  vec3 V'),'float e=pn-.515;','float ed=min(vMu.z,vMu.w); float e=pn-.515+mix(-.12,.26,smoothstep(-.05,.8,ed));'),'alb=mix(br,ps,pl);',
   'float wn=smoothstep(.26,.50,t2.r*.6+t3.r*.42),bgm=step(vMu.x,-.5); vec4 mu=bgm>.5?vec4(0.):texture2D(uMu,vMu.xy); vec3 mc=mu.rgb/max(mu.a,.01); mc=mix(mc*mc,LIME*.9,.04+.26*(1.-wn))*(.74+.5*t3.r)*(1.-cr*.6)*(1.-.35*dirt)*1.32;'+
   'float hy=vMu.y,ty=vMu.w; float bd=bgm*max(max(step(.02,hy)*step(hy,.085),step(.115,hy)*step(hy,.13)),max(step(.10,ty)*step(ty,.16),step(.19,ty)*step(ty,.20)));ps=mix(ps*1.12,vec3(.20,.105,.055)*(.7+.6*t3.r),bd*(.35+.55*wn)); if(bgm<.5) ps=mc; cov*=pl*(bgm>.5?1.:smoothstep(.12,.55,mu.a)); if(cov<.05) discard; alb=ps;');
  m.fragmentShader=sw(m.fragmentShader,'gl_FragColor=vec4(col,cov);','gl_FragColor=vec4(col,min(cov,1.));');m.transparent=true;m.depthWrite=false;m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor;m.blendSrcAlpha=T.ZeroFactor;m.blendDstAlpha=T.OneFactor;m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-2;return m};
G.hook('warm',w=>w.stone(limed(null),[['aMu',4]]),'*');
let me=null;
G.TOMB.paint=on=>{if(!on){if(me){G.scene.remove(me);me.geometry.dispose();me.material.uniforms.uMu.value.dispose();me.material.dispose();me=null}return}if(me)return;
  const tx=new T.CanvasTexture(draw());tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.anisotropy=8;tx.colorSpace=T.NoColorSpace;tx.premultiplyAlpha=true;
  const k=new G.Kit();k.single=new G.Buf();k.vox=false;k.sub=.8;const uv=[];const b=k.single;
  // [u, v, how far to the nearer end of the plaster, how far to its top]; the plaster itself has u below zero and its height in v
  const of=(x,y,z)=>{for(const q of BG){const[a,c]=[q.p,q.q],dx=c[0]-a[0],dz=c[2]-a[2],l=hyp(dx,dz),t=((x-a[0])*dx+(z-a[2])*dz)/l,o=Math.abs((x-a[0])*dz-(z-a[2])*dx)/l;if(o<.1&&t>-.4&&t<l+.4){const y0=lerp(a[1],c[1],clamp(t/l));return[Math.min(t,l-t),y0+q.h-y,y-y0]}}return[9,9,1]};
  for(const q of BG){const s=b.n;k.quad(q.p,q.q,[q.q[0],q.q[1]+q.h,q.q[2]],[q.p[0],q.p[1]+q.h,q.p[2]],[.62,.56,.45],1);for(let i=s;i<b.n;i++){const e=of(b.p[i*3],b.p[i*3+1],b.p[i*3+2]);uv.push(-1,e[2],e[0],e[1])}}
  for(const q of L){const s=b.n,[x,y,z]=q.p,[a,,c]=q.d,w=q.w,nx=-c*.004,nz=a*.004;k.quad([x+nx,y,z+nz],[x+a*w+nx,y,z+c*w+nz],[x+a*w+nx,y+q.h,z+c*w+nz],[x+nx,y+q.h,z+nz],[.62,.56,.45],1);const u0=(q.c%8)/8+.002,u1=u0+q.n/8-.004,v1=1-(q.c/8|0)/2-.004,v0=v1-.5+.008;for(let i=s;i<b.n;i++){const X=b.p[i*3],Y=b.p[i*3+1],Z=b.p[i*3+2];let u=((X-x)*a+(Z-z)*c)/w;const v=(Y-y)/q.h,e=of(X,Y,Z);if(q.flip)u=1-u;uv.push(lerp(u0,u1,u),lerp(v0,v1,v),e[0],e[1])}}
  // the lamps on the floor were worked out for the stone when the place was built; the same sum again for the paint
  for(let i=0;i<b.n;i++){const x=b.p[i*3],y=b.p[i*3+1],z=b.p[i*3+2],nx=b.nr[i*4]/127,nz=b.nr[i*4+2]/127,ll=[0,0,0];for(const l of S.kl||[]){const dx=l.x-x,dy=l.y-y,dz=l.z-z,dd=dx*dx+dy*dy+dz*dz;if(dd<l.r*l.r){const D=Math.sqrt(dd)+.001;let at=1-dd/(l.r*l.r);at=at*at/(1+dd*.09);const n=Math.max(0,(nx*dx+nz*dz)/D)*.75+.25;for(let c=0;c<3;c++)ll[c]+=l.c[c]*at*n}}const e=of(x,y,z);b.nr[i*4+3]=lerp(.6,.95,clamp(e[2]/1.4))*127;for(let c=0;c<3;c++)b.l[i*4+c]=clamp(Math.sqrt(ll[c]/4))*255}
  const g=b.geo();g.setAttribute('aMu',new T.BufferAttribute(new Float32Array(uv),4));me=new T.Mesh(g,limed(tx));me.receiveShadow=true;me.frustumCulled=false;G.scene.add(me)};
G.TOMB.sheet=draw;
}
