// Rendering: one lit surface shader for everything, fog sea, sky, bloom and grade
'use strict';
{
const T=THREE;
const MAT=G.MAT={plain:0,ashlar:1,pave:2,rock:3,wood:4,tile:5,metal:6,cloth:7,glow:8,bone:9,skin:10,earth:11,cobble:12,tile2:13,plate:14};

// tileable noise: r fbm, g blotches, b fine grain, a streaks
function noiseTex(){
  const N=256,d=new Uint8Array(N*N*4);
  const per=(x,y,f,s)=>{const X=x*f,Y=y*f,xi=Math.floor(X),yi=Math.floor(Y);let u=X-xi,v=Y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);
    const h=(a,b)=>hash2(((a%f)+f)%f+s*57,((b%f)+f)%f+s*131);
    return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N,k=(j*N+i)*4;
    let f=0,a=.5;for(let o=0,q=4;o<6;o++,q*=2){f+=per(x,y,q,o)*a;a*=.55}
    d[k]=clamp((f-.25)*1.7)*255;
    let g=per(x,y,5,9)*.6+per(x,y,11,10)*.4;d[k+1]=smooth(.25,.75,g)*255;
    d[k+2]=(per(x,y,64,11)*.6+per(x,y,128,12)*.4)*255;
    const X=x*32,xi=Math.floor(X);let u=X-xi;d[k+3]=clamp(lerp(hash2(xi,77),hash2((xi+1)%32,77),u)*.6+per(x,y,8,13)*.5-.05)*255;}
  const t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}

// the star chart on the vault: rings of declination, spokes of the lunar lodges, figures joined by thin lines
function starTex(){
  const N=2048,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,N,N);let sd=11;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  x.translate(N/2,N/2);const w=a=>`rgb(${a},${a},${a})`;x.lineCap='round';
  x.strokeStyle=w(46);x.lineWidth=2;for(const r of[.30,.52,.735,.93]){x.beginPath();for(let i=0;i<=360;i++){const a=i/180*PI,q=r*N/2*(1+Math.sin(a*7)*.0012);x[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}x.stroke()}
  x.strokeStyle=w(26);x.lineWidth=1.6;let an=0;for(let i=0;i<28;i++){an+=(.6+R()*.8)/28*TAU;x.beginPath();x.moveTo(Math.cos(an)*.3*N/2,Math.sin(an)*.3*N/2);x.lineTo(Math.cos(an)*.93*N/2,Math.sin(an)*.93*N/2);x.stroke()}
  const put=[];for(let k=0;k<620&&put.length<92;k++){const a=R()*TAU,r=Math.sqrt(R())*.97*N/2,X=Math.cos(a)*r,Y=Math.sin(a)*r;if(put.some(p=>Math.hypot(p[0]-X,p[1]-Y)<78))continue;put.push([X,Y])}
  for(const[X,Y]of put){let a=R()*TAU,px=X,py=Y;const n=2+Math.floor(R()*6),s=22+R()*26,pts=[[X,Y]],tu=(R()-.5)*1.5;for(let i=1;i<n;i++){a+=tu+(R()-.5)*1.1;px+=Math.cos(a)*s*(.6+R()*.7);py+=Math.sin(a)*s*(.6+R()*.7);pts.push([px,py])}
    x.strokeStyle=w(105);x.lineWidth=2;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));if(n>4&&R()<.45)x.closePath();x.stroke();for(const p of pts){x.fillStyle=w(0);x.beginPath();x.arc(p[0],p[1],7.6,0,7);x.fill();x.fillStyle=w(200+R()*55);x.beginPath();x.arc(p[0],p[1],3.6+R()*2,0,7);x.fill()}}
  for(let i=0;i<900;i++){const a=R()*TAU,r=Math.sqrt(R())*N/2;x.fillStyle=w(60+R()*90);x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,1+R()*.9,0,7);x.fill()}
  const p=x.getImageData(0,0,N,N).data,o=new Uint8Array(N*N);for(let i=0;i<o.length;i++)o[i]=p[i*4];const t=new T.DataTexture(o,N,N,T.RedFormat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;c.width=c.height=1;return t}
const NL=6;
const U=G.U={uN:{value:null},uStar:{value:null},uT:{value:0},uSunC:{value:V3(1.75,1.12,.66)},uSky:{value:V3(.12,.17,.29)},uGnd:{value:V3(.075,.11,.12)},uSunK:{value:0},uSunD:{value:V3(-.74,.42,.3).normalize()},
  uFogC:{value:V3(.15,.215,.225)},uFogD:{value:V3(.05,.072,.12)},uFogY:{value:-1.4},uFogK:{value:.0065},uPl:{value:V3()},uCam:{value:V3()},uCut:{value:1},uTg:{value:new THREE.Vector4()},uAr:{value:new THREE.Vector4()},uLow:{value:1.1},
  uLP:{value:Array.from({length:NL},()=>new T.Vector4(0,-99,0,1))},uLC:{value:Array.from({length:NL},()=>V3())},uGlow:{value:1},uWind:{value:1},uPipe:{value:0},uTa:{value:V3()}};

