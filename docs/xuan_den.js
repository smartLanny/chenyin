// 悬关, halfway up the well: a hole somebody made in the brick, and what lies behind it. nobody points it out. the coffin rubs there and slows down,
// something knocks, and whoever gets off in time stands where the man who hung all the others has walled himself in
'use strict';
{
const T=THREE,W=G.WELL,RD=Math.random,C=G.CITIES.xuan;
const OAK=0x5e4636,OLD=0x4a3629,PLANK=0x7c6350,INK=0x231d1f,LAC=0x46332b,GLOW=0xffa24a,ROPE=0xa89a78,PALE=0xcfc7b4,IRON=0x353a44;
// hole: in the south face of the pier (z 21), right behind the way of the coffin. cave: round, under the hill. everything hangs on where the well is
const D=G.XDEN={hole:{x:W.x+.1,y:W.Y[0]+5.4,z:21,hw:1.12,h:2.2},cave:{x:0,y:4,z:-4.4,r:9.8},beams:[-1.6,-7.2],bench:[.2,4,-12.6,PI/2-.08]};
const H=D.hole,V=D.cave;
// the way in, from the hole down to the round: [z, x, y]
const Z0=16.6,Z1=V.z+V.r-.35,rampY=z=>lerp(H.y,V.y,clamp((Z0-z)/(Z0-Z1))),wayX=z=>lerp(H.x,-.5,clamp((Z0-z)/(Z0-Z1)));
C.areas.den={n:'岩腹',wall:0x6b5747,pave:0x6a5a48,c:3,/* the map does not give it away, not even as an outline, until he has been in there */get off(){return !known()}};
const known=()=>{const M=G.run;return !!(M&&(M.seen&&M.seen.has('den')||M.R.sa&&M.R.sa.den))};D.known=known;
const FL=D.floors=[];
{const f0=C.floors;C.floors=A=>{f0(A);const n={nd:1,den:1},m=A.F.length;A.rect('den',H.x,H.y,(Z0+20.75)/2,2.3,20.75-Z0,n);A.seg('den',H.x,H.y,Z0,-.5,V.y,Z1,2.3,n);A.circ('den',V.x,V.y,V.z,V.r,n);FL.length=0;FL.push(...A.F.slice(m))}}
// the hill is made as if nothing were in it
{const t0=C.terr;C.terr=A=>t0({...A,F:A.F.filter(f=>!f.den),samp:A.samp.filter(s=>!s[3].den)})}
D.in=p=>{if(G.city!=='xuan'||!p||p.y>9)return false;for(const f of FL)if(G.inF(f,p.x,p.z,.5)&&Math.abs(G.yF(f,p.x,p.z)-p.y)<2.6)return true;return false};
// ------------------------------------------------------------------ the hollow itself: below zero there is air
const chip=(x,y,z)=>{const b=Math.floor((y+vnoise(x*.3,z*.3)*.8)/1.3),u=Math.floor((x+z*.3+b*.7)/1.8),v=Math.floor((z-x*.3+b*.45)/1.8);return(hash2(u*7+b*13,v*11+b*5)-.5)+(vnoise(x*.8+y*.5,z*.8-y*.3)-.5)*.6};
const floorY=(x,z)=>z<Z1?V.y:rampY(z);
const air=D.air=(x,y,z,raw)=>{const q=raw?0:chip(x,y,z),yf=floorY(x,z),h=y-yf,k=smooth(0,.7,h);
  const a=Math.max(Math.abs(x-wayX(z))-1.38,h-2.72-.18*Math.cos(x-wayX(z)),z<2?2-z:-9)+q*.2*k;
  const dx=x-V.x,dz=z-V.z,an=Math.atan2(dx,dz),R=V.r+.95+.4*Math.sin(an*2+1)+.28*Math.sin(an*3-.6)+.18*Math.sin(an*7),l=hyp(dx,dz)/R,m=Math.max(0,h)/9.7;
  const c=(Math.pow(Math.pow(l,2.8)+Math.pow(m,2.8),1/2.8)-1)*9+q*.85*(.35+.65*k);
  return Math.max(Math.min(a,c),-h)};
// one point in every cube the surface goes through, the way the face of the gorge is found
const skin=(x0,x1,y0,y1,z0,z1,s,fn)=>{const nx=Math.round((x1-x0)/s)+1,ny=Math.round((y1-y0)/s)+1,nz=Math.round((z1-z0)/s)+1,f=new Float32Array(nx*ny*nz),at=(i,j,k)=>(k*nx+i)*ny+j;
  for(let k=0;k<nz;k++)for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)f[at(i,j,k)]=fn(x0+i*s,y0+j*s,z0+k*s);
  const id=new Int32Array(f.length).fill(-1),P=[],Q=[];
  for(let k=0;k<nz-1;k++)for(let i=0;i<nx-1;i++)for(let j=0;j<ny-1;j++){let m=0;const c=[];for(let e=0;e<8;e++){c.push(f[at(i+(e&1),j+(e>>2&1),k+(e>>1&1))]);if(c[e]<0)m|=1<<e}if(m===0||m===255)continue;let sx=0,sy=0,sz=0,q=0;
    for(let a=0;a<8;a++)for(let d=1;d<8;d<<=1){if(a&d)continue;const b=a|d;if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);sx+=(a&1)+(d===1?t:0);sz+=(a>>1&1)+(d===2?t:0);sy+=(a>>2&1)+(d===4?t:0);q++}
    id[at(i,j,k)]=P.length/3;P.push(x0+(i+sx/q)*s,y0+(j+sy/q)*s,z0+(k+sz/q)*s)}
  const quad=(a,b,c,d,o)=>{if(a<0||b<0||c<0||d<0)return;o?Q.push(d,c,b,a):Q.push(a,b,c,d)};
  for(let k=1;k<nz-1;k++)for(let i=1;i<nx-1;i++)for(let j=1;j<ny-1;j++){const o=f[at(i,j,k)]<0;
    if(o!==f[at(i+1,j,k)]<0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],o);
    if(o!==f[at(i,j,k+1)]<0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],o);
    if(o!==f[at(i,j+1,k)]<0)quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],o)}
  return[P,Q]};
