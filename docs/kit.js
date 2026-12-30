// Geometry kit: pushes primitives into merged chunks, records solids in a voxel grid, then bakes AO and lamp light per vertex
'use strict';
{
const T=THREE,CH=24;
// World chunks append indices while building. Keep the model builder's ordinary arrays.
class Faces{
  constructor(){this.a=new Uint16Array(384);this.length=0}
  push(){const end=this.length+arguments.length;let a=this.a;
    if(end>a.length){this.a=new a.constructor(Math.max(end,Buf.cityCapacity(a.length)));this.a.set(a);a=this.a}
    for(let i=0;i<arguments.length;i++){const v=arguments[i];if(v>65535&&a.BYTES_PER_ELEMENT===2)this.a=a=new Uint32Array(a);a[this.length++]=v}
    return end}
  view(){return this.a.subarray(0,this.length)}
  [Symbol.iterator](){return this.view()[Symbol.iterator]()}}
class Buf{constructor(cap=4096){this.n=0;this.cap=cap;this.p=new Float32Array(this.cap*3);this.nr=new Int8Array(this.cap*4);this.c=new Uint8Array(this.cap*4);this.l=new Uint8Array(this.cap*4);this.ix=[]}
  // Large city chunks leave less spare space before the worker packs the city.
  static cityCapacity(n){return n<16384?n*2:Math.ceil(n*4/3)}
  grow(){this.cap=this.ix instanceof Faces?Buf.cityCapacity(this.cap):this.cap*2;for(const[k,C,m]of[['p',Float32Array,3],['nr',Int8Array,4],['c',Uint8Array,4],['l',Uint8Array,4]]){const a=new C(this.cap*m);a.set(this[k]);this[k]=a}}
  v(x,y,z,nx,ny,nz,r,g,b,m,s){if(this.n>=this.cap)this.grow();const i=this.n++;this.p[i*3]=x;this.p[i*3+1]=y;this.p[i*3+2]=z;this.nr[i*4]=nx*127;this.nr[i*4+1]=ny*127;this.nr[i*4+2]=nz*127;this.nr[i*4+3]=127;
    if(typeof m==='object'&&m){s=m.grain;m=4.5}
    this.c[i*4]=clamp(r)*255;this.c[i*4+1]=clamp(g)*255;this.c[i*4+2]=clamp(b)*255;this.c[i*4+3]=m*16+4;this.l[i*4+3]=clamp(s)*255;return i}
  geo(){const g=new T.BufferGeometry(),n=this.n;const attr=(a,s,norm=false)=>new T.BufferAttribute(this.packed?a:a.slice(0,n*s),s,norm);
    g.setAttribute('position',attr(this.p,3));g.setAttribute('aN',attr(this.nr,4,true));g.setAttribute('aC',attr(this.c,4,true));g.setAttribute('aL',attr(this.l,4,true));
    const ix=this.ix instanceof Faces?this.ix.view():this.ix;g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(ix):new Uint16Array(ix),1));g.computeBoundingSphere();return g}}
G.Buf=Buf;
const view=new T.Frustum(),vp=new T.Matrix4(),clip=Array.from({length:16},()=>new T.Plane()),dot=new Float64Array(6);
let planes=0,swept=false,occluded;
// Sweep the camera frustum towards the sun. A caster must reach a visible receiver.
function sweep(cam){swept=true;const p=view.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)).planes;
  occluded=cam===G.cam&&G.city==='que'&&G.TOMB.occlusion(cam);
  const sun=G.sun.shadow,pad=.35+6*(sun.camera.right-sun.camera.left)/sun.mapSize.x;planes=0;
  for(let i=0;i<6;i++)dot[i]=p[i].normal.dot(G.sunDir);
  for(let i=0;i<6;i++)if(dot[i]>=0){const a=p[i];clip[planes++].copy(a).constant+=pad;
    if(dot[i]>0)for(let j=0;j<6;j++)if(dot[j]<0){const b=p[j],q=clip[planes];
      q.normal.copy(a.normal).multiplyScalar(-dot[j]).addScaledVector(b.normal,dot[i]);if(q.normal.lengthSq()<1e-12)continue;
      q.constant=b.constant*dot[i]-a.constant*dot[j];q.normalize().constant+=pad;planes++}}}
function lit(sphere){
  for(let i=0;i<planes;i++)if(clip[i].distanceToPoint(sphere.center)<-sphere.radius)return false;
  return true
}
G.cityCulling=()=>{const shadow=G.sun.shadow.getFrustum(),test=shadow.intersectsObject,sphere=new T.Sphere(),before=G.scene.onBeforeRender;
  G.castsHere=s=>!swept||shadow.intersectsSphere(s)&&lit(s);
  G.scene.onBeforeRender=function(r,s,c){before.apply(this,arguments);if(G.fitSkins)G.fitSkins.call(this);sweep(c)};
  shadow.intersectsObject=function(m){if(!test.call(this,m))return false;
    sphere.copy(m.boundingSphere||m.geometry.boundingSphere).applyMatrix4(m.matrixWorld);
    return lit(sphere)}};
// Tiny strips on the horizon otherwise cost a draw apiece. Keep the baked bytes.
function batches(meshes){const out=[],groups=[];
  for(const m of meshes){const g=m.geometry,n=g.attributes.position.count;if(m.userData.layered||g.index.count>960||n>65535){out.push(m);continue}
    let q=groups.find(a=>a.mat===m.material&&a.n+n<=65535);if(!q){q={mat:m.material,n:0,l:0,parts:[]};groups.push(q);out.push(m)}
    q.n+=n;q.l+=g.index.count;q.parts.push(g)}
  for(const {n,l,parts} of groups){const g=parts[0];if(parts.length<2)continue;
    const ix=new Uint16Array(l);let start=0,off=0;for(const h of parts){for(const i of h.index.array)ix[off++]=start+i;start+=h.attributes.position.count}
    g.setIndex(new T.BufferAttribute(ix,1));for(const k in g.attributes){const a=g.attributes[k],v=new a.array.constructor(n*a.itemSize);let i=0;
      for(const h of parts){const p=h.attributes[k].array;v.set(p,i);i+=p.length}g.setAttribute(k,new T.BufferAttribute(v,a.itemSize,a.normalized))}
    g.computeBoundingSphere()}
  return out}
