// Burial chests. Most of them hold what the dead were meant to take along; a few hold somebody.
// The tell: a true chest wears an unbroken paper seal and its incense climbs. The other kind breathes, and draws the smoke in
'use strict';
{
const T=THREE,{B,M,BR}=G.parts,{e,zs,horn}=G.sculpt,MO=G.MONSTERS;
const LAC=0x231a1b,LAC2=0x2f2022,CIN=0x2f6b59,CIN2=0x5f4524,GILT=0xb8924a,PAPER=0xe6dfcc,INK=0x15131a,IRON=0x4b515b,SKN=0xcabfb0,SKN2=0xa99a8c,HEMP=0xb4aa94;
const W=1.12,D=.62,H=.42,X=W/2,Z=D/2;                       // the box: width, depth, height of the wall
// the lid seen from the side, from the back edge over the top to the front edge: [z, y]
const PRO=[[-Z-.03,H-.03],[-Z-.032,H+.045]];for(let i=0;i<=10;i++){const a=PI*(1-i/10);PRO.push([Math.cos(a)*(Z+.018),H+.055+Math.pow(Math.sin(a),.8)*.135])}PRO.push([Z+.032,H+.045],[Z+.03,H-.03]);
const TOP=H+.19;
// a sheet drawn along x over a side profile. off lifts it off the surface, inv shows its underside
const drape=(K,P,x0,x1,c,mat,{off=0,inv=0,j=.03,n=1,cf,wob}={})=>{c=K.col(c,j);const b=K.single,s=b.n,m=P.length,N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],q=P[Math.min(m-1,i+1)],z=q[0]-a[0],y=q[1]-a[1],l=hyp(z,y)||1;return[-y/l,z/l]}),g=inv?-1:1;
  for(let i=0;i<m;i++)for(let k=0;k<=n;k++){const u=k/n,q=cf?cf(i/(m-1),u):1,w=wob?wob(i/(m-1),u):0,p=K.P(lerp(x0,x1,u),P[i][1]+N[i][1]*(off+w),P[i][0]+N[i][0]*(off+w)),d=K.D(0,N[i][1]*g,N[i][0]*g);b.v(...p,...d,c[0]*q,c[1]*q,c[2]*q,mat,0)}
  for(let i=0;i<m-1;i++)for(let k=0;k<n;k++){const a=s+i*(n+1)+k,d=a+n+1;inv?b.ix.push(a,a+1,d+1,a,d+1,d):b.ix.push(a,d+1,a+1,a,d,d+1)}};
