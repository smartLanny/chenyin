// Where the people of the road stand: the coffin slip, a sick child's bed, the desk of names, the shop in the yard, one small mound
'use strict';
{
const T=THREE,WOOD=0x74594a,DARK=0x3d2c26,PALE=0xcfc7b4,INK=0x2a2422,STONE=0x8f8a80,ROPE=0x9a8a6a,PAPER=0xd98a45,IRON=0x3a3f4a,BRASS=0x9a7a40,GILT=0xa88446,CYP=0xb18a5a,CYP2=0x94703f,PLASTER=0xd9cfb8,o={vox:false};
const SET=G.SET={};
// a piece built straight and then laid at any angle: m takes it into the space of k
const E0=new T.Euler(),Q0=new T.Quaternion(),M0=new T.Matrix4(),P0=V3(),S1=V3(1,1,1),V=V3(),X3=new T.Matrix3();
const put=(k,x,y,z,rx,ry,rz,f,s=1)=>{const q=new G.Kit();q.single=new G.Buf();q.vox=false;q.rnd=k.rnd;f(q);M0.compose(P0.set(x,y,z),Q0.setFromEuler(E0.set(rx,ry,rz,'YXZ')),S1.set(s,s,s));X3.setFromMatrix4(M0).multiplyScalar(1/s);const a=q.single,c=k.P(x,y,z),b=k.buf(c[0],c[2]),n0=b.n;
  for(let i=0;i<a.n;i++){V.set(a.p[i*3],a.p[i*3+1],a.p[i*3+2]).applyMatrix4(M0);const p=k.P(V.x,V.y,V.z);V.set(a.nr[i*4]/127,a.nr[i*4+1]/127,a.nr[i*4+2]/127).applyMatrix3(X3);const n=k.D(V.x,V.y,V.z);b.v(...p,...n,0,0,0,0,0);b.c.set(a.c.subarray(i*4,i*4+4),(n0+i)*4);b.l[(n0+i)*4+3]=a.l[i*4+3]}for(const i of a.ix)b.ix.push(n0+i)};
SET.put=put;
// a skin over rows of ellipses, turned the right way out whichever way the rows run
const loft=(k,S,...q)=>{const a=S[0],b=S[S.length-1],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],m=S[S.length>>1],u=m.slice(3,6),v=m.slice(6,9),t=(u[1]*v[2]-u[2]*v[1])*d[0]+(u[2]*v[0]-u[0]*v[2])*d[1]+(u[0]*v[1]-u[1]*v[0])*d[2];k.loft(t<0?S.map(s=>[...s.slice(0,6),-s[6],-s[7],-s[8]]):S,...q)};
// a squared timber between two points
const beam=(k,A,B,w,t,c,m=4,j=.06)=>{const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=hyp(...d);put(k,...A,-Math.asin(d[1]/l),Math.atan2(d[0],d[2]),0,q=>{q.box(0,-t/2,l/2,w,t,l,c,m,{j,bot:true})})};SET.beam=beam;
// ---- a coffin the way they are made here: high at the head, low at the foot, the sides bellied, the lid curled up in front. the head looks to -z
const CO={raw:[CYP,CYP2],black:[0x2c2322,0x40302b],ash:[0x6d5c4e,0x5a4a3e],red:[0x532a22,0x693a2c]},PR=[[.41,0],[.485,.28],[.5,.55],[.472,.82],[.445,1]];
const sc=(O,t)=>({w:O.W*lerp(1,.78,t),h:O.H*lerp(1.1,.84,t),z:(t-.5)*O.L});
const cof=(k,q={})=>{const O={L:2.25,W:.9,H:.64,c:'raw',...q},[c,c2]=CO[O.c],a=sc(O,0),b=sc(O,1),n=4;const p=(s,S,i,g=0)=>[s*(PR[i][0]*S.w-g),PR[i][1]*S.h,S.z];
  for(let i=0;i<n;i++){const cc=k.col(i%2?c:c2,.05);k.quad(p(1,b,i),p(1,a,i),p(1,a,i+1),p(1,b,i+1),cc,4);k.quad(p(-1,a,i),p(-1,b,i),p(-1,b,i+1),p(-1,a,i+1),cc,4);
    if(O.open){k.quad(p(1,a,i,.06),p(1,b,i,.06),p(1,b,i+1,.06),p(1,a,i+1,.06),k.col(c2,.04).map(v=>v*.6),4);k.quad(p(-1,b,i,.06),p(-1,a,i,.06),p(-1,a,i+1,.06),p(-1,b,i+1,.06),k.col(c2,.04).map(v=>v*.6),4)}
    for(const[S,f]of[[a,-1],[b,1]]){const L=p(-1,S,i),R=p(1,S,i),L1=p(-1,S,i+1),R1=p(1,S,i+1),h=k.col(c2,.05).map(v=>v*(f<0?1.12:.9));f<0?k.quad(R,L,L1,R1,h,4):k.quad(L,R,R1,L1,h,4);if(O.open){const g=q=>[q[0]*.9,q[1],q[2]-f*.07],d=h.map(v=>v*.55);f<0?k.quad(g(L),g(R),g(R1),g(L1),d,4):k.quad(g(R),g(L),g(L1),g(R1),d,4)}}}
  if(O.open){for(const s of[1,-1]){const A=p(s,a,n),B=p(s,b,n),A1=p(s,a,n,.06),B1=p(s,b,n,.06),h=hex(c).map(v=>v*1.1);s>0?k.quad(B,A,A1,B1,h,4):k.quad(A,B,B1,A1,h,4)}for(const[S,f]of[[a,1],[b,-1]]){const y=S.h,w=.445*S.w,z0=S.z,z1=S.z+f*.07,h=hex(c).map(v=>v*1.1);f>0?k.quad([-w,y,z1],[w,y,z1],[w,y,z0],[-w,y,z0],h,4):k.quad([-w,y,z0],[w,y,z0],[w,y,z1],[-w,y,z1],h,4)}
    // a thin quilt in the bottom, and a block for the head
    k.quad([-b.w*.38,.1,b.z-.07],[b.w*.38,.1,b.z-.07],[a.w*.38,.1,a.z+.07],[-a.w*.38,.1,a.z+.07],k.col(O.bed||0x8f8468,.04),7);k.box(0,.1,a.z+.24,.36,.09,.16,O.bed?0xb9ab8a:0x9a8d6c,7,{tp:.9})}
  k.box(0,-.05,0,O.W*.9,.06,O.L+.1,c2,4,o);
  // a turned disc on the head board, and iron along the sides
  {const y=a.h*.52,r=a.w*.23;for(let r1=0;r1<2;r1++)for(let i=0;i<14;i++){const g=(t,R)=>[Math.cos(t)*R,y+Math.sin(t)*R,a.z-.012-r1*.004],t0=i/14*TAU,t1=(i+1)/14*TAU,R0=r1?r*.0:r*.72,R1=r1?r*.5:r;k.quad(g(t1,R0),g(t0,R0),g(t0,R1),g(t1,R1),hex(GILT),6)}}
  if(O.iron!==0)for(const t of[.18,.5,.82]){const S=sc(O,t);for(const s of[1,-1])k.box(s*(S.w*.5+.004),S.h*.24,S.z,.03,S.h*.2,.1,O.c==='raw'?0x5a5248:GILT,6,{j:.05})}};
