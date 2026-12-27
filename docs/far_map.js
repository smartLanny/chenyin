// the roads that were paced out again: up to the bell, out to the temple of the dog-keeper, and the burying ground nobody pays for
'use strict';
{
const o={vox:false},STONE=0x8f8a80,DARK=0x4b5068,BONE=0xc6bca8,BRASS=0xb89252,WOOD=0x74594a,OLD=0x5e4a3e,PALE=0xcfc7b4,EARTH=0x6a5d4c,EARTH2=0x5b5042,LAC=0x6a2f28,OCH=0x9a7a45,CLAY=0xb9a684;
// middles of the places that moved, for whoever stands there
const F=G.FAR={organ:[0,44,-131],er:[63.6,9,11.6],luan:[52.5,2.4,60.5,12],
  lamp:[59.4,2.4,55.0],
  // the hoist: a basket from the ledge where the great bell lies, over the roofs and down the wall of the great door. its two floors, and the height of the cable above each
  slag:[-11.05,2,40.0],
  // the sheet by the road to the temple, and which way it looks
  sheet:{x:33.1,y:4.75,z:21.3,a:-.76,w:3.4,h:2.6},
  hoist:{a:[21.5,35,-90.3],b:[4.4,14,-12.9],ca:39,cb:30.2},
  // no filler houses here, and no roof above this height there: x z half-width half-depth / x z reach height
  keep:[[0,-148,34,15],[...G.ZHAO.filter((_,i)=>i!==1),20,20],[63.6,11.6,9.5,10],[52.5,60.5,19,19],[45,24.5,5.5,5.5]],
  low:[[0,-131,36,38.5],[G.ZHAO[0],G.ZHAO[2],32,20],[63.6,11.6,18,7],[52.5,60.5,24,3]]};
G.ext.floors.push(({rect,circ,seg,AREAS})=>{const L={late:1};
  AREAS.deng={n:'登钟路',fl:13,wall:DARK,pave:0x847e76,c:3};
  AREAS.er={n:'二郎庙',fl:12,wall:0x8b7a72,pave:0x877a6e,c:1};
  AREAS.luan={n:'乱葬岗',fl:11,wall:0x6f665a,pave:EARTH,c:0,bare:1};
  // from the gate above the gallery to the bell. straight on it is barred from the other side: the way goes round by the east
  seg('deng',0,26,-64,0,30,-75,8,L);rect('deng',0,30,-79,14,8.4,L);seg('deng',0,30,-83,2,40,-105.6,4.2,L);
  seg('deng',6.6,30,-80,17,35,-90.5,4.2,L);circ('deng',20,35,-93.5,4.8,L);seg('deng',17,35,-96,7.6,40,-106.2,4.2,L);rect('deng',1,40,-109,14.4,7.2,L);
  seg('organ',0,40,-112,0,44,-118.4,8,L);circ('organ',...F.organ,13,L);
  // from the vats down the east street, then up to the temple. a long bridge comes back over the roofs to the old forecourt
  seg('er',29.2,5,24.5,41,3,24.5,3.4,L);rect('er',45,3,24.5,8.4,8,L);seg('er',49,3,24.5,59,5,26,3.4,L);rect('er',62,5,26,7,6.4,L);seg('er',62,5,24,62,9,17.4,3.2,L);
  rect('er',62,9,13,10.4,10.4,L);rect('er',64.8,9,11.4,11.2,13.6,L);seg('er',57.2,9,13,27.8,9,12.2,3.6,{late:1,br:1,air:1});
  // off the washers' road, over a plank, to where the ones without a name are put
  seg('luan',34.6,3,58,42,2.4,59.6,3.4,L);circ('luan',...F.luan,{late:1,lie:.14})});

// a plank or a stick between two points
const beam=(k,A,B,w,t,c,m=4,j=.06)=>{const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=hyp(...d)||1,h=hyp(d[0],d[2]),u=h>.02?[d[2]/h,0,-d[0]/h]:[1,0,0],n=[(d[1]*u[2]-d[2]*u[1])/l,(d[2]*u[0]-d[0]*u[2])/l,(d[0]*u[1]-d[1]*u[0])/l],cc=k.col(c,j),P=(e,a,b)=>[0,1,2].map(i=>(e?B:A)[i]+u[i]*a*w/2+n[i]*b*t/2);
  for(const[a,b,e,f]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){k.quad(P(0,e,f),P(0,a,b),P(1,a,b),P(1,e,f),cc,m)}k.quad(P(0,-1,1),P(0,-1,-1),P(0,1,-1),P(0,1,1),cc,m);k.quad(P(1,-1,-1),P(1,-1,1),P(1,1,1),P(1,1,-1),cc,m)};
// a heap of earth, longer than it is wide, a little sunk to one side
const mound=(k,x,y,z,a,w,l,h,c=EARTH,n=12)=>k.at(x,y,z,a,()=>k.loft([[1.14,-.14],[1,.08],[.86,.44],[.62,.77],[.32,.95],[.03,1]].map(([r,q],i)=>[(a*7)%1*.14*q,q*h,Math.sin(a*5)*.1*q,r*w*(1+.05*Math.sin(i*2+a*9)),0,0,0,0,-r*l]),n,c,11,{j:.08,g0:.8,g1:1.06}));
const sheet=(k,x,y,z,a,s,c=0xb9b09a)=>{const u=Math.cos(a)*s,v=Math.sin(a)*s;k.quad([x-u+v,y,z-v-u],[x-u-v,y,z-v+u],[x+u-v,y,z+v+u],[x+u+v,y,z+v-u],k.col(c,.1),7)};
// a strip of cloth from a point, streaming where the wind goes
const strip=(k,x,y,z,w,l,wx,wz,c=PALE)=>{const m=8,cc=k.col(c,.06),g=(u,t)=>{const e=l*t,b=Math.sin(t*7+x*3)*.16*t;return[x+wx*e*.86-wz*(u*w*(1-.3*t)+b),y-e*(.42+.12*t)-u*w*.3*t,z+wz*e*.86+wx*(u*w*(1-.3*t)+b)]};for(let j=0;j<m;j++)k.quad(g(-1,(j+1)/m),g(1,(j+1)/m),g(1,j/m),g(-1,j/m),cc.map(v=>v*(j%3===2?.9:1)),7,(u,v)=>(j+1-v)/m*.8)};
// a bell the size of a head on a leaning post. the tongue is bound with cloth: up here nothing may ring before he does
const tied=(k,x,y,z,a,h=2.2)=>k.at(x,y,z,a,()=>{beam(k,[0,-.4,0],[.05,h,0],.12,.12,OLD);beam(k,[-.1,h-.06,0],[.72,h+.02,0],.08,.09,OLD);k.lathe(.56,h-.62,0,[[.19,0],[.195,.03],[.165,.12],[.13,.32],[.06,.42],[.01,.44]],12,0x7d6a3c,6,{cap:false});k.cyl(.56,h-.2,0,.012,.012,.2,4,OLD,4,o);k.lathe(.56,h-.70,0,[[.03,0],[.09,.04],[.10,.12],[.05,.2]],8,PALE,7,{j:.1})});
// one of his dogs in stone, sitting up. it looks where the gate is
const dog=(k,x,y,z,a,s=1,ob)=>{k.at(x,y,z,a,()=>{const C=0x948d82,e=(Y,Z,rx,rz)=>[0,Y*s,Z*s,rx*s,0,0,0,0,-rz*s];k.box(0,0,0,.72*s,.34*s,1.02*s,STONE,1,o);k.box(0,.34*s,0,.62*s,.08*s,.92*s,C,1,o);
    k.loft([e(.42,-.12,.24,.30),e(.62,-.14,.25,.28),e(.84,-.04,.21,.22),e(1.08,.05,.18,.19),e(1.28,.09,.13,.14),e(1.42,.12,.12,.13)],12,C,1,{});k.loft([e(1.36,.02,.10,.09),e(1.44,.06,.14,.15),e(1.55,.07,.14,.15),e(1.64,.03,.09,.10)],12,C,1,{cap:3});
    beam(k,[0,1.46*s,.14*s],[0,1.40*s,.44*s],.12*s,.13*s,C,1);for(const q of[-1,1]){k.tube([[q*.12*s,.84*s,.13*s],[q*.13*s,.62*s,.24*s],[q*.13*s,.44*s,.26*s]],.062*s,6,C,1);k.lathe(q*.13*s,.42*s,.30*s,[[.07*s,0],[.075*s,.05*s],[.02*s,.09*s]],7,C,1,{});k.tube([[q*.09*s,1.60*s,.0],[q*.12*s,1.78*s,-.03*s]],.05*s,5,C,1,{rf:t=>1-.85*t})}
    k.tube([[0,.48*s,-.36*s],[.06*s,.62*s,-.48*s],[.02*s,.86*s,-.46*s]],.055*s,6,C,1,{rf:t=>1-.6*t});k.lathe(0,1.20*s,.08*s,[[.165*s,0],[.175*s,.03*s],[.16*s,.06*s]],12,LAC,4,{cap:false})});if(ob)ob(x,y,z,.42*s,1.5*s)};
G.ext.build.push(({k,post,column,tree,candles,rubble,terr})=>{const r0=k.rnd,R=k.rnd=RNG(5077),ob=G.addOb;
  // ---------- 登钟路
  {// the straight way up, barred from the far side
    k.arch(.08,29.4,-84.3,4.5,3.5,7.4,7.2,1.1,BONE,1,{pt:.3,tc:BRASS});for(const s of[-1,1])ob(.08+s*2.95,29.8,-84.3,.78,6);
    for(const s of[-1,1]){k.box(s*6.1,30,-75.9,1,1.1,1,BONE,1);k.lathe(s*6.1,31.1,-75.9,[[.5,0],[.52,.05],[.44,.3],[.35,.85],[.2,1.12],[.02,1.18]],16,0x7d6a3c,6,{cap:false});k.lathe(s*6.1,31.0,-75.9,[[.62,0],[.62,.1]],14,OLD,4,{});ob(s*6.1,30,-75.9,.62,2.4)}
    post(-6.3,30,-82.4,2.8);candles(-4.6,30,-82.6,6);rubble(4.6,30,-76.2,5,.8,DARK);
    // bells along both stairs, one to a side, every tongue bound
    const run=(x0,y0,z0,x1,y1,z1,w,n,p=0)=>{const l=hyp(x1-x0,z1-z0),dx=(x1-x0)/l,dz=(z1-z0)/l;for(let i=0;i<n;i++){const t=(i+.6)/n,s=(i+p)%2?1:-1;tied(k,x0+(x1-x0)*t+dz*s*w,lerp(y0,y1,t)+.38,z0+(z1-z0)*t-dx*s*w,Math.atan2(-dz*s,-dx*s)+PI/2+PI/2*0,2+((i*5)%3)*.18)}};
    run(6.6,30,-80,17,35,-90.5,2.42,5);run(17,35,-96,7.6,40,-106.2,2.42,5,1);run(0,30,-85.6,2,40,-105.6,2.42,6);
    // the great one that never got to the top. it slid back to this ledge and was left
    k.at(22.0,35,-95.2,.7,()=>{const n=22,L=[[1.30,0],[1.34,.08],[1.22,.30],[1.04,.9],[.96,1.5],[.86,1.95],[.56,2.22],[.06,2.32]],c=k.col(0x6d6a48,.04),P=(i,j)=>{const a=i/n*TAU,[r,h]=L[j],X=Math.cos(a)*r,Y=Math.sin(a)*r,t=.20;return[h-1.1,1.02+Y*Math.cos(t)+h*Math.sin(t)*-.5,X]};for(let j=0;j<7;j++)for(let i=0;i<n;i++)k.quad(P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j),c.map(v=>v*(j===0||j===3?1.18:1)),6);for(let i=0;i<n;i++){const a=P(i,0),b=P(i+1,0),m=v=>[v[0]+.55,1.02+(v[1]-1.02)*.86,v[2]*.86];k.quad(b,m(b),m(a),a,hex(0x24211c),0);k.quad(m(b),[-.3,1,0],[-.3,1,0],m(a),hex(0x12100e),0)}
      for(const q of[-.7,.5])k.box(q,-.02,1.0,.34,.34,.5,OLD,4,o);k.vbox(0,0,0,2.2,2,2.2)});for(const[x,z,r]of[[22.5,-95.7,1.05],[21.5,-94.8,1.0]])ob(x,35,z,r,2.2);
    for(let i=0;i<4;i++)beam(k,[17.0+i*.5,35.06,-90.0-i*.1+.2],[17.9+i*.4,35.08,-91.8],.1,.1,OLD);post(16.2,35,-94.4,2.7);rubble(20.4,35,-97.0,5,.8,DARK);
    // the last level place: people used to wash their hands here
    k.lathe(6.9,40,-111.4,[[.5,0],[.42,.12],[.24,.3],[.24,.62],[.62,.82],[.66,.96],[.56,.96],[.5,.86]],18,BONE,1,{cap:false});k.lathe(6.9,40.88,-111.4,[[.55,0]],18,0x33454c,6,{});ob(6.9,40,-111.4,.66,1.1);post(-5.2,40,-112,3);post(5.2,40,-112,3);candles(-5.3,40,-106.4,7);candles(7.5,40,-106.4,5)}
  // ---------- the spur to 招魂台. poles put up by people coming this way to call somebody
  {const wx=.86,wz=.51,P=[],{foot:A,head:B}=G.ZHAO_WAY;for(const[a,b,L]of[[[-17.95,21,-38.05],[-26,25.5,-49.5],[[.25,1,3.4],[.55,-1,3],[.85,1,3.6]]],[A,B,[[.2,-1,3],[.5,1,3.3],[.72,-1,3.6]]]]){const l=hyp(b[0]-a[0],b[2]-a[2]),dx=(b[0]-a[0])/l,dz=(b[2]-a[2])/l;for(const[t,s,h]of L)P.push([lerp(a[0],b[0],t)+dz*s*3.1,lerp(a[1],b[1],t),lerp(a[2],b[2],t)-dx*s*3.1,h])}
    for(const[x,y,z,h]of P){const g=Math.max(terr(x,z),y-7);k.tube([[x,g-.4,z],[x+.05,(g+y+h)/2,z+.03],[x+wx*.3,y+h,z+wz*.3]],.075,7,WOOD,4);strip(k,x+wx*.3,y+h-.1,z+wz*.3,.24,2.5,wx,wz,PALE);if(h>3.1)strip(k,x+wx*.24,y+h-.6,z+wz*.24,.16,1.7,wx,wz,0x8fa39a)}
    // on the ledge: a burner that has gone out, and the bundles of those who did not come back down
    k.lathe(-31.1,25.5,-50.6,[[.3,0],[.34,.08],[.26,.16],[.5,.42],[.56,.62],[.5,.8],[.56,.86],[.46,.86],[.42,.7]],14,0x6d6a5a,6,{cap:false});k.lathe(-31.1,26.2,-50.6,[[.43,0],[.02,.06]],12,0x8d8a84,11,{});for(let i=0;i<5;i++)beam(k,[-31.1+(R()-.5)*.3,26.2,-50.6+(R()-.5)*.3],[-31.1+(R()-.5)*.5,26.62+R()*.2,-50.6+(R()-.5)*.5],.02,.02,0x7a3a30);ob(-31.1,25.5,-50.6,.55,1.2);
    for(const[x,z,a,c]of[[-26.0,-55.3,.4,0x9a937f],[-26.9,-55.9,1.5,0x7b8a86],[-25.5,-54.3,2.2,0xa89a7a]]){k.at(x,25.5,z,a,()=>{k.loft([[0,0,0,.34,0,0,0,0,-.26],[0,.12,0,.38,0,0,0,0,-.30],[0,.27,0,.30,0,0,0,0,-.23],[.02,.36,0,.07,0,0,0,0,-.06],[.03,.44,0,.12,0,0,0,0,-.09]],12,c,7,{cap:2,fold:.1})})}post(-29.4,25.5,-48.7,2.6,0x8fd0ff);rubble(-28.2,25.5,-56.3,5,.6,STONE)}
  // ---------- the road to the temple
  {// a yard half way with a dry well in the corner. the bowls are his dogs', nobody has filled them
    k.lathe(47.7,3,27.0,[[.95,0],[.97,.62],[1.04,.66],[1.04,.80],[.78,.80],[.78,.1]],16,STONE,1,{cap:false,smooth:false});k.lathe(47.7,3.3,27,[[.8,0]],14,0x0f1012,0,{});ob(47.7,3,27,1.0,1.2);for(const s of[-1,1])beam(k,[47.7+s*1.0,3,27],[47.7+s*.86,5.1,27],.13,.13,OLD);k.cyl(46.7,5.0,27,.09,.09,.01,8,OLD,4,o);k.tube([[46.6,5.02,27],[48.8,5.02,27]],.08,8,OLD,4,{cap:3});
    tree(42.2,3,21.8,5.6,RNG(31));post(48.6,3,21.2,2.7);for(const[x,z,c]of[[45.0,21.2,0x7a5a48],[45.8,21.0,0x6d6f6c],[44.3,21.1,0x8a6a50]])k.lathe(x,3,z,[[.13,0],[.24,.12],[.25,.16],[.2,.13],[.1,.05]],10,c,9,{cap:false});
    // the front court
    dog(k,59.7,5,23.7,.12,1.15,ob);dog(k,64.3,5,23.7,-.12,1.15,ob);post(59.2,5,28.4,2.8);post(64.8,5,28.4,2.8);
    k.box(62,5,28.3,1.5,.7,.6,STONE,1);k.lathe(62,5.7,28.3,[[.2,0],[.34,.14],[.36,.26],[.3,.26],[.28,.16]],12,0x6d6a5a,6,{cap:false});ob(61.6,5,28.3,.5,1.2);ob(62.4,5,28.3,.5,1.2);
    // two tall flags, his colour gone out of them
    for(const s of[-1,1]){const x=62+s*4.3;k.cyl(x,3,22.0,.1,.06,10.4,8,OLD,4,o);k.box(x,3,22,.7,2.4,.7,STONE,1);strip(k,x,13.1,22,.5,4.2,.72,.69,s>0?0x7d5a4a:0x8a7a5c)}
    // the long bridge: a lamp to every third pier, and between them dogs that all look back at the temple
    for(let i=0;i<4;i++){const t=(i+.7)/4.4,x=lerp(57.2,27.8,t),z=lerp(13,12.2,t);post(x,9,z+(i%2?1:-1)*1.62,2.5)}
    for(let i=0;i<5;i++){const t=(i+.5)/5,x=lerp(57.2,27.8,t),z=lerp(13,12.2,t);for(const s of[-1,1])k.at(x,9.36,z+s*2.08,PI/2,()=>dog(k,0,0,0,0,.52))}}
  // ---------- 乱葬岗
  {const[X,Y,Z]=F.luan,EY=Y+.02;
    for(let i=0;i<26;i++){const a=i/26*TAU+.1,q=((a+PI)%TAU)-PI;if(Math.abs(q)>PI-.30)continue;const r=10.7+((i*7)%5)*.3,x=X+Math.cos(a)*r,z=Z+Math.sin(a)*r,h=.5+((i*5)%4)*.13,w=.62+((i*3)%4)*.07,y=Math.min(Y,terr(x,z)+.1);mound(k,x,y,z,a+((i*3)%5-2)*.22,w,1.15+((i*11)%4)*.1,h,i%3?EARTH:EARTH2);if(r<12)ob(x,Y,z,.8,1);
      // a board at the head of some, with nothing written on it, or a stone that was a doorstep once
      if(i%3!==1){const t=(R()-.5)*.5,bx=x+Math.cos(a)*1.0,bz=z+Math.sin(a)*1.0;if(i%4===0)k.at(bx,y,bz,PI/2-a+t,()=>k.box(0,-.1,0,.56,.92+R()*.2,.16,STONE,1,{vox:false,tp:.9}));else beam(k,[bx,y-.1,bz],[bx+t*.6,y+1.05+R()*.3,bz+(R()-.5)*.3],.26,.05,i%2?OLD:0x7a6a56)}
      else if(R()<.6){beam(k,[x,y+h-.1,z],[x+(R()-.5)*.4,y+h+1.2,z+(R()-.5)*.4],.035,.035,0x9a8a5c);strip(k,x,y+h+1.15,z,.1,.7,.7,.5)}}
    // and more behind them, up to where the ground falls away. nobody can say how many
    for(let i=0;i<70;i++){const a=R()*TAU,r=12.9+Math.sqrt(R())*5.6,x=X+Math.cos(a)*r,z=Z+Math.sin(a)*r;if(x<43.5&&Math.abs(z-59)<4.5)continue;const y=terr(x,z);if(y<Y-2.6)continue;const b=R()*3,h=.35+R()*.35;mound(k,x,y-.1,z,b,.55+R()*.2,.95+R()*.4,h,R()<.6?EARTH:EARTH2,9);if(R()<.55)beam(k,[x+Math.sin(b)*.9,y-.2,z+Math.cos(b)*.9],[x+Math.sin(b)*.9+(R()-.5)*.5,y+.8+R()*.4,z+Math.cos(b)*.9+(R()-.5)*.4],.22+R()*.06,.05,R()<.5?OLD:0x7a6a56);else if(R()<.3)k.box(x+Math.sin(b)*.9,y-.2,z+Math.cos(b)*.9,.4,.7+R()*.3,.13,STONE,1,o)}
    // three that were dug up again. the earth is fresh, the boards are not
    for(const[x,z,a]of[[X+5.4,Z-6.6,.5],[X-3.2,Z-8.2,1.9],[X-4.6,Z+7.4,2.6]]){k.at(x,Y,z,a,()=>{const q=[[-.55,-1.1],[.6,-1.0],[.52,1.15],[-.5,1.05]],p=(i,y,e=1)=>[q[i][0]*e,y,q[i][1]*e];k.quad(p(3,.028),p(2,.028),p(1,.028),p(0,.028),hex(0x17120e),0);for(let i=0;i<4;i++){const j=(i+1)%4;k.quad(p(i,.03,1.34),p(j,.03,1.34),p(j,.10,1.04),p(i,.10,1.04),k.col(EARTH2,.06),11);k.quad(p(j,.03,1.34),p(i,.03,1.34),p(i,.10,1.04),p(j,.10,1.04),k.col(EARTH2,.06),11)}
        beam(k,[-.3,.02,-.6],[.9,.62,-.2],.34,.05,OLD);beam(k,[.2,.02,.7],[.42,.5,1.5],.3,.05,0x6b5344)});const c=Math.cos(a),s=Math.sin(a);mound(k,x+c*1.35,Y,z-s*1.35,a+.2,.55,1.0,.44,0x75644f);ob(x+c*1.35,Y,z-s*1.35,.7,.8);for(const l of[-.55,.55])ob(x+s*l,Y,z+c*l,.55,.5)}
    // his things: a spade in the heap, a sack, a paper lantern on a stick, a bowl with the chopsticks still across it
    {const x=X+6.75,z=Z-7.3;beam(k,[x,Y+.3,z],[x+.3,Y+1.55,z-.12],.05,.05,0x8a7050);beam(k,[x-.02,Y+.12,z],[x+.07,Y+.52,z-.03],.24,.03,0x4a4e55,6);k.tube([[x+.14,Y+1.55,z-.2],[x+.46,Y+1.57,z-.04]],.03,6,0x8a7050,4);
      const lx=G.FAR.lamp[0],lz=G.FAR.lamp[2];beam(k,[lx,Y-.1,lz],[lx+.12,Y+1.7,lz],.05,.05,OLD);beam(k,[lx+.1,Y+1.66,lz],[lx-.42,Y+1.74,lz+.05],.035,.035,OLD);k.lathe(lx-.36,Y+1.2,lz+.04,[[.07,0],[.17,.05],[.2,.2],[.17,.36],[.07,.41]],10,0xb98a58,7,{cap:false,j:0});for(const h of[-.02,.39])k.lathe(lx-.36,Y+1.2+h,lz+.04,[[.085,0],[.085,.05]],10,0x2a2422,4,{j:0});
      k.at(lx-.7,Y,lz-.5,.4,()=>{k.loft([[0,0,0,.36,0,0,0,0,-.28],[0,.16,0,.40,0,0,0,0,-.31],[0,.38,.02,.30,0,0,0,0,-.24],[.05,.5,.02,.08,0,0,0,0,-.07],[.08,.58,.03,.14,0,0,0,0,-.1]],12,0x6d6a52,7,{cap:2,fold:.12})});k.lathe(lx+.5,Y,lz-.7,[[.05,0],[.06,.02],[.11,.07],[.1,.07],[.05,.03]],10,0x9aa39a,9,{cap:false});beam(k,[lx+.36,Y+.085,lz-.72],[lx+.64,Y+.085,lz-.66],.01,.01,0x5a4634);beam(k,[lx+.36,Y+.085,lz-.68],[lx+.64,Y+.085,lz-.70],.01,.01,0x5a4634)}
    tree(X+9.6,Y-.1,Z+3.6,6.4,RNG(67));tree(X-1.5,Math.min(Y,terr(X-1.5,Z-14))-.1,Z-14,5.2,RNG(12));
    for(let i=0;i<54;i++){const a=R()*TAU,r=Math.sqrt(R())*11;sheet(k,X+Math.cos(a)*r,EY+R()*.012,Z+Math.sin(a)*r,R()*TAU,.05+R()*.05,R()<.3?0xa8925a:0xb9b09a)}
    for(let i=0;i<46;i++){const a=R()*TAU,r=8.6+R()*4,x=X+Math.cos(a)*r,z=Z+Math.sin(a)*r,y=r<11.6?Y:terr(x,z);for(let j=0;j<4;j++){const b=R()*TAU,h=.3+R()*.45;k.tube([[x+Math.cos(b)*.1,y-.05,z+Math.sin(b)*.1],[x+Math.cos(b)*.2,y+h*.6,z+Math.sin(b)*.2],[x+Math.cos(b)*.36,y+h,z+Math.sin(b)*.36]],.022,4,[0x8f8a5c,0x7c8a5e,0x9a8f66][j%3],10,{rf:t=>1-t*.8,sway:t=>t*.25})}}
    // no lamp of the city's stands here: when there is a light in this field, it is his
    // the plank over the ditch has a rope on one side only
    for(let i=0;i<3;i++)beam(k,[35.6+i*2.6,3.0-i*.22-.2,60.0+i*.6],[35.6+i*2.6,3.9-i*.22,60.05+i*.6],.1,.1,OLD)}
  k.rnd=r0});
