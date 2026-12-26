// 悬关: a gorge where nobody is put into the ground. the boxes hang on the cliff, the road hangs beside them, and one pair of coffins on a chain goes up and down between
// painted the way the old blue-and-green landscapes are: ochre at the foot, malachite on the shoulders, azurite where it is highest
'use strict';
{
const OAK=0x5e4636,OLD=0x4a3629,DARK=0x33251f,PLANK=0x7c6350,INK=0x231d1f,ROCK=0x8d7a63,ROCK2=0x6f6a66,GREEN=0x62a07c,GREEN2=0x4a8a76,BLUE=0x4a86b0,TILE=0x3c4a5a,TILE2=0x4a5a50,STONE=0x8b8172,PALE=0xcfc7b4,GLOW=0xffa24a,PANE=0xb8712f,IRON=0x353a44,IRON2=0x4b515c,LAC=0x46332b,LAC2=0x2c2022,BRASS=0xa07c40;
G.CITIES=G.CITIES||{};
// ---- hooks written for 阕城 are not asked while another city stands
{const h=G.hook;G.hook=(n,f,c='que')=>h(n,c==='*'?f:(...a)=>G.city===c?f(...a):undefined)}
// the boat, the cable and the well are asked first, before the older boat at the same landing
G.hook('look',(...a)=>G.XPLAY&&G.XPLAY.road(...a),'*');
// the well: where the coffin stops, and what stands beside it at each stop
const WELL=G.WELL={x:-1.15,x2:1.15,z:22,Y:[0,11,28],off:[[-1.15,24.9,PI],[-1.15,19.2,PI],[-1.15,19.2,PI]]};
const ARENA=G.WD={x:0,y:33,z:-48,r:14.5,hole:[0,38.4,-67.6]};
// four boxes on four pillars; the fifth stands empty
const PIL=ARENA.pil=[[-1,.32],[-.72,-.72],[.72,-.72],[1,.32]].map(([a,b])=>{const l=hyp(a,b),r=12.5;return{x:a/l*r,z:-48+b/l*r}});
const C=G.CITIES.xuan={n:'悬关',
 areas:{ferry:{n:'归渡',wall:0x77786f,pave:0x7d7b70,c:0},stilt:{fl:12,n:'吊脚寨',wall:0x5f4a3c,pave:0x7a6552,c:0,st:'wood'},shoal:{fl:12,n:'沉棺滩',wall:0x5b6a64,pave:0x6a7266,c:0,st:'wood'},niche:{n:'崖龛',wall:0x7f7462,pave:0x7d7363,c:1},
  well:{fl:12,n:'棺井',wall:0x6b5747,pave:0x7d6a59,c:1,st:'wood'},plank:{fl:12,n:'悬棺壁',wall:0x6b5747,pave:0x7f6a57,c:1,st:'wood'},inn:{fl:12,n:'歇脚亭',wall:0x5f4a3c,pave:0x7f6b58,c:1,st:'wood'},gate:{n:'关城',wall:0x857b6d,pave:0x868070,c:2},hall:{n:'五丁坪',wall:0x857a6a,pave:0x8b8676,c:3},look:{n:'望阕台',wall:0x7a766c,pave:0x807b6f,c:2}},
 floors({rect,circ,seg}){const n={nd:1};
  // the landing, and a stage for the boat
  circ('ferry',0,0,41,8.5);rect('ferry',0,0,28.2,6.6,11.4);seg('ferry',0,0,49.3,0,0,56,3,n);rect('ferry',0,0,57.6,5.4,4.2,n);
  // west: through the houses on legs. east: over the shoal where the boxes came down
  seg('stilt',-7.74,0,37.81,-16.4,3,34.24,3);rect('stilt',-22,3,32,12,9);seg('stilt',-22,3,27.5,-22,8,20.5,3);rect('stilt',-22,8,16.5,9,8);seg('stilt',-17.6,8,16,-3.9,11,15.2,2.6,n);
  seg('shoal',8.2,0,39.4,18.1,-.6,37.6,3,n);rect('shoal',24,-.6,36,12,10);seg('niche',24,-.6,31.1,24,4,22.4,3);rect('niche',24,4,18,9,9);seg('niche',19.6,4,17.2,3.9,11,15.8,2.6,n);
  rect('well',0,11,15.4,8,10.2);
  // the hanging road, back and forth across the face
  seg('plank',3.9,11,11.7,20.1,16,8.1,2.6,n);rect('plank',23,16,7,6,5.4,n);seg('plank',20.1,16,5.2,11.9,20,2.1,2.6,n);rect('plank',9,20,1,6,5.4,n);seg('plank',6.1,20,1,-14.1,24,-1.2,2.6,n);
  rect('inn',-18,24,-2,8,7);seg('inn',-16.2,24,-5.4,-5.9,28,-8.2,2.8,n);
  rect('well',0,28,19,6.4,3.4,n);rect('gate',0,28,-8,12,8);seg('gate',0,28,17.4,0,28,-4.1,3.4,n);
  seg('gate',0,28,-11.9,0,30,-17.1,6.4);rect('gate',0,30,-22.4,18,10.6);seg('hall',0,30,-27.6,0,33,-33.86,6.4);circ('hall',ARENA.x,ARENA.y,ARENA.z,ARENA.r);
  seg('look',-8.9,30,-23,-19.1,30,-24.4,2.8,n);rect('look',-23,30,-25,8,7.4);seg('look',-27,30,-25,-36.4,30,-25,1.2,n)},
 HUB:G.HUB,
 bells:[{id:'gd',n:'归渡',x:-4.6,y:0,z:42.6,yaw:.9}],
 winds:[{b:'ding',x:0,y:33,z:-34.1,a:0,w:6.6,go:1}],
 doors:[{id:'xz',x:-22,y:8,z:21.3,w:3.6,a:0,s:-1,say:'寨门开了，下面就是归渡'}],
 // this city has no basket of its own, so the basket sleeps under the river
 basket:{x0:0,y0:-60,z0:10,x1:0,y1:-60,z1:12},bossSpots:{},
 terr({samp}){
  const wob=(x,z)=>(fbm(x*.07+3,z*.07+1)-.5);
  const env=(x,z)=>{let e=6+(19-z+wob(x,z)*16)*1.18;e+=Math.max(0,Math.abs(x)-30)*.5;const s=5.4,t=e/s,i=Math.floor(t),u=t-i;e=s*(i+smooth(.18,.62,u)*.86+u*.14);return clamp(e,-15,43+wob(x*2.6,z*2.6)*26+Math.max(0,Math.abs(x)-24)*.3)};
  return(x,z)=>{let h=env(x,z);for(const s of samp){const dx=x-s[0],dz=z-s[2],d=Math.sqrt(dx*dx+dz*dz);if(d>34)continue;const f=s[3],hang=f.nd&&f.area!=='ferry',far=f.area==='hall'&&f.t==='c'?4.5:0,up=dz<-.2?5.4:dz<1.2&&d>1?1.1:.10,dr=hang?(f.area==='plank'||f.area==='inn'?4.6:3.4):1;const c=s[1]-dr+Math.max(0,d-(hang?1.0:1.2)-(dz<0?far:0))*up;if(c<h)h=c}
   if(z<-52&&h>41)h=41+(h-41)*.12;{const w=smooth(17,9,Math.abs(z+22+(x+27)*-.03))*smooth(-26.5,-30,x);if(w>0){const g=26-(-27.5-x)*5.2+wob(x*2,z*2)*5;if(h>g)h=lerp(h,g,w)}}return Math.max(-15,h)}},
 build:build};
// ------------------------------------------------------------------------------------------------ the shapes this city is made of
function build({k,R,F,AREAS,terr}){
  const o={vox:false},hx=c=>typeof c==='number'?hex(c):c;
  // ---- rock
  {const st=1.5,x0=-60,z0=-92,nx=80,nz=112,H=new Float32Array((nx+1)*(nz+1)),J=(i,j)=>{const e=hash2(i*3+1,j*5+2)-.5;return e*.55};
   const at=(i,j)=>[x0+i*st+(i&&i<nx?J(i,j):0),H[j*(nx+1)+i],z0+j*st+(j&&j<nz?J(j,i):0)];
   for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+i*st+(i&&i<nx?J(i,j):0),z=z0+j*st+(j&&j<nz?J(j,i):0);H[j*(nx+1)+i]=terr(x,z)}
   const ro=hex(ROCK),r2=hex(ROCK2),gr=hex(GREEN),g2=hex(GREEN2),bl=hex(BLUE);k.sub=99;
   const tint=(y,ny,x,z)=>{const top=smooth(.52,.78,ny),hi=smooth(20,46,y+wn(x,z)*10),dn=smooth(4,-6,y),band=.98+.15*Math.sin(y*1.15+wn(x*2,z)*4)+.09*Math.sin(y*3.1+wn(x,z*2)*3);const rk=ro.map((v,i)=>lerp(v,r2[i],clamp(hi*.8+dn*.6))*band),gn=gr.map((v,i)=>lerp(lerp(v,g2[i],clamp(.5+wn(x*3,z*3)*1.6)),bl[i],hi));return rk.map((v,i)=>lerp(v,gn[i],top))},wn=(x,z)=>fbm(x*.11+9,z*.11+4)-.5;
   // near the road the steep faces are cut into upright folds, the way a brush would lay them: ridges the rain left, and the dark between them
   const h0=(i,j)=>H[clamp(j,0,nz)*(nx+1)+clamp(i,0,nx)],steep=(i,j)=>{const q=[h0(i,j),h0(i+1,j),h0(i,j+1),h0(i+1,j+1)];return Math.max(...q)-Math.min(...q)>1.5&&Math.max(...q)>-2},near=(x,y,z)=>{for(const f of F){const t=f.t==='s'?clamp(((x-f.x0)*(f.x1-f.x0)+(z-f.z0)*(f.z1-f.z0))/((f.x1-f.x0)**2+(f.z1-f.z0)**2)):0,px=f.t==='s'?lerp(f.x0,f.x1,t):clamp(x,f.x-(f.hw||f.r),f.x+(f.hw||f.r)),pz=f.t==='s'?lerp(f.z0,f.z1,t):clamp(z,f.z-(f.hd||f.r),f.z+(f.hd||f.r)),py=f.t==='s'?lerp(f.y0,f.y1,t):f.y;if(hyp(x-px,z-pz)<8.5&&Math.abs(y-py)<13)return true}return false};
   const FN=new Int8Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)FN[j*nx+i]=steep(i,j)&&near(x0+(i+.5)*st,(h0(i,j)+h0(i+1,j+1))/2,z0+(j+.5)*st)?1:0;
   const fine=(i,j)=>i>=0&&j>=0&&i<nx&&j<nz&&FN[j*nx+i],ed=(i,j)=>{if(!(fine(i,j)&&fine(i-1,j)&&fine(i,j-1)&&fine(i-1,j-1)))return[0,0];const gx=h0(i-1,j)-h0(i+1,j),gz=h0(i,j-1)-h0(i,j+1),l=hyp(gx,gz)||1;return[gx/l,gz/l]},fold=(x,y,z)=>{const s=x+z*.7+Math.sin(y*.5+x*.2)*.35+wn(x*3,z*3)*2.2;return-.62*Math.pow(Math.abs(Math.sin(s*1.25)),.8)+.16+.12*Math.sin(y*1.7+s*2)};
   for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=at(i,j+1),b=at(i+1,j+1),c=at(i+1,j),d=at(i,j),mx=Math.max(a[1],b[1],c[1],d[1]),mn=Math.min(a[1],b[1],c[1],d[1]);if(mx<-6)continue;
     const u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],v=[d[0]-b[0],d[1]-b[1],d[2]-b[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hyp(...n)||1,ny=Math.abs(n[1]/l),q=.98+.04*hash2(i,j),y=(mx+mn)/2;
     const cc=tint(y,ny,(a[0]+c[0])/2,(a[2]+c[2])/2).map(v=>v*q);if(!fine(i,j))k.quad(a,b,c,d,cc,3);else{const V=[a,b,c,d],E=[ed(i,j+1),ed(i+1,j+1),ed(i+1,j),ed(i,j)],mz=(p,u,v,q)=>lerp(lerp(p[0][q],p[1][q],u),lerp(p[3][q],p[2][q],u),v),nu=3,nv=mx-mn>3.4?3:2,G0=[];
      for(let e=0;e<=nv;e++){const L=[];for(let g=0;g<=nu;g++){const u=g/nu,v=e/nv,x=mz(V,u,v,0),y=mz(V,u,v,1),z=mz(V,u,v,2),f=fold(x,y,z),ex=mz(E,u,v,0),ez=mz(E,u,v,1);L.push([x+ex*f,y,z+ez*f,f*hyp(ex,ez)])}G0.push(L)}
      for(let e=0;e<nv;e++)for(let g=0;g<nu;g++){const A=G0[e][g],B=G0[e][g+1],C=G0[e+1][g+1],D=G0[e+1][g],m=(A[3]+B[3]+C[3]+D[3])/4;k.quad(A,B,C,D,cc.map(v=>v*clamp(1.07+m*.95,.5,1.14)),3)}}
     const lo=Math.max(-14,mn-3),hh=mn-.5-lo;if(hh>.2)k.vbox((a[0]+c[0])/2,lo,(a[2]+c[2])/2,st,hh,st)}
   k.sub=1.7}
  // a skin over level rings, wound so that its outside is the side one sees
  const skin=(S,...a)=>k.loft(S.map(v=>{const w=[...v];w[8]=-w[8];return w}),...a);
  // a single peak standing in the river: narrow at the waist, round in the crown, green where rain can lie
  const peak=(x,y,z,h,r,sd,seg=11,cap=1,mat=3,cs=[ROCK,GREEN2,BLUE])=>{const q=RNG(sd*97+5),n=9,S=[];const lx=(q()-.5)*r*.7,lz=(q()-.5)*r*.7,wa=.78+q()*.2;for(let i=0;i<=n;i++){const t=1-Math.pow(1-i/n,1.7),pr=(t<.18?1.12-.9*t:lerp(.96,wa,smooth(.18,.45,t)))*(t>.62?Math.sqrt(Math.max(.015,1-((t-.62)/.38)**2.3)):1),jx=(q()-.5)*r*.16,jz=(q()-.5)*r*.16,rr=r*pr;S.push([x+lx*t*t+jx,y+h*t,z+lz*t*t+jz,rr*(1+(q()-.5)*.16),0,0,0,0,rr*(1+(q()-.5)*.16)])}
    const s0=k.sub;k.sub=40;const mix=(a,b,t)=>hex(a).map((v,i)=>lerp(v,hex(b)[i],t));skin(S,seg,cs[0],mat,{flat:1,j:.05,fold:.24,fk:3+(sd%3),cf:(t,u)=>.74+.36*t+.12*Math.sin(u*TAU*3+sd+t*9)});
    if(cap){const T=S.slice(6).map((s,i)=>[s[0],s[1]+.12+.05*i,s[2],s[3]*1.05+.12,0,0,0,0,s[8]*1.05+.12]);skin(T,seg,mix(cs[1],cs[2],clamp(h/60+.1+q()*.3)),mat,{flat:1,j:.05,jag:h*.05,fold:.24,fk:3+(sd%3),cf:t=>.86+.3*t})}k.sub=s0;return[x+lx,y+h,z+lz]};
  // a pine that learnt to grow sideways
  const pine=(x,y,z,s,a,sd=1)=>{const q=RNG(sd*31+7),dx=Math.cos(a),dz=Math.sin(a),P=[[0,-.4,0],[.35,.7,.02],[.5,1.7,.1],[1.1,2.5,.02],[1.9,3.0,-.12]].map(p=>[x+(p[0]*dx-p[2]*dz)*s,y+p[1]*s,z+(p[0]*dz+p[2]*dx)*s]);k.tube(P,.15*s,5,0x5a4a42,11,{rf:t=>1.15-.75*t});
    const pad=(c,r,g)=>{const S=[],n=2;for(let i=0;i<=n;i++){const t=i/n,rr=r*[1,.74,.1][i];S.push([c[0]+(q()-.5)*.1,c[1]+r*.34*t-.04*r,c[2]+(q()-.5)*.1,rr,0,0,0,0,rr*.82])}skin(S,7,[0x3a5f50,0x466c4f,0x355a5c][Math.abs(g)%3],10,{flat:1,cap:1,jag:r*.16,fold:.3,fk:4,cf:t=>.7+.5*t,sway:t=>.12+.1*t})};
    const e=P[4],m=P[3],l=P[2];pad([e[0]+.3*dx*s,e[1],e[2]+.3*dz*s],.95*s,sd);pad([m[0]-.5*dz*s,m[1]+.25*s,m[2]+.5*dx*s],.8*s,sd+1);pad([l[0]-.75*dx*s,l[1]+.65*s,l[2]-.75*dz*s],.72*s,sd+2);k.tube([l,[l[0]-.75*dx*s,l[1]+.62*s,l[2]-.75*dz*s]],.06*s,5,0x5a4a42,11);pad([m[0]+.65*dz*s,m[1]-.28*s,m[2]-.65*dx*s],.62*s,sd+1)};
  // ---- roofs: four slopes that ease outward, and corners that lift off
  const hip=(x,y,z,w,d,{rise=1.8,out=.95,lift=.75,ridge=.42,c=TILE,ry=0,vox=1}={})=>k.at(x,y,z,ry,()=>{const W=w/2+out,D=d/2+out,al=w>=d,rx=al?w*ridge:.05,rz=al?.05:d*ridge,cc=k.col(c,.05),un=cc.map(v=>v*.42),s0=k.sub;k.sub=3;
    // u along the side, v from ridge to eave
    const pt=(side,u,v)=>{const ex=side<2?u*W:(side===2?1:-1)*W,ez=side<2?(side===0?1:-1)*D:u*D,tx=clamp(ex,-rx,rx)*(side<2?1:1),tz=clamp(ez,-rz,rz),e=Math.abs(u),fall=1-Math.pow(1-v,1.75);return[lerp(side<2?u*rx:(side===2?1:-1)*rx,ex*(1+.05*e**4*v),v),rise*(1-fall)+lift*e**3.2*v*v,lerp(side<2?(side===0?1:-1)*rz:u*rz,ez*(1+.05*e**4*v),v)]};
    const U=[-1,-.8,-.45,0,.45,.8,1],V=[0,.34,.68,1];for(let s=0;s<4;s++){const fl=s===0||s===3;for(let i=0;i<6;i++){for(let j=0;j<3;j++){const a=pt(s,U[i],V[j+1]),b=pt(s,U[i+1],V[j+1]),e=pt(s,U[i+1],V[j]),f=pt(s,U[i],V[j]);(s===0||s===3)?k.quad(a,b,e,f,cc,5):k.quad(b,a,f,e,cc,5)}
        const a=pt(s,U[i],1),b=pt(s,U[i+1],1),dn=p=>[p[0]*.985,p[1]-.13,p[2]*.985],q=p=>[p[0]*.8,Math.min(p[1],.02)-.16,p[2]*.8];if(fl){k.quad(dn(a),dn(b),b,a,un,4);k.quad(q(a),q(b),dn(b),dn(a),un,4)}else{k.quad(dn(b),dn(a),a,b,un,4);k.quad(q(b),q(a),dn(a),dn(b),un,4)}}
      // the hip rib, ending in a hook that points at the sky
      const L=[];if(s>1)continue;for(const i of[0,2,3.4,4.3,5]){const p=pt(s,1,i/5);L.push([p[0],p[1]+.05,p[2]])}const E=L[4],G1=L[3],vx=(E[0]-G1[0])*.7,vz=(E[2]-G1[2])*.7;{for(const m of[1,-1]){const Q=L.map(p=>[p[0]*m,p[1],p[2]]);Q.push([(E[0]+vx)*m,E[1]+.34,E[2]+vz]);k.tube(Q,.095,4,c,5,{rf:t=>t>.85?.7:1})}}}
    if(rx>.2||rz>.2)k.tube([[-rx-.12,rise+.2,-rz],[-rx*.6,rise+.07,-rz*.6],[0,rise+.04,0],[rx*.6,rise+.07,rz*.6],[rx+.12,rise+.2,rz]],.12,6,c,5);
    k.sub=s0;if(vox)k.vbox(0,-.1,0,w+.8,rise*.7,d+.8)});
  const lantern=(x,y,z,s=1,i=1.1,r=7)=>{k.lathe(x,y,z,[[.07*s,0],[.17*s,.05*s],[.2*s,.2*s],[.17*s,.36*s],[.07*s,.41*s]],10,0xd98a45,8,{cap:false,j:0});for(const h of[-.02,.39])k.lathe(x,y+h*s,z,[[.085*s,0],[.085*s,.05*s]],8,INK,4,{j:0});k.lamp(x,y+.2*s,z,0xffc070,i,r)};
  // a lantern on a pole that leans over the edge
  const lamp=(x,y,z,a=0,h=2.6)=>{const c=Math.cos(a),s=Math.sin(a);k.lathe(x,y-.03,z,[[.2,0],[.2,.1],[.1,.14]],8,STONE,1);k.tube([[x,y,z],[x-c*.05,y+h*.7,z-s*.05],[x+c*.2,y+h,z+s*.2],[x+c*.62,y+h+.04,z+s*.62]],.05,6,OLD,4,{rf:t=>1.1-.45*t});k.tube([[x+c*.6,y+h,z+s*.6],[x+c*.6,y+h-.22,z+s*.6]],.012,4,INK,4);lantern(x+c*.6,y+h-.64,z+s*.6);G.addOb(x,y,z,.2,h)};
  // a strip of paper on a sliver of bamboo: torn into tails at the foot, browned by the damp, a few words brushed down the middle of it
  const paper=(w,h,cc,sd)=>{const H=(a,b)=>{const s=Math.sin(sd*12.9+a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},n=w>.5?6:w>.3?4:3,s0=k.sub;k.sub=.45;k.box(0,-.012,0,w+.07,.024,.024,0x6a5238,4,{j:0,vox:false});
   const lo=i=>h*(i===0||i===n?.05+.10*H(i,1):(i%2?.16:.02)+.13*H(i,1)),wx=i=>-w/2+w*i/n+(i&&i<n?(H(i,4)-.5)*w*.10:0),mid=h*.52;
   for(let j=0;j<n;j++){const a=lo(j),b=lo(j+1),x0=wx(j),x1=wx(j+1),sh=.96+.07*H(j,2),up=cc.map(q=>q*sh),dn=cc.map((q,i)=>q*sh*[.86,.79,.68][i]);
    k.quad([x0,-mid,0],[x1,-mid,0],[x1,0,0],[x0,0,0],up,7,(u,v)=>(1-v)*.9*.52);k.quad([x0,-h+a,0],[x1,-h+b,0],[x1,-mid,0],[x0,-mid,0],dn,7,(u,v)=>.9*lerp((h-lerp(a,b,u))/h,.52,v))}
   const g=Math.min(w*.62,.26),m=Math.min(6,Math.floor((h*.72)/(g*1.12))),K=[.012,.010,.011];for(let i=0;i<m;i++)for(let q=0;q<4;q++){const hz=(q+(i%2))%2,cx=(H(i,q+3)-.5)*g*.55,cy=-.08-g*(.5+i*1.12)+(q-1.5)*g*.24,l=g*(.32+.5*H(i,q+9)),t=g*.085,a=hz?l:t,b=hz?t:l*.7;for(const f of[1,-1])k.face([cx-a/2*f,cy-b/2,.007*f],[a*f,0,0],[0,b,0],K,7,{sway:(u,v)=>(-(cy-b/2+b*v)/h)*.9})}k.sub=s0};
  const strip=(x,y,z,w,h,a=0,c=PALE)=>k.at(x,y,z,a,()=>{const cc=k.col(c,.05);paper(w,h,cc,x*3.1+z*7.7)});
  // white cloth on a leaning cane, the sign that somebody is being seen off
  const flag=(x,y,z,h=4.2,a=0)=>{const c=Math.cos(a),s=Math.sin(a);k.tube([[x,y,z],[x+c*.1,y+h*.6,z+s*.1],[x+c*.45,y+h,z+s*.45],[x+c*.95,y+h+.12,z+s*.95]],.045,5,0x8a7a52,4,{rf:t=>1.1-.7*t});strip(x+c*.8,y+h+.06,z+s*.8,.42,h*.62,a);strip(x+c*.42,y+h-.05,z+s*.42,.2,h*.4,a+.3)};
  // a box. head toward +z. open: lid pushed off
  const box=G.xBox=(K,l=2.5,c=LAC,op=0)=>{const w0=.36,w1=.48,h=.62,q=l/2,P=(s,u,e)=>[s*lerp(w0,w1,(e+1)/2)*(u?1.12:.9),(u?h:0)+(e>0?.07*u:0),e*q],cc=K.col(c,.06),dk=cc.map(v=>v*.72);
    for(const s of[-1,1]){const A=[P(s,0,-1),P(s,0,1),P(s,1,1),P(s,1,-1)];s<0?K.quad(...A,cc,4):K.quad(A[1],A[0],A[3],A[2],cc,4)}K.quad(P(-1,0,1),P(1,0,1),P(1,1,1),P(-1,1,1),cc.map(v=>v*1.1),4);K.quad(P(1,0,-1),P(-1,0,-1),P(-1,1,-1),P(1,1,-1),cc,4);K.quad(P(-1,0,-1),P(1,0,-1),P(1,0,1),P(-1,0,1),dk,4);
    const lid=()=>{const n=6,E=[];for(let i=0;i<=n;i++){const t=PI*i/n;E.push([-Math.cos(t),Math.sin(t)])}const lc=cc.map(v=>v*1.14);for(let i=0;i<n;i++){const p=(j,e)=>[E[j][0]*(e>0?.58:.45),h+E[j][1]*(e>0?.31:.22)+(e>0?.08:.01),e*(q+.1)];K.quad(p(i,1),p(i+1,1),p(i+1,-1),p(i,-1),lc,4);K.quad([0,h+.07,q+.1],[0,h+.07,q+.1],p(i+1,1),p(i,1),lc.map(v=>v*1.1),4);K.quad([0,h+.01,-q-.1],[0,h+.01,-q-.1],p(i,-1),p(i+1,-1),lc,4)}
      // the end board, with the one round character everybody gets
      K.quad([0,.17,q+.03],[.13,.33,q+.03],[0,.49,q+.03],[-.13,.33,q+.03],hx(0x86734a),0)};if(!op)lid();for(const z of[-q*.55,q*.55])K.box(0,-.03,z,1.0,.08,.12,IRON,6,{vox:false})};
  // the oldest kind: one trunk, hollowed, with the ends left rough
  const log=(l,c)=>{const q=l/2,e=(z,y,a,b)=>[0,y,z,a,0,0,0,b,0];k.loft([e(-q*1.08,.36,.16,.15),e(-q*.94,.34,.33,.31),e(-q*.4,.33,.4,.36),e(q*.5,.34,.42,.38),e(q*.96,.36,.35,.33),e(q*1.12,.42,.15,.13)],9,c,4,{flat:1,cap:3,j:.1});for(const z of[-q*.55,q*.5])k.loft([[0,.335,z-.07,.445,0,0,0,.405,0],[0,.335,z+.07,.445,0,0,0,.405,0]],9,0xa89a78,4,{flat:1,cap:0});k.quad([-.41,.42,q*.6],[-.41,.42,-q*.6],[-.4,.47,-q*.6],[-.4,.47,q*.6],hx(INK),4)};
  // hung on two pegs. a: along the wall. ty: 0 boards, 1 a trunk, 2 the lid pushed off, 3 nothing left but the pegs and the cloth
  const hang=(x,y,z,a,l=2.4,c=LAC,sag=0,ty=0)=>{k.at(x,y,z,a,()=>{for(const s of[-1,1])k.box(0,-.17,s*l*.3,ty===3&&s>0?1.5:2.3,.15,.15,OLD,4,o);if(ty<3)k.at(.42,0,0,sag,()=>ty===1?log(l,c):box(k,l,c,ty===2?1:0));if(ty===2)k.at(1.02,-.42,.2,sag+.12,()=>k.at(0,0,0,0,()=>k.box(0,0,0,.12,1.0,l*.94,c,4,{vox:false,tp:.9})));k.vbox(.42,0,0,.9,.9,l)});
    // a white cloth with a name on it, for those who had somebody
    if(ty===3||(x*7|0)%3===0)strip(x+(ty===3?-.7:.5),y+(ty===3?-.1:.1),z+.98,.26,1.2+Math.abs(x%1)*.8,0,ty===3?0x9c9484:PALE)};
  // ---- a road of planks on beams let into the rock. cl: which side the rock is on
  const way=(f,{cl=Math.sign(f.dx)||1,rail=1,gap=0,strut=1,sd=1}={})=>{const q=RNG(sd*13+3),ang=Math.atan2(f.dx,f.dz),W=f.w+.42;k.at(f.x0,0,f.z0,ang,()=>{const Y=t=>lerp(f.y0,f.y1,clamp(t/f.l)),n=Math.round((f.l+.5)/.36);
      for(let i=0;i<n;i++){const t=-.25+(i+.5)*(f.l+.5)/n,j=(q()-.5)*.16;const hw=W+(q()-.5)*.17,h=(f.l+.5)/n/2,up=q()<.2?.035:0,ga=q()<.12?.05:0,z0=t+h,z1=t-h+ga,ya=Y(z0)-.02+up,yb=Y(z1)-.02+up,sd2=(i%2?.92:1.05)*(.84+q()*.3),c=hx(PLANK).map(v=>v*sd2),e=c.map(v=>v*.5);k.sub=4;k.quad([j-hw,ya,z0],[j+hw,ya,z0],[j+hw,yb,z1],[j-hw,yb,z1],c,4);k.quad([j+hw,ya-.09,z0],[j+hw,yb-.09,z1],[j+hw,yb,z1],[j+hw,ya,z0],e,4);k.quad([j-hw,yb-.09,z1],[j-hw,ya-.09,z0],[j-hw,ya,z0],[j-hw,yb,z1],e,4);k.quad([j-hw,yb-.09,z1],[j+hw,yb-.09,z1],[j+hw,ya-.09,z0],[j-hw,ya-.09,z0],e,4);k.sub=1.7}
      // every board stands a finger proud at its foot, which is all the foot needs to know there is a slope

      for(const s of[-1,1])k.quad(...(s>0?[[s*(W-.3),Y(f.l)-.34,f.l+.2],[s*(W-.3),Y(0)-.34,-.2],[s*(W-.3),Y(0)-.1,-.2],[s*(W-.3),Y(f.l)-.1,f.l+.2]]:[[s*(W-.3),Y(0)-.34,-.2],[s*(W-.3),Y(f.l)-.34,f.l+.2],[s*(W-.3),Y(f.l)-.1,f.l+.2],[s*(W-.3),Y(0)-.1,-.2]]),k.col(OAK,.06),4);
      const m=Math.max(2,Math.round(f.l/2.3));for(let i=0;i<=m;i++){const t=lerp(.35,f.l-.35,i/m),y=Y(t)-.3;k.box(cl*.55,y-.12,t,W*2+1.5,.22,.24,OAK,4,o);if(strut)k.tube([[-cl*(W-.35),y-.05,t],[cl*(W+.75),y-2.1,t]],.085,6,OLD,4);
        if(rail&&!(gap&&i===gap)){k.box(-cl*(W-.02),y-.05,t,.12,1.32,.12,OAK,4,o)}}
      if(rail)for(let i=0;i<m;i++){if(gap&&(i===gap||i===gap-1))continue;const a=lerp(.35,f.l-.35,i/m),b=lerp(.35,f.l-.35,(i+1)/m),L=[];for(let j=0;j<=4;j++){const t=j/4,z=lerp(a,b,t);L.push([-cl*(W-.02),Y(z)+.86-.17*Math.sin(t*PI),z])}k.tube(L,.035,4,0x9a8a6a,4);if(q()<.22){const t=lerp(a,b,.5);k.at(-cl*(W-.02),Y(t)+.72,t,PI/2,()=>{k.sub=.45;paper(.22,.70,k.col(PALE,.06),f.i*3.3+i*5.1);k.sub=1.7})}}
      for(let i=0;i<Math.ceil(f.l);i++)k.vbox(0,Y(i+.5)-.5,i+.5,W*2,.4,1)})};
  // the same kind of floor, square
  const deck=(f,{legs=0,open=[],strut=1}={})=>{const w=f.hw*2+.7,d=f.hd*2+.7,n=Math.round(w/.42);for(let i=0;i<n;i++)k.box(f.x-w/2+(i+.5)*w/n,f.y-.11,f.z+(R()-.5)*.12,w/n-.03,.1,d+(R()-.5)*.2,PLANK,4,{vox:false,j:.14,sub:4});for(let i=0;i<4;i++)k.box(f.x,f.y-.38,f.z-d/2+.3+i*(d-.6)/3,w+.3,.26,.26,OAK,4,o);k.vbox(f.x,f.y-.5,f.z,w,.4,d);
      if(strut)for(let i=0;i<4;i++)k.tube([[f.x-w/2+.3+i*(w-.6)/3,f.y-.35,f.z+d/2-.3],[f.x-w/2+.3+i*(w-.6)/3,f.y-3,f.z-d/2-.2]],.1,6,OLD,4);
      if(legs)for(const a of[-1,1])for(const b of[-1,1])k.box(f.x+a*(f.hw-.1),f.y-legs,f.z+b*(f.hd-.1),.3,legs-.3,.3,OLD,4,o);
      const side=(x,z,l,ax)=>{const m=Math.max(1,Math.round(l/1.5));for(let i=0;i<=m;i++){const t=(i/m-.5)*l,px=x+(ax?0:t),pz=z+(ax?t:0);k.box(px,f.y-.1,pz,.13,1.1,.13,OAK,4,o)}k.box(x,f.y+.72,z,ax?.1:l,.1,ax?l:.1,OAK,4,o);k.box(x,f.y+.36,z,ax?.06:l,.06,ax?l:.06,OAK,4,o)};
      if(!open.includes('s'))side(f.x,f.z+f.hd+.24,f.hw*2+.4,0);if(!open.includes('n'))side(f.x,f.z-f.hd-.24,f.hw*2+.4,0);if(!open.includes('e'))side(f.x+f.hw+.24,f.z,f.hd*2+.4,1);if(!open.includes('w'))side(f.x-f.hw-.24,f.z,f.hd*2+.4,1)};
  // ---- a house on legs. ry 0: its face looks south
  const loft=(x,y,z,w,d,h,{legs=4,ry=0,two=0,c=TILE,lit=.55,gal=1}={})=>k.at(x,y,z,ry,()=>{for(const a of[-1,-.02,1])for(const b of[-1,1])k.box(a*(w/2-.2),-legs,b*(d/2-.2),.24,legs+.1,.24,OLD,4,o);for(const b of[-1,1])k.tube([[-w/2+.2,-legs*.72,b*(d/2-.2)],[w/2-.2,-.2,b*(d/2-.2)]],.06,5,OLD,4);
    const fl=(yy,W,D,H)=>{k.box(0,yy-.16,0,W+.5,.2,D+.5,OAK,4,o);k.box(0,yy,0,W,H,D,0x6b5040,4,{sub:2.4});for(const a of[-1,1])for(const b of[-1,1])k.box(a*W/2,yy,b*D/2,.22,H,.22,OLD,4,o);k.box(0,yy+H-.2,D/2+.04,W+.3,.18,.12,OLD,4,o);
      const m=Math.max(2,Math.round(W/1.35));for(let i=0;i<m;i++){const xx=(i+.5)*W/m-W/2,on=R()<lit,ww=W/m*.62;k.box(xx,yy+.75,D/2+.015,ww,1.05,.05,on?PANE:0x1a1c24,on?8:0,{vox:false,j:on?.2:.1,sub:4});for(let q=1;q<4;q++)k.box(xx-ww/2+q*ww/4,yy+.75,D/2+.05,.035,1.05,.03,OLD,4,o);for(const q of[.33,.66])k.box(xx,yy+.75+1.05*q,D/2+.05,ww,.035,.03,OLD,4,o);k.box(xx,yy+.68,D/2+.05,ww+.16,.08,.08,OLD,4,o);k.box(xx,yy+1.78,D/2+.05,ww+.16,.08,.08,OLD,4,o);if(on&&i%2===0)k.lamp(xx,yy+1.1,D/2+.9,GLOW,.95,5.5)}
      if(gal){const g=.85;k.box(0,yy-.14,D/2+g/2,W+.5,.1,g,PLANK,4,o);for(let i=0;i<=m;i++)k.box((i/m-.5)*(W+.3),yy-.1,D/2+g-.05,.09,.86,.09,OAK,4,o);k.box(0,yy+.72,D/2+g-.05,W+.4,.08,.08,OAK,4,o)}};
    fl(0,w,d,h);if(two){hip(0,h,0,w,d,{rise:.7,out:.75,lift:.42,ridge:.46,c});fl(h+.55,w*.72,d*.72,h*.8);hip(0,h*1.8+.55,0,w*.72,d*.72,{rise:1.5,out:.8,lift:.7,c})}else hip(0,h,0,w,d,{rise:1.35+d*.13,out:.9,lift:.62,c});});
  const by=(a,x,z)=>F.find(f=>f.area===a&&f.t!=='s'&&hyp(f.x-x,f.z-z)<2),sg=(a,x,z)=>F.filter(f=>f.t==='s'&&f.area===a).sort((p,q)=>hyp(p.x-x,p.z-z)-hyp(q.x-x,q.z-z))[0];


  // ------------------------------------------------------------------ 归渡
  {const s=sg('ferry',0,52);way(s,{rail:0,strut:0});const d=by('ferry',0,57.6);deck(d,{open:['s','n'],strut:0});for(const a of[-1,1])for(const z of[50.5,53.5,56.3,59.4])k.box(a*(z>55?2.5:1.7),-9,z,.26,10.2,.26,OLD,4,o);
   for(const z of[56.3,59.4])for(const a of[-1,1])k.lathe(a*2.5,.75,z,[[.18,0],[.18,.22]],8,0x9a8a6a,4,{cap:false});lamp(2.3,0,55.9,-2.6);
   lamp(-5.4,0,34.7,.9);lamp(6.9,0,44.8,2.4);flag(7.9,0,38.4,4.2,.4);flag(-3.6,0,49.6,3.8,1.9);
   // boxes that have only just arrived
   for(const[x,z,a,c]of[[4.4,45.6,.5,LAC],[5.7,44.2,.62,LAC2],[-6.9,41,-.1,0x5a4638]]){k.at(x,0,z,a,()=>{for(const q of[-.75,.75])k.box(0,0,q,1,.16,.16,OLD,4,o);k.at(0,.17,0,0,()=>box(k,2.4,c));k.vbox(0,0,0,.9,.9,2.3);for(const q of[-.75,0,.75])G.addOb(...k.P(0,0,q),.5,1)})}
   // the frame you strike to call the coffin down
   k.box(2.6,0,26.4,.16,1.9,.16,OLD,4,o);k.box(2.6,0,27.6,.16,1.9,.16,OLD,4,o);k.box(2.6,1.85,27,.2,.14,1.6,OLD,4,o);k.box(2.6,1.0,27,.07,.34,.95,0x8a6a4a,4,o);for(const z of[26.7,27.3])k.tube([[2.6,1.86,z],[2.6,1.34,z]],.012,4,0x9a8a6a,4)}

  // ------------------------------------------------------------------ 棺井
  {const x=2.35,z0=20.5,z1=23.5,T=33.6;for(const s of[-1,1])for(const z of[z0,z1]){k.cyl(s*x,-7,z,.24,.19,T+7,8,OAK,4,{vox:false,n:12});if(z===z1)G.addOb(s*x,0,z,.3,3);if(z===z0){G.addOb(s*x,11,z,.3,3)}}
   for(let y=5;y<33;y+=5.6){if(Math.abs(y-10.6)<.7||Math.abs(y-27.4)<1)continue;for(const z of[z0,z1])k.box(0,y,z,x*2+.5,.2,.2,OAK,4,o);for(const s of[-1,1])k.box(s*x,y,22,.2,.2,3.4,OAK,4,o)}
   for(let i=0;i<5;i++){const y=5.1+i*5.6;if(i===1||i===4)continue;for(const s of[-1,1])k.tube([[s*x,y,z0],[s*x,y+5.4,z1]],.07,5,OLD,4);k.tube([[-x,y,z0-.02],[x,y+5.4,z0-.02]],.07,5,OLD,4)}
   // head house, with the wheel
   k.box(0,T-.2,22,x*2+1.6,.28,4.6,OAK,4,o);for(const s of[-1,1])for(const z of[z0,z1])k.box(s*(x+.3),T,z+(z>22?.2:-.2),.22,2.3,.22,OLD,4,o);hip(0,T+2.25,22,x*2+.6,3.4,{rise:1.7,out:1.15,lift:.95,c:TILE});
   k.at(0,T+1.05,22,0,()=>{for(const s of[-.16,.16]){const L=[];for(let i=0;i<=20;i++){const a=i/20*TAU;L.push([Math.cos(a)*1.12,Math.sin(a)*1.0,s])}k.tube(L,.07,5,IRON2,6)}for(let i=0;i<5;i++){const a=i/5*PI;k.tube([[Math.cos(a)*1.1,Math.sin(a),0],[-Math.cos(a)*1.1,-Math.sin(a),0]],.05,5,OLD,4)}k.box(0,-.12,0,.24,.24,2.8,IRON,6,o)});lantern(-x-.1,T-1,z1+.35,1.25,1.5,11);lantern(x+.1,T-1,z1+.35,1.25,1.5,11);
   strip(-x,31.5,z1+.3,.8,7,0);strip(x,30.4,z1+.3,.8,6,0);
   const d=by('well',0,15.4);for(const a of[-1,1])for(const z of[11,15.4,20])k.box(d.x+a*3.9,-2,z,.34,12.6,.34,OLD,4,o);lamp(-3.5,11,19.8,.4);lamp(3.4,11,10.9,2.6);
   const t=by('well',0,19);deck(t,{open:['n','s'],strut:0});for(const a of[-1,1])k.tube([[a*2.9,27.7,17.6],[a*2.35,24.4,20.5]],.1,6,OLD,4);lantern(-2.95,29.4,17.5,1);k.box(-2.95,28,17.5,.1,1.5,.1,OLD,4,o);
 // what the ferry looks at: the oldest boxes, let into the face under the landing, and a light at every stage of the lift
   for(const[x,y,l,ty]of[[-2.1,7.6,2.4,1],[1.7,7.9,2.5,0],[-.2,5.5,2.4,0],[2.5,4.9,2.2,1],[-2.8,3.4,2.4,2]])hang(x,y,20.9,-PI/2,l,[LAC,0x5a4638,0x6a5444][(y*10|0)%3],0,ty);strip(-3.5,10.4,20.75,.9,5.4);strip(3.5,10.4,20.75,.9,4.4);
   for(const[a,y]of[[-1,5.4],[1,16.4],[-1,22]]){k.box(a*(x+.35),y+.55,z1+.12,.8,.08,.08,OLD,4,o);lantern(a*(x+.62),y,z1+.12,1.35,1.25,9)}
   // the winches: a drum on two legs with four arms
   for(const[wx,wy,wz]of[[3,11,18.2],[2.35,28,19.4]]){for(const s of[-1,1])k.box(wx,wy,wz+s*.5,.2,.95,.2,OLD,4,o);k.at(wx,wy+.85,wz,0,()=>{k.tube([[0,0,-.75],[0,0,.75]],.17,9,OAK,4);for(let i=0;i<5;i++)k.tube([[0,0,-.3+i*.15],[0,0,-.27+i*.15]],.215,9,0x9a8a6a,4)});G.addOb(wx,wy,wz,.45,1.2)}
  }

  // ------------------------------------------------------------------ 吊脚寨
  loft(-31,3,34.4,5,5,2.6,{legs:9,two:1,ry:.5});loft(-23.6,3,40.4,5.4,4.2,2.5,{legs:9,ry:PI-.1,lit:.7});loft(-30.2,3,26,4.6,4.4,2.5,{legs:7,ry:.9,c:TILE2});loft(-15,3,28.6,3.8,3.6,2.4,{legs:7,ry:-.7});
  loft(-29,8,17.4,4.6,5,2.7,{legs:7,ry:.6,two:1});loft(-14.4,8,22.9,4,3.2,2.5,{legs:9,ry:-.25,c:TILE2,gal:0});loft(-24.4,8,10.4,5.2,3.6,2.6,{legs:3,lit:.8});
  // a tower over the gate of the village
  k.at(-22,8,20.9,0,()=>{for(const s of[-1,1]){k.box(s*2.1,-1,0,.3,4.6,.3,OLD,4,o);k.box(s*2.1,-1,-.9,.26,4.4,.26,OLD,4,o);G.addOb(-22+s*2.1,8,20.9,.35,4)}for(const s of[-1,1])k.box(s*2.1,3.4,0,.24,2.2,.24,OLD,4,o);k.box(0,3.2,-.4,5,.24,.5,OAK,4,o);k.box(0,5.5,-.2,5,.24,.6,OAK,4,o);hip(0,5.75,-.2,4.4,.8,{rise:1,out:.6,lift:.7})});lantern(-20.4,10.4,21.4);
  lamp(-17.2,3,35.6,2.8);lamp(-27.2,3,28.6,.6);lamp(-18.4,8,19.6,2.4);flag(-26.8,3,36,4,.4);flag(-25.8,8,13.2,3.6,.5);
  for(const[x,y,z,a]of[[-26.6,3,33.6,.1],[-25.6,8,18.4,.05]]){k.at(x,y,z,a,()=>{for(const q of[-.75,.75])k.box(0,0,q,1,.16,.16,OLD,4,o);k.at(0,.17,0,0,()=>box(k,2.3,LAC));for(const q of[-.7,0,.7])G.addOb(...k.P(0,0,q),.5,1)})}
  // cloth hung to dry between the houses, and nets that caught more than fish
  for(const[a,b,n]of[[[-27.6,6.7,36.6],[-16.6,6.4,37.4],6]]){const L=[];for(let i=0;i<=10;i++){const t=i/10;L.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)-Math.sin(t*PI)*.5,lerp(a[2],b[2],t)])}k.tube(L,.025,4,0x9a8a6a,4);for(let i=0;i<n;i++){const t=(i+.7)/(n+.4);strip(lerp(a[0],b[0],t),lerp(a[1],b[1],t)-Math.sin(t*PI)*.5,lerp(a[2],b[2],t),.7+R()*.4,1.3+R()*.7,.06,[PALE,0x7d94a0,0xb8a98a][i%3])}}
  way(sg('stilt',-11,15.6),{cl:1,sd:2});

  // ------------------------------------------------------------------ 沉棺滩 and 崖龛
  way(sg('shoal',13,38.5),{strut:0,sd:3,rail:0});for(let i=0;i<5;i++){const s=sg('shoal',13,38.5),t=.12+i*.19;for(const q of[-1,1])k.box(lerp(s.x0,s.x1,t)+s.dz*q*1.6,-8,lerp(s.z0,s.z1,t)-s.dx*q*1.6,.2,8.6+(i*q>1?.7:0),.2,OLD,4,o)}
  {const S=[[19.2,33.2,.7,.02,0],[28.2,40,2.1,.05,1],[29.2,34.4,.2,-.04,0],[21.6,40.6,1.3,.03,0]];for(const[x,z,a,r,op]of S){k.at(x,-.66,z,a,()=>{box(k,2.4,0x4a3a34,op);k.vbox(0,0,0,.9,.8,2.3);for(const q of[-.7,0,.7])G.addOb(...k.P(0,0,q),.5,1.2)})}
   // others never reached the shore
   for(const[x,z,a,t]of[[14,44.6,.4,.5],[18.4,46.8,1.9,.9],[25,45.4,.9,.3],[31.8,42.4,2.6,1.1],[35,37,.3,.6],[11.8,33.6,2.2,.8],[32.6,30.4,1.1,.4]])k.at(x,-1.75-t*.3,z,a,()=>box(k,2.4,[0x4a3a34,0x3b3230,0x544238][(x|0)%3]));
   // ropes that come out of the water and go nowhere. whoever pulled them is still holding on
   for(const[x,z,a]of[[20.8,41.2,1.2],[26.4,41.4,.6],[30.2,37.4,-.2]]){const c=Math.sin(a),s=Math.cos(a),L=[];for(let i=0;i<=8;i++){const t=i/8;L.push([x+c*t*3.2-c*3,-.57-(1-t)*1.4+.03*Math.sin(t*9),z+s*t*3.2-s*3+Math.sin(t*5+x)*.25])}k.tube(L,.05,5,0xa89a78,4)}
   lamp(18.9,-.6,40.2,.6);lamp(29.2,-.6,31.9,2.2);flag(29.4,-.6,38.6,3.6,1.2);lamp(20.6,4,21.6,.4);flag(28,4,21.8,3.4,.8);
   // the niche: three carved into the rock, faces washed away
   for(let i=0;i<3;i++){const x=21.4+i*2.7,z=13;k.at(x,4,z,0,()=>{k.arch(0,0,0,1.7,1.7,2.6,3.6,1,STONE,1,{pt:.25,seg:8,trim:false});k.lathe(0,.1,-.1,[[.62,0],[.66,.5],[.46,.95],[.4,1.35],[.22,1.62],[.25,1.9],[.18,2.15],[.02,2.24]],10,0x9b8f7c,1,{cap:false,smooth:false})});for(let j=0;j<4;j++){const h=.1+R()*.16,px=x-.5+j*.33;k.lathe(px,4.02,z+.9,[[.045,0],[.04,h]],6,0xe8dcc0,0);if(j%2)k.lathe(px,4.03+h,z+.9,[[.001,0],[.03,.05],[.001,.13]],5,GLOW,8,{cap:false})}k.lamp(x,4.5,z+1.3,GLOW,.7,4)}
   way(sg('niche',12,16.5),{cl:1,sd:4})}

  // ------------------------------------------------------------------ 悬棺壁
  {const P=F.filter(f=>f.area==='plank');P.filter(f=>f.t==='s').forEach((f,i)=>way(f,{sd:5+i,gap:i===2?4:0}));deck(by('plank',23,7),{open:['w']});deck(by('plank',9,1),{open:['w','e']});
   // one that came down before you got here, and the ropes it came down from
   {const q=RNG(23);for(let j=0;j<11;j++)k.at(21.2+q()*2.6,16.03+.025*(j%4),7.6+q()*1.7,q()*6,()=>k.box(0,0,0,.18+q()*.3,.06,.5+q()*1.1,[0x4a3530,0x5a4133,0x33251f][j%3],4,{vox:false,j:.1}));k.at(23.4,16.02,8.4,.7,()=>k.box(0,0,0,.2,.02,1.0,0xd8cfba,7,o));for(const d of[-.6,.6])k.tube([[22.2+d,23,7.2],[22.2+d,20.6+d,7.25],[22.28+d,19.7+d,7.3]],.03,4,0xa89a78,4);k.tube([[20.6,23,7.2],[24,23.1,7.1]],.11,6,OLD,4);k.tube([[24,23.1,7.1],[24.6,23,2.2]],.11,6,OLD,4)}
   lamp(25.4,16,5.4,2.2);lamp(11.2,20,-1,2.6);flag(25.6,16,9.2,3.4,.9);
   way(sg('inn',-10,-7),{sd:9});
   // the rest house: a roof, four posts, a bench, and boxes stood on end against the back
   k.at(-18,24,-2,0,()=>{for(const a of[-1,1])for(const b of[-1,1]){k.cyl(a*3.1,0,b*2.5,.15,.13,4.7,8,0x4d3f36,4,o);G.addOb(-18+a*3.1,24,-2+b*2.5,.2,3)}for(const b of[-1,1])k.box(0,4.5,b*2.5,6.8,.22,.18,OLD,4,o);for(const a of[-1,1])k.box(a*3.1,4.5,0,.18,.22,5.6,OLD,4,o);hip(0,4.75,0,6.2,5,{rise:2,out:.7,lift:1,ridge:.2})});
   for(let i=0;i<4;i++){if(i===2)continue;k.at(-21.3+i*1.16,24,-4.7,0,()=>{k.box(0,0,0,.95,2.35,.6,[LAC,LAC2,0,0x5a4638][i],4,{vox:false,tp:.86});k.box(0,.1,.33,.72,2.05,.07,OLD,4,o);for(const y of[.4,1.9])k.box(0,y,.38,.98,.1,.05,IRON,6,o);k.vbox(0,0,0,.95,2.3,.6);G.addOb(...k.P(0,0,0),.5,2.4)})}
   lantern(-15.1,27.6,.7,1.2,1.4,9);lamp(-21.4,24,.9,.6)}
  // what hangs on the face. rows, the way they were hoisted, older ones higher
  {const near=(x,y,z,m)=>{for(const f of F){const e=f.t==='s'?null:f;if(e){if(Math.abs(x-f.x)<(f.hw||f.r)+m&&Math.abs(z-f.z)<(f.hd||f.r)+m&&y>f.y-1.6&&y<f.y+4.4)return true}else for(let t=0;t<=1;t+=.1){if(hyp(x-lerp(f.x0,f.x1,t),z-lerp(f.z0,f.z1,t))<f.w+m&&y>lerp(f.y0,f.y1,t)-1.8&&y<lerp(f.y0,f.y1,t)+4.2)return true}}return false};let n=0;const got=[];
   let kin=0;for(let i=0;i<7000&&n<62;i++){const b=got[got.length-1],fam=b&&kin<4&&R()<.93,x=fam?b[0]+(R()<.5?-1:1)*(3+R()*.5):lerp(-40,40,R()),z=fam?b[2]+(R()-.5)*3:lerp(-26,20,R()),h=terr(x,z-1.1),q=terr(x,z+1.3);if(h-q<3.6)continue;const y=fam?b[1]+(R()<.3?(R()<.5?-2:2):0)+(R()-.5)*.25:lerp(q+1.4,h-.7,R());if(y<q+1.2||y>h-.6){kin+=.12;continue}if(y<5||near(x,y,z,1.5)||got.some(g=>Math.abs(g[0]-x)<2.8&&Math.abs(g[1]-y)<1.7&&Math.abs(g[2]-z)<3))continue;let zz=z+1.3;while(zz>z-1.1&&terr(x,zz)<y)zz-=.12;const g=(terr(x+1,zz)-terr(x-1,zz)),a=PI/2;hang(x,y,zz+.62,-PI/2,2+R()*.7,[LAC,0x5a4638,LAC2,0x6a5444][R()*4|0],(R()-.5)*(R()<.14?.5:.05),y>22&&R()<.75||R()<.2?1:R()<.12?3:R()<.12?2:0);got.push([x,y,z]);n++;kin=fam?kin+1:0}}

  // ------------------------------------------------------------------ the chain bridge
  {const y=28,z0=17.4,z1=-4.1,n=Math.round((z0-z1)/.46),r=RNG(8);for(let i=0;i<n;i++){if(i%11===7)continue;k.box((r()-.5)*.14,y-.1,z0+(z1-z0)*(i+.5)/n,3.7+(r()-.5)*.4,.08,.36,PLANK,4,{vox:false,j:.18,bot:true})}for(const x of[-1.5,-.5,.5,1.5])k.tube([[x,y-.13,z0],[x,y-.24,(z0+z1)/2],[x,y-.13,z1]],.05,5,IRON,6);
   for(const s of[-1,1]){const H=t=>y+1.05+1.5*(2*t-1)**2;const L=[];for(let i=0;i<=16;i++)L.push([s*1.98,H(i/16),lerp(z0,z1,i/16)]);k.tube(L,.055,5,IRON2,6);for(let i=1;i<16;i++)k.tube([[s*1.98,H(i/16),lerp(z0,z1,i/16)],[s*1.9,y-.1,lerp(z0,z1,i/16)]],.018,3,IRON,6);for(const z of[z0+.1,z1-.1]){k.box(s*2.1,y-1.4,z,.46,4.2,.46,z>0?OAK:STONE,z>0?4:1,o);k.box(s*2.1,y+2.8,z,.62,.18,.62,z>0?OLD:STONE,z>0?4:1,o)}
     for(const t of[.18,.5,.82])strip(s*1.98,H(t),lerp(z0,z1,t),.3,1.5,PI/2)}
   k.vbox(0,27.5,6.6,3.6,.4,21.5)}

  // ------------------------------------------------------------------ 关城
  {const z=-28.2,Y=30;// the wall he and his brothers cut out of the mountain, and the house on top of it
   // the lens has to be able to stand inside it: during the fight it is what lies between
   k.vox=false;k.arch(0,Y,z,6.6,3.4,19,7.4,2.6,STONE,1,{pt:.12,seg:12,tc:0xb5a98e});for(let i=0;i<9;i++){if(i%2)continue;k.box(-8.6+i*2.15,Y+7.4,z+1.05,1.2,.8,.5,STONE,1,o)}
   const hall=(y,w,d,h)=>{for(let i=0;i<=6;i++)for(const b of[-1,1])k.cyl((i/6-.5)*w,y,z+b*d/2,.15,.13,h,7,0x4d3f36,4,o);k.box(0,y,z,w-1,h,d-1,0x544a42,4,{sub:2.4});for(let i=0;i<6;i++){const x=((i+.5)/6-.5)*w,on=i===2||i===3||i===5;k.box(x,y+.6,z+d/2-.46,w/6-.5,h-1.1,.05,on?PANE:0x191d2a,on?8:0,{vox:false,sub:4,j:.12});for(let q=1;q<5;q++)k.box(x-(w/6-.5)/2+q*(w/6-.5)/5,y+.6,z+d/2-.42,.035,h-1.1,.03,OLD,4,o);if(on)k.lamp(x,y+1.4,z+d/2+1,GLOW,1.5,9)}k.box(0,y+h-.25,z+d/2,w+.5,.26,.2,OLD,4,o);k.box(0,y+h-.25,z-d/2,w+.5,.26,.2,OLD,4,o)};
   hall(Y+7.4,13,3,2.6);hip(0,Y+10,z,13.4,3.4,{rise:1.1,out:1.35,lift:.8,ridge:.47});hall(Y+10.9,9,2.2,2.1);hip(0,Y+13,z,9.4,2.8,{rise:2.1,out:1.4,lift:1.15,ridge:.4});
   k.vox=true;lantern(-4.6,Y+4.2,z+1.7,1.5,1.7,11);lantern(4.6,Y+4.2,z+1.7,1.5,1.7,11);strip(-7.4,Y+7,z+1.5,1,4.8);strip(7.4,Y+7,z+1.5,1,4.8);
   lamp(-5.2,28,-11,.4);lamp(5.2,28,-4.9,2.6);lamp(-8.2,30,-17.9,.5);lamp(8.2,30,-26.4,2.4);flag(5.6,28,-11.2,3.8,.5);
   // the stone ox. they say it dropped gold, and that is why a road was ever cut to this place
   G.xOx=[5.4,30,-20.6,-.5];k.at(...G.xOx.slice(0,3),G.xOx[3],()=>{const c=0x8f8674;k.box(0,0,0,2,.55,3.4,STONE,1,o);const e=(z,y,rx,ry)=>[0,y,z,rx,0,0,0,ry,0];k.loft([e(-1.35,1.45,.3,.4),e(-1.15,1.5,.62,.62),e(-.4,1.55,.72,.72),e(.45,1.62,.7,.74),e(.95,1.72,.55,.62),e(1.15,1.75,.34,.42)],10,c,1,{flat:1,cap:3});k.loft([e(.95,1.85,.4,.42),e(1.3,1.86,.36,.38),e(1.62,1.66,.28,.27),e(1.8,1.56,.2,.18)],8,c,1,{flat:1,cap:3});for(const s of[-1,1]){k.tube([[s*.25,2.2,1.2],[s*.62,2.4,1.25],[s*.72,2.78,1.42]],.1,6,c,1,{rf:t=>1-.75*t});for(const z of[-.95,.75])k.box(s*.42,.5,z,.34,.75,.4,c,1,{vox:false,tp:.85});}k.tube([[0,1.8,-1.3],[.1,1.3,-1.62],[.05,.9,-1.6]],.07,5,c,1);k.vbox(0,0,0,1.6,2.3,3.2);for(const q of[-1.1,0,1.1])G.addOb(...k.P(0,0,q),.85,3)});
   way(sg('look',-14,-24),{cl:-1,sd:12,strut:0,rail:1});
   // one plank's width out over nothing, and no rail. far below, somebody's lamps go by on the water
   way(sg('look',-30,-25),{sd:21,strut:0,rail:0});for(const s of[-1,1])k.tube([[-35.6,29.7,-25+s*.8],[-28.6,24.6,-25+s*1.2]],.12,6,OLD,4);
   for(const[x,z,a]of[[-38,-19.5,.6],[-42.5,-28.5,2.1],[-50,-22,1.2],[-36.5,-31,.2]]){k.at(x,-1.05,z,a,()=>box(k,2.6,LAC2));lantern(x+.3,-.1,z,3,1.6,9)}
   for(const[x,z,h,r,q]of[[-32,-38,36,5.6,31],[-25.6,-37,31,4.8,32],[-37.5,-41,30,5,33]])peak(x,14,z,h,r,q,11);
   // and the tops of what stands in the river, so that the eye can tell how far it is
   for(const[x,z,h,r]of[[-40.5,-20.6,10,1.5],[-44,-30.4,16,2.1],[-47.5,-24.6,6,1.3],[-53,-18,14,2.4],[-39.4,-32.6,7,1.4]]){const t=peak(x,-14,z,h+14,r,(x*z)|0,9);pine(t[0],t[1]-.3,t[2],.8,x,z|0)}}

  // ------------------------------------------------------------------ 望阕台: from here you see where you came from
  {k.at(-26,30,-25,0,()=>{for(const b of[-1,1]){k.box(0,-1,b*1.5,.34,5.4,.34,OAK,4,o);G.addOb(-26,30,-25+b*1.5,.3,4)}k.box(0,4.2,0,.4,.36,4.2,OAK,4,o);k.at(0,4.9,0,0,()=>{const L=[];for(let i=0;i<=16;i++){const a=i/16*TAU;L.push([Math.cos(a)*.62,Math.sin(a)*.62,0])}k.tube(L,.08,5,IRON2,6)})});
   const far=[-60,24,-20];k.tube([[-26,35.4,-25],[-40,32,-23.6],[-60,31,-21.6],[-84,33,-19]],.07,5,IRON,6);k.tube([[-26,34.2,-25],[-40,30.8,-23.6],[-60,29.8,-21.6],[-84,32,-19]],.05,5,IRON,6);lamp(-20,30,-28,2.2);flag(-19.8,30,-21.8,3.6,.3);
   // 阕城 itself, small, with its lights on: terraces, the stair up the middle, and the bell over all of it
   const q=RNG(91),X=-128,Z0=-17,far2=c=>hex(c);k.sub=60;for(let t=0;t<6;t++){const y=2+t*8.2,w=46-t*6.4,x=X-t*5;k.box(x,-14,Z0,9,y+14,w*2,[0x4c5c66,0x52616a,0x586870][t%3],3,{vox:false,tp:.97});for(let i=0;i<9-t;i++){const z=Z0-w+5+(i+.25+q()*.5)*(w*2-10)/(9-t);if(Math.abs(z-Z0)<4&&t<5)continue;const h=3+q()*3.4,d=4.4+q()*3.4;k.box(x+2,y,z,4.4,h,d,0x3e4a54,1,o);k.at(x+2,y+h,z,PI/2,()=>hip(0,0,0,d,4,{rise:2.2,out:1,lift:1,vox:0,c:0x34424e}));for(let u=0;u<2+q()*2;u++)k.box(x+4.3,y+.8+q()*(h-2),z-d/2+.8+q()*(d-1.6),.1,.8,.7,GLOW,8,o)}k.box(x+4.6,y-8,Z0,1.4,8.2,3,0x76808a,1,{vox:false,tp:.8})}
   k.lathe(X-30,60,Z0,[[0,17],[2.4,17],[5.6,15.4],[7.6,11],[8.4,4],[10,0]],14,0x66727a,6,{cap:false});for(const s of[-1,1])k.box(X-30,44,Z0+s*12,2.4,36,2.4,0x4c5c66,4,{vox:false,tp:.9});k.box(X-30,79,Z0,2.6,2.6,31,0x4c5c66,4,o);k.sub=1.7}

  // ------------------------------------------------------------------ 五丁坪
  {const A=ARENA,Y=A.y+.07,cc=hex(0x5f5a50),dk=hex(0x6e685c);
   const band=(r,w,c)=>{const n=Math.round(r*9);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,q)=>[A.x+Math.cos(t)*q,Y,A.z+Math.sin(t)*q];k.quad(P(a,r),P(b,r),P(b,r-w),P(a,r-w),c,0)}};band(9.1,.12,dk);band(3,.1,dk);
   // where the chain has dragged for three hundred years, the paving is worn into a groove
   for(let i=0;i<26;i++){const z=lerp(-61.8,-50.5,i/26),z2=lerp(-61.8,-50.5,(i+1)/26),x=Math.sin(i*.8)*.16,x2=Math.sin((i+1)*.8)*.16,w=.3+.1*Math.sin(i*2.1);k.quad([x-w,Y,z2],[x+w,Y,z2],[x2+w,Y,z],[x2-w,Y,z],cc.map(v=>v*(.9+.1*Math.sin(i))),0)}
   for(const p of A.pil){k.box(p.x,A.y-.4,p.z,2.2,.8,2.2,STONE,1,o);k.box(p.x,A.y+.4,p.z,1.55,4.7,1.55,0x968b78,1,{tp:.86});k.box(p.x,A.y+5.1,p.z,2.1,.34,2.1,STONE,1,o);G.addOb(p.x,A.y,p.z,1.12,6);
     // four names, one on each face, rubbed smooth at the height of a hand
     for(let i=0;i<3;i++)k.box(p.x,A.y+1.5+i*.72,p.z+.72,.5-.1*(i%2),.09,.04,0x5f5647,0,o)}
   // the fifth: a base with nothing on it, by the way in
   k.box(-6.8,A.y-.3,-35.9,2.2,.9,2.2,STONE,1);G.addOb(-6.8,A.y,-35.9,1.25,1);k.box(-6.8,A.y+.6,-35.9,1.5,.34,1.5,0x968b78,1,o);
   // the cleft he holds shut, and the rings the chain runs through
   // the face he works against: buttresses the water left, close set, rounded at the head like knuckles
   for(const[a,d,h,r,q]of[[-108.5,22,31,4.6,1],[-71.5,22.2,34,4.7,2],[-124,21.6,25,4.6,3],[-57,21.4,27,4.4,4],[-144,21.8,20,4.4,5],[-37,21.8,22,4.8,6],[-164,22.2,15,4.2,7],[-16,22.2,16,4.4,8],[-114,28,38,6.4,9],[-90,29.5,41,7.4,10],[-66,28,36,6.2,11],[-134,28.5,30,6,12],[-46,28.5,31,6.2,13],[-182,22.4,10,3.6,14],[3,22.4,11,3.8,15]]){const t=a/180*PI;peak(A.x+Math.cos(t)*d,A.y-6,A.z+Math.sin(t)*d,h+6,r,q,11)}
   // the gap he holds shut. nothing in it, not even the light of the lamps
   {const L=[-2.1,-1.5,-2.5,-1.2,-1.9,-.7,-1.0,-.1],Rr=[1.9,2.6,1.5,2.3,1.1,1.5,.5,.35],H=[-.4,2.4,5.2,8,11.4,15,19.5,25],n=H.length-1,z=-66.4,zb=-69.6,pt=(x,i,z)=>[x+H[i]*.05,33+H[i],z],W=(i,s)=>s*(9.5+(i%2)*.7),rk=hex(ROCK),r2=hex(ROCK2),lip=hex(0xcfc3a4),ink=hex(0x070b12);k.sub=99;
    for(let i=0;i<n;i++){const c=rk.map((v,q)=>lerp(v,r2[q],i/n)*(.86+.14*(i%2))),m=i=>-4.6-(i%2)*.8,M=i=>4.7+(i%2)*.7,z2=z-.5;k.quad(pt(W(i,-1),i,z-1.2),pt(m(i),i,z2),pt(m(i+1),i+1,z2),pt(W(i+1,-1),i+1,z-1.2),c,3);k.quad(pt(m(i),i,z2),pt(L[i],i,z),pt(L[i+1],i+1,z),pt(m(i+1),i+1,z2),c.map(v=>v*1.12),3);
     k.quad(pt(Rr[i],i,z),pt(M(i),i,z2),pt(M(i+1),i+1,z2),pt(Rr[i+1],i+1,z),c.map(v=>v*1.08),3);k.quad(pt(M(i),i,z2),pt(W(i,1),i,z-1.2),pt(W(i+1,1),i+1,z-1.2),pt(M(i+1),i+1,z2),c,3);
     // the broken edge is still pale. inside there is a little light, and it is not from here
     k.quad(pt(L[i],i,z),pt(L[i]+.5,i,z-1),pt(L[i+1]+.4,i+1,z-1),pt(L[i+1],i+1,z),lip,3);k.quad(pt(Rr[i]-.5,i,z-1),pt(Rr[i],i,z),pt(Rr[i+1],i+1,z),pt(Rr[i+1]-.4,i+1,z-1),lip.map(v=>v*.8),3);k.quad(pt(L[i]-1,i,zb+1.6),pt(Rr[i]+1,i,zb+1.6),pt(Rr[i+1]+1,i+1,zb+1.6),pt(L[i+1]-1,i+1,zb+1.6),ink,8);
     const u=(L[i]+Rr[i])/2,v=(L[i+1]+Rr[i+1])/2,g=hex(0x3d6f86).map(q=>q*(.75-.09*i));k.quad(pt(u-.17,i,zb+1.7),pt(u+.13,i,zb+1.7),pt(v+.12,i+1,zb+1.7),pt(v-.15,i+1,zb+1.7),g,8)}
    // two staples across it. the chain is made fast to the lower one, and it is the only thing that is
    for(const[y,w,t]of[[37,3.4,.27],[42.6,3,.22]]){k.tube([[-w,y+.1,z-.5],[-w+.1,y+.05,z+.42],[0,y,z+.5],[w-.1,y-.08,z+.42],[w,y-.1,z-.5]],t,7,IRON,6);for(const s of[-1,1])k.box(s*(w-.05),y-.4,z+.02,1,1.2,.7,IRON2,6,o)}k.sub=1.7}
   // four chains that nobody holds, each lying where it was let go
   {const q=RNG(5);for(const[x0,x1,z1]of[[-3.4,-8.6,-55.4],[-1.7,-4.6,-50.8],[2.1,5.4,-52.2],[3.7,9.4,-56.6]]){const n=13,P=t=>[lerp(x0,x1,t)+Math.sin(t*7+x0)*.35,Y+.05,lerp(-62.6,z1,t)];for(let i=0;i<n;i++){const a=P(i/n),b=P((i+.8)/n),dx=b[0]-a[0],dz=b[2]-a[2],l=hyp(dx,dz)||1,nx=-dz/l*.1,nz=dx/l*.1;if(i%2)k.tube([a,b],.045,4,IRON2,6);else for(const s of[-1,1])k.tube([[a[0]+nx*s,a[1],a[2]+nz*s],[b[0]+nx*s,b[1],b[2]+nz*s]],.036,4,IRON,6)}}
    // the two places his feet have been, and what people still bring him, put down as near as they dared
    for(const s of[-1,1])k.at(s*.62,Y+.004,-53.1,s*.2,()=>{k.quad([-.3,0,.55],[.3,0,.55],[.26,0,-.55],[-.26,0,-.55],hex(0x3f3b35),0)});
    for(let i=0;i<13;i++){const a=.42+i*.055+q()*.03,d=12.5+q()*1.1-(i%3)*.5,x=Math.sin(a)*d,z=A.z+Math.cos(a)*d,t=q();k.lathe(x,Y-.02,z,t<.75?[[.09,0],[.2,.12],[.21,.13],[.16,.1],[.02,.05]]:[[.1,0],[.17,.14],[.15,.34],[.07,.42],[.09,.48]],9,[0xb8ac92,0x7f9488,0x8f7c62][i%3],1,{cap:false})}}
   for(const s of[-1,1])k.box(s*2.6,33,-63.4,1.2,3.4,1.2,STONE,1);lamp(-4.4,33,-34.9,.6,3);lamp(4.4,33,-34.9,2.5,3);
   for(const p of A.pil){for(let i=0;i<4;i++){const a=i*1.7+p.x,h=.1+R()*.2,x=p.x+Math.cos(a)*1.45,z=p.z+Math.sin(a)*1.45;k.lathe(x,A.y+.02,z,[[.055,0],[.05,h]],6,0xe8dcc0,0);if(i%2)k.lathe(x,A.y+.04+h,z,[[.001,0],[.035,.06],[.001,.15]],5,GLOW,8,{cap:false})}k.lamp(p.x,A.y+.6,p.z+(p.z>-48?1.4:1.6),GLOW,.8,5.5)}}

  // ------------------------------------------------------------------ the rest of the painting
  {const Q=RNG(41);for(const[x,z,h,r,sd]of[[0,-88,78,17,2],[-21,-80,60,10,5],[19,-83,66,11,8],[-38,-72,68,11,4],[37,-74,56,11,9],[-55,-58,60,12,3],[56,-54,66,12.5,7],[-60,-44,54,10,6],[57,-24,56,11,1],[-12,-74,48,5.5,11],[13,-73,45,5,12]]){const t=peak(x,-14,z,h+14,r,sd,13);if(h<62)pine(t[0],t[1]-.5,t[2],2.2,sd,sd)}
   for(const[x,z,h,r]of[[-47,22,40,8],[-44,40,30,6.4],[-38,52,17,4.6],[46,20,44,8.6],[44,42,26,6],[38,54,15,4.2],[-52,2,58,9],[52,-4,60,9.6],[-30,66,12,3.6],[27,66,20,4.4]]){const t=peak(x,-14,z,h+14,r,(x+z)|0);if(h<50)pine(t[0],t[1]-.4,t[2],1.5+Q(),Q()*6,x|0)}
   // pines wherever the face leaves a hand's breadth of ground
   let n=0;for(let i=0;i<900&&n<26;i++){const x=lerp(-42,42,Q()),z=lerp(-34,22,Q()),h=terr(x,z),e=Math.abs(terr(x+1,z)-h)+Math.abs(terr(x,z+1)-h);if(e>2.6||h<6)continue;let ok=1;for(const f of F){const m=f.t==='s'?0:(f.hw||f.r);if(f.t==='s'){for(let t=0;t<=1;t+=.12)if(hyp(x-lerp(f.x0,f.x1,t),z-lerp(f.z0,f.z1,t))<f.w+2.4&&Math.abs(h-lerp(f.y0,f.y1,t))<7)ok=0}else if(Math.abs(x-f.x)<m+2.6&&Math.abs(z-f.z)<(f.hd||f.r)+2.6)ok=0}if(!ok)continue;pine(x,h-.2,z,.9+Q()*.8,Q()*TAU,i);n++}
   // houses up on the ledges, far enough off that nobody will ever knock
   for(const[x,z,ry,tw]of[[31,-8,-.5,0],[36,8,-.6,1],[-36,6,.6,0],[17,-15,-.2,0],[28,-26,-.4,0],[-38,-2,.7,1]]){const y=terr(x,z);loft(x,y+2.2,z,4.4,3.8,2.5,{legs:5,ry,two:tw,lit:.5,c:R()<.5?TILE:TILE2})}
   k.sub=60;for(const[rr,m,h0,h1,rad,sd,c]of[[88,15,26,58,9,3,[0x7d7a72,0x567a72,0x4c6c86]],[128,17,34,86,14,60,[0x74787a,0x5d7c80,0x577490]],[182,17,44,118,22,120,[0x6c767c,0x64808a,0x60809a]]])for(let i=0;i<m;i++){const a=i/m*TAU+Q()*.3+sd,x=Math.cos(a)*rr*(1+Q()*.16),z=Math.sin(a)*rr*(1+Q()*.16)-6,h=lerp(h0,h1,Q()*Q()*.7+(z<-20?.35:0));if(z>40&&Math.abs(x)<26||x<-50&&rr<150&&Math.abs(z+20)<rr*.3)continue;peak(x,-22,z,h+22,rad*(.7+Q()*.7),sd+i,9,1,3,c)}k.sub=1.7}
}
// ------------------------------------------------------------------------------------------------ what 阕城 has to have for the two to meet
const CABLE=G.CABLE={x:18.3,y:22,z:-19.2};
G.ext.build.push(({k})=>{const o={vox:false},{x,y,z}=CABLE;for(const b of[-1,1])k.box(x,y-.6,z+b*1.15,.3,4.6,.3,OAK,4,o);k.box(x,y+3.9,z,.36,.32,3.1,OAK,4,o);k.at(x,y+3.3,z,0,()=>{const L=[];for(let i=0;i<=16;i++){const a=i/16*TAU;L.push([Math.cos(a)*.5,Math.sin(a)*.5,0])}k.tube(L,.07,5,IRON2,6)});k.tube([[x,y+3.8,z],[x+16,y+4,z-2.4],[x+34,y+7,z-5],[x+60,y+14,z-9]],.06,5,IRON,6);k.tube([[x,y+2.8,z],[x+16,y+3,z-2.4],[x+34,y+6,z-5],[x+60,y+13,z-9]],.045,5,IRON,6)});
}
