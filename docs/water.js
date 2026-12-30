// The water of the drowned city: brush strokes laid over one another, lamps drawn out on it in broken strips, a live line where it touches wood and stone.
// the Hush lies on it as a mist and lies thick where the canal is; whoever goes under pays for it as before
'use strict';
{
const T=THREE,LOW=.35;// how far under uFogY the water lies
G.WATER={};
// ---- what the surfaces share. uWF, baked for each city: r how far the nearest waterline is, near by, less than nothing inside a pile; g the same, far; b how thick the Hush lies here; a lamp light
const DECL=`uniform sampler2D uWF;uniform vec4 uWR;uniform float uWK;vec4 fld(vec2 p){return texture(uWF,(p-uWR.xy)*uWR.zw);}float shore(vec4 f){return f.r*2.4-.36;}`;
G.WATER.decl=DECL;
// slopes of two sets of ripples and the long swell under them. hair: where a brush going across the view runs dry
const WAVE=`uniform sampler2D uWS;uniform vec4 uWV;
float hair;float sq(float x){return x*x;}
vec2 slopes(vec2 x,float t,vec2 v,float calm,float D){vec2 a=uWV.xy*t;
  vec4 p=texture(uWS,(x-a)*.135+vec2(t*.011,-t*.007))-.5,r=vec4(0.);vec2 u=(x.yx-a.yx*1.15)*.31+vec2(-t*.019,t*.015);/* the finest is for what lies near */ if(D<30.)r=(texture(uWS,u)-.5)*(1.-smoothstep(16.,29.,D));
  vec2 q=vec2(x.x*.8-x.y*.6,x.x*.6+x.y*.8)-vec2(a.x*.8-a.y*.6,a.x*.6+a.y*.8)*.8;vec2 h=texture(uWS,q*.049-vec2(t*.0052,-t*.0061)).rg-.5;
  vec2 o=smoothstep(.12,.75,v.yx*v.yx);hair=p.a*o.x+r.a*o.y;
  return(p.xy*1.45+r.yx*.95+vec2(h.x*.8+h.y*.6,h.y*.8-h.x*.6)*2.2)*calm*uWV.z;}
float calmAt(vec4 n){return mix(.42,1.15,smoothstep(.20,.60,n.g+(n.b-.5)*.2));}`;
// a field of short bowed crests, every one tapering at both ends. rg slope, b height, a the hair of a dry brush
function waveTex(){const N=256,h=new Float32Array(N*N),Q=RNG(4177);
  for(let i=0;i<230;i++){const cx=Q()*N,cy=Q()*N,a=(Q()+Q()+Q()-1.5)*1.5,ca=Math.cos(a),sa=Math.sin(a),len=(.35+Q()*.65)*46,w=2.3+Q()*3.6,am=(.4+Q()*.6)*w*(Q()<.5?-1:1),bd=(Q()-.35)*9,r=Math.ceil(len+8);
    for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const u=(x*ca+y*sa)/len;if(u<=-1||u>=1)continue;const s=(-x*sa+y*ca+bd*u*u)/(w*(1-.45*u*u));if(s<-3.2||s>3.2)continue;const e=(1-u*u);h[((cy+y+N*4|0)%N)*N+((cx+x+N*4|0)%N)]+=am*e*e*(1-s*s*.6)*Math.exp(-s*s*.62)}}
  const d=new Uint8Array(N*N*4);let sg=0;const g=(x,y)=>h[((y+N)%N)*N+(x+N)%N];for(let i=0;i<N;i++)for(let j=0;j<N;j++)sg+=(g(i+1,j)-g(i-1,j))**2+(g(i,j+1)-g(i,j-1))**2;sg=Math.sqrt(sg/(2*N*N));let hs=0;for(const v of h)hs+=v*v;hs=Math.sqrt(hs/N/N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=(j*N+i)*4;d[k]=clamp(.5+(g(i+1,j)-g(i-1,j))/sg/7)*255;d[k+1]=clamp(.5+(g(i,j+1)-g(i,j-1))/sg/7)*255;d[k+2]=clamp(.5+g(i,j)/hs/7)*255;let e=0;for(let q=-7;q<=7;q++)e+=hash2((i+q+N)%N,j*3+1)*(8-Math.abs(q))/64;d[k+3]=clamp(.5+(e-.5)*2.6)*255}
  const t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
// ---- where the finished city meets a level: every triangle that passes through it leaves a short line, and the piles are found among them
const field=(k,Y,[x0,x1,z0,z1],px,{pool=[],lamps=1,under}={})=>{
  const W=Math.ceil((x1-x0)/px),H=Math.ceil((z1-z0)/px),n=W*H,S=[],P=[0,0,0,0];
  for(const b of k.ch.values()){const p=b.p,c=b.c,ix=b.ix.view?b.ix.view():b.ix;for(let i=0;i<ix.length;i+=3){const A=ix[i]*3,B=ix[i+1]*3,C=ix[i+2]*3,a=p[A+1]-Y,e=p[B+1]-Y,f=p[C+1]-Y;if(a>0&&e>0&&f>0||a<=0&&e<=0&&f<=0)continue;const m=(c[ix[i]*4+3]-4)/16+.5|0;if(m===10||m===7)continue;const N=ix[i]*4;
      let q=0;for(let g=0;g<3;g++){const U=g?g>1?C:B:A,V=g?g>1?A:C:B,u=g?g>1?f:e:a,v=g?g>1?a:f:e;if(u>0!==v>0&&q<4){const t=u/(u-v);P[q++]=p[U]+(p[V]-p[U])*t;P[q++]=p[U+2]+(p[V+2]-p[U+2])*t}}
      if(q===4&&Math.max(P[0],P[2])>x0&&Math.min(P[0],P[2])<x1&&Math.max(P[1],P[3])>z0&&Math.min(P[1],P[3])<z1&&!(under&&under((P[0]+P[2])/2,(P[1]+P[3])/2)))S.push(P[0],P[1],P[2],P[3],b.nr[N],b.nr[N+2])}}
  const ps=piles(k,S,Y),own=ps.own;
  // the nearest point of a waterline, exact close by, handed on from cell to cell further out
  const nx=new Float32Array(n).fill(1e6),nz=new Float32Array(n).fill(1e6),sn=new Float32Array(n).fill(1e-9),D=new Float32Array(n).fill(1e9),R=Math.ceil(.8/px);
  const far=(dx,dz)=>dx*dx+dz*dz;
  for(let i=0;i<S.length;i+=6){if(own[i/6])continue;const ax=S[i],az=S[i+1],bx=S[i+2]-ax,bz=S[i+3]-az,l=bx*bx+bz*bz||1e-9;const i0=Math.max(0,Math.floor((Math.min(ax,ax+bx)-x0)/px)-R),i1=Math.min(W-1,Math.ceil((Math.max(ax,ax+bx)-x0)/px)+R),j0=Math.max(0,Math.floor((Math.min(az,az+bz)-z0)/px)-R),j1=Math.min(H-1,Math.ceil((Math.max(az,az+bz)-z0)/px)+R);
    for(let j=j0;j<=j1;j++)for(let g=i0;g<=i1;g++){const X=x0+(g+.5)*px,Z=z0+(j+.5)*px,t=clamp(((X-ax)*bx+(Z-az)*bz)/l),qx=ax+bx*t,qz=az+bz*t,d=far(X-qx,Z-qz),o=j*W+g;if(d>D[o]+1e-7)continue;const e=(X-qx)*S[i+4]+(Z-qz)*S[i+5];/* two lines meet in the point: the one it faces more squarely says which side it is on */if(d<D[o]-1e-7||Math.abs(e)>Math.abs(sn[o]))sn[o]=e||1e-9;if(d<D[o]){D[o]=d;nx[o]=qx;nz[o]=qz}}}
  const pull=(o,e,X,Z)=>{if(D[e]>=1e9)return;const d=far(X-nx[e],Z-nz[e]);if(d<D[o]){D[o]=d;nx[o]=nx[e];nz[o]=nz[e];sn[o]=sn[e]}};
  {for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=j*W+i,X=x0+(i+.5)*px,Z=z0+(j+.5)*px;if(i)pull(o,o-1,X,Z);if(j){pull(o,o-W,X,Z);if(i)pull(o,o-W-1,X,Z);if(i<W-1)pull(o,o-W+1,X,Z)}}
    for(let j=H-1;j>=0;j--)for(let i=W-1;i>=0;i--){const o=j*W+i,X=x0+(i+.5)*px,Z=z0+(j+.5)*px;if(i<W-1)pull(o,o+1,X,Z);if(j<H-1){pull(o,o+W,X,Z);if(i)pull(o,o+W-1,X,Z);if(i<W-1)pull(o,o+W+1,X,Z)}}}
  const d=new Uint8Array(n*4),gl=new Float32Array(n);if(lamps)for(const l of k.lamps){const h=l.y-Y;if(h<.2||h>9)continue;const r=l.r*1.15,g=Math.max(l.c[0],l.c[1],l.c[2]);for(let j=Math.max(0,(l.z-r-z0)/px|0),j1=Math.min(H-1,(l.z+r-z0)/px|0);j<=j1;j++)for(let i=Math.max(0,(l.x-r-x0)/px|0),i1=Math.min(W-1,(l.x+r-x0)/px|0);i<=i1;i++){const q=((x0+(i+.5)*px-l.x)**2+(z0+(j+.5)*px-l.z)**2+h*h)/(r*r);if(q<1)gl[j*W+i]+=g*(1-q)**2}}
  const pb=pool.reduce((a,f)=>[Math.min(a[0],f.bb[0]-9),Math.max(a[1],f.bb[1]+9),Math.min(a[2],f.bb[2]-9),Math.max(a[3],f.bb[3]+9)],[1e9,-1e9,1e9,-1e9]);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=j*W+i,e=i===0||j===0||i===W-1||j===H-1,q=e?99:Math.sqrt(D[o]);let m=0;if(pool.length&&!e){const X=x0+(i+.5)*px,Z=z0+(j+.5)*px;if(X>pb[0]&&X<pb[1]&&Z>pb[2]&&Z<pb[3]){let t=9;for(const f of pool)t=Math.min(t,gap(f,X,Z));if(t<9)m=1-smooth(.5,6.5,t+(fbm(X*.21,Z*.21)-.5)*5)}}d[o*4]=clamp(((q<.36&&sn[o]<0?-q:q)+.36)/2.4)*255;d[o*4+1]=clamp(q/16)*255;d[o*4+2]=m*255;d[o*4+3]=e?0:clamp(gl[o]*.5)*255}
  const t=new T.DataTexture(d,W,H,T.RGBAFormat);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return{t,S,P:ps,r:[x0,z0,1/(W*px),1/(H*px)],d,W,H,px,x0,z0}};
