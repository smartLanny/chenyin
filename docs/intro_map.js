// 空冢: the grave an undertaker has to lie in for one night before the dead will let him near them. floors, walls, paintings
'use strict';
{
const T=THREE;
// the voxel grid stops at z 100: carry it on to the far side of the water
{const V=G.VX,nz=Math.round((234-V.z0)/V.s);if(nz>V.nz){if(V.reset)V.reset(nz);else{V.nz=nz;V.d=new Uint8Array(V.nx*V.ny*nz)}}}
const LIME=0xb3a48a,BRK=0x7d7468,STONE=0x8f887a,DARK=0x4a4640,WOOD=0x5d4536,OCH=0x8a6a3a,UMB=0x3b2a22,TOP=0x6d655a;
// everything along one line, from the coffin (south) to the open round at the water (north)
const S=G.TOMB={box:{x:0,y:3,z:222.6},room:[0,3,222,9.6,9.6],hall:[217.2,208.8,2],well:[0,3,203.2,9,11.2],st:[197.6,190.8,2],yard:[0,5.5,185.2,9.6,11.2],seal:{x:0,y:5.5,z:179.6,w:4.2},ramp:[179.6,161.6,2.35],ear:[-9.4,5.5,186.4,6.4,6],way:[0,10,159.08,10,5.04],ring:{x:0,y:10,z:144,r:13},steps:[12.8,31,144],pier:[34,1,144,6,7],
  lamps:[{x:-3.9,y:3,z:218.4},{x:3.9,y:5.5,z:189.8},{x:-4,y:10,z:160.2}],throne:{x:0,z:134.4},slab:{x:0,y:10,z:162.6}};
// Only the solid ends of the two light wells and the foundations under the yard
// and ramp. Leave 10 cm inside the stone, clear of the arches and breakable seal.
// Each row gives z, half opening, half width, bottom, top and optional side-wall end.
{const stone=[
    [197.24,2.46,6.06,1.7,8.8,209.1],
    [192.46,2.46,6.36,4.2,10],
    [191.3,0,5.2,-7,5.4],
    [179.24,2.56,6.36,4.2,10.6],
    [162.1,0,5.4,-2,9.9]
  ],slopes=new Float64Array(stone.length*6);
  let x,y,z,n;
  function hidden(b,i){
    if(b[i+5]>=150)return false; // wholly north of every wall, even in the wind
    // Slopes towards -z. Use the far or near end of the box according to the sign.
    const far=1/(z-b[i+2]),near=1/(z-b[i+5]),l=b[i]-x,r=b[i+3]-x,d=b[i+1]-y,u=b[i+4]-y;
    const L=l*(l<0?near:far),R=r*(r>0?near:far),B=d*(d<0?near:far),T=u*(u>0?near:far);
    for(let j=0;j<n;j+=6)if(L>slopes[j]&&R<slopes[j+1]&&B>slopes[j+2]&&T<slopes[j+3]&&
      (R<slopes[j+4]||L>slopes[j+5]))return true;
    return false
  }
  S.occlusion=c=>{
    if(G.U.uCut.value!==0||G.U.uGrv.value!==1||G.mode!=='game'||G.cine()||G.photo||G.replay||G.paused||G.menuCam)return;
    x=c.position.x;y=c.position.y;z=c.position.z;n=0;
    // Keep the entire jittered near plane in front of the stone, even at wide FOV.
    const p=c.projectionMatrix.elements,near=.5+c.near*Math.hypot(1,(1+Math.abs(p[8]))/p[0],(1+Math.abs(p[9]))/p[5]);
    for(const a of stone){
      const d=z-a[0];if(d<=near)continue;
      let L=(-a[2]-x)/d,R=(a[2]-x)/d;
      // Inside the first well a ray missing the outer edge must cross its side wall.
      if(a[5]&&Math.abs(x)<4.75&&y>a[3]&&y<a[4]){
        const side=Math.max(near,z-a[5]);L=Math.min(L,(-4.75-x)/side);R=Math.max(R,(4.75-x)/side)
      }
      slopes[n++]=L;slopes[n++]=R;
      slopes[n++]=(a[3]-y)/d;slopes[n++]=(a[4]-y)/d;
      slopes[n++]=a[1]?(-a[1]-x)/d:Infinity;slopes[n++]=(a[1]-x)/d
    }
    if(n)return hidden
  }}
// how high the ground stands over the cutting
const top=S.top=z=>z>199?lerp(9.4,8.8,smooth(199,212,z)):z>180?lerp(10.7,9.4,smooth(188,199,z)):lerp(10.95,10.7,smooth(162,180,z));
const ry=S.rampY=z=>lerp(10,5.5,clamp((z-S.ramp[1])/(S.ramp[0]-S.ramp[1])));
G.ext.floors.push(({rect,circ,seg,AREAS})=>{
  AREAS.tomb={n:'空冢',wall:STONE,pave:0x7d7669,c:0,off:1};AREAS.shen={n:'神道',wall:STONE,pave:0x8b8475,c:0,off:1};
  rect('tomb',...S.room);seg('tomb',0,3,S.hall[0],0,3,S.hall[1],S.hall[2]*2);for(const q of[1,-1])rect('tomb',q*2.9,3,213.2,1.9,2.6);
  rect('tomb',...S.well);seg('tomb',0,3,S.st[0],0,5.5,S.st[1],S.st[2]*2);
  rect('tomb',...S.yard);seg('tomb',-4.7,5.5,186.4,-6.3,5.5,186.4,2.4);rect('tomb',...S.ear);
  seg('tomb',0,5.5,S.ramp[0],0,10,S.ramp[1],S.ramp[2]*2);
  for(const[q,z]of[[1,173.6],[-1,168.2]])rect('tomb',q*3.2,ry(z),z,1.9,2.2);
  rect('shen',...S.way);circ('shen',S.ring.x,S.ring.y,S.ring.z,S.ring.r);seg('shen',S.steps[0],10,144,S.steps[1],1,144,4);rect('shen',...S.pier)});
// footprint of everything cut into the hill, used to leave the ground open there
const holes=[[0,222,5.9,5.9],[0,213,3.1,4.6],[0,202.85,5.9,6.25],[0,194.2,3.1,3.6],[0,185.2,5.9,6.6],[-6.4,186.4,1.5,1.7],[-9.6,186.4,4.1,4],[0,170.6,3.4,9.2],[3.4,173.6,1.5,1.7],[-3.4,168.2,1.5,1.7],[0,159.1,5.2,2.9]];
const dist=(x,z)=>{let d=1e9;for(const[a,b,w,h]of holes){const dx=Math.max(0,Math.abs(x-a)-w),dz=Math.max(0,Math.abs(z-b)-h);d=Math.min(d,hyp(dx,dz))}return Math.min(d,Math.max(0,hyp(x,z-144)-13.2))};
const land=S.land=(x,z)=>{const d=dist(x,z),n=(fbm(x*.11+40,z*.11)-.5);const t=z<163?9.55:top(z)-.12;
  let h=t+n*2.2*smooth(1,6,d)-Math.max(0,d-(z<160?1.2:6.5))*(z<160?1.25:.66)-smooth(150,132,z)*3*smooth(0,2,d);
  // the mound heaped over the chamber
  const m=Math.max(Math.abs(x),Math.abs(z-226));h+=clamp((17-m)*.62,0,6.4)*smooth(.6,3.4,d);h-=Math.pow(Math.max(0,z-229.5),1.6)*1.1;
  if(x>12&&Math.abs(z-144)<3.4){const y=lerp(10,1,clamp((x-12.8)/18.2));h=Math.min(h,y-1.1)}
  return Math.max(h,-9)};
// ---------------------------------------------------------------- stone
G.ext.build.push(({k,rubble,candles,tree})=>{const R=RNG(4242),O={vox:false};
  const wall=(x,z,w,d,yb,yt,c=LIME,m=1)=>{if(yt-yb<.2)return;k.box(x,yb,z,w,yt-yb,d,c,m,{topc:TOP,top:3,sub:1.4,j:0})};
  // a course of brick along the lip, half of it gone
  const lip=(x,z,len,ax,y)=>{const n=Math.round(len/.62);for(let i=0;i<n;i++){if(R()<.16)continue;const o=(i+.5)/n*len-len/2,h=.16+.05*R(),t=(R()-.5)*.07;k.at(ax?x+o:x,y,ax?z:z+o,ax?t:PI/2+t,()=>{k.box(0,0,0,.58,h,.46,BRK,1,O);if(R()<.42)k.box((R()-.5)*.1,h,0,.54,.14,.4,0x6f675c,1,O)})}};
  // pillar and beam painted the way a house is, so that he feels at home. ink brown, never red
  const TH=1.3,G0=.36;
  const side=(q,hw,z0,z1,yf,yt,gap)=>{const x=q*(hw+G0+TH/2);const L=gap?[[z0,gap[0]],[gap[1],z1]]:[[z0,z1]];for(const[a,b]of L){const n=Math.max(1,Math.round((a-b)/3));for(let i=0;i<n;i++){const u=lerp(a,b,(i+.5)/n),l=(a-b)/n;wall(x,u,TH,l,yf(u)-1.4,yt(u))}lip(x-q*.36,(a+b)/2,a-b,0,yt((a+b)/2))}};
  const end=(z,hw,x0,x1,yb,yt,s)=>{for(const q of[1,-1]){const a=x0,b=x1;wall(q*(a+b)/2,z+s*(G0+TH/2),b-a,TH,yb-1.4,yt)}};
  const flat=y=>()=>y,T1=top;
  // chamber: four walls that lean in under what is left of the vault
  {const[x,y,z,w,d]=S.room,h=w/2;side(1,h,z+h+1.6,z-h-1.6,flat(y),flat(8.7));side(-1,h,z+h+1.6,z-h-1.6,flat(y),flat(8.7));wall(0,z+h+G0+TH/2,w+.8,TH,y-1.4,8.7);end(z-h,h,2.3,h+.4,y,8.7,-1);
    // corbelled courses, broken off by whoever fell in from above
    // every course is laid in short lengths: face, underside, top, and the ends wherever the next one is missing
    {const keep=(r,x0,z0)=>{const a=Math.atan2(z0,x0);return r<=1.6+5.2*fbm(Math.cos(a)*1.4+7,Math.sin(a)*1.4+3)+(z0>0?1.2:-.8)-.8*hash2(Math.round(x0*3),Math.round(z0*3)+r*7)};
    for(let r=0;r<8;r++){const e0=h+G0+.35-r*.42,e1=e0-.8,yb=8.66+r*.33,yt=yb+.345,n=Math.max(4,Math.round(e0*2/.62));for(let s=0;s<4;s++){const P=(o,e,y)=>s===0?[o,y,z-e]:s===1?[e,y,z+o]:s===2?[-o,y,z+e]:[-e,y,z-o];const on=i=>{if(i<0||i>=n)return true;const o=((i+.5)/n*2-1)*e0,q=P(o,e1,0);return keep(r,q[0],q[2]-z)};
      for(let i=0;i<n;i++){if(!on(i))continue;const u0=(i/n*2-1),u1=((i+1)/n*2-1),a0=u0*e0,a1=u1*e0,b0=clamp(a0,-e1,e1),b1=clamp(a1,-e1,e1),j=(R()-.5)*.07,E=e1+j,c=k.col(r%2?0x8d8271:0x9b8d77,.1),c2=k.col(0x5f564b,.08);if(E<.1)continue;
        if(b1>b0+.01){k.quad(P(b0,E,yb),P(b1,E,yb),P(b1,E,yt),P(b0,E,yt),c,1)}k.quad(P(a0,e0,yb),P(a1,e0,yb),P(b1,E,yb),P(b0,E,yb),c2,1);k.quad(P(b0,E,yt),P(b1,E,yt),P(a1,e0,yt),P(a0,e0,yt),hex(TOP),1);
        if(!on(i+1)&&b1>-e1)k.quad(P(b1,E,yb),P(a1,e0,yb),P(a1,e0,yt),P(b1,E,yt),c,1);if(!on(i-1)&&b0<e1)k.quad(P(a0,e0,yb),P(b0,E,yb),P(b0,E,yt),P(a0,e0,yt),c,1);
        if(r<4){const q=P((a0+a1)/2,(e0+E)/2,0);k.vbox(q[0],yb,q[2],.8,.35,.8)}}}}}
    // the low platform and the coffin on it
    k.box(0,y,222.6,3.0,.34,4.0,STONE,0,{topc:0x7a7264,vox:false});k.box(0,y+.02,222.6,3.24,.12,4.24,0x6f685c,0,O);
    for(let i=0;i<5;i++)for(const q of[1,-1])k.box(q*1.52,y+.1,221+i*.8,.06,.17,.44,0x5a5348,0,O)}
  // A little trail of ash-pale offerings leads through the first arch.
  {const dice=RNG(547),base=hex(0xb7a278);
    for(let i=0;i<44;i++){
      const u=dice()*2-1,v=dice(),x=i<18?u*2.62:i<34?u*1.65:(i&1?1:-1)*(1.95+v);
      const z=i<18?217.4+v*2.92:i<34?211+v*6.4:220.7+u*2.23;
      const a=TAU*dice(),s=.071+dice()*.046,t=.92+dice()*.26;
      k.offering('tomb-notes',x,3.021+dice()*.007,z,Math.cos(a)*s,Math.sin(a)*s,base.map(q=>q*t))
    }}
  // passage under a brick vault
  {const[a,b,hw]=S.hall;for(const q of[1,-1]){side(q,hw,a-1.4,b+1.4,flat(3),flat(6.0),[214.6,211.8]);
      // Close the gap between the light-well arch and the side walls.
      k.face([q*(hw+G0),1.6,b+(q>0?.55:1.4)],[0,0,q*.85],[0,4.4,0],hex(LIME),1,{sub:1.4});
      // niche
      wall(q*(3.85+G0+.45),213.2,.9,3.9,1.6,6.4);wall(q*3.3,214.6+.45,2.6,.5,1.6,6.4);wall(q*3.3,211.8-.45,2.6,.5,1.6,6.4);k.box(q*3.6,5.2,213.2,2.8,1.1,3.6,BRK,1)}
    const n=14,rr=hw+G0;for(let i=0;i<n;i++){const z=lerp(a-.2,b+.2,(i+.5)/n),l=(a-b)/n;const nb=9;for(let j=0;j<nb;j++){const t=PI*(j+.5)/nb,cx=-Math.cos(t)*(rr+.26),cy=5.9+Math.sin(t)*(rr+.26)*.86;k.m;const P0=[-Math.cos(PI*j/nb)*rr,5.9+Math.sin(PI*j/nb)*rr*.86],P1=[-Math.cos(PI*(j+1)/nb)*rr,5.9+Math.sin(PI*(j+1)/nb)*rr*.86];const c=k.col(i%2?0x9a8d78:0x877b69,.1);k.quad([P1[0],P1[1],z-l/2],[P0[0],P0[1],z-l/2],[P0[0],P0[1],z+l/2],[P1[0],P1[1],z+l/2],c,1);k.vbox(cx,cy-.1,z,.9,.6,l)}}
    // the two brick mouths of it
    for(const[z,s]of[[a-.1,1],[b+.1,-1]])k.arch(0,3,z,4.3,2.7,10.6,s>0?5.8:6.4,.9,LIME,1,{pt:-.12,seg:12,tc:0x9c8f79});
    k.box(0,7.8,(a+b)/2,7,.9,a-b-1,TOP,3,{topc:TOP})}
  // first light well
  {const[x,y,z,w,d]=S.well,h=w/2,e=d/2;for(const q of[1,-1])side(q,h,z+e+.4,z-e-.4,flat(y),T1);end(z-e,h,2.36,h+G0+TH,y,T1(z-e),-1);
    // what came down with the rain
    k.box(0,y-.02,z,2.6,.08,2.6,0x5f594f,0,O);for(let i=0;i<4;i++){const a=i*PI/2;k.at(0,y,z,a,()=>k.box(0,0,1.36,2.86,.2,.2,STONE,0,O))}k.quad([-1.2,y+.075,z+1.2],[1.2,y+.075,z+1.2],[1.2,y+.075,z-1.2],[-1.2,y+.075,z-1.2],hex(0x20282b),6);rubble(-3.4,y,z+4.2,9,1.1,LIME);rubble(3.6,y,z-3.9,6,.9,BRK)}
  // steps up, open to the sky, with one gate block over them
  {const[a,b,hw]=S.st;for(const q of[1,-1])side(q,hw,a-.9,b+.9,u=>lerp(5.5,3,(u-b)/(a-b)),T1);k.arch(0,3.4,194.4,4.5,3.5,8.6,6.6,2.1,LIME,1,{pt:-.1,seg:12,tc:0x9c8f79})}
  // second well, the sealed way out, and a side room somebody dug by hand
  {const[x,y,z,w,d]=S.yard,h=w/2,e=d/2;side(1,h,z+e+.4,z-e-.4,flat(y),T1);side(-1,h,z+e+.4,z-e-.4,flat(y),T1,[187.9,184.9]);end(z+e,h,2.36,h+G0+TH,y,T1(z+e),1);end(z-e,h,2.46,h+G0+TH,y,T1(z-e),-1);
    k.at(-5.7,0,186.4,PI/2,()=>k.arch(0,y,0,2.7,2.5,3.1,4.4,1.5,LIME,1,{pt:0,seg:8,tc:0x9c8f79}));wall(-5.8,186.4,1.3,3.1,9.8,T1(186));
    const[a,b,c,ew,ed]=S.ear,ex=ew/2,ez=ed/2;wall(a-ex-G0-.6,c,1.2,ed+2,b-1.4,9.9);for(const q of[1,-1])wall(a,c+q*(ez+G0+.6),ew+.9,1.2,b-1.4,9.9);for(const q of[1,-1])wall(-6.55,c+q*2.5,.5,2.6,b-1.4,9.9);lip(a,c+ez+G0+.3,ew,1,9.9);lip(a,c-ez-G0-.3,ew,1,9.9);
    // beams of the roof that fell in
    k.at(a-.6,b,c-1.2,.5,()=>{k.tube([[-3.1,3.9,0],[0,2.3,.2],[2.6,.15,.3]],.13,6,WOOD,4)});k.at(a,b,c+2.2,-.2,()=>k.tube([[-3.2,.12,0],[2.2,.12,.2]],.12,6,WOOD,4));rubble(a-2,b,c-2.2,10,.9,LIME)}
  // the long slope. the deeper in, the taller the walls
  {const[a,b,hw]=S.ramp;side(1,hw,a,b,ry,u=>Math.max(ry(u)+.95,T1(u)),[174.85,172.35]);side(-1,hw,a,b,ry,u=>Math.max(ry(u)+.95,T1(u)),[169.45,166.95]);for(const[q,z]of[[1,173.6],[-1,168.2]]){const y=ry(z),t=Math.max(y+1.2,T1(z));wall(q*(4.15+G0+.5),z,1,3.4,y-1.4,t);for(const s of[1,-1])wall(q*3.55,z+s*(1.1+G0),2.3,.5,y-1.6,t)}}
  // ---------- the hill
  {const st=1.5,x0=-45,z0=115,nx=60,nz=80,H=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)H.push(land(x0+i*st,z0+j*st));const c=hex(0x6a6560),c2=hex(0x5b6157),at=(i,j)=>H[j*(nx+1)+i];k.sub=9;
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+i*st,z=z0+j*st,mx=x+st/2,mz=z+st/2;const h=[at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)];if(Math.max(...h)<-5)continue;const q=.93+.14*hash2(i,j+90),cc=(h[0]>8?c:c2).map(v=>v*q);
      // beside a cut the cell is broken into sixteen, so the turf runs right up to the brick
      const D0=dist(mx,mz),nn=D0<1.3?4:1,sz=st/nn;for(let b=0;b<nn;b++)for(let a=0;a<nn;a++){const u0=a/nn,v0=b/nn,u1=(a+1)/nn,v1=(b+1)/nn;if(nn>1&&dist(x+(a+.5)*sz,z+(b+.5)*sz)<.02)continue;const f=(u,v)=>lerp(lerp(h[0],h[1],u),lerp(h[3],h[2],u),v);
      // two triangles' worth of normal keeps the slopes from looking like tiles
      const nr=(a,b)=>{const e=.9,l=[land(a-e,b)-land(a+e,b),2*e,land(a,b-e)-land(a,b+e)],m=hyp(...l);return l.map(v=>v/m)};const B=k.buf(mx,mz),s=B.n;[[u0,v1],[u1,v1],[u1,v0],[u0,v0]].forEach(([u,v])=>{const X=x+u*st,Z=z+v*st;B.v(X,f(u,v),Z,...nr(X,Z),...cc,3,0)});B.ix.push(s,s+1,s+2,s,s+2,s+3)}if(D0<.05)continue;const m=Math.min(...h);if(m>-5)k.vbox(mx,Math.max(-14,m-3),mz,st,3,st)}k.sub=1.7}
  // cliff under the round place
  k.lathe(0,-8,144,[[18.7,0],[17.3,4],[15.7,9],[14.6,13],[14.1,16.2],[13.6,17]],52,0x6d6660,3,{cap:false,vox:true,j:0});
  G.TOMB.dress&&G.TOMB.dress(k,R,{rubble,wall,lip,candles,tree});S.kl=k.lamps.filter(l=>l.z>122)});