// one definition of the Hush colour, shared by the sea plane and everything sinking into it
const HUSH=`vec3 hush(vec2 xz,float D,vec3 F,vec3 S,float t,sampler2D n,float rp){float a=texture2D(n,xz*.012+vec2(t*.006,-t*.003)).r,b=texture2D(n,xz*.031+a*.12-vec2(t*.007,t*.002)).r;float h=a*.62+b*.38;vec3 c=mix(F*.66,F*1.12+S*.035,smoothstep(.25,.72,h));vec2 q=xz*vec2(.021,.034);float w=texture2D(n,q+vec2(b*.05+t*.0035,-t*.002)).g*6.+a*2.2;float e=abs(fract(w)-.5),fw=fwidth(w)+.0001;float l=(1.-smoothstep(.035+fw*.5,.06+fw*1.5,e))*clamp(1.4-fw*3.5,0.,1.)*smoothstep(.36,.58,b+.08*sin(w*3.))*rp;c+=(F*.75+vec3(.030,.026,.018))*l*exp(-D*.018);return mix(c,F,1.-exp(-max(0.,D-40.)*.012));}`;
const VS=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec4 aN; attribute vec4 aC; attribute vec4 aL;
#ifdef RAG
attribute vec3 aT; varying vec3 vT;
#endif
varying vec3 vW,vP,vNr; centroid varying vec4 vC; centroid varying vec4 vL; varying float vM;
uniform float uT,uWind;
#ifdef SKIN
uniform float uTelM; varying float vTl;
attribute vec3 aB; uniform vec4 uB[NB*3];
void bone(int i,float w,inout vec4 a,inout vec4 b,inout vec4 c){a+=uB[i*3]*w;b+=uB[i*3+1]*w;c+=uB[i*3+2]*w;}
#endif
void main(){
  vec3 p=position, n=aN.xyz; vP=position;
  #ifdef SKIN
    vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); int i0=int(aB.x+.5),i1=int(aB.y+.5); bone(i0,1.-aB.z,a,b,c); bone(i1,aB.z,a,b,c);
    vTl=uTelM>7.?(i0==2?.1:i0>14?.5:(i0==5||i0==8)?.3:0.):uTelM>1.5?((uTelM!=3.&&uTelM!=5.&&(i0==5||i0==9||i0==11)||uTelM>2.5&&uTelM<4.5&&(i0==8||i0==10||i0==12)||uTelM==5.&&(i0==2||i0==17||i0==19))?.34:0.):uTelM<.5?(i0==15?1.:(i0==8||i0==5)?.6:(i0==7||i0==4)?.24:0.):((i0==2||i0==16)?.85:(i0==1)?.15:0.);
    vec4 q=vec4(p,1.); p=vec3(dot(a,q),dot(b,q),dot(c,q)); n=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n));
    #ifdef SWAY
    p.xz+=vec2(sin(uT*2.1+p.y*3.),cos(uT*1.7+p.y*2.))*aL.a*.07;
    #endif
  #else
    float s=aL.a; if(s>0.){ float ph=p.x*.7+p.z*.9; p.z+=s*uWind*(sin(uT*1.5+ph+p.y*.8)*.22+sin(uT*3.7+ph*2.+p.y*1.7)*.07); p.x+=s*uWind*sin(uT*1.1+ph)*.12; }
  #endif
  vec4 worldPosition=modelMatrix*vec4(p,1.); vec3 transformedNormal=normalize(normalMatrix*n);
  vW=worldPosition.xyz; vNr=normalize(mat3(modelMatrix)*n); vC=aC; vL=vec4(aL.rgb*aL.rgb*4.,aN.w); vM=floor(aC.a*255./16.+.1);
  #ifndef SKIN
  vP=vW;
  #endif
  #ifdef RAG
  vT=aT;
  #endif
  gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
}`;
const FS=HUSH+`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#ifdef FADE
uniform float uFade;
#endif
uniform sampler2D uN; uniform float uT,uFogY,uFogK,uCut,uGlow,uPipe,uLow; uniform vec3 uSunC,uSky,uGnd,uFogC,uFogD,uPl,uCam; uniform vec4 uTg,uAr;
uniform vec4 uLP[${NL}]; uniform vec3 uLC[${NL}];
varying vec3 vW,vP,vNr; centroid varying vec4 vC; centroid varying vec4 vL; varying float vM;
#ifdef SKIN
uniform vec4 uFlash; uniform vec3 uRim; uniform float uDis,uTone,uTel,uPeel,uInk,uRip,uLit,uNear; uniform vec3 uTelC; varying float vTl;
#endif
#ifdef RAG
varying vec3 vT;
#endif
uniform vec3 uTa;
// uTa.x: read the paint a step finer than the pixels ask for, the gathering step averages the rest
#undef texture2D
#define texture2D(s,u) texture(s,u,uTa.x)
#if NUM_DIR_LIGHT_SHADOWS > 0
// eight taps on a spiral that turns a little every frame: half the price of the fixed grid, and no stairs along the edge
float shad(sampler2D m,vec2 sz,float bias,vec4 c){vec3 q=c.xyz/c.w;q.z+=bias;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;float a=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy+uTa.y*5.588238,vec2(.06711056,.00583715)))),s=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*2.1,t=float(i)*2.3999632+a;s+=step(q.z,unpackRGBAToDepth(textureLod(m,q.xy+vec2(cos(t),sin(t))*r/sz,0.)));}return s*.125;}
#endif
#ifdef QUILT
#define LIT 9.
uniform vec4 uQ; uniform float uBare,uHot,uFl;
#endif
#ifndef LIT
#define LIT .05
#endif
#ifdef SKIN
#define BUMP .5
#define SATK .96
#else
#define BUMP 1.05
#define SATK 1.18
#endif
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// running-bond blocks: x=joint, y=id, z=worn arris
vec3 blocks(vec2 uv,vec2 s,float g,float fw){ float r=floor(uv.y/s.y); float o=h1(vec2(r,3.7)); uv.x+=o*s.x*1.7; float c=floor(uv.x/s.x);
  float split=step(.72,h1(vec2(c,r+9.))); vec2 f=vec2(fract(uv.x/s.x),fract(uv.y/s.y)); float w=s.x; if(split>.5){float hf=step(.5,f.x);c+=hf*.5;f.x=fract(f.x*2.);w*=.5;}
  vec2 d=min(f,1.-f)*vec2(w,s.y); float e=min(d.x,d.y); float q=clamp(1.5-fw*(4.4/s.y),0.,1.);
  float m=(1.-smoothstep(g,g+max(.012,fw*1.1),e))*q; return vec3(m,mix(.5,h1(vec2(c*1.3,r)),q),mix(1.,smoothstep(g,g+.035,e),q)); }