const lid=(k,q={})=>{const O={L:2.25,W:.9,H:.64,c:'raw',...q},[c,c2]=CO[O.c],N=8,rows=[[-.075,1.07,.215,.05],[.0,1.05,.2,.012],[.33,.98,.175,0],[.7,.88,.15,0],[1.035,.8,.135,.004]].map(([t,w,h,y])=>{const S=(t-.5)*O.L;return Array.from({length:N+1},(_,i)=>{const a=PI*i/N;return[-Math.cos(a)*O.W*w*.52,y*1.5+Math.pow(Math.sin(a),.8)*h,S]})});
  for(let r=0;r<4;r++)for(let i=0;i<N;i++){const A=rows[r],B=rows[r+1],cc=k.col(i%2?c:c2,.05).map(v=>v*1.1);k.quad(B[i],B[i+1],A[i+1],A[i],cc,4)}
  for(const[r,f]of[[0,-1],[4,1]])for(let i=0;i<N;i++){const A=rows[r],m=[0,A[0][1]+.02,A[0][2]],cc=hex(c2).map(v=>v*(f<0?1.2:.95));f>0?k.quad(m,m,A[i+1],A[i],cc,4):k.quad(m,m,A[i],A[i+1],cc,4)}
  {const A=rows[0],B=rows[4],d=hex(c2).map(v=>v*.5);k.quad([A[0][0],A[0][1],A[0][2]],[A[N][0],A[N][1],A[N][2]],[B[N][0],B[N][1],B[N][2]],[B[0][0],B[0][1],B[0][2]],d,4)}};
SET.cof=cof;SET.lid=lid;
// a lid put on where the box says, moved or turned a little
const lidAt=(k,O,dx=0,dz=0,ry=0,rz=0,dy=0)=>put(k,dx,O.H*.97+dy,dz,Math.atan((1.1-.84)*O.H/O.L)*1,ry,rz,q=>lid(q,O));
SET.lidAt=lidAt;
const RAW={L:2.25,W:.9,H:.64,c:'raw'},SMALL={L:1.16,W:.52,H:.38,c:'raw',iron:0};SET.RAW=RAW;SET.SMALL=SMALL;
const lantern=(k,x,y,z,s=1,c=PAPER,i=1.1,r=6)=>{k.lathe(x,y,z,[[.07*s,0],[.17*s,.05*s],[.2*s,.2*s],[.17*s,.36*s],[.07*s,.41*s]],10,c,8,{cap:false,j:0});for(const h of[-.02,.39])k.lathe(x,y+h*s,z,[[.085*s,0],[.085*s,.05*s]],10,INK,4,{j:0});k.tube([[x,y+.4*s,z],[x,y+.62*s,z]],.012,4,INK,4);if(i)k.lamp(x,y+.2*s,z,0xffc070,i,r)};
// shavings, thin curls of pale wood
const curls=(k,x,y,z,n,R)=>{for(let i=0;i<n;i++){const a=R()*TAU,q=Math.sqrt(R())*1.1,s=.05+R()*.05,b=R()*TAU,L=[];for(let j=0;j<=5;j++){const t=j/5*4.4;L.push([x+Math.cos(a)*q+Math.cos(b)*(Math.sin(t)*s),y+.03+(1-Math.cos(t))*s*.55,z+Math.sin(a)*q+Math.sin(b)*(Math.sin(t)*s)+t*.012])}for(let j=0;j<5;j++){const w=.025,u=[-Math.sin(b)*w,0,Math.cos(b)*w],A=L[j],B=L[j+1],c=k.col(0xc9a672,.08);k.quad([A[0]-u[0],A[1],A[2]-u[2]],[A[0]+u[0],A[1],A[2]+u[2]],[B[0]+u[0],B[1],B[2]+u[2]],[B[0]-u[0],B[1],B[2]-u[2]],c,4);k.quad([A[0]+u[0],A[1],A[2]+u[2]],[A[0]-u[0],A[1],A[2]-u[2]],[B[0]-u[0],B[1],B[2]-u[2]],[B[0]+u[0],B[1],B[2]+u[2]],c,4)}}};
const book=(k,x,y,z,a,w=.24,h=.045,d=.31,c=0x34506e)=>k.at(x,y,z,a,()=>{k.box(0,0,0,w,.008,d,c,7,o);k.box(.004,.008,0,w-.02,h-.016,d-.016,0xcabf9f,7,{j:.05,vox:false});k.box(0,h-.008,0,w,.008,d,c,7,o);k.box(-w/2+.006,0,0,.012,h,d,c,7,o);k.quad([-w*.28,h+.002,-d*.02],[-w*.12,h+.002,-d*.02],[-w*.12,h+.002,-d*.42],[-w*.28,h+.002,-d*.42],hex(PLASTER),7)});
SET.book=book;

