// 千管廊, behind the three pipes in the middle: a grave for two with one of them in it. The other has been on the way up the great stair for three hundred years.
// Nothing says it is here. What can be seen: the groove the coffin wore runs across the hall and goes on under the pipes; those three are stopped with wood, the others are open; a little light stands between them; and from the side stairs there is a hole in the roof with a lamp under it
'use strict';
{
const T=THREE,Y=20.42,DK=0x4b5068,LIME=0xc6bca8,INK=0x231a19,HAIR=0x2a2526,OAK=0x5a4032,BRASS=0xb89252;
// door: half as wide as the opening, where the pipes stand.
const V=G.PAIR={y:Y,door:{hw:1.5,z:-51.9,z1:-49.9,top:24.6},pipes:[-1,0,1].map(x=>[x,-50.6-.12*Math.abs(x),5.6-.55*Math.abs(x)]),in:[-4.2,4.2,-56.5,-51.9],lamp:[-3.3,Y,-55.75],/* does the lens keep to the room: he is in it, or has just walked out and the lens (c) still follows through the door. not in a fight, there it needs the space */inside:(p,c)=>!p.lock&&Math.abs(p.y-Y)<1&&(p.z<-51.95&&p.z>-56.5&&Math.abs(p.x)<4.2||!!c&&p.z<=-46.5&&p.z>=-51.95&&Math.abs(p.x)<1.5&&c.z<-51.9&&c.z>-57&&Math.abs(c.x)<4.2&&c.y<24.9&&c.y>Y),hole:[-2.35,-54.75]};
G.ext.floors.push(({rect,AREAS})=>{const o={late:1,hid:1,nd:1};AREAS.pair={n:'合葬室',wall:LIME,pave:0x817c78,c:2,/* the map keeps quiet about it until he has been in */get off(){const M=G.run;return!(M&&(M.seen&&M.seen.has('pair')||M.R.sa&&M.R.sa.pair))}};
  rect('gallery',0,Y,-50.775,2.5,3.25,{...o,room:'pair'});rect('pair',0,Y,-52.95,7.7,1.4,{...o,pit:V.in});for(const s of[-1,1])rect('pair',s*3.15,Y,-54.72,1.4,2.66,o)});
G.ext.build.push(({k})=>{const r0=k.rnd,R=k.rnd=RNG(6151),n={vox:false},s0=k.sub;
  // ---- the groove from the head of the stair to the foot of the pipes, and the step it has worn
  for(const s of[-1,1]){let z=-39.7;const dk=hex(0x5b4f49);while(z>-49.1){const l=.4+R()*.9,z1=Math.max(-49.14,z-l),w=.022+R()*.03,x=s*(.42+(R()-.5)*.05),x1=s*(.42+(R()-.5)*.05),w1=.022+R()*.03,q=.7+R()*.5;k.quad([x-w,20.052,z],[x+w,20.052,z],[x1+w1,20.052,z1],[x1-w1,20.052,z1],dk.map(v=>v*q),2);z=z1-(R()<.3?.08+R()*.25:0)}
    k.quad([s*.42-.05,20.0,-49.128],[s*.42+.05,20.0,-49.128],[s*.42+.075,Y+.003,-49.128],[s*.42-.075,Y+.003,-49.128],dk.map(v=>v*.6),2);k.quad([s*.42-.075,Y+.004,-49.128],[s*.42+.075,Y+.004,-49.128],[s*.42+.035,Y+.004,-50.12],[s*.42-.035,Y+.004,-50.12],dk.map(v=>v*.75),2)}
  k.box(0,19,-50.5,8.7,1,1.6,DK,1);k.box(0,19.6,-50.53,3.8,Y-19.6,2.78,0x8a8172,1,{top:2,j:.03});
  // ---- walls. from outside it is the same block of brick that always stood there
  const W=0xb7ac96;for(const s of[-1,1]){k.box(s*3.15,19,-51.6,3.3,6.6,.6,DK,1);k.vbox(s*3.15,Y,-51.4,3.3,5,1);/* thick enough to hold the lens */k.box(s*4.5,19,-54.2,.6,6.6,4.6,DK,1);const x=s*4.16,q=[[x,Y,-51.9],[x,Y,-56.5],[x,25,-56.5],[x,25,-51.9]];k.quad(...(s>0?q:[q[1],q[0],q[3],q[2]]),k.col(W,.04),1);
    k.quad(...(s>0?[[4.2,Y,-51.94],[1.5,Y,-51.94],[1.5,25,-51.94],[4.2,25,-51.94]]:[[-1.5,Y,-51.94],[-4.2,Y,-51.94],[-4.2,25,-51.94],[-1.5,25,-51.94]]),k.col(W,.04),1)}
  k.box(0,24.6,-51.6,3,1,.6,DK,1,{bot:true});k.quad([1.5,24.6,-51.94],[-1.5,24.6,-51.94],[-1.5,25,-51.94],[1.5,25,-51.94],k.col(W,.04),1);k.quad([-4.2,Y,-56.44],[4.2,Y,-56.44],[4.2,25,-56.44],[-4.2,25,-56.44],k.col(LIME,.02),1);
  k.box(0,19.2,-54.2,8.4,Y-19.2,4.6,0x7d766c,1,{top:2,j:.03});
  // the roof: slabs from wall to wall. one of them has come down
  const[hx,hz]=V.hole;for(const[x,z,w,d]of[[1.35,-54.2,5.7,4.6],[-3.7,-54.2,1,4.6],[-2.35,-52.95,1.7,2.1],[-2.35,-55.95,1.7,1.1]])k.box(x,25,z,w,.6,d,DK,1,{bot:true,topc:0x6f6a68,top:1,j:.03});
  for(let i=0;i<9;i++){const a=i/9*TAU+R()*.3;k.at(hx+Math.cos(a)*(.92+R()*.08),25.2+R()*.1,hz+Math.sin(a)*(.8+R()*.08),R()*3,()=>k.box(0,0,0,.24+R()*.26,.34,.2+R()*.16,[DK,0x7d766c][i&1],1,n))}
  for(let i=0;i<13;i++){const a=R()*TAU,d=Math.sqrt(R())*.85;k.at(hx+.1+Math.cos(a)*d*.8,Y-.03,hz+Math.sin(a)*d,R()*3,()=>k.box(0,0,0,.2+R()*.34,.05+R()*.13,.16+R()*.26,[DK,0x7d766c,W][i%3],1,n))}
  // ---- the bed for two: brick, with the arched panels it ought to have
  k.box(0,Y,-55.22,4.2,.42,2.44,0x9c9281,1,{j:.03});k.box(0,Y+.42,-55.2,4.36,.07,2.5,LIME,0,{vox:false,j:.03});
  for(let i=0;i<5;i++){const x=(i-2)*.8,z=-53.985,c=hex(0x2b2624),w=.27,b=Y+.06,A=[];for(let j=0;j<=10;j++){const t=PI*j/10;A.push([x-Math.cos(t)*w,b+.13+Math.pow(Math.sin(t),.7)*.11+(j===5?.05:0)])}for(let j=0;j<10;j++)k.quad([A[j][0],b,z],[A[j+1][0],b,z],[A[j+1][0],A[j+1][1],z],[A[j][0],A[j][1],z],c,0)}
  const B=Y+.49,S=G.SET;k.at(-1.0,B+.05,-55.2,0,()=>{const O={...S.RAW,c:'black'};S.cof(k,O);S.lidAt(k,O)});
  // the other half: a mat, a quilt folded back, a block for the head. nobody has lain on it
  k.box(1.0,B,-55.2,1.0,.035,2.3,0xa8976c,7,{vox:false,j:.03});k.box(1.0,B+.035,-54.95,.88,.05,1.55,0x33547c,7,{vox:false,j:.03});k.box(1.0,B+.085,-55.6,.9,.045,.34,0x8f9fa6,7,{vox:false});k.box(1.0,B+.035,-56.05,.46,.15,.2,0x6f8f84,9,{vox:false,tp:.86});
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=.72+c*.28+(r%2)*.07,z=-55.25+r*.29;for(let i=0;i<4;i++){const a=i*PI/2+r;const p=(l,b)=>[x+Math.cos(a+b)*l,B+.088,z+Math.sin(a+b)*l];k.quad(p(0,0),p(.045,-.5),p(.07,0),p(.045,.5),hex(0xb9c3c4),7)}}
  // a pair of shoes set down in front of it, and two cups. his is still turned over
  for(const s of[-1,1])k.at(1.0+s*.085,Y,-53.72,s*.05,()=>{k.box(0,0,0,.09,.035,.25,0xb9ab8a,7,n);k.box(0,.035,.045,.088,.045,.15,0x3f5f86,7,{vox:false,tp:.78});k.box(0,.035,-.09,.086,.03,.07,0x3f5f86,7,n)});
  k.box(0,B,-54.22,.44,.03,.24,0x46332b,4,n);k.lathe(-.1,B+.03,-54.22,[[.022,0],[.026,.012],[.05,.05],[.046,.05],[.02,.018]],10,0x8fa08c,9,{cap:false});k.lathe(.1,B+.03,-54.22,[[.052,0],[.05,.006],[.028,.04],[.024,.052],[.001,.052]],10,0x8fa08c,9,{cap:false});
  // ---- the lamp that is not supposed to go out
  {const[x,y,z]=V.lamp;k.lathe(x,y,z,[[.3,0],[.3,.07],[.17,.13],[.09,.24],[.075,.62],[.12,.7],[.085,.78],[.085,.98],[.25,1.1],[.27,1.17],[.22,1.17],[.1,1.11]],14,0x8d8674,0,{cap:false});k.lathe(x,y+1.12,z,[[.22,0]],14,0x2a2018,0,{});k.lathe(x+.06,y+1.13,z,[[.02,0],[.045,.06],[.03,.14],[.002,.24]],7,0xe08a38,8,{cap:false,j:0});G.addOb(x,y,z,.3,1.3);k.lamp(x+.4,y+1.9,z+.5,0xffa85a,3.2,10)}
  k.lamp(0,23.6,-53.4,0xff9c50,.8,6);
  // ---- on the wall behind the bed: the two of them, side by side. she is finished
  k.sub=9;{const L=1.27,cz=-56.40,E=(x,y,a,b,m=16,t0=0,t1=TAU)=>Array.from({length:m+(t1-t0<6.2?1:0)},(_,i)=>{const t=t0+(t1-t0)*i/m;return[x+Math.cos(t)*a,y+Math.sin(t)*b]});let ox=0,oy=21.12,sc=1.16,dz=0;
    const P=p=>[ox+p[0]*sc,oy+p[1]*sc],fill=(pts,c)=>{let q=pts.map(P),a=0;for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length];a+=u[0]*v[1]-v[0]*u[1]}if(a<0)q.reverse();dz+=.0012;const f=T.ShapeUtils.triangulateShape(q.map(v=>new T.Vector2(...v)),[]),b=k.buf(q[0][0],cz),s=b.n,h=hex(c);for(const v of q)b.v(v[0],v[1],cz+dz,0,0,1,...h,0,0);for(const t of f)b.ix.push(s+t[0],s+t[1],s+t[2])},
      ink=(pts,w=.02,c=INK,shut)=>{const q=(shut?[...pts,pts[0]]:pts).map(P),h=hex(c);dz+=.0012;for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],d=hyp(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,f=t=>w*(shut?1:.45+.75*Math.sin(PI*clamp(t*.86+.1)))*.62,u=f(i/(q.length-1)),v=f((i+1)/(q.length-1));k.quad([a[0]-nx*u,a[1]-ny*u,cz+dz],[b[0]-nx*v,b[1]-ny*v,cz+dz],[b[0]+nx*v,b[1]+ny*v,cz+dz],[a[0]+nx*u,a[1]+ny*u,cz+dz],h,0)}},
      bend=(a,b,c,m=8)=>Array.from({length:m+1},(_,i)=>{const t=i/m,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]}),both=p=>{ink(p);ink(p.map(([x,y])=>[-x,y]))};
    // a couch, and a cloth hung over it
    ox=0;fill([[-2.2,.02],[2.2,.02],[2.2,.3],[-2.2,.3]],0x8a6a3c);ink([[-2.2,.3],[2.2,.3]],.024);ink([[-2.2,.02],[2.2,.02]],.024);for(let i=0;i<6;i++){const x=-1.85+i*.74;ink(bend([x-.26,.07],[x,.3],[x+.26,.07]),.016)}
    fill([[-2.25,2.72],[2.25,2.72],[2.25,2.92],[-2.25,2.92]],0x41608a);for(let i=0;i<6;i++){const a=-2.25+i*.75,q=bend([a,2.72],[a+.375,2.3],[a+.75,2.72],10);fill(q,i&1?0x9a7440:0x4c7560);ink(q,.018)}ink([[-2.25,2.72],[2.25,2.72]],.022);ink([[-2.25,2.92],[2.25,2.92]],.022);
    const face=E(0,1.88,.155,.2,20),cut=(q,n=2)=>{for(;n--;){const o=[q[0]];for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1];o.push([lerp(a[0],b[0],.25),lerp(a[1],b[1],.25)],[lerp(a[0],b[0],.75),lerp(a[1],b[1],.75)])}o.push(q[q.length-1]);q=o}return q};
    // one side of whoever sits there, from the neck down to the couch. the other side is the same turned over
    const side=cut([[.07,1.7],[.09,1.62],[.42,1.5],[.6,1.1],[.46,.8],[.68,.56],[.62,.3]]),flip=q=>q.map(([x,y])=>[-x,y]),all=q=>[...q,...flip(q).reverse()],top=side.filter(p=>p[1]>.78);
    // her
    ox=-L*1;fill(E(0,1.98,.235,.2,18),HAIR);fill(E(.02,2.27,.15,.17,16),HAIR);fill(all(side),0x4c7560);
    fill([...top,[.3,.68],[.1,.8],[0,.86],[-.1,.8],[-.3,.68],...flip(top).reverse()],0x9a7440);fill([[-.115,1.62],[0,1.2],[.115,1.62]],0xd8cbb0);fill([[-.07,1.74],[-.07,1.6],[0,1.36],[.07,1.6],[.07,1.74]],0xd8c3a0);fill(face,0xdcc8a6);
    fill([...E(0,1.92,.2,.2,12,PI*.06,PI*.94),[-.13,1.95],[-.06,2.03],[.0,2.0],[.06,2.03],[.13,1.95]],HAIR);
    for(const s of[-1,1]){ink([[s*.115,1.915],[s*.075,1.94],[s*.03,1.925]],.026,HAIR);ink([[s*.115,1.872],[s*.075,1.885],[s*.032,1.868]],.014);fill(E(s*.088,1.80,.034,.026,8),0xc49478)}fill(E(0,1.965,.014,.02,6),0x8f4f3c);ink([[.0,1.87],[.018,1.815],[-.004,1.81]],.010);fill(E(0,1.755,.026,.013,8),0x8f4f3c);
    ink([[-.19,2.28],[.25,2.36]],.022,0xa98a52);fill(E(.25,2.37,.03,.03,8),0xa98a52);ink(face,.015,INK,1);both(side);both(bend([.115,1.62],[.02,1.2],[-.3,.7]));both(bend([.42,1.3],[.3,1.0],[.31,.68]));both(bend([.2,.8],[.3,.6],[.26,.34]));both(bend([.42,.8],[.5,.6],[.46,.34]));ink([[0,.86],[.0,.34]],.014);
    for(const s of[-1,1])ink([...bend([s*.3,1.56],[s*.62,1.2],[s*.5,.8]),...bend([s*.5,.8],[s*.44,.5],[s*.72,.24]).slice(1)],.05,0x41608a);
    // and him: only the line. somebody had started on the hem
    ox=L*1;fill([[-.62,.3],[.18,.3],[.1,.42],[-.08,.5],[-.2,.46],[-.36,.62],[-.5,.58],[-.64,.5]],0x4b6488);const G1=0x6a5a50;ink(side,.017,G1);ink(flip(side),.017,G1);ink(face,.015,G1,1);for(const p of[bend([.115,1.62],[.02,1.2],[-.3,.7]),bend([.42,1.3],[.3,1.0],[.31,.68]),bend([.2,.8],[.3,.6],[.26,.34])])for(const s of[1,-1])ink(p.map(([x,y])=>[x*s,y]),.013,G1);
    ink([[-.17,1.96],[-.2,2.08],[-.12,2.17],[-.12,2.3],[0,2.34],[.12,2.3],[.12,2.17],[.2,2.08],[.17,1.96]],.017,G1);ink([[-.17,1.97],[0,2.03],[.17,1.97]],.015,G1);for(const s of[-1,1])ink(bend([s*.18,2.02],[s*.4,2.06],[s*.44,1.86]),.017,G1)}
  // behind the pipes nothing can be seen or heard until they are down
  k.sub=s0;k.vbox(0,Y,-50.9,3,V.door.top-Y,2);k.rnd=r0});
}
