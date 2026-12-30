// 百衣: a robe as tall as a house, sewn out of what the dead were wearing, hung on a pole by threads that go up into the dark
'use strict';
{
const T=THREE,R=Math.random,HOT=[2.4,.42,.15];
// ---------- threads: drawn afresh every step, never thinner on the screen than a hair of ink
const TN=26,SG=14;let th=null;const TL=[];
const thMk=()=>{if(th)return;const n=TN*(SG+1)*2,a=new Float32Array(n*3),ix=[];for(let i=0;i<TN;i++)for(let j=0;j<=SG;j++)for(let s=0;s<2;s++){const k=(i*(SG+1)+j)*2+s;a.set([i,j/SG,s?1:-1],k*3);if(j<SG&&!s)ix.push(k,k+1,k+2,k+2,k+1,k+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setIndex(ix);const v=()=>Array.from({length:TN},()=>new T.Vector4());
  th=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{A:{value:v()},Z:{value:v()},K:{value:v()},uT:G.U.uT,uCam:G.U.uCam},
    vertexShader:`uniform vec4 A[${TN}],Z[${TN}],K[${TN}]; uniform float uT; uniform vec3 uCam; varying vec4 c; varying float e; void main(){ int i=int(position.x+.5); float t=position.y; vec4 a=A[i],z=Z[i],k=K[i]; vec3 p=mix(a.xyz,z.xyz,t); float b=4.*t*(1.-t); p.y-=b*z.w; vec3 d=normalize(z.xyz-a.xyz+vec3(0.,1e-4,0.)); vec3 V=uCam-p; float l=length(V); vec3 s=normalize(cross(d,V/l)); p+=s*sin(uT*31.+t*17.)*b*.02*min(1.,length(z.xyz-a.xyz)*.1); float w=max(a.w,l*.00095); c=vec4(k.rgb,k.a*min(1.,a.w/(l*.00095)*.7+.3)*(1.-smoothstep(9.,22.,p.y-uCam.y))*smoothstep(.4,1.4,l)); e=position.z; gl_Position=k.a>0.?projectionMatrix*viewMatrix*vec4(p+s*w*position.z,1.):vec4(2.,2.,2.,1.); }`,
    fragmentShader:'varying vec4 c; varying float e; void main(){ float a=c.a*smoothstep(1.,.35,abs(e)); gl_FragColor=vec4(c.rgb*a,a); }'}));th.frustumCulled=false;th.renderOrder=4;G.scene.add(th)};