// Two ways lead out of the market, and one should be told from the other without a word: fire and breath to the west, cloth to the east. what moves of it is in signs.js
G.ext.build.push(({k,rubble})=>{const r0=k.rnd,R=k.rnd=RNG(6143),ob=G.addOb,DYE=[0x3c6a94,0xc7b8a0,0x4c8a7a,0x9a7a45,0x6a3a48];
  // long cloth on a line: A to B, hung with sheets from t0 on
  const cloth=(x,y,z,w,h,c,a)=>k.at(x,y,z,a,()=>{k.sub=.45;const cc=k.col(c,.1);k.face([-w/2,-h,0],[w,0,0],[0,h,0],cc,7,{sway:(u,v)=>(1-v)*.9,c2:cc.map(q=>q*.82)});k.sub=1.7});
  const line=(A,B,L)=>{const at=t=>[lerp(A[0],B[0],t),lerp(A[1],B[1],t)-Math.sin(t*PI)*.34,lerp(A[2],B[2],t)],a=Math.atan2(-(B[2]-A[2]),B[0]-A[0]);k.tube(Array.from({length:13},(_,i)=>at(i/12)),.035,4,0x5a4a3c,4);for(const[t,w,h,c]of L){const[x,y,z]=at(t);cloth(x,y-.02,z,w,h,DYE[c],a)}};
  const pole=(x,y,z,h)=>{k.cyl(x,y,z,.1,.07,h,8,WOOD,4,o);k.box(x,y,z,.36,.3,.36,DARK,1,o)};
  // the first from the bell-founder's wall right across the way out, the second further in, where the lane bends up to the vats
  pole(13.3,5.9,39.72,2.2);pole(13.3,1.6,50.5,6.5);line([13.3,8.1,39.8],[13.3,8.0,50.5],[[.13,1.35,3.3,0],[.28,1.3,1.5,1],[.44,1.35,1.3,3],[.60,1.3,1.6,2],[.76,1.35,2.9,1]]);
  pole(17.5,5.9,39.3,2.4);pole(19.5,1.2,46.3,7);line([17.5,8.3,39.3],[19.5,8.1,46.3],[[.24,1.3,3.4,2],[.47,1.35,2.3,0],[.70,1.3,2.2,4]]);
  // it drips on whoever carries it home, and has for three hundred years: the trail runs out over the square
  const blot=(x,y,z,r,c,m=9)=>{const n=9,a0=R()*TAU,e=.55+R()*.4,p=i=>{const a=i/n*TAU+a0,q=r*(.72+.28*Math.sin(i*2.4+a0*3));return[x+Math.cos(a)*q,y,z+Math.sin(a)*q*e]},cc=k.col(c,.1);for(let i=0;i<n;i++)k.quad([x,y,z],[x,y,z],p(i+1),p(i),cc,m)};
  for(let i=0;i<30;i++){const t=i/29,x=lerp(20.4,3.4,t)+(R()-.5)*.7,z=lerp(42.4,45.4,t*t)+(R()-.5)*(1.5-t*.6);blot(x,2.045,z,(.07+R()*.19)*(1.15-t*.6),DYE[[0,2,0,4,3][(i*3+(R()*2|0))%5]])}
  // and cinders on the other side, trodden out over the planks
  for(let i=0;i<34;i++){const t=i/33,x=lerp(-17.0,-4.6,t)+(R()-.5)*.8,z=lerp(42.6,44.2,t)+(R()-.5)*(1.7-t*.5);if(i%4<3)blot(x,2.045,z,(.08+R()*.2)*(1.15-t*.6),0x221d1c,11);else k.box(x,2.0,z,.09+R()*.1,.05+R()*.05,.08+R()*.08,0x2b2524,11,{vox:false,tp:.7})}
  // where they start stands a barrow of slag, wheeled out of the works and never tipped. it still glows whenever the bellows blow
  {const[x,y,z]=F.slag;k.at(x,y,z,.5,()=>{const IRON=0x3a3f4a,q=[[-.42,-.62],[.42,-.62],[.42,.62],[-.42,.62]],c=k.col(0x4a4039,.05),p=(i,h,e)=>[q[i%4][0]*e,h,q[i%4][1]*e];for(let i=0;i<4;i++){k.quad(p(i+1,.34,.78),p(i,.34,.78),p(i,.78,1.12),p(i+1,.78,1.12),c,6);k.quad(p(i,.34,.74),p(i+1,.34,.74),p(i+1,.78,1.06),p(i,.78,1.06),c.map(v=>v*.5),6);k.quad(p(i+1,.78,1.12),p(i,.78,1.12),p(i,.78,1.06),p(i+1,.78,1.06),c.map(v=>v*1.2),6)}k.quad(p(0,.35,.8),p(1,.35,.8),p(2,.35,.8),p(3,.35,.8),c,6);
      for(const s of[-1,1]){beam(k,[s*.34,.30,.5],[s*.40,.62,1.45],.07,.07,WOOD);beam(k,[s*.34,.34,.42],[s*.36,-.02,.52],.07,.07,OLD)}k.at(0,.27,-.74,PI/2,()=>{const w=12;for(let i=0;i<w;i++){const a=i/w*TAU,b=(i+1)/w*TAU;k.tube([[Math.cos(a)*.26,Math.sin(a)*.26,0],[Math.cos(b)*.26,Math.sin(b)*.26,0]],.035,5,IRON,6)}for(const a of[.3,1.35,2.4])beam(k,[Math.cos(a)*.25,Math.sin(a)*.25,0],[-Math.cos(a)*.25,-Math.sin(a)*.25,0],.04,.03,WOOD)});
      for(let i=0;i<26;i++){const a=R()*TAU,r=Math.sqrt(R()),e=.09+R()*.12,hot=i%3===0;k.at(Math.cos(a)*r*.38,.62+(1-r)*.2,Math.sin(a)*r*.55,R()*3,()=>k.box(0,0,0,e*1.5,e*1.1,e*1.2,hot?0xb8481a:0x2b2422,hot?8:11,{vox:false,tp:.7,j:.2}))}});ob(x,y,z,.62,1.1)}
  // the washers dry their finest on a frame, beside the road that goes on to the temple. somebody left a lamp behind it
  {const S=F.sheet,W=S.w,H=S.h;k.at(S.x,S.y,S.z,S.a,()=>{for(const s of[-1,1]){k.box(s*(W/2+.09),-2.6,0,.13,H+3.0,.13,WOOD,4,o);beam(k,[s*(W/2+.09),H*.7,-.05],[s*(W/2+.05),-2.4,-1.5],.09,.09,OLD)}for(const y of[-.1,H+.02])k.box(0,y,0,W+.62,.11,.11,WOOD,4,o);
      k.sub=.5;k.face([-W/2,.02,0],[W,0,0],[0,H-.02,0],k.col(0xc7b8a0,.03),7,{});k.sub=1.7;for(let i=0;i<9;i++)for(const y of[.03,H])k.box((i/8-.5)*(W-.1),y-.06,0,.03,.12,.08,OLD,4,o);for(let i=0;i<5;i++)for(const s of[-1,1])k.box(s*(W/2+.02),.2+i*(H-.4)/4,0,.12,.03,.08,OLD,4,o);
      k.box(.5,-2.3,-1.25,.12,2.9,.12,OLD,4,o);k.lathe(.5,.6,-1.25,[[.07,0],[.17,.05],[.2,.2],[.17,.36],[.07,.41]],10,0xffb060,8,{cap:false,j:0});k.lathe(.5,1.0,-1.25,[[.085,0],[.085,.05]],10,0x2a2422,4,{j:0});k.lamp(.4,.9,.9,0xffb060,1.25,6)})}
  k.rnd=r0});
}
