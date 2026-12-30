// 绛, white hair to the waist and a red cloth over the eyes. Cut on the body of body.js after design/cast/cy-jiang
'use strict';
{
const{B,M,W,PAL,F}=G.parts,{zs,nz}=G.sculpt,T=THREE,H=1.90,PI2=PI/2;
Object.assign(PAL.jiang,{coat:0x3f3337,in:0x64221f,cape:0x4d282b,cape2:0x3c1f23,trim:0x75604b});
const HAIR=0x877c75,HAIR2=0x756a64,HAIR3=0x5d534e,LEA=0x3b302f,PLATE=0x5a4a48,LAM=0x43383a,RED=0x6b2a2c,col0=hex,bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),DULL=()=>[1,0,1];

// ---------- cloth that hangs in a cut of its own. a cape spec may name its class with `cls`
const Base=G.Cape;G.Cape=function(r,o){return new(o&&o.cls||Base)(r,o)};G.Cape.prototype=Base.prototype;
const cat=t=>{const a=t*t,b=a*t;return[-.5*b+a-.5*t,1.5*b-2.5*a+1,-1.5*b+2*a+.5*t,.5*b-.5*a]};
// few points move, a finer cloth with real folds is drawn over them, both its sides painted
class Drape extends Base{
  constructor(r,o,z){super(r,{...o,cols:z.C,rows:z.R});const{U,V}=z,C=z.C,R=z.R,nc=this.nc=U.length,nr=this.nr=V.length,N=nc*nr,wt=(L,n)=>L.map(u=>{const k=u*n,i=Math.min(n-1,Math.floor(k));return[i,...cat(k-i)]});this.wu=wt(U,C-1);this.wv=wt(V,R-1);this.th=z.th;this.a0=z.ao||[.78,12];
    const D=this.D=new Float32Array(N),ink=[];V.forEach((v,j)=>U.forEach((u,i)=>{const[f,w]=z.fold(u,v);D[j*nc+i]=f*w;ink.push(f)}));
    const mk=()=>{const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(N*3),3),a=new T.BufferAttribute(new Float32Array(N*4),4);p.setUsage(T.DynamicDrawUsage);a.setUsage(T.DynamicDrawUsage);g.setAttribute('position',p);g.setAttribute('aN',a);return{g,p,a}};
    const ix=[];for(let j=0;j<nr-1;j++)for(let i=0;i<nc-1;i++){const a=j*nc+i;ix.push(a,a+nc,a+1,a+1,a+nc,a+nc+1)}
    const out=this.out=mk(),lin=this.lin=mk();for(const[g,L]of[[out.g,0],[lin.g,1]]){const c=new Uint8Array(N*4),l=new Uint8Array(N*4),tt=new Float32Array(N*3);V.forEach((v,j)=>U.forEach((u,i)=>{const k=j*nc+i,q=z.col(i,j,u,v,ink[k],L);for(let n=0;n<3;n++)c[k*4+n]=255*clamp(q[n]);c[k*4+3]=(o.mat??7)*16+4;tt.set([z.x0+u*z.xw,v,o.rag||0],k*3)}));
      g.setAttribute('aC',new T.BufferAttribute(c,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));g.setAttribute('aT',new T.BufferAttribute(tt,3));g.setIndex(ix)}
    /* the inside hangs on the outside, not in a group: a group of its own would be drawn before the ghost */const M2=g=>{const m=new T.Mesh(g,G.capeMat||(G.capeMat=G.wornMat()));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m},li=M2(lin.g);li.renderOrder=2;this.mesh=M2(out.g);this.mesh.add(li);this.S=new Float32Array(N*3);this.SN=new Float32Array(N*3);this.sf=z.soft??.45;this.row=new Float32Array(C*3)}
  draw(){const{p,nc,nr,wu,wv,S,SN,sf,D,out,lin,row,C,R,th}=this,W3=C*3;
    for(let j=0;j<nr;j++){const v=wv[j],j0=v[0],a=v[1],b=v[2],c=v[3],d=v[4],r0=Math.max(0,j0-1)*W3,r1=j0*W3,r2=(j0+1)*W3,r3=Math.min(R-1,j0+2)*W3;for(let k=0;k<W3;k++)row[k]=p[r0+k]*a+p[r1+k]*b+p[r2+k]*c+p[r3+k]*d;
      for(let i=0;i<nc;i++){const u=wu[i],i0=u[0],e=u[1],f=u[2],g=u[3],h=u[4],k0=Math.max(0,i0-1)*3,k1=i0*3,k2=k1+3,k3=Math.min(C-1,i0+2)*3,q=(j*nc+i)*3;for(let n=0;n<3;n++)S[q+n]=row[k0+n]*e+row[k1+n]*f+row[k2+n]*g+row[k3+n]*h}}
    const P=out.p.array,N=out.a.array,L=lin.p.array,Q=lin.a.array,s=this.r.s,a0=this.a0[0],a1=this.a0[1];
    // u runs from the right hand to the left, v down: the outside of the cloth is u x v
    // Offset the folds along the smooth normal first. Read the folded surface only once it is complete.
    for(let pass=0;pass<2;pass++){
      const A=pass?P:S;
      for(let j=0;j<nr;j++)for(let i=0;i<nc;i++){
        const k=j*nc+i,q=k*3,a=i+1<nc?q+3:q,b=i?q-3:q,c=j+1<nr?q+nc*3:q,d=j?q-nc*3:q;
        const ux=A[a]-A[b],uy=A[a+1]-A[b+1],uz=A[a+2]-A[b+2],vx=A[c]-A[d],vy=A[c+1]-A[d+1],vz=A[c+2]-A[d+2];
        const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.sqrt(x*x+y*y+z*z)||1,nx=x/l,ny=y/l,nz=z/l;
        if(!pass){
          const f=D[k]*s;
          P[q]=S[q]+nx*f;P[q+1]=S[q+1]+ny*f;P[q+2]=S[q+2]+nz*f;
          SN[q]=nx;SN[q+1]=ny;SN[q+2]=nz
        }else{
          // The light takes the folds softer than they are, or the pen draws every one of them.
          const u=k*4,r=lerp(nx,SN[q],sf),v=lerp(ny,SN[q+1],sf),w=lerp(nz,SN[q+2],sf);
          N[u]=r;N[u+1]=v;N[u+2]=w;N[u+3]=clamp(a0+D[k]*a1,.45,1);
          Q[u]=-r;Q[u+1]=-v;Q[u+2]=-w;Q[u+3]=.55;
          L[q]=P[q]-nx*th*s;L[q+1]=P[q+1]-ny*th*s;L[q+2]=P[q+2]-nz*th*s
        }
      }
    }
    out.p.needsUpdate=out.a.needsUpdate=lin.p.needsUpdate=lin.a.needsUpdate=true}
}
const WA=V3(),WB=V3(),WC=V3();
// a last look after all pulling: no point of the cloth inside the body or the skirt
const keepOut=(t,off)=>{const r=t.r;if(!r.hm)return;const{p,o,C,R}=t,s=r.s,sx=Math.sin(r.yaw),cx=Math.cos(r.yaw);r.world(0,0,0,0,WC);const X=WC.x,Z=WC.z,bk=G.backMap(r,WC);for(let j=1;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3,dx=p[k]-X,dz=p[k+2]-Z,x=(dx*cx-dz*sx)/s,y=(p[k+1]-r.wy)/s;let g=9;for(const e of[-.05,0,.05])g=Math.min(g,G.backAt(bk,x+e,y));if(g>8)continue;const f=dx*sx+dz*cx-(g-off*Math.min(1,j/2))*s;if(f>0){p[k]-=sx*f;p[k+2]-=cx*f;o[k]-=sx*f;o[k+2]-=cx*f}}};
// a cloak laid round the back from arm to arm, lined with red. cut: half width and depth at the shoulders and at the hem, where its front edges hang
class Cloak extends Drape{
  constructor(r,o){const U=[0,.017,.0172],V=[],fk=o.folds||10,A=hex(o.c),A2=hex(o.c2??o.c),LN=o.c!==(o.own??PAL.jiang.cape)?A2.map(x=>x*.7):hex(o.lin||0x662427);for(let i=1;i<54;i++)U.push(lerp(.0172,.9828,i/54));U.push(.9828,.983,1);for(let j=0;j<=15;j++)V.push(j/15);const nc=U.length;
    super(r,o,{C:11,R:10,U,V,th:.007,x0:0,xw:3,
      // folds: narrow at the shoulders, deep at the hem, no two alike
      fold(u,v){const q=u*fk*TAU+Math.sin(u*9+1)*.9+Math.sin(u*23)*.35;return[Math.sin(q+Math.sin(q)*.45)*.75+Math.sin(q*1.7+v*1.3)*.25,(.003+.027*Math.pow(v,.85))*smooth(0,.06,Math.min(u,1-u))]},
      col:(i,j,u,v,f,L)=>L||i<2||i>nc-3?LN.map(x=>x*(L?.80:1)):A.map((x,q)=>lerp(x,A2[q],v)*(1+.22*f*smooth(.02,.3,v))*(j>13?.8:1))});this.q=o.cut;this.kp=o.keep??.046;this.tk=o.edge||0;this.pn=o.pin||0;r.cloak=this}
  // where a point of the cloak wants to be while its wearer stands. the top row lies on the shoulders
  want(i,j,O){const r=this.r,q=this.q,v=j/9,u=i/5-1,ph=u*(q.ph||1.60),tk=1-this.tk*smooth(.6,1,Math.abs(u)),ax=lerp(q.w0,q.w1,Math.pow(v,q.p||1))*tk,bz=lerp(q.d0,q.d1,Math.pow(v,.8))*tk,X=ax*Math.sin(ph),Z=j?lerp(q.z0,q.z1,smooth(0,.3,v))-bz*Math.cos(ph):lerp(q.zt,q.ze,Math.pow(Math.abs(u),2)),Y=lerp(q.y0-q.sl*X*X*(1-v),q.y1,v),k=smooth(0,.55,v);
    const d=r.d,c1=d.hip+d.wst;WA.set(X,Y-c1,Z).applyQuaternion(r.q[1]).add(r.pos[1]);WB.set(0,0,1).applyQuaternion(r.q[0]);const a=Math.atan2(WB.x,WB.z),c=Math.cos(a),s=Math.sin(a),p=r.pos[0];WB.set(p.x+X*c+Z*s,Y*clamp(p.y/(d.hip-.03),.45,1.1),p.z-X*s+Z*c);WA.lerp(WB,k);
    const cy=Math.cos(r.yaw),sy=Math.sin(r.yaw),S=r.s;O.set((WA.x*cy+WA.z*sy)*S+r.wx,WA.y*S+r.wy,(-WA.x*sy+WA.z*cy)*S+r.wz)}
  step(dt){const fresh=!this.init,r=this.r,p=this.p,o=this.o,C=11,R=10;if(hyp(this.vx||0,this.vz||0)<.3)this.vx=this.vz=0;super.step(dt);const sp=Math.min(1,hyp(this.vx||0,this.vz||0)/5),up=WA.set(0,1,0).applyQuaternion(r.q[1]).y,K=(r.ride?0:1)*smooth(.35,.85,up)*(1-.86*sp);
    for(let j=0;j<R;j++){const v=j/(R-1),k=fresh||j<=this.pn&&!r.ride?1:1-Math.exp(-dt*lerp(20,5,v)*K);for(let i=0;i<C;i++){const a=(j*C+i)*3;this.want(i,j,WC);const w=[WC.x,WC.y,WC.z],/* thrown up by a roll it comes down with him, not after him */kk=Math.max(k,(1-Math.exp(-dt*16))*smooth(.25,.7,(p[a+1]-w[1])/r.s)*smooth(.4,.8,up));for(let n=0;n<3;n++){const e=(w[n]-p[a+n])*kk;p[a+n]+=e;o[a+n]=fresh?p[a+n]:o[a+n]+e}}}
    // the elbows stay on their own side of the cloth
    const S=r.s,sx=Math.sin(r.yaw),cx=Math.cos(r.yaw);for(const b of[4,7]){r.world(b,0,0,0,WC);for(let j=1;j<7;j++)for(let i=0;i<C;i++){const a=(j*C+i)*3,x=p[a]-WC.x,y=(p[a+1]-WC.y)*.6,z=p[a+2]-WC.z,l=hyp(x,y,z),m=.085*S;if(l<m){const g=(m-l)*.9;p[a]-=sx*g;p[a+2]-=cx*g}}}
    if(!r.ride)keepOut(this,this.kp);this.draw()}
}
// long hair: one bundle of single locks, drawn to a point. it keeps outside the cloak. the two ends of the blindfold swing with it
const mane=o=>{const p=[],ix=[],R=RNG(5),C3=[0xa99c91,0x978a80,0x7b6f67].map(hex),n=16,m=11,red=hex(0x7a2a2c),
  quad=(b,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=b+j*(w+1)+i,d=a+w+1;ix.push(a,a+1,d,a+1,d+1,d)}},nar=v=>lerp(1,.10,Math.pow(clamp((v-.40)/.60),1.45));
  for(let j=0;j<=9;j++)for(let i=0;i<=6;i++){const v=j/9*.90;p.push([.5+(i/6-.5)*.84*nar(v),v,-.001,...C3[2].map(q=>q*.72),i*.09,v*.8,.3])}quad(0,6,9);
  for(let k=0;k<n;k++){const c=((k*7%n)+.5)/n*2-1+(R()-.5)*.08,v1=lerp(1,.68,Math.pow(Math.abs(c),1.3))-R()*.13*(k%3?1:.2),hw=.060+R()*.028,dk=.003+(k%4)*.0042,C=C3[(k*5%8)<4?0:(k*5%8)<6?1:2],b=p.length;
    for(let j=0;j<=m;j++){const t=j/m,v=v1*t,w=hw*(1-Math.pow(t,2.6))*(.62+.38*smooth(0,.2,t))+.002,x0=.5+.43*c*nar(v)+.012*Math.sin(v*8+k*2.1)*t;for(const x of[-1,0,1])p.push([x0+x*w,v,dk+(x?0:.0042*(1-.5*t)),...C.map(q=>q*(x?.90:1.06)*(1-.10*t)),k*.37+x*.10,t,.42])}quad(b,2,m)}
  if(o.ribbon)for(const[x,l,k]of[[-.10,.33,.92],[.10,.45,.78]]){const b=p.length;for(let j=0;j<=8;j++){const t=j/8;for(const e of[-1,0,1])p.push([.5+.19*(1-t)+x*(.35+1.4*t)+.03*Math.sin(t*5+x*30)+e*.074*(.60+.40*smooth(0,.3,t)),l*t*(1+(t>.9?.10*e*Math.sign(x):0)),.024+.003*e*Math.sin(t*7),...red.map(q=>q*k*(e?1:1.12)),.2,t*.3,0,7])}quad(b,2,8)}
  return{p,ix}};
