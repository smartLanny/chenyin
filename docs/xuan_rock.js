// 悬关: the face of the gorge, and what grows on it.
// the way 李唐 built a mountain: first the bones (beds of stone lying level, joints standing upright, blocks that have let go), then pigment laid on
// every ledge and left to run down, and last the axe-cut strokes, packed into the folds and kept off whatever the light is on
'use strict';
{
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const OCHRE=hex(0xa08c70),GREY=hex(0x857d72),HIGH=hex(0x73808a),FOOT=hex(0x6a5846),MAL=hex(0x5c8d72),MAL2=hex(0x48705a),AZU=hex(0x4a7fa2),UMBER=hex(0x3d3530),SOIL=hex(0x71694e);
const LT=(()=>{const l=hyp(-.62,.7,.52);return[-.62/l,.7/l,.52/l]})();
// the beds of the stone, thick and thin by turns
const SEAM=[-16,-9.6,-5.2,1.1,5.5,12.2,16.4,22.9,27.4,34.1,38.4,45.2,50,57,64,72],bedAt=(u,half)=>{let b=0;while(b<14&&SEAM[b+1]<=u)b++;let t=SEAM[b+1]-SEAM[b],v=(u-SEAM[b])/t;if(half){t/=2;v*=2;b+=20;if(v>=1){v-=1;b+=20}}return[b,v,t]};
// material 15 in gfx.js. ink: 0 bare stone .. 1 strokes laid one on the other
const FACE=ink=>14.75+clamp(ink)*.8125;
// the stones of one lattice: which upright block a spot belongs to, and how that block stands
const cells=(S,sd)=>(x,z,o)=>{const u=x/S,v=z/S,a=Math.floor(u),b=Math.floor(v);let d1=9,d2=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const p=a+i,q=b+j,dx=p+.12+.76*hash2(p*3+sd,q*7+1)-u,dz=q+.12+.76*hash2(p*5+2,q*3+sd)-v,d=dx*dx+dz*dz;if(d<d1){d2=d1;d1=d;o.p=p;o.q=q;o.dx=-dx*S;o.dz=-dz*S}else if(d<d2)d2=d}o.r=hash2(o.p*11+sd,o.q*13+5);o.e=(Math.sqrt(d2)-Math.sqrt(d1))*S;return o};
const small=cells(2.35,17),big=cells(6.4,43);

