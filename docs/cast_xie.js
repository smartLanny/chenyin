// 悬棺匠·楔, who hung up everybody else. A long lean carpenter with his sleeves roped back, the pegs he has left in a fan behind him,
// and the cloth that is laid over the faces of the dead already on his own: there is nobody left to do it for him. The helpers of G.sew are in cast_shang.js
'use strict';
{
const{B,M,W}=G.parts,MO=G.MONSTERS,H=1.86,PI2=PI/2,f=MO.xie;f.dim=G.bodyDim('zhuz',H,{shw:.128*H});f.cape=[];f.peel=0;f.rig=()=>LAP;
/* he stands with his feet far apart, and the skirts have to go with them */const LAP=class extends G.lapRig(B.tL,.05){extra(r,dt){const c=r.cur,k=c.kk;c.kk=Math.max(k||0,.5*smooth(.1,.6,Math.abs(c.fw||0)));super.extra(r,dt);c.kk=k}};
const INDI=0x4a5560,INDI2=0x39424c,HEMP=0xb9ad94,HEMP2=0x9b8f76,CLOTH=0xd8d1c0,LEATH=0x5d4736,LEATH2=0x41322a,ROPE=0xab9871,ROPE2=0x6f5d41,TROU=0x4d4a48,SHOE=0x3f3834,SOLE=0x8f7a5c,WOOD=0xa07f58,WOOD2=0x876846,DARK=0x4f3b2c,HAIR=0x8d857a,HAIR2=0x6d665d,IRON=0x59606a,INK=0x2a2220;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,Z=G.sew(h),{bump,mul,mix,tube,box,lat,nz,cr}=Z,sk=G.FACES.zhuz.s.map((x,i)=>x/255*[.80,.86,.94][i]),wy=.638*H,E=(x,y,z)=>[x*H,L.eye[1]+y*H,z*H],tab=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1];return lerp(a[1],b[1],clamp((y-a[0])/(b[0]-a[0])))};
  // ---- skin: what the cloth leaves of the head, the neck, two arms that have swung a mallet all their life
  const ln=h.hairline({up:.012,peak:.004}),VT=[[.800,0],[.837,.022],[.8785,.043],[.95,.043]],V=v=>tab(VT,v.y/H)*H-Math.abs(v.x);
  Z.head(sk,{face:'zhuz',age:{bag:.34,fold:.30,mouth:.2,hollow:.5,socket:.2},tint:h.shade(ln),keep:v=>v.r[0]*v.sd>.0418*H&&v.r[1]<L.eye[1]+.022*U?1:Math.min(.012*U-ln(v),v.r[1]-.822*H)});h.hands(sk,{L:'r',R:'g'});
  h.cut('rest',{keep:v=>v.arm>.45?v.s-.26:v.arm>.2?-1:v.z>.01?Math.max(Math.min(V(v)+.016,.87*H-v.y),v.y-.832*H):v.y-.832*H,off:v=>{if(v.arm<.5)return 0;const o=Math.cos(v.a),q=Math.sin(v.a);return .0125*bump(v.s,.62,.24)*Math.max(.2,q)+.0110*bump(v.s,.52,.26)*Math.max(.2,-q)+.0140*bump(v.s,1.22,.22)*(.55+.45*o)-.0040*bump(v.s,1.72,.16)},c:v=>{if(v.y>.79*H&&v.arm<.3)return Z.neck(sk,v);const q=Math.sin(v.a);return mul(sk,.97-.16*bump(v.s,.98,.06)-.14*Math.pow(Math.max(0,1-Math.abs(q-.1)*3),2)*smooth(.3,.5,v.s)*smooth(.95,.8,v.s)-.10*bump(v.s,1.55,.2)*smooth(.2,.8,q))},mat:M.skin,ao:v=>.35+.65*v.ao});
  // ---- the jacket: indigo hemp, washed until it is nearly grey, crossed over white
  const S=Z.shape([[.888,.040,.052,.020],[.872,.050,.056,.026],[.855,.070,.060,.037],[.83,.100,.069,.053],[.79,.113,.082,.072],[.757,.114,.089,.078],[.717,.106,.092,.072],[.672,.0975,.090,.055],[.652,.0925,.089,.047],[.638,.0895,.088,.044]],{g:.007,disp:(a,y)=>.0055*bump(y,.670*H,.04)*Math.sin(a*8+1)});
  const leg=G.lapBone(Z.lap({all:1,top:.055})),fold=(a,t)=>Math.sin(a*9+Math.sin(a*3)*1.1)*.7+Math.sin(a*17+t*2)*.3,K=Z.shape([[.640,.0895,.088,.043],[.58,.100,.096,.058],[.4925,.118,.103,.074],[.40,.132,.108,.082],[.300,.145,.112,.088]],{limb:'legs',g:.009,lo:.38,bone:leg,disp:(a,y)=>.0110*smooth(.62*H,.40*H,y)*fold(a,(wy-y)/.6)});
  const sl=.36;h.cut('shell',{keep:v=>v.arm>.5?sl-v.s:Math.min(v.y-(wy-.012),v.z<0?.872*H-v.y:9,v.z>0&&v.arm<.15?-V(v)-.010:9),sub:1,where:v=>v.arm>.6&&v.s>-.1&&v.s<.38,c:v=>mul(INDI,v.arm>.5?1-.16*Math.max(0,Math.sin(v.s*34+Math.sin(v.a*2)*1.5)):1),
    move:v=>{if(v.arm>.6)return null;const a=Math.atan2(v.z,v.x),r=hyp(v.x,v.z),k=(1-smooth(.05,.6,v.arm))*smooth(.862*H,.815*H,v.y),t=S.R(a,v.y)-r-.005;return[Math.cos(a)*t*k,0,Math.sin(a)*t*k]},
    off:v=>v.arm<.5?.005+.012*smooth(.1,.5,v.arm):.024+.012*smooth(.0,.30,v.s)+.009*Math.sin(v.s*34+Math.sin(v.a*2)*1.5)*smooth(.0,.12,v.s)});
  // the sleeves, pushed up in a thick roll and tied there
  for(const q of[3,6]){const y=c[3][1]-(c[3][1]-c[4][1])*sl,o=q===3?0:PI,dy=a=>.030*Math.cos(a-o);h.wrap(q,[[y+.050,.020],[y+.048,.046],[y+.030,.060],[y+.012,.052],[y+.004,.046],[y-.008,.057],[y-.026,.050],[y-.034,.034],[y-.026,.018]].map(([p,e],j)=>[p,a=>e+.0050*Math.sin(a*6+j*1.7)]),{seg:18,dy,c:(u,v)=>mul(INDI,v<.1?.7:v>.9?.5:1.04-.20*Math.max(0,Math.sin(u*TAU*6+v*11)))});
    h.wrap(q,[[y+.016,.044],[y+.014,.060],[y+.004,.063],[y-.006,.060],[y-.008,.044]],{seg:18,dy,c:(u,v)=>mul(ROPE,.78+.34*(.5+.5*Math.sin(u*TAU*15+v*5)))})}
  // ---- skirts of the jacket to the shin, torn at the hem, and what is left of a white one under it
  const hem=(a,y)=>y*H+.012*H*Math.sin(a*7+1)*Math.sin(a*3)+.006*H*Math.sin(a*23),sc=(cc,y1)=>(u,v)=>mul(cc,Z.low(lerp(wy,y1*H,v))*(1.10-.10*Math.max(0,Math.sin(u*41+v*2))));
  Z.part(K,20,6,(u,v)=>{const a=lerp(PI+.12,TAU-.12,u);return[a,lerp(wy,hem(a,.285),v)]},-.004,{flip:true,th:.004,cb:0x7a705e,c:sc(HEMP2,.29)});
  Z.part(K,18,6,(u,v)=>{const a=lerp(PI+.02,TAU-.02,u);return[a,lerp(wy,hem(a+2,.345),v)]},.004,{flip:true,th:.004,cb:INDI2,c:sc(INDI,.34)});
  for(const q of[1,-1])Z.part(K,12,6,(u,v)=>{const a=lerp(-.30,PI2-.10-.10*v,u);return[q>0?a:PI-a,lerp(wy,hem(a+q,.330+.03*(q>0?1:0)),v)]},.0035,{flip:q>0,th:.004,cb:INDI2,c:sc(INDI,.33)});
  // ---- the apron: thick, short, cut by every slip of every chisel
  {const w=y=>tab([[.36,.082],[.50,.078],[.637,.066]],y/H),ay=(u,v)=>{const y=lerp(wy+.004,(.372+.010*Math.sin(u*5+1))*H,v);return[K.ax((.5-u)*2*w(y)*H,y),y]};Z.part(K,12,8,ay,(a,y,u,v)=>.0125+.004*v,{flip:true,th:.007,mat:M.skin,cb:LEATH2,c:(u,v)=>{const e=u<.02||u>.98||v>.98;return e?mul(LEATH2,Z.low(.5*H)):mul(mix(LEATH2,LEATH,.55+.45*Math.sin(u*9+Math.sin(v*11)*2)*Math.sin(v*13+u*4)),Z.low(lerp(wy,.37*H,v))*1.12)}});
   Z.part(K,6,3,(u,v)=>{const y=lerp(.552,.486,v)*H;return[K.ax((.5-u)*.092*H,y),y]},(a,y,u,v)=>.0200+.008*Math.sin(u*PI)*(1-v*.5),{flip:true,th:.004,mat:M.skin,c:(u,v)=>v<.05||v>.95||u<.05||u>.95?mul(LEATH2,.8):mul(LEATH2,1.18)});
   for(const[x,y0,cc,r]of[[-.030,.618,WOOD,.0062],[-.012,.606,IRON,.0040],[.008,.622,WOOD2,.0066],[.028,.600,IRON,.0044]]){const a=K(K.ax(x*H,.52*H),.52*H,.018),b=K(K.ax(x*1.15*H,y0*H),y0*H,.018+.012);tube([a,b],r*H,cc,cc===IRON?M.metal:M.skin,K.bone,{m:5,n:2})}}
  // a rule of white hemp down his left leg: he is in mourning, and does not say for whom
  Z.tape(K,[[.95,wy],[.98,.56*H],[1.02,.46*H],[1.00,.34*H]],u=>.016+.008*u,.012,{n:9,m:2,flip:true,c:(u,v)=>mul(HEMP,Z.low(lerp(wy,.34*H,u))*(1.05-.12*Math.abs(Math.sin(u*9+v*2))))});
  // ---- collars
  {const col=(q,F,cc,w0,e0)=>{const b=[[-PI2,.8750],[-1.2,.8750],[-.62,.8755],[-.10,.875]].map(([a,y])=>[q>0?a:PI-a,y*H,0]);Z.tape(S,[...b,...S.on(F.map(([x,y,e])=>[q*x,y,e||0]))],w0,e0,{n:18,m:2,flip:q<0,c:(u,v)=>mul(cc,v<.1||v>.9?.72:1.02),th:.006})};
   for(const q of[-1,1])col(q,[[.0400,.8680],[.0235,.8380],[.0040,.8060]].map(([x,y])=>[x,y,q>0?.0005:0]),HEMP,.020,.0035);col(-1,[[.0485,.8650],[.0320,.8330],[.0120,.7950],[-.012,.760]].map(p=>[...p,.004]),INDI2,.021,.013);col(1,[[.0485,.8650,.001],[.0320,.8330,.002],[.0110,.7950,.003],[-.030,.730,.003],[-.060,.672,.002]],INDI2,.021,.013)}
  // ---- rope. it goes round the waist four times and crosses the breast, and a coil of it hangs on the left shoulder: he has let himself down on it ten thousand times
  const TW=k=>(u,v)=>mix(ROPE2,ROPE,.35+.65*(.5+.5*Math.sin(u*TAU+v*k))),strand=k=>(u,t)=>1+.12*Math.sin(u*TAU+t*k),rope=(R,r,k,bone,n)=>h.lock(R,()=>r,{c:TW(k),mat:M.cloth,uv:null,d:1,m:5,n:n||R.length*2,bone,f:strand(k),up:[0,1,.1]});
  for(let j=0;j<4;j++){const R=[];for(let i=0;i<=26;i++){const a=PI2+i/26*TAU,y=wy+(.021-j*.0125)*H+.002*H*Math.sin(a*2+j*2);R.push(S(a,Math.max(y,wy-.012*H),[.010,.013,.013,.012][j]+.002));R[i][1]=y}rope(R,.0078*H,150,p=>[B.hip,B.ch,.3],44)}
  {const kn=S(PI2-.42,wy,.030),b=[B.hip,B.ch,.2];h.grid(9,5,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,k=.019*H*(1+.16*Math.sin(a*2+v*5));return[kn[0]+Math.cos(a)*Math.cos(e)*k,kn[1]+Math.sin(e)*k,kn[2]+Math.sin(a)*Math.cos(e)*k*.8]},{close:true,flip:false,c:(u,v)=>mul(ROPE,.86+.26*Math.sin(u*TAU*2+v*7)),bone:b});
   for(const[dx,y1]of[[.012,.43],[-.004,.37]]){const R=[kn];for(let i=1;i<=5;i++){const y=lerp(wy,y1*H,i/5);R.push(K(K.ax(kn[0]+dx*H*i*.6,y),y,.026))}rope(R,.0070*H,46,leg,12)}}
  for(const q of[-1,1]){const F=S.on([[q*.066,.846],[q*.050,.812],[q*.010,.762],[-q*.034,.706],[-q*.070,.656]]).map(([a,y,e])=>S(a,y,.021+(q>0?.007:0))),D=S.on([[q*.066,.842,0,1],[q*.046,.806,0,1],[q*.004,.752,0,1],[-q*.040,.700,0,1],[-q*.072,.652,0,1]]).map(([a,y,e])=>S(a,y,.017+(q>0?.006:0)));rope(F,.0088*H,62,S.bone,18);rope(D,.0088*H,62,S.bone,18);Z.over(q*.069*H,.62,PI-.66,.0086*H,.024,{c:(u,v)=>mix(ROPE2,ROPE,.35+.65*(.5+.5*Math.sin(u*40+v*3))),th:.010,n:14})}
  // the coil: eight turns, thrown over the left shoulder, hanging to the hip
  for(let j=0;j<7;j++){const R=[],k=(j-3)*.0105,q=hash2(j,3)-.5;for(let i=0;i<=22;i++){const t=i/22*TAU,co=Math.cos(t),si=Math.sin(t),y=(.752+.108*co+.006*q)*H,x=(.128+k*.9+.012*Math.max(0,-co)+.006*Math.sin(t*2+j))*H,z=(.004+si*(.082-.018*co)+.010*q)*H;R.push([x,y,z])}rope(R,.0072*H,96,p=>[B.ch,B.uL,.32*smooth(.72,.86,p[1]/H)],30)}
  tube([[.100*H,.690*H,.060*H],[.128*H,.684*H,.078*H],[.160*H,.690*H,.058*H]],.0090*H,HEMP,M.cloth,B.ch,{m:5,n:6});tube([[.100*H,.690*H,-.058*H],[.128*H,.684*H,-.074*H],[.160*H,.690*H,-.056*H]],.0090*H,HEMP,M.cloth,B.ch,{m:5,n:6});
  // ---- on his back a yoke of two boards, and in it the pegs he has left, spread like the ribs of a fan. one peg hangs one coffin
  {const O=[0,.742*H,-.106*H],b=B.ch,X=[1,0,0],N=nz([0,.10,-1]),Y=cr(N,X).map(v=>-v),R=RNG(41);
   for(const[y,w]of[[.800,.172],[.690,.128]])box([0,y*H,-.092*H],X,[0,1,0],[0,0,1],w*H,.026*H,.014*H,DARK,M.skin,b);
   const n=9;for(let i=0;i<n;i++){const t=(i/(n-1)-.5)*2.36,g=[Math.sin(t),Math.cos(t)*.985,-.17*Math.cos(t)],Yd=nz(g),Xd=nz(cr(Yd,N)),l=(.330+.045*R()-.040*Math.abs(t))*H,z0=(i%2)*-.0125*H,o=[0,1,2].map(k=>O[k]+Yd[k]*(.050*H+l/2)+N[k]*-z0),Wd=cr(Xd,Yd),cc=mul(i%3===1?WOOD2:WOOD,.86+.26*R());
     box(o,Xd,Yd,Wd,.036*H,l,.0150*H,cc,M.skin,b,1.0);/* the thick end is battered, and split */const e=[0,1,2].map(k=>o[k]+Yd[k]*l*.5);box(e,Xd,Yd,Wd,.041*H,.014*H,.0190*H,mul(cc,.72),M.skin,b);
     // on some of them there is a name, for a box that was never made
     if(i%4===1||i===4){const q=[0,1,2].map(k=>e[k]-Yd[k]*.040*H+N[k]*.012*H),w=.0155*H,d=.118*H;h.grid(2,5,(u,v)=>[q[0]+(u-.5)*w*2+.010*H*Math.sin(v*3+i),q[1]-v*d,q[2]-.012*H*Math.sin(v*2.4+i)*v],{flip:true,th:.002,c:(u,v)=>mul(CLOTH,.96-.10*v),cb:mul(CLOTH,.7),bone:b});h.grid(1,3,(u,v)=>[q[0]+(u-.5)*w*.62+.010*H*Math.sin((.15+v*.62)*3+i),q[1]-(.15+v*.62)*d,q[2]-.012*H*Math.sin((.15+v*.62)*2.4+i)*(.15+v*.62)-.0032],{flip:true,c:INK,bone:b,hole:(u,v)=>v>.33&&v<.42})}}
   for(let j=0;j<3;j++){const R2=[];for(let i=0;i<=10;i++){const a=i/10*TAU;R2.push([Math.cos(a)*(.046+.002*j)*H,O[1]+(.004+j*.0125)*H+Math.sin(a)*.004*H,O[2]+Math.sin(a)*.026*H])}rope(R2,.0070*H,40,b,14)}}
  // ---- forearms bound in hemp, against the splinters
  for(const q of[3,6]){const o=q===3?0:PI;h.wrap(q,[[.600*H,.004],[.600*H,.0120],[.588*H,.0150],[.576*H,.0110],[.564*H,.0140],[.552*H,.0105],[.540*H,.0130],[.528*H,.0110],[.522*H,.0040]],{seg:14,dy:a=>.010*Math.cos(a-o),c:(u,v)=>mul(HEMP,v<.04||v>.96?.55:1.0-.22*Math.pow(.5+.5*Math.cos(v*TAU*3.8+u*TAU),2))})}
  // ---- trousers, bound from the knee down
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-.270*H,.535*H-v.y),mat:M.cloth,c:v=>mul(TROU,Z.low(v.y)),off:v=>.004+.012*smooth(.48*H,.33*H,v.y)});
  for(const q of[9,12]){const T=[];for(let i=0;i<=14;i++){const t=i/14;T.push([lerp(.300,.075,t)*H,lerp(.030,.011,Math.sqrt(t))+(i%2?.0045:0)])}h.wrap(q,T,{seg:14,dy:a=>.012*Math.sin(a+(q===9?0:PI)),c:(u,v)=>mul(HEMP2,Z.low(lerp(.30,.07,v)*H)*(1.04-.26*Math.pow(.5+.5*Math.cos(v*TAU*7+u*TAU),3)))})}
  h.cut('shell',{keep:v=>v.arm>.4?-1:.088*H-v.y,mat:M.skin,c:v=>mul(SHOE,Z.low(v.y)*1.1),off:v=>.011*smooth(-.9,-.2,v.ny)});h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.022-v.y,.4-v.ny),mat:M.skin,c:mul(SOLE,1.3),off:v=>.0160*smooth(-.9,-.2,v.ny)});
  // ---- grey hair, pulled up and nailed there with a peg
  Z.hood(ln,{to:[0,L.eye[1]+.092*H,-.020*H],c:HAIR,t0:.30,nu:40,nv:6,n:27,off:.0095,rough:.0026,edge:.4});
  Z.knot(E(0,.080,-.022),.0225*H,HAIR,{sy:1.0});tube([E(-.062,.090,-.020),E(.056,.078,-.024)],t=>(.0070-.0035*t)*H,WOOD,M.skin,B.hd,{m:4,n:2});
  // a thin beard comes out under the cloth
  for(let i=0;i<13;i++){const u=i/6-1,j=hash2(i,4),x=u*.026,l=.060+.030*(1-Math.abs(u))+.018*j;h.lock([E(x*.9,-.052,.050-.020*u*u),E(x*1.05,-.052-l*.4,.056-.016*u*u),E(x*.9+.004*(j-.5),-.052-l,.046-.010*u*u)],t=>.0070*H*Math.pow(Math.max(0,1-t),.6)*(.6+.4*smooth(0,.3,t)),{c:i%2?HAIR:HAIR2,d:.4,up:[0,.2,1],m:4,n:5})}
  // ---- the cloth over his face, tied on round the brow
  {const cz=.010,FO=(a,r,y)=>[Math.cos(a)*.0515*r*H,L.eye[1]+y*H,(cz+Math.sin(a)*(Math.sin(a)>0?.0660:.0660)*r)*H];h.grid(28,4,(u,v,i,j)=>{const a=u*TAU;return FO(a,[1.02,1.07,1.075,1.06,1.0][j]+.008*Math.sin(a*9+j),.030+.008*Math.sin(a)+[.018,.014,.004,-.006,-.009][j])},{close:true,flip:false,c:(u,v)=>mul(HEMP,1-.16*Math.max(0,Math.sin(u*TAU*8+v*4))),bone:B.hd});
   const F=(u,v)=>{const a=PI2+(.5-u)*2*lerp(1.02,.86,v),y=lerp(.030,-.080+.006*Math.sin(u*7),v)+.004*Math.sin(a),n=bump(v,.42,.16)*bump(u,.5,.13)*.010,p=FO(a,1.075+.045*smooth(0,.5,v)-.03*smooth(.6,1,v),y);p[0]*=1+.04*v;p[2]+=(n+.0035*Math.sin(u*19+v*1.5)*smooth(.1,.9,v))*H;return p};
   h.grid(18,10,F,{flip:true,th:.003,cb:mul(CLOTH,.6),c:(u,v)=>{const e=u<.03||u>.97||v>.97,st=bump(v,.66,.10)*bump(u,.52,.16);return mix(mul(CLOTH,(e?.80:1.04)-.12*Math.max(0,Math.sin(u*19+v*1.5))-.22*bump(v,.27,.07)*(bump(u,.30,.08)+bump(u,.70,.08))),0x7a5a44,.50*st)},bone:B.hd});
   const k=E(0,.030,-.062);h.grid(8,5,(u,v)=>{const a=u*TAU,e=(v-.5)*PI;return[k[0]+Math.sin(e)*.016*H,k[1]+Math.cos(a)*Math.cos(e)*.011*H,k[2]+Math.sin(a)*Math.cos(e)*.008*H]},{close:true,flip:true,c:HEMP2,bone:B.hd});
   for(const[g,l]of[[-1,.12],[1,.15]])h.lock([k,E(g*.012,.0,-.072),E(g*.020,-l*.55,-.080),E(g*.016,-l,-.078)],u=>.0100*H*(.6+.4*u),{c:(u,v)=>mul(HEMP,1-.1*Math.sin(v*9)),mat:M.cloth,uv:null,d:.18,up:[0,.1,-1],m:5,n:7})}
};
// ---- the mallet: a block of elm end, iron at both faces, on a shaft as long as a man. the hook at the other end is for ropes
W.xiechui=s=>{s.p(B.w,K=>{const{horn,zs}=G.sculpt,y=1.02;K.lathe(0,-.80,0,[[.018,0],[.030,.03],[.026,.10],[.024,.7],[.030,1.75],[.034,1.86],[.026,1.90]],9,0x8d7150,M.wood);
  for(const y0 of[-.50,-.08])for(let i=0;i<7;i++)K.lathe(0,y0+i*.030,0,[[.026,0],[.034,.012],[.026,.026]],8,i%2?0xab9871:0x8a7753,M.cloth,{cap:false});
  K.loft([zs(-.285,.10,.10,y),zs(-.27,.125,.125,y),zs(-.16,.142,.142,y),zs(0,.150,.150,y),zs(.16,.142,.142,y),zs(.27,.125,.125,y),zs(.285,.10,.10,y)],14,0x6d5038,M.wood,{cap:3,flat:0});
  for(const z of[-.235,-.13,.092,.197])K.loft([zs(z,.128,.128,y),zs(z+.006,.152,.152,y),zs(z+.036,.152,.152,y),zs(z+.042,.128,.128,y)],14,0x4b515c,M.metal);
  // the face he strikes with has gone in like a dish, and the wood stands out round it in splinters
  for(let i=0;i<11;i++){const a=i/11*TAU+.2;horn(K,[[Math.cos(a)*.105,y+Math.sin(a)*.105,.27],[Math.cos(a)*.145,y+Math.sin(a)*.145,.31-.02*(i%3)]],[.022,.004],i%2?0xa98a62:0x8d7150,M.wood,4)}
  K.box(0,y+.135,0,.05,.10,.05,0xa07f58,M.wood);
  horn(K,[[0,-.80,0],[0,-.90,.03],[0,-.97,.10],[0,-.93,.18],[0,-.85,.17]],[.020,.006],0x59606a,M.metal,6)});return{tip:1.20,mid:.70,g2:-.42}};
}