class Tail extends G.Hang{
  constructor(r,o){super(r,o);this.z0=o.lie}
  lay(dt,fresh){const r=this.r,p=this.p,o=this.o,s=r.s,c=r.cloak,sx=Math.sin(r.yaw),cx=Math.cos(r.yaw),z=this.z0,C=this.C;
    // as far as the shoulder blades it lies on the hair under it, below that it is free
    for(let j=0;j<this.R;j++){const y=z.y-j*this.h/(this.R-1),f=smooth(z.fr,z.to,y),k=fresh?1:j?f*(1-Math.exp(-dt*26)):1;if(k<.001)continue;const w=smooth(z.a,z.b,y);for(let i=0;i<C;i++){const u=i/(C-1)*2-1,x=u*z.wd(j/(this.R-1)),q=z.at(y)+.018*u*u*smooth(1.80,1.74,y)-(fresh&&y<z.fr?.02:0);r.world(2,x,y-r.hm.c[2][1],q-r.hm.c[2][2],WA);r.world(1,x,y-r.hm.c[1][1],q-r.hm.c[1][2],WB);WA.lerp(WB,w);const a=(j*C+i)*3,W=[WA.x,WA.y,WA.z];for(let n=0;n<3;n++){const e=(W[n]-p[a+n])*k;p[a+n]+=e;o[a+n]=fresh?p[a+n]:o[a+n]+e}}}
    this.fall(dt);
    // `back` is where the chest has its back: in a blow it turns away from the way she goes
    if(c&&c.init){r.world(1,0,0,1,WA);r.world(1,0,0,0,WB);WA.sub(WB).setY(0).normalize();const ex=WA.x,ez=WA.z,q=c.p,fd=(A,k)=>(A[k]-r.wx)*ex+(A[k+2]-r.wz)*ez,sd=(A,k)=>(A[k]-r.wx)*ez-(A[k+2]-r.wz)*ex;
      for(let j=2;j<this.R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3,y=p[k+1],x=sd(p,k);let m=9;for(let b=0;b<9;b++)for(let a=1;a<10;a++){const g=(b*11+a)*3,y0=q[g+1],y1=q[g+34];if((y0-y)*(y1-y)>0)continue;const t=clamp((y0-y)/((y0-y1)||1e-4));if(Math.abs(lerp(sd(q,g),sd(q,g+33),t)-x)<.11*s)m=Math.min(m,lerp(fd(q,g),fd(q,g+33),t))}if(m>8)continue;const g=fd(p,k)-(m-.034*s);if(g>0){p[k]-=ex*g;p[k+2]-=ez*g;o[k]-=ex*g;o[k+2]-=ez*g}}}}}