// what stands in the water on its own foot: lines that close within a step. x z, half width, height above the water
const piles=(k,S,Y)=>{const up=[],at=new Map(),find=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i},n=S.length/6;for(let i=0;i<n;i++){up[i]=i;for(const e of[0,2]){const K=Math.round(S[i*6+e]*50)*1e5+Math.round(S[i*6+e+1]*50),o=at.get(K);if(o===undefined)at.set(K,i);else up[find(i)]=find(o)}}
  const B=new Map();for(let i=0;i<n;i++){const r=find(i);let b=B.get(r);if(!b)B.set(r,b=[1e9,-1e9,1e9,-1e9]);for(const e of[0,2]){b[0]=Math.min(b[0],S[i*6+e]);b[1]=Math.max(b[1],S[i*6+e]);b[2]=Math.min(b[2],S[i*6+e+1]);b[3]=Math.max(b[3],S[i*6+e+1])}}
  const L=[],H=new Map(),own=new Uint8Array(n);for(const[r,b]of B){const w=Math.max(b[1]-b[0],b[3]-b[2]);if(w<.1||w>1.3)continue;const o={x:(b[0]+b[1])/2,z:(b[2]+b[3])/2,r:w/2,h:0,q:r};L.push(o);const K=Math.floor(o.x)*1e4+Math.floor(o.z);(H.get(K)||H.set(K,[]).get(K)).push(o)}
  for(const b of k.ch.values())for(let i=0;i<b.n;i++){const y=b.p[i*3+1]-Y;if(y<=0||y>9)continue;const x=b.p[i*3],z=b.p[i*3+2],X=Math.floor(x),Z=Math.floor(z);for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const l=H.get((X+a)*1e4+Z+c);if(l)for(const o of l)if(y>o.h&&Math.abs(x-o.x)<o.r+.04&&Math.abs(z-o.z)<o.r+.04)o.h=y}}
  const P=L.filter(o=>o.h>.25),W=new Set(P.map(o=>o.q));for(let i=0;i<n;i++)own[i]=W.has(find(i))?1:0;P.own=own;return P};
// how far outside a floor a point lies
const gap=(f,x,z)=>{if(f.t==='r')return Math.hypot(Math.max(0,Math.abs(x-f.x)-f.hw),Math.max(0,Math.abs(z-f.z)-f.hd));if(f.t==='c')return Math.max(0,Math.hypot(x-f.x,z-f.z)-f.r);const px=x-f.x0,pz=z-f.z0,t=clamp((px*f.dx+pz*f.dz)/f.l)*f.l;return Math.max(0,Math.hypot(px-f.dx*t,pz-f.dz*t)-f.w)};