// Keep the face order at coplanar joins. Skip wide gaps inside a chunk, too.
function cityRuns(g,src,start,end,shadow){const pos=g.attributes.position.array,wind=g.attributes.aL.array,parts=[],v=V3(),b=new T.Box3();
  for(let i=start;i<end;){const a=i,stop=Math.min(i+384,end);let sway=0;b.makeEmpty();
    for(;i<stop;i++){const k=src[i]*3;v.fromArray(pos,k);
      if(i>=a+48&&i%3===0&&(v.x>b.max.x+4||v.x<b.min.x-4||v.y>b.max.y+4||v.y<b.min.y-4||v.z>b.max.z+4||v.z<b.min.z-4))break;
      if(!shadow)sway=Math.max(sway,wind[src[i]*4+3]);
      b.expandByPoint(v)}
    b.expandByScalar(.01);if(sway)b.expandByVector(v.set(.12,0,.29).multiplyScalar(sway/255));
    // Six bounds and two index offsets. A whole chunk has far fewer than 2^24 indices.
    parts.push(b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z,a,i)}
  return new Float32Array(parts)}
function intersects(b,i,fr,count){for(let j=0;j<count;j++){const p=fr[j],n=p.normal;
  if(b[i+(n.x>0?3:0)]*n.x+b[i+(n.y>0?4:1)]*n.y+b[i+(n.z>0?5:2)]*n.z+p.constant<0)return false}return true}
// Depth uses the original, unswayed positions. Only reject definite back faces.
function sunIndex(me,dir){const g=me.geometry,p=g.attributes.position.array,ix=g.index.array,n=ix.length,a=new ix.constructor(n);let m=0;
  for(let i=0;i<n;i+=3){const j=ix[i]*3,k=ix[i+1]*3,l=ix[i+2]*3;
    const x=p[k]-p[j],y=p[k+1]-p[j+1],z=p[k+2]-p[j+2],u=p[l]-p[j],v=p[l+1]-p[j+1],w=p[l+2]-p[j+2];
    const d=(y*w-z*v)*dir.x+(z*u-x*w)*dir.y+(x*v-y*u)*dir.z;
    if(d<-.001*(Math.abs(x)+Math.abs(y)+Math.abs(z)+Math.abs(u)+Math.abs(v)+Math.abs(w)))continue;
    a[m++]=ix[i];a[m++]=ix[i+1];a[m++]=ix[i+2]}
  const all=new ix.constructor(n+m);all.set(ix);all.set(a.subarray(0,m),n);
  g.setIndex(new T.BufferAttribute(all,1));g.setDrawRange(0,n);
  const main=cityRuns(g,all,0,n,false),sun=cityRuns(g,all,n,n+m,true);
  // Keep short gaps in the same draw. Only spans near the lens or a target need the cutout shader.
  me.drawCity=(r,c,s,mat,draw,solid,cut)=>{
    const eye=c===G.cam;
    if(eye?!swept:mat.side!==T.FrontSide||!dir.equals(G.sunDir))return draw.call(r,c,s,g,mat,me,null);
    const fr=(eye?view:G.sun.shadow.getFrustum()).planes,b=eye?main:sun;
    let start=0,end=0,near=false;
    try{for(let i=0;i<b.length;i+=8){
      if(!intersects(b,i,fr,6)||(eye?occluded&&occluded(b,i):!intersects(b,i,clip,planes)))continue;
      if(!end||b[i+6]-end>=3*1800){
        if(end){g.setDrawRange(start,end-start);draw.call(r,c,s,g,near?mat:solid,me,null)}
        start=b[i+6];near=!solid}
      end=b[i+7];
      if(!near&&cut&&b[i+4]>=cut.min.y){
        if(b[i]<=cut.max.x&&b[i+3]>=cut.min.x&&b[i+1]<=cut.max.y&&b[i+2]<=cut.max.z&&b[i+5]>=cut.min.z)near=true;
        // Only geometry outside the ring and facing the camera can fade at the edge of an arena.
        const a=cut.arena;
        if(a&&!near){
          const x=b[i]-a.x,z=b[i+2]-a.y,X=b[i+3]-a.x,Z=b[i+5]-a.y;
          if((cut.dx>0?X:x)*cut.dx+(cut.dz>0?Z:z)*cut.dz>0&&Math.max(x*x,X*X)+Math.max(z*z,Z*Z)>=a.z*a.z)near=true}}}
      if(end){g.setDrawRange(start,end-start);draw.call(r,c,s,g,near?mat:solid,me,null)}
    }finally{g.setDrawRange(0,n)}}}
// Voxel occupancy, one bit per 0.5 m cell.
const VX={x0:-76,y0:-14,z0:-172,nx:336,ny:150,nz:544,s:.5};VX.reset=nz=>{VX.nz=nz;VX.d=new Uint8Array(Math.ceil(VX.nx*VX.ny*nz/8))};VX.reset(VX.nz);G.VX=VX;
G.solid=(x,y,z)=>{const i=(x-VX.x0)*2|0,j=(y-VX.y0)*2|0,k=(z-VX.z0)*2|0;if(i<0||j<0||k<0||i>=VX.nx||j>=VX.ny||k>=VX.nz)return 0;const q=(j*VX.nz+k)*VX.nx+i;return VX.d[q>>3]>>(q&7)&1};
const setv=(i,j,k)=>{if(i>=0&&j>=0&&k>=0&&i<VX.nx&&j<VX.ny&&k<VX.nz){const q=(j*VX.nz+k)*VX.nx+i;VX.d[q>>3]|=1<<(q&7)}};