G.cloth={Drape,Cloak,keepOut};
F.jiang.dim=G.bodyDim('jiang',H);
F.jiang.cape=({hd}={})=>{const helm=hd===2;return[
 {cls:Cloak,w:.44,h:1.44,flare:2.5,top:[0,.340,-.097],arc:.20,bz:[.02,.02],off:.02,mat:M.skin,cut:{w0:.212,w1:.415,d0:.090,d1:.305,z0:-.026,z1:-.055,zt:-.086,ze:-.042,y0:1.552,y1:.075,sl:.45}},
 {cls:Tail,pat:mane,ribbon:!hd,b:helm?1:2,w:.150,h:helm?.42:.565,cols:7,rows:12,flare:.10,top:helm?[0,.22,-.119]:[0,.080,-.106],arc:.09,c:HAIR,rag:.42,mat:15,hang:1,bz:[.070,.11],lie:{y:helm?.862*H:1.779,wd:v=>lerp(helm?.065:.042,.080,smooth(0,.26,v)),a:.895*H,b:.845*H,fr:1.36,to:1.54,at:y=>lerp(-.053,lerp(-.054,-.146,Math.pow(smooth(.915*H,.785*H,y),1.1)),clamp((.925*H-y)/(.105*H)))-(helm?.031:.0155)}}]};

