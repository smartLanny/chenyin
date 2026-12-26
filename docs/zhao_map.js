// 招魂台: the high terrace where the living used to stand and call a name into the wind. nothing round it but sky
'use strict';
{
const C=G.ZHAO=[-44,30,-86],RR=16,STONE=0x9b968c,PALE=0xcfc7b4,DARK=0x4c4a48,WOOD=0x6a5343,ROPE=0x9a8a6a,ASH=0x6f6a62,VERD=0x5f8f80;
// the stair comes up here, seen from the middle of the terrace
const FOOT=[-30.6,25.5,-56.4],WAY=Math.atan2(FOOT[2]-C[2],FOOT[0]-C[0]),HEAD=[C[0]+Math.cos(WAY)*15.9,C[1],C[2]+Math.sin(WAY)*15.9];G.ZHAO_WAY={foot:FOOT,head:HEAD,a:WAY};
G.ext.floors.push(({rect,circ,seg,AREAS})=>{
  AREAS.zhao={n:'招魂台',fl:13,wall:0x7f8389,pave:0x8b8a86,c:2};
  circ('ridge',-16,21,-36,3.4,{redo:1});seg('zhao',-17.95,21,-38.05,-24,26,-44.43,4.2,{was:1,air:1});circ('zhao',-35,26,-56,RR,{was:1,air:1});
  // up along the spur to a ledge out of the wind, and from there to the terrace
  seg('zhao',-17.95,21,-38.05,-26,25.5,-49.5,4.2,{late:1});circ('zhao',-28.5,25.5,-52.5,4.4,{late:1});seg('zhao',...FOOT,...HEAD,4.2,{late:1});circ('zhao',...C,RR,{late:1,air:1})});
G.ext.build.push(({k,R,candles})=>{const[X,Y,Z]=C,o={vox:false};
  const at=(a,r,y,f)=>k.at(X+Math.cos(a)*r,Y+y,Z+Math.sin(a)*r,Math.atan2(Math.cos(a),Math.sin(a)),f);
  // low stones on the lip, so that the edge is seen before it is felt. some have gone over
  const n=30;for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;if(Math.abs(((a-WAY+PI*3)%TAU)-PI)<.2)continue;const gone=(i*7+3)%11===0,h=gone?.22:.62+((i*5)%4)*.05;at(a,15.95,0,()=>{k.box(0,0,0,.5,h,.5,STONE,1,o);if(!gone){k.box(0,h,0,.62,.12,.62,STONE,1,o);k.lathe(0,h+.12,0,[[.2,0],[.24,.1],[.12,.24],[.01,.28]],8,STONE,1,{})}})}
  // the shaft of the terrace goes straight down into the mist
  k.lathe(X,-16,Z,[[RR+3.2,0],[RR+2,12],[RR+1.3,24],[RR+1,34]],64,0x72767c,1,{cap:false,smooth:false,vox:true});for(const y of[2,11,19])k.lathe(X,y,Z,[[RR+2.3-y*.05,0],[RR+2.7-y*.05,.2],[RR+2.7-y*.05,.8],[RR+2.2-y*.05,1]],64,0x72767c,1,{cap:false,smooth:false});
  // eight tall poles stand off the lip, each with a long strip of undyed cloth: the garments of those who were called.
  // the wind up here has one direction and never drops
  const WX=.86,WZ=.51,poles=[];
  for(let i=0;i<8;i++){const a=i/8*TAU+.2;if(Math.abs(((a-WAY+PI*3)%TAU)-PI)<.34)continue;const H=7.4+((i*3)%4)*.9,x=X+Math.cos(a)*17.1,z=Z+Math.sin(a)*17.1,tx=x+WX*.7,tz=z+WZ*.7,top=Y-.9+H;poles[i]=[tx,top-.9,tz];
    k.tube([[x,Y-3,z],[x+WX*.15,Y-.9+H*.5,z+WZ*.15],[tx,top,tz]],.11,8,WOOD,4);k.box(x,Y-1.6,z,.8,.9,.8,STONE,1,o);k.tube([[tx-WZ*.75,top-.2,tz+WX*.75],[tx+WZ*.75,top-.2,tz-WX*.75]],.05,6,WOOD,4);
    const w=.62,L=5+((i*5)%3)*.8,m=14,c0=hex(PALE).map(v=>v*(.86+.12*((i*3)%3)/2));
    // u across the strip, t along it: it falls a little and streams a lot
    const g=(u,t)=>{const s=L*t,d=s*(.34+.14*t),e=s*.93,b=Math.sin(t*8.5+i*1.7)*.3*t+Math.sin(t*4+u*1.3+i)*.14*t,q=u*w*(1-.35*t);return[tx+WX*e-WZ*(q+b),top-.22-d-u*.22*t+Math.sin(t*7+i)*.12*t,tz+WZ*e+WX*(q+b)]};
    for(let j=0;j<m;j++){const p=[g(-1,j/m),g(1,j/m),g(1,(j+1)/m),g(-1,(j+1)/m)];k.quad(p[3],p[2],p[1],p[0],c0.map(v=>v*(j%4===2?.88:1)),7,(u,v)=>(j+1-v)/m*.9)}}
  // a cord runs high from pole to pole, and the names that were called hang on it as strips of paper
  for(let i=0;i<8;i++){const A=poles[i],B=poles[(i+1)%8];if(!A||!B)continue;const q=t=>[lerp(A[0],B[0],t)+WX*Math.sin(t*PI)*.5,lerp(A[1],B[1],t)-Math.sin(t*PI)*.7,lerp(A[2],B[2],t)+WZ*Math.sin(t*PI)*.5];k.tube(Array.from({length:9},(_,j)=>q(j/8)),.022,4,ROPE,4);
    for(let j=1;j<13;j++){if((i*5+j*3)%7===0)continue;const c=q(j/13),l=.5+((i+j*3)%4)*.14,h=(u,t)=>[c[0]+WX*l*t*.8-WZ*u*.09,c[1]-l*t*.55,c[2]+WZ*l*t*.8+WX*u*.09];k.quad(h(-1,1),h(1,1),h(1,0),h(-1,0),hex((i+j)%5===2?0x8fa39a:PALE),7,(u,v)=>(1-v)*.8)}}
  // the floor: a wide dial of the eight winds, cut shallow, dark enough never to be taken for a warning
  const band=(r,w,c,m=0)=>{const q=Math.round(r*9);for(let i=0;i<q;i++){const a=i/q*TAU,b=(i+1)/q*TAU,p=(t,v)=>[X+Math.cos(t)*v,Y+.07,Z+Math.sin(t)*v];k.quad(p(a,r),p(b,r),p(b,r+w),p(a,r+w),hex(c),m)}};
  band(5.2,.12,0x6c6963);band(5.55,.06,0x6c6963);band(12.4,.14,0x6c6963);band(12.8,.06,0x6c6963);
  for(let i=0;i<8;i++){const a=i/8*TAU+PI/8,c=Math.cos(a),s=Math.sin(a),p=(q,t)=>[X+c*q-s*t,Y+.07,Z+s*q+c*t];for(const e of[-.16,.12])k.quad(p(5.9,e),p(5.9,e+.05),p(12.1,e+.05),p(12.1,e),hex(0x6c6963),0)}
  for(let i=0;i<64;i++){const a=i/64*TAU,c=Math.cos(a),s=Math.sin(a),l=i%8?.35:.9,p=(q,t)=>[X+c*q-s*t,Y+.072,Z+s*q+c*t];k.quad(p(12.4-l,.04),p(12.4,.04),p(12.4,-.04),p(12.4-l,-.04),hex(0x6c6963),0)}
  // what was painted on it: three whorls that never finish turning, the same as on his drums, and a cloud for each wind. feet have taken half of it
  {const N2=(x,z)=>Math.sin(x*1.9+z*.7)*.5+Math.sin(x*-.8+z*2.3+1.7)*.5+Math.sin(x*4.1-z*3.3)*.35;
   const rib=(L,w,c,lim=.62,y=.064,mt=2)=>{const n=L.length-1,H=hex(c);let s=0;const E=L.map((_,i)=>{const p=L[Math.max(0,i-1)],q=L[Math.min(n,i+1)],l=hyp(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l,(q[0]-p[0])/l]});for(let i=0;i<n;i++){const p=L[i],q=L[i+1],e=E[i],f=E[i+1],a=w(i/n),b=w((i+1)/n),m=Math.max(1,Math.round(Math.max(a,b)/.16));for(let j=0;j<m;j++){const u=j/m*2-1,v=(j+1)/m*2-1,cx=(p[0]+q[0])/2+e[0]*(u+v)/2*a,cz=(p[1]+q[1])/2+e[1]*(u+v)/2*a;if(N2(cx,cz)>lim)continue;const P=(k,d,g)=>[X+k[0]+g[0]*d,Y+y,Z+k[1]+g[1]*d];k.quad(P(p,u*a,e),P(p,v*a,e),P(q,v*b,f),P(q,u*b,f),H.map(z=>z*(1+.10*N2(cx*2,cz*2))),mt)}}};
   const pol=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r],arc=(f,n)=>Array.from({length:n+1},(_,i)=>f(i/n));
   for(let i=0;i<3;i++){const b=i/3*TAU+.4;rib(arc(t=>pol(b+t*3.1,.45+4.1*Math.pow(t,.85)),46),t=>.10+.62*Math.sin(PI*clamp(t*.86+.07)),[0x6d857b,0x8d8064,0x5f6f80][i]);rib(arc(t=>pol(b+.34+t*2.9,.7+3.95*Math.pow(t,.85)),46),()=>.045,0x56534e,.75,.068,0)}
   for(let i=0;i<8;i++){const a=i/8*TAU+PI/4+PI/8,c=i%2?0x6d857b:0x8d8064;// a curl, and the long tail the wind pulls out of it
     const at2=(q,t)=>{const r=9.1+q,w=a+t/r;return pol(w,r)};
     rib(arc(t=>at2(Math.sin(t*5.2+.6)*(1.25-.95*t),-1.4+Math.cos(t*5.2+.6)*(1.25-.95*t)),28),t=>.10+.17*Math.sin(t*PI*.9+.2),c,.7);
     rib(arc(t=>at2(-.95-.25*Math.sin(t*3),-1.0+t*4.4),24),t=>.26*(1-t)+.03,c,.7);rib(arc(t=>at2(-.35-.45*Math.sin(t*2.4),-.2+t*3.0),20),t=>.17*(1-t)+.03,0x5f6f80,.7)}}
  // two stone door posts at the head of the stair, a cloth tied to each
  for(const s of[-1,1]){const a=WAY+s*.21;at(a,15.6,0,()=>{k.box(0,0,0,.7,2.7,.7,STONE,1,o);k.box(0,2.7,0,.95,.2,.95,STONE,1,o);k.lathe(0,2.9,0,[[.3,0],[.36,.16],[.2,.42],[.01,.5]],10,STONE,1,{});k.box(0,1.7,0,.78,.22,.78,PALE,10,o)});const x=X+Math.cos(a)*15.6,z=Z+Math.sin(a)*15.6;G.addOb(x,Y,z,.5,3)}
});
}
