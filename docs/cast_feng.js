// 皋, who calls the names of the dead from the roof. An old priest of the thunder on the body of body.js after design/cast/cy-feng
'use strict';
{
const T=THREE,{B,M,W,PAL,F}=G.parts,MO=G.MONSTERS,{nz,horn}=G.sculpt,H=2.05,PI2=PI/2;
const NAVY=0x3f424b,NAVY2=0x34373f,NAVY3=0x25282f,CREAM=0xcabaa6,CREAM2=0xb3a28f,CREAM3=0x8f8172,FB1=0x474a59,FB2=0x747787,FW=0xd8cbbd,HAIR=0xb6a798,HAIR2=0xa39485,HAIR3=0x86786b,BAND=0x6b6a6b,STRAW=0xb0926a,STRAW2=0x86693f,DSKIN=0xa98f70,DINK=0x4a4038,WOOD=0x7d5f43,ROPE=0x6e5138,ROPE2=0x8c6b48,GOLD=0xb8904f,PLATE=0x5b432f;
const bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// the edge of torn cloth: teeth of uneven length, 0 to 1
const tears=(seed,n)=>{const R=RNG(seed),L=[];for(let i=0;i<=n;i++)L.push((i%2?.5:0)+R()*.5);return u=>{const x=clamp(u)*n,i=Math.min(n-1,Math.floor(x));return lerp(L[i],L[i+1],x-i)}};
// how cloth lies when it is thrown over both shoulders: for every direction the way from the neck outwards, then down. at(a,s,e): s along the cloth
const drape=(h,o)=>{const P=h.o,d=h.d,n=d.n,sv=P.sv,[t0,tn]=d.J.t.shell,N=72,Hh=h.H,y0=o.top,y1=o.bot,K=o.k||34,cz=o.cz??0,R=[];const lv=k=>lerp(y0,y1,Math.pow(k/K,1.25));
  const Pt=Array.from({length:K+1},()=>[]);for(let t=t0;t<t0+tn;t+=3)for(const s of[0,n]){const I=[d.ix[t]+s,d.ix[t+1]+s,d.ix[t+2]+s],Y=I.map(i=>sv[i*3+1]),lo=Math.min(...Y),hi=Math.max(...Y);if(hi<y1||lo>y0)continue;for(let k=0;k<=K;k++){const y=lv(k);if(y<lo||y>hi)continue;for(let q=0;q<3;q++){const w=(q+1)%3;if((Y[q]>y)===(Y[w]>y))continue;const f=(Y[q]-y)/(Y[q]-Y[w]);Pt[k].push([lerp(sv[I[q]*3],sv[I[w]*3],f),lerp(sv[I[q]*3+2],sv[I[w]*3+2],f)-cz])}}}
  let last=new Float32Array(N).fill(o.r0??.05);for(let k=0;k<=K;k++){const L=Pt[k].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),r=new Float32Array(N);if(L.length>2){const hull=[];for(const S of[L,L.slice().reverse()]){const m=hull.length;for(const p of S){while(hull.length>=m+2){const a=hull[hull.length-2],b=hull[hull.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)hull.pop();else break}hull.push(p)}hull.pop()}
      for(let i=0;i<N;i++){const a=i/N*TAU,ux=Math.cos(a),uz=Math.sin(a);for(let j=0;j<hull.length;j++){const p=hull[j],q=hull[(j+1)%hull.length],ex=q[0]-p[0],ez=q[1]-p[1],D=ux*ez-uz*ex;if(Math.abs(D)<1e-9)continue;const t=(p[0]*ez-p[1]*ex)/D,g=(p[0]*uz-p[1]*ux)/D;if(t>0&&g>=-1e-6&&g<=1+1e-6)r[i]=Math.max(r[i],t)}}}
    for(let g=0;g<2;g++){const c=r.slice();for(let i=0;i<N;i++)r[i]=Math.max(c[i],(c[(i+1)%N]+c[(i+N-1)%N])/2)}for(let i=0;i<N;i++)r[i]=Math.max(r[i],last[i]*(1+.0));R.push(r);last=r}
  const ds=.012,Ls=[];for(let i=0;i<N;i++){const L=[[R[0][i],y0]];let c=[R[0][i],y0],left=ds;for(let k=1;k<=K;k++){const q=[R[k][i],lv(k)];let l=hyp(q[0]-c[0],q[1]-c[1]);while(l>=left){const f=left/l;c=[lerp(c[0],q[0],f),lerp(c[1],q[1],f)];L.push(c);l-=left;left=ds}left-=l;c=q}Ls.push(L)}
  const one=(i,s)=>{const L=Ls[((i%N)+N)%N],x=clamp(s/ds,0,L.length-1.001),j=Math.floor(x),f=x-j,a=L[j],b=L[j+1];return[lerp(a[0],b[0],f),lerp(a[1],b[1],f),b[0]-a[0],b[1]-a[1]]};
  return{at(a,s,e=0){const x=a/TAU*N,i=Math.floor(x),f=x-i,p=one(i,s),q=one(i+1,s),r=lerp(p[0],q[0],f),y=lerp(p[1],q[1],f),dr=lerp(p[2],q[2],f),dy=lerp(p[3],q[3],f),l=hyp(dr,dy)||1,R=r-dy/l*e;return[Math.cos(a)*R,y+dr/l*e,cz+Math.sin(a)*R]},
    s(a,y){const i=Math.round(a/TAU*N),L=Ls[((i%N)+N)%N];for(let j=0;j<L.length;j++)if(L[j][1]<=y)return j*ds;return(L.length-1)*ds}}};
// a flat strip along points of a surface. S(t) gives [point, outward]
const sash=(h,S,w,o={})=>{const n=o.n||24,m=o.m||2,W0=typeof w==='function'?w:()=>w,C=[],soft=(L,k)=>{for(let g=0;g<k;g++){const M2=L.map(p=>p.slice());for(let i=1;i<L.length-1;i++)for(let q=0;q<3;q++)L[i][q]=M2[i][q]*.5+(M2[i-1][q]+M2[i+1][q])*.25}return L};for(let i=0;i<=n;i++)C.push(S(i/n));const Pc=soft(C.map(c=>c[0].slice()),o.soft??2),Nc=soft(C.map(c=>c[1].slice()),4),G0=[];
  for(let j=0;j<=m;j++){const L=[];for(let i=0;i<=n;i++){const a=Pc[Math.max(0,i-1)],b=Pc[Math.min(n,i+1)],p=Pc[i],t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),s=nz(cr(Nc[i],t)),x=(j/m*2-1)*W0(i/n),r=[0,1,2].map(k=>p[k]+s[k]*x);L.push(o.fit?o.fit(r,i/n,j/m):r)}G0.push(soft(L,o.soft??2))}return h.grid(n,m,(u,v,i,j)=>G0[j][i],{th:.004,...o})};
