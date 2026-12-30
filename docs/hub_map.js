// 义庄: the coffin house at the landing. nobody in this city can be buried, so the boxes wait here, and every road of the lower city comes back to it
'use strict';
{
const WOOD=0x74594a,DARK=0x3d2c26,BLACK=0x2b2728,ASH=0x6d5c4e,TILE=0x46536f,PALE=0xcfc7b4,INK=0x2a2422,STONE=0x8f8a80,ROPE=0x9a8a6a,REED=0x8f8a5c,PAPER=0xd98a45;
// the reed causeway runs from the west edge of the yard. U along it away from the house, N across it
const Q={x:-13.4,z:94,ex:-33.4,ez:88},L=hyp(Q.ex-Q.x,Q.ez-Q.z),U=[(Q.ex-Q.x)/L,(Q.ez-Q.z)/L],N=[-U[1],U[0]];
const on=(t,s)=>[Q.x+U[0]*t+N[0]*s,Q.z+U[1]*t+N[1]*s];
const RAFT=[6,4.6];                                       // the two rafts lie this far along, this far off it
const RAFTS=G.RAFTS=[1,-1].map(s=>{const[x,z]=on(RAFT[0],s*RAFT[1]);return{s,x,z,y:1}});
// the gate half way up to the dyers, and the blind corner behind its east pier
const W0=[31,3,53.6],W1=[28,5,33.9],GA=Math.atan2(W0[0]-W1[0],W0[2]-W1[2]);
const NICHE=G.NICHE={x:31.1,y:4.42,z:39.2};
G.ext.floors.push(({rect,circ,seg,AREAS})=>{
  AREAS.yi={n:'义庄',fl:12,wall:STONE,pave:0x8a8376,c:0};AREAS.reed={n:'苇桥',fl:4,wall:0x6f6a58,pave:0x7d7058,c:0};
  seg('yi',-4,0,81.4,-4,1,85.2,5);rect('yi',-4,1,92,19,14);seg('yi',-4,1,98.8,-4,.4,106,3);circ('yi',-4,.4,109,3.4);
  // up to the dyers past the washing stage
  // Tuck the paving of the side road under the yard at the join. Keep the walkable plane.
  seg('dyers',5.4,1,92,27,1,84,3.2,{drawY:-.024});rect('dyers',29.5,1,81.5,6.5,7);seg('dyers',30,1,78.1,31,3,62.4,3.2);rect('dyers',31,3,58,8,9,{redo:1});seg('dyers',...W0,...W1,3.2);rect('dyers',NICHE.x,NICHE.y,NICHE.z,2.4,2.6,{nd:1});
  // over the reeds to the works
  seg('reed',Q.x,1,Q.z,Q.ex,1,Q.ez,2.3,{nd:1});rect('reed',-36,1,87,5.6,5.6,{nd:1});seg('reed',-36.2,1,84.3,-38.6,1,65.8,2.6,{nd:1});
  for(const r of RAFTS){const[a,b]=on(RAFT[0],r.s*.9),[c,d]=on(RAFT[0],r.s*(RAFT[1]-1));seg('reed',a,1,b,c,1,d,1.1,{nd:1});circ('reed',r.x,1,r.z,1.7,{nd:1})}});

G.ext.build.push(({k,R,post,candles,rubble,tree,terr})=>{
  const o={vox:false};
  // a coffin, head toward +z. st: lift off the ground, on trestles when there is any
  const coffin=(x,y,z,a=0,c=DARK,st=0,open=0,ob=1)=>k.at(x,y,z,a,()=>{if(st)for(const q of[-.7,.7]){k.box(0,st-.1,q,1.05,.1,.12,WOOD,4,o);for(const s of[-1,1])k.box(s*.4,0,q,.1,st-.08,.1,WOOD,4,o)}
    const w0=.33,w1=.43,h=.52,l=1.08,b=st+.02,P=(s,u,e)=>[s*lerp(w0,w1,(e+1)/2)*(u?1.1:.92),b+(u?h:0)+(e>0?.05*u:0),e*l],cc=k.col(c,.07);
    for(const s of[-1,1]){const A=[P(s,0,-1),P(s,0,1),P(s,1,1),P(s,1,-1)];s<0?k.quad(...A,cc,4):k.quad(A[1],A[0],A[3],A[2],cc,4)}
    k.quad(P(-1,0,1),P(1,0,1),P(1,1,1),P(-1,1,1),cc.map(v=>v*1.15),4);k.quad(P(1,0,-1),P(-1,0,-1),P(-1,1,-1),P(1,1,-1),cc,4);
    const lid=(dx,ry)=>k.at(dx,b+h,0,ry,()=>{const n=6,E=[];for(let i=0;i<=n;i++){const t=PI*i/n;E.push([-Math.cos(t),Math.sin(t)])}const lc=cc.map(v=>v*1.12);for(let i=0;i<n;i++){const p=(j,e)=>[E[j][0]*(e>0?.52:.42),E[j][1]*(e>0?.27:.2)+(e>0?.06:.01),e*1.17];k.quad(p(i,1),p(i+1,1),p(i+1,-1),p(i,-1),lc,4);k.quad([0,.06,1.17],[0,.06,1.17],p(i+1,1),p(i,1),lc.map(v=>v*1.1),4);k.quad([0,.01,-1.17],[0,.01,-1.17],p(i,-1),p(i+1,-1),lc,4)}
      k.box(0,-.04,0,.96,.07,2.3,c,4,o)});
    if(open)lid(.5,.22);else lid(0,0);if(open)k.box(0,b+h-.14,0,.62,.02,1.9,0x15110f,0,o);
    k.vbox(0,st,0,.8,.8,2.2);if(ob)for(const q of[-.62,0,.62])G.addOb(...k.P(0,0,q),.46,st+1)});
  // an open shed for the waiting boxes: posts, one beam each way, a tiled roof with lifted ends
  const shed=(x,z,w,d,ry,h=2.5)=>k.at(x,1,z,ry,()=>{for(const a of[-1,1])for(const b of[-1,0,1]){if(b===0&&d<4.4)continue;const px=a*(w/2-.15),pz=b*(d/2-.2);k.lathe(px,0,pz,[[.2,0],[.21,.14],[.12,.18]],10,STONE,1,{});k.cyl(px,.16,pz,.105,.09,h-.1,9,0x5b3b30,4,o);k.vbox(px,0,pz,.4,h,.4);G.addOb(...k.P(px,0,pz),.17)}
    for(const a of[-1,1]){k.box(a*(w/2-.15),h-.12,0,.14,.2,d+.5,0x4a3128,4,o);k.box(0,h+.02,a*(d/2-.2),w+.3,.18,.13,0x4a3128,4,o)}
    // roof: two slopes that ease outward, ridge along z
    const D=d/2+.55,W=w/2+.6,pr=[[0,1.22],[.36,.78],[.72,.42],[1,.24]],lift=e=>.16*e*e;const rc=k.col(TILE,.05);
    for(const s of[-1,1])for(let i=0;i<3;i++){const[a,ya]=pr[i],[b,yb]=pr[i+1];for(let j=0;j<4;j++){const e0=j/2-1,e1=(j+1)/2-1,p=(q,y,e)=>[s*q*W,h+y+lift(e)*(q+.2),e*D];const A=p(a,ya,e0),B=p(b,yb,e0),C=p(b,yb,e1),E=p(a,ya,e1);s>0?k.quad(B,A,E,C,rc,5):k.quad(A,B,C,E,rc,5);const u=v=>[v[0],v[1]-.09,v[2]],g=rc.map(v=>v*.45);s>0?k.quad(u(A),u(B),u(C),u(E),g,4):k.quad(u(B),u(A),u(E),u(C),g,4)}}
    k.tube([-1,-.5,0,.5,1].map(e=>[0,h+1.26+lift(e)*.5,e*(D+.05)]),.11,7,0x39435a,5,o);for(const s of[-1,1])for(let i=0;i<=Math.round(d/.42);i++){const e=i/Math.round(d/.42)*2-1;k.lathe(s*W,h+.2+lift(e)*1.2,e*D,[[.001,-.03],[.07,-.03],[.07,.03],[.001,.03]],8,0x39435a,5,{j:0})}
    for(const e of[-1,1])k.quad([-W*.72,h+.42,e*(d/2-.1)],[W*.72,h+.42,e*(d/2-.1)],[0,h+1.18,e*(d/2-.1)],[0,h+1.18,e*(d/2-.1)],k.col(0xa79c86,.03),0);
    k.vbox(0,h+.3,0,w+.6,.6,d+.6)});
  const lantern=(x,y,z,s=1,c=PAPER)=>{k.lathe(x,y,z,[[.07*s,0],[.17*s,.05*s],[.2*s,.2*s],[.17*s,.36*s],[.07*s,.41*s]],10,c,8,{cap:false,j:0});for(const h of[-.02,.39])k.lathe(x,y+h*s,z,[[.085*s,0],[.085*s,.05*s]],10,INK,4,{j:0});k.lamp(x,y+.2*s,z,c===PAPER?0xffc070:c,1.15*s,6.5)};
  const strip=(x,y,z,w,h,a,c=PALE)=>k.at(x,y,z,a,()=>{const cc=k.col(c,.05);k.sub=.4;k.face([-w/2,-h,0],[w,0,0],[0,h,0],cc,7,{sway:(u,v)=>(1-v)*.9,c2:cc.map(q=>q*.86)});k.sub=1.7});
  const banner=(x,y,z,w,h)=>{const cc=k.col(PALE,.04),n=5;k.sub=.4;for(let i=0;i<n;i++){const l=h*[.93,1,.86,.97,.8][i],u0=i/n,sw=(u,v)=>(1-v)*.9,fold=[.05,-.04,.06,-.05,.03];const X=q=>x+(q-.5)*w*(1),zf=j=>z+(fold[(j+5)%5]);k.quad([X(u0),y-l,zf(i)+.05],[X(u0+1/n),y-l*(i%2?.95:1.03),zf(i+1)+.05],[X(u0+1/n),y,z],[X(u0),y,z],cc.map(v=>v*(i%2?.86:1)),7,(q,t)=>(1-t)*.9)}
    // what is left of a line of brushwork
    for(const[a,b,ww,hh]of[[0,.5,.6,.09],[-.12,.72,.08,.4],[.14,.75,.08,.34],[0,.98,.44,.08],[0,1.35,.62,.09],[0,1.62,.09,.5],[-.16,1.9,.2,.07],[.17,1.8,.2,.07],[0,2.4,.5,.09],[-.13,2.62,.09,.34],[.13,2.62,.09,.34]])for(const s of[1,-1]){const zz=z+s*.075+.02,t=1-(b+hh/2)/h,A=[x+(a-ww/2)*w,y-b-hh,zz],B=[x+(a+ww/2)*w,y-b-hh+.02,zz],C=[x+(a+ww/2)*w,y-b,zz],E=[x+(a-ww/2)*w,y-b,zz];s>0?k.quad(A,B,C,E,hex(INK),7,()=>(1-t)*.9*0+b/h*.9):k.quad(B,A,E,C,hex(INK),7,()=>b/h*.9)}k.sub=1.7};
  const note=(x,y,z)=>{const a=R()*TAU,s=.07+R()*.05,c=Math.cos(a)*s,d=Math.sin(a)*s;k.quad([x-c+d,y,z-d-c],[x+c+d,y,z+d-c],[x+c-d,y,z+d+c],[x-c-d,y,z-d+c],k.col(0xb9b09a,.1),7)};

  // ---- the yard
  shed(-11.5,88.6,3.3,5.6,0);shed(3.2,97,3.2,3.4,0);shed(3.2,87.3,3.2,3.4,0);
  coffin(-11.6,1,87,PI/2,BLACK,.42);coffin(-11.6,1,88.5,PI/2+.03,DARK,.42);coffin(-11.55,1,90.1,PI/2-.04,ASH,.42,1);k.vox=true;coffin(-11.6,2.12,87.1,PI/2+.05,ASH,0,0,0);
  coffin(3.4,1,96.2,-PI/2,DARK,.42);coffin(3.3,1,97.7,-PI/2+.05,BLACK,.42);coffin(3.4,2.12,97.7,-PI/2-.03,DARK,0,0,0);coffin(3.4,1,86.6,-PI/2,ASH,.42);coffin(3.4,1,88,-PI/2-.05,DARK,.42);
  // the one that stands open by the bell, with a lamp at its head. it is nobody's yet
  coffin(-.9,1,88.6,.55,BLACK,.42,1);post(-1.25,1,86.7,2.5);candles(.1,1,89.9,6);
  // too many for the sheds: boxes left in the open, some with the weeds already round them
  coffin(-12.7,1,97.9,.1,ASH,0);coffin(-7.9,1,98.2,1.45,DARK,0);coffin(.2,1,98.2,1.62,BLACK,0);
  // the old locust. every branch carries the names of those still waiting
  {const T=[-10.7,1,96.9],H=9.6,r2=RNG(23),r3=RNG(77),tips=[];const br=(p,d,l,r,n)=>{const q=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l],m=[(p[0]+q[0])/2+(r2()-.5)*l*.14,(p[1]+q[1])/2+l*.05,(p[2]+q[2])/2+(r2()-.5)*l*.14];k.tube([p,m,q],r,n>2?9:5,0x6b625f,11,{rf:n?t=>1-.4*t:t=>1-.72*t});if(!n)for(let i=0;i<3;i++){const a=r3()*TAU,s=i?.75:.22,v=[d[0]+Math.cos(a)*s,d[1]+.12,d[2]+Math.sin(a)*s],e=hyp(...v),L=l*(.55+r3()*.45),u=v.map(w=>w/e*L),b=i===2?m:q,w=r*(i===2?.5:.3);k.tube([b,[b[0]+u[0]*.5,b[1]+u[1]*.5+(r3()-.4)*L*.14,b[2]+u[2]*.5],[b[0]+u[0],b[1]+u[1]-(r3()-.3)*L*.16,b[2]+u[2]]],w,3,0x6b625f,11,{rf:t=>1-.9*t})}if(n<4&&q[1]>3.6)tips.push(m,q);if(n>0){const c=n>2?3:2+(r2()<.5);for(let i=0;i<c;i++){const a=r2()*TAU,s=.55+r2()*.5,v=[d[0]+Math.cos(a)*s,d[1]*.7+.1,d[2]+Math.sin(a)*s],e=hyp(...v);br(q,v.map(w=>w/e),l*(.62+r2()*.2),r*.62,n-1)}}};
    // trunk in one piece, then boughs that start inside it under a knot
    const P0=[[0,-.3,0],[.06,.6,.02],[.22,1.4,.1],[.3,2.2,.02],[.16,3,-.12],[.1,3.7,-.1]].map(q=>q.map((v,i)=>v+T[i]));k.tube(P0,.52,11,0x6b625f,11,{rf:t=>1.12-.5*t+.25*Math.max(0,.25-t)});
    const knot=(p,q)=>k.lathe(p[0],p[1]-q,p[2],[[.01,0],[q*.72,q*.3],[q,q],[q*.72,q*1.7],[.01,q*2]],9,0x6b625f,11,{});knot(P0[5],.36);knot(P0[3],.4);
    br([P0[5][0],P0[5][1]-.25,P0[5][2]],[.55,.84,.3],2.5,.29,3);br([P0[5][0],P0[5][1]-.25,P0[5][2]],[-.62,.86,.1],2.3,.27,3);br([P0[5][0],P0[5][1]-.2,P0[5][2]],[.05,1,-.45],2.2,.24,3);br([P0[3][0],P0[3][1]-.1,P0[3][2]],[-.35,.72,.75],2.1,.2,2);for(let i=0;i<6;i++){const a=i/6*TAU+r2();k.tube([[T[0],T[1]+.4,T[2]],[T[0]+Math.cos(a)*.6,T[1]+.12,T[2]+Math.sin(a)*.6],[T[0]+Math.cos(a)*1.2,T[1]-.15,T[2]+Math.sin(a)*1.2]],H*.032,5,0x6b625f,11,{rf:t=>1-.7*t})}G.addOb(...T,.45);
    // each strip of wood hangs from a real twig
    for(let i=0;i<34&&tips.length;i++){const[x,y1,z]=tips.splice(r2()*tips.length|0,1)[0],l=.35+r2()*.8,y=y1-l;k.tube([[x,y1,z],[x,y,z]],.009,3,0x6b2f28,7,{sway:t=>t*.1});k.at(x,y-.3,z,r2()*PI,()=>{k.box(0,0,0,.14,.32,.024,i%4?0xa8906a:0x8c7350,4,{vox:false,sub:3});k.box(0,.05,.014,.035,.21,.004,INK,0,{vox:false,sub:3})})}
    for(let i=0;i<9;i++){const a=i/9*TAU;k.at(T[0]+Math.cos(a)*1.15,1,T[2]+Math.sin(a)*1.15,-a+PI/2,()=>k.box(0,0,0,.82,.3,.34,STONE,1,o))}}
  // the gate toward the city: two posts, two beams, a board with the name of the house
  {const z=84.9,x0=-7.25,x1=-.75,c=0x5b3b30;for(const x of[x0,x1]){k.box(x,.4,z,.72,.9,.72,STONE,1,{vox:false,tp:.86});k.cyl(x,1.2,z,.17,.15,3.7,12,c,4,o);for(const s of[-1,1])k.tube([[x,1.3,z+s*.75],[x,2.6,z+s*.18]],.06,6,c,4);k.vbox(x,1,z,.5,4,.5);G.addOb(x,1,z,.36);k.lathe(x,4.9,z,[[.2,0],[.24,.1],[.08,.3],[.02,.5]],10,0x39435a,5,{})}
    k.box(-4,3.95,z,7.6,.24,.2,c,4);k.box(-4,4.55,z,8.3,.26,.24,0x4a3128,4);for(const x of[-6.1,-1.9])k.box(x,4.18,z,.2,.38,.14,c,4,o);
    k.box(-4,4.83,z,8.7,.07,.72,0x39435a,5,o);k.gable(-4,4.9,z,8.4,.62,.3,TILE,{ov:.14});
    // the board, its two characters cut on both faces
    k.box(-4,3.9,z,2.16,1.02,.32,BLACK,4,o);for(const h of[3.86,4.9])k.box(-4,h,z,2.3,.07,.38,c,4,o);const G2=[[[-.58,.74,-.44,.58,1.7],[-.68,.44,-.3,.12,.8],[-.3,.5,-.74,.1,.8]],[[.44,.77,.56,.66,1.6],[.2,.55,.76,.55],[.22,.55,.14,.12],[.34,.4,.7,.4],[.5,.5,.5,.16],[.28,.15,.76,.15]]];
    for(const s of[1,-1])for(const g of G2)for(const[a,b,c1,d,w=1]of g){const dx=c1-a,dy=d-b,l=hyp(dx,dy)||1,t=.05*w,nx=-dy/l*t,ny=dx/l*t,zz=z+s*.168,p=(x,y)=>[-4+x*s,3.86+y,zz],A=p(a+nx,b+ny),B=p(a-nx,b-ny),C=p(c1-nx,d-ny),E=p(c1+nx,d+ny),cc=hex(0xf2d08a);k.quad(A,B,C,E,cc,0);k.quad(B,A,E,C,cc,0)}
    lantern(-6.15,3.28,z);lantern(-1.85,3.28,z);for(const x of[-6.15,-1.85])k.tube([[x,3.95,z],[x,3.7,z]],.012,4,INK,4)
    for(const x of[x0-.75,x1+.75]){k.cyl(x,.9,z+.5,.055,.035,6.6,7,WOOD,4,o);k.tube([[x,7.3,z+.5],[x+(x<-4?-.75:.75),7.2,z+.5]],.03,5,WOOD,4);banner(x+(x<-4?-.42:.42),7.15,z+.5,.62,3.7)}}
  // round the bell: wax, ash, paper money the wind has not taken
  candles(-5.5,1,91.9,8);candles(-2.6,1,91.7,7);candles(-2.9,1,89.9,5);candles(-10.4,1,94.1,7);
  k.lathe(-6.3,1,93.8,[[.5,0],[.56,.1],[.42,.16],[.36,.5],[.55,.72],[.6,.86],[.5,.86],[.46,.74]],16,0x35302e,6,{cap:false});k.lathe(-6.3,1.74,93.8,[[.47,0]],14,0x8a837a,3,{});G.addOb(-6.3,1,93.8,.56,1);for(let i=0;i<7;i++){const a=i*2.4,q=.3*Math.sqrt(i/7);k.cyl(-6.3+Math.cos(a)*q,1.74,93.8+Math.sin(a)*q,.012,.012,.28+R()*.18,4,0x6a3a2a,4,o)}k.lamp(-6.3,2.1,93.8,0xff9a50,.8,4);
  for(let i=0;i<90;i++){const x=-13+R()*18,z=85.6+R()*12.8;note(x,1.022+R()*.006,z)}for(let i=0;i<34;i++){const t=R();note(-5.2+R()*2.4,lerp(1,.4,t)+.12,lerp(99,106,t))}
  post(-8.3,1,98.2);post(4.6,1,90.3,2.6);post(-12.9,1,92.1,2.6);

  // ---- the landing: mooring posts, lanterns on poles, a net of ropes
  for(const[a,l]of[[.35,1],[1.15,0],[2,1],[2.8,0],[3.5,0],[-.4,0]]){const x=-4+Math.cos(a)*3.95,z=109+Math.sin(a)*3.95;k.cyl(x,-3,z,.17,.15,l?6.5:4.5,9,0x5a4a40,4,o);k.lathe(x,l?3.5:1.5,z,[[.19,-.14],[.19,0],[.02,.06]],9,INK,6,{});if(l)lantern(x,2.75,z+.28);k.tube([[x-.18,1.1,z],[x,1.14,z+.18],[x+.18,1.1,z],[x,1.06,z-.18],[x-.18,1.1,z]],.035,5,ROPE,4)}
  for(let i=0;i<3;i++)for(const s of[-1,1])k.cyl(-4+s*2.05,-3,100.4+i*2.1,.12,.1,4.6-i*.18,8,0x5a4a40,4,o);

  // ---- the dyers' road: lines of cloth over the turn and the washing stage
  const line=(x0,z0,x1,z1,y,h,n,cs)=>{for(const[x,z]of[[x0,z0],[x1,z1]]){k.cyl(x,y,z,.09,.07,h+.2,8,WOOD,4,o);G.addOb(x,y,z,.14)}const a=Math.atan2(x1-x0,z1-z0)+PI/2;k.tube([0,.25,.5,.75,1].map(t=>[lerp(x0,x1,t),y+h-Math.sin(t*PI)*.22,lerp(z0,z1,t)]),.022,4,ROPE,4);for(let i=0;i<n;i++){const t=(i+.5)/n;if(cs[i]===0)continue;strip(lerp(x0,x1,t),y+h-Math.sin(t*PI)*.22,lerp(z0,z1,t),hyp(x1-x0,z1-z0)/n*.82,1.5+((i*7)%5)*.16,a,cs[i])}};
  line(27.5,61.6,27.5,55.8,3,3.4,5,[0x3c6a94,PALE,0x4c8a7a,PALE,0x8a7a4a]);line(34.3,60.9,34.3,54.4,3,3.3,5,[PALE,0x3a5f8c,PALE,0x8a7a4a,0x3c6a94]);line(32.4,79,32.4,84.2,1,3.2,4,[PALE,0x4c7d6a,PALE,0x3a5f8c]);
  for(const[x,z,c]of[[28.7,54.9,0x3a5f8c],[33.2,59.4,0x4c7d6a]]){k.lathe(x,3,z,[[.85,0],[1,.45],[.98,.85],[.84,.87],[.82,.68]],14,WOOD,4,{cap:false,vox:true});k.lathe(x,3.7,z,[[.84,0]],14,c,9,{});k.lathe(x,3.3,z,[[1,0],[1.02,.09]],14,0x3b3f4a,6,{cap:false});G.addOb(x,3,z,1.02,1.1)}
  post(27.1,1,79,2.6);post(29,3,61.8,2.6);rubble(32,1,79,5,.6,STONE);
  // the gate itself: a thick wall across the road, and behind its east pier a corner nobody sees until he stands in it
  {const t=(53.6-37.35)/19.7,x=lerp(31,28,t),y=lerp(3,5,t);k.at(x,y-1.2,37.35,GA,()=>{k.arch(0,1,0,3.7,2.5,8.4,5.7,1.3,0x9a7f78,1,{pt:.2,tc:0xb9a892});k.gable(0,6.7,0,8.4,1.3,.75,0x74485a,{ov:.4,wall:0x9a7f78})});
    for(const s of[-1,1])for(let q=2.3;q<4.2;q+=.6){const c=Math.cos(GA),n=Math.sin(GA);G.addOb(x+c*s*q,y,37.35-n*s*q,.62,5)}
    k.box(NICHE.x,NICHE.y-2.4,NICHE.z,2.9,2.4,3,0x9a7f78,1,{top:12,topc:0x88796e});k.box(NICHE.x+1.42,NICHE.y,NICHE.z,.3,.95,3,0x9a7f78,1,o);k.box(NICHE.x,NICHE.y,NICHE.z+1.42,2.9,.95,.3,0x9a7f78,1,o);G.addOb(NICHE.x,NICHE.y,NICHE.z+1.5,.3);
    // somebody stood in the blue vat and walked: down through the bars, then round to the left
    const st=[[27.75,29.7],[28.15,30.5],[27.8,31.3],[28.2,32.1],[27.85,33],[28.25,33.9],[28.05,34.7],[28.45,35.5],[28.2,36.3],[28.65,37.1],[28.5,37.9],[29,38.5],[29.45,38.25],[29.95,38.85],[30.35,38.45]],E=st.length-1;
    for(const[i,[px,pz]]of st.entries()){const[qx,qz]=st[Math.min(i+1,E)],a=i<E?Math.atan2(qx-px,qz-pz):1.4,yy=Math.max(pz<33.9?5:lerp(5,3,(pz-33.9)/19.7),i>E-3?NICHE.y:0)+.12;k.at(px,yy,pz,a,()=>{const c=hex(0x2b6fb2).map(v=>v*(1-i*.02)),el=(x,z,rx,rz)=>{for(let j=0;j<4;j++){const g=t=>[x+Math.cos(t)*rx,0,z+Math.sin(t)*rz],a0=j*PI/4,a1=(j+1)*PI/4;k.quad(g(a1),g(a0),g(-a0),g(-a1),c,9)}};el(0,.09,.07,.14);el(0,-.14,.05,.07)})}
    for(let i=0;i<12;i++){const a=R()*TAU,q=.2+R()*.55,c=.05+R()*.09,x=27.55+Math.cos(a)*q,z=29.35+Math.sin(a)*q;k.quad([x-c,5.115,z+c*.7],[x+c,5.115,z+c],[x+c*.8,5.115,z-c],[x-c,5.115,z-c*.6],hex(0x2b6fb2),9)}
    // a lamp hangs behind the corner. somebody lit it
    k.cyl(NICHE.x+1.3,NICHE.y,NICHE.z+1.2,.05,.04,2.5,6,WOOD,4,o);lantern(NICHE.x+1.05,NICHE.y+1.75,NICHE.z+1.1,.9)}

  // ---- the reed causeway: planks on driven stakes, broken here and there
  const planks=(x0,z0,x1,z1,w,y=1,gap=0)=>{const l=hyp(x1-x0,z1-z0),a=Math.atan2(x1-x0,z1-z0);k.at(x0,y,z0,a,()=>{const n=Math.round(l/.34);for(let i=0;i<n;i++){const sh=(hash2(i,x0*3|0)-.5)*.3,sk=(hash2(i,7)-.5)*.018;k.at(sh,0,(i+.5)*l/n,sk,()=>k.box(0,-.09+(i%2)*.014,0,w+.5+hash2(i,3)*.35,.08,l/n-.045,[0x7d6a52,0x6d5b48,0x8a7860][i%3],k.plank(),{vox:false,j:.14}))}
      for(const s of[-1,1])k.box(s*(w/2-.1),-.26,l/2,.16,.18,l,0x4d3d30,k.plank(PI/2),o);const m=Math.max(1,Math.round(l/2.9));for(let i=0;i<=m;i++)for(const s of[-1,1]){const h=i%3===1&&i<m&&!gap?1.05:-.06;k.cyl(s*(w/2+.24),-4.6,l*i/m,.09,.075,4.6+h,7,0x57483c,4,o)}
      if(!gap)for(const s of[-1,1])for(let i=1;i+3<=m;i+=3)k.tube([0,.25,.5,.75,1].map(t=>[s*(w/2+.24),.98-Math.sin(t*PI)*.42,l*(i+t*3)/m]),.025,4,ROPE,4)});k.vbox(0,0,0,0,0,0)};
  planks(Q.x+.5,Q.z+.15,Q.ex-.5,Q.ez-.15,2.3);planks(-38.8,87,-33.2,87,5.4);planks(-36.2,84.7,-38.65,66.4,2.6);
  for(const r of RAFTS){const[a,b]=on(RAFT[0],r.s*1.1),[c,d]=on(RAFT[0],r.s*(RAFT[1]-1.4));planks(a,b,c,d,.9,1.01,1);
    // a flat raft with a paper house on it, lamp lit: seen from the far end of the bridge
    k.at(r.x,1,r.z,Math.atan2(U[0],U[1]),()=>{for(let i=0;i<9;i++)k.tube([[(i-4)*.42,-.14,-1.95-(i%2)*.16],[(i-4)*.42,-.14,1.95+(i%3)*.1]],.2,8,[0x7a6848,0x8a7850,0x6e5e44][i%3],4,{cap:1});for(const z of[-1.2,1.2])k.box(0,.05,z,3.9,.07,.12,0x4d3d30,k.plank(),o);
      const e=-r.s;for(const[x,z]of[[1.55*e,-1.4],[1.55*e,1.4]])k.cyl(x,0,z,.05,.04,2.7,6,WOOD,4,o);k.quad(...(e>0?[[1.6,.2,1.4],[1.6,.2,-1.4],[1.6,2.5,-1.4],[1.6,2.5,1.4]]:[[-1.6,.2,-1.4],[-1.6,.2,1.4],[-1.6,2.5,1.4],[-1.6,2.5,-1.4]]),k.col(0xb9b09a,.04),7);k.rnd(); // One sheet, facing up so that it casts. The spare draw keeps the colour sequence.
      k.quad([-.75+e*.95,2.75,-1.7],[-.75+e*.95,2.75,1.7],[.75+e*.95,2.5,1.7],[.75+e*.95,2.5,-1.7],k.col(REED,.06),7);
      lantern(1.35*e,1.75,1.3,1,0x8fd68a);lantern(1.35*e,1.75,-1.3,.8,0x8fd68a)})}
  // reeds, thick where the water is shallow. rooted half a metre down: the bank is coarser than terr() and a few hung over it
  const reed=(x,z,n,h)=>{const g=Math.max(-3.4,terr(x,z)-.2);for(let i=0;i<n;i++){const a=R()*TAU,q=R()*.7,b=h*(.65+R()*.5),px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q,l=.15+R()*.4;k.tube([[px,g-.5,pz],[px+Math.cos(a)*l*.3,g+b*.6,pz+Math.sin(a)*l*.3],[px+Math.cos(a)*l,g+b,pz+Math.sin(a)*l]],.028,3,[REED,0x7c8a5e,0xa0925c][i%3],10,{rf:t=>1-t*.7,sway:t=>t*.3});if(i%3===0)k.lathe(px+Math.cos(a)*l,g+b-.05,pz+Math.sin(a)*l,[[.02,0],[.05,.08],[.045,.3],[.01,.38]],5,0x6b4c34,10,{cap:false})}};
  for(let i=0;i<34;i++){const t=1.5+R()*18,s=(R()<.5?-1:1)*(t>RAFT[0]?6.4+R()*4:2.4+R()*6.5);if(RAFTS.some(r=>hyp(on(t,s)[0]-r.x,on(t,s)[1]-r.z)<3.1)||Math.abs(t-RAFT[0])<1.5&&Math.abs(s)<5)continue;const[x,z]=on(t,s);if(x>-14.6&&Math.abs(z-92)<8)continue;reed(x,z,7,3.6+R()*1.5)}
  for(let i=0;i<26;i++){const t=R(),s=(R()<.5?-1:1)*(2.4+R()*4),x=lerp(-36.2,-38.4,t)+s,z=lerp(83,69,t);if(z<72&&x>-36)continue;reed(x,z,7,3.6+R()*1.4)}
  // what the bridge has already done to others: reed darts standing in the boards from both sides, a box dragged up as cover and left
  for(let i=0;i<26;i++){const t=RAFT[0]-3.6+R()*9.5,s=(R()-.5)*2.1,[x,z]=on(t,s),q=R()<.5?1:-1,[tx,tz]=on(RAFT[0],q*RAFT[1]),dx=tx-x,dz=tz-z,l=hyp(dx,dz),h=.5+R()*.2;k.tube([[x,.96,z],[x+dx/l*.42,.96+h,z+dz/l*.42]],.02,4,0xa9b27e,4);k.quad([x+dx/l*.36,.98+h*.84,z+dz/l*.36],[x+dx/l*.46,.98+h,z+dz/l*.46],[x+dx/l*.46,1.16+h,z+dz/l*.46],[x+dx/l*.3,1.16+h*.8,z+dz/l*.3],hex(0xf0e8d0),7)}
  {const lid=(t,s,a)=>{const[x,z]=on(t,s);k.at(x,1,z,Math.atan2(U[0],U[1])+a,()=>{
    // A thin board can fall between voxel centres. The two lids and their battens each stop darts.
    k.vbox(0,0,0,.98,1.5,.5);
    for(let i=0;i<3;i++)k.box((i-1)*.30,0,0,.29,1.5+(i===1?.06:0),.09,[0x8a5f43,0x9b6c4a,0x82583e][i],4,{j:.02});for(const y of[.32,1.12])for(const q of[-1,1])k.box(0,y,q*.065,.92,.13,.05,0x5f4130,4,o);for(const q of[-.3,.3])k.tube([[q,1.2,.08],[q,0,.6]],.04,6,0x7a5c40,4);for(const[x,y,q]of[[-.21,.93,.1],[.08,.62,-.14],[.27,1.34,.05],[-.02,1.27,.2]]){k.tube([[x,y,-.04],[x+q*.4,y+.05,-.40]],.011,5,0xcbbd98,4);k.tube([[x+q*.34,y+.043,-.33],[x+q*.42,y+.053,-.43]],.03,6,0xe6ddc6,7,{rf:t=>.5+t})}});G.addOb(x,1,z,.34,1.6)};lid(15.6,.84,.5);lid(11.9,-.84,-.5);const[x,z]=on(3.6,0);note(x,1.04,z)}
  post(-37.9,1,84.9,2.6);rubble(-34.4,1,89,3,.4,0x6d5b48)});