// ---- the open water
const SEA=DECL+WAVE+`varying vec3 w;uniform vec3 uTa;uniform sampler2D uN;uniform float uT,uFogY,uCut,uSunK;uniform vec3 uFogC,uFogD,uSky,uSunC,uCam,uPl,uSunD;
void main(){
  vec3 e=uCam-w;float D=length(e),ndv=e.y/D;vec2 x=w.xz,v=-e.xz/(length(e.xz)+1e-4);
  vec4 f=fld(x),n=texture2D(uN,x*.0117+vec2(uT*.0045,-uT*.0028));float d=shore(f),far=f.g*16.;
  // the Hush: thick over the canal, in thin veils over open water, and everywhere once it has left its place
  float veil=smoothstep(.50,.78,n.r*.7+n.g*.3)*mix(.10,.42,smoothstep(6.,26.,D)),m=mix(1.,max(f.b*.88,veil),uWK);
  vec3 mist=mix(uFogC*.70,uFogC*1.12+uSunC*.035,smoothstep(.25,.72,n.r));
  vec2 g=slopes(x,uT,v,calmAt(n),D);float s=dot(g,v);
  // what the water gives back: its own dark underfoot, the pale of the sky far off
  float fr=pow(1.-clamp(ndv,0.,1.),3.2);
  vec3 deep=uFogD*vec3(.50,.72,.70),pale=uFogC*vec3(.62,.80,.82);
  vec3 c=mix(deep,pale,clamp(fr*.95+(n.b-.5)*.06+(n.r-.5)*.30,0.,1.));
  // strokes: a facet that leans away shows sky, one that leans in shows the depth. soft within a pixel, never sharper than a brush
  float fw=fwidth(s)+.02,far1=exp(-D*.011);
  float nb=1.-smoothstep(5.,26.,D),t0=mix(.17,.25,nb),t1=mix(.36,.56,nb);
  float sh=s+hair*.30*nb,lt=smoothstep(t0-fw,t0+fw,sh),hi=smoothstep(t1-fw,t1+fw,sh),dk=smoothstep(t0-fw,t0+fw,-sh-.02);
  c=mix(c,uFogC*vec3(.62,.86,.84)+c*.35,lt*mix(.62,.45,nb)*far1);
  c=mix(c,uFogC*1.45+uSunC*.06,hi*mix(.70,.55,nb)*far1);
  c*=1.-.42*dk*far1;
  gl_FragColor=vec4(c,1.);
  // near a wall it gives back the wall
  c*=mix(.62,1.,smoothstep(0.,3.2,d<1.9?d:far));
  c+=vec3(1.,.55,.24)*f.a*(.035+.09*lt+.16*hi);
  // where it touches something: one bright line that breathes, and rings that leave it and fade
  float aw=fwidth(d);if(d<1.45&&D<60.){float bt=.5+.5*sin(uT*.9+n.g*9.+x.x*.35+x.y*.27),wob=s*.03+sin(x.x*1.9+x.y*2.3+uT*.5)*.018,q=d+wob,nr=1.-smoothstep(26.,60.,D),aa=aw*.9+.012;
  float ln=(1.-smoothstep(.010+aa*.3,.026+aa+.014*bt,abs(q-.03-.05*bt)))*(.30+.70*smoothstep(-.22,.12,s+(n.g-.5)*.3));
  float ph=q/.50-uT*.26,rg=smoothstep(.43-aa,.475,abs(fract(ph)-.5))*smoothstep(1.2,.25,q)*smoothstep(.12,.26,q)*smoothstep(.02,.20,s+.35*(n.g-.5))*clamp(1.6-aa*9.,0.,1.);
  c*=1.-.45*smoothstep(.45,.0,d);
  c=mix(c,uFogC*1.75+uSunC*.10,clamp(ln*.85+rg*.42,0.,1.)*nr);}
  if(uSunK>.01){vec3 H=normalize(e/D+uSunD);vec2 k=H.xz/H.y+g;c+=uSunC*uSunK*1.2*smoothstep(.2,.7,exp(-dot(k,k)*60.));}
  mist*=1.+.16*(smoothstep(-.25,.30,s)-.5)*far1;c=mix(c,mist,m);c=mix(c,uFogC,1.-exp(-max(0.,D-34.)*.0125));
  float sub=smoothstep(-.6,1.2,uFogY-1.2-uPl.y+.6)*uCut;float cov=1.;if(sub>0.){vec3 rd=-e/D,q3=uPl+vec3(0.,.8,0.)-uCam;float r=length(q3-rd*dot(q3,rd))+(n.r-.5)*2.5;cov=1.-sub*(1.-smoothstep(3.,9.5,r));cov+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uTa.y,vec2(.06711056,.00583715))))-.5)*.16*step(cov,.99);if(cov<.06)discard;}
  gl_FragColor=vec4(c,cov);}`;
const flat='varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';

// ---- a lamp on the water: a strip on the line from its foot to the viewer, lit wherever a ripple leans the right way
const NS=28;
const STV=`attribute vec4 iL,iC;uniform float uY;uniform vec3 uCam;varying vec2 w;varying vec4 vC;varying vec3 vL;
void main(){vec2 C=uCam.xz,l=iL.xz-C;float L=length(l)+1e-3,hc=max(.2,uCam.y-uY),H=iL.y-uY,k=.62*L,S=hc+H;vec2 d=l/L,q=vec2(-d.y,d.x);
  float a=S+k,b=S-k,t0=(a-sqrt(max(0.,a*a-4.*k*hc)))/(2.*k),t1=(-b+sqrt(b*b+4.*k*hc))/(2.*k),t=mix(t0,t1,position.y);
  float rv=length(vec2(L*t,hc)),rl=length(vec2(L*(1.-t),H)),lat=.24*(hc*rl+H*rv)/(rl+rv);
  vec2 p=C+d*L*t+q*position.x*lat;w=p;vC=iC;vL=iL.xyz;gl_Position=iC.w<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,uY+.015,p.y,1.);}`;
const STF=DECL+WAVE+`varying vec2 w;varying vec4 vC;varying vec3 vL;uniform sampler2D uN;uniform float uY,uT;uniform vec3 uCam;
void main(){vec2 p=w-uCam.xz,o=vL.xz-w;float hc=uCam.y-uY,H=vL.y-uY,iv=inversesqrt(dot(p,p)+hc*hc),il=inversesqrt(dot(o,o)+H*H),D=1./iv;
  vec2 v=p/(length(p)+1e-4),q=vec2(-v.y,v.x),g=slopes(w,uT,v,calmAt(texture2D(uN,w*.0117+vec2(uT*.0045,-uT*.0028))),D),need=(o*il-p*iv)/(hc*iv+H*il);
  float a=dot(need,v),b=dot(need,q),sa=dot(g,v),sb=dot(g,q),r=abs(a);
  // near the mirror point nearly all of it is lit, towards the ends only what leans far enough
  float e=-sa*a/(r+.04)-r*1.25+.17+hair*.22*(1.-smoothstep(4.,16.,D)),I=e*3.2+.95-sq((b+sb*.20)*15.),soft=exp(-a*a*9.-b*b*90.);
  float fw=fwidth(I)*.7+.08,k=smoothstep(.62-fw,.62+fw,I),k2=smoothstep(1.02-fw,1.02+fw,I);
  float fr=.22+.78*sq(1.-hc*iv),fade=exp(-max(0.,D-20.)*.011)*vC.w*fr;vec4 f=fld(w);fade*=1.-max(f.b*uWK,1.-uWK);
  vec3 c=vC.rgb*(k*.55+k2*.75+soft*.10);gl_FragColor=vec4(c*fade,0.);}`;
// a post on the water: dark, upside down, on the same line, and pulled apart by every ripple further from its foot
const NP=40;
const PLV=`attribute vec4 iP;uniform float uY;uniform vec3 uCam;varying vec2 w;varying vec3 q;
void main(){vec2 F=iP.xz-uCam.xz;float L=length(F)+1e-3,hc=max(.2,uCam.y-uY),h=position.y*iP.w,k=hc/(hc+h);vec2 d=F/L;q=vec3(position.x*2.4,position.y,L);
  vec2 p=uCam.xz+F*k+vec2(-d.y,d.x)*position.x*2.4*iP.y*k;w=p;gl_Position=iP.w<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,uY+.01,p.y,1.);}`;
