// The bell founder. Cut on his body after design/cast/cy-zhuz. The helpers of G.sew are in cast_shang.js
'use strict';
{
const M=G.MAT,B=G.B,MO=G.MONSTERS,H=1.83,f=MO.zhuz;f.dim=G.bodyDim('zhuz',H);f.peel=0;f.rig=()=>LAP;
// The edge of his heavy apron lies on top of the knees, above the bound trousers.
const LAP=class extends G.lapRig(B.sL,-.045){extra(r,dt){super.extra(r,dt);const rise=.072*smooth(-.12,-.34,r.cur.h[1]);r.pos[B.x1].y+=rise;r.pos[B.x2].y+=rise}};
const SHIRT=0xa8927a,SHIRT2=0xa18b73,LINEN=0xc2b39e,CLOTH=0xc6b29a,APR=0x5f493c,APR2=0x40342e,STR=0x64483a,STR2=0x745845,BELT=0x5a4337,GUARD=0x594237,TROU=0x776250,BOOT=0x595049,SOLE=0x8a6c52,STEEL=0x8f8f90,BRASS=0xa07c48,HAIR=0x5e554d,BE0=0x574f49,BE1=0x655c54,BE2=0x746b62;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,Z=G.sew(h),{bump,mul,mix,tube,box,lat,nz,cr}=Z,sk=G.FACES.zhuz.s.map(x=>x/255),PI2=PI/2,wy=.638*H,E=(x,y,z)=>[x*H,L.eye[1]+y*H,z*H],tab=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1];return lerp(a[1],b[1],clamp((y-a[0])/(b[0]-a[0])))};
  // ---- skin: face, the open neck, both arms
  const ln=h.hairline({K:[[-.2,-.056],[-.030,-.054],[-.022,-.050],[-.014,-.032],[-.008,.004],[-.004,.0115],[.002,.0105],[.006,-.020],[.0135,-.020],[.018,.012],[.021,.08],[.09,.08]]}),VT=[[.808,0],[.837,.022],[.8785,.043],[.95,.043]],V=v=>tab(VT,v.y/H)*H-Math.abs(v.x);
  Z.head(sk,{face:'zhuz',age:{bag:.34,fold:.30,mouth:0,hollow:.16,socket:.04},tint:h.shade(ln),keep:v=>v.r[0]*v.sd>.0418*H&&v.r[1]<L.eye[1]+.022*U?1:Math.min(.012*U-ln(v),v.r[1]-.822*H)});h.hands(sk,{L:'r',R:'g'});
  h.cut('rest',{keep:v=>v.arm>.45?v.s-.30:v.arm>.2?-1:v.z>.01?Math.max(Math.min(V(v)+.016,.87*H-v.y),v.y-.832*H):v.y-.832*H,off:v=>v.arm<.5?0:.0030*smooth(1.75,1.5,v.s)+.0165*bump(v.s,.60,.30)*(.72+.28*Math.sin(v.a))+.0130*bump(v.s,1.18,.26)*(.8+.2*Math.cos(v.a*2)),c:v=>v.y>.79*H&&v.arm<.3?Z.neck(sk,v):mul(sk,.96*(1-.10*bump(v.s,.98,.07))),mat:M.skin,ao:v=>.35+.65*v.ao});
  // ---- the outline of the shirt, its skirts and the leather apron
  const S=Z.shape([[.888,.040,.052,.020],[.872,.050,.056,.026],[.855,.068,.060,.037],[.83,.095,.070,.053],[.79,.108,.083,.072],[.757,.110,.092,.078],[.717,.106,.098,.073],[.672,.1035,.100,.058],[.652,.099,.100,.050],[.638,.0955,.098,.047]],{g:.007,disp:(a,y)=>.0045*bump(y,.668*H,.035)*Math.sin(a*8+1)});
  const leg=G.lapBone(Z.lap({all:1,top:.055})),lap=leg,fold=(a,t)=>Math.sin(a*9+Math.sin(a*3)*1.1)*.7+Math.sin(a*17+t*2)*.3,K=Z.shape([[.640,.095,.098,.047],[.58,.105,.100,.061],[.4925,.122,.103,.074],[.40,.134,.103,.078],[.300,.144,.103,.078]],{limb:'legs',g:.009,lo:.38,bone:leg,disp:(a,y)=>.0085*smooth(.62*H,.42*H,y)*fold(a,(wy-y)/.6)});
  const A0=Z.shape([[.790,.088,.0865,.05],[.717,.089,.106,.05],[.636,.095,.109,.05],[.537,.108,.111,.05],[.40,.118,.111,.05],[.232,.128,.111,.05]],{limb:null,bone:p=>p[1]>.67*H?S.bone(p):p[1]>.585*H?(w=>[B.hip,B.ch,w*smooth(.585,.67,p[1]/H)])((q=>q[0]===B.ch?1-q[2]:q[1]===B.ch?q[2]:1)(S.bone([p[0],.672*H,p[2]]))):lap(p),disp:(a,y)=>.0035*Math.sin(a*6+y*5)*smooth(.62*H,.35*H,y)}),AR=(a,y)=>Math.max(A0.R(a,y),(y>.645*H?S.R(a,y):K.R(a,y)+.003)+.0135+.003*smooth(.72*H,.77*H,y)),A=(a,y,e=0)=>{const r=AR(a,y)+e;return[Math.cos(a)*r,y,Math.sin(a)*r]};A.R=AR;A.cz=0;A.bone=A0.bone;A.ax=(x,y)=>{let lo=0,hi=PI;for(let i=0;i<14;i++){const m=(lo+hi)/2;A(m,y)[0]>x?lo=m:hi=m}return(lo+hi)/2};A.on=Q=>Q.map(([x,y,e])=>[A.ax(x*H,y*H),y*H,e||0]);
  A.n=(a,y)=>{const q=A(a+.03,y),r=A(a-.03,y),u=A(a,y+.01),d=A(a,y-.01),n=nz(cr([u[0]-d[0],u[1]-d[1],u[2]-d[2]],[q[0]-r[0],0,q[2]-r[2]]));return n[2]<0?n.map(x=>-x):n};
  // ---- shirt with short wide sleeves
  const sl=.455;h.cut('shell',{keep:v=>v.arm>.5?sl-v.s:Math.min(v.y-(wy-.012),v.z<0?.872*H-v.y:9,v.z>0&&v.arm<.15?-V(v)-.010:9),sub:1,where:v=>v.arm>.7&&v.s>.10&&v.s<.45,c:v=>mul(SHIRT,1),
    move:v=>{if(v.arm>.6)return null;const a=Math.atan2(v.z,v.x),r=hyp(v.x,v.z),k=(1-smooth(.05,.6,v.arm))*smooth(.862*H,.815*H,v.y),t=S.R(a,v.y)-r-.005;return[Math.cos(a)*t*k,0,Math.sin(a)*t*k]},
    off:v=>{if(v.arm<.5)return .005+.009*smooth(.1,.5,v.arm);return .021+.017*smooth(.0,.40,v.s)+.005*Math.sin(v.a*5+v.s*9)*smooth(.05,.3,v.s)}});
  for(const q of[3,6]){const y=c[3][1]-(c[3][1]-c[4][1])*sl,t=a=>.020*Math.cos(a-(q===3?.2:PI-.2))+.004;h.wrap(q,[[y+.040,.030],[y+.040,.041],[y+.026,.047],[y+.016,.041],[y+.008,.048],[y-.012,.047],[y-.018,.042],[y-.010,.026]].map(([p,e],j)=>[p,a=>e+.0022*Math.sin(a*5+j)]),{seg:16,dy:t,c:(u,v)=>mul(SHIRT,v<.1?.78:Math.abs(v-.43)<.05?.74:v>.9?.55:1.05)})}
  // ---- skirts of the shirt: a long piece before, one behind, slit at the sides, and a short one over each hip
  const sc=(u,v)=>mul(SHIRT,Z.low(lerp(wy,.31*H,v))*1.16),hem=(a,y)=>y*H+.004*Math.sin(a*7);
  Z.part(K,18,5,(u,v)=>{const a=lerp(-.02,PI+.02,u);return[a,lerp(wy,hem(a,.310),v)]},0,{flip:true,th:.004,cb:0x6e5c4a,c:sc});Z.part(K,18,5,(u,v)=>{const a=lerp(PI+.05,TAU-.05,u);return[a,lerp(wy,hem(a,.302),v)]},0,{flip:true,th:.004,cb:0x6e5c4a,c:sc});
  for(const q of[1,-1])Z.part(K,8,4,(u,v)=>{const a=lerp(-.95,.66+.05*v,u);return[q>0?a:PI-a,lerp(wy,hem(a,.470),v)]},.0065,{flip:q>0,th:.004,cb:0x6e5c4a,c:sc});
  // ---- wide collar, his left side over the right
  {const col=(q,F,cc=SHIRT2,w0=.0250,e0=.0110)=>{const b=[[-PI2,.8750],[-1.2,.8750],[-.62,.8755],[-.10,.875]].map(([a,y])=>[q>0?a:PI-a,y*H,0]);Z.tape(S,[...b,...S.on(F.map(([x,y,e])=>[q*x,y,e||0]))],w0,e0,{n:18,m:2,flip:q<0,c:(u,v)=>mul(cc,v<.1||v>.9?.70:1.02),th:.006})};
   for(const q of[-1,1])col(q,[[.0400,.8680],[.0235,.8380],[.0040,.8120]].map(([x,y])=>[x,y,q>0?.0005:0]),LINEN,.020,.0035);col(-1,[[.0485,.8650],[.0320,.8330],[.0120,.8010],[-.004,.780]].map(p=>[...p,.004]));col(1,[[.0485,.8650,.001],[.0320,.8330,.002],[.0110,.8010,.003],[-.010,.779,.002]])}
  // ---- belt, tied behind
  h.grid(30,3,(u,v)=>{const a=u*TAU,y=wy+(.5-v)*.042,p=S(a,Math.max(y,wy),v===0||v===1?.007:.013);p[1]=y;return p},{close:true,flip:true,c:BELT,mat:M.skin,bone:p=>[B.hip,B.ch,.12]});
  {const o=S(-PI2,wy,.016),b=[B.hip,B.ch,.1];h.grid(8,5,(u,v)=>{const a=u*TAU,e=(v-.5)*PI;return[o[0]+Math.sin(e)*.024,o[1]+Math.cos(a)*Math.cos(e)*.0215,o[2]+.002+Math.sin(a)*Math.cos(e)*.016]},{close:true,flip:true,c:(u,v)=>mul(STR,1.1-.35*Math.max(0,Math.sin(u*TAU*2+v*3))),mat:M.skin,bone:b});
   for(const g of[-1,1])Z.tape(K,[[-PI2+g*.03,wy-.004],[-PI2+g*.17,.605*H],[-PI2+g*.33,.560*H],[-PI2+g*.40,.523*H]],u=>.013+.012*u,g>0?.016:.013,{n:7,m:1,flip:true,c:STR,mat:M.skin,th:.005,bone:p=>[B.hip,B.ch,0]})}
  // ---- the apron: thick red leather, burnt and rubbed, a sewn edge all round
  {const xl=y=>-tab([[.2367,.116],[.40,.1065],[.537,.098],[.636,.0844],[.717,.0741],[.785,.0620]],y),xr=y=>tab([[.2367,.1155],[.40,.1045],[.537,.0945],[.636,.0805],[.717,.0700],[.785,.0585]],y),q=(u,v)=>{const y=lerp(.7845,.2365,v)-.0035*Math.pow(Math.abs(u*2-1),2)*(v<.5?1:-.6),a0=A.ax(xl(y)*H,y*H),a1=A.ax(xr(y)*H,y*H);return[lerp(a0,a1,u),y*H]},NU=16,NV=16,mu=(k,n,e)=>k<=1?k*e:k>=n-1?1-(n-k)*e:lerp(e,1-e,(k-1)/(n-2)),ns=(x,y)=>Math.sin(x*7.3+Math.sin(y*5.1+x*3)*1.7)*.5+Math.sin(y*11.7+Math.sin(x*9.7)*1.3)*.5;
   Z.part(A,NU,NV,(u,v)=>q(mu(Math.round(u*NU),NU,.026),mu(Math.round(v*NV),NV,.0105)),0,{flip:false,th:.007,cb:0x2b2420,mat:M.skin,c:(u,v)=>{const i=Math.round(u*NU),j=Math.round(v*NV),e=i===0||j===0||i===NU||j===NV,y=lerp(.78,.24,v)*H,n=ns(u,v*2.2);return e?mul(APR2,Z.low(y)):mul(mix(mul(APR,.84),mul(APR,1.24),.5+.5*n),Z.low(y)*(1-.10*bump(v,.27,.03)))}});
   // stitches
   for(const w of[.040,.960])for(let i=0;i<26;i++){const v=.02+i/26*.96,a=q(w,v),b=q(w,v+.016);const p=A(a[0],a[1],.0012),r=A(b[0],b[1],.0012);h.grid(1,1,(x,y)=>[lerp(p[0],r[0],y)+(x-.5)*.0032,lerp(p[1],r[1],y),lerp(p[2],r[2],y)],{flip:true,c:mul(0x9a6d50,Z.low(p[1])),mat:M.skin,bone:A.bone})}
   // pocket and three chisels
   const PK=(u,v)=>[A.ax(lerp(.0202,.0775,1-u)*H,lerp(.5732,.5194,v)*H),lerp(.5732,.5194,v)*H];Z.part(A,5,4,PK,(a,y,u,v)=>.007+.006*Math.sin(u*PI)*Math.sin(clamp(v*1.1)*PI*.5+.3),{flip:true,th:.004,mat:M.skin,c:(u,v)=>v<.05?mul(APR2,.8):u<.05||u>.95||v>.95?mul(APR2,.72):mul(APR2,1.05)});
   for(const[x,y,w,g]of[[.0337,.6105,.0205,0],[.0503,.5993,.0170,.02],[.0660,.5993,.0170,.05]]){const a=A.ax(x*H,.590*H),o=A(a,.560*H,.009),t=A(a,y*H,.007),n=A.n(a,.59*H),X=nz([n[2],0,-n[0]]),D=t.map((v,i)=>v-o[i]),w0=(k)=>k<.55?.0062:lerp(.0050,w*.52,smooth(.55,.80,k)),d0=k=>k<.55?.0062:lerp(.0055,.0018,smooth(.55,1,k));
    h.grid(6,5,(u,v)=>{const q=u*TAU+PI/6,k=[0,.52,.60,.80,.97,1][Math.round(v*5)],m=k===1?.0:1;return[0,1,2].map(i=>o[i]+D[i]*Math.min(k,.985+.015*k)+X[i]*Math.cos(q)*w0(k)*(m||.9)+n[i]*Math.sin(q)*d0(k)*(m||.4))},{close:true,flip:false,c:(u,v)=>mul(STEEL,v>.75?1.12:.86),mat:M.metal,bone:A.bone})}}
  // ---- straps of the apron, over the shoulders and crossed on the back; the left one buckles in front
  for(const q of[-1,1]){const cc=q<0?STR2:STR,o={mat:M.skin,c:cc,th:.005};
    Z.tape(S,S.on([[q*.0475,.779],[q*.0530,.797],[q*.0600,.815],[q*.0645,.832],[q*.0660,.846]]),.0145,.0200,{n:9,m:1,flip:q<0,...o});Z.over(q*.0695*H,.93,PI-.74,.0145,u=>.0175+.0095*smooth(.30,0,u)+.005*smooth(.75,1,u),{...o,c:u=>u>.55?STR:cc,n:14,bone:B.ch,dx:u=>-q*H*(.0010*Math.pow(Math.max(0,1-u/.42),1.4)+.0050*Math.pow(Math.max(0,(u-.58)/.42),1.4))});
    Z.tape(S,S.on([[q*.0585,.840,0,1],[q*.0465,.812,0,1],[q*.014,.768,0,1],[-q*.028,.704,0,1],[-q*.0600,.650,0,1]]),.0145,q>0?.015:.011,{n:14,m:1,flip:q>0,...o,c:STR})}
  {const Q=A.on([[.0420,.7880],[.0330,.7720],[.0200,.7540],[.0068,.7400]]),T=u=>.0152*(u>.97?.55:1);Z.tape(A,Q,T,.0075,{n:9,m:1,flip:true,th:.005,mat:M.skin,c:STR2});
   const a=A.ax(.0405*H,.783*H),y=.783*H,n=A.n(a,y),o=A(a,y,.0155),Y=nz([.50,.86,0].map((v,i)=>v-n[i]*(n[0]*.50+n[1]*.86))),X=cr(Y,n),at=(x,yy)=>[0,1,2].map(i=>o[i]+X[i]*x+Y[i]*yy);h.grid(16,6,(u,v)=>{const p=u*TAU,q=v*TAU,r=.0205+.0036*Math.cos(q),e=.0036*Math.sin(q);return[0,1,2].map(i=>o[i]+(X[i]*Math.cos(p)+Y[i]*Math.sin(p))*r+n[i]*e)},{close:true,flip:false,c:BRASS,mat:M.metal,bone:S.bone});
   // the strap goes through the ring and back, tied down with a thong
   for(const k of[-.030,-.037])box(at(0,k),X,Y,n,.034,.0036,.0050,APR2,M.skin,S.bone)}
  // ---- guards of thick leather on the forearms
  for(const q of[3,6]){const o=q===3?0:PI;h.wrap(q,[[.612*H,.008],[.614*H,.0195],[.606*H,.0215],[.601*H,.0170],[.575*H,.0145],[.548*H,.0125],[.531*H,.0125],[.527*H,.0150],[.521*H,.0140],[.522*H,.006]],{seg:14,mat:M.skin,dy:a=>.006*Math.cos(a-o),c:(u,v)=>mul(GUARD,v<.05||v>.95?.5:v<.3||v>.72?.82:1)});
    for(const y of[.588,.548])h.wrap(q,[[(y+.0022)*H,.015],[(y+.0016)*H,.0215],[(y-.0016)*H,.0215],[(y-.0022)*H,.015]],{seg:14,mat:M.skin,dy:a=>.006*Math.cos(a-o)+.004*Math.sin(a*2+y*40),c:STR2});
    {const a=q===3?.75:PI-.75,W=h.wt(q,{});for(const y of[.588,.548]){const p=h.P(q,y*H,a,.0225);h.sph3?0:lat(p,[Math.cos(a),0,Math.sin(a)],[[.0072,-.003],[.0080,.001],[.0045,.0050],[.0005,.0058]],7,STR2,M.skin,W);for(const g of[-1,1])h.lock([p,h.P(q,(y-.012)*H,a+g*.10,.0225),h.P(q,(y-.026)*H,a+g*.16,.0205)],()=>.0032,{c:STR2,mat:M.skin,uv:null,d:.5,m:3,n:3,bone:W})}}}
  // ---- loose trousers gathered above tall boots
  for(const q of[9,12]){const o=q===9?0:PI;h.wrap(q,[[.495,.001],[.45,.002],[.40,.002],[.36,.004],[.318,.018],[.262,.034],[.235,.038],[.214,.036],[.200,.030],[.190,.025],[.182,.022],[.176,.018],[.170,.008]].map(([y,e],j)=>[y*H,a=>e+.0065*Math.sin(a*4+j*2.1+o)*smooth(2,5,j)+.003*Math.sin(a*9+j*1.3)*smooth(1,4,j)]),{seg:16,c:(u,v)=>mul(TROU,Z.low(lerp(.42,.166,v)*H)*(1-.14*Math.max(0,Math.sin(v*31+Math.sin(u*TAU*2+o)*1.6))))})}
  const fx=c[11][2];h.cut('shell',{keep:v=>v.arm>.4?-1:.170*H-v.y,sub:0,mat:M.skin,c:v=>mul(BOOT,Z.low(v.y)*(1-.30*smooth(.55,1,Math.sin(v.a*2+v.y/H*150))*bump(v.y/H,.095,.045))),off:v=>{const y=v.y/H;return smooth(-.9,-.2,v.ny)*(lerp(.013,.0125,smooth(.03,.085,y))+.005*smooth(.10,.175,y)+.005*Math.sin(v.a*2+y*150)*bump(y,.095,.035)+.004*smooth(fx+.06,fx+.14,v.z))}});
  for(const q of[9,12])h.wrap(q,[[.166*H,.016],[.170*H,.0215],[.176*H,.0225],[.1775*H,.0190],[.174*H,.010]],{seg:14,mat:M.skin,c:(u,v)=>mul(BOOT,v>.8?.5:.8)});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.024-v.y,.4-v.ny),mat:M.skin,c:mul(SOLE,1.35),off:v=>.0175*smooth(-.9,-.2,v.ny)});
  // ---- hair below the cloth
  Z.hood(ln,{to:[0,L.eye[1]+.06*H,-.004*H],c:HAIR,t0:1.0,nu:42,nv:4,n:31,off:(d,p,v)=>(.0075+.004*smooth(.02,-.02,p[2]/H))*smooth(.2,.55,v)+.001,rough:.0022,edge:.4,soft:1});
  const ST=(Q,w,cc,o)=>h.lock(Q.map(p=>E(...p)),t=>w*H*(.55+.45*smooth(0,.3,t))*Math.pow(Math.max(0,1-t),.55)+.0002,{c:cc,d:.24,up:(v,p)=>nz([p[0],0,p[2]-.012*H]),n:5,m:3,...o});
  for(let i=0;i<23;i++){const x=(i-11)*.0036,a=Math.abs(x),z=-.0335+.030*Math.pow(a/.040,2.2),k=hash2(i,5)-.5,j=.006*hash2(i,8);ST([[x,-.012-a*.1,z-.003],[x*1.03+k*.002,-.034,z-.0055],[x*.99+k*.005,-.051-j+a*.18,z+.0005]],.0043,i%3?HAIR:0x776c62,{})}
  // ---- the beard: a mass that follows the jaw, and on it row over row of short curled locks
  const C=E(0,-.050,.030),top=p=>{const a=Math.abs(p);return tab([[0,-.0500],[.30,-.0475],[.55,-.0360],[.90,-.0265],[1.20,-.0165],[1.42,-.0070],[1.57,-.0030],[1.95,-.0360]],a)},bot=p=>tab([[0,-.0935],[.5,-.0920],[1.0,-.0840],[1.5,-.0670],[1.95,-.0500]],Math.abs(p));
  const RB=p=>{const x=Math.sin(p),z=Math.cos(p),A1=.0478,B1=z>0?.0520:.030;return Math.pow(Math.pow(Math.abs(x)/A1,2.4)+Math.pow(Math.abs(z)/B1,2.4),-1/2.4)},BS=(p,v,e=0)=>{const y0=top(p),y1=bot(p),y=lerp(y0,y1,v),r=RB(p),k=v<.35?lerp(.74,1.0,Math.sin(v/.35*PI2)):lerp(1,.32,Math.pow((v-.35)/.65,3.0)),R=r*k+e;return[Math.sin(p)*R*H,L.eye[1]+y*H,C[2]+Math.cos(p)*R*H]};
  h.grid(64,11,(u,v,i,j)=>BS((u*2-1)*1.69,v,j===0?-.0030:.0016*Math.sin(u*157+Math.sin(v*11+u*23)*1.3)*smooth(0,.24,v)),{flip:false,c:(u,v)=>{const g=hash2(Math.round(u*64),3),cc=mix(BE0,BE2,.12+.76*g);return mix(mul(sk,.80),mul(cc,1.02-.16*v),smooth(.01,.23,v))},mat:M.skin,bone:B.hd,ao:(u,v)=>.72+.28*smooth(0,.25,v)});
  // Short overlapping strands round the chin. A lighter row runs up each cheek.
  for(const [v0,n,l,k]of[[.54,66,.55,0],[.12,57,.55,1]])for(let i=0;i<n;i++){
    const p=((i+.5+.4*(hash2(i,k+20)-.5))/n*2-1)*1.62,r=hash2(i,k*7+3)-.5,g=hash2(i,k*5+11),c=mix(BE1,g>.5?BE2:BE0,Math.abs(g-.5)*1.8);
    h.grid(2,4,(u,t)=>{
      const y=Math.min(1.035,v0+l*t*(.8+.28*g)+.085*r),a=p+.028*(u*2-1)*Math.sin(.32+t*2.78)+r*.22*t;
      return BS(a,y,.0010+.0008*Math.sin(t*PI)*(u===.5?1:.24))
    },{flip:false,c:(u,v)=>mul(c,.93+.09*v),mat:M.skin})
  }
  // Lay the moustache into the skin above the lip, leaving the middle open.
  for(const q of[-1,1])for(let i=0;i<17;i++){
    const t=i/16,r=hash2(i,q),x=.001+t*.010,y=-.0285+.0012*r,c=mix(BE0,BE2,r);
    h.stroke([0,.25,.5,.75,1].map(u=>[q*(x+(.007+.011*t)*Math.sin(u*PI*.53))*H,L.eye[1]+(y-(.008+.008*t)*Math.pow(u,1.4))*H]),u=>(.0011+.00065*r)*H*Math.sin(.24+2.84*u),c,.0013*H,M.skin)
  }
  // ---- the cloth round his head: two turns and the crown, knotted behind his left ear
  {const cz=.0125,yb=a=>.0110+.0140*Math.sin(a),PR=[[.90,-.0010],[1.00,-.0015],[1.040,.0055],[1.035,.0125],[1.000,.0175],[1.020,.0195],[1.030,.0265],[1.005,.0335],[.980,.0365],[.965,.0400],[.880,.0510],[.700,.0610],[.420,.0670],[.0001,.0690]],FO=(a,r,y)=>[Math.cos(a)*.0525*r*H,L.eye[1]+y*H,(cz+Math.sin(a)*(Math.sin(a)>0?.0650:.0620)*r)*H];
   h.grid(25,13,(u,v,i,j)=>{const a=u*TAU,[r,d]=PR[j],k=smooth(.030,.069,d),w=j>3&&j<10?.0035*Math.sin(a*1+2.2)+.0018*Math.sin(a*2+.5):0,y=lerp(yb(a),.0100,k)+d+w*(1-k);return FO(a,r*(1+.012*Math.sin(a*7+j*1.9)*(j>1&&j<12?1:0)+.010*Math.sin(a*13+j*2.7)*(j>1&&j<12?1:0)),y)},{close:true,flip:false,c:(u,v)=>{const j=Math.round(v*13);return mul(CLOTH,j===4||j===8?.74:j===0?.6:1-.05*Math.sin(u*TAU*7+j*1.9))},bone:B.hd});
   const k=E(.0325,.0075,-.0475),N=nz([.45,0,-1]),X=nz([1,0,.45]);h.grid(9,6,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,r=1+.10*Math.sin(a*2+v*6);return[0,1,2].map(i=>k[i]+N[i]*Math.sin(a)*Math.cos(e)*.0095*H*r+[0,1,0][i]*Math.sin(e)*.0130*H+X[i]*Math.cos(a)*Math.cos(e)*.0110*H*r)},{close:true,flip:false,c:(u,v)=>mul(CLOTH,.95-.16*Math.max(0,Math.sin(u*TAU*2+v*7))),bone:B.hd});
   for(const[Q,w,t]of[[[[.034,.0040,-.0520],[.043,-.0160,-.0600],[.053,-.0420,-.0650],[.060,-.0700,-.0640]],.0095,1],[[.030,.0040,-.0540],[.034,-.0180,-.0660],[.039,-.0400,-.0750],[.043,-.0600,-.0800]].length?[[[.030,.0040,-.0540],[.034,-.0180,-.0660],[.039,-.0400,-.0750],[.043,-.0600,-.0800]],.0085,0]:0])h.lock(Q.map(p=>E(...p)),u=>w*H*(.45+.55*smooth(0,.6,u))*(u>.98?.75:1),{c:(u,v)=>mul(CLOTH,.98-.12*Math.abs(Math.sin(u*TAU*1.5))),mat:M.cloth,uv:null,d:.16,up:t?[.35,.1,-1]:[1,.1,-.35],n:7,m:6})}
};
// both knees at one height, so that the apron lies level, and the hand rests on it instead of in it
{const fit=q=>{q.fw=.06;if(q.lh&&q.lh[1]<-.4)q.lh=[.14,-.29,.42];if(q.w&&q.w[1]<-.24)q.w=[q.w[0],-.255,Math.max(.46,q.w[2]+.05)]};fit(G.IDLE.palmbell);G.mend('zh',fit)}
f.idle=G.calm(G.IDLE.palmbell,{fw:-.25,y:.028,p:{sz:0,c:[.03,0,0],hd:[.03,0,0],hr:[0,0,0],w:[-.13,-.30,.30],lh:[.13,-.42,.14]}});
}
