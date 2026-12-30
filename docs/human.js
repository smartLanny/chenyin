// People: real bodies under the clothes. The shapes come from body.js; here they are dressed, painted and hung on the rig.
// Two spaces are used. "Rest" is how the body was modelled, arms held off the sides. "Standing" is arms down, the space all the
// old gear is built in. Skin.mesh() carries standing pieces over to rest, so both can be mixed freely.
'use strict';
{
const T=THREE,B=G.B,M=G.MAT,Q=T.Quaternion;
const LIMB=[3,4,5,9,10,11],PAIR={3:6,4:7,5:8,9:12,10:13,11:14};
let D=null;
const data=()=>{if(D)return D;const J=G.BODY,s=atob(J.b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);J.b64=null;const b=u.buffer;D={J,b,n:J.n,ix:new Uint16Array(b,J.ix,(J.t.shell[0]+J.t.shell[1])),bw:new Uint8Array(b,J.bw,J.n*3),mk:new Uint8Array(b,J.mk,J.n*4),P:{}};return D};
// one body at a given height: both halves, in rest and in standing space
const person=(id,H)=>{const d=data(),key=id+H;if(d.P[key])return d.P[key];const J=d.J,p=J.p[id],n=d.n,q=H*1.02/32767,o={id,H,n,d:{},L:{}};
  const v=new Int16Array(d.b,p.v,n*3),N=new Int8Array(d.b,p.N,n*3);const V=o.v=new Float32Array(n*6),W=o.N=new Float32Array(n*6);for(let i=0;i<n*3;i++){V[i]=v[i]*q;W[i]=N[i]/127}
  const h0=J.hv[0],hn=J.hv[1]-h0;o.hand={};for(const k of['g','r']){const a=new Int16Array(d.b,p[k],hn*3),c=new Int8Array(d.b,p[k+'N'],hn*3);o.hand[k]={v:Float32Array.from(a,x=>x*q),N:Float32Array.from(c,x=>x/127)}}
  for(let i=0;i<n;i++)for(let k=0;k<3;k++){const s=k?1:-1;V[(n+i)*3+k]=V[i*3+k]*s;W[(n+i)*3+k]=W[i*3+k]*s}
  // joints: rest place and turn, standing place
  const S=p.d,D0=o.dim={hip:S.hipy*H+.03,wst:0,sh:0,shw:S.shw*H,shz:S.shz*H,nk:0,hdz:S.hdz*H,ul:S.ul*H,fl:S.fl*H,tl:S.tl*H,sl:S.sl*H,hw:S.hw*H,hpz:p.b[9][2]*H,ank:S.ank*H};D0.wst=.636*H-D0.hip;D0.sh=(S.shy-.636)*H+.18;D0.nk=(S.hdy-.636)*H+.06;
  o.fist=S.fist.map(x=>x*H);o.eye=S.eye.map(x=>x*H);o.er=S.er*H;
  const b=o.b=Array.from({length:15},()=>[0,0,0]),c=o.c=Array.from({length:15},()=>[0,0,0]),bq=o.bq=Array.from({length:15},()=>new Q());b[0]=c[0]=[0,D0.hip,0];b[1]=c[1]=[0,.636*H,0];b[2]=c[2]=[0,S.hdy*H,S.hdz*H];
  for(const i of LIMB){const r=p.b[i].map(x=>x*H),t=p.q[i],j=PAIR[i];b[i]=r;b[j]=[-r[0],r[1],r[2]];bq[i].set(...t);bq[j].set(t[0],-t[1],-t[2],t[3])}
  for(const s of[0,3]){c[3+s]=b[3+s];c[4+s]=[b[3+s][0],b[3+s][1]-D0.ul,b[3+s][2]];c[5+s]=[b[3+s][0],c[4+s][1]-D0.fl,b[3+s][2]];c[9+s]=b[9+s];c[10+s]=[b[9+s][0],b[9+s][1]-D0.tl,b[9+s][2]];c[11+s]=[b[9+s][0],c[10+s][1]-D0.sl,b[9+s][2]]}
  o.iq=bq.map(x=>x.clone().conjugate());
  // every point again in standing space
  const C=o.sv=new Float32Array(n*6),CN=o.sN=new Float32Array(n*6),A=V3(),E=V3();for(let i=0;i<n*2;i++){const k=i%n,R=i>=n?3:0,m=x=>x>2?x+R:x,b0=m(d.bw[k*3]),b1=m(d.bw[k*3+1]),w=d.bw[k*3+2]/255;let nx=0,ny=0,nz=0;for(const[j,f]of[[b0,1-w],[b1,w]])if(f>0){A.set(V[i*3]-b[j][0],V[i*3+1]-b[j][1],V[i*3+2]-b[j][2]).applyQuaternion(o.iq[j]);C[i*3]+=(A.x+c[j][0])*f;C[i*3+1]+=(A.y+c[j][1])*f;C[i*3+2]+=(A.z+c[j][2])*f;E.set(W[i*3],W[i*3+1],W[i*3+2]).applyQuaternion(o.iq[j]);nx+=E.x*f;ny+=E.y*f;nz+=E.z*f}const l=hyp(nx,ny,nz)||1;CN[i*3]=nx/l;CN[i*3+1]=ny/l;CN[i*3+2]=nz/l}
  marks(o,d);return d.P[key]=o};
// where things are on the head and trunk
const marks=(o,d)=>{const L=o.L,V=o.v,[a,e]=d.J.vr.head,H=o.H,mk=d.mk;let nose=[0,0,-9],top=[0,-9,0],lx=0,ly=0,lz=-9,lw=0,ear=[0,0,0];const mid=[];
  for(let i=a;i<e;i++){const x=V[i*3],y=V[i*3+1],z=V[i*3+2];if(y>top[1])top=[0,y,z];if(x<.0005*H)mid.push([y,z]);if(x<.002*H&&z>nose[2]&&y>.88*H)nose=[0,y,z];if(x>ear[0]&&y>.88*H)ear=[x,y,z];const w=mk[i*4+1]/255;if(w>.3){ly+=y*w;lw+=w;lz=Math.max(lz,z);lx=Math.max(lx,w>.45?x:0)}}
  L.top=top;L.nose=nose;L.lip=[lx,ly/lw,lz];let ch=[0,0,-9];for(const[y,z]of mid)if(y<L.lip[1]-.011*H&&y>L.lip[1]-.035*H&&z>ch[2])ch=[0,y,z];L.chin=ch;let me=9;for(const[y,z]of mid)if(z>ch[2]-.02*H&&y<me&&y>ch[1]-.03*H)me=y;L.menton=me;L.ear=[ear[0],o.eye[1]-.006*H,0];
  let n=0;for(let i=a;i<e;i++)if(V[i*3]>ear[0]*.93&&Math.abs(V[i*3+1]-L.ear[1])<.02*H){L.ear[2]+=V[i*3+2];n++}L.ear[2]/=n||1;L.eye=o.eye;L.brow=[];
  // the ridge the brows sit on, from the inner end to the outer
  for(let k=0;k<9;k++){const x0=(.0062+k/8*.0285)*H;let s=0,y=0;for(let i=a;i<e;i++){const w=mk[i*4+2]/255;if(w>.35){const g=w*w*w*Math.exp(-(((V[i*3]-x0)/(.0035*H))**2));s+=g;y+=g*V[i*3+1]}}L.brow.push([x0,s>1e-6?y/s:L.brow.length?L.brow[k-1][1]:o.eye[1]+.012*H])}
  let hw=0;for(let i=a;i<e;i++)if(V[i*3+1]>o.eye[1]+.015*H)hw=Math.max(hw,V[i*3]);L.skull=hw;let bk=9;for(const[y,z]of mid)bk=Math.min(bk,y>.92*H?z:9);L.back=bk;L.nape=[0,L.lip[1],0];let nz=9;for(const[y,z]of mid)if(Math.abs(y-L.lip[1])<.008*H)nz=Math.min(nz,z);L.nape[2]=nz};
// the numbers the rig wants, for the table of fighters
G.bodyDim=(id,H,o)=>Object.assign({},person(id,H).dim,{H,body:id},o);
const nz=v=>{const l=hyp(...v)||1;return v.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const col=c=>typeof c==='number'?hex(c):c;
class Human{
  constructor(s,id,H){this.s=s;this.d=data();this.o=person(id||s.d.body,H||s.d.H);this.L=this.o.L;this.H=this.o.H;/* the head has its own measure: 1 where the head of an average person of this height would be */this.U=this.H*(this.L.eye[1]-this.L.menton)/(.0718*this.H);s.hum=this;s.raw=s.raw||[];/* points of the back of the clothes, for hanging cloth to rest on */this.bk=[]}
  // pieces of the surface, cut along keep(p)=0. p carries: x y z standing, nx ny nz, rest place r, limb (bone), m the paint masks
  // o: part, sides, keep, off, c, mat, ao, smooth (new normals), jag
  cut(part,o={}){const s=this.s,d=this.d,J=d.J,P=this.o,b=s.k.single,n=d.n,[t0,tn]=J.t[part],keep=o.keep,mat=o.mat??(part==='shell'?M.cloth:M.skin),sides=o.sides||[1,-1],map=new Map(),start=b.n,ib=b.ix.length;
    const pose=part==='hand'?P.hand[o.pose||'g']:null,h0=J.hv[0];
    const get=(i,sd)=>{if(P.v[i*3]<1e-5)sd=1;/* the middle line belongs to both sides */const k=sd>0?i:i+n;let v=map.get(k);if(v)return v;const j=k*3,ho=pose&&i>=h0&&i<J.hv[1];let r,rn,st,sn;if(ho){const q=(i-h0)*3;r=[pose.v[q]*sd,pose.v[q+1],pose.v[q+2]];rn=[pose.N[q]*sd,pose.N[q+1],pose.N[q+2]]}else{r=[P.v[j],P.v[j+1],P.v[j+2]];rn=[P.N[j],P.N[j+1],P.N[j+2]]}
      const R=sd<0?3:0,m=x=>x>2?x+R:x;const b0=m(d.bw[i*3]),b1=m(d.bw[i*3+1]),w=d.bw[i*3+2]/255;v={i,sd,r,rn,x:P.sv[j],y:P.sv[j+1],z:P.sv[j+2],nx:P.sN[j],ny:P.sN[j+1],nz:P.sN[j+2],bn:w>.5?b1:b0,w:[[b0,1-w],[b1,w]],ao:d.mk[i*4]/255,lip:d.mk[i*4+1]/255,brow:d.mk[i*4+2]/255,lid:d.mk[i*4+3]/255,id:-1};meas(v);v.k=keep?keep(v):1;map.set(k,v);return v};
    let un=0;const mix=(a,c,pre='')=>{const ua=a.un??(a.un=++un),uc=c.un??(c.un=++un),key=pre+(ua<uc?ua+'_'+uc:uc+'_'+ua);let v=map.get(key);if(v)return v;const t=a.k/(a.k-c.k),L=(x,y)=>x+(y-x)*t;v={i:-1,sd:a.sd,r:a.r.map((x,q)=>L(x,c.r[q])),rn:a.rn.map((x,q)=>L(x,c.rn[q])),k:0,edge:1,id:-1,bn:t<.5?a.bn:c.bn};for(const f of['x','y','z','nx','ny','nz','ao','lip','brow','lid'])v[f]=L(a[f],c[f]);const g={};for(const[p,q]of[[a,1-t],[c,t]])for(const[bb,ww]of p.w)g[bb]=(g[bb]||0)+ww*q;const e=Object.entries(g).sort((p,q)=>q[1]-p[1]).slice(0,2).map(([x,y])=>[+x,y]);if(e.length<2)e.push([e[0][0],0]);const S=e[0][1]+e[1][1];e[0][1]/=S;e[1][1]/=S;v.w=e;meas(v);map.set(key,v);return v};
    const uv=o.uv,put=v=>{if(v.id>=0)return v.id;const of=typeof o.off==='function'?o.off(v):o.off||0,g=o.move?o.move(v):null;const x=v.r[0]+v.rn[0]*of,y=v.r[1]+v.rn[1]*of,z=v.r[2]+v.rn[2]*of;const c=col(typeof o.c==='function'?o.c(v):o.c??0x888888);let ao=o.ao==null?(part==='shell'?1:.35+.65*v.ao):typeof o.ao==='function'?o.ao(v):o.ao;const l=hyp(...v.rn)||1;v.id=b.v(x+(g?g[0]:0),y+(g?g[1]:0),z+(g?g[2]:0),v.rn[0]/l,v.rn[1]/l,v.rn[2]/l,c[0],c[1],c[2],typeof mat==='function'?mat(v):mat,0);b.nr[v.id*4+3]=clamp(ao)*127;if(uv){const q=uv(v);for(let k=0;k<3;k++)b.l[v.id*4+k]=clamp(q[k])*255}else if(!o.woven)b.l[v.id*4+2]=255;const[[p,q],[r,w]]=v.w;s.b.push(p,r,w);return v.id};
    // a finer net where folds are wanted: middle points that keep the roundness
    const half=(a,c)=>{const n0=a.k,n1=c.k;a.k=1;c.k=-1;const v=mix(a,c,'h');a.k=n0;c.k=n1;if(!v.md){v.md=1;v.edge=0;for(const[P,N]of[['r','rn'],[['x','y','z'],['nx','ny','nz']]]){const g=(q,S,i)=>typeof S==='string'?q[S][i]:q[S[i]],m=[0,1,2].map(i=>(g(a,P,i)+g(c,P,i))/2),e=[0,0,0];for(const q of[a,c]){const N0=[0,1,2].map(i=>g(q,N,i)),l=hyp(...N0)||1,d=[0,1,2].reduce((t,i)=>t+(m[i]-g(q,P,i))*N0[i]/l,0);for(let i=0;i<3;i++)e[i]-=d*N0[i]/l/2}for(let i=0;i<3;i++){const w=m[i]+e[i]*.75;if(typeof P==='string')v.r[i]=w;else v[P[i]]=w}}meas(v);v.k=keep?keep(v):1}return v};
    const J3=P.c[3],J4=P.c[4],DM=P.dim,meas=v=>{let ar=0,lg=0;for(const[bb,w]of v.w)if(bb>=3&&bb<=8)ar+=w;else if(bb>=9&&bb<=14)lg+=w;v.arm=ar;v.leg=lg;v.s=v.y>J4[1]?(J3[1]-v.y)/DM.ul:1+(J4[1]-v.y)/DM.fl;v.a=ar>.5?Math.atan2(v.z-J3[2],(v.x*v.sd-J3[0])):lg>.5?Math.atan2(v.z-P.c[10][2],v.x*v.sd-P.c[10][0]):Math.atan2(v.z,v.x*v.sd)};
    const sub=o.sub||0,wh=o.where,tri=(a,e,f,lv)=>{if(lv>0){const W=(x,y)=>!wh||wh(x)||wh(y)?half(x,y):null,p=W(a,e),q=W(e,f),r=W(f,a),n=!!p+!!q+!!r;if(n){const T=(x,y,z)=>tri(x,y,z,lv-1);if(n===3){T(a,p,r);T(p,e,q);T(r,q,f);T(p,q,r)}else if(n===2){const[x,y,z,m,h]=!p?[f,a,e,r,q]:!q?[a,e,f,p,r]:[e,f,a,q,p];/* x: the corner between the two split sides */T(x,m,h);T(m,y,z);T(m,z,h)}else{const[x,y,z,m]=p?[a,e,f,p]:q?[e,f,a,q]:[f,a,e,r];T(x,m,z);T(m,y,z)}return}}
      const A=a.k>0,E=e.k>0,F=f.k>0,k=A+E+F;if(!k)return;let L;if(k===3)L=[a,e,f];else{L=[];const R=[a,e,f];for(let i=0;i<3;i++){const p=R[i],q=R[(i+1)%3];if(p.k>0)L.push(p);if(p.k>0!==q.k>0)L.push(mix(p,q))}}const I=L.map(put);for(let i=1;i<I.length-1;i++)if(I[0]!==I[i]&&I[i]!==I[i+1]&&I[0]!==I[i+1])b.ix.push(I[0],I[i],I[i+1])};
    for(const sd of sides)for(let t=t0;t<t0+tn;t+=3){let a=get(d.ix[t],sd),e=get(d.ix[t+1],sd),f=get(d.ix[t+2],sd);if(sd<0){const q=e;e=f;f=q}tri(a,e,f,sub)}
    s.raw.push([start,b.n]);
    if(o.smooth!==0&&(o.off||o.move||o.smooth)){ // the points have moved: take the light from the new shape
      const c=b.n-start,W=new Float32Array(c*3),p=b.p,ix=b.ix;for(let i=ib;i<ix.length;i+=3){const u=ix[i]*3,v=ix[i+1]*3,w=ix[i+2]*3,ax=p[v]-p[u],ay=p[v+1]-p[u+1],az=p[v+2]-p[u+2],bx=p[w]-p[u],by=p[w+1]-p[u+1],bz=p[w+2]-p[u+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;for(const g of[u,v,w]){const q=g-start*3;W[q]+=nx;W[q+1]+=ny;W[q+2]+=nz}}
      for(let i=0;i<c;i++){const l=hyp(W[i*3],W[i*3+1],W[i*3+2]);if(l>1e-12)for(let k=0;k<3;k++)b.nr[(start+i)*4+k]=W[i*3+k]/l*127}}
    return this}
  // half axes of the body across a limb or the trunk at a height, as a section for loft(). standing space
  sec(limb,y,ease=0,o={}){const P=this.o,d=this.d,n=d.n,[a,e]=d.J.vr.shell,h=o.h||.018*this.H/1.9;let x0=9,x1=-9,z0=9,z1=-9;const right=limb>2&&(limb>5&&limb<9||limb>11),LL=right?limb-3:limb;for(let sd=0;sd<(limb<3?2:1);sd++)for(let i=a;i<e;i++){const w=d.bw[i*3+2]>127?d.bw[i*3+1]:d.bw[i*3];if(limb<3?w>2&&!(o.legs&&w>8):w!==LL&&!(o.near&&(d.bw[i*3+1]===LL||d.bw[i*3]===LL)))continue;const k=(i+(right||sd?n:0))*3;if(Math.abs(P.sv[k+1]-y)>h)continue;x0=Math.min(x0,P.sv[k]);x1=Math.max(x1,P.sv[k]);z0=Math.min(z0,P.sv[k+2]);z1=Math.max(z1,P.sv[k+2])}if(x1<x0){if(h<.2)return this.sec(limb,y,ease,{...o,h:h*1.7});x0=z0=-.05;x1=z1=.05}const g=typeof ease==='number'?[ease,ease]:ease;return[(x0+x1)/2,y,(z0+z1)/2,(x1-x0)/2+g[0],0,0,0,0,(z1-z0)/2+g[1]]}
  // the front of the face over (x,y): depth, or null
  face(x,y){const d=this.d,P=this.o,[t0,tn]=d.J.t.head,X=Math.abs(x),V=P.v;let z=null;
    if(!this.fz){const rows=[];this.fz=[];this.fz.rows=rows;
      for(let t=t0;t<t0+tn;t+=3){const a=d.ix[t]*3,b=d.ix[t+1]*3,c=d.ix[t+2]*3;const ar=(V[b]-V[a])*(V[c+1]-V[a+1])-(V[c]-V[a])*(V[b+1]-V[a+1]);if(!(ar>1e-9))continue;
        // The edge test accepts barycentric weights down to -.001. Either of the
        // two smaller weights can extend the triangle past its height range.
        const f=[a,b,c,ar],lo=Math.min(V[a+1],V[b+1],V[c+1]),hi=Math.max(V[a+1],V[b+1],V[c+1]),pad=.002*(hi-lo)+1e-6;
        this.fz.push(f);
        for(let j=Math.floor((lo-pad)*128);j<=Math.floor((hi+pad)*128);j++)(rows[j]||(rows[j]=[])).push(f)}}
    // A painter may temporarily replace fz with a selected part of the face.
    const t=this.fz.rows?this.fz.rows[Math.floor(y*128)]:this.fz;
    if(!t)return null;
    for(const[a,b,c,ar]of t){const w1=((X-V[a])*(V[c+1]-V[a+1])-(V[c]-V[a])*(y-V[a+1]))/ar;if(w1<-.001||w1>1.001)continue;const w2=((V[b]-V[a])*(y-V[a+1])-(X-V[a])*(V[b+1]-V[a+1]))/ar;if(w2<-.001||w1+w2>1.001)continue;const q=V[a+2]*(1-w1-w2)+V[b+2]*w1+V[c+2]*w2;if(z===null||q>z)z=q}return z}
  // the line of the shoulders from in front: how high the clothes-size body reaches at x
  top(x){const P=this.o;if(!P.tp){const t=P.tp=new Float32Array(48),d=this.d,[a,e]=d.J.vr.shell;for(let i=a;i<e;i++){const X=P.sv[i*3]/this.H*200,y=P.sv[i*3+1];for(const k of[Math.floor(X),Math.floor(X)+1,Math.floor(X)-1])if(k>=0&&k<48)t[k]=Math.max(t[k],y)}for(let g=0;g<5;g++)for(let k=1,q=t[0];k<47;k++){const w=t[k];t[k]=(q+2*w+t[k+1])/4;q=w}}const u=clamp(Math.abs(x)/this.H*200,0,46.9),i=Math.floor(u);return lerp(P.tp[i],P.tp[i+1],u-i)}
  // a cap over the shoulder. az round it (0 out to the side, + to the front), e from 90 at the neck to below 0 down the arm, g stands off. sd: 1 left, -1 right
  cop(sd,az,e,g=0,o={}){const c=this.o.c[sd>0?3:6],H=this.H,ce=Math.cos(e),se=Math.sin(e),x=Math.abs(c[0])-.010*H+Math.cos(az)*ce*((o.rx??.053)*H+g)-(o.in??.030)*H*Math.max(0,se),z=c[2]+Math.sin(az)*ce*((o.rz??.049)*H+g);let y=c[1]+se*((o.ry??.044)*H+g);const dz=(z-c[2])/(.050*H);{const t=this.top(x)+(o.e??.004)*H+g-.022*H*dz*dz-1.2*Math.max(0,x-.125*H),k=.012*H,m=clamp(.5+.5*(t-y)/k);y=lerp(y,t,m)+k*m*(1-m)}return[sd*x,y,z]}
  near(x,y,z,side){const P=this.o,d=this.d,n=d.n,[a,e]=d.J.vr.shell;let m=9,q=0;const s=side??(x<0?n:0);for(let i=a;i<e;i++){const k=(i+s)*3,t=(P.sv[k]-x)**2+(P.sv[k+1]-y)**2+(P.sv[k+2]-z)**2;if(t<m){m=t;q=i}}const k=(q+s)*3,R=b=>b>2&&s?b+3:b;return{p:[P.sv[k],P.sv[k+1],P.sv[k+2]],n:[P.sN[k],P.sN[k+1],P.sN[k+2]],w:[R(d.bw[q*3]),R(d.bw[q*3+1]),d.bw[q*3+2]/255],d:Math.sqrt(m)}}
  // a brush line laid on the face. P: [x,y] points, w: half width along it
  stroke(P,w,c,f=.0012,mat=0){const s=this.s,b=s.k.single,C=col(c),n=P.length,t=b.n;let lz=null;P.forEach(([x,y],i)=>{const a=P[Math.max(0,i-1)],d=P[Math.min(n-1,i+1)],l=hyp(d[0]-a[0],d[1]-a[1])||1,nx=-(d[1]-a[1])/l,ny=(d[0]-a[0])/l,q=w(i/(n-1));for(const u of[1,-1]){const X=x+nx*q*u,Y=y+ny*q*u,z=this.face(X,Y)??lz??this.L.eye[2];lz=z;b.v(X,Y,z+f,0,.1,.99,C[0],C[1],C[2],mat,0);s.b.push(2,2,0)}});for(let i=0;i<n-1;i++){const q=t+i*2;b.ix.push(q,q+1,q+2,q+1,q+3,q+2)}s.raw.push([t,b.n]);return this}
  // eyes: the ball, the coloured ring, the pupil, a point of light, the lashes
  eyes(o={}){const s=this.s,P=this.o,b=s.k.single,e=P.eye,R=P.er*1.004,wh=col(o.white??0xb9b0a2);this.cut('eye',{c:v=>{const q=.62+.38*clamp((e[1]+.55*P.er-v.y)/(P.er*.7));return wh.map(x=>x*q)},mat:0,ao:.95});if(o.lash!==0)this.cut('lash',{c:o.lash||0x100b0b,mat:0,ao:1});
    if(o.blind)return this;const gx=o.gx||0,gy=o.gy||0;for(const sd of[1,-1]){const ax=[sd*-.045+gx,gy-.02],disc=(th,c,mat,f,ox=0,oy=0,g=14)=>{const C=col(c),t=b.n,at=(u,v)=>{const x=u+ax[0]+ox,y=v+ax[1]+oy,z=Math.sqrt(Math.max(.05,1-x*x-y*y));return[sd*e[0]+x*R*f,e[1]+y*R*f,e[2]+z*R*f]};const p=at(0,0);b.v(...p,ax[0],ax[1],.99,...C,mat,0);for(let i=0;i<=g;i++){const a=i/g*TAU,q=at(Math.cos(a)*th,Math.sin(a)*th);b.v(...q,ax[0],ax[1],.99,...C.map(x=>x*(mat?1:.55)),mat,0)}for(let i=0;i<g;i++)b.ix.push(t,t+1+i,t+2+i);for(let i=t;i<b.n;i++)s.b.push(2,2,0);s.raw.push([t,b.n])};
      const ir=o.iris??0x3a2416,k=o.is||.46;disc(k*1.06,0x0b0808,0,1.006);disc(k*.9,ir,o.glow?M.glow:0,1.012);disc(k*.42,o.glow?0xffffff:0x050404,o.glow?M.glow:0,1.018);if(!o.glow)disc(k*.17,0xe8e2d4,0,1.024,-.13,.15,6)}return this}
  // skin of the head with its colour: lips, the red of nose and ears, the shade of a shaved beard
  head(skin,o={}){const FA=o.face&&G.FACES&&G.FACES[o.face];if(FA){this.o.face=o.face;o={brow:0,mouth:0,lips:.35,lid:0,blush:.3,...o}}const L=this.L,H=this.H,sk=col(skin),lp=col(o.lip??0x8a4a40),ga=(x,q)=>Math.exp(-(x/q)*(x/q)),e=L.eye,mx=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),rd=[sk[0]*1.04,sk[1]*.78,sk[2]*.72],bd=[sk[0]*.52,sk[1]*.55,sk[2]*.60];
    const under=(c,y,z)=>{const k=.05*smooth(L.menton-.002*H,L.menton-.012*H,y-.35*(L.chin[2]-z))+.13*smooth(L.menton+.006*H,L.menton-.010*H,y-.35*(L.chin[2]-z))+.09*smooth(L.ear[2]+.040*H,L.ear[2]+.012*H,z)*(1-smooth(L.eye[1]+.02*H,L.eye[1]+.05*H,y));return c.map((q,i)=>q*(1-k*[.97,1,1][i]))};/* light and dark that belong to the shape: the side of the head past the cheekbone, under brow, nose, lip and jaw, the hollows */const form=v=>clamp(.62*smooth(.52,.97,Math.abs(v.rn[0]))*smooth(L.menton-.01*H,L.menton+.01*H,v.r[1])*(1-smooth(L.eye[1]+.012*H,L.eye[1]+.03*H,v.r[1])*.5)+.75*smooth(.22,.80,-v.rn[1])+.55*smooth(.75,.25,v.ao));this.cut('head',{keep:o.keep,off:o.off,c:v=>{const x=Math.abs(v.r[0]),y=v.r[1],z=v.r[2];let c=sk;const bl=.55*ga(x-.026*H,.012*H)*ga(y-L.nose[1]-.003*H,.012*H)*(z>0?1:0)+.6*ga(x,.009*H)*ga(y-L.nose[1],.008*H)*(z>L.nose[2]-.02*H?1:0)+.45*smooth(L.skull*1.02,L.ear[0],x);c=mx(c,rd,clamp(bl)*(o.blush??.7));
      if(o.beard){const j=smooth(L.lip[1]+.017*H,L.lip[1]+.008*H,y)*smooth(L.menton-.012*H,L.menton+.002*H,y)*smooth(-.005*H,.02*H,z);c=mx(c,bd,clamp(j)*o.beard*(1-smooth(.2,.5,v.lip)))}
      c=mx(c,sk.map((q,i)=>q*[.62,.50,.50][i]),clamp(v.lid*1.1-.1)*(o.lid??.45));if(o.gaunt)c=mx(c,sk.map((q,i)=>q*[.5,.46,.5][i]),o.gaunt*ga(x-.028*H,.010*H)*ga(y-L.lip[1]-.012*H,.016*H)*(z>0?1:0));c=mx(c,lp,smooth(.28,.62,v.lip)*(o.lips??.8));if(FA)c=under(c,y,z);if(FA&&o.form!==0){const q=form(v);c=c.map((x,i)=>x*Math.sqrt(1-[.40,.45,.45][i]*q))}return o.tint?o.tint(c,v):c},ao:v=>Math.max(Math.abs(v.r[0])>L.skull*.99?.62:0,.30+.70*Math.pow(v.ao,.8)),mat:v=>FA?M.face:M.skin,uv:FA?v=>[o.form===0?0:form(v),0,smooth(.10,.42,v.rn[2])*smooth(L.menton-.016*H,L.menton-.004*H,v.r[1])]:null});
    if(o.neck)this.cut('rest',{keep:v=>v.arm>.35?-1:v.y-o.neck,c:v=>{let c=under(sk,v.r[1],v.r[2]);if(FA&&o.form!==0){const q=form(v);c=c.map((x,i)=>x*Math.sqrt(1-[.40,.45,.45][i]*q))}return c},mat:FA?M.face:M.skin,uv:FA?v=>[o.form===0?0:form(v),0,0]:null,ao:v=>FA?.30+.70*Math.pow(v.ao,.8):.35+.65*v.ao});
    // what is behind the lips
    const s=this.s;this.grid(12,3,(u,v)=>{const a=(u-.5)*2;return[a*L.lip[0]*(FA?.84:.96),L.lip[1]+(v-.5)*.0085*H,L.lip[2]-((FA?.0056:.0042)+.0135*a*a)*H]},{flip:true,c:0x2c1614,mat:M.skin,ao:.8});
    if(FA&&o.eyes!==0){this.cut('eye',{c:0x8a8078,mat:M.face,ao:1,uv:v=>[0,0,1]});if(o.lash)this.cut('lash',{c:o.lash,mat:0,ao:1})}else if(o.eyes!==0)this.eyes(o);if(o.brow!==0)this.brows(o);
    if(o.mouth!==0){const w=L.lip[0]*.94,P=[];for(let i=0;i<=14;i++){const u=i/14*2-1;P.push([u*w,L.lip[1]+(o.my||0)*H+(-.0004+.0011*u*u*(o.smile??0)*4+.0006*Math.cos(u*PI*2.2))*H])}this.stroke(P,t=>(.00020+.00042*Math.sin(t*PI))*H,0x1f0d0c,.0016)}
    return this}
  brows(o={}){const L=this.L,H=this.H,B0=L.brow,k=o.bw??1,c=o.brow??0x140e0e,up=o.bup||0,tilt=o.btilt||0;for(const q of[1,-1]){const P=B0.map(([x,y],i)=>[q*x,y+(up+tilt*(i/8-.35))*H*.01]);this.stroke(P,t=>H*.0021*k*Math.pow(Math.sin(clamp(.16+t*.84)*PI),.55)*(1-.45*t),c,.0014);if(o.bush){const b=B0.map(([x,y],i)=>[q*x,y+(.18+up+tilt*(i/8-.35))*H*.01]);this.stroke(b,t=>H*.0016*k*(1-t),c,.004)}}return this}
  // ---- surfaces made to measure
  // how far out the clothed body reaches at a height, all the way round. limb: 1 trunk, 'legs' trunk and both legs, 3 6 arms, 9 12 legs, 2 head
  prof(limb,y){const C=(this.o.pc||(this.o.pc={}))[limb]||(this.o.pc[limb]=new Map()),key=Math.round(y*160);let q=C.get(key);if(q)return q;y=key/160+1e-5;const P=this.o,d=this.d,n=d.n,right=limb===6||limb===12,g=limb===2?'head':'shell',[t0,tn]=d.J.t[g],T=this.o.pt||(this.o.pt={});let L=T[limb];
    if(!L){L=T[limb]=[];const arm=i=>{let w=0;const a=d.bw[i*3],b=d.bw[i*3+1],k=d.bw[i*3+2]/255;if(a>2&&a<9)w+=1-k;if(b>2&&b<9)w+=k;return w};for(let t=t0;t<t0+tn;t+=3){const I=[d.ix[t],d.ix[t+1],d.ix[t+2]],w=(arm(I[0])+arm(I[1])+arm(I[2]))/3;if(limb===3||limb===6){if(w<.35)continue}else if(limb!==2&&w>.55)continue;if((limb===9||limb===12)&&Math.min(P.sv[I[0]*3+1],P.sv[I[1]*3+1])>P.dim.hip)continue;for(const sd of limb===1||limb==='legs'||limb===2?[0,n]:[right?n:0])L.push([I[0]+sd,I[1]+sd,I[2]+sd])}const K={};for(const t of L){const a=P.sv[t[0]*3+1],b=P.sv[t[1]*3+1],c=P.sv[t[2]*3+1];for(let k=Math.floor(Math.min(a,b,c)*40);k<=Math.floor(Math.max(a,b,c)*40);k++)(K[k]||(K[k]=[])).push(t)}L=T[limb]=K}
    const sv=P.sv,N=72,r=new Float32Array(N),j=right?limb:limb,cx=typeof limb==='number'&&limb>2?P.c[limb][0]:0,W={};let cz=typeof limb==='number'&&limb>2?P.c[limb===3||limb===6?limb:limb+1][2]:limb===2?P.c[2][2]+.02:0;const seg=[];
    for(const[a,b,c]of L[Math.floor(y*40)]||[]){const Y=[sv[a*3+1]-y,sv[b*3+1]-y,sv[c*3+1]-y],I=[a,b,c],h=[];for(let k=0;k<3;k++){const l=(k+1)%3;if(Y[k]>0!==Y[l]>0){const t=Y[k]/(Y[k]-Y[l]);h.push([lerp(sv[I[k]*3],sv[I[l]*3],t),lerp(sv[I[k]*3+2],sv[I[l]*3+2],t)]);const m=I[k]%n,R=I[k]>=n?3:0,w=d.bw[m*3+2]/255,A=d.bw[m*3],B2=d.bw[m*3+1];W[A>2?A+R:A]=(W[A>2?A+R:A]||0)+1-w;W[B2>2?B2+R:B2]=(W[B2>2?B2+R:B2]||0)+w}}if(h.length===2)seg.push(h)}
    if(!(typeof limb==='number'&&limb>1)&&seg.length){let z0=9,z1=-9;for(const h of seg)for(const p of h){z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}cz=(z0+z1)/2}
    if(typeof limb==='number'&&limb>8&&seg.length){let z0=9,z1=-9;for(const h of seg)for(const p of h){z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}cz=(z0+z1)/2}
    for(const[p,q]of seg){const a0=Math.atan2(p[1]-cz,p[0]-cx),a1=a0+angDiff(a0,Math.atan2(q[1]-cz,q[0]-cx)),lo=Math.min(a0,a1),hi=Math.max(a0,a1);for(let k=Math.ceil(lo/TAU*N-1e-6);k<=hi/TAU*N+1e-6;k++){const a=k/N*TAU,ux=Math.cos(a),uz=Math.sin(a),ex=q[0]-p[0],ez=q[1]-p[1],D=ux*ez-uz*ex;if(Math.abs(D)<1e-9)continue;const R=((p[0]-cx)*ez-(p[1]-cz)*ex)/D;const m=((k%N)+N)%N;if(R>r[m]&&R<2)r[m]=R}}
    for(let k=0;k<N;k++)if(!r[k]){let a=1,b=1;while(a<N&&!r[(k-a+N*2)%N])a++;while(b<N&&!r[(k+b)%N])b++;const A=r[(k-a+N*2)%N],E=r[(k+b)%N];r[k]=A&&E?-(A+(E-A)*a/(a+b)):.05}for(let k=0;k<N;k++)r[k]=Math.abs(r[k]);
    const e=Object.entries(W).map(([k,v])=>[+k,v]).sort((a,b)=>b[1]-a[1]);if(!e.length)e.push([typeof limb==='number'?limb:0,1]);if(e.length<2)e.push([e[0][0],0]);const S=e[0][1]+e[1][1];q={r,cx,cz,N,w:[e[0][0],e[1][0],e[1][1]/S]};C.set(key,q);return q}
  R(limb,y,a){const k=y*160,j=Math.floor(k),g=k-j,p=this.prof(limb,j/160),q=this.prof(limb,(j+1)/160),u=((a/TAU%1)+1)%1*p.N,i=Math.floor(u),f=u-i,i0=i%p.N,i1=(i+1)%p.N;return lerp(lerp(p.r[i0],p.r[i1],f),lerp(q.r[i0],q.r[i1],f),g)}
  P(limb,y,a,e=0){const k=y*160,j=Math.floor(k),p=this.prof(limb,j/160),q=this.prof(limb,(j+1)/160),r=this.R(limb,y,a)+e;return[p.cx+Math.cos(a)*r,y,lerp(p.cz,q.cz,k-j)+Math.sin(a)*r]}
  // a net of points f(u,v), u and v from 0 to 1. o: c, mat, ao, bone (number, [b0,b1,w] or a function of the point), th thickness, close (u goes round), flip, uv, sway
  grid(nu,nv,f,o={}){const s=this.s,b=s.k.single,Pt=[],w=nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)Pt.push(f(i/nu,j/nv,i,j));const N=Pt.map(()=>[0,0,0]);const add=(a,c,d)=>{const A=Pt[a],B=Pt[c],C=Pt[d],n=cr([B[0]-A[0],B[1]-A[1],B[2]-A[2]],[C[0]-A[0],C[1]-A[1],C[2]-A[2]]);for(const k of[a,c,d])for(let q=0;q<3;q++)N[k][q]+=n[q]};
    const hole=o.hole,F=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){if(hole&&hole((i+.5)/nu,(j+.5)/nv))continue;const q=j*w+i,t=[q,q+1,q+w+1,q+w];F.push(o.flip?[t[0],t[1],t[2],t[3]]:[t[0],t[3],t[2],t[1]])}for(const[a,c,d,e]of F){add(a,c,d);add(a,d,e)}
    if(o.close)for(let j=0;j<=nv;j++){const a=N[j*w],c=N[j*w+nu];for(let q=0;q<3;q++)a[q]=c[q]=a[q]+c[q]}for(const n of N){const l=hyp(...n)||1;for(let q=0;q<3;q++)n[q]/=l}
    const T=o.th||0,mat=o.mat??M.cloth,ix=(L,k)=>{const t=b.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=j*w+i,p=Pt[q],n=N[q],u=i/nu,v=j/nv,g=L?-T:0,c=col(typeof(L&&o.cb!=null?o.cb:o.c)==='function'?(L&&o.cb!=null?o.cb:o.c)(u,v,p,n):L&&o.cb!=null?o.cb:o.c),id=b.v(p[0]+n[0]*g,p[1]+n[1]*g,p[2]+n[2]*g,L?-n[0]:n[0],L?-n[1]:n[1],L?-n[2]:n[2],c[0],c[1],c[2],L&&o.mb!=null?o.mb:typeof mat==='function'?mat(u,v,p):mat,o.sway?o.sway(u,v,p):0);if(o.ao!=null)b.nr[id*4+3]=clamp(typeof o.ao==='function'?o.ao(u,v,p):o.ao)*127*(L?.6:1);if(o.uv){const h=o.uv(u,v,p);for(let k=0;k<3;k++)b.l[id*4+k]=clamp(h[k]||0)*255}else if(!o.woven)b.l[id*4+2]=255;
        const B0=typeof o.bone==='function'?o.bone(p,u,v):o.bone??B.hd;typeof B0==='number'?s.b.push(B0,B0,0):s.b.push(B0[0],B0[1],B0[2])}for(const[a,c,d,e]of F)L?b.ix.push(t+a,t+d,t+c,t+a,t+e,t+d):b.ix.push(t+a,t+c,t+d,t+a,t+d,t+e);return t};
    const t0=ix(0);if(T){const t1=ix(1),rim=(a,c)=>{b.ix.push(t0+a,t1+a,t1+c,t0+a,t1+c,t0+c)};const fl=o.flip;for(let i=0;i<nu;i++){const a=i,e=nv*w+i;if(!hole||!hole((i+.5)/nu,.5/nv))fl?rim(a+1,a):rim(a,a+1);if(!hole||!hole((i+.5)/nu,1-.5/nv))fl?rim(e,e+1):rim(e+1,e)}if(!o.close)for(let j=0;j<nv;j++){const a=j*w,e=j*w+nu;fl?rim(a,a+w):rim(a+w,a);fl?rim(e+w,e):rim(e,e+w)}}return this}
  // weights of a piece worn on a limb, taken from the body under it
  wt(limb,o){if(o.bone!=null)return o.bone;return p=>{const w=this.prof(limb,p[1]).w;if(limb==='legs'){const h=this.o.dim.hip,k=smooth(h+.09,h-.18*this.H/1.9,p[1])*(o.lw??.80);if(o.leg)return[B.hip,o.leg>0?B.tL:B.tR,k*(.5+.5*smooth(-.05,.06,p[0]*o.leg))];return[B.hip,p[0]>0?B.tL:B.tR,k*smooth(.0,.075,Math.abs(p[0]))]}return w}}
  // a sleeve, plate, belt or skirt that follows the body: rows [y, ease] from top to bottom. ease may be a function of the angle
  wrap(limb,rows,o={}){const a0=o.a0??0,a1=o.a1??TAU,n=rows.length-1,cl=Math.abs(a1-a0-TAU)<1e-3,Fn=(x,...a)=>typeof x==='function'?x(...a):x,sm=o.fine||1,nv=n*sm,E=[],Y=[];for(let j=0;j<=nv;j++){const t=j/sm,i=Math.min(n-1,Math.floor(t)),f=t-i,g=k=>rows[clamp(k,0,n)];const cu=(p0,p1,p2,p3)=>.5*(2*p1+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f*f+(3*p1-p0-3*p2+p3)*f*f*f);Y.push(cu(g(i-1)[0],g(i)[0],g(i+1)[0],g(i+2)[0]));E.push(a=>{const q=k=>Fn(g(k)[1],a);return cu(q(i-1),q(i),q(i+1),q(i+2))})}
    return this.grid(o.seg||24,nv,(u,v,i,j)=>{const t0=Fn(a0,v),t1=Fn(a1,v),a=lerp(t0,t1,u),y=Y[j]+(o.dy?o.dy(a,v,u):0);const p=this.P(limb,y,a,E[j](a)+(o.disp?o.disp(a,v,y,u):0));return p},{close:cl,flip:true,...o,bone:this.wt(limb,o)})}
  // cloth that hangs from the waist: it clears the hips, then falls straight and wider. y1 hem height (number or f(angle)), a0 a1 its edges (numbers or f(0 waist .. 1 hem))
  skirt(o){const y0=o.y0,Y1=o.y1,F=(x,...a)=>typeof x==='function'?x(...a):x,nu=o.seg||30,nv=o.rows||13,e=o.ease??.012,fx=o.fx??.10,fz=o.fz??.08,fk=o.folds||9,am=o.amp??.020,ph=o.ph||0,mem=new Map();
    // folds are pinched on one side and round on the other, and no two are alike
    const fold=(a,t)=>{const q=a*fk/TAU*PI+ph+Math.sin(a*2.3+ph)*.7,w=Math.sin(q*2+Math.sin(q*2)*.55)*.7+Math.sin(q*3.1+1.7+t*.8)*.3;return w};
    const R=(a,t)=>{const k=Math.round(a*400);let r=mem.get(k);if(!r){r=[];let m=0;const y1=F(Y1,a);for(let j=0;j<=16;j++){const y=lerp(y0,y1,j/16);m=Math.max(m*.999,this.R('legs',Math.max(y,.30*this.H),a));r.push(m)}mem.set(k,r)}const u=clamp(t)*16,i=Math.min(15,Math.floor(u));return lerp(r[i],r[i+1],u-i)};
    const wb=o.bone||this.wt('legs',o),pr=this.prof('legs',y0-.1),cz0=this.prof('legs',y0).cz;return this.grid(nu,nv,(u,v,i,j)=>{const a=lerp(F(o.a0??0,v),F(o.a1??TAU,v),u),y1=F(Y1,a),y=lerp(y0,y1,v)+(o.jag&&v>.999?((Math.sin(a*37+ph)*.5+Math.sin(a*71)*.5)*o.jag):0),t=clamp((y0-y)/(y0-(o.yr??y1)));let r=R(a,v)+e*(.35+.65*smooth(0,.14,t))+(o.lay||0);const sx=Math.cos(a),sz=Math.sin(a),fl=Math.pow(t,o.fp||1.15);r+=fl*(fx*sx*sx+(sz>0?fz:(o.fb??fz))*sz*sz)+am*Math.pow(t,.75)*fold(a,t)*(o.fm?o.fm(a,t):1);const p=[sx*r,y,lerp(cz0,pr.cz,smooth(0,.3,v))*(1-fl*.4)+sz*r+(o.dz||0)*fl];if(sz<.2&&!(i%3)&&!(j%2))this.bk.push([p,wb(p)]);return p},{th:o.th??.004,flip:true,ao:(u,v)=>{const a=lerp(F(o.a0??0,v),F(o.a1??TAU,v),u);return 1-.62*smooth(.15,-.75,fold(a,v))*smooth(.05,.45,v)},...o,c:(u,v,p,n)=>{const c=col(typeof o.c==='function'?o.c(u,v,p,n):o.c),k=(o.dk??.26)*smooth(.10,-.80,fold(lerp(F(o.a0??0,v),F(o.a1??TAU,v),u),v))*smooth(.02,.30,v);return c.map(x=>x*(1-k))},a0:0,bone:wb})}
  // a strap or hem along a path of [angle, height, ease] on a limb. w: half width
  strap(limb,path,w,o={}){const n=o.n||path.length*4,at=t=>{const k=clamp(t,0,1)*(path.length-1),i=Math.min(path.length-2,Math.floor(k)),f=k-i,g=j=>path[clamp(j,0,path.length-1)],c=q=>{const a=g(i-1)[q]??0,b=g(i)[q]??0,d=g(i+1)[q]??0,e=g(i+2)[q]??0;return.5*(2*b+(d-a)*f+(2*a-5*b+4*d-e)*f*f+(3*b-a-3*d+e)*f*f*f)};return this.P(limb,c(1),c(0),(o.e??.006)+c(2))},th=o.th??.004,W=typeof w==='function'?w:()=>w;
    const C=[];for(let i=0;i<=n;i++)C.push(at(i/n));const pc=this.prof(limb,C[n>>1][1]);return this.grid(n,o.m||3,(u,v,i,j)=>{const p=C[i],a=C[Math.max(0,i-1)],b=C[Math.min(n,i+1)],q=this.prof(limb,p[1]);let t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),nn=nz([p[0]-q.cx,0,p[2]-q.cz]),s=nz(cr(nn,t));const x=(v*2-1)*W(u);const r=[p[0]+s[0]*x,p[1]+s[1]*x,p[2]+s[2]*x];/* bend to the body under the edge too */const q2=this.prof(limb,r[1]),A=Math.atan2(r[2]-q2.cz,r[0]-q2.cx),R=hyp(r[0]-q2.cx,r[2]-q2.cz),m=this.R(limb,r[1],A)+(o.e??.006)*.7;if(R<m||o.hug){r[0]=q2.cx+Math.cos(A)*m;r[2]=q2.cz+Math.sin(A)*m}return r},{th,flip:o.flip,...o,bone:this.wt(limb,o)})}
  // things held in a hand that is not the sword hand. fn draws in the frame of the haft: the fist at 0, the blade along +y, the edge along +z
  held(side,fn,o={}){const s=this.s,P=this.o,b=s.k.single,n0=b.n,q=side<0?8:5,c=P.c[q],f=P.fist,ax=nz([0,-.25*(o.rev?-1:1),o.rev?-1:1]);fn(s.k);const X=[1,0,0],Z=cr(X,ax);for(let i=n0;i<b.n;i++){const m=(a,k)=>{const x=a[k],y=a[k+1],z=a[k+2];return[0,1,2].map(j=>X[j]*x+ax[j]*y+Z[j]*z)},p=m(b.p,i*3),n=m(b.nr,i*4);b.p[i*3]=p[0]+c[0]+f[0]*(side<0?-1:1);b.p[i*3+1]=p[1]+c[1]+f[1];b.p[i*3+2]=p[2]+c[2]+f[2];for(let j=0;j<3;j++)b.nr[i*4+j]=n[j];s.b.push(q,q,0)}return this}
  // a lock of hair, a feather, a tassel: a flat tube along points, wide w(t), thick d of that
  lock(P,w,o={}){const n=o.n||Math.max(4,P.length*2),m=o.m||6,W=typeof w==='function'?w:t=>w*(1-t*.92),d=o.d||.35,U=o.up||[0,1,0],pt=t=>{const k=clamp(t,0,1)*(P.length-1),i=Math.min(P.length-2,Math.floor(k)),f=k-i,g=j=>P[clamp(j,0,P.length-1)];return[0,1,2].map(q=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})},C=[];for(let i=0;i<=n;i++)C.push(pt(i/n));const u0=o.u??((P[0][0]*7.3+P[0][2]*3.1+P[P.length-1][1]*5.7)%1+1)%1*.7;
    return this.grid(m,n,(u,v,i,j)=>{const p=C[j],a=C[Math.max(0,j-1)],b=C[Math.min(n,j+1)],t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);const up=typeof U==='function'?U(v,p):U;let x=cr(up,t);if(hyp(...x)<.05)x=cr([1,0,0],t);x=nz(x);const y=cr(t,x),A=u*TAU,r=Math.max(W(v),.0004),fk=o.f?o.f(u,v):1,X=Math.cos(A)*r*(o.f?.5+.5*fk:1),Yy=Math.sin(A)*r*d*fk;return[0,1,2].map(q=>p[q]+x[q]*X+y[q]*Yy)},{close:true,mat:M.hair,uv:(u,v)=>[u0+.22*Math.abs(u*2-1),v,o.solid?0:1],flip:true,bone:B.hd,...o})}
  // a cloth lying round the neck and over the shoulders. y(a): height of its middle, w: half width along the body, d: how thick against that
  ring(y,w,o={}){const e=o.ease??.012,at=a=>this.P(1,y(a),a,e),n=o.n||36,Pt=[],U=[];for(let i=0;i<=n;i++){const a=(o.a0??-PI/2)+i/n*((o.a1??PI*1.5)-(o.a0??-PI/2)),h=.012,p=at(a),A=this.P(1,y(a)+h,a,e),C=this.P(1,y(a)-h,a,e),E=this.P(1,y(a),a+.12,e),F=this.P(1,y(a),a-.12,e);const q=nz(cr([E[0]-F[0],E[1]-F[1],E[2]-F[2]],[A[0]-C[0],A[1]-C[1],A[2]-C[2]]));if(q[0]*Math.cos(a)+q[2]*Math.sin(a)+q[1]*.6<0)for(let k=0;k<3;k++)q[k]*=-1;Pt.push(p);U.push(q)}
    // soften both: a cloth does not follow every hollow
    for(let g=0;g<(o.soft??3);g++)for(const L of[Pt,U]){const M2=L.map(x=>x.slice());for(let i=0;i<=n;i++){const a=M2[i?i-1:(o.a1==null?n-1:0)],b=M2[i<n?i+1:(o.a1==null?1:n)];for(let k=0;k<3;k++)L[i][k]=M2[i][k]*.5+(a[k]+b[k])*.25}}
    const up=v=>nz(U[Math.round(v*n)]);return this.lock(Pt,w,{n,m:12,d:.45,mat:M.cloth,uv:null,bone:B.ch,...o,up})}
  // how far the head reaches from its middle in a direction, and a lock combed over it from one place to another
  sph(d){const N=36,K=22;if(!this.sm){const L=this.L,H=this.U,V=this.o.v,D=this.d,[a,e]=D.J.vr.head,c=this.sc=[0,L.eye[1]+.02*H,L.ear[2]*.6],m=new Float32Array((K+1)*N);for(const s of[0,D.n])for(let i=a;i<e;i++){const k=(i+s)*3,x=V[k]-c[0],y=V[k+1]-c[1],z=V[k+2]-c[2],r=hyp(x,y,z);if(Math.abs(V[k])>L.skull*1.04)continue;const u=((Math.atan2(z,x)/TAU*N)%N+N)%N,v=Math.acos(y/r)/PI*K;for(const[p,q]of[[0,0],[1,0],[0,1],[1,1]]){const g=(Math.floor(v)+q)*N+(Math.floor(u)+p)%N;if(Math.floor(v)+q<=K)m[g]=Math.max(m[g],r)}}
    for(let g=0;g<4;g++)for(let j=0;j<=K;j++)for(let i=0;i<N;i++)if(!m[j*N+i]){let t=0,n=0;for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const y=j+q;if(y<0||y>K)continue;const r=m[y*N+(i+p+N)%N];if(r){t+=r;n++}}if(n)m[j*N+i]=t/n}this.sm=m}
    const l=hyp(...d),u=((Math.atan2(d[2],d[0])/TAU*N)%N+N)%N,v=Math.min(K-.001,Math.acos(clamp(d[1]/l,-1,1))/PI*K),i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,M2=(a,b)=>this.sm[b*N+a%N];return lerp(lerp(M2(i,j),M2(i+1,j),f),lerp(M2(i,j+1),M2(i+1,j+1),f),g)}
  comb(A,C,w,o={}){this.sph([0,1,0]);const c=this.sc,H=this.U,a=nz([0,1,2].map(i=>A[i]-c[i])),b=nz([0,1,2].map(i=>C[i]-c[i])),n=o.n||9,th=Math.acos(clamp(a[0]*b[0]+a[1]*b[1]+a[2]*b[2],-1,1)),P=[],U=[],l=o.lift??.0125;for(let i=0;i<=n;i++){const t=i/n,p=Math.sin((1-t)*th)/Math.sin(th),q=Math.sin(t*th)/Math.sin(th),d=nz([0,1,2].map(k=>a[k]*p+b[k]*q));if(o.sag)d[1]-=o.sag*Math.sin(t*PI);const r=this.sph(d)+(typeof l==='function'?l(t):l)*H;P.push([0,1,2].map(k=>c[k]+d[k]*r));U.push(d)}return this.lock(P,w,{n:n+3,m:6,d:.34,...o,up:v=>U[Math.round(v*n)]})}
  // the hair of the head itself, grown out from the skull behind a line. line(v): above 0 where hair grows. o.to: the point it is combed towards
  cap(line,o={}){const L=this.L,H=this.U,to=o.to||[0,L.top[1]-.01*H,L.back+.01*H],ax=nz([to[0],to[1]-L.eye[1],to[2]-L.ear[2]*.5]),o0=[0,L.eye[1]+.02*H,L.ear[2]*.6],X=nz(cr([0,0,1],ax)),Yv=cr(ax,X),of=o.off??.007*H,E=o.edge??.012*H;return this.cut('head',{keep:line,sub:o.sub??1,smooth:1,mat:M.hair,c:o.c,ao:v=>.45+.55*v.ao,off:v=>{const k=smooth(0,E,v.k),a=this.ang(v,o0,X,Yv,ax);return(typeof of==='function'?of(v):of)*(.18+.82*k)*(1+(o.rough??.35)*(Math.sin(a*(o.n||17)+v.r[1]*30)*.5+Math.sin(a*(o.n||17)*2.3+1)*.25)*k)},uv:v=>{const a=Math.abs(this.ang(v,o0,X,Yv,ax))/PI;return[a*.96+.02,clamp(hyp(v.r[0]-to[0],v.r[1]-to[1],v.r[2]-to[2])/(.16*H))]},...o.cut})}
  ang(v,o0,X,Yv,ax){const p=[v.r[0]-o0[0],v.r[1]-o0[1],v.r[2]-o0[2]];return Math.atan2(p[0]*X[0]+p[1]*X[1]+p[2]*X[2],-(p[0]*Yv[0]+p[1]*Yv[1]+p[2]*Yv[2]))}
  // ---- hair. places on the head are given in head units U: x across from the middle, y up from the eyes, z forward of the ears
  at(x,y,z){const U=this.U,L=this.L;return[x*U,L.eye[1]+y*U,L.ear[2]+z*U]}
  // where hair begins: a line of [z,y] from the nape over the ear, round the sideburn and the temple to the brow. o.up lifts the brow, o.peak draws its middle down, o.K another line
  hairline(o={}){const L=this.L,U=this.U,K=(o.K||[[-.2,-.050],[-.030,-.046],[-.018,-.030],[-.011,.004],[-.004,.0115],[.002,.0105],[.0065,-.017],[.0125,-.020],[.0165,-.006],[.0225,.000],[.029,.005],[.036,.013],[.043,.023],[.050,.0325],[.058,.0370],[.09,.0345]]).map(([z,y])=>[z,y+(z>.03?(o.up||0):0)]);return v=>{const z=(v.r[2]-L.ear[2])/U,y=(v.r[1]-L.eye[1])/U;let i=0;while(i<K.length-2&&z>K[i+1][0])i++;const a=K[i],b=K[i+1],t=smooth(0,1,clamp((z-a[0])/(b[0]-a[0])));let l=lerp(a[1],b[1],t);if(o.peak)l-=o.peak*Math.exp(-(((v.r[0])/(.006*U))**2))*(z>.04?1:0);return(y-l)*U}}
  // skin darkens towards the hair
  shade(ln,k=.55){const U=this.U;return(c,v)=>{const q=ln(v),t=k*smooth(-.0085*U,.0005*U,q)+.16*smooth(-.034*U,-.004*U,q);return c.map((x,i)=>x*(1-t*[.62,.70,.72][i]))}}
  // a lock through points in head units; half width w, full a quarter of the way down and drawn out to a point
  wisp(P,w,c,o={}){const U=this.U,L=this.L;return this.lock(P.map(p=>this.at(...p)),t=>w*U*(.42+.58*smooth(0,.26,t))*Math.pow(Math.max(0,1-t),.58)+.0002,{c,d:.24,up:(v,p)=>nz([p[0],0,(p[2]-L.ear[2])*.8]),n:12,m:5,...o})}
  // a loose strand over the brow: from x0 at the hairline to x1,y1 over the face. o.s bows it, o.l how far it stands off, o.y0 where it grows
  bang(x0,x1,y1,w,o={}){const n=9,P=[],U=this.U,L=this.L,zr=L.ear[2]+.052*U,y0=o.y0??.0520;for(let i=0;i<=n;i++){const t=i/n;P.push([lerp(x0,x1,Math.pow(Math.sin(t*PI/2),1.15))+(o.s||0)*Math.sin(t*PI)*Math.sign(x1),lerp(y0,y1,t<.18?t*.5:.09+(t-.18)*1.11)])}
    let Z=P.map(([x,y])=>{const f=this.face(clamp(x,-.036,.036)*U,L.eye[1]+Math.min(y,.043)*U);return(f??zr)-Math.max(0,Math.abs(x)-.036)*U*2});Z[0]=Math.min(Z[0],zr-.004*U);for(let g=0;g<4;g++)Z=Z.map((z,i)=>i?Math.max((Z[i-1]+z*2+Z[Math.min(n,i+1)])/4,z):z);
    return this.lock(P.map(([x,y],i)=>[x*U,L.eye[1]+y*U,Z[i]+lerp(.0012,o.l??.0075,Math.sin(Math.min(1,i/n*1.7)*PI*.62))*U]),t=>w*U*(.45+.55*smooth(0,.30,t))*Math.pow(Math.max(0,1-t),.62)+.0002,{c:o.c,d:.24,up:(v,p)=>nz([p[0]*1.1,.15*this.H,.06*this.H]),n:12,m:5})}
  // loose hair from ear to ear behind the head: down from the skull, then over what lies on the shoulders. y1 y2: its ends behind and at the sides (heights), o.over: [height, ease] of the cloth it clears, o.a: half its spread
  curtain(y1,y2,o={}){const H=this.H,U=this.U,L=this.L,A0=o.a??1.42,y0=L.eye[1]+(o.top??.012)*U,A=u=>-PI/2+(u-.5)*2*A0,side=u=>smooth(o.s0??.62,o.s1??.86,Math.abs(u*2-1)),j=o.jag??1,yb=u=>lerp(y1,y2,side(u))+(.007*Math.sin(u*31)+.005*Math.sin(u*67))*H*j,mem={},pr=this.prof(2,y0),yn=L.menton-.012*H,ov=o.over||[.822*H,.062];
    const rad=(u,y)=>{const k=Math.round(u*400);let m=mem[k];if(!m){m=mem[k]=[];let r=0;for(let i=0;i<=24;i++){const yy=y0-i/24*.16*H;r=Math.max(r*.99,this.R(2,Math.max(yy,yn),A(u)));m.push(r)}}const t=clamp((y0-y)/(.16*H))*24,i=Math.min(23,Math.floor(t));return lerp(m[i],m[i+1],t-i)},out=a=>{const q=this.P(1,ov[0],a,ov[1]);return hyp(q[0]-pr.cx,q[2]-pr.cz)},c=col(o.c);
    return this.grid(o.seg||34,o.rows||12,(u,v)=>{const y=lerp(y0,yb(u),v),a=A(u),k=smooth(ov[0]+.050*H,ov[0]+.010*H,y)*(1-side(u)),r0=rad(u,y)+(o.e??.006)*U*smooth(0,.12,v),r=Math.max(r0,lerp(r0,Math.min(out(a),r0+.06),k))+.0035*U*Math.sin(u*46+v*2)*smooth(.1,.5,v);return[pr.cx+Math.cos(a)*r,y,pr.cz+Math.sin(a)*r]},{flip:true,c:(u,v)=>c.map(x=>x*(1-.18*v)),cb:o.cb??0x2a2422,mat:M.hair,th:.010,uv:(u,v)=>[u*.97+.01,v*.7],ao:(u,v)=>.6+.4*smooth(0,.3,v),bone:q=>[B.hd,B.ch,smooth(ov[0]+.078*H,ov[0]+.020*H,q[1])]})}
  // a knot of hair wound on itself. at: its middle, r: its size, tilt back
  knot(p,r,c,o={}){const n=o.coil??3,tl=o.tilt??.5,sx=o.sx??1.1,sy=o.sy??.82;return this.grid(22,13,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,q=r*(1+.13*Math.cos(a*2+v*n*TAU)*Math.cos(e)),x=Math.cos(a)*Math.cos(e)*q*sx,y=Math.sin(e)*q*sy,z=Math.sin(a)*Math.cos(e)*q;return[p[0]+x,p[1]+y*Math.cos(tl)+z*Math.sin(tl),p[2]+z*Math.cos(tl)-y*Math.sin(tl)]},{close:true,flip:false,c,mat:M.hair,uv:(u,v)=>[(Math.abs(u*2-1)*.35+v*1.5)%1,u],bone:B.hd,...o})}
  // a flat ribbon through points: w half width, up: the way it faces
  ribbon(P,w,c,o={}){return this.lock(P,w,{c,mat:M.cloth,d:.12,uv:null,m:6,n:P.length*3,...o})}
  // everything at once for somebody whose skin shows
  skin(c,parts,o={}){for(const p of parts){const sd=p.endsWith('L')?[1]:p.endsWith('R')?[-1]:[1,-1],n=p.replace(/[LR]$/,'');this.cut(n,Object.assign({c,sides:sd,mat:M.skin},o))}return this}
  hands(c,o={}){c=col(c).map((x,i)=>x*[.95,.92,.90][i]);for(const[q,k]of[[1,o.L||'r'],[-1,o.R||'g']])if(k!=='0')this.cut('hand',{c,pose:k,sides:[q],mat:o.mat??M.skin,off:o.off||0,keep:o.keep,smooth:0});return this}
}
// a standing pose with the feet closer together and the knees straight, for somebody in a long robe: set it as def.idle
G.calm=(p,o={})=>({...p,fw:o.fw??-.12,h:[p.h?p.h[0]:0,o.y??0,p.h?p.h[2]:0],...o.p});
G.Human=Human;G.hum=(s,id,H)=>new Human(s,id,H);
// standing pieces to rest space, called by Skin.mesh()
G.toRest=s=>{const o=s.hum.o,b=s.k.single,A=V3(),X=V3();let r=0;const raw=s.raw.sort((a,c)=>a[0]-c[0]);for(let i=0;i<b.n;i++){while(r<raw.length&&i>=raw[r][1])r++;if(r<raw.length&&i>=raw[r][0])continue;const b0=s.b[i*3],b1=s.b[i*3+1],w=s.b[i*3+2];if((b0<3||b0>14)&&(b1<3||b1>14||w===0))continue;let x=0,y=0,z=0,nx=0,ny=0,nz=0;for(const[j,f]of[[b0,1-w],[b1,w]]){if(f<=0)continue;const p=b.p,n=b.nr;if(j<3||j>14){x+=p[i*3]*f;y+=p[i*3+1]*f;z+=p[i*3+2]*f;nx+=n[i*4]*f;ny+=n[i*4+1]*f;nz+=n[i*4+2]*f}else{A.set(p[i*3]-o.c[j][0],p[i*3+1]-o.c[j][1],p[i*3+2]-o.c[j][2]).applyQuaternion(o.bq[j]);x+=(A.x+o.b[j][0])*f;y+=(A.y+o.b[j][1])*f;z+=(A.z+o.b[j][2])*f;X.set(n[i*4],n[i*4+1],n[i*4+2]).applyQuaternion(o.bq[j]);nx+=X.x*f;ny+=X.y*f;nz+=X.z*f}}
  b.p[i*3]=x;b.p[i*3+1]=y;b.p[i*3+2]=z;const l=hyp(nx,ny,nz)||1;b.nr[i*4]=nx/l*127;b.nr[i*4+1]=ny/l*127;b.nr[i*4+2]=nz/l*127}}