const vec3 INK=vec3(.010,.012,.020);
const vec3 LIME=vec3(.50,.43,.33);
void main(){
  vec3 V=uCam-vW; float D=length(V); V/=D; float cov=1.;
  #ifdef RAG
  { // the hem is torn along its threads, and moth holes open near it
    float a=texture2D(uN,vec2(vT.x*.55,vT.y*.05+.13)).r,b=texture2D(uN,vec2(vT.x*1.7+.4,vT.y*.42)).r; float cut=1.-vT.z*(.12+1.25*max(0.,a-.28)); if(vT.y>cut||b>1.1-vT.z*.55*smoothstep(.35,1.,vT.y)) discard; }
  #endif
  #if !defined(SKIN)&&(!defined(CAPE)||defined(CLOTH))
  #ifdef CLOTH
  float lowY=.3;
  #else
  float lowY=uLow;
  #endif
  if(uCut>0. && vW.y>uPl.y+lowY){ vec3 L=uCam-uPl; float l=length(L); L/=l; vec3 q=vW-uPl; float t=dot(q,L); if(t>.7&&t<l){ float r=length(q-L*t); cov=smoothstep(.55,1.5,r); } if(D<2.4) cov=min(cov,smoothstep(.9,2.2,D));
    #ifndef QUILT
    if(uTg.w>.1){ vec3 M=uCam-uTg.xyz; float m=length(M); M/=m; vec3 g=vW-uTg.xyz; float u=dot(g,M); if(u>uTg.w*.8&&u<m) cov=min(cov,smoothstep(uTg.w*.6,uTg.w*1.15,length(g-M*u))); }
    #endif
    if(uAr.w>.01){ vec2 a=vW.xz-uAr.xy,b=uCam.xz-uAr.xy; float r=length(a),s=dot(a,b)/(r*length(b)+.01); cov=min(cov,1.-uAr.w*step(uAr.z,r)*smoothstep(.12,.42,s)); }
    if(cov<.99){ cov+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uTa.y,vec2(.06711056,.00583715))))-.5)*.16; if(cov<.06) discard; cov=min(cov,.9); } }
  #elif defined(FADE)
  cov=mix(1.,uFade,smoothstep(.45,.9,vW.y-uPl.y)); cov+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uTa.y,vec2(.06711056,.00583715))))-.5)*.16*step(cov,.99); if(cov<.06) discard; if(cov<.99) cov=min(cov,.9);
  #elif defined(SKIN)
  if(uNear>0.&&uCut>0.&&vW.y>uPl.y+.5){ vec3 L=uCam-uPl; float l=length(L); L/=l; vec3 q=vW-uPl-vec3(0.,.4,0.); float t=dot(q,L); if(t>.9&&t<l) cov=mix(1.,smoothstep(1.,2.6,length(q-L*t)),uNear); // a giant's sleeve is never between the lens and you
    if(cov<.99){ cov+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uTa.y,vec2(.06711056,.00583715))))-.5)*.16; if(cov<.06) discard; cov=min(cov,.9); } }
  float die=0.; if(uDis>0.){ float nn=texture2D(uN,vP.xy*.6+vP.z*.4).r; die=nn-(uDis*1.15-.05); if(die<0.) discard; }
  float brn=0.; if(uRip>0.&&vM>6.5&&vM<7.5){ float rr=texture2D(uN,vP.zy*.55+vP.x*.3).r*.72+texture2D(uN,vP.zy*2.1+vP.x*1.3+.4).r*.28; brn=rr-uRip; if(brn<0.) discard; brn=smoothstep(.075,.0,brn); }
  #endif
  vec3 N=normalize(vNr); vec3 a=abs(N); vec3 P=vP; vec2 uv=a.y>.6?P.xz:(a.x>a.z?P.zy:P.xy);
  vec3 fwP=fwidth(P); float FW=max(fwP.x,max(fwP.y,fwP.z)); float m=vM; vec3 alb=vC.rgb*vC.rgb; float spec=0.,gl=24.,h=0.,metal=0.,ln=0.,hat=1.; vec3 emi=vec3(0.); float ao=vL.a;
  #ifdef SKIN
  float inn=1.; if(dot(N,V)<0.){ N=-N; ao*=.4; inn=.15; }
  vec4 t1=texture2D(uN,(P.xy+P.zz*.7)*.24), t2=texture2D(uN,(P.xy+P.zz*.7)*1.03+.37), t3=texture2D(uN,vec2((P.x+P.z*.8)*1.7,P.y*.21));
  #else
  vec4 t1=texture2D(uN,uv*.11), t2=texture2D(uN,uv*.47+.37), t3=texture2D(uN,vec2(uv.x*.83,uv.y*.1)+.19);
  #endif
  vec3 N0=N; float rag=(t2.r-.5)*.62+(t2.b-.5)*.22; float lin=1.-FW*9.; lin=clamp(lin,0.,1.);
  if(m<.5){ alb*=.62+t1.r*.7; alb=mix(alb,alb*vec3(.62,.68,.66),smoothstep(.55,.9,t1.g)*.6); h=t2.r*.02; 
    #ifndef SKIN
    float c=smoothstep(.70,.715+FW,t1.r*.62+t2.r*.45); alb=mix(alb,LIME*.8,c*.55); alb*=1.-.45*(smoothstep(.665,.70,t1.r*.62+t2.r*.45)-c); h-=c*.012;
    #endif
  }
  else if(m<1.5){ // brick under lime plaster, and what is left of the painting on it
    float pn=t1.r*.52+t1.g*.26+t2.r*.26; float e=pn-.515; float pl=smoothstep(-.004-FW*.3,.006+FW*.5,e);
    vec3 b=blocks(uv+(t2.rg-.5)*.02,vec2(.42,.148),.005,FW); vec3 br=alb*(.34+.5*b.y)*(.6+t1.r*.6); br=mix(br,LIME*.34*(.4+alb.r*3.),b.x*.7); 
    vec3 ps=mix(alb*1.15,LIME*(.35+1.9*dot(alb,vec3(.33))),.62)*(.6+.62*t3.r)*(.8+.3*t2.r); float ck=abs(t1.r-t2.r*.42-.31); float cr=(1.-smoothstep(.003,.009+FW*.4,ck))*smoothstep(.3,.6,t1.a+t1.g*.3)*lin;
    float dirt=smoothstep(.95,.35,ao+(t3.r-.5)*.5); ps*=1.-.5*dirt; ps*=1.-cr*.72; ps*=1.+.28*smoothstep(.05,.0,e)*lin;
    br*=1.-.6*smoothstep(-.05,.0,e)*(1.-pl)*lin; alb=mix(br,ps,pl); h=mix(b.z*.012+t2.r*.012,.05+t2.r*.006,pl); }
  else if(m<2.5){ vec3 b=blocks(uv+(t1.gr-.5)*.07+(t2.gr-.5)*.03,vec2(.92,.62),.006,FW); alb*=(.72+.42*b.y)*(.6+t1.r*.7)*(.84+.3*t2.b); 
    float ck=abs(t1.r*.8-t2.r*.42-.2+(b.y-.5)*.3); float cw=clamp(fwidth(t1.r*.8-t2.r*.42),.003,.03); float cr=(1.-smoothstep(cw*.4,cw*1.6,ck))*(1.-.6*smoothstep(.008,.03,cw))*step(.4,b.y)*lin; float wr=smoothstep(.56,.66,t2.r+(1.-b.z)*.25); alb*=1.+.18*wr; alb=mix(alb,alb*.26,max(b.x,cr*.75)); h=b.z*.008+t2.r*.018;
    float wet=smoothstep(.62,.8,t1.g); spec=.16*wet; gl=70.; alb*=mix(1.,.62,wet); h*=1.-wet*.7; }
  else if(m<3.5){ // axe-cut strokes, malachite washed over the tops, ochre at the feet
    float r=t1.r*.7+t2.r*.3; float s1=texture2D(uN,vec2(uv.x*.31+t1.g*.12,uv.y*.055)).r; float up=smoothstep(.12,.72,N.y+(t1.r-.5)*.9); float g=dot(alb,vec3(.33)); up*=smoothstep(.36,.62,t1.r+(t2.r-.5)*.5); alb=mix(vec3(g)*vec3(1.22,.98,.72),vec3(g)*vec3(.62,1.02,.80),up)*(.45+r*.95); float st=smoothstep(.5,.545,s1+(t2.r-.5)*.34); alb*=1.-.5*st*(1.-up*.35); float mo=smoothstep(.62,.68,texture2D(uN,uv*.93).b)*up*lin; alb*=1.-.55*mo; h=r*.16+st*.03; }
  else if(m<4.5){ float w=.24; float c=floor(uv.x/w); float f=fract(uv.x/w); float e=min(f,1.-f)*w; float gp=(1.-smoothstep(.004,.014+FW,e))*clamp(1.5-FW*14.,0.,1.); float g=texture2D(uN,vec2(uv.x*1.9+c*.37,uv.y*.09+c*.71)).r; alb*=(.55+.75*g)*(.8+.38*h1(vec2(c,2.))); float gl2=smoothstep(.56,.6,g)-smoothstep(.62,.68,g); alb*=1.-.35*gl2*lin; alb*=1.-gp*.8; h=(1.-gp)*.02+g*.016; }
  else if(m<5.5){ vec2 q=uv/vec2(.27,.31); float r=floor(q.y); q.x+=mod(r,2.)*.5; float c=floor(q.x); vec2 f=fract(q)-vec2(.5,0.); float rd=length(vec2(f.x,max(0.,.42-f.y))); float fw=FW*3.; float vi=clamp(1.6-fw*2.4,0.,1.); float ed=smoothstep(.36,.47,rd)*vi; float id=h1(vec2(c,r)); alb*=(.6+.7*mix(.5,id,vi))*(.6+t1.r*.7); alb=mix(alb,alb*vec3(.55,1.05,.86),smoothstep(.55,.8,t1.g)*.5); alb*=1.-ed*.75; alb=mix(alb,alb*.35,step(.955,id)*vi); h=(1.-f.y)*.05-ed*.03; }
  else if(m<6.5){ // bronze: gilt worn to brown, verdigris running down it
    float s=t3.a; 
    #ifndef SKIN
    float g=dot(alb,vec3(.3,.59,.11)); vec3 bz=mix(alb,vec3(1.25,.82,.42)*g,.62); float pt=t1.r*.5+t3.r*.38+t2.r*.22; float v=smoothstep(.5,.535+FW,pt); float dp=smoothstep(.45,.5,pt)-v; alb=bz*(.5+.75*s); alb=mix(alb,vec3(.60,1.12,.86)*g*(.5+.7*t2.r),v*.86); alb*=1.-dp*.5; float ring=abs(fract(P.y/1.7+.13)-.5)*1.7; if(a.y<.5) alb*=1.-.55*(1.-smoothstep(.012,.026+FW,ring))*clamp(1.4-FW*9.,0.,1.);
    metal=.85*(1.-v); spec=.42*(1.-v*.9); gl=30.; h=t2.r*.01+v*.008;
    #else
    float v=smoothstep(.56,.6,t1.r*.55+t2.r*.5); alb*=.55+.75*t3.r; alb=mix(alb,alb*.42+vec3(.004,.012,.011),v*.6); alb*=1.+.5*(1.-smoothstep(.0,.03,abs(t2.r-.52)))*(1.-v); metal=.75*(1.-v*.6); spec=.36*(1.-v*.7); gl=34.; h=t2.r*.007;
    #endif
  }
  else if(m<7.5){ // silk: weave, and a woven roundel that only shows up close
    vec2 q=(P.xy+P.zz)*38.; float wv=(sin(q.x)*sin(q.y))*clamp(1.4-FW*27.,0.,1.); alb*=.62+t1.r*.62+wv*.06; alb*=.86+.28*t3.r;
    #if defined(SKIN)
    vec2 c=vec2(P.x+P.z*.6,P.y)*11.; c.x+=mod(floor(c.y),2.)*.5; vec2 f=fract(c)-.5; float rd=length(f); float rg=(1.-smoothstep(.02,.06+FW*9.,abs(rd-.34)))+(1.-smoothstep(.03,.06+FW*9.,abs(max(abs(f.x),abs(f.y))-.1)))*step(rd,.2); alb*=1.+.34*rg*clamp(1.3-FW*60.,0.,1.)*smoothstep(.35,.6,t1.r+t2.r*.2);
    #endif
    #ifdef QUILT
    { // a hundred garments cut square and sewn to one another
      vec2 qp=vec2(vT.x,vT.y*uQ.x); float sx=mix(uQ.w,1.,vT.y); float rw=floor(qp.y/1.24),X=qp.x+h1(vec2(rw,3.7+uQ.y))*2.1,cc=floor(X/1.9); vec2 S=vec2(1.9,1.24),f=vec2(fract(X/1.9),fract(qp.y/1.24))*S,lo=vec2(0.),hi=S;
      if(h1(vec2(cc+2.7,rw+uQ.y))<.84){ float mm=S.x*mix(.30,.70,h1(vec2(cc+8.3,rw+uQ.y))); if(f.x<mm) hi.x=mm; else { lo.x=mm; cc+=.5; } } if(h1(vec2(cc+4.1,rw+uQ.y+1.))<.74){ float mm=S.y*mix(.30,.70,h1(vec2(cc+6.9,rw+uQ.y+2.))); if(f.y<mm) hi.y=mm; else { lo.y=mm; rw+=.5; } }
      vec2 cf=f-lo,cz=hi-lo; vec2 cd=min(cf,cz-cf)*vec2(sx,1.)+(t2.rg-.5)*.012; float ce=min(cd.x,cd.y),id=h1(vec2(cc*1.31+.2,rw+uQ.y)),id2=h1(vec2(cc+5.1,rw*2.3+uQ.y)),al=cd.x<cd.y?qp.y:qp.x*sx;
      if(uBare>0.){ float g=id2*.90+.04+(t2.r-.5)*.10+min(ce*.22,.05); if(g<uBare) discard; }
      vec3 k=id<.30?vec3(.62,.58,.49):id<.46?vec3(.50,.47,.42):id<.60?vec3(.40,.35,.27):id<.70?vec3(.17,.30,.25):id<.80?vec3(.13,.20,.33):id<.85?vec3(.25,.10,.09):id<.92?vec3(.36,.26,.12):id<.955?vec3(.055,.053,.072):vec3(.34,.25,.26);
      vec2 g=vec2(cf.x*sx,cf.y); float pt=0.,fq=clamp(1.5-FW*26.,0.,1.);
      if(id2<.22) pt=smoothstep(.25,.30,abs(fract(g.x/.115)-.5)); else if(id2<.38){ vec2 z=fract(g/.165)-.5; float r=length(z),an=atan(z.y,z.x); pt=1.-smoothstep(.02,.06,abs(r-.27-.06*cos(an*4.))); pt+=1.-smoothstep(.07,.10,r); } else if(id2<.52){ vec2 z=abs(fract(g/.20)-.5); float d=abs(z.x+z.y-.5); pt=1.-smoothstep(.035,.06,d); } else if(id2<.60){ float z=g.y+sin(g.x*22.)*.018; pt=smoothstep(.26,.31,abs(fract(z/.13)-.5)); }
      float lk=dot(k,vec3(.3,.6,.1)); k=mix(k,lk>.2?k*vec3(.52,.50,.56):mix(k*1.9,vec3(.42,.36,.24),.35),min(1.,pt)*fq*.75);
      alb=k*(.70+t1.r*.52)*(.84+.3*t3.r)*(.86+.24*h1(vec2(cc,rw*7.)));
      float seam=1.-smoothstep(.008,.017+FW*.8,ce); float st=(1.-smoothstep(.006,.012+FW*.7,abs(ce-.042)))*step(.42,fract(al*9.))*clamp(1.4-FW*22.,0.,1.); alb*=1.-.80*seam; alb=mix(alb,vec3(.66,.62,.52),st*.85);
      float bh=uQ.z>.5?.62:.52,hb=smoothstep(uQ.x-bh-.012,uQ.x-bh,qp.y); vec3 bd=vec3(.030,.030,.046)*(.7+.6*t1.r); float ey=qp.y-(uQ.x-bh); float gl0=1.-smoothstep(.008,.016+FW,abs(ey-.05)); bd=mix(bd,vec3(.40,.28,.12),gl0*.8); { vec2 z=vec2(fract(qp.x*sx/.30)-.5,(ey-.17)/.30); float r=length(z); bd=mix(bd,vec3(.40,.30,.15),(1.-smoothstep(.025,.06,abs(r-.24)))*fq*.75); } alb=mix(alb,bd,hb);
      if(uQ.z>.5){ // the collar, crossed the way it is only ever crossed on the dead
        vec2 c=vec2((qp.x-6.6)*sx,qp.y); vec2 a0=vec2(.40,.0),b0=vec2(-.12,1.35),c0=vec2(-1.05,3.15),a1=vec2(-.40,.0),b1=vec2(.0,1.02); 
        #define SEG(p,a,b) length((p)-(a)-((b)-(a))*clamp(dot((p)-(a),(b)-(a))/dot((b)-(a),(b)-(a)),0.,1.))
        float d1=min(SEG(c,a0,b0),SEG(c,b0,c0)),d2=SEG(c,a1,b1); float in2=step(d2,.15)*step(.15,d1); float dd=in2>.5?d2:d1; float cb=1.-smoothstep(.148,.156+FW,dd); vec3 cl=vec3(.026,.026,.042)*(.7+.6*t1.r); cl=mix(cl,vec3(.52,.48,.40),(1.-smoothstep(.007,.014+FW,abs(dd-.118)))*.85); alb=mix(alb,cl,cb); alb*=1.-.6*(1.-smoothstep(.0,.035+FW,abs(dd-.17)))*(1.-cb);
        // the throat of it is empty
        float nk=1.-smoothstep(.0,.05,max(abs(c.x)-.40*(1.-c.y/1.12),c.y-1.05)); alb*=1.-.93*nk*(1.-cb); }
      emi+=vec3(2.5,.44,.15)*uHot*(st*1.35+seam*.16+smoothstep(uQ.x*.45,uQ.x,qp.y)*(.045+.55*gl0*hb)); emi+=vec3(1.5,1.2,.85)*uFl*(.05+.30*seam); }
    #endif
    // drapery in iron-wire line: long folds that gather toward the waist
    #ifdef SKIN
    vec2 fq=vec2((P.x+P.z*.83)*.62,P.y*.085); float fo=texture2D(uN,fq+vec2(t1.g*.02,0.)).g*5.+texture2D(uN,fq*2.3+.4).g*1.4; 
    #else
    float fo=texture2D(uN,vec2((uv.x)*.47,uv.y*.022)).g*4.+t2.r*.12; 
    #endif
    float fe=abs(fract(fo)-.5),ff=fwidth(fo)+.0005; ln=(1.-smoothstep(ff*.55,ff*1.5,fe))*clamp(1.35-ff*5.,0.,1.)*smoothstep(.30,.52,t2.r+.12); alb*=1.-.30*smoothstep(.30,.0,abs(fract(fo)-.62))*clamp(1.35-ff*3.,0.,1.);
    h=t1.r*.03; hat=.6; }
  else if(m<8.5){ float fl=.86+.14*sin(uT*2.3+P.x*3.+P.z*5.)*sin(uT*3.1+P.y); emi=alb*(alb.r>alb.b*1.5?5.:.62)*uGlow*fl; alb*=.2; }
  else if(m<9.5){ float ck=smoothstep(.485,.5,t2.r)-smoothstep(.5,.515,t2.r); alb*=.72+t1.r*.5; alb*=1.-ck*.6*lin; alb*=1.-.25*smoothstep(.55,.62,t3.r); spec=.12; gl=30.; }
  else if(m<10.5){ alb*=.82+t1.r*.3; hat=.0; }
  else if(m<11.5) { alb*=.5+t1.r*.85; float s=smoothstep(.58,.62,t2.r+t2.b*.12); alb*=1.-.3*s*lin; h=t1.r*.06+t2.r*.03; }
  #ifndef SKIN
  else if(m<12.5){ vec2 q=uv+(t2.rg-.5)*.07; vec2 s=vec2(.36,.25); float r=floor(q.y/s.y); q.x+=h1(vec2(r,1.7))*s.x; float c=floor(q.x/s.x); vec2 f=(vec2(fract(q.x/s.x),fract(q.y/s.y))-.5)*2.; float rd=dot(f*f,f*f); float fd=clamp(1.5-FW*17.,0.,1.); float id=h1(vec2(c,r)); float e=smoothstep(.45+.3*id,.75+.3*id,rd)*fd;
     alb*=(.5+.72*mix(.5,id,fd))*(.6+t1.r*.7)*(.86+.28*t2.b); alb*=1.-e*.72; h=(1.-min(1.,rd))*.016*fd+t2.r*.014; float pd=smoothstep(.55,.72,t1.g*.8+t2.g*.18); spec=.28*pd; gl=90.; h*=1.-pd; alb*=1.-pd*.42; }
  else if(m<13.5){ vec2 q=vec2(uv.x+uv.y,uv.x-uv.y)*.86+(t2.rg-.5)*.012; vec2 c=floor(q),f=fract(q); float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); vec2 cw=fwidth(q)*1.1+.002,ci=2.*(abs(fract((q-.5*cw)*.5)-.5)-abs(fract((q+.5*cw)*.5)-.5))/cw; float ck=clamp(.5-.5*ci.x*ci.y,0.,1.); float id=h1(c+3.); float g=(1.-smoothstep(.008,.02+FW*1.3,e))*clamp(1.5-FW*12.,0.,1.); alb*=mix(.95,.42,ck)*(.8+.34*id)*(.55+t1.r*.75);
     // a worn lotus pressed into the pale tiles
     vec2 z=f-.5; float an=atan(z.y,z.x),rr=length(z); float pe=abs(rr-(.27+.075*abs(cos(an*4.)))); float lo=(1.-smoothstep(.006,.016+FW*1.2,pe))+(1.-smoothstep(.006,.016+FW*1.2,abs(rr-.11))); lo*=clamp(1.3-FW*22.,0.,1.)*smoothstep(.35,.6,t1.r+t2.r*.25)*(1.-ck); alb*=1.-.5*min(1.,lo); alb*=1.-g*.75; h=(1.-g)*.005-lo*.004+t2.r*.006; spec=.10*smoothstep(.6,.4,t1.g)*(1.-g); gl=60.; }
  else { vec2 s=vec2(1.5,1.1); float r=floor(uv.y/s.y); vec2 q=vec2(uv.x+mod(r,2.)*.75,uv.y); vec2 c=floor(q/s),f=fract(q/s)*s; vec2 d2=min(f,s-f); float e=min(d2.x,d2.y); float g=1.-smoothstep(.01,.028+FW,e); float rv=1.-smoothstep(.028,.046+FW,length(d2-.11)); float ru=smoothstep(.47,.53,t1.r*.7+t2.r*.4); alb*=.6+.5*h1(c); alb=mix(alb,vec3(.074,.052,.036)*(.6+.8*t2.r),ru*.8); alb*=1.-g*.85; alb*=1.+rv*.5; h=rv*.012-g*.02+ru*.004; metal=.6*(1.-ru); spec=.4*(1.-ru)*(1.-g); gl=34.; }
  #endif
  #ifndef SKIN
  if(m<7.5||m>8.5) { float lm=dot(alb,vec3(.3,.59,.11)); alb=mix(vec3(lm),alb,m>6.5&&m<7.5?.62:.74)*(m>6.5&&m<7.5?.6:.68); }
  #endif
  #ifdef SKIN
  alb*=(.70+.60*t2.b)*(1.-.22*smoothstep(.55,.63,t3.r+t2.r*.2)*hat);
  float bare=0.;
  if(uPeel>0.&&(m<9.5||m>10.5)&&!(m>7.5&&m<8.5)){ float pn=t1.r*.5+t2.r*.45+t1.g*.1; bool mt=m>5.5&&m<6.5; float e=pn-mix(.80,mt?.56:.42,uPeel); vec3 cor=alb.r>alb.b*1.18?vec3(.10,.17,.145):vec3(.055,.06,.07); bare=smoothstep(-.004,.006+FW,e); vec3 un=mix(alb*1.5+.022,mt?cor*(.6+.8*t2.r):LIME*(.55+.5*t2.r),smoothstep(.05,.2,uPeel)); /* a little wear fades the dye; only a lot of it shows the wall */ alb*=1.-.55*smoothstep(-.045,.0,e)*(1.-bare); alb=mix(alb,un,bare); metal*=1.-bare*(mt?.55:1.); spec*=1.-bare*(mt?.7:1.); h-=bare*.012; }
  // never coloured in: the brush drawing on bare plaster, with one thin wash where the paint would have been dark. below zero it is the shadow of a painted man
  if(!(m>7.5&&m<8.5)){ if(uInk>.01){ float g=dot(alb,vec3(.3,.59,.11)); float dk=1.-smoothstep(.014,.085,g+(t2.r-.5)*.02); vec3 w=LIME*1.28*(.70+.42*t2.r)*(1.-.22*smoothstep(.5,.72,t1.g)); alb=mix(alb,mix(w,w*vec3(.26,.27,.31),dk*.86),uInk); metal*=1.-uInk; spec*=1.-uInk*.8; }
    else if(uInk<-.01){ alb=mix(alb,INK*.8+alb*.03,-uInk); metal*=1.+uInk; spec*=1.+uInk; } }
  alb*=uTone*mix(.5,1.,smoothstep(.02,.75,vP.y+(t1.r-.5)*.5));
  #endif
  // relief
  #ifndef LOW
  vec3 dpx=dFdx(vW),dpy=dFdy(vW); vec3 r1=cross(dpy,N),r2=cross(N,dpx); float det=dot(dpx,r1); float bs=clamp(1.4-D*.025,0.,1.); vec3 gr=sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*bs*BUMP; gr*=min(1.,.42*abs(det)/(length(gr)+1e-9)); /* a step in the height is a line of paint, not a cliff: without the limit it breaks into 2 by 2 blocks */ vec3 Nb=normalize(abs(det)*N-gr); if(dot(Nb,Nb)>.5) N=normalize(mix(N,Nb,.85));
  #endif
  vec3 L=normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz);
  float sh=1.;
  #if NUM_DIR_LIGHT_SHADOWS > 0
  if(receiveShadow){ sh=uTa.z>0.?shad(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,vDirectionalShadowCoord[0]):getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,1.,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]); }
  #endif
  vec4 dr=texture2D(uN,vW.xz*.0135+vec2(uT*.005,-uT*.0034)); sh*=mix(.42,1.,smoothstep(.18,.62,dr.g*.6+dr.r*.4));
  float nl=dot(N,L); if(m>6.5&&m<7.5) nl=max(nl,.45*max(0.,dot(-N,L)));
  // light is laid on in two washes with a dry, ragged edge
  #ifdef SKIN
  float dl=max(0.,nl*.85+.15)*sh; float k1=smoothstep(.13,.27,dl+rag*.16),k2=smoothstep(.45,.68,dl+rag*.22); float tone=k1*.52+k2*.36+dl*.16;
  #else
  float dl=max(0.,nl)*sh; float k1=smoothstep(.10,.24,dl+rag*.26),k2=smoothstep(.42,.70,dl+rag*.34); float tone=k1*.46+k2*.30+dl*.28;
  #endif
  // in the dark the brush leaves strokes
  float hs=smoothstep(.46,.56,t3.r+(t2.r-.5)*.25)*(1.-tone)*hat*clamp(1.2-FW*4.,0.,1.); alb=mix(alb,alb*vec3(.5,.53,.62),hs*.62);
  vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*(.25+.75*ao)*ao; amb=mix(vec3(dot(amb,vec3(.3,.59,.11))),amb,.8); 
  #if defined(SKIN)||defined(CAPE)
  amb*=1.35;
  #endif
  vec3 bnc=uSunC*.05*max(0.,dot(N,normalize(vec3(-L.x,.15,-L.z))))*ao;
  vec3 lit=uSunC*tone*mix(.6,1.,ao)+amb+bnc+vL.rgb*(1.-metal*.4)*uGlow*(.8+rag*.5);
  vec3 H=normalize(L+V); float sp=pow(max(0.,dot(N,H)),gl); sp=smoothstep(.30,.46,sp*(.55+.9*t3.r)+rag*.34)*spec*1.5;
  vec3 S=uSunC*sp*sh*step(.0,nl);
  vec3 pl=vec3(0.); for(int i=0;i<${NL};i++){ vec3 d=uLP[i].xyz-vW; float dd=dot(d,d); float r=uLP[i].w; float at=max(0.,1.-dd/(r*r)); at*=at; if(at>0.){ d*=inversesqrt(dd+.0001); float n2=max(0.,dot(N,d))*.8+.2; at*=n2; at=mix(at,smoothstep(.05,.2,at+rag*.12)*.3+smoothstep(.32,.5,at+rag*.18)*.45,.55); pl+=uLC[i]*at; S+=uLC[i]*at*spec*smoothstep(.25,.45,pow(max(0.,dot(N,normalize(d+V))),gl)); } }
  lit+=pl/(1.+max(pl.r,max(pl.g,pl.b))*.55);
  float ndv=max(0.,dot(N0,V));
  float li=max(lit.r,max(lit.g,lit.b)); { float lm=dot(alb,vec3(.3,.59,.11)); alb=mix(vec3(lm)*vec3(.90,.98,1.12),alb,mix(.34,SATK,smoothstep(.10,.75,li))); alb=max(alb,0.); }
  alb=mix(alb,INK,ln*.72*smoothstep(.10,.35,li)); vec3 au=vec3(.090,.062,.030)*ln*smoothstep(.35,.10,li)*(1.-smoothstep(12.,40.,D));
  vec3 col=alb*lit*(1.-metal*.25);
  vec3 R=reflect(-V,N); float ev=smoothstep(-.1,.75,R.y+rag*.5); vec3 env=mix(uGnd*.6,uSky*1.6+uSunC*.14,ev);
  col+=env*alb*3.*metal*spec*ao+S*mix(vec3(1.),alb*5.,metal);
  #ifdef SKIN
  // the form is turned with ink: a wash that deepens to the contour, then the contour itself
  float ws=smoothstep(.62,.05,ndv+rag*.2); col*=1.-.42*ws*inn; float cq=ndv/(fwidth(ndv)+.0005); float ct=(1.-smoothstep(1.1,2.4,cq))*inn*step(ndv,.4); float pap=max(0.,uInk),shd=max(0.,-uInk); ct=mix(ct,(1.-smoothstep(2.0,3.6,cq))*inn*step(ndv,.62),shd); col=mix(col,alb*(dot(lit,vec3(.36))+.34)*(1.-.30*ws*inn),pap*.8); col=mix(col,mix(INK,vec3(1.45,.92,.30),shd),ct*mix(.8,.95,shd)); col+=vec3(.75,.46,.14)*ln*shd;
  float rim=pow(1.-ndv,3.)*inn; col+=uRim*smoothstep(.35,.6,rim+rag*.3)*max(0.,N.y*.6+.4)*.34; col=mix(col,uFlash.rgb,min(1.,uFlash.a*(.12+1.05*rim+.12*max(0.,N.y)))); col+=uTelC*uTel*vTl*(.38+.9*rim);
  if(uDis>0.){ float w=1.-smoothstep(.1,.13,die); col=mix(col,LIME*lit*1.1,w); col*=1.-.7*smoothstep(.02,.0,die); col+=vec3(1.,.62,.24)*1.4*(1.-smoothstep(.0,.035,abs(die-.13)))*(1.-pap); }
  // paper with a lamp behind it, and paper that has caught
  if(uLit>0.){ float lm=max(col.r,max(col.g,col.b)); if(lm>.62) col*=(.62+.42*(1.-exp(-(lm-.62)*.8)))/lm; }
  if(uLit>0.&&m>6.5&&m<7.5){ vec3 lq=(vP-vec3(0.,1.06,-.05))*vec3(1.,1.05,.8); float lg=exp(-dot(lq,lq)*2.4); col=mix(col,col*vec3(.72,.62,.50),min(1.,uLit*1.4)*lg); col+=alb*vec3(1.75,.80,.24)*uLit*lg*(.6+.7*t1.r)*(inn<.5?2.2:1.); }
  if(brn>0.){ col=mix(col,vec3(.030,.018,.012),brn*.94); col+=vec3(2.6,.70,.14)*clamp(uLit-1.,0.,1.)*smoothstep(.5,.95,brn); }
  #endif
  col+=emi+au;
  // the Hush: a pale sea below, thin haze with distance
  float nz=dr.r; float hf=smoothstep(uFogY+3.7,uFogY-.7,vW.y+(nz-.5)*2.4); hf*=hf*(3.-2.*hf)*.35+.65; 
  float sub=smoothstep(-.6,1.2,uFogY-1.2-uPl.y+.6)*uCut; hf*=1.-.86*sub*(1.-smoothstep(2.5,11.,distance(vW,uPl))); hf*=1.-.72*smoothstep(uFogY+.8,uFogY+1.6,vW.y)*(1.-smoothstep(5.,17.,distance(vW,uPl)+nz*3.));
  #ifdef SKIN
  hf*=.62;
  #endif
  float lap=1.-smoothstep(.0,.55,abs(vW.y-(uFogY-1.02)+(nz-.5)*.5)); lap*=(1.-smoothstep(30.,60.,D))*(1.-.8*sub);
  float df=clamp(1.-exp(-max(0.,D-16.)*uFogK*(1.+.5*nz)),0.,.94); vec3 fc=mix(uFogC,uFogD,smoothstep(-6.,46.,vW.y-uFogY)); 
  col=mix(col,fc*(1.+.35*max(0.,dot(-V,L))),df); col=mix(col,hush(vW.xz,D,uFogC,uSunC,uT,uN,0.),hf); col+=(uFogC*1.1+vec3(.03,.05,.05))*lap*.55;
  // alpha above 1 carries what the line pass needs: facing, pigment, depth; it fades with the haze. it stays close above 1, so that a pixel
  // with even one sample of a see-through wall in it always resolves to less than 1, and gets no line
  #ifndef SKIN
  if(uCut>.8&&vW.y>uPl.y+1.05&&dot(emi,vec3(1.))>LIT) col*=mix(.035,1.,smoothstep(5.5,11.5,D)); // a lit pane right at the lens would be the brightest thing in the picture
  #endif
  if(cov>.99){ float vis=(1.-df*.9)*clamp(1.-hf*1.16,0.,1.)*(1.-step(LIT,dot(emi,vec3(1.)))); 
  float kd=(.62+.7*t1.r)*clamp(.52+.2*dot(N0,vec3(.9,.3,-.55))+.42*(dot(vC.rgb,vec3(.6,.3,.1))-.4)-.05*log2(D*.1),.08,1.2);
  #ifdef SKIN
  kd*=.97/(.62+.7*t1.r); kd=mix(kd,1.02+.14*dot(N0,vec3(.9,.3,-.55))+.16*(dot(vC.rgb,vec3(.6,.3,.1))-.4),abs(uInk));
  if(vM>9.5&&vM<10.5) kd=mix(kd,.95+.35*(kd-.6),.7); /* flesh: outlines, few strokes inside */ kd=mix(kd,1.04+.3*(kd-.6),smoothstep(8.5,16.,D)*.8); // a small figure keeps its outline and lets the strokes inside it go
  #endif
  cov=1.+vis*kd*.1; }
  gl_FragColor=vec4(col,cov);
}`;
const lightU=()=>T.UniformsUtils.clone(T.UniformsLib.lights);
G.worldMat=()=>{const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:Object.assign(lightU(),U),lights:true,side:T.FrontSide});m.shadowSide=T.FrontSide;m.alphaToCoverage=true;return m};
G.clothMat=()=>{const m=G.worldMat();m.defines={CAPE:1,CLOTH:1,RAG:1};m.side=T.DoubleSide;return m};
G.robeMat=()=>{const m=G.clothMat();m.defines.QUILT=1;Object.assign(m.uniforms,{uQ:{value:new T.Vector4()},uBare:{value:0},uHot:{value:0},uFl:{value:0}});return m};
G.fadeMat=()=>{const m=G.worldMat();m.defines={CAPE:1,FADE:1};m.uniforms.uFade={value:1};return m};
G.skinMat=(NB)=>{const own={uB:{value:Array.from({length:NB*3},()=>new T.Vector4())},uFlash:{value:new T.Vector4(1,1,1,0)},uRim:{value:V3(.25,.32,.36)},uDis:{value:0},uTone:{value:1},uTel:{value:0},uTelC:{value:V3(2.3,.42,.13)},uTelM:{value:0},uPeel:{value:0},uInk:{value:0},uRip:{value:0},uLit:{value:0},uNear:{value:0}};
  const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:Object.assign(lightU(),U,own),lights:true,defines:{SKIN:1,NB,SWAY:1},side:T.DoubleSide});
  const d=new T.ShaderMaterial({uniforms:own,defines:{NB},side:T.DoubleSide,vertexShader:`attribute vec3 aB; uniform vec4 uB[NB*3]; varying vec2 vZ; void main(){ int i=int(aB.x+.5),j=int(aB.y+.5); float w=aB.z; vec4 q=vec4(position,1.); vec4 a=mix(uB[i*3],uB[j*3],w),b=mix(uB[i*3+1],uB[j*3+1],w),c=mix(uB[i*3+2],uB[j*3+2],w); gl_Position=projectionMatrix*modelViewMatrix*vec4(dot(a,q),dot(b,q),dot(c,q),1.); vZ=gl_Position.zw; }`,
    fragmentShader:`#include <packing>
    varying vec2 vZ; void main(){ gl_FragColor=packDepthToRGBA(.5*vZ.x/vZ.y+.5); }`});
  return{m,d,own}};
// drawn just before the player: shows as a flat ghost wherever something else is in front
G.ghostMat=(own,NB)=>new T.ShaderMaterial({uniforms:{...own,uFl:G.U.uFl||(G.U.uFl={value:0})},defines:{NB},depthFunc:T.GreaterDepth,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.SrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,vertexShader:`attribute vec3 aB; uniform vec4 uB[NB*3]; varying float vH; void main(){ int i=int(aB.x+.5),j=int(aB.y+.5); float w=aB.z; vec4 q=vec4(position,1.); vec4 a=mix(uB[i*3],uB[j*3],w),b=mix(uB[i*3+1],uB[j*3+1],w),c=mix(uB[i*3+2],uB[j*3+2],w); vec4 p=viewMatrix*vec4(dot(a,q),dot(b,q),dot(c,q),1.); vH=dot(b,q); p.xyz-=normalize(p.xyz)*.45; gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform float uDis,uFl; varying float vH; void main(){ if(uDis>.1||vH<uFl) discard; gl_FragColor=vec4(.05,.075,.075,.5); }`});

// ---------- renderer & post ----------
G.initGfx=function(canvas){
  const r=G.r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false,stencil:false});
  r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.info.autoReset=false;
  U.uN.value=noiseTex();U.uStar.value=starTex();
  const sc=G.scene=new T.Scene();G.cam=new T.PerspectiveCamera(40,1,.5,420);
  const sun=G.sun=new T.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);const c=sun.shadow.camera;c.left=c.bottom=-27;c.right=c.top=27;c.near=1;c.far=130;sun.shadow.bias=-.0016;sun.shadow.radius=1.6;
  sc.add(sun,sun.target);G.sunDir=V3(-.74,.78,.3).normalize();
  // sky
  const sky=G.sky=new T.Mesh(new T.SphereGeometry(300,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}',
    fragmentShader:`varying vec3 d;uniform sampler2D uN;uniform float uT;uniform vec3 uFogC,uFogD,uSky,uSunC;uniform float uSunK;uniform vec3 uSunD;uniform sampler2D uStar;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(uFogC,uFogD*1.05,smoothstep(-.05,.28,y));c=mix(c,uSky*.55,smoothstep(.2,.9,y));vec2 q=n.xz/(max(.06,y)+.25);
    float k=texture2D(uN,q*.16+uT*.0012).r*.65+texture2D(uN,q*.43-uT*.001).r*.35;c=mix(c,uFogC*1.08+uSunC*.05,smoothstep(.42,.8,k)*smoothstep(.02,.3,y)*.62);float sd=max(0.,dot(n,uSunD));c+=uSunC*(.16*pow(sd,7.)+uSunK*(.1*pow(sd,30.)+.3*pow(sd,320.)+2.2*smoothstep(.99885,.9993,sd)));
    // the vault of a tomb: a star chart in gold and lime, its plaster letting go
    float kk=smoothstep(.42,.8,k); vec2 g=n.xz/(1.+max(0.,y)); vec4 pn=texture2D(uN,g*2.6),pf=texture2D(uN,g*7.3+.2); float up=smoothstep(.02,.16,y)*(1.-uSunK); 
    float cv=texture2D(uN,q*.21+uT*.0009).g*.75+pn.r*.25; float fw=fwidth(cv)+.002; float cb=smoothstep(.02,.12,y); for(int i=0;i<3;i++){float e=abs(cv-(.40+float(i)*.055));c+=vec3(.030,.034,.038)*(1.-smoothstep(fw*.6,fw*1.8,e))*cb*(1.-float(i)*.28)*(1.-uSunK);} c=mix(c,c*1.35+vec3(.004,.007,.012),smoothstep(.40,.42,cv)*cb*.55);
    float st=texture2D(uStar,g*.5+.5).r*(1.-smoothstep(.36,.46,cv)*.85); c+=vec3(.62,.44,.20)*st*up*(.35+.65*smoothstep(.30,.6,pf.r+.1));
    vec2 gs=vec2(g.x*.83+g.y*.56,g.y*.83-g.x*.56); float pe=texture2D(uN,gs*vec2(1.5,4.6)+.31).r*.50+texture2D(uN,gs*vec2(6.,13.)+.7).r*.30+texture2D(uN,g*31.).r*.20; float fl=smoothstep(.645,.655,pe)*up; /* long flakes that have come away along the grain of the wash */ c*=1.-.20*(smoothstep(.62,.645,pe)*up-fl); c=mix(c,mix(c*1.7,vec3(.10,.092,.082),.5)*(.6+.6*pf.b),fl*.6); c*=.88+.24*pf.r*up+.12*(1.-up);
    gl_FragColor=vec4(c,1.);}`}));sky.frustumCulled=false;sky.renderOrder=10;sc.add(sky);
  // fog sea surface
  const sea=G.sea=new T.Mesh(new T.PlaneGeometry(700,700,1,1).rotateX(-PI/2),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:HUSH+`varying vec3 w;uniform vec3 uTa;uniform sampler2D uN;uniform float uT;uniform vec3 uFogC,uSunC,uCam,uPl;uniform float uFogY,uCut;void main(){vec3 c=hush(w.xz,distance(uCam,w),uFogC,uSunC,uT,uN,1.);float sub=smoothstep(-.6,1.2,uFogY-1.2-uPl.y+.6)*uCut;vec3 rd=normalize(w-uCam),q=uPl+vec3(0.,.8,0.)-uCam;float r=length(q-rd*dot(q,rd))+(texture2D(uN,w.xz*.05+uT*.01).r-.5)*2.5;float cov=1.-sub*(1.-smoothstep(3.,9.5,r));cov+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uTa.y,vec2(.06711056,.00583715))))-.5)*.16*step(cov,.99);if(cov<.06)discard;gl_FragColor=vec4(c,cov);}`}));sea.material.alphaToCoverage=true;sc.add(sea);
  // post
  const gl=r.getContext();const hf=!!(gl.getExtension('EXT_color_buffer_half_float')||gl.getExtension('EXT_color_buffer_float'));G.hdr=hf;
  const mk=(w,h,o={})=>new T.WebGLRenderTarget(w,h,Object.assign({type:hf?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false},o));
  const rt=G.rt={main:mk(4,4,{depthBuffer:true,samples:4,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)}),b:[]};for(let i=0;i<5;i++)rt.b.push(mk(4,4));
  const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;qs.add(q);
  const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';const pm=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  const down=pm(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 f(vec2 o){vec3 c=min(texture2D(t,v+o*px).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));return th>0.?c*smoothstep(th,th+.9,l):c;}void main(){gl_FragColor=vec4((f(vec2(-1.,-1.))+f(vec2(1.,-1.))+f(vec2(-1.,1.))+f(vec2(1.,1.))+f(vec2(0.))*2.)/6.,1.);}`,{t:{value:null},px:{value:new T.Vector2()},th:{value:0}});
  const up=pm(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=(texture2D(t,v+px*vec2(1.,0.)).rgb+texture2D(t,v-px*vec2(1.,0.)).rgb+texture2D(t,v+px*vec2(0.,1.)).rgb+texture2D(t,v-px*vec2(0.,1.)).rgb)*2.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,1.)).rgb;gl_FragColor=vec4(c/16.*k,1.);}`,{t:{value:null},px:{value:new T.Vector2()},k:{value:1}});up.blending=T.AdditiveBlending;up.transparent=true;
  const fu={t:{value:null},b:{value:null},px:{value:new T.Vector2()},ln:{value:1},uT:U.uT,desat:{value:.06},hurt:{value:0},fade:{value:0},fadeC:{value:V3()},asp:{value:1},ab:{value:0},tintS:{value:V3(.93,1,1.08)},tintH:{value:V3(1.03,1,.95)},i:{value:null},ip:{value:new T.Vector2()},sh:{value:0}};
  // lines, bloom and grade, at the size the scene is drawn
  const fin=G.fin=pm(`varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float desat,asp,ab,ln;uniform vec3 tintS,tintH;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 c=v-.5;vec3 col;if(ab>0.){vec2 o=c*dot(c,c)*ab;col=vec3(texture2D(t,v).r,texture2D(t,v-o).g,texture2D(t,v-o*2.).b);}else col=texture2D(t,v).rgb;
  
  // contour: a step in the code the surfaces left in alpha. Ink where it is lit, gold leaf where it is dark
  if(ln>0.){ vec2 x=vec2(px.x,0.),y=vec2(0.,px.y); vec4 w=vec4(texture2D(t,v-x).a,texture2D(t,v+x).a,texture2D(t,v-y).a,texture2D(t,v+y).a); float a1=abs(w.x-w.y),b1=abs(w.z-w.w); vec4 p=texture2D(t,v-x*2.),q=texture2D(t,v+x*2.),r=texture2D(t,v-y*2.),s=texture2D(t,v+y*2.); float a2=abs(p.a-q.a),b2=abs(r.a-s.a);
    float g=max(max(0.,2.*a1-a2),max(0.,2.*b1-b2)); /* something only a few pixels wide has two edges and no inside: gold on both would turn reeds and ropes into beads */ float a5=abs(texture2D(t,v-x*5.).a-texture2D(t,v+x*5.).a),b5=abs(texture2D(t,v-y*5.).a-texture2D(t,v+y*5.).a),wd=max(clamp(2.*a1-a2,0.,1.)*smoothstep(.15,.7,a5/(a1+1e-4)),clamp(2.*b1-b2,0.,1.)*smoothstep(.15,.7,b5/(b1+1e-4)))/max(g,1e-4); /* the step as a share of the whole edge is how much of this pixel the line covers: that is what makes it smooth */ vec2 gg=vec2(2.*a1-a2,2.*b1-b2),cg=smoothstep(vec2(.0035),vec2(.018),gg)*smoothstep(vec2(0.),vec2(.8),gg/(vec2(a2,b2)+1e-4)); float e=max(cg.x,cg.y)*ln*smoothstep(.965,.995,min(min(min(min(p.a,q.a),min(r.a,s.a)),texture2D(t,v).a),min(min(w.x,w.y),min(w.z,w.w)))); vec3 hi=max(max(p.rgb,q.rgb),max(r.rgb,s.rgb)); float lu=dot(hi,vec3(.3,.59,.11)); float dk=smoothstep(.085,.03,lu); col=mix(mix(col,vec3(.012,.009,.010),e*.88),col+vec3(.150,.104,.050)*e*mix(.12,1.,clamp(wd,0.,1.)),dk); }
  col+=texture2D(b,v).rgb*.55; vec2 q=c*vec2(mix(1.,asp,.35),1.);float vg=1.-dot(q,q)*.95;col*=mix(.42,1.,smoothstep(0.,.95,vg));
  col=aces(col*.9);float l=dot(col,vec3(.299,.587,.114));col=mix(col,vec3(l),desat);col=mix(col*tintS,col*tintH,smoothstep(.05,.7,l));col+=(tintS-1.)*.03*(1.-l);
  col=pow(max(col,0.),vec3(1./2.2)); col=mix(col,col*col*(3.-2.*col),.32);
  /* a wall that has been made see-through is marked: two things lie in that spot, each going its own way */ gl_FragColor=vec4(col,step(.97,texture2D(t,v).a));}`,fu);
  // last step, at the size of the canvas: a little sharpening held back where it would ring, the flash of a blow, grain, fades
  const out=pm(`varying vec2 v;uniform sampler2D i;uniform vec2 ip;uniform float uT,hurt,fade,sh;uniform vec3 fadeC;void main(){vec4 c0=texture2D(i,v);vec3 col=c0.rgb;
  if(sh>0.){float fr=mod(floor(c0.a*3.+.5),2.); /* a spot with no past yet is not worth sharpening */vec3 a=texture2D(i,v-vec2(ip.x,0.)).rgb,b=texture2D(i,v+vec2(ip.x,0.)).rgb,c=texture2D(i,v-vec2(0.,ip.y)).rgb,d=texture2D(i,v+vec2(0.,ip.y)).rgb;float lo=min(col.g,min(min(a.g,b.g),min(c.g,d.g))),hi=max(col.g,max(max(a.g,b.g),max(c.g,d.g)));float w=-sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.))*sh*.2*(1.-fr);col=clamp((col+(a+b+c+d)*w)/(1.+4.*w),0.,1.);}
  float l=dot(col,vec3(.299,.587,.114));col=mix(col,vec3(.42,.06,.05)*(.4+l),hurt*smoothstep(.28,.8,length(v-.5)*1.25));uvec2 k=uvec2(gl_FragCoord.xy)+uint(fract(uT)*61.)*uvec2(971u,383u);k=k*1664525u+1013904223u;k.x+=k.y*1664525u;k.y+=k.x*1664525u;k^=k>>16u;k.x+=k.y*1664525u;float g=float((k.x>>16u)&65535u)/65535.;col+=(g-.5)*.026;
  gl_FragColor=vec4(mix(col,fadeC,fade),1.);}`,fu);
  const pass=(m,to)=>{q.material=m;r.setRenderTarget(to);r.render(qs,qc)};
  if(G.initTaa)G.initTaa(r,rt,pass,pm);const taa=G.taa;
  // dpr: size the scene is drawn at; full: size of the canvas, reached by gathering frames
  G.setSize=function(w,h,dpr,full){const W=w*dpr|0,H=h*dpr|0;if(!taa.on||!full||full<dpr)full=dpr;r.setPixelRatio(1);if(r.domElement.width!==(w*full|0)||r.domElement.height!==(h*full|0))r.setSize(w*full|0,h*full|0,false);rt.main.setSize(W,H);taa.size(W,H,w*full|0,h*full|0);let a=W,b=H;for(const x of rt.b){a=Math.max(2,a>>1);b=Math.max(2,b>>1);x.setSize(a,b)}G.cam.aspect=w/h;fin.uniforms.asp.value=w/h;G.W=W;G.H=H};
  const H0=()=>rt.main.height;
  G.render=function(){
    r.info.reset();U.uCam.value.copy(G.cam.position);{let y=U.uFogY.value-1.2;/* never level with the stones underfoot: the two would fight over every pixel */for(const o of[-6,-6.5,G.focus?G.focus.y:0])if(Math.abs(y-o)<.07)y=o-.07;sea.position.set(Math.round(G.cam.position.x),y,Math.round(G.cam.position.z))}
    taa.begin(G.cam);r.setRenderTarget(rt.main);r.render(sc,G.cam);taa.end(G.cam);const au=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
    let src=rt.main;rt.b.forEach((x,i)=>{down.uniforms.t.value=src.texture;down.uniforms.px.value.set(1/src.width,1/src.height);down.uniforms.th.value=i?0:.95;pass(down,x);src=x});
    r.autoClear=false;for(let i=4;i>0;i--){up.uniforms.t.value=rt.b[i].texture;up.uniforms.px.value.set(1/rt.b[i].width,1/rt.b[i].height);up.uniforms.k.value=.8;pass(up,rt.b[i-1])}r.autoClear=true;
    fin.uniforms.t.value=rt.main.texture;fin.uniforms.px.value.set(Math.max(1,H0()/1500)/rt.main.width,Math.max(1,H0()/1500)/rt.main.height);fin.uniforms.b.value=rt.b[0].texture;pass(fin,rt.ink);const pic=taa.go();fu.i.value=pic;fu.ip.value.set(1/pic.image.width,1/pic.image.height);fu.sh.value=taa.on?taa.sharp:0;pass(out,null);r.shadowMap.autoUpdate=au;
  };
};
}