D.crust=()=>skin(-15,15,0,17.6,-20.5,20.5,1.02,(x,y,z)=>air(x,y,z,1)-1.5);
// ------------------------------------------------------------------ taking the wall of the pier open
const punch=k=>{const x0=H.x-H.hw,x1=H.x+H.hw,y0=H.y,y1=H.y+H.h,U=[99,-99,99,-99];let col=null;
  // Both cuts require all three vertices in one strip. Test the first before gathering the triangle.
  const face=z=>Math.abs(z-21)<.03,strut=z=>z>20.39&&z<20.57;
  for(const b of k.ch.values()){const a=b.ix.a;if(!a)continue;const p=b.p;let n=0;for(let i=0;i<b.ix.length;i+=3){const z=p[a[i]*3+2];
      if(face(z)||strut(z)){
        const v=[a[i],a[i+1],a[i+2]],X=v.map(e=>p[e*3]),Y=v.map(e=>p[e*3+1]),Z=v.map(e=>p[e*3+2]);
        let out=false;
        if(Z.every(face)&&b.nr[v[0]*4+2]>120&&Math.max(...X)>x0-.35&&Math.min(...X)<x1+.35&&Math.max(...Y)>y0-.05&&Math.min(...Y)<y1+.3&&Math.max(...Y)-Math.min(...Y)>.9){out=true;col=[0,1,2].map(e=>b.c[v[0]*4+e]/255);U[0]=Math.min(U[0],...X);U[1]=Math.max(U[1],...X);U[2]=Math.min(U[2],...Y);U[3]=Math.max(U[3],...Y)}
        // the strut of the frame that ran across behind it. whoever dug here sawed it off
        else if(Z.every(strut)&&Y.every(y=>y>5&&y<10.7)&&X.every(x=>Math.abs(x)<2.6)&&Math.max(...Y)-Math.min(...Y)>3)out=true;
        if(out)continue
      }
      if(n!==i){a[n]=a[i];a[n+1]=a[i+1];a[n+2]=a[i+2]}n+=3}b.ix.length=n}
  if(!col)return;const q=RNG(2107),ch=.27,n=Math.ceil((U[3]-U[2])/ch-.01),F=(a,b,y,h)=>{if(b-a>.02)k.quad([a,y,21],[b,y,21],[b,y+h,21],[a,y+h,21],col,1)};
  // every course is laid again up to the ragged edge, and the last brick of it has a side
  const brick=(a,b,y,h)=>{const d=q()*.05;k.box((a+b)/2,y,20.72+d/2,b-a,h,.56+d,col,1,{vox:false,j:.12,sub:4})};
  for(let i=0;i<n;i++){const y=lerp(U[2],U[3],i/n),h=(U[3]-U[2])/n,m=y+h/2,t=(m-y0)/(y1-y0);if(t<=0||t>=1){F(U[0],U[1],y,h);if(m>y1&&m<y1+.6)brick(H.x-1.7,H.x+1.7,y,h-.02);continue}
    const s=t>.8?(t-.8)*2.6:0,L=x0+(q()-.35)*.34+s,R=x1-(q()-.35)*.34-s*.8;F(U[0],L-.5,y,h);F(R+.5,U[1],y,h);brick(L-.6,L,y,h-.012);brick(R,R+.6,y,h-.012)}
  k.box(H.x,y0-.32,20.4,3.2,.3,1.16,OLD,4,{vox:false});
  // chocks in the two corners, where the round of the rock does not meet the sill
  for(const s of[-1,1]){const P=[[1.36,-.06],[.36,-.06],[.86,.27],[1.36,.74]].map(([x,y])=>[H.x+s*x,y0+y,20.63]);k.quad(...(s>0?[P[1],P[0],P[3],P[2]]:[P[0],P[1],P[2],P[3]]),k.col(OAK,.1),4)}};
