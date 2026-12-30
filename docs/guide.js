// 阿应: a clay attendant fired to answer for somebody who never came. she keeps the register in the hub and lays colour back on people
'use strict';
{
const T=THREE,{B,M}=G.parts,MO=G.MONSTERS;
const CLAY=0xb06a45,CREAM=0xf6ead2,CREAM2=0xcdb78f,TERRA=0xd67a45,TERRA2=0xa2532f,INKC=0x262029,INK2=0x2b2630,GOLD=0xa87a34,GOLD2=0xdcb468,JADE=0x5f9a83,JADE2=0x9cc4a8,SKIN=0xffdecb,VERM=0xa8552f,ROSE=0xb8452f;
const HR=1.07,HK=HR/1.28,HR0=0xb86b4a,HR1=0xd89068,HR2=0xf2be9a,FP3=y=>[.124*HK,y+.202*HR,-.044];
// bones past the common eighteen. a phone may stop at 256 rows of numbers for one figure, so there must not be more than 74 in all
const FB={sway:18,book:19,page:20};const CH0=21;
// hair: root, step, joints. five down the back, one before each ear
const CHAINS=[[-.0736,.100,-.088,.165,5],[-.040,.100,-.132,.172,5],[0,.100,-.146,.178,5],[.040,.100,-.132,.172,5],[.0736,.100,-.088,.165,5],[-.0803,.084,.012,.106,4],[.0803,.084,.012,.106,4]];
// the two ends of the shawl, hung from the crook of each arm: bone, offset there, step, joints
const CAPE=[[.10,.236,.166,.006],[.212,.220,.150,.008],[.285,.188,.128,.004],[.334,.142,.098,-.003],[.40,.080,.074,-.006]];
const SHAWL=[[3,.078,-.205,-.020,.130,5],[6,-.078,-.205,-.020,.122,5]];
// the great sleeves: a joint that lies along each forearm, and three below the wrist that hang from it
const SLV=[[.050,.155,3],[.050,.155,3]];
const NB=CH0+CHAINS.reduce((a,c)=>a+c[4],0)+SHAWL.reduce((a,c)=>a+c[5],0)+SLV.reduce((a,c)=>a+c[2],0)+2,SA=[NB-2,NB-1];
const nz=v=>{const l=hyp(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],ad=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sb=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],H=c=>typeof c==='number'?hex(c):c;
// FAR: the same figure built for when she is a hand high on the screen. fewer strands, so the ink has fewer edges to find
let FAR=0,FARGEO=null;
const cat=(P,n)=>{const o=[],m=P.length-1;for(let i=0;i<=n;i++){const u=i/n*m,k=Math.min(m-1,u|0),t=u-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(m,k+2)];o.push(b.map((_,q)=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)))}return o};
const key=(L,x)=>{let i=0;while(i<L.length-2&&x>L[i+1][0])i++;const A=L[i],D=L[i+1],p=L[Math.max(0,i-1)],q=L[Math.min(L.length-1,i+2)],h=D[0]-A[0]||1,t=clamp((x-A[0])/h);return A.map((v,k)=>{if(!k)return x;const m0=(D[k]-p[k])/(D[0]-p[0]||1)*h,m1=(q[k]-v)/(q[0]-A[0]||1)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*v+(t3-2*t2+t)*m0+(-2*t3+3*t2)*D[k]+(t3-t2)*m1})};
// any surface given as a function of two numbers. normals are taken from the function, so neighbouring strips meet without a seam
const surf=(K,nu,nv,f,c,mat,o={})=>{if(nu>8)nu=Math.ceil(nu*(FAR?.45:.68));if(nv>6)nv=Math.ceil(nv*(FAR?.4:.62));const b=K.single,s=b.n,e=1e-3,sg=(o.flip?-1:1)*(o.rv?-1:1),u0=o.u0??0,u1=o.u1??1,v0=o.v0??0,v1=o.v1??1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=lerp(u0,u1,i/nu),v=lerp(v0,v1,j/nv),p=f(u,v),a=sb(f(u+e,v),f(u-e,v)),d=sb(f(u,v+e),f(u,v-e));let n=cr(a,d);const l=hyp(...n);n=l>1e-12?n.map(x=>x/l*sg):[0,1,0];const q=typeof c==='function'?c(u,v,p):c;const sw=o.sway?o.sway(u,v):0;b.v(p[0],p[1],p[2],n[0],n[1],n[2],q[0],q[1],q[2],mat,sw);if(o.tu)lay(b.n-1,...o.tu(u,v))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s+j*(nu+1)+i;b.ix.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}};
// a lock of hair, a ribbon, a petal: a lens-shaped tapering strip that lies along `out`
const lock=(K,pts,o={})=>{if(FAR)o={...o,groove:o.groove?.001:0};const n=Math.max(4,Math.ceil((o.n||pts.length*3)*(FAR?.36:.58))),P=cat(pts,n),w=o.w||(t=>.012),th=o.th??.35,half=o.groove?1:0,seg=half?FAR?5:o.seg>16?10:o.seg>9?7:5:Math.max(4,Math.round((o.seg||8)*.72)),c0=H(o.c0??HR0),c1=H(o.c1??HR1),c2=H(o.c2??o.c1??HR2),mat=o.mat??M.skin,b=K.single,s=b.n;const F=P.map((p,i)=>{const t=nz(sb(P[Math.min(n,i+1)],P[Math.max(0,i-1)]));let y=typeof o.out==='function'?o.out(p,i/n):o.out||[0,0,1];y=nz(ad(y,t,-dt3(y,t)));return{p,t,y,x:cr(y,t)}});
  for(let i=0;i<=n;i++){const t=i/n,{p,x,y}=F[i],W=w(t),D=W*(typeof th==='function'?th(t):th),k=o.tw?o.tw*t:0,cq=t<.5?mix3(c0,c1,t*2):mix3(c1,c2,t*2-1);for(let q=0;q<=seg;q++){const a=(half?-.32+q/seg*(PI+.64):q/seg*TAU)+k,ca=Math.cos(a),sa=Math.sin(a),g=o.groove?1+o.groove*.4*Math.cos(a*6+t*3):1,nn=nz([x[0]*ca*th+y[0]*sa,x[1]*ca*(o.thn||.5)+y[1]*sa,x[2]*ca*(o.thn||.5)+y[2]*sa]),sh=(1-.22*(1-Math.max(0,sa))*(o.shade??1))*(o.groove?1+o.groove*1.6*Math.cos(a*6+t*3):1)*(o.hl?1+o.hl*ga(t-.40,.13)*Math.max(0,sa):1);b.v(p[0]+(x[0]*ca*W+y[0]*sa*D)*g,p[1]+(x[1]*ca*W+y[1]*sa*D)*g,p[2]+(x[2]*ca*W+y[2]*sa*D)*g,nn[0],nn[1],nn[2],cq[0]*sh,cq[1]*sh,cq[2]*sh,mat,o.sway?o.sway*t*t:0);if(o.uv){const[tx,u0,v0,u1,v1]=o.uv,k2=.5-.5*ca;o.along?lay(b.n-1,tx,lerp(u0,u1,t),lerp(v0,v1,k2)):lay(b.n-1,tx,lerp(u0,u1,k2),lerp(v0,v1,t))}}}
  for(let i=0;i<n;i++)for(let q=0;q<seg;q++){const a=s+i*(seg+1)+q;b.ix.push(a,a+1,a+seg+2,a,a+seg+2,a+seg+1)}
  if(o.cap!==0&&!half)for(const e of[0,n]){const f=F[e],c=e?c2:c0,z=b.v(...ad(f.p,f.t,(e?1:-1)*w(e/n)*.3),...f.t.map(v=>v*(e?1:-1)),...c,mat,0);for(let q=0;q<seg;q++)b.ix.push(z,s+e*(seg+1)+q,s+e*(seg+1)+q+1)}};
const ball=(K,x,y,z,r,c,mat,sy=1)=>surf(K,r<.0068?6:10,r<.0068?4:7,(u,v)=>{const a=u*TAU,q=(v*.998+.001)*PI;return[x+Math.cos(a)*Math.sin(q)*r,y-Math.cos(q)*r*sy,z+Math.sin(a)*Math.sin(q)*r]},H(c),mat,{flip:1});
// ---------- the painted sheets. each piece is laid on by its own two numbers: across, and down from the root or the waist
const UVT=[],TX=()=>G.YART&&G.YART.R;
const lay=(i,n,a,b,z=1)=>{const R=TX();if(!R||!R[n])return;const r=R[n],m=5;UVT[i]=[(r[0]+clamp(a)*(r[2]-m*2)+m)/2048,(r[1]+clamp(b)*(r[3]-m*2)+m)/2048,z]};
// ---------- the face: one smooth form, everything on it is painted
const FP=[[.0165,.0030,.004,.0690],[.0185,.0105,.012,.0672],[.0225,.0172,.021,.0628],[.0310,.0272,.036,.0520],[.0430,.0412,.054,.0355],[.061,.0604,.074,.0192],[.085,.0722,.0868,.0085],[.120,.0770,.0930,.0030],[.160,.0775,.0960,-.0010],[.205,.0695,.0870,-.0050],[.243,.0480,.0600,-.0080],[.262,.0120,.0160,-.0080]];
const ga=(x,q)=>Math.exp(-(x/q)*(x/q));
// how far each place lies behind the tip of the nose, read off the side view of her sheet (the eye to the chin is .0997). from the front none of this can be seen.
// PC: down the middle. PB: the same without nose and lips. PS: where the face turns into the side of the head
const NZ=.105,PC=[[.0166,.0390],[.0203,.0339],[.0258,.0314],[.0330,.0300],[.0404,.0277],[.0448,.0243],[.0495,.0226],[.0532,.0222],[.0561,.0157],[.0604,.0142],[.0659,.0139],[.0714,.0110],[.0769,.0037],[.0816,0],[.0865,.0050],[.0915,.0102],[.1024,.0180],[.115,.0228],[.128,.0212],[.157,.0164],[.1827,.0125],[.205,.0185],[.243,.050],[.262,.095]],
 PB=[[.0166,.0390],[.0203,.0345],[.0258,.0325],[.0330,.0315],[.0404,.0300],[.0495,.0265],[.0561,.0235],[.0659,.0225],[.0769,.0240],[.0915,.0250],[.1024,.0248],[.115,.0240],[.128,.0214],[.157,.0164],[.1827,.0125],[.205,.0185],[.243,.050],[.262,.095]],
 PS=[[.0166,.0430],[.0185,.0560],[.0225,.0680],[.031,.0820],[.043,.0950],[.061,.1090],[.085,.1220],[.120,.1320],[.160,.1380],[.205,.1430],[.243,.1350],[.262,.1250]];
const wd=h=>h<.068?.0130:h<.082?lerp(.0130,.0088,(h-.068)/.014):lerp(.0088,.0062,clamp((h-.082)/.030));
// her flower presses the hair flat where it is pinned. DN: how much, for a place (x, height over the chin)
const DN=(x,h)=>x<.04?0:smooth(.046,.068,x)*(h>.202?Math.exp(-Math.pow((h-.202)/.052,4)):Math.exp(-Math.pow((.202-h)/.080,3))),FL=(x,h,z)=>{const k=DN(x,h);if(!k)return z;const l=-.0415-1.74*(x-.0968)-.21*(h-.202)-.008,o=z-l;return o>0?lerp(z,l+Math.min(.006,o*.09),k):z};
const fz=(x,h)=>{const q=key(FP,h),t=Math.min(.9927,Math.abs(x)/q[1]),c=key(PC,h)[1],b=key(PB,h)[1],e=key(PS,h)[1],D=.8*(1-Math.sqrt(1-t*t))+.2*(Math.sqrt(t*t+.01)-.1)/.905;return FL(x,h+.004,NZ-b-(e-b)*D+(b-c)*ga(x,wd(h)))};
const face=(s,y,r)=>{const at=(x,h,f=0)=>[x*r,y+h*r,(fz(x,clamp(h,.0166,.262))+f)*r];
  s.p(B.hd,K=>{const b=K.single,k0=b.n,sk=H(SKIN);
    // the skull behind the face, and the soft underside of the jaw
    surf(K,20,12,(u,v)=>{const a=u*TAU,h=lerp(.080,.215,v),q=key(FP,h),z0=NZ-key(PS,h)[1],S=Math.sin(a);return[Math.cos(a)*q[1]*r*.95,y+h*r,(z0+S*(S>0?.012:.075))*r]},sk,M.skin,{flip:1});
    surf(K,8,8,(u,v)=>{const h=lerp(.0167,.085,v),q=key(FP,h);return[(u*2-1)*q[1]*.99*r,y+h*r,(NZ-key(PS,h)[1]+.0015)*r]},sk,M.skin,{flip:1});
    const nu=FAR?18:38,nv=FAR?24:46,s0=b.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=lerp(.0166,.262,Math.pow(j/nv,1.6)),q=key(FP,h),e=i/nu*2-1,a=1.45*Math.sign(e)*Math.pow(Math.abs(e),1.22),x=Math.sin(a)*q[1],p=at(x,h);
      // the light sees a plain round form, with only a hint of the nose: a drawn face has no muddy hollows
      const n=nz([Math.sin(a)*.95,(h-.105)*2.2+.10,Math.cos(a)+.12]);const k=b.v(...p,...n,sk[0],sk[1],sk[2],M.skin,0);if(TX())UVT[k]=[x/.262*.5+.25,1-h/.262,2]}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=s0+j*(nu+1)+i;b.ix.push(q,q+1,q+nu+2,q,q+nu+2,q+nu+1)}
    for(const q of[-1,1])lock(K,[[q*.0735*r,y+.066*r,-.024*r],[q*.0815*r,y+.080*r,-.033*r],[q*.0825*r,y+.096*r,-.043*r],[q*.0740*r,y+.106*r,-.043*r]],{w:t=>.0125*Math.sin(PI*clamp(.18+t*.72)),th:.45,out:[q,0,.6],c0:SKIN,c1:SKIN,seg:8,n:8});if(TX())for(let i=k0;i<b.n;i++)if(!UVT[i])UVT[i]=[.1465,.83,2]});return at};
