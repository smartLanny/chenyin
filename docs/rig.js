// Characters: flat-bone rig solved with IK, procedural poses, verlet cloth, weapon trails
'use strict';
{
// Collapse existing edges only. Accumulate the original surface planes at both ends.
function reduceSkin({p,b,c,l,n,ix,pose,eye,limits,keep=[],want=-1}){
  const N=p.length/3,head=new Int32Array(N),next=new Int32Array(ix.length),fixed=new Uint8Array(N),edge=new Uint8Array(N);
  const second=new Int32Array(N),to=new Int32Array(N),pick=new Int32Array(N),stop=new Uint8Array(N),mark=new Int32Array(N);
  const wt=new Float64Array(N),Q=new Float64Array(N*10),extra=new Float64Array(N*10),pos=new Float64Array(p.length);
  const skip=new Uint8Array(N),bins=new Int32Array(64),link=new Int32Array(N),penalty=new Float32Array(N),err=new Float64Array(N),drift=new Float32Array(ix.length/3);
  const moves=new ix.constructor(2*N);let used=0,count=ix.length;
  const C=c,Nrm=n,after=j=>j%3===2?j-2:j+1,before=j=>j%3===0?j+2:j-1;
  function join(){
    head.fill(0);for(let i=0;i<count;i++){const a=ix[i];next[i]=head[a];head[a]=i+1}}
  for(let i=0;i<N;i++){
    const j=i*3,k=i*4,w=b[j+2],mat=c[k+3]>>4;
    penalty[i]=eye?(mat===13||keep.includes(b[j])?1.22:1):1;
    if(pose){for(let r=0;r<3;r++){const a=12*b[j]+r*4,d=12*b[j+1]+r*4;
      pos[j+r]=(pose[a]*p[j]+pose[a+1]*p[j+1]+pose[a+2]*p[j+2]+pose[a+3])*(1-w)+(pose[d]*p[j]+pose[d+1]*p[j+1]+pose[d+2]*p[j+2]+pose[d+3])*w}}}
  if(eye){
    // A change to a lamp's support can reveal a very bright sample.
    const lamps=[];
    for(let i=0;i<N;i++)if(c[i*4+3]>>4===8){
      const j=i*3,a=lamps[b[j]]??=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
      for(let k=0;k<3;k++){a[k]=Math.min(a[k],p[j+k]-.08);a[k+3]=Math.max(a[k+3],p[j+k]+.08)}}
    if(lamps.length)for(let i=0;i<N;i++){const j=i*3,a=lamps[b[j]];if(c[4*i+3]>>4===6)fixed[i]=1;
      if(a&&p[j]>=a[0]&&p[j+1]>=a[1]&&p[j+2]>=a[2]&&p[j]<=a[3]&&p[j+1]<=a[4]&&p[j+2]<=a[5])fixed[i]=1}}
  // Weld duplicate corners for depth-only draws. Preserve texture seams in colour.
  if(!eye){
    const tab=new Uint32Array(2**Math.ceil(Math.log2(N*2))),mask=tab.length-1;
    for(let i=0;i<N;i++){
      const j=3*i,x=Math.round(p[j]*1e5),y=Math.round(p[j+1]*1e5),z=Math.round(p[j+2]*1e5);
      let h=(Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791))&mask;
      while(tab[h]){const a=(tab[h]-1)*3;
        if(Math.round(p[a]*1e5)===x&&Math.round(p[a+1]*1e5)===y&&Math.round(p[a+2]*1e5)===z&&b[a]===b[j]&&b[a+1]===b[j+1]&&b[a+2]===b[j+2]&&l[(tab[h]-1)*4+3]===l[4*i+3])break;
        h=h+1&mask}
      if(!tab[h])tab[h]=i+1;to[i]=tab[h]-1;if(to[i]!==i){moves[used++]=i;moves[used++]=to[i]}}
    let m=0;for(let j=0;j<count;j+=3){const a=to[ix[j]],v=to[ix[j+1]],w=to[ix[j+2]];if(a===v||a===w||v===w)continue;ix[m++]=a;ix[m++]=v;ix[m++]=w}count=m}
  function plane(q,i,x,y,z,d,w){
    const a=i*10;q[a]+=w*x*x;q[a+1]+=w*y*y;q[a+2]+=w*z*z;q[a+3]+=w*x*y;q[a+4]+=w*x*z;q[a+5]+=w*y*z;
    q[a+6]+=w*x*d;q[a+7]+=w*y*d;q[a+8]+=w*z*d;q[a+9]+=w*d*d}
  function surface(P,q,a,d,e,side){
    const i=3*a,j=3*d,k=3*e,x=P[i],y=P[i+1],z=P[i+2],u=P[j]-x,v=P[j+1]-y,w=P[j+2]-z,U=P[k]-x,V=P[k+1]-y,W=P[k+2]-z;
    let X=v*W-w*V,Y=w*U-u*W,Z=u*V-v*U;
    if(side){const h=Y*w-Z*v,t=Z*u-X*w;Z=X*v-Y*u;X=h;Y=t}
    const len=Math.sqrt(X*X+Y*Y+Z*Z);if(len<1e-14)return;
    X/=len;Y/=len;Z/=len;
    const h=-X*x-Y*y-Z*z,r=side?16:1;
    plane(q,a,X,Y,Z,h,r);plane(q,d,X,Y,Z,h,r);if(!side)plane(q,e,X,Y,Z,h,r)}
  join();
  for(let j=0;j<count;j++){
    const a=ix[j],d=ix[after(j)],e=ix[before(j)];wt[a]++;
    if(!(j%3)){surface(p,Q,a,d,e,false);if(pose)surface(pos,extra,a,d,e,false)}
    let h=head[d];while(h&&ix[after(h-1)]!==a)h=next[h-1];
    if(!h){edge[a]++;edge[d]++;surface(p,Q,a,d,e,true);if(pose)surface(pos,extra,a,d,e,true)}
  }
  for(let a=0;a<N;a++)if(edge[a]&&edge[a]!==2)fixed[a]=1;
  function cost(q,i,P,j){
    const a=i*10,k=j*3,x=P[k],y=P[k+1],z=P[k+2];
    return q[a]*x*x+q[a+1]*y*y+q[a+2]*z*z+q[a+9]+2*(q[a+3]*x*y+q[a+4]*x*z+q[a+5]*y*z+q[a+6]*x+q[a+7]*y+q[a+8]*z)}
  function score(a,d){
    const j=a*3,k=d*3,i=a*4,t=d*4;
    if(edge[a]&&!edge[d]||l[i+3]!==l[t+3])return Infinity;
    if(eye&&(c[i+3]!==c[t+3]||b[j]!==b[k]||Math.abs(l[i+2]-l[t+2])>80))return Infinity;
    const X=p[j]-p[k],Y=p[j+1]-p[k+1],Z=p[j+2]-p[k+2],r=X*X+Y*Y+Z*Z;
    let skin=0;
    if(b[j]!==b[k]||b[j+1]!==b[k+1]){if(b[j]!==b[k]||b[j+2]||b[k+2])return Infinity}
    else if(b[j]!==b[j+1])skin=(b[j+2]-b[k+2])**2;
    let s=Math.max(cost(Q,a,p,d),pose?cost(extra,a,pos,d):0,0)/wt[a];
    if(!eye&&s>r*.15&&r<.00095)return Infinity;
    s+=r*(.0009+.45*skin)+skin*.0002;
    if(eye){
      const x=n[i]-n[t],y=n[i+1]-n[t+1],z=n[i+2]-n[t+2],f=c[i]-c[t],g=c[i+1]-c[t+1],h=c[i+2]-c[t+2];
      s+=(x*x+y*y+z*z)*1e-10+(f*f+g*g+h*h)*4e-9;
      if(Math.abs(l[i]-l[t])>127||Math.abs(l[i+1]-l[t+1])>127)return Infinity}
    return Math.max(err[a],s*penalty[a]*penalty[a])}
  function flips(P,a,d,v,w,limit){
    const i=3*a,j=3*d,s=3*v,t=3*w;
    const x=P[t]-P[s],y=P[t+1]-P[s+1],z=P[t+2]-P[s+2],u=P[i]-P[s],l=P[i+1]-P[s+1],h=P[i+2]-P[s+2],U=P[j]-P[s],L=P[j+1]-P[s+1],H=P[j+2]-P[s+2];
    const A=y*h-z*l,B=z*u-x*h,C=x*l-y*u,X=y*H-z*L,Y=z*U-x*H,Z=x*L-y*U,D=A*X+B*Y+C*Z;
    const len=A*A+B*B+C*C,offset=U*A+L*B+H*C;
    return D<=0||D*D<.29*len*(X*X+Y*Y+Z*Z)||offset*offset>7*limit*len}
  let step=0;
  // How far the removed point lies from the replacement triangle. Negative when it does not fit.
  function covers(a,d,v,w,cap){
    const i=a*3,j=d*3,k=v*3,t=w*3;
    const x=p[i]-p[j],y=p[i+1]-p[j+1],z=p[i+2]-p[j+2],u=p[k]-p[j],r=p[k+1]-p[j+1],h=p[k+2]-p[j+2],U=p[t]-p[j],R=p[t+1]-p[j+1],H=p[t+2]-p[j+2];
    const aa=u*u+r*r+h*h,ab=u*U+r*R+h*H,bb=U*U+R*R+H*H,ax=u*x+r*y+h*z,bx=U*x+R*y+H*z,det=aa*bb-ab*ab;
    if(det<=0)return -1;
    let m=(ax*bb-bx*ab)/det,n=(bx*aa-ax*ab)/det;
    if(m<0){m=0;n=Math.max(0,bx/bb)}
    else if(n<0){n=0;m=Math.max(0,ax/aa)}
    if(m+n>1){n=Math.max(0,Math.min(1,(bx-ax+aa-ab)/(aa+bb-2*ab)));m=1-n}
    const X=x-m*u-n*U,Y=y-m*r-n*R,Z=z-m*h-n*H;
    let far=X*X+Y*Y+Z*Z;if(far>cap)return -1;
    const base=b[i],other=b[i+1],bone=a=>b[a]===base&&b[a+1]===other?b[a+2]:b[a]===other&&b[a+1]===base?1-b[a+2]:b[a]===base&&!b[a+2]?0:b[a]===other&&!b[a+2]?1:-1;
    const f=bone(j),g=bone(k),h2=bone(t);
    if(f<0&&1-m-n>.005||g<0&&m>.005||h2<0&&n>.005)return -1;
    if(base!==other){
      const a=b[i+2]-f,r1=(g-f)*m,r2=(h2-f)*n,dr=a-r1-r2;
      const dx=x*a-u*r1-U*r2,dy=y*a-r*r1-R*r2,dz=z*a-h*r1-H*r2;
      const e=dr*dr*.0289+1.6*(dx*dx+dy*dy+dz*dz);if(e>cap)return -1;far=Math.max(far,e)}
    if(eye){
      const q=i/3*4,z=j/3*4,x=k/3*4,y=t/3*4;
      const spec=c[q+3]>>4===6;
      let e=0,f=0;
      for(let o=0;o<3;o++){
        const b=q+o,h=z+o,s=x+o,l=y+o;
        const X=C[b]-C[h]*(1-m-n)-C[s]*m-C[l]*n;
        const Y=Nrm[b]-Nrm[h]*(1-m-n)-Nrm[s]*m-Nrm[l]*n;
        e+=X*X;f+=Y*Y}
      if(e>440+cap*55e6||f>(spec?260:850+cap*500e6))return -1}
    if(!pose)return far;
    let e=0;for(let a=0;a<3;a++){const q=pos[i+a]-pos[j+a]*(1-m-n)-pos[k+a]*m-pos[t+a]*n;e+=q*q}
    return e<=cap?Math.max(far,e):-1}
  // Check new diagonals where they cross spokes of the old fan.
  function crosses(a,d,v,cap){
    const i=a*3,j=d*3,k=v*3;
    const x=p[k]-p[j],y=p[k+1]-p[j+1],z=p[k+2]-p[j+2],u=p[i]-p[j],r=p[i+1]-p[j+1],h=p[i+2]-p[j+2];
    const q=x*x+y*y+z*z,ax=x*u+y*r+z*h;let hit=false;
    if((b[j]===keep[0]||b[j]===keep[3])&&q>Math.max(.0016,400*cap))return false;
    if(b[j]!==b[k]&&b[j+2]*(1-b[j+2])>.02&&b[k+2]*(1-b[k+2])>.02)return false;
    for(let m=head[a];m;m=next[m-1]){
      const w=ix[after(m-1)];if(w===d||w===v)continue;
      const t=w*3,X=p[t]-p[i],Y=p[t+1]-p[i+1],Z=p[t+2]-p[i+2];
      const f=X*X+Y*Y+Z*Z,bx=X*u+Y*r+Z*h,g=x*X+y*Y+z*Z,det=q*f-g*g;
      const A=ax*f-bx*g,B=ax*g-bx*q;
      if(A<=0||A>=det||B<=0||B>=det)continue;hit=true;
      const s=A/det,e=B/det,dx=x*s-u-X*e,dy=y*s-r-Y*e,dz=z*s-h-Z*e;
      const o=dx*dx+dy*dy+dz*dz;if(o>cap)return false;step=Math.max(step,o);
      if(pose){let z=0;for(let n=0;n<3;n++){const t1=pos[j+n]*(1-s)+pos[k+n]*s-pos[i+n]*(1-e)-pos[t+n]*e;z+=t1*t1}if(z>cap)return false;step=Math.max(step,z)}}
    return hit}
  // Distance from a rim point to the new rim.
  function rim(P,a,d,e){
    const i=a*3,j=d*3,k=e*3,x=P[k]-P[j],y=P[k+1]-P[j+1],z=P[k+2]-P[j+2],u=P[i]-P[j],v=P[i+1]-P[j+1],w=P[i+2]-P[j+2];
    const t=Math.max(0,Math.min(1,(x*u+y*v+z*w)/(x*x+y*y+z*z||1)));
    return (u-x*t)**2+(v-y*t)**2+(w-z*t)**2}
  let seq=0;
  function valid(a,d,limit){
    let shared=0,n=0,best=Infinity,old=0,end=d;const cap=limit*(eye?.52:.4);
    seq+=2;
    for(let h=head[d];h;h=next[h-1]){const j=h-1;mark[ix[after(j)]]=mark[ix[before(j)]]=seq}
    for(let h=head[a];h;h=next[h-1]){
      const j=h-1,v=ix[after(j)],w=ix[before(j)],o=drift[j/3|0];n++;if(o>old)old=o;end^=v^w;
      if(v===d||w===d){shared++;mark[v===d?w:v]=seq+1}
      else{if(flips(p,a,d,v,w,limit)||pose&&flips(pos,a,d,v,w,limit))return false;
        if(best>cap*.01){const e=covers(a,d,v,w,cap);if(e>=0&&e<best)best=e}}}
    // Each face carries how far its surface may have moved already. A new step has to fit in what is left.
    const room=2*Math.sqrt(limit)-old;if(best>cap||room<=0||best>room*room||!shared||shared===n||edge[a]&&shared!==1||shared>2)return false;
    step=best;
    if(edge[a]){step=Math.max(step,rim(p,a,d,end),pose?rim(pos,a,d,end):0);if(step>cap)return false}
    for(let h=head[a];h;h=next[h-1]){const j=h-1;const v=ix[after(j)],w=ix[before(j)];
      if(mark[v]===seq||mark[w]===seq||v!==d&&mark[v]!==seq+1&&!crosses(a,d,v,cap)||edge[a]&&w!==d&&mark[w]!==seq+1&&!crosses(a,d,w,cap))return false}
    step=old+Math.sqrt(step);return step<=2*Math.sqrt(limit)}
  function pass(limit){
    bins.fill(-1);stop.fill(0);to.fill(-1);
    for(let a=0;a<N;a++)if(head[a]&&!fixed[a]&&!skip[a]){
      let value=limit,d=-1,prior=limit,t=-1;
      for(let h=head[a];h;h=next[h-1]){
        const j=h-1,k=ix[after(j)],s=score(a,k);if(s<value){prior=value;t=d;value=s;d=k}else if(s<prior&&k!==d){prior=s;t=k}
        if(edge[a]){const v=ix[before(j)],e=score(a,v);if(e<value){prior=value;t=d;value=e;d=v}else if(e<prior&&v!==d){prior=e;t=v}}}
      if(d<0){skip[a]=1;continue}
      const z=Math.floor(value/limit*63);link[a]=bins[z];bins[z]=a;pick[a]=d;second[a]=t}
    let reduced=0;
    for(let u=0;u<64;u++)for(let a=bins[u];a>=0;a=link[a]){
      if(stop[a])continue;let d=pick[a];if(stop[d]||!valid(a,d,limit)){d=second[a];if(d<0||stop[d]||!valid(a,d,limit))continue}
      stop[d]=stop[a]=1;skip[d]=0;to[a]=d;moves[used++]=a;moves[used++]=d;reduced++;
      for(let h=head[a];h;h=next[h-1]){const j=h-1;const v=ix[after(j)],w=ix[before(j)];drift[j/3|0]=step;stop[v]=stop[w]=1;skip[v]=skip[w]=0}
      err[d]=Math.max(err[d],score(a,d));wt[d]+=wt[a];
      for(let k=0;k<10;k++){Q[10*d+k]+=Q[10*a+k];if(pose)extra[10*d+k]+=extra[10*a+k]}}
    if(!reduced)return 0;
    let m=0;
    for(let j=0;j<count;j+=3){const a=ix[j],d=ix[j+1],e=ix[j+2],x=to[a]<0?a:to[a],y=to[d]<0?d:to[d],z=to[e]<0?e:to[e];
      if(x===y||y===z||x===z)continue;
      drift[m/3]=drift[j/3];ix[m++]=x;ix[m++]=y;ix[m++]=z}
    count=m;join();return reduced}
  const levels=[];
  for(const x of limits){skip.fill(0);for(let r=0;r<9;r++)if(pass(x*x)<Math.max(4,count*.00125))break;
    levels.push(count>=ix.length*.99?null:want&1<<levels.length?ix.slice(0,count):{moves:moves.slice(0,used)})}
  return levels}