const line=(K,pts,r=.005,c=GILT,o={})=>horn(K,pts,()=>r,c,M.metal,4,{j:0,cap:0,...o});
const ring=(K,x,y,z,r,w,c,ax=2,n=16)=>{const L=[];for(let i=0;i<=n;i++){const a=i/n*TAU,u=Math.cos(a)*r,v=Math.sin(a)*r;L.push(ax===2?[x+u,y+v,z]:ax===0?[x,y+v,z+u]:[x+u,y,z+v])}horn(K,L,()=>w,c,M.metal,5,{cap:0,j:0,up:ax===0?[1,0,0]:[0,1,.01]})};
// the front leans out a little as it rises
const fz=y=>lerp(Z-.028,Z,clamp((y-.05)/(H-.05))),fx=y=>lerp(X-.04,X,clamp((y-.05)/(H-.05)));
// a scroll of cloud, the way a coffin painter pulls it in one stroke
const curl=(K,x,y,s,f)=>{const L=[];for(let i=0;i<=16;i++){const t=i/16,a=t*TAU*1.15+.4,r=s*(1-t*.72);L.push([x+f*(Math.cos(a)*r+t*s*.5),y+Math.sin(a)*r*.8,fz(y)+.0065])}line(K,L,.0048);line(K,[[x-f*s*.2,y-s*.85,fz(y)+.006],[x+f*s*.9,y-s*.95,fz(y)+.006],[x+f*s*1.9,y-s*.5,fz(y)+.006]],.0042)};
const body=(K,o={})=>{
  // four walls, their inner faces, the floor inside
  const b0=.05,x0=X-.04,z0=Z-.028,t=.038,q=(a,b,c,d,co,m=M.wood)=>K.quad(a,b,c,d,K.col(co,.05),m);
  q([-x0,b0,z0],[x0,b0,z0],[X,H,Z],[-X,H,Z],LAC);q([x0,b0,-z0],[-x0,b0,-z0],[-X,H,-Z],[X,H,-Z],LAC);q([x0,b0,z0],[x0,b0,-z0],[X,H,-Z],[X,H,Z],LAC);q([-x0,b0,-z0],[-x0,b0,z0],[-X,H,Z],[-X,H,-Z],LAC);
  const ix=X-t,iz=Z-t,f=o.floor??.1,IN=o.meat?0x3a1214:CIN2;q([ix,f,iz],[-ix,f,iz],[-ix,H,iz],[ix,H,iz],IN);q([-ix,f,-iz],[ix,f,-iz],[ix,H,-iz],[-ix,H,-iz],IN);q([ix,f,-iz],[ix,f,iz],[ix,H,iz],[ix,H,-iz],IN);q([-ix,f,iz],[-ix,f,-iz],[-ix,H,-iz],[-ix,H,iz],IN);q([-ix,f,iz],[ix,f,iz],[ix,f,-iz],[-ix,f,-iz],o.meat?0x1a0a0c:0x3a1a16);
  for(const[a,b,c,d]of[[-X,X,iz,Z],[-X,X,-Z,-iz],[ix,X,-iz,iz],[-X,-ix,-iz,iz]])q([a,H,d],[b,H,d],[b,H,c],[a,H,c],GILT,M.metal);
  q([-x0,b0,-z0],[x0,b0,-z0],[x0,b0,z0],[-x0,b0,z0],0x120d0e);
  // the painted panels, framed in gold
  const pan=(x0,x1,y0,y1)=>{const P=y=>fz(y)+.004;q([x0,y0,P(y0)],[x1,y0,P(y0)],[x1,y1,P(y1)],[x0,y1,P(y1)],CIN,M.cloth);line(K,[[x0,y0,P(y0)+.002],[x1,y0,P(y0)+.002]]);line(K,[[x0,y1,P(y1)+.002],[x1,y1,P(y1)+.002]]);for(const x of[x0,x1])line(K,[[x,y0,P(y0)+.002],[x,y1,P(y1)+.002]])};
  for(const s of[-1,1]){pan(Math.min(s*.105,s*.225),Math.max(s*.105,s*.225),.1,.34);pan(Math.min(s*.32,s*.485),Math.max(s*.32,s*.485),.1,.34);curl(K,s*.4,.235,.052,s);curl(K,s*.155,.2,.034,s)}
  // the short sides: a round panel and an iron ring to carry it by
  for(const s of[-1,1]){const sx=y=>s*(fx(y)+.004);K.at(0,0,0,0,()=>{const c=K.col(CIN,.03),n=18,cy=.235;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=(a,r)=>[sx(cy+Math.sin(a)*r),cy+Math.sin(a)*r,Math.cos(a)*r*1.25];s>0?K.quad(p(a,0),p(b,.125),p(a,.125),p(a,0),c,M.cloth):K.quad(p(a,0),p(a,.125),p(b,.125),p(b,0),c,M.cloth)}
    const L=[];for(let i=0;i<=n;i++){const a=i/n*TAU;L.push([sx(cy+Math.sin(a)*.125)+s*.002,cy+Math.sin(a)*.125,Math.cos(a)*.156])}line(K,L,.0055,GILT,{up:[1,0,0]});ring(K,s*(X+.018),.2,0,.062,.0085,IRON,0,14);K.box(s*(X-.004),.245,0,.045,.045,.05,BR,M.metal,{j:0})})}
  // bronze at the corners, nailed on; low feet
  for(const sx of[-1,1])for(const sz of[-1,1]){const w=.075,P=(x,y,z)=>[sx*x,y,sz*z],Q=(a,b,c,d)=>sx*sz>0?q(a,b,c,d,BR,M.metal):q(b,a,d,c,BR,M.metal),k=.0065;
    Q(P(x0-w,b0,z0+k),P(x0+k,b0,z0+k),P(X+k,H-.035,Z+k),P(X-w,H-.035,Z+k));Q(P(x0+k,b0,z0+k),P(x0+k,b0,z0-w),P(X+k,H-.035,Z-w),P(X+k,H-.035,Z+k));
    for(const y of[.11,.3])for(const[x,z]of[[fx(y)-.04,fz(y)+.008],[fx(y)+.008,fz(y)-.04]])K.box(sx*x,y,sz*z,.016,.016,.016,GILT,M.metal,{j:0});
    K.box(sx*(X-.085),0,sz*(Z-.075),.12,.055,.1,BR,M.metal,{j:.04,tp:1.1})}
  K.box(0,.05,0,W-.1,.022,D-.055,LAC2,M.wood,{j:.04});K.box(0,0,0,W-.17,.055,D-.12,0x100c0d,M.wood,{j:0});
  // the clasp on either side of the seal: a small beast's face with the ring in its mouth
  for(const s of[-1,1]){const x=s*.272,z=fz(.33)+.004;K.box(x,.265,z+.002,.07,.13,.012,BR,M.metal,{j:0});for(const u of[-1,1]){K.box(x+u*.017,.345,z+.01,.014,.012,.008,INK,0,{j:0});horn(K,[[x+u*.012,.362,z+.008],[x+u*.03,.38,z+.012],[x+u*.038,.4,z+.006]],[.008,.002],BR,M.metal,5)}K.box(x,.322,z+.01,.02,.02,.014,GILT,M.metal,{j:0});ring(K,x,.285,z+.018,.026,.0052,GILT,2,12)}
  if(!o.meat){ // what lies inside once the thing itself is gone: folded paper gold
    for(let i=0;i<15;i++){const a=hash2(i,3)*TAU,r=.4*Math.sqrt(hash2(i,5)),x=Math.cos(a)*r*1.05,z=Math.sin(a)*r*.46,y=.1+.05*hash2(i,8)+(1-r/.4)*.06;K.at(x,y,z,hash2(i,9)*PI,()=>{const c=i%4===3?PAPER:GILT;K.loft([e(0,.045,.026),e(.018,.055,.032),e(.034,.075,.024)],8,c,M.cloth,{cap:2,g0:.7});K.loft([e(.02,.024,.02),e(.045,.02,.017),e(.053,.006,.005)],7,c,M.cloth)})}}
};
// the paper across the join. whole on a true chest; on the other it has been torn, and hangs
const GL=[[0,.86,.52],[-.18,.72,.2],[.17,.7,.2],[0,.6,.62],[-.12,.47,.3],[.2,.44,.14],[0,.34,.5],[-.2,.2,.18],[.1,.17,.36]];
const sealLow=(K,torn)=>{const y0=.085,y1=torn?H-.075:H+.0,w=.062,n=7,P=[];for(let i=0;i<=n;i++){const y=lerp(y0,y1,i/n);P.push([y,fz(y)+(torn?.012+.03*Math.pow(i/n,2.2):.0085)])}
  const c=K.col(PAPER,.02);for(let i=0;i<n;i++){const[a,za]=P[i],[b,zb]=P[i+1],L=torn&&i===n-1;if(L){const m=6;for(let k=0;k<m;k++){const x0=lerp(-w,w,k/m),x1=lerp(-w,w,(k+1)/m),h0=[.0,.03,.008,.042,.016,.05,.02][k],h1=[.0,.03,.008,.042,.016,.05,.02][k+1];K.quad([x0,a,za],[x1,a,za],[x1,b+h1-.02,zb+.006],[x0,b+h0-.02,zb+.004],c,M.cloth)}}else K.quad([-w,a,za],[w,a,za],[w,b,zb],[-w,b,zb],c,M.cloth)}
  for(const[x,y,l]of GL){const yy=lerp(y0,y1,y*.86);if(torn&&y>.75)continue;const z=fz(yy)+(torn?.0145+.03*Math.pow(y*.86,2.2):.011);K.box(x*w,yy,z,l*w*1.5,.009,.004,INK,0,{j:0});if(l>.4)K.box(x*w,yy-.02,z,.0085,.036,.004,INK,0,{j:0})}
  if(!torn)K.box(0,H-.052,fz(H)+.0105,.075,.055,.004,CIN,0,{j:0})};