// ------------------------------------------------------------------ all of it, once the hill stands
{const b0=C.build;C.build=A=>{const{k}=A;b0({...A,F:A.F.filter(f=>!f.den)});den(k)}}
// whatever of the hill and the pier stands inside the hollow or close round it goes into a heap of its own: it is there for those outside, and gone for whoever is in here
const apart=k=>{const Ix=k.ch.values().next().value.ix.constructor,own=new G.Buf(4096);own.ix=new Ix();own.two=false;own.layered='hill';
  for(const b of k.ch.values()){const a=b.ix.a;if(!a||b.two||b.layered)continue;const p=b.p,to=new Map();let n=0;
    const near=(x,y,z)=>z<19.5&&z>-20&&Math.abs(x)<15&&y>1&&y<17&&air(x,y,z,1)<1.4;
    const put=e=>{let i=to.get(e);if(i==null){to.set(e,i=own.v(p[e*3],p[e*3+1],p[e*3+2],0,1,0,0,0,0,0,0));for(let c=0;c<4;c++){own.nr[i*4+c]=b.nr[e*4+c];own.c[i*4+c]=b.c[e*4+c];own.l[i*4+c]=b.l[e*4+c]}}return i};
    const inside=i=>near(p[i],p[i+1],p[i+2]);
    for(let i=0;i<b.ix.length;i+=3){const u=a[i],v=a[i+1],w=a[i+2],j=u*3,l=v*3,m=w*3;
      if(near((p[j]+p[l]+p[m])/3,(p[j+1]+p[l+1]+p[m+1])/3,(p[j+2]+p[l+2]+p[m+2])/3)||inside(j)||inside(l)||inside(m)){own.ix.push(put(u),put(v),put(w));continue}
      if(n!==i){a[n]=u;a[n+1]=v;a[n+2]=w}n+=3}b.ix.length=n}
  k.ch.set(8e6+2,own)};
