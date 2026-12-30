// 寻, the one who looks for names. Clothes cut on the body of body.js after design/cast/cy-xun
'use strict';
{
const{B,M,W,PAL,F}=G.parts,{horn,blade,e:E,zs,nz}=G.sculpt,H=1.93;
Object.assign(PAL.xun,{coat:0x40424f,in:0x35323a,cape:0x99503f,cape2:0x823f35,trim:0xa08a58});
const HAIR=0x3d3532,HAIR2=0x433b37,HAIR3=0x38302e,LEA=0x352e2b,LEA2=0x54443a,WRAP=0x4a4440,IRON=0x696a70,PALE=0xa3968a,GREY=0x6f675f,LINE=0x5a534d,col0=hex,PI2=PI/2,bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),DULL=()=>[1,0,1];
// ---- cloth and hair that hang: few points swing (Cape), a finer net with folds or single locks is drawn over them.
// o.pat() gives the net: p = [across, down, stand-off, r,g,b, paint x, paint y, tear] and ix = its triangles
class Hang extends G.Cape{
  constructor(r,o){super(r,o);this.g.dispose();const P=o.pat(o),n=this.N=P.p.length,C=this.C,R=this.R,T=THREE,g=this.g2=new T.BufferGeometry(),cat=(t)=>{const a=t*t,b=a*t;return[-.5*b+a-.5*t,1.5*b-2.5*a+1,-1.5*b+2*a+.5*t,.5*b-.5*a]};
    // Four column indices followed by four row offsets, all in control points.
    const Index=C*R<=256?Uint8Array:Uint32Array,W=this.W=new Float32Array(n*8),I=this.I=new Index(n*8),D=this.D=new Float32Array(n),c=new Uint8Array(n*4),t=new Float32Array(n*3),Q=new Float32Array(n*4);
    P.p.forEach((q,k)=>{for(const[a,m,z]of[[q[0],C,0],[q[1],R,4]]){const x=a*(m-1),i=clamp(Math.floor(x),0,m-2),w=cat(x-i);for(let e=0;e<4;e++){I[k*8+z+e]=clamp(i-1+e,0,m-1)*(z?C:1);W[k*8+z+e]=w[e]}}D[k]=q[2];Q[k*4+3]=clamp(.80+D[k]*14,.45,1);for(let e=0;e<3;e++)c[k*4+e]=255*clamp(q[3+e]);c[k*4+3]=(q[9]??o.mat??7)*16+4;t.set([q[6],q[7],q[8]],k*3)});
    this.P2=new T.BufferAttribute(new Float32Array(n*3),3);this.A2=new T.BufferAttribute(Q,4);this.P2.setUsage(T.DynamicDrawUsage);this.A2.setUsage(T.DynamicDrawUsage);g.setAttribute('position',this.P2);g.setAttribute('aN',this.A2);g.setAttribute('aC',new T.BufferAttribute(c,4,true));g.setAttribute('aL',new T.BufferAttribute(new Uint8Array(n*4),4,true));g.setAttribute('aT',new T.BufferAttribute(t,3));g.setIndex(P.ix);this.ix=g.index.array;this.sf=o.soft??.35;
    this.mesh=new T.Mesh(g,G.capeMat||(G.capeMat=G.wornMat()));this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false}
  // thrown up in a blow it has to come down at once: the higher a point is over the place where it hangs, the harder it is drawn there
  fall(dt){const{p,o,C,R,r}=this,s=r.s,sp=Math.min(1,hyp(this.vx,this.vz)/5),L=this.h*s/(R-1)*(.97-.16*sp);if(r.ride)return;for(let j=1;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3+1,e=p[k]-Math.max(p[i*3+1]-j*L,r.wy+.06);if(e>.03*s){const q=e*(1-Math.exp(-dt*26*smooth(.03,.3,e/s)));p[k]-=q;o[k]-=q}}G.cloth.keepOut(this,this.off+.008)}
  step(dt){const f=!this.init;/* rig.js brakes cloth when its wearer stops, and never lets go */if(hyp(this.vx||0,this.vz||0)<.3)this.vx=this.vz=0;super.step(dt);if(this.lay)this.lay(dt,f);else this.fall(dt);const{p,W,I,D,N,ix,sf}=this,M=this.na.array,P=this.P2.array,Q=this.A2.array,s=this.r.s,K=this.K||(this.K=new Float32Array(N*3));K.fill(0);
    // Keep the left-to-right sums and the double precision products of the two float weights.
    for(let k=0;k<N;k++){
      const h=k*8,u0=W[h],u1=W[h+1],u2=W[h+2],u3=W[h+3],c0=I[h],c1=I[h+1],c2=I[h+2],c3=I[h+3];
      let x=0,y=0,z=0,a=0,b=0,c=0;
      for(let j=h+4;j<h+8;j++){
        const w=W[j];if(w===0)continue;
        const r=I[j],i0=r+c0,i1=r+c1,i2=r+c2,i3=r+c3,f0=w*u0,f1=w*u1,f2=w*u2,f3=w*u3;
        x=x+p[i0*3]*f0+p[i1*3]*f1+p[i2*3]*f2+p[i3*3]*f3;
        y=y+p[i0*3+1]*f0+p[i1*3+1]*f1+p[i2*3+1]*f2+p[i3*3+1]*f3;
        z=z+p[i0*3+2]*f0+p[i1*3+2]*f1+p[i2*3+2]*f2+p[i3*3+2]*f3;
        a=a+M[i0*4]*f0+M[i1*4]*f1+M[i2*4]*f2+M[i3*4]*f3;
        b=b+M[i0*4+1]*f0+M[i1*4+1]*f1+M[i2*4+1]*f2+M[i3*4+1]*f3;
        c=c+M[i0*4+2]*f0+M[i1*4+2]*f1+M[i2*4+2]*f2+M[i3*4+2]*f3
      }
      // Store the smooth normal in the upload buffer until the triangle normals are ready.
      const l=Math.sqrt(a*a+b*b+c*c)||1,d=D[k]*s/l;
      Q[k*4]=a/l;Q[k*4+1]=b/l;Q[k*4+2]=c/l;P[k*3]=x+a*d;P[k*3+1]=y+b*d;P[k*3+2]=z+c*d
    }
    for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;K[a]+=x;K[a+1]+=y;K[a+2]+=z;K[b]+=x;K[b+1]+=y;K[b+2]+=z;K[c]+=x;K[c+1]+=y;K[c+2]+=z}
    for(let k=0;k<N;k++){const a=k*3,b=k*4,x=K[a],y=K[a+1],z=K[a+2],l=Math.sqrt(x*x+y*y+z*z)||1;Q[b]=lerp(x/l,Q[b],sf);Q[b+1]=lerp(y/l,Q[b+1],sf);Q[b+2]=lerp(z/l,Q[b+2],sf)}
    this.P2.needsUpdate=this.A2.needsUpdate=true}
}
G.Hang=Hang; // cast_jiang.js hangs her hair with it
// a scarf end: three long folds that wander, a waist and a wider foot, torn
const tail=ph=>o=>{const nu=10,nv=17,p=[],ix=[],A=hex(o.c),B2=hex(o.c2),R=RNG(3+ph*7);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v0=j/nv,e=u*2-1,v=v0*(1-smooth(.80,1,v0)*(.13*Math.abs(Math.sin(i*1.9+ph))+.05*(i&1)+.05*e*(ph?1:-1))),w=lerp(.62,1,smooth(.05,.9,v))*(1-.10*Math.sin(v*7+ph)),f=Math.sin(e*4.4+ph+v*2.6+.5*Math.sin(v*6+ph)),d=(.0035+.0125*smooth(.02,.55,v))*f,k=.92+.24*f-.08*v;p.push([.5+e*.5*w+.05*Math.sin(v*5+ph*2),v,d,...A.map((x,q)=>lerp(x,B2[q],v*.55)*k),ph*2+u*.16,v0,.34])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;ix.push(a,a+1,b,a+1,b+1,b)}return{p,ix}};
// the long hair over the scarf: single locks, each with its own end, together drawn to a point
const mane=()=>{const p=[],ix=[],R=RNG(11),C3=[HAIR,HAIR2,HAIR3].map(hex),n=31,m=8;for(let k=0;k<n;k++){const c=((k*7%n)+.5)/n*2-1+(R()-.5)*.10,v1=lerp(1,.50,Math.pow(Math.abs(c),1.2))-R()*.20*(k%3?1:.2),hw=.038+R()*.021,dk=(k%4)*.0042,C=C3[k%3],b=p.length,v0=(k*5%7)*.018;for(let j=0;j<=m;j++){const t=j/m,v=lerp(v0,v1,t),w=hw*(1-Math.pow(t,2.4))*(.3+.7*smooth(0,.2,t))+.002,x0=.5+.44*c*lerp(.62,1,smooth(.02,.25,v))*lerp(1,.42,smooth(.18,1,v))+.022*Math.sin(v*7+k*2.1)*t;for(const x of[-1,0,1])p.push([x0+x*w,v,dk+(x?0:.0055*(1-.5*t)),...C.map(q=>q*(x?.94:1.08)*(1-.04*t)),k*.37+x*.10,t,.55])}for(let j=0;j<m;j++)for(let i=0;i<2;i++){const a=b+j*3+i,d=a+3;ix.push(a,a+1,d,a+1,d+1,d)}}return{p,ix}};
F.xun.dim=G.bodyDim('xun',H);F.xun.lean=.22;
F.xun.cape=[
 {cls:Hang,pat:tail(0),w:.104,h:1.12,cols:4,rows:12,flare:1.30,top:[-.104,.376,-.084],arc:.03,hang:.95,off:.012,bz:[.118,.06]},{cls:Hang,pat:tail(1.7),w:.104,h:1.17,cols:4,rows:12,flare:1.30,top:[.104,.376,-.084],arc:.03,hang:.95,off:.012,bz:[.118,.06]},
 {cls:Hang,pat:mane,w:.140,h:.404,cols:5,rows:8,flare:.90,p2:[.394,-.111],top:[0,.456,-.085],c:HAIR,rag:.5,arc:.12,mat:15,hang:1,off:.004,bz:[.120,.085]}];