F.jiang.idle=G.calm(G.IDLE.scythe,{fw:.10,y:0});
F.jiang.mk=function(s,p){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,d=P.dim,wy=.636*H,hy=c[5][1],ky=c[10][1],f=G.FACES.jiang.s,sk=(f[0]<<16)+(f[1]<<8)+f[2];
  const cc=col0(p.coat),mul=(x,k)=>x.map(q=>q*k),TR=p.trim;
  // the angle on the trunk at which the cloth lies at x, and a point on it
  // the clothes are laced in: pl is how much closer than the bare body they lie, most at the sides, least behind
  const PL=[[.79,0],[.765,-.001],[.745,-.0095],[.72,-.023],[.70,-.030],[.68,-.0235],[.66,-.0205],[.64,-.0135],[.62,-.0120],[.60,-.0125],[.58,-.0140],[.56,-.0150],[.54,-.0130],[.50,0]],pl=(y,a)=>{y/=H;let i=0;while(i<PL.length-2&&y<PL[i+1][0])i++;const q=PL[i],r=PL[i+1],s=Math.sin(a);return lerp(q[1],r[1],clamp((q[0]-y)/(q[0]-r[0])))*(s>0?1-.42*s*s:1-.55*s*s)+(s>0?.005*s*s*bump(y,.758,.028):0)},Pt=(y,a,e)=>h.P(1,y,a,e+pl(y,a));
  const ang=(y,x)=>{let a=PI2-x/.13;for(let g=0;g<6;g++)a+=(Pt(y,a,0)[0]-x)/.13;return a},on=(x,y,e)=>Pt(y,ang(y,x),e);
  // ---- skin
  const ln=h.hairline({peak:.001,K:[[-.2,-.050],[-.030,-.046],[-.018,-.030],[-.011,.002],[-.004,.0105],[.002,.0115],[.0065,.0120],[.0125,.0140],[.0165,.0155],[.0225,.0168],[.029,.0182],[.036,.0220],[.043,.0300],[.050,.0390],[.058,.0435],[.09,.0410]]});h.head(sk,{keep:v=>.011*U-ln(v),face:'jiang',neck:.80*H,tint:h.shade(ln,.30)});h.hands(sk,{L:'g',R:'g'});
  // the lips meet in one soft line
  h.grid(12,2,(u,v)=>{const a=u*2-1;return[a*L.lip[0]*.97,L.lip[1]+(.0002-(v-.5)*.0030*(1-.5*a*a))*H,L.lip[2]-(.0027+.0135*a*a)*H]},{c:(u,v)=>v===.5?0x5e332e:0x8c5b53,mat:M.skin,ao:.9});
  // ---- legs: dark trousers let into boots, a long plate on the shin
  const bt=.236*H;
  // Taper the inside of the trousers above the boot so the lifted thigh stays behind the front seam.
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-bt+.010,.445*H-v.y),sub:1,where:v=>v.y<.275*H&&v.y>.215*H,c:v=>mul([.190,.165,.170],1-.35*bump(v.y,bt,.02)),off:v=>.004+.016*bump(v.y,bt+.035,.030)+.004*Math.sin(v.a*5+v.y*50)*bump(v.y,bt+.06,.06)-.018*smooth(ky-.05,ky+.06,v.y)*smooth(.075,.03,Math.abs(v.x))});
  h.cut('shell',{keep:v=>v.arm>.4?-1:bt-v.y,sub:1,where:v=>v.y<.030*H,c:v=>mul(col0(LEA),1-.25*bump(v.y,.052*H,.007)-.2*bump(v.y,.098*H,.008)),off:v=>.007+.006*bump(v.y,bt,.012)+.006*bump(v.y,.080*H,.016)*Math.sin(v.y*170+v.a)+.007*smooth(.06,.01,v.y)+.012*smooth(c[11][2]+.10,c[11][2]+.20,v.z)*smooth(0,.02,v.y),mat:M.skin});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.021-v.y,.25-v.ny),c:0x5b4b41,off:.018,mat:M.skin});
  for(const q of[9,12]){const y0=.224*H,y1=.096*H,at=a=>.013*Math.max(0,1-Math.abs(a-PI2)*2.0);
    h.wrap(q,[[y0+.004,.010],[lerp(y0,y1,.3),.012],[lerp(y0,y1,.7),.012],[y1,.011]],{a0:PI2-.85,a1:PI2+.85,seg:12,fine:2,c:0x56504f,mat:M.metal,uv:DULL,th:.005,disp:at,dy:(a,v)=>v<.01?-.022*smooth(.25,.75,Math.abs(a-PI2)):v>.99?.016*Math.cos((a-PI2)*2.4):0});
    const R=[];for(let i=0;i<=12;i++){const g=lerp(-.85,.85,i/12);R.push([PI2+g,y0+.004-.022*smooth(.25,.75,Math.abs(g))])}for(const e of[.33,.66])R.push([PI2+.85,lerp(y0-.02,y1,e)]);for(let i=12;i>=0;i--){const g=lerp(-.85,.85,i/12);R.push([PI2+g,y1+.016*Math.cos(g*2.4)])}for(const e of[.66,.33])R.push([PI2-.85,lerp(y0-.02,y1,e)]);R.push(R[0]);
    h.lock(R.map(([a,y])=>h.P(q,y,a,.0145+at(a))),()=>.0042,{c:TR,mat:M.metal,uv:DULL,d:.8,m:3,n:26,bone:q+1})}
  // ---- soft armour, tight as a skin, from the neck to the wrist
  h.cut('shell',{keep:v=>v.arm>.5?1.46-v.s:Math.min(v.y-.690*H,.850*H-v.y),sub:1,where:v=>v.arm>.4&&v.s>.80&&v.s<1.16,c:v=>mul(cc,1-.10*bump(v.s,1,.2)*(v.arm>.5?1:0)),mat:M.skin,off:v=>v.arm<.5?.003+pl(v.y,v.a):.0035+(.0016*Math.sin(v.s*40+Math.sin(v.a+.6)*2.2)+.0008)*bump(v.s,.98,.15)});
  // the right side goes under, the left lies over it: two seams of dull bronze from the neck to the right armpit
  const nw=g=>h.near(...g).w,seam=(Q,w=.0036)=>h.strap(1,Q.map(([x,y])=>{const a=ang(y*H,x*H);return[a,y*H,pl(y*H,a)-.005*smooth(.812,.826,y)]}),w,{e:.0125,c:TR,mat:M.metal,uv:DULL,th:.004,m:1,n:Q.length*4,bone:nw});
  seam([[.0335,.842],[.018,.829],[0,.8175],[-.020,.802],[-.040,.785],[-.058,.766],[-.070,.750]]);
  seam([[.055,.823],[.036,.810],[.012,.790],[-.012,.770],[-.036,.750],[-.056,.732],[-.070,.714]],.0030);
  seam([[-.0335,.842],[-.022,.832],[-.008,.823]]);
  h.strap(1,[[.034,.846],[.018,.8325],[0,.8205],[-.020,.8045],[-.040,.7875],[-.058,.769],[-.070,.754]].map(([x,y])=>{const a=ang(y*H,x*H);return[a,y*H,pl(y*H,a)-.005*smooth(.812,.826,y)]}),.006,{e:.0065,c:mul(cc,.86),th:.004,m:1,n:28,bone:nw});
  // ---- the high collar: black outside, red within, its front corners rounded off
  {const ca=v=>.055+.10*smooth(0,1,v)+.34*smooth(.72,1.02,v),yb=a=>lerp(.8395,.8215,smooth(-.3,1,Math.sin(a)))*H,yt=a=>lerp(.8765,.8640,smooth(-.6,.9,Math.sin(a)))*H,cb=q=>[B.ch,B.hd,.25*smooth(.845*H,.875*H,q[1])],
    at=(u,v,g=0)=>{const w=ca(v),a=lerp(PI2+w,PI2+TAU-w,u),y=lerp(yb(a),yt(a),v),q=h.P(1,Math.min(y,.858*H),a,lerp(.0165,.0125,v)+g);return[q[0],y,q[2]]};
    h.grid(36,6,(u,v)=>at(u,v),{flip:false,mat:M.skin,c:(u,v)=>mul(cc,.80+.12*v),cb:col0(p.in),th:.006,bone:cb});
    const e=[];for(let i=0;i<=5;i++)e.push(at(0,i/5*.96,-.003));for(let i=1;i<18;i++)e.push(at(i/18,1,-.003));for(let i=5;i>=0;i--)e.push(at(1,i/5*.96,-.003));
    h.lock(e,()=>.0036,{c:p.in,mat:M.cloth,uv:null,d:1,m:4,n:34,bone:cb});
    const b=[];for(let i=0;i<=4;i++)b.push(at(0,i/4*.90,.0025).map((x,k)=>k?x:x-.010));for(let i=1;i<16;i++)b.push(at(i/16,.86,.0025));for(let i=4;i>=0;i--)b.push(at(1,i/4*.90,.0025).map((x,k)=>k?x:x+.010));h.lock(b,()=>.0022,{c:TR,mat:M.metal,uv:DULL,d:1,m:3,n:32,bone:cb})}
  // ---- small plates laced in rows, over and under the sash
  const wb=q=>[B.hip,B.ch,smooth(.60*H,.70*H,q[1])],row=(y0,y1,n,e0,e1,ph)=>{const nu=n*3,um=u=>{const k=Math.round(u*nu);return(Math.floor(k/3)+[0,.10,.90][k%3])/n};
    h.grid(nu,4,(u,v,i,j)=>{const a=um(u)*TAU+ph-PI2,gr=i%3===0,vv=[0,.45,.97,1,1][j],y=lerp(y0,y1,vv)+(gr&&j>1?.004:0)-(gr?0:.0015*Math.sin(Math.floor(i/3)*2.4)),e=lerp(e0,e1,vv)-(gr?.0035:0)-(j===4?.007:0);return Pt(y,a,e)},{close:true,flip:true,mat:M.skin,c:(u,v)=>{const i=Math.round(u*nu),j=Math.round(v*4);return mul(col0(LAM),i%3===0?.40:j===0?.55:j>=2?1.18:.95)},bone:wb});
    for(let i=0;i<n;i++){const a=(i+.5)/n*TAU+ph-PI2;if(Math.sin(a)<-.05)continue;const q=Pt(lerp(y0,y1,.72),a,lerp(e0,e1,.72)),m=[Math.cos(a),0,Math.sin(a)],w=.0036,t=[-m[2],0,m[0]],pt=[[t[0]*w,0,t[2]*w],[0,w,0],[-t[0]*w,0,-t[2]*w],[0,-w,0]];h.grid(4,1,(u,v)=>{const k=pt[Math.round(u*4)%4];return v>.5?[q[0]+m[0]*.0035,q[1],q[2]+m[2]*.0035]:[q[0]+k[0],q[1]+k[1],q[2]+k[2]]},{close:true,c:0x94744e,mat:M.skin,bone:wb(q)})}};
  row(.6985*H,.6835*H,24,.0055,.0080,.1);row(.7145*H,.6990*H,24,.0060,.0090,0);
  row(.6100*H,.5825*H,28,.0075,.0125,.05);row(.6270*H,.6035*H,26,.0070,.0120,.1);row(.6440*H,.6235*H,26,.0060,.0110,0);
  // ---- the sash, wound three times
  {const S=(y0,y1,e,ph,k,n=11)=>{const w=(a,v)=>Math.sin(v*n+Math.sin(a*2+ph)*1.6);h.grid(28,5,(u,v)=>{const a=u*TAU-PI2,q=Math.sin(v*PI);return Pt(lerp(y0(a),y1(a),v),a,e*(.35+.65*Math.pow(q,.4))+.0028*w(a,v)*q)},{close:true,flip:true,mat:M.skin,c:(u,v)=>mul(cc,k*(.86+.20*w(u*TAU-PI2,v))),bone:wb})};
    S(a=>.6675*H,a=>.6385*H,.0085,.4,.86);S(a=>(.6865-.002*Math.cos(a))*H,a=>(.6620-.006*Math.cos(a))*H,.0100,2.2,.94);S(a=>(.6790+.0055*Math.cos(a))*H,a=>(.6530+.0075*Math.cos(a))*H,.0125,1.1,.90,8)}
  // ---- the long skirt: two halves, each going with its own leg, open in front down to the floor and lined with red
  const y00=.612*H,hem=a=>(.032+.003*Math.sin(a*6)+.008*smooth(-.2,-1,Math.sin(a)))*H,cz=y=>lerp(h.prof('legs',Math.max(y,.52*H)).cz,-.02,smooth(.60*H,.38*H,y)),mem={};
  // how far out it hangs at an angle and height: straight down from the widest place above
  const rob=(a,y)=>{const k=Math.round(a*60);let r=mem[k];if(!r){r=mem[k]=[];let m=0;for(let j=0;j<=16;j++){const Y=lerp(y00,.03*H,j/16);m=Math.max(m*.999,h.R('legs',Math.max(Y,.42*H),k/60)+pl(Y,k/60)*smooth(.53*H,.57*H,Y));r.push(m)}}const u=clamp((y00-y)/(y00-.03*H))*16,i=Math.min(15,Math.floor(u)),v=clamp((.60*H-y)/(.57*H)),sx=Math.cos(a),sz=Math.sin(a),fl=Math.pow(v,1.25);return lerp(r[i],r[i+1],u-i)+(sz>0?sz*(h.prof('legs',Math.max(y,.52*H)).cz-cz(y))+.020*sz*bump(y,.46*H,.07*H):0)+.006+.007*smooth(.03,.2,v)+fl*(.105*sx*sx+(sz>0?-.010:.100)*sz*sz)};
  // the middle of the back belongs to the hips, the sides go with the legs, the front edges hardly
  const legb=q=>g=>{const y=g[1],X=g[0]*q,t=q>0?B.tL:B.tR,back=g[2]<0,s0=back?smooth(.005,.085,X):.36+.64*smooth(0,.050,X);if(y>d.hip+.08)return wb(g);
    // it goes with the thigh as far as the knee and falls straight from there. one rule all round, or it tears at the side
    // where it hangs wholly with the leg it is carried on by the shin, or a heel thrown back comes out at the side
    if(y<ky&&s0>.9)return[t,q>0?B.sL:B.sR,lerp(.55,.88,smooth(.07,-.05,g[2]))*smooth(ky,ky-.22,y)];
    return[B.hip,t,s0*(y>ky?smooth(d.hip+.08,back?ky+.20:d.hip-.08,y):lerp(1,back?.36:.42,smooth(0,1,1-y/ky)))]};
  for(const q of[9,12])for(const y of[.03,.08,.13,.18,.23])h.bk.push([h.P(q,y*H,-PI2,.030),h.prof(q,y*H).w]); // the cloak keeps off the boots too
  // its front edges lie one over the other down to the thighs and part below
  const edge=y=>lerp(-.022,.050,Math.pow(clamp((.465*H-y)/(.43*H)),.95))*H;
  const panel=q=>{const nu=28,nv=13,um=i=>i===0?0:i===1?.030:i===2?.032:lerp(.032,1,(i-2)/(nu-2)),lb=legb(q),ph=q>0?.4:1.7,fold=(a,t)=>{const w=a*13/TAU*PI+ph+Math.sin(a*2.3+ph)*.7;return Math.sin(w*2+Math.sin(w*2)*.55)*.7+Math.sin(w*3.1+1.7+t*.8)*.3},an=(u,y)=>lerp(PI2-Math.asin(clamp(edge(y)/(rob(PI2,y)*1.03),-.95,.95)),-PI2-.05,u);
    h.grid(nu,nv,(U0,v,i,j)=>{const u=um(i),y=lerp(y00,hem(an(u,.3*H)),v),a=an(u,y),aa=q>0?a:PI-a,t=clamp((.60*H-y)/(.57*H)),r=rob(aa,y)+(q>0?.007*smooth(.35,0,u):0)+.024*(.12+.88*Math.pow(t,.7))*smooth(0,.06,t)*fold(a,t)*(.25+.75*smooth(.03,.16,u)),m=[Math.cos(aa)*r,y,cz(y)+Math.sin(aa)*r];if(Math.sin(aa)<.2&&!(i&1)&&!(j%2))h.bk.push([m,lb(m)]);return m},
     {th:.005,flip:q<0,mat:M.skin,c:(u,v)=>{const i=Math.round(u*nu);return i<2?p.in:mul(cc,(.92-.10*v)*(1+.24*fold(lerp(PI2,-PI2,um(i)),v)*smooth(.05,.35,v)))},cb:mul(col0(p.in),.80),ao:(u,v)=>1-.45*smooth(.1,-.8,fold(lerp(PI2,-PI2,u),v))*smooth(.10,.5,v),bone:lb})};
  panel(1);panel(-1);
  // ---- the red cord: a knot, two loops, two ends with tassels, on the end of the sash
  {const X=.034*H,yk=.6565*H,lo=q=>[B.hip,B.tL,.42*smooth(.62*H,.52*H,q[1])],K=on(X,yk,.021),n0=nz([K[0],0,K[2]]),t=[n0[2],0,-n0[0]],
    skr=(x,y,e)=>{const r=a=>Math.max(h.R('legs',y,a)+pl(y,a)+(y>.575*H?.012:0),y<.60*H?rob(a,y)+.010:0);let a=PI2-x/.15;for(let g=0;g<6;g++)a+=(Math.cos(a)*r(a)-x)/.15;const q=r(a)+e-.022;return[Math.cos(a)*q,y,cz(y)+Math.sin(a)*q]},pt=(x,y,z)=>[K[0]+t[0]*x*H+n0[0]*z,yk+y*H,K[2]+t[2]*x*H+n0[2]*z],br=(u,v)=>mul(col0(RED),.82+.30*((v*24+u*2)%1));
    h.grid(8,8,(u,v)=>skr(lerp(X-.031,X+.033,u),lerp(.640*H,.548*H-.006*u,v),.026+.002*Math.sin(u*9)),{flip:false,c:(u,v)=>mul(cc,.80+.10*Math.sin(u*9)),th:.004,bone:lo});
    for(const[q,w,g]of[[-1,.031,-.0175],[1,.030,-.0195]])h.lock([[0,0,.004],[q*.010,.006,.010],[q*w*.75,.0035,.010],[q*w,-.006,.006],[q*w*.82,g,.004],[q*w*.40,g*.80,.008],[0,-.002,.008]].map(a=>pt(...a)),()=>.0050,{c:br,mat:M.cloth,uv:null,d:.9,m:6,n:22,up:()=>n0,bone:wb});
    for(const[x,y,e]of[[-.0045,.0035,.014],[.0045,.0035,.014],[0,-.003,.016]])h.grid(7,5,(u,v)=>{const a=u*TAU,b=(v-.5)*PI;return pt(x+Math.cos(a)*Math.cos(b)*.0050,y+Math.sin(b)*.0062,e+Math.sin(a)*Math.cos(b)*.009)},{close:true,flip:true,c:RED,mat:M.cloth,bone:wb});
    for(const[x,ye,l]of[[X-.011,.5765,.030],[X+.014,.5700,.040]]){const y0=yk-.008,y1=ye*H,Q=[];for(let i=0;i<=5;i++){const v=i/5;Q.push(skr(lerp(X,x,smooth(0,.5,v)),lerp(y0,y1,v),lerp(.034,.044,v)))}h.lock(Q,()=>.0050,{c:br,mat:M.cloth,uv:null,d:.95,m:6,n:12,up:()=>n0,bone:q=>q[1]>.60*H?wb(q):lo(q)});
      const a=skr(x,y1,.044),b=skr(x,y1-.017*H,.046),g=skr(x,y1-(.017+l)*H,.050),tw=lo(b);h.lock([a,b],v=>.0082+.0014*bump(v,.05,.12)+.0014*bump(v,.95,.12),{c:0x94744e,mat:M.metal,uv:DULL,d:1,m:7,n:5,up:()=>n0,bone:tw});
      h.lock([b,[lerp(b[0],g[0],.5),lerp(b[1],g[1],.5),lerp(b[2],g[2],.5)+.003],g],v=>.0095+.0045*smooth(0,.5,v),{c:(u,v)=>mul(col0(RED),(.72+.36*((u*9)%1))*(1-.15*v)),mat:M.cloth,uv:null,d:.8,m:10,n:5,up:()=>n0,bone:tw})}}
  // ---- forearms: leather in rings, a bronze rim at either end
  for(const q of[3,6]){const y0=.580*H,y1=hy-.004,n=6;for(let i=0;i<n;i++){const a=lerp(y0,y1,i/n),b=lerp(y0,y1,(i+1)/n);h.wrap(q,[[a+.001,.009-i*.0004],[a-.004,.0145-i*.0006],[lerp(a,b,.5),.0125-i*.0006],[b-.004,.0095-i*.0006]],{seg:16,c:(u,v)=>mul(col0(LEA),1.18-.25*v),mat:M.skin,ao:(u,v)=>1-.4*smooth(.7,1,v)})}
    for(const[y,e]of[[y0+.002,.014],[y1+.002,.0085]])h.wrap(q,[[y+.0055,e-.003],[y+.004,e+.003],[y-.004,e+.003],[y-.0055,e-.003]],{seg:16,c:TR,mat:M.metal,uv:DULL})}
  // ---- the cloak where it lies on the shoulders, under the plates; from there on it swings (Cloak)
  {const A=col0(p.cape),lm=A[0]*.3+A[1]*.59+A[2]*.11,cy=A;h.cut('shell',{keep:v=>Math.min(v.arm>.7?-1:.3,v.y-.801*H,(-.004+.045*smooth(.80*H,.83*H,v.y)-v.z)*3,.836*H-v.y),sub:1,where:v=>v.y>.80*H,c:v=>mul(cy,1+.16*Math.sin(v.a*17+Math.sin(v.a*5))),off:v=>(.012+.0035*Math.sin(v.a*17+Math.sin(v.a*5))*smooth(.805*H,.83*H,v.y))*(1-.6*smooth(.062*H,.085*H,Math.abs(v.x)))})}
  // ---- the shoulders: four rows of plates lying close, each row over the next, and on the outermost three a long thin spike
  const CO={e:.002,rx:.0425,rz:.047};
  for(const sd of[1,-1]){const bn=sd>0?B.uL:B.uR;for(const[A,n,e0,e1,g0,k,ph]of[[1.22,7,26,-15,.004,.80,0],[1.20,7,44,6,.0095,.70,.5],[1.10,6,64,26,.0135,.55,0],[.98,5,92,46,.0165,.38,.5]]){const nu=n*4,um=i=>{const j=Math.min(n-1,i>>2),q=i-j*4;return(j+[0,.07,.5,.93,1][q])/n},
      at=(i,j,o=0)=>{const u=um(i),az=(u*2-1)*A,x=Math.abs(az)/A,q=i===nu?0:i%4,t=[0,.5,.86,.90,1,1][j],pk=Math.exp(-((az/.55)**2)),mid=q===2?1:q===0?0:.62,sc0=(1-mid)*(3+3*pk)*smooth(.5,1,t),cn=(e0-e1)*.62*Math.pow(x,7)*smooth(.3,1,t);
        return h.cop(sd,az,(lerp(e0,e1,t)+sc0+cn+Math.sin(j*2.1+Math.floor(i/4)*2.7+ph)*.6)*PI/180,g0*.72+.011*smooth(.15,-.35,Math.sin(az))+.0035*t+pk*.008*t*t*(.30+.70*mid)-(q===0?.0030:0)-(j===5?.007:0)+o,CO)};
      h.grid(nu,5,(u,v,i,j)=>at(i,j),{flip:sd>0,mat:(u,v)=>Math.round(v*5)>2?M.metal:M.skin,uv:DULL,c:(u,v)=>{const i=Math.round(u*nu),j=Math.round(v*5),q=i===nu?0:i%4;return j===5?mul(col0(TR),.4):j>2?mul(col0(TR),k<.5?1:.66):mul(col0(PLATE),(.50+.62*[0,.5,.86][j])*(q===0?.42:q===2?1.12:.94))},ao:(u,v)=>.55+.45*smooth(0,.4,v),bone:[B.ch,bn,k]})}}
  for(const sd of[1,-1])for(const[az,el,tz,l]of[[.10,47,.10,.155],[-.12,25,-.10,.180],[.06,4,.05,.165]]){const g=h.cop(sd,az-.02,(el+14)*PI/180,.012,CO),q=h.cop(sd,az,el*PI/180,.021,CO),e=nz([sd*.93,-.26,tz]);h.lock([g,q,[q[0]+e[0]*l*.45,q[1]+e[1]*l*.45+.006,q[2]+e[2]*l*.45],[q[0]+e[0]*l,q[1]+e[1]*l+.002,q[2]+e[2]*l]],t=>.0125*(1-Math.pow(t,1.3))*(.6+.4*smooth(0,.2,t))+.0003,{c:0x62574f,mat:M.skin,d:.85,m:4,n:6,up:[0,1,0],bone:[B.ch,sd>0?B.uL:B.uR,.65]})}
  if(p.hd===2)return;
  // ---- hair, parted in the middle. the skull under it, then broad locks combed from the parting to the back
  const tie=[0,L.eye[1]+.012*U,L.back+.010*U],sf=v=>{const x=Math.abs(v.r[0]),dn=L.top[1]-v.r[1],z=v.r[2]-L.ear[2];return(z+.62*x+.72*dn)/U};
  h.cap(ln,{to:tie,c:v=>mul(col0(HAIR),(1.04-.34*Math.pow(.5+.5*Math.sin(sf(v)*150+Math.sin(sf(v)*61)*1.3+(v.r[0]>0?.8:0)),4))*(1-.35*bump(v.r[0]/U,0,.0011)*smooth(-.035,-.02,(v.r[2]-L.ear[2])/U))),off:v=>{const q=sf(v)*165,lo=smooth(-.012,.022,(v.r[1]-L.eye[1])/U);return(.0022+.0040*lo+.0042*smooth(.02,.06,(v.r[1]-L.eye[1])/U)-.0040*bump(v.r[0]/U,0,.0030)*smooth(-.035,-.02,(v.r[2]-L.ear[2])/U)+.0011*Math.sin(q+Math.sin(q)*.5)*smooth(-.01,.02,(v.r[1]-L.eye[1])/U))*U},rough:0,edge:.007*U,cut:{uv:v=>[clamp((sf(v)+.07)/.20)*.94+.03,clamp((L.top[1]-v.r[1]+Math.abs(v.r[0]))/(.16*H))]}});
  // the locks that show most: down from the parting under the ring, and along above the band to the tie
  for(const q of[-1,1])for(const[x,y,z,x1,y1,z1,w,k]of[[.030,.040,.040,.004,.018,-.050,.0062,1],[.036,.034,.028,.006,.015,-.050,.0066,0],[.039,.031,.006,.008,.011,-.050,.0062,1]])h.comb(h.at(q*x,y,z),h.at(q*x1,y1,z1),t=>w*U*(.4+.6*smooth(0,.25,t))*(1-.25*t),{c:k?HAIR2:HAIR,lift:t=>.0068+.0022*Math.sin(t*PI),d:.14,n:9});
  // loose behind the ears down to the shoulders: clear of the collar, then out over the cloak. hr: how far out the head reaches at a height and angle, ears left out
  h.sph([0,1,0]);const sc=h.sc,hr=(a,y)=>{const dy=y-sc[1];let r=.055*U;for(let g=0;g<5;g++)r=Math.sqrt(Math.max(1e-4,h.sph([Math.cos(a)*r,dy,Math.sin(a)*r])**2-dy*dy));return r},rp=(a,y,e)=>{const r=hr(a,y)+e;return[Math.cos(a)*r,y,sc[2]+Math.sin(a)*r]};
  const mb=g=>[B.hd,B.ch,smooth(.895*H,.845*H,g[1])],zb=y=>lerp(-.054,-.146,Math.pow(smooth(.915*H,.785*H,y),1.1));
  // A central fall from the parting passes over the thorns and cloth into the moving tail.
  if(!p.helm)for(const q of[-1,1])for(let i=0;i<5;i++){
    const a=q*(.038+i*.089),Q=[],lift=.00095*(i%3);
    for(let j=0;j<=8;j++){const t=j/8,b=lerp(.14+i*.053,PI2,t),x=a*(1+.32*Math.sin(t*PI))+.048*Math.sin(t*5+i*.37)*Math.sin(t*PI),v=[Math.sin(x)*Math.sin(b),Math.cos(b),-Math.cos(x)*Math.sin(b)],r=h.sph(v)+(.009+.010*smooth(.32,.68,t)-.005*smooth(.78,1,t)+lift)*U;Q.push(v.map((g,k)=>sc[k]+r*g))}
    const y0=L.eye[1],r=hr(-PI2+a,y0)+(.015+lift)*U;
    for(let j=0;j<=6;j++){const t=j/6,y=lerp(y0,(.813+.015*(i%3))*H,t),k=smooth(.919*H,.823*H,y);Q.push([Math.sin(a)*r*(1+.13*t)+.0055*Math.sin(t*5+i*.67+q*.32),y,lerp(sc[2]-Math.cos(a)*r,zb(y)-.015+.040*a*a,k)])}
    h.lock(Q,t=>U*(.0049+.0011*(i%2))*(.35+.65*smooth(0,.23,t))*(1-.96*smooth(.72,1,t)),{c:[HAIR2,HAIR,HAIR2,HAIR,HAIR3][i],m:4,n:17,d:.25,up:(v,g)=>nz([g[0],Math.max(0,g[1]-sc[1]),g[2]-sc[2]]),bone:mb,solid:i%3===0})}
  // single locks of many lengths, more of them behind the ears than over the nape, where the long bundle (Tail) hangs
  {const at=(ps,y,e)=>{const a=-PI2+ps,k=Math.pow(clamp((.925*H-y)/(.105*H)),1.25);let r=0;for(let q=0;q<4;q++){const Y=lerp(L.eye[1],y,q/3);if(Y>L.menton+.004*U)r=Math.max(r,hr(a,Y)+.0030*U)}r=r||.058*U;const x1=Math.sin(ps)*.0600*U,z1=lerp(L.ear[2]-.040,zb(y),Math.pow(Math.max(0,Math.cos(ps)),.9));return[lerp(Math.cos(a)*r,x1,k)*(1+e*6),y,lerp(sc[2]+Math.sin(a)*r,z1,k)-e*Math.cos(ps)]},up=(v,g)=>nz([g[0]*1.1,.02,g[2]-L.ear[2]+.02]);
    h.grid(14,7,(u,v)=>at((u*2-1)*1.16,lerp(L.eye[1],(.846+.010*(Math.round(u*14)&1))*H,v),-.002),{flip:true,c:mul(col0(HAIR3),.75),mat:M.hair,uv:(u,v)=>[u*.97+.01,v*.7],ao:.7,bone:mb});
    [[-1.40,.838,0],[-1.24,.806,1],[-1.06,.822,2],[-.90,.796,0],[-.72,.812,1],[-.50,.80,0],[-.26,.80,2],[0,.80,0],[.24,.80,1],[.48,.80,0],[.70,.800,2],[.88,.815,0],[1.05,.792,1],[1.22,.816,0],[1.39,.830,2]].forEach(([ps,ye,k],i)=>{const Q=[],y0=L.eye[1]+.001*U;for(let j=0;j<=7;j++){const t=j/7;Q.push(at(ps+.05*Math.sin(t*4+i),lerp(y0,ye*H,t),.0008+(i%3)*.0016))}h.lock(Q,t=>U*(.0098-.0022*(i&1))*(.75+.25*smooth(0,.2,t))*Math.pow(Math.max(0,1-Math.pow(t,3)),.8)+.0004,{c:[HAIR,HAIR2,HAIR3][k],d:.16,m:4,n:11,up,bone:mb,solid:i&1})})}
  // the two long locks before the ears, down over the breast to the waist
  const nb=g=>[B.hd,B.ch,smooth(.885*H,.822*H,g[1])];
  for(const q of[-1,1]){const A=[[.0025,.0675,.036,0],[.0060,.0610,.0490,0],...[[.0465,.28,.0095],[.0330,.50,.0078],[.020,.60,.0066],[.004,.625,.0062],[-.014,.65,.0062],[-.032,.72,.0052]].map(([y,a,e])=>{const g=rp(PI2-a*1,L.eye[1]+y*U,e*U);return[g[0]/U,y,(g[2]-L.ear[2])/U]}),[.0430,-.056,.0400]].map(([x,y,z])=>h.at(q*x,y,z)),tail=[[.0405,.858,.030],[.0400,.838,.022],[.0440,.810,.018],[.0485,.780,.016],[.0500,.750,.014],[.0480,.722,.013],[.0440,.700,.013],[.0410,.680,.012]].map(([x,y,g],i)=>{const m=on(q*x*H,y*H,g);const z=[.110,.105,.103,.110][i];if(z)return[q*x*H,y*H,Math.max(z,m[2]>.02&&i>1?m[2]:0)];return m});
    const Q=[...A,...tail],up=(v,g)=>nz([g[0]*1.1,0,.045+(g[2]-L.ear[2])*(g[1]<.86*H?1.2:.6)]);
    for(const[o,w,n,k,ln2,dz]of[[0,.0062,28,HAIR,15,0],[-.0052,.0044,22,HAIR2,13,-.0012],[.0050,.0040,22,HAIR2,14,-.0006]]){const R=Q.slice(0,ln2).map((g,i)=>{const m=up(0,g),t=smooth(0,3,i)*(1-.35*smooth(9,14,i));return[g[0]+m[2]*q*o*U*t*-1+m[0]*dz*U,g[1],g[2]+m[0]*q*o*U*t+m[2]*dz*U]});
      h.lock(R,t=>U*(w*.55+w*.55*smooth(.02,.14,t))*(1-.30*smooth(.35,.7,t))*Math.pow(Math.max(0,1-Math.pow(t,4)),.7)+.0004,{c:k,d:.36,m:4,n,up,bone:nb})}}
  // ---- a branch of iron thorn pushed round the head like a pin: high over the brow, where its two ends pass without meeting, lower behind
  {const n=48,rg=[];for(let i=0;i<=n;i++){const f=i/n,a=PI2+lerp(.17,TAU-.13,f),en=smooth(.10,0,Math.min(f,1-f)),y=L.eye[1]+(.0400+.0085*Math.sin(a)+.0010*Math.sin(a*7)+en*(f<.5?.0060:-.0010))*U;rg.push([a,rp(a,y,(.0122+.0008*Math.sin(a*9)+.0030*en)*U)])}for(let g=0;g<3;g++){const m=rg.map(x=>x[1].slice());for(let i=1;i<n;i++)for(let k=0;k<3;k+=2)rg[i][1][k]=(m[i-1][k]+m[i][k]*2+m[i+1][k])/4}
    h.lock(rg.map(x=>x[1]),t=>.0023*U*(.25+.75*smooth(0,.08,Math.min(t,1-t))),{c:0x5f4e40,mat:M.skin,d:1,m:5,n:44,up:[0,1,0]});
    for(let i=0;i<24;i++){const[a,g]=rg[Math.floor((i+.4)/24*n)],o=[Math.cos(a),0,Math.sin(a)],t=[-o[2],0,o[0]],u=[.95,-.80,.35][i%3],l=(.0135+.0050*((i*7%5)/4))*U,sl=i%2?.35:-.35,e=nz([o[0]*.75+t[0]*sl,u,o[2]*.75+t[2]*sl]);h.lock([g,[g[0]+e[0]*l*.5,g[1]+e[1]*l*.5,g[2]+e[2]*l*.5],[g[0]+e[0]*l,g[1]+e[1]*l+.0004*U,g[2]+e[2]*l]],v=>.0030*U*(1-v)+.0001,{c:0x695747,mat:M.skin,d:1,m:3,n:2,up:t})}}
  // ---- the cloth over the eyes, tied behind. the bridge of the nose lifts it, the mouth stays bare
  if(p.hd!==1){const n=48,J=5,yy=(a,v)=>{const b=Math.sin(a),fr=smooth(-.10,.70,b),x=Math.cos(a);return L.eye[1]+lerp(lerp(.0050+.0030*bump(b,-.05,.25),.0168,fr),lerp(-.0075,-.0192+.0062*Math.exp(-((x/.24)**2)),fr),v)*U},
      // every row lies on the face by itself: drawn tight over the sockets, resting on brow, nose and cheeks
      rows=[...Array(J+1)].map((_,j)=>{const v=j/J;let r=[];for(let i=0;i<n;i++){const a=i/n*TAU;r.push(Math.max(hr(a,yy(a,v)),lerp(hr(a,yy(a,0)),hr(a,yy(a,1)),v)-.0008*U))}for(let g=0;g<4;g++){const m=r.slice();for(let i=0;i<n;i++)r[i]=Math.max(m[i],(m[(i-1+n)%n]+m[(i+1)%n])/2)}for(let i=0;i<n;i++){const a=i/n*TAU,b=Math.sin(a);if(b>-.30&&b<.46)r[i]=Math.min(r[i],(L.skull-.0002*U)/Math.abs(Math.cos(a)));/* the tip of the nose stays the foremost point */if(b>.6)r[i]=Math.min(r[i],(L.ear[2]-sc[2]+lerp(.0672,.0712,v)*U)/b)}return r}),sm=rows[2];
    const at=(a,v,e)=>{const k=((a/TAU%1)+1)%1*n,i=Math.floor(k),z=clamp(v)*J,j=Math.min(J-1,Math.floor(z)),g=q=>lerp(rows[q][i%n],rows[q][(i+1)%n],k-i),r=lerp(g(j),g(j+1),z-j),q=r+(e+.0006*Math.sin(v*9+a*2)*Math.sin(v*PI)-.0008*Math.pow(Math.abs(v*2-1),4))*U;return[Math.cos(a)*q,yy(a,v),sc[2]+Math.sin(a)*q]};
    h.grid(n,5,(u,v)=>at(u*TAU,v,Math.sin(u*TAU)>0?lerp(.0014,.0020,smooth(.3,.9,Math.sin(u*TAU))):lerp(.0014,.0082,smooth(.10,-.22,Math.sin(u*TAU)))),{close:true,flip:true,th:.0014*U,c:(u,v)=>mul(col0(RED),.90+.16*Math.sin(v*9+u*TAU*2)),mat:M.cloth});
    if(p.helm)return;
    const kz=sc[2]-sm[Math.round(n*.75)]-.0185*U,ky0=L.eye[1]-.001*U,kn=(x,y,z)=>[(x+.027)*U,ky0+y*U,kz+(z+.005+x*.36)*U];
    h.grid(8,6,(u,v)=>{const a=u*TAU,b=(v-.5)*PI;return kn(Math.cos(a)*Math.cos(b)*.0052,Math.sin(b)*.0078,Math.sin(a)*Math.cos(b)*.0048)},{close:true,flip:true,c:RED,mat:M.cloth});
    const rb=(Q,w,k,o={})=>h.ribbon(Q.map(a=>kn(...a)),w,mul(col0(RED),k),{d:.10,m:6,n:Q.length*4,...o});
    for(const q of[-1,1])rb([[0,0,-.002],[q*.009,.0045,-.010],[q*.018,-.002,-.016],[q*.021,-.018,-.016],[q*.015,-.030,-.011],[q*.006,-.018,-.006],[0,0,-.003]],t=>.0078*U*(.5+.5*Math.sin(t*PI)),.95,{d:.12,up:(v,g)=>nz([g[0]*.8,0,-.02*U])});}
};
}