function den(k){const r0=k.rnd;k.rnd=RNG(5411);const q=RNG(977),o={vox:false};punch(k);apart(k);
  // the grid the lens asks, and the finer one the light is worked out in: hollow inside, a shell of stone round it
  {const X=G.VX,rd=(d,i,j,l,on)=>{const e=(j*X.nz+l)*X.nx+i;on?d[e>>3]|=1<<(e&7):d[e>>3]&=~(1<<(e&7))},ix=(v,o)=>Math.floor((v-o)*2);
   for(let l=ix(-17,X.z0);l<ix(22.5,X.z0);l++)for(let i=ix(-14,X.x0);i<=ix(14,X.x0);i++)for(let j=ix(1.5,X.y0);j<=ix(15.8,X.y0);j++){const x=X.x0+(i+.5)*.5,y=X.y0+(j+.5)*.5,z=X.z0+(l+.5)*.5;
     if(z>19.8&&Math.abs(x-H.x)<H.hw+.1&&y>H.y-.1&&y<H.y+H.h+.4){rd(k.air,i,j,l,0);if(z<21)rd(X.d,i,j,l,1)/* a curtain only the lens feels: it stays inside. not in front of the wall, there it would push the lens of whoever stands below */;continue}if(z>20.4){if(z<21&&y>4.4&&y<10.4&&Math.abs(x)<4.4)rd(X.d,i,j,l,1);continue}
     const a=air(x,y,z,1);if(a<.12){rd(X.d,i,j,l,z>7&&y-floorY(x,z)>2.2?1:0/* under the boards, not over them */);rd(k.air,i,j,l,0)}else if(a<1.5&&y<13.9){rd(X.d,i,j,l,1);rd(k.air,i,j,l,1)}}}
  // from here on everything goes into chunks of its own, so that it can be left out of the picture while nobody is near
  const Ix=k.ch.values().next().value.ix.constructor,own=[0,1].map(two=>{const b=new G.Buf(8192);b.ix=new Ix();b.two=!!two;b.layered='den';return b});k.ch.set(8e6,own[0]);k.ch.set(8e6+1,own[1]);k.buf=(x,z,two)=>own[two?1:0];
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),S1=hex(0x8a765f),S2=hex(0x6b6460),S3=hex(0x4a4038),E1=hex(0x6d5a46),E2=hex(0x51443a);
  {const XR=G.XROCK(k,{F:[],terr:()=>0}),[P,Q]=skin(-12.6,12.6,2.68,15.4,-17,20.62,.66,air);
   XR.emit(P,Q,(x,y,z,nx,ny,nz,kv)=>{const w=vnoise(x*.35+7,z*.35+y*.3),h=y-floorY(x,z),b=hash2(Math.floor((x+z*.3)/1.8)*7,Math.floor(y/1.3)*13+Math.floor((z-x*.3)/1.8));
     if(ny>.72&&h<.4){const c=mix(E1,E2,clamp(w*1.7-.3)).map(v=>v*(.9+.2*vnoise(x*1.3,z*1.3)));return[...c,.16+.3*vnoise(x*.6+4,z*.6)]}
     const cav=clamp(kv*3),c=mix(mix(S1,S2,clamp(w*1.5-.25)),S3,clamp((h-5)/5)*.5+cav*.35).map(v=>v*(.82+.34*b));return[...c,.28+.8*cav+(b<.3?-.25:b>.75?.3:0)+(vnoise(x*.5,y*.4+z*.5)-.5)*.6]},.84,0,1)}
  // ---- the way in: frames of boat timber, wedged tight
  const frame=(z,sag=0)=>{const x=wayX(z),y=rampY(z),h=2.42;for(const s of[-1,1]){k.at(x+s*1.24,y-.05,z,0,()=>k.box(0,0,0,.2,h,.22,OAK,4,{vox:false,sub:3}));k.box(x+s*1.16,y+h-.12,z,.3,.1,.16,PLANK,4,o)}k.at(x,y+h-.04,z,0,()=>k.box(0,0,0,2.84,.24,.26,OLD,4,{vox:false,sub:3,bot:true}))};
  const Z=[19.9,17.5,15,12.5,10,7.6];for(const z of Z)frame(z);
  for(let i=0;i<Z.length-1;i++)for(let j=0;j<4;j++){if(q()<.2)continue;const a=Z[i]+.15,b=Z[i+1]-.15,x=-.9+j*.6+(q()-.5)*.1,ya=rampY(a)+2.6,yb=rampY(b)+2.6,w=.21;k.quad([wayX(a)+x-w,ya,a],[wayX(b)+x-w,yb,b],[wayX(b)+x+w,yb,b],[wayX(a)+x+w,ya,a],k.col(PLANK,.14).map(v=>v*.7),4)}
  const{strip,lantern,log}=G.XSH,wood=(...c)=>c[q()*c.length|0];
  // a light just inside, so that from the coffin the hole is not black. and one half way down
  const hung=(x,y,z,l)=>{k.tube([[x,y+l,z],[x+.02,y+.4,z]],.012,4,INK,4);lantern(x,y,z,.95,1.35,8)};hung(wayX(17.5)-.78,rampY(17.5)+1.62,17.5,.8);hung(wayX(10)+.8,rampY(10)+1.62,10,.8);
  // one peg for every box he has hung up outside, with the name it had
  {let n=0;for(const z of[18.7,16.2,13.7,11.2,8.8])for(const s of[-1,1])for(let i=0;i<3;i++){if(q()<.22)continue;const u=z+(i-1)*.52+(q()-.5)*.1,x=wayX(u)+s*1.3,y=rampY(u)+1.5+(i%2)*.36+q()*.12;k.at(x,y,u,0,()=>k.box(-s*.06,0,0,.34,.05,.05,PLANK,4,o));if(n++%4)strip(x-s*.15,y+.01,u,.2,.62+q()*.3,-s*PI/2,[PALE,0xb7ab90,0x9c9484][n%3])}}
  for(const[x,z,n]of[[-1.95,17.9,5],[.6,14,4],[-1.6,8.6,6]])for(let i=0;i<n;i++)k.at(x+(q()-.5)*.6,rampY(z)-.02,z+(q()-.5)*1,q()*3,()=>k.box(0,0,0,.3+q()*.2,.12+q()*.12,.2,[0x6b5747,0x7d6a59][i%2],1,o));
  // ---- the round: two trees laid across under the roof, let into the stone at both ends. everything hangs from those
  const by=V.y+6.7;for(const z of D.beams){const w=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(z-V.z)/11,2)))*10.2;k.tube([[-w,by+.1,z-.1],[-w*.4,by,z],[w*.3,by+.04,z+.05],[w,by-.08,z]],.27,8,OLD,4);k.tube([[-w,by+.1,z-.1],[-w+.6,by+.1,z-.08]],.33,8,ROPE,4)}
  // boxes nobody will ever fetch, close under the roof
  for(const[x,y,z,a,l,t]of[[-7.4,9.3,-5.2,.2,2.4,0],[-6.2,10.4,.4,-.4,2.3,1],[7.2,9.6,-6.4,-.15,2.5,0],[6.4,10.5,-1.6,.5,2.2,0],[-1.8,11.2,-9.8,1.5,2.4,1],[2.4,11.0,1.2,1.75,2.4,0],[0.2,11.6,-4.6,.9,2.2,0]]){k.at(x,y,z,a,()=>{const s0=k.sub;k.sub=6;t?log(l,0x54453a):G.xBox(k,l,wood(LAC,0x5a4638,0x3b2c26),0);k.sub=s0});for(const s of[-1,1]){const px=x+Math.sin(a)*s*l*.32,pz=z+Math.cos(a)*s*l*.32;k.tube([[px,y+.1,pz],[px,y+.95,pz],[px+(q()-.5)*.3,V.y+9.6,pz]],.03,4,ROPE,4)}}
  // ropes that hold nothing any more. the ends are cut clean
  for(const[x,z,y]of[[-2.6,D.beams[0],8.1],[1.7,D.beams[0],7.2],[-1.2,D.beams[1],7.6],[2.9,D.beams[1],8.4]])k.tube([[x,by+.2,z],[x+.03,(by+y)/2,z+.05],[x-.02,y,z]],.035,4,ROPE,4);
  // ---- where he works: a box on two trestles, new wood, no lid. it is long
  k.at(...D.bench,()=>{for(const s of[-1,1]){k.box(0,.52,s*.85,1.2,.12,.14,OAK,4,o);for(const e of[-1,1])k.tube([[e*.34,.56,s*.85],[e*.58,0,s*.85+e*.12]],.05,5,OLD,4)}/* the box itself is in xie.js: it does not stay here for ever */k.vbox(0,0,0,1,1.3,2.7);for(const s of[-.95,0,.95])G.addOb(...k.P(0,0,s),.55,1.4)});
  {const[bx,byy,bz]=D.bench;for(let i=0;i<34;i++){const a=q()*TAU,d=.6+q()*q()*3.2;k.at(bx+Math.cos(a)*d*1.3,V.y+.012+q()*.02,Math.max(V.z-9.4,bz+Math.sin(a)*d),q()*6,()=>{const l=.12+q()*.2;k.quad([-l,0,.05],[0,.05+q()*.05,.05],[0,.05,-.05],[-l,0,-.05],k.col(0xc7a878,.1),4);k.quad([0,.05,.05],[l,0,.05],[l,0,-.05],[0,.05,-.05],k.col(0xb99868,.1),4)})}
   lantern(bx-1.75,V.y+1.02,bz+.2,1.1,1.6,10);k.box(bx-1.75,V.y,bz+.2,.5,1,.5,OAK,4,o);G.addOb(bx-1.75,V.y,bz+.2,.38,1.2)}
  // pegs he has not used yet, stacked like firewood, and planks
  for(let i=0;i<16;i++)k.at(5.4+(i%4)*.17-.1*(i>>2&1),V.y+.02+(i>>2)*.14,-12+(q()-.5)*.1,.5,()=>k.box(0,0,0,.13,.13,1.0+q()*.2,wood(PLANK,0x8a6a4a),4,{vox:false,tp:.8}));
  for(let i=0;i<5;i++)k.at(-6.6-i*.12,V.y,-10.9-i*.1,.62,()=>k.box(0,0,0,.42,2.6+q()*.7,.06,wood(0x8f7050,PLANK),4,{vox:false,j:.1}));
  // candles along the foot of the wall, for each year or for each box, he no longer knows
  for(const a of[.55,1.45,2.35,3.75,4.6,5.55]){const r=V.r-.15,x=V.x+Math.sin(a)*r,z=V.z+Math.cos(a)*r;for(let i=0;i<5;i++){const h=.08+q()*.22,u=x+(q()-.5)*.9,v=z+(q()-.5)*.9;k.lathe(u,V.y-.01,v,[[.06,0],[.05,h]],6,0xe8dcc0,0);if(i%2===0)k.lathe(u,V.y+h,v,[[.001,0],[.034,.06],[.001,.15]],5,GLOW,8,{cap:false})}k.lamp(x-Math.sin(a)*.9,V.y+.75,z-Math.cos(a)*.9,GLOW,1.5,8.5)}
  // a crack in the roof, a hand wide. the only thing in here that knows what hour it is
  k.lamp(-2.4,V.y+7.2,-2.2,0x86b4cc,3.2,16);
  k.rnd=r0;delete k.buf}
}
// ------------------------------------------------------------------ getting off half way
{
{const m=G.CITIES.xuan.map,o=m.over;m.over=(x,X,Y,s,R)=>{o&&o(x,X,Y,s,R);const a=G.CITIES.xuan.areas.den;if(a.off)return;x.save();x.font='12px CYT,serif';x.textAlign='center';x.lineWidth=3.4;x.strokeStyle='#0e1318dd';const c=[a.n,X(-3),Y(-11.2,4)+4];x.strokeText(...c);x.fillStyle='#fff6df';x.fillText(...c);x.restore()}}
const D=G.XDEN,H=D.hole,V=D.cave,W=G.WELL,PL=G.XPLAY,LF=PL.lift,RD=Math.random,YS=D.stop=H.y-.1;
const leap=(p,x,y,z,o={})=>{p.state='leap';p.lp={x0:p.x,y0:p.y,z0:p.z,x1:x,y1:y,z1:z,T:o.T||.5,hy:o.hy??.6,ease:0,sag:0};p.t=0;p.walkThru=0;D.hop=1;if(o.yaw!=null)p.yaw=o.yaw;p.vx=p.vz=0};
const hb=document.body.classList,open=M=>!!M.R.doors.lift3,at=()=>Math.abs(LF.y-YS)<.05,send=y=>{LF.to=y;LF.on=1;LF.sn=0;G.sfx&&G.sfx.gate()};
// as long as the coffin is level with the hole, more or less. both ways
D.can=()=>LF.ph===2&&LF.y>YS-1.6&&LF.y<YS+1.3;
const jump=(M,p)=>()=>{if(!D.can()||p.dead)return;LF.ph=0;M.riding=0;hb.remove('hop');leap(p,H.x,H.y,17.5,{T:.5,hy:.55,yaw:PI});G.sfx&&G.sfx.leap&&G.sfx.leap(p)};
{const l0=G.Run.prototype.look;G.Run.prototype.look=function(){if(G.city==='xuan'&&!this.rush&&LF.ph===2)return D.can()?{k:'lift',n:'跳进去',f:jump(this,this.p)}:null;return l0.call(this)}}
// what stands at the hole: the coffin, if it was told to stop here, and always the way down. the winch is on the right, so the right half of the sill is for up and the left half for down
G.hook('look',(M,p,act,nr)=>{if(M.rush||!nr({x:H.x,y:H.y,z:19.9},1.5))return null;const rt=p.x>H.x-.15;
  if(open(M)&&at()&&!LF.on&&!LF.ph){const up=!rt?0:M.R.doors.lift2?2:1;return{k:'lift',n:up?'坐进棺材，上去':'坐进棺材，下去',f:()=>{if(p.state!=='free')return;LF.ph=1;LF.dst=up;G.setLock(null);p.walkThru=0;p.state='leap';p.lp={x0:p.x,y0:p.y,z0:p.z,x1:W.x,y1:LF.y+.1,z1:W.z,T:.46,hy:.5,ease:0,sag:0};p.t=0;p.yaw=0}}}
  if(open(M)&&rt&&!LF.on&&!LF.ph)return{k:'lift',n:'摇绞盘，叫棺材过来',f:act(()=>send(YS),G.REACH,.6,{x:H.x+.9,z:20.6})};
  if(LF.on||LF.ph||Math.abs(LF.y-YS)<3.4&&LF.y<YS+1)return null;
  return{k:'lift',n:'跳下去',f:()=>{if(p.state!=='free')return;leap(p,H.x+.3,0,25.2,{T:.8,hy:.5,yaw:0});G.sfx&&G.sfx.leap&&G.sfx.leap(p)}}},'xuan');
let rub=0;
G.hook('tick',(M,dt)=>{const p=M.p;if(M.rush)return;
  // it hangs a hand's breadth too near the wall here, always has. it rubs, it slows down, brick comes away
  const d=LF.y-YS,on=LF.on&&Math.abs(d)<1.6&&Math.abs(LF.to-YS)>.1;
  if(on){LF.v=Math.min(LF.v,Math.max(1.6,LF.v-dt*30));const near=p&&hyp(p.x-W.x,p.z-W.z)<26;if(!rub){rub=1;if(near){G.sfx&&G.sfx.slide&&G.sfx.slide({x:W.x,y:LF.y,z:21},1.3);G.shakeAt({x:W.x,y:LF.y,z:W.z},.22)}}
    if(near)for(let i=0;i<2;i++)if(RD()<dt*34){const s=RD()<.5?-1:1;G.spark(H.x+s*(.55+RD()*.5),LF.y+RD()*.7,21.05,(RD()-.5)*1.2,.4+RD()*1.4,.5+RD()*1.2,.6+RD()*.5,.05+RD()*.09,RD()<.3?[1.5,.8,.3]:[.44,.36,.29],1,{g:7,a:.9})}}
  else rub=0;
  hb.toggle('hop',!!D.can()&&!M.rush);
  if(D.hop&&p.state!=='leap'){D.hop=0;if(p.y>H.y-.6&&p.z<20.8){G.dust(p.x,p.y,p.z,6,1.4,.6);G.shake(.12)}}
},'xuan');
}