// ================================================================= what is always there
// the slip: down it goes over the wall of the market and into the Hush. nobody sees the bottom
const SL=SET.slip={x:-7.45,top:[2.86,50.2],lip:[2.86,52.75],end:[-2.6,60.4],cof:[-7.45,2.98,51.45]};
G.ext.build.push(({k,R})=>{
  const x=SL.x,w=.36;for(const s of[-1,1]){beam(k,[x+s*w,SL.top[0],SL.top[1]-.35],[x+s*w,SL.lip[0],SL.lip[1]],.13,.16,WOOD);beam(k,[x+s*w,SL.lip[0]-.02,SL.lip[1]-.05],[x+s*w,SL.end[0],SL.end[1]],.13,.16,0x5e4a3e)}
  for(let i=0;i<5;i++)beam(k,[x-.52,SL.top[0]-.1,50.05+i*.58],[x+.52,SL.top[0]-.1,50.05+i*.58],.1,.1,0x5e4a3e);
  for(let i=0;i<13;i++){const t=(i+.6)/13,y=lerp(SL.lip[0],SL.end[0],t)-.12,z=lerp(SL.lip[1],SL.end[1],t);beam(k,[x-.54,y,z],[x+.54,y,z],.1,.1,0x54443a)}
  // legs in the yard, splayed; long ones that go down out of sight
  for(const z of[50.15,52.1])for(const s of[-1,1]){beam(k,[x+s*.38,SL.top[0]-.1,z],[x+s*.56,2,z],.11,.11,0x5e4a3e);beam(k,[x-s*.44,2.28,z],[x+s*.36,2.66,z],.06,.07,0x5e4a3e)}
  for(const t of[.2,.47,.76]){const y=lerp(SL.lip[0],SL.end[0],t)-.15,z=lerp(SL.lip[1],SL.end[1],t);for(const s of[-1,1])beam(k,[x+s*.42,y,z],[x+s*.72,-6.6,z],.14,.14,0x46393a);beam(k,[x-.52,y-1.1,z],[x+.52,y-1.1,z],.08,.1,0x46393a)}
  for(const z of[50.3,51.3,52.2])G.addOb(x,2,z,.5,2);
  // the yard of a man with time on his hands: planks to season, a horse with one half planed, curls on the ground
  k.at(-10.7,2,51.55,PI/2,()=>{for(let i=0;i<9;i++)k.box((i%3-1)*.32,(i/3|0)*.1,(hash2(i,4)-.5)*.2,.29,.075,2.5,[CYP,CYP2,0xa37d4e][i%3],4,{j:.08,vox:false});for(const z of[-.8,.8])k.box(0,-.0,z,1.05,.04,.1,WOOD,4,o)});G.addOb(-11.3,2,51.55,.55,.6);G.addOb(-10.3,2,51.55,.55,.6);
  // two finished ones stood on end against the west wall, one still without its lid
  for(const[z,op,c]of[[49.35,0,'black'],[50.42,1,'red']]){const O={...RAW,c,open:op};put(k,-11.42,2.02,z,-PI/2+.13,PI/2,0,q=>q.at(0,0,1.12,PI,()=>{cof(q,O);if(!op)lidAt(q,O)}));G.addOb(-11.4,2,z,.5,2.2)}
  k.at(-9.4,2,49.6,.5,()=>{for(const z of[-.55,.55]){for(const s of[-1,1])beam(k,[s*.06,.62,z],[s*.27,0,z],.06,.06,WOOD);k.box(0,.6,z,.34,.07,.09,WOOD,4,o)}k.box(0,.67,.05,.27,.05,1.7,CYP,4,{j:.03,vox:false});k.box(.02,.72,-.1,.075,.07,.27,0x5a3f2c,4,o);k.box(.02,.79,-.04,.03,.07,.05,0x5a3f2c,4,o)});G.addOb(-9.4,2,49.6,.42,.8);
  curls(k,-9.0,2,49.9,46,R);
  // the board he hangs out. the words are painted on later
  k.box(-8.55,2,52.05,.11,2.75,.11,WOOD,4,o);k.box(-8.2,4.5,52.05,1.1,.09,.09,WOOD,4,o);beam(k,[-8.5,4.1,52.05],[-8.05,4.5,52.05],.06,.06,WOOD);G.addOb(-8.55,2,52.05,.16,2.6);for(const s of[-.24,.24])k.tube([[-7.98+s,4.5,52.05],[-7.98+s,4.3,52.05]],.012,4,ROPE,4);lantern(k,-8.72,3.85,51.8,.9);
  // ---- the canal where the slip ends. he has had other customers
  for(const[px,pz,a,rx,rz,c,L]of[[-8.9,61.1,.5,0,.06,'raw',0],[-6.35,61.5,-.7,.05,-.5,'black',0],[-10.6,60.6,1.9,-.06,.1,'ash',0],[-7.9,60.35,.1,.12,1.35,'raw',0]]){const O={...RAW,c,open:1};put(k,px,-6+(Math.abs(rz)>1?.42:.05),pz,rx,a,rz,q=>cof(q,O));G.addOb(px,-6,pz,.62,1)}
  for(const[px,pz,a,rz,c]of[[-9.9,62.3,1.1,.02,'raw'],[-5.2,62.4,.4,PI,'black'],[-12.1,61.2,-.4,.04,'ash']])put(k,px,-5.93+(rz>3?.2:0),pz,.03,a,rz,q=>lid(q,{...RAW,c}));
  for(let i=0;i<16;i++){const a=R()*TAU,q=.4+R()*2;put(k,-8+Math.cos(a)*q*1.3,-5.97,61.4+Math.sin(a)*q*.6,R()*.12,R()*PI,R()*.2,K=>K.box(0,0,0,.12+R()*.12,.045,.4+R()*.9,[CYP2,0x6d5c4e,0x40302b][i%3],4,{j:.1}))}
});

// ---- the bell-founder's door: a cot brought out where the air moves, and everything that has been tried
SET.cot=[11.0,2,37.22];SET.zh=[10.2,2,38.2,2.46];
G.ext.build.push(({k,R})=>{const[X,Y,Z]=SET.cot,BAM=0xa8965c,BAM2=0x8e7c48;
  k.at(X,Y,Z,0,()=>{for(const a of[-.36,.36])for(const b of[-.72,.72])k.cyl(a,0,b,.032,.03,b<0?.78:.5,7,BAM2,4,o);for(const a of[-.36,.36])k.tube([[a,.36,-.76],[a,.36,.76]],.03,6,BAM,4,{cap:1});for(let i=0;i<13;i++)k.tube([[-.37,.385,-.7+i*.117],[.37,.385,-.7+i*.117]],.026,5,i%2?BAM:BAM2,4,{cap:1});k.tube([[-.36,.76,-.72],[.36,.76,-.72]],.03,6,BAM,4,{cap:1});for(let i=0;i<6;i++)k.tube([[-.3+i*.12,.4,-.72],[-.3+i*.12,.75,-.72]],.014,5,BAM2,4);for(const b of[-.5,.5])k.tube([[-.36,.14,b],[.36,.14,b]],.018,5,BAM2,4);
    // a mat, a block pillow
    k.box(0,.4,.02,.68,.03,1.38,0xb5a67c,7,o);k.box(0,.43,-.52,.36,.09,.17,0x6b86a0,7,{tp:.88,vox:false})});
  for(const b of[-.45,0,.45])G.addOb(X,Y,Z+b,.42,1);
  // a clay stove with the pot on it, dregs tipped out beside it so many times that they have made a heap
  k.at(9.55,2,36.35,0,()=>{k.lathe(0,0,0,[[.17,0],[.2,.05],[.19,.24],[.21,.3],[.15,.3],[.14,.2]],12,0x8a5a40,0);k.lathe(0,.22,0,[[.135,0]],10,0xffa040,8,{j:0});k.lathe(0,.29,0,[[.09,0],[.15,.06],[.16,.13],[.11,.2],[.12,.22]],12,0x4a3d38,0,{cap:false});k.lathe(0,.49,0,[[.115,0],[.04,.03],[.03,.055],[.001,.06]],10,0x4a3d38,0);k.tube([[.14,.4,0],[.24,.42,0],[.3,.4,0]],.018,5,0x4a3d38,0);k.lamp(0,.35,.1,0xff8a40,.7,2.6)});G.addOb(9.55,2,36.35,.24,.6);
  loft(k,[[9.0,2,36.1,.42,0,0,0,0,.34],[9.0,2.06,36.1,.32,0,0,0,0,.25],[9.02,2.13,36.1,.16,0,0,0,0,.12],[9.02,2.15,36.1,.01,0,0,0,0,.01]],16,0x3f332b,11,{j:.1});for(let i=0;i<34;i++){const a=R()*TAU,q=Math.sqrt(R())*.5;put(k,9.0+Math.cos(a)*q,2.01+.14*Math.max(0,1-q/.38),36.1+Math.sin(a)*q*.85,R(),R()*PI,R(),K=>K.box(0,0,0,.02+R()*.03,.008,.06+R()*.05,[0x5a4632,0x6d5334,0x35302a,0x7a6a40][i%4],10,{j:.1}))}
  // a basin, a wet cloth over its rim
  k.lathe(10.05,2,37.1,[[.12,0],[.21,.1],[.235,.12],[.2,.1],[.11,.03]],14,BRASS,6,{cap:false});k.lathe(10.05,2.075,37.1,[[.175,0]],14,0x2b4250,1,{j:0});{const c=k.col(PALE,.03);k.quad([9.86,2.128,37.0],[9.86,2.128,37.17],[10.02,2.09,37.17],[10.02,2.09,37.0],c,7);k.quad([9.84,2.02,37.0],[9.84,2.02,37.17],[9.86,2.128,37.17],[9.86,2.128,37.0],c,7)}
  // his stool, his tools, not touched
  k.at(SET.zh[0],2,SET.zh[1],SET.zh[3],()=>{k.lathe(0,.26,-.3,[[.2,0],[.215,.02],[.21,.055],[.18,.07]],14,WOOD,4);for(let i=0;i<3;i++){const a=i/3*TAU+.4;beam(k,[Math.cos(a)*.11,.27,-.3+Math.sin(a)*.11],[Math.cos(a)*.18,0,-.3+Math.sin(a)*.18],.045,.045,0x5e4a3e)}});
  put(k,11.45,2.02,38.05,0,.5,0,K=>{K.box(0,0,0,.05,.05,.7,0x5e4a3e,4,{j:.03});K.box(0,-.05,.36,.13,.16,.17,IRON,6,{j:.03})});
});