// ---------- hair: broad painted locks, cut to a point
const LA='hair-long-a',LB='hair-long-b',FR_='hair-fringe';
// how deep the hair stands: at the front, at the widest place, at the back
const HZ=[[.03,.060,-.036,-.140],[.061,.088,-.038,-.153],[.085,.095,-.040,-.158],[.12,.100,-.041,-.160],[.16,.107,-.043,-.160],[.185,.107,-.045,-.158],[.205,.103,-.045,-.153],[.2338,.092,-.042,-.139],[.2557,.074,-.036,-.120],[.262,.066,-.032,-.112]];
const hair=(s,y,r)=>{const sk=(a,h,o=0)=>{const H_=clamp(h,0,.262),q=key(FP,H_),f=key(HZ,Math.max(.03,H_)),w=q[1]+.009+o,c=Math.cos(a),S=Math.sin(a),x=S*w,z=c>=0?f[2]+(f[1]+o-f[2])*(1-.9*(1-c)-.1*Math.abs(S)):f[2]+(f[3]-o-f[2])*-c;return[x*r,y+h*r+(h>.25?o*.9*r:0),FL(x,h,z)*r]},c=[0,y+.12*r,-.030],
  out=p=>{const n=nz([p[0]-c[0],(p[1]-c[1])*.8,(p[2]-c[2])*.72]),k=DN(p[0]/r,(p[1]-y)/r);return k?nz(mix3(n,[.86,.10,.50],k)):n};
  const tip=(W,a=.24,e=.72)=>u=>W*Math.pow(Math.sin(PI*clamp(a+u*(1-a))),e);
  s.p(B.hd,K=>{const top=y+.282*r;surf(K,96,20,(u,v)=>{const a=(u-.5)*TAU,A=Math.abs(a),h=lerp(lerp(lerp(.224-.044*smooth(.12,.42,A),.088,smooth(.80,1.45,A)),.034,smooth(1.75,2.35,A)),.262,Math.pow(v,.8)),p=sk(a,h,.007+.012*Math.sin(Math.pow(v,.7)*PI)),k=smooth(.70,1,v);p[0]*=1-k;p[2]=lerp(p[2],-.026,k);p[1]=lerp(p[1],top,1-Math.pow(1-k,1.7));return p},H(HR1),M.skin,{tu:(u,v)=>['hair-cap',u,1-v]});
    // the fringe. [turn at the root, turn at the tip, height of the tip, half width, how far it stands off, which strip]
    const C1=[
      [[.06,.264,.006],[.16,.240,.011],[.215,.1920,.0145],[.185,.1550,.0135],[.105,.1290,.0125],[.015,.1150,.0125],[-.075,.1040,.0115]],
      [[.10,.268,.005],[.25,.236,.012],[.39,.1920,.0155],[.405,.1640,.0145],[.34,.1430,.0130],[.255,.1300,.0115]],
      [[.12,.268,.006],[.34,.238,.014],[.58,.1920,.0170],[.70,.1620,.0160],[.69,.1370,.0135]],
      [[.16,.268,.007],[.46,.234,.016],[.80,.1860,.0190],[1.02,.1520,.0180],[1.14,.1260,.0160]],
      [[.03,.262,.008],[.09,.230,.012],[.125,.1800,.0140],[.085,.1500,.0130],[.005,.1330,.0120]],
      [[.03,.268,.004],[.20,.254,.013],[.50,.212,.018],[.84,.165,.019],[1.12,.132,.022],[1.34,.110,.032]],
      [[.14,.270,.004],[.48,.250,.012],[.92,.202,.016],[1.25,.152,.018],[1.46,.118,.024],[1.52,.098,.040]],
      [[.30,.268,.004],[.85,.240,.012],[1.35,.186,.014],[1.68,.126,.014],[1.80,.080,.012],[1.84,.050,.004]],
      [[1.22,.158,.008],[1.36,.126,.013],[1.36,.103,.017],[1.22,.086,.016],[.98,.0760,.010]],
      [[.12,.264,.012],[.34,.232,.021],[.68,.184,.025],[1.00,.144,.030],[1.28,.118,.044]],
      [[1.0,.226,.018],[1.3,.160,.026],[1.45,.115,.036],[1.42,.080,.044],[1.24,.058,.040]]],CW=[.0100,.0125,.0155,.0180,.0020,.0240,.0280,.0290,.0098,.0052,.0050],CU=[[0,.18],[.12,.30],[.30,.52],[.50,.78],[.2,.26],[.30,.62],[.55,.84],[.1,.45],[.4,.6],[.3,.42],[.3,.42]];
    const ftip=W=>u=>W*lerp(.55,1,smooth(0,.30,u))*Math.pow(clamp((1-u)/.62),.95)+.0003;
    for(const q of[-1,1])C1.forEach((P,i)=>{if(q>0&&i===7||i===4||FAR&&(i===8||i===9))return;if(q>0&&!i)P=P.slice(0,6);lock(K,P.map(([a,h,o])=>sk(a*q*(q>0&&i<4?1.07:1)+(q>0&&i&&i<4?.05*smooth(.2,.13,h):0),h+(q>0&&i&&i<4?.007*smooth(.2,.12,h):0),o)),{w:i<4?u=>CW[i]*lerp(.6,1,smooth(0,.2,u))*Math.pow(1-u,.85)+.0003:ftip(CW[i]),th:.30,out,c0:HR0,c1:HR1,c2:HR2,n:28,seg:20,groove:.03,uv:[FR_,CU[i][0],.02,CU[i][1],1]})});
    // the back of the head: from each temple one smooth sheet of hair is combed back over the ear to the middle, where two turns hold it
    for(const q of[-1,1]){surf(K,FAR?16:30,FAR?6:26,(u,v)=>{const a=lerp(1.34,PI+.10,u),h=lerp(lerp(.099,.072,smooth(0,.6,u)),lerp(.228,.182,smooth(0,.9,u)),v),e=smooth(0,.12,u)*lerp(.55,1,smooth(1,.72,v));return sk(a*q,h,lerp(-.004,.013,e)+.0045*Math.sin(v*PI)*e+(FAR?0:.0026*Math.sin(v*27+u*5+q)*e)+(q>0?.0016*smooth(.9,1,u):0))},H(HR1),M.skin,{flip:q>0?1:0,tu:(u,v)=>[q>0?LA:LB,.05+.62*v+.03*Math.sin(u*5),.06+.52*u]});
      lock(K,[[1.50,.100,-.010],[1.72,.086,.006],[2.10,.066,.012],[2.50,.046,.010],[2.86,.026,-.006]].map(([a,h,o])=>sk(a*q,h,o)),{w:u=>.026*Math.pow(Math.sin(PI*clamp(.16+u*.72)),.6),th:.26,out,c0:HR0,c1:HR1,c2:HR1,n:22,seg:16,groove:.03,uv:[LA,.65,.02,.95,.62]})}
    lock(K,[[.172,.004],[.150,.015],[.115,.017],[.080,.017],[.045,.012],[.005,.004]].map(([h,o])=>sk(PI,h,o)),{w:u=>.034*Math.pow(Math.sin(PI*clamp(.18+u*.70)),.5),th:.24,out,c0:HR0,c1:HR1,c2:HR1,n:20,seg:20,groove:.03,uv:[LB,.35,.05,.75,.5]});
    if(!FAR)for(const[h,q]of[[.150,1],[.094,-1]])lock(K,Array.from({length:11},(_,i)=>{const e=i/5-1,E=e*e;return sk(PI+e*1.30,h+q*e*.014+.016*E,lerp(.027,-.003,smooth(.40,1,Math.abs(e))))}),{w:u=>.0125*lerp(.30,1,smooth(0,.34,Math.min(u,1-u))),th:.60,out,c0:HR0,c1:HR1,c2:HR0,n:40,seg:12,groove:.03,uv:[LA,.30,.10,.52,.60]})});
  const part=(ci,fn)=>{const[x0,y0,z0,L,n]=CHAINS[ci],b0=CHB[ci],Y0=y+y0*r;s.pp(fn,(x,yy)=>{const t=(Y0-yy)/L;if(t<=0)return[B.hd,b0,clamp(1+t*1.5)];const k=Math.min(n-1,t|0),f=clamp(t-k);return k>=n-1?[b0+n-1,b0+n-1,0]:[b0+k,b0+k+1,smooth(.35,1,f)*.999]})};
  // the long fall. each lock is drawn by its heading, the way a brush draws it: it swings from side to side and rolls up softly at the end
  // [offset, depth, length, half width, how it sets out sideways, swing, waves, phase, roll at the end, sheet, from, to]
  const fall=(x,yy,z,len,sp,am,wn,ph,rl,ex,ez,bow)=>{const N=26,P=[],T_=i=>1-Math.pow(1-i/N,1.4);let X=x,Y_=yy,Z=z;for(let i=0;i<=N;i++){const t=T_(i),d=len*(T_(Math.min(N,i+1))-t);P.push([X,Y_,Z]);const a=sp*smooth(-.12,.16,t)*(1-smooth(.34,.82,t))+am*Math.sin(t*TAU*wn+ph)*smooth(.04,.28,t)+rl*2.5*Math.pow(smooth(.84,1.0,t),1.2),b=bow*Math.cos(t*PI*1.15)+.30*Math.sin(t*TAU*wn+ph+1.3)*smooth(.1,.4,t),k=t>.86?.72:1;X+=ex*Math.sin(a)*d*k;Z+=(ez*Math.sin(a)-Math.sin(b))*d*k;Y_-=Math.cos(a)*d*k}return P};
  const sw=(w,e=.34)=>u=>w*lerp(.62,1,smooth(0,.22,u))*Math.pow(clamp((1-u)/e),.72)+.0008;
  const SIDE=[[0,.004,1.06,.050,.12,.50,2.3,.4,1,LA,0,.52],[.018,.010,.94,.060,.34,.30,2.0,1.6,1,LB,0,.80],[.012,.022,.96,.036,.50,.62,2.2,2.6,-1,LB,.45,.95],[.006,-.022,.98,.036,.22,.60,2.5,1.4,1,LB,0,.45],[.014,-.040,.88,.030,.52,.62,2.1,.2,1,LA,.55,1],[.010,.030,.80,.028,.54,.58,2.0,3.4,1,LA,.20,.50],[.016,-.010,.72,.022,.58,.64,2.1,1.0,-1,LB,.10,.34],[.004,.040,.90,.030,.26,.50,2.4,4.2,1,LB,.30,.62]],
   MID=[[0,.012,1.00,.066,.16,.30,2.2,1.0,1,LB,0,.75],[0,0,1.12,.046,.10,.46,2.4,1.0,1,LB,0,.55],[.012,-.030,1.02,.036,.26,.58,2.5,3.0,-1,LA,.40,.85],[-.010,-.052,.86,.026,.26,.62,2.3,.2,1,LB,.55,.90],[.020,-.060,.72,.018,.44,.66,2.2,2.0,1,LA,.05,.30]],
   CEN=[[0,0,1.16,.046,0,.40,2.4,0,1,LA,.10,.70],[-.022,-.030,1.10,.032,-.08,.52,2.5,2.4,-1,LB,.30,.70],[.024,-.036,1.04,.032,.08,.52,2.4,.6,1,LB,.60,1],[.004,-.060,.92,.022,0,.60,2.4,4.0,1,LA,.60,.90]];
  for(let c=0;c<5;c++){const[x0,y0,z0]=CHAINS[c],Y0=y+y0*r,sd=Math.sign(x0),far=Math.abs(x0)>.05,L=far?SIDE:sd?MID:CEN;
    part(c,K=>{for(const[i,[dx,dz,len,w,sp,am,wn,ph,rl,tex,ua,ub]]of(FAR?L.slice(0,3):L).entries()){const e=sd||1,j=sd<0?.5:0,bk=i%2&&dz<.01?1:0,P=fall(x0+e*dx*.4,Y0+.075,z0*.86+dz*(dz>0?1:.35),len,sp,am,wn,ph+j,rl,e*(bk?.62:far?.94:1),bk?-.78:far?-.34:-.14,far?.16:.34);for(const p of P){const t=smooth(0,.3,(Y0+.075-p[1])/.95);p[0]+=e*dx*t;p[2]+=dz>0?0:dz*t}
      lock(K,P,{w:sw(w),th:.26,out:far?[e*(1+dz*8),0,-.8+dz*14]:[e*.25,0,-1],c0:HR0,c1:HR1,c2:HR2,n:47,seg:w>.040?20:w>.023?12:8,groove:.03,uv:[tex,ua,.04,ub,1]})}})}
  for(const c of[5,6]){const[x0,y0,z0,L,n]=CHAINS[c],q=Math.sign(x0),Y0=y+y0*r,len=L*n;part(c,K=>{for(const[dx,dz,l,w,ph,a,b]of[[0,0,1,.0160,0,.02,.30],[q*.014,-.014,.72,.0085,1.2,.42,.56]].slice(0,FAR?1:2)){const P=[[x0*.86+dx*.3,Y0+.085,z0-.004],[x0*.98+dx,Y0+.03,z0+dz+.004]];for(let i=1;i<=11;i++){const t=i/11;P.push([x0+dx+q*(.006+.010*t)+Math.sin(t*TAU*1.7+ph)*(.005+.020*t)+q*.034*Math.pow(t,4),Y0-len*l*t,z0+dz+.006*Math.sin(t*6+ph)+.010*t])}
      lock(K,P,{w:tip(w,.16,.66),th:.30,out:[q*.7,0,.9],c0:HR0,c1:HR1,c2:HR2,n:60,seg:18,groove:.03,uv:[LA,a,.06,b,1]})}})}
  return sk};
const CHB=[];{let b=CH0;for(const c of CHAINS){CHB.push(b);b+=c[4]}for(const c of SHAWL){CHB.push(b);b+=c[5]}for(const c of SLV){CHB.push(b);b+=c[2]}}
// turns whatever was built facing +z round the origin so that it faces N at P
const seat=(K,s0,P,N,R)=>{const b=K.single,z=nz(N),x=nz(cr([0,1,0],z)),yy=cr(z,x);for(let i=s0;i<b.n;i++){const p=b.p,q=[p[i*3]*R,p[i*3+1]*R,p[i*3+2]*R],n=b.nr,m=[n[i*4],n[i*4+1],n[i*4+2]];for(let k=0;k<3;k++){p[i*3+k]=P[k]+x[k]*q[0]+yy[k]*q[1]+z[k]*q[2];n[i*4+k]=x[k]*m[0]+yy[k]*m[1]+z[k]*m[2]}}};
// rows of lotus petals round a seed: [how many, inner, outer, half width, height at the root, height at the tip, turn, sheet, colour]
// a flat ribbon that leaves a knot and comes back to it
const loop=(K,p,d,e,l,b,w,o)=>lock(K,Array.from({length:15},(_,i)=>{const t=i/14,k=l*.5*(1-Math.cos(t*TAU)),m=l*b*Math.sin(t*TAU);return[p[0]+d[0]*k+e[0]*m,p[1]+d[1]*k+e[1]*m,p[2]+d[2]*k+e[2]*m]}),{w:t=>w*(.42+.58*Math.pow(Math.sin(t*PI),.7)),th:.22,n:44,seg:8,cap:0,mat:M.cloth,...o});
const tassel=(K,x,y0,z,l,w)=>{ball(K,x,y0,z,w*.62,GOLD2,M.metal);ball(K,x,y0-w*.85,z,w*.42,GOLD,M.metal);for(let i=0;i<6;i++){const a=i/6*TAU;lock(K,[[x+Math.cos(a)*w*.28,y0-w*1.0,z+Math.sin(a)*w*.28],[x+Math.cos(a)*w*.55,y0-w*1.6,z+Math.sin(a)*w*.55],[x+Math.cos(a)*w*.74,y0-l,z+Math.sin(a)*w*.74]],{w:t=>w*.38,th:.9,thn:1,c0:0xc98f3c,c1:0xeebb62,c2:0xf6d590,mat:M.cloth,n:6,seg:5,sway:.06})}};
const lotus=(K,P,N,R,rows,seed=1)=>{const s0=K.single.n;for(const[n,r0,r1,w,z0,z1,ph,tex,c]of rows)for(let i=0;i<n;i++){const a=PI/2+(i+ph)/n*TAU,d=[Math.cos(a),Math.sin(a)],p=(q,z)=>[d[0]*q,d[1]*q,z];if(seed===7&&d[1]<.02)continue;lock(K,[p(r0,z0),p(lerp(r0,r1,.35),lerp(z0,z1,.10)),p(lerp(r0,r1,.72),lerp(z0,z1,.45)),p(r1,z1)],{w:tex==='petal-peony'?t=>w*Math.pow(Math.sin(PI*clamp(.10+t*.84)),.62)*(1+.05*Math.sin(t*26+i)*t):t=>w*Math.pow(Math.sin(PI*clamp(.15+t*.85)),.72)*(tex==='petal-cream'?1-.62*smooth(.62,.98,t):1),th:.16,out:[0,0,1],c0:c,c1:c,c2:c,n:FAR?9:tex==='petal-peony'?17:19,seg:tex==='petal-peony'?8:10,cap:0,uv:[tex,0,0,1,1],along:1})}
  if(seed){ball(K,0,0,.10,.155,GOLD2,M.metal,.7);for(let i=0;i<7;i++){const a=i/7*TAU;ball(K,Math.cos(a)*.10,Math.sin(a)*.10,.205,.030,GOLD,M.metal)}}seat(K,s0,P,N,R)};