const sealUp=(K,torn)=>{const w=.062,P=PRO.slice(6),c=PAPER;drape(K,P.slice(0,torn?-1:undefined),-w,w,c,M.cloth,{off:.007,j:.02,n:2});
  if(torn){const y=H+.04,m=6,C=K.col(c,.02);for(let k=0;k<m;k++){const h=[.03,.0,.036,.012,.045,.02,.03];K.quad([lerp(-w,w,k/m),y-.075+h[k],Z+.052],[lerp(-w,w,(k+1)/m),y-.075+h[k+1],Z+.055],[lerp(-w,w,(k+1)/m),y+.006,Z+.0405],[lerp(-w,w,k/m),y+.006,Z+.0405],C,M.cloth)}}
  else K.box(0,H-.024,Z+.041,.075,.045,.004,CIN,0,{j:0});
  for(let i=1;i<4;i++){const p=P[Math.min(P.length-3,i+1)];K.box(0,p[1]+.004,p[0]+.007,w*(1.1-.2*i),.012,.012,INK,0,{j:0})}};
const lid=(K,o={})=>{
  drape(K,PRO,-X-.02,X+.02,LAC,M.wood,{n:4});drape(K,PRO.map(([z,y])=>[z*.93,y-(y>H?.028:.0)]),-X+.02,X-.02,o.meat?0x3a1214:CIN2,M.wood,{inv:1,n:2});
  // cinnabar field with two gold borders, two bronze straps
  const F=PRO.slice(3,-3);for(const s of[-1,1]){const a=s*.33,b=s*.5;drape(K,F,Math.min(a,b),Math.max(a,b),CIN,M.cloth,{off:.003});for(const x of[a,b])line(K,F.map(p=>[x,p[1]+.004,p[0]]),.0045);drape(K,F,Math.min(s*.1,s*.225),Math.max(s*.1,s*.225),CIN,M.cloth,{off:.003});for(const x of[s*.1,s*.225])line(K,F.map(p=>[x,p[1]+.004,p[0]]),.0045);
    drape(K,PRO,Math.min(s*.24,s*.305),Math.max(s*.24,s*.305),BR,M.metal,{off:.007,j:0});for(const i of[1,4,7,9,PRO.length-2])K.box(s*.272,PRO[i][1]+(i>1&&i<PRO.length-2?.004:-.02),PRO[i][0]+(i===1?-.012:i===PRO.length-2?.012:0),.018,.014,.018,GILT,M.metal,{j:0});
    // the raised boards at head and foot
    const cy=H+.04,G1=PRO.map(([z,y])=>[z*1.045,cy+(y-cy)*1.11]),x0=s*(X-.012),x1=s*(X+.05);drape(K,G1,Math.min(x0,x1),Math.max(x0,x1),LAC2,M.wood);
    for(const[xx,f]of[[x1,s],[x0,-s]]){const c=K.col(xx===x1?CIN:LAC2,.03);for(let i=0;i<G1.length-1;i++){const p=[xx,G1[i][1],G1[i][0]],r=[xx,G1[i+1][1],G1[i+1][0]],o=[xx,cy,0];f>0?K.quad(o,r,p,o,c,M.wood):K.quad(o,p,r,o,c,M.wood)}}
    line(K,G1.map(([z,y])=>[x1+s*.003,cy+(y-cy)*.86,z*.88]),.0055,GILT,{up:[1,0,0]});for(let k=0;k<5;k++){const a=PI*(.14+k*.18),L=[];for(let i=0;i<=8;i++){const t=i/8*PI,r=.105*Math.sin(t),aa=a+(t/PI-.5)*.5;L.push([x1+s*.004,cy+Math.sin(aa)*r*.95-.012,Math.cos(aa)*r*1.75])}line(K,L,.004,GILT,{up:[1,0,0]})}}
  line(K,[[-X,TOP+.002,0],[X,TOP+.002,0]],.009,GILT);
  // three sticks of incense in a bronze cup, fixed to the ridge
  K.lathe(0,TOP-.012,-.0,[[.036,0],[.03,.012],[.05,.03],[.056,.052],[.047,.058],[.044,.05]],12,BR,M.metal,{cap:false});K.lathe(0,TOP+.03,0,[[.045,0]],10,0x8d857a,M.earth,{cap:true});for(let i=0;i<3;i++){const x=(i-1)*.017,l=[.13,.155,.115][i];horn(K,[[x,TOP+.03,0],[x*1.7,TOP+.03+l,(i%2)*.012]],()=>.0036,0x7a3a2a,M.wood,4,{j:0,cap:0});horn(K,[[x*1.7,TOP+.03+l,(i%2)*.012],[x*1.75,TOP+.044+l,(i%2)*.012]],()=>.0048,0xff7a3a,M.glow,4,{j:0,cap:3})}
};
const TIP=[0,TOP+.19,0];                                      // where the smoke starts, in the box's own space
// ---------- the true kind
const SC=1.16,OPEN=1.92;let geo=null;const CH=G.chests=[];
const wpt=(c,x,y,z,o)=>{const a=Math.cos(c.yaw)*SC,b=Math.sin(c.yaw)*SC;return o.set(c.x+x*a+z*b,c.y+y*SC,c.z-x*b+z*a)};
const mR=new T.Matrix4(),mL=new T.Matrix4(),mA=new T.Matrix4(),mB=new T.Matrix4(),tv=V3();
const put=(u,o,m)=>{const E=m.elements;for(let r=0;r<3;r++)u[o*3+r].set(E[r],E[4+r],E[8+r],E[12+r])};
const lay=c=>{const u=c.m.userData.uB.value;mR.makeRotationY(c.yaw).scale(tv.set(SC,SC,SC)).setPosition(c.x,c.y,c.z);put(u,0,mR);mL.copy(mR).multiply(mA.makeTranslation(0,H,-Z)).multiply(mB.makeRotationX(-c.a)).multiply(mA.makeTranslation(0,-H,Z));put(u,1,mL)};
G.boxObs=(x,y,z,yaw)=>[-1,1].map(s=>G.addOb(x+Math.cos(yaw)*s*.29,y,z-Math.sin(yaw)*s*.29,.4,1.6));
G.buildChests=LOOT=>{const s=new G.Skin();s.p(0,K=>{K.sub=9;body(K);sealLow(K)});s.p(1,K=>{lid(K);sealUp(K)});geo=s.mesh().geometry;
  for(const l of LOOT)if(l.c!=null){const m=G.skinMeshFrom(geo,2);m.userData.uTone.value=.86;m.userData.uPeel.value=.14;m.visible=false;G.scene.add(m);const c={l,m,x:l.x,y:l.y,z:l.z,yaw:l.c,a:0,v:0,ob:G.boxObs(l.x,l.y,l.z,l.c)};l.ch=c;CH.push(c);lay(c)}};
