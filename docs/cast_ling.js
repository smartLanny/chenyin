// 守陵将·骁, the general who goes before the coffin: a bear's head and hide over black plate, after design/cast/cy-ling
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.96,PI2=PI/2,f=MO.ling;
// bones past the usual ones: the front and the back of the skirts, the two hind legs of the hide, and legs for the skirts that swing with his own but never twist
const FR=18,BK=19,HL=20,HR=21,TL=22,TR=23,SL=24,SR=25,WL=26,WR=27,NB=29;
const CL=M.skin,SKIN=0xb8845f,FUR=0x473c34,FURT=0x584b42,FURD=0x2a221e,TAN=0x74604f,PL=0x343132,PLD=0x1a1817,CORD=0x28221e,GOLD=0x7e6440,SASH=0x48221d,RED=0x3a1f1b,NAVY=0x434149,NAVY2=0x26262e,CREAM=0x7a7064,LEA=0x4c4641,STEEL=0x68686a,BLACK=0x241f1d;
const bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),gilt=()=>[.75,0,1],rgb=c=>typeof c==='number'?hex(c):c,dim3=(c,k)=>rgb(c).map(x=>x*k),mix3=(a,b,t)=>{a=rgb(a);b=rgb(b);return a.map((x,i)=>lerp(x,b[i],t))},sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const cat=(a,b,c,e,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-e)*t*t+(3*b-a-3*c+e)*t*t*t);
const spl=(L,t)=>{const n=L.length-1,k=clamp(t)*n,i=Math.min(n-1,Math.floor(k)),u=k-i,g=j=>L[clamp(j,0,n)];return g(0).map((_,q)=>cat(g(i-1)[q],g(i)[q],g(i+1)[q],g(i+2)[q],u))};
f.dim=G.bodyDim('ling',H);f.peel=0;f.cape=null;f.bones=NB;
// where the hind legs of the hide begin to hang
const HK=[.108*H,.640*H,-.112*H];
// the bear's head and what hangs from it, from the nose to the nape: [ridge z y | x z y | x z y | lower edge x z y], heights from the man's eyes
const HD=[[.1215,.078, .004,.1213,.077, .006,.1205,.072, .006,.1195,.066],[.1190,.0880, .018,.1185,.0840, .030,.1170,.0720, .0300,.1135,.0600],[.1000,.0950, .020,.1000,.0915, .035,.0990,.0760, .0345,.0980,.0575],[.0700,.1010, .024,.0700,.0955, .042,.0690,.0770, .0415,.0660,.0535],[.0460,.1095, .032,.0460,.1020, .056,.0430,.0800, .0540,.0340,.0490],[.0200,.1225, .043,.0180,.1125, .074,.0120,.0840, .0690,.0080,.0380],[-.0080,.1300, .052,-.0100,.1190, .089,-.0140,.0800, .0800,-.0140,.0150],[-.0450,.1270, .058,-.0450,.1130, .101,-.0380,.0600, .0880,-.0300,-.0150],[-.0850,.1140, .062,-.0800,.0960, .110,-.0560,.0300, .0930,-.0440,-.0440],[-.1100,.0900, .066,-.1000,.0680, .116,-.0680,-.0050, .0960,-.0540,-.0700],[-.1250,.0600, .070,-.1140,.0320, .124,-.0760,-.0400, .1010,-.0600,-.0900],[-.1380,.0180, .075,-.1240,-.0100, .132,-.0800,-.0680, .1080,-.0620,-.1050],[-.1460,-.0300, .082,-.1300,-.0550, .140,-.0820,-.0940, .1180,-.0600,-.1180],[-.1540,-.0850, .092,-.1360,-.1000, .150,-.0840,-.1180, .1300,-.0560,-.1300]].map(([a,b,...r],k)=>{const t=k/13,X=lerp(.88,.95,t),Y=lerp(-.010,-.004,t),Z=z=>z<0?z*.88:z,q=[Z(a),b+Y];for(let i=0;i<9;i+=3)q.push(r[i]*X,Z(r[i+1]),r[i+2]+Y);return q});
// the hide on his shoulders, from the breast round to the back: inner edge, top, outer edge
const MT=[[0,.8130,.082, 0,.775,.108, 0,.7300,.116],[.013,.8280,.080, .026,.795,.108, .030,.7520,.114],[.030,.8500,.072, .062,.835,.104, .066,.7850,.112],[.043,.8720,.048, .112,.872,.080, .128,.8000,.098],[.049,.8860,.010, .158,.876,.036, .206,.7900,.060],[.050,.8900,-.020, .168,.872,-.030, .222,.7800,-.040],[.046,.8900,-.045, .140,.868,-.096, .180,.7520,-.112],[.030,.8850,-.070, .076,.862,-.132, .104,.7100,-.150],[0,.8850,-.080, 0,.860,-.138, 0,.6950,-.156]];
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,d=P.dim,ey=c[4][1],E0=L.eye[1],bt=h.wt(1,{});
  // ---- helpers
  const share=(at,a0,a1,n)=>{const A=[a0],D=[0];let p=at(a0);for(let i=1;i<=120;i++){const a=lerp(a0,a1,i/120),q=at(a);D.push(D[i-1]+hyp(q[0]-p[0],q[2]-p[2]));A.push(a);p=q}const r=[];for(let k=0,i=0;k<=n;k++){const t=D[120]*k/n;while(i<119&&D[i+1]<t)i++;r.push(lerp(A[i],A[i+1],clamp((t-D[i])/(D[i+1]-D[i]||1))))}return r};
  const wire=(P,w,o={})=>h.lock(P,typeof w==='function'?w:()=>w,{c:GOLD,mat:M.metal,uv:gilt,d:1,m:4,n:P.length-1,...o});
  const out=(p,cx=0,cz=0)=>nz([p[0]-cx,0,p[2]-cz]);
  // skirts follow the thigh, below the knee the shin; behind they fall straight from the hip to the calf; the middle in front and behind has bones of its own
  const w0=p=>{const y=p[1],l=p[0]>0,x=smooth(0,.125,Math.abs(p[0])),k=x*smooth(d.hip+.09,d.hip-.17,y);return p[2]<-.012*H?[BK,l?WL:WR,k*.86]:y>.30*H?[FR,l?TL:TR,k*.94]:[FR,l?SL:SR,x*lerp(.94,.86,smooth(.30*H,.16*H,y))]};
  const K=[[.63,.103,.083,.078],[.60,.108,.090,.083],[.575,.114,.096,.087],[.50,.130,.106,.094],[.43,.141,.114,.100],[.365,.150,.121,.107],[.30,.157,.122,.112],[.231,.1660,.124,.117],[.18,.160,.120,.113]];
  const ax=(y,k)=>{const t=y/H;let i=0;while(i<K.length-2&&t<K[i+1][0])i++;return lerp(K[i][k],K[i+1][k],(K[i][0]-t)/(K[i][0]-K[i+1][0]))*H},S=(a,y,e)=>{const x=Math.cos(a),z=Math.sin(a);return[x*(ax(y,1)+e),y,z*(ax(y,z>0?2:3)+e)-.002]};
  const on=(x,y,e)=>{let a=0;while(a<1.45&&(h.R(1,y*H,PI2-Math.sign(x)*a)+.006)*Math.sin(a)<Math.abs(x)*H)a+=.01;return[PI2-Math.sign(x)*a,y*H,e]};
  const turn=Z=>{for(let i=1;i<Z.length;i++)while(Z[i][0]<Z[i-1][0]-.2)Z[i][0]+=TAU;return Z};
  // ---- fur. one tuft: a pointed lock lying on the hide, dark at the root and light at the tip, running out in single hairs. at(u,v): the hide; it grows along v, turned by b
  const tuft=(at,u,v,l,w,o)=>{const g=.02,p=at(u,v),dv=sub3(at(u,Math.min(1,v+g)),at(u,Math.max(0,v-g))),du=sub3(at(Math.min(1,u+g),v),at(Math.max(0,u-g),v)),gv=Math.min(1,v+g)-Math.max(0,v-g),gu=Math.min(1,u+g)-Math.max(0,u-g),lv=hyp(...dv)/gv||1,lu=hyp(...du)/gu||1,b=o.b||0,cb=Math.cos(b),sb=Math.sin(b),dV=nz(dv),dU=nz(du);let n=nz(cross(dU,dV));if(o.s<0)n=n.map(x=>-x);
    const u1=clamp(u+sb*l/lu,.001,.999),v1=clamp(v+cb*l/lv),p1=at(u1,v1),ru=(u+sb*l/lu-u1)*lu,rv=(v+cb*l/lv-v1)*lv,T=[0,1,2].map(i=>p1[i]+dU[i]*ru+dV[i]*rv-p[i]),D=nz(T),X=nz(cross(n,D)),L0=hyp(...T),c0=o.c||FUR,k=o.k,up=(o.up??.08)*l;
    const id=(o.r*7.3%1)*.8,kb=s.k.single,cn=dim3(c0,k),lk=(o.r-.5)*w*1.1,bo=o.bone||B.hd,V=(x,q,e,nx,sh,tv,lt)=>{const P=[0,1,2].map(z=>p[z]+D[z]*q*L0+X[z]*x+n[z]*e),N=nz([0,1,2].map(z=>n[z]+X[z]*nx)),i=kb.v(...P,...N,...(lt?mix3(dim3(cn,sh),0x70604f,lt):dim3(cn,sh)),M.hair,0);kb.l[i*4]=(id+(x/w*.5+.5)*.075)*255;kb.l[i*4+1]=tv*255;kb.l[i*4+2]=255;kb.nr[i*4+3]=127;const b=typeof bo==='function'?bo(P):bo;typeof b==='number'?s.b.push(b,b,0):s.b.push(...b);return i};
    const q0=v<.07?0:-.12,a=V(-.62*w,q0,-.004,-.4,.52,.06),e=V(.62*w,q0,-.004,.4,.55,.06),f=V(-w,.42,up*.6,-.6,.84,.46),z1=V(lk*.2,.45,up*.9+w*.3,0,.98,.48),m=V(w,.40,up*.6,.6,.88,.45),t=V(lk,1,up,0,1.24,.99,.15);kb.ix.push(a,z1,e,a,f,z1,e,z1,m,f,t,z1,z1,t,m)};
  // rows of them over a hide
  const pelt=(at,R,o)=>R.forEach(([v,n,l,w],r)=>{for(let i=0;i<n;i++){const j=hash2(i*7+r,r*13+(o.id||0)),j2=hash2(i*3+5,r*5+2+(o.id||0)),u=clamp((i+.5+(r&1?.5:0)*(o.st??1)*.9+(j-.5)*.35)/n,.004,.996);if(o.skip&&o.skip(u,v))continue;const v1=clamp(v+(j2-.5)*(o.jv??.02)),L1=o.fit?Math.max(.03,((typeof o.fit==='function'?o.fit(u):o.fit)-v1)*hyp(...sub3(at(u,1),at(u,0)))):9;tuft(at,u,v1,Math.min(L1,l*(.82+.4*j)*(o.lk?o.lk(u):1)),w*(.88+.3*j2),{s:o.s,r:j,k:.84+.30*j2,bone:o.bone,c:typeof o.c==='function'?o.c(u,v):o.c,b:o.b?o.b(u,v,j):(j-.5)*.35,up:o.up})}});
  // ---- skin that shows
  h.cut('rest',{keep:v=>v.arm>.35?.995-v.y:-1,c:SKIN,mat:M.skin,ao:.92});
  const kb0=s.k.single,n0=kb0.n;h.head(SKIN,{face:'ling',neck:.80*H,keep:v=>Math.min(E0+.040*H-v.r[1],Math.max(v.r[2]-L.ear[2]+.010*U,L.menton-v.r[1]))});for(let i=n0;i<kb0.n;i++)kb0.nr[i*4+3]*=.76;h.hands(SKIN,{L:'r',R:'g'});
  const ln=h.hairline({});h.cap(v=>Math.min(ln(v),E0+.038*H-v.r[1],v.r[2]-L.ear[2]+.010*U),{c:BLACK,sub:0,off:.007*U,edge:.006*U});
  // ---- beard: a dark ground, then locks that hang from the jaw, and the moustache
  {const YB=[[0,-.0525],[.011,-.0545],[.018,-.0505],[.025,-.0440],[.030,-.0415],[.039,-.0320],[.047,-.0150],[.06,-.0130]],yb=x=>{let i=0;while(i<YB.length-2&&x>YB[i+1][0])i++;return lerp(YB[i][1],YB[i+1][1],clamp((x-YB[i][0])/(YB[i+1][0]-YB[i][0])))};
    const kb=v=>Math.min(E0+yb(Math.abs(v.r[0])/U)*U-v.r[1],v.r[2]-L.ear[2]-.008*U,v.r[1]-E0+lerp(.038,.071,smooth(.011,.068,(v.r[2]-L.ear[2])/U))*U);
    h.cut('head',{keep:kb,c:v=>dim3(0x382e27,1+.38*smooth(.009,0,v.k)),mat:M.hair,uv:v=>[Math.abs(v.r[0])/U*4,(v.r[1]-E0)/U*4],off:v=>.0010+.0045*smooth(0,.012*U,v.k)+.004*smooth(E0-.055*U,E0-.072*U,v.r[1]),ao:.95});
    const jaw=(a,y,e)=>{const y0=-.0600,p=h.P(2,E0+Math.max(y0,y)*U,PI2-a,0),k=Math.max(0,y0-y)/.03,z0=.030*U+L.ear[2];e+=.0060*smooth(.45,1.05,Math.abs(a))*smooth(-.040,-.058,y);return[p[0]*(1-.10*k)+Math.sin(a)*e,E0+y*U,lerp(p[2],z0,.16*k)+Math.cos(a)*e]},ac=1.38,up0=x=>yb(x/U)+.001,lo=a=>lerp(-.0705,-.040,Math.pow(Math.abs(a)/ac,1.6));
    h.grid(26,5,(u,v,i)=>{const a=lerp(-ac,ac,u),x=Math.abs(jaw(a,-.055,0)[0]),y0=up0(x),y1=lo(a),t=Math.min(1,v/.8),y=lerp(y0,y1,t)+(v>.8?.007:0),e=v>.8?-.016:lerp(.0012,.0062,smooth(0,.8,t))+(i&1?.0014:-.0006)*t;return jaw(a,y,e)},{flip:false,c:(u,v)=>dim3(0x352e28,(Math.round(u*26)&1?1.35:.90)*(v>.9?.5:1)),mat:M.hair,uv:(u,v)=>[u*.95,v*.5],bone:B.hd});
    const hair=(p,q,r,w,o={})=>h.lock([p,q,r],t=>w*(.7+.3*smooth(0,.3,t))*Math.pow(1-t,.5)+.0003,{c:0x352e28,d:.42,m:4,n:3,up:nz([p[0],.2,p[2]-.03]),...o});
    for(let r=0;r<2;r++){const n=[15,14][r],sp=[1.28,1.12][r];for(let i=0;i<n;i++){const j=hash2(i,r+5)-.5,a=lerp(-sp,sp,(i+(j*.9))/(n-1)),y=lo(a),l=(.0085+.010*j)*(1-.4*Math.pow(Math.abs(a)/1.3,2));hair(jaw(a,y+(r?.014:.008),.0050),jaw(a+.018*j,y+(r?.006:.001),.0072),jaw(a+.06*j,y-l*(r?.27:.67),.0040),.0068,{c:dim3(0x43342a,1+.4*hash2(i,r+9))})}}
    const fz=(x,y)=>(h.face(x*U,E0+y*U)??L.lip[2])+.0030;for(const q of[1,-1]){for(const[P0,w]of[[[[.0012,-.0352],[.0110,-.0362],[.0195,-.0405],[.0240,-.0460],[.0270,-.0510]],.0029],[[[.0040,-.0338],[.0140,-.0352],[.0225,-.0410],[.0275,-.0490]],.0024],[[[.0010,-.0372],[.0095,-.0388],[.0180,-.0430],[.0232,-.0490]],.0022]])h.lock(P0.map(([x,y])=>[q*x*U,E0+y*U,fz(x,y)]),t=>w*(.7+.3*smooth(0,.3,t))*Math.pow(1-t,.5)+.0003,{c:0x352e28,d:.5,m:5,n:6,up:[0,.2,1]});
      for(let i=0;i<8;i++){const x=.022+i*.0027,y=yb(x)+.0018+.003*hash2(i,q),p=(x,y,e)=>[q*x*U,E0+y*U,fz(x,y)+e];hair(p(x,y,-.002),p(x-.001,y-.004,.0005),p(x-.003,y-.009,.001),.0029,{n:2,m:3})}
      // sideburns
      h.lock([[.0455,.004,.018],[.0470,-.012,.019],[.0465,-.026,.018],[.0440,-.040,.0170]].map(([x,y,z])=>h.at(q*x,y,z)),t=>.0080*(1-.2*t),{c:0x352e28,d:.3,m:5,n:5,up:[q,0,.2]})}
    h.lock([[0,-.0500],[0,-.0560],[0,-.0640]].map(([x,y])=>[0,E0+y*U,fz(0,y)]),t=>.0050+.0065*t,{c:dim3(0x352e28,1.2),d:.4,m:5,n:3,up:[0,0,1]})}
  h.lock([[.0250,-.0140],[.0330,-.0215],[.0415,-.0290]].map(([x,y])=>[x*U,E0+y*U,(h.face(x*U,E0+y*U)??L.lip[2])+.0004]),t=>.0011*Math.sin(PI*(.12+.80*t)),{c:0x8c5440,mat:M.skin,uv:null,d:.4,m:3,n:3,up:[.3,0,1]});
  // ---- collars
  const col=(x0,y0,xs,ys,yk,w,cc,e,up=0)=>{const Z=[on(x0,y0,up)],n=5;for(let i=1;i<=n;i++){const t=i/n;Z.push(on(lerp(x0,-xs,t),lerp(y0,ys,Math.pow(t,1.15)),up))}Z.push([PI*1.22,lerp(ys,yk,.6)*H,0],[PI*1.5,yk*H,0],[PI*1.78,lerp(ys,yk,.6)*H,0]);for(let i=n;i>=0;i--){const t=i/n;Z.push(on(lerp(-x0,xs,t),lerp(y0,ys,Math.pow(t,1.15)),up+.004))}h.strap(1,turn(Z),w,{e,c:cc,mat:CL,th:.005,n:28,m:2,bone:B.ch})};
  h.cut('shell',{mat:CL,keep:v=>v.arm>.5?-1:Math.min(v.y-.77*H,(v.z>.01?Math.min(.862*H,.800*H+Math.abs(v.x)*1.3):.862*H)-v.y,Math.abs(v.x)<.15*H?1:-1),c:NAVY2,off:.006});
  col(.008,.8180,.031,.876,.884,.0115,CREAM,.0085);col(.013,.8060,.041,.872,.878,.0225,NAVY2,.0125,.001);
  // ---- sleeves
  h.cut('shell',{mat:CL,keep:v=>v.arm>.5?1.30-v.s:-1,sub:1,where:v=>v.s>.72&&v.s<1.3,c:v=>dim3(NAVY,1-.34*smooth(.3,-.9,Math.sin(v.s*17+Math.sin(v.a+.4)*2.2))*smooth(.5,.9,v.s)),off:v=>{const s=v.s,a=v.a,k=smooth(.40,.95,s)*smooth(1.32,1.18,s);return .010+.022*k+.011*Math.sin(s*17+Math.sin(a+.4)*2.2)*k*(.65+.35*Math.cos(a-1.2))+.004*Math.sin(a*3+s*8)*k}});
  // ---- bracers: black plate, gilt edge, a strap
  for(const q of[3,6]){const y0=.6060*H,y1=.4960*H,sd=q>4?-1:1,E=t=>lerp(.0170,.0085,smooth(0,.9,t)),at=(a,t,e=0)=>h.P(q,lerp(y0,y1,t),a,E(t)+e),wb=h.wt(q,{});
    h.wrap(q,[[y0,.006],[y0-.002,E(0)],[lerp(y0,y1,.35),E(.35)],[lerp(y0,y1,.7),E(.7)],[y1,E(1)],[y1,.001]],{seg:18,fine:1,c:(u,v)=>dim3(PL,.92+.12*v),mat:M.skin});
    for(const[y,e]of[[y0,E(0)+.003],[y1+.003,E(1)+.003]])h.wrap(q,[[y+.0055,e-.005],[y+.002,e+.001],[y-.002,e+.001],[y-.0055,e-.005]],{seg:18,c:GOLD,mat:M.metal,uv:gilt});
    for(const a of[1.25,2.55,-1.9])wire([.02,.35,.68,1].map(t=>at(sd>0?a:PI-a,t,.0015)),.0036,{d:.6,bone:wb,up:(v,p)=>out(p,c[q][0],c[q][2])});
    h.wrap(q,[[lerp(y0,y1,.66)+.008,E(.66)-.001],[lerp(y0,y1,.66)+.005,E(.66)+.006],[lerp(y0,y1,.66)-.005,E(.66)+.006],[lerp(y0,y1,.66)-.008,E(.66)-.001]],{seg:16,c:0x3a302a,mat:M.skin});{const a=sd>0?1.25:PI-1.25,p=at(a,.66,.009);wire([[p[0]-.010,p[1],p[2]],[p[0]+.010,p[1],p[2]]],.0085,{c:0x3a302a,mat:M.skin,uv:null,n:1,bone:wb,up:[0,1,0]})}}
  // ---- lamellae: a row of small upright plates, each lying over the next, and the dark cord that holds the row. at(a,v,e): v runs down the row
  const lam=(at,A,y0,y1,o)=>{const n=A.length-1;for(let i=0;i<n;i++){if(o.skip&&o.skip((A[i]+A[i+1])/2))continue;const k=.86+.30*hash2(i*3+1,o.id||0);h.grid(1,1,(u,v)=>at(lerp(A[i],A[i+1],lerp(.05,1.02,u)),lerp(y0,y1,v),lerp(.0005,.0050,v)+(u?.0002:.0032)),{flip:o.flip??true,c:(u,v)=>dim3(PL,k*(u?.55:1.24)*(v?1.08:.70)),mat:M.skin,bone:o.bone})}
    if(o.cord!==0)h.grid(Math.max(4,n>>1),1,(u,v)=>at(lerp(A[0],A[n],u),y0+(y1-y0)*(v?.36:.20),.0066),{flip:o.flip??true,c:CORD,mat:M.skin,bone:o.bone})};
  // ---- the coat of plates
  const C=(a,y,e)=>{const sn=Math.sin(a),g=smooth(.60*H,.68*H,y);return h.P(1,y,a,.020+e+(sn>0?.018*Math.pow(sn,1.4)*g:.004))};
  const knot=(p,n,o={})=>{const l=o.l||.0135;h.lock([[p[0]-n[0]*.003,p[1]+l,p[2]-n[2]*.003],[p[0]+n[0]*.0075,p[1],p[2]+n[2]*.0075],[p[0]-n[0]*.003,p[1]-l,p[2]-n[2]*.003]],()=>o.w||.0062,{c:dim3(o.c||SASH,o.k||1),mat:M.skin,uv:null,d:.8,m:3,n:2,up:n,bone:o.bone})};
  {const Y=[.806,.777,.748,.719,.690,.661,.632,.606];h.grid(28,8,(u,v)=>C(u*TAU,lerp(.806*H,.606*H,v),-.002),{close:true,flip:true,c:PLD,mat:M.skin,bone:bt});
    for(let r=0;r<7;r++){const y0=Y[r]*H,y1=Y[r+1]*H-.002,s0=PI2+(r&1?PI/62:0),A=share(a=>C(a,(y0+y1)/2,0),s0,s0+TAU,62);lam(C,A,y0,y1,{bone:bt,id:r+3,skip:m=>Math.sin(m)<-.35})}
    // the two mirrors
    for(const q of[1,-1]){const yc=.7400*H,a=on(q*.0535,.740,0)[0],p=C(a,yc,.012),n=nz([p[0]*.7,.02,p[2]]),X=nz(cross([0,1,0],n)),Y1=cross(n,X),R=.0245*H,pt=(r,g,e)=>[0,1,2].map(i=>p[i]+X[i]*Math.cos(g)*r+Y1[i]*Math.sin(g)*r+n[i]*e);
      h.grid(20,4,(u,v)=>{const t=[0,.4,.75,.88,1][Math.round(v*4)];return pt(R*t*.90,u*TAU,.012+.011*Math.sqrt(1-t*t*.98))},{close:true,flip:false,c:(u,v)=>dim3(0x9c7c48,v>.95?.45:v>.8?.8:1),mat:M.metal,uv:gilt,bone:bt});
      h.grid(20,3,(u,v)=>pt(R*[.86,.90,1.02,1.04][Math.round(v*3)],u*TAU,[.011,.019,.017,-.004][Math.round(v*3)]),{close:true,flip:false,c:0x7a6038,mat:M.metal,uv:gilt,bone:bt})}}
  // ---- skirts of dark red under everything, the inner one a hand longer
  const PH=[-1,-.15,.45,.85,1],PC=[.48,.86,1,1.07,1.02];
  {const n=14,nu=n*5,hem=a=>(.2300+.004*Math.sin(a*3+.6)-(Math.sin(a)>0?.022:.006)*bump(Math.cos(a),0,.40))*H;
    h.grid(50,2,(u,v,i)=>{const a=u*TAU,k=PH[i%5],y=lerp(.29*H,(.208+.003*Math.sin(a*2)-(Math.sin(a)>0?.016:.004)*bump(Math.cos(a),0,.40))*H-.003*k*H,v);return S(a,y,-.022+.008*k)},{close:true,flip:true,mat:CL,c:(u,v)=>dim3(RED,.86*PC[Math.round(u*50)%5]),bone:w0});
    h.grid(nu,7,(u,v,i)=>{const w=u+(.10*Math.sin(u*TAU*3)+.06*Math.sin(u*TAU*7+1))/n*2*Math.sin(u*PI),a=-PI2+w*TAU,k=PH[i%5],y=lerp(.60*H,hem(a)-.006*k*H,Math.pow(v,.95));return S(a,y,-.030*smooth(.75,.45,v)-.006+(.001+.0135*smooth(.35,.95,v))*k)},{close:true,flip:true,mat:CL,c:(u,v)=>dim3(RED,lerp(1,PC[Math.round(u*nu)%5],smooth(.3,.6,v))),bone:w0})}
  // ---- skirt of plates: one long panel over each leg, open in front, and one behind each, open in the back. every panel moves as one with its thigh
  {for(const q of[1,-1])for(const bk of[1,0]){const lay=bk?-.002:.006,am=bk?-PI2+.80:PI2-.80,g=t=>lerp(.035,bk?.075:.135,Math.pow(t,1.3)),yt=.605*H,yb=(bk?.366:.354)*H,
      e0=t=>bk?-PI2+g(t):-.42,e1=t=>bk?-.05:PI2-g(t),
      tv=y=>clamp((yt-y)/(yt-yb)),at=(u,y,e)=>{const t=tv(y),a=lerp(e0(t),e1(t),u),p=S(a,y+.010*H*Math.pow(Math.abs(u*2-1),4)*t,.004+lay+e);return[p[0]*q,p[1],p[2]]},bone=p=>{const s=S(am,p[1],0);return w0([s[0]*q,p[1],s[2]])},fl=q>0,N=20;
      h.grid(12,6,(u,v)=>at(u,lerp(yt,yb,v),-.001),{flip:fl,c:PLD,mat:M.skin,bone});
      const A=Array.from({length:N+1},(_,i)=>i/N),R=8;for(let r=0;r<R;r++)lam(at,A,lerp(yt,yb,r/R),lerp(yt,yb,(r+1)/R)-.002,{bone,flip:fl,id:r*5+bk*3+q});
      const E=[];for(let i=1;i<=6;i++)E.push(at(0,lerp(yt,yb,i/6),.006));for(let i=1;i<=10;i++)E.push(at(i/10,yb,.006));for(let i=5;i>=1;i--)E.push(at(1,lerp(yt,yb,i/6),.006));wire(E,.0046,{m:4,bone,up:(v,p)=>out(p)})}}
  // ---- the sash, cloth twisted like a rope
  {const tw=(u,v)=>Math.sin(u*TAU*4+v*9+.9*Math.sin(u*TAU*2)),pr=v=>Math.sqrt(Math.max(0,1-Math.pow(Math.abs(v*2-1),2.6)));
    h.grid(44,6,(u,v)=>{const a=PI2+u*TAU,y=lerp(.6275,.5880,v)*H,e=.014+.013*pr(v)+.0065*tw(u,v)*pr(v),p=h.P(1,y,a,e+.012+.010*Math.max(0,Math.sin(a))),q=S(a,Math.min(y,.605*H),e-.006);return hyp(p[0],p[2])>hyp(q[0],q[2])?p:[q[0],y,q[2]]},{close:true,flip:true,mat:CL,c:(u,v)=>dim3(SASH,1+.42*tw(u,v)),bone:p=>[B.hip,B.ch,.3*smooth(.59*H,.63*H,p[1])]})}
  // ---- bells and tassels all the way round
  {const n=14,A=share(a=>S(a,.57*H,0),PI2,PI2+TAU,n);for(let i=0;i<n;i++){const a=A[i],yt=.5745*H-(i%2)*.004*H,p=S(a,.555*H,.028),X=nz([-Math.sin(a),0,Math.cos(a)]),N=nz([Math.cos(a),0,Math.sin(a)]),w=w0([p[0],.56*H,p[2]]),pt=(r,g,y)=>[p[0]+(X[0]*Math.cos(g)+N[0]*Math.sin(g))*r,y,p[2]+(X[2]*Math.cos(g)+N[2]*Math.sin(g))*r];
      knot([p[0],yt+.004,p[2]],N,{l:.020,w:.0068,bone:w});wire([pt(0,0,yt-.010),pt(.004,PI2,yt-.020),pt(0,0,yt-.030)],.0048,{c:0x7e623a,n:2,bone:w,up:N});
      const yb=yt-.024,BL=[[.0015,0],[.0130,-.006],[.0205,-.022],[.0230,-.044],[.0310,-.060],[.022,-.065]];h.grid(8,5,(u,v)=>{const[r,y]=BL[Math.round(v*5)];return pt(r,u*TAU,yb+y)},{close:true,flip:false,c:(u,v)=>dim3(0x8f6f42,v>.6&&v<.8?.80:1),mat:M.metal,uv:gilt,bone:w});
      const tc=i%2?0x46564a:0x946a30,y1=yb-.060,TS=[[.012,0],[.0165,-.034],[.0245,-.092]];h.grid(10,2,(u,v,q)=>{const[r,y]=TS[Math.round(v*2)],z=q&1?.80:1;return pt(r*z,u*TAU,y1+y)},{close:true,flip:false,c:(u,v)=>dim3(tc,(Math.round(u*10)&1?.62:1.06)*(v<.1?.8:1)),mat:CL,bone:w});h.grid(10,1,(u,v,q)=>pt((v?0:.0245*(q&1?.80:1)),u*TAU,y1-.092),{close:true,flip:false,c:dim3(tc,.5),mat:CL,bone:w})}}
  // ---- legs: dark cloth at the knee, greaves, cloth boots on one flat sole
  const lz=c[11][2],toe=v=>smooth(lz+.10,lz+.20,v.z);
  h.cut('shell',{mat:CL,keep:v=>v.arm>.4?-1:Math.min(.265*H-v.y,v.y-.185*H),c:v=>dim3(0x2f2b2a,1-.25*smooth(.2,-.9,Math.sin(v.y*52+Math.sin(v.a*1.5+1)*2))),off:v=>.012+.006*Math.sin(v.y*52+Math.sin(v.a*1.5+1)*2)});
  h.cut('shell',{mat:M.skin,keep:v=>v.arm>.4?-1:.200*H-v.y,c:v=>dim3(LEA,1.05-.24*bump(v.y,.105,.012)-.20*bump(v.y,.140,.010)),off:v=>.007+.006*bump(v.y,.120,.014)+.005*bump(v.y,.155,.012)+.004*Math.sin(v.y*70+Math.sin(v.a+1)*2)*smooth(.09,.11,v.y)*smooth(.20,.16,v.y)+.008*toe(v)*smooth(0,.02,v.y)});
  h.cut('shell',{mat:M.skin,keep:v=>v.arm>.4?-1:.026-v.y,c:v=>dim3(0x4a3c30,v.ny<-.3?.6:1),off:v=>.0135+.003*toe(v)});
  const sv=P.sv,[va,ve]=h.d.J.vr.shell,topAt=(x,z)=>{let m=0;for(let i=va;i<ve;i++){const y=sv[i*3+1];if(y<.16&&y>m&&hyp(sv[i*3]-x,sv[i*3+2]-z)<.013)m=y}return m};
  for(const q of[1,-1]){const lg=q>0?9:12,X=c[9][0],b=q>0?B.sL:B.sR,sp=v=>lerp(1.42,1.20,v),yt=a=>(.2060+.0065*Math.cos(a*2.1)-.010*smooth(.9,1.4,Math.abs(a)))*H,y1=a=>(.0800-.0085*Math.cos(a*1.3))*H,at=(t,v,e=0)=>{const a=t*sp(v),y=lerp(yt(a),y1(a),v);return h.P(lg,y,PI2-a,.0155+.006*smooth(.25,0,v)+.009*Math.max(0,1-Math.abs(a)*2.6)+e)},ub=(v,p)=>out(p,q*X,c[10][2]);
    h.grid(12,6,(u,v)=>at(1-u*2,v),{flip:true,c:(u,v)=>dim3(STEEL,(.86+.26*v)*(Math.abs(u-.5)<.05?1.2:1)),mat:M.skin,bone:b});
    const R=[];for(let i=0;i<=8;i++)R.push(at(1-i/4,0,.002));for(let i=1;i<=4;i++)R.push(at(-1,i/4,.002));for(let i=1;i<=8;i++)R.push(at(-1+i/4,1,.002));for(let i=3;i>=0;i--)R.push(at(1,i/4,.002));wire(R,.0050,{c:0x353335,mat:M.skin,uv:null,bone:b,up:ub});wire([0,.25,.5,.75,1].map(v=>at(0,v,.0035)),.0040,{c:0x7c7c80,mat:M.skin,uv:null,bone:b,up:ub});
    // two strips of cloth behind, knotted at the side
    for(const v of[.26,.70]){const y=lerp(.206,.074,v)*H,a1=sp(v)-.12,Q=[];for(let i=0;i<=10;i++)Q.push(h.P(lg,y+.004*Math.sin(i*2.1+v*9),PI2+a1+i/10*(TAU-2*a1),.013));h.lock(Q,t=>.0115+.002*Math.sin(t*9),{c:0x4a3a30,mat:CL,uv:null,d:.35,m:4,n:10,bone:b,up:ub});{const e=q,p=h.P(lg,y,PI2-(q>0?1:-1)*(a1+.10)*1,.018),n=out(p,q*X,c[10][2]);knot(p,n,{l:.012,w:.010,bone:b,c:0x54433a});for(const w of[0,1])h.lock([p,[p[0]+n[0]*.006,p[1]-.030,p[2]+n[2]*.006-.012*w],[p[0]+n[0]*.002,p[1]-.066-.014*w,p[2]+n[2]*.002-.020*w]],t=>.0085*(1-.25*t),{c:dim3(0x4a3a30,.95+.1*w),mat:CL,uv:null,d:.28,m:4,n:3,up:n,bone:b})}}
    // a cord over the instep
    const ft=p=>[b,q>0?B.oL:B.oR,smooth(.13,.08,p[1])],z1=lz+.088,G1=[];for(let i=0;i<=10;i++){const t=i/5-1,x=X+.004+t*.047,z=z1-.030*t*t;G1.push([q*x,Math.max(.030,topAt(x,z)+.0115),z])}wire(G1,.0050,{d:.6,c:0x5a4636,mat:CL,uv:null,up:[0,1,.4],bone:ft})}
  // ---- shoulder guards: three rows of the same plates, each hung from the one above; only the last has a gold edge
  for(const q of[1,-1]){const u0=q>0?B.uL:B.uR,ac=c[3][0]/H,az=c[3][2]/H,LN=2.12,pw=x=>Math.sign(x)*Math.pow(Math.abs(x),.82);
    [[.732,.690,.055,.062,.0585,.0635,1],[.775,.727,.053,.0605,.0575,.0625,.9],[.820,.770,.047,.0580,.0540,.0610,.72]].forEach(([y0,y1,r0,r1,d0,d1,k],n)=>{const b=[B.ch,u0,k],at=(t,y,e=0)=>{const v=(y0*H-y)/((y0-y1)*H),x=Math.cos(t);return[q*(ac+.002+pw(x)*lerp(r0,r1,v)*(x<0?.80:1)+e/H*x)*H,(lerp(y0,y1,v)-.010*x*(1-.2*v)+.004)*H,(az+pw(Math.sin(t))*lerp(d0,d1,v))*H+e*Math.sin(t)]};
      h.grid(16,1,(u,v)=>at(lerp(-LN,LN,u),lerp(y0,y1,v)*H,-.004),{flip:q>0,c:PLD,mat:M.skin,bone:b});const N=22;lam(at,Array.from({length:N+1},(_,i)=>lerp(-LN,LN,i/N)),y0*H,y1*H,{flip:q>0,bone:b,id:n*7+q});
      const E=[];if(!n)E.push(at(-LN,y0*H,.005));for(let i=0;i<=12;i++)E.push(at(lerp(-LN,LN,i/12),y1*H,.005));if(!n)E.push(at(LN,y0*H,.005));wire(E,n?.0036:.0052,{m:3,bone:b,up:(v,p)=>out(p,q*ac*H,az*H),...(n?{c:CORD,mat:M.skin,uv:null}:{})})})}
  // ---- the hide
  const X3=(x,y,z)=>[x*H,E0+y*H,z*H],hw=p=>[B.hd,B.ch,smooth(.935*H,.838*H,p[1])];
  const bear=(u,v)=>{const q=u*2-1,sd=q<0?-1:1,t=Math.abs(q)*3,r=spl(HD,v),W=[[-r[2],r[4],r[3]],[0,r[1],r[0]],[r[2],r[4],r[3]],[r[5],r[7],r[6]],[r[8],r[10],r[9]],[r[8]*2-r[5],r[10]*2-r[7],r[9]*2-r[6]]],i=Math.min(2,Math.floor(t)),g=t-i,p=[0,1,2].map(k=>cat(W[i][k],W[i+1][k],W[i+2][k],W[i+3][k],g));return X3(sd*Math.max(0,p[0]),p[1],p[2])};
  {const nv=22;h.grid(16,nv,bear,{flip:true,c:(u,v)=>{const e=Math.abs(u*2-1);return v>.36?dim3(FUR,.75):mix3(TAN,FUR,Math.max(smooth(.62,.22,e),smooth(.16,.34,v)))},mat:M.hair,uv:(u,v)=>[u*.98+.01,v*.98,0],bone:hw});
    h.grid(10,6,(u,v)=>{const p=bear(u,lerp(.44,.93,v));return[p[0]*.975,p[1]-.004,p[2]+.004]},{flip:false,c:0x241914,mat:M.skin,bone:hw});
    // four eyes, in pairs: where the hide passes under each
    const EY=[[.0343,.0880],[.0455,.0655]].map(([x,y])=>{let m=[9,.75,.3];for(let u=.52;u<.97;u+=.008)for(let v=.08;v<.42;v+=.005){const p=bear(u,v),e=hyp(p[0]/H-x,(p[1]-E0)/H-y);if(p[2]>0&&e<m[0])m=[e,u,v]}return m}),
      ep=EY.map(m=>bear(m[1],m[2])),clear=(u,v)=>{const w=u<.5?1-u:u;return[0,.025,.05,.08].some(t=>{const p=bear(w,v+t);return ep.some(e=>hyp((p[0]-e[0])*.8,(p[1]-e[1])*1.1,p[2]-e[2])<.0235)})};
    // tufts: short on the brow, long at the back; paler where the edge meets the helmet
    const R=[];for(let r=0;r<21;r++){const t=r/20,v=lerp(.275,.965,t);R.push([v,Math.round(lerp(13,23,smooth(0,.5,t))),lerp(.055,.120,smooth(0,.35,t)),lerp(.0120,.0200,smooth(0,.4,t))])}
    pelt(bear,R,{id:1,s:1,bone:hw,jv:.035,skip:clear,c:(u,v)=>v<.30?mix3(TAN,FUR,.85):hash2(u*97|0,v*61|0)>.72?FURT:FUR,b:(u,v,j)=>(u-.5)*(v<.45?.9:.25)+(j-.5)*.45,up:.09});
    pelt(bear,[[.07,7,.030,.0075],[.10,8,.032,.0084],[.13,9,.034,.0090],[.16,10,.035,.0090],[.185,10,.036,.0092],[.215,12,.040,.0100],[.245,13,.046,.0105]],{id:4,s:1,bone:B.hd,jv:.03,skip:clear,st:.5,c:(u,v)=>mix3(TAN,FUR,Math.max(smooth(.80,.35,Math.abs(u*2-1)),smooth(.10,.24,v))),b:(u,v,j)=>(u-.5)*.5+(j-.5)*.3,up:.04});
    // fringe along the lower edge, over the helmet's sides
    for(const q of[0,1])for(let i=0;i<22;i++){const v=lerp(.36,.985,i/21),j=hash2(i,q+31);tuft(bear,q?.985:.015,v,.070+.03*j,.0140,{s:1,r:j,k:.9+.25*j,c:i%3?FUR:FURT,b:q?.55:-.55,bone:hw,up:.05})}
    h.grid(2,2,(u,v)=>X3((u-.5)*lerp(.004,.0145,v),lerp(.0700,.0575,v),.1218-.0012*v+.0006*(u===.5?1:0)),{flip:false,c:TAN,mat:M.hair,uv:(u,v)=>[u*.1,v*.1],bone:B.hd});
    // under the jaw: dark, then teeth
    h.grid(6,6,(u,v)=>{const w=lerp(.10,.50,v),q=u*2-1,p=bear(q>0?.999:.001,w),k=Math.abs(q);return[p[0]*k*.97,p[1]+(.010*(1-k*k)-.001)*H,p[2]]},{flip:true,c:0x241613,mat:M.skin,bone:B.hd});
    for(const q of[1,-1]){wire(Array.from({length:8},(_,i)=>{const p=bear(q>0?.995:.005,lerp(.085,.42,i/7));return[p[0],p[1]-.001,p[2]]}),.0045,{c:0x2a211e,mat:M.skin,uv:null,bone:B.hd,up:[0,1,0]});
      const fang=(p,l,w,cc,o)=>h.lock([[p[0]*.97,p[1]+.004,p[2]-.002],[p[0]*.985,p[1]-l*.5,p[2]+l*.04],[p[0]*.93,p[1]-l,p[2]-l*.10]],t=>w*Math.pow(1-t*(o?.92:1),o||.5)+.0004,{c:cc||0xd0a56c,mat:M.bone,uv:null,d:.95,m:5,n:3,up:[0,0,1],bone:B.hd});
      {const p=bear(q>0?.985:.015,.105);fang([q*.0262*H,p[1]+.004,p[2]-.004],.0290*H,.0066*H,0xb89462)}for(let i=0;i<3;i++){const p=bear(q>0?.985:.015,.170+i*.055);fang(p,(.0085-.001*i)*H,.0036*H,0xa88552)}
      // the front teeth
      for(let i=0;i<3;i++)fang([q*(.0038+.0068*i)*H,E0+(.0565-.0006*i*i)*H,(.1165-.0010*i*i)*H],(.0062+.0008*i)*H,.0040*H,0xb08e5c,.22)}
    // the nose
    {const n0=[0,.0770,.1190];h.grid(16,9,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,ce=Math.cos(e),x=Math.cos(a)*ce,z=Math.sin(a)*ce,y=Math.sin(e);return X3(x*.0208*(1-.18*smooth(.1,-.9,y)),n0[1]+y*.0135-.0025*x*x,n0[2]+z*.0115+(y>0?-.004*y:0))},{close:true,flip:true,c:0x2b2a2b,mat:M.skin,bone:B.hd});
      for(const q of[1,-1])h.grid(8,2,(u,v)=>{const a=u*TAU,r=v;return X3(q*(.0095+Math.cos(a)*.0052*r),n0[1]-.0010+Math.sin(a)*.0040*r+q*Math.cos(a)*.0012*r*q,n0[2]+.0118-.0030*Math.pow((.0095+Math.cos(a)*.0052*r)/.0208,2)*2-.0004*r)},{close:true,flip:true,c:0x121110,mat:M.skin,bone:B.hd});wire([X3(0,.0765,.1308),X3(0,.0700,.1295),X3(0,.0620,.1250),X3(0,.0575,.1210)],.0016,{c:0x1a1615,mat:M.skin,uv:null,bone:B.hd,up:[0,0,1]})}
    // the eyes: old gold with a slit, wide open; the light in them comes when he wakes
    for(const q of[1,-1])EY.forEach((m,k)=>{const p=bear(q>0?m[1]:1-m[1],m[2]),n=nz([q*(k?.85:.70),.16,.80]),X=nz(cross([0,1,0],n)),Y=cross(n,X),R=k?.0155:.0180,tl=q*(k?.06:.26),pt=(x,y,e)=>{const s=Math.sin(tl),t=Math.cos(tl),a=x*t-y*s,b=x*s+y*t;return[0,1,2].map(i=>p[i]+X[i]*a+Y[i]*b+n[i]*(e-.5*(x*x+y*y)/.020))},lid=(u,r)=>{const a=u*TAU,x=Math.cos(a),y=Math.sin(a);return[x*r*1.24,y*r*((y>0?.52:.70)-.20*Math.abs(x)**2.5)+x*q*r*.10]};
      h.grid(16,2,(u,v)=>{const[x,y]=lid(u,R*[1.0,1.22,1.5][Math.round(v*2)]);return pt(x,y,[.0085,.0100,-.004][Math.round(v*2)])},{close:true,flip:false,c:(u,v)=>v>.7?FURD:0x14100e,mat:M.skin,bone:B.hd});
      h.grid(16,2,(u,v)=>{const[x,y]=lid(u,R*v*1.03);return pt(x,y,.0085)},{close:true,flip:false,c:(u,v)=>v>.7?0x7a4c14:v>.3?0xc88a2c:0xd9a03c,mat:M.skin,bone:B.hd});
      h.grid(8,1,(u,v)=>{const a=u*TAU;return pt(Math.cos(a)*v*R*.17,Math.sin(a)*v*R*.62,.0098)},{close:true,flip:false,c:0x0c0806,mat:M.skin,bone:B.hd});
      h.grid(16,2,(u,v)=>{const[x,y]=lid(u,R*v*1.02);return pt(x,y,.0108)},{close:true,flip:false,c:(u,v)=>v>.7?0x9a5a14:0xd08a28,mat:M.glow,bone:B.x2});h.grid(8,1,(u,v)=>{const a=u*TAU;return pt(Math.cos(a)*v*R*.17,Math.sin(a)*v*R*.62,.0125)},{close:true,flip:false,c:0x0c0806,mat:M.skin,bone:B.x2})});
    // ears: a small cup of fur, dark inside, the outer rim torn to strips
    for(const q of[1,-1]){const c0=X3(q*.0640,.1010,-.040),N=nz([q*.36,.14,1]),X=nz(cross([0,1,0],N)),Y=cross(N,X),R=.0245*H,tear=a=>{const s=Math.cos(a)*q;return 1+.10*Math.sin(a)-(s>.05?.26*Math.max(0,Math.sin(a*11+q))*smooth(.05,.4,s):0)+(s>.3?.20*Math.max(0,Math.sin(a*7+1)):0)},ea=(sg)=>(u,v)=>{const a=u*TAU,r=R*Math.sin(v*PI2)*lerp(1,tear(a),v),e=sg*R*(sg>0?-.35:-.62)*Math.cos(v*PI2)*(sg>0?1:-1);return[0,1,2].map(i=>c0[i]+X[i]*Math.cos(a)*r+Y[i]*Math.sin(a)*r*1.05+N[i]*e)};
      h.grid(28,3,ea(1),{close:true,flip:true,c:(u,v)=>mix3(0x15100e,0x3a2c25,smooth(.45,1,v)),mat:M.skin,bone:B.hd});h.grid(28,3,ea(-1),{close:true,flip:false,c:(u,v)=>v>.9?FUR:FURD,mat:M.skin,bone:B.hd});
      const rim=(k,e0)=>(u,v)=>{const a=lerp(-.75,PI+.75,u),r=R*lerp(.72,1.16,v)*k*(.4+.6*tear(a)),e=e0*R*lerp(1,-.10,v);return[0,1,2].map(i=>c0[i]+X[i]*Math.cos(a)*r+Y[i]*Math.sin(a)*r*1.05+N[i]*e)};
      pelt(rim(1,.18),[[.12,15,.036,.0095],[.60,17,.026,.0085]],{id:7,s:1,bone:B.hd,c:FUR,up:.04,st:.6,b:u=>(.5-u)*2.1});pelt(rim(.92,-.62),[[.05,12,.048,.0120],[.45,14,.040,.0110]],{id:9,s:-1,bone:B.hd,c:FUR,up:.08,b:u=>(.5-u)*1.8});
      // strips of hide that hang off it
      for(let i=0;i<3;i++){const a=PI2-q*(.75+i*.40),r0=R*.90,b0=[0,1,2].map(k=>c0[k]+X[k]*Math.cos(a)*r0+Y[k]*Math.sin(a)*r0),d0=[q*.020,-.006-.004*i,-.004];h.lock([b0,[b0[0]+d0[0]*.6,b0[1]+.004,b0[2]+d0[2]],[b0[0]+d0[0],b0[1]+d0[1]-.010,b0[2]+d0[2]]],t=>.0046*(1-.7*t),{c:i&1?0x5a4238:FURD,mat:M.skin,uv:null,d:.3,m:4,n:3,up:[0,0,1],bone:B.hd})}}}
  // old wounds in the hide: bare strips that part the fur. a line of u,v on a surface
  const scar=(at,Z,w,sg,bone)=>{const P=[],N=[],T=[];for(let i=0;i<=8;i++){const t=i/8,u=lerp(Z[0],Z[2],t)+.010*Math.sin(t*3+Z[0]*9)*sg,v=lerp(Z[1],Z[3],t);P.push(at(u,v));N.push(nz(cross(sub3(at(Math.min(1,u+.02),v),at(Math.max(0,u-.02),v)),sub3(at(u,Math.min(1,v+.02)),at(u,Math.max(0,v-.02))))).map(x=>x*sg))}for(let i=0;i<=8;i++)T.push(nz(cross(N[i],nz(sub3(P[Math.min(8,i+1)],P[Math.max(0,i-1)])))));
    h.grid(8,2,(u,v,i,j)=>{const g=w*Math.pow(Math.sin(PI*(.03+.94*u)),.7)*(1+.38*Math.sin(i*2.7+j*4+Z[0]*30));return[0,1,2].map(k=>P[i][k]+N[i][k]*(j===1?.0150:.0125)+T[i][k]*(j-1)*g)},{flip:sg>0,c:(u,v)=>v===.5?0x735244:0x573a2f,mat:M.skin,bone})};
  for(const[a,b,c1,e]of[[.80,.42,.86,.58],[.86,.46,.92,.60],[.20,.44,.14,.58],[.13,.50,.08,.62],[.60,.62,.52,.74],[.42,.52,.36,.66]])scar(bear,[a,b,c1,e],.0105,1,hw);
  // over the shoulders and the breast, down the back, and the four legs
  {const mt=(u,v)=>{const q=u*2-1,sd=q<0?-1:1,r=spl(MT,Math.abs(q)),I=[r[0],r[1],r[2]],T=[r[3],r[4],r[5]],O=[r[6],r[7],r[8]],g=v*2,i=g<1?0:1,t=g-i,A=[I.map((x,k)=>2*x-T[k]),I,T,O,O.map((x,k)=>2*x-T[k]*.5-.5*O[k])],p=[0,1,2].map(k=>cat(A[i][k],A[i+1][k],A[i+2][k],A[i+3][k],t));return[sd*Math.max(0,p[0])*H,p[1]*H,p[2]*H]},mw=p=>[B.ch,p[0]>0?B.uL:B.uR,.30*smooth(.11*H,.20*H,Math.abs(p[0]))];
    h.grid(40,5,(u,v)=>mt(u,v*.92),{flip:false,c:dim3(FUR,.8),mat:M.hair,uv:(u,v)=>[u*.98+.01,v,0],bone:mw});
    h.grid(28,1,(u,v)=>{const p=mt(lerp(.12,.88,u),0),k=v*.30;return[p[0]*(1-k),p[1]-v*.055,p[2]*(1-k)-.004*v]},{flip:true,c:0x33241b,mat:M.skin,bone:B.ch});
    pelt(mt,[[.02,39,.085,.0185],[.12,41,.098,.0204],[.23,44,.108,.0216],[.35,46,.112,.0220],[.47,47,.115,.0222],[.60,50,.115,.0230],[.73,46,.115,.0222],[.86,49,.115,.0215]],{id:2,s:-1,bone:mw,jv:.05,fit:u=>lerp(1.10,1.40,smooth(.45,.85,Math.abs(u*2-1))),c:(u,v)=>hash2(u*131|0,v*41|0)>.70?FURT:FUR,up:.09,skip:(u,v)=>Math.abs(u*2-1)>.84&&v<.40});
    for(const[a,b,c1,e]of[[.66,.24,.735,.50],[.72,.18,.775,.38],[.60,.30,.64,.58],[.335,.22,.27,.50],[.27,.20,.225,.36],[.405,.34,.372,.60],[.90,.22,.845,.50],[.10,.22,.15,.48]])scar(mt,[a,b,c1,e],.0070,-1,mw);
    const WB=[[.830,.150,-.142,-.070],[.790,.160,-.152,-.070],[.750,.134,-.142,-.050],[.700,.124,-.142,-.044],[.655,.124,-.142,-.046],[.622,.126,-.136,-.056]],bk=(u,v)=>{const q=u*2-1,r=spl(WB,v),k=Math.abs(q),y=r[0]-(v>.8?(v-.8)*5*.012*(1-k*k)*1:0);return[q*r[1]*H,y*H,lerp(r[2],r[3],Math.pow(k,2.6))*H]},bw=p=>[B.ch,B.hip,.55*smooth(.70*H,.60*H,p[1])];
    h.grid(16,8,bk,{flip:true,c:dim3(FUR,.8),mat:M.hair,uv:(u,v)=>[u*.98+.01,v,0],bone:bw});
    pelt(bk,Array.from({length:11},(_,r)=>[lerp(.06,.97,r/10),16,.120,.0252]),{id:3,s:1,bone:bw,jv:.06,fit:1.05,c:(u,v)=>hash2(u*77|0,v*53|0)>.70?FURT:FUR,up:.08,b:(u,v,j)=>(u-.5)*-.25+(j-.5)*.4});
    // a leg: a half tube along a line
    const limb=(Q,nr)=>{const N=nz(nr),X=nz(cross([0,1,0],N));return(u,v)=>{const r=spl(Q,v),a=(u-.5)*TAU;return[0,1,2].map(k=>(r[k]+X[k]*Math.sin(a)*r[3]+N[k]*Math.cos(a)*.62*r[3])*H)}};
    for(const q of[1,-1]){const X=q>0?HL:HR,hb=p=>[B.hip,X,smooth(.665*H,.60*H,p[1])];
      const hq=limb([[.100,.690,-.096,.042],[.128,.625,-.104,.037],[.156,.562,-.104,.034],[.174,.505,-.098,.034],[.181,.460,-.092,.034],[.181,.425,-.086,.031]].map(r=>[q*r[0],...r.slice(1)]),[q*.55,0,-.83]);
      h.grid(8,8,hq,{flip:false,c:FURD,mat:M.skin,bone:hb});pelt(hq,[[.01,10,.105,.021],[.12,10,.105,.021],[.23,10,.100,.020],[.34,10,.100,.020],[.45,10,.095,.019],[.56,10,.088,.018],[.67,10,.076,.017],[.78,10,.062,.016],[.89,10,.044,.015]],{id:q+5,s:-1,bone:hb,jv:.03,fit:1.02,c:(u,v)=>dim3(hash2(u*37|0,v*53|0)>.7?FURT:FUR,1-.20*smooth(.7,1,v)),up:.09});
      for(let i=0;i<4;i++){const t=(i-1.5)*.0155,p=[q*(.183+t*.80)*H,.4300*H,(-.094+t*.70)*H];h.lock([p,[p[0]+q*.004,p[1]-.028,p[2]-.013],[p[0]-q*.002,p[1]-.080,p[2]-.002]],w=>.0105*Math.pow(1-w,.6)+.0004,{c:0x8a6f4a,mat:M.bone,uv:null,d:.8,m:5,n:5,up:[0,0,-1],bone:X})}}}
  // ---- the helmet: a brim of plates, a gilt edge, a guard before each ear
  {const bot=a=>{const sn=Math.sin(a);return[Math.cos(a)*.0685,.0085+.0205*Math.pow(Math.max(0,sn),1.5),sn>0?sn*.0885:sn*.03-.0]},top=a=>{const sn=Math.sin(a);return[Math.cos(a)*.0570,.066,sn>0?sn*.0700:sn*.03]},at=(a,v,e=0)=>{const b=bot(a),t=top(a),k=Math.sin(v*PI2),n=nz([b[0],0,b[2]]);return X3(lerp(t[0],b[0],k)+n[0]*e/H,lerp(t[1],b[1],v),lerp(t[2],b[2],k)+n[2]*e/H)};
    h.grid(20,3,(u,v)=>at(lerp(-.35,PI+.35,u),v,-.002),{flip:true,c:PLD,mat:M.skin,bone:B.hd});for(let r=0;r<2;r++)lam((a,y,e)=>at(a,y,e),Array.from({length:25},(_,i)=>lerp(-.35,PI+.35,i/24)),r/2,(r+1)/2,{bone:B.hd,id:r+70});
    wire(Array.from({length:21},(_,i)=>at(lerp(-.35,PI+.35,i/20),1,.002)),.0060,{c:GOLD,bone:B.hd,up:[0,1,0]});
    // the neck guard hangs straight to the shoulder, rows of small plates
    for(const q of[1,-1]){const fl=(u,v,e=0)=>{const z=lerp(.0180,-.030,u),y=lerp(.0170,lerp(-.0660,-.0740,u),v),x=.0500+.0235*Math.pow(u,.8)+.0030*v+e/H;return X3(q*x,y,z)};
      h.grid(4,5,(u,v)=>fl(u,v,-.002),{flip:q<0,c:PLD,mat:M.skin,bone:B.hd});for(let r=0;r<4;r++)lam((a,y,e)=>fl(a,y,e),Array.from({length:7},(_,i)=>i/6),r/4,(r+1)/4-.01,{flip:q<0,bone:B.hd,id:r+q*3});
      const E=[];for(let i=0;i<=5;i++)E.push(fl(0,i/5,.001));for(let i=1;i<=5;i++)E.push(fl(i/5,1,.001));wire(E,.0048,{c:GOLD,bone:B.hd,up:[q,0,0]})}}
  // ---- a spark in the man's own eyes
  for(const q of[1,-1]){const r=P.er*.30,cx=q*L.eye[0],z=(h.face(cx,E0)??L.eye[2])+.0008;h.grid(8,1,(u,v)=>{const a=u*TAU;return[cx+Math.cos(a)*r*v,E0+Math.sin(a)*r*v,z+.0006*(1-v)]},{close:true,flip:true,c:0xd08a30,mat:M.glow,bone:B.x1})}
};
const V=V3(),W=V3(),Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),X1=V3(1,0,0),X2=V3(),X3=V3(),DN=V3(0,-1,0);
f.extra=(r,dt)=>{const hm=r.hm,b0=hm.b,p=r.pos,q=r.q;while(p.length<NB){p.push(V3());q.push(new THREE.Quaternion());r.sc.push([1,1,1]);r.bind.push([0,0,0])}
  // two pairs of eyes, lit one after the other when he wakes
  const E=r.eyes||[0,0];for(const[n,i]of[[16,0],[17,1]]){r.bind[n]=b0[2];p[n].copy(p[2]);q[n].copy(q[2]);const S=r.sc[n];S[0]=S[1]=S[2]=E[i]<.02?0:1;if(E[i]>.02&&E[i]<.99)S[1]=E[i]}
  // legs for the skirts: they point where his own do, without their twist; cloth is pushed and never pulled, so the front does not follow a leg that goes back, nor the back one that comes forward, nor a side one that closes
  const rd=!!r.ride,D=Math.min(dt||0,.04),sm=r.sk||(r.sk=[V3(0,-1,0),V3(0,-1,0)]),k=D>0?1-Math.exp(-14*D):1,dir=(i,j)=>V.copy(p[j]).sub(p[i]).applyQuaternion(Q1).normalize(),wide=(i,t)=>{W.set(...b0[i+1]);if(t)W.lerp(X2.set(...b0[i+2]),t);W.sub(X2.set(...b0[i])).normalize();V.x=i<12?Math.max(V.x,W.x):Math.min(V.x,W.x)},set=(n,i,j,t)=>{r.bind[n]=b0[i];W.set(...b0[j]);if(t)W.lerp(X2.set(...b0[j+1]),t);W.sub(X2.set(...b0[i])).normalize();q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(W,V.normalize()))};
  Q1.copy(q[0]).conjugate();let zf=-1,zb=1,zm=0,xm=0;for(const[t,s,w,i]of[[TL,SL,WL,9],[TR,SR,WR,12]]){const l=p[i].distanceTo(p[i+1]);p[t].copy(p[i]);dir(i,i+1);if(!rd)V.z=Math.max(V.z,-.12);wide(i);set(t,i,i+1);p[s].copy(V).multiplyScalar(l).applyQuaternion(q[0]).add(p[i]);dir(i+1,i+2);if(!rd)V.z=Math.max(V.z,-.30);wide(i+1);set(s,i+1,i+2);
    X3.copy(p[i+1]).lerp(p[i+2],.6);p[w].copy(p[i]);V.copy(X3).sub(p[i]).applyQuaternion(Q1).normalize();zf=Math.max(zf,V.z);zb=Math.min(zb,V.z);zm+=V.z/2;xm+=V.x/2;if(!rd)V.z=Math.min(V.z,.12);wide(i,.6);set(w,i,i+1,.6)}
  // the middle hangs between them. in the saddle the front of the skirts lies along the horse's neck and the back on its croup
  const c0=[0,(b0[9][1]+b0[12][1])/2,b0[9][2]];X3.copy(p[9]).add(p[12]).multiplyScalar(.5);for(const[n,o,z,a]of[[FR,sm[0],Math.max(0,lerp(zm,zf,.6)),1.15],[BK,sm[1],Math.min(0,lerp(zm,zb,.6)),-1.05]]){if(rd)V.set(0,-Math.cos(a),Math.sin(a));else V.set(xm*.8,-1,z);o.lerp(V.normalize(),k).normalize();r.bind[n]=c0;p[n].copy(X3);q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(DN,o))}
  // the hind legs of the hide hang, a little late; beside a horse they lie on its flanks
  const st=r.hk||(r.hk=[0,1].map(()=>({d:V3(0,-1,0),v:V3(),on:0})));for(let i=0;i<2;i++){const sd=i?-1:1,o=st[i],n=HL+i;r.bind[n]=[sd*HK[0],HK[1],HK[2]];p[n].set(sd*HK[0],HK[1]-b0[0][1],HK[2]).applyQuaternion(q[0]).add(p[0]);
    const j=i?12:9;if(rd)V.set(sd*.30,-1,-.62).normalize();else{V.copy(p[j+1]).lerp(p[j+2],.4).sub(p[j]).normalize();V.z=Math.min(V.z,.10);V.y-=.5;V.normalize()}
    if(!o.on||D<=0){o.on=1;o.d.copy(V)}else{o.v.addScaledVector(V.sub(o.d),D*110).multiplyScalar(Math.exp(-D*10));o.d.addScaledVector(o.v,D).normalize()}q[n].copy(q[0]).slerp(Q1.setFromUnitVectors(DN,o.d),.9)}};
}