const cat=(L,t)=>{const k=clamp(t)*(L.length-1),i=Math.min(L.length-2,Math.floor(k)),f=k-i,g=j=>L[clamp(j,0,L.length-1)];return L[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})};
// ---------- bones of his own: the ring and its drums as before, then the long feathers, the coat behind and before, the beard, the tail of hair
const RING=18,DR=19,VF=27,BK=28,FR=29,BD=30,TA=31,NB=32,RR=.176*H,RV=.162*H/* half its height */,RY=.898*H,RZ=-.123*H,DA=[225,180,135,90,45,0,-45].map(x=>x/180*PI),PV={[VF]:[0,.66*H,-.060*H],[BK]:[0,.605*H,0],[FR]:[0,.605*H,0],[BD]:[0,.888*H,.055*H],[TA]:[0,.882*H,-.040*H]};
const q0=new T.Quaternion(),q1=new T.Quaternion(),E=new T.Euler(),v0=V3(),v1=V3(),AY=V3(0,1,0);
class CallRig extends G.FengRig{
  constructor(m,d,s){super(m,d,s);while(this.pos.length<NB){this.pos.push(V3());this.q.push(new T.Quaternion());this.sc.push([1,1,1])}
    this.bind[16]=this.bind[2].slice();this.bind[RING]=[0,RY,RZ];for(let i=0;i<8;i++){const a=DA[i];this.bind[DR+i]=i<7?[Math.cos(a)*RR,RY+Math.sin(a)*RV,RZ]:[0,RY,RZ]}for(const k in PV)this.bind[k]=PV[k];this.sb=this.sv=0;this.ddt=.016;this.rdy=1}
  solve(...a){this.ddt=a[6]||0;return super.solve(...a)}
  drumAt(i,out){return i%8===7?this.world(RING,0,-RV,0,out):super.drumAt(i%8,out)}
  upload(){const up=()=>G.Rig.prototype.upload.call(this);if(!this.rdy)return up();const q=this.q,p=this.pos,b=this.bind,hang=(i,on)=>p[i].set(PV[i][0]-b[on][0],PV[i][1]-b[on][1],PV[i][2]-b[on][2]).applyQuaternion(q[on]).add(p[on]);
    // the mouth, opened from its own middle; the wedge in the left fist
    const k=this.call,L=this.hm.L;q[16].copy(q[2]);this.sc[16][0]=this.sc[16][1]=k+.001;this.sc[16][2]=1;p[16].set(0,(L.lip[1]-b[2][1])*(1-k),0).applyQuaternion(q[2]).add(p[2]);
    const f=this.hm.fist;q[17].copy(q[5]).multiply(q0.setFromEuler(E.set(-1.25,0,0)));p[17].set(f[0],f[1],f[2]).applyQuaternion(q[5]).add(p[5]);this.sc[17].fill(this.wedge);
    // the ring stands on the two straps: its foot goes with the back, and it leans less than he does
    const h=this.hoop;p[RING].set(0,RY-RV-b[1][1],RZ).applyQuaternion(q[1]).add(p[1]);q[RING].copy(q[1]).slerp(q[0],this.hoopUp*.8).multiply(q0.setFromEuler(E.set(this.sway*.4,0,Math.sin(this.spin*5)*.035)));p[RING].add(v0.set(0,RV*h,0).applyQuaternion(q[RING]));this.sc[RING].fill(h);
    for(let i=0;i<8;i++){const j=DR+i,g=this.dr[i];q[j].copy(q[RING]);if(i<7)p[j].set(Math.cos(DA[i])*RR*h,Math.sin(DA[i])*RV*h,0).applyQuaternion(q[RING]).add(p[RING]);else p[j].copy(p[RING]);const w=g<.02?0:i<7?h*(.35+.65*g):h;this.sc[j][0]=this.sc[j][1]=w;this.sc[j][2]=g<.02?0:h}
    // the cloth behind goes with the leg that is behind, the cloth before with the leg in front. in the saddle both lie on the beast
    let bk=0,fr=0;q0.copy(q[0]).conjugate();for(const i of[9,12]){v0.copy(p[i+1]).sub(p[i]).applyQuaternion(q0);const a=Math.atan2(-v0.z,-v0.y);bk=Math.max(bk,a);fr=Math.min(fr,a)}
    const RD=this.ride,dt=Math.min(.05,this.ddt);if(RD){bk=1.05;fr=-1.15}else{bk=Math.max(0,Math.min(1.1,bk)-.16)*.85;fr=Math.min(0,fr+.24)*.95}this.sb=damp(this.sb,bk,14,dt);this.sv=damp(this.sv,RD?.98:bk*.75+.03+.02*Math.sin(this.breath*1.7),9,dt);
    q[BK].copy(q[0]).multiply(q0.setFromEuler(E.set(RD?bk:this.sb,0,0)));hang(BK,0);q[FR].copy(q[0]).multiply(q0.setFromEuler(E.set(fr,0,0)));hang(FR,0);
    q[VF].copy(q[1]).slerp(q[0],.8).multiply(q0.setFromEuler(E.set(this.sv,0,0)));hang(VF,1);
    // hair hangs straight down when there is nothing under it, and lies on him when there is
    v0.copy(AY).applyQuaternion(q[1]);v1.set(0,0,1).applyQuaternion(q[1]);q1.setFromAxisAngle(AY,Math.atan2(v1.x,v1.z));q[BD].copy(q[1]);q[TA].copy(q[1]);if(v0.z>0)q[BD].slerp(q1,.75);else q[TA].slerp(q1,.7);hang(BD,2);hang(TA,2);up()}
}
const f=MO.feng;f.dim=G.bodyDim('gao',H,{hdz:.068,nk:.578});/* an old man's neck: the head goes before the chest */f.rig=()=>CallRig;f.bones=NB;f.cape=[];f.idle=G.calm(G.IDLE.zhui,{fw:.10,y:-.01,p:{c:[.24,-.16,0],hd:[-.12,.16,0]}});f.peel=0;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,sy=c[3][1],ey=c[4][1],hy=c[5][1],by=.639*H,fc=G.FACES.gao.s,sk=(fc[0]<<16)+(fc[1]<<8)+fc[2],mul=(x,k)=>(typeof x==='number'?hex(x):x).map(v=>v*k),mix=(a,b,t)=>{a=typeof a==='number'?hex(a):a;b=typeof b==='number'?hex(b):b;return a.map((x,i)=>x+(b[i]-x)*t)};
  // ---- skin: head, hands, lean forearms, feet
  const ln=h.hairline({up:.014});h.grid=()=>h;/* what lies behind closed lips is made below */
  // skin burnt by the sun, the cheeks hollow under the bone: said through the shading, since the painting covers the plain colour
  h.cut=(q,o)=>{delete h.cut;return h.cut(q,{...o,uv:v=>{const[a,b,k]=o.uv(v),g=(x,w)=>Math.exp(-(x/w)*(x/w));return[clamp(lerp(a,1,.55)+.38*g(Math.abs(v.r[0])-.031*H,.010*H)*g(v.r[1]-L.lip[1]-.014*H,.013*H)),b,k]}})};h.head(sk,{face:'gao',neck:.80*H,tint:(f=>(c,v)=>f(c,v).map((x,i)=>x*[.92,.89,.86][i]))(h.shade(ln)),eyes:0,keep:v=>Math.min(.016*U-ln(v),v.r[2]>.03*H?Math.abs(v.r[1]-.9450*H)-.0105*H:9)});delete h.grid;h.grid(6,2,(u,v)=>{const a=(u-.5)*2;return[a*L.lip[0]*.96,L.lip[1]+(v-.5)*.0075*H,L.lip[2]-(.0052+.0120*a*a)*H]},{flip:true,c:0x7d5246,mat:M.skin,ao:.8});
  const sk2=[.86,.81,.76].map((x,i)=>hex(sk)[i]*x);h.hands(sk2,{L:'g',R:'g'});h.cut('rest',{keep:v=>v.arm>.5?v.s-1.25:v.leg>.5?.105*H-v.y:-1,c:sk2,mat:M.skin});h.cut('foot',{c:mul(sk2,1.12),mat:M.skin});
  // ---- sandals of straw rope
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.016-v.y,.25-v.ny),c:STRAW,off:.0150,mat:M.cloth});
  {const V=P.sv,ix=h.d.ix,Tr=[];for(const g of['foot','rest']){const[a,n]=h.d.J.t[g];for(let t=a;t<a+n;t+=3){const I=[ix[t]*3,ix[t+1]*3,ix[t+2]*3];if(V[I[0]+1]<.10*H)Tr.push(I)}}
    // where a line from outside first meets the foot
    const hit=(o,d)=>{let m=9;for(const[a,b,e]of Tr){const e1=[V[b]-V[a],V[b+1]-V[a+1],V[b+2]-V[a+2]],e2=[V[e]-V[a],V[e+1]-V[a+1],V[e+2]-V[a+2]],p=cr(d,e2),D=e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2];if(Math.abs(D)<1e-12)continue;const t=[o[0]-V[a],o[1]-V[a+1],o[2]-V[a+2]],u=(t[0]*p[0]+t[1]*p[1]+t[2]*p[2])/D;if(u<0||u>1)continue;const q=cr(t,e1),v=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])/D;if(v<0||u+v>1)continue;const w=(e2[0]*q[0]+e2[1]*q[1]+e2[2]*q[2])/D;if(w>0&&w<m)m=w}return m<9?m:null};
    const fx=.061*H,rope=(A,w,o={})=>{for(const sd of[1,-1])h.lock(A.map(p=>[p[0]*sd,p[1],p[2]]),()=>w,{c:o.c||STRAW,mat:M.cloth,uv:null,d:.9,m:3,n:o.n||A.length+3,bone:sd>0?B.oL??11:B.oR??14,...o})};
    const over=(z0,z1,k)=>{const A=[];for(let i=0;i<=8;i++){const t=i/8,a=PI*(.03+.94*t),z=lerp(z0,z1,t)*H,d=[-Math.cos(a),-Math.sin(a),0],o=[fx-d[0]*.09*H,.006*H-d[1]*.09*H,z],m=hit(o,d)??.05*H;A.push([o[0]+d[0]*(m-k),Math.max(.004,o[1]+d[1]*(m-k)),z])}return A};
    for(const[a,b,k]of[[.070,.078,.004],[.012,.062,.005],[.060,.010,.008],[-.012,.030,.006]])rope(over(a,b,k),.0062);
    for(const y of[.058,.069]){const A=[];for(let i=0;i<=10;i++){const a=i/10*TAU,d=[-Math.cos(a),0,-Math.sin(a)],o=[c[11][0]-d[0]*.08*H,(y+.004*Math.sin(a*2+y*90))*H,c[11][2]-.004*H-d[2]*.08*H],m=hit(o,d)??.055*H;A.push([o[0]+d[0]*(m-.004),o[1],o[2]+d[2]*(m-.004)])}rope(A,.0062)}
    // the rope round the sole
    {const A=[];for(let i=0;i<=18;i++){const a=i/18*TAU,o=[fx+Math.cos(a)*.05*H,.010*H,.030*H+Math.sin(a)*.12*H],d=nz([fx-o[0],0,.030*H-o[2]]),m=hit(o,d)??.04*H;A.push([o[0]+d[0]*(m-.010),.010,o[2]+d[2]*(m-.010)])}rope(A,.0115,{n:26,m:4,d:.95,c:(u,v)=>hex(Math.round(v*26)%2?STRAW2:STRAW)})}}
  // ---- the body of the coat, closed left over right, and its collars
  h.cut('shell',{keep:v=>v.arm>.5?.35-v.s:Math.min(v.y-(by-.03),.846*H-v.y,v.z>0?.795*H+Math.abs(v.x)*1.5-v.y:9),mat:M.skin,c:NAVY,off:v=>.008+.009*bump(v.y,by+.05,.035)*(1+.6*Math.sin(v.a*9+v.y*18))+.003*Math.sin(v.a*6+v.y*22)});
  const TT=(a,y,e)=>h.P(1,y,a,e),nr=p=>nz([p[0],0,p[2]-.01*H]),nk=(a,y,e)=>{const t=smooth(.846*H,.820*H,y),q=TT(a,Math.min(y,.836*H),e),r=[Math.cos(a)*(.0330*H+e),y,.0135*H+Math.sin(a)*(.0350*H+e)];return[lerp(r[0],q[0],t),y,lerp(r[2],q[2],t)]};
  const collar=(q,L0,w,o)=>sash(h,t=>{const[a,y,e]=cat(L0,t),A=q>0?a:PI-a,p=nk(A,y,e);return[p,nz([Math.cos(A),.25+.5*smooth(.835*H,.85*H,y),Math.sin(A)])]},w,{bone:B.ch,...o});
  for(const[q,e]of[[-1,.004],[1,.008]]){collar(q,[[-PI2-.05,.862*H,e],[-.75,.865*H,e],[-.05,.866*H,e],[.55,.852*H,e],[1.02,.832*H,e],[PI2+.02,.800*H,e-.002],[PI2+.30,.780*H,e-.006]],.0190,{c:CREAM,mat:M.skin,n:18,flip:q<0});
    collar(q,[[-PI2-.05,.852*H,e+.010],[-.75,.855*H,e+.010],[-.05,.856*H,e+.010],[.50,.840*H,e+.010],[.92,.818*H,e+.010],[PI2-.10,.784*H,e+.008],[PI2+.24,.750*H,e+.004]],.0250,{c:NAVY2,mat:M.skin,n:18,flip:q<0})}
  // ---- white straps, crossed on the breast. they carry the ring
  const FT=e=>r=>{const m=h.prof(1,r[1]),q=TT(Math.atan2(r[2]-m.cz,r[0]-m.cx),r[1],e);return q},seek=(S,x,a0,a1)=>{let m=9,q=0;for(let i=0;i<=60;i++){const a=lerp(a0,a1,i/60),d=Math.abs(S(a)-x);if(d<m){m=d;q=a}}return q},line=(L0,e)=>t=>{const[x,y]=cat(L0,t),Y=y*H,a=seek(a=>TT(a,Y,e)[0],x*H,.15,PI-.15),p=TT(a,Y,e);return[p,nr(p)]};
  for(const[q,e]of[[-1,.017],[1,.024]])sash(h,line([[.052,.834],[.040,.805],[0,.735],[-.034,.697],[-.060,.664]].map(([x,y])=>[x*q,y]),e),.0265,{c:CREAM,mat:M.skin,n:16,m:3,fit:(f=>r=>r[1]>.808*H?r:f(r))(FT(e)),soft:5,bone:B.ch,flip:q>0});
  for(const q of[-1,1]){const bz=y=>{let m=9;for(let i=0;i<30;i++){const p=TT(-PI2+i/30*1.35,y*H,.030);if(Math.abs(p[0]-.064*H)<.006*H)m=Math.min(m,p[2])}return m/H},tp=(h.top(.060*H)+.010)/H,S=[[.060,tp-.012,.006],[.061,tp-.002,-.012],[.063,tp-.009,-.031],...[.834,.812,.790].map(y=>[.064,y,Math.min(-.040,bz(y))]),[.064,.764,-.094],[.064,.742,-.1165],[.064,.724,-.120]];sash(h,t=>{const p=cat(S,t),b=cat(S,t+.03),a=cat(S,t-.03),n=nz([0,-(b[2]-a[2]),b[1]-a[1]]);return[[q*p[0]*H,p[1]*H,p[2]*H],n[2]>0&&t>.4?n.map(x=>-x):n[1]<0&&t<=.4?n.map(x=>-x):n]},.0265,{c:CREAM,mat:M.skin,cb:CREAM3,n:16,bone:B.ch,flip:true});
    s.p(B.ch,K=>K.loft([[q*.064*H,.738*H,-.1235*H,.012,0,0,0,.012,0],[q*.064*H,.738*H,-.1275*H,.008,0,0,0,.008,0]],8,GOLD,M.metal,{cap:3}))}
  const sl=q=>p=>[q,q+1,smooth(ey+.07,ey-.06,p[1])];
  // ---- wide sleeves with a pale lining
  for(const q of[3,6]){const bk=a=>.5-.5*Math.sin(a),yh=a=>lerp(.560,.475,Math.pow(bk(a),1.2))*H,y1=.52*H,fold=(a,v)=>(.010*Math.sin(a*4+v*3+q)+.005*Math.sin(a*7-v*7))*smooth(.45,.85,v);
    h.wrap(q,[[sy-.030*H,()=>.014],[sy-.060*H,()=>.018],[lerp(sy,ey,.7),a=>.019+.004*bk(a)],[ey,a=>.026+.014*bk(a)],[lerp(ey,hy,.4),a=>.044+.040*bk(a)],[y1,a=>.062+.050*bk(a)]],{seg:22,fine:2,bone:sl(q),mat:M.skin,c:(u,v)=>mul(NAVY,1-.10*v),cb:NAVY3,disp:fold,dy:(a,v)=>smooth(.45,1,v)*(yh(a)-y1),ao:(u,v)=>.7+.3*smooth(0,.3,v)});
    h.wrap(q,[[.600*H,()=>.022],[.565*H,a=>.026+.010*bk(a)],[.535*H,a=>.032+.020*bk(a)]],{seg:18,fine:1,bone:sl(q),c:CREAM,cb:CREAM3,th:.006,dy:(a,v)=>-.020*H*bk(a)*v,disp:(a,v)=>.004*Math.sin(a*5+q)*v})}
  // ---- the skirt of the coat
  const SY=by-.012,HM=.075*H,F0=[[.072,.058,.015],[.094,.064,.008],[.117,.070,.003],[.127,.074,-.002],[.133,.077,-.005],[.137,.080,-.007],[.140,.083,-.009]],
    fold=(a,t)=>{const q=a*7+Math.sin(a*2.3+.6)*.9;return Math.sin(q*2+Math.sin(q*2)*.6)*.70+Math.sin(q*4.1+1.7+t*.8)*.30},
    skin=(a,y,lay,k=1)=>{const t=clamp((SY-y)/(SY-HM)),[w,d,m]=cat(F0,t),r=k/Math.sqrt((Math.cos(a)/w)**2+(Math.sin(a)/d)**2),R=r*H+lay+(.006+.020*Math.pow(t,.6))*fold(a,t)*k;return[Math.cos(a)*R,y,m*H+Math.sin(a)*R]},
    legs=p=>{const lf=p[0]>0,k=p[1]>c[10][1];return[p[2]>-.012*H?FR:BK,k?(lf?B.tL:B.tR):(lf?B.sL:B.sR),smooth(.63*H,.56*H,p[1])*.86*smooth(.004,.11,Math.abs(p[0]))]},lit=y=>1+.20*smooth(.9,.05,y),OV=[];
  const cloth=(a0,a1,y1,lay,k,o={})=>{const n=o.seg||Math.round(Math.abs(a1-a0)*13),F=(x,t)=>typeof x==='function'?x(t):x,A=(u,v)=>lerp(F(a0,v),F(a1,v),u),ab=OV.slice(),col0=o.c||NAVY;
    h.grid(n,o.rows||12,(u,v)=>{const y=lerp(o.y0||SY,F(y1,u),v);return skin(A(u,v),y,lay*(.3+.7*smooth(0,.1,v)),o.k)},{c:(u,v,p)=>{const a=A(u,v);let q=1;for(const[b0,b1,f]of ab){const w=((a-b0)%TAU+TAU)%TAU;if(w<b1-b0){const g=f(w/(b1-b0))-p[1];if(g>-.02)q=Math.min(q,1-.26*smooth(.10,.01,g))}}return mul(col0,k*q*lit(p[1])*(1+.22*fold(a,(SY-p[1])/(SY-HM))*smooth(.02,.3,v)))},mat:M.skin,cb:o.cb??null,flip:true,th:o.th||0,ao:(u,v,p)=>1-.66*smooth(.2,-.7,fold(A(u,v),(SY-p[1])/(SY-HM)))*smooth(.02,.3,v),bone:legs,close:!!o.close});if(o.ov!==0&&!o.close)OV.push([F(a0,.8),F(a1,.8),typeof y1==='function'?y1:()=>y1])};
  // his right side falls from the opening in a run of folds
  h.grid(9,16,(u,v)=>{const w=Math.sin(v*PI*3.1+.4)*smooth(.25,.55,v)*(1-u),a=PI2+.03+.05*v+.42*smooth(.45,1,v)+(.62-.30*v)*u+.085*w,y=lerp(SY,lerp(.196,.255,u)*H,v);return skin(a,y,.020+.034*(1-u)*smooth(.2,.6,v)*(.5+.5*Math.cos(v*PI*3.1+.4)))},{flip:true,mat:M.skin,c:(u,v,p)=>mul(NAVY,1.03*lit(p[1])*(1-.22*smooth(.35,0,u)*(.5-.5*Math.cos(v*PI*3.1+.4)))),bone:legs});OV.push([PI2+.5,PI2+1.1,()=>.22*H]);
  // over-skirt at the sides, then the long coat, then the pale robe
  cloth(PI2+.62,PI+.75,u=>(.245-.03*Math.sin(u*PI))*H,.020,1.02,{rows:8});cloth(-.75,PI2-.62,u=>(.215+.03*u)*H,.020,1.02,{rows:8});
  cloth(v=>PI2+.05+.30*smooth(.45,1,v),v=>PI2-.09+TAU,u=>(.104+.010*Math.sin(u*14))*H,0,.98,{seg:52,rows:12,ov:0});
  h.grid(1,14,(u,v)=>{const y=lerp(SY,.104*H,v);return skin(PI2-.09+.012*u,y,.004-.020*u)},{flip:true,mat:M.skin,c:NAVY2,bone:legs});
  cloth(PI2-.30,PI2+.55,u=>.085*H,-.018,1.0,{seg:10,rows:14,c:CREAM,ov:0});
  cloth(0,TAU,u=>(.073+.005*Math.sin(u*40))*H,-.030,.92,{y0:.20*H,seg:44,rows:3,c:CREAM,close:true,k:.86});
  // ---- the belt, wound twice, with a square buckle
  const bt=(y,w,e,k)=>h.wrap(1,[[y+w,e-.006],[y+w*.7,e],[y-w*.7,e+.001],[y-w,e-.006]],{seg:26,mat:M.skin,c:mul(CREAM,k),ao:.95,disp:a=>.002*Math.sin(a*7+y*50)});bt(by+.0105,.0125,.026,1.02);bt(by-.0105,.0125,.028,.96);
  {const z=h.P(1,by,PI2,.034)[2]+.006,bw=.037,bh=.031,bn=[B.hip,B.ch,.4],R0=Array.from({length:29},(_,i)=>{const a=i/28*TAU+PI/4,c0=Math.cos(a),s0=Math.sin(a),k=1/Math.pow(Math.pow(Math.abs(c0),4.5)+Math.pow(Math.abs(s0),4.5),1/4.5);return[c0*k*bw,by+s0*k*bh,z-.35*c0*c0*k*k*bw*bw]});
    h.lock(R0,()=>.0062,{c:GOLD,mat:M.metal,uv:()=>[.6,0,1],d:.9,m:6,n:32,up:[0,0,1],bone:bn});h.grid(28,2,(u,v,i)=>{const p=R0[i],k=[1,.78,0][Math.round(v*2)];return[p[0]*k,by+(p[1]-by)*k,z+[.001,.0045,.0060][Math.round(v*2)]]},{close:true,c:(u,v)=>mul(PLATE,v<.3?.75:1.05),mat:M.skin,bone:bn});
    /* a small flower of four petals on it */h.grid(16,1,(u,v)=>{const a=u*TAU,r=v*(.0095+.0055*Math.abs(Math.cos(a*2)));return[Math.cos(a)*r,by+Math.sin(a)*r,z+.0085+.003*(1-v)]},{close:true,flip:true,c:GOLD,mat:M.metal,uv:()=>[.6,0,1],bone:bn})}
  // ---- feathers. D: how the mantle lies over the shoulders
  const D=drape(h,{top:.864*H,bot:.57*H,cz:.010*H,r0:.040*H}),arm=p=>smooth(.060*H,.137*H,Math.abs(p[0]))*smooth(.852*H,.793*H,p[1]),cb=p=>[B.ch,p[0]>0?B.uL:B.uR,arm(p)],R=RNG(41);
  const vane=[.60,1,.80,0],VV=[0,.36,.74,1];
  // one feather on a surface S(u,s,e): u across, s along it. the quill stands up a little, so each catches its own light
  const feather=(S,u,s0,len,w,t,bone,o={})=>{const m=S(u,s0+len*.5,0),p1=S(u-.02,s0+len*.5,0),p2=S(u+.02,s0+len*.5,0),x=nz([p2[0]-p1[0],p2[1]-p1[1],p2[2]-p1[2]]),a=S(u,s0,0),b=S(u,s0+len,0),d=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);let n=nz(cr(x,d));const out=S(u,s0+len*.5,.01);if((out[0]-m[0])*n[0]+(out[1]-m[1])*n[1]+(out[2]-m[2])*n[2]<0)n=n.map(v=>-v);const tw=(R()-.5)*.24+(o.fan||0),tl=(.010+.014*t+.012*R())*(.35+.65*smooth(.05*H,.13*H,s0)),bn=typeof bone==='function'?bone(m):bone,root=mix(FB1,FB2,clamp(t*1.25)),tip=mix(mix(FB1,FB2,.55),FW,smooth(.18,.62,t)),br=.93+.14*R(),lo=lerp(.45,-.05,t),hi=lerp(1.25,.62,t);
    // Across the shoulder, let each barb follow the cloth but keep some of the quill's weight. The long plumes hang in one piece.
    h.grid(2,3,(i,_,I,j)=>{const v=VV[j],q=S(u,s0+len*v,.012+tl*v),l=(i*2-1)*w*vane[j]+tw*len*v*v,k=(I===1?.0045:-.0035)*(1-v*.6);return[0,1,2].map(z=>q[z]+x[z]*l+n[z]*k)},{flip:!o.rev,c:(i,_,p)=>{const j=Math.round(_*3),v=VV[j];return mul(mix(root,tip,smooth(lo,hi,v)),br*(i===.5?1.10:.70)*(.66+.34*smooth(0,.45,v)))},mat:M.skin,bone:o.flex?p=>[bn[0],bn[1],lerp(bn[2],arm(p),o.flex)]:bn})};
  {const S=(a,s,e)=>D.at(a,s,e+(.004+.046*Math.pow(Math.abs(Math.cos(a)),2))*smooth(.06*H,.20*H,s)),SP=.0325*H,aF=t=>lerp(.98,1.04,t);
    const mb=a=>a<-PI2?-PI-a:a,yS=a=>{const b=mb(a);return lerp(.864,.752,smooth(-.45,-1.05,b))*H},yE=a=>{const b=mb(a);return(b>0?lerp(.600,.735,smooth(.10,.80,b)):lerp(.600,.590,smooth(0,-.8,b)))*H};
    // what they are sewn on
    h.grid(30,5,(u,v)=>{const a=lerp(.92,PI-.92-TAU,u),s0=D.s(a,yS(a)),s1=D.s(a,yE(a)+.030*H);return S(a,lerp(s0,s1,v),.004)},{c:mul(FB1,.51),mat:M.skin,bone:cb});
    for(let r=0;r<12;r++){const t0=r/9;let a=1.06+(r%2)*.10;for(let g=0;g<90;g++){const b=mb(a),s0=D.s(a,yS(a))+r*SP,s1=D.s(a,yE(a)),t=clamp((s0-D.s(a,.864*H))/(D.s(a,.62*H)-D.s(a,.864*H))),p=D.at(a,s0,0),rad=hyp(p[0],p[2]-.010*H),edge=aF(t0);
        if(s0<s1&&b>-PI2-.01&&b<edge+.02){const len=lerp(.074,.098,t)*H*(.92+.16*R());feather(S,a,s0,len,lerp(.0132,.0143,t)*H,t*lerp(.95,.39,smooth(-.25,-.76,b)),cb,{flex:.71})}
        a-=.0198*H/Math.max(rad,.05*H);if(a<PI-1.06-TAU)break}}}
  // the long feathers down his back
  {const zb=[[.076],[.090],[.100],[.106],[.108],[.108],[.106],[.103]],wd=[[.125],[.165],[.195],[.200],[.176],[.126],[.066],[.014]],tt=y=>(.745*H-y)/(.490*H),S=(x,s,e)=>{const y=.745*H-s,t=tt(y);return[x,y,-(cat(zb,t)[0]*H+e)+2.0*x*x/H]},vb=p=>[B.ch,VF,smooth(.70*H,.58*H,p[1])];
    h.grid(10,10,(u,v)=>{const s=v*.430*H,w=Math.max(.004,cat(wd,tt(.745*H-s-.03*H))[0]*H-.012);return S((u*2-1)*w,s,.004)},{c:(u,v)=>mul(mix(mix(FB1,FB2,v*1.1),CREAM3,smooth(.45,.98,v)),.62),mat:M.skin,bone:vb,flip:true});
    for(let r=0;r<14;r++){const y=.735*H-r*.0305*H,w=cat(wd,tt(y-.05*H))[0]*H,sp=.0236*H,n=Math.floor(w/sp);for(let i=-n-1;i<=n+1;i++){const x=(i+(r%2?.5:0))*sp;if(Math.abs(x)>w)continue;const t=clamp(.02+r*.072+.26*Math.pow(x/w,2)),len=lerp(.092,.112,R())*H;feather(S,x,.745*H-y,len,.0128*H,t,vb,{fan:x/w*.10,rev:1})}}}
  // ---- hair, white, combed straight back and tied low
  const tie=[0,.886*H,-.046*H];
  h.cap(ln,{to:tie,c:HAIR2,sub:0,off:v=>(.0060+.0045*smooth(.02*U,.07*U,v.r[1]-L.eye[1]))*U,n:32,rough:.3});
  h.sph([0,1,0]);const sc=h.sc,swept=(D,w,o)=>{const d=D.map(nz),L0=[d[0]];for(let i=1;i<d.length;i++)L0.push(nz(d[i-1].map((x,k)=>x+d[i][k])),d[i]);const A=[],N=[];for(let i=0;i<=9;i++){const u=i/9,e=nz(cat(L0,u)),r=h.sph(e)+o.lift(u)*U;const p=[0,1,2].map(k=>sc[k]+e[k]*r);A.push(p);N.push(e)}if(o.end){const z=A[9].map((x,k)=>o.end[k]-x);for(let i=7;i<10;i++){const g=smooth(5.6,9,i);A[i]=A[i].map((x,k)=>x+z[k]*g)}}return h.lock(A,w,{n:9,m:4,d:.14,solid:1,bone:B.hd,...o,up:v=>N[Math.round(v*9)]})},to=p=>[0,1,2].map(k=>p[k]-sc[k]);
  for(const q of[-1,1])for(let i=0;i<13;i++){const t=i/12,A=i<9?[q*lerp(.003,.036,i/8)*U,L.eye[1]+lerp(.0545,.034,Math.pow(i/8,2))*U,L.ear[2]+lerp(.0555,.037,Math.pow(i/8,1.3))*U]:[q*.043*U,L.eye[1]+lerp(.022,-.010,(i-9)/3)*U,L.ear[2]+lerp(.030,-.016,(i-9)/3)*U],C=[q*lerp(.003,.010,t)*U,tie[1]+lerp(.010,-.004,t)*U,tie[2]-lerp(.004,-.004,t)*U];
    swept([to(A),[q*lerp(.06,.80,Math.pow(t,.8)),lerp(1,.18,t),lerp(-.40,-.45,t)],to(C)],u=>.0104*U*(.06+.94*smooth(0,.40,u))*(1-.5*smooth(.6,1,u)),{end:C,c:[HAIR,0xac9d8e,HAIR][i%3],lift:u=>.0052+.0030*smooth(0,.3,u)+lerp(.0075,.0045,t)*Math.sin(clamp(u*1.25)*PI*.75)*(1-.72*smooth(.42,.68,u))+.0012*Math.sin(i*2.3)})}
  h.curtain(.790*H,.848*H,{c:HAIR2,cb:HAIR3,top:-.014,a:1.30,e:-.001,seg:26,rows:9,over:[.835*H,.066]});
  // loose strands at the temples, outside the band, down to the shoulders
  for(const q of[-1,1])for(const[A,w,k]of[
    [[[.014,.068,.022],[.0370,.056,.022],[.0540,.022,.018],[.0545,-.020,.010],[.0560,-.062,.008],[.0630,-.100,.014],[.0690,-.124,.016]],.0110,HAIR2],
    [[[.016,.069,.006],[.0400,.055,.006],[.0560,.016,-.002],[.0570,-.026,-.010],[.0600,-.070,-.012],[.0690,-.112,-.008]],.0125,HAIR],
    [[[.018,.068,-.012],[.0410,.052,-.012],[.0550,.010,-.018],[.0560,-.036,-.026],[.0590,-.082,-.030],[.0640,-.124,-.026]],.0130,HAIR2],
    [[[.012,.066,.034],[.0330,.056,.036],[.0480,.026,.032],[.0515,-.010,.026],[.0535,-.050,.024],[.0510,-.092,.030]],.0062,HAIR],
    [[[.016,.067,.016],[.0430,.054,.012],[.0565,.016,.006],[.0620,-.030,.000],[.0690,-.074,.004],[.0760,-.104,.000]],.0050,HAIR],
    [[[.014,.067,.028],[.0360,.056,.030],[.0520,.024,.026],[.0560,-.016,.018],[.0600,-.056,.020],[.0580,-.090,.012]],.0036,HAIR2],
    [[[.018,.067,-.002],[.0420,.054,-.004],[.0580,.014,-.010],[.0620,-.034,-.018],[.0680,-.084,-.018],[.0750,-.130,-.016]],.0056,HAIR],
    [[[.018,.067,.010],[.0440,.052,.008],[.0590,.012,.002],[.0650,-.040,-.004],[.0640,-.090,-.002],[.0700,-.136,.004]],.0034,HAIR2]])h.lock(A.map(([x,y,z])=>h.at(q*x,y,z-(w>.004?.030:.010)*smooth(.055,.012,y)*(1-.5*smooth(-.05,-.13,y)))),u=>w*U*(.45+.55*smooth(0,.26,u))*Math.pow(1-u,.40)+.0004,{c:k,n:9,m:4,d:.20,up:(v,p)=>nz([p[0],0,(p[2]-L.ear[2])*.8]),bone:p=>[B.hd,B.ch,.55*smooth(.900*H,.855*H,p[1])]});
  // the tail, over the foot of the ring
  {const tb=p=>[B.hd,TA,smooth(.895*H,.868*H,p[1])],C=[[0,.888,-.044],[0,.862,-.072],[0,.825,-.108],[.001,.785,-.132],[0,.735,-.146],[.003,.680,-.145],[-.002,.620,-.143],[.003,.553,-.142]];
    for(const[x,w,l,k,ph]of[[0,.0165,1,HAIR,0],[-.015,.0140,.84,HAIR2,1.4],[.015,.0140,.90,HAIR,2.9],[-.026,.0100,.62,HAIR,4.0],[.026,.0100,.68,HAIR2,5.2],[.007,.0095,.97,HAIR2,.8]]){const A=[];for(let i=0;i<=9;i++){const t=i/9*l,p=cat(C,t),sp=Math.sin(clamp(t*2.4)*PI2)*(1-.55*t);A.push([(p[0]+x*sp+.0060*Math.sin(t*19+ph)*smooth(.1,.4,t))*H,p[1]*H,(p[2]-(x===0?.004:0)+.003*Math.cos(t*15+ph)*smooth(.1,.4,t))*H])}h.lock(A,t=>w*H*(.45+.55*smooth(0,.16,t))*Math.pow(1-t,.55)+.0006,{c:k,d:.24,n:12,m:5,bone:tb,up:[0,.2,-1]})}
    h.grid(12,3,(u,v)=>{const a=u*TAU,r=(.0130+.0025*Math.sin(v*PI))*H;return[Math.cos(a)*r,(.884-(v-.5)*.012-Math.sin(a)*.004)*H,-.049*H+Math.sin(a)*r*.75]},{close:true,flip:true,c:GOLD,mat:M.metal,bone:B.hd,uv:()=>[1,0,1]})}
  // ---- the band over his eyes, folded, once round the head
  const eyU=y=>L.eye[1]+y*U,hz=h.prof(2,eyU(.03)).cz,HR=a=>{let m=0;for(let i=-3;i<=3;i++)for(const y of[-.006,.010,.024,.034])m=Math.max(m,h.R(2,eyU(y),a+i*.09)*(1-Math.abs(i)*.012));return m};
  for(const[y0,w,e,ti,ph,k]of[[-.0066,.0090,.0040,.0014,.4,.90],[.0126,.0092,.0046,-.0014,2.2,.95],[.0032,.0096,.0068,.0042,1.1,1.05]])h.grid(34,3,(u,v)=>{const a=-PI2+u*TAU,sa=Math.sin(a),fr=smooth(-.35,.85,sa),x=v*2-1,yy=lerp(lerp(.937,.944,smooth(-1,0,sa)),.9446,fr)*H+((y0+ti*Math.sin(a+ph)+.0010*Math.sin(a*4+ph*3))*lerp(.55,.98,fr)-x*w*lerp(.62,1,fr))*U,r=HR(a)+(e+lerp(lerp(.0085,.0200,smooth(-.45,-.95,sa)),0,fr)+.0010*Math.cos(x*1.5)+.0005*Math.sin(a*7+x*2+ph))*U;return[Math.cos(a)*r,yy,hz+Math.sin(a)*r]},{close:true,flip:true,th:k>1?.0035:0,bone:B.hd,mat:M.skin,c:(u,v)=>mul(BAND,k*(1-.12*bump(v,.35+.1*Math.sin(u*TAU*2+ph),.10)))});
  {const a=-PI2+.50,r=HR(a)+.026*U,K=[Math.cos(a)*r,.9365*H,hz+Math.sin(a)*r];h.grid(12,6,(u,v)=>{const t=u*TAU,e=(v-.5)*PI,g=(1+.12*Math.cos(t*5+v*2))*.0085*U;return[K[0]+Math.cos(t)*Math.cos(e)*g,K[1]+Math.sin(e)*.0105*U,K[2]+Math.sin(t)*Math.cos(e)*g]},{close:true,mat:M.skin,c:mul(BAND,1.02),bone:B.hd,flip:true});
    for(const[dx,l]of[[.006,.040],[-.008,.052]])h.lock([[K[0],K[1],K[2]-.004*U],[K[0]+dx*.8*U,K[1]-.012*U,K[2]-.012*U],[K[0]+dx*1.5*U,K[1]-l*U,K[2]-.012*U]],t=>.0062*U*(.7+.5*t),{c:mul(BAND,.95),mat:M.skin,uv:null,d:.16,n:6,m:5,up:[.2,.1,-1]})}
  // the beard on the cheeks: hair lying on the skin, from the ear slanting to the corner of the mouth
  {const rel=v=>[Math.abs(v.r[0])/U,(v.r[1]-L.eye[1])/U,(v.r[2]-L.ear[2])/U],ly=(L.lip[1]-L.eye[1])/U;h.cut('head',{keep:v=>{const[x,y,z]=rel(v);return Math.min(-.002-.58*Math.max(0,z-.012)+.0016*Math.sin(z*900)-y,z-.0085,Math.max(x-.0170,ly-.009-y))*U},off:v=>.0042*U*smooth(0,.008*U,v.k),mat:M.hair,ao:1,c:v=>mix(sk2,HAIR,.45+.55*smooth(0,.006*U,v.k)),uv:v=>{const[x,y,z]=rel(v);return[clamp(.08+(z+.35*y)*9),clamp(-y*8),0]}})}
  // ---- the beard: one body with furrows, locks over it, drawn out to a point above the belt
  const bb=p=>[B.hd,BD,smooth(.888*H,.850*H,p[1])];
  {const T0=[[.903,.026,.044,.016],[.890,.0350,.053,.024],[.872,.0345,.060,.026],[.850,.0310,.066,.026],[.820,.0285,.071,.025],[.790,.0255,.073,.023],[.755,.021,.073,.020],[.720,.0145,.071,.015],[.685,.007,.069,.009],[.664,.002,.068,.002]],// height, half width, how far forward its middle is, how thick
      pt=(u,v,o=0)=>{const[y,w,z,d]=cat(T0,v),a=PI*(1.12-1.24*u),x=u*2-1,wv=(.0016*Math.sin(x*9+v*16)+.0012*Math.sin(x*21-v*9))*smooth(.05,.3,v);return[(Math.cos(a)*w+wv)*H+o*Math.cos(a),(y-.004*Math.cos(x*13)*smooth(.7,1,v))*H,(z+Math.max(-.2,Math.sin(a))*d)*H+o*Math.sin(a)]};
    h.grid(20,14,(u,v)=>pt(u,v,.0024*Math.sin(u*TAU*7+Math.sin(v*11)*1.2)*smooth(0,.15,v)),{c:(u,v)=>mix(HAIR,0x867969,.35-.35*Math.sin(u*TAU*7+Math.sin(v*11)*1.2)),mat:M.hair,uv:(u,v)=>[u*.9+.05,v],bone:bb});
    h.grid(8,8,(u,v)=>{const p=pt(1-u,v,-.004);return[p[0],p[1],Math.min(p[2],(cat(T0,v)[2]-.001)*H)]},{c:HAIR3,mat:M.hair,uv:(u,v)=>[u,v],bone:bb});
    for(let i=0;i<16;i++){const x=((i*7)%16+.5)/16,m=1-Math.abs(x*2-1),st=.02+.14*(i%4),en=lerp(.42,1.02,Math.pow(m,.7))-.07*(i%3===1?1:0),A=[],N=[];for(let j=0;j<=9;j++){const t=j/9,v=lerp(st,en,t),u=lerp(x,.5,.35*t*t)+.022*Math.sin(t*15+i*1.9)*smooth(0,.3,t),p=pt(u,v,-.007*smooth(.16,0,t)+.0012+.0018*Math.sin(t*PI)+i*.00015);A.push(p);N.push(nz([p[0],.02,.05+Math.max(0,p[2]-.05*H)]))}h.lock(A,t=>.0092*H*(.45+.55*smooth(0,.25,t))*Math.pow(1-t,.5)+.0005,{solid:i%4?1:0,c:[HAIR,0xac9d8e,HAIR2][i%3],d:.14,n:8,m:4,bone:bb,up:v=>N[Math.min(9,Math.round(v*9))]})}
    // down from the temples along the jaw
    for(const q of[-1,1])for(let i=0;i<4;i++){const z=.012-.006*i,A=[[.0385,-.010-.004*i,z+.010],[.0430,-.022-.003*i,z+.012],[.0445-.001*i,-.040-.004*i,z+.020],[.0400-.003*i,-.068-.008*i,.040-.003*i],[.032-.003*i,-.105-.012*i,.055]];h.wisp(A.map(([x,y,Z])=>[q*x,y,Z]),.0066,i%2?HAIR2:HAIR,{solid:1,bone:bb,d:.16,n:9,m:4})}
    // moustache, and what of it falls over the mouth
    for(const q of[-1,1])for(const[x0,x1,l,w,k]of[[.0010,.0030,.070,.0042,HAIR],[.0045,.0075,.060,.0044,HAIR2],[.0085,.0135,.078,.0046,HAIR]])h.wisp([[x0,-.0360,.0680],[lerp(x0,x1,.35),-.0405,.0735],[lerp(x0,x1,.7),-.0490,.0775],[x1,-.0630,.0825],[x1*1.1,-.0250-l,.0880]].map(([x,y,z])=>[q*x,y,z]),w,k,{solid:1,bone:bb,d:.22,up:[0,.3,1],n:8,m:4});
    for(const q of[-1,1])for(const[A,w,k]of[[[[.002,-.0365,.0690],[.010,-.0380,.0705],[.0205,-.0460,.0675],[.0250,-.0620,.0720],[.0260,-.0900,.0800],[.0220,-.1180,.0860]],.0066,HAIR],[[[.004,-.0370,.0700],[.012,-.0410,.0725],[.0180,-.0500,.0770],[.0190,-.0740,.0820],[.0150,-.1000,.0880]],.0052,HAIR2],[[[.008,-.0355,.0680],[.018,-.0380,.0650],[.0285,-.0440,.0640],[.0330,-.0640,.0650],[.0340,-.0880,.0720]],.0048,HAIR]])h.wisp(A.map(([x,y,z])=>[q*x,y,z]),w*1.1,k,{solid:1,bone:bb,d:.24,up:[0,.35,1],n:10,m:4})}
  // ---- the ring of drums
  const RP=(a,r=RR,z=0)=>[Math.cos(a)*r,RY+Math.sin(a)*(r-RR+RV),RZ+z],rb=RING,DW=.0444*H,DT=.0118*H;
  const tube=(a0,a1,n,r,o)=>h.grid(6,n,(u,v)=>{const a=lerp(a0,a1,v),b=u*TAU,R=typeof r==='function'?r(v):r;return RP(a,RR+Math.cos(b)*R,Math.sin(b)*R)},{close:true,flip:true,bone:rb,mat:M.wood,...o});
  const g0=DW*.93/RR;for(let i=0;i<7;i++){const a=DA[i],lst=i===6,a0=lst?-PI/4-g0:a-g0,a1=lst?-PI*.75+g0:DA[i+1]+g0,n=lst?9:3;tube(a0,a1,n,.0165,{c:(u,v)=>mul(WOOD,.9+.2*Math.sin(v*23+u*9))});for(const b of lst?[a0-.03,a1+.03,-PI2+.42,-PI2-.42]:[a0-.03,a1+.03])tube(b+.024,b-.024,2,v=>.020+.004*Math.sin(v*PI),{c:GOLD,mat:M.metal})}
  // a short post from the top drum down towards his crown
  h.grid(7,3,(u,v)=>{const b=u*TAU,r=v>.5?.0205:.0165;return[Math.cos(b)*r,RY+RV-DW*.95-v*.040,RZ+Math.sin(b)*r]},{close:true,flip:true,bone:rb,c:GOLD,mat:M.metal});
  for(let i=0;i<7;i++){const a=DA[i],o=RP(a),C=(b,r,z)=>[o[0]+Math.cos(b)*r,o[1]+Math.sin(b)*r,RZ+z];
    h.grid(14,2,(u,v)=>C(u*TAU,DW*(.95+.05*Math.sin(v*PI)),lerp(-DT,DT,v)),{close:true,bone:rb,mat:M.wood,c:(u,v)=>hex((Math.round(u*14)+Math.round(v*2))%2?ROPE2:0x4a3526)});
    for(const q of[-1,1]){h.grid(14,2,(u,v)=>C(u*TAU*q,DW*[.93,.45,0][Math.round(v*2)],q*(DT+[0,.004,.005][Math.round(v*2)])),{close:true,bone:rb,mat:M.skin,c:(u,v)=>mul(DSKIN,v<.1?.86:1)});
      h.grid(14,1,(u,v)=>C(u*TAU*q,DW*lerp(.49,.42,v),q*(DT+.0058)),{close:true,bone:rb,mat:M.skin,c:DINK});
      h.grid(14,3,(u,v)=>{const b=u*TAU*q,e=v*TAU,r=.0105*(1+.22*Math.sin(b*8*q+e));return C(b,DW*.985+Math.cos(e)*r,q*(DT-.001)+Math.sin(e)*r*q)},{close:true,bone:rb,mat:M.cloth,c:(u,v)=>hex((Math.round(u*14)+Math.round(v*3))%2?ROPE2:ROPE)})}}
  // what lights up: the skin of each drum, and last of all the wood itself
  for(let i=0;i<7;i++){const o=RP(DA[i]);for(const q of[-1,1])for(const[R0,R1,k,g]of[[.86,0,.008,0xdff0ff],[.52,.38,.0105,0x2f5f9a]])h.grid(12,1,(u,v)=>{const b=u*TAU*q,r=DW*lerp(R0,R1,v);return[o[0]+Math.cos(b)*r,o[1]+Math.sin(b)*r,RZ+q*(DT+k)]},{close:true,bone:DR+i,mat:M.glow,c:g})}
  s.p(DR+7,K=>{for(const z of[-.019,.019]){const Lp=[];for(let k=0;k<=16;k++){const b=lerp(-PI/4-g0,-PI*.75+g0,k/16);Lp.push([Math.cos(b)*RR,RY+Math.sin(b)*RV,RZ+z])}horn(K,Lp,()=>.006,0xdff0ff,M.glow,4,{cap:0,j:0})}});
  // ---- the voice: a mouth that opens, and what is in it
  s.p(B.x1,K=>{const y=L.lip[1]-.003*H,z=L.lip[2]+.004;K.loft([[0,y,z-.030,.030,0,0,0,.036,0],[0,y,z+.002,.026,0,0,0,.032,0],[0,y,z+.001,.020,0,0,0,.025,0],[0,y,z-.004,.001,0,0,0,.001,0]],14,0x3a1c16,M.skin,{cap:0});K.loft([[0,y,z+.004,.015,0,0,0,.020,0],[0,y,z+.005,.001,0,0,0,.001,0]],12,0x5f8fc0,M.glow,{cap:0})});
  s.p(B.x2,K=>G.fengWedge(K,0,0,0,1));
};
}
