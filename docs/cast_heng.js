// 执礼·衡, master of ceremonies. Clothes cut on the body of body.js after design/cast/cy-heng
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=2.03,PI2=PI/2,f=MO.heng;
const BLK=0x2f2d2c,LACQ=0x33312f,ROBE=0x33302e,SKIRT=0x4b4845,LINEN=0xb9a78f,LINEN2=0x978976,GOLD=0x9c7842,BRONZE=0x6e5232,HAIR=0x2c2826,SKIN=0xb68862,BEAD=0xc6b6a2;
const CL=M.skin,bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),old=()=>[1,0,1],dim3=(c,k)=>hex(c).map(x=>x*k);
f.dim=G.bodyDim('heng',H);f.peel=0;
// the painted mask is a little larger than the face behind it, and lower than it was drawn: .775 as wide as high
{const F=G.FACES.heng;if(!F.big){F.big=1;F.w=.1290;F.h=.1622;F.y=.9145}}const MK=.948;
// outline of the mask, from under the chin over his left cheek to the top, as shares of the picture's width
const RIM=[.427,.427,.423,.413,.398,.387,.376,.366,.358,.352,.344,.337,.331,.329,.328,.328,.328,.329,.332,.336,.341,.346,.359,.371,.391,.409,.431,.452,.477,.495,.510,.523,.529,.533,.536,.535,.534];
// eight bones past the usual ones carry the skirts
const FR=18,BK=19,TL=20,TR=21,SL=22,SR=23,WL=24,WR=25,NB=26;f.bones=NB;
// the sword is carried low behind him: with its point forward the long hilt went through his back and out of the cape
f.idle=G.calm(G.IDLE.rite,{fw:-.12,y:0,p:{lh:[.13,-.60,.05],w:[-.30,-.50,.14],d:[-.28,-.60,-.75]}});
// ---- the cape: short, over both shoulders, tied in front. fifteen lines of points from his right front edge round the back to the left one
const VA=[0,.17,.34,.5,.67,.83,1],AXX=[.058,.112,.140,.153,.165,.178,.189],BB=[.056,.084,.094,.099,.104,.108,.113],BF=[.080,.086,.097,.103,.108,.112,.117],YS=[.876,.862,.806,.750,.703,.657,.612],YB=[.880,.838,.780,.728,.676,.624,.574],YF=[.815,.783,.746,.710,.676,.642,.606];
const CP=(i,j)=>{const ph=(i/7-1)*(j?lerp(2.72,2.84,j/6):2.80),s1=Math.sin(ph),c1=-Math.cos(ph),k=Math.pow(Math.abs(s1),1.4),fr=c1>0;let x=AXX[j]*Math.sign(s1)*Math.pow(Math.abs(s1),.86),z=(fr?BF:BB)[j]*c1-(fr?0:.004),y=lerp((fr?YF:YB)[j],YS[j],k);if(!j&&fr)z=.079*Math.pow(c1,1.2)-.004;return[x*H,y*H,z*H]};
const cA=V3(),cB=V3(),cC=V3(),cD=V3(),cE=V3(),SEG=[[3,4,.066],[4,5,.058],[6,7,.066],[7,8,.058]];
let mat=null,TK=null;const mkMat=()=>{if(!mat){mat=G.wornMat();mat.fragmentShader=mat.fragmentShader.replace(/vec2 uv=a\.y>\.6[^;]*;/,'vec2 uv=vT.xy*vec2(1.,.9);')}return mat};
G.hook('warm',w=>w.cloth(mkMat()),'*');
class Capelet extends G.cloth.Drape{
  constructor(r,o){const U=[0,.012],V=[],A=hex(0xc2a988),A2=hex(0x5c5246);for(let i=1;i<60;i++)U.push(lerp(.012,.988,i/60));U.push(.988,1);for(let j=0;j<=14;j++)V.push(j/14);const nc=U.length;
    super(r,o,{C:15,R:7,U,V,th:.009,x0:0,xw:3,soft:.93,ao:[.88,9],
      // folds that start at the tie and at the shoulders, long and soft, no two alike
      fold(u,v){const q=u*12*TAU+Math.sin(u*11+1)*1.2+Math.sin(u*27)*.5;return[Math.sin(q+Math.sin(q)*.35)*.75+Math.sin(q*1.62+v*.9)*.25,(.002+.0125*Math.pow(v,.9))*smooth(0,.045,Math.min(u,1-u))]},
      col:(i,j,u,v,f,L)=>(L?A2:A).map(x=>x*(L?1:(1+.13*f*smooth(.02,.35,v))*(j>13?.90:1)*(i<1||i>nc-2?.9:1)))});
    // the shared cloth picks its grain by which way it faces, and draws a pen line wherever that changes: here the grain runs with the cloth
    this.mesh.material=this.mesh.children[0].material=mkMat();
    this.W=[];for(let j=0;j<7;j++)for(let i=0;i<15;i++){const ph=(i/7-1)*2.84,a=Math.abs(ph),v=j/6;this.W.push({p:CP(i,j),b:ph>0?3:6,w:.90*smooth(.12,.45,v)*Math.exp(-(((a-1.57)/.80)**2))})}}
  step(dt){const r=this.r,p=this.p,o=this.o,C=15,R=7,S=r.s,h=r.hm,d=r.d,fresh=!this.init||hyp(p[0]-r.wx,p[2]-r.wz)>4*S;this.init=true;this.t+=dt;const D=Math.min(dt,.05);
    const up=cA.set(0,1,0).applyQuaternion(r.q[1]).y,K=smooth(.35,.85,up),cy=Math.cos(r.yaw),sy=Math.sin(r.yaw);cB.set(0,0,1).applyQuaternion(r.q[1]);const a0=Math.atan2(cB.x,cB.z),c0=Math.cos(a0),s0=Math.sin(a0),q1=r.pos[1];
    for(let j=0;j<R;j++)for(let i=0;i<C;i++){const n=j*C+i,W=this.W[n],P=W.p,k=n*3;
      // the chest, then straight down below the shoulder blades, then the upper arm that lifts it
      r.world(1,P[0],P[1]-h.c[1][1],P[2],cA);const f=.75*smooth(.1,.9,j/6)*K;if(f>0){const X=P[0],Z=P[2],Y=P[1]-h.c[1][1];cC.set(q1.x+X*c0+Z*s0,q1.y+Y,q1.z-X*s0+Z*c0);const x=cC.x*S,z=cC.z*S;cC.set(x*cy+z*sy+r.wx,cC.y*S+r.wy,-x*sy+z*cy+r.wz);cA.lerp(cC,f)}
      if(W.w>.01){const c=h.c[W.b];r.world(W.b,P[0]-c[0],P[1]-c[1],P[2]-c[2],cC);cA.lerp(cC,W.w)}
      if(fresh||j<2){for(let q=0;q<3;q++)p[k+q]=o[k+q]=cA.getComponent(q);continue}
      const v=j/6,sw=Math.sin(this.t*1.7+i*.55+j*.4)*.0009*S*v,g=1-Math.exp(-D*lerp(26,11,v));for(let q=0;q<3;q++){const x=p[k+q],vel=clamp(x-o[k+q],-.12*S,.12*S)*.80;o[k+q]=x;const t=cA.getComponent(q);p[k+q]=x+vel*(1-g)+(t-x-vel*(1-g))*g+(q===1?0:sw)}
      // never far from where it belongs, whatever the speed
      let dx=p[k]-cA.x,dy=p[k+1]-cA.y,dz=p[k+2]-cA.z,l=hyp(dx,dy,dz),m=(.02+.10*v)*S;if(l>m){m/=l;p[k]=cA.x+dx*m;p[k+1]=cA.y+dy*m;p[k+2]=cA.z+dz*m}}
    // it lies on the arms: whatever comes too near an arm is lifted off it
    // The four arm segments move once per pose. Keep their bounds and direction
    // for all points on both sides of the cape, still resolving hits in bone order.
    const E=this.arms||(this.arms=SEG.map(()=>({a:V3(),d:V3(),lo:V3(),hi:V3(),l2:0,l:0})));
    for(let i=0;i<4;i++){const e=E[i],seg=SEG[i];
      r.world(seg[0],0,0,0,e.a);r.world(seg[1],0,0,0,e.d);
      e.lo.copy(e.a).min(e.d);e.hi.copy(e.a).max(e.d);
      e.d.sub(e.a);e.l2=e.d.lengthSq();e.l=Math.sqrt(e.l2)}
    // an arm is always under the cloth: seen from the middle of the trunk the cloth is the farther of the two. where the arm points straight away from the trunk the cloth is only kept off it
    const ox=r.world(1,0,0,0,cE),ux=r.world(1,0,1,0,cC).sub(ox).normalize();
    const push=(A,k,rad)=>{for(let i=0;i<4;i++){const e=E[i],R1=(SEG[i][2]*H*.5+rad)*S;if(R1<=0)continue;
      // Pad only the quick rejection. The distance test below keeps the original limit.
      const reach=R1*2.2+.00001,x=A[k],y=A[k+1],z=A[k+2],lo=e.lo,hi=e.hi;
      if(x<lo.x-reach||x>hi.x+reach||y<lo.y-reach||y>hi.y+reach||z<lo.z-reach||z>hi.z+reach)continue;
      const a=e.a,v=e.d;cD.set(x-a.x,y-a.y,z-a.z);const t=clamp(cD.dot(v)/e.l2);cD.addScaledVector(v,-t);const l=cD.length();if(l>R1*2.2)continue;
      cA.copy(a).addScaledVector(v,t).sub(ox);cA.addScaledVector(ux,-cA.dot(ux)).normalize();const al=1-smooth(.55,.85,Math.abs(cA.dot(v))/e.l),dn=cD.dot(cA),la=Math.sqrt(Math.max(0,l*l-dn*dn));
      if(al>0&&la<R1){const m=(Math.sqrt(R1*R1-la*la)-dn)*al;if(m>0){A[k]+=cA.x*m;A[k+1]+=cA.y*m;A[k+2]+=cA.z*m}}
      if(al<1&&l<R1){const m=(R1/(l||1)-1)*(1-al);A[k]+=cD.x*m;A[k+1]+=cD.y*m;A[k+2]+=cD.z*m}}};
    // and off the trunk, however far an arm goes back
    const T0=this.T0||(this.T0=[V3(),V3(),V3(),V3()]);r.world(1,0,0,0,T0[0]);for(let i=1;i<4;i++)r.world(1,i===1?1:0,i===2?1:0,i===3?1:0,T0[i]).sub(T0[0]);const cz=h.c[1][2],O=T0[0],U=T0[1],V=T0[2],W=T0[3],ss=S*S;
    const trunk=(A,k,e)=>{if(!TK)return;
      const X=A[k]-O.x,Y=A[k+1]-O.y,Z=A[k+2]-O.z,y=(X*V.x+Y*V.y+Z*V.z)/ss;
      if(y<TK[2][3]-.16||y>TK[0][3])return;
      const x=(X*U.x+Y*U.y+Z*U.z)/ss,z=(X*W.x+Y*W.y+Z*W.z)/ss;
      const t=clamp((TK[0][3]-y)/(TK[0][3]-TK[2][3]))*2,i=Math.min(1,Math.floor(t)),a=TK[i],b=TK[i+1],f=t-i,rx=lerp(a[0],b[0],f)+e,zf=lerp(a[1],b[1],f)-cz,zb=lerp(a[2],b[2],f)-cz,m=(zf+zb)/2,rz=(zf-zb)/2+e;
      if(Math.abs(x)>Math.abs(rx)||Math.abs(z-m)>Math.abs(rz))return;
      const q=hyp(x/rx,(z-m)/rz);if(q<1&&q>.05){const g=1/q-1,dx=x*g*S/S,dz=(z-m)*g;A[k]+=U.x*dx+W.x*dz;A[k+1]+=U.y*dx+W.y*dz;A[k+2]+=U.z*dx+W.z*dz}};
    for(let k=C*6;k<p.length;k+=3)trunk(p,k,.012);
    for(let k=C*6;k<p.length;k+=3)push(p,k,.034*smooth(.25,.7,Math.floor(k/3/C)/6)+.004);
    this.draw();const P1=this.out.p.array,P2=this.lin.p.array;for(let k=this.nc*12;k<P1.length;k+=3){const m=smooth(.25,.6,Math.floor(k/3/this.nc)/14);trunk(P1,k,.012);trunk(P2,k,.004);push(P1,k,.050*m-.024);push(P2,k,.050*m-.033)}}
}
f.cape=[{cls:Capelet,w:.3,h:.5}];
// the pin through the crown, from the eyes and the ears: half its length, height, depth
const PIN=L=>[.0800*H,L.eye[1]+.0690*H,L.ear[2]+.0120*H];
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,d=P.dim,wy=.636*H,ey=c[4][1],hy=c[5][1];
  // skirts follow the thigh, below the knee the shin; behind they fall straight from the hip to the calf; the middle in front and behind has bones of its own
  // the trunk in its armour, for the cape to keep off: half width, front, back at three heights
  TK=[.80,.74,.68].map(y=>[h.P(1,y*H,0,.020)[0],h.P(1,y*H,PI2,.020)[2],h.P(1,y*H,-PI2,.020)[2],y*H-c[1][1]]);
  const w0=p=>{const y=p[1],l=p[0]>0,x=smooth(0,.125,Math.abs(p[0])),k=x*smooth(d.hip+.09,d.hip-.17,y);return p[2]<-.012*H?[BK,l?WL:WR,k*.86]:y>.30*H?[FR,l?TL:TR,k*.94]:[FR,l?SL:SR,x*lerp(.94,.86,smooth(.30*H,.16*H,y))]};
  // angles that share the way round evenly, for plates of one width
  const share=(at,a0,a1,n)=>{const A=[],D=[0];let p=at(a0);A.push(a0);for(let i=1;i<=160;i++){const a=lerp(a0,a1,i/160),q=at(a);D.push(D[i-1]+hyp(q[0]-p[0],q[2]-p[2]));A.push(a);p=q}const r=[];for(let k=0,i=0;k<=n;k++){const t=D[160]*k/n;while(i<159&&D[i+1]<t)i++;r.push(lerp(A[i],A[i+1],clamp((t-D[i])/(D[i+1]-D[i]||1))))}return r};
  // one row of lacquered slats and the pale lacing that holds it to the row above. at(a,y,e): the surface
  const slats=(at,A,y0,y1,o={})=>{const n=A.length-1;for(let i=0;i<n;i++){const g=.035,a0=lerp(A[i],A[i+1],g),a1=lerp(A[i],A[i+1],1-g),k=.90+.2*hash2(i*3+1,y0*97|0);
      h.grid(1,o.nv||1,(u,v)=>at(lerp(a0,a1,u),lerp(y0,y1,v),lerp(.001,.0075,v)),{flip:true,th:.004,c:dim3(LACQ,k),mat:M.skin,ao:(u,v)=>.62+.38*smooth(0,.5,v),bone:o.bone})}
    if(o.gold!==0){const a0=A[0],a1=A[n],q=Math.max(16,n);h.grid(q,1,(u,v)=>at(lerp(a0,a1,u),y1+(v?-.0030:.0030),.0095),{flip:true,c:BRONZE,mat:M.metal,uv:old,bone:o.bone,close:o.close})}};
  const laces=(at,A,y,l,o={})=>{for(let i=0;i<A.length-1;i++){const a=(A[i]+A[i+1])/2;if(o.skip&&o.skip(a))continue;const p=at(a,y,.0135),n=nz([p[0],0,p[2]*1.8]);h.lock([[0,l],[.004,0],[0,-l]].map(([e,q])=>{const r=at(a,y+q,.0115+e);return r}),t=>t<.01||t>.99?.0046:.0066,{c:0x9c8b72,mat:CL,uv:null,d:.6,m:4,n:2,up:n,bone:o.bone})}};
  const ln=h.hairline({K:[[-.2,-.046],[-.030,-.043],[-.021,-.034],[-.0165,-.014],[-.0135,.004],[-.008,.0150],[.002,.0165],[.0085,.012],[.0125,-.006],[.0165,-.002],[.0225,.004],[.029,.009],[.036,.017],[.043,.027],[.050,.0365],[.058,.041],[.09,.0385]]}),bun=[0,L.eye[1]-.020*U,L.back+.014*U];
  // ---- skin that shows: neck, ears, the jaw behind the mask
  // the neck is cut here, with an even shade: the painted hollows of the bare body show as teeth on it
  const ear=v=>Math.abs(v.r[0])<L.skull*.9?-U:(1-hyp((v.r[2]-L.ear[2]+.002*U)/(.0140*U),(v.r[1]-L.eye[1]+.006*U)/(.0215*U)))*.012*U,neck=(lo,c0)=>h.cut('rest',{keep:v=>v.arm>.35?-1:v.y-lo,c:v=>dim3(c0,1-.20*smooth(L.menton-.020*U,L.menton+.004*U,v.r[1]-.35*(L.chin[2]-v.r[2]))),mat:M.skin,ao:.92});
  neck(.822*H,SKIN);h.head(SKIN,{brow:0,mouth:0,eyes:0,keep:v=>Math.min(Math.max(.010*U-ln(v),ear(v)),Math.max(L.ear[2]+lerp(.045,.016,smooth(-.022,-.050,(v.r[1]-L.eye[1])/U))*U-v.r[2],Math.min(L.menton+.006*U-v.r[1],L.ear[2]+.046*U-v.r[2])))});h.hands(SKIN,{L:'r',R:'g'});
  // ---- boots, black, a gilt line round the sole
  const toe=v=>smooth(c[11][2]+.10,c[11][2]+.20,v.z);
  h.cut('shell',{keep:v=>v.arm>.4?-1:.36*H-v.y,c:v=>dim3(v.y>.30*H?ROBE:0x47423e,1-.3*bump(v.y,.052*H,.006)),off:v=>.007+.006*smooth(.06,.01,v.y)+.012*toe(v)*smooth(0,.02,v.y)+(v.y<.30*H&&v.y>.05*H?.0035*Math.sin(v.y*62+Math.sin(v.a)*2.2):0),mat:v=>v.y>.30*H?CL:M.skin});
  h.cut('shell',{keep:v=>v.arm>.4?-1:.020-v.y,c:v=>v.y>.012&&v.ny<.45?hex(GOLD):hex(0x383230),off:v=>.0195+.005*toe(v),mat:M.skin});
  // ---- the robe: trunk and sleeves, blown out over the bracers
  h.cut('shell',{keep:v=>v.arm>.5?Math.min(1.19-v.s,v.s-.03):Math.min(v.y-(wy-.03),v.y>.75*H?.105*H-Math.abs(v.x):1,(v.z>.01?Math.min(.862*H,.822*H+Math.abs(v.x)*1.25):.862*H)-v.y),sub:1,where:v=>v.arm>.4&&v.s>.70,c:v=>dim3(ROBE,v.arm>.5?(1-.25*smooth(1.02,1.18,v.s))*(1-.34*smooth(.2,-.9,Math.sin(v.s*21+Math.sin(v.a+.6)*2.1))*smooth(.6,.85,v.s)):1),mat:CL,off:v=>{if(v.arm<.5)return .006-.018*smooth(.822*H,.808*H,v.y)*smooth(.086*H,.076*H,Math.abs(v.x));const s=v.s,a=v.a,k=bump(s,.98,.26);return .008+.014*k+.008*bump(s,1.08,.05)+.006*Math.sin(s*21+Math.sin(a+.6)*2.1)*k*(.6+.4*Math.cos(a-1.2))+.006*Math.sin(a*3+s*8)*k}});
  // ---- bracers: lacquer, gilt at the edge, two pale cords; linen at the wrist
  for(const q of[3,6]){const y0=ey-.055,y1=hy+.050;
    h.wrap(q,[[y0+.004,.004],[y0,.012],[lerp(y0,y1,.4),.0095],[y1,.0085],[y1-.002,.003]],{seg:18,fine:1,c:LACQ,mat:M.metal,uv:old,disp:a=>.0035*Math.max(0,1-Math.abs(angDiff(a,PI2))*1.6)});
    for(const[y,w,e,cc,m]of[[y0-.004,.0042,.0145,GOLD,1],[y1+.004,.0036,.0115,GOLD,1],[lerp(y0,y1,.34),.0055,.0135,LINEN,0],[lerp(y0,y1,.40),.0045,.0130,LINEN,0],[lerp(y0,y1,.80),.0055,.0120,LINEN,0]])h.wrap(q,[[y+w,e-.004],[y,e],[y-w,e-.004]],{seg:18,c:cc,mat:m?M.metal:CL,uv:m?old:null});
    h.wrap(q,[[y1+.002,.004],[y1-.006,.010],[y1-.020,.0085],[y1-.034,.009],[y1-.036,.004]],{seg:16,c:LINEN,mat:CL,disp:(a,v)=>.0015*Math.sin(a*5+v*9)})}
  // ---- breast and back: rows of slats, the upper two cut out for the arms
  const T=(a,y,e)=>h.P(1,y,a,.012+e),bt=h.wt(1,{}),ys=[.8195,.7930,.7560,.7200,.6845,.6575,.624].map(x=>x*H);
  for(let r=0;r<6;r++){const y0=ys[r]+(r?.010:0),y1=ys[r+1],half=r<1?.074*H:r<2?.080*H:0,ym=(y0+y1)/2;
    if(half)for(const m of[PI2,PI*1.5]){const dl=x=>{let a=0;while(a<1.5&&Math.abs(T(m-a,ym,0)[0])<half)a+=.01;return a},w=dl();const A=share(a=>T(a,ym,0),m-w,m+w,r<1?6:7);slats(T,A,y0,y1,{bone:bt});if(r<5)laces(T,A,y1,.0165,{bone:bt});if(!r){h.grid(16,1,(u,v)=>T(lerp(m-w,m+w,u),y0+(v?-.0035:.003),.010),{flip:true,th:.004,c:GOLD,mat:M.metal,uv:old,bone:bt})}}
    else{const A=share(a=>T(a,ym,0),PI2,PI2+TAU,24);slats(T,A,y0,y1,{bone:bt,gold:r<5?1:0});if(r<5)laces(T,A,y1,r<4?.0165:.011,{bone:bt})}}
  // ---- skirts of slats, then the long black one. half axes at a height: across, forward, back
  const K=[[.650,.086,.0640,.0640],[.6200,.090,.0660,.0660],[.5865,.0985,.0690,.0730],[.5430,.1100,.0720,.0800],[.4970,.1190,.0745,.0855],[.4286,.1275,.0780,.0900],[.3887,.1330,.0800,.0920],[.3316,.1410,.0830,.0950],[.20,.144,.0840,.0930],[.10,.150,.0920,.0900]];
  const ax=(y,k)=>{const t=y/H;let i=0;while(i<K.length-2&&t<K[i+1][0])i++;const u=(K[i][0]-t)/(K[i][0]-K[i+1][0]);return lerp(K[i][k],K[i+1][k],u)*H};
  const S=(a,y,e)=>{const x=Math.cos(a),z=Math.sin(a);return[x*(ax(y,1)+e),y,z*(ax(y,z>0?2:3)+e)-.004]};
  {const A=share(a=>S(a,.45*H,0),PI2,PI2+TAU,26),o={bone:w0};
    const A2=A.slice(0,-1).map((a,i)=>(a+A[i+1])/2);A2.push(A2[0]+TAU);
    slats((a,y,e)=>S(a,y,e-.006),A2,.445*H,.3887*H,o);slats((a,y,e)=>S(a,y,e-.006),A2,.395*H,.3316*H,o);laces((a,y,e)=>S(a,y,e-.006),A2,.3887*H,.0185,o);
    for(const[y0,y1,l]of[[.640,.5865,.0165],[.5925,.5430,.0175],[.549,.497,.018],[.503,.4286,0]]){slats((a,y,e)=>S(a,y,e+.004),A,y0*H,y1*H,o);if(l)laces((a,y,e)=>S(a,y,e+.004),A,y1*H,l,o)}}
  // fine pleats that open towards the hem
  {const nu=96,n=16,hem=a=>(.106+.006*Math.sin(a*3+1)+.004*Math.sin(a*7))*H,fo=a=>{const q=a*n+Math.sin(a*2+1)*.8;return Math.sin(q+.55*Math.sin(q))};
    h.grid(nu,7,(u,v)=>{const a=u*TAU,t=Math.pow(v,.9),y=lerp(.46*H,hem(a),t),p=S(a,y,-.024+.024*smooth(.2,.55,v)+(.004+.026*smooth(.25,.85,v))*fo(a));return p},{close:true,flip:true,mat:CL,c:(u,v)=>dim3(SKIRT,(1.04-.05*v)*lerp(1,.62+.46*smooth(-.8,.4,fo(u*TAU)),smooth(.1,.5,v))),bone:w0})}
  // ---- the collars: linen, then the black robe, his left over his right
  // a line drawn on the body seen from in front (or behind): shares of the height across and up
  const on=(x,y,e)=>{let a=0;while(a<1.45&&(h.R(1,y*H,PI2-Math.sign(x)*a)+.006)*Math.sin(a)<Math.abs(x)*H)a+=.01;return[PI2-Math.sign(x)*a,y*H,e]};
  const turn=(L)=>{for(let i=1;i<L.length;i++)while(L[i][0]<L[i-1][0]-.2)L[i][0]+=TAU;return L};
  const col=(x0,y0,xs,ys,yb,w,cc,e,up=0)=>{const Z=[on(x0,y0,up)],n=5;for(let i=1;i<=n;i++){const t=i/n;Z.push(on(lerp(x0,-xs,t),lerp(y0,ys,Math.pow(t,1.15)),up))}Z.push([PI*1.22,lerp(ys,yb,.6)*H,0],[PI*1.5,yb*H,0],[PI*1.78,lerp(ys,yb,.6)*H,0]);for(let i=n;i>=0;i--){const t=i/n;Z.push(on(lerp(-x0,xs,t),lerp(y0,ys,Math.pow(t,1.15)),up+.004))}h.strap(1,turn(Z),w,{e,c:cc,mat:CL,th:.005,n:32,bone:B.ch})};
  col(.010,.826,.036,.876,.884,.0115,LINEN,.006);col(.020,.806,.049,.862,.870,.021,BLK,.019,.001);
  // ---- the sash: wound three times, a knot, one broad end that lies on the slats
  h.wrap(1,[[.6525*H,.012],[.651*H,.020],[.644*H,.0245],[.636*H,.023],[.628*H,.026],[.622*H,.021],[.620*H,.012]],{seg:40,fine:2,mat:CL,c:(u,v)=>dim3(LINEN,.80+.20*Math.abs(Math.sin(v*PI*3+Math.sin(u*TAU*2)*.6))),disp:(a,v)=>.0045*Math.abs(Math.sin(v*PI*3+Math.sin(a*2)*.6+.2)),bone:h.wt(1,{})});
  const kz=S(PI2,.637*H,.036)[2];
  h.grid(14,8,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,r=1+.13*Math.sin(a*2+v*8);return[Math.cos(a)*Math.cos(e)*.031*r,.6375*H+Math.sin(e)*.033,kz+Math.sin(a)*Math.cos(e)*.021*r]},{close:true,c:(u,v)=>dim3(LINEN,.86+.16*Math.sin(u*TAU*2+v*8)),mat:CL,bone:B.hip});
  // x of the edges at places down the tail, as shares of the height; the end is cut slantwise
  const tail=(X0,X1,Y0,ph,z,dp)=>{const at=(L,v)=>{const k=v*(L.length-1),i=Math.min(L.length-2,Math.floor(k));return lerp(L[i],L[i+1],smooth(0,1,k-i))};h.grid(14,18,(u,v)=>{const x0=at(X0,v)*H,x1=at(X1,v)*H,x=lerp(x0,x1,u),y=lerp(.634*H,(Y0(u))*H,v),a=Math.atan2(S(PI2,y,0)[2],x),b=S(a,y,z+.010*v),q=u*TAU*1.5+ph+.5*Math.sin(v*4),fo=dp*Math.sin(q+.4*Math.sin(q))*(.35+.65*smooth(0,.4,v));return[x,y,Math.max(b[2],.02)+fo+dp]},{flip:false,th:.005,mat:CL,c:(u,v)=>{const q=u*TAU*1.5+ph+.5*Math.sin(v*4);return dim3(LINEN,(1-.05*v)*(.86+.17*Math.sin(q+.4*Math.sin(q)+.5)))},cb:LINEN2,ao:(u,v)=>.72+.28*smooth(0,.12,v),/* one piece of cloth: it must not be pulled apart by both legs */bone:(p,u,v)=>{const m=(at(X0,v)+at(X1,v))/2*H;return w0([m+(p[0]-m)*.3,p[1],p[2]])}})};
  tail([-.012,-.022,-.029,-.036],[-.002,-.004,-.007,-.004],u=>lerp(.338,.292,u),.6,.020,.007);tail([-.010,-.016,-.024,-.029],[.013,.022,.034,.043],u=>u<.72?lerp(.272,.241,u/.72):lerp(.241,.258,(u-.72)/.28),2.4,.030,.012);
  // ---- the tie of the cape: a flat knot, two loops, two cords that hang to the skirts and end in tassels
  {const kt=on(0,.8130,0),k0=h.P(1,kt[1],kt[0],.050),bx=k0[2],cordc=0xc0b19c,rope=(P,w,o={})=>h.lock(P,typeof w==='function'?w:()=>w,{c:cordc,mat:CL,uv:null,d:.85,m:6,n:P.length*2,up:[0,0,1],bone:B.ch,...o});
    for(const q of[1,-1]){rope([[0,0],[.018,.006],[.036,.009],[.046,.002],[.040,-.008],[.024,-.007],[.004,-.001]].map(([x,y])=>[q*x*H,k0[1]+y*H,bx-.10*x*H*Math.abs(x)*12+.006]),.0078);
      rope([[-.010,.006],[.004,.009],[.010,.001],[.003,-.008],[-.008,-.006]].map(([x,y],i)=>[q*x*H,k0[1]+y*H,bx+.012+.006*(i%2)]),.0080);
      // from the knot over the breast and the sash
      const Y=[.808,.770,.720,.670,.637,.600,.550,.500,.452],X=[.003,.0075,.011,.013,.015,.020,.027,.032,.034],pts=Y.map((y,i)=>{const x=q*X[i]*H,yy=y*H,a=PI2-q*Math.atan2(X[i],.075),z=y>.60?Math.max(h.P(1,yy,a,.034)[2],y<.655?kz+.010:0,.0):S(a,yy,.026)[2];return[x,yy,z+.012]});for(let g=0;g<2;g++)for(let i=1;i<pts.length-1;i++)pts[i][2]=Math.max(pts[i][2],(pts[i-1][2]+pts[i+1][2])/2);
      const wb=p=>p[1]>.62*H?[B.ch,B.hip,smooth(.72*H,.63*H,p[1])]:[B.hip,FR,smooth(.62*H,.52*H,p[1])];rope(pts,.0066,{bone:wb,n:20,c:u=>dim3(cordc,1)});
      const e=pts[8],tn=(y,r)=>(u)=>[e[0]+Math.cos(u*TAU)*r,e[1]+y,e[2]+Math.sin(u*TAU)*r*.8],TL1=[[.004,.004],[-.004,.0135],[-.016,.0145],[-.024,.0105],[-.030,.0130],[-.075,.0180],[-.122,.0225]];h.grid(16,6,(u,v,i,j)=>{const[y,rr]=TL1[j];return tn(y,rr*(j>3?(i&1?.86:1.05):1))(u)},{close:true,flip:false,c:(u,v)=>dim3(cordc,v>.55?(Math.round(u*16)&1?.72:1.02):v>.4?.75:1),mat:CL,bone:[B.hip,FR,1]});h.grid(16,1,(u,v)=>tn(-.122,v?0:.0215)(u),{close:true,flip:false,c:dim3(cordc,.5),mat:CL,bone:[B.hip,FR,1]})}}
  // ---- hair combed up under the crown from the nape and the temples
  const zc=L.ear[2]+.006*H,eY=L.eye[1],up0=[0,eY+.075*H,zc-.012*H];
  const lk=v=>Math.min(ln(v),-ear(v),eY+.062*H-v.r[1],L.ear[2]+.045*U-v.r[2]);h.cap(lk,{to:up0,edge:.004*U,sub:0,c:HAIR,off:v=>.0075*U,n:31,rough:.3});
  for(const q of[-1,1])for(const[x,y,z,w,x1,z1]of[[.040,.030,.030,.0065,.036,.030],[.0425,.026,.018,.0070,.041,.016],[.0435,.021,.004,.0075,.043,.002],[.0435,.012,-.009,.0075,.042,-.012],[.0425,.000,-.019,.0080,.037,-.026],[.038,-.018,-.028,.0080,.030,-.036],[.030,-.032,-.036,.0080,.021,-.042],[.020,-.040,-.041,.0080,.012,-.046],[.008,-.043,-.043,.0080,.004,-.048]])h.comb(h.at(q*x,y,z),h.at(q*x1,.062,z1),t=>w*U*(.45+.55*smooth(0,.3,t)),{c:dim3(HAIR,.9+.3*hash2(x*1e3|0,q+3)),lift:t=>.0045+.004*smooth(0,.3,t),d:.26,n:7});
  // ---- the crown: a band with two gilt edges, over it black gauze on six ribs that curls over at the back
  {const gl=()=>[.8,0,1],G1=0xa07c46,rr=(k,x)=>Math.sign(x)*Math.pow(Math.abs(x),k);
    // the band: [half width, front, back] at its lower and upper edge, heights from the eyes
    const band=(a,v,e=0)=>{const sn=Math.sin(a),f=(sn+1)/2,w=lerp(.0482,.0470,v)*H+e,zf=lerp(.0600,.0510,v)*H+e,zb=lerp(-.0530,-.0515,v)*H-e,m=(zf+zb)/2,r=(zf-zb)/2;return[Math.cos(a)*w,eY+(lerp(lerp(.0290,.0500,Math.pow(f,.9)),lerp(.0530,.0710,f),v))*H,zc+m+sn*r]};
    h.grid(36,3,(u,v)=>band(u*TAU,v,.0012*H*Math.sin(v*PI)),{close:true,flip:false,c:(u,v)=>dim3(BLK,1.0+.12*v),mat:CL,th:.004*U});
    for(const v of[0,1]){const R=Array.from({length:37},(_,i)=>band(i/36*TAU-PI2,v,.0010*H));h.lock(R,()=>.0030*U,{c:G1,mat:M.metal,uv:gl,d:1,m:5,n:36,up:(t,p)=>nz([p[0],0,p[2]-zc])})}
    // the gauze: sections that open like a fan from the band to the tip. F: the line of its front, K: of its back
    const F=[[.0480,.0700],[.0415,.0880],[.0290,.1030],[.0080,.1145],[-.0230,.1190],[-.0520,.1155],[-.0710,.1070],[-.0775,.0950]],K=[[-.0500,.0540],[-.0510,.0690],[-.0550,.0800],[-.0600,.0860],[-.0650,.0885],[-.0690,.0890],[-.0715,.0885],[-.0725,.0875]],WD=[.0455,.0462,.0470,.0478,.0488,.0496,.0500,.0496];
    const cu=(L,t)=>{const k=clamp(t)*(L.length-1),i=Math.min(L.length-2,Math.floor(k)),f=k-i,g=j=>L[clamp(j,0,L.length-1)],q=n=>{const a=[].concat(g(i-1))[n],b=[].concat(g(i))[n],c=[].concat(g(i+1))[n],d=[].concat(g(i+2))[n];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f)};return[].concat(L[0]).map((_,n)=>q(n))};
    const sec=(t,a,e=0)=>{const f=cu(F,t),k=cu(K,t),w=cu(WD,t)[0],c1=rr(.62,Math.cos(a)),s1=rr(.62,Math.sin(a)),m=[(f[0]+k[0])/2,(f[1]+k[1])/2],d=[(f[0]-k[0])/2,(f[1]-k[1])/2],l=hyp(...d)||1;return[(s1*(w+e))*H,eY+(m[1]+d[1]*c1+d[1]/l*c1*e)*H,zc+(m[0]+d[0]*c1+d[0]/l*c1*e)*H]};
    h.grid(36,16,(u,v)=>sec(v,u*TAU),{close:true,flip:false,c:(u,v)=>dim3(0x2b2927,.92+.22*Math.max(0,Math.cos(u*TAU))),mat:CL});
    h.grid(36,1,(u,v)=>{const a=sec(1,u*TAU),m=sec(1,PI2),n=sec(1,-PI2);return v?[0,(m[1]+n[1])/2,(m[2]+n[2])/2]:a},{close:true,flip:false,c:0x1c1a19,mat:CL});
    // the ribs keep their place across him, from the band over the top to the lip
    for(const x of[-.0385,-.0240,-.0080,.0080,.0240,.0385]){const P=[];for(let i=0;i<=16;i++){const t=i/16,w=cu(WD,t)[0],a=Math.asin(Math.min(.995,Math.pow(Math.abs(x)*(1+.06*t)/w,1/.62)))*Math.sign(x);P.push(sec(t,a,.0006))}h.lock(P,()=>.0026*U,{c:G1,mat:M.metal,uv:gl,d:1,m:4,n:16,up:(t,p)=>nz([p[0]*.4,p[1]-eY-.06*H,p[2]-zc+.03*H])})}
    {const R=Array.from({length:37},(_,i)=>sec(1,i/36*TAU,.0004));h.lock(R,()=>.0024*U,{c:G1,mat:M.metal,uv:gl,d:1,m:4,n:36,up:[0,.3,-1]})}
    // the pin, a gilt ball at each end, and what hangs from it
    const[px,py,pz]=PIN(L);h.lock([[-px,py,pz],[0,py,pz],[px,py,pz]],()=>.0026*U,{c:G1,mat:M.metal,uv:gl,d:1,m:6,n:4,up:[0,1,0]});
    const ball=(x,y,z,r,cc,m,b,uv,g=8)=>h.grid(g,g>>1,(u,v)=>{const a=u*TAU,e=(v-.5)*PI;return[x+Math.cos(a)*Math.cos(e)*r,y+Math.sin(e)*r,z+Math.sin(a)*Math.cos(e)*r]},{close:true,flip:true,c:cc,mat:m,bone:b,uv});
    for(const q of[1,-1]){ball(q*px,py,pz,.0062*H,G1,M.metal,B.hd,gl,12);h.lock([[q*(px-.012*H),py,pz],[q*(px-.006*H),py,pz]],()=>.0040*U,{c:G1,mat:M.metal,uv:gl,d:1,m:6,n:1,up:[0,1,0]});for(let i=0;i<13;i++)ball(q*px,py-(.0130+.0104*i)*H,pz,(.0050+.0006*(i/12))*H,BEAD,M.bone,q>0?B.x1:B.x2)}}
  // ---- the mask: a shell of its own, standing off the cheeks, half of it white and half of it grey
  P.face='heng';{const F=G.FACES.heng,W=F.w*H,cy=(F.y+.06*F.h)*H,zE=L.ear[2]+.013*U,cl=.0045*U,mem=new Map();
    const fz=(x,y)=>{const k=Math.round(x*2e4)+','+Math.round(y*2e4);let q=mem.get(k);if(q===undefined){q=h.face(x,Math.max(y,L.menton+.002*U));mem.set(k,q)}return q};
    const top=cy+.534*W*MK,bot=cy-.427*W*MK,FZ=[[0,.157],[.15,.160],[.30,.158],[.45,.157],[.60,.1585],[.72,.1580],[.84,.153],[.94,.141],[1,.122]],front=y=>{const t=clamp((y-bot)/(top-bot));let i=0;while(i<FZ.length-2&&t>FZ[i+1][0])i++;return lerp(FZ[i][1],FZ[i+1][1],(t-FZ[i][0])/(FZ[i+1][0]-FZ[i][0]))};
    const half=y=>{let m=0;for(let i=0;i<37;i++){const a=-PI2+PI*i/36;const Y=cy+Math.sin(a)*RIM[i]*W*MK;if(Math.abs(Y-y)<.012)m=Math.max(m,Math.cos(a)*RIM[i]*W)}return Math.max(m,.012)};
    const edge=y=>{const q=(y-L.eye[1])/U;return zE+U*(q>0?.0345*Math.pow(q/.0615,1.9):.036*Math.pow(-q/.073,2.6))};
    const dome=(x,y)=>{const w=half(y)*1.03,q=clamp(Math.abs(x)/w);const e=edge(y),fr=front(y);return e+(fr-e)*Math.pow(1-Math.pow(q,2.3),.62)};
    const at=(u,v)=>{const a=PI2-u*TAU,s1=Math.asin(Math.sin(a)),i=clamp((s1+PI2)/PI*36,0,36),j=Math.min(35,Math.floor(i)),R=lerp(RIM[j],RIM[j+1],i-j)*W*.985,r=R*Math.pow(v,.9),x=Math.cos(a)*r,y=cy+Math.sin(a)*r*MK;let z=dome(x,y);const g=fz(x,y),near=1-smooth(.016,.034,Math.abs(x)/U);if(g!=null)z=Math.max(z,g+cl*(.6+.4*near));z-=.030*U*Math.pow(smooth(.72,1,v),1.4)*smooth(-.10,-1,Math.sin(a));return[x,y,z]};
    h.grid(32,12,at,{close:true,flip:true,c:(u,v,p)=>hex(p[0]>.0004?0x38373b:0x9a948c),mat:M.face,uv:(u,v,p)=>[0,0,p[0]>.0004?.40:.92],th:.0048*U,cb:0x54483c,mb:M.wood,ao:1});
    // two cords from the holes at its sides, under the ears
    for(const q of[-1,1]){const y=L.eye[1]-.050*U;h.lock([[q*half(y)*.95,y,edge(y)],[q*L.skull*.90,y+.006*U,L.ear[2]+.026*U],[q*L.skull*.99,L.ear[1]-.022*U,L.ear[2]+.004*U]],()=>.0011*U,{c:0x5a4636,mat:M.skin,uv:null,d:.7,m:4,n:6,up:[q,0,0]})}}
};
// the strings of beads hang straight down from the pin, whatever the head does, and swing a little after it
const V=V3(),A=V3(),P0=V3(),E=new THREE.Euler();
const W=V3(),X2=V3(),X3=V3(),DN=V3(0,-1,0),Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),Y=V3(),Z=V3();
const skirts=(r,dt)=>{const b0=r.hm.b,p=r.pos,q=r.q;
  // legs for the skirts: they point where his own do, without their twist; cloth is pushed and never pulled, so the front does not follow a leg that goes back, nor the back one that comes forward, nor a side one that closes
  const D=Math.min(dt||0,.04),sm=r.sk||(r.sk=[V3(0,-1,0),V3(0,-1,0)]),k=D>0?1-Math.exp(-14*D):1,dir=(i,j)=>V.copy(p[j]).sub(p[i]).applyQuaternion(Q1).normalize(),wide=(i,t)=>{W.set(...b0[i+1]);if(t)W.lerp(X2.set(...b0[i+2]),t);W.sub(X2.set(...b0[i])).normalize();V.x=i<12?Math.max(V.x,W.x):Math.min(V.x,W.x)},set=(n,i,j,t)=>{r.bind[n]=b0[i];W.set(...b0[j]);if(t)W.lerp(X2.set(...b0[j+1]),t);W.sub(X2.set(...b0[i])).normalize();q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(W,V.normalize()))};
  Q1.copy(q[0]).conjugate();let zf=-1,zb=1,zm=0,xm=0;for(const[t,s,w,i]of[[TL,SL,WL,9],[TR,SR,WR,12]]){const l=p[i].distanceTo(p[i+1]);p[t].copy(p[i]);dir(i,i+1);V.z=Math.max(V.z,-.12);wide(i);set(t,i,i+1);p[s].copy(V).multiplyScalar(l).applyQuaternion(q[0]).add(p[i]);dir(i+1,i+2);V.z=Math.max(V.z,-.30);wide(i+1);set(s,i+1,i+2);
    X3.copy(p[i+1]).lerp(p[i+2],.6);p[w].copy(p[i]);V.copy(X3).sub(p[i]).applyQuaternion(Q1).normalize();zf=Math.max(zf,V.z);zb=Math.min(zb,V.z);zm+=V.z/2;xm+=V.x/2;V.z=Math.min(V.z,.12);wide(i,.6);set(w,i,i+1,.6)}
  // the middle hangs between them
  const c0=[0,(b0[9][1]+b0[12][1])/2,b0[9][2]];X3.copy(p[9]).add(p[12]).multiplyScalar(.5);for(const[n,o,z]of[[FR,sm[0],Math.max(0,lerp(zm,zf,.6))],[BK,sm[1],Math.min(0,lerp(zm,zb,.6))]]){V.set(xm*.8,-1,z);o.lerp(V.normalize(),k).normalize();r.bind[n]=c0;p[n].copy(X3);q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(DN,o))}};