// ---------- the whole of her
MO.ying={n:'阿应',dim:{hip:.95,wst:.17,sh:.475,shw:.142,ul:.265,fl:.245,tl:.46,sl:.41,hw:.075,nk:.455},scale:1.04,wp:null,peel:.12,hp:100,po:100,sp:0,notes:0,noGrip:1,r:.42,bones:NB,npc:1,rig:()=>G.YingRig,
 mk(s){UVT.length=0;const mesh0=s.mesh;s.mesh=function(){const m=mesh0.call(this),n=this.k.single.n,U=new Float32Array(n*3);for(let i=0;i<n;i++)if(UVT[i])U.set(UVT[i],i*3);m.geometry.setAttribute('aUv',new T.BufferAttribute(U,3));return m};
  const d=s.d,Y=d.hip+d.wst,y=Y+d.nk-.06,sy=Y+d.sh-.18,r=HR;
  s.pp=(fn,wf)=>{const a=s.k.single.n;fn(s.k);for(let i=a;i<s.k.single.n;i++){const p=s.k.single.p,w=wf(p[i*3],p[i*3+1],p[i*3+2]);s.b.push(...w)}};
  face(s,y,r);hair(s,y,r);const ring=a=>.5+(PI/2-a)/TAU,fr=u=>PI/2-(u-.5)*TAU;// u = .5 is her front, and grows to the right of whoever looks at her
  s.p(B.ch,K=>surf(K,22,11,(u,v)=>{const a=u*TAU,q=key([[0,.100,.066,.004],[.35,.068,.050,.000],[.55,.042,.040,-.004],[.78,.0315,.0330,-.002],[1,.0335,.0355,.006]],v);return[Math.cos(a)*q[1],Y+.235+.270*v,Math.sin(a)*q[2]+q[3]]},(u,v)=>mix3(H(SKIN),H(0xdca688),smooth(.62,.86,v)),M.skin,{flip:1}),B.hd,(x,yy)=>smooth(Y+.40,Y+.475,yy)*.9);
  const BD=[[-.10,.128,.098,-.006],[-.03,.106,.082,.0],[.04,.097,.076,.004],[.11,.108,.088,.012],[.17,.122,.107,.018],[.22,.126,.106,.014],[.27,.126,.090,.004],[.31,.110,.072,-.004],[.345,.072,.056,-.008],[.37,.050,.048,-.006]];
  const bd=(a,h,o=0)=>{const q=key(BD,h);return[Math.cos(a)*(q[1]+o),Y+h,Math.sin(a)*(q[2]+o)+q[3]]},neck=h=>smooth(.285,.385,h)*.84;
  s.p(B.ch,K=>{surf(K,46,15,(u,v)=>{const h=lerp(-.06,.352,v),g=neck(h),a=PI/2+g+u*(TAU-2*g);return bd(a,h,.004)},H(CREAM),M.cloth,{flip:1,tu:(u,v)=>{const g=neck(lerp(-.06,.352,v));let q=ring(PI/2+g+u*(TAU-2*g));return['bodice',q-Math.floor(q),1-v]}});
    // crossed the way the living wear it
    const band=(q,o,lift)=>{const P=[];for(let i=0;i<=12;i++){const t=i/12,h=lerp(.378,.080,t),a=PI/2-q*lerp(1.00,-.80,Math.pow(t,.50));P.push(bd(a,h,.0125+lift+(t<.1?.004:0)))}lock(K,[[-q*.004,Y+.386,-.047-lift*.3],[q*.026,Y+.388,-.042-lift*.3],[q*.046,Y+.386,-.021],...P],{w:t=>o.w*lerp(.30,1,smooth(.14,.46,t)),th:.16,out:p=>[p[0]*1.1,.05,p[2]+.02],c0:o.c,c1:o.c,c2:o.c,mat:M.cloth,n:40,seg:8,uv:o.uv,along:1})};
    band(-1,{w:.0350,c:CREAM,uv:['trim',0,0,.62,1]},.001);band(1,{w:.0350,c:CREAM,uv:['trim',0,0,.62,1]},.009)},B.hip,(x,yy)=>smooth(Y+.05,Y-.08,yy)*.6);
  // ---- the cloud collar: four heads of a wish, laid over the shoulders
  const CL=[[.10,.236,.166,.006],[.15,.232,.160,.006],[.212,.220,.146,.005],[.285,.188,.124,.002],[.334,.142,.094,-.005],[.364,.086,.068,-.010],[.380,.058,.054,-.011]],lobe=a=>Math.pow(Math.abs(Math.sin((a-PI/2)*3)),.55);
  const yj=(a,v)=>{const F=Math.max(0,Math.sin(a)),L=lobe(a),h=lerp(.374-.122*Math.pow(F,16),.246-.080*L,v),q=key(CL,h),o=.012*L*v*v;return[Math.cos(a)*(q[1]+o),Y+h,Math.sin(a)*(q[2]+o+.006*F+.007*Math.pow(F,10)*(1-v))+q[3]]};
  s.pp(K=>{for(const k of[0,1])surf(K,48,16,(u,v)=>yj(fr((k+u)/2),1-v),H(INKC),M.cloth,{flip:1,rv:1,tu:(u,v)=>['yunjian',u,1-v]});const E=[];for(let i=0;i<=72;i++)E.push(yj(i/72*TAU,1.0));lock(K,E,{w:()=>.0046,th:1,thn:1,out:p=>[p[0],.2,p[2]],c0:GOLD,c1:GOLD2,c2:GOLD,mat:M.metal,n:120,seg:6,cap:0});
    },(x)=>[B.ch,x>0?B.uL:B.uR,smooth(.09,.20,Math.abs(x))*.80]);
  for(const i of[0,1,2,3,4,5]){const p=yj(PI/2+i*PI/3,1);s.pp(K=>tassel(K,p[0]*1.03,p[1]-.012,p[2]*1.03+(i?0:.004),.062,.0105),(x)=>[B.ch,x>0?B.uL:B.uR,smooth(.09,.20,Math.abs(x))*.80])}
  // ---- arms: a loose upper sleeve, and the great sleeve that hangs from the forearm nearly to the knee
  for(const q of[1,-1]){const x=q*d.shw,U=q>0?B.uL:B.uR,F=U+1,ey=sy-d.ul,wy=ey-d.fl,sb0=CHB[q>0?9:10],a0=SA[q>0?0:1],[s0,sl]=SLV[0];
   s.p(U,K=>surf(K,30,14,(u,v)=>{const a=fr(u),q2=key([[0,.068,.072,0],[.20,.071,.076,0],[.45,.069,.073,0],[.75,.052,.056,-.004],[1,.014,.020,-.010]],v),w=1+.050*Math.sin(a*5+v*2)*(1-v);return[x+Math.cos(a)*q2[1]*w,lerp(ey-.02,sy+.022,v),Math.sin(a)*q2[2]*w+q2[3]]},H(CREAM),M.cloth,{flip:1,rv:1,tu:(u,v)=>['sleeve',u,.26+.30*(1-v)]}),F,(a,yy)=>smooth(ey+.075,ey-.02,yy)*.5);
   s.p(F,K=>{surf(K,20,10,(u,v)=>{const a=fr(u),q3=(v*.99+.005)*PI;return[x+Math.cos(a)*Math.sin(q3)*.067,ey+.006-Math.cos(q3)*.066,Math.sin(a)*Math.sin(q3)*.071-.004]},H(CREAM),M.cloth,{flip:1,rv:1,tu:(u,v)=>['sleeve',u,.30+.12*v]});
     surf(K,12,4,(u,v)=>{const a=u*TAU,r=lerp(.0185,.030,v);return[x+Math.cos(a)*r*.9,lerp(wy-.004,ey+.02,v),Math.sin(a)*r]},H(SKIN),M.skin,{flip:1})});
   // drawn as if the forearm pointed straight ahead: l runs from the elbow to the mouth of the sleeve, u goes once round from the lowest seam over the arm and back
   const sl_=(u,l)=>{const p=Math.abs(u*2-1),e=u<.5?-1:1,R=lerp(.070,.050,l),D=.090+.440*(.5*Math.pow(l,1.2)+.5*Math.sin(l*PI/2));let X,S;if(p<.20){const a=p/.20*PI/2;X=R*Math.sin(a);S=-R*Math.cos(a)}else{const k=(p-.20)/.80;S=D*k;X=R*(1-.66*smooth(0,.42,k))*Math.sqrt(Math.max(0,1-Math.pow(k,9)))}
     const g=smooth(.02,.22,S),fo=(.024*Math.sin(S*15-l*3+q*.6)*smooth(.35,1,l)+.013*Math.sin(l*9+S*8))*g;return[x+q*(e*X+fo),wy-S,lerp(-.262,.014,l)-.085*l*Math.pow(clamp(S/D),1.5)+.010*Math.sin(S*18)*l*g]};
   const wt=(X,yy,Z)=>{const S=wy-yy,on=smooth(-.26,-.12,Z);if(S<.12)return[a0,sb0,smooth(.02,.12,S)*on];const t=(S-s0)/sl,k=Math.min(2,t|0),f=clamp(t-k);return k>=2?[sb0+2,sb0+2,0]:[sb0+k,sb0+k+1,smooth(.30,1,f)*.999]};
   const BW=.80;s.pp(K=>{surf(K,64,15,(u,v)=>sl_(u,v*BW),H(CREAM),M.cloth,{flip:q>0?1:0,tu:(u,v)=>['sleeve',Math.abs(u*2-1)*.98,.24+.48*v]});for(let k=0;k<4;k++)surf(K,24,3,(u,v)=>sl_((k+u)/4,lerp(BW,1,v)),H(INKC),M.cloth,{flip:q>0?1:0,tu:(u,v)=>['skirt',.5*(k%2)+.5*u,lerp(.665,.945,v)]})},wt);
   hand(s,q,x,wy)}
  // ---- the skirt, one painted cloth all the way round
  const SK=[[0,.390,.365,-.030],[.05,.378,.352,-.030],[.25,.312,.286,-.022],[.5,.246,.218,-.014],[.72,.194,.164,-.008],[.88,.150,.120,-.002],[1,.114,.090,.002]],y0=.020,y1=Y+.005;
  const sf=(a,v)=>{const g=key(SK,v),fo=Math.pow(1-v,1.2),pl=.034*Math.sin(a*13)*(.2+fo)+.050*fo*Math.sin(a*3+.7)+.040*fo*Math.sin(a*5+2)+.022*Math.sin(a*26)*smooth(.10,.0,v);return[Math.cos(a)*g[1]*(1+pl),lerp(y0,y1,v)+.012*fo*Math.sin(a*3),Math.sin(a)*g[2]*(1+pl)+g[3]]},swy=(u,v)=>Math.pow(1-v,2)*.40;
  // plain pleats above, and below them the flowered band: its pattern goes round in three lengths, so the flowers are as small as on the sheet
  const TL=4,B0=.040,B1=.222,ply=(K,v0,v1,nv,tu)=>{for(let k=0;k<TL;k++)surf(K,38,nv,(u,v)=>sf(fr((k+u)/TL),lerp(v0,v1,v)),H(CREAM),M.cloth,{flip:1,rv:1,sway:(u,v)=>swy(u,lerp(v0,v1,v)),tu:(u,v)=>tu((k+u)/TL,v,u)})},lgw=(x,yy)=>[B.hip,x>0?B.tL:B.tR,smooth(d.hip+.02,.25,yy)*.13*smooth(0,.10,Math.abs(x))];
  s.pp(K=>{ply(K,B1,.72,13,(U,v)=>['skirt',U,.62*(1-lerp(0,.645,v))]);ply(K,B0,B1,4,(U,v,u)=>['yunjian',u,1-v]);ply(K,0,B0,2,(U,v)=>['skirt',U,.965+.03*(1-v)])},lgw);
  s.pp(K=>surf(K,60,10,(u,v)=>{const p=sf(fr(u),v*.4);return[p[0]*.955,p[1]+.004,p[2]*.955]},H(0xcbb592),M.cloth,{rv:1,sway:(u,v)=>swy(u,v*.4)}),lgw);
  // ---- the skirts of the jacket, falling over it: a thin edge that drops in small steps, and one long point behind
  const tri=x=>Math.asin(Math.sin(x)*.96)/1.29,jh=a=>{const b=Math.abs(angDiff(a,-PI/2));return .612+.026*tri(a*5+1)+.012*tri(a*13)-.085*Math.exp(-Math.pow(b/.42,2))},jk=a=>.018*Math.sin(a*13+.8);
  s.pp(K=>surf(K,128,11,(u,v)=>{const a=fr(u),e=jh(a),p=sf(a,lerp(e,.99,v)),w=Math.pow(1-v,1.4),k=1.022+(.045+jk(a))*w;return[p[0]*k,p[1],p[2]*k]},H(CREAM),M.cloth,{flip:1,rv:1,tu:(u,v)=>['sleeve',u,.02+.70*(1-v)]}),lgw);
  s.pp(K=>{const E=[];for(let i=0;i<=100;i++){const a=i/100*TAU,p=sf(a,jh(a)),k=1.069+jk(a);E.push([p[0]*k,p[1],p[2]*k])}lock(K,E,{w:()=>.0030,th:.5,thn:1,out:p=>[p[0],0,p[2]],c0:0xb98a4c,c1:0xd0a562,c2:0xb98a4c,mat:M.cloth,n:140,seg:4,cap:0,sway:0})},lgw);
  // ---- the belt, its cord, the long ends, a ring of jade and a chain
  s.p(B.ch,K=>{surf(K,50,8,(u,v)=>{const h=lerp(-.066,.112,v);return bd(fr(u),h,.0145+.0040*Math.pow(Math.abs(v*2-1),3)+.014*smooth(.35,0,v))},H(INKC),M.cloth,{flip:1,rv:1,tu:(u,v)=>['belt',u,1-v]});const cy_=Y+.018,E=[];for(let i=0;i<=30;i++){const a=i/30*TAU;E.push(bd(a,-.004,.0225))}lock(K,E,{w:()=>.0078,th:.6,thn:1,out:p=>[p[0],0,p[2]],c0:TERRA,c1:TERRA,c2:TERRA,mat:M.cloth,n:60,seg:8,cap:0});
    const kx=0,ky=Y-.004,kz=.116;for(const q of[-1,1])loop(K,[kx,ky,kz+.006],nz([q*.80,-.58,.10]),nz([q*.58,.80,0]),.082,.20,.0086,{c0:TERRA2,c1:TERRA,c2:TERRA,out:[0,0,1],uv:['sash',0,0,1,1],along:1});ball(K,kx,ky,kz+.010,.0115,TERRA,M.cloth,.9)},B.hip,()=>.5);
  s.pp(K=>{for(const[a0,a1,l,ph,w]of[[.055,.075,.60,0,.0115],[-.065,-.055,.66,1.2,.0115]]){const L=[];for(let i=0;i<=12;i++){const t=i/12,hh=Y+.004-l*t,v=clamp((hh-y0)/(y1-y0)),p=sf(PI/2+lerp(a0,a1,t),v);L.push([p[0]+.006*Math.sin(t*8+ph),hh,p[2]+.018+.008*Math.sin(t*7+ph)+.012*t])}lock(K,L,{w:t=>w*(.62+.38*smooth(0,.3,t)),th:.10,out:[-.35,0,1],c0:TERRA,c1:TERRA,c2:TERRA,mat:M.cloth,n:34,seg:8,sway:.22,uv:['sash',0,0,1,1],along:1});const e=L[12];tassel(K,e[0],e[1]-.006,e[2],.095,.0165)}
    const A=sf(PI/2+.62,.84),cz=A[2]+.040,cy_=Y-.19;lock(K,[[A[0]-.01,Y-.02,.100],[A[0],Y-.06,cz-.008],[A[0],cy_,cz]],{w:()=>.0028,th:1,thn:1,c0:TERRA,c1:TERRA,c2:TERRA,mat:M.cloth,n:10,seg:5});lock(K,Array.from({length:17},(_,i)=>{const a=i/16*TAU;return[A[0]+Math.cos(a)*.0205,cy_-.020+Math.sin(a)*.0205,cz+.004]}),{w:()=>.0066,th:.8,thn:1,c0:0xefe9dc,c1:0xffffff,c2:0xefe9dc,mat:M.bone,n:28,seg:7,cap:0});ball(K,A[0],cy_-.050,cz+.004,.0085,GOLD2,M.metal);for(let i=-3;i<4;i++)lock(K,[[A[0]+i*.0025,cy_-.052,cz+.004],[A[0]+i*.0055,cy_-.150,cz+.014]],{w:()=>.0030,th:.9,c0:TERRA,c1:TERRA,c2:TERRA2,mat:M.cloth,n:5,seg:5,sway:.18});
    if(!FAR)for(const[k0,dr]of[[.95,.052],[1.02,.078]]){const N=15;for(let i=0;i<=N;i++){const t=i/N,a=PI/2+lerp(.16,k0*.66,t),h=Y-.030-dr*Math.sin(t*PI),v=clamp((h-y0)/(y1-y0)),p=sf(a,v),k=1+.016/Math.hypot(p[0],p[2]);ball(K,p[0]*k,h,p[2]*k,i%3?.0040:.0058,i%3?GOLD:GOLD2,M.metal)}}},lgw);
  // ---- toes of the shoes, curled like a cloud, looking out from under the hem
  for(const q of[1,-1])s.p(q>0?B.oL:B.oR,K=>{const x=q*d.hw;surf(K,14,10,(u,v)=>{const a=u*TAU,z=lerp(-.06,.228,v),g=key([[0,.030,.030],[.3,.040,.040],[.75,.040,.034],[.93,.028,.026],[1,.004,.006]],v);return[x+Math.cos(a)*g[1],.030+Math.max(-.026,Math.sin(a)*g[2]),z]},H(INKC),M.cloth,{flip:0});lock(K,[[x,.030,.204],[x,.048,.234],[x,.058,.226],[x,.054,.212]],{w:t=>.030*(1-.45*t),th:.42,out:[0,.3,1],c0:TERRA,c1:TERRA,c2:GOLD2,mat:M.cloth,n:12,seg:8});surf(K,14,1,(u,v)=>{const a=u*TAU;return[x+Math.cos(a)*.043,.004+v*.012,.125+Math.sin(a)*.170]},H(CREAM),M.cloth,{flip:1})});
  // ---- shawl: gauze. it runs behind the back from one elbow to the other, goes once round each arm and falls to a point
  // (the third number for the sheet says how near the edge a place is: the shader thins the middle and draws the gold edge)
  const gz=(n,a,b,e)=>[n,a,b,1.2+.2*clamp(e)];
  s.pp(K=>surf(K,44,9,(u,v)=>{const a=lerp(-.16,PI+.16,u),e=Math.min(u,1-u),w=(v-.5)*lerp(.55,1,smooth(0,.20,e)),dip=Math.max(0,Math.sin(a)),X=Math.cos(a)*(.232+.012*Math.sin(v*PI)),z=-Math.sin(a)*(.178+.05*dip)-.012+.012*Math.sin(v*PI*2+u*7);return[X,sy-d.ul+.045-dip*.190+w*(.075+.070*dip)+.006*Math.sin(u*20+v*4),z-.02*dip*(v-.5)]},H(0xf4c0a0),M.cloth,{tu:(u,v)=>gz('shawl',.02+.9*Math.min(u,1-u),v,Math.abs(v*2-1))}),(x)=>[B.ch,x>0?B.uL:B.uR,smooth(.09,.21,Math.abs(x))*.92]);
  for(const q of[1,-1])s.p(q>0?B.uL:B.uR,K=>surf(K,36,7,(u,v)=>{const a=u*TAU,X=q*d.shw,w=v-.5,k=1+.05*Math.sin(a*3+v*5);return[X+q*Math.cos(a)*(.083+.010*Math.sin(v*PI))*k,sy-d.ul+.038+w*(.105+.030*Math.cos(a))+.030*Math.cos(a+.5)+.004*Math.sin(a*7+v*6),Math.sin(a)*.086*k]},H(0xf4c0a0),M.cloth,{tu:(u,v)=>gz('shawl',.1+.8*Math.abs(u*2-1),v,Math.abs(v*2-1))}),q>0?B.fL:B.fR,(a,yy)=>smooth(sy-d.ul+.05,sy-d.ul-.05,yy)*.5);
  SHAWL.forEach(([bn,ox,oy,oz,L,m],i)=>{const q=i?-1:1,X=q*d.shw+ox,Y0=sy+oy,Z=oz,b0=CHB[7+i],len=L*m;s.pp(K=>surf(K,24,30,(u,v)=>{const t=1-v,w=.050+.150*smooth(.02,.34,t)-.200*Math.pow(smooth(.40,1.0,t),1.15)+.002,a=u-.5,fo=.017*smooth(0,.2,t);
     // the edge ripples more than the middle, and the whole strip turns a little on its way down
     const rp=fo*Math.sin(u*PI*4+t*2.2)*Math.min(1,w*9),ed=.020*Math.sin(t*19+(u>.5?0:1.7))*Math.pow(Math.abs(a)*2,2)*Math.min(1,w*8),tw=.9+1.0*t;return[X+q*(a*Math.sin(tw)*w+rp*Math.cos(tw)+ed*.6),Y0+.050-(len+.050)*t,Z-a*Math.cos(tw)*w+rp*Math.sin(tw)-.030*t]},H(0xf4c0a0),M.cloth,{tu:(u,v)=>gz('shawl',lerp(1,.05,v),u,Math.max(Math.abs(u*2-1),1-v>.96?1:0))}),(x,yy)=>{const t=(Y0-yy)/L;if(t<=0)return[bn,b0,clamp(1+t*2.5)];const k=Math.min(m-1,t|0),g=clamp(t-k);return k>=m-1?[b0+m-1,b0+m-1,0]:[b0+k,b0+k+1,smooth(.2,1,g)*.999]})});
  // ---- the light behind her head: three rows of lotus, the way the wall painters gave it to those who listen
  const HC=[0,y+.186*r,-.040*HK],PF=FP3(y);
  // moves what was built since s0 only along her line of sight, so that from the front nothing changes
  const push=(K,s0,f)=>{const p=K.single.p;for(let i=s0;i<K.single.n;i++)p[i*3+2]=f(p[i*3],p[i*3+1],p[i*3+2])};
  s.p(B.hd,K=>{const c0=K.single.n;lotus(K,HC,[0,.16,1],.198*HK,[[12,.58,1.04,.245,.06,-.20,0,'petal-cream',CREAM]],7);lotus(K,ad(HC,[0,-.006,-.012]),[0,.16,1],.180*HK,[[12,.60,.95,.190,.00,-.27,.5,'petal-gold',GOLD2]],7);
    push(K,c0,(x,yy,z)=>{const m=smooth(.030,.046,Math.abs(x));return z+.040-lerp(.42*x,.80*Math.abs(x)-.004,m)});
    // the last ones of the ring stand behind the widest part of the head
    for(const q of[-1,1])for(const[P,w,tex,c]of[[[[.066,.214,-.082],[.078,.226,-.098],[.086,.246,-.122],[.080,.262,-.140]],.036,'petal-cream',CREAM],[[[.060,.186,-.104],[.074,.192,-.118],[.080,.204,-.140],[.070,.216,-.158]],.030,'petal-gold',GOLD2]])lock(K,P.map(([x,h,z])=>[q*x*r,y+h*r,z*r]),{w:t=>w*Math.pow(Math.sin(PI*clamp(.15+t*.85)),.72)*(tex==='petal-cream'?1-.62*smooth(.62,.98,t):1),th:.16,out:[q,.35,-.2],c0:c,c1:c,c2:c,n:20,seg:10,cap:0,uv:[tex,0,0,1,1],along:1});
    const f0=K.single.n;
    // one great peony over her left temple
    lotus(K,PF,[.74,.14,.66],.058,[[9,.10,1,.44,-.10,.10,0,'petal-peony',TERRA],[8,.10,.84,.40,.06,.30,.5,'petal-peony',TERRA],[7,.08,.64,.34,.20,.48,.2,'petal-peony',TERRA],[5,.05,.40,.26,.32,.62,0,'petal-peony',TERRA]]);{const n=nz([.74,.14,.66]);for(let i=0;i<9;i++){const a=i*2.4,q=.0070*Math.sqrt(i/9);ball(K,PF[0]+n[0]*.029+Math.cos(a)*q*.6,PF[1]+n[1]*.029+Math.sin(a)*q,PF[2]+n[2]*.029-Math.cos(a)*q*.8,.0027,GOLD2,M.metal)}}
    // a flower this full looks round from the front and from the side alike
    push(K,f0,(x,yy,z)=>z-.65*(x-PF[0]));
    // the black bow under it
    {const k=[PF[0]+.014,PF[1]-.042,PF[2]+.002],bk=nz([.24,0,-1]),o={c0:INKC,c1:0x453c40,c2:INKC,out:[1,.1,.2]};for(const[th,l,b,w]of[[.05,.086,.30,.0068],[.95,.094,.22,.0070],[2.25,.048,.34,.0066]]){const c=Math.cos(th),q=Math.sin(th),d=[bk[0]*c+.10*q,-q,bk[2]*c],e=[bk[0]*q,c,bk[2]*q];loop(K,k,d,e,l,b,w,o)}ball(K,...k,.0085,0x3a3234,M.cloth)}
    for(const q of[-1,1]){const x=q*.0855,z=-.034,yy=y+.082*r;lock(K,[[x-q*.004,yy+.008,z],[x+q*.001,yy,z],[x,yy-.012,z]],{w:t=>.0036,th:.8,thn:1,c0:GOLD2,c1:GOLD2,c2:GOLD,mat:M.metal,n:6,seg:6});tassel(K,x,yy-.017,z,.068,.0100)}});
  s.p(FB.sway,K=>{const x=PF[0]+.027,z=PF[2]-.010;let yy=PF[1]-.044;for(const q of[.0048,.0060,.0046,.0054,.0046,.0064,.0080]){yy-=q*1.02;ball(K,x,yy,z,q,GOLD2,M.metal);yy-=q*1.02}tassel(K,x,yy-.007,z,.070,.0132)});
  // ---- what she holds
  const L2=.0965;
  s.p(B.w,K=>{const c=0x6a4a30;lock(K,[[0,-.118,0],[0,.092,0]],{w:t=>.0052-.0008*t,th:1,thn:1,c0:c,c1:0x8c6a42,c2:c,mat:M.wood,n:8,seg:8});ball(K,0,-.121,0,.0062,GOLD2,M.metal);lock(K,[[0,.084,0],[0,.100,0]],{w:()=>.0066,th:1,thn:1,c0:GOLD,c1:GOLD2,c2:GOLD,mat:M.metal,n:4,seg:8});lock(K,[[0,.098,0],[0,.122,0],[0,.148,.001]],{w:t=>.0095*Math.pow(Math.sin(PI*clamp(.30+t*.70)),.8)+.0002,th:1,thn:1,c0:0xe8dcc4,c1:0xb06a3c,c2:0x6e3a20,mat:M.skin,n:10,seg:9})});
  s.p(FB.book,K=>{// the register, open: two leaves of a stitched book, columns of names
    const W=.118,L=.182;for(const q of[-1,1]){const lf=(u,v)=>[q*u*W,.010+.014*Math.sin(Math.min(1,u*1.15)*PI)*(1-u*.55)+(1-u)*.004,(v-.5)*L];surf(K,12,3,lf,(u,v)=>mix3(H(0xc9b48c),H(0xf0e4c8),smooth(0,.22,u)),M.bone,{flip:q>0?1:0});surf(K,12,2,(u,v)=>{const p=lf(u,v);return[p[0]*1.05,p[1]-.014,p[2]*1.06]},H(0x3a4a5c),M.cloth,{flip:q>0?1:0});surf(K,1,8,(u,v)=>{const p=lf(1,v);return[p[0],p[1]-u*.012,p[2]]},H(0xd8c8a4),M.bone,{flip:q>0?0:1});for(const e of[0,1])surf(K,10,1,(u,v)=>{const p=lf(u,e);return[p[0],p[1]-v*.012,p[2]]},H(0xd8c8a4),M.bone,{flip:(q>0)===(e>0)?1:0});
      const R=RNG(q+4);const ink=(u,v,w,h,c)=>{const p=lf(u,v);surf(K,1,1,(a,b)=>[p[0]+(a-.5)*w,p[1]+.0009,p[2]+(b-.5)*h],H(c),0,{flip:1})};for(let c=0;c<6;c++){const u=.15+c*.140;for(let k=0;k<9;k++){if(R()<.08||c===5&&q>0&&k>3)continue;const v=.10+k*.092,cc=c===2&&k<2?ROSE:0x2a2020,n=2+(R()*2.4|0);for(let z=0;z<n;z++)ink(u,v+(z-(n-1)/2)*.020,.0050+.0040*R(),.0010,cc);ink(u+(R()-.5)*.02,v,.0010,.0070+.0030*R(),cc)}}}});
  // the thumb that keeps it open, and the fingertips under its near edge: the book lies in a hand, not on a sleeve
  s.p(FB.book,K=>{for(const e of[1]){lock(K,[[-.012,-.020,e*(L2+.030)],[-.010,.006,e*(L2+.024)],[-.006,.021,e*(L2+.002)],[-.002,.019,e*(L2-.026)]],{w:t=>.0105*(1-.30*t),th:.85,thn:1,out:[0,1,0],c0:SKIN,c1:SKIN,c2:0xf0bfa4,n:14,seg:12,shade:.4});for(let i=0;i<4;i++){const x=-.030+i*.0165,e=-1;lock(K,[[x-.004,-.020,e*(L2-.040)],[x,-.021,e*(L2-.006)],[x+.002,-.012,e*(L2+.007)],[x+.002,.003,e*(L2+.008)]],{w:t=>.0082*(1-.22*t),th:.9,thn:1,out:[0,0,e],c0:SKIN,c1:SKIN,c2:0xf0bfa4,n:12,seg:12,shade:.4})}}});
  s.p(FB.page,K=>surf(K,10,3,(u,v)=>[u*.115,.012+.010*Math.sin(u*PI),(v-.5)*.178],H(0xf2e8d0),M.bone,{flip:1}))}};