// ---------------------------------------------------------------- what was put in with him
S.dress=(k,R,{rubble,candles,tree})=>{const O={vox:false},Y=S.rampY,CLAY=0x9c8468,BRZ=0x4f6a5c;
  // a stone or clay attendant with its sleeves folded. nobody ever cut the face. q: how tall
  const man=(x,y,z,yaw,q=2.4,c=STONE,o={})=>k.at(x,y,z,yaw,()=>{const s=q/2.4,m=o.m??3,L=p=>p.map(([a,b])=>[a*s,b*s]),n=q>1?14:8;k.sub=q>1?.5:.3;
    if(q>1){k.box(0,-.5,0,1.15,.68,1.0,0x6f685c,3,O)}const b=q>1?.18:0;
    k.lathe(0,b,0,L([[.44,0],[.45,.1],[.36,.7],[.31,1.16],[.35,1.5],[.31,1.74],[.13,1.85],[.115,1.93]]),n,c,m,{cap:!!o.off});
    if(!o.off){k.lathe(0,b+1.9*s,.01*s,L([[.07,0],[.155,.07],[.165,.2],[.14,.33],[.05,.4]]),n,c,m,{});k.box(0,b+2.2*s,-.03*s,.30*s,.17*s,.26*s,c,m,O);k.box(0,b+2.34*s,-.08*s,.22*s,.12*s,.12*s,c,m,O)}
    for(const e of[1,-1]){k.tube([[e*.32*s,b+1.62*s,0],[e*.43*s,b+1.3*s,.1*s],[e*.24*s,b+1.16*s,.34*s],[e*.02*s,b+1.2*s,.42*s]],.13*s,q>1?9:5,c,m,{rf:t=>.85+.5*t});if(q>1)k.tube([[e*.16*s,b+1.16*s,.36*s],[e*.19*s,b+.8*s,.4*s],[e*.17*s,b+.46*s,.37*s]],.12*s,7,c,m,{rf:t=>1-.55*t})}
    if(q>1){k.box(0,b+1.14*s,.5*s,.13*s,.62*s,.05*s,c,m,O);k.vbox(0,0,0,.9,q,.9)}k.sub=1.7});
  // bronze stem, three dishes, wicks in the top one
  const stand=(x,y,z,h=1.25)=>{k.lathe(x,y,z,[[.26,0],[.27,.04],[.12,.1],[.05,.2],[.04,h*.45],[.075,h*.48],[.04,h*.52],[.035,h-.06],[.09,h-.03]],10,BRZ,6,{});k.lathe(x,y+h-.04,z,[[.05,0],[.24,.05],[.28,.12],[.25,.1],[.05,.07]],12,BRZ,6,{cap:false});for(let i=0;i<3;i++){const a=i*TAU/3+x,X=x+Math.cos(a)*.3,Z=z+Math.sin(a)*.3;k.tube([[x,y+h*.5,z],[x+Math.cos(a)*.2,y+h*.5,z+Math.sin(a)*.2],[X,y+h*.62,Z]],.018,5,BRZ,6,O);k.lathe(X,y+h*.62,Z,[[.03,0],[.1,.04],[.115,.07]],8,BRZ,6,{});k.lathe(X,y+h*.62+.05,Z,[[.02,0],[.032,.05],[.002,.15]],6,0xe08a38,8,{cap:false,j:0})}candles(x,y+h+.02,z,4,.16);G.addOb(x,y,z,.3)};
  const jar=(x,y,z,s=1,c=CLAY)=>k.jar(x,y,z,s*.29,c);
  const bolt=(x,y,z,a,n)=>k.at(x,y,z,a,()=>{for(let i=0;i<n;i++)k.box((R()-.5)*.05,i*.15,(R()-.5)*.04,.34,.14,.86,[0x6d7a72,0x8a7a58,0x5d5a66][(i+n)%3],7,O)});
  const table=(x,y,z,a,w=1.5)=>k.at(x,y,z,a,()=>{k.box(0,.36,0,w,.07,.62,0x4a3429,4,O);for(const s of[1,-1])for(const e of[1,-1])k.box(s*(w/2-.1),0,e*.22,.07,.37,.07,0x3d2c26,4,O);for(let i=0;i<4;i++)k.lathe((i-1.5)*w*.21,.43,(R()-.5)*.2,[[.05,0],[.04,.03],[.1,.08],[.115,.12],[.09,.08],[.01,.05]],10,i%2?0xa9a088:BRZ,i%2?13:6,{cap:false});G.addOb(...k.P(-w*.25,0,0),.4);G.addOb(...k.P(w*.25,0,0),.4)});
  // his room: what they thought he would want
  stand(-4.1,3,225.4);stand(4.1,3,225.3);table(4.15,3,223,PI/2);jar(-4.3,3,223.7);jar(-4.35,3,223.05,.8,0x7f6f5c);jar(-3.95,3,223.35,.62);bolt(4.15,3,219.3,.08,4);bolt(4.2,3,220.3,-.12,2);jar(4.3,3,218.3,.9);
  k.at(-4.2,3,220.2,1.3,()=>{jar(0,0,0,.95)});
  // the niches in the passage: clay attendants in rows, all looking at whoever goes by. one has turned round
  for(const q of[1,-1]){let n=0;for(let i=0;i<2;i++){k.box(q*(3.45-.42*i),3,213.2,.4,.52-.26*i,2.3,BRK,1,O);for(let j=0;j<5;j++){n++;if(q>0&&n===8||R()<.1)continue;man(q*(3.45-.42*i),3.52-.26*i,212.35+j*.43,(q>0?-PI/2:PI/2)+(q<0&&n===4?2.7:(R()-.5)*.18),.64,[0xa08a70,0x8f7a62,0xa79880][n%3],{m:11,off:q<0&&n===9})}}}
  candles(-2.35,3,214.1,3,.16);candles(2.35,3,212.3,3,.16);
  // where they wait
  stand(-4.1,3,207.9,1.35);stand(4.1,3,198.4,1.35);candles(-4,3,203.4,6,.35);candles(4.1,3,204.2,6,.35);jar(3.95,3,207.8,1.1);jar(4.3,3,207.2,.7);bolt(-4.1,3,199.4,.1,3);
  stand(4.1,5.5,190.2,1.4);stand(-4.1,5.5,180.7,1.4);candles(4.2,5.5,184.3,7,.4);jar(4.2,5.5,180.7,1.05);jar(3.7,5.5,180.4,.7);candles(-11.9,5.5,184.2,5,.34);
  // two in the walls of the slope, and the row above it that looks down
  candles(3.5,Y(173.6)+.1,173.6,8,.4);candles(-3.5,Y(168.2)+.1,168.2,8,.4);candles(-2.05,Y(178.6),178.6,5,.2);candles(2.05,Y(178),178,5,.2);candles(-2.05,Y(174.4),174.4,4,.18);candles(2.05,Y(167.4),167.4,4,.18);
  for(const[q,z,h,o]of[[1,177.6,2.5],[-1,177.2,2.45],[-1,172.6,2.5],[1,169.4,2.55,1],[-1,164.6,2.5],[1,164.9,2.5]])man(q*5.15,S.land(q*5.15,z)+.02,z,-q*PI/2,h,0x968d7c,{off:o});
  // and the last pair, on the road itself
  man(-4.1,10,157.4,PI/2-.5,2.6,0x968d7c);man(4.1,10,157.4,-PI/2+.5,2.6,0x968d7c);for(const q of[1,-1])G.addOb(q*4.1,10,157.4,.6);candles(-3.3,10,157.9,4,.25);
  k.at(7.2,S.land(7.2,161)+.25,161,.7,()=>{k.lathe(0,0,0,[[.16,0],[.17,.2],[.14,.33],[.05,.4]],12,0x968d7c,3,{})});
  // the round itself: two rings let into the paving and the twenty-eight lodges marked between them, so that he can tell where he stands
  {const F=(r0,r1,a0,a1,c)=>{const p=(r,a)=>[Math.sin(a)*r,10.022,144+Math.cos(a)*r];k.quad(p(r0,a0),p(r1,a0),p(r1,a1),p(r0,a1),hex(c),0)},n=84;k.sub=9;for(const[a,b]of[[4.1,4.45],[9.6,10.1]])for(let i=0;i<n;i++)if(hash2(i,a*10|0)>.07)F(a,b,i/n*TAU,(i+.94)/n*TAU,i%3?0x4d483f:0x585247);
   for(let i=0;i<28;i++){const a=i/28*TAU,w=i%7?.012:.03,q=i%7?.8:0;F(q?8.3:4.6,9.5,a-w*(q?1:1.6),a+w*(q?1:1.6),0x4d483f)}for(let i=0;i<24;i++)F(.62,.86,i/24*TAU,(i+.9)/24*TAU,0x4d483f);k.sub=1.7}
  // tall stones round the lip on the side that looks at nothing but water
  for(const[a,h]of[[.62,2.9],[2.5,3.1],[-.62,2.8],[-1.12,3.3],[-1.62,1.5],[-2.1,3.2],[-2.6,3]]){const x=Math.sin(a)*13.45,z=144+Math.cos(a)*13.45;k.at(x,9.9,z,a,()=>{k.box(0,0,0,.72,.5,.72,0x857d6d,3,{});k.lathe(0,.5,0,[[.27,0],[.24,.12],[.23,h-.7],[.34,h-.5],[.34,h-.38],[.2,h-.3]],8,0x968d7c,3,{});if(h>2){k.lathe(0,h+.2,0,[[.16,0],[.27,.12],[.29,.28],[.2,.46],[.05,.58]],10,0x857d6d,3,{});k.lathe(0,1.5,0,[[.25,0],[.3,.06],[.25,.12]],8,0x857d6d,3,{cap:false})}else k.box(.05,h+.0,.02,.36,.22,.3,0x857d6d,3,{});k.vbox(0,0,0,.7,h,.7)})}
  // a lamp at the landing. somebody keeps it, though nobody lands here
  k.at(31.6,1,146.4,0,()=>stand(0,0,0,1.5));stand(36.3,1,141.5,1.5);
  const R2=RNG(77);tree(-9.5,S.land(-9.5,163)-.1,163,6.8,R2);tree(12.5,S.land(12.5,172)-.1,172,5.6,R2);tree(-13,S.land(-13,181)-.1,181,6,R2);tree(9.6,S.land(9.6,191)-.1,191,5,R2)};
}