// ---- the desk of names, on the tower top. the lamp has been filled every night
const DK=SET.desk=[41.15,21,-29.05,-1.12];{const a=DK[3];SET.shan=[DK[0]-Math.sin(a)*.62,21,DK[2]-Math.cos(a)*.62,a]}
G.ext.build.push(({k,R})=>{const[X,Y,Z,A]=DK;
  k.at(X,Y,Z,A,()=>{const TW=0x5a3b2e;k.box(0,.55,0,1.25,.05,.56,TW,4,{j:.03,vox:false});for(const s of[-1,1]){k.box(s*.66,.55,0,.07,.085,.56,TW,4,o);for(const b of[-.2,.2])k.box(s*.5,0,b,.06,.55,.06,TW,4,o);k.box(s*.5,.16,0,.04,.04,.4,TW,4,o)}k.box(0,.46,.24,1,.08,.03,TW,4,o);k.vbox(0,0,0,1.2,.6,.5);
    // the register, open. it is thicker on the left
    for(const s of[-1,1]){const w=.25,d=.34;for(let i=0;i<4;i++){const u0=i/4,u1=(i+1)/4,hh=u=>.6+(s<0?.055:.03)*Math.sin(Math.min(1,u*1.6+.12)*PI/2)*(1-.35*u),c=k.col(0xd9cda8,.03),x0=s*(u0*w+.004)-.05,x1=s*(u1*w+.004)-.05;s>0?k.quad([x0,hh(u0),d/2],[x1,hh(u1),d/2],[x1,hh(u1),-d/2],[x0,hh(u0),-d/2],c,7):k.quad([x1,hh(u1),d/2],[x0,hh(u0),d/2],[x0,hh(u0),-d/2],[x1,hh(u1),-d/2],c,7)}
      for(let i=0;i<6;i++){if(s>0&&i>2)break;const x=s*(.035+i*.036)-.05,l=.1+hash2(i,s+3)*.17;k.quad([x-.006,.665-(s>0?.028:0)-i*.002,-.15+l],[x+.006,.665-(s>0?.028:0)-i*.002,-.15+l],[x+.006,.665-(s>0?.028:0)-i*.002,-.15],[x-.006,.665-(s>0?.028:0)-i*.002,-.15],hex(INK),0)}k.box(s*.125-.05,.598,0,.27,.012,.36,0x34506e,7,o)}
    k.box(.32,.6,-.02,.13,.03,.19,0x2b2a30,1,o);k.lathe(.32,.632,.0,[[.045,0]],10,0x0c0b10,1,{j:0});
    // brushes on a rest, a stone to hold the page, one lamp
    for(let i=0;i<3;i++){k.tube([[.36+i*.035,.72,.17],[.36+i*.035,.61,.19]],.007,5,[0x6b4a2a,0x8a6a3a,0x4a3629][i],4)}k.box(.4,.6,.2,.17,.02,.05,0x5a3b2e,4,o);k.box(-.32,.63,.03,.05,.03,.2,0x4a5a4c,1,o);
    k.lathe(-.5,.6,-.1,[[.07,0],[.03,.02],[.022,.14],[.075,.17],[.08,.19],[.05,.18]],12,BRASS,6,{cap:false});k.lathe(-.5,.785,-.1,[[.004,0],[.026,.03],[.02,.075],[.003,.14]],8,0xffc060,8,{cap:false,j:0});k.lamp(-.5,.95,-.02,0xffb060,1.5,6);
    book(k,.02,.6,.0,0,.01,.001,.01)});
  G.addOb(X,Y,Z,.45,1);G.addOb(X+Math.cos(A)*.45,Y,Z-Math.sin(A)*.45,.3,1);G.addOb(X-Math.cos(A)*.45,Y,Z+Math.sin(A)*.45,.3,1);
  // stacks round her, taller toward the wall, some with weeds between them
  const C=[0x34506e,0x2c4460,0x4a5a4c,0x5a4a3a];k.at(X,Y,Z,A,()=>{for(const[x,z,n]of[[-1.02,-.3,9],[-1.25,-.78,17],[-.86,-1.2,13],[.98,-.45,12],[1.28,-.95,20],[.82,-1.35,10],[-1.36,.2,4],[1.3,-.1,3]]){let y=0;for(let i=0;i<n;i++){const h=.034+R()*.03;book(k,x+(R()-.5)*.05,y,z+(R()-.5)*.05,(R()-.5)*.35+(n%2)*.4,.24+R()*.03,h,.32,C[(R()*4)|0]);y+=h}G.addOb(...k.P(x,0,z),.2,y+.2)}
    // her mat and the low seat
    k.box(0,0,-.72,1.1,.02,.9,0xa8976c,7,o);k.box(0,.02,-.86,.5,.25,.34,0x5a3b2e,4,{j:.03,vox:false});k.box(0,.27,-.86,.46,.06,.32,0x3e5a72,7,{tp:.92,vox:false})});
  // pages hung up to dry between two poles, along the parapet
  const L0=[42.35,-27.1],L1=[41.7,-31.4];for(const[x,z]of[L0,L1])k.cyl(x,21,z,.035,.03,2.15,6,WOOD,4,o);const pt=t=>[lerp(L0[0],L1[0],t),23.05-Math.sin(t*PI)*.24,lerp(L0[1],L1[1],t)];k.tube(Array.from({length:13},(_,i)=>pt(i/12)),.01,4,ROPE,4);const dx=L1[0]-L0[0],dz=L1[1]-L0[1],dl=hyp(dx,dz);
  k.sub=.25;for(let i=0;i<11;i++){if(i===4||i===7||i===8)continue;const t=(i+.8)/12,q=pt(t),w=.13,h=.4+R()*.05,u=[dx/dl*w,dz/dl*w],c=k.col(0xd9cda8,.05);for(const f of[1,-1]){const A=[q[0]-u[0]*f,q[1]-h,q[2]-u[1]*f],B=[q[0]+u[0]*f,q[1]-h,q[2]+u[1]*f],C=[q[0]+u[0]*f,q[1],q[2]+u[1]*f],D=[q[0]-u[0]*f,q[1],q[2]-u[1]*f];if(f<0)k.quad(A,B,C,D,c,7,(a,b)=>(1-b)*.7);for(let j=0;j<4;j++){const a=(j-1.5)/2.2,l=.12+hash2(i,j)*.2,nx=dz/dl*.006*-f,nz=-dx/dl*.006*-f,g=(e,y)=>[q[0]+u[0]*f*(a+e)+nx,q[1]-y,q[2]+u[1]*f*(a+e)+nz];k.quad(g(-.055,.05+l),g(.055,.05+l),g(.055,.05),g(-.055,.05),hex(INK),7,(a,b)=>(.05+l*(1-b))/h*.7)}}}k.sub=1.7;
});