// hands small enough to be worth drawing: palm, four fingers in three bends, a thumb. right one closed on a brush, left one open under a book
const hand=(s,q,x,wy)=>s.p(q>0?B.hL:B.hR,K=>{const R=q<0,c=SKIN,s0=K.single.n;surf(K,14,8,(u,v)=>{const a=u*TAU,g=key([[0,.0225,.0200,.006],[.35,.0255,.0245,.004],[.7,.0190,.0205,.0],[1,.0195,.0165,0]],v);return[x+Math.cos(a)*g[1]*lerp(.62,.86,v),lerp(wy-.066,wy+.012,v),Math.sin(a)*g[2]*1.15+g[3]]},H(c),M.skin,{flip:1});
  ball(K,x,wy+.010,0,.0176,c,M.skin);
  // palm looks inward (-q x); fingers spread along z
  for(let i=0;i<4;i++){const z=.0232-i*.0122,l=[.92,1,.95,.78][i]*.030,cu=R?[.55,.88,.98,1.06][i]:[.16,.20,.26,.34][i],P=[[x,wy-.056,z]];let a=R?.25:.05;for(let k=0;k<3;k++){a+=cu*(k?1:.7);const e=P[P.length-1],m=l*(1-.18*k);P.push([e[0]-q*Math.sin(a)*m,e[1]-Math.cos(a)*m,e[2]*1+(z>0?.0006:-.0006)])}lock(K,P,{w:t=>.0078*(1-.40*t),th:.95,thn:1,out:[q,0,0],c0:c,c1:c,c2:0xf0bfa4,n:11,seg:12,shade:.4})}
  lock(K,R?[[x-q*.004,wy-.018,.022],[x-q*.020,wy-.036,.037],[x-q*.036,wy-.056,.034],[x-q*.043,wy-.073,.026]]:[[x-q*.004,wy-.016,.022],[x-q*.012,wy-.034,.042],[x-q*.018,wy-.054,.054],[x-q*.023,wy-.071,.057]],{w:t=>.0090*(1-.42*t),th:.95,thn:1,out:[q,0,.3],c0:c,c1:c,c2:0xf0bfa4,n:11,seg:12,shade:.4});
  if(TX())for(let i=s0;i<K.single.n;i++)UVT[i]=[.1465,.83,2];
  // on the left wrist the paint is gone and the fired clay shows, mended with gold
  if(!R){surf(K,16,2,(u,v)=>{const a=u*TAU;return[x+Math.cos(a)*.0136,wy+.002+v*.016+.004*Math.sin(a*3),Math.sin(a)*.0250]},H(CLAY),M.bone,{flip:1});lock(K,[[x+.0145,wy+.0,.006],[x+.0165,wy-.020,-.002],[x+.0155,wy-.036,.008],[x+.0150,wy-.052,.002]],{w:()=>.0013,th:.8,out:[1,0,0],c0:GOLD2,c1:GOLD2,c2:GOLD2,mat:M.metal,n:10,seg:4})}else lock(K,Array.from({length:15},(_,i)=>{const a=i/14*TAU;return[x+Math.cos(a)*.0165,wy+.010,Math.sin(a)*.0265]}),{w:()=>.0030,th:1,thn:1,out:[0,1,0],c0:JADE2,c1:JADE2,c2:JADE2,mat:M.bone,n:24,seg:6,cap:0})});