F.xun.mk=function(s,p){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,d=P.dim,wy=.640*H,sy=c[3][1],ey=c[4][1],hy=c[5][1],f=G.FACES.xun.s,sk=(f[0]<<16)+(f[1]<<8)+f[2],mul=(x,k)=>x.map(q=>q*k);
  // ---- skin. no skull under the hair
  const ln=h.hairline({peak:.005,up:.002});h.head(sk,{keep:v=>.012*U-ln(v),face:'xun',neck:.80*H,tint:h.shade(ln)});h.hands(sk,{L:'g',R:'g'});
  // ---- legs: trousers gathered over the wraps. only as high as the coat can show them
  const kb=.255*H;h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-kb+.004*Math.sin(v.a*5),.40*H-v.y),sub:1,where:v=>v.y<.315*H&&v.y>.240*H,c:v=>[.21,.20,.205].map(x=>x*(1-.35*bump(v.y,kb,.02))),off:v=>{const y=v.y;return .005+.022*bump(y,kb+.045,.035)+.008*bump(y,kb+.10,.05)*(1+Math.sin(v.a*3+y*40))+.004*Math.sin(v.a*7+Math.sin(y*60))*bump(y,kb+.05,.06)}});
  // bandages wound up the shin, each turn over the last
  for(const q of[9,12]){const y0=kb+.012,y1=.060*H,n=10;h.grid(15,n*2,(u,v,i,j)=>{const a=u*TAU,t=(Math.floor(j/2)+(j&1)*.92+u*1)/(n+1),y=lerp(y0,y1,clamp(t));return h.P(q,y,a,(j&1?.0075:.0025)+.003*bump(y,.075*H,.02))},{close:false,flip:true,c:(u,v)=>mul(col0(WRAP),.72+.36*((Math.round(v*n*2)&1))),bone:g=>h.prof(q,g[1]).w})}
  // soft boots: a full toe, one pale flat sole
  const toe=v=>smooth(c[11][2]+.10,c[11][2]+.20,v.z);h.cut('shell',{keep:v=>v.arm>.4?-1:.074*H-v.y,sub:1,where:v=>v.y<.030,c:v=>[.37,.335,.31].map(x=>x*(1-.30*bump(v.y,.052*H,.007)-.2*bump(v.y,.066*H,.005))),off:v=>.006*(1-Math.max(0,-v.ny))+.006*smooth(.06,.01,v.y)*(1-Math.max(0,-v.ny))+.003*toe(v)*smooth(.0,.02,v.y)+.009*smooth(.058*H,.070*H,v.y),mat:M.skin});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.021-v.y,.25-v.ny),c:0x584c3f,off:v=>(.0165-.004*toe(v))*(1-.62*Math.max(0,-v.ny)),mat:M.skin});
  // greaves: a long plate down the shin with a narrow bronze edge, held by the bandages
  for(const q of[9,12]){const y0=.205*H,y1=.088*H,A=.63,dy=(a,v)=>lerp(.030*Math.cos((a-PI2)*1.8)-.018,-.018*Math.cos((a-PI2)*1.8)+.006,v),rd=a=>.011*Math.max(0,1-Math.abs(a-PI2)*2.2),wd=v=>A*(1-.12*v),pt=(u,v,g)=>{const a=PI2+(u*2-1)*wd(v);return h.P(q,lerp(y0,y1,v)+dy(a,v),a,.0095+rd(a)+g)},bn=g=>h.prof(q,g[1]).w;
    h.grid(10,5,(u,v)=>pt(u,v,0),{flip:true,c:(u,v)=>mul(col0(IRON),.92+.10*Math.sin(u*13+v*9)),mat:M.metal,uv:DULL,th:.006,ao:.95,bone:bn});
    const R=[];for(let i=0;i<=8;i++)R.push(pt(i/8,0,.001));for(let i=1;i<5;i++)R.push(pt(1,i/5,.001));for(let i=8;i>=0;i--)R.push(pt(i/8,1,.001));for(let i=4;i>=0;i--)R.push(pt(0,i/5,.001));h.lock(R,()=>.0040,{c:p.trim,mat:M.metal,uv:DULL,d:.8,m:4,n:26,up:[0,.2,1],bone:q+1});
    for(const t of[.30,.72]){const y=lerp(y0,y1,t);h.strap(q,[[PI2+A-.04,y],[PI+.2,y+.004],[PI*1.5,y],[TAU-.2,y+.004],[PI2-A+.04+TAU,y]],.0060,{e:.0095,c:WRAP,mat:M.skin,th:.003,n:12,m:1})}}
  // ---- the coat, drawn in hard at the waist, a little full over the belt
  const cc=col0(p.coat),cd=mul(cc,.88);
  h.cut('shell',{keep:v=>v.arm>.5?1.06-v.s:Math.min(v.y-(wy-.030),.835*H-v.y),sub:1,where:v=>v.arm>.4&&v.s>.60&&v.s<1.05||v.arm<.3&&v.y<wy+.10,c:v=>mul(cc,1-.22*smooth(.85,1.06,v.s)*(v.arm>.5?1:0)),off:v=>{if(v.arm<.5)return .005-.010*bump(v.y,wy-.004,.026)+(.016+.008*Math.sin(v.a*7+v.y*15))*bump(v.y,wy+.064,.030)+.004*Math.sin(v.a*5+v.y*22)*smooth(wy+.30,wy+.05,v.y);const s=v.s,a=v.a;/* full above the elbow, pushed up in rings */return .008+.015*bump(s,.86,.20)+.008*bump(s,1.04,.035)+.011*Math.sin(s*23+Math.sin(a+.6)*1.9)*bump(s,.86,.26)*(.65+.35*Math.cos(a-1.2))+.005*Math.sin(a*3+s*4)*bump(s,.45,.22)}});
  for(const q of[3,6])h.wrap(q,[[ey-.016,.025],[ey-.030,.025],[ey-.036,.022],[ey-.038,.006]],{seg:12,c:cd,ao:.6});
  // collars, the left over the right as the living wear it; the long lapel goes in under the belt
  h.strap(1,[[2.42,.822*H,-.012],[2.10,.812*H,.002],[PI2+.25,.780*H,.003],[PI2+.05,.765*H,.0]],.015,{e:.008,c:GREY,th:.004,n:10,m:2});
  h.strap(1,[[.72,.822*H,-.012],[1.02,.808*H,-.002],[PI2+.02,.766*H,.005],[PI2+.26,.742*H,.001]],.015,{e:.011,c:GREY,th:.004,n:12,m:2});
  h.strap(1,[[2.52,.818*H,-.012],[2.23,.797*H,.001],[PI2+.22,.746*H,.004],[PI2-.1,.715*H,.002]],.023,{e:.009,c:cd,th:.005,n:10,m:2});
  h.strap(1,[[.58,.818*H,-.012],[.88,.797*H,.002],[PI2-.12,.742*H,.007],[PI2+.38,.692*H,.006],[PI2+.76,.664*H,.002],[PI2+.82,.655*H,-.008],[PI2+.86,.649*H,-.018]],t=>.025*(1-.35*smooth(.85,1,t)),{e:.012,c:cd,th:.005,n:20,m:2});
  // skirts: straight from the belt to the hem, which is the widest place; open in front, at the back and lined with grey
  const hem=a=>{const b=smooth(.2,-.9,Math.sin(a));return lerp(.252*H,.196*H,b)+.006*Math.sin(a*5)},op=t=>smooth(.44,1,t);
  const face=s=>(u,v)=>{const e=s>0?1-u:u,b=s>0?u:1-u;return e<.028&&v>.42||b<.028&&v>.5?col0(LINE):mul(cc,1-.12*v)};
  const sk0={y0:wy-.010,y1:hem,cb:0x5d5553,fx:.018,fz:.016,fb:.046,fp:1.1,folds:11,amp:.021,th:.005,rows:12,seg:30,lw:.92,ease:.020,lay:-.010,fm:(a,t)=>1+.35*Math.sin(a*3+1)};
  h.skirt({...sk0,c:face(1),a0:t=>-PI2+.03+.10*op(t),a1:t=>PI2+.34*(1-op(t))-.10*op(t),ph:.4,lay:-.006,leg:1});
  h.skirt({...sk0,c:face(-1),a0:t=>PI2-.10*(1-op(t))+.10*op(t),a1:t=>PI*1.5-.03-.10*op(t),ph:2.1,leg:-1});
  // belt with bronze plaques in the Tang manner, the strap of the sheath: over the shoulder and back to the belt
  h.wrap(1,[[wy+.021,-.002],[wy+.018,.004],[wy-.016,.005],[wy-.019,-.001]],{seg:30,c:LEA2,mat:M.skin,ao:.95});
  const plq=(a0,y0,w,g,e,o={})=>{const r=h.R(1,y0,a0)+e,sl=o.sl||0;h.grid(6,4,(u,v)=>{let x=u*2-1,y=v*2-1;const k=1-.10*x*x*y*y,ed=Math.max(Math.abs(x),Math.abs(y));x*=w*k*(o.tp?1-o.tp*y:1);y*=-g*k;const X=x*Math.cos(sl)-y*Math.sin(sl),Y=x*Math.sin(sl)+y*Math.cos(sl);return h.P(1,y0+Y,a0-X/r,e+(ed>.99?-.004:ed>.5?.003:.0052))},{flip:true,c:(u,v)=>mul(col0(0x74603f),Math.max(Math.abs(u-.5),Math.abs(v-.5))<.2?.60:1.05),mat:M.metal,uv:DULL,bone:h.wt(1,{}),...o.g})};
  plq(PI2,wy,.020,.0150,.0075);for(const q of[-1,1]){plq(PI2+q*.50,wy,.0110,.0115,.0070);plq(PI2+q*.90,wy,.0110,.0115,.0070)}
  h.strap(1,[[PI2+1.10,.832*H,-.004],[PI2+.92,.806*H,.003],[PI2+.66,.772*H,.005],[PI2+.2,.725*H,.005],[PI2-.4,.676*H,.012],[PI2-.95,.644*H,.004],[-.35,.638*H,-.004]],.014,{e:.015,c:LEA2,mat:M.skin,th:.006,n:24,m:2});
  h.strap(1,[[PI2+1.10,.832*H,-.004],[PI-.10,.838*H,-.006],[PI+.35,.830*H,-.002],[PI+.75,.805*H,.005],[PI*1.5-.35,.755*H,.004],[PI*1.5+.45,.68*H,.003],[TAU-.35,.638*H,-.006]],.014,{e:.011,c:LEA2,mat:M.skin,th:.006,n:22,m:1});
  // the strap is held by a loop and a toggle of horn
  {const a=PI2+.62,y=.768*H;plq(a,y,.0085,.0205,.0185,{sl:-.66,g:{c:mul(col0(LEA2),.72),mat:M.skin,uv:null}});const g=h.P(1,y,a,.030),t=[Math.sin(a),0,-Math.cos(a)];h.lock([-1,-.4,.4,1].map(k=>[g[0]+t[0]*k*.014,g[1]+k*.013,g[2]+t[2]*k*.014]),t=>.0052*(.55+.45*Math.sin(t*PI)),{c:0x8d7a5f,mat:M.bone,uv:null,d:1,m:5,n:5,bone:B.ch})}
  // ---- forearms: linen at the elbow, dark leather laced to the wrist
  for(const q of[3,6]){const y0=ey-.030,y1=ey-.066,w0=hy-.004;h.wrap(q,[[y0,.007],[y0-.012,.014],[y0-.024,.012],[y1,.007]],{seg:12,fine:2,c:PALE,disp:(a,v)=>.003*Math.sin(v*16+a*2)});
    h.wrap(q,[[y1+.007,.003],[y1+.005,.0070],[lerp(y1,w0,.3),-.0015],[lerp(y1,w0,.7),-.0020],[w0+.004,.0045],[w0,-.005]],{seg:14,fine:2,c:(u,v)=>mul(col0(LEA),.86+.22*(((v*7+u)%1))),mat:M.skin,disp:(a,v)=>.0025*((v*7+a/TAU)%1)});
    for(const[t,g]of[[.22,.0080],[.50,.0040],[.80,.0038]]){const y=lerp(y1,w0,t);h.wrap(q,[[y+.006,g-.005],[y+.004,g],[y-.004,g],[y-.006,g-.005]],{seg:12,c:LEA2,mat:M.skin})}}
  // ---- scarf: one long cloth wound three times. it stands at the sides and behind up to the jaw and dips in front
  {const cA=col0(p.cape),cB=col0(p.cape2),R=(y,w,e,ph,k=1)=>h.ring(y,t=>w*(1+.12*Math.sin(t*TAU*2+ph)),{ease:e,d:.46,n:32,m:11,f:(u,t)=>1+.20*Math.sin(u*TAU*3+t*TAU*2+ph)+.10*Math.sin(u*TAU*5-t*TAU*3+ph*2),c:(u,t)=>{const q=.5+.5*Math.sin(u*TAU*3+t*TAU*2+ph)+.25*Math.sin(u*TAU*5-t*TAU*3+ph*2);return cA.map((x,i)=>lerp(cB[i]*.62,x,smooth(-.1,.75,q))*k)}}),fr=a=>Math.pow(.5+.5*Math.sin(a),2.2);
    R(a=>lerp(.8600,.8345,fr(a))*H,.027,.007,.3,.86);R(a=>(lerp(.8470,.8210,fr(a))+.0055*Math.cos(a))*H,.028,.014,1.7);R(a=>(lerp(.8345,.8070,fr(a))-.0065*Math.cos(a))*H,.027,.019,3.6);
    // the hair rests on it
    for(let i=0;i<9;i++)for(const y of[.80,.82,.84,.86]){const q=h.P(1,Math.min(y,.858)*H,-PI2+(i/8-.5)*1.9,.030);h.bk.push([[q[0],y*H,q[2]],B.ch])}}
  // ---- a crow's shoulder: broad feathers in six rows from the neck down over the arm, each row over the next
  {const R=RNG(9),C=c[3],r0=.050*H,e0=1.30,eb=-.12,rg=v=>Math.min((v.x-.074*H)*1.0,v.y-(sy-.028*H-.02*Math.max(0,(v.x-C[0])/.05)),.062*H-Math.abs(v.z-C[2])*.9);
    h.cut('shell',{sides:[1],keep:rg,off:.012,c:0x1f1c1c,mat:M.hair,uv:()=>[.3,.5],ao:.7});
    const at=(az,s,g)=>{const e=e0-s/r0,E=Math.max(e,eb),q=h.cop(1,az,E,g,{e:.001}),k=Math.max(0,(eb-e)*r0);q[1]-=k*.97;q[0]+=Math.cos(az)*k*.10;q[2]+=Math.sin(az)*k*.05;return q};
    [[.004,5,.105,3.5],[.036,7,.120,3.7],[.070,8,.128,3.7],[.104,9,.135,3.6],[.138,9,.142,3.5],[.170,8,.150,3.2]].forEach(([s0,n,ln0,sp],k)=>{for(let i=0;i<n;i++){const az=((i+(k&1?.5:0)+.25)/(n)-.5)*sp+(R()-.5)*.14,l=ln0*(.88+R()*.26),s1=s0+(R()-.5)*.012,g0=.021-k*.0018+R()*.003,o=.012+R()*.012,dz=(R()-.5)*.20-.05,E=Math.max(e0-s1/r0,eb),n0=nz([Math.cos(az)*Math.cos(E),Math.sin(E)*.9+.12,Math.sin(az)*Math.cos(E)]),pt=t=>at(az+dz*t,s1+l*t,g0+o*t*t),b=pt(0),A=h.near(...b,0),C2=[0x38322f,0x423b37,0x302b2a,0x4a423d][(i*3+k)%4],Q=[0,.33,.66,1].map(pt);
      h.lock(Q,t=>.0205*(k<1?.85:1)*(t<.42?.62+.38*Math.sin(t/.42*PI2):Math.sqrt(Math.max(0,1-((t-.42)/.58)**2.1)))+.0005,{c:(u,v)=>mul(col0(C2),(Math.abs((u*4)%2-1)<.3?1.22:.78)*(.58+.42*smooth(0,.55,v))),n:5,m:4,d:.20,up:()=>n0,uv:(u,v)=>[.1+.8*Math.abs(u*2-1),.2+v*.3,0],bone:A.w})}})}
  // ---- two iron plates on the sword arm, the upper lying over the lower with a step between them
  {const plate=(e0,e1,W0,g0,g1,dy,cc2,k)=>{const at=(u,v,g=0)=>{const az=(u-.5)*W0-.45,rear=smooth(.0,-1.32,az),ed=lerp(e0,e1,v),q=h.cop(-1,az,Math.max(ed,-4)*PI/180,lerp(g0,g1,v*v)+g+.006*Math.exp(-((az/.30)**2))*v,{e:.003}),dn=Math.max(0,-4-ed)*.00255;return[q[0]-Math.cos(az)*dn*.10,q[1]+dy-dn-.014*Math.cos(az)*v-rear*(.013+.072*v+(e1<0?.024:0)),q[2]-rear*(.023+.038*v)]},bn=[B.ch,B.uR,k];
      h.grid(14,6,(u,v)=>at(u,v),{flip:false,cb:mul(col0(cc2),.94),c:(u,v)=>mul(col0(cc2),(1.14-.32*smooth(.35,0,v))*(.90+.14*Math.sin(u*11+v*5)*Math.sin(v*9-u*4))),mat:M.metal,uv:DULL,th:.007,ao:(u,v)=>.45+.55*smooth(0,.4,v),bone:bn});
      const rim=[];for(let i=5;i>1;i--)rim.push(at(0,i/6,.001));rim.reverse();for(let i=0;i<=14;i++)rim.push(at(i/14,1,.001));for(let i=5;i>1;i--)rim.push(at(1,i/6,.001));h.lock(rim,()=>.0052,{c:p.trim,mat:M.metal,d:1,m:5,n:26,uv:()=>[.7,0,1],bone:bn})};
    plate(30,-46,2.96,.024,.048,-.014,IRON,.46);plate(76,6,3.02,.030,.058,.0,0x74757b,.34)}
  if(p.hd===2)return;
  // ---- hair: half of it drawn back and up into a knot, the rest left to fall over the scarf
  const tie=[0,L.eye[1]+.0700*U,L.ear[2]-.0235*U],HC=[HAIR,HAIR2,HAIR3],lk=(Q,w,k,o={})=>h.lock(Q,t=>w*U*(.45+.55*smooth(0,.22,t))*Math.pow(Math.max(0,1-Math.pow(t,1.6)),.62)+.0003,{c:HC[k%3],d:.34,m:4,n:9,...o});
  h.cap(ln,{to:tie,c:HAIR3,sub:0,off:v=>.0045*U+.005*U*smooth(L.eye[1]+.02*U,L.top[1],v.r[1])+.004*U*smooth(0,L.back,v.r[2]),n:19,rough:.3});
  // combed from the hairline to the knot: many narrow locks, full over the brow
  {const K0=[[.0015,.0430,.0585],[.0085,.0440,.0570],[.0160,.0435,.0535],[.0235,.0410,.0480],[.0300,.0370,.0420],[.0350,.0320,.0350],[.0385,.0265,.0275],[.0410,.0215,.0195],[.0425,.0170,.0110],[.0432,.0145,.0025],[.0435,.0130,-.0060],[.0430,.0110,-.0145]],NK=28,K=[];for(let i=0;i<NK;i++){const t=i/(NK-1)*11,j=Math.min(10,Math.floor(t));K.push(K0[j].map((x,k)=>lerp(x,K0[j+1][k],t-j)))}
    for(const q of[-1,1])K.forEach(([x,y,z],i)=>{const a=lerp(-1.35,1.45,i/(NK-1)),e=[q*.0125*U*Math.cos(a),tie[1]-(.004+.004*Math.sin(a))*U,tie[2]+(-Math.sin(a)*.012+.002)*U];h.comb(h.at(q*x,y,z),e,t=>U*(.0042+.0014*((i*5)%3-1))*(.45+.55*smooth(0,.3,t))*(1-.55*t),{c:HC[(i+(q>0?1:0))%3],lift:t=>.0050+(i<10?.0115:.0085)*Math.pow(Math.sin(Math.min(1,t*1.12)*PI),.8)+.0013*(i*2%3)*Math.sin(t*PI)+.004*t,d:.16,solid:1,n:8,m:4,sag:i>18?-.05:0})})}
  // the side hair that does not reach the knot: over the ear and round to the back
  for(const q of[-1,1])for(const[x,y,z,y1,w,k]of[[.0405,.0190,.0170,.010,.0037,0],[.0410,.0175,.0130,.007,.0034,2],[.0428,.0135,.0060,.001,.0042,1],[.0435,.012,.0020,-.003,.0031,0]])h.comb(h.at(q*x,y,z),h.at(q*.016,y1,-.062),t=>w*U*(.10+.90*smooth(0,.40,t)),{c:HC[k],lift:t=>.0060+.0060*Math.sin(t*PI)-.004*smooth(.7,1,t),d:.18,solid:1,n:8,m:4,sag:.06});
  // the fall behind: from under the knot over the back of the head, widest behind the ears, then in to a point on the scarf
  const PR=(L0)=>y=>{let i=0;while(i<L0.length-2&&y<L0[i+1][0])i++;const a=L0[i],b=L0[i+1];return lerp(a[1],b[1],smooth(0,1,clamp((a[0]-y)/(a[0]-b[0]))))},WD=PR([[.066,.010],[.050,.034],[.030,.0505],[.008,.0525],[-.020,.0520],[-.055,.0510],[-.085,.0480],[-.110,.0440],[-.150,.0370],[-.200,.0240]]),ZB=PR([[.066,-.034],[.050,-.0535],[.030,-.0660],[.008,-.0705],[-.020,-.0715],[-.055,-.0725],[-.085,-.0790],[-.110,-.0935],[-.150,-.1110],[-.200,-.1230]]),
    fall=(f,y,e=0)=>{const w=WD(y),zb=ZB(y),zc=lerp(-.012,-.050,smooth(-.06,-.12,y));let X=f*w,Z=zc+(zb-zc)*Math.sqrt(Math.max(0,1-f*f*.97))-e;return h.at(X*(1+e*6),y,Z)},hb=g=>[B.hd,B.ch,smooth(L.eye[1]-.035*U,L.eye[1]-.100*U,g[1])],out=(v,g)=>nz([g[0]*1.1,.02,(g[2]-L.ear[2]+.004*U)]);
  h.grid(16,9,(u,v)=>{const f=u*2-1,ye=lerp(-.125,-.080,smooth(.45,1,Math.abs(f)))-.006*(Math.round(u*16)&1);return fall(f*.97,lerp(.060,ye,v),-.004)},{flip:true,c:(u,v)=>mul(col0(HAIR3),.80),mat:M.hair,uv:(u,v)=>[u*.97+.01,v*.7,1],ao:(u,v)=>.7,bone:hb});
  {const R=RNG(21),n=41;for(let k=0;k<n;k++){const f=((k*9%n)+.5)/n*2-1+(R()-.5)*.05,af=Math.abs(f),ye=lerp(-.200,-.088,smooth(.30,.95,af))+(R()-.5)*(af<.6?.075:.03),y0=k%3?.062:.030-R()*.02,e=(k%4)*.0020+.001,wv=(R()-.5)*.23,phase=R()*TAU,freq=3.6+R()*3.7,Q=[];for(let i=0;i<=7;i++){const t=i/7,y=lerp(y0,ye,t);Q.push(fall(f+wv*Math.sin(t*freq+phase)*smooth(.11,.6,t),y,e+(af>.8?.004*t:0)+.0028*Math.sin(phase+t*freq)))}lk(Q,.0036+R()*.0028,k,{up:out,n:10,d:.19,solid:k%4===0,bone:hb})}}
  // over the brow and beside the face: from the parting outwards, thin and of all lengths
  {const S=(q,P,w,k,o)=>lk(P.map(([x,y,z])=>h.at(q*x,y,z)),w,k,{up:(v,g)=>nz([g[0],0,(g[2]-L.ear[2])*.8]),n:9,...o});
    const FR=[[[.003,.0465,.0560],[.0130,.0455,.0640],[.0210,.0320,.0690],[.0245,.0150,.0705],[.0265,-.0010,.0690]],[[.004,.0480,.0550],[.0170,.0485,.0620],[.0285,.0350,.0640],[.0350,.0160,.0625],[.0375,-.0060,.0595]],[[.006,.0490,.0530],[.0220,.0490,.0580],[.0360,.0360,.0570],[.0435,.0150,.0520],[.0450,-.0120,.0480]],[[.010,.0495,.0480],[.0290,.0470,.0500],[.0430,.0330,.0480],[.0505,.0100,.0430],[.0530,-.0200,.0400],[.0515,-.0400,.0400]],[[.014,.0495,.0420],[.0360,.0440,.0400],[.0490,.0260,.0370],[.0560,.0020,.0340],[.0610,-.0200,.0330]],[[.003,.0450,.0570],[.0085,.0440,.0650],[.0130,.0330,.0690],[.0150,.0230,.0705]]];
    const W0=[.0026,.0036,.0042,.0041,.0030,.0020],j=(P,a,b)=>P.map(([x,y,z],i)=>[x+a*i,y+b*i,z]);
    for(const q of[-1,1])FR.forEach((P,i)=>{S(q,q>0?j(P,.0006*(i%3-1),-.0012*(i%2)):j(P,-.0008*(i%2),.0014*(i%3-1)),W0[i],i+(q>0?1:0));if(i<4)S(q,j(P,.0013,.0018*(i%2?1:-1)),W0[i]*.65,i+2)});
    // long ones at the temples: before the ear, over it, behind it down to the scarf
    for(const q of[-1,1]){S(q,[[.0330,.0400,.0380],[.0440,.0270,.0330],[.0485,.0050,.0290],[.0490,-.0220,.0270],[.0480,-.0480,.0290],[.0455,-.0680,.0320]],.0052,0);S(q,[[.0370,.0330,.0220],[.0480,.0180,.0170],[.0555,-.0060,.0130],[.0590,-.0340,.0110],[.0570,-.0600,.0120]],.0044,1);
      S(q,[[.0420,.0180,-.0060],[.0530,.0030,-.0130],[.0590,-.0260,-.0170],[.0620,-.0600,-.0200],[.0660,-.0900,-.0200]],.0068,2);S(q,[[.0420,.0100,-.0180],[.0530,-.0100,-.0240],[.0580,-.0420,-.0270],[.0590,-.0760,-.0300],[.0625,-.1020,-.0320]],.0076,0);S(q,[[.0400,.0040,-.0260],[.0500,-.0200,-.0330],[.0540,-.0540,-.0380],[.0520,-.0860,-.0440],[.0470,-.1130,-.0540]],.0082,1)}}
  // the knot, the loops that have slipped out of it, the red cord with its ends
  const kc=[0,tie[1]+.0145*U,tie[2]-.0065*U];h.knot(kc,.0222*U,HAIR,{sx:1.14,sy:.80,tilt:.5,coil:3});
  for(const[a,b,r,k]of[[.4,2.2,1.12,1],[2.6,4.3,1.15,0],[4.5,6.1,1.10,2],[1.5,3.0,1.20,2]]){const Q=[];for(let i=0;i<=5;i++){const t=lerp(a,b,i/5),z=Math.sin(i/5*PI),e=.62*z-.1,g=lerp(.84,r,z);Q.push([kc[0]+Math.cos(t)*Math.cos(e)*.0245*U*g,kc[1]+Math.sin(e)*.022*U*g,kc[2]+Math.sin(t)*Math.cos(e)*.0225*U*g])}h.lock(Q,t=>.0040*U*Math.sin(PI*(.12+.76*t)),{c:HC[k],d:.5,up:(v,q)=>nz([q[0]-kc[0],q[1]-kc[1],q[2]-kc[2]]),n:7,m:4})}
  {const R=[],y=tie[1]+.0045*U,ct=.5;for(let i=0;i<=16;i++){const a=-PI2+i/16*TAU,z=Math.sin(a)*.0200*U;R.push([Math.cos(a)*.0220*U,y+z*Math.sin(ct)*.9,tie[2]-.002*U+z*Math.cos(ct)])}
    const rc=R[0].slice();h.lock(R,()=>.0048*U,{c:p.cape,mat:M.cloth,d:.42,m:6,n:20,uv:null,up:(v,q)=>nz([q[0],.25*U,q[2]-tie[2]])});h.grid(7,4,(u,v)=>{const a=u*TAU,e=(v-.5)*PI;return[rc[0]+Math.cos(a)*Math.cos(e)*.0062*U,rc[1]+Math.sin(e)*.0050*U,rc[2]-.002*U+Math.sin(a)*Math.cos(e)*.0045*U]},{close:true,c:p.cape,mat:M.cloth});
    const T=(P,w)=>h.ribbon(P.map(([x,y,z])=>[rc[0]+x*U,rc[1]+y*U,rc[2]+z*U]),t=>w*U*(.7+.5*t)*(t>.97?.4:1),p.cape,{up:[.15,.9,-.4],n:9,m:4});T([[0,0,-.002],[.006,.003,-.014],[.013,-.002,-.030],[.018,-.012,-.044]],.0046);T([[0,0,-.002],[-.005,.002,-.012],[-.009,-.010,-.022],[-.011,-.028,-.027]],.0042);
    h.ribbon([R[6],[-.028*U,y+.004*U,tie[2]+.018*U],[-.040*U,y+.001*U,tie[2]+.026*U],[-.054*U,y-.010*U,tie[2]+.026*U]],t=>.0038*U*(1-.5*t),p.cape,{up:[0,1,.3],n:7,m:4})}
  // ---- the iron half of his face: two plates that meet in a ridge, thick enough to stop a blade
  if(!p.hd){const E0=L.eye[1]-L.menton,ey0=L.eye[1],cl=.0026*U,top=ey0-.135*E0,bot=ey0-1.045*E0,EDGE=0x877a67;
    const zc=y=>{const n=L.nose[2]+.0052*U,cz0=L.chin[2]+.0034*U;return y>L.nose[1]?lerp(n,L.nose[2]-.0085*U,smooth(L.nose[1],top,y)):lerp(cz0-.002*U*smooth(L.chin[1],bot,y),n,smooth(L.chin[1],L.nose[1],y))};
    const at=(u,v)=>{const q=u*2-1,k=Math.abs(q),yT=top-E0*(.20*smooth(.05,.45,k)-.17*smooth(.62,1,k)),yB=bot+E0*(.30*Math.pow(k,1.35)+.12*smooth(.7,1,k)),y=lerp(yT,yB,v),a=PI2-q*1.36,pp=h.P(2,Math.max(y,L.menton+.001),a,cl),x=pp[0];let z=Math.max(pp[2],zc(y)-Math.abs(x)*.80);const fz=k<.72?h.face(x,Math.max(y,L.menton+.001)):null;if(fz!=null)z=Math.max(z,fz+cl);if(y<L.menton){const t=(L.menton-y)/E0;z-=t*.02*U}return[x,y,z]};
    h.grid(24,9,at,{c:(u,v)=>{const k=Math.abs(u*2-1);return mul(col0(0x8c8783),(1-.12*smooth(.5,1,k))*(1.0-.17*smooth(-.04,.04,u-.5))*(.92+.20*Math.sin(u*31+Math.sin(v*11)*2)*Math.sin(v*13+u*9)))},mat:M.metal,uv:DULL,th:.0045*U,ao:.95});
    const rim=[];for(let i=0;i<=24;i++)rim.push(at(i/24,0));for(let i=1;i<5;i++)rim.push(at(1,i/5));for(let i=24;i>=0;i--)rim.push(at(i/24,1));for(let i=4;i>=0;i--)rim.push(at(0,i/5));h.lock(rim,()=>.0023*U,{c:EDGE,mat:M.metal,d:1,m:4,n:rim.length-1,uv:DULL});
    {const R=[];for(let i=0;i<=8;i++){const a=at(.5,.02+i/8*.96);R.push([0,a[1],a[2]+.0006*U])}h.lock(R,t=>(.0024+.0016*bump(t,.34,.16))*U,{c:0xa3957c,mat:M.metal,d:.6,m:4,n:9,up:[0,0,1],uv:DULL})}
    for(const q of[-1,1])for(const[k,v]of[[.72,.27],[.76,.47],[.66,.66],[.50,.80]]){const a=at(.5+q*k*.5,v),n0=nz([a[0],0,a[2]-L.ear[2]]),R=.0041*U,cc0=col0(0xb09c80);h.grid(8,2,(u,w)=>{const t=u*TAU,e=w*PI2,x=Math.cos(t)*Math.cos(e)*R,y=Math.sin(t)*Math.cos(e)*R,z=Math.sin(e)*R*.8+.0004*U;return[a[0]+x*n0[2]+z*n0[0],a[1]+y,a[2]-x*n0[0]+z*n0[2]]},{close:true,flip:true,c:cc0,mat:M.metal,uv:DULL})}
    // a thong from the upper corner over the ear, into the hair
    for(const q of[-1,1]){const a=at(q>0?1:0,.16);h.lock([a,[q*(L.skull*.99),a[1]+.006*U,L.ear[2]+.012*U],[q*(L.skull*1.02),L.eye[1]+.010*U,L.ear[2]-.002*U],[q*L.skull*.96,L.eye[1]+.004*U,L.ear[2]-.020*U]],()=>.0015*U,{c:LEA,mat:M.skin,d:.7,m:4,n:6,uv:null,up:(v,p)=>nz([p[0],0,0])})}}
  // the short blade in the other hand
  h.held(1,K=>{K.lathe(0,-.085,0,[[.013,0],[.018,.01],[.0145,.03],[.0155,.16]],8,0x1c1a1e,M.skin,{cap:false});horn(K,[[0,.085,-.05],[0,.07,0],[0,.105,.06]],[.014,.008],IRON,M.metal,6);blade(K,t=>[.075+t*.46,.05*t*t],t=>t<.75?.066-.02*t:.051*(1-t)*4+.002,.011,0x4a515c,0xd6dfe6,9)});
};
// a low run: the long blade trails behind him, the short one goes with his free arm
G.RUN.fang=Object.assign({},G.POSE0,{w:[-.34,-.40,-.10],d:[-.46,-.44,-.78],lh:[.27,-.30,.14],c:[.04,.10,0],hd:[-.10,-.06,0],h:[0,-.03,0]});
}