G.XROCK=(k,{F,terr})=>{
  // stone that turns its back on every spot one can ever look from is not worth carrying
  const EYE=[];for(const[x,z]of[[-68,-32],[-68,-16],[-46,46],[40,46],[44,-4],[17,-76],[-17,-76],[0,74]])for(const y of[-1,52])EYE.push(x,y,z);
  const seenBy=(P,Q)=>{const O=[];for(let f=0;f<Q.length;f+=4){const a=Q[f]*3,b=Q[f+1]*3,c=Q[f+2]*3,d=Q[f+3]*3,ux=P[c]-P[a],uy=P[c+1]-P[a+1],uz=P[c+2]-P[a+2],vx=P[d]-P[b],vy=P[d+1]-P[b+1],vz=P[d+2]-P[b+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=hyp(x,y,z)||1;for(let e=0;e<EYE.length;e+=3)if((x*(EYE[e]-P[a])+y*(EYE[e+1]-P[a+1])+z*(EYE[e+2]-P[a+2]))/l>-.8){O.push(Q[f],Q[f+1],Q[f+2],Q[f+3]);break}}return O};
  // hand a net of quads to the kit. faces that meet softly share a normal, faces that meet at an edge do not: the ink line falls on the edge and nowhere else
  const emit=(P,Q,paint,cs=.86,one,all)=>{Q=Q.length&&!all?seenBy(P,Q):Q;const nf=Q.length/4,nv=P.length/3,N=new Float32Array(nf*3),A=new Float32Array(nf),ct=new Int32Array(nv+1),cv=new Float32Array(nv*4);
    for(let f=0;f<nf;f++){const a=Q[f*4]*3,b=Q[f*4+1]*3,c=Q[f*4+2]*3,d=Q[f*4+3]*3,ux=P[c]-P[a],uy=P[c+1]-P[a+1],uz=P[c+2]-P[a+2],vx=P[d]-P[b],vy=P[d+1]-P[b+1],vz=P[d+2]-P[b+2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.sqrt(x*x+y*y+z*z)||1e-9;A[f]=l;N[f*3]=x/l;N[f*3+1]=y/l;N[f*3+2]=z/l;
      for(let e=0;e<4;e++){const p=Q[f*4+e],q=Q[f*4+(e+1&3)];ct[p+1]++;cv[p*4]+=P[q*3];cv[p*4+1]+=P[q*3+1];cv[p*4+2]+=P[q*3+2];cv[p*4+3]++}}
    for(let i=0;i<nv;i++)ct[i+1]+=ct[i];const at=ct.slice(),fl=new Int32Array(nf*4);for(let f=0;f<nf;f++)for(let e=0;e<4;e++)fl[at[Q[f*4+e]]++]=f;
    const seen=new Array(nv);
    for(let f=0;f<nf;f++){if(A[f]<1e-5)continue;const x=N[f*3],y=N[f*3+1],z=N[f*3+2],a=Q[f*4]*3,c=Q[f*4+2]*3,b=one||k.buf((P[a]+P[c])/2,(P[a+2]+P[c+2])/2),id=[0,0,0,0];
      for(let e=0;e<4;e++){const v=Q[f*4+e];let nx=0,ny=0,nz=0;for(let i=ct[v];i<ct[v+1];i++){const g=fl[i],w=N[g*3]*x+N[g*3+1]*y+N[g*3+2]*z;if(w>cs){nx+=N[g*3]*A[g];ny+=N[g*3+1]*A[g];nz+=N[g*3+2]*A[g]}}let l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;nx/=l;ny/=l;nz/=l;
        let hit=-1;const S=seen[v]||(seen[v]=[]);for(const s of S)if(s.b===b&&s.x*nx+s.y*ny+s.z*nz>.995){hit=s.i;break}
        if(hit<0){const px=P[v*3],py=P[v*3+1],pz=P[v*3+2],n=cv[v*4+3]||1,kv=((cv[v*4]/n-px)*nx+(cv[v*4+1]/n-py)*ny+(cv[v*4+2]/n-pz)*nz);const o=paint(px,py,pz,nx,ny,nz,kv,v);hit=b.v(px,py,pz,nx,ny,nz,o[0],o[1],o[2],FACE(o[3]),0);S.push({b,x:nx,y:ny,z:nz,i:hit})}id[e]=hit}
      // cut along the diagonal that keeps the stone convex
      const p=Q[f*4]*3,q=Q[f*4+1]*3,r=Q[f*4+2]*3,s=Q[f*4+3]*3,m=((P[p]+P[r]-P[q]-P[s])*x+(P[p+1]+P[r+1]-P[q+1]-P[s+1])*y+(P[p+2]+P[r+2]-P[q+2]-P[s+2])*z);if(m>=0)b.ix.push(id[0],id[1],id[2],id[0],id[2],id[3]);else b.ix.push(id[1],id[2],id[3],id[1],id[3],id[0])}
    return nf};
  // the pigments. v: how high in its bed (0 foot, 1 lip), r: the block's own shade, r2: the buttress
  const pig=(x,y,z,nx,ny,nz,kv,v,r,r2,sc=1)=>{const w=vnoise(x*.16+3,z*.16+y*.13),hi=smooth(16,44,y+(w-.5)*14),lo=smooth(9,-3,y+(w-.5)*5);let c=mix(mix(OCHRE,GREY,clamp(.25+(w-.35)*1.3)),HIGH,hi*.72);c=mix(c,FOOT,lo*.55);
    const li=clamp(nx*LT[0]+ny*LT[1]+nz*LT[2]),cav=clamp(kv*3.2/sc),cvx=clamp(-kv*3.2/sc),up=smooth(.42,.74,ny),dn=smooth(-.12,-.5,ny);
    c=mul(c,(.80+.32*r)*(1+.16*cvx-.42*cav));
    // green lies on the ledge, palest at the lip. below it the rain has left its own dark on some of the blocks, deepest at the top
    const g=mix(mix(MAL,MAL2,clamp(w*1.6-.3)),AZU,hi*.8),wet=r>.42&&r<.74?smooth(.12,.95,v)*.40:0;c=mul(c,1-wet*(1-up));c=mix(c,mul(g,.72),smooth(.80,1,v)*(1-up)*(r2>.4?.5:.2));c=mix(c,mul(mix(g,SOIL,smooth(.28,.6,vnoise(x*.27+9,z*.27))*.85),.94+.34*cvx-.45*cav),up);
    c=mix(c,UMBER,dn*.75);const seam=smooth(.2,.02,v)*(1-up);c=mul(c,1-.42*seam);
    c=mul(c,1-.17*smooth(.55,.95,li)*(1-up)); // what the moon falls on squarely would otherwise turn into bare paper
    let ink=.20+1.0*cav+.55*seam+.55*wet+.40*(1-smooth(.15,.75,li))-.5*cvx+(vnoise(x*.21+31,y*.12+z*.21)-.5)*1.1+(r<.36?-.34:r>.8?.2:0);ink=ink*(1-.7*up)+dn*.4+(sc>1?.16:0);return[c[0],c[1],c[2],ink]};

  // ------------------------------------------------------------------------ the face itself
  // hold: places where something is fixed to the rock, [x,y,z]: there it stays where it was
  const cliff=(hold,TL)=>{const line=(a,b,f)=>{const L=[];for(let v=a;v<b;v+=f(v))L.push(v);L.push(b);return L};
    const X=line(-60,60,x=>x>-29&&x<31?.8:2.2),Z=line(-92,66,z=>z<-35?2.3:z<31?.98:2),Y=line(-4.6,66,y=>y<36?1.14:2.4),nx=X.length,nz=Z.length,ny=Y.length,nc=nx*nz;
    const H=new Float32Array(nc),KP=new Uint8Array(nc),GR=new Float32Array(nc),WL=new Float32Array(nc),SM=new Float32Array(nc),SR=new Float32Array(nc),BR=new Float32Array(nc),BH=new Int32Array(nc),HF=new Uint8Array(nc),f=new Float32Array(nc*ny),lo=new Int16Array(nc),hi=new Int16Array(nc);
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)H[j*nx+i]=terr(X[i],Z[j],1);
    // where the beams of a hanging box are let in, the stone stays
    for(const q of hold)if(q[3])for(let j=0;j<nz;j++)if(Math.abs(Z[j]-q[2]+1)<1.3)for(let i=0;i<nx;i++)if(Math.abs(X[i]-q[0])<1.9)KP[j*nx+i]=1;
    const FB=new Float64Array(F.length*4);F.forEach((q,e)=>FB.set(q.t==='s'?[Math.min(q.x0,q.x1)-q.w-4.6,Math.max(q.x0,q.x1)+q.w+4.6,Math.min(q.z0,q.z1)-q.w-4.6,Math.max(q.z0,q.z1)+q.w+4.6]:[q.x-(q.r||q.hw)-4.6,q.x+(q.r||q.hw)+4.6,q.z-(q.r||q.hd)-4.6,q.z+(q.r||q.hd)+4.6],e*4));
    const o={},o2={},XI=new Int16Array(G.VX.nx);for(let i=0,a=0;i<XI.length;i++){const x=G.VX.x0+(i+.5)*.5;while(a<nx-1&&Math.abs(X[a+1]-x)<Math.abs(X[a]-x))a++;XI[i]=a}
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const n=j*nx+i,a=Math.max(0,i-2),b=Math.min(nx-1,i+2),c=Math.max(0,j-2),d=Math.min(nz-1,j+2),gx=(H[j*nx+b]-H[j*nx+a])/(X[b]-X[a]),gz=(H[d*nx+i]-H[c*nx+i])/(Z[d]-Z[c]),sl=Math.sqrt(gx*gx+gz*gz),x=X[i],z=Z[j];
      GR[n]=1/Math.sqrt(1+sl*sl);const w=WL[n]=smooth(.13,.3,sl);HF[n]=sl<.62?1:0;small(x,z,o);big(x+o.dx*.0,z,o2);SR[n]=o.r;BR[n]=o2.r;BH[n]=(o2.p*73+o2.q*179)|0;const ta=hash2(o.p*7+3,o.q*5+9)*TAU;
      SM[n]=[-1.0,-.5,-.1,.12][o.r*4|0]+(o.dx*Math.cos(ta)+o.dz*Math.sin(ta))*.32+[-.9,-.3,.1][o2.r*3|0]-.6*(1-smooth(.05,.6,o.e))*(o.r<.7?1:.3)+.2;
      // who walks by here, and how high
      const nr=[];for(let e=0;e<F.length;e++){if(x<FB[e*4]||x>FB[e*4+1]||z<FB[e*4+2]||z>FB[e*4+3])continue;const q=F[e],g=q.t==='s'?clamp(((x-q.x0)*(q.x1-q.x0)+(z-q.z0)*(q.z1-q.z0))/((q.x1-q.x0)**2+(q.z1-q.z0)**2)):0,m=q.t==='s'?hyp(x-lerp(q.x0,q.x1,g),z-lerp(q.z0,q.z1,g))-q.w:q.t==='c'?hyp(x-q.x,z-q.z)-q.r:Math.max(Math.abs(x-q.x)-q.hw,Math.abs(z-q.z)-q.hd);if(m<4.6){const h=q.t==='s'?lerp(q.y0,q.y1,g):q.y;nr.push(m,h);if(!q.nd&&m<2.4)nr.push(100+m,h)}}
      for(let i=0;i<hold.length;i++){const q=hold[i],e=Math.max(Math.abs(q[0]-x)-1.3,Math.abs(q[2]-z)-1.7,0);if(e<2)nr.push(-9-e,q[1])}
      const rm=hash2(BH[n],3),g=GR[n];let a0=ny,b0=-1;
      for(let k=0;k<ny;k++){const y=Y[k];let s=(y-H[n])*g;if(s<1.3&&s>-6){let D;if(w>.02){let[b,v,bt]=bedAt(y-(rm-.5)*1.5,HF[n]);const h1=hash2(BH[n]+b*7,b*31+2),h2=hash2((o.p*19+o.q*83)|0,b*5+1),th=bt/5.4;
            // each bed stands plumb under its own lip, so where the hill only leaned there is now a wall and a ledge
            D=.55*smooth(.3,.6,g)*WL[n]-(1-v)*bt*g*.97+(SM[n]-(h1-.2)*.6-.5*(.3+h1)*(1-smooth(0,.17,v))+.2*smooth(.8,.95,v)-(v<.3+.5*h2&&h2>.35?.8*h2:0))*(HF[n]?.6:1);
            D=D*w+(1-w)*((vnoise(x*.5,z*.5)-.5)*.5)}else D=(vnoise(x*.5,z*.5)-.5)*.5+(o.r>.84?.4*clamp(o.e*1.2):0);
          let lim=.9,mn=-5.6;for(let e=0;e<nr.length;e+=2){const m=nr[e],yy=nr[e+1];if(m<-8){const e=-9-m+Math.max(0,Math.abs(y-yy-.2)-1.1);lim=Math.min(lim,.02+e*.4);mn=Math.max(mn,-.22-e*1.6)}else if(m>90){if(y<yy-.5&&y>yy-13)mn=Math.max(mn,-1.1-Math.max(0,m-101)*1.6)}else if(y>yy-3&&y<yy+5.4)lim=Math.min(lim,.02+Math.max(0,m-1)*.3)}
          s-=D>lim?lim:D<mn?mn:D}
        f[n*ny+k]=s;if(s<0){b0=k}else if(a0===ny)a0=k}
      lo[n]=a0===ny?ny-1:a0;hi[n]=b0}
    // the lens hangs up to twelve metres from whoever walks here, on any side, and only the coarse stone (TL: its top for every 1.5 m, 80 by 112 from -60,-92) stops it. so whatever stands higher than that and can be reached from the road in a straight line is taken down
    if(TL){const E=[],cap=new Float32Array(nc).fill(99),R=12.8;
      for(const q of F){if(q.t==='s'){const l=hyp(q.x1-q.x0,q.z1-q.z0),m=Math.max(1,Math.round(l/2));for(let i=0;i<=m;i++)E.push(lerp(q.x0,q.x1,i/m),lerp(q.y0,q.y1,i/m)+1.35,lerp(q.z0,q.z1,i/m))}else if(q.z>-30){const a=q.t==='c'?q.r*.7:q.hw-.6,b=q.t==='c'?q.r*.7:q.hd-.6,m=Math.max(1,Math.round(a/1.6)),n=Math.max(1,Math.round(b/1.6));for(let i=0;i<=m;i++)for(let j=0;j<=n;j++)E.push(q.x+a*(i/m*2-1),q.y+1.35,q.z+b*(j/n*2-1))}}
      const D=G.VX.d,X0=G.VX.x0,Y0=G.VX.y0,Z0=G.VX.z0,NX=G.VX.nx,NZ=G.VX.nz,tall=(x,z)=>x<-60||x>=60||z<-92||z>=76?-99:TL[((z+92)/1.5|0)*80+((x+60)/1.5|0)];
      const free=(x,y,z,L)=>{for(let l=0;l<L.length;l++){const e=L[l],ex=E[e],ey=E[e+1],ez=E[e+2],dx=x-ex,dy=y-ey,dz=z-ez,d=Math.sqrt(dx*dx+dy*dy+dz*dz);if(d>R||dy>d*.87||dy<-d*.2)continue;const m=d/.45|0;let run=0,i=m+1;for(;i>1;i--){const t=i/m,a=ex+dx*t,b=ey+dy*t,c=ez+dz*t;if(a<-60||a>=60||c<-92||c>=76)continue;if(b<TL[((c+92)/1.5|0)*80+((a+60)/1.5|0)]||D[(((b-Y0)*2|0)*NZ+((c-Z0)*2|0))*NX+((a-X0)*2|0)]){if(++run>2)break}else run=0}if(i<2)return true}return false};
      for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){const n=j*nx+i,x=X[i],z=Z[j];if(hi[n]<0||KP[n])continue;const t=tall(x,z);if(Y[hi[n]]<t-1)continue;let k=0;while(Y[k+1]<t+.45)k++;const u=(t+.45-Y[k])/(Y[k+1]-Y[k]),lw=lerp(f[n*ny+k],f[n*ny+k+1],u)<0;let k1=k+1;while(k1<=hi[n]&&f[n*ny+k1]>.1)k1++;if(!lw&&k1>hi[n])continue;
        const L=[];for(let e=0;e<E.length;e+=3){const dx=E[e]-x,dz=E[e+2]-z;if(dx*dx+dz*dz<R*R&&E[e+1]>t-R)L.push(e)}if(!L.length)continue;if(lw&&free(x,t+.45,z,L)){cap[n]=t;continue}
        for(k=k1;k<=hi[n];k++){if(f[n*ny+k]>.1)continue;if(free(x,Y[k],z,L)){cap[n]=Y[k]-1;break}}}
      for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){const n=j*nx+i;if(!KP[n])cap[n]=Math.min(cap[n],cap[n-1]+1.5,cap[n+1]+1.5,cap[n-nx]+1.7,cap[n+nx]+1.7)}
      for(let n=0;n<nc;n++)if(cap[n]<90){let a0=ny,b0=-1;for(let k=0;k<ny;k++){const s=(Y[k]-cap[n])*.9,q=n*ny+k;if(s>f[q])f[q]=s;if(f[q]<0)b0=k;else if(a0===ny)a0=k}lo[n]=a0===ny?ny-1:a0;hi[n]=b0}}
    // one point in every cube the surface goes through
    const id=new Int32Array(nc*ny).fill(-1),P=[],C=[],nm=(a,b,c)=>(b*nx+a)*ny+c;
    for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const n=j*nx+i,k0=Math.max(0,Math.min(lo[n],lo[n+1],lo[n+nx],lo[n+nx+1])-1),k1=Math.min(ny-2,Math.max(hi[n],hi[n+1],hi[n+nx],hi[n+nx+1]));
      for(let k=k0;k<=k1;k++){const c=[f[n*ny+k],f[(n+1)*ny+k],f[(n+nx)*ny+k],f[(n+nx+1)*ny+k],f[n*ny+k+1],f[(n+1)*ny+k+1],f[(n+nx)*ny+k+1],f[(n+nx+1)*ny+k+1]];let m=0;for(let e=0;e<8;e++)if(c[e]<0)m|=1<<e;if(m===0||m===255)continue;let sx=0,sy=0,sz=0,q=0;
        for(let a=0;a<8;a++)for(let d=1;d<8;d<<=1){if(a&d)continue;const b=a|d;if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);sx+=(a&1)+(d===1?t:0);sz+=(a>>1&1)+(d===2?t:0);sy+=(a>>2&1)+(d===4?t:0);q++}
        id[n*ny+k]=P.length/3;P.push(lerp(X[i],X[i+1],sx/q),lerp(Y[k],Y[k+1],sy/q),lerp(Z[j],Z[j+1],sz/q));C.push(n)}}
    // what a terrace or a house covers is not drawn. (the stone for the lens is not in the grid yet)
    const Q=[],hid=a=>G.solid(P[a*3],P[a*3+1]+.1,P[a*3+2])&&G.solid(P[a*3],P[a*3+1]+.6,P[a*3+2]),quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;if(hid(a)&&hid(b)&&hid(c)&&hid(d))return;if(P[a*3+1]<-2.8&&P[c*3+1]<-2.8)return;fl?Q.push(a,b,c,d):Q.push(d,c,b,a)};
    for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){const n=j*nx+i,k0=Math.max(1,Math.min(lo[n],lo[n+1],lo[n+nx])-1),k1=Math.min(ny-2,Math.max(hi[n],hi[n+1],hi[n+nx])+1);
      for(let k=k0;k<=k1;k++){const s=f[n*ny+k]<0;if(s!==f[(n+1)*ny+k]<0&&(i<nx-2||s||[-nx,0,nx].some(q=>f[(n+1+q)*ny+k-1]<0||f[(n+1+q)*ny+k+1]<0))/* a flake of stone that only begins at the very rim would hang in the air */)quad(id[nm(i,j-1,k-1)],id[nm(i,j-1,k)],id[nm(i,j,k)],id[nm(i,j,k-1)],s);if(s!==f[(n+nx)*ny+k]<0)quad(id[nm(i-1,j,k-1)],id[nm(i,j,k-1)],id[nm(i,j,k)],id[nm(i-1,j,k)],s);if(s!==f[n*ny+k+1]<0)quad(id[nm(i-1,j-1,k)],id[nm(i-1,j,k)],id[nm(i,j,k)],id[nm(i,j-1,k)],s)}}
    // points along an edge are drawn level with one another, or every slanting edge would show the lattice it was found on
    {const S=new Float32Array(P.length/3*3);for(let f=0;f<Q.length;f++){const a=Q[f],b=Q[f&~3|(f+1&3)];S[a*3]+=P[b*3];S[a*3+1]+=P[b*3+2];S[a*3+2]++;S[b*3]+=P[a*3];S[b*3+1]+=P[a*3+2];S[b*3+2]++}for(let i=0;i<P.length/3;i++)if(S[i*3+2]){P[i*3]+=(S[i*3]/S[i*3+2]-P[i*3])*.42;P[i*3+2]+=(S[i*3+1]/S[i*3+2]-P[i*3+2])*.42}}
    const seamOf=(n,y)=>bedAt(y-(hash2(BH[n],3)-.5)*1.5,HF[n])[1];
    emit(P,Q,(x,y,z,a,b,c,kv,v)=>{const n=C[v];return pig(x,y,z,a,b,c,kv,WL[n]>.3?seamOf(n,y):.5,SR[n],BR[n])});
    // the light is worked out against the stone one sees, not against the coarser one the lens keeps clear of
    const air=()=>{const V=G.VX,d=k.air=V.d.slice(),YI=[];for(let e=0,q=0;e<V.ny;e++){const y=V.y0+(e+.5)*.5;while(q<ny-1&&Math.abs(Y[q+1]-y)<Math.abs(Y[q]-y))q++;YI.push(q)}
      for(let j=0,b=0;j<V.nz;j++){const z=V.z0+(j+.5)*.5;if(z<Z[1]||z>Z[nz-2])continue;while(b<nz-1&&Math.abs(Z[b+1]-z)<Math.abs(Z[b]-z))b++;for(let i=0;i<V.nx;i++){const n=b*nx+XI[i],x=V.x0+(i+.5)*.5;if(x<X[1]||x>X[nx-2]||hi[n]<0)continue;/* four metres down from the first gap is as deep as a feeler goes */const e0=Math.max(0,(Y[lo[n]]-4-V.y0)*2|0),e1=Math.min(V.ny-1,(Y[hi[n]]+1.3-V.y0)*2|0);for(let e=e0;e<=e1;e++)if(f[n*ny+YI[e]]<-.12){const q=(e*V.nz+j)*V.nx+i;d[q>>3]|=1<<(q&7)}}}};
    // where the ground is, nearest to y, straight up from here
    const col=(x,z)=>{let i=0,j=0;while(i<nx-1&&X[i+1]<x)i++;while(j<nz-1&&Z[j+1]<z)j++;if(i<nx-1&&x-X[i]>X[i+1]-x)i++;if(j<nz-1&&z-Z[j]>Z[j+1]-z)j++;return j*nx+i};
    const top=(x,z,y)=>{const o=col(x,z)*ny;let b=null,d=1e9;for(let q=0;q<ny-1;q++)if(f[o+q]<0&&f[o+q+1]>=0){const h=lerp(Y[q],Y[q+1],f[o+q]/(f[o+q]-f[o+q+1])),e=Math.abs(h-y);if(e<d){d=e;b=h}}return b};
    // ledges with a drop beside them, not too near where people walk: [x,y,z,which way the drop is,how far to the road]
    const ledges=(rn,max,gap,m0,m1)=>{const L=[];for(let t=0;t<9000&&L.length<max;t++){const i=3+rn()*(nx-6)|0,j=3+rn()*(nz-6)|0,x=X[i],z=Z[j];if(Math.abs(x)>38||z<-36||z>30)continue;const h=top(x,z,H[j*nx+i]-1);if(h===null||h<2)continue;let ok=1,near=99;for(const q of F){const g=q.t==='s'?clamp(((x-q.x0)*(q.x1-q.x0)+(z-q.z0)*(q.z1-q.z0))/((q.x1-q.x0)**2+(q.z1-q.z0)**2)):0,m=q.t==='s'?hyp(x-lerp(q.x0,q.x1,g),z-lerp(q.z0,q.z1,g))-q.w:q.t==='c'?hyp(x-q.x,z-q.z)-q.r:Math.max(Math.abs(x-q.x)-q.hw,Math.abs(z-q.z)-q.hd),y=q.t==='s'?lerp(q.y0,q.y1,g):q.y;if(h>y-6&&h<y+10)near=Math.min(near,m);if(m<m0&&h>y-7&&h<y+9||m<.6&&h<y)ok=0}if(!ok||near>m1)continue;if(L.some(l=>hyp(l[0]-x,l[2]-z,(l[1]-h)*.7)<gap))continue;let a=null,d=1.8,lv=0;for(let e=0;e<8;e++){const c=Math.cos(e*PI/4),s=Math.sin(e*PI/4),g=top(x+c*1.7,z+s*1.7,h-1.5);if(g===null)continue;if(Math.abs(g-h)<.55)lv++;if(h-g>d+(s>.5?-1:0)){d=h-g;a=e*PI/4}}if(a===null||lv<2)continue;L.push([x,h,z,a,near])}return L};
    // how deep in the stone a spot lies (below 0) or how far out; and the first stone one meets going into the hill
    const pl=(L,v)=>{let a=0,b=L.length-1;if(v<=L[0])return 0;if(v>=L[b])return b-1e-4;while(b-a>1){const c=a+b>>1;L[c]<=v?a=c:b=c}return a+(v-L[a])/(L[b]-L[a])};
    const at=(x,y,z)=>{const u=pl(X,x),v=pl(Y,y),w=pl(Z,z),i=u|0,k=v|0,j=w|0,a=u-i,b=v-k,c=w-j,g=(p,q)=>{const o=(q*nx+p)*ny+k;return lerp(f[o],f[o+1],b)};return lerp(lerp(g(i,j),g(i+1,j),a),lerp(g(i,j+1),g(i+1,j+1),a),c)};
    const wall=(x,y,z,far=7)=>{if(at(x,y,z)<0)return null;for(let d=.3;d<far;d+=.3)if(at(x,y,z-d)<0){let a=d-.3,b=d;for(let i=0;i<5;i++){const m=(a+b)/2;at(x,y,z-m)<0?b=m:a=m}const q=z-b,e=.5,gx=at(x+e,y,q)-at(x-e,y,q),gy=at(x,y+e,q)-at(x,y-e,q),gz=at(x,y,q+e)-at(x,y,q-e),l=hyp(gx,gy,gz)||1;return[x,y,q,gx/l,gy/l,gz/l]}return null};
    return{f,X,Y,Z,nx,ny,nz,air,top,ledges,at,wall,col,H,WL,nf:Q.length/4}};
  // ------------------------------------------------------------------------ a single peak standing in the water: upright blocks round a core, each bed set back a little on the one below but never all the way round, some blocks broken off short
  const peak=(x,y,z,h,r,sd,far=0,cs)=>{const q=RNG(sd*97+5),lx=(q()-.5)*r*.7,lz=(q()-.5)*r*.7,wa=.78+q()*.2,ns=far>=1?7:far?11:12,pp=far?1:2,A=[];let s=0;for(let i=0;i<ns;i++){const w=.35+q()*1.2;A.push({w,o:[.04,-.03,-.10,-.20][q()*4|0],r:q(),r2:q(),sh:i%4===sd%4?2:.42+q()*.5,dy:q()-.5,t:(q()-.5)*.13});s+=w}let a=q()*TAU;for(const b of A){b.a0=a;a+=b.w/s*TAU;b.a1=a}
    const P=[],Q=[],V=[],n=ns*pp,y0=Math.max(y,-4),ring=(f,yf,v)=>{const o=P.length/3;for(const b of A)for(let i=0;i<pp;i++){const an=pp<2?b.a0:lerp(b.a0,b.a1,i?.96:.10),yy=yf(b),t=clamp((yy-y)/h),R=f(b,t,i-.5);P.push(x+lx*t*t+Math.cos(an)*R,yy,z+lz*t*t+Math.sin(an)*R);V.push(v,b.r,b.r2)}return o},sew=(o,p)=>{for(let i=0;i<n;i++){const j=(i+1)%n;Q.push(o+j,o+i,p+i,p+j)}};
    // narrower as it goes up, and shouldered: past its own height a block falls back to the core
    const lean=q()*TAU,slim=.16+q()*.22,pr=t=>(t<.18?1.10-.8*t:lerp(.955,wa,smooth(.18,.45,t)))*(t>.40?1-(1-slim)*Math.pow((t-.40)/.60,1.9+wa):1),R=(b,t,u,k=0)=>Math.max(.10*r,r*(pr(t)+b.o*(1-t*.5)+k+b.t*u)*(1-.36*smooth(b.sh,b.sh+.12,t)));let last=-1;
    if(far>=1){for(const t of[0,.3,.46,.6,.72,.83,.92,.985]){const yt=y+h*t;if(t<.4&&y+h*[0,.3,.46][[0,.3,.46].indexOf(t)+1]<y0)continue;const o=ring((b,tt)=>R(b,tt,0,(hash2((b.r*997)|0,t*50)-.5)*.12),b=>Math.max(y0-1,yt+(t>.2&&t<.95?b.dy*h*.08:0)),t);if(last>=0)sew(last,o);last=o}}
    else{const nb=Math.max(3,Math.round(h/8.5));for(let e=0;e<nb;e++){const jt=e?(hash2(sd*7,e)-.5)*.5:0,ya=y+h*(e+jt)/nb,yb=y+h*(e+1+(e<nb-1?(hash2(sd*7,e+1)-.5)*.5:-.06))/nb,T=yb-ya;if(yb<y0+1)continue;const tm=clamp((lerp(ya,yb,.4)-y)/h);
      for(const[v,kk]of e<nb-1?[[0,-.055],[.12,.0],[.96,.02]]:[[0,-.04],[.12,.0],[.55,.0],[.9,-.02],[1.06,-.05]]){const m=v>.5?e+1:e,in_=v<.1||v>.9&&e<nb-1,o=ring((b,t,u)=>R(b,lerp(t,tm,e<nb-1?.55:.1),u,(in_&&m&&hash2((b.r2*997)|0,m*3+1)>.52?0:kk)+(hash2((b.r*997)|0,e)-.5)*.08),b=>Math.max(y0-1,lerp(ya,yb,v)+(m>0&&m<nb?hash2((b.r*997)|0,m*5+2)-.5:0)*h/nb*(far?.6:.9)),v);if(last>=0)sew(last,o);last=o}}}
    // the crown: a cushion of green, and in the middle of it where a pine may stand
    {const c=P.length/3;P.push(x+lx,y+h+.1,z+lz);V.push(.99,.5,.5);for(let i=0;i<n;i++)Q.push(last+(i+1)%n,last+i,c,c)}
    const C=cs&&cs.map(hex);
    emit(P,Q,far>=1?(px,py,pz,nx,ny,nz,kv,i)=>{const t=clamp((py-y)/h),up=smooth(.30,.7,ny),c=mul(mix(mix(C[0],C[2],smooth(.45,1,t)*.6),mix(C[1],C[2],smooth(.45,.95,t)),up),(.84+.24*V[i*3+1])*(.84+.26*t));return[c[0],c[1],c[2],.05]}:(px,py,pz,nx,ny,nz,kv,i)=>pig(px,py,pz,nx,ny,nz,kv,V[i*3],V[i*3+1],V[i*3+2],1.6),far>=1?.80:.955,k.buf(x,z));
    return[x+lx,y+h,z+lz]};

  // ------------------------------------------------------------------------ what grows
  // one wheel of needles: six flat triangles, the needles themselves are drawn in gfx.js (material 10 on cloth). n: which way it faces. red and green say where on the wheel
  const wheel=(c,n,r,tone,sd,sw,mat=10,hump=.24)=>{const l=hyp(...n)||1;n=n.map(v=>v/l);let u=Math.abs(n[1])>.9?[1,0,0]:[n[2],0,-n[0]];const d=u[0]*n[0]+u[1]*n[1]+u[2]*n[2];u=u.map((v,i)=>v-n[i]*d);const m=hyp(...u)||1;u=u.map(v=>v/m);const w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],b=k.buf(c[0],c[2],true);
    let L=[n[0]*.6,n[1]*.6+.62,n[2]*.6];const e=hyp(...L);L=L.map(v=>v/e);const M=mat+((sd%14+14)%14-4)/16,o=b.v(c[0]+n[0]*r*hump,c[1]+n[1]*r*hump,c[2]+n[2]*r*hump,L[0],L[1],L[2],.5,.5,tone,M,sw);
    for(let i=0;i<6;i++){const a=i/6*TAU+sd,C=Math.cos(a)*1.155,S=Math.sin(a)*1.155;b.v(c[0]+(u[0]*C+w[0]*S)*r,c[1]+(u[1]*C+w[1]*S)*r,c[2]+(u[2]*C+w[2]*S)*r,L[0],L[1],L[2],.5+Math.cos(a)*.5,.5+Math.sin(a)*.5,tone,M,sw)}for(let i=0;i<6;i++)b.ix.push(o,o+1+i,o+1+(i+1)%6)};
  // a flat cloud of them, the way they lie one above the other on an old tree
  const cloud=(c,r,q,s,far)=>{const sw=.05+.03*s;const put=(ro,a,rt,t)=>{const x=Math.cos(a),z=Math.sin(a);wheel([c[0]+x*ro*r,c[1]+.20*r*(1-ro*ro*1.5)+(q()-.5)*.05*r,c[2]+z*ro*r],[x*ro*.95+(q()-.5)*.25,1-.35*ro,z*ro*.95+(q()-.5)*.25],rt*r,t,q()*14|0,sw)};const a0=q()*TAU;
    if(far){put(0,0,.66,.62);for(let i=0;i<4;i++)put(.55,a0+i*TAU/4,.60,.40+.2*q());return}
    const n2=9+Math.round(r*1.4);for(let i=0;i<n2;i++)put(.80+.20*q(),a0+(i+q()*.5)*TAU/n2,.29+.08*q(),.24+.24*q());for(let i=0;i<6;i++)put(.42+.12*q(),a0+.4+i*TAU/6,.34,.46+.2*q());put(.05,0,.36,.72)};
  const BK=0x6a5648;
  // bones of four trees, in a plane that points away from the rock: trunk, then for every cloud [x,y,out of the plane,radius,the joint it grows from]
  const TREE=[
   {t:[[0,-.5],[.12,.55],[-.08,1.2],[.42,1.85],[1.15,2.12],[1.75,2.02],[2.3,2.25]],c:[[2.4,2.42,.1,.92,6],[1.45,2.72,-.45,.78,4],[.35,2.85,.15,.95,3],[-.95,2.05,.25,.72,2],[1.3,1.62,.7,.62,4]]},
   {t:[[0,-.5],[.1,.65],[-.28,1.45],[.18,2.2],[-.02,2.95],[.3,3.6]],c:[[.35,3.82,0,.72,5],[-.78,3.18,.3,.76,4],[.92,2.88,-.25,.86,3],[-1.05,2.05,-.2,.72,2],[1.12,1.85,.35,.74,3],[.1,3.35,-.5,.55,4]]},
   {t:[[0,-.4],[.35,.3],[.95,.5],[1.45,.12],[1.85,-.6],[2.4,-.95],[2.95,-.8]],c:[[3.05,-.62,0,.84,6],[2.15,-.28,.42,.70,4],[1.2,.88,-.2,.84,2],[.2,1.05,.3,.62,1],[2.5,-1.35,-.35,.58,5]]},
   {t:[[0,-.5],[.38,.7],[.16,1.6],[.82,2.3],[.62,3.15],[.86,3.75],[.8,4.15]],c:[[2.5,2.35,.1,.82,3],[1.65,2.95,-.35,.70,3],[-.62,2.25,.2,.76,2],[.18,3.25,.4,.62,4]]}];
  const pine=(x,y,z,s,a,sd=1,far=0,kind=((sd%4)+4)%4)=>{const q=RNG(sd*31+7),dx=Math.cos(a),dz=Math.sin(a),T=TREE[kind],W=(u,v,w=0)=>[x+(u*dx-w*dz)*s,y+v*s,z+(u*dz+w*dx)*s],J=T.t.map(p=>[p[0]+(q()-.5)*.12,p[1]+(q()-.5)*.1,(q()-.5)*.3]);const c=hex(BK);
    k.tube(J.map(p=>W(...p)),.17*s,far?4:7,c,10.5,{rf:t=>1.25-1.0*Math.pow(t,.8)});
    // it holds on to the stone with its roots
    if(!far)for(let i=0;i<4;i++){const b=i/4*TAU+q()*.9,l=.36+q()*.34;k.tube([W(0,.12,0),W(Math.cos(b)*l*.45,.10,Math.sin(b)*l*.45),W(Math.cos(b)*l,-.28,Math.sin(b)*l),W(Math.cos(b)*l*1.25,-.85,Math.sin(b)*l*1.25)],.085*s,4,c,10.5,{rf:t=>1.1-.8*t})}
    for(const[u,v,w,r,j]of T.c){const o=J[j],e=[u,v-.05*r,w],m=[lerp(o[0],e[0],.55)+(q()-.5)*.1,lerp(o[1],e[1],.3)+.06,lerp(o[2],e[2],.6)];k.tube([W(...o),W(...m),W(...e)],.06*s,far?3:4,c,10.5,{rf:t=>1.15-.75*t});cloud(W(u,v,w),r*s,q,s,far)}};
  // blades out of a crack: half a wheel, standing up
  const tuft=(x,y,z,nx,nz,r,sd)=>{const q=RNG(sd*13+1);for(let i=0;i<2;i++)wheel([x+(q()-.5)*r*.5,y+r*.12,z+(q()-.5)*r*.5],[nx+(q()-.5)*1.4,.55,nz+(q()-.5)*1.4],r*(.8+q()*.4),.35+q()*.4,(sd+i*5)|0,.25,11,.1)};
  // a block that came off the face, lying where it stopped
  const block=(x,y,z,r,sd)=>{const q=RNG(sd*41+9),n=5+(sd%2),P=[],Q=[],a0=q()*TAU,h=r*(.8+q()*.7),sx=.75+q()*.5,tx=(q()-.5)*.5,tz=(q()-.5)*.5,J=[];for(let i=0;i<n;i++)J.push([a0+(i+q()*.55)/n*TAU,.8+q()*.35,q()]);for(const[v,m]of[[-.35,1.0],[.55,1.04],[.86,.78]])for(const[a,b,c]of J)P.push(x+Math.cos(a)*r*b*m*sx+tx*v*r,y+h*(v+(v>0?(c-.5)*.34:0)),z+Math.sin(a)*r*b*m+tz*v*r);for(let e=0;e<2;e++)for(let i=0;i<n;i++){const j=(i+1)%n;Q.push(e*n+j,e*n+i,e*n+n+i,e*n+n+j)}P.push(x+tx*r,y+h*.98,z+tz*r);for(let i=0;i<n;i++)Q.push(2*n+(i+1)%n,2*n+i,3*n,3*n);const c=q();emit(P,Q,(px,py,pz,nx,ny,nz,kv)=>{const o=pig(px,py,pz,nx,ny,nz,kv*.6,.5,c,.3,.8);return[o[0]*.76,o[1]*.76,o[2]*.76,o[3]+.22]},.88)};
  // ------------------------------------------------------------------------ and the small things: grass in the cracks, fallen blocks, and what is left of the older roads
  const bits=RK=>{const q=RNG(207),o={vox:false};
    RK.ledges(q,64,1.5,.7,8).forEach((l,i)=>{tuft(l[0],l[1],l[2],Math.cos(l[3]),Math.sin(l[3]),.34+q()*.34,i);if(i%3===0)tuft(l[0]+.5,l[1]-.05,l[2]+.3*(q()-.5),Math.cos(l[3]),Math.sin(l[3]),.26+q()*.2,i+50)});
    RK.ledges(q,34,2.6,1.5,11).forEach((l,i)=>block(l[0]-Math.cos(l[3])*.7,l[1],l[2]-Math.sin(l[3])*.7,.32+q()*q()*.75,i));
    for(let i=0,n=0;i<900&&n<44;i++){const g=F[q()*F.length|0],t=q(),x=(g.t==='s'?lerp(g.x0,g.x1,t):g.x+(q()-.5)*14)+(q()-.5)*3,z=g.t==='s'?lerp(g.z0,g.z1,t):g.z-(g.hd||g.r)-.3,w=RK.wall(x,(g.t==='s'?lerp(g.y0,g.y1,t):g.y)-1.5+q()*6,z,8);if(!w||Math.abs(w[4])>.5||hyp(x-w[0],z-w[2])<.8)continue;tuft(w[0]-w[3]*.05,w[1],w[2]-w[5]*.05,w[3]*1.6,w[5]*1.6,.24+q()*.26,n);n++}
    // before this road there was another, a little higher; before that, one lower down. square holes in the stone, and in some of them the end of a beam
    for(const g of F){if(g.t!=='s'||g.area!=='plank'&&g.area!=='inn'&&!(g.area==='niche'&&g.y1>9)&&!(g.area==='stilt'&&g.y1>10))continue;for(const[up,len]of[[3.1,.7],[-2.9,1.1]]){const m=Math.floor(g.l/1.55);let run=0;for(let i=0;i<=m;i++){const t=i/m,x=lerp(g.x0,g.x1,t),y=lerp(g.y0,g.y1,t)+up+Math.sin(t*5+g.x0)*.35,w=RK.wall(x,y,lerp(g.z0,g.z1,t)-1.2,6);if(!w||Math.abs(w[4])>.55||w[5]<.25){run=0;continue}const a=Math.atan2(w[3],w[5]);k.at(w[0],w[1],w[2],a,()=>{k.box(0,-.17,-.16,.34,.34,.44,0x16130f,0,{vox:false,j:.1});
        if(q()<.40){const l=len*(.45+q()*.9);k.tube([[0,0,-.2],[(q()-.5)*.08,-.02,l*.6],[(q()-.5)*.16,-.05-q()*.16*l,l]],.12,5,[0x4a3629,0x3b2f29,0x57473a][q()*3|0],4,{rf:t=>t>.9?.55:1});run++}else run=0;
        // two beams side by side may still be holding up a board or two
        if(run>1&&q()<.8){run=0;k.box(-.75*Math.sign(g.x1-g.x0),.12,.42,1.7,.06,.24,0x5d4b3d,4,{vox:false,j:.15});if(q()<.6)k.at(-.8*Math.sign(g.x1-g.x0),.18,.72,(q()-.5)*.5,()=>k.box(0,0,0,1.5,.06,.22,0x4f4035,4,{vox:false,j:.15}))}
        if(i%2&&up<0)k.box(.05,-1.5,-.18,.26,.26,.42,0x16130f,0,o)})}}}
  };
  return{emit,pig,cliff,peak,pine,tuft,wheel,block,bits,FACE};
};
}