// ---------- bones: the common body, then face, hair and book
const Z0=[0,0,0],M4=new T.Matrix4(),QA=new T.Quaternion();
// w right wrist, lh left wrist (from the middle of the shoulders), d which way the brush points, F fingers, N palm, bt tilt of the book
const POSES={write:{w:[-.035,-.085,.185],d:[.20,-.88,.30],lh:[.055,-.255,.215],c:[.06,.10,-.055],hd:[.21,.12,.09],F1:[-.55,.10,.80],N1:[.10,1,-.12],F2:[.48,-.55,.66],N2:[.62,-.62,-.35],bt:.36,h:[.026,-.004,0]},
 listen:{w:[-.215,-.200,.165],d:[-.42,.80,.42],lh:[.075,-.285,.190],h:[.026,-.004,0],c:[0,.04,-.055],hd:[-.02,0,.10],F1:[-.60,.10,.75],N1:[.1,1,-.1],F2:[.62,-.10,.70],N2:[.45,-.55,-.55],bt:.30},
 talk:{w:[-.165,-.150,.260],d:[.10,.86,.45],lh:[.080,-.285,.185],h:[.026,-.004,0],c:[.02,-.03,-.05],hd:[-.02,0,.08],F1:[-.60,.10,.75],N1:[.1,1,-.1],F2:[.18,.35,.88],N2:[.62,.35,-.30],bt:.28},
 bow:{w:[-.150,-.215,.200],d:[-.35,.80,.40],lh:[.045,-.245,.195],h:[0,-.02,-.05],c:[.42,0,0],hd:[.30,0,0],F1:[-.70,.10,.60],N1:[.1,1,-.1],F2:[.72,-.10,.55],N2:[.40,-.60,-.55],bt:.30},
 paint:{w:[-.09,-.10,.33],d:[.05,.16,1],lh:[.085,-.270,.190],c:[.02,0,0],hd:[.02,0,.03],F1:[-.60,.10,.75],N1:[.1,1,-.1],F2:[.15,.05,.95],N2:[.70,-.55,.0],bt:.34}};
const v=()=>V3(),Qn=()=>new T.Quaternion(),q1=Qn(),q2=Qn(),a1=v(),a2=v(),a3=v(),EU=new T.Euler(),AX=v(),DOWN=V3(0,-1,0);
// how wide and deep the body is at a height over the chest joint, for the hair that lies on it. it must not have a step anywhere, or a lock jumps back and forth across it
const body=(yy,front)=>{const lo=Math.max(0,-yy-.05)*.15,w=smooth(.09,.15,yy),t=smooth(.30,.37,yy),q=smooth(-.09,-.03,yy);let a=lerp(lerp(.165+lo,front?.200:.175,q),front?.205:.200,w),b=lerp(lerp(.158+lo,front?.150:.165,q),.150,w),c=-.003;if(front){const k=smooth(.04,.13,yy);if(k>0){const m=key(CAPE,clamp(yy,.10,.40));a=lerp(a,m[1],k);b=lerp(b,(m[2]+.016)/1.12,k);c=lerp(c,m[3],k)}}else{a=lerp(a,.092,t);b=lerp(b,.086,t)}return[a,b,c]};
// ---------- how she takes the light: painted sheets, two flat tones with a hard edge, a warm shadow. everybody else in the game keeps the plaster shader
const TXS={c:{value:null},n:{value:null},f:{value:null},on:{value:0}};
const sheets=()=>{if(TXS.go||!G.YART)return;TXS.go=1;let left=3;for(const k of['c','n','f']){const im=new Image();im.onload=()=>{const t=new T.Texture(im);G.later(()=>G.r.initTexture(t));t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;TXS[k].value=t;if(!--left)TXS.on.value=1};im.src=G.YART[k]}};
const paint=m=>{sheets();let v=m.vertexShader,f=m.fragmentShader;const R=(a,b)=>{if(!f.includes(a)){console.error('ying shader: '+a.slice(0,60));return}f=f.replace(a,b)};
  v=v.replace('uniform float uT,uWind;','uniform float uT,uWind; attribute vec3 aUv; varying vec3 vU;').replace('void main(){\n  vec3 p=position','void main(){\n  vU=aUv; vec3 p=position');
  R('float h1(vec2 p)',`varying vec3 vU; uniform sampler2D uTC,uTN,uTF; uniform float uTX; uniform vec4 uFc; uniform vec3 uFm; uniform float uFw;
vec4 cell(vec2 c,vec2 q,vec2 gx,vec2 gy){ q=clamp(q,.012,.988); return textureGrad(uTF,vec2(.5+(c.x+q.x)*.125,(c.y+q.y)*.25),gx*vec2(.125,.25),gy*vec2(.125,.25)); }
vec3 over(vec3 a,vec4 b){ return mix(a,b.rgb,b.a); }
// the face is put together here: skin, white of the eye, iris, lash, brow, mouth
vec3 visage(vec2 uv){ vec2 dx=dFdx(uv),dy=dFdy(uv); vec3 c=textureGrad(uTF,uv,dx,dy).rgb; vec2 p=vec2(uv.x*2.-.5,1.-uv.y)*.262; const float S=.066,SE=.0914,SB=.076; vec2 gx=vec2(abs(dx.x)*2.,dx.y)*(.262/S),gy=vec2(dy.x*2.,dy.y)*(.262/S);
  float sd=p.x<0.?-1.:1.; vec2 e=vec2(.5+(.0525-abs(p.x))/SE,.5-(p.y-.1163)/SE); e.y+=uFm.z*.80*(e.x-.52);
  if(uFc.x>1.5) c=over(c,cell(vec2(3.,0.),e,gx,gy)); else if(uFc.x<.24) c=over(c,cell(vec2(2.,0.),e,gx,gy));
  else { float k=mix(.30,1.,clamp(uFc.x,0.,1.)); float pv=mix(.575,.660,uFw); vec2 l=vec2(e.x,pv+(e.y-pv)/k); vec4 w=cell(uFw>.5?vec2(3.,2.):vec2(1.,2.),l,gx,gy/vec2(1.,k)); c=over(c,w); vec2 i=vec2(.5+(p.x-sd*.0434)/SE-uFc.y/SE,.5-(p.y-mix(.1188,.1140,uFw))/SE+uFc.z/SE); vec4 r=cell(vec2(1.,0.),i,gx,gy); r.a*=w.a; c=over(c,r); c=over(c,cell(uFw>.5?vec2(2.,2.):vec2(0.,0.),l,gx,gy)); }
  vec2 b=vec2(.5+(.0457-abs(p.x))/SB,.5-(p.y-.1545-uFc.w)/SB); b.y+=uFm.z*(b.x-.45); if(b.y>.05&&b.y<.95) c=over(c,cell(vec2(0.,1.),b,gx,gy));
  vec2 m=vec2(.5+p.x/S,.5-(p.y-.0538)/S); if(uFm.x>1.5&&uFm.x<3.5){ m.y=.44+(m.y-.44)/uFm.y; m.x=.5+(m.x-.5)/mix(1.,uFm.y,.35); } if(uFm.x<1.5&&uFc.x>1.5){ m.x=.5+(m.x-.5)*.80; m.y=.47+(m.y-.47)*.86; } vec2 mc=uFm.x<1.5?vec2(1.,1.):uFm.x<2.5?vec2(2.,1.):uFm.x<3.5?vec2(3.,1.):vec2(0.,2.); if(abs(m.x-.5)<.45&&abs(m.y-.5)<.45) c=over(c,cell(mc,m,gx,gy)); return c; }
float h1(vec2 p)`);
  R('vec3 N0=N; float rag=(t2.r-.5)*.62+(t2.b-.5)*.22;','vec3 N0=N; float rag=((t2.r-.5)*.62+(t2.b-.5)*.22)*.22; bool px=vU.z>.5&&uTX>.5; float sdw=0.,hi=0.;');
  R('alb*=mix(mix(.92,.97,wear)+mix(.16,.06,wear)*t2.b,1.,fl)*(1.-mix(.22,.045,wear)*smoothstep(.55,.63,t3.r+t2.r*.2)*hat);',`vec2 duX=dFdx(vU.xy),duY=dFdy(vU.xy); vec3 dwX=dFdx(vW),dwY=dFdy(vW);
  if(px){ hat=0.; ln=0.; h=0.; metal=0.; spec=0.; if(vU.z>1.5){ alb=visage(vU.xy); alb*=alb; }
    else { alb=textureGrad(uTC,vU.xy,duX,duY).rgb; alb*=alb; vec3 q=textureGrad(uTN,vU.xy,duX,duY).rgb; sdw=(q.b-.502)*(q.b<.5?1.15:.0); hi=smoothstep(.80,.95,q.b); vec2 nm=(q.rg-.502)*2.;
      vec3 s1=cross(dwY,N),s2=cross(N,dwX); vec3 Tt=s1*duX.x+s2*duY.x,Bt=s1*duX.y+s2*duY.y; float mxl=inversesqrt(max(dot(Tt,Tt),dot(Bt,Bt))+1e-20); N=normalize(N+(Tt*nm.x+Bt*nm.y)*mxl*.85*sign(dot(cross(dwX,dwY),N))); } 
    if(vU.z<1.5) alb*=.94+.12*t2.b; if(gz) alb=mix(alb,vec3(.62,.36,.13),ge); }
  else { hat*=.0; ln*=.0; h*=.3; if(m>9.5&&m<10.5) alb=vC.rgb*vC.rgb; else if(m>6.5&&m<7.5) alb=vC.rgb*vC.rgb*(.92+.16*t2.b); else if(m>8.5&&m<9.5) alb=vC.rgb*vC.rgb*(.92+.16*t2.b); else if(m>5.5&&m<6.5){ alb=vC.rgb*vC.rgb*(.86+.28*t3.r); metal=.35; } }`);
  R('mix(.8,1.,smoothstep(.02,.75,vP.y+(t1.r-.5)*.5))','mix(.72,1.,smoothstep(.02,.55,vP.y))');
  // gauze: half the pixels are left open, the gathering step makes that half transparent; no ink line is drawn on it
  R('float die=0.;','bool gz=vU.z>1.1&&vU.z<1.45&&uTX>.5; float ge=0.; if(gz){ ge=smoothstep(.93,.965,(vU.z-1.2)*5.); cov=mix(.58+.22*pow(1.-abs(dot(normalize(vNr),V)),2.),.96,ge); cov+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uTa.y,vec2(.06711056,.00583715))))-.5)*.16; if(cov<.06) discard; cov=min(cov,.9); } float die=0.;');
  R('if(uPeel>0.&&','if(uPeel>0.&&!px&&vP.y<.60&&');
  R('float dl=max(0.,nl*.85+.15)*sh; float k1=','vec3 Lm=uSunC*sh*.9,Ld=L*dot(Lm,vec3(1.)); float dl=0.; float k1=');
  // every lamp is added up first, then the form is cut once into light and shade by where most of it comes from
  R('d*=inversesqrt(dd+.0001); float n2=','d*=inversesqrt(dd+.0001); { vec3 q=uLC[i]*at; Lm+=q*.80; Ld+=d*dot(q,vec3(.80)); } float n2=');
  R('lit+=pl/(1.+max(pl.r,max(pl.g,pl.b))*.55);',`{ float tot=dot(Lm,vec3(1.)); vec3 D=normalize(Ld+vec3(0.,.12,0.)*tot+V*.55*tot+vec3(1e-5)); float w=dot(N,D)*.5+.5+sdw; float fw=fwidth(w); float a=smoothstep(.56-fw,.60+fw,w),b2=smoothstep(.30-fw,.34+fw,w); if(vU.z>1.5) { a=smoothstep(.50-fw,.54+fw,w); b2=1.; }
    kc=a*.62+b2*.38; vec3 q=Lm/(1.+max(Lm.r,max(Lm.g,Lm.b))*.62); lit=q*mix(.50,1.,kc)*1.02+amb*1.15+vec3(.050,.046,.052); alb*=mix(vec3(.80,.66,.66),vec3(1.),kc); alb=mix(alb,alb*1.12+.03,hi*.7*a); }`);
  R('float ndv=max(0.,dot(N0,V));','float ndv=max(0.,dot(N0,V));');R('vec3 lit=uSunC*tone','float kc=1.; vec3 lit=uSunC*tone');
  R('alb,mix(.34,SATK,smoothstep(.10,.75,li)))','alb,mix(.80,.98,smoothstep(.06,.55,li)))');
  R('col*=1.-.42*ws*inn;','col*=1.-.12*ws*inn;');R('ct*mix(.8,.95,shd)','0.*ct');
  R('if(vM>11.5&&vM<12.5||vM>14.5) kd=','if(px) kd=vU.z>1.5?1.05:.80; else if(vM>11.5&&vM<12.5||vM>14.5) kd=');
  m.vertexShader=v;m.fragmentShader=f;Object.assign(m.uniforms,{uTC:TXS.c,uTN:TXS.n,uTF:TXS.f,uTX:TXS.on,uFc:{value:new T.Vector4(1,0,0,0)},uFm:{value:new T.Vector3(1,1,0)},uFw:{value:0}});m.alphaToCoverage=true;m.needsUpdate=true};