G.hook('warm',w=>{thMk();w.show(th);w.cloth(G.robeMat())},'*');
const SILK=[.62,.58,.50];
// from a to b, how thick, how strong, how slack
G.thr=(ax,ay,az,bx,by,bz,k=1,sag=0,c=SILK,w=.011)=>{if(TL.length<TN)TL.push([ax,ay,az,w,bx,by,bz,sag,c[0],c[1],c[2],k])};
const thUp=()=>{if(!TL.length&&!(th&&th.visible))return;thMk();const u=th.material.uniforms;for(let i=0;i<TN;i++){const q=TL[i],K=u.K.value[i];if(!q){K.w=0;continue}u.A.value[i].set(q[0],q[1],q[2],q[3]);u.Z.value[i].set(q[4],q[5],q[6],q[7]);K.set(q[8],q[9],q[10],q[11])}th.visible=TL.length>0};
G.thrTick=()=>{thUp();TL.length=0};
// ---------- a tube of cloth hung by its upper edge
const V=V3();
class Tube{
  constructor(o){Object.assign(this,o);const{C,R}=this,n=C*R,m=(C+1)*R;this.p=new Float32Array(n*3);this.o=new Float32Array(n*3);this.cx=new Float32Array(R);this.cz=new Float32Array(R);this.rl=Array.from({length:R},(_,j)=>lerp(this.ct,this.ch,Math.pow(j/(R-1),this.fe||.8))/C);this.vl=this.len/(R-1);
    const g=this.g=new T.BufferGeometry();this.pa=new T.BufferAttribute(new Float32Array(m*3),3);this.na=new T.BufferAttribute(new Float32Array(m*4),4);this.pa.setUsage(T.DynamicDrawUsage);this.na.setUsage(T.DynamicDrawUsage);g.setAttribute('position',this.pa);g.setAttribute('aN',this.na);
    const tt=new Float32Array(m*3),col=new Uint8Array(m*4),l=new Uint8Array(m*4),B=hex(0xc9c1b0);for(let j=0;j<R;j++)for(let i=0;i<=C;i++){const k=j*(C+1)+i;tt.set([i/C*this.ch,j/(R-1),this.rag],k*3);col.set([B[0]*255,B[1]*255,B[2]*255,7*16+4],k*4)}
    g.setAttribute('aT',new T.BufferAttribute(tt,3));g.setAttribute('aC',new T.BufferAttribute(col,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));const ix=[],W=C+1;for(let j=0;j<R-1;j++)for(let i=0;i<C;i++){const a=j*W+i;ix.push(a,a+W,a+1,a+1,a+W,a+W+1)}g.setIndex(ix);
    const M=this.mat=G.robeMat();M.uniforms.uQ.value.set(this.len,this.seed||0,this.kind||0,this.ct/this.ch);this.u=M.uniforms;const me=this.mesh=new T.Mesh(g,M);me.castShadow=me.receiveShadow=true;me.frustumCulled=false;G.scene.add(me);this.on=false}
  // hang it straight from where it is pinned
  hang(F){const{C,R,p,o}=this;for(let i=0;i<C;i++){F.pin(this,i/C,V);const a=(i/C+.5)*TAU;for(let j=0;j<R;j++){const k=(j*C+i)*3,q=j/(R-1);p[k]=o[k]=V.x+(Math.sin(a+F.yaw)*q)*(this.kind?.9:.15);p[k+1]=o[k+1]=Math.max(F.fy+.05,V.y-q*this.len);p[k+2]=o[k+2]=V.z+Math.cos(a+F.yaw)*q*(this.kind?.9:.15)}}this.on=true}
  step(dt,F){const{C,R,p,o,rl,vl}=this;if(!this.on)this.hang(F);const n=Math.min(3,Math.max(1,Math.round(dt/.0125))),h=dt/n,dr=Math.pow(F.drag??.982,h*80),G0=F.grav??12.5,t=F.t,pf=F.pf*(this.kind?1:.35),hh=h*h;
    for(let it=0;it<n;it++){
      for(let j=0;j<R;j++){let x=0,z=0;for(let i=0;i<C;i++){const k=(j*C+i)*3;x+=p[k];z+=p[k+2]}this.cx[j]=x/C;this.cz[j]=z/C}
      for(let j=F.free?0:1;j<R;j++){const q=j/(R-1),cx=this.cx[j],cz=this.cz[j],rT=this.rad?this.rad(q)*(F.bell||1):.5;for(let i=0;i<C;i++){const k=(j*C+i)*3,x=p[k],y=p[k+1],z=p[k+2];const a=i*.9+j*.55,w=Math.sin(t*2.3+a)*.8+Math.sin(t*5.1+a*1.7)*.5;let ax=(Math.sin(t*.9)*.7+w)*(F.wind??1),az=(Math.cos(t*.7)*.6+w*.7)*(F.wind??1);const dx=x-cx,dz=z-cz,r=hyp(dx,dz)||1e-3;if(pf){const f=pf*(1-r/rT)*(.25+q);ax+=dx/r*f;az+=dz/r*f}
          p[k]+=(x-o[k])*dr+ax*hh;p[k+1]+=(y-o[k+1])*dr-G0*hh;p[k+2]+=(z-o[k+2])*dr+az*hh;o[k]=x;o[k+1]=y;o[k+2]=z}}
      if(!F.free)for(let i=0;i<C;i++){F.pin(this,i/C,V);const k=i*3;p[k]=o[k]=V.x;p[k+1]=o[k+1]=V.y;p[k+2]=o[k+2]=V.z}
      for(let q=0;q<(this.it||4);q++){
        for(let j=1;j<R;j++)for(let i=0;i<C;i++){const a=(j*C+i)*3,b=a-C*3,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=hyp(dx,dy,dz)||1e-5,d=(l-vl)/l;if(d<0&&!F.free)continue;if(j===1&&!F.free){p[a]-=dx*d;p[a+1]-=dy*d;p[a+2]-=dz*d}else{const f=d*.5;p[a]-=dx*f;p[a+1]-=dy*f;p[a+2]-=dz*f;p[b]+=dx*f;p[b+1]+=dy*f;p[b+2]+=dz*f}}
        for(let j=F.free?0:1;j<R;j++){const L=rl[j];for(let i=0;i<C;i++){const a=(j*C+i)*3,b=(j*C+(i+1)%C)*3,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=hyp(dx,dy,dz)||1e-5,f=(l-L)/l*.5*(l<L?.35:1);p[a]-=dx*f;p[a+1]-=dy*f;p[a+2]-=dz*f;p[b]+=dx*f;p[b+1]+=dy*f;p[b+2]+=dz*f}}
        for(const B of F.cols)for(let j=F.free?0:1;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3,y=p[k+1]-B.y;if(y>B.h+.12||y<-.5)continue;const dx=p[k]-B.x,dz=p[k+2]-B.z,rr=y>B.h-B.r?Math.sqrt(Math.max(0,B.r*B.r-(y-B.h+B.r)**2)):B.r,l=hyp(dx,dz);if(l<rr||B.up&&j*vl<B.r*.9){if(B.up&&j*vl<B.r*1.3){if(l>B.r*.92){const m=B.r*.92/l;p[k]=B.x+dx*m;p[k+2]=B.z+dz*m}p[k+1]=B.y+B.h-B.r+Math.sqrt(Math.max(0,B.r*B.r-Math.min(l*l,B.r*B.r*.85)));o[k]=lerp(o[k],p[k],.3);o[k+2]=lerp(o[k+2],p[k+2],.3)}else{const m=rr/(l||1e-3);p[k]=B.x+dx*m;p[k+2]=B.z+dz*m}}}
        const fy=F.fy+.035;for(let k=0;k<p.length;k+=3)if(p[k+1]<fy+(F.lay?(k*7%11)*.006:0)){p[k+1]=fy+(F.lay?(k*7%11)*.006:0);const f=F.fric??.35;o[k]=lerp(o[k],p[k],f);o[k+2]=lerp(o[k+2],p[k+2],f);o[k+1]=p[k+1]}}
      if(!F.free)for(let j=1;j<R;j++)for(let i=0;i<C;i++){const a=(j*C+i)*3,b=a-C*3,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=hyp(dx,dy,dz),m=vl*1.08;if(l>m){const q=m/l;p[a]=p[b]+dx*q;p[a+1]=p[b+1]+dy*q;p[a+2]=p[b+2]+dz*q}}}
    this.up()}
  up(){const{C,R,p}=this,P=this.pa.array,N=this.na.array,W=C+1;for(let j=0;j<R;j++)for(let i=0;i<=C;i++){const c=i%C,k=(j*C+c)*3,m=j*W+i;P[m*3]=p[k];P[m*3+1]=p[k+1];P[m*3+2]=p[k+2];const a=(j*C+(c+1)%C)*3,b=(j*C+(c+C-1)%C)*3,d=(Math.min(R-1,j+1)*C+c)*3,e=(Math.max(0,j-1)*C+c)*3,ux=p[a]-p[b],uy=p[a+1]-p[b+1],uz=p[a+2]-p[b+2],vx=p[d]-p[e],vy=p[d+1]-p[e+1],vz=p[d+2]-p[e+2];let nx=vy*uz-vz*uy,ny=vz*ux-vx*uz,nz=vx*uy-vy*ux;const l=hyp(nx,ny,nz)||1;N[m*4]=nx/l;N[m*4+1]=ny/l;N[m*4+2]=nz/l;
      // a fold that lies behind its neighbours is darker
      const mx=(p[a]+p[b])/2-p[k],mz=(p[a+2]+p[b+2])/2-p[k+2],cv=(mx*nx+mz*nz)/l;N[m*4+3]=clamp(.80-cv*3.2,.35,1)}this.pa.needsUpdate=this.na.needsUpdate=true}
  // a blow, a draught: everything within r of it is thrown
  kick(x,y,z,dx,dy,dz,r){const{p,o}=this;for(let k=0;k<p.length;k+=3){const d=hyp(p[k]-x,p[k+1]-y,p[k+2]-z);if(d<r){const f=(1-d/r)*.012;o[k]-=dx*f;o[k+1]-=dy*f;o[k+2]-=dz*f}}}
  puff(f,y1=9){const{C,R,p,o}=this;for(let j=2;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3,dx=p[k]-this.cx[j],dz=p[k+2]-this.cz[j],l=hyp(dx,dz)||1;o[k]-=dx/l*f*.012*j/R;o[k+2]-=dz/l*f*.012*j/R;o[k+1]-=f*.0015*j/R}}
  free(){G.scene.remove(this.mesh);this.g.dispose();this.mat.dispose()}
}
// ---------- what it hangs from, and the three pieces of it
const POLE=4.15,WOOD=0x6d6a3c;let poleG=null,needG=null;
const poleGeo=()=>{if(poleG)return poleG;const k=new G.Kit();k.single=new G.Buf();k.vox=false;const M=G.MAT;const L=[];for(let i=0;i<=30;i++){const t=i/30*2-1;L.push([t*POLE,-.10*t*t,0])}k.tube(L,.085,9,WOOD,M.wood);for(let i=0;i<9;i++){const t=(i+.5)/9*2-1;k.tube([[t*POLE-.03,-.10*t*t,0],[t*POLE+.03,-.10*t*t,0]],.105,9,0x4a4a2a,M.wood)}
  for(const s of[-1,1]){k.tube([[s*POLE,-.1,0],[s*(POLE+.16),-.105,0],[s*(POLE+.34),-.1,0]],.12,10,0x9a7436,M.metal,{rf:t=>t<.5?1:1.5-t});for(const x of[1.0,2.9])k.tube([[s*x-.05,-.1*(x/POLE)**2,0],[s*x+.05,-.1*(x/POLE)**2,0]],.115,9,0xb9b09a,M.cloth)}
  return poleG=k.single.geo()};