f.extra=(r,dt)=>{while(r.pos.length<NB){r.pos.push(V3());r.q.push(new THREE.Quaternion());r.sc.push([1,1,1]);r.bind.push([0,0,0])}skirts(r,dt);
  const st=r.bd||(r.bd=[0,1].map(()=>({x:0,z:0,vx:0,vz:0,px:null,pz:0}))),h=r.hm,b=h.b[2],PN=PIN(h.L),D=Math.min(dt||0,.05);
  for(let i=0;i<2;i++){const q=i?-1:1,o=st[i],n=16+i;A.set(q*PN[0],PN[1],PN[2]);V.copy(A).sub(P0.fromArray(b)).applyQuaternion(r.q[2]).add(r.pos[2]);
    const cy=Math.cos(r.yaw||0),sy=Math.sin(r.yaw||0),wx=(r.wx||0)/r.s+V.x*cy+V.z*sy,wz=(r.wz||0)/r.s-V.x*sy+V.z*cy;if(o.px==null||hyp(wx-o.px,wz-o.pz)>.6){o.px=wx;o.pz=wz}
    if(D>0){const ex=clamp(o.px-wx,-.2,.2),ez=clamp(o.pz-wz,-.2,.2);const lx=ex*cy-ez*sy,lz=ex*sy+ez*cy;o.x+=lx*1.6;o.z+=lz*1.6;o.vx+=(-o.x*70-o.vx*5)*D;o.vz+=(-o.z*70-o.vz*5)*D;o.x=clamp(o.x+o.vx*D,-.7,.7);o.z=clamp(o.z+o.vz*D,-.7,.7);o.px=wx;o.pz=wz}
    r.q[n].setFromEuler(E.set(-o.z,0,o.x));const B0=r.bind[n];r.pos[n].set(B0[0]-A.x,B0[1]-A.y,B0[2]-A.z).applyQuaternion(r.q[n]).add(V)}};
}