// in front of it, or beside it, but not from behind
G.atChest=(c,p,r=1.72)=>{const dx=p.x-c.x,dz=p.z-c.z;return hyp(dx,dz)<r&&Math.abs(p.y-c.y)<1.2&&dx*Math.sin(c.yaw)+dz*Math.cos(c.yaw)>.12};
const crack=(c)=>{ // the seal goes, dust falls off the lid
  wpt(c,0,H,Z+.05,tv);G.burst(tv.x,tv.y,tv.z,16,1.6,[.9,.86,.76],{life:1.1,size:.07,kind:1,a:.95,up:.6});G.dust(c.x,c.y+H*.6,c.z,9,1.1,.5);G.sfx&&G.sfx.chest&&G.sfx.chest(c)};
G.openChest=c=>{if(c.op)return;c.op=1;c.t=0;crack(c)};
const smoke=(c,dt,inh)=>{ // inh: 0 the smoke climbs, 1 it bends down to the gap under the lid
  if(Math.random()<dt*11){wpt(c,TIP[0]+(Math.random()-.5)*.05,TIP[1],TIP[2],tv);const k=inh>.35;if(k){const x=tv.x,y=tv.y,z=tv.z;wpt(c,(Math.random()-.5)*.3,H+.02,Z+.1,tv);const T1=.95;G.spark(x,y,z,(tv.x-x)/T1*1.05,(tv.y-y)/T1+.12,(tv.z-z)/T1*1.05,T1,.1,[.36,.35,.32],1.25,{a:.62,dr:.12,gs:.35})}else G.spark(tv.x,tv.y,tv.z,(Math.random()-.5)*.05+.05,.42,(Math.random()-.5)*.05,2.4,.085,[.36,.35,.32],1.25,{a:.55,dr:.22,gs:1.2})}
  if(Math.random()<dt*2.2){wpt(c,(Math.random()-.5)*.05,TIP[1],0,tv);G.spark(tv.x,tv.y,tv.z,0,.12,0,.5,.045,[2,.8,.3],0)}};
