// 抬棺人: there were always two of them to a box. the other is gone and he carries it alone, tied to his back. After design/cast/cy-bearer
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.80,PI2=PI/2,FLAT={mat:M.face,uv:()=>[0,0,0]};/* paint that neither shines nor flakes, for things that must stay readable */
const f=MO.bearer;f.dim=G.bodyDim('big',H);f.peel=0/* on cloth this dark even a little shows as white patches. it comes with the wounds */;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2));
const line=(T,t)=>{const n=T.length-1,k=clamp(t,0,1)*n,i=Math.min(n-1,Math.floor(k)),f=k-i,g=j=>T[clamp(j,0,n)];return T[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})};
// a skirt whose rows can be set by hand
const skirt=(h,nu,V,o)=>{let F,O;h.grid=(a,b,f,q)=>{F=f;O=q};h.skirt(o);delete h.grid;const n=V.length-1,r=v=>V[Math.round(v*n)];h.grid(nu,n,(u,v,i,j)=>F(u,r(v),i,j),{...O,ao:(u,v)=>O.ao(u,r(v)),c:(u,v)=>o.c(u,r(v),Math.round(v*n))})};
// a boot from outlines: [height, heel z, toe z, half width] from the ground up, measured from the ankle
const shoe=(h,q,T,o)=>{const c=h.o.c[q+2],kx=h.o.c[q+1],n=o.n||14;h.grid(n,T.length-1,(u,v,i,j)=>{const[y,z0,z1,w]=T[j],a=u*TAU,sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2,k=lerp(.80,1.06,smooth(.05,.62,t))*(1-.10*smooth(.8,1,t));return[c[0]+Math.sign(cs)*Math.pow(Math.abs(cs),.78)*w*(j<o.flat?k:1)+(q===9?1:-1)*.010*smooth(.3,1,t)*(j<o.flat?1:0),y,c[2]+lerp(z0,z1,t)]},{close:true,c:(u,v)=>o.c(Math.round(v*(T.length-1))),mat:M.skin,bone:p=>[q+1,q+2,smooth(.16,.09,p[1])]})};
// the coffin, foot end down: half width, depth without the lid, at a height
const Y0=.582,Y1=1.985,ZB=-.124,ARCH=.044,LT=.034,OV=.019,cw=y=>lerp(.184,.235,(y-Y0)/(Y1-Y0)),cd=y=>lerp(.273,.374,(y-Y0)/(Y1-Y0))-ARCH-LT;
f.bones=24;f.extra=G.hemRig;
f.idle=G.calm(G.IDLE.bundle,{fw:-.10,p:{w:[-.31,-.60,.12],d:[-.12,-.55,.80],lh:[.31,-.62,.10],c:[.05,0,0],hd:[.02,0,0]}});
f.mk=function(s,R){const h=G.hum(s),P=h.o,c=P.c,L=h.L,wy=1.108,hy=c[5][1];
  const v1=R(),v2=R(),v3=R(),VEST=hex([0x4a3d35,0x443a36,0x514237,0x463e36][v1*4|0]),SKT=hex([0x4f4339,0x483e38,0x55463a,0x4b4239][v2*4|0]),LIN=hex([0x94897c,0x8f877d,0x968876][v3*3|0]),BND=hex(0x8f8376),TAN=hex(0x7d6f58),SK=0x8f8278,DK=0x574e48,WD=[0x74604f,0x6f5f53,0x7a614e,0x685a52][v1*4|0],RIM=hex(0x675a4e);
  // how far inside the armhole a point lies
  const arm=v=>{const d=.180+.36*Math.max(0,v.y-1.335)-Math.abs(v.x),t=(.5-v.arm)*.3;return Math.max(Math.min(d,Math.max(t,v.y-1.35)),Math.min(t,1.37-v.y))};
  // ---- skin: the eyes in the slit, bare arms, hands
  h.head(SK,{face:'qiao',neck:1.560,keep:v=>{const x=Math.abs(v.r[0]),y=v.r[1],z=v.r[2],sl=Math.min(1.720-y,y-1.652,.080-x),sd=Math.min(1.647-y,.050-z,z+.030);return Math.max(Math.min(sl,z-.03),sd)}});
  const de=v=>v.y-(1.318+.9*Math.abs(v.z-.004)),mus=v=>.40*Math.exp(-((de(v)/.026)**2))*smooth(1.27,1.30,v.y)+.30*Math.exp(-(((v.z+.012)/.022)**2))*smooth(1.32,1.29,v.y)*smooth(1.13,1.17,v.y)+.24*Math.exp(-(((v.y-1.165)/.022)**2))*(v.z>0?1:.3);
  h.cut('rest',{keep:v=>Math.min(1.32-v.s,.026-arm(v)),off:v=>.010*Math.exp(-(((v.y-1.385)/.045)**2))+(v.z>-.01?.009:.006)*Math.exp(-(((v.y-1.245)/.045)**2))-.004*Math.exp(-((de(v)/.014)**2))*smooth(1.27,1.30,v.y)+.004*Math.exp(-(((v.y-1.10)/.03)**2)),c:v=>{const q=v.ao;return hex(SK).map((x,i)=>x*(.80+.20*q)*(1-mus(v)*[.85,1,1.05][i]))},ao:v=>.35+.65*v.ao});h.hands(SK,{L:'r',R:'g'});
  // ---- boots, a pale garter, wide trousers sunk over it
  for(const q of[9,12]){const x=c[q][0],z=c[q+1][2];
    shoe(h,q,[[.001,-.070,.202,.050],[.024,-.071,.205,.051],[.025,-.064,.198,.0465],[.048,-.062,.188,.047],[.076,-.062,.128,.044],[.105,-.062,.070,.044],[.128,-.058,.056,.044],[.150,-.063,.060,.049],[.175,-.057,.050,.046],[.262,-.064,.054,.053]],{flat:5,n:12,c:j=>hex(j<2?0x5b4a3e:DK).map(q=>q*(j===6||j===8?.72:1))});
    h.wrap(q,[[.306,.002],[.305,.010],[.285,.0125],[.284,.0155],[.268,.0155],[.267,.012],[.255,.012]],{seg:12,c:(u,v)=>{const j=Math.round(v*6);return j===3||j===4?TAN:hex(DK)},...FLAT});
    h.wrap(q,[[.800,.012],[.62,.018],[.50,.026],[.425,.040],[.365,.041],[.327,.026],[.304,.006]],{seg:16,c:(u,v)=>SKT.map(x=>x*(.88-.18*smooth(.8,1,v))),disp:(a,v)=>(.008*Math.sin(a*3+v*11+q)+.006*Math.sin(a*2-v*17))*smooth(.3,.7,v)})}
  // ---- the torn skirt, frayed pale along its edge. it stays clear of the board behind
  const a0=-PI2,sm=a=>smooth(0,.35,Math.min(a-a0,a0+TAU-a)),ph=v3*3,fo=(a,n)=>{const q=a*n/2+ph+Math.sin(a*2.3+ph)*.7;return sm(a)*smooth(.1,-.8,Math.sin(q*2+Math.sin(q*2)*.55))};
  const rip=a=>{const d=x=>Math.abs(angDiff(a,x));return .125*Math.max(0,1-d(PI2+.95)/.22)+.100*Math.max(0,1-d(PI2-.80)/.17)+.10*Math.max(0,1-d(PI+.25)/.16)+.11*Math.max(0,1-d(.08+v1*.1)/.18)},hm=a=>.468+.045*Math.pow(Math.abs(Math.cos(a)),2)+rip(a)+.014*Math.sin(a*19+v2*6)+.010*Math.sin(a*31+1);
  skirt(h,48,[0,.2,.42,.64,.84,.965,1],{y0:wy+.004,y1:hm,yr:.47,a0,a1:a0+TAU,th:0,fx:.085,fz:.030,fb:.004,fp:.9,folds:13,dk:0,ph,amp:.013,bone:G.hemBone(h),ease:.003,c:(u,v)=>{const a=a0+u*TAU;return(v>.99?hex(0x8a6644):SKT).map(x=>x*(1-.42*fo(a,13)*smooth(0,.2,v)))}});
  // the linen over it, its corners longer
  const lh=a=>{const x=angDiff(PI2,a);return .876+.010*Math.sin(a*6+1)-.045*bump(x,.42,.12)-.035*bump(x,-.95,.14)-.030*bump(x,1.5,.2)-.03*bump(x,-1.7,.2)};
  skirt(h,40,[0,.12,.4,.7,.97,1],{y0:wy+.004,y1:lh,a0,a1:a0+TAU,th:0,fx:.055,fz:.050,fb:.006,fp:.9,folds:10,dk:0,ph:1+ph,amp:.012,lay:.014,bone:G.hemBone(h),ease:.006,c:(u,v)=>{const a=a0+u*TAU;return LIN.map(q=>q*(v>.98?1.08:1-.34*fo(a+.2,10)*smooth(.05,.3,v)))}});
  // the same cloth wound round the waist and tied in front
  {const T=[[.036,.004],[.033,.0135],[.016,.0165],[.012,.0145],[-.006,.0185],[-.010,.0165],[-.030,.0185],[-.034,.006]];
    h.wrap(1,T.map(([y,e])=>[wy+y,e]),{seg:24,c:(u,v)=>LIN.map(x=>x*[.7,1.02,1,.66,1,.66,.96,.6][Math.round(v*7)]),disp:(a,v)=>.0025*Math.sin(a*7+v*9),dy:a=>.006*Math.sin(a*2+.6),...FLAT,bone:[B.hip,B.ch,.3]});
    const p=h.P(1,wy-.004,PI2,.018),bn=q=>q[1]>.98?[B.hip,B.ch,.25]:[B.hip,B.tL,.12],at=(x,y,z)=>[p[0]+x,p[1]+y,p[2]+z];
    h.lock([at(-.004,.030,.004),at(-.002,.016,.020),at(0,-.004,.024),at(.002,-.024,.016),at(.002,-.032,.004)],t=>.024+.006*Math.sin(t*PI),{n:6,m:6,d:.55,c:(u,v)=>LIN.map(x=>x*(1.06-.22*Math.abs(Math.sin(u*TAU*1.5)))),up:[0,0,1],...FLAT,bone:[B.hip,B.ch,.3]});
    for(const[x1,y1,w1,sd]of[[-.030,-.215,.034,-1],[.034,-.300,.036,1]]){const Q=[at(sd*.006,-.014,.008),at(x1*.6,-.07,.026),at(x1*.95,-.15,.040),at(x1,y1,.050)];
      h.grid(4,6,(u,v)=>{const q=line(Q,v),w=lerp(.014,w1,smooth(0,.8,v)),x=u*2-1;return[q[0]+x*w,q[1]+(v>.99?-sd*x*.026:0),q[2]+.007*Math.sin(u*PI*3+sd)*smooth(0,.3,v)]},{th:0,c:(u,v)=>LIN.map(x=>x*(1.03-.26*(Math.sin(u*PI*3+sd)<-.3?1:0))),...FLAT,bone:bn})}}
  // ---- sleeveless jacket, crossed left over right
  h.cut('shell',{keep:v=>Math.min(arm(v),v.y-(wy+.030),v.z>-.01?1.470+Math.abs(v.x)*1.15-v.y:1.560-v.y),c:v=>VEST.map(x=>x*(1-.40*smooth(.022,.0,arm(v)))),off:v=>.007+.017*bump(v.y,wy+.060,.040)+.004*Math.sin(v.x*24-v.y*21)*smooth(wy,wy+.12,v.y)*smooth(1.40,1.28,v.y)*(v.arm>.4?0:1)+.007*smooth(.03,.0,arm(v))});
  const col1=VEST.map(x=>x*.80);
  h.strap(1,[[PI*1.5,1.572,-.002],[PI+.75,1.574,-.002],[PI+.05,1.572,-.002],[2.42,1.550,.0],[2.05,1.520,.004],[PI2+.10,1.462,.003],[PI2-.38,1.396,.0]],.019,{e:.0165,c:col1,th:.005,n:14,m:2,...FLAT});
  h.strap(1,[[-PI2,1.572,-.001],[-.75,1.574,-.001],[-.05,1.572,-.001],[.72,1.550,.0],[1.09,1.520,.004],[PI2+.02,1.452,.003],[PI2+.38,1.350,.002],[PI2+.62,1.245,.004],[PI2+.70,1.182,.010],[PI2+.72,1.120,.002]],.019,{e:.0185,c:col1,th:.005,n:19,m:2,...FLAT});
  // ---- forearms: a dark cuff with a green band, linen wound to the wrist
  for(const q of[3,6]){h.wrap(q,[[1.100,.003],[1.098,.019],[1.046,.0145],[1.044,.017],[1.018,.015],[1.016,.012],[1.000,.011],[.999,.003]],{seg:12,c:(u,v)=>{const j=Math.round(v*7);return j===3||j===4?hex(0x7c8a82):VEST},...FLAT});
    const r=[];for(let i=0;i<5;i++){const y=1.002-i*.0215;r.push([y,.0035+.001*(i&1)],[y-.0205,.0085])}h.wrap(q,r,{seg:10,dy:a=>.007*Math.sin(a+1),c:(u,v)=>BND.map(x=>x*(Math.round(v*9)%2?1:.62)),...FLAT})}
  // ---- the coffin on his back, flat board against him, the wide end above his head
  {const w0=hex(WD),dark=[.017,.013,.011],tone=i=>.90+.22*hash2(i*7+3,2),NY=5,yy=v=>lerp(Y0,Y1,v);
    // the box: across the board at his back and down both sides, with a dark joint between the planks
    const run=(n,sd,k0)=>{const o=[];for(let i=0;i<n;i++){const t=tone(k0+i),e=.010/n;o.push([(i+(i?e*2.2:0))/n,t],[(i+1-(i<n-1?e*2.2:0))/n,t]);if(i<n-1)o.push([(i+1)/n,0])}return o.map(([t,c])=>[sd,t,c])},X=[...run(3,1,0),...run(6,0,3),...run(3,2,9)];
    const at=([sd,t],y)=>{const w=cw(y),d=cd(y)+.01;return sd===1?[w,y,ZB-d*(1-t)]:sd===2?[-w,y,ZB-d*t]:[lerp(w,-w,t),y,ZB]};
    h.grid(X.length-1,NY,(u,v,i)=>{const q=X[i],p=at(q,yy(v));return p},{flip:true,mat:M.wood,uv:null,bone:B.ch,c:(u,v,p)=>{const q=X[Math.round(u*(X.length-1))];return q[2]?w0.map(x=>x*q[2]*(.90+.16*hash2(Math.round(v*NY),q[2]*9))):dark},ao:(u,v)=>{const q=X[Math.round(u*(X.length-1))];return q[0]?1:.75}});
    // both ends, cut flat, set in behind the frame
    for(const g of[0,1]){const y=g?Y1:Y0;h.grid(4,1,(u,v)=>[lerp(-1,1,u)*cw(y),y,ZB-v*(cd(y)+.01)],{flip:!!g,mat:M.wood,uv:null,bone:B.ch,c:(u)=>w0.map(x=>x*(.8+.1*Math.sin(u*9)))})}
    // a raised frame along the edge of that board
    {const E=[[-cw(Y0),Y0],[cw(Y0),Y0],[cw(Y1),Y1],[-cw(Y1),Y1],[-cw(Y0),Y0]],R1=[[.004,-.012],[.004,.007],[-.026,.007],[-.028,-.004]];
      h.grid(3,4,(u,v,i,j)=>{const[x,y]=E[j],[o,z]=R1[i];return[x+Math.sign(x)*o,y+(y>1.2?1:-1)*o,ZB+z]},{flip:true,mat:M.wood,uv:null,bone:B.ch,c:(u,v)=>RIM.map(x=>x*(u<.1?.8:1.02))})}
    // the lid: straight along its length, arched across, standing out all round
    const ya=v=>lerp(Y0-OV,Y1+OV,v),lz=(t,k,y)=>ZB-cd(y)-(k?LT+ARCH*(1-t*t):0),ring=[[-1,0,1.1],...run(5,0,12).map(([,t,c])=>[t*2-1,1,c]),[1,0,1.1]];
    h.grid(ring.length-1,NY,(u,v,i)=>{const[t,k,c]=ring[i],y=ya(v);return[t*(cw(y)+OV),y,lz(t,k,y)]},{mat:M.wood,uv:null,bone:B.ch,c:(u,v)=>{const q=ring[Math.round(u*(ring.length-1))];return q[2]?w0.map(x=>x*q[2]*(.92+.14*hash2(Math.round(v*NY),q[2]*7))):dark}});
    h.grid(1,1,(u,v)=>{const y=ya(v);return[(u*2-1)*(cw(y)+OV),y,lz(0,0,y)]},{flip:true,mat:M.wood,uv:null,bone:B.ch,c:w0.map(x=>x*.55)});
    for(const g of[0,1]){const y=ya(g);h.grid(8,1,(u,v)=>{const t=u*2-1;return[t*(cw(y)+OV),y,lz(t,v,y)]},{flip:!!g,mat:M.wood,uv:null,bone:B.ch,c:RIM.map(x=>x*1.05)})}
    // three ropes, each twice round
    const tw=(u,v)=>TAN.map(x=>x*((Math.round(v*26)+Math.round(u*4))&1?1.16:.62));
    for(const y0 of[.689,1.256,1.757])for(const e of[-1,1]){const y=y0+e*.0105,w=cw(y),d=cd(y),W=w+OV,z=ZB-d,r=.008,H1=[[.13,ZB+r],[w-.004,ZB+r+.007],[w+r+.003,ZB-.006],[w+r,z+.03],[W+r,z-.004],[W+r-.002,z-LT-.004],[W*.72,z-LT-ARCH*.48-r]],Q=[];
      for(const[x,q]of H1)Q.push([x,y,q]);Q.push([0,y,z-LT-ARCH-r]);for(const[x,q]of[...H1].reverse())Q.push([-x,y+.002,q]);
      h.lock(Q,()=>.0118,{n:26,m:4,d:1,up:[0,1,0],c:tw,...FLAT,bone:B.ch})}
    // over the shoulder, across the breast, under the other arm: from the upper rope to the middle one
    for(const g of[-1,1]){const Q=[[g*.150,1.775,-.100],[g*.158,1.660,-.108],[g*.170,1.560,-.108],[g*.176,1.522,-.066],[g*.174,1.535,-.004],[g*.166,1.512,.056]],N=[[0,0,1],[0,0,1],[0,.6,.8],[g*.2,1,-.2],[g*.25,1,.1],[g*.2,.85,.6]],e=g>0?.0300:.0365;
      for(const[a,y,d]of[[1.02,1.448,-.002],[1.32,1.390,0],[PI2+.06,1.330,0],[PI2+.52,1.262,.001],[PI-.62,1.205,.003],[PI-.18,1.172,.004],[PI+.42,1.185,.004]]){const b=g>0?a:PI-a;Q.push(h.P(1,y,b,e+d));N.push([Math.cos(b),.10,Math.sin(b)])}Q.push([-g*.142,1.250,-.104]);N.push([-g*.5,0,.6]);
      h.grid(2,26,(u,v)=>{const p=line(Q,v),a=line(Q,v-.02),b=line(Q,v+.02),m=nz(line(N,v)),t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=nz([t[1]*m[2]-t[2]*m[1],t[2]*m[0]-t[0]*m[2],t[0]*m[1]-t[1]*m[0]]),w=(u*2-1)*.0225;return[p[0]+q[0]*w,p[1]+q[1]*w,p[2]+q[2]*w]},{th:0,flip:true,c:(u,v)=>TAN.map(x=>x*(u===.5?1.06:.86)),...FLAT,bone:p=>p[1]>1.44&&p[2]>-.09?[B.ch,g>0?B.uL:B.uR,.14*smooth(1.46,1.53,p[1])]:[B.ch,B.hip,p[2]>-.09?.4*smooth(1.24,1.15,p[1]):0]});
      // the waist cloth is tied to the middle rope as well
      h.grid(1,3,(u,v)=>{const p=line([[g*.138,wy,-.070],[g*.152,wy+.050,-.104],[g*.150,wy+.105,-.106],[g*.146,wy+.150,-.110]],v);return[p[0]+(u*2-1)*.017,p[1],p[2]]},{th:.004,c:TAN.map(x=>x*.95),...FLAT,bone:p=>[B.ch,B.hip,.6*smooth(wy+.10,wy,p[1])]})}}
  // ---- mourning cloth over the skull, tied low behind
  {const C0=[0,1.700,.030],yE=a=>{const q=Math.sin(a);return q>0?lerp(1.640,1.7035,Math.pow(q,1.15)):lerp(1.640,1.632,Math.sqrt(-q))},pol=(a,fi,e)=>{const s=Math.sin(a),c=Math.cos(a),k=Math.pow(Math.pow(Math.abs(s),2.15)+Math.pow(Math.abs(c),2.15),-1/2.15),up=fi>0;return[C0[0]+c*k*Math.cos(fi)*(.0905+e),C0[1]+Math.sin(fi)*((up?.112:.150)+(up?e:0)),C0[2]+s*k*Math.cos(fi)*((s>0?.110:.102)+e)]},f0=a=>{const d=yE(a)-C0[1];return Math.asin(clamp(d/(d>0?.112:.150),-.95,.95))};
    // folds sweep from the brow down to the knots
    const roll=(a,v)=>Math.pow(Math.abs(Math.sin(PI*(v*4.2+.95*Math.pow(Math.abs(Math.cos(a/2+PI/4)),1.5)+.2*Math.sin(a*2)))),.6);
    h.grid(26,10,(u,v,i,j)=>{const a=u*TAU,w=Math.max(0,(j-1)/9);return pol(a,lerp(f0(a),PI2,Math.pow(w,.92)),j?-.001+.0048*roll(a,w)*smooth(.95,.6,w):-.016)},{close:true,c:(u,v)=>{const j=Math.round(v*10),w=Math.max(0,(j-1)/9);return BND.map(x=>x*(j?1.06*lerp(.58,1.04,roll(u*TAU,w)*smooth(1,.7,w)+smooth(.7,1,w)):.42))},ao:(u,v)=>v<.05?.4:.85,...FLAT,bone:B.hd});
    for(const g of[-1,1]){const K=[g*.082,1.658,-.048];h.lock([[K[0]-g*.012,K[1]+.020,K[2]+.010],[K[0]+g*.008,K[1]+.006,K[2]],[K[0]+g*.008,K[1]-.012,K[2]-.004],[K[0]-g*.008,K[1]-.020,K[2]-.006]],()=>.0165,{n:4,m:6,d:.8,c:(u)=>BND.map(x=>x*(.86+.2*Math.abs(Math.sin(u*TAU)))),...FLAT,bone:B.hd});
      for(const[dx,dz,l,w]of[[.024,.010,.088,.016],[.016,-.026,.104,.019]])h.grid(2,4,(u,v)=>{const x=u*2-1,k=w*lerp(.35,1,smooth(0,.7,v));return[K[0]+g*(.006+dx*Math.sin(v*1.9)),K[1]-.008-l*v+(v>.99?x*.012*g:0),K[2]+dz*v+x*k-(u===.5?0:0)+.0]},{th:0,c:(u,v)=>BND.map(x=>x*(u===.5?.80:1.02)),...FLAT,bone:B.hd})}
    // ---- and the cloth before the face: from under the eyes, hanging clear of chin and throat
    const A=1.36,Fz=(t)=>Math.pow(Math.cos(t*PI2*.94),.62);
    h.grid(16,7,(u,v)=>{const t=u*2-1,y=lerp(1.6655+.013*t*t-.004*bump(t,0,.12),1.468-.006*Math.sin(t*5+1)+.012*t*t*0,v),W=lerp(.0865,.098,v),wv=.0055*Math.sin(t*9+.6)*smooth(.15,.8,v),x=Math.sin(t*PI2)*W;return[x,y,lerp(.010,.030,v)*1+Fz(t)*lerp(.146,.140,smooth(0,1,v))+(v<.3?.006*bump(t,0,.2)*smooth(0,.2,v):0)+wv]},{th:0,c:(u,v)=>{const t=u*2-1;return BND.map((x,i)=>x*[.96,.94,.90][i]*(1-.36*smooth(.1,-.9,Math.sin(t*9+.6))*smooth(.1,.6,v))*(v<.01?1.08:1)*(1-.12*smooth(.55,1,Math.abs(t))))},...FLAT,bone:p=>[B.hd,B.ch,.30*smooth(1.58,1.46,p[1])]})}
};
}
// ================ 背棺人: across the river they carry them up the cliff one by one, bent double under the lid. A kind of its own on 抬棺人's numbers and blows
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.56,PI2=PI/2,FLAT={mat:M.face,uv:()=>[0,0,0]},K8=H/1.80;
const f=MO.bei={...MO.bearer,n:'背棺人',dim:G.bodyDim('thin',H),peel:0,bones:24,lean:.12};
G.MOVES.bei=G.MOVES.bearer;G.GLOW.bei=G.GLOW.bearer;G.MINDS.bei=G.MINDS.bearer;
f.extra=(r,dt)=>{G.hemRig(r,dt);if(!r.own1&&G.actors){const a=G.actors.find(x=>x.rig===r);if(a){r.own1=1;a.id='bearer'}}};
f.idle=G.calm(G.IDLE.bundle,{fw:-.20,p:{w:[-.29,-.40,.26],d:[-.10,-.45,.85],lh:[.24,-.44,.24],c:[.62,.04,0],hd:[-.14,-.04,.04]}});
f.mk=function(s,R){const h=G.hum(s),P=h.o,c=P.c,L=h.L,wy=.925;
  const v1=R(),v2=R(),v3=R(),SK=[0x86776a,0x7f7369,0x8b7864][v3*3|0],COAT=hex([0x474b4c,0x4c4842,0x434644,0x50473d][v1*4|0]),PNT=hex([0x4a4038,0x443f3a,0x50443a][v2*3|0]),LIN=hex([0x9c9080,0x948b7e,0xa08f78][v1*3|0]),TAN=hex(0x7d6f58),WD=hex([0x6a5848,0x64574c,0x705c49][v2*3|0]),dark=[.017,.013,.011],ph=v3*5,ROP=n=>(u,v)=>TAN.map(x=>x*((Math.round(v*n)+Math.round(u*4))&1?1.16:.60));
  // ---- an old face, the hands
  h.head(SK,{face:'qiao',eyes:0,neck:1.30,keep:v=>Math.min(1.470-v.r[1],Math.max(Math.abs(v.r[0])-.055,1.462-v.r[1]),Math.max(v.r[2]+.020,1.385-v.r[1]))});h.hands(SK,{L:'r',R:'g'});
  // ---- cloth shoes, linen wound up to the knee, trousers tucked into it
  for(const q of[9,12]){const[x,,z]=c[q+2],g=q===9?1:-1,T=[[.001,-.056,.150,.040],[.014,-.058,.155,.043],[.015,-.053,.150,.039],[.034,-.052,.142,.039],[.056,-.050,.090,.036],[.078,-.046,.048,.033]],n=12;
    h.grid(n,T.length-1,(u,v,i,j)=>{const[y,z0,z1,w]=T[j],a=u*TAU,sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2,k=lerp(.80,1.06,smooth(.05,.62,t));return[x+Math.sign(cs)*Math.pow(Math.abs(cs),.78)*w*k+g*.010*smooth(.3,1,t),y,z+lerp(z0,z1,t)]},{close:true,c:(u,v)=>{const j=Math.round(v*5);return j<2?LIN.map(x=>x*.8):COAT.map(x=>x*.8)},mat:M.skin,bone:q+2});
    const rw=[];for(let i=0;i<7;i++){const y=.400-i*.048;rw.push([y,.005],[y-.045,.0115])}h.wrap(q,rw,{seg:11,dy:(a,v)=>.011*Math.sin(a+g*.6+v*8),c:(u,v)=>LIN.map(x=>x*(Math.round(v*13)&1?1:.66)*(1-.25*v)),...FLAT});
    h.wrap(q,[[.80,.012],[.64,.020],[.52,.034],[.440,.044],[.400,.034],[.385,.008]],{seg:14,c:(u,v)=>PNT.map(x=>x*(1-.3*smooth(.75,1,v))),disp:(a,v)=>(.007*Math.sin(a*3+v*11+q)+.005*Math.sin(a*2-v*17))*smooth(.2,.6,v)})}
  // ---- a wadded coat to the thigh, worn through at the hem
  const a0=-PI2,sm=a=>smooth(0,.35,Math.min(a-a0,a0+TAU-a)),fo=a=>{const q=a*5+ph+Math.sin(a*2.3+ph)*.7;return sm(a)*smooth(.1,-.8,Math.sin(q*2+Math.sin(q*2)*.55))};
  h.skirt({y0:wy+.004,y1:a=>.560+.05*Math.max(0,1-Math.abs(angDiff(a,1.0))/.35)+.012*Math.sin(a*15+ph)+.008*Math.sin(a*27),a0,a1:a0+TAU,seg:36,rows:5,th:0,fx:.060,fz:.026,fb:.010,fp:.9,folds:10,dk:0,ph,amp:.011,bone:G.hemBone(h),ease:.004,c:(u,v)=>{const a=a0+u*TAU;return COAT.map(x=>x*(1-.38*fo(a)*smooth(0,.25,v))*(v>.95?1.35:1))}});
  h.cut('shell',{keep:v=>v.arm>.5?v.y-.800:Math.min(v.y-(wy-.01),v.z>-.01?1.262+Math.abs(v.x)*1.0-v.y:1.330-v.y),c:v=>COAT.map(x=>x*(1-.30*smooth(.3,.9,Math.sin(v.y*95+v.x*8))*(v.arm>.5?.6:.35))*(v.arm>.5&&v.y<.83?1.3:1)),off:v=>v.arm>.5?.012+.010*smooth(1.0,.84,v.y)+.004*Math.sin(v.y*70+v.a*2):.011+.012*Math.exp(-(((v.y-wy-.045)/.035)**2))+.004*Math.sin(v.x*28-v.y*24)*smooth(wy,wy+.1,v.y)});
  const col=COAT.map(x=>x*.72);
  h.strap(1,[[PI*1.5,1.335,.0],[PI+.6,1.337,.0],[PI-.05,1.330,-.002],[2.42,1.300,.0],[2.02,1.245,.004],[1.72,1.175,.005]],.019,{e:.016,c:col,th:.004,n:10,m:2,...FLAT});
  h.strap(1,[[-PI2,1.335,.0],[-.6,1.337,.0],[.05,1.330,-.002],[.72,1.300,.0],[1.12,1.245,.004],[PI2,1.150,.006],[PI2+.42,1.060,.007],[PI2+.66,.960,.008]],.020,{e:.020,c:col,th:.004,n:14,m:2,...FLAT});
  h.wrap(1,[[wy+.030,.010],[wy+.028,.026],[wy+.006,.028],[wy+.004,.024],[wy-.018,.028],[wy-.020,.010]],{seg:20,c:(u,v)=>LIN.map(x=>x*[.7,1,1,.62,.96,.6][Math.round(v*5)]),...FLAT,dy:a=>.005*Math.sin(a*2),bone:[B.hip,B.ch,.3]});
  // ---- close-cropped hair, flattened by the band that has slipped down over his eyes
  {const C0=[0,1.700,.030],yE=a=>{const q=Math.sin(a);return q>0?lerp(1.690,1.7120,q):lerp(1.690,1.610,Math.sqrt(-q))},pol=(a,fi,e)=>{const s=Math.sin(a),c=Math.cos(a),k=Math.pow(Math.pow(Math.abs(s),2.15)+Math.pow(Math.abs(c),2.15),-1/2.15),up=fi>0;return[(C0[0]+c*k*Math.cos(fi)*(.0935+e))*K8,(C0[1]+Math.sin(fi)*((up?.114:.150)+(up?e:0)))*K8,(C0[2]+s*k*Math.cos(fi)*((s>0?.112:.104)+e))*K8]},fy=y=>{const d=y-C0[1];return Math.asin(clamp(d/(d>0?.114:.150),-.95,.95))};
    const root=a=>yE(a)+.005+.004*Math.sin(a*13+ph)+.003*Math.cos(a*21),hair=PNT.map(x=>x*.79);
    h.grid(34,9,(u,v,i,j)=>{const a=u*TAU,w=Math.max(0,(j-1)/8);return pol(a,lerp(fy(root(a)),PI2,Math.pow(w,.92)),j?.002*Math.sin(a*9)*smooth(1,.5,w):-.016)},{close:true,mat:M.hair,uv:(u,v)=>[u,v,0],c:(u,v)=>hair.map(x=>x*(v<.1?.44:.96+.11*Math.sin(u*TAU*13))),bone:B.hd});
    // The little ends over the ears and behind the neck curl under at different heights.
    for(let i=0;i<43;i++){
      const j=hash2(i,6),k=hash2(i,10),a=lerp(-PI-.07,.07,(i+.65*(k-.5))/42),g=Math.cos(a),y=root(a),d=.010+.021*j;
      const P=[pol(a+.09*g,fy(y+.051),-.004),pol(a+.04*g,fy(y+.021),.003),pol(a,fy(y+.002),.004),pol(a-.09*g+.08*(k-.5),fy(y-d),.004)];
      h.lock(P,t=>(.0044+.0022*k)*(.6+.4*smooth(0,.34,t))*Math.pow(1-t,.68),{c:hair.map(x=>x*(.82+.45*j)),n:5,m:3,d:.23,solid:1,up:[g,0,Math.sin(a)]})
    }
    h.grid(20,3,(u,v)=>{const a=u*TAU,q=(1-Math.sin(a))/2,y=1.7075+.052*q+lerp(.030,.017,q)*(1-v*2);return pol(a,fy(y),.0085+(v>.1&&v<.9?.004:0)+.006*(1-q)*v)},{close:true,flip:true,c:(u,v)=>LIN.map(x=>x*(v<.1||v>.9?.58:.84)*(.92+.08*Math.sin(u*TAU*7))),...FLAT,bone:B.hd});}
  // ---- the lid: longer than he is, from the calf to over his head
  {const Y0=.300,Y1=1.930,ZB=-.128,cw=y=>lerp(.200,.262,(y-Y0)/(Y1-Y0)),NY=5,LT=.036,ARCH=.050,yy=v=>lerp(Y0,Y1,v),run=(n,k0)=>{const o=[];for(let i=0;i<n;i++){const t=.90+.22*hash2((k0+i)*7+3,2),e=.022/n;o.push([(i+(i?e:0))/n,t],[(i+1-(i<n-1?e:0))/n,t]);if(i<n-1)o.push([(i+1)/n,0])}return o},X=run(5,1),lz=(t,k)=>ZB-(k?LT+ARCH*(1-t*t):0);
    const wc=q=>(u,v)=>{const c=X[Math.round(u*(X.length-1))][1];return c?WD.map(x=>x*c*q*(.90+.18*hash2(Math.round(v*NY),c*9))):dark};
    for(const k of[0,1])h.grid(X.length-1,NY,(u,v,i)=>{const t=X[i][0]*2-1,y=yy(v);return[t*cw(y),y,lz(t,k)]},{flip:!k,mat:M.wood,uv:null,bone:B.ch,c:wc(k?1:.82)});
    const E=WD.map(x=>x*1.12);for(const g of[-1,1])h.grid(1,NY,(u,v)=>{const y=yy(v);return[g*cw(y),y,ZB-u*LT]},{flip:g<0,mat:M.wood,uv:null,bone:B.ch,c:E});
    for(const g of[0,1])h.grid(8,1,(u,v)=>{const t=u*2-1,y=yy(g);return[t*cw(y),y,lz(t,v)]},{flip:!!g,mat:M.wood,uv:null,bone:B.ch,c:E});
    for(const g of[-1,1])h.grid(8,1,(u,v)=>{const t=u*2-1,y=yy(g>0?.93:.07)+(v-.5)*.055;return[t*(cw(y)+.004),y,lz(t,1)-.012]},{flip:false,mat:M.wood,uv:null,bone:B.ch,c:E.map(x=>x*.8)});
    // two ropes round it
    for(const y0 of[.900,1.345])for(const e of[-1,1]){const y=y0+e*.0100,w=cw(y),r=.008,H1=[[.12,ZB+r],[w-.004,ZB+r+.006],[w+r+.002,ZB-.008],[w+r,ZB-LT+.002],[w*.74,ZB-LT-ARCH*.45-r]],Q=[];for(const[x,q]of H1)Q.push([x,y,q]);Q.push([0,y,ZB-LT-ARCH-r]);for(const[x,q]of[...H1].reverse())Q.push([-x,y+.002,q]);h.lock(Q,()=>.0112,{n:22,m:4,d:1,up:[0,1,0],c:ROP(22),...FLAT,bone:B.ch})}
    // carrying straps over both shoulders, and the brow band going back to the upper rope
    for(const g of[-1,1]){const Q=[[g*.130,1.350,-.112],[g*.132,1.300,-.100],[g*.128,1.328,-.040],[g*.128,1.324,.022],[g*.132,1.262,.082],[g*.136,1.170,.112],[g*.140,1.060,.105],[g*.150,.960,.040],[g*.140,.905,-.090]];
      h.grid(2,18,(u,v)=>{const n=Q.length-1,k=v*n,i=Math.min(n-1,k|0),F=k-i,p=Q[i].map((x,q)=>lerp(x,Q[i+1][q],F)),x=(u*2-1)*.019;return[p[0]+x,p[1]+.002*Math.cos(u*PI*2),p[2]+(u===.5?.004:0)]},{th:.004,c:(u)=>TAN.map(x=>x*(u===.5?1.06:.84)),...FLAT,bone:p=>[B.ch,g>0?B.uL:B.uR,.14*smooth(1.24,1.32,p[1])*smooth(-.08,-.02,p[2])]});
      h.lock([[g*.072,1.512,-.010],[g*.090,1.480,-.070],[g*.108,1.400,-.112],[g*.116,1.352,-.118]],()=>.0095,{n:6,m:4,d:.8,c:ROP(6),...FLAT,bone:p=>[B.hd,B.ch,smooth(1.50,1.40,p[1])]});
      // strips of paper money caught under the lower rope
      for(let i=0;i<3;i++){const x=g*(.05+.055*i),l=.20+.07*hash2(i+3*g,v1*9),z=ZB-LT-ARCH*(1-(x/.22)**2)-.012;h.grid(1,4,(u,v)=>[x+(u-.5)*.026+.006*Math.sin(v*7+i),.895-l*v,z-.006-.020*Math.sin(v*2.6+i)*v],{c:(u,v)=>LIN.map(q=>q*(1.05-.2*v)*(Math.round(v*4)&1?.88:1.05)),...FLAT,bone:B.ch})}}}
};
if(G.CAST&&G.CAST.xuan)for(const e of G.CAST.xuan.foes)if(e[0]==='bearer'&&e[5]&&e[5].n==='背棺人')e[0]='bei';
}