// painted faces: one picture each, read when somebody with that face first appears
const FT={};G.faceTex=id=>{if(FT[id])return FT[id];const f=G.FACES[id],t=new T.Texture();t.flipY=false;t.colorSpace=T.NoColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true;t.ok=1;for(const o of t.w)o.uFr.value.w=1};im.src=f.u;t.w=[];return FT[id]=t};
G.faceOn=(own,h)=>{if(!h.face||!own.uFr)return;const f=G.FACES[h.face],t=G.faceTex(h.face);own.uFace.value=t;own.uFr.value.set(1/(f.w*h.H),1/(f.h*h.H),f.y*h.H,t.ok?1:0);if(!t.ok)t.w.push(own)};
// ---------- on the rig: small hooks in rig.js call these
const NX=15,NY=20,BX=.45,trunk=h=>{if(h.tb)return h.tb;const d=D,n=d.n,[a,e]=d.J.vr.shell,L=h.tb=[];for(let i=a;i<e;i+=5)for(const s of[0,n]){const k=(i+s)*3,y=h.sv[k+1];if(h.sN[k+2]>-.25||y<.60*h.H||y>.85*h.H)continue;const m=x=>x>2&&s?x+3:x,b0=m(d.bw[i*3]),b1=m(d.bw[i*3+1]),w=d.bw[i*3+2]/255;L.push([[h.sv[k],y,h.sv[k+2]-.012],[b0,b1,w]])}return L};
// how far back the clothes reach, over a net of places across the back: x from -BX to BX, y from the ground up to the shoulders
// Store each sample relative to its bones once, with no temporary vectors in the solver.
const backs=new WeakMap(),probe=V3();
function backSamples(h,geo){
  let a=backs.get(geo);if(a)return a;
  const L=trunk(h).concat(geo.hbk||[]);
  a=new Float64Array(L.length*9);
  for(let i=0;i<L.length;i++){
    const [p,w]=L[i],[b,d,f]=typeof w==='number'?[w,w,0]:w,u=h.c[b]||h.c[1],v=h.c[d]||h.c[1];
    a.set([b,p[0]-u[0],p[1]-u[1],p[2]-u[2],d,p[0]-v[0],p[1]-v[1],p[2]-v[2],f],i*9)
  }
  backs.set(geo,a);return a
}
G.backMap=(r,at)=>{
  if(r.bkg)return r.bkg;
  const h=r.hm,g=r.bkm||(r.bkm=new Float32Array(NX*NY)),s=r.s,cx=Math.cos(r.yaw),sx=Math.sin(r.yaw),a=backSamples(h,r.mesh.geometry);
  g.fill(9);g.H=h.H*.88;
  // Reuse the yaw, but keep both Rig.world transforms before blending the bones.
  for(let k=0;k<a.length;k+=9){
    let x=0,y=0,z=0;const f=a[k+8];
    if(f<1){
      const b=a[k];probe.set(a[k+1],a[k+2],a[k+3]).applyQuaternion(r.q[b]).add(r.pos[b]).multiplyScalar(s);
      x=(probe.x*cx+probe.z*sx+r.wx)*(1-f);y=(probe.y+r.wy)*(1-f);z=(-probe.x*sx+probe.z*cx+r.wz)*(1-f)
    }
    if(f>0){
      const b=a[k+4];probe.set(a[k+5],a[k+6],a[k+7]).applyQuaternion(r.q[b]).add(r.pos[b]).multiplyScalar(s);
      x+=(probe.x*cx+probe.z*sx+r.wx)*f;y+=(probe.y+r.wy)*f;z+=(-probe.x*sx+probe.z*cx+r.wz)*f
    }
    const dx=x-at.x,dz=z-at.z,i=Math.round(((dx*cx-dz*sx)/s/BX+1)/2*(NX-1)),j=Math.round((y-r.wy)/s/g.H*(NY-1)),q=(dx*sx+dz*cx)/s;
    // One column beyond either edge can still reach the grid.
    if(i< -1||i>NX)continue;
    const v=q+.012;
    for(let J=Math.max(0,j-1);J<=j+1&&J<NY;J++){
      const n=J*NX+i,h=J===j?q+0:v;
      if(i>0&&v<g[n-1])g[n-1]=v;
      if(i>=0&&i<NX&&h<g[n])g[n]=h;
      if(i<NX-1&&v<g[n+1])g[n+1]=v
    }
  }
  return r.bkg=g
};
G.backAt=(g,x,y)=>{
  const u=clamp((x/BX+1)/2*(NX-1),0,NX-1.001),v=clamp(y/g.H*(NY-1),0,NY-1.001),i=u|0,j=v|0,f=u-i,e=v-j,k=j*NX+i;
  let s=0,w=0,t;
  if(g[k]<9){t=(1-f)*(1-e);s+=g[k]*t;w+=t}
  if(g[k+1]<9){t=f*(1-e);s+=g[k+1]*t;w+=t}
  if(g[k+NX]<9){t=(1-f)*e;s+=g[k+NX]*t;w+=t}
  if(g[k+NX+1]<9){t=f*e;s+=g[k+NX+1]*t;w+=t}
  return w>.2?s/w:9
};
G.rigHuman=r=>{const h=r.hm=r.mesh.geometry.hum;G.faceOn(r.own,h);for(const i of LIMB)for(const j of[i,PAIR[i]])r.bind[j]=h.b[j];r.bind[2]=h.b[2];r.bq=[];for(const i of LIMB){r.bq[i]=h.iq[i];r.bq[PAIR[i]]=h.iq[PAIR[i]]}};
const S=V3(),W=V3(),F=V3(),Zt=V3(),X=V3(),Y=V3(),Z=V3(),P=V3(),Bl=V3(),qa=new Q(),m4=new T.Matrix4(),AX=V3(1,0,0),A0=Math.acos(.26);
// an arm with a shoulder that lifts, a forearm that turns and a fist closed on the haft. t: where the haft is held; bl: which way the haft points, or null for an empty hand
G.humArm=(r,b,sd,t,bl)=>{const d=r.d,q1=r.q[1],h=r.hm,s0=r.pos[b].set(sd*d.shw,d.sh-.18,d.shz||0).applyQuaternion(q1).add(r.pos[1]);
  // the shoulder blade follows a raised or far-reaching arm
  S.copy(t).sub(s0);const l=S.length()||1;S.divideScalar(l).applyQuaternion(qa.copy(q1).conjugate());const up=smooth(-.35,.95,S.y),fw=smooth(-.1,1,S.z)*smooth(.3,.62,l),H=h.H;P.set(-sd*(.008*up+.007*fw),.030*up,.014*fw-.004*up).multiplyScalar(H/1.9*1.25).applyQuaternion(q1);s0.add(P);
  // At full wind-up guide the hammer elbow outside the collar, keeping the grip fixed.
  let pole=V3P.set(sd*.40,-.70,-.7);
  if(sd<0&&d.swingElbow)pole.lerp(P.set(...d.swingElbow),smooth(-.24,-1.1,r.cur.c[1]));
  pole.applyQuaternion(q1);const fx=h.fist[0]*sd,fy=h.fist[1],fz=h.fist[2];
  if(!bl){r.two(b,s0,W.copy(t),d.ul,d.fl,pole,-1);r.q[b+2].copy(r.q[b+1]);return}
  Bl.copy(bl).normalize();const w=F.copy(t).sub(s0).normalize();W.copy(t).addScaledVector(w,fy);
  // the elbow swings out or in until the wrist can lie easy on the haft
  {const n=N1.copy(W).sub(s0),l0=n.length()||1e-4,L=Math.min(l0,(d.ul+d.fl)*.995);n.divideScalar(l0);const u=N2.copy(pole).addScaledVector(n,-pole.dot(n)).normalize(),v=N3.crossVectors(n,u),a=clamp((d.ul*d.ul-d.fl*d.fl+L*L)/(2*L),-d.ul,d.ul),ro=Math.sqrt(Math.max(0,d.ul*d.ul-a*a));let bf=0,bc=1e9;for(let i=-6;i<=6;i++){const f=i*.17,c=Math.cos(f)*ro,z=Math.sin(f)*ro;E0.copy(n).multiplyScalar(a).addScaledVector(u,c).addScaledVector(v,z);F.copy(n).multiplyScalar(L).sub(E0).normalize();const al=Math.acos(clamp(F.dot(Bl),-1,1)),er=Math.max(0,al-A0-.42,A0-.55-al);E0.applyQuaternion(qa.copy(q1).conjugate());const into=Math.max(0,-.015-sd*E0.x)*(E0.z>-.13?1:.4);const co=er*er*3+f*f*.22+into*into*160;if(co<bc){bc=co;bf=f}}const S0=r.swv||(r.swv={});const f=S0[b]=S0[b]==null?bf:S0[b]+(bf-S0[b])*.3;pole=V3P.copy(u).multiplyScalar(Math.cos(f)).addScaledVector(v,Math.sin(f))}
  for(let k=0;k<3;k++){r.two(b,s0,W,d.ul,d.fl,pole,-1);F.copy(r.pos[b+2]).sub(r.pos[b+1]).normalize();const c=F.dot(Bl);Z.set(0,0,1).applyQuaternion(r.q[b+1]);Zt.copy(Bl).addScaledVector(F,-c).addScaledVector(Z,.22);Zt.addScaledVector(F,-Zt.dot(F)).normalize();
    // turn of the forearm, as far as an arm goes
    X.crossVectors(Z,Zt);let tw=Math.atan2(-X.dot(F),Z.dot(Zt));tw=clamp(tw,-1.75,1.75);
    r.q[b+2].copy(r.q[b+1]);qa.setFromAxisAngle(Y.copy(F).negate(),tw);r.q[b+2].premultiply(qa);r.tw=tw;
    // the wrist gives a little, the rest is the haft lying slantwise in the hand
    const al=Math.acos(clamp(c,-1,1)),dv=clamp(al-A0,-.72,.6);qa.setFromAxisAngle(AX,-dv);r.q[b+2].multiply(qa);
    P.set(fx,fy,fz).applyQuaternion(r.q[b+2]);W.copy(t).sub(P)}
  r.two(b,s0,W,d.ul,d.fl,pole,-1);qa.setFromAxisAngle(Y.copy(r.pos[b+1]).sub(r.pos[b+2]).normalize(),r.tw*.5);const hq=HQ.copy(r.q[b+2]);r.q[b+1].premultiply(qa);r.q[b+2].copy(hq)};
const V3P=V3(),HQ=new Q(),N1=V3(),N2=V3(),N3=V3(),E0=V3();
}