G.chestSmoke=smoke;
G.chestTick=(dt,M_)=>{const p=G.P,R=M_&&M_.R,c0=G.cam;for(const c of CH){const no=!!M_&&(!!M_.rush||!!c.l.b&&!R.got[c.l.k]&&!M_.lies(c.l));for(const q of c.ob)q.r=no?-9:.4;const d=hyp(c.x-(p?p.x:c0.position.x),c.z-(p?p.z:c0.position.z)),on=!no&&d<44&&Math.abs(c.y-(p?p.y:0))<17;c.m.visible=on;if(!on)continue;
    const got=R&&R.got[c.l.k],lies=M_&&M_.lies(c.l);if(!R){c.op=0}else if(got&&!c.op){c.op=1;c.t=9;c.a=OPEN}else if(!got&&c.op&&c.t>6&&!c.keep){c.op=0;c.a=0}
    if(c.op){c.t+=dt;const u=clamp((c.t-.12)/.75),e1=u<.7?Math.pow(u/.7,2.1)*1.04:1+.04*Math.cos((u-.7)/.3*PI*2)*(1-(u-.7)/.3);const a=c.t>1?OPEN:OPEN*e1;if(c.a!==a){c.a=a;lay(c)}
      if(!got){c.keep=1;wpt(c,0,.3,.05,tv);const k=smooth(.2,.9,c.t);G.light(tv.x,tv.y+.35,tv.z+0,[1.7,1.15,.45],4.6*k,0,1.1*k);G.spark(tv.x,tv.y,tv.z,0,0,0,.05,1.05*k,[1.5,1.05,.4],2);G.spark(tv.x,tv.y,tv.z,0,0,0,.05,.4*k,[1.8,1.5,.95],0);if(Math.random()<dt*22)G.spark(tv.x+(Math.random()-.5)*.8*Math.cos(c.yaw),tv.y,tv.z-(Math.random()-.5)*.8*Math.sin(c.yaw),0,.8+Math.random()*.6,0,1.2,.06,[1.6,1.1,.4],0,{dr:.6})}else c.keep=0}
    else{if(c.a!==0){c.a=0;lay(c)}else if(!c.laid){c.laid=1;lay(c)}if(lies&&d<30)smoke(c,dt,0)}}};