// ================================================================= what comes and goes with the story
const kit=(f,x=0,y=0,z=0,ry=0)=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;f(k);const m=new T.Mesh(k.single.geo(),G.fadeMat());m.castShadow=m.receiveShadow=true;m.visible=false;m.position.set(x,y,z);m.rotation.y=ry;G.scene.add(m);return m};
SET.kit=kit;const DYN=SET.dyn=[];
// on(M) says whether it is there tonight. obs switch with it. lamp: [dx,dy,dz,colour,r,k]
const dyn=(id,at,f,on,q={})=>{const e={id,at,on,ob:(q.ob||[]).map(([x,y,z,r,h])=>{const b=G.addOb(x,y,z,r,h);b.r=-9;return{b,r}}),lamp:q.lamp,tick:q.tick};e.m=kit(f,...at);DYN.push(e);SET[id]=e;return e};
SET.add=dyn;
// a hat with a tiger's face, sewn by somebody who had only heard of tigers
const hat=k=>{const C=0xc08a3e,C2=0x8d5f2a,W=0xe6dcc2;loft(k,[[0,0,0,.112,0,0,0,0,.12],[0,.05,-.004,.114,0,0,0,0,.121],[0,.1,-.01,.098,0,0,0,0,.104],[0,.135,-.014,.06,0,0,0,0,.066],[0,.148,-.016,.004,0,0,0,0,.004]],18,C,7,{j:.03});k.lathe(0,-.012,0,[[.117,0],[.124,.012],[.117,.026]],18,0x3a5a78,7,{cap:false});
  for(const s of[-1,1]){put(k,s*.078,.118,-.01,0,s*.5,-s*.5,q=>{loft(q,[[0,0,0,.034,0,0,0,0,.012],[0,.03,0,.034,0,0,0,0,.012],[0,.055,0,.014,0,0,0,0,.006]],10,C2,7,{cap:2});loft(q,[[0,.004,.008,.02,0,0,0,0,.008],[0,.028,.008,.02,0,0,0,0,.008],[0,.044,.006,.007,0,0,0,0,.004]],8,W,7,{cap:2})});
    // eyes like coins, white brows
    put(k,s*.044,.060,.1075,-.10,s*.40,0,q=>{for(const[r,z,c]of[[.025,0,W],[.017,.0022,0x4a7a62],[.0085,.0044,INK]])loft(q,[[0,0,z,r,0,0,0,r,0],[0,0,z+.0022,r*.92,0,0,0,r*.92,0]],12,c,7,{cap:3,j:0});q.box(0,.029,-.004,.046,.010,.008,W,7,{j:0})});
    for(let i=0;i<3;i++)k.tube([[s*.026,.022+i*.007,.1195],[s*.052,.019+i*.011,.1125],[s*.076,.013+i*.016,.096]],.002,4,W,7)}
  k.lathe(0,.028,.121,[[.001,-.012],[.013,-.004],[.013,.004],[.001,.012]],8,0x9c5a4a,7,{j:0});for(const[y,w]of[[.098,.036],[.113,.026],[.128,.034]])put(k,0,y,.1035-(y-.098)*1.15,-.72,0,0,q=>q.box(0,0,0,w,.006,.006,INK,7,{j:0}));put(k,0,.113,.0875,-.72,0,0,q=>q.box(0,-.017,0,.006,.034,.006,INK,7,{j:0}));
  for(const s of[-1,1])k.tube([[s*.112,.0,.02],[s*.122,-.05,.03],[s*.118,-.1,.03]],.006,5,0x3a5a78,7)};
SET.hat=hat;
// who is under the quilt is turned to the wall
SET.child=k=>{const Q=0x33547c,Q2=0x3f6590;loft(k,[[-.0,.43,.7,.30,0,0,0,.05,0],[0,.45,.56,.32,0,0,0,.075,0],[.02,.46,.38,.315,0,0,0,.09,0],[.03,.47,.2,.31,0,0,0,.115,0],[.04,.475,.02,.305,0,0,0,.14,0],[.045,.475,-.15,.29,0,0,0,.15,0],[.045,.47,-.29,.25,0,0,0,.13,0],[.04,.46,-.35,.2,0,0,0,.095,0]],22,Q,7,{cap:3,j:.02});
  // block-printed flowers, white on blue: five petals round a seed, set out in rows that have slipped
  for(let r=0;r<7;r++)for(let c=0;c<6;c++){const z=-.27+r*.145+(hash2(r,c)-.5)*.03,a=.32+(c+(r%2)*.5)*.46+(hash2(c,r+5)-.5)*.1;if(a>2.82||z>.66)continue;const sr=z<-.2?.86:1,rx=lerp(.29,.32,smooth(-.15,.5,z))*sr,ry=lerp(.15,.075,smooth(-.1,.56,z)),y0=.472-.02*smooth(.2,.6,z),at=(u,v)=>{const b=a-u/.3;return[.035+Math.cos(b)*rx*1.012,y0+Math.sin(b)*ry*1.02+.003,z+v]},q=hash2(r+3,c)*TAU,s=.021+hash2(c,r)*.006,W=hex(0xb9c3c4);
    for(let i=0;i<5;i++){const g=q+i/5*TAU,p=(l,o)=>at(Math.cos(g+o)*l,Math.sin(g+o)*l);k.quad(p(s*.28,0),p(s*.8,.42),p(s*1.12,0),p(s*.8,-.42),W,7)}}
  loft(k,[[.04,.47,-.33,.215,0,0,0,.105,0],[.04,.475,-.36,.21,0,0,0,.1,0]],18,0xcfc7b4,7,{cap:3,j:.02});
  put(k,.03,.575,-.475,-1.15,.0,.85,hat)};