G.hook('warm',w=>w.skin('ying',paint,[['aUv',3]]),'*');
G.YingRig=class extends G.Rig{
  constructor(me,dim,sc){super(me,dim,sc);this.me0=me;paint(me.material);G.YING.rig=this;const d=this.d,Y=d.hip+d.wst,y=Y+d.nk-.06,r=HR,h=this.hy=y;const add=b=>{this.bind.push(b);this.pos.push(v());this.q.push(Qn());this.sc.push([1,1,1])};for(const b of[[FP3(y)[0],FP3(y)[1]-.040,FP3(y)[2]],[0,0,0],[0,0,0]])add(b);
    this.ch=CHAINS.map(([x,yy,z,L,n],c)=>{const N=[];for(let i=0;i<=n;i++){const p=V3(x,y+yy*r-i*L,z);N.push({p:p.clone(),o:p.clone()});if(i<n)add([p.x,p.y,p.z])}return{x,y:yy*r,z,L,n,N,b:CHB[c],h:2}}).concat(SHAWL.map(([h,ox,oy,oz,L,n],c)=>{const N=[],B0=this.bind[h];for(let i=0;i<=n;i++){const p=V3(B0[0]+ox,B0[1]+oy-i*L,oz);N.push({p:p.clone(),o:p.clone()});if(i<n)add([p.x,p.y,p.z])}return{x:ox,y:oy,z:oz,L,n,N,b:CHB[7+c],h}}),SLV.map(([o0,L,n],c)=>{const N=[],B0=this.bind[c?8:5];for(let i=0;i<=n;i++){const p=V3(B0[0],B0[1]-o0-i*L,0);N.push({p:p.clone(),o:p.clone()});if(i<n)add([p.x,p.y,p.z])}return{x:0,y:-o0,z:0,L,n,N,b:CHB[9+c],h:SA[c],sv:1}}));for(const w of[5,8])add([...this.bind[w]]);
    this.f={lid:1,joy:0,talk:0,oh:0,brow:0,browR:0,gx:0,gy:0};this.look={yaw:0,pitch:0};this.hq=[null,null];this.sw=[0,0,0,0];this.bookK=1;this.pg=-1;this.ht=0;this.ly=0}
  // she keeps herself busy: writes while nobody is near, looks up when somebody comes, talks with her hands
  // (whoever drives the body may still turn her; the arms, the head and the face are hers)
  setPose(P,dt,k){if(!this.own_)super.setPose(P,dt,k)}
  handQ(q,F,N,out){const y=a1.set(-F[0],-F[1],-F[2]).normalize(),x=a2.set(q>0?-N[0]:N[0],q>0?-N[1]:N[1],q>0?-N[2]:N[2]);x.addScaledVector(y,-x.dot(y)).normalize();a3.crossVectors(x,y);M4.makeBasis(x,y,a3);return out.setFromRotationMatrix(M4)}
  solve(wx,wy,wz,yaw,vf,vs,dt,o={}){if(!this.ch)return super.solve(wx,wy,wz,yaw,vf,vs,dt,o);this.dtt=dt;(this.at||(this.at=[]))[0]=wx;this.at[1]=wy;this.at[2]=wz;this.at[3]=yaw;const f=this.f,s=this.s,t=this.tm=(this.tm||0)+dt;
    let m=this.mood;const p=this.tgt||G.P;let near=9,ha=0,hp=0;if(p&&!p.dead){const dx=p.x-wx,dz=p.z-wz;near=hyp(dx,dz);ha=angDiff(yaw,Math.atan2(dx,dz));const ty=(p.hy??(p.ly??p.y??0)+1.62);hp=-Math.atan2(ty-(wy+this.hy*s+.1),Math.max(.6,near))}
    if(!m)m=G.talking?'talk':near<5.2&&Math.abs(ha)<2?'listen':'write';if(m!==this.md){this.md=m;this.mt=0}this.mt+=dt;const T1=this.mt,I=POSES[m]||POSES.write;
    // hands and body
    const W=[...I.w],L=[...I.lh],C=[...I.c],Hd=[...I.hd],D=[...I.d];if(m==='write'){const c=t*.55%1,w=c<.72?1:0;W[0]+=Math.sin(t*7.3)*.004*w+.035*(c<.72?c/.72:(1-c)/.28);W[1]+=Math.abs(Math.sin(t*9.1))*.005*w+(1-w)*.022;W[2]+=Math.cos(t*8.2)*.005*w;Hd[1]+=Math.sin(t*.37)*.05}
    else if(m==='talk'||m==='listen'){const e=m==='talk'?1:.35;W[1]+=Math.sin(t*1.7)*.012*e;W[0]-=Math.sin(t*.9)*.016*e;C[2]+=Math.sin(t*.6)*.018;Hd[2]+=Math.sin(t*.8)*.045*e;Hd[0]+=Math.sin(t*2.1)*.02*e}
    else if(m==='paint'){const u=clamp(T1/1.5),k=Math.sin(u*PI);W[0]=lerp(W[0],lerp(.26,-.30,EASE.io(u)),k);W[1]+=(.10*Math.sin(u*PI*2)+.10)*k;W[2]+=.12*k;C[1]+=lerp(.3,-.35,u)*k}
    const lk=this.look,fw=m!=='write'&&m!=='bow'&&near<9?1:0,ty=clamp(ha,-.95,.95)*fw,tp=clamp(hp,-.35,.35)*fw;lk.yaw=damp(lk.yaw,ty,4.2,dt);lk.pitch=damp(lk.pitch,tp,4.2,dt);C[1]+=lk.yaw*.30;Hd[1]+=lk.yaw*.80;Hd[0]+=lk.pitch;
    // a leaf goes over when the page is full
    if(this.pg>=0){this.pg+=dt/1.15;if(this.pg>1)this.pg=-1}else if(m==='write'){this.pT=(this.pT??5)-dt;if(this.pT<0){this.pT=11+Math.random()*7;this.pg=0}}if(this.pg>=0){const e=Math.sin(clamp(this.pg)*PI);W[1]+=.045*e;W[0]-=.05*e}
    this.own_=0;super.setPose({h:I.h||Z0,hr:Z0,c:C,hd:Hd,w:W,d:D,lh:L,ro:0,fw:-.25},dt,m==='paint'?16:this.fresh?5.5:99);this.fresh=1;this.own_=1;
    const k=this.kq?1-Math.exp(-7*dt):1;this.kq=1;this.hq[0]=this.hq[0]||Qn();this.hq[1]=this.hq[1]||Qn();this.handQ(1,I.F1,I.N1,QA);this.hq[0].slerp(QA,k);this.handQ(-1,I.F2,I.N2,QA);this.hq[1].slerp(QA,k);this.bt=damp(this.bt??I.bt,I.bt,6,dt);
    // face: lids, gaze, brows, mouth
    const fm=this.face||(m==='bow'?'joy':'');this.bl=(this.bl??2)-dt;if(this.bl<-.17){this.bl=1.6+Math.random()*3.6;if(Math.random()<.18)this.bl=.12}const wd=fm==='up'||fm==='oh'?1:0;if(wd!==(this.wideE||0)){if(this.bl>0)this.bl=0;if(this.bl<-.055)this.wideE=wd}const bk=this.bl<0?1-Math.abs(this.bl+.085)/.085:0;f.lid=damp(f.lid,(m==='write'?.52:fm==='soft'||fm==='sad'?.88:1),9,dt);const l0=f.lid;f.lid=l0*(1-bk);f.joy=fm==='joy'?1:0;f.brow=damp(f.brow,fm==='up'||fm==='oh'?.0058:fm==='sad'?-.0015:m==='talk'?.0014+.0012*Math.sin(t*1.9):m==='write'?.0044:.0004,8,dt);
    f.gx=damp(f.gx,clamp((ha-lk.yaw)*.9,-1,1)*fw*.0032+Math.sin(t*.7)*Math.sin(t*1.9)*.0010,12,dt);f.gy=damp(f.gy,m==='write'?-.0036:0,8,dt);
    this.sp=Math.max(0,(this.sp||0)-dt);const v=this.sp>0?1:0,a=v*clamp(.42+.38*Math.sin(t*15.7)+.34*Math.sin(t*9.3+1)+.2*Math.sin(t*23));f.talk=damp(f.talk,a,26,dt);f.oh=damp(f.oh,v&&fm!=='joy'&&Math.sin(t*6.3)>.90?.8:fm==='oh'&&this.mt%1.9<.55?.7:0,24,dt);
    super.solve(wx,wy,wz,yaw,vf,vs,dt,o);f.lid=l0}
  // the plain version stands in while her head is small on the screen
  lod(){const c=G.cam;if(!c||!this.at)return;const d=hyp(c.position.x-this.at[0],c.position.y-this.at[1]-1.4,c.position.z-this.at[2]),h=.30/(2*Math.max(.3,d)*Math.tan(c.fov*PI/360))*(G.H||1600),far=!G.YING.noLod&&(this.farOn?h<190:h<160);if(far===this.farOn)return;this.farOn=far;const me=this.me0;if(far&&!FARGEO){FAR=1;const s=new G.parts.S(MO.ying.dim);MO.ying.mk(s);FARGEO=s.mesh().geometry;FAR=0}this.near0=this.near0||me.geometry;me.geometry=far?FARGEO:this.near0}
  // the wrists follow what is held, not the forearm
  upload(){if(!this.ch)return super.upload();this.lod();const P=this.pos,Q=this.q,hd=P[2],hq=Q[2],f=this.f,B0=this.bind,S=this.sc,dt=Math.min(.04,this.dtt||.016);
    if(this.hq[0])Q[5].copy(this.hq[0]);if(this.hq[1])Q[8].copy(this.hq[1]);
    const hb=B0[2],on=(b,dx=0,dy=0)=>{P[b].set(B0[b][0]-hb[0]+dx,B0[b][1]-hb[1]+dy,B0[b][2]-hb[2]).applyQuaternion(hq).add(hd);Q[b].copy(hq)};
    const lid=clamp(f.lid),op=f.oh>.12,tk=!op&&f.talk>.10,u=this.me0.material.uniforms;if(u.uFc){u.uFc.value.set(f.joy>.5?2:lid,f.gx,f.gy,f.brow);u.uFw.value=this.wideE||0;u.uFm.value.set(op?3:tk?2:this.face==='sad'||this.face==='soft'&&0?4:1,op?.55+.6*f.oh:tk?.30+.80*f.talk:1,this.brT=damp(this.brT||0,this.face==='sad'?.34:this.face==='soft'?.20:this.face==='oh'||this.face==='up'?.07:this.md==='write'?.44:0,8,dt))}
    // ornament: a damped swing
    on(18);const w=this.sw,ax=(hd.x-(this.hx??hd.x))/dt,az=(hd.z-(this.hz??hd.z))/dt;this.hx=hd.x;this.hz=hd.z;w[2]+=(-70*w[0]-5*w[2]-ax*9+Math.sin(this.breath*1.3)*.35)*dt;w[3]+=(-70*w[1]-5*w[3]+az*9+Math.sin(this.breath*1.05+1)*.3)*dt;w[0]=clamp(w[0]+w[2]*dt,-.6,.6);w[1]=clamp(w[1]+w[3]*dt,-.6,.6);Q[18].setFromEuler(EU.set(w[1],0,w[0]));
    // the forearms: a joint at each wrist that looks along the arm and keeps its back to the sky. a writing hand has let the sleeve slip back from the page
    this.tk=damp(this.tk??0,this.md==='write'?.105:0,5,dt);for(let i=0;i<2;i++){const w=i?8:5,b=SA[i];a3.copy(P[w]).sub(P[w-1]).normalize();a2.set(0,1,0).addScaledVector(AX.set(0,0,1).applyQuaternion(Q[1]),.22);a1.crossVectors(a2,a3).normalize();a2.crossVectors(a3,a1);Q[b].setFromRotationMatrix(M4.makeBasis(a1,a2,a3));P[b].copy(P[w]);AX.set(a3.x,0,a3.z).normalize();(this.hdg||(this.hdg=[Qn(),Qn()]))[i].setFromAxisAngle(a2.set(0,1,0),Math.atan2(AX.x,AX.z))}
    // hair
    const dy=angDiff(this.ly,this.yaw);this.ly=this.yaw;const c0=Math.cos(-dy*.8),s0=Math.sin(-dy*.8),ch=P[1],T0=this.breath,qi=q2.copy(hq);
    for(const c of this.ch){const N=c.N;const sl=c.h!==2,sv=c.sv;a1.set(c.x,c.y,sv&&c.h===SA[1]?-this.tk:c.z).applyQuaternion(Q[c.h]).add(P[c.h]);if(sv&&c.h===SA[1]&&this.tk>.01)a1.x=lerp(a1.x,Math.min(a1.x,-.125),this.tk/.105);N[0].p.copy(a1);const front=c.z>0&&!sl;if(!this.hin)for(let i=1;i<=c.n;i++){N[i].p.set(a1.x*(1+(front?0:.06*i)),a1.y-c.L*i,a1.z-(front||sl?0:.012*i));N[i].o.copy(N[i].p)}
      for(let k=0;k<2;k++){const h=dt/2,dr=Math.pow(.90,h*60);for(let i=1;i<=c.n;i++){const n=N[i];if(!k&&dy){const X=n.o.x,Z=n.o.z;n.o.x=X*c0-Z*s0*-1;n.o.z=Z*c0+X*s0*-1}a2.copy(n.p);const wx=(Math.sin(T0*.9+i*.55+c.x*9)*.5+Math.sin(T0*2.3+i)*.16)*(front?.5:.9),wz=(Math.sin(T0*.7+i*.5)*.32-.10)*(front?.5:1);n.p.x+=(n.p.x-n.o.x)*dr+wx*h*h;n.p.y+=(n.p.y-n.o.y)*dr-9.5*h*h;n.p.z+=(n.p.z-n.o.z)*dr+wz*h*h;if(front){const e=1-Math.exp(-5*h);n.p.x+=(a1.x-n.p.x)*e;n.p.z+=(a1.z-n.p.z)*e*.5}if(sv&&c.h===SA[1]&&this.tk>.01){const q=lerp(n.p.x,Math.min(n.p.x,-.155),this.tk/.105)-n.p.x;n.p.x+=q*.5;a2.x+=q*.5}n.o.copy(a2)}
        for(let it=0;it<4;it++)for(let i=1;i<=c.n;i++){const n=N[i];
          // keep off the body: shoulders, back, skirt
          const yy=n.p.y-ch.y;const g=sv?[.165+Math.max(0,-yy)*.225,.158+Math.max(0,-yy)*.215,-.005]:sl?[.150+Math.max(0,-yy)*.225,.125+Math.max(0,-yy)*.205,-.01]:body(yy,front),bx=ch.x*.6,bz=ch.z*.6+g[2],ex=(n.p.x-bx)/g[0],ez=(n.p.z-bz)/g[1],l=hyp(ex,ez);if(l<1.10&&yy<.36){if(front){const dz=bz+g[1]*1.12*Math.sqrt(Math.max(0,1-Math.min(1,ex*ex)))+.006-n.p.z;if(dz>0){const q=dz*.4*smooth(.36,.29,yy);n.p.z+=q;n.o.z+=q*.95}}else{const m=1.10/Math.max(l,.05),k=sl?1:.6,qx=(bx+ex*m*g[0]-n.p.x)*k,qz=(bz+ez*m*g[1]-n.p.z)*k;n.p.x+=qx;n.p.z+=qz;if(!sl){n.o.x+=qx*.9;n.o.z+=qz*.9}}}
          if(!front&&!sl&&n.p.z>-.06){n.o.z+=(-.06-n.p.z)*.9;n.p.z=-.06}{const top=N[i-1].p.y-c.L*.35;if(n.p.y>top){n.p.y=top;n.o.y=Math.max(n.o.y,top)}}a3.copy(n.p).sub(N[i-1].p);const L=a3.length()||1e-4;if(i===1)n.p.copy(N[0].p).addScaledVector(a3,c.L/L);else{const e=(L-c.L)/L*.5;n.p.addScaledVector(a3,-e);N[i-1].p.addScaledVector(a3,e)}}}
      for(let i=0;i<c.n;i++){const b=c.b+i;P[b].copy(N[i].p);a3.copy(N[i+1].p).sub(N[i].p).normalize();q1.setFromUnitVectors(DOWN,a3);Q[b].copy(q1);if(sv){Q[b].multiply(qi.copy(this.hdg[c.h===SA[0]?0:1]).slerp(Q[c.h],[.45,.15,0][i]))}else if(sl){if(i<3){EU.setFromQuaternion(qi.copy(Q[1]),'YXZ');Q[b].multiply(qi.setFromEuler(EU.set(0,EU.y,0)))}}else if(i<2){qi.copy(hq);EU.setFromQuaternion(qi,'YXZ');qi.setFromEuler(EU.set(0,EU.y*(i?.3:.7),0));Q[b].multiply(qi)}}}
    this.hin=1;
    // the book lies on the left hand; one leaf turns now and then
    const k=this.bookK;S[19]=k>.02?[k,k,k]:[0,0,0];if(this.bk){P[19].copy(this.bk.p);Q[19].copy(this.bk.q)}else{a1.set(-.030,-.052,.012).applyQuaternion(Q[5]);P[19].copy(P[5]).add(a1);Q[19].setFromEuler(EU.set(-(this.bt||.5),PI+.10,.06,'YXZ'));P[19].y+=.012}
    // the brush sits between finger and thumb
    if(this.kq){a1.set(.040,-.072,.022).applyQuaternion(Q[8]).add(P[8]);a2.set(0,-.050,0).applyQuaternion(Q[15]);P[15].copy(a1).add(a2)}P[20].copy(P[19]);const pg=this.pg;S[20]=pg>=0&&pg<=1?[1,1,1]:[0,0,0];Q[20].copy(Q[19]).multiply(q1.setFromAxisAngle(AX.set(0,0,1),PI*EASE.io(clamp(pg))));
    super.upload()}
};
G.YING={FB,NB,POSES};
}
// ---------- what she says. she answers, she does not explain
{
const T=THREE,pick=(L,n)=>L[((n%L.length)+L.length)%L.length],lv=R=>G.roadLv(R);
const rig=()=>G.YING.rig;
// one line, the look that goes with it, and the mouth moving for about as long as it takes to say
const L=(t,face='',mood)=>({t,on(a){const r=a&&a.rig&&a.rig.f?a.rig:rig();if(!r)return;r.face=face;r.mood=mood||null;r.sp=Math.min(3.2,.25+t.replace(/[，。？！…「」、]/g,'').length*.13)}});
// her own corner of the save: s = things already said, n = strokes laid, c = where the small talk has got to, w = which hint is next
const mine=R=>{const g=R.guide&&typeof R.guide==='object'?R.guide:(R.guide={});g.s=g.s||{};g.n=g.n||0;g.c=g.c||0;g.w=g.w||0;return g};
const YOU={xun:[L('你的短刃换过三次缠绳。'),L('最后一次，缠得比前两次慢。','soft')],shi:[L('你那面盾，敲一下，我肚子里也会响。'),L('再敲一下。','joy')],jiang:[L('你的线，借我看看。'),L('……打的是入殓的结。你也送过很多人。','soft')],du:[L('摆渡的人不回头看。'),L('你回头了。','soft')],zhu:[L('你灯里那点火，认得我。'),L('烧我的那口窑里，也是它。','up')]};
// said once each, the newest thing first
const NEWS=[
 // how many she hears coming in at the door
 ['seven',R=>G.seven.full(R),()=>[L('我听见一队人进门。','up'),L('……原来是你。','soft')]],
 ['three',R=>G.seven.many(R,'lit')+G.seven.many(R,'shut')>2,R=>G.seven.many(R,'shut')>G.seven.many(R,'lit')?[L('封条底下，还在响。','up'),L('归钟一敲，它就应一声。','soft')]:[L(`你背上${G.seven.num(G.seven.many(R,'lit'))}样了。`,'up'),L('走路的声音，不像一个人。','soft')]],
 ['bell',R=>R.boss.bell,()=>[L('天亮了。','up'),L('原来我的颜色，是这样的。','joy')]],
 ['robe',R=>R.boss.robe,()=>[L('线断了。一百个人，各回各的。','soft'),L('我袖口也脱过线，是素来补的。她不说话，针脚很细。')]],
 ['feng',R=>R.boss.feng,()=>[L('上头不喊了。','up'),L('他每喊一声，我都答一声「在」。太远了，他听不见。','soft')]],
 ['bandit',R=>R.boss.bandit,()=>[L('你身上有股味道。','up'),L('……先别过来。我去拿皂角。','joy')]],
 ['xiao',R=>R.boss.xiao,()=>[L('你身上有点焦。别动，我看看。','up'),L('他照了一路，没有人替他照。','soft')]],
 ['mu',R=>R.boss.mu,()=>[L('风停了。','up'),L('我的铃响了三百年，今天头一回不响。'),L('上面那些门，该推得动了。')]],
 ['again',R=>R.boss.bandit&&!R.boss.bandit2&&(R.boss.heng||R.boss.xiao||R.boss.shades||R.boss.robe||R.boss.feng),()=>[L('坟地的灯，又亮了。','up'),L('有些人，输了是不认的。')]],
 ['grave',R=>R.boss.mu&&!R.boss.bandit,()=>[L('晾布门外头有片坟地。昨夜，那里有灯。','up'),L('不是我点的。')]],
 ['shades',R=>R.boss.shades,()=>[L('在你之前，来过五个人。','soft'),L('我给他们都补过彩。'),L('你是第六个。也是头一个，回来告诉我的。')]],
 ['heng',R=>R.boss.heng,()=>[L('九日的礼，他行了三百年。','soft'),L('礼成了就好。')]],
 ['hounds',R=>R.boss.hounds,()=>[L('你手上有狗毛。','up'),L('那两条狗，夜里总朝我叫。今晚没有叫。','soft')]],
 ['curse',R=>R.curse,()=>[L('你背上，有别人的东西。','up'),L('它帮你，也吃你。重了，就去钟前放下。')]],
 ['dif',R=>R.deaths>=8&&!R.boss.bell&&G.diff&&G.diff()>0,()=>[L('太难了，就去设置里换个难度。','soft'),L('头目的命会短一截。不丢人，我不写进册子。','joy')]],
 ['d30',R=>R.deaths>=30,R=>[L(`第 ${R.deaths} 回了。`),L('这一页写满了。我给你换了张新的。','joy')]],
 ['d10',R=>R.deaths>=10,R=>[L(`第 ${R.deaths} 回。我替你数着。`),L('不是笑你。总得有人记得。','soft')]],
 ['d1',R=>R.deaths>=1,()=>[L('你死了一回。疼吗？','up'),L('疼就好。陶的，就不疼。','soft')]]];
const FIRST=()=>[L('在。','up'),L('……啊。我以为是叫我。','oh'),L('我叫阿应。应声的应。'),L('烧我的人说，有人喊，就要答一声「在」。'),L('喊我的人，一直没有来。','soft'),L('你来了，也好。过来，你身上的颜色掉了。','joy')];
const HI=['在。','你回来了。','今天的墨很稠。','脚步声轻了些。','我听见钟响，就知道是你。'];
const TALK=[
 ()=>[L('陪葬的衣裳，领子该往左掩。我的往右。'),L('捏我的师傅说：「万一她醒了呢。」','joy')],
 ()=>[L('册子上，是停在这里的棺材。哪一口等哪个人，我都记着。'),L('写完了，就从头再写一遍。字会淡。','soft')],
 R=>YOU[G.run.id]||YOU.xun,
 ()=>[L('额角这道，是出窑时裂的。'),L('师傅拿金粉补了，说这样好认。','joy')],
 ()=>[L('颜料是遗声磨的。'),L('磨的时候要轻。里头还有人在说话。','soft')],
 ()=>[L('我是给一位小姐烧的。她走的那天，我跟着去，替她应门。'),L('她没有走成。这城里，谁都走不成。','soft')],
 ()=>[L('我里头是空的。'),L('你对着我说话，声音会多待一会儿。','joy')]];
// hints name a sound or a smell, never a road
const WAY={
 hounds:'东边的巷子晾着白布。没风的时候，布后面有喘气声。',heng:'高处有人守灵。九日早就过了，他还没数完。',mu:'风是从上面灌下来的。哪里最冷，他就在哪里喘气。',
 shades:'退了水的渠底，有五盏灯，跟着人走。',xiao:'西边的风箱坊，夜里有马蹄声。是纸的，踩不响石头。',feng:'很高的地方，有人喊名字。喊三声，最后一声拖得很长，没有人答。',robe:'东边的百衣堂里有剪刀声。剪一下，停很久。',bandit:'晾布门外头有片坟地，夜里亮着灯。不是我点的。',bell:'都静下来了。只剩最高的那口钟。'};
const TIPS=['先往北，过桥。从前送葬的，都走那条路。','雾别往深处蹚。没过胸口，就不是你的了。','门后面要是太静，先别进去。','箱子会不会喘气，站远了看。'];
const way=R=>{const g=mine(R),left=G.bossList().map(D=>D.id).filter(i=>!R.boss[i]&&WAY[i]&&(i!=='bell')&&(i!=='bandit'||R.boss.mu));let t;if(R.boss.bell)t=left.length&&g.w%2?WAY[left[(g.w>>1)%left.length]]:'天亮了，哪条路都看得清。你想走哪条，就走哪条。';else if(!left.length)t=WAY.bell;else{
  const P=[],near=left.slice(0,2);
  // Once the vigil is over, the thread is the remaining latch on the summit gate.
  if(R.boss.heng&&left.indexOf('robe')>1)near[1]='robe';
  if(!Object.keys(R.boss).some(id=>id!=='dang'&&R.boss[id]))P.push(TIPS[0]);P.push(...near.map(i=>WAY[i]),...TIPS.slice(1));t=pick(P,g.w)}g.w++;return[L(t)]};
const menu=(M,a)=>({ask:[['补彩，变强',()=>{G.ui.level();return null}],['问问路',()=>[...way(M.R),menu(M,a)]],['说说话',()=>{const g=mine(M.R),t=pick(TALK,g.c++)(M.R);G.save();return[...t,menu(M,a)]}],['走了',()=>{const r=rig();if(r){r.mood=null;r.face='joy'}return null}]]});
const talk=(M,a)=>{const R=M.R,g=mine(R),out=[];
  if(!g.s.met){g.s.met=1;g.d=R.deaths;out.push(...FIRST());
    // a road walked before she was here: what is already done is not news to her
    for(const n of NEWS)if(!['dif','seven','three'].includes(n[0])&&n[1](R))g.s[n[0]]=1}
  else{const n=NEWS.find(n=>!g.s[n[0]]&&n[1](R));if(n){g.s[n[0]]=1;if(n[0]==='seven')g.s.three=1;if(n[0]==='seven'||n[0]==='three')g.s.curse=1;if(n[0]==='d30')g.s.d10=1;if(n[0]==='d30'||n[0]==='d10')g.s.d1=1;out.push(...n[2](R))}else out.push(L(pick(HI,g.h=(g.h||0)+1),'joy'))}
  G.save();out.push(menu(M,a));return out};
G.YING.talk=talk;G.YING.mine=mine;
if(G.folk)G.folk({id:'guide',n:'阿应',k:'ying',at:()=>G.HUB.guide,r:2.4,verb:'说话',when:M=>!M.rush,talk,tick(a,M,dt){
  // the first time, she is the one who speaks: she has taken your step for somebody calling her
  if(!a.hail&&!G.talking&&hyp(a.x-G.P.x,a.z-G.P.z)<17){a.hail=1;if(!mine(M.R).s.met)G.after(1.1,()=>{if(G.run===M&&!G.talking)G.ui.toast('灯下有人答了一声：「在。」')})}
  // while she talks her eyes drift most of the way to the lens, so it is you she is talking to
  if(G.talking&&!a.rig.lvl){const p=G.P,c=G.cam.position,k=a.lnK=damp(a.lnK||0,.72,3,dt);a.rig.tgt={x:lerp(p.x,c.x,k),z:lerp(p.z,c.z,k),hy:lerp(p.ly+1.5,c.y,k)}}else{a.rig.tgt=null;a.lnK=0}
  if(a.rig.at&&hyp(a.rig.at[0]-G.P.x,a.rig.at[2]-G.P.z)<30)G.YING.lamp(a.rig,a.rig.at[3]);if(!G.talking&&!a.rig.lvl){a.rig.mood=null;a.rig.face=''}
  // whoever comes near carries a lamp: her pale cloth is taken down a step so it does not burn out
  if(!a.rig.lvl&&a.rig.me0){const o=a.rig.me0.userData,d=hyp(a.x-G.P.x,a.z-G.P.z);o.uTone.value=damp(o.uTone.value,lerp(.64,.86,smooth(2,5.5,d)),4,dt)}}});

// ---------- the page where she lays colour back on
// each trait is a pigment ground from voices: ochre for life, gamboge for strength, malachite for breath
const PIG={vit:{p:'赭石',c:'#b9683c',d:'#6e3517',l:'#e2a070',f:[1.15,.52,.24]},str:{p:'藤黄',c:'#d9a63a',d:'#7d5714',l:'#f4d98c',f:[1.35,.92,.26]},end:{p:'石绿',c:'#5d9d86',d:'#24564a',l:'#a9d6bd',f:[.34,.92,.66]}};
const css=document.createElement('style');css.textContent=`
.yg .sheet h2{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.yg h2 .vo{font-size:14px;margin:0}
.yg .ygl{margin:2px 0 8px;font-size:15px;color:#d8d0bd}.yg .ygl b{font-weight:400;color:#ffe2a4}
.yg .dish{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 10px}
.yg .dish button{position:relative;padding:8px 4px 9px;border-radius:3px;background:#1b242b99;box-shadow:inset 0 0 0 1px #ece2cd30;line-height:1.25;display:grid;justify-items:center;gap:3px;min-height:112px}
.yg .dish .on{background:#232e36;box-shadow:inset 0 0 0 1.5px var(--l)}
.yg .dish svg{width:62px;height:62px;display:block;overflow:visible}
.yg .dish svg .pt{transition:transform .5s cubic-bezier(.2,.9,.3,1);transform-origin:32px 34px}
.yg .dish b{font:400 25px/1 CY,CYT,serif;color:#fff0cf}.yg .dish b i{font:400 17px/1 CYT,serif;font-style:normal;color:var(--l);margin-left:7px}
.yg .dish small{font-size:13px;color:var(--dim)}
.yg .chg{display:grid;gap:0;margin:0 0 10px;border-top:1px solid #ece2cd24}
.yg .chg p{display:grid;grid-template-columns:4em 1fr auto;align-items:center;gap:10px;font-size:16px;line-height:1.2;min-height:34px;border-bottom:1px solid #ece2cd24;color:#b9b3a4}
.yg .chg b{font-weight:400;color:#ece2cd;font-variant-numeric:tabular-nums}.yg .chg p.up span{color:#ece2cd}.yg .chg em{font-style:normal;font-variant-numeric:tabular-nums;color:var(--l);font-size:18px}
.yg .chg u{height:4px;background:#0b0f13;text-decoration:none;position:relative;overflow:hidden;border-radius:2px}.yg .chg u i{position:absolute;inset:0;transform-origin:0 0;background:#8d8778}.yg .chg u i.n{background:var(--l)}
.yg .gw{margin-bottom:4px}
.yg .btn.m{background:var(--d);box-shadow:inset 0 0 0 1px var(--l)}.yg .btn.m:active{background:var(--c)}.yg .btn.m small{color:#f4e6cc}.yg .btn.m:disabled{background:#1b242b;color:#a49d8d;box-shadow:inset 0 0 0 1px #ece2cd30}.yg .btn.m:disabled small{color:#a49d8d}
.yg .acts{grid-template-columns:1.9fr 1fr;grid-auto-flow:row}
@media(orientation:landscape) and (max-height:560px){.yg .dish button{min-height:84px;padding:5px 4px}.yg .dish svg{width:44px;height:44px}.yg .dish b{font-size:21px}.yg .chg p{min-height:28px;font-size:15px}.yg .ygl{margin-bottom:5px}}`;
document.head.appendChild(css);
// a glazed dish with a pool of ground colour in it; the pool grows with the level
const dish=(k,n)=>{const p=PIG[k],r=.52+.40*Math.min(1,n/12),z=k==='vit'?0:k==='str'?1.9:3.7;const blob=Array.from({length:14},(_,i)=>{const a=i/14*TAU,q=19*(1+.07*Math.sin(a*3+z)+.05*Math.sin(a*5+z*2));return`${(32+Math.cos(a)*q).toFixed(1)},${(34+Math.sin(a)*q*.74).toFixed(1)}`});
  const path='M'+blob.map((b,i)=>{const[x,y]=b.split(',').map(Number),[u,v]=blob[(i+1)%14].split(',').map(Number);return`${i?'':''}${x},${y} Q${x},${y} ${((x+u)/2).toFixed(1)},${((y+v)/2).toFixed(1)}`}).join(' L')+'Z';
  return`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="41" rx="27" ry="19" fill="#0b0f13"/><path d="M3 33c2 14 13 21 29 21s27-7 29-21z" fill="#9b927d"/><path d="M8 41c5 8 13 11 24 11s19-3 24-11c-3 9-12 13-24 13S11 50 8 41z" fill="#5d5648"/><ellipse cx="32" cy="33" rx="29" ry="20" fill="#e6dcc4"/><ellipse cx="32" cy="34" rx="24.5" ry="16" fill="#b9ae95"/><ellipse cx="32" cy="35.5" rx="23" ry="14.2" fill="#d3c8ae"/><g class="pt" style="transform:scale(${r.toFixed(3)})"><path d="${path}" fill="${p.d}"/><path d="${path}" fill="${p.c}" transform="translate(1.6 1.3) scale(.95)"/><path d="M20 30c4-5 11-7 17-5-6 0-11 2-14 6z" fill="${p.l}" opacity=".85"/></g><path d="M4 31C6 20 17 13.500 32 13.500" fill="none" stroke="#fff8e6" stroke-width="1.300" opacity=".7"/></svg>`};
const STAT={vit:[['生命',s=>s.hp,170,v=>v]],str:[['伤害',s=>s.dmg*100,220,v=>Math.round(v)+'%']],end:[['体力',s=>s.st,190,v=>v],['负重',s=>s.cap,90,v=>v]]};
// while the page is open the world stands still, so she and the paint are moved from here, on the heels of the player's own pose
let st=null;
// a small warm light in front of her face: she is painted, and paint has to be seen
const lamp=(r,w)=>{const a=r.at;if(a)G.light(a[0]+Math.sin(w)*1.1,a[1]+1.95,a[2]+Math.cos(w)*1.1,[1.5,1.2,.9],4.2,0,.13)};G.YING.lamp=lamp;
const stage=(M)=>{const p=M.p,r=rig();if(!r||!r.at)return null;const[gx,gy,gz]=r.at;if(hyp(p.x-gx,p.z-gz)>7||Math.abs(p.y-gy)>1.5)return null;
  // he comes one step closer and turns, so the lens finds the two of them side by side
  const g0=Math.atan2(p.x-gx,p.z-gz);let best=null;for(const q of[0,.2,-.2,.4,-.4,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2,PI]){const g=g0+q,x=gx+Math.sin(g)*1.06,z=gz+Math.cos(g)*1.06,y=G.ground(x,z,p.y,1,1);if(y===null||Math.abs(y-gy)>.5||G.blocked&&G.blocked(x,z,y))continue;
    for(const s of[1,-1]){const cam=g+PI+s*PI/2+s*.22;let free=0;for(let d=1;d<7.6;d+=.4)if(!G.solid(x+Math.sin(cam)*d,y+1.6,z+Math.cos(cam)*d))free+=.4;else break;
      // and no post may stand between the lens and either of them
      const cx=lerp(x,gx,.4)+Math.sin(cam)*7.3,cz=lerp(z,gz,.4)+Math.cos(cam)*7.3;let hid=0;for(const o of G.obs){if(o.r<=0||o.h<1.5||hyp(o.x-gx,o.z-gz)>9||Math.abs(o.y-gy)>1)continue;for(const[tx,tz,w]of[[gx,gz,1.4],[x,z,1]]){const L=hyp(tx-cx,tz-cz),ux=(tx-cx)/L,uz=(tz-cz)/L,al=(o.x-cx)*ux+(o.z-cz)*uz,of=Math.abs((o.x-cx)*uz-(o.z-cz)*ux);if(al>.2&&al<L-.55&&of<o.r+.38)hid+=w*2.4}}
      const sc=free-Math.abs(q)*.8-hid;if(!best||sc>best.sc)best={sc,x,y,z,g,cam}}}
  if(!best)return null;return{p,r,t:0,x0:p.x,z0:p.z,y0:p.y,w0:p.yaw,...best,yaw:best.cam+.5,q:[]}};
const brush=(k)=>{const s=st;if(!s)return;s.q.push({k,t:0});if(s.q.length>1)s.q.splice(0,s.q.length-1);s.r.mood='paint';s.r.md='paint';s.r.mt=0;s.r.face='soft'};
const A=V3(),step=dt=>{const s=st;if(!s)return;dt=Math.min(dt,.05);const{p,r}=s;s.t+=dt;const u=EASE.io(clamp(s.t/.55));if(s.t<.7){p.x=lerp(s.x0,s.x,u);p.z=lerp(s.z0,s.z,u);p.y=lerp(s.y0,s.y,u)}p.yaw+=angDiff(p.yaw,s.yaw)*(1-Math.exp(-7*dt));
  const[gx,gy,gz,gw]=r.at,w=Math.atan2(p.x-gx,p.z-gz)+angDiff(Math.atan2(p.x-gx,p.z-gz),s.cam)*.78;const Y=gw+angDiff(gw,w)*(1-Math.exp(-5*dt));r.lvl=1;const b=s.q[0];
  if(b){b.t+=dt;const f=PIG[b.k].f,e=clamp((b.t-.30)/.85);
    if(e>0&&e<1){// a ribbon of wet colour runs round him from the foot up, and dries where it lands
      for(let i=0;i<5;i++){const v=e+(i/5)*dt/.85,a=s.cam+1.9-v*TAU*1.15,h=.18+1.62*v,R=.46-.12*v+.03*Math.sin(v*17);G.spark(p.x+Math.sin(a)*R,p.y+h,p.z+Math.cos(a)*R,Math.sin(a)*.10,-.10,Math.cos(a)*.10,.75+Math.random()*.35,.16+Math.random()*.10,f.map(c=>c*(.55+.35*Math.random())),0,{dr:2.5})}
      r.world(15,0,.13,0,A);if(Math.random()<.8)G.spark(A.x,A.y,A.z,0,-.2,0,.4,.10,f.map(c=>c*.8),0)}
    const F=p.own.uFlash.value,k=smooth(.25,.7,b.t)*(1-smooth(.95,1.9,b.t));if(k>.01)F.set(f[0]*.9,f[1]*.9,f[2]*.9,k*.38);
    if(!b.dn&&b.t>.95){b.dn=1;G.ringFx(p.x,p.y,p.z,.2,1.7,.7,f.map(c=>c*.8),.3);G.light(p.x,p.y+1.2,p.z,f,5,.8,1)}
    if(b.t>1.6&&r.mood==='paint'){r.mood='listen';r.face='joy';r.sp=.5}if(b.t>2.1)s.q.shift()}
  // standing this close she is inside the light he carries, and pale cloth would burn out
  {const o=r.me0.userData;s.tn=s.tn??o.uTone.value;o.uTone.value=lerp(s.tn,.53,u)}
  r.solve(gx,gy,gz,Y,0,0,dt);lamp(r,s.cam);G.light(p.x+Math.sin(s.cam)*1.9,p.y+2.1,p.z+Math.cos(s.cam)*1.9,[1.3,1.2,1.05],5,0,.12);G.fxTick(dt)};
const r0=s=>s.r.at;
const leave=()=>{const s=st;st=null;if(!s)return;const{p,r}=s;delete p.pose;if(s.tn!=null)r.me0.userData.uTone.value=s.tn;if(s.rx!=null){p.x=s.rx;p.z=s.rz}r.lvl=0;r.mood=null;r.face='';if(s.t<.7){p.x=s.x;p.z=s.z;p.y=s.y}p.yaw=Math.atan2(r.at[0]-p.x,r.at[2]-p.z);p.vx=p.vz=0;p.safe={x:p.x,y:p.y,z:p.z}};
let KD=null,sel='vit';const SAY={vit:'赭石磨细了。站稳。',str:'藤黄要趁湿上。',end:'石绿沉，得等它慢慢干。'},DONE=['好了。比刚才像活人。','这一笔很稳。','别急着碰，还没干。','颜色吃进去了。','转过来，我看看。'];
G.ui.level=back=>{const M=G.run;if(!M||M.rush)return;const R=M.R,p=M.p,ui=G.ui,{open,on,keep,panel}=ui.x;const g=mine(R);G.paused=true;let msg=SAY[sel];
  leave();st=stage(M);if(st){st.r.mood='listen';st.r.face='soft';p.pose=dt=>{const s=st;if(s.rx!=null){p.x=s.rx;p.z=s.rz}G.Actor.prototype.pose.call(p,dt);
    // however the page was closed, let go of both of them
    if(!G.paused||!G.menuCam){leave();return}step(dt);
    // the lens follows p: between frames it is handed the middle of the two, so neither is cut by the edge
    const k=.40*EASE.io(clamp(s.t/.6));s.rx=p.x;s.rz=p.z;p.x=lerp(p.x,r0(s)[0],k);p.z=lerp(p.z,r0(s)[2],k)}}
  const draw=()=>{const L0=lv(R),cost=G.lvCost(L0-1),ok=R.souls>=cost,s=G.sheetFor(M.id,R),n=G.sheetFor(M.id,{...R,lv:{...R.lv,[sel]:R.lv[sel]+1}}),P=PIG[sel];
    const rows=Object.entries(STAT).flatMap(([k,q])=>q.map(([t,f,m,w])=>{const a=f(s),b=f(n),c=Math.round(b-a);return`<p class="${c?'up':''}"><span>${t}</span><u><i class="n" style="transform:scaleX(${clamp(b/m)})"></i><i style="transform:scaleX(${clamp(a/m)})"></i></u><b>${w(a)}${c?` <em>→ ${w(b)}</em>`:''}</b></p>`})).join('');
    const ld=n.load!==s.load?`<p class="lab">补完这一笔，你会变成${G.LOADS[n.load].n}装，${G.LOADS[n.load].d}</p>`:'';
    keep(()=>open(panel('补彩'+`<span class="vo"><b>${R.souls}</b> 遗声</span>`,`<p class="ygl">${msg}</p><div class="dish">${G.TRAITS.map(([k,t])=>`<button data-l="${k}" class="${k===sel?'on':''}" style="--l:${PIG[k].l}" aria-pressed="${k===sel}">${dish(k,R.lv[k])}<b>${t}<i>${R.lv[k]}</i></b><small>${PIG[k].p}</small></button>`).join('')}</div><div class="chg">${rows}</div>${ld}<div class="gw">${G.GROW[M.id].map(([q,t,d])=>`<p class="${L0>=q?'on':''}"><i>${q} 级</i><b>${t}</b><span>${d}</span></p>`).join('')}</div>`,`<button class="btn m" data-buy ${ok?'':'disabled'}>${ok?`补一笔${P.p}`:'遗声不够'}<small>${ok?`花 ${cost}，升到 ${L0+1} 级`:`还差 ${cost-R.souls}，补一笔要 ${cost}`}</small></button><button class="btn" data-x>${back?'返回':'好了'}</button>`,'yg'),1));
    const pg=document.querySelector('.yg');pg.style.setProperty('--l',P.l);pg.style.setProperty('--c',P.c);pg.style.setProperty('--d',P.d);
    on('[data-l]',q=>{sel=q.dataset.l;msg=SAY[sel];draw()});on('[data-x]',()=>quit());on('[data-buy]',buy)};
  const quit=()=>{leave();KD=null;if(back)back();else ui.close()};
  const buy=()=>{const L0=lv(R),cost=G.lvCost(L0-1);if(R.souls<cost)return;R.souls-=cost;const t0=G.tierOf(M.id,L0);R.lv[sel]++;g.n++;M.refit();let up='';if(G.tierOf(M.id,L0+1)>t0){const q=G.GROW[M.id][t0];up=`<b>${q[1]}</b>变强了：${q[2]}`;G.sfx.ult&&G.sfx.ult(p)}p.hp=p.hpM;p.stam=p.stM;p.heals=p.healM;G.sfx.pick();G.vib&&G.vib(12);brush(sel);msg=up||pick(DONE,g.n);M.save();draw()};
  KD=e=>{const i=['Digit1','Digit2','Digit3'].indexOf(e.code);if(i>=0){sel=G.TRAITS[i][0];msg=SAY[sel];draw()}else if((e.code==='Enter'||e.code==='KeyJ')&&!e.repeat)buy();else if(e.code==='Escape'||e.code==='KeyE')quit();else return;e.preventDefault();e.stopPropagation()};
  draw()};
addEventListener('keydown',e=>{if(KD&&document.querySelector('.yg'))KD(e)},true);
}