// Store unused levels as collapse pairs. Replay them in reverse to resolve chains.
function expandSkin({ix,moves,count}){
  const map=new Int32Array(count);
  for(let i=moves.length-2;i>=0;i-=2){const j=moves[i+1];map[moves[i]]=map[j]||j+1}
  let m=0;for(let i=0;i<ix.length;i+=3){
    const a=ix[i],b=ix[i+1],c=ix[i+2],x=map[a]?map[a]-1:a,y=map[b]?map[b]-1:b,z=map[c]?map[c]-1:c;
    if(x===y||x===z||y===z)continue;
    ix[m++]=x;ix[m++]=y;ix[m++]=z}
  return ix.slice(0,m)}
if(typeof importScripts==='function'&&typeof G==='undefined'){
  self.onmessage=({data})=>{const a=data.moves?[expandSkin(data)]:reduceSkin(data);
    self.postMessage(a,a.filter(Boolean).map(v=>(v.moves||v).buffer))}
}else{
const T=THREE,Q=()=>new T.Quaternion(),E=new T.Euler();
const B=G.B={hip:0,ch:1,hd:2,uL:3,fL:4,hL:5,uR:6,fR:7,hR:8,tL:9,sL:10,oL:11,tR:12,sR:13,oR:14,w:15,x1:16,x2:17};const NB=18;
const DIM={hip:.93,wst:.18,sh:.52,shw:.2,nk:.53,ul:.3,fl:.28,tl:.45,sl:.42,hw:.095,ank:.06};
// ---- builder: Kit in single-buffer mode with bone tags
class Skin{constructor(dim){this.d=Object.assign({},DIM,dim);this.k=new G.Kit();this.k.single=new G.Buf();this.k.vox=false;this.k.sub=9;this.b=[]}
  p(b0,fn,b1=b0,wf){const s=this.k.single.n;fn(this.k);const e=this.k.single.n;for(let i=s;i<e;i++){const p=this.k.single.p;const w=wf?clamp(wf(p[i*3],p[i*3+1],p[i*3+2])):0;this.b.push(b0,b1,w)}return this}
  // limb between two joints with a soft blend at the end joint
  limb(b0,b1,x,y0,y1,z,rad,c,mat,seg=9){const L=y0-y1,n=rad.length;return this.p(b0,k=>k.lathe(x,y1,z,rad.map((r,i)=>[r,L*i/(n-1)]),seg,c,mat,{cap:true,j:0}),b1,(px,py)=>smooth(y1+.09,y1-.01,py)*.5)}
  mesh(inRestPose=false){
    if(this.hum&&!inRestPose)G.toRest(this);
    const g=this.k.single.geo(),bones=this.b instanceof Float32Array?this.b:new Float32Array(this.b);
    g.setAttribute('aB',new T.BufferAttribute(bones,3));if(this.hum){g.hum=this.hum.o;g.hbk=this.hum.bk}const m=G.skinMat(NB);const me=new T.Mesh(g,m.m);me.customDepthMaterial=m.d;me.castShadow=me.receiveShadow=true;me.frustumCulled=false;me.userData=m.own;return me}}
G.Skin=Skin;
// The first request builds a progression. Replay unused levels only when needed.
const detail=[.0031,.0046,.0071,.0107],depth=[.0014,.00285,.0049,.0115,.021],uses=new WeakMap(),waiting=[],identity=new T.Matrix4(),eyePos=V3();
let worker,job,timer,off=false,installed=false;
function halt(){clearTimeout(timer);if(worker)worker.terminate();worker=job=null}
function fail(){off=true;waiting.length=0;halt()}
function submit(){
  if(!waiting.length){timer=setTimeout(halt,4000);return}
  try{if(!worker){worker=new Worker(G.src?G.src('rig.js'):'rig.js');worker.onerror=e=>{e.preventDefault();fail()};worker.onmessageerror=fail;
    worker.onmessage=({data})=>{clearTimeout(timer);
      if(!job.q.stale)for(let i=0;i<data.length;i++){const a=data[i];job.q.levels[job.slot+i]=a&&!a.moves?new T.BufferAttribute(a,1):a}
      job=null;submit()}}
    job=waiting.shift();
    const {p,b,c,l,n,ix,want}=job.q;
    if(job.moves)worker.postMessage({ix:ix.array,count:p.count,moves:job.moves},[job.moves.buffer]);
    else{const eye=!job.slot;
      worker.postMessage({p:p.array,b:b.array,c:c.array,l:l.array,n:n.array,ix:ix.array,keep:[B.hd,B.hL,B.hR,B.w],pose:job.pose,eye,limits:eye?detail:depth,want:want>>job.slot})}
    timer=setTimeout(fail,20000)
  }catch{fail()}}
function queue(q){waiting.push(q);if(!job&&waiting.length===1){clearTimeout(timer);timer=setTimeout(submit,0)}}
function request(q,slot,u){
  if(off||q.custom)return;
  const mask=slot<detail.length?1:2;
  q.want|=1<<slot;
  if(q.asked&mask){const a=q.levels[slot];if(a?.moves){q.levels[slot]=null;queue({q,slot,moves:a.moves})}return}
  const {p,b,c,l,n,ix}=q;
  if(!ix||ix.count<1800||ix.count%3||!(ix.array instanceof Uint16Array||ix.array instanceof Uint32Array)||
    ![p,b,c,l,n].every(a=>a?.isBufferAttribute&&a.count===p.count)||c.itemSize!==4||l.itemSize!==4||n.itemSize!==4||
    !(p.array instanceof Float32Array&&b.array instanceof Float32Array&&n.array instanceof Int8Array&&c.array instanceof Uint8Array&&l.array instanceof Uint8Array)){q.custom=true;return}
  q.asked|=mask;q.levels??=[];
  const pose=new Float32Array(u.length*4);for(let j=0;j<u.length;j++)u[j].toArray(pose,j*4);
  queue({q,slot:mask===1?0:detail.length,pose})}
// Only replace the index for the current draw. All passes share the original skin uniforms.
function setup(r){installed=true;const draw=r.renderBufferDirect;
  r.renderBufferDirect=function(cam,s,g,m,o,k){
    const u=g.attributes.aB&&m.uniforms?.uB?.value,v=u&&uses.get(u);
    if(v&&v.id===g.id&&!k&&!g.groups.length&&g.drawRange.start===0&&g.drawRange.count===Infinity){
      const q=bounds.get(g),i=!q?0:cam===G.sun.shadow.camera?v.sun:cam!==G.cam?0:o===G.P?.ghost?v.ghost:s===G.scene?v.eye:r.getRenderTarget()===G.rt.vel?v.vel:0,a=i?q.levels?.[i-1]:null;
      if(i&&!a?.isBufferAttribute)request(q,i-1,u);
      else if(a&&g.index===q.ix){
        // Expand an adjacent colour level before the .95/.81 crossing. Never wait for
        // the worker or start a simplification here. Predict only for the colour pass.
        if(i<=detail.length&&!job&&!waiting.length){
          const next=i>1&&v.peak*detail[i-1]>.75?i-2:i<detail.length&&v.peak*detail[i]<1?i:-1;
          if(next>=0&&q.levels[next]?.moves)request(q,next,u)
        }
        g.index=a;try{return draw.call(this,cam,s,g,m,o,k)}finally{g.index=q.ix}}}
    return draw.call(this,cam,s,g,m,o,k)}}
function choose(px,last,levels){
  const start=levels===depth?detail.length:0;
  for(let i=levels.length;i>0;i--)if(px*levels[i-1]<(last>=i+start?.95:.81))return i+start;
  return 0}
function select(m,u,g,q,play,scale){
  // Keep only the number of the mesh. A leftover actor must not hold on to its geometry.
  let v=uses.get(u);if(!v||v.id!==g.id){v={id:g.id,eye:0,sun:0,vel:0,ghost:0,peak:0};uses.set(u,v)}
  if(!play||!installed||q.custom||!m.matrixWorld.equals(identity)){v.eye=v.sun=v.vel=v.ghost=v.peak=0;return}
  scale=Math.sqrt(scale);
  const cam=G.cam,el=cam.projectionMatrix.elements,cv=G.r.domElement,sh=G.sun.shadow;
  const b=m.boundingSphere,h=b.radius,p=eyePos.copy(b.center).applyMatrix4(cam.matrixWorldInverse),z=-p.z-h;
  const sun=Math.max(sh.mapSize.x/(sh.camera.right-sh.camera.left),sh.mapSize.y/(sh.camera.top-sh.camera.bottom))*scale;
  if(z<=.1){v.eye=v.vel=v.ghost=v.peak=0;v.sun=choose(sun*1.5,v.sun,depth);return}
  const t=(Math.sqrt(p.x*p.x+p.y*p.y)+h)/z,px=.5*Math.max(el[0]*cv.width,el[5]*cv.height)*scale*Math.sqrt(1+t*t)/z;
  // Increase detail immediately. Hold the recent peak through a swing.
  v.peak=Math.max(px,Math.min(px*1.4,v.peak*.88+px*.12));
  // Next to the lens one shadow texel covers many pixels, so keep a finer caster there.
  v.sun=choose(sun*(v.peak>(v.sun===detail.length+depth.length?160:140)?1.5:1),v.sun,depth);
  // Motion and the flat outline are drawn at the inner size. Neither carries colour, so one of its pixels is the limit.
  const rt=G.rt?.main,flat=v.peak*(rt?Math.max(rt.width/cv.width,rt.height/cv.height):1)*.75;
  v.vel=choose(flat,v.vel,depth);
  v.ghost=choose(flat,v.ghost,depth);
  v.eye=q.extra||m===G.P?.mesh||z<(v.eye?4.5:5.5)?0:choose(v.peak,v.eye,detail)}
// Bound each bone once in bind space. Blended vertices stay inside the union's box.
const bounds=new WeakMap();
// A wardrobe change can evict a skin while its reduced indices are still in the worker queue.
function forgetSkin({target:g}){
  const q=bounds.get(g);if(!q)return;
  q.stale=true;bounds.delete(g);
  for(let i=waiting.length-1;i>=0;i--)if(waiting[i].q===q)waiting.splice(i,1)
}
function bindBoxes(g,n){const {position:p,aB:b}=g.attributes;if(!p||p.itemSize!==3||!b||b.itemSize!==3||p.count!==b.count)return null;
  const a=Array.from({length:n},()=>new T.Box3()),v=V3(),out=[];
  for(let i=0;i<b.count;i++){const j=b.getX(i),k=b.getY(i),w=b.getZ(i);if(!a[j]||!a[k]||!(w>=0&&w<=1))return null;
    v.fromBufferAttribute(p,i);if(w<1)a[j].expandByPoint(v);if(w>0)a[k].expandByPoint(v)}
  for(let i=0;i<n;i++)if(!a[i].isEmpty())out.push({j:i*3,c:a[i].getCenter(V3()),h:a[i].getSize(V3()).multiplyScalar(.5)});return out}
const box=new T.Box3(),corner=V3(),plain=['position','aB','aC','aL','aN'];
G.fitSkins=function(){
  if(!installed&&G.r)setup(G.r);
  // Pleats may finish a different grid after Cape.step.
  if(refined.size){for(const g of refined)if(g.boundingSphere){box.setFromBufferAttribute(g.attributes.position);grow(g.boundingSphere)}refined.clear()}
  const play=G.mode==='game'&&!G.talking&&!G.cine?.()&&G.P?.state!=='exec';
  for(const m of this.children){if(!m.visible||!m.isMesh||!m.userData.uB)continue;
  const g=m.geometry,u=m.userData.uB.value,{position:p,aB:b,aC:c,aN:n,aL:l}=g.attributes,ix=g.index;
  if(!Array.isArray(u)||!u[0]?.isVector4||u.length%3||!p||!b){if(u)uses.delete(u);m.frustumCulled=false;continue}
  // A refit can replace a binding without replacing the mesh.
  let q=bounds.get(g);if(!q||q.count!==u.length||q.p!==p||q.b!==b||q.pv!==p.version||q.bv!==b.version||q.c!==c||q.l!==l||q.n!==n||q.ix!==ix||q.cv!==c?.version||q.lv!==l?.version||q.nv!==n?.version||q.iv!==ix?.version){
    // Depth-only passes may still thin a mesh whose colour needs more attributes.
    const extra=Object.keys(g.attributes).filter(k=>!plain.includes(k));
    q={count:u.length,p,b,c,l,n,ix,custom:g.groups.length>0||extra.some(k=>m.customDepthMaterial?.vertexShader?.includes(k)),extra:extra.length,cv:c?.version,lv:l?.version,nv:n?.version,iv:ix?.version,pv:p.version,bv:b.version,a:bindBoxes(g,u.length/3)};bounds.set(g,q);g.addEventListener('dispose',forgetSkin)}
  if(!q.a?.length){if(u)uses.delete(u);m.frustumCulled=false;continue}box.makeEmpty();let scale=0;
  for(const {j,c,h} of q.a){const x=u[j],y=u[j+1],z=u[j+2];
    // Rig.upload writes a rotation times a diagonal scale.
    if(play&&!q.custom)scale=Math.max(scale,x.x*x.x+y.x*y.x+z.x*z.x,x.y*x.y+y.y*y.y+z.y*z.y,x.z*x.z+y.z*y.z+z.z*z.z);
    const X=x.x*c.x+x.y*c.y+x.z*c.z+x.w,Y=y.x*c.x+y.y*c.y+y.z*c.z+y.w,Z=z.x*c.x+z.y*c.y+z.z*c.z+z.w;
    const dx=Math.abs(x.x)*h.x+Math.abs(x.y)*h.y+Math.abs(x.z)*h.z,dy=Math.abs(y.x)*h.x+Math.abs(y.y)*h.y+Math.abs(y.z)*h.z,dz=Math.abs(z.x)*h.x+Math.abs(z.y)*h.y+Math.abs(z.z)*h.z;
    box.expandByPoint(corner.set(X-dx,Y-dy,Z-dz));box.expandByPoint(corner.set(X+dx,Y+dy,Z+dz))}
  // The sphere belongs to the instance. Leave room for wind in the skin shader.
  box.getBoundingSphere(m.boundingSphere||(m.boundingSphere=new T.Sphere()));m.boundingSphere.radius+=.12;m.frustumCulled=true;select(m,u,g,q,play,scale)}};
// ---- pose helpers
const v=()=>V3();const tA=v(),tB=v(),tC=v(),tD=v(),X=v(),Y=v(),Z=v(),m4=new T.Matrix4();
const basis=(q,dir,front)=>{Y.copy(dir).negate();Z.copy(front).addScaledVector(Y,-front.dot(Y));if(Z.lengthSq()<1e-6)Z.set(.01,.02,1);Z.normalize();X.crossVectors(Y,Z);m4.makeBasis(X,Y,Z);q.setFromRotationMatrix(m4)};
const eul=(q,p,y,r)=>q.setFromEuler(E.set(p,y,r,'YXZ'));
const ZERO=[0,0,0];
G.POSE0={h:ZERO,hr:ZERO,c:ZERO,hd:ZERO,w:[-.2,-.34,.2],d:[.25,.9,.32],ro:0,lh:0,fw:0};
const lerpA=(a,b,t,o)=>{for(let i=0;i<a.length;i++)o[i]=a[i]+(b[i]-a[i])*t;return o};
// what can touch the floor in a roll: hips, chest, head, shoulders, knees, ankles
const GR=[0,1,2,3,6,10,13,11,14],GRr=[.15,.19,.1,.1,.1,.07,.07,.05,.05];
class Rig{
  constructor(mesh,dim,scale=1){this.mesh=mesh;this.own=mesh.userData;this.d=Object.assign({},DIM,dim);this.s=scale;this.pos=Array.from({length:NB},v);this.q=Array.from({length:NB},Q);const d=this.d;
    const hy=d.hip,cy=hy+d.wst;this.bind=[[0,hy,0],[0,cy,0],[0,cy+d.nk-.06,0],[d.shw,cy+d.sh-.18,0],[d.shw,cy+d.sh-.18-d.ul,0],[d.shw,cy+d.sh-.18-d.ul-d.fl,0],[-d.shw,cy+d.sh-.18,0],[-d.shw,cy+d.sh-.18-d.ul,0],[-d.shw,cy+d.sh-.18-d.ul-d.fl,0],[d.hw,hy-.03,0],[d.hw,hy-.03-d.tl,0],[d.hw,d.ank,0],[-d.hw,hy-.03,0],[-d.hw,hy-.03-d.tl,0],[-d.hw,d.ank,0],[0,0,0],[0,cy+.2,0],[0,cy+.2,0]];
    if(d.quad){const z0=-d.len/2,z1=d.len/2;this.bind=[[0,hy,z0],[0,hy,z1],[0,hy+d.nk,z1+.18],[d.shw,hy-.02,z1],[d.shw,hy-.02-d.ul,z1],[d.shw,d.ank,z1],[-d.shw,hy-.02,z1],[-d.shw,hy-.02-d.ul,z1],[-d.shw,d.ank,z1],[d.hw,hy-.02,z0],[d.hw,hy-.02-d.tl,z0],[d.hw,d.ank,z0],[-d.hw,hy-.02,z0],[-d.hw,hy-.02-d.tl,z0],[-d.hw,d.ank,z0],[0,0,0],[0,hy+d.nk,z1+.3],[0,hy,z0-.2]]}
    if(mesh.geometry&&mesh.geometry.hum)G.rigHuman(this);this.sc=Array.from({length:NB},()=>[1,1,1]);this.feet=[{x:0,y:0,z:0,t:1,sx:0,sy:0,sz:0,ex:0,ey:0,ez:0,on:0},{x:0,y:0,z:0,t:1,sx:0,sy:0,sz:0,ex:0,ey:0,ez:0,on:0}];this.ph=0;this.cur=JSON.parse(JSON.stringify(G.POSE0));this.tipW=v();this.midW=v();this.reach=2;this.step=null;this.gait=0;this.breath=Math.random()*9}
  // blend current pose toward P with rate k (large = snap)
  setPose(P,dt,k=18){const a=1-Math.exp(-k*dt),c=this.cur;/* a finished spin is the same as none: do not unwind it */if(Math.abs(c.hr[1])>PI&&Math.abs(P.hr?P.hr[1]:0)<1.7)c.hr=[c.hr[0],c.hr[1]-TAU*Math.round(c.hr[1]/TAU),c.hr[2]];for(const n of['h','hr','c','hd','w'])lerpA(c[n],P[n]||G.POSE0[n],a,c[n]);const d=P.d||G.POSE0.d;tA.set(...c.d).normalize();tB.set(...d).normalize();if(tA.dot(tB)<-.9){tA.x+=.3;tA.z+=.2}tA.lerp(tB,a).normalize();c.d[0]=tA.x;c.d[1]=tA.y;c.d[2]=tA.z;c.ro=lerp(c.ro,P.ro||0,a);c.sz=lerp(c.sz||0,P.sz||0,a);c.kk=lerp(c.kk||0,P.kk||0,a);const lh=P.lh||0;c.lhw=lerp(c.lhw||0,lh?1:0,a);if(lh){c.lh=c.lh||[...lh];lerpA(c.lh,lh,a,c.lh)}c.fw=lerp(c.fw,P.fw||0,a)}
  // wx,wy,wz: world root; yaw; vel: local forward/side speed
  solve(wx,wy,wz,yaw,vf,vs,dt,o={}){const d=this.d,c=this.cur,s=this.s,pos=this.pos,q=this.q;const sp=hyp(vf,vs);this.bkg=null;this.breath+=dt;const br=Math.sin(this.breath*1.7);
    const run=clamp(sp/(4.2*s));this.gait=damp(this.gait,sp>.35*s&&!o.air?1:0,14,dt);
    const Tt=d.quad?.42:lerp(.95,.62,run)*Math.sqrt(s),duty=lerp(.62,.42,run);this.ph=(this.ph+dt/Tt)%1;const G0=this.gait;
    const bob=(-Math.cos(this.ph*TAU*2)*.028-.02)*run*G0+br*.006*(1-G0);const lean=Math.min(run,1)*G0*(o.lean??.16);
    const hp=pos[0].set(c.h[0]+Math.sin(this.ph*TAU)*.018*G0,d.hip+c.h[1]+bob-.03,c.h[2]);
    eul(q[0],c.hr[0]+lean*.6*Math.sign(vf||1),c.hr[1]+Math.sin(this.ph*TAU)*.13*G0*run,c.hr[2]+Math.cos(this.ph*TAU)*.03*G0);
    // somebody in a saddle: hips where the horse puts them, and the turn of the body all above the belt
    const RD=this.ride,tw=RD?RD.tw:0;if(RD){hp.copy(RD.sad);hp.x+=c.h[0]*.3;hp.y+=.10+c.h[1]*.22+(RD.up||0);hp.z+=c.h[2]*.2;eul(q[0],RD.pit*.6+c.hr[0]*.4,tw*.16+c.hr[1]*.2,c.hr[2]*.3+(RD.rol||0)*.6)}
    if(d.quad){hp.z-=d.len/2;hp.y+=Math.sin(this.ph*TAU)*.05*G0*run;{const J=this.J||ZERO;eul(q[1],c.c[0]+J[0]-Math.sin(this.ph*TAU)*.09*G0*run,c.c[1]+J[1],c.c[2]+J[2])}pos[1].set(0,Math.sin(this.ph*TAU+1.1)*.05*G0*run,d.len).applyQuaternion(q[0]).add(hp);eul(q[2],c.hd[0]+c.c[0]*.5,c.hd[1]+c.c[1],c.hd[2]);pos[2].set(0,d.nk,.18).applyQuaternion(q[1]).add(pos[1])}
    else{const J=this.J||ZERO;eul(q[1],J[0]+c.c[0]+lean*.7+Math.cos(this.ph*TAU*2)*.045*G0*run,J[1]+c.c[1]+tw*.84+(RD?c.hr[1]*.8:0)-Math.sin(this.ph*TAU)*.36*G0*run,J[2]+c.c[2]+Math.sin(this.ph*TAU)*.05*G0*run);q[1].premultiply(tQ.copy(q[0]).slerp(ID,.45));/* the weight of a blow: the trunk goes towards what it hits, whichever way the shoulders are turned */const W=this.wl;if(!RD&&W!=null&&(W||this.wd)){hp.y-=this.wd;hp.z+=this.wf;q[0].premultiply(eul(tQ,W*.42,0,0));q[1].premultiply(eul(tQ,W,0,0))}pos[1].set(0,d.wst,0).applyQuaternion(q[0]).add(hp);
      eul(q[2],c.hd[0]-c.c[0]*.5-J[0]*.9,c.hd[1]+tw*.5-J[1]*.8,c.hd[2]-J[2]*.9);q[2].premultiply(tQ.copy(q[1]).slerp(ID,.55));pos[2].set(0,d.nk-.06,d.hdz||0).applyQuaternion(q[1]).add(pos[1])}
    // weapon
    const cy=Math.cos(c.c[1]+c.hr[1]+tw),sy=Math.sin(c.c[1]+c.hr[1]+tw);const wp=pos[15];if(!d.quad){const WL=RD?0:this.wl||0,wy1=(Math.cos(WL)-1)*(d.sh-.18),wz1=Math.sin(WL)*(d.sh-.18);tA.set(c.w[0],c.w[1]+d.sh-.18+.0,c.w[2]);wp.set(tA.x*cy+tA.z*sy,tA.y+br*.008*(1-G0)+Math.sin(this.ph*TAU*2+.6)*lerp(.02,.05,run)*G0,-tA.x*sy+tA.z*cy).add(pos[1]);wp.y+=wy1;wp.z+=wz1;const dx=c.d[0]*cy+c.d[2]*sy,dz=-c.d[0]*sy+c.d[2]*cy;tB.set(dx+Math.sin(this.ph*TAU+.5)*.1*G0*run,c.d[1]+Math.sin(this.ph*TAU*2+1.2)*.11*G0*run,dz).normalize();
      const shp=tC.set(-d.shw,d.sh-.18,0).applyQuaternion(q[1]).add(pos[1]);tA.copy(wp).sub(shp);const R=(d.ul+d.fl)*.985;if(tA.length()>R)wp.copy(shp).addScaledVector(tA.normalize(),R);
      // no blade goes into the floor: the point slides along it instead
      if(this.wi&&this.wi.tip&&o.tum==null&&!o.lie&&!o.dry){const tl=this.wi.tip,lim=.06-(o.up||0)/s;if(wp.y+tB.y*tl<lim){const ny=clamp((lim-wp.y)/tl,-1,1),k=Math.sqrt(1-ny*ny)/(Math.hypot(tB.x,tB.z)||1e-4);tB.set(tB.x*k,ny,tB.z*k)}}
      Y.copy(tB);Z.set(Math.sin(c.ro)*cy,0,Math.cos(c.ro)).addScaledVector(Y,-(Math.sin(c.ro)*cy*Y.x+Math.cos(c.ro)*Y.z));
      if(Z.lengthSq()<.02){
        const up=tD.set(0,1,0).addScaledVector(Y,-Y.y);
        // During recovery take the nearer roll about the shaft when the guide shrinks.
        if(o.scytheReturn&&Z.lengthSq()>1e-6){
          const prev=tA.set(0,0,1).applyQuaternion(q[15]);
          if(prev.dot(up.normalize())>prev.dot(Z.normalize()))Z.copy(up)
        }else Z.copy(up)
      }
      Z.normalize();X.crossVectors(Y,Z);m4.makeBasis(X,Y,Z);q[15].setFromRotationMatrix(m4);
      this.arm(6,-1,wp,Y);
      // Move beside the counter's long shaft. Leave the sweep and wrist in place, and guide the elbow out.
      if(o.lampBrace||this.lampBrace){
        const f=this.lampBrace=damp(this.lampBrace||0,o.lampBrace||0,o.lampBrace!=null?30:100,dt);
        if(f<.0001)this.lampBrace=0;
        // The hips already sink as the counter settles.
        const shift=tD.set(.2,clamp(d.hip-hp.y-.11,-.09,-.02),0).multiplyScalar(f);
        const span=tA.subVectors(pos[6],pos[8]);
        shift.add(span).clampLength(.05,(d.ul+d.fl)*.997).sub(span);
        const pole=tB.subVectors(pos[7],pos[6]).addScaledVector(shift,-1.5);
        for(let i=0;i<3;i++)pos[i].add(shift);
        // Carry the original forearm roll onto the new bend.
        const from=tA.subVectors(pos[8],pos[7]).normalize();
        tQ.copy(q[7]);this.two(6,pos[6].add(shift),pos[8],d.ul,d.fl,pole,-1);
        q[7].setFromUnitVectors(from,tB.subVectors(pos[8],pos[7]).normalize()).multiply(tQ)
      }
      const gr=tD.set(0,this.grip2??-.42,0).applyQuaternion(q[15]).add(wp);if(RD&&!RD.both)gr.copy(RD.rein);else if(c.lhw>.01&&c.lh){tA.set(c.lh[0]*cy+c.lh[2]*sy,c.lh[1]+d.sh-.18,-c.lh[0]*sy+c.lh[2]*cy).add(pos[1]);tA.y+=wy1;tA.z+=wz1;if(d.H&&G0>.01&&!RD){/* the free arm goes against the leg on its side */const g=G0*run*(o.swing??1);tA.z+=(Math.sin(this.ph*TAU)*.24*cy)*g;tA.x+=(Math.sin(this.ph*TAU)*.24*sy)*g;tA.y+=(.05-Math.cos(this.ph*TAU*2)*.03+Math.max(0,Math.sin(this.ph*TAU))*.10)*g}if(this.noGrip)gr.copy(tA);else gr.lerp(tA,c.lhw)}else if(this.shArm){gr.set(d.shw+.07,d.sh-.5,.25).applyQuaternion(q[1]).add(pos[1])}else if(this.noGrip){const sw=Math.sin(this.ph*TAU)*.28*G0*run;gr.set(d.shw+.1,d.sh-.18-(d.ul+d.fl)*.86,.1+sw).applyQuaternion(q[1]).add(pos[1])}
      this.arm(3,1,gr,this.noGrip||c.lhw>.5||RD&&!RD.both?null:tE.set(0,1,0).applyQuaternion(q[15]))}
    // feet
    const cY=Math.cos(yaw),sY=Math.sin(yaw);
    // Only the player needs a hand-off between planted feet and the periodic stride.
    const moving=o.pace&&G0>.5,plant=moving&&(!this.striding||o.reverse&&!this.reversing);
    if(o.pace||this.striding){this.striding=moving;this.reversing=o.reverse}
    for(let i=0;i<2;i++){const f=this.feet[i],sd=i?-1:1;const st=.14+c.fw*.16,fz=(i?1:-1)*(.08+c.fw*.24)+(c.sz||0);const hx=sd*(d.hw+.03+c.fw*.1);
      const lx=f.lx,ly0=f.ly,lz=f.lz,pitch=f.pitch,known=f.wx!=null;
      if(o.pace&&!known)f.shift=1;
      if(plant&&known){f.turn=o.reverse;f.mix=o.reverse&&ly0>d.ank+.03?.45:1;f.ax=f.wx;f.az=f.wz;f.ay=ly0;f.ap=pitch;f.shift=0}
      if(RD){tA.set(sd*.345,-.63,.20).applyQuaternion(tQ.copy(q[0]).slerp(ID,.35)).add(hp);f.lx=tA.x;f.ly=tA.y;f.lz=tA.z;f.pitch=-.15+RD.pit*.5;f.on=0;f.t=1;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.tuck>0){const k=o.tuck,hy=d.hip+c.h[1];f.lx=sd*(d.hw+.03);f.ly=lerp(d.ank+(i?0:.05),hy-.34,k);f.lz=lerp(i?.34:-.3,i?.34:.26,k);f.pitch=.5*k;f.on=0;f.t=1;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.hop!=null){ // push off, both feet clear of the floor, then the front foot brakes
        const u=o.hop,S=o.sd||[0,1],a=smooth(0,.14,u),fl=Math.sin(clamp((u-.13)/.5)*PI),ld=smooth(.5,.72,u),rs=smooth(.78,1,u);
        // The rear foot leads a backstep. Keep the same side through take-off instead of swapping the feet.
        const lead=S[0]*sd>.35?1:S[0]*sd<-.35?0:o.launch!=null&&S[1]<0?1-i:i;
        const push=o.launch!=null?1:a,fr=lead?lerp(lerp(.12,.5,push),.34,ld)*(1-rs*.5):lerp(lerp(-.1,-.62,push),-.26,ld)*(1-rs*.4);
        f.lx=sd*(d.hw+.04)+S[0]*fr*.85;f.lz=S[1]*fr+(1-Math.abs(S[1]))*(i?.1:-.1);
        const lift=o.launch!=null?.045*smooth(0,.075,u)*(1-smooth(.69,.81,u)):0;
        f.ly=d.ank+Math.max(lift,fl*(lead?.17:.3)+(lead?0:.05*a*(1-ld)));f.pitch=(lead?-.35*fl:.95*fl+.4*a*(1-ld))*(S[1]<-.2?-.6:1);f.on=0;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.slide!=null){const k=o.slide,S=o.sd||[0,1],fr=i?lerp(.3,.5,k):lerp(-.36,-.72,k);f.lx=sd*(d.hw+.04)+S[0]*fr*.8;f.lz=S[1]*fr+(1-Math.abs(S[1]))*(i?.12:-.12);f.ly=d.ank+(i?0:.1*k);f.pitch=i?0:.7*k*S[1];f.on=0;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.hang!=null){f.lx=sd*(d.hw+.03);f.ly=d.ank+(i?.03:.09);f.lz=(i?.02:-.1)-o.hang*(i?.9:1.1);f.on=0;f.pitch=.85;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.car){f.lx=damp(f.lx??hx,hx,12,dt);f.lz=damp(f.lz??fz,fz,12,dt);f.ly=damp(f.ly??d.ank,d.ank,12,dt);f.pitch=damp(f.pitch||0,0,12,dt);f.on=f.t=1;f.x=f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.z=f.wz=wz+(-f.lx*sY+f.lz*cY)*s}/* the boards go along under his soles */
      else if(o.air){const k=o.air;f.lx=sd*(d.hw+.02);f.ly=d.ank+.26+(i?.22:0)+k*.0+c.h[1];f.lz=(i?.2:-.28)+(o.kick||0)*Math.sin(G.time*15+i*2.4)*.2;f.on=0;f.pitch=.5}
      else if(G0>.5){const ph=(this.ph+(i?.5:0))%1,S=sp/s*Tt*duty;const ux=sp>.01?vs/sp:0,uz=sp>.01?vf/sp:1;let k,ly=0,pt=0;if(ph<duty){k=.5-ph/duty}else{const u=(ph-duty)/(1-duty);k=-.5+u*u*(3-2*u);ly=Math.sin(u*PI)*lerp(.09,.24,run);pt=Math.sin(u*PI)*.9*run-.35*smooth(.7,1,u)*run}
        f.lx=hx+ux*S*k*1;f.lz=uz*S*k+.02;f.ly=d.ank+ly;f.pitch=pt;f.on=0;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else{const tx=wx+(hx*cY+fz*sY)*s,tz=wz+(-hx*sY+fz*cY)*s;if(!f.on){f.on=1;f.x=f.wx??tx;f.z=f.wz??tz;f.t=1;if(hyp(f.x-tx,f.z-tz)>1.2*s){f.x=tx;f.z=tz}}const dd=hyp(tx-f.x,tz-f.z),ot=this.feet[1-i];if(f.t>=1&&dd>.17*s&&(ot.t>=.6||dd>.7*s)){f.t=0;f.sx=f.x;f.sz=f.z;f.tap=!!o.pace&&dd>.3*s;if(!o.pace&&this.step&&dd>.3*s)this.step(1)}if(f.t<1){f.t=Math.min(1,f.t+dt/(.17*Math.sqrt(s)));if(f.tap&&f.t>=.88){if(o.pace&&this.step)this.step(1);f.tap=false}const u=f.t*f.t*(3-2*f.t);f.x=lerp(f.sx,tx,u);f.z=lerp(f.sz,tz,u)}
        const rx=(f.x-wx)/s,rz=(f.z-wz)/s;f.lx=rx*cY-rz*sY;f.lz=rx*sY+rz*cY;f.ly=d.ank+Math.sin(clamp(f.t)*PI)*.1;f.pitch=0;f.wx=f.x;f.wz=f.z;/* a boot put to something */if(i&&c.kk>.01){f.lz+=c.kk*.52;f.ly+=c.kk*.72;f.pitch=-c.kk*1.2}}
      if(moving&&f.shift<.14){
        // Start from the planted boot. Rejoin the original stride once the step is under way.
        const u=1-f.mix*(1-smooth(0,.14,f.shift+=dt)),gap=hyp(f.wx-f.ax,f.wz-f.az)/s;
        f.wx=lerp(f.ax,f.wx,u);f.wz=lerp(f.az,f.wz,u);
        const rx=(f.wx-wx)/s,rz=(f.wz-wz)/s;f.lx=rx*cY-rz*sY;f.lz=rx*sY+rz*cY;
        f.ly=lerp(f.ay,f.ly,u)+(f.turn?4*u*(1-u)*Math.min(.065,gap*.26):0);f.pitch=lerp(f.ap,f.pitch,u);
      }else if(o.launch!=null&&o.launch<.1&&(o.hop!=null||o.tuck>0)&&known){
        const u=smooth(0,o.hop!=null?.068:.1,o.launch);f.lx=lerp(lx,f.lx,u);f.lz=lerp(lz,f.lz,u);
        f.ly=Math.max(f.ly,lerp(ly0,f.ly,u));f.pitch=lerp(pitch,f.pitch,u);
        f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s;
      }else if(o.pace&&known&&f.on&&ly0>f.ly)f.ly=Math.max(f.ly,ly0-2.4*dt);
      if(this.step&&G0>.5&&!o.air){const ph=(this.ph+(i?.5:0))%1;const dn=ph<duty;if(dn&&!f.dn){if(o.pace)f.beat=run;else this.step(run)}f.dn=dn}
      const b=i?12:9;const hj=pos[b].set(sd*d.hw,d.quad?-.02:-.03,d.hpz||0).applyQuaternion(q[0]).add(hp);if(d.quad){tA.set(sd*d.hw,f.ly,f.lz-d.len/2)}else tA.set(f.lx,f.ly,f.lz);
      // Follow the incline without feeding the visual offset into stride or footfall timing.
      let tilt=0,bank=0,toe=f.pitch;
      if(o.stair||f.rise!=null){
        if(!known||o.car||o.tum!=null||o.air||o.hop!=null||o.lie||o.hang!=null||o.slide!=null){f.rise=null;f.tilt=f.bank=0}
        const g=o.stair;
        if(g&&o.tum==null){
          const k=(g.y1-g.y0)/g.l,a=k*(g.dx*sY+g.dz*cY),side=k*(g.dx*cY-g.dz*sY);
          // Use the same paving offset as world.js and allow for the toe crossing a riser.
          const at=G.yF(g,f.wx,f.wz),w=1-Math.exp(-38*dt),pad=(g.i%9)*.004+(g.drawY||0)+.043;
          const dh=clamp((at-wy+pad)/s,-.07,.41);
          f.rise=lerp(f.rise??(o.backRoll?clamp(dh,0,.20):0),dh,w);
          f.tilt=lerp(f.tilt||0,clamp(a*.73,-.40,.40),w);
          f.bank=lerp(f.bank||0,clamp(side*.55,-.16,.16),w)
        }else if(f.rise!=null){
          const w=Math.exp(-13*dt);f.rise*=w;f.tilt*=w;f.bank*=w;
          if(Math.abs(f.rise)+Math.abs(f.tilt)+Math.abs(f.bank)<.0001)f.rise=null
        }
        if(f.rise!=null){
          tA.y+=f.rise*(1-.41*smooth(0,.2,f.ly-d.ank));tilt=f.tilt;bank=f.bank;
          // On a descent the boot already points downhill. Ease the toe level as the swinging foot drops.
          if(moving&&tilt<-.18&&f.lz>.35){
            const a=smooth(.18,.38,-tilt)*smooth(.35,.50,f.lz)*smooth(.93,.99,G0);
            toe*=1-a*(toe<=0?1:smooth(2.45,3.75,vf/s)*smooth(0.24,0,f.ly-d.ank))
          }
          // Round off the reach limit so the knee doesn't snap as the downhill leg straightens.
          const L=tA.distanceTo(hj),x=L-(d.tl+d.sl)*.997,r=Math.min(.08,Math.abs(tilt)+Math.abs(bank));
          if(Math.abs(x)<r)tA.lerp(hj,(x+r)**2/(4*r*L))
        }
      }
      tB.set(sd*(RD?.95:.12),RD?.25:0,d.quad?-1:1);this.two(b,hj,tA,d.tl,d.sl,tB,1);
      // An extended leg can still be high above the floor when the stride wraps. Ease its toe down first.
      if(moving&&!f.dn&&f.rise==null&&toe<0&&run>0){
        const high=smooth(.15,.20,pos[b+2].y-d.ank);
        toe*=1-high*smooth(0,.35*run,-toe)
      }
      // Descending, fold the leading shin slightly under the knee. The thigh
      // also drives the holstered gun, so keep the knee and its timing intact.
      if(moving&&o.stair&&tilt<-.18&&vf>2.45*s){
        const room=Math.min(Math.abs(wy-o.stair.y0),Math.abs(wy-o.stair.y1))/s;
        const foot=pos[b+2],knee=pos[b+1],down=smooth(.18,.38,-tilt)*smooth(.53,.96,G0)*smooth(2.45,3.75,vf/s)*smooth(.07,.46,room);
        const bend=.17*down*smooth(.08,.35,foot.z-knee.z);
        // Clear the last tread once the trailing boot is swinging. Leave the planted foot and pitch alone.
        const swing=f.dn?0:.14*down*smooth(-.30,-1,f.lz)*smooth(0,.15,f.ly-d.ank);
        if(bend+swing>0){
          eul(tQ,bend+swing,0,0);q[b+1].premultiply(tQ);
          foot.sub(knee).applyQuaternion(tQ).add(knee)
        }
        tilt-=.4*bend+.18*down*smooth(.12,.44,f.lz)*smooth(.25,.01,f.ly-d.ank)
      }
      // During a sharp standing turn, let the soles catch up as the feet change places.
      let lag=0;
      if(known&&!o.car&&!o.air&&f.rise==null&&(f.twist||o.pace&&f.on&&yaw!==this.yaw)){
        const turn=f.on?angDiff(yaw,this.yaw)*(f.t===1?1:smooth(.42,0,f.t)):0;
        lag=clamp(((f.twist||0)+turn-clamp(turn,-4*dt,4*dt))*Math.exp(-13*dt),-.4,.4)
      }
      if(f.twist||lag)f.twist=Math.abs(lag)<.0005?0:lag;
      // The roll solves its knee from the sole on the way down.
      if(lag&&o.tum!=null)lag*=smooth(PI,0,Math.abs(o.tum));
      eul(q[b+2],toe-tilt,sd*.1+lag,bank);
      // A stride starts before the solved boot reaches the floor. Keep the original phase for motion and ripples.
      if(f.beat!=null){
        if(!moving||!f.dn||o.air||o.dry||o.car)f.beat=null;
        else{
          const boot=pos[b+2],g=o.stair;
          let h=(boot.y-d.ank)*s;
          if(g)h+=wy-G.yF(g,wx+(boot.x*cY+boot.z*sY)*s,wz+(-boot.x*sY+boot.z*cY)*s)-(g.i%9)*.004-(g.drawY||0)-.043;
          if(h<=.039+.10*Math.max(0,-tilt)){this.step(f.beat);f.beat=null}
        }
      }
      if(d.quad){const fb=i?6:3;const sj=pos[fb].set(sd*d.shw,-.02,0).applyQuaternion(q[1]).add(pos[1]);let lz,ly;if(o.air){lz=.35+(o.kick||0)*Math.sin(G.time*15+i*2.4+1.4)*.22;ly=d.ank+.25+c.h[1]}else if(G0>.5){const ph=(this.ph+.55+(i?.12:0))%1,S=sp/s*Tt*duty;if(ph<duty){lz=S*(.5-ph/duty);ly=d.ank}else{const u=(ph-duty)/(1-duty);lz=S*(-.5+u);ly=d.ank+Math.sin(u*PI)*.2}}else{lz=0;ly=d.ank}tA.set(sd*d.shw,ly,d.len/2+lz+(c.w[2]||0)*(i?1:.6));tB.set(0,0,1);this.two(fb,sj,tA,d.ul,d.fl,tB,1);eul(q[fb+2],0,0,0)}}
    if(d.quad){pos[16].copy(pos[2]).add(tA.set(0,0,.12).applyQuaternion(q[2]));q[16].copy(q[2]).multiply(eul(tQ,c.w[1]+.34,0,0));pos[17].set(0,0,-.2).applyQuaternion(q[0]).add(hp);eul(q[17],.3+Math.sin(this.breath*3)*.1,Math.sin(this.breath*4)*.3,0);if(this.extra)this.extra(this,dt)}
    else{pos[16].set(0,.2,0).applyQuaternion(q[1]).add(pos[1]);q[16].copy(q[1]);pos[17].copy(pos[16]);q[17].copy(q[1]);if(this.extra)this.extra(this,dt)}
    if(o.tum!=null){this.tumble(o.tum,o.tz||0,0);let lo=9;for(let i=0;i<GR.length;i++){const y=pos[GR[i]].y-GRr[i];if(y<lo)lo=y}const k=o.gr??1;for(let i=0;i<NB;i++)pos[i].y-=lo*k}else if(o.roll){const k=Math.abs(o.roll);this.tumble(1.42*o.roll,0,(pos[0].y-.25)*k,1)}else if(o.lie>0)this.tumble(-1.46*o.lie,.08,(pos[0].y-.17)*o.lie);else if(o.lie<0)this.tumble(-1.44*o.lie,-.06,-(pos[0].y-.19)*o.lie);
    // Once the body is grounded, lift the toe through contact while preserving the knee bend direction.
    if(o.backRoll&&o.tum<-PI){
      for(let b=9;b<=12;b+=3){
        const foot=pos[b+2],g=o.stair,low=foot.y+tE.set(0,-d.ank,.196).applyQuaternion(q[b+2]).y;
        let lift=low<.15?(low<-.15?-low:(.15-low)**2/.60)*smooth(TAU,6.1,-o.tum):0;
        if(g){
          const at=G.yF(g,wx+(foot.x*cY+foot.z*sY)*s,wz+(-foot.x*sY+foot.z*cY)*s);
          lift+=clamp((at-wy+.03)/s,0,.20)*smooth(4.55,6.18,-o.tum)
        }
        if(lift>0){
          tA.copy(foot);tA.y+=lift;
          tB.copy(pos[b+1]).multiplyScalar(2).sub(pos[b]).sub(foot);
          this.two(b,pos[b],tA,d.tl,d.sl,tB,1)
        }
        // The toe can still catch the next tread. Turn only the shin around the knee.
        if(g){
          tE.set(0,-d.ank,.20).applyQuaternion(q[b+2]).add(foot);
          const at=G.yF(g,wx+(tE.x*cY+tE.z*sY)*s,wz+(-tE.x*sY+tE.z*cY)*s);
          const need=(at-wy)/s-tE.y+.045;
          if(need>0){
            // Change in clearance per radian. Dampen near zero and ease out before the shin unfolds uphill.
            const knee=pos[b+1],grade=(g.y1-g.y0)/g.l*(g.dx*sY+g.dz*cY);
            const lever=knee.z-foot.z+grade*(knee.y-foot.y);
            const weight=lerp(smooth(5.75,4.7,-o.tum),o.gr??1,smooth(0,.35,grade));
            eul(tQ,weight*lever*Math.min(.35,need)/(lever*lever+.12),0,0);
            q[b+1].premultiply(tQ);foot.sub(knee).applyQuaternion(tQ).add(knee)
          }
        }
      }
    }
    this.wx=wx;this.wy=wy;this.wz=wz;this.yaw=yaw;this.upload()}
  // turn the whole body about its hips: a roll, or a fall onto the back
  tumble(a,tz,drop,side){const R=tumQ.setFromAxisAngle(side?tumA.set(0,0,1):tumA.set(1,tz*.5,tz).normalize(),a),C=tumC.copy(this.pos[0]);C.y+=drop?0:.08;C.z+=drop?0:.1;for(let i=0;i<NB;i++){const p=this.pos[i];p.sub(C).applyQuaternion(R).add(C);p.y-=drop;this.q[i].premultiply(R)}}
  arm(b,sd,t,bl){if(this.hm)return G.humArm(this,b,sd,t,bl);const d=this.d,sj=this.pos[b].set(sd*d.shw,d.sh-.18,0).applyQuaternion(this.q[1]).add(this.pos[1]);tB.set(sd*.75,-.55,-.7).applyQuaternion(this.q[1]);tA.copy(t);this.two(b,sj,tA,d.ul,d.fl,tB,-1);this.q[b+2].copy(this.q[b+1])}
  two(b,A,Tg,l1,l2,pole,sg){const D=tC.copy(Tg).sub(A);let L=D.length();const mx=(l1+l2)*.997;if(L>mx){D.multiplyScalar(mx/L);L=mx}if(L<.05){D.set(0,-.05,0);L=.05}const u=X2.copy(D).divideScalar(L);const a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a));const p=Y2.copy(pole).addScaledVector(u,-pole.dot(u)).normalize();
    const kx=this.pos[b+1].copy(A).addScaledVector(u,a).addScaledVector(p,h);const e=this.pos[b+2].copy(A).add(D);const fr=Z2.copy(p).multiplyScalar(sg);basis(this.q[b],tE.copy(kx).sub(A).normalize(),fr);basis(this.q[b+1],tE.copy(e).sub(kx).normalize(),fr)}
  upload(){const u=this.own.uB.value,s=this.s,cy=Math.cos(this.yaw),sy=Math.sin(this.yaw);for(let i=0,n=this.pos.length;i<n;i++){const q=this.bq&&this.bq[i]?tQ.copy(this.q[i]).multiply(this.bq[i]):this.q[i],p=this.pos[i],b=this.bind[i],S=this.sc[i];const x=q.x,y=q.y,z=q.z,w=q.w;
      let a00=(1-2*(y*y+z*z))*S[0],a01=2*(x*y-z*w)*S[1],a02=2*(x*z+y*w)*S[2],a10=2*(x*y+z*w)*S[0],a11=(1-2*(x*x+z*z))*S[1],a12=2*(y*z-x*w)*S[2],a20=2*(x*z-y*w)*S[0],a21=2*(y*z+x*w)*S[1],a22=(1-2*(x*x+y*y))*S[2];
      const t0=p.x-(a00*b[0]+a01*b[1]+a02*b[2]),t1=p.y-(a10*b[0]+a11*b[1]+a12*b[2]),t2=p.z-(a20*b[0]+a21*b[1]+a22*b[2]);
      u[i*3].set((a00*cy+a20*sy)*s,(a01*cy+a21*sy)*s,(a02*cy+a22*sy)*s,(t0*cy+t2*sy)*s+this.wx);u[i*3+1].set(a10*s,a11*s,a12*s,t1*s+this.wy);u[i*3+2].set((-a00*sy+a20*cy)*s,(-a01*sy+a21*cy)*s,(-a02*sy+a22*cy)*s,(-t0*sy+t2*cy)*s+this.wz)}}
  // local point on bone (relative to the bone pivot) to world
  world(b,x,y,z,out){out.set(x,y,z).applyQuaternion(this.q[b]).add(this.pos[b]).multiplyScalar(this.s);const cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),X0=out.x,Z0=out.z;out.x=X0*cy+Z0*sy+this.wx;out.y+=this.wy;out.z=-X0*sy+Z0*cy+this.wz;return out}
}
const tumQ=Q(),tumA=v(),tumC=v(),tQ=Q(),ID=Q(),X2=v(),Y2=v(),Z2=v(),tE=v();
G.Rig=Rig;
// ---- verlet cape
const HD=v(),extent=new T.Sphere(),refined=new Set();
// Preserve the first sort center for overlapping panels.
function grow(b){box.getBoundingSphere(extent);b.radius=extent.radius+b.center.distanceTo(extent.center)}
class Cape{constructor(rig,{w=.62,h=1.15,c=RED,c2,cols=7,rows=9,flare=1.7,b=1,top=[0,.34,-.13],arc=.55,rag=.35,mat=7,sway=1,back=1,edge=.72,hang=1,ax=0,bz=[.13,.13],off=.018,p2}={}){this.p2=p2;/* a second row held too: [height, depth] */this.ax=ax;this.off=off;this.lb=bz;this.r=rig;this.C=cols;this.R=rows;this.w=w;this.h=h;this.fl=flare;this.b=b;this.top=top;this.arc=arc;this.sw=sway;this.bk=back;this.hg=hang;const n=cols*rows;this.p=new Float32Array(n*3);this.o=new Float32Array(n*3);this.init=false;const g=this.g=new T.BufferGeometry();this.pa=new T.BufferAttribute(this.p,3);this.pa.setUsage(T.DynamicDrawUsage);g.setAttribute('position',this.pa);this.na=new T.BufferAttribute(new Float32Array(n*4),4);g.setAttribute('aN',this.na);
    const col=new Uint8Array(n*4),l=new Uint8Array(n*4),A=hex(c),B2=hex(c2??c);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=(j*cols+i)*4,t=j/(rows-1);const e=(j===rows-1||i===0||i===cols-1)?edge:1;for(let q=0;q<3;q++)col[k+q]=lerp(A[q],B2[q],t)*255*e;col[k+3]=mat*16+4}const tt=new Float32Array(n*3);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)tt.set([i/(cols-1)*Math.max(.25,w*1.6)+top[0]*3+7*w,j/(rows-1),rag],(j*cols+i)*3);g.setAttribute('aT',new T.BufferAttribute(tt,3));g.setAttribute('aC',new T.BufferAttribute(col,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));const ix=[];for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const a=j*cols+i;ix.push(a,a+cols,a+1,a+1,a+cols,a+cols+1)}g.setIndex(ix);
    this.mesh=new T.Mesh(g,G.capeMat||(G.capeMat=G.wornMat()));this.mesh.castShadow=this.mesh.receiveShadow=true;/* all that hangs on one body swings together */this.t=rig.ct??(rig.ct=Math.random()*9);this.V=v()}
  step(dt){const{C,R,p,o,r}=this,s=r.s;const V=this.V,J0=this.p2?2:1;this.t+=dt;const pin=i=>{const u=i/(C-1)-.5;if(this.ax)r.world(this.b,this.top[0],this.top[1]-u*this.w,this.top[2],V);else r.world(this.b,this.top[0]+u*this.w,this.top[1]-Math.abs(u)*.07,this.top[2]+Math.abs(u)*Math.abs(u)*this.arc,V)};
    if(!this.init||hyp(p[0]-r.wx,p[2]-r.wz)>6*s){this.init=true;this.bx=r.wx;this.bz=r.wz;this.vx=this.vz=0;for(let j=0;j<R;j++)for(let i=0;i<C;i++){pin(i);const k=(j*C+i)*3,q=j/(R-1)*.16*s;p[k]=o[k]=V.x-Math.sin(r.yaw)*q;p[k+1]=o[k+1]=V.y-j/(R-1)*this.h*s;p[k+2]=o[k+2]=V.z-Math.cos(r.yaw)*q}}
    const n=Math.min(3,Math.max(1,Math.round(dt/.012))),h=dt/n,dr=Math.pow(.965,h*60),wv=this.hg<1?1.6:1,wx=Math.sin(this.t*1.3)*1.2*wv,wz=Math.cos(this.t*.9)*1.1*wv;const vL=this.h*s/(R-1);const bvx=clamp((r.wx-(this.bx??r.wx))/Math.max(dt,.004),-14,14),bvz=clamp((r.wz-(this.bz??r.wz))/Math.max(dt,.004),-14,14);this.bx=r.wx;this.bz=r.wz;const kv=1-Math.exp(-dt*9);if(hyp(bvx,bvz)<hyp(this.vx||0,this.vz||0)*.6)for(let q=C*3;q<o.length;q++)o[q]=lerp(o[q],p[q],.3);this.vx=(this.vx||0)+(bvx-(this.vx||0))*kv;this.vz=(this.vz||0)+(bvz-(this.vz||0))*kv;if(hyp(this.vx,this.vz)<.3)this.vx=this.vz=0;/* or the brake above never lets go and the cloth sinks like in syrup */const bsp=Math.min(1,hyp(this.vx,this.vz)/5),ax=-this.vx*1.5,az=-this.vz*1.5,fl=1+bsp*3.4;
    let low=-Infinity;for(let it=0;it<n;it++){for(let j=J0;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3;const x=p[k],y=p[k+1],z=p[k+2];const w=Math.sin(this.t*4+i*.8+j*.6)*1.4;p[k]+=(x-o[k])*dr+(wx+w*.5*fl+ax)*h*h;p[k+1]+=(y-o[k+1])*dr-(13*this.hg-bsp*(this.hg<1?5.2:2.5)+(y>p[i*3+1]?24:0))*h*h+w*bsp*1.6*h*h;p[k+2]+=(z-o[k+2])*dr+(wz+w*fl+az)*h*h;o[k]=x;o[k+1]=y;o[k+2]=z}
      if(!it)for(let i=0;i<C;i++){pin(i);const k=i*3;p[k]=V.x;p[k+1]=V.y;p[k+2]=V.z}
      if(this.p2)for(let i=0;i<C;i++){const u=i/(C-1)-.5,k=(C+i)*3;r.world(this.b,this.top[0]+u*this.w*lerp(1,this.fl,1/(R-1)),this.p2[0]-Math.abs(u)*.07,this.p2[1]+u*u*this.arc,V);p[k]=o[k]=V.x;p[k+1]=o[k+1]=V.y;p[k+2]=o[k+2]=V.z}
      if(this.hat)r.world(2,0,.12,0,HD);r.world(0,0,0,0,V);const bx=V.x,bz=V.z,bk=this.bk&&r.hm&&G.backMap(r,V),rad=.23*s,cx=Math.cos(r.yaw),sx=Math.sin(r.yaw);
      // A weighted back sample cannot be below the grid minimum.
      if(!it&&bk instanceof Float32Array&&bk.H>0&&s>0){let z=9;for(let j=0;j<bk.length;j++)if(bk[j]<z)z=bk[j];low=(z-this.off-1e-6)*s}
      for(let q=0;q<3;q++){for(let j=J0;j<R;j++){const span=this.w*s/(C-1)*lerp(1,this.fl,j/(R-1));for(let i=0;i<C;i++){const k=(j*C+i)*3;this.con(k,k-C*3,vL,j===J0);if(i)this.con(k,k-3,span,false)}}
        for(let j=J0;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3;let dx=p[k]-bx,dz=p[k+2]-bz;if(j<4&&this.hat){const hx=p[k]-HD.x,hz=p[k+2]-HD.z,hy=p[k+1]-HD.y,hl=Math.sqrt(hx*hx+hz*hz);if(hy>-.12*s&&hl<this.hat*s){p[k+1]=HD.y-.12*s;o[k+1]=p[k+1]}}const fd=dx*sx+dz*cx;let lim=-(this.lb[0]+(this.lb[1]+.2*bsp)*Math.min(1,j/R*1.5))*s;if(bk&&fd>low){const g=G.backAt(bk,(dx*cx-dz*sx)/s,(p[k+1]-r.wy)/s);if(g<9)lim=Math.min(lim,(g-this.off)*s)}if(fd>lim&&this.bk){const a=sx*(fd-lim)*.85,b=cx*(fd-lim)*.85;p[k]-=a;p[k+2]-=b;o[k]-=a*.9;o[k+2]-=b*.9}if(r.ride){const lx=(dx*cx-dz*sx)/s,lz=fd/s,g=r.ride.back(lx,lz);if(g!=null){const Y0=r.wy+g*s;if(p[k+1]<Y0){p[k+1]=Y0;o[k+1]=lerp(o[k+1],Y0,.6)}}}if(p[k+1]<r.wy+.05)p[k+1]=r.wy+.05}}
      // no row may drift further from the one above than the cloth allows, whatever the speed
      for(let j=J0;j<R;j++)for(let i=0;i<C;i++){const a=(j*C+i)*3,b=((j-1)*C+i)*3,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz),m=vL*1.12;if(l>m){const q=m/l;p[a]=p[b]+dx*q;p[a+1]=p[b+1]+dy*q;p[a+2]=p[b+2]+dz*q}}}
    const N=this.na.array,live=this.g.boundingSphere;if(live)box.makeEmpty();for(let j=0;j<R;j++)for(let i=0;i<C;i++){const a=(j*C+Math.min(C-1,i+1))*3,b=(j*C+Math.max(0,i-1))*3,c=(Math.min(R-1,j+1)*C+i)*3,d=(Math.max(0,j-1)*C+i)*3;const ux=p[a]-p[b],uy=p[a+1]-p[b+1],uz=p[a+2]-p[b+2],vx=p[c]-p[d],vy=p[c+1]-p[d+1],vz=p[c+2]-p[d+2];let nx=vy*uz-vz*uy,ny=vz*ux-vx*uz,nz=vx*uy-vy*ux;const l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1,k=(j*C+i)*4;N[k]=-nx/l;N[k+1]=-ny/l;N[k+2]=-nz/l;N[k+3]=.85;if(live)box.expandByPoint(corner.fromArray(p,(j*C+i)*3))}
    if(live)grow(live);
    if(this.mesh.frustumCulled&&this.mesh.geometry&&this.mesh.geometry!==this.g)refined.add(this.mesh.geometry);
    this.pa.needsUpdate=this.na.needsUpdate=true}
  con(a,b,L,pin){const p=this.p,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-5,k=(l-L)/l;if(pin){p[a]-=dx*k;p[a+1]-=dy*k;p[a+2]-=dz*k}else{const h=k*.5;p[a]-=dx*h;p[a+1]-=dy*h;p[a+2]-=dz*h;p[b]+=dx*h;p[b+1]+=dy*h;p[b+2]+=dz*h}}
}
const RED=0xb3271f;G.Cape=Cape;
// ---- weapon trail ribbon
const TN=64,TS=360;class Trail{constructor(){const g=this.g=new T.BufferGeometry();this.p=new Float32Array(TN*6);this.a=new Float32Array(TN*4);for(let i=0;i<TN;i++){this.a[i*4]=i/(TN-1);this.a[i*4+2]=i/(TN-1);this.a[i*4+3]=1}g.setAttribute('position',this.pa=new T.BufferAttribute(this.p,3));this.pa.setUsage(T.DynamicDrawUsage);g.setAttribute('uv',new T.BufferAttribute(this.a,2));const ix=[];for(let i=0;i<TN-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(ix);
    this.m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor/* no contour round the stroke */,uniforms:{c:{value:V3(1,1,1)},k:{value:0},reach:{value:1},s:{value:0},uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',// a stroke of the brush: loaded at the head, running dry in streaks towards the tail
fragmentShader:`varying vec2 v;
uniform vec3 c;
uniform float k,s,reach;
uniform sampler2D uN;
void main(){
  float x=v.x+.80*(1.-k),y=v.y;
  if(x>.96||y<.24)discard;
  float end=smoothstep(0.,min(.16,reach*.50),reach-v.x);
  float load=(1.-smoothstep(.08,.89,x))*end;
  float grain=texture2D(uN,vec2(s+v.x*.07,y*.48+s*3.)).r;
  float dry=texture2D(uN,vec2(v.x*.14-s,y*.91)).r;
  float f=.38*grain+.62*dry;
  float t=.5+(y-.655+.091*(grain-.5))/(.56-.28*x)*(1.7-.7*end);
  float wash=smoothstep(-.11,.12,t)*(1.-smoothstep(.8,1.,t));
  float split=smoothstep(.36,.55,f-.24*x);
  float vein=smoothstep(.30,.52,t)*(1.-smoothstep(.62,.77,t));
  float hair=smoothstep(-.19,-.14,t)*(1.-smoothstep(-.10,-.04,t));
  float a=k*load*(wash*(.29+.58*split)+hair*split*.86);
  a*=smoothstep(.13,1.15,1./gl_FragCoord.w);
  if(a<.004)discard;
  float hot=1.-smoothstep(.01,.32,x);
  gl_FragColor=vec4(c*a*(.22+.44*f+vein*(.27+.74*hot)+.31*hair),a*(.78-.20*vein));
}
`}));this.m.frustumCulled=false;this.m.visible=false;this.on=false;this.k=0}
  add(a,b,cx,cz,dt=1/60){
    const p=this.p,u=this.m.material.uniforms,c=u.c.value;
    if(!this.on||this.k<1){
      if(!this.on)u.s.value=Math.random();
      this.red=c.x;this.green=c.y;this.blue=c.z;
      this.on=true;this.soft=1;this.wait=1;this.count=this.prev=0
    }else{
      // Row zero always touches the weapon. Rows behind it are samples at fixed times.
      const span=dt*TS,units=this.wait+span,n=Math.max(0,Math.ceil(units-1e-6)-1);
      this.wait=units-n;
      const l=this.l||(this.l=new Float32Array(6));
      let start=p,xx=this.cx,zz=this.cz,steps=n,time=span;
      if(this.prev&&n&&this.prev+n<=TS/30){
        // An abrupt reversal over 120 degrees can leave a spike. Limit the
        // correction to 1/30 s at any frame rate.
        // Refit just that bend once both neighbours are known. Never move the head.
        const x=p[0]-l[0]-xx+this.x0,y=p[1]-l[1],z=p[2]-l[2]-zz+this.z0;
        const X=a.x-p[0]-cx+xx,Y=a.y-p[1],Z=a.z-p[2]-cz+zz,D=x*X+y*Y+z*Z;
        if(D<-.11&&D*D>.25*(x*x+y*y+z*z)*(X*X+Y*Y+Z*Z)){
          start=l;xx=this.x0;zz=this.z0;steps+=this.prev;time+=this.span
        }
      }
      if(n)p.copyWithin((n+1)*6,6,(TN-n)*6);
      for(let q=0;q<2;q++){
        const o=q*3,v=q?b:a,x0=start[o]-xx,y0=start[o+1],z0=start[o+2]-zz,x1=v.x-cx,z1=v.z-cz;
        const r0=hyp(x0,z0),r1=hyp(x1,z1),a0=Math.atan2(x0,z0),da=angDiff(a0,Math.atan2(x1,z1));
        // A vertical cut crosses the centre. Going round it draws a loop.
        const line=Math.abs(da)>2.38||Math.min(r0,r1)<.16;
        for(let i=1;i<=steps;i++){
          const f=1-(i-1+this.wait)/time,k=i*6+o,A=a0+da*f,r=lerp(r0,r1,f);
          p[k]=lerp(xx,cx,f)+(line?lerp(x0,x1,f):Math.sin(A)*r);
          p[k+1]=lerp(y0,v.y,f);
          p[k+2]=lerp(zz,cz,f)+(line?lerp(z0,z1,f):Math.cos(A)*r)
        }
      }
      if(start===p){
        for(let i=0;i<6;i++)l[i]=p[i];
        this.x0=this.cx;this.z0=this.cz
      }
      this.prev=steps;this.span=time;
      this.count=Math.min(TN-1,this.count+n)
    }
    p[0]=a.x;p[1]=a.y;p[2]=a.z;p[3]=b.x;p[4]=b.y;p[5]=b.z;
    if(!this.count)for(let i=6;i<p.length;i++)p[i]=p[i-6];
    this.cx=cx;this.cz=cz;this.k=1;this.pa.needsUpdate=true;
    this.g.setDrawRange(0,this.count*6);u.reach.value=this.count/(TN-1);
    this.soft=dt<=.001?.82:Math.min(1,this.soft+dt*6)
  }
  tick(dt,act,a,b,cx,cz){
    if(!this.on&&!act){this.m.visible=false;return}
    const u=this.m.material.uniforms,c=u.c.value;
    if(this.on){
      const x=cx-this.cx,z=cz-this.cz,limit=.86+26*dt;
      if(!this.m.visible||dt>.08||G.time-this.last>.10||x*x+z*z>limit*limit||
        (act&&Math.abs(a.y+b.y-this.p[1]-this.p[4])>5.5+20*dt)||
        this.red!==c.x||this.green!==c.y||this.blue!==c.z)this.on=false
    }
    this.last=G.time;
    if(act)this.add(a,b,cx,cz,dt);
    else if(this.on){
      this.cx=cx;this.cz=cz;
      this.k=Math.max(0,this.k-dt*5);if(!this.k)this.on=false
    }
    this.m.visible=this.on;u.k.value=this.on?this.k*this.soft:0
  }
}
G.Trail=Trail;
}
}