const PLF=DECL+WAVE+`varying vec2 w;varying vec3 q;uniform float uT;uniform vec3 uCam;
void main(){vec2 v=normalize(w-uCam.xz),g=slopes(w,uT,v,.8,q.z);float s=dot(g,v),l=dot(g,vec2(-v.y,v.x));
  float a=abs(q.x+l*(.5+1.5*q.y)),b=(1.-smoothstep(.75,1.15,a))*(1.-smoothstep(.1,.45,s+q.y*.55-.18))*(1.-smoothstep(.55,1.,q.y));b*=(1.-smoothstep(26.,55.,q.z));vec4 f=fld(w);b*=1.-max(f.b*uWK,1.-uWK);
  gl_FragColor=vec4(mix(vec3(1.),vec3(.30,.27,.29),b*.85),1.);}`;
// where a post stands in it: a dark foot, one bright broken line that breathes, and two rings that leave it. in a current they are drawn out behind
const RGV=`attribute vec4 iP;uniform float uY;uniform vec4 uWV;uniform vec2 uRun;varying vec2 w,o;varying float r,id;void main(){r=iP.y;id=fract(sin(iP.x*12.9+iP.z*7.82)*437.);float R=r+1.15;vec2 p=vec2(position.x,position.y*2.-1.)*R;if(uRun.x!=0.){float u=dot(p,uRun);p+=uRun*(u>0.?u*1.6:0.);}o=p;w=iP.xz+p;gl_Position=iP.w<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w.x,uY+.012,w.y,1.);}`;
const RGF=DECL+WAVE+`varying vec2 w,o;varying float r,id;uniform float uT;uniform vec2 uRun;uniform vec3 uCam,uFogC,uSunC;
void main(){vec2 e=w-uCam.xz,v=normalize(e),g=slopes(w,uT,v,.9,length(e));float s=dot(g,v),D=length(e);vec2 p=o;if(uRun.x!=0.){float u=dot(p,uRun);p-=uRun*(u>0.?u*.62:0.);}
  float d=length(p)-r+sin(atan(p.y,p.x)*3.+uT*.6)*.012+s*.012,aa=length(e)*.0016+.004,b=.5+.5*sin(uT*.95+id*6.3),th=atan(p.y,p.x);
  float gp=smoothstep(-.35,.25,sin(th*2.+id*9.+uT*.13)+sin(th*3.-id*5.)*.6+s*1.5);
  float l=(1.-smoothstep(.012,.022+aa,abs(d-.03-.035*b)))*(.35+.65*gp);
  float ph=fract(uT*.21+id),R=0.;for(int i=0;i<2;i++){float f=fract(ph+float(i)*.5),q=.10+f*.95;float br2=smoothstep(.1,.7,sin(th*2.+id*20.+float(i)*2.4)+sin(th*5.+id*3.)*.4+s*2.);R=max(R,(1.-smoothstep(.008,.020+.016*f+aa,abs(d-q)))*pow(1.-f,1.4)*smoothstep(0.,.12,f)*br2);}
  float dk=(1.-smoothstep(-.02,.30,d))*.45,k=max(l*.85,R*.6);float a=1.-(1.-dk)*(1.-k),h=1.-smoothstep(22.,44.,D);vec4 f=fld(w);h*=1.-max(f.b*uWK,1.-uWK);
  gl_FragColor=vec4((uFogC*1.8+uSunC*.12)*k*h,a*h);}`;
// what floats: G.hulls holds {m: the mesh, l: half its length, w: half its beam}, bow and stern along its z. dark under the side, a line along it, and strokes spreading behind when it goes
G.hulls=[];const NH=3;
const HLV=`attribute vec4 iH,iK;uniform float uY;varying vec2 w,o;varying vec4 k;void main(){k=iK;vec2 p=vec2(position.x*(iK.y+2.6),(position.y*2.-1.)*(iK.x+2.)-iK.z*(1.-position.y)*7.);o=p;float c=cos(iH.w),s=sin(iH.w);w=iH.xz+vec2(p.x*c+p.y*s,-p.x*s+p.y*c);gl_Position=iK.x<.1?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w.x,uY+.013,w.y,1.);}`;
const HLF=DECL+WAVE+`varying vec2 w,o;varying vec4 k;uniform float uT;uniform vec3 uCam,uFogC,uSunC;
float hull(vec2 p){vec2 a=p/k.yx;float q=length(a);return q*(q-1.)/(length(a/k.yx)+1e-3);}
void main(){vec2 e=w-uCam.xz,v=normalize(e),g=slopes(w,uT,v,.9,length(e));float s=dot(g,v),D=length(e),c=cos(k.w),n=sin(k.w);vec2 vl=vec2(v.x*c-v.y*n,v.x*n+v.y*c);
  float d=hull(o+g*.012*step(0.,hull(o))),aa=D*.0016+.004,m=hull(o+vl*.55+g*.55),dk=(1.-smoothstep(-.05,.10,m+max(0.,s)*.5))*.62;dk=max(dk,(1.-smoothstep(0.,.3,d))*.5);
  float gp=smoothstep(-.5,.3,sin(o.y*2.3+uT*.3)+sin(o.y*5.1-uT*.2+o.x)*.5+s*2.),l=(1.-smoothstep(.014,.026+aa,abs(d-.05-.03*sin(uT*.9+o.y*.6))))*(.35+.65*gp);
  float f=fract(uT*.17),R=(1.-smoothstep(.010,.026+aa,abs(d-.1-f*.8)))*pow(1.-f,1.4)*smoothstep(0.,.15,f)*gp*smoothstep(-.25,.30,s+.05);
  float bk=k.x*.8-o.y,W=0.;if(k.z>.02){for(int i=0;i<3;i++){float a=abs(o.x)-k.y*.55-(bk-float(i)*1.1)*.27;W=max(W,(1.-smoothstep(.03,.11+aa,abs(a+s*.05)))*smoothstep(0.,1.2,bk-float(i)*1.1)*(1.-smoothstep(4.,12.,bk))*smoothstep(-.7,.5,sin(bk*1.9+float(i)*2.-uT*1.4)+sin(bk*.7+uT)*.4)*(1.-float(i)*.28));}W*=min(1.,k.z)*step(0.,d);}
  float q=max(max(l*.8,R*.55),W*.75),a=1.-(1.-dk)*(1.-q),h=(1.-smoothstep(30.,60.,D))*uWK*smoothstep(k.x+2.,k.x+1.2,o.y);
  float in_=1.-smoothstep(-.06-aa,-.06,d);/* the water does not run through the bottom boards */
  gl_FragColor=vec4(mix((uFogC*1.7+uSunC*.12)*q*h,vec3(.020,.015,.013),in_),mix(a*h,1.,in_));}`;