// one small mound. somebody has set his bell on a stick
SET.mnd=[-8.75,1,96.1];
const SOIL=0x6e543c,SOIL2=0x57422f,SOIL3=0x8a6c4e;
const HR=.66;
// ground that has been opened: the paving is up, the earth under it is dark and still damp
const ON=34,edge=(i,q,y)=>{i%=ON;const a=i/ON*TAU,e=(1+.10*Math.sin(i*1.9)+.09*Math.sin(i*.8+2)+.05*Math.sin(i*4.3))*q;return[Math.cos(a)*.98*e,y,Math.sin(a)*1.28*e]};
const opened=(k,R,rim)=>{const N=ON,p=edge,I=rim?HR:0,c=hex(SOIL2),d=hex(0x463524);
  for(let i=0;i<N;i++){k.quad(p(i,I,.03),p(i+1,I,.03),p(i+1,.9,.026),p(i,.9,.026),c,11);k.quad(p(i,.9,.026),p(i+1,.9,.026),p(i+1,1,.004),p(i,1,.004),d,11)}
  if(rim)for(let i=0;i<54;i++){const a=i/54*TAU+(R()-.5)*.1,s=.09+R()*.07,q=.80+R()*.16;put(k,Math.cos(a)*.98*q*.94,-.01,Math.sin(a)*1.28*q*.94,R()*.4,R()*3,R()*.4,K=>K.lathe(0,0,0,[[s*1.1,0],[s*1.2,s*.35],[s*.8,s*.95],[.01,s*1.15]],6,[SOIL,SOIL3,SOIL2][i%3],11,{j:.08}))}
  // the stones that were lifted, thrown to one side
  for(let i=0;i<15;i++){const a=4.02+(i%8)*.115+(R()-.5)*.08,q=1.14+(i>7?.06:.0)+R()*.10+(i%3)*.10,s=.10+R()*.045,y=i>7?.085:.0;put(k,Math.cos(a)*1.05*q,y,Math.sin(a)*1.32*q,(R()-.5)*(i>7?.9:.3),R()*3,(R()-.5)*(i>7?.9:.3),K=>loft(K,[[0,0,0,s*1.15,0,0,0,0,s*.9],[0,.035,0,s*1.25,0,0,0,0,s],[0,.085,0,s*1.1,0,0,0,0,s*.86],[0,.1,0,s*.7,0,0,0,0,s*.5]],7,[0xb0a48f,0x97897a,0xc0b398][i%3],0,{cap:3,j:.05}))}
  // whoever dug it left the spade standing
  put(k,.92,.0,-.78,.16,.5,-.13,K=>{K.box(0,-.12,0,.19,.36,.018,0x4d545c,6,{j:.02});K.box(0,.23,0,.2,.02,.034,0x3c4249,6,{j:0});K.box(0,.2,0,.036,.98,.036,WOOD,4,{j:.02});K.box(0,1.17,0,.17,.038,.04,WOOD,4,{j:.02})})};
const pit=k=>opened(k,RNG(8),1);
// the hole itself goes below the paving. it is drawn over the floor and writes its own depth, so what lies in it is really down there
const hole=k=>{const rows=[[HR+.012,.031,0x6b5038],[HR-.02,-.05,0x8f6c4b],[HR-.05,-.20,0x785a3e],[HR-.075,-.36,0x5c4530],[HR-.10,-.50,0x453324]];const jig=(i,r)=>r===0||r>=rows.length?0:(hash2(i%ON,r*7)-.5)*.045;
  for(let r=0;r<rows.length-1;r++)for(let i=0;i<ON;i++){const[a,ya]=rows[r],[b,yb,c]=rows[r+1];k.quad(edge(i,b+jig(i,r+1),yb),edge(i+1,b+jig(i+1,r+1),yb),edge(i+1,a+jig(i+1,r),ya),edge(i,a+jig(i,r),ya),k.col(c,.09),11)}
  const L=rows.length-1;for(let i=0;i<ON;i++){const q=(n,z)=>edge(n,z?rows[L][0]+jig(n,L):0,rows[L][1]);k.quad(q(i,0),q(i+1,0),q(i+1,1),q(i,1),hex(0x2c2017),11)}};
// what the spade brings, lying where it falls on the little lid
const lidY=(x,z)=>{const t=z/SMALL.L+.5,w=SMALL.W*lerp(1.05,.8,t)*.52;return SMALL.H*.97-z*.085+lerp(.2,.135,t)*Math.pow(Math.max(0,1-(x/w)*(x/w)),.4)};
const clods=n=>k=>{const R=RNG(31+n*7),N=[20,30,46][n];for(let i=0;i<N;){const x=(R()+R()-1)*.25,z=(R()+R()-1)*.55+(n===1?-.05:.10);if(Math.abs(x)<.155&&z<-.17)continue;i++;const s=.022+R()*R()*.05+n*.004;put(k,x,lidY(x,z)-.006+(n*.012)*R(),z,R()*.7,R()*3,R()*.7,K=>K.lathe(0,0,0,[[s*1.15,0],[s*1.25,s*.35],[s*.8,s*.8],[.004,s*.95]],6,[SOIL3,SOIL,SOIL2][i%3],11,{j:.09}))}};
const mound=(k)=>{const R=RNG(5);opened(k,R,0);loft(k,[[0,0,0,.74,0,0,0,0,1.0],[0,.1,0,.68,0,0,0,0,.93],[0,.24,.02,.52,0,0,0,0,.74],[0,.36,.03,.31,0,0,0,0,.47],[0,.415,.03,.1,0,0,0,0,.16],[0,.42,.03,.004,0,0,0,0,.006]],26,SOIL,11,{j:.06});
  for(let i=0;i<74;i++){const a=R()*TAU,q=.08+1.12*Math.sqrt(R()),y=Math.max(.02,.425*(1-q*q))-.012,s=.022+R()*.036;put(k,Math.cos(a)*q*.74,y,.03+Math.sin(a)*q*1.0,R(),R()*3,R(),K=>K.lathe(0,0,0,[[s*1.1,0],[s*1.2,s*.4],[s*.8,s],[.004,s*1.2]],5,[SOIL3,SOIL2,SOIL][i%3],11,{j:.1}))}
  for(let i=0;i<15;i++){const a=R()*TAU,q=i<4?.12+i*.05:.3+R()*.95,r=.052,y=q<.95?.425*(1-Math.min(1,q)**2)+.012:.012,t=q<.95?.5*q:0;put(k,Math.cos(a)*q*.74,y,.05+Math.sin(a)*q,t*Math.sin(a),0,-t*Math.cos(a),K=>{const c=K.col(0xe6dcc0,.04);for(let j=0;j<8;j++){const u=j/8*TAU,v=(j+1)/8*TAU,p=(g,w)=>[Math.cos(g)*w,0,Math.sin(g)*w];K.quad(p(v,r),p(u,r),p(u,.018),p(v,.018),c,7)}})}
  k.box(-.02,.3,-.52,.035,.95,.035,WOOD,4,o);k.box(.09,1.22,-.52,.24,.028,.03,WOOD,4,o);put(k,-.04,.43,.2,-.42,.25,.05,hat,1.05);
  k.at(.62,0,.98,0,()=>{lantern(k,0,.02,0,.62,PAPER,0)});
  // a bowl, three sticks of incense
  k.lathe(.18,.0,1.22,[[.06,0],[.1,.07],[.095,.07],[.05,.03]],12,0x6b7f86,9,{cap:false});for(let i=0;i<3;i++)k.tube([[.16+i*.02,.03,1.22],[.15+i*.03,.3,1.22+(i-1)*.02]],.004,4,0x6b4632,4)};