// Project along the sunlight. Each 25 cm cell stores the top height in 1/256 m.
// A scratch array covers both playable areas and is discarded after the bake.
function roofLight(buffers,dir){
  const DX=-dir[0]/dir[1],DZ=-dir[2]/dir[1],R=4,X=96,Y=20,Z=248,W=264*R,H=460*R;
  const top=new Uint16Array(W*H);
  for(const b of buffers){
    if(b.two||b.layered==='den')continue;
    const p=b.p,ix=b.ix instanceof Faces?b.ix.view():b.ix;
    for(let k=0;k<ix.length;k+=3){
      const i=ix[k]*3,j=ix[k+1]*3,l=ix[k+2]*3;
      const h0=p[i+1],h1=p[j+1],h2=p[l+1];
      const u=(p[i]+h0*DX+X)*R,v=(p[i+2]+h0*DZ+Z)*R;
      const x=(p[j]+h1*DX+X)*R,z=(p[j+2]+h1*DZ+Z)*R,y=(p[l]+h2*DX+X)*R,t=(p[l+2]+h2*DZ+Z)*R;
      const ex=x-u,ez=z-v,bx=y-u,bz=t-v,A=bx*ez-ex*bz;
      if(A<.3)continue;
      const x0=Math.max(0,Math.ceil(Math.min(u,x,y))),x1=Math.min(W-1,Math.max(u,x,y));
      const z0=Math.max(0,Math.ceil(Math.min(v,z,t))),z1=Math.min(H-1,Math.max(v,z,t));
      const dy=(h1-h0)/A,dz=(h2-h0)/A;
      for(let q=z0;q<=z1;q++){
        let px=(q-v)*bx-(x0-u)*bz,pz=(x0-u)*ez-(q-v)*ex;
        for(let r=x0;r<=x1;r++,px-=bz,pz+=ez)if(px>=0&&pz>=0&&px+pz<=A){
          const h=(h0+dy*px+dz*pz+Y)*256,at=q*W+r;
          if(h>top[at])top[at]=h;
        }
      }
    }
  }
  return (x,y,z)=>{
    const u=Math.round((x+y*DX+X)*R),v=Math.round((z+y*DZ+Z)*R);
    // Allow for the slope across a cell so pitched roofs do not shade themselves.
    return y>=-Y&&u>=0&&u<W&&v>=0&&v<H&&top[v*W+u]>(y+Y+.38)*256;
  }
}
class Kit{
  constructor(){this.ch=new Map();this.m=new T.Matrix4();this.st=[];this.rnd=RNG(77);this.lamps=[];this.single=null;this.sub=1.7;this.ry=0;this.o=[0,0,0];this.vox=true}
  buf(x,z,two){if(this.single)return this.single;const k=(Math.floor(x/CH)+50)*1000+Math.floor(z/CH)+50+(two?1e6:0);let b=this.ch.get(k);if(!b){b=new Buf(256);b.ix=new Faces();b.two=two;this.ch.set(k,b)}return b}
  at(x,y,z,ry=0,f){const po=this.o,pr=this.ry,c=Math.cos(pr),s=Math.sin(pr);this.o=[po[0]+x*c+z*s,po[1]+y,po[2]-x*s+z*c];this.ry=pr+ry;f(this);this.o=po;this.ry=pr;return this}
  // remember where every buffer ends, and take back what was drawn since
  mark(){return{b:new Map([...this.ch].map(([k,b])=>[k,[b.n,b.ix.length]])),l:this.lamps.length}}
  cut(m){for(const[k,b]of this.ch){const q=m.b.get(k)||[0,0];b.n=q[0];b.ix.length=q[1]}this.lamps.length=m.l}
  P(x,y,z){const c=Math.cos(this.ry),s=Math.sin(this.ry);return[this.o[0]+x*c+z*s,this.o[1]+y,this.o[2]-x*s+z*c]}
  D(x,y,z){const c=Math.cos(this.ry),s=Math.sin(this.ry);return[x*c+z*s,y,-x*s+z*c]}
  col(c,j=.08){const h=typeof c==='number'?hex(c):c;const k=1+(this.rnd()-.5)*2*j;return[h[0]*k,h[1]*k,h[2]*k]}
  // Rigid boards store their grain in the unused sway byte. Zero runs along local x.
  plank(turn=0){const t=(this.ry+turn)/PI;return {grain:Math.round((t-Math.floor(t))*255)/255}}
  // quad grid from corner o along u,v (local space); normal = u x v
  face(o,u,v,col,mat,{sub=this.sub,sway,two,c2}={}){
    const O=this.P(...o),U=this.D(...u),W=this.D(...v);let nx=U[1]*W[2]-U[2]*W[1],ny=U[2]*W[0]-U[0]*W[2],nz=U[0]*W[1]-U[1]*W[0];const l=hyp(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    const nu=Math.max(1,Math.min(40,Math.ceil(hyp(...U)/sub))),nv=Math.max(1,Math.min(40,Math.ceil(hyp(...W)/sub)));const b=this.buf(O[0]+(U[0]+W[0])/2,O[2]+(U[2]+W[2])/2,two||mat===7);const s=b.n;
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=i/nu,c=j/nv;const q=c2?[lerp(col[0],c2[0],c),lerp(col[1],c2[1],c),lerp(col[2],c2[2],c)]:col;b.v(O[0]+U[0]*a+W[0]*c,O[1]+U[1]*a+W[1]*c,O[2]+U[2]*a+W[2]*c,nx,ny,nz,q[0],q[1],q[2],mat,sway?sway(a,c):0)}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s+j*(nu+1)+i;b.ix.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}
  }
  vbox(x,y,z,w,h,d){if(!this.vox||this.single)return;const c=this.P(x,y,z),cs=Math.cos(this.ry),sn=Math.sin(this.ry);const ex=Math.abs(w/2*cs)+Math.abs(d/2*sn),ez=Math.abs(w/2*sn)+Math.abs(d/2*cs);
    const i0=Math.floor((c[0]-ex-VX.x0)*2),i1=Math.ceil((c[0]+ex-VX.x0)*2),k0=Math.floor((c[2]-ez-VX.z0)*2),k1=Math.ceil((c[2]+ez-VX.z0)*2),j0=Math.floor((c[1]-VX.y0)*2+.35),j1=Math.ceil((c[1]+h-VX.y0)*2-.35);
    for(let k=k0;k<=k1;k++)for(let i=i0;i<=i1;i++){const px=VX.x0+(i+.5)*.5-c[0],pz=VX.z0+(k+.5)*.5-c[2];const lx=px*cs-pz*sn,lz=px*sn+pz*cs;if(Math.abs(lx)<=w/2+.02&&Math.abs(lz)<=d/2+.02)for(let j=j0;j<j1;j++)setv(i,j,k)}}
  box(x,y,z,w,h,d,c,mat,{top,topc,tp=1,bot=false,sub,vox=true,j}={}){ // tp: taper of top
    c=this.col(c,j);const tc=topc!=null?this.col(topc,j):c;const a=w/2,b=d/2,A=a*tp,B=b*tp,o={sub};
    const f=(p0,p1,p2,p3)=>{ // trapezoid as skewed quad when tapered
      if(tp===1)this.face(p0,[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],[p3[0]-p0[0],p3[1]-p0[1],p3[2]-p0[2]],c,mat,o);else this.quad(p0,p1,p2,p3,c,mat)};
    f([x-a,y,z+b],[x+a,y,z+b],[x+A,y+h,z+B],[x-A,y+h,z+B]);f([x+a,y,z-b],[x-a,y,z-b],[x-A,y+h,z-B],[x+A,y+h,z-B]);
    f([x+a,y,z+b],[x+a,y,z-b],[x+A,y+h,z-B],[x+A,y+h,z+B]);f([x-a,y,z-b],[x-a,y,z+b],[x-A,y+h,z+B],[x-A,y+h,z-B]);
    this.face([x-A,y+h,z+B],[2*A,0,0],[0,0,-2*B],tc,top??mat,o);if(bot)this.face([x-a,y,z-b],[w,0,0],[0,0,d],c,mat,o);if(vox)this.vbox(x,y,z,w,h,d);return this}
  quad(p0,p1,p2,p3,c,mat,sway){const P=[p0,p1,p2,p3].map(p=>this.P(...p));let u=[0,1,2].map(i=>P[1][i]-P[0][i]);if(hyp(...u)<1e-4)u=[0,1,2].map(i=>P[2][i]-P[3][i]);const v=[0,1,2].map(i=>P[3][i]-P[0][i]),w=[0,1,2].map(i=>P[2][i]-P[1][i]);const e=hyp(...v)>1e-4?v:w;let n=[u[1]*e[2]-u[2]*e[1],u[2]*e[0]-u[0]*e[2],u[0]*e[1]-u[1]*e[0]];const l=hyp(...n)||1;n=this.nrm||n.map(q=>q/l);
    const nv=Math.max(1,Math.min(24,Math.ceil(Math.max(hyp(...v),hyp(...w))/this.sub))),nu=Math.max(1,Math.min(16,Math.ceil(hyp(...u)/this.sub)));const b=this.buf((P[0][0]+P[2][0])/2,(P[0][2]+P[2][2])/2,mat===7),s=b.n;
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const t=j/nv,q=i/nu;const g=k=>lerp(lerp(P[0][k],P[1][k],q),lerp(P[3][k],P[2][k],q),t);b.v(g(0),g(1),g(2),n[0],n[1],n[2],c[0],c[1],c[2],mat,sway?sway(q,t):0)}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s+j*(nu+1)+i;b.ix.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}}
  offering(site,x,y,z,c,d,rgb){
    // The cut-out and a pale crease stay visible from both sides.
    let b=this.ch.get(site);
    if(!b){b=new Buf(768);b.two=true;b.layered={money:[]};this.ch.set(site,b)}
    const start=b.n,cuts=[-1,-.23,.23,1];b.layered.money.push([x,y,z]);
    for(let j=0;j<4;j++)for(let i=0;i<4;i++){
      const u=cuts[i],v=cuts[j],q=i===2?1.17:i===1?.92:1.06;
      b.v(x+c*u-d*v,y+(i===2?.008:0),z+d*u+c*v,0,1,0,rgb[0]*q,rgb[1]*q,rgb[2]*q,7,0);
      if(i<3&&j<3&&(i!==1||j!==1)){
        const f=start+4*j+i;b.ix.push(f,f+4,f+5,f,f+5,f+1)
      }
    }
  }
  // Underglaze and a lighter band around the shoulder. The same curved pieces
  // come apart in play, so lamp light and ambient shade are baked only once.
  jar(x,y,z,r,c){
    [x,y,z]=this.P(x,y,z);
    const color=this.col(c),L=[[.51,0],[.56,.11],[.93,.6],[1,1.04],[.86,1.44],[.79,1.54],[.72,1.6],[.41,1.78],[.4,1.97],[.54,2.01],[.54,2.12],[.4,2.14],[.31,2.03],[.29,1.78],[.04,1.59]];
    let b=this.ch.get('jars');
    if(!b){b=new Buf(4096);b.layered={pots:[]};this.ch.set('jars',b)}
    const j={x,y,z,r,first:b.ix.length,ends:[]};b.layered.pots.push(j);
    const norm=L.map(([s,t],i)=>{
      const p=L[Math.max(0,i-1)],q=L[Math.min(L.length-1,i+1)],dr=q[0]-p[0],dh=q[1]-p[1],d=hyp(dr,dh);
      return [dh/d,-dr/d]
    });
    for(let w=0;w<6;w++){
      const split=3+(w%2);
      for(const [lo,hi]of[[0,split],[split,L.length-1]]){
        for(let i=lo;i<=hi;i++){
          const [s,t]=L[i],[n,ny]=norm[i];
          const k=i<2?.65:i===5||i===10?.48:i>11?.45:i===7?.69:1;
          const g=i===5||i===10?.44:0;
          for(let u=0;u<3;u++){
            const a=(w*2+u)*TAU/12,dx=Math.cos(a),dz=Math.sin(a);
            const m=b.v(x+dx*r*s,y+r*t,z+dz*r*s,n*dx,ny,n*dz,
              color[0]*k+g,color[1]*k+g*.8,color[2]*k+g*.5,9,0);
            if(i>lo&&u)b.ix.push(m-4,m,m-3,m-4,m-1,m)
          }
        }
        j.ends.push(b.n)
      }
    }
    j.last=b.ix.length
  }
  // surface of revolution; prof=[[r,y],...] bottom to top
  lathe(x,y,z,prof,seg,c,mat,{cap=true,a0=0,a1=TAU,vox=false,smooth=true,j,sy=1}={}){c=this.col(c,j);const C=this.P(x,y,z),b=this.buf(C[0],C[2]);const s=b.n,m=prof.length;const flat=!smooth;
    if(flat){for(let i=0;i<m-1;i++){const[r0,y0]=prof[i],[r1,y1]=prof[i+1];for(let k=0;k<seg;k++){const t0=a0+(a1-a0)*k/seg-this.ry,t1=a0+(a1-a0)*(k+1)/seg-this.ry,q=(t0+t1)/2,dl=hyp(r1-r0,y1-y0)||1,ny=(r0-r1)/dl,nr=(y1-y0)/dl,n=[Math.cos(q)*nr,ny,Math.sin(q)*nr];const v0=b.v(C[0]+Math.cos(t0)*r0,C[1]+y0,C[2]+Math.sin(t0)*r0,...n,...c,mat,0);b.v(C[0]+Math.cos(t1)*r0,C[1]+y0,C[2]+Math.sin(t1)*r0,...n,...c,mat,0);b.v(C[0]+Math.cos(t1)*r1,C[1]+y1,C[2]+Math.sin(t1)*r1,...n,...c,mat,0);b.v(C[0]+Math.cos(t0)*r1,C[1]+y1,C[2]+Math.sin(t0)*r1,...n,...c,mat,0);b.ix.push(v0,v0+2,v0+1,v0,v0+3,v0+2)}}}
    else{for(let i=0;i<m;i++){const p=prof[Math.max(0,i-1)],q=prof[Math.min(m-1,i+1)],dr=q[0]-p[0],dy=q[1]-p[1],dl=hyp(dr,dy)||1;for(let k=0;k<=seg;k++){const t=a0+(a1-a0)*k/seg-this.ry,cx=Math.cos(t),cz=Math.sin(t);b.v(C[0]+cx*prof[i][0],C[1]+prof[i][1],C[2]+cz*prof[i][0],cx*dy/dl,-dr/dl,cz*dy/dl,...c,mat,0)}}
      for(let i=0;i<m-1;i++)for(let k=0;k<seg;k++){const a=s+i*(seg+1)+k;b.ix.push(a,a+seg+2,a+1,a,a+seg+1,a+seg+2)}}
    if(cap&&prof[m-1][0]>.01){const cv=b.v(C[0],C[1]+prof[m-1][1],C[2],0,1,0,...c,mat,0);for(let k=0;k<=seg;k++){const t=a0+(a1-a0)*k/seg-this.ry;b.v(C[0]+Math.cos(t)*prof[m-1][0],C[1]+prof[m-1][1],C[2]+Math.sin(t)*prof[m-1][0],0,1,0,...c,mat,0)}for(let k=0;k<seg;k++)b.ix.push(cv,cv+k+2,cv+k+1)}
    if(vox)for(let i=0;i<m-1;i++){const r=(prof[i][0]+prof[i+1][0])/2,h=prof[i+1][1]-prof[i][1];if(h>.2){this.vbox(x,y+prof[i][1],z,r*1.75,h,r*1.2);this.vbox(x,y+prof[i][1],z,r*1.2,h,r*1.75)}}return this}
  cyl(x,y,z,r0,r1,h,seg,c,mat,o={}){const n=o.n||Math.max(1,Math.min(16,Math.ceil(h/2.4)));const p=[];for(let i=0;i<=n;i++)p.push([lerp(r0,r1,i/n),h*i/n]);return this.lathe(x,y,z,p,seg,c,mat,o)}
  // skin stretched over a row of ellipses. each section: centre, half axis across, half axis deep. jag tears the first section, fold gathers the lower ones
  loft(sec,seg,c,mat,{a0=0,a1=TAU,cap=0,j=.04,flat=0,jag=0,fold=0,fk=7,g0=1,g1=1,cf,sway}={}){c=this.col(c,j);const m=sec.length,n=seg+1,G=[];
    for(let i=0;i<m;i++){const s=sec[i],t=m>1?i/(m-1):0;for(let k=0;k<=seg;k++){const a=a0+(a1-a0)*k/seg;let f=1,dy=0;if(fold){const q=(1-t);f=1+fold*q*(Math.sin(a*fk)*.62+Math.sin(a*(fk*1.7|0)+1.3)*.38)}if(jag&&i<2){const h=(hash2(k*7+3,i*3+(fk*10|0))-.35)*jag*(i?.25:1);dy=-h+(k%2?jag*.35*(1-i):0)}const x=Math.cos(a)*f,y=Math.sin(a)*f;G.push([s[0]+s[3]*x+s[6]*y,s[1]+s[4]*x+s[7]*y+dy,s[2]+s[5]*x+s[8]*y])}}
    const at=(i,k)=>G[i*n+k],b=this.buf(sec[0][0],sec[0][2]),W=G.map(p=>this.P(...p));const sh=(i,k)=>{const q=lerp(g0,g1,m>1?i/(m-1):0)*(cf?cf(i/(m-1),k/seg):1);return[c[0]*q,c[1]*q,c[2]*q]};
    const nrm=(p,q,r,o)=>{const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],v=[r[0]-p[0],r[1]-p[1],r[2]-p[2]];let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...N)||1;N=N.map(x=>x/l);const d=N[0]*(p[0]-o[0])+N[1]*(p[1]-o[1])+N[2]*(p[2]-o[2]);return d<0?N.map(x=>-x):N};
    const O=sec.map(s=>this.P(s[0],s[1],s[2])),full=Math.abs(a1-a0-TAU)<1e-4;
    if(flat){for(let i=0;i<m-1;i++)for(let k=0;k<seg;k++){const A=W[i*n+k],B=W[i*n+k+1],C=W[(i+1)*n+k+1],D=W[(i+1)*n+k];const N=nrm(A,hyp(B[0]-A[0],B[1]-A[1],B[2]-A[2])<1e-4?C:B,D,O[i].map((v,q)=>(v+O[i+1][q])/2));const s=b.n;[[A,i],[B,i],[C,i+1],[D,i+1]].forEach(([p,r])=>b.v(...p,...N,...sh(r,k),mat,sway?sway(r/(m-1)):0));b.ix.push(s,s+1,s+2,s,s+2,s+3)}}
    else{const s=b.n;for(let i=0;i<m;i++)for(let k=0;k<=seg;k++){const p=W[i*n+k],k0=k>0?k-1:full?seg-1:k,k1=k<seg?k+1:full?1:k,a=W[i*n+k0],e=W[i*n+k1],u=W[Math.max(0,i-1)*n+k],d=W[Math.min(m-1,i+1)*n+k];const x=[e[0]-a[0],e[1]-a[1],e[2]-a[2]],y=[d[0]-u[0],d[1]-u[1],d[2]-u[2]];let N=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],l=hyp(...N);if(l<1e-7){const q=Math.min(m-1,Math.max(1,i)),o=O[i===0?0:i],z=O[q===i?i-1:q];N=i===0?[O[0][0]-O[1][0],O[0][1]-O[1][1],O[0][2]-O[1][2]]:[O[m-1][0]-O[m-2][0],O[m-1][1]-O[m-2][1],O[m-1][2]-O[m-2][2]];l=hyp(...N)||1}N=N.map(v=>v/l);const o=O[i];if(N[0]*(p[0]-o[0])+N[1]*(p[1]-o[1])+N[2]*(p[2]-o[2])<-1e-6)N=N.map(v=>-v);b.v(...p,...N,...sh(i,k),mat,sway?sway(i/(m-1)):0)}
      for(let i=0;i<m-1;i++)for(let k=0;k<seg;k++){const a=s+i*n+k;b.ix.push(a,a+1,a+n+1,a,a+n+1,a+n)}}
    for(const e of[cap&1?0:-1,cap&2?m-1:-1])if(e>=0){const N=this.D(...(e?[sec[e][0]-sec[e-1][0],sec[e][1]-sec[e-1][1],sec[e][2]-sec[e-1][2]]:[sec[0][0]-sec[1][0],sec[0][1]-sec[1][1],sec[0][2]-sec[1][2]]));const l=hyp(...N)||1,q=N.map(v=>v/l),cv=b.v(...O[e],...q,...sh(e,0),mat,0);for(let k=0;k<=seg;k++)b.v(...W[e*n+k],...q,...sh(e,k),mat,0);for(let k=0;k<seg;k++)b.ix.push(cv,cv+k+1,cv+k+2)}
    return this}
  // tube through local points
  tube(pts,r,seg,c,mat,{rf,sway,cap}={}){c=this.col(c);const W=pts.map(p=>this.P(...p));const b=this.buf(W[0][0],W[0][2]),s=b.n;let up=[.13,.98,.1],A=null;
    W.forEach((p,i)=>{const q=W[Math.max(0,i-1)],e=W[Math.min(W.length-1,i+1)];let t=[e[0]-q[0],e[1]-q[1],e[2]-q[2]];let l=hyp(...t)||1;t=t.map(v=>v/l);let a=[up[1]*t[2]-up[2]*t[1],up[2]*t[0]-up[0]*t[2],up[0]*t[1]-up[1]*t[0]];l=hyp(...a);/* carried along from ring to ring, or a tube that stands upright twists shut */if(A){const d=A[0]*t[0]+A[1]*t[1]+A[2]*t[2],b=A.map((v,j)=>v-t[j]*d),m=hyp(...b);if(m>.05){a=b;l=m}}if(l<.05){a=[1,0,0];l=1}a=A=a.map(v=>v/l);const d=[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]];const R=rf?rf(i/(W.length-1))*r:r;
      for(let k=0;k<=seg;k++){const h=k/seg*TAU,x=Math.cos(h),y=Math.sin(h);const n=[0,1,2].map(j=>a[j]*x+d[j]*y);b.v(p[0]+n[0]*R,p[1]+n[1]*R,p[2]+n[2]*R,...n,...c,mat,sway?sway(i/(W.length-1)):0)}});
    for(let i=0;i<W.length-1;i++)for(let k=0;k<seg;k++){const a=s+i*(seg+1)+k;b.ix.push(a,a+1,a+seg+2,a,a+seg+2,a+seg+1)}return this}
  // round or pointed arch slab: opening w x h (h = springing height), thickness d, face block W x H
  arch(x,y,z,w,h,W,H,d,c,mat,{pt=0,seg=10,trim=true,tc}={}){H=Math.max(H,h+w/2*(1+pt)+.75);c=this.col(c);const pts=[];const R=w/2;for(let i=0;i<=seg;i++){const t=PI*i/seg;let px=-Math.cos(t)*R,py=Math.sin(t)*R*(1+pt);pts.push([px,h+py])}
    const f=(s)=>{const zz=z+s*d/2;const q=(a,b,e,g)=>s>0?this.quad(a,b,e,g,c,mat):this.quad(b,a,g,e,c,mat);q([x-W/2,y,zz],[x-R,y,zz],[x-R,y+h,zz],[x-W/2,y+h,zz]);q([x+R,y,zz],[x+W/2,y,zz],[x+W/2,y+h,zz],[x+R,y+h,zz]);
      for(let i=0;i<seg;i++){const a=pts[i],b=pts[i+1];const ax=lerp(-W/2,W/2,i/seg),bx=lerp(-W/2,W/2,(i+1)/seg);q([x+a[0],y+a[1],zz],[x+b[0],y+b[1],zz],[x+bx,y+H,zz],[x+ax,y+H,zz])}
      q([x-W/2,y+h,zz],[x-R,y+h,zz],[x-W/2,y+H,zz],[x-W/2,y+H,zz]);q([x+R,y+h,zz],[x+W/2,y+h,zz],[x+W/2,y+H,zz],[x+W/2,y+H,zz])};f(1);f(-1);
    const all=[[-R,0],...pts,[R,0]];for(let i=0;i<all.length-1;i++){const a=all[i],b=all[i+1];this.quad([x+a[0],y+a[1],z-d/2],[x+b[0],y+b[1],z-d/2],[x+b[0],y+b[1],z+d/2],[x+a[0],y+a[1],z+d/2],c,mat)}
    this.quad([x-W/2,y+H,z+d/2],[x+W/2,y+H,z+d/2],[x+W/2,y+H,z-d/2],[x-W/2,y+H,z-d/2],c,mat);this.quad([x+W/2,y,z+d/2],[x+W/2,y,z-d/2],[x+W/2,y+H,z-d/2],[x+W/2,y+H,z+d/2],c,mat);this.quad([x-W/2,y,z-d/2],[x-W/2,y,z+d/2],[x-W/2,y+H,z+d/2],[x-W/2,y+H,z-d/2],c,mat);
    if(trim){const t2=this.col(tc??c,.04);for(const s of[1,-1]){const zz=z+s*(d/2+.07);for(let i=0;i<seg;i++){const a=pts[i],b=pts[i+1],k=(R+.34)/R;const A=[x+a[0],y+a[1],zz],B=[x+b[0],y+b[1],zz],C=[x+b[0]*k,y+h+(b[1]-h)*k,zz],E=[x+a[0]*k,y+h+(a[1]-h)*k,zz];const cc=t2.map(v=>v*(i%2?.92:1.06));s>0?this.quad(A,B,C,E,cc,mat):this.quad(B,A,E,C,cc,mat);const z2=z+s*d/2;s>0?this.quad([E[0],E[1],zz],[C[0],C[1],zz],[C[0],C[1],z2],[E[0],E[1],z2],cc,mat):this.quad([C[0],C[1],zz],[E[0],E[1],zz],[E[0],E[1],z2],[C[0],C[1],z2],cc,mat)}}}
    this.vbox(x-(W+w)/4,y,z,(W-w)/2,H,d);this.vbox(x+(W+w)/4,y,z,(W-w)/2,H,d);if(H-h-R*(1+pt)>.3)this.vbox(x,y+h+R*(1+pt),z,w,H-h-R*(1+pt),d);return this}
  gable(x,y,z,w,d,h,c,{ov=.35,wall,wm=1,alongX=true}={}){ // ridge along x if alongX
    c=this.col(c);const f=()=>{const W=w/2+ov,D=d/2+ov,e=ov*h/(d/2);const L=[x-W,y-e,z+D],R=[x+W,y-e,z+D],TL=[x-W,y+h,z],TR=[x+W,y+h,z],BL=[x-W,y-e,z-D],BR=[x+W,y-e,z-D];this.quad(L,R,TR,TL,c,5);this.quad(BR,BL,TL,TR,c,5);
      const t=.16,g=c.map(v=>v*.55);this.quad([L[0],L[1]-t,L[2]],[R[0],R[1]-t,R[2]],R,L,g,4);this.quad([BR[0],BR[1]-t,BR[2]],[BL[0],BL[1]-t,BL[2]],BL,BR,g,4);for(const s of[-1,1]){const X=x+s*W;const a=[X,L[1]-t,z+D],b=[X,y+h-t,z],q=[X,L[1]-t,z-D];const a2=[X,L[1],z+D],b2=[X,y+h,z],q2=[X,L[1],z-D];s>0?(this.quad(a,b,b2,a2,g,4),this.quad(b,q,q2,b2,g,4)):(this.quad(b,a,a2,b2,g,4),this.quad(q,b,b2,q2,g,4))}
      if(wall!=null){const wc=this.col(wall,.04);this.quad([x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x+w/2,y+h,z],[x+w/2,y+h,z],wc,wm);this.quad([x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x-w/2,y+h,z],[x-w/2,y+h,z],wc,wm)}
      this.box(x,y+h-.05,z,w+ov*2+.1,.16,.26,c.map(v=>v*.8),5,{vox:false})};
    if(alongX)f();else{this.at(x,y,z,PI/2,()=>{const X=x,Y=y,Z=z,a=w;x=0;y=0;z=0;w=d;d=a;f();x=X;y=Y;z=Z;d=w;w=a})}
    this.vbox(x,y,z,w,h*.5,d);this.vbox(x,y+h*.5,z,alongX?w:w*.5,h*.4,alongX?d*.5:d)}
  // organ flue pipe with foot, mouth and lips; faces +z
  pipe(x,y,z,r,h,c,{seg=14,foot=r*3.2,mat=6,vox=false}={}){c=this.col(c,.05);const m=r*1.25,y1=foot,y2=foot+r*1.5;this.lathe(x,y,z,[[r*.28,0],[r*.98,foot],[r,foot+.01]],seg,c,mat,{cap:false,j:0});
    const n=Math.max(2,Math.min(10,Math.ceil((h-foot)/4)));const p=[];for(let i=0;i<=n;i++)p.push([r,foot+(h-foot)*i/n]);this.lathe(x,y,z,p,seg,c,mat,{cap:false,j:0});this.lathe(x,y+h-r*.24,z,[[r*1.05,0],[r*1.05,r*.24],[r*.82,r*.24],[r*.8,-r*.5]],seg,c.map(v=>v*.92),mat,{cap:false,j:0});this.lathe(x,y+h-r*.6,z,[[r*.8,0]],seg,[.02,.03,.04],0,{j:0});
    const dk=c.map(v=>v*.1);this.box(x,y+y1,z+r*.86,m*.95,r*.55,r*.3,dk,0,{vox:false});this.quad([x-m*.55,y+y1+r*.5,z+r*1.02],[x+m*.55,y+y1+r*.5,z+r*1.02],[x+m*.02,y+y1+r*3.2,z+r*1.015],[x-m*.02,y+y1+r*3.2,z+r*1.015],c.map(v=>v*1.12),mat);this.box(x,y+y1-r*.16,z+r*.9,m*1.1,r*.16,r*.34,c.map(v=>v*1.1),mat,{vox:false});
    if(vox)this.vbox(x,y,z,r*1.7,h,r*1.7);return this}
  // A paper shade with a metal lip, a foot and a tassel. Keep the old shade/fixture dye draws
  // in order: they share the street's random sequence. The lamp itself is baked separately.
  paperLamp(x,y,z,c,s=1,post=false){
    const C=this.P(x,y,z),b=this.buf(C[0],C[2]),paper=this.col(c,0);
    const ink=post?this.col(0x343947):this.col(0x2a2422,0),foot=post?ink:this.col(0x2a2422,0);
    const gold=hex(0xd6a351),silk=hex(c===0x8fd0ff?0x638692:0x984728);
    // Each row gives radius, height, dye, material and wind weight. Bytes 134–141
    // in aC.a stay in material 8 and give the distance up the paper for the two bindings.
    const turn=(n,rows)=>{
      for(let i=0;i<rows.length;i++){
        const [r,h,col,m=6,w=0]=rows[i],p=rows[Math.max(i-1,0)],q=rows[Math.min(i+1,rows.length-1)];
        const dr=q[0]-p[0],dy=q[1]-p[1],l=hyp(dr,dy)||1,start=b.n;
        for(let j=0;j<n;j++){
          const a=TAU*j/n-this.ry,u=Math.cos(a),v=Math.sin(a);
          b.v(C[0]+s*u*r,C[1]+s*h,C[2]+s*v*r,u*dy/l,-dr/l,v*dy/l,...col,m,w);
          if(i){const k=start+j,d=start+(j+1)%n;b.ix.push(k-n,d,d-n,k-n,k,d)}
        }
      }
    };
    const h=post?.466:.41;
    const ring=(r,t)=>[r,h*t/7,paper,8+(2+t)/16];
    turn(8,[ring(.083,0),ring(post?.185:.171,1),ring(post?.20:.214,3),ring(post?.194:.171,6),ring(.084,7)]);
    turn(8,post?[[.056,h-.024,ink],[.236,h-.042,ink],[.25,h-.026,gold],[.139,h+.012,ink],[.018,h+.186,ink]]:
      [[.101,h-.014,gold],[.101,h+.006,ink],[.014,h+.046,ink]]);
    turn(6,[[.01,-.056,foot],[.09,-.026,gold],[.114,-.015,foot],[.114,.011,foot]]);
    // The large lights on the river rest on blocks.
    if(s<2)turn(4,[[.009,-.311,silk,7,.13],[.04,-.3,silk,7,.13],[.014,-.142,silk,7,.035],
      [.033,-.111,gold,7,.02],[.009,-.087,silk,7,.01],[.007,-.044,gold,7]]);
  }
  lamp(x,y,z,c=0xffb060,i=1,r=9){const p=this.P(x,y,z);this.lamps.push({x:p[0],y:p[1],z:p[2],r,c:lin(c).map(v=>v*i)})}
  bake(dir=G.NIGHTS[0].dir){ // per-vertex AO + lamps
    const dirs=[];for(let i=0;i<13;i++){const y=1-(i+.5)/13*.93,r=Math.sqrt(1-y*y),t=i*2.39996;dirs.push([Math.cos(t)*r,y,Math.sin(t)*r])}
    const A=this.air||VX.d,X0=VX.x0,Y0=VX.y0,Z0=VX.z0,NX=VX.nx,NY=VX.ny,NZ=VX.nz,S=(x,y,z)=>{const i=(x-X0)*2|0,j=(y-Y0)*2|0,k=(z-Z0)*2|0;if(i<0||j<0||k<0||i>=NX||j>=NY||k>=NZ)return 0;const q=(j*NZ+k)*NX+i;return A[q>>3]>>(q&7)&1};/* air: a finer idea of what is stone, if the city has one */
    const shade=roofLight(this.ch.values(),dir);
    const all=[...this.ch.values()];const lh=new Map();for(const l of this.lamps){for(let a=Math.floor((l.x-l.r)/12);a<=Math.floor((l.x+l.r)/12);a++)for(let b=Math.floor((l.z-l.r)/12);b<=Math.floor((l.z+l.r)/12);b++){const k=a*1000+b;(lh.get(k)||lh.set(k,[]).get(k)).push(l)}}
    // Reuse the 13 directions only for identical packed normals.
    const keys=new Int32Array(128).fill(-1),a=new Float64Array(128*39);
    const one=b=>{let lao=1,ll=[0,0,0];for(let i=0;i<b.n;i++){const x=b.p[i*3],y=b.p[i*3+1],z=b.p[i*3+2],nx=b.nr[i*4]/127,ny=b.nr[i*4+1]/127,nz=b.nr[i*4+2]/127;{
        const key=(b.nr[i*4]&255)<<16|(b.nr[i*4+1]&255)<<8|(b.nr[i*4+2]&255),h=Math.imul(key,0x9e3779b1)>>>25,o=h*39;
        if(keys[h]!==key){keys[h]=key;let tx,ty,tz;if(Math.abs(ny)<.9){const l=hyp(nx,nz);tx=nz/l;ty=0;tz=-nx/l}else{tx=1;ty=0;tz=0;const d=tx*nx;tx-=d*nx;ty-=d*ny;tz-=d*nz;const l=hyp(tx,ty,tz);tx/=l;ty/=l;tz/=l}const bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx;
          let j=o;for(const d of dirs){const dx=tx*d[0]+nx*d[1]+bx*d[2],dy=ty*d[0]+ny*d[1]+by*d[2],dz=tz*d[0]+nz*d[1]+bz*d[2];a[j++]=dx;a[j++]=dy;a[j++]=dz}}
        const ox=x+nx*.3,oy=y+ny*.3,oz=z+nz*.3;let occ=0;
        for(let t=o;t<o+39;t+=3){const dx=a[t],dy=a[t+1],dz=a[t+2];
          if(S(ox+dx*.55,oy+dy*.55,oz+dz*.55))occ+=1;else if(S(ox+dx*1.15,oy+dy*1.15,oz+dz*1.15))occ+=.8;
          else if(S(ox+dx*2.1,oy+dy*2.1,oz+dz*2.1))occ+=.55;else if(S(ox+dx*3.6,oy+dy*3.6,oz+dz*3.6))occ+=.35;}
        lao=clamp(1.08-occ/13*1.12,.12,1);
        ll[0]=ll[1]=ll[2]=0;const L=lh.get(Math.floor(x/12)*1000+Math.floor(z/12));if(L)for(const l of L){const dx=l.x-x,dy=l.y-y,dz=l.z-z,dd=dx*dx+dy*dy+dz*dz;if(dd<l.r*l.r){const D=Math.sqrt(dd)+.001;let at=1-dd/(l.r*l.r);at=at*at/(1+dd*.09);const n=Math.max(0,(nx*dx+ny*dy+nz*dz)/D)*.75+.25;let v=1;const st=Math.min(8,D/.6|0);for(let q=1;q<st;q++){const t=q/st*(D-.7);if(t>.5&&S(ox+dx/D*t,oy+dy/D*t,oz+dz/D*t)){v=.12;break}}for(let c=0;c<3;c++)ll[c]+=l.c[c]*at*n*v}}}
        // AO stays in the magnitude. Its spare sign bit holds the distant shadow, with no extra buffer.
        const dim=!b.two&&b.layered!=='den'&&nx*dir[0]+ny*dir[1]+nz*dir[2]>0&&shade(x+nx*.13,y+ny*.13,z+nz*.13);
        b.nr[i*4+3]=lao*(dim?-127:127);for(let c=0;c<3;c++)b.l[i*4+c]=clamp(Math.sqrt(ll[c]/4))*255}};
    let i=0;return{total:all.length,step(){if(i<all.length){one(all[i++]);return i/all.length}return 1}}}
  // Six transfers for the entire city, with no unused capacity.
  pack(){let n=0,m=0,wide=false;const chunks=[];
    for(const [id,b] of this.ch){chunks.push([id,b.two,b.n,b.ix.length,b.layered]);n+=b.n;m+=b.ix.length;if(b.n>65535)wide=true}
    const p=new Float32Array(n*3),nr=new Int8Array(n*4),c=new Uint8Array(n*4),l=new Uint8Array(n*4),ix=wide?new Uint32Array(m):new Uint16Array(m);
    let a=0,j=0;for(const b of this.ch.values()){p.set(b.p.subarray(0,b.n*3),a*3);nr.set(b.nr.subarray(0,b.n*4),a*4);c.set(b.c.subarray(0,b.n*4),a*4);l.set(b.l.subarray(0,b.n*4),a*4);ix.set(b.ix instanceof Faces?b.ix.view():b.ix,j);a+=b.n;j+=b.ix.length}
    return{chunks,p,nr,c,l,ix,lamps:this.lamps}}
  unpack({chunks,p,nr,c,l,ix,lamps}){this.lamps=lamps;let a=0,j=0;
    for(const [id,two,n,m,layered] of chunks){const end=a+n,b=Object.create(Buf.prototype);b.n=n;b.two=two;b.layered=layered;b.packed=true;
      b.p=p.subarray(a*3,end*3);b.nr=nr.subarray(a*4,end*4);b.c=c.subarray(a*4,end*4);b.l=l.subarray(a*4,end*4);b.ix=ix.subarray(j,j+m);
      this.ch.set(id,b);a=end;j+=m}}
  meshes(){const m=G.wMat=G.worldMat(),c=G.cMat=G.clothMat(),out=[],dir=V3(...G.NIGHTS[0].dir).normalize();for(const b of this.ch.values()){if(!b.n)continue;const me=new T.Mesh(b.geo(),b.two?c:m);me.castShadow=me.receiveShadow=true;me.matrixAutoUpdate=false;if(b.layered)me.userData.layered=b.layered;out.push(me)}this.ch.clear();const all=batches(out);for(const me of all)if(!me.userData.layered?.pots&&!me.userData.layered?.money)sunIndex(me,dir);return all}
}
G.Kit=Kit;
}