// ---- the canal under the quay. when the Hush is out of it there is still water: a hand deep over the paving, from the culverts down to the round pool, and black in the ditches beside it.
// uDF: r how far inside the water's edge a spot is, g how far from the nearest wall, a lamp light
const NLA=5,NW=5;
const DITCH=WAVE+`varying vec3 w;uniform sampler2D uN,uDF;uniform vec4 uDR,uLm[${NLA}];uniform vec3 uLn[${NLA}],uFogC,uFogD,uSunC,uSky,uCam,uPl,uTa;uniform float uT,uFogY,uCut,uDeep;uniform int uCount;uniform vec4 uZone,uWake[${NW}],uKick[${NW}];
void main(){vec2 x=w.xz;vec3 e=uCam-w;float D=length(e),ndv=clamp(e.y/D,0.,1.);vec2 v=-e.xz/(length(e.xz)+1e-4);vec4 f=texture(uDF,(x-uDR.xy)*uDR.zw),n=texture2D(uN,x*.031+vec2(uT*.004,-uT*.003));
  float in_=mix((f.r-.5)*4.+(n.b-.5)*.05,1.,uDeep),wall=f.g*4.;
  if(in_<-.62)discard;
  // hardly any wind down here. now and then a drop falls in
  vec2 g=slopes(x*1.35,uT*.6,v,.26+.30*n.g,D);vec2 c0=floor(x/2.7),cf=(fract(x/2.7)-.5)*2.7;float h1=fract(sin(dot(c0,vec2(41.3,17.7)))*4375.),h2=fract(h1*37.7),tm=uT*.16+h1,ag=fract(tm);vec2 cp=cf-(vec2(h2,fract(h2*51.))-.5)*1.3;float cr=length(cp),wr=ag*1.25,rp=exp(-sq((cr-wr)*16.))*(1.-ag)*(1.-ag)*step(.55,fract(sin(floor(tm)*7.3+h1*91.)*437.))*step(0.,in_);g+=cp/(cr+.02)*rp*.9;
  float s=dot(g,v),l=dot(g,vec2(-v.y,v.x)),fw=fwidth(s)+.02,fr=pow(1.-ndv,2.6);
  // the dark of the vault in it, and a little sky
  vec3 col=mix(uFogD*vec3(.20,.34,.34),uFogC*vec3(.34,.50,.50),clamp(fr*.8+(n.r-.5)*.35,0.,1.));
  col=mix(col,uFogC*vec3(.70,.98,.92),smoothstep(.16-fw,.16+fw,s+hair*.12)*.38);col*=1.-.4*smoothstep(.16-fw,.16+fw,-s);
  col*=mix(.55,1.,smoothstep(0.,1.6,wall));
  vec2 p=-e.xz;float iv=1./D;vec3 lm=vec3(0.);for(int i=0;i<${NLA};i++){vec2 o=uLm[i].xz-x;float H=uLm[i].y-w.y;float il=inversesqrt(dot(o,o)+H*H);vec2 nd=(o*il-p*iv)/(e.y*iv+H*il);float a=dot(nd,v),b=dot(nd,vec2(-v.y,v.x)),r=abs(a);float I=(-s*a/(r+.04)-r*1.25+.17)*3.2+.95-sq((b+l*.25)*11.);float aa=fwidth(I)*.7+.10;lm+=uLn[i]*uLm[i].w*(smoothstep(.62-aa,.62+aa,I)*.55+smoothstep(1.02-aa,1.02+aa,I)*.6+exp(-a*a*8.-b*b*50.)*.09+.030*il*il*9.);}
  col+=lm*(.25+.75*fr);
  float dp=clamp(in_,0.,3.),al=smoothstep(0.,.05,in_)*mix(.50,.90,max(smoothstep(0.,1.5,dp),fr));
  // the edge: a bright thread on the water's side, wet stone on the other
  float aw=fwidth(in_)*.7+.004,th=1.-smoothstep(.010,.022+aw,abs(in_-.035-.02*sin(uT*.8+x.x*1.7+x.y)));th=max(th*(1.-uDeep),(1.-smoothstep(.010,.026+D*.0015,abs(wall-.045-.02*sin(uT*.8+x.x+x.y*1.3)))));
  float vis=smoothstep(-.35,.25,s*2.+n.g-.45);col=mix(col,uFogC*1.35+uSunC*.05,th*.55*vis);col+=uFogC*rp*.55*smoothstep(-.2,.3,s);
  float wet=(1.-smoothstep(-.05,-.60,in_))*.50;col=mix(vec3(0.),col,al/max(al,1e-3)*step(0.,in_));al=max(al,wet*(1.-al)+al);
  // A dark trough behind the wet brush edge. Both stay on the paving where the boot landed.
  if(uDeep<.5&&uCount>0&&in_>0.&&D<19.&&all(lessThan(abs(x-uZone.xy),uZone.zw))){
    float light=0.,dark=0.,aa=.013+D*.0022;
    for(int i=0;i<${NW};i++){if(i==uCount)break;
      vec4 a=uWake[i];vec2 p=x-a.xz;if(abs(w.y-a.y)>.15||dot(p,p)>sq(a.w+.19))continue;
      vec4 b=uKick[i];float t=dot(p,b.xy),h=dot(p,vec2(b.y,-b.x)),d=length(vec2(t*.91,h))+s*.13+hair*.055-a.w;
      float wave=s*3.1+hair*2.1+(h*h-t*t+.83*t*h)/(a.w*a.w+.02),dry=smoothstep(-.43,.30,wave);
      float tick=smoothstep(-.45,.58,h*1.7-t-wave*1.35);
      float k=(1.-smoothstep(.005,aa+.016,abs(d)))*(.08+.92*dry);
      k+=.42*(1.-smoothstep(.002,aa+.006,abs(d+b.w+hair*.045)))*tick;
      light=max(light,k*b.z);dark=max(dark,b.z*(1.-smoothstep(.014,aa+.047,abs(d+.041))));}
    float fade=(1.-smoothstep(11.,19.,D))*smoothstep(.012,.10,in_);
    col=col*(1.-dark*.58*fade)+(uFogC*vec3(1.45,1.95,1.87)+uSunC*.05)*light*fade;}
  float m=smoothstep(uFogY+3.7,uFogY-.7,w.y);float sub=smoothstep(-.6,1.2,uFogY-1.2-uPl.y+.6)*uCut;m*=1.-.86*sub*(1.-smoothstep(2.5,11.,distance(w,uPl)));al*=1.-m;col=mix(col,uFogC,(1.-exp(-max(0.,D-16.)*.0065)));
  gl_FragColor=vec4(col*al,al);}`;
const LINE=[[-14,58.6],[-13,61.6],[-8.4,64.3],[-3,65.9],[2.5,66.9],[8,68.1],[13,69.6],[17.5,70.5]],POOL=[17.5,70.5];
// where the water stands on the paving
const wade=(x,z)=>{let d=1e9;for(let i=0;i+1<LINE.length;i++){const[a,b]=LINE[i],[c,e]=LINE[i+1],l=(c-a)**2+(e-b)**2,t=clamp(((x-a)*(c-a)+(z-b)*(e-b))/l);d=Math.min(d,Math.hypot(x-a-(c-a)*t,z-b-(e-b)*t))}const n=fbm(x*.33+3,z*.33+8)-.5,m=fbm(x*1.3,z*1.3+4)-.5;
  return Math.max(1.55+n*3.4+m*.7-d,7.9+n*4.2+m*.8-Math.hypot(x-POOL[0],z-POOL[1]),(n-.075)*7+m*.9)};