// ---------- 寄棺. nobody was ever laid in it, so something moved in
const Y0=.36,UL=.5,FL=.6,UA=.5,FA=.52,HY=.6,LN=.44;
MO.jiguan={n:'寄棺',quad:1,box:1,turn:4.2,dim:{quad:1,hip:HY,len:LN,nk:.2,ul:UL,fl:FL,tl:UL,sl:FL,ank:.05,hw:.36,shw:.36},wp:null,hp:430,po:100,sp:4.8,notes:46,scale:SC,r:.66,ap:26,nostab:1,
 mk(s){const oy=Y0;s.p(B.hip,K=>{K.sub=9;K.at(0,oy,0,0,()=>{body(K,{meat:1,floor:.12});sealLow(K,1);
    // long coffin nails, driven in from the outside, make very good teeth
    const nail=(x,z,h,lx,lz)=>horn(K,[[x,H-.06,z],[x+lx*.3,H+h*.5,z+lz*.3],[x+lx,H+h,z+lz]],[.017,.002],IRON,M.metal,4,{j:.12});for(let i=0;i<13;i++){const x=lerp(-X+.075,X-.075,i/12);nail(x,Z-.062,.07+.075*hash2(i,1),(hash2(i,2)-.5)*.05,-.035-.03*hash2(i,4))}for(const q of[-1,1])for(let i=0;i<4;i++)nail(q*(X-.062),lerp(Z-.13,-Z+.12,i/3),.06+.05*hash2(i,q+7),-q*.035,0);
    // hair and torn grave cloth down there, not a floor
    for(let i=0;i<9;i++){const x=(hash2(i,11)-.5)*.8,z=(hash2(i,12)-.5)*.3;horn(K,[[x,.12,z],[x*.9,.2,z+.05],[x*.8+.04,.16,z+.12]],[.035,.012],i%3?0x2a1214:HEMP,M.cloth,5,{flat:.4})}})});
  s.p(B.hd,K=>{K.sub=9;K.at(0,oy,0,0,()=>{lid(K,{meat:1});sealUp(K,1);for(let i=0;i<12;i++){const x=lerp(-X+.1,X-.1,i/11),h=.08+.08*hash2(i,21);horn(K,[[x,H+.03,Z-.045],[x+(hash2(i,22)-.5)*.03,H+.03-h*.5,Z-.06],[x+(hash2(i,22)-.5)*.05,H+.03-h,Z-.1]],[.017,.002],IRON,M.metal,4,{j:.12})}})});
  // finger ends that hold the lid from the inside
  s.p(B.ch,K=>{for(let i=0;i<4;i++){const x=.33+i*.032;horn(K,[[x,-.05,-.06],[x,.012,-.03],[x+.003,.018,.0],[x+.004,.0,.022]],t=>.0125*(1-t*.25),SKN,M.skin,6);K.box(x+.004,-.004,.026,.013,.016,.005,0x5a4a44,M.bone,{j:0})}});
  // four borrowed arms to stand on. shoulder, elbow, wrist, hand
  const arm=(b,x,z)=>{const y0=HY-.02,y1=y0-UL,y2=y1-FL;s.p(b,K=>{K.loft([e(y1-.02,.036,.036,z,x),e(y1+.05,.041,.042,z,x),e(y1+UL*.5,.052,.05,z,x),e(y1+UL*.82,.058,.056,z,x),e(y0+.04,.045,.045,z,x)],10,SKN,M.skin,{cap:3});for(let i=0;i<4;i++)K.loft([e(y1+UL*(.52+i*.075),.056+.002*i,.054+.002*i,z,x),e(y1+UL*(.52+i*.075)+.026,.057+.002*i,.055+.002*i,z,x)],10,i%2?HEMP:0x8f8674,M.cloth)});
    s.p(b+1,K=>{K.loft([e(y2-.01,.022,.026,z,x),e(y2+.07,.025,.029,z,x),e(y2+FL*.55,.038,.038,z,x),e(y2+FL*.82,.043,.042,z,x),e(y1+.03,.037,.037,z,x)],10,SKN,M.skin,{cap:3});for(let i=0;i<3;i++)K.loft([e(y2+.05+i*.035,.029+.001*i,.033,z,x),e(y2+.076+i*.035,.03+.001*i,.034,z,x)],9,i%2?HEMP:0x8f8674,M.cloth);horn(K,[[x-.026,y2+.19,z+.012],[x-.034,y2+.3,z+.004],[x-.03,y2+.42,z]],()=>.0032,SKN2,M.skin,4,{cap:0})});
    s.p(b+2,K=>{const y=.05;K.loft([zs(z-.05,.024,.03,y+.028,x),zs(z-.0,.036,.03,y+.018,x),zs(z+.06,.046,.02,y+.0,x),zs(z+.1,.043,.014,y-.012,x)],9,SKN,M.skin,{cap:3});for(let i=0;i<4;i++){const f=(i-1.5),l=[.88,1,.96,.76][i];horn(K,[[x+f*.021,y-.006,z+.085],[x+f*.031,y+.022,z+.085+.055*l],[x+f*.039,y-.012,z+.085+.105*l],[x+f*.043,y-.046,z+.085+.135*l]],t=>.0125*(1-t*.45),SKN,M.skin,6);horn(K,[[x+f*.0428,y-.034,z+.085+.13*l],[x+f*.044,y-.05,z+.085+.15*l]],[.0085,.003],0x4a3a34,M.bone,4)}horn(K,[[x-.03,y+.012,z+.01],[x-.07,y+.012,z+.04],[x-.083,y-.028,z+.075]],[.014,.007],SKN,M.skin,6)})};
  arm(B.uL,.36,LN/2);arm(B.uR,-.36,LN/2);arm(B.tL,.36,-LN/2);arm(B.tR,-.36,-LN/2);
  // the fifth comes out of its mouth
  s.p(15,K=>{K.loft([e(-UA-.02,.036,.036),e(-UA*.55,.046,.045),e(0,.05,.05)],10,SKN2,M.skin,{cap:3})});s.p(16,K=>{K.loft([e(-UA-FA,.024,.029),e(-UA-FA*.6,.036,.037),e(-UA-FA*.2,.042,.041),e(-UA+.03,.036,.036)],10,SKN2,M.skin,{cap:3});for(let i=0;i<3;i++)K.loft([e(-UA-FA+.05+i*.035,.03,.035),e(-UA-FA+.076+i*.035,.031,.036)],9,i%2?HEMP:0x8f8674,M.cloth)});
  s.p(17,K=>{const y=-UA-FA;K.loft([e(y+.02,.026,.03),e(y-.04,.034,.04),e(y-.1,.03,.05),e(y-.13,.022,.046)],9,SKN2,M.skin,{cap:3});for(let i=0;i<4;i++){const f=(i-1.5);horn(K,[[0,y-.115,f*.024],[.03,y-.18,f*.034],[.022,y-.235,f*.04],[-.012,y-.27,f*.042]],t=>.0135*(1-t*.45),SKN2,M.skin,6)}horn(K,[[.012,y-.04,.035],[.05,y-.09,.07],[.05,y-.15,.075]],[.015,.008],SKN2,M.skin,6)})},
 extra(r,dt){const a=r.a,d=r.d,p=r.pos,q=r.q;if(!r.bd){r.bd=1;r.bind[15]=[0,0,0];r.bind[16]=[0,-UA,0];r.bind[17]=[0,-UA-FA,0];r.bind[2]=[0,Y0+H,-Z];r.bind[1]=[0,0,0];r.jaw=0;r.out=0;r.arm=0}
  const hid=a&&a.hid,S=a?a.state:'free',br=r.breath,m=a&&a.mv;let J=.16+.05*Math.sin(br*3.1)+(Math.sin(br*1.3)>.72?.1*Math.abs(Math.sin(br*17)):0),k=12,A=0;
  if(hid){r.inh=smooth(.0,1,Math.sin(br*1.05));J=.012+.075*smooth(.35,1,Math.sin(br*1.05));k=6;if(a.trap>0){J=.35+a.trap*1.2;k=14}}
  else if(S==='atk'&&m){const[ph,u]=a.phase(0);if(m.thr){J=ph===0?.62+.3*Math.sin(a.t*14.5):1.5;k=ph===0?26:30;A=ph===0?.5:.2}else if(m.grab){J=1.25;k=10;A=ph===0?.22*u:ph===1?.3+u:1-u*1.2}else{J=ph===0?lerp(.5,1.28,u):ph===1?(u<.42?1.3:.02):lerp(.02,.2,u);k=ph===1&&u>=.42?60:13}}
  else if(S==='broken'){J=1.35+.05*Math.sin(br*9);k=8}else if(S==='dead'){J=2.0;k=5}else if(S==='hurt'||S==='down'){J=.7;k=20}
  r.jaw=damp(r.jaw,J,k,Math.min(dt,.05));r.out=hid?0:damp(r.out,1,7,dt);r.arm=damp(r.arm,clamp(A),22,Math.min(dt,.05));const O=r.out,u=smooth(0,1,O);
  // the box: flat on the floor while it waits, then heaved up on its hands
  if(hid){p[0].set(0,HY-Y0,-LN/2);q[0].set(0,0,0,1)}else{p[0].y=lerp(HY-Y0,p[0].y,Math.min(1,O*1.15));q[0].slerp(I0,1-u)}
  const loc=(x,y,z,o)=>o.set(x,y-HY,z+LN/2).applyQuaternion(q[0]).add(p[0]);
  loc(0,Y0+H,-Z,p[2]);q[2].copy(q[0]).multiply(tq.setFromAxisAngle(AX,-r.jaw));loc(0,Y0+H,Z,p[1]);q[1].copy(q[0]);const fk=hid?1:Math.max(.001,1-O*3);r.sc[1][0]=r.sc[1][1]=r.sc[1][2]=fk;
  for(const[b,sx,sz]of L4){const f=p[b+2];t2.set(f.x+sx*lerp(.12,.62,u),lerp(f.y+.06,f.y,u),f.z*lerp(.6,1.5,u)+sz*.06);if(S==='dead'){const c=smooth(.1,.75,a.t);r.cu=c;t2.x=lerp(t2.x,sx*.46,c);t2.y=lerp(t2.y,.06,c);t2.z=lerp(t2.z,sz*.5+.16*sx,c)}loc(sx*(X-.07),Y0+.1,sz*(Z-.09),t1);p[b].copy(t1);pole.set(sx*.85,1.35,sz*.3);r.two(b,t1,t2,UL,FL,pole,1);q[b+2].setFromAxisAngle(AY,sx*(sz>0?.62:2.3));const c=Math.max(.001,smooth(.06,.7,O));for(const i of[b,b+1,b+2])r.sc[i][0]=r.sc[i][1]=r.sc[i][2]=c}
  {const c=Math.max(.001,smooth(.04,.2,r.arm)),g=r.arm;loc(0,Y0+.2,-.05,t1);loc(.1*(1-g),Y0+H+lerp(.02,.2,g),lerp(.05,1.12,g),t2);pole.set(.5,1,-.2);p[15].copy(t1);r.two(15,t1,t2,UA,FA,pole,1);q[17].copy(q[16]);for(const i of[15,16,17])r.sc[i][0]=r.sc[i][1]=r.sc[i][2]=c}}};