// ---- 千管廊's great stair: the groove a coffin has worn down the middle of it, and what is left of the last one at the foot
G.ext.build.push(({k,R,candles})=>{for(const s of[-1,1])candles(s*1.15,20,-42.3,8);k.lamp(0,21.2,-42.4,0xffa04a,2,6);const n=Math.round(6/.21),dl=10.5/n;for(const s of[-1,1])for(let i=0;i<n;i++){const y=14+6*(i+.5)/n+.05,z0=-29-dl*i,z1=z0-dl*.96,w=.05+R()*.09,x=s*(.4+(R()-.5)*.07),c=hex(0x46352a).map(v=>v*(.8+R()*.5));k.quad([x-w,y,z0],[x+w,y,z0],[x+w,y,z1],[x-w,y,z1],c,3);if(R()<.78)k.quad([x-w,y-.215,z0+.055],[x+w,y-.215,z0+.055],[x+w,y,z0+.055],[x-w,y,z0+.055],c.map(v=>v*.8),3)}
  for(let i=0;i<11;i++){const a=R()*TAU,q=.3+R()*1.2;k.at(-.5+Math.cos(a)*q,14.1,-21+Math.sin(a)*q*.7,R()*PI,()=>k.box(0,0,0,.16+R()*.2,.06+R()*.12,.6+R()*.8,[DARK,BLACK,ASH][i%3],4,{vox:false}))}});
}