// paper money and duckweed on it. drawn with dice of its own, so that nothing else in the city moves
G.ext.build.push(({k})=>{const r0=k.rnd,Q=RNG(5521);k.rnd=Q;const fl=G.floors.filter(f=>f.area==='canal'&&f.t!=='s');const on=(x,z)=>{for(const f of fl)if(G.inF(f,x,z,-.3))return f.y+.034+(f.i%9)*.004;return null};
  for(let i=0,n=0;i<4000&&n<260;i++){const x=lerp(-22,28,Q()),z=lerp(58,81,Q()),y=on(x,z);if(y===null)continue;const w=wade(x,z);if(w<.05)continue;const near=clamp(1-(w-.05)/1.1);if(Q()>.12+.88*near*near)continue;n++;
    if(n%4===0){const a=Q()*TAU,s=.06+Q()*.035,c=Math.cos(a)*s,d=Math.sin(a)*s;k.quad([x-c+d,y+.012,z-d-c],[x+c+d,y+.012,z+d-c],[x+c-d,y+.012,z+d+c],[x-c-d,y+.012,z-d+c],k.col(0xc4baa0,.1),0)}
    else for(let j=0,m=2+Q()*7;j<m;j++){const a=Q()*TAU,q=Q()*.24,s=.018+Q()*.024,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q,b=Q()*TAU,P=t=>[px+Math.cos(b+t)*s,y+.010,pz+Math.sin(b+t)*s*.85];k.quad(P(2.1),P(.5),P(-1.0),P(-2.6),k.col([0x5f7f52,0x72915a,0x4c6b50][j%3],.1),0)}}
  k.rnd=r0});