const lbell=k=>{k.lathe(0,-.115,0,[[.048,0],[.05,.008],[.042,.03],[.036,.065],[.022,.09],[.004,.098]],14,0x9a7a40,6,{cap:false});k.lathe(0,-.13,0,[[.001,0],[.011,.01],[.004,.03],[.003,.1]],7,IRON,6);k.tube([[0,-.02,0],[0,.02,0]],.005,4,ROPE,4);k.quad([-.014,-.24,.001],[.014,-.24,.001],[.014,-.125,.001],[-.014,-.125,.001],hex(PLASTER),7);k.quad([.014,-.24,-.001],[-.014,-.24,-.001],[-.014,-.125,-.001],[.014,-.125,-.001],hex(PLASTER),7)};
// ---- the counter in the yard. it is, of course, a coffin
SET.shop=[2.35,1,93.35,-2.1];SET.jiS=(()=>{const[x,y,z,a]=SET.shop;return[x-Math.sin(a)*.95,y,z-Math.cos(a)*.95,a]})();
const doll=(k,x,y,z,a,s=1)=>put(k,x,y,z,0,a,0,q=>{const W=0xddd4bd;q.box(0,.0,0,.03,.26,.012,WOOD,4,{j:0});q.box(0,.12,0,.17,.2,.03,W,7,{j:.02,tp:.62});q.box(0,.3,0,.32,.055,.022,W,7,{j:.02});loft(q,[[0,.36,0,.03,0,0,0,0,.02],[0,.4,0,.062,0,0,0,0,.034],[0,.45,0,.062,0,0,0,0,.034],[0,.485,0,.025,0,0,0,0,.016]],12,W,7,{cap:3});q.box(0,.47,-.005,.1,.035,.05,INK,7,{j:0});for(const e of[-1,1]){q.box(e*.024,.427,.034,.016,.004,.003,INK,0,{j:0});loft(q,[[e*.036,.405,.033,.012,0,0,0,.012,0],[e*.036,.405,.036,.01,0,0,0,.01,0]],8,0xc98a78,7,{cap:3,j:0})}q.box(0,.21,.018,.05,.09,.004,0x3a5a78,7,{j:0})},s);
const shop=k=>{for(const z of[-.7,.7])k.box(0,0,z,1.12,.17,.17,WOOD,4);const LO=.335;k.at(0,.5-LO,0,0,()=>{cof(k,{...RAW,c:'black'});lidAt(k,{...RAW,c:'black'})});
  // a runner over the lid, with things for sale laid along it
  k.at(0,-LO,0,0,()=>{const N=9,c=k.col(0x3d6a5a,.02);for(let i=0;i<N;i++){const g=(j,z)=>{const u=j/N*2-1,a=(1-(u+1)/2)*PI;return[Math.cos(a)*.56*1.0,1.135+Math.max(-.32,Math.pow(Math.sin(a),.8)*.19-(Math.abs(u)>.86?.26*(Math.abs(u)-.86)/.14:0)),z]};k.quad(g(i,.62),g(i+1,.62),g(i+1,-.62),g(i,-.62),c,7)}});
  k.at(0,1.335-LO,0,PI/2,()=>{doll(k,-.42,0,.05,.1);doll(k,-.18,-.0,-.02,-.12,.86);doll(k,.02,0,.08,.05,.72);put(k,.33,.0,.1,0,.4,0,q=>{for(let i=0;i<8;i++)q.box(0,.0,-.21+i*.06,.034,.012,.06,i%2?0xb08a52:0x9a7440,4,{j:.03})});k.box(.52,0,-.02,.26,.05,.2,0x8f8468,7,{tp:.94});k.box(.52,.05,-.02,.25,.05,.2,0x9c906f,7,{tp:.94})});
  // a pole with his lamp and a board
  k.box(-.62,0,-1.42,.09,2.7,.09,WOOD,4,o);k.box(-.3,2.52,-1.42,.85,.07,.07,WOOD,4,o);lantern(k,.02,1.92,-1.42,.85,PAPER,0)};
// the one he can be asked to try
SET.try=[.35,1,95.2,1.25];
const words=(s,w,c)=>{ // brush words turned into flat pieces, so that they are lit and age like everything else
  const n=[...s].length,S=72,cv=document.createElement('canvas');cv.width=S;cv.height=S*n;const x=cv.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.font=`${S*.86}px CY,CYT,serif`;x.textAlign='center';x.textBaseline='middle';[...s].forEach((h,i)=>x.fillText(h,S/2,S*(i+.53)));const d=x.getImageData(0,0,S,S*n).data,q=w/S;
  return k=>{const cc=hex(c);for(let y=0;y<S*n;y++){let a=-1;for(let i=0;i<=S;i++){const on=i<S&&d[(y*S+i)*4+3]>120&&vnoise(i*.17+7,y*.17)>.13;if(on&&a<0)a=i;else if(!on&&a>=0){const X0=(a-S/2)*q,X1=(i-S/2)*q,Y=-y*q;k.quad([X0,Y-q*1.04,0],[X1,Y-q*1.04,0],[X1,Y,0],[X0,Y,0],cc,0);a=-1}}}}};