const I0=new T.Quaternion(),tq=new T.Quaternion(),AX=V3(1,0,0),AY=V3(0,1,0),t1=V3(),t2=V3(),pole=V3(),L4=[[3,1,1],[6,-1,1],[9,1,-1],[12,-1,-1]];
const mv=(k,wu,ac,rc,d,p,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st:0,re},o),P=o=>Object.assign({},G.POSE0,o);
G.KIND.x={A:P({hr:[-.34,0,0],h:[0,.1,-.2]}),M:P({hr:[-.1,0,0],h:[0,.22,.16]}),E:P({hr:[.3,0,0],h:[0,-.05,.24]}),ro:0,arc:.85};
G.KIND.y={A:P({hr:[-.2,0,0],h:[0,-.12,-.1]}),M:P({hr:[-.12,0,0],h:[0,.02,.1]}),E:P({hr:[-.05,0,0],h:[0,.02,.1]}),ro:0,arc:.5};
G.EATEN=P({h:[0,.1,0],hr:[1.3,0,0],c:[.72,0,0],hd:[.3,0,0],w:[-.3,-.62,.1],d:[-.2,-.9,.3],lh:[.3,-.55,.2]});
G.MOVES.jiguan={L:[mv('x',.6,.22,.85,26,34,1.25,{lun:4.4,far:5.6,armor:1}),mv('x',.32,.18,.6,17,20,1.2,{lun:1.6,far:2.4}),mv('x',.86,.2,1.3,34,58,1.3,{jump:7,hy:1.5,far:8.5,big:1,armor:1,shock:{r:2.5,d:9,p:24,sp:12}}),mv('y',.84,.2,1.15,0,0,1.75,{lun:2.2,far:3.6,grab:1,arc:.55,armor:1})],T:mv('x',1.3,.16,.95,38,0,0,{thr:1,armor:1})};
[['扑咬','箱盖张到最开，就是要扑过来了。往两边躲'],['合盖','它抖一下就咬。别贴着箱口站'],['砸棺','落点有圈。往前滚，从它底下过去'],['讨替身','箱子里伸出手来的时候挡不住也弹不开。往旁边滚，它收手很慢']].forEach(([n,t],i)=>{G.MOVES.jiguan.L[i].nm=n;G.MOVES.jiguan.L[i].tp=t});Object.assign(G.MOVES.jiguan.T,{nm:'开箱',tp:'封条破了、香烟往缝里钻的箱子，别伸手，先砍一刀。打起来以后，看见手伸出来就滚开'});
G.GLOW.jiguan=[2.2,1.1,.5];
G.MINDS.jiguan=class extends G.MonBrain{
  constructor(a){super(a);a.rig.a=a;a.own.uTelM.value=8;a.own.uPeel.value=.14;a.ob=G.boxObs(a.x,a.y,a.z,a.yaw);this.hide()}
  reset(){super.reset();this.a.rig.a=this.a;this.hide()}
  hide(){const a=this.a;a.hid=1;a.trap=0;a.barT=0;a.rig.out=0;a.rig.jaw=0;a.rig.arm=0;this.n=0;this.bt=0;if(a.ob)for(const o of a.ob)o.r=.4}
  notice(p){if(this.a.hid)return;super.notice(p)}
  // somebody touched it. by: 'open' put a hand under the lid, 'hit' was wiser
  wake(by){const a=this.a,p=G.P;if(!a.hid)return;a.hid=0;a.trap=0;for(const o of a.ob)o.r=-9;a.rig.breath=0;this.tg=p;this.react=0;this.cd=by==='open'?1.4:.5;crack({x:a.x,y:a.y,z:a.z,yaw:a.yaw});G.dust(a.x,a.y,a.z,14,2.4,.8);G.sfx&&G.sfx.mimic&&G.sfx.mimic(a);if(by==='open'){p.yaw=Math.atan2(a.x-p.x,a.z-p.z);p.caught(a);G.setLock(a,1)}}
  pickM(d,r){const L=this.a.M.L,e=d-r;this.n++;if(e>3.4)return Math.random()<.5?L[2]:L[0];if(e<.9)return this.n%4===3?L[3]:Math.random()<.7?L[1]:L[2];return this.n%3===2?L[3]:L[0]}
  tick(dt){const a=this.a;if(a.dead)return;
    if(a.hid){a.mx=a.mz=0;a.faceT=null;a.yaw=a.homeYaw;a.po=0;if(a.trap>0&&(a.trap+=dt*2.6)>1.05){this.wake('open');return}const p=G.P;if(p&&hyp(p.x-a.x,p.z-a.z)<30&&Math.abs(p.y-a.y)<8&&!(a.trap>0))smoke(a,dt,a.rig.inh);return}
    if(a.state==='atk'&&a.mv.thr&&a.t<a.wt){const v=a.hv;if(v&&v.state==='held'&&(this.bt-=dt)<0){this.bt=.43;v.hp=Math.max(1,v.hp-9*(a.dK||1)*(1-v.dr));v.hurtT=.3;v.flash=.8;G.sfx&&G.sfx.hit(v,20,20);G.shake(.22);G.vib(24);G.flakes(v.x,v.y+1,v.z,12,0,0,2.6,1,v.y+.03)}return}
    super.tick(dt)}
};
}