// a needle: bright, longer than a man, with an eye at the thick end. the point is at the origin, the body goes up
G.needleGeo=()=>{if(needG)return needG;const k=new G.Kit();k.single=new G.Buf();k.vox=false;const M={...G.MAT,metal:0},S=0xf2f0e8,L=2.7;k.lathe(0,0,0,[[.001,0],[.018,.22],[.032,.8],[.036,L-.62],[.040,L-.44]],10,S,M.metal,{cap:false});for(const s of[-1,1])k.tube([[0,L-.45,s*.0],[0,L-.36,s*.042],[0,L-.2,s*.052],[0,L-.06,s*.036],[0,L,s*.0]],.019,7,S,M.metal);k.lathe(0,L-.5,0,[[.042,0],[.050,.02],[.042,.05]],10,0xb08a44,M.metal,{cap:false});return needG=k.single.geo()};
G.NEEDLE=2.7;
const Eu=new T.Euler();
G.Robe=class{
  constructor(){thMk();this.mesh=new T.Mesh(poleGeo(),G.fadeMat());this.mesh.castShadow=true;this.mesh.frustumCulled=false;G.scene.add(this.mesh);this.q=new T.Quaternion();this.cols=[];
    this.body=new Tube({C:48,R:17,len:5.75,ct:6.3,ch:13.2,kind:1,rag:.17,seed:3,it:4,rad:q=>lerp(.75,2.2,Math.pow(q,.8))});
    this.sl=[1,-1].map(s=>new Tube({C:20,R:14,len:4.55,ct:4.8,ch:6.4,kind:0,rag:.12,seed:s>0?17:29,side:s,it:4,fe:1}));this.all=[this.body,...this.sl];
    // a round sheet, for when there is nothing left holding it up but whoever is underneath
    this.pall=new Tube({C:40,R:16,len:2.75,ct:.55,ch:16.4,kind:0,rag:.10,seed:3,it:5,fe:1});this.set(0,0,0,0)}
  set(x,y,z,yaw){Object.assign(this,{x,y,z,fy:y,yaw,yT:null,wv:0,H:5.4,HT:5.4,Hv:0,roll:0,rT:0,rv:0,pit:0,pT:0,pf:26,bell:1,t:R()*9,kH:60,cH:13,kR:46,cR:9,free:0,lay:0,wind:1,drag:.982,sway:0,held:[1,1,1,1,1,1],vis:true,sx:0,sz:0,svx:0,svz:0,bare:0,grav:12.5,sheet:0});this.pall.mesh.visible=false;for(const q of[...this.all,this.pall]){q.on=false;q.u.uHot.value=q.u.uFl.value=q.u.uBare.value=0}return this}
  // where a point of the upper edge is
  pin(tb,u,out){const a=(u+.5)*TAU,s=Math.sin(a),c=Math.cos(a);if(tb.kind){const X=Math.abs(s)**.75*Math.sign(s)*1.46;out.set(X,-.04-.10*(X/POLE)**2+(c>0?-.16*Math.exp(-X*X*7):0),c*.30*(1-.45*Math.abs(s)))}else{const X=tb.side*2.68+Math.abs(s)**.8*Math.sign(s)*1.13;out.set(X,-.03-.1*(X/POLE)**2,c*.15)}return out.applyQuaternion(this.q).add(this.c||(this.c=V3()))}
  // the body lets go of its shape: from a tube to a round heap, in the same frame it meets the floor
  drop(){const q=this.pall,{C,R,p,o}=q;this.sheet=1;for(let j=0;j<R;j++)for(let i=0;i<C;i++){const a=i/C*TAU,t=j/(R-1),k=(j*C+i)*3,w=1+.13*Math.sin(a*7+j)+.09*Math.sin(a*11-j*2.);p[k]=this.x+Math.sin(a)*2.05*Math.pow(t,.8)*w;p[k+1]=this.fy+.05+1.15*Math.pow(1-t,1.3)*(1+.12*Math.sin(a*5+j));p[k+2]=this.z+Math.cos(a)*2.05*Math.pow(t,.8)*w;o[k]=p[k]-Math.sin(a)*.02*t;o[k+1]=p[k+1]+.05;o[k+2]=p[k+2]-Math.cos(a)*.02*t}q.on=true;q.up()}
  // a point of the pole: -1 one end, 1 the other
  end(s,out){return out.set(s*POLE,-.1*s*s,0).applyQuaternion(this.q).add(this.c)}
  step(dt){if(dt<=0)return;this.t+=dt;const h=Math.min(dt,.034);
    this.Hv+=((this.HT-this.H)*this.kH-this.Hv*this.cH)*h;this.H+=this.Hv*h;this.rv+=((this.rT-this.roll)*this.kR-this.rv*this.cR)*h;this.roll+=this.rv*h;this.pit=damp(this.pit,this.pT,6,h);
    // it swings a little behind wherever it is carried
    this.svx+=((this.x-this.sx)*34-this.svx*7)*h;this.svz+=((this.z-this.sz)*34-this.svz*7)*h;if(hyp(this.x-this.sx,this.z-this.sz)>5){this.sx=this.x;this.sz=this.z;this.svx=this.svz=0}this.sx+=this.svx*h;this.sz+=this.svz*h;
    const lx=clamp(this.x-this.sx,-1.2,1.2),lz=clamp(this.z-this.sz,-1.2,1.2),cy=Math.cos(this.yaw),sy=Math.sin(this.yaw);
    this.q.setFromEuler(Eu.set(this.pit+(lz*cy+lx*sy)*.10,this.yaw,this.roll+Math.sin(this.t*.8)*.025-(lx*cy-lz*sy)*.12,'YXZ'));(this.c||(this.c=V3())).set(this.sx,this.fy+this.H+Math.sin(this.t*1.1)*.05,this.sz);
    this.mesh.position.copy(this.c);this.mesh.quaternion.copy(this.q);this.mesh.visible=this.vis&&!this.noPole;
    for(const q of this.all){q.mesh.visible=this.vis&&this.bare<.99;q.u.uBare.value=this.bare;q.u.uFl.value=Math.max(0,q.u.uFl.value-dt*7)}
    if(!this.vis)return;if(this.sheet){this.body.mesh.visible=false;const q=this.pall;q.mesh.visible=this.bare<.99;q.u.uBare.value=this.bare;const c=this.cols,f=this.free;this.cols=[];if(this.sheet<90){for(const s of this.sl)s.step(h,this);this.sheet++}this.cols=c;this.free=1;const pf=this.pf;this.pf=0;q.step(h,this);this.pf=pf;this.free=f}else for(const q of this.all)q.step(h,this);
    if(this.thr!==0)for(let i=0;i<6;i++)if(this.held[i]>0){const s=[-1,1,-.7,.7,-.24,.24][i];V.set(s*POLE,-.1*s*s+.1,0).applyQuaternion(this.q).add(this.c);G.thr(V.x,V.y,V.z,lerp(V.x,this.cx0??this.x,.5)+(i%3-1)*1.1,this.fy+26,lerp(V.z,this.cz0??this.z,.5)-1.5,.95*this.held[i],0,SILK,.02)}}
  kick(x,y,z,dx,dy,dz,r){for(const q of this.all)q.kick(x,y,z,dx,dy,dz,r)}
  hot(i,k){this.all[i].u.uHot.value=k}
  remove(){G.scene.remove(this.mesh);this.mesh.material.dispose();for(const q of[...this.all,this.pall])q.free()}
};
}
