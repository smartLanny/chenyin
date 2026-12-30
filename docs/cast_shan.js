// 缮, who mends the registers of names. Cut on her body after design/cast/cy-shan. The helpers of G.sew are in cast_shang.js
'use strict';
{
const M=G.MAT,B=G.B,MO=G.MONSTERS,H=1.765,f=MO.shan;f.dim=G.bodyDim('shan',H);f.dim.shw-=.011*H/* narrow in the shoulders, after the sheet */;f.peel=0;f.rig=()=>LAP;
const BLUE=0x606a7b,BLUE2=0x555f71,SKIRT=0x5c6473,NAVY=0x373c44,CREAM=0xd2c2ae,WHITE=0xd8ccbe,APRON=0xd6c7b3,BELT=0x64503f,CORD=0x3f4044,BRASS=0xb08a48,CASE=0x54463a,SHOE=0x605e5e,SOLE=0xcdb799,HAIR=0x686664,HAIR2=0x716f6d,HAIR3=0x656362,RIB=0xb4aaa2,PAPER=0xdccbb4,WOOD=0x6a4a38;
const LAP=G.lapRig(B.sL,.05);
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,Z=G.sew(h),{bump,mul,mix,tube,box,lat,nz}=Z,sk=G.FACES.shan.s.map(x=>x/255),PI2=PI/2,wy=.639*H,E=(x,y,z)=>[x*H,L.eye[1]+y*H,z*H];
  // ---- skin: face, neck, the bare forearms
  const l0=h.hairline({K:[[-.2,-.056],[-.030,-.054],[-.022,-.046],[-.014,-.030],[-.008,-.010],[-.003,-.001],[.0035,-.004],[.0065,-.017],[.0120,-.016],[.0165,-.003],[.022,.009],[.09,.011]]});
  // the opening of the jacket follows the pale collar
  const VO=[[.766,0],[.772,.008],[.80,.034],[.832,.046],[.858,.048]],VJ=v=>{const y=v.y/H;let i=0;while(i<3&&y>VO[i+1][0])i++;return lerp(VO[i][1],VO[i+1][1],(y-VO[i][0])/(VO[i+1][0]-VO[i][0]))*H-Math.abs(v.x)};
  // from the temple forward the line goes by the width of the face: a low arch with a point in the middle
  const AR=[[0,.0405],[.004,.0428],[.0105,.0428],[.018,.0398],[.0246,.0350],[.0295,.0285],[.0330,.0210],[.0360,.0115],[.0395,.005],[.09,.002]],arch=x=>{let i=0;while(i<AR.length-2&&x>AR[i+1][0])i++;const a=AR[i],b=AR[i+1];return lerp(a[1],b[1],clamp((x-a[0])/(b[0]-a[0])))+.0009*Math.sin(x*420)+.0005*Math.sin(x*625)},ln=v=>{const f=smooth(.046,.054,v.r[2]/H);return lerp(l0(v),v.r[1]-L.eye[1]-arch(Math.abs(v.r[0])/H)*H,f)},V=v=>.036*H*clamp((v.y-.795*H)/(.060*H))-Math.abs(v.x);
  // a face that has thinned: cheeks in under the bone, lids and bags, the fold beside the mouth, a little loose skin along the jaw
  const slim=v=>{const y=v.r[1]/H,x=v.r[0]/H,X=Math.abs(x),k=smooth(.935,.905,y)*smooth(.845,.880,y),f=smooth(.02,.045,v.r[2]/H),n=L.nose[1]/H,l=L.lip[1]/H,ey=L.eye[1]/H,ho=bump(X,.0315,.0080)*bump(y,l+.0100,.0110),cb=bump(X,.0290,.0070)*bump(y,n+.0110,.0065),fo=bump(X-.0135-(n-y)*.40,0,.0026)*bump(y,(n+l)/2-.001,.0100),ck=bump(X,.0205,.0060)*bump(y,n-.0010,.0085),bg=bump(X,.0170,.0085)*bump(y,ey-.0105,.0028),gr=bump(X,.0170,.0090)*bump(y,ey-.0150,.0022),jw=bump(X,.0250,.0070)*bump(y,L.menton/H+.0130,.0070),mc=bump(X,.0145,.0035)*bump(y,l-.0065,.0050);
    return[-x*.075*k*H-Math.sign(x)*(.0016*ho-.0010*cb-.0010*jw)*H,-.0012*jw*H,(.0012*cb-.0030*ho-.0022*fo+.0022*ck+.0017*bg-.0014*gr+.0010*jw-.0005*mc)*f*H]};
  Z.head(sk,{face:'shan',age:{bag:.55,fold:.54,mouth:.18,hollow:.40,socket:.06},move:slim,seam:.848,tint:h.shade(ln),keep:v=>v.r[0]*v.sd>.0445*H&&v.r[1]<L.eye[1]+.022*U?1:Math.min(.010*U-ln(v),v.r[1]-.822*H)});h.hands(sk,{L:'r',R:'g'});
  Z.furrow(sk,[[.0190,.0285,.00050,.0014,.17],[.0235,.0345,.00055,.0020,.17]]);
  // The cheek adjustment reaches the shared neck vertices. Move both sides of that seam together.
  h.cut('rest',{keep:v=>v.arm>.45?v.s-.93:v.arm>.2?-1:v.z>.01?Math.max(Math.min(V(v)+.006,.860*H-v.y),v.y-.826*H):v.y-.826*H,move:v=>v.arm<.3&&v.y>.844*H?slim(v):null,smooth:0,c:v=>v.y>.78*H&&v.arm<.3?Z.neck(sk,v):mul(sk,.95),mat:M.skin,ao:v=>.35+.65*v.ao});
  // ---- the outline of her clothes: jacket, its short skirt, the long skirt
  const cz=.028,S=Z.shape([[.876,.034,.060,.002],[.866,.041,.064,.006],[.852,.052,.067,.014],[.838,.066,.071,.025],[.82,.084,.079,.033],[.79,.091,.094,.038],[.755,.090,.108,.040],[.715,.087,.110,.037],[.676,.084,.110,.031],[.655,.079,.107,.027],[.639,.074,.104,.025]],{cz,g:.007,disp:(a,y)=>.004*bump(y,.672*H,.03)*Math.sin(a*9)});
  const leg=G.lapBone(Z.lap({all:1,top:.03})),J=Z.shape([[.655,.077,.105,.026],[.62,.084,.109,.037],[.58,.095,.113,.049],[.54,.106,.116,.058],[.49,.114,.119,.063]],{cz,limb:'legs',g:.010,bone:leg,disp:(a,y)=>.006*Math.sin(a*7+.6)*smooth(.63*H,.52*H,y)});
  // pleats of the long skirt: narrow at the hip, deep at the hem
  const pl=a=>Math.cos((a-PI2)*22)*(.72+.28*Math.sin(a*5+1)),K=Z.shape([[.639,.073,.100,.024],[.59,.084,.108,.038],[.53,.103,.116,.056],[.42,.122,.127,.071],[.29,.136,.135,.087],[.16,.144,.140,.103],[.04,.148,.143,.117]],{cz,limb:'legs',g:.008,lo:.36,bone:leg,disp:(a,y)=>.0105*smooth(.60*H,.12*H,y)*pl(a)});
  const top=.60*H,hem=a=>(.050+.020*Math.pow(Math.abs(Math.cos(a)),1.5))*H;
  Z.part(K,32,1,(u,v)=>[PI2+u*TAU,lerp(.3*H,hem(PI2+u*TAU)+.006,v)],(a,y)=>-.0105*smooth(.60*H,.12*H,y)*(1+pl(a))-.030,{close:true,flip:false,c:0x23272d,ao:.6});
  Z.part(K,72,6,(u,v)=>[PI2+u*TAU,v<.2?lerp(top,.572*H,v*6):lerp(.572*H,hem(PI2+u*TAU),Math.pow((v*6-1)/5,.95))],(a,y)=>-.026*smooth(.56,.40,Math.abs(a-PI2))*smooth(.20*H,.34*H,y),{close:true,c:(u,v)=>mul(SKIRT,Z.low(lerp(top,.05*H,v))*(1-.34*smooth(.2,-.8,pl(PI2+u*TAU))*smooth(0,.25,v))),ao:(u,v)=>.62+.38*smooth(-.9,.5,pl(PI2+u*TAU))});
  // ---- jacket: wide sleeves drawn up by a cord above the elbow
  h.cut('shell',{keep:v=>v.arm>.5?.84-v.s:Math.min(v.y-(wy-.012),v.z<cz*H?.855*H-v.y:9,v.z>cz*H&&v.arm<.15?-VJ(v):9),sub:1,where:v=>v.arm>.8&&v.s>.3&&v.s<.80,c:v=>mul(BLUE,v.arm>.5?1-.10*Math.sin(v.s*22+v.a):1),
    move:v=>{if(v.arm>.6)return null;const a=Math.atan2(v.z-S.cz,v.x),r=hyp(v.x,v.z-S.cz),k=(1-smooth(.05,.6,v.arm))*smooth(.862*H,.815*H,v.y),t=S.R(a,v.y)-r-.005;return[Math.cos(a)*t*k,0,Math.sin(a)*t*k]},
    off:v=>{if(v.arm<.5)return .005+.006*smooth(.1,.5,v.arm);const t=v.s,a=v.a;return .008+.024*smooth(.10,.60,t)*smooth(.84,.66,t)+.007*Math.sin(t*19+Math.sin(a+.6)*2)*smooth(.25,.5,t)*smooth(.84,.7,t)*(.6+.4*Math.cos(a-1.2))+.004*smooth(.7,.84,t)}});
  const cy=.676*H;for(const q of[3,6]){const sd=q===3?1:-1,W=h.wt(q,{}),an=a=>sd>0?a:PI-a;
    // below the cord the sleeve falls open and shows the arm
    const bot=a=>{const d=Math.abs(Math.atan2(Math.sin(a-.85),Math.cos(a-.85))),e=Math.abs(Math.atan2(Math.sin(a+1.9),Math.cos(a+1.9)));return(.5935+.050*Math.pow(clamp(1-d/1.15),.8)+.022*clamp(1-e/.8))*H},ez=[.0125,.022,.028,.030,.029,.027];
    h.grid(20,6,(u,v)=>{const a=u*TAU,k=v*6,i=Math.min(4,Math.floor(Math.min(5,k))),t=Math.min(5,k)-i,y=k>5?bot(a)+.012:lerp(cy+.004,bot(a),Math.min(1,k/5)),e=k>5?lerp(.036,.014,k-5):lerp(ez[i],ez[i+1],t);return h.P(q,y,an(a),e+.004*Math.sin(a*5+v*5)*Math.min(1,v*2))},{close:true,flip:sd<0,bone:W,c:(u,v)=>v>.84?mul(BLUE,.42):mul(BLUE,1-.10*Math.sin(u*TAU*5+v*4))});
    h.wrap(q,[[cy+.007,.013],[cy+.004,.0205],[cy-.004,.0205],[cy-.007,.013]],{seg:12,c:CORD,mat:M.skin,dy:a=>.007*Math.cos(a-(sd>0?.4:PI-.4))});
    const a0=.40,o=h.P(q,cy+.006,an(a0),.026),n=nz([Math.cos(a0)*sd,0,Math.sin(a0)]),X=[-n[2]*sd,0,n[0]*sd].map(x=>-x),at=(x,y,z)=>[o[0]+X[0]*x+n[0]*z,o[1]+y,o[2]+X[2]*x+n[2]*z];
    lat(at(0,0,-.006),n,[[.0065,0],[.0085,.005],[.004,.012],[.0005,.013]],7,CORD,M.skin,W);for(const g of[-1,1]){tube([at(0,0,.002),at(g*.018,.013,.006),at(g*.036,.004,.004),at(g*.034,-.014,.002),at(g*.016,-.010,.004),at(0,0,.003)],.0036,CORD,M.skin,W,{m:4,n:8});tube([at(0,0,.004),at(g*.010,-.024,.012),at(g*.016,-.050,.014),at(g*.017,g>0?-.082:-.070,.012)],.0040,CORD,M.skin,W,{m:4,n:4})}}
  // ---- the short skirt of the jacket, open in front where the apron hangs
  {const a0=(v)=>Math.acos(clamp(lerp(.050,.078,v)/lerp(.080,.114,v))),hm=a=>{const s=Math.sin(a);return s>0?lerp(.523,.499,smooth(.1,.72,s)):lerp(.523,.512,smooth(0,-1,s))},q=(u,v)=>{const A=PI2*.98,b=lerp(1.0,.86,v),a=lerp(b,-PI-b,u);return[a,lerp(wy+.006,hm(a)*H,v)]};
   Z.part(J,34,6,q,(a,y)=>.004-.024*smooth(.58,.42,Math.abs(a-PI2))*smooth(.625*H,.59*H,y)/* under the apron it keeps back */,{flip:false,c:(u,v)=>mul(BLUE,v>.99?.8:1-.05*Math.sin(u*34*1.1)),ao:(u,v)=>.7+.3*smooth(0,.35,v)})}
  // ---- long pale apron, its strings tied behind
  const A=Z.shape([[.645,.078,.109,.027],[.59,.088,.1165,.040],[.53,.106,.1235,.058],[.42,.126,.1345,.074],[.29,.141,.143,.086],[.16,.149,.148,.098],[.08,.153,.150,.104]],{cz,limb:'legs',g:.014,lo:.40,bone:leg,disp:(a,y)=>{const t=clamp((.64*H-y)/(.54*H)),x=(a-PI2);return .0055*Math.sin(x*9+t*3.2+.5)*smooth(0,.25,t)+.0045*Math.sin(x*17-t*5)*smooth(0,.12,t)*(1-.5*t)}});
  {const xl=v=>lerp(-.049,-.086,Math.pow(v,.8)),xr=v=>lerp(.052,.080,Math.pow(v,1.1)),q=(u,v)=>{const y=lerp(.640,.1035,v)-.006*Math.sin(u*PI)*v+(u<.5?.007:.006)*Math.pow(Math.abs(u*2-1),2)*v+.0015*Math.sin(u*14)*v,a0=A.ax(xl(v)*H,y*H),a1=A.ax(xr(v)*H,y*H),k=.22*v;return[lerp(a0+k*.6,a1-k*.6,u),y*H]};
   // folds that hang in swags from the belt
   const sw=(u,v)=>{const x=u*2-1,y=v*5.2+x*x*(u<.5?1.5:1.1)*1.2;return Math.sin(y*2.3)*smooth(1,.55,v)*smooth(.02,.12,v)*(1-x*x*.6)};
   Z.part(A,14,11,q,(a,y,u,v)=>.0035*sw(u,v)+.008*v*bump(u,.5,.22)+Math.max(0,Math.max(K.R(a,y)+.009+.004*bump(y,.50*H,.09*H),y>.495*H?J.R(a,y)+.008:0)-A.R(a,y)),{flip:false,c:(u,v)=>{const y=lerp(.64,.10,v)*H,k=1-.13*smooth(.1,-1,sw(u,v))-.07*smooth(.2,1,Math.sin((u-.5)*17+v*4))*v;return mul(APRON,k*lerp(1,Z.low(y),.75)*(v>.985||u<.03||u>.97?.88:1))}})}
  {const y=.6225*H,st=q=>Z.tape(J,[[q>0?.75:PI-.75,y+.012],[q>0?.2:PI-.2,y+.004],[q>0?-.6:PI+.6,y],[q>0?-PI2:PI+PI2,y-.002]],.0062,.009,{n:9,m:1,flip:q<0,c:APRON});st(1);st(-1);const o=J(-PI2,y,.018),b=J.bone(o);
   lat([o[0],o[1],o[2]+.006],[0,0,-1],[[.006,0],[.0105,.005],[.009,.013],[.001,.015]],8,mul(APRON,.94),M.cloth,b);
   for(const g of[-1,1]){tube([[o[0],o[1],o[2]],[o[0]+g*.024,o[1]+.010,o[2]-.008],[o[0]+g*.054,o[1]-.002,o[2]-.004],[o[0]+g*.046,o[1]-.026,o[2]-.002],[o[0]+g*.018,o[1]-.014,o[2]-.006],[o[0],o[1]-.002,o[2]-.003]],.0072,APRON,M.cloth,b,{m:5,n:11,d:.35,up:[0,0,1]});
    const T=[[-PI2+g*.03,y-.004],[-PI2+g*.07,.570*H],[-PI2+g*.10,.525*H],[-PI2+g*.115,.472*H]];Z.tape(J,T,u=>.0060+.0035*u,.016,{n:8,m:1,c:APRON,th:.003,bone:p=>[B.hip,B.ch,0]})}}
  // ---- belt and buckle
  h.grid(30,3,(u,v)=>{const a=u*TAU,y=wy+(.5-v)*.044,p=S(a,Math.max(y,wy),v===0||v===1?.008:.0165);p[1]=y;return p},{close:true,flip:true,c:(u,v)=>mul(BELT,v===0||v===1?.75:1),mat:M.skin,bone:p=>[B.hip,B.ch,.12]});
  {const z=S(PI2,wy,.0215)[2],Y=[0,1,0],R=[];for(let i=0;i<=14;i++){const q=i/14*TAU;R.push([Math.cos(q)*.0245,wy+Math.sin(q)*.0215,z])}tube(R,.0046,BRASS,M.metal,B.hip,{m:5,n:14});tube([[-.026,wy,z+.003],[0,wy+.001,z+.0055],[.022,wy,z+.004]],.0032,BRASS,M.metal,B.hip,{m:4,n:3});
   for(const x of[-.066,-.040,.052,.066]){const a=S.ax(x*H,wy);for(const[g,e]of[[0,.0185]]){const o=S(a,wy,e),n=S.n(a,wy);box(o,nz([n[2],0,-n[0]]),Y,n,.013,.048,.005,mul(BELT,.72),M.skin,B.hip)}}}
  // ---- collars, four deep: white, blue, pale, dark. her left side lies over the right and runs down into the belt
  {const R=[[.0510,.842],[.0525,.832],[.0466,.802],[.0205,.7738],[-.0169,.7327],[-.0412,.697],[-.0535,.664],[-.0555,.654]],Lf=[[.0510,.842],[.0520,.832],[.0400,.799],[.0140,.764],[-.004,.742]];
   // Sample the whole seam by distance. Both borders use the same tangent through the bend at the shoulder.
   const col=(q,yb,up,front,w,sh,e,cc,o={})=>{
     const b=[[-PI2,yb],[-1.22,yb],[-.62,yb+up*.8],[-.10,yb+up]].map(([a,y])=>[q>0?a:PI-a,y*H,0]);
     const F=S.on(front.map(([x,y],i)=>[q*x,y,(o.fe||0)+(q>0?.005*Math.min(1,i/2):0)])),n=o.n||32;
     const points=[...b,...F].map(([a,y,z])=>V3(...S(a,y,z+e))),P=new THREE.CatmullRomCurve3(points).getSpacedPoints(n);
     const tangent=P.map((p,i)=>P[Math.min(n,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize());
     const side=P.map((p,i)=>V3(...S.n(Math.atan2(p.z-S.cz,p.x),p.y)).cross(tangent[i]).normalize());
     const strip=P.map((p,i)=>side[i].clone().multiplyScalar(2).add(side[Math.max(0,i-1)]).add(side[Math.min(n,i+1)]).normalize());
     h.grid(n,2,(u,v,i)=>{
       const p=P[i].clone().addScaledVector(strip[i],(typeof w==='function'?w(u):w)*(v*2-1)-q*sh);
       const a=Math.atan2(p.z-S.cz,p.x),r=Math.hypot(p.x,p.z-S.cz);
       return S(a,p.y,Math.max(e+.001,r-S.R(a,p.y)))
     },{th:o.th||.004,flip:q<0,c:cc,bone:S.bone})
   };
   for(const q of[-1,1]){
    col(q,.8685,-.002,q>0?[[.0345,.859],[.0215,.844],[.0080,.825],[-.022,.783]]:[[.0350,.859],[.0230,.843],[.0070,.817],[.004,.792]],u=>.0115+.0050*smooth(.6,.95,u),0,(q>0?.0065:.0055),WHITE,{n:26,th:.004});
    col(q,.8600,.001,q>0?[[.0445,.847],[.0305,.822],[.0150,.795],[.004,.774]]:[[.0445,.846],[.0325,.815],[.0170,.790],[.006,.772]],.0185,0,.0025,BLUE2,{n:26,fe:.002});
    col(q,.8455,.007,q>0?R:Lf,.0100,.0098,.0105,CREAM,{th:.004});col(q,.8455,.007,q>0?R:Lf,.0128,-.0126,.0120,NAVY,{th:.006})}}
  Z.part(S,4,2,(u,v)=>{const y=lerp(.812,.757,v)*H;return[S.ax(lerp(.022,-.022,u)*H*(1-v*.5),y),y]},.0008,{c:BLUE2});
  // ---- two slips of paper pinned on the breast: names still to be mended
  for(const[x0,x1,y0,y1]of[[-.0525,-.0525,.7585,.690],[.0535,.0520,.7585,.689]]){Z.tape(S,S.on([[x0,y0],[(x0+x1)/2,(y0+y1)/2],[x1,y1]]),.0150,.008,{n:5,m:2,c:PAPER,th:.003})}
  // ---- the reading glass on its strap
  {const a=S.ax(.0155*H,.6975*H),y=.6975*H,o=S(a,y,.020),n=nz([S.n(a,y)[0],.02,S.n(a,y)[2]]),X=nz([n[2],0,-n[0]]),at=(x,yy,z)=>[o[0]+X[0]*x+n[0]*z,o[1]+yy,o[2]+X[2]*x+n[2]*z],b=S.bone,R=[];for(let i=0;i<=16;i++){const t=i/16*TAU;R.push(at(Math.cos(t)*.0235,Math.sin(t)*.0235,0))}tube(R,.0046,BRASS,M.metal,b,{m:5,n:16});
   lat(at(0,0,-.003),n,[[.0225,0],[.020,.0045],[.010,.0068],[.0005,.0075]],14,(u,j)=>mul(0xa9adb0,j<2?.86:1.02),M.skin,b);lat(at(0,.026,0),[0,1,0],[[.0055,0],[.0065,.005],[.0045,.009],[.0005,.010]],7,BRASS,M.metal,b);lat(at(0,-.0265,0),[0,-1,0],[[.0055,0],[.0052,.010],[.0068,.011],[.0068,.022],[.0005,.023]],7,BRASS,M.metal,b);
   {const r=[];for(let i=0;i<=8;i++){const t=i/8*TAU;r.push(at(Math.cos(t)*.0065,.041+Math.sin(t)*.0065,0))}tube(r,.0022,BRASS,M.metal,b,{m:4,n:8})}
   tube([at(0,-.048,0),at(.001,-.066,-.002),S(S.ax(.0155*H,.655*H),.655*H,.012),S(S.ax(.0155*H,.645*H),.645*H,.006)],.0052,mul(BELT,.7),M.skin,b,{m:4,n:5,d:.4,up:X});tube([at(0,.047,0),S(S.ax(.0140*H,.735*H),.735*H,.010),S(S.ax(.0100*H,.748*H),.748*H,.012)],.0026,CORD,M.skin,b,{m:4,n:4})}
  // ---- what hangs from the belt
  const hang=(x,y,e)=>{const a=A.ax(x*H,y*H),p=A(a,y*H,e),n=A.n(a,y*H);return{p,n,X:nz([n[2],0,-n[0]]),b:A.bone(p),a}},link=(p,q,r,cc,b)=>tube([p,p.map((v,i)=>(v+q[i])/2+(i===2?.003:0)),q],r,cc,M.metal,b,{m:4,n:3});
  // a case of needles, lacquered, with brass ends
  {const o=hang(-.0615,.6110,.024),q=hang(-.0690,.536,.026),D=nz(q.p.map((v,i)=>v-o.p[i])),T=hyp(...q.p.map((v,i)=>v-o.p[i])),b=o.b,r=.0165;lat(o.p,D,[[.001,-.003],[r+.0022,-.002],[r+.0022,.012],[r,.0125],[r,T-.0125],[r+.0022,T-.012],[r+.0022,T+.002],[.001,T+.003]],10,(u,j)=>j<3||j>4?0x9a7746:CASE,M.skin,b);
   const Y=nz(Z.cr(D,[0,0,1])),W=Z.cr(D,Y),pt=(g,t,e=.0008)=>o.p.map((v,i)=>v+D[i]*t+(Y[i]*Math.sin(g)+W[i]*Math.cos(g))*(r+e));for(const[g0,k]of[[-.6,1],[.55,-1],[1.7,1],[-1.8,-1]]){const Q=[];for(let i=0;i<=9;i++){const t=i/9;Q.push(pt(g0+k*.62*Math.sin(t*TAU*1.25+g0),.020+t*(T-.040)))}tube(Q,.0017,0xa98a58,M.skin,b,{m:3,n:12})}
   const R=[];for(let i=0;i<=6;i++){const t=i/6*TAU;R.push([o.p[0]+Math.cos(t)*.0085,o.p[1]+.012+Math.sin(t)*.0105,o.p[2]+.002])}tube(R,.0026,BRASS,M.metal,b,{m:4,n:8});const w=S(S.ax(-.0615*H,wy),wy-.018,.020);tube([w,[(w[0]+o.p[0])/2,(w[1]+o.p[1]+.022)/2,(w[2]+o.p[2])/2+.004],[o.p[0],o.p[1]+.020,o.p[2]+.002]],.0036,mul(BELT,.7),M.skin,b,{m:4,n:3})}
  {const w=S(S.ax(-.036*H,wy),wy-.02,.020),q=hang(-.0395,.612,.010);tube([w,q.p],.0046,mul(BELT,.62),M.skin,q.b,{m:4,n:2,d:.5,up:[1,0,0]})}
  // two spools of thread
  for(const[x,cc]of[[-.0118,WHITE],[.0132,0x3f5878]]){const o=hang(x,.6055,.022),D=nz([0,-1,.04]),T=.0790,b=o.b,r=.0142;lat(o.p,D,[[.001,-.002],[.0185,0],[.0192,.004],[.0182,.0085],[r,.010],[r+.001,.020],[r+.0014,.030],[r+.0014,.044],[r+.001,.056],[r,.0675],[.0182,.069],[.0192,.0735],[.0185,.0775],[.001,.0795]],12,(u,j)=>j<4||j>9?0x94714f:mul(cc,j%2?.90:1.04),M.skin,b);
   for(const g of[-1,1]){const w=S(S.ax((x+.002)*H,wy),wy,.020);w[1]-=.028;link([w[0]+g*.005,w[1],w[2]],[o.p[0]+g*.004,o.p[1]+.002,o.p[2]+.001],.0021,BRASS,b)}}
  // a sheaf of slips, each a line somebody asked her to keep
  for(const[x,y,g,l,z]of[[.0420,.6085,-.05,.062,.016],[.0475,.6080,.06,.0635,.0200],[.0535,.6085,.15,.0640,.0240],[.0600,.6110,.32,.0520,.0285]]){const o=hang(x,y,z),X=nz(o.X.map((v,i)=>v*Math.cos(g)+(i===1?1:0)*Math.sin(g))),D=nz([0,1,2].map(i=>o.X[i]*Math.sin(g)-(i===1?1:0)*Math.cos(g))),w=.0180*H,b=o.b,m=o.p.map((v,i)=>v+D[i]*l*H/2);
   box(m,X,D.map(v=>-v),o.n,w,l*H,.0028,mul(PAPER,.90+(z-.016)*9),M.cloth,b);lat(o.p.map((v,i)=>v+D[i]*.007+o.n[i]*.0012),o.n,[[.0034,0],[.0005,.0012]],6,0x5a4636,M.skin,b);const w1=S(S.ax(lerp(.052,.066,(x-.042)/.018)*H,wy),wy-.02,.020);tube([w1,o.p.map((v,i)=>v+D[i]*.006+o.n[i]*.002)],.0017,mul(BELT,.7),M.skin,b,{m:3,n:2})}
  // ---- cloth shoes on pale soles, white socks
  const fx=c[11][2];h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.085*H-v.y,v.y-.028*H),mat:M.cloth,c:v=>mul(WHITE,.68*Z.low(v.y)),off:.004});h.cut('shell',{keep:v=>v.arm>.4?-1:(.030+.020*smooth(fx+.05,fx-.035,v.z)+.012*smooth(fx+.05,fx+.11,v.z))*H-v.y,mat:M.skin,c:v=>mul(SHOE,Z.low(v.y)),off:v=>.007*smooth(-.9,-.2,v.ny)});h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.021-v.y,.4-v.ny),mat:M.skin,c:mul(SOLE,1.25),off:v=>.0125*smooth(-.9,-.2,v.ny)});
  // ---- hair: grey, swept up from all sides and full at the back
  const c0=E(0,.0637,-.0067),AX=[0,.7071,-.7071],on=(k,x=0,y=0)=>c0.map((v,i)=>v+AX[i]*k*H+(i===0?x*H:0)+(i===1?y*H:0));
  // one soft body of hair, flat on the skin at the line and full above the ears and at the back, combed up in shallow waves
  Z.hood(ln,{to:on(.004),c:HAIR3,t0:.12,nu:86,nv:11,n:17,rough:.0022,sink:1,edge:.46,soft:1,g:{uv:(u,v)=>[Math.abs(u*2-1)*.96+.02,.3+.52*v,0]},thin:mix(HAIR3,sk,.45),tone:(u,v)=>1+.10*Math.sin(u*TAU*11+Math.sin(u*TAU*5)*2)*smooth(1,.8,v)+.10*hash2(u*60|0,5),off:(d,p)=>.0100-.0045*smooth(.2,.6,Math.abs(d[0]))*smooth(-.1,.35,d[2])+.0085*smooth(.35,.95,Math.abs(d[0]))*smooth(.30,-.15,d[2])*bump(p[1],L.eye[1]+.030*H,.040*H)+.0150*smooth(.05,.95,-d[2])*bump(p[1],L.eye[1]+.016*H,.050*H)+.0065*smooth(.25,.8,d[2])*bump(p[1],L.eye[1]+.074*H,.024*H)});
  // A few fine roots meet the skin at different heights. They part in the middle and sweep back.
  for(let i=-14;i<=14;i++){
    const j=hash2(i,7),k=hash2(i,1),x=(i+.55*j)*.00235,y=arch(Math.abs(x))-.004-.003*k;
    h.stroke([0,.25,.5,.75,1].map(t=>[(x+Math.sign(x)*(.003*t+.0015*t*t))*H,L.eye[1]+(y+.007*t)*H]),t=>(.00075+.00055*j)*H*Math.sin(.08+3*t),mix(HAIR,sk,.12+.25*k),.00082*H,M.skin)
  }
  const ST=(P,w,k,o)=>h.lock(P.map(p=>E(...p)),t=>w*H*(.45+.55*smooth(0,.26,t))*Math.pow(Math.max(0,1-t),.6)+.0002,{c:k?HAIR2:HAIR,d:.17,up:(v,p)=>nz([p[0],0,Math.abs(p[0])*(p[2]>.03*H?1:-.4)]),n:9,m:4,...o});
  for(const q of[-1,1]){const T=(P,w,k)=>ST(P.map(([x,y,z])=>[q*x,y,z]),w,k);
    T([[.0370,.0330,.0480],[.0418,.0150,.0500],[.0445,-.0080,.0480],[.0468,-.0300,.0440],[.0452,-.0500,.0430],[.0425,-.0680,.0440]],.0034,1);T([[.0375,.0310,.0440],[.0440,.0100,.0460],[.0470,-.0140,.0440],[.0452,-.0340,.0440],[.0440,-.0520,.0455]],.0026);T([[.0400,.0260,.0360],[.0490,.0020,.0400],[.0510,-.0200,.0400],[.0535,-.0370,.0395]],.0026)}
  // the short hair of the nape
  for(let i=0;i<15;i++){const x=(i-7)*.00405,a=Math.abs(x),z=lerp(.0035,.0150,smooth(.008,.034,a)),k=(hash2(i,3)-.5);ST([[x*.92,-.034+a*.25,z-.004],[x*.98,-.047+a*.25,z-.0045],[x*.94+k*.008,-.055+a*.2-.007*hash2(i,9),z-.002+.002*k]],.0035,i%2,{n:5,d:.17,up:[x*20,0,-1]})}
  // the knot, wound twice, and the pale cloth that ties it
  {const ball=(o,rx,ry,rz,tw,cc)=>h.grid(18,9,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,k=1+.055*Math.sin(a*2+tw+v*7)*Math.cos(e);return[o[0]+Math.cos(a)*Math.cos(e)*rx*H*k,o[1]+Math.sin(e)*ry*H,o[2]+Math.sin(a)*Math.cos(e)*rz*H*k]},{close:true,flip:false,c:cc,mat:M.hair,uv:(u,v)=>[(Math.abs(u*2-1)*.5+v*1.2)%1,u],bone:B.hd});
   ball(on(.0245,0,.002),.0315,.0290,.0305,.4,HAIR);ball(on(.026,0,-.028),.0290,.0170,.0230,2,HAIR);
   for(const[a,b,r,k]of[[.2,2.3,1.05,1],[2.2,4.0,1.06,0],[4.0,6.2,1.05,1],[1.2,3.2,1.04,0]]){const Q=[],o=on(.0245,0,.002);for(let i=0;i<=5;i++){const t=lerp(a,b,i/5),e=1.0*Math.sin(i/5*PI+(k?0:PI))+.15;Q.push([o[0]+Math.cos(t)*Math.cos(e)*.0315*H*r,o[1]+Math.sin(e)*.029*H*r,o[2]+Math.sin(t)*Math.cos(e)*.0305*H*r])}h.lock(Q,t=>.0070*H*Math.sin(PI*(.1+.8*t)),{c:k?HAIR2:HAIR,d:.35,up:(v,q)=>nz([q[0]-o[0],q[1]-o[1],q[2]-o[2]]),n:8,m:4,solid:1})}
   lat(c0,AX,[[.0225,-.0190],[.0260,-.0120],[.0290,-.0095],[.0300,-.0040],[.0292,-.0015],[.0304,.0010],[.0298,.0060],[.0275,.0085],[.0240,.0090]].map(([r,t])=>[r*H,t*H]),18,(u,j)=>mul(RIB,j===4?.78:1-.06*Math.sin(u*TAU*2+j)),M.cloth,B.hd)}
  // two brushes through it, kept where she can find them
  for(const[a,b]of[[[-.0845,.1077,.0605],[.0586,.0466,-.0580]],[[.0770,.1010,-.0657],[-.0629,.0600,.0020]]]){const p=E(...a),q=E(...b),T=hyp(...q.map((v,i)=>v-p[i])),D=nz(q.map((v,i)=>v-p[i]));lat(p,D,[[.0004,0],[.0030,.0070],[.0052,.0170],[.0050,.0250],[.0036,.0320],[.0040,.0325],[.0040,.0410],[.0031,.0415],[.0029,T/H-.003],[.0004,T/H]].map(([r,t])=>[r*H,t*H]),8,(u,j)=>[0x4a3a30,0x8a7462,0xd8c6ae,0xdccbb4,0xcdb798,0xa07c4c,0x8e6c42,WOOD,WOOD,0x4a3428][j],M.skin,B.hd)}
};
// standing she is small and upright; at her desk (I.brush) nothing changes but the feet
// the left hand lies on the edge of the book, not in the table
{const hand=q=>{if(q.lh&&q.lh[1]<-.33)q.lh=[.15,-.30,.40]};hand(G.IDLE.brush);G.mend('shan',hand)}
f.idle=G.calm(G.IDLE.brush,{fw:-.25,y:.026,p:{sz:0,c:[.06,-.03,0],hd:[.05,0,0],hr:[0,0,0],w:[-.11,-.36,.30],lh:[.12,-.40,.26]}});
}