G.initWater=function(sc){const U=G.U;
  const nil=new T.DataTexture(new Uint8Array([255,255,0,0]),1,1,T.RGBAFormat);nil.needsUpdate=true;
  Object.assign(U,{uWS:{value:waveTex()},uWF:{value:nil},uWR:{value:new T.Vector4(0,0,1,1)},uWK:{value:1},uWV:{value:new T.Vector4(.02,.03,1,0)}});
  const sea=G.sea=new T.Mesh(new T.PlaneGeometry(700,700,1,1).rotateX(-PI/2),new T.ShaderMaterial({uniforms:U,vertexShader:flat,fragmentShader:SEA}));sea.material.alphaToCoverage=true;sc.add(sea);
  // strips
  const g=new T.InstancedBufferGeometry(),N=14,ps=[],ix=[];for(let i=0;i<=N;i++)ps.push(-1,i/N,0,1,i/N,0);for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new T.BufferAttribute(new Float32Array(ps),3));g.setIndex(ix);
  const L=new T.InstancedBufferAttribute(new Float32Array(NS*4),4),C=new T.InstancedBufferAttribute(new Float32Array(NS*4),4);L.setUsage(T.DynamicDrawUsage);C.setUsage(T.DynamicDrawUsage);g.setAttribute('iL',L);g.setAttribute('iC',C);g.instanceCount=NS;
  const uY={value:0},st=G.streaks=new T.Mesh(g,new T.ShaderMaterial({uniforms:{...U,uY},vertexShader:STV,fragmentShader:STF,side:T.DoubleSide,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));st.frustumCulled=false;st.renderOrder=1;sc.add(st);
  const pg=new T.InstancedBufferGeometry();pg.setAttribute('position',g.attributes.position);pg.setIndex(ix);const PA=new T.InstancedBufferAttribute(new Float32Array(NP*4),4);PA.setUsage(T.DynamicDrawUsage);pg.setAttribute('iP',PA);pg.instanceCount=NP;
  const pm=new T.Mesh(pg,new T.ShaderMaterial({uniforms:{...U,uY},vertexShader:PLV,fragmentShader:PLF,side:T.DoubleSide,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));pm.frustumCulled=false;pm.renderOrder=1;st.renderOrder=2;sc.add(pm);let posts=[];
  const rg=new T.Mesh(pg,new T.ShaderMaterial({uniforms:{...U,uY,uRun:{value:new T.Vector2()}},vertexShader:RGV,fragmentShader:RGF,side:T.DoubleSide,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));rg.frustumCulled=false;rg.renderOrder=1.5;sc.add(rg);
  const hg=new T.InstancedBufferGeometry();hg.setAttribute('position',g.attributes.position);hg.setIndex(ix);const HA=new T.InstancedBufferAttribute(new Float32Array(NH*4),4),HB=new T.InstancedBufferAttribute(new Float32Array(NH*4),4);hg.setAttribute('iH',HA);hg.setAttribute('iK',HB);hg.instanceCount=NH;
  const hm=new T.Mesh(hg,new T.ShaderMaterial({uniforms:{...U,uY},vertexShader:HLV,fragmentShader:HLF,side:T.DoubleSide,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));hm.frustumCulled=false;hm.renderOrder=2.5;sc.add(hm);const hd=new T.Euler(0,0,0,'YXZ');let ht=0;
  const hulls=()=>{const t=U.uT.value,dt=clamp(t-ht,.001,.2);ht=t;let n=0;for(const h of G.hulls){const m=h.m;if(!m.visible||!m.parent||n>=NH)continue;const p=m.position,v=h.x==null||t-h.t>.5?0:Math.hypot(p.x-h.x,p.z-h.z)/dt;h.v=lerp(h.v||0,Math.min(v,3),.08);h.x=p.x;h.z=p.z;h.t=t;hd.setFromQuaternion(m.quaternion);let a=hd.y;if(h.f)a+=PI;HA.array.set([p.x,0,p.z,a],n*4);HB.array.set([h.l,h.w,clamp(h.v/1.6),a],n*4);n++}hg.instanceCount=n;for(;n<NH;n++)HB.array[n*4]=0;HA.needsUpdate=HB.needsUpdate=true;return hg.instanceCount};
  // the canal's own pieces; they hang on the city and go when it goes
  const dU={...U,uCount:{value:0},uZone:{value:new T.Vector4()},uWake:{value:Array.from({length:NW},()=>new T.Vector4())},uKick:{value:Array.from({length:NW},()=>new T.Vector4())},uDF:{value:nil},uDR:{value:new T.Vector4(0,0,1,1)},uLm:{value:Array.from({length:NLA},()=>new T.Vector4(0,-99,0,0))},uLn:{value:Array.from({length:NLA},()=>V3())},uWV:{value:new T.Vector4(.02,.05,1,0)}};
  const wetMat=deep=>new T.ShaderMaterial({uniforms:{...dU,uDeep:{value:deep}},vertexShader:flat,fragmentShader:DITCH,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
  G.hook('warm',w=>{const m=wetMat(0);m.side=T.DoubleSide;w.show(new T.Mesh(new T.PlaneGeometry(),m))},'*');
  let canal=null,dl=[];const cn=G.canal=new T.Group();cn.renderOrder=1;sc.add(cn);
  // Watch solved ankles, including the second half of a roll. Footstep audio fires before IK.
  const wakes=[],spray=[],foam=[1.35,1.93,1.89],sole=V3();
  let feet=new WeakMap(),owner;
  const still=()=>{feet=new WeakMap();owner=null;wakes.length=dU.uCount.value=0;for(const p of spray)if(p.c===foam)p.t=0;spray.length=0};
  const touch=(a,x,y,z,k,side)=>{
    if(wade(x,z)<.055)return;
    const self=a===G.P,t=G.time,dx=Math.sin(a.yaw),dz=Math.cos(a.yaw);
    if(wakes.length>=NW){const j=wakes.findIndex(q=>!q.self);if(!self&&(j<0||t-wakes[j].t<.40))return;wakes.splice(j<0?0:j,1)}
    wakes.push({x,y,z,dx,dz,k:self?k:k*.65,t,self});
    if(!self||k<.55||G.cam.position.distanceToSquared(sole)>225)return;
    // A few short arcs, using the existing particle buffer. No random draws.
    for(let i=0;i<5;i++){
      const b=a.yaw+side*(i*1.28+.82),c=Math.sin(b),s=Math.cos(b),h=k*(1.38+(i*7%5)*.21),r=k*(.94+(i*3%5)*.15);
      spray.push(G.spark(x+c*.08,y+.055,z+s*.08,c*r-.28*dx,h,s*r-.28*dz,h*.20,.085+.018*(i%3),foam,0,{g:9.8,dr:0}))}};
  const track=a=>{
    const r=a.rig;if(!r?.feet||!a.vis||a.dead||a.state==='blink'||a.def.quad||a.y>-4.5||a.y<-7)return;
    let f=feet.get(a);if(!f||G.time-f.t>.11||(a.x-f.x)**2+(a.z-f.z)**2>2){f={peak:[0,0],dn:[0,0],hit:-1};feet.set(a,f)}
    f.t=G.time;f.x=a.x;f.z=a.z;
    for(let i=0;i<2;i++){
      r.world(i?14:11,0,0,0,sole);const {x,z}=sole,h=sole.y-r.d.ank*r.s,dn=r.gait>.5&&r.feet[i].dn;
      const start=dn&&!f.dn[i]&&a.mvd>.9;f.dn[i]=dn;
      for(const q of canal.fl)if(G.inF(q,x,z)){
        const y=G.yF(q,x,z),d=h-y;
        if(d>.039)f.peak[i]=Math.max(f.peak[i],d);
        else{const lift=f.peak[i];f.peak[i]=0;
          if((lift>.072||start)&&d>-.065&&Math.abs(a.y-y)<.15&&G.time-f.hit>.09&&U.uFogY.value-LOW<y+.07){
            f.hit=G.time;touch(a,x,y,z,clamp(.25+lift*1.7+Math.min(5,a.mvd||0)*.065),i?1:-1)}}
        break}
    }};
  G.hook('tick',M=>{if(!canal)return;const p=M.p;
    if(!p||M.riding||p.y>-4.5){if(owner)still();return}
    const was=feet.get(p);
    if(owner&&(owner!==p.uid||was&&(was.x-p.x)**2+(was.z-p.z)**2>2))still();
    owner=p.uid;while(wakes.length&&G.time-wakes[0].t>.83)wakes.shift();
    for(let i=spray.length-1;i>=0;i--)if(spray[i].t<=0||spray[i].c!==foam)spray.splice(i,1);
    track(p);if(M.fight)for(const a of G.actors)if(a!==p&&a.def.base&&(a.x-p.x)**2+(a.z-p.z)**2<121)track(a)},'*');
  G.hook('rest',still,'*');G.hook('respawn',still,'*');
  const ripples=p=>{let n=0,x0=1e6,x1=-1e6,z0=1e6,z1=-1e6;
    for(const a of wakes){const {x,y,z,dx,dz,k}=a,u=(G.time-a.t)/.83;
      if(u<0||u>=1||(p.x-x)**2+(p.z-z)**2>361||U.uFogY.value-LOW>y+.07)continue;
      const radius=.105+(.42+.53*k)*u*(1.58-.58*u),margin=radius+.19;
      x0=Math.min(x0,x-margin);x1=Math.max(x1,x+margin);z0=Math.min(z0,z-margin);z1=Math.max(z1,z+margin);
      dU.uWake.value[n].set(x,y+.05,z,radius);
      dU.uKick.value[n++].set(dx,dz,k*(1-u)*(1-u)*smooth(0,.045,u),.082+u*.18)}
    if(n)dU.uZone.value.set((x0+x1)*.5,(z0+z1)*.5,(x1-x0)*.5,(z1-z0)*.5);dU.uCount.value=n};
  const dig=k=>{still();for(const m of[...cn.children]){cn.remove(m);m.geometry.dispose();m.material.dispose()}dl=[];canal=null;if(dU.uDF.value!==nil){dU.uDF.value.dispose();dU.uDF.value=nil}const fl=G.floors.filter(f=>f.area==='canal'&&f.y<-5&&(f.t!=='s'||f.y1<-5&&f.y0<-5));if(!fl.length)return;
    const Y=-6.62,cf=G.floors.filter(f=>f.area==='canal'),o=field(k,Y,[-36,31,50,92],.125,{lamps:0,/* the sides of one slab under the top of the next are no shore */under:(x,z)=>cf.some(f=>G.inF(f,x,z,-.3)&&G.yF(f,x,z)>Y)});for(let j=0;j<o.H;j++)for(let i=0;i<o.W;i++){const q=(j*o.W+i)*4,x=o.x0+(i+.5)*o.px,z=o.z0+(j+.5)*o.px;o.d[q+1]=clamp((o.d[q]/255*2.4-.36)/4)*255;o.d[q]=clamp(.5+wade(x,z)/4)*255}o.t.needsUpdate=true;dU.uDF.value=o.t;dU.uDR.value.set(...o.r);canal=o;o.fl=fl;
    const put=(geo,y,deep)=>{const m=new T.Mesh(geo,wetMat(deep));m.position.y=y;m.renderOrder=1;cn.add(m)},quad=P=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P.flat()),3));g.setIndex([0,1,2,0,2,3]);return g};
    put(quad([[-36,0,92],[31,0,92],[31,0,50],[-36,0,50]]),Y,1);
    for(const f of fl){const a=.034+(f.i%9)*.004;if(f.t==='r')put(quad([[f.x-f.hw,0,f.z+f.hd],[f.x+f.hw,0,f.z+f.hd],[f.x+f.hw,0,f.z-f.hd],[f.x-f.hw,0,f.z-f.hd]]),f.y+a,0);else if(f.t==='c')put(new T.CircleGeometry(f.r,40).rotateX(-PI/2).translate(f.x,0,f.z),f.y+a,0);else{const rise=f.y1-f.y0,n=Math.abs(rise)<.3?1:Math.max(2,Math.round(Math.abs(rise)/.21)),L=f.l/n,W=f.w;for(let i=0;i<n;i++){const p=(t,s)=>[f.x0+f.dx*t+f.dz*s,0,f.z0+f.dz*t-f.dx*s];put(quad([p(L*i,-W),p(L*i,W),p(L*(i+1),W),p(L*(i+1),-W)]),(n>1?f.y0+rise*(i+.5)/n:f.y0)+a+.012,0)}}}
    for(const m of cn.children)m.material.side=T.DoubleSide;
    dl=k.lamps.filter(l=>l.y<-3.5).map(l=>({x:l.x,y:l.y,z:l.z,c:l.c,w:0}))};
  G.canalTick=()=>{const p=G.cam.position,on=!!canal&&(U.uFogY.value<-4.5||G.P&&G.P.y<-2.6)&&Math.hypot(p.x+2,p.z-68)<75;cn.visible=on;if(!on)return;ripples(p);for(const l of dl)l.q=Math.hypot(l.x-p.x,l.z-p.z);dl.sort((a,b)=>a.q-b.q);for(let i=0;i<NLA;i++){const l=dl[i],a=dU.uLm.value[i];if(!l){a.w=0;continue}const e=dl[NLA],k=e?smooth(0,2.5,e.q-l.q):1;a.set(l.x,l.y,l.z,k);dU.uLn.value[i].set(...l.c)}};
  const m0=G.Kit.prototype.meshes;G.Kit.prototype.meshes=function(){if(this===G.kit){lay(this);dig(this)}return m0.call(this)};
  let lamps=[],turn=0;const dir=new T.Vector3(),was=new T.Vector3();
  const lay=k=>{const t0=performance.now();let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const f of G.floors){x0=Math.min(x0,f.bb[0]);x1=Math.max(x1,f.bb[1]);z0=Math.min(z0,f.bb[2]);z1=Math.max(z1,f.bb[3])}const M=22,Y=-1.4-LOW,run=G.city==='xuan'?[-.92,.39]:null;
    const o=field(k,Y,[x0-M,x1+M,z0-M,z1+M],.25,{pool:G.floors.filter(f=>f.y<Y)});if(U.uWF.value!==nil)U.uWF.value.dispose();U.uWF.value=o.t;U.uWR.value.set(...o.r);U.uWV.value.set(...(run?[run[0]*.85,run[1]*.85,1.04,0]:[.03,.045,1,0]));G.waterField=o;posts=o.P;rg.material.uniforms.uRun.value.set(...(run||[0,0]));
    lamps=k.lamps.filter(l=>l.y>Y+.3&&Math.max(...l.c)>.12).map(l=>({x:l.x,y:l.y,z:l.z,c:l.c,b:Math.max(...l.c),w:0,see:0}));G.waterMs=performance.now()-t0};
  // which lamps, seen from here, lie on the water at all, and whether anything stands between a lamp and the spot where it would show
  // Keep a stable prefix so a tie is resolved by the order in the city, just as in a full sort.
  const ask=new Uint8Array(NS+3),Q=new Uint32Array(NP),dist=new Float64Array(NP);
  G.waterTick=()=>{G.canalTick();const cam=G.cam,p=cam.position,F=U.uFogY.value;let y=F-LOW;/* never level with the stones underfoot: the two would fight over every pixel */for(const o of[-6,-6.5,G.focus?G.focus.y:0])if(Math.abs(y-o)<.07)y=o-.07;sea.position.set(Math.round(p.x),y,Math.round(p.z));
    U.uWK.value=1-smooth(.35,2.2,Math.abs(F+1.4));uY.value=y;cam.getWorldDirection(dir);if(was.distanceToSquared(p)>9)for(const l of lamps)l.k=0;was.copy(p);const hc=p.y-y,A=[];/* where the surface is opened round somebody under it, nothing lies on it */const open=smooth(-.6,1.2,F-1.2-U.uPl.value.y+.6)*U.uCut.value;st.visible=pm.visible=rg.visible=hm.visible=U.uWK.value>0&&hc>.3&&open<.6;if(!hulls())hm.visible=false;if(!st.visible)return;
    let count=0;
    for(let i=0;i<posts.length;i++){
      const o=posts[i],dx=o.x-p.x,dz=o.z-p.z;
      if(Math.abs(dx)>=55||Math.abs(dz)>=55||dx*dir.x+dz*dir.z<=-3)continue;
      const d=Math.hypot(dx,dz);if(d>=55||count===NP&&d>=dist[NP-1])continue;
      let j=Math.min(count,NP-1);
      while(j&&d<dist[j-1]){dist[j]=dist[j-1];Q[j]=Q[j-1];j--}
      dist[j]=d;Q[j]=i;if(count<NP)count++
    }
    for(let i=0;i<NP;i++){const o=i<count?posts[Q[i]]:null;PA.array[i*4+3]=o?o.h*Math.min(1,(NP-i)/6):0;if(o){PA.array[i*4]=o.x;PA.array[i*4+1]=o.r;PA.array[i*4+2]=o.z}}
    PA.needsUpdate=true;pg.instanceCount=count;pm.visible=rg.visible=count>0;
    const afloat=G.floatLights,total=lamps.length+(afloat?.length||0);
    for(let i=0;i<total;i++){const l=i<lamps.length?lamps[i]:afloat[i-lamps.length],dx=l.x-p.x,dz=l.z-p.z,L=Math.hypot(dx,dz),H=l.y-y,t=hc/(hc+H);l.s=0;if(L>150||L<.5)continue;if((dx*dir.x+dz*dir.z)*t<-3)continue;l.mx=p.x+dx*t;l.mz=p.z+dz*t;l.s=l.b/(6+L*t+L*.25);A.push(l)}
    const n=Math.min(NS,A.length);
    for(let i=1;i<A.length;i++){
      const l=A[i];if(i>=NS&&l.s<=A[NS-1].s)continue;
      let j=Math.min(i,NS-1);
      while(j&&l.s>A[j-1].s){A[j]=A[j-1];j--}
      A[j]=l
    }
    let tests=0;
    for(let i=0;i<n;i++)if(!A[i].k)ask[tests++]=i;
    for(let i=0;i<3&&n;i++)ask[tests++]=turn++%n;
    for(let j=0;j<tests;j++){const l=A[ask[j]];let v=1;const X=l.x-l.mx,Yy=l.y-y,Z=l.z-l.mz,r=Math.hypot(X,Yy,Z),e=Math.min(60,r/.5|0);for(let i=1;i<e-2;i++){const u=i/e;if(u*r<.7)continue;if(G.solid(l.mx+X*u,y+Yy*u,l.mz+Z*u)){v=0;break}}l.see=v;l.k=1}
    for(let i=0;i<NS;i++){const l=i<n?A[i]:null;if(!l){C.array[i*4+3]=0;continue}const w=l.see*(n<NS?1:smooth(0,.25,1-i/NS));l.w+=(w-l.w)*(l.k===1?1:.12);l.k=2;L.array[i*4]=l.x;L.array[i*4+1]=l.y;L.array[i*4+2]=l.z;for(let c=0;c<3;c++)C.array[i*4+c]=l.c[c]*Math.min(1,1.25/l.b);C.array[i*4+3]=l.w*(1-smooth(.05,.55,open))}
    // Both shaders already put empty instances off-screen. Keep the rank, including gaps.
    let last=n;while(last&&C.array[last*4-1]===0)last--;
    g.instanceCount=last;st.visible=last>0;L.needsUpdate=C.needsUpdate=true};
};
}