const board=(k,s,w,c=0x4a3228)=>{const n=[...s].length,h=w*n+.12;k.box(0,-h,0,w+.12,h,.045,c,4,{j:.03,vox:false});k.box(0,-.02,0,w+.18,.05,.07,INK,4,o);k.box(0,-h-.02,0,w+.18,.05,.07,INK,4,o);};
// the board hangs there from the start; its words join it once the brush font has come
const ink=(e,s,w)=>{if(!e.m.parent)return;const g=words(s,w,0xdcc896),m=kit(k=>{k.at(0,-.06,.027,0,()=>g(k));k.at(0,-.06,-.027,PI,()=>g(k))});m.visible=true;e.m.add(m)};
const signs=()=>{const M=()=>true,A=dyn('sg1',[-7.98,4.3,52.05,0],k=>board(k,'试寿材',.42),M,{lamp:[-.55,-.35,-.75,[1.6,1.05,.5],4.5,.9]});const[x,y,z,a]=SET.shop,p=(dx,dz)=>[x+dx*Math.cos(a)+dz*Math.sin(a),z-dx*Math.sin(a)+dz*Math.cos(a)],q=p(-.33,-1.42);const B=dyn('sg2',[q[0],y+2.5,q[1],a],k=>board(k,'寿材',.34),M2=>SET.shp&&SET.shp.on(M2));const f=()=>{ink(A,'试寿材',.42);ink(B,'寿材',.34)};if(document.fonts&&document.fonts.load)document.fonts.load('40px CY','寿').then(f,f);else f()};

G.hook('props',()=>{DYN.length=0;const F=M=>M&&M.R.folk||{};
  SET.tub=kit(k=>cof(k,{...RAW,open:1}));SET.top=kit(k=>lid(k,RAW));SET.pit=kit(pit);SET.hole=kit(hole);SET.clod=[0,1,2].map(n=>kit(clods(n)));SET.hole.material.depthFunc=T.AlwaysDepth;SET.hole.castShadow=false;SET.hole.renderOrder=1;SET.pit.renderOrder=2;for(const m of SET.clod)m.renderOrder=3;SET.sml=kit(k=>{cof(k,SMALL);lidAt(k,SMALL);put(k,0,.545,-.33,-.46,PI,0,hat)});SET.sml.renderOrder=2;
  dyn('kid',[...SET.cot,0],SET.child,M=>!(F(M).zh>=4));
  dyn('fold',[...SET.cot,0],k=>{k.box(0,.43,.35,.5,.07,.36,0x33547c,7,{tp:.96});k.box(0,.5,.35,.48,.06,.35,0x3f6590,7,{tp:.95})},M=>F(M).zh>=4);
  dyn('mound',[...SET.mnd,.25],mound,M=>F(M).zh>=4,{ob:[[SET.mnd[0],1,SET.mnd[2],.75,1]],lamp:[.75,.5,.9,[1.6,1.0,.45],4.2,.8]});
  {const a=.25,[x,y,z]=SET.mnd;SET.bl=dyn('mbell',[x+.18*Math.cos(a)-.52*Math.sin(a),y+1.215,z-.18*Math.sin(a)-.52*Math.cos(a),a],lbell,M=>F(M).zh>=4,{tick:(e,dt)=>{e.sw=Math.max(0,(e.sw||0)-dt*.35);e.m.rotation.x=Math.sin(G.time*5.2)*.5*e.sw}})}
  {const[x,y,z,a]=SET.shop,s=Math.sin(a),c=Math.cos(a);dyn('shp',SET.shop,shop,M=>F(M).ji>=1,{ob:[-.75,0,.75].map(d=>[x+s*d*0+c*0+Math.sin(a)*d,y,z+Math.cos(a)*d,.5,1.2]),lamp:[.02,2.1,-1.42,[1.7,1.1,.5],6,.9]})}
  {const[x,y,z,a]=SET.try,O={...RAW};SET.tb=dyn('tryb',[x,y+.05,z,a],k=>cof(k,{...O,open:1,bed:0xa7664a}),M=>F(M).ji>=1,{ob:[[x-Math.sin(a)*.6,y,z-Math.cos(a)*.6,.45,1],[x+Math.sin(a)*.6,y,z+Math.cos(a)*.6,.45,1]]});SET.tl=dyn('tryl',[x,y,z,a],k=>lid(k,O),M=>F(M).ji>=1);SET.lidPos(0)}
  // the paper lantern of whoever digs there at night. it hangs unlit until he is about
  {const[x,y,z]=G.FAR.lamp;dyn('wul',[x-.36,y+1.196,z+.04,0],k=>k.lathe(0,0,0,[[.073,0],[.176,.05],[.207,.2],[.176,.364],[.073,.418]],10,PAPER,8,{cap:false,j:0}),M=>G.BOSSES.bandit.about(M),{lamp:[0,.2,0,[1.9,1.2,.45],9,1.1]})}
  signs()});
// 0 = leaning beside it, 1 = shut
SET.lidPos=u=>{const[x,y,z,a]=SET.try,m=SET.tl.m,s=Math.sin(a),c=Math.cos(a),dx=lerp(.86,0,u),up=Math.sin(u*PI)*.35;m.position.set(x+c*dx,y+lerp(.32,.05+.64*.97,u)+up,z-s*dx);m.rotation.set(lerp(0,Math.atan(.26*.64/2.25),u),a,lerp(-1.02,0,u),'YXZ')};
G.hook('prop',(M,dt)=>{const p=G.P,on=M&&!M.rush&&p;for(const e of DYN){const v=!!(on&&!e.off&&e.on(M)),near=v&&hyp(e.at[0]-p.x,e.at[2]-p.z)<62;e.m.visible=near;for(const q of e.ob)q.b.r=v?q.r:-9;if(near){e.tick&&e.tick(e,dt);const L=e.lamp;if(L){const a=e.at[3]||0,c=Math.cos(a),s=Math.sin(a);G.light(e.at[0]+L[0]*c+L[2]*s,e.at[1]+L[1],e.at[2]-L[0]*s+L[2]*c,L[3],L[4],0,L[5])}}}
  if(!on)return;
  // the pot is still on; the incense still burns
  const[X,Y,Z]=[9.55,2.55,36.35];if(hyp(p.x-X,p.z-Z)<26&&Math.random()<dt*7)G.spark(X+(Math.random()-.5)*.08,Y,Z+(Math.random()-.5)*.08,(Math.random()-.5)*.1,.42,.05,1.7,.22,[.2,.21,.22],1,{a:.32,gs:.35,dr:.3});
  if(SET.mound&&SET.mound.m.visible&&hyp(p.x-SET.mnd[0],p.z-SET.mnd[2])<20&&Math.random()<dt*5)G.spark(SET.mnd[0]+.45,1.32,SET.mnd[2]+1.13,.02,.3,0,2,.09,[.24,.24,.25],1,{a:.3,gs:.2,dr:.2});
});
}
