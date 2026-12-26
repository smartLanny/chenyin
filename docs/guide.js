// 阿应: a clay attendant fired to answer for somebody who never came. she keeps the register in the hub and lays colour back on people
'use strict';
{
const T=THREE,{B,M}=G.parts,MO=G.MONSTERS;
const CLAY=0xb06a45,CREAM=0xe0d0b0,CREAM2=0xcdb78f,TERRA=0xa86f52,TERRA2=0x7d4b37,INKC=0x1d1a22,INK2=0x2b2630,GOLD=0xc08a3c,GOLD2=0xe2b765,JADE=0x5f9a83,JADE2=0x9cc4a8,SKIN=0xe9c2a2,VERM=0xa8552f,ROSE=0xb8452f;
const HR0=0x744636,HR1=0x9f6850,HR2=0xc09674;
// bones past the common eighteen
const FB={open:18,blink:19,joy:20,iris:21,brow:22,mouth:23,talk:24,oh:25,sway:26,book:27,page:28};const CH0=29;
// hair: root, step, joints. five down the back, one before each ear
const CHAINS=[[-.066,.100,-.088,.150,5],[-.034,.100,-.104,.158,5],[0,.100,-.110,.162,5],[.034,.100,-.104,.158,5],[.066,.100,-.088,.150,5],[-.083,.070,.028,.092,4],[.083,.070,.028,.092,4]];
// and the two ends of the shawl, hung from the crook of each arm: bone, offset there, step, joints
const SHAWL=[[3,.062,-.228,-.004,.136,6],[6,-.062,-.228,-.004,.104,6]];
const NB=CH0+CHAINS.reduce((a,c)=>a+c[4],0)+SHAWL.reduce((a,c)=>a+c[5],0);
const nz=v=>{const l=hyp(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],ad=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sb=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],H=c=>typeof c==='number'?hex(c):c;
// FAR: the same figure built for when she is a hand high on the screen. fewer strands, so the ink has fewer edges to find
let FAR=0,FARGEO=null;
const cat=(P,n)=>{const o=[],m=P.length-1;for(let i=0;i<=n;i++){const u=i/n*m,k=Math.min(m-1,u|0),t=u-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(m,k+2)];o.push(b.map((_,q)=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)))}return o};
const key=(L,x)=>{let i=0;while(i<L.length-2&&x>L[i+1][0])i++;const A=L[i],D=L[i+1],p=L[Math.max(0,i-1)],q=L[Math.min(L.length-1,i+2)],h=D[0]-A[0]||1,t=clamp((x-A[0])/h);return A.map((v,k)=>{if(!k)return x;const m0=(D[k]-p[k])/(D[0]-p[0]||1)*h,m1=(q[k]-v)/(q[0]-A[0]||1)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*v+(t3-2*t2+t)*m0+(-2*t3+3*t2)*D[k]+(t3-t2)*m1})};
// any surface given as a function of two numbers. normals are taken from the function, so neighbouring strips meet without a seam
const surf=(K,nu,nv,f,c,mat,o={})=>{if(nu>8)nu=Math.ceil(nu*(FAR?.45:.68));if(nv>6)nv=Math.ceil(nv*(FAR?.4:.62));const b=K.single,s=b.n,e=1e-3,sg=o.flip?-1:1,u0=o.u0??0,u1=o.u1??1,v0=o.v0??0,v1=o.v1??1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=lerp(u0,u1,i/nu),v=lerp(v0,v1,j/nv),p=f(u,v),a=sb(f(u+e,v),f(u-e,v)),d=sb(f(u,v+e),f(u,v-e));let n=cr(a,d);const l=hyp(...n);n=l>1e-12?n.map(x=>x/l*sg):[0,1,0];const q=typeof c==='function'?c(u,v,p):c;const sw=o.sway?o.sway(u,v):0;b.v(p[0],p[1],p[2],n[0],n[1],n[2],q[0],q[1],q[2],mat,sw)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s+j*(nu+1)+i;b.ix.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}};
// a lock of hair, a ribbon, a petal: a lens-shaped tapering strip that lies along `out`
const lock=(K,pts,o={})=>{if(FAR)o={...o,groove:o.groove?.001:0};const n=Math.max(4,Math.ceil((o.n||pts.length*3)*(FAR?.36:.58))),P=cat(pts,n),w=o.w||(t=>.012),th=o.th??.35,half=o.groove?1:0,seg=half?FAR?6:o.seg>16?12:10:Math.max(4,Math.round((o.seg||8)*.72)),c0=H(o.c0??HR0),c1=H(o.c1??HR1),c2=H(o.c2??o.c1??HR2),mat=o.mat??M.skin,b=K.single,s=b.n;const F=P.map((p,i)=>{const t=nz(sb(P[Math.min(n,i+1)],P[Math.max(0,i-1)]));let y=typeof o.out==='function'?o.out(p,i/n):o.out||[0,0,1];y=nz(ad(y,t,-dt3(y,t)));return{p,t,y,x:cr(y,t)}});
  for(let i=0;i<=n;i++){const t=i/n,{p,x,y}=F[i],W=w(t),D=W*(typeof th==='function'?th(t):th),k=o.tw?o.tw*t:0,cq=t<.5?mix3(c0,c1,t*2):mix3(c1,c2,t*2-1);for(let q=0;q<=seg;q++){const a=(half?-.32+q/seg*(PI+.64):q/seg*TAU)+k,ca=Math.cos(a),sa=Math.sin(a),g=o.groove?1+o.groove*.4*Math.cos(a*6+t*3):1,nn=nz([x[0]*ca*th+y[0]*sa,x[1]*ca*(o.thn||.5)+y[1]*sa,x[2]*ca*(o.thn||.5)+y[2]*sa]),sh=(1-.22*(1-Math.max(0,sa))*(o.shade??1))*(o.groove?1+o.groove*1.6*Math.cos(a*6+t*3):1)*(o.hl?1+o.hl*ga(t-.40,.13)*Math.max(0,sa):1);b.v(p[0]+(x[0]*ca*W+y[0]*sa*D)*g,p[1]+(x[1]*ca*W+y[1]*sa*D)*g,p[2]+(x[2]*ca*W+y[2]*sa*D)*g,nn[0],nn[1],nn[2],cq[0]*sh,cq[1]*sh,cq[2]*sh,mat,o.sway?o.sway*t*t:0)}}
  for(let i=0;i<n;i++)for(let q=0;q<seg;q++){const a=s+i*(seg+1)+q;b.ix.push(a,a+1,a+seg+2,a,a+seg+2,a+seg+1)}
  if(o.cap!==0&&!half)for(const e of[0,n]){const f=F[e],c=e?c2:c0,z=b.v(...ad(f.p,f.t,(e?1:-1)*w(e/n)*.3),...f.t.map(v=>v*(e?1:-1)),...c,mat,0);for(let q=0;q<seg;q++)b.ix.push(z,s+e*(seg+1)+q,s+e*(seg+1)+q+1)}};
const ball=(K,x,y,z,r,c,mat,sy=1)=>surf(K,10,7,(u,v)=>{const a=u*TAU,q=(v*.998+.001)*PI;return[x+Math.cos(a)*Math.sin(q)*r,y-Math.cos(q)*r*sy,z+Math.sin(a)*Math.sin(q)*r]},H(c),mat,{flip:1});
// ---------- the face
const FP=[[.0165,.0030,.004,.0705],[.0190,.0150,.014,.0680],[.0232,.0248,.022,.0635],[.0310,.0355,.037,.0525],[.0425,.0495,.056,.0350],[.061,.0660,.076,.0175],[.088,.0765,.0880,.0080],[.130,.0790,.0935,.0030],[.175,.0775,.0955,-.0010],[.212,.0690,.0850,-.0050],[.243,.0480,.0590,-.0080],[.262,.0120,.0160,-.0080]];
const ga=(x,q)=>Math.exp(-(x/q)*(x/q));
const feat=(x,h)=>{const X=Math.abs(x);return .0098*ga(x,.0062+.0030*ga(h-.0740,.008))*ga(h-.0745,.0072)+.0046*ga(x,.0068)*ga(h-.090,.015)+.0018*ga(X-.0070,.0045)*ga(h-.0720,.0050)-.0046*ga(X-.035,.022)*ga(h-.104,.018)+.0020*ga(X-.034,.028)*ga(h-.142,.011)+.0042*ga(X-.044,.022)*ga(h-.068,.018)+.0044*ga(x,.0110)*ga(h-.0490,.0036)+.0042*ga(x,.0095)*ga(h-.0405,.0040)-.0018*ga(x,.014)*ga(h-.0450,.0016)+.0036*ga(x,.013)*ga(h-.018,.010)};
const face=(s,y,r)=>{const at=(x,h,f=0)=>{const q=key(FP,clamp(h,0,.262)),a=Math.asin(clamp(x/q[1],-.985,.985)),c=Math.cos(a);return[x*r,y+h*r,(q[3]+q[2]*c+feat(x,h)*Math.min(1,c*2)+f)*r]};
  const EH=.1030,EX=.0352,EW=.0232;// where the eyes are
  const lidU=(u)=>EH+u*.0022+.0146*Math.pow(Math.max(0,1-Math.pow(Math.abs(u+.05),2.4)),.70),lidL=u=>EH+u*.0022-.0074*Math.pow(Math.max(0,1-Math.pow(Math.abs(u-.10),2.6)),.7);
  const paint=(K,P,cs,mat,f,ctr)=>{const b=K.single,t=b.n,C=typeof cs==='function'?cs:()=>H(cs);const c=ctr||P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);const put=(p,i)=>{const w=at(p[0],p[1],f),q=C(p[0],p[1],i);b.v(w[0],w[1],w[2],p[0]*3,.12,.98,q[0],q[1],q[2],mat,0)};put(c,-1);P.forEach(put);for(let i=1;i<=P.length;i++)b.ix.push(t,t+i,t+(i%P.length)+1)},
    stroke=(K,P,w,c,f=.0011,mat=0)=>{if(FAR&&c===0x25100c)c=0x6b3a28;const C=H(c),b=K.single,t=b.n,n=P.length;P.forEach(([x,h],i)=>{const a=P[Math.max(0,i-1)],d=P[Math.min(n-1,i+1)],l=hyp(d[0]-a[0],d[1]-a[1])||1,nx=-(d[1]-a[1])/l,nh=(d[0]-a[0])/l,q=w(i/(n-1));for(const u of[1,-1]){const p=at(x+nx*q*u,h+nh*q*u,f);b.v(p[0],p[1],p[2],x*3,.12,.98,C[0],C[1],C[2],mat,0)}});for(let i=0;i<n-1;i++){const q=t+i*2;b.ix.push(q,q+1,q+2,q+1,q+3,q+2)}},cv=(f,n=14)=>Array.from({length:n+1},(_,i)=>f(i/n));
  s.p(B.hd,K=>{const b=K.single,sk=H(SKIN);
    // skull and neck behind the painted front
    surf(K,20,14,(u,v)=>{const a=u*TAU,h=lerp(.03,.215,v),q=key(FP,h),f=.93;return[Math.cos(a)*q[1]*r*f,y+h*r,(q[3]-.004+Math.sin(a)*q[2]*f)*r]},sk,M.skin,{flip:1});
    const nu=FAR?18:36,nv=FAR?20:40,s0=b.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=lerp(.0166,.262,j/nv),q=key(FP,h),a=lerp(-1.40,1.40,i/nu),x=Math.sin(a)*q[1],p=at(x,h),e=.0012,A=at(Math.sin(a+.02)*q[1],h),C=at(Math.sin(a-.02)*q[1],h),D=at(x,Math.min(.262,h+e)),E=at(x,Math.max(0,h-e));let n=nz(cr(sb(A,C),sb(D,E)));const X=Math.abs(x);
      // light falls on the big form; the small forms only whisper
      n=nz(mix3(n,nz([x*7.5,(h-.115)*2.6,.62]),.62));
      let k=1-.10*ga(X-.034,.020)*ga(h-.128,.010)-.10*ga(x,.010)*ga(h-.0715,.0036)-.10*smooth(.038,.016,h);const bl=.40*ga(X-.0440,.0200)*ga(h-.0770,.0140),nt=.34*ga(x,.0065)*ga(h-.0745,.0055);b.v(...p,...n,sk[0]*k*lerp(1,1.0,bl),sk[1]*k*lerp(1,.62,bl+nt),sk[2]*k*lerp(1,.56,bl+nt),M.skin,0)}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=s0+j*(nu+1)+i;b.ix.push(q,q+1,q+nu+2,q,q+nu+2,q+nu+1)}
    // ears
    for(const q of[-1,1])lock(K,[[q*.0745*r,y+.078*r,.004*r],[q*.0835*r,y+.096*r,-.006*r],[q*.0855*r,y+.118*r,-.012*r],[q*.078*r,y+.128*r,-.004*r]],{w:t=>.0125*Math.sin(PI*clamp(.18+t*.72)),th:.45,out:[q,0,.4],c0:SKIN,c1:SKIN,seg:8,n:8});
    // nose: one soft shadow under it
    stroke(K,cv(t=>{const u=t*2-1;return[u*.0042,.0668-.0010*(1-u*u)]},8),t=>.0008*Math.sin(t*PI)+.0001,0x9a5238,.0007);
    // the flower on her brow
    for(let i=0;i<8;i++){const a=i/8*TAU,R=i%2?.0092:.0128,c=[0,.1600],d=[Math.sin(a),Math.cos(a)],e=[d[1],-d[0]];paint(K,[[c[0]+d[0]*.0026,c[1]+d[1]*.0026],[c[0]+d[0]*R*.55+e[0]*.0019,c[1]+d[1]*R*.55+e[1]*.0019],[c[0]+d[0]*R,c[1]+d[1]*R],[c[0]+d[0]*R*.55-e[0]*.0019,c[1]+d[1]*R*.55-e[1]*.0019]],ROSE,0,.0012)}
    paint(K,cv(t=>[Math.cos(t*TAU)*.0022,.1600+Math.sin(t*TAU)*.0022],10),GOLD2,0,.0016);
    // a crack from the kiln, mended with gold
    const CK=[[.0700,.160],[.0655,.148],[.0672,.138],[.0615,.128],[.0640,.117]];stroke(K,CK,t=>.0011*(1-t*.6),GOLD2,.0014);stroke(K,[[.0672,.138],[.0705,.131],[.0695,.123]],t=>.0008*(1-t),GOLD2,.0014)});
  // ---- layers that change with her mood, each on its own bone
  const eye=(q,K)=>{const X=u=>q*(EX+u*EW);paint(K,[...cv(t=>[X(t*2-1),lidU(t*2-1)],18),...cv(t=>[X(1-t*2),lidL(1-t*2)],18)],(x,h)=>{const d=smooth(EH+.013,EH+.003,h);return mix3([.70,.56,.50],[.95,.92,.86],d)},0,.0005)};
  s.p(FB.open,K=>{for(const q of[-1,1]){const X=u=>q*(EX+u*EW);eye(q,K);
    // the upper lid: one loaded stroke that ends in a flick
    stroke(K,cv(t=>{const u=t*2.18-1;if(u<=1)return[X(u),lidU(u)+.0004];const k=(u-1)/.18;return[X(1+k*.20),lidU(1)+k*.0042]},22),t=>.0008+.0014*Math.pow(Math.sin(clamp(.12+t*.80)*PI),.8)*(1-smooth(.86,1,t)*.95),0x25100c,.0043);
    for(const[u,l,a]of[[.62,.0058,.75],[.86,.0062,1.05]])stroke(K,[[X(u),lidU(u)],[X(u)+q*Math.sin(a)*l*.6,lidU(u)+Math.cos(a)*l*.55],[X(u)+q*Math.sin(a)*l,lidU(u)+Math.cos(a)*l+.0006]],t=>.0010*(1-t)+.0001,0x25100c,.0042);
    stroke(K,cv(t=>{const u=-.15+t*1.12;return[X(u),lidL(u)-.0003]},10),t=>.0003+.0005*t,0x6a3020,.0030);
    stroke(K,cv(t=>{const u=-.72+t*1.62;return[X(u),lidU(u)+.0046-.0010*t]},12),t=>.0005*Math.sin(t*PI)+.0001,0xa0563c,.0010)}});
  s.p(FB.iris,K=>{for(const q of[-1,1]){const cx=q*(EX-.0006),cy=EH+.0030,R=.0136,Ry=.0156,cl=(x,h)=>{const u=clamp((q*x-EX)/EW,-1,1);return[x,clamp(h,lidL(u)+.0002,lidU(u)-.0002)]},D=(k,kx=1,n=24)=>cv(t=>cl(cx+Math.cos(t*TAU)*R*k*kx,cy+Math.sin(t*TAU)*Ry*k),n);
    paint(K,D(1),FAR?0x7a3a1c:0x3a1409,0,.0024,[cx,cy]);paint(K,D(.86),(x,h)=>mix3(H(0xe8953f),H(0x7a3014),smooth(cy-.009,cy+.007,h)),0,.0028,[cx,cy]);
    // light gathered at the bottom of the iris: rays, like the flower she wears
    for(let i=0;i<9;i++){const a=PI*(1.08+i/8*.84),d=[Math.cos(a),Math.sin(a)],e=[-d[1],d[0]];paint(K,[[.46,0],[.66,.075],[.80,0],[.66,-.075]].map(([k,w])=>cl(cx+(d[0]*k+e[0]*w)*R,cy+(d[1]*k+e[1]*w)*Ry)),[.62,.34,.13],0,.0032)}
    paint(K,D(.42),FAR?0x4a2012:0x1c0a08,0,.0034,[cx,cy]);const sp=(x,h,a,b2,c)=>paint(K,cv(t=>[x+Math.cos(t*TAU)*a,h+Math.sin(t*TAU)*b2],12),c,M.glow,.0040);sp(cx-.0038,cy+.0050,.0026,.0030,[.90,.86,.78])}});
  s.p(FB.blink,K=>{for(const q of[-1,1]){const X=u=>q*(EX+u*EW);stroke(K,cv(t=>{const u=t*2.1-1;return[X(u),EH+u*.0022-.0050*Math.max(0,1-u*u)+(u>1?.001:0)]},18),t=>.0006+.0014*Math.sin(clamp(.1+t*.85)*PI),0x25100c,.0040);for(const u of[.45,.75,.98])stroke(K,[[X(u),EH-.0050*(1-u*u)+u*.0022],[X(u)+q*.0025,EH-.0050*(1-u*u)-.0028]],t=>.0008*(1-t)+.0001,0x25100c,.0038)}});
  s.p(FB.joy,K=>{for(const q of[-1,1]){const X=u=>q*(EX+u*EW*.96);stroke(K,cv(t=>{const u=t*2-1;return[X(u),EH-.0022+.0098*Math.pow(Math.max(0,1-u*u),.8)+u*.0010]},18),t=>.0007+.0015*Math.sin(t*PI),0x25100c,.0040);for(const u of[.70,.95])stroke(K,[[X(u),EH+.0040*(1-u)],[X(u)+q*.0036,EH+.0024*(1-u)-.0004]],t=>.0008*(1-t)+.0001,0x25100c,.0038)}});
  s.p(FB.brow,K=>{for(const q of[-1,1])stroke(K,cv(t=>[q*(.0165+t*.0355),.1360+.0062*Math.sin(t*2.25+.1)-t*.0010]),t=>.0021*Math.pow(Math.sin(clamp(.16+t*.84)*PI),.6)*(1-.35*t),0x8f4a2c,.0014)});
  const MH=.0474;
  s.p(FB.mouth,K=>{// two painted petals and the line between them
    paint(K,[...cv(t=>{const u=t*2-1;return[u*.0112,MH+.0030*Math.pow(Math.max(0,1-u*u),.8)-.0010*ga(u,.22)+.0016*u*u]},14),...cv(t=>{const u=1-t*2;return[u*.0112,MH-.0036*Math.pow(Math.max(0,1-u*u),.7)+.0016*u*u]},14)],(x,h)=>mix3(H(0xb8483a),H(0xdc8670),smooth(MH+.001,MH-.003,h)*ga(x,.006)),0,.0014);
    stroke(K,cv(t=>{const u=t*2-1;return[u*.0176,MH-.0010*(1-u*u)+.0046*u*u]}),t=>.0003+.0004*Math.sin(t*PI),0x7a2a20,.0022)});
  const hole=(K,w,up,dn)=>{const U=t=>{const u=t*2-1;return[u*w,MH+up*Math.pow(Math.max(0,1-u*u),.6)+.0010*u*u]},L=t=>{const u=1-t*2;return[u*w,MH-dn*Math.pow(Math.max(0,1-u*u),.55)+.0010*u*u]};paint(K,[...cv(U,14),...cv(L,14)],0x5a1512,0,.0016);paint(K,cv(t=>[Math.cos(t*TAU)*w*.52,MH-dn*.58+Math.sin(t*TAU)*dn*.32],14),0xd0665a,0,.0020);paint(K,[...cv(t=>{const p=U(t*.72+.14);return[p[0],p[1]-.0002]},8),...cv(t=>{const p=U((1-t)*.72+.14);return[p[0],p[1]-.0013]},8)],0xf2e6d4,0,.0020);stroke(K,[...cv(U,14),...cv(L,14)],()=>.00075,0xb03020,.0024)};
  s.p(FB.talk,K=>hole(K,.0118,.0012,.0080));s.p(FB.oh,K=>hole(K,.0066,.0030,.0050));return at};
// ---------- hair
const hair=(s,y,r)=>{const sk=(a,h,o=0)=>{const q=key(FP,clamp(h,0,.262)),w=(q[1]+.007+o)*r,d=(q[2]+.007+o)*r;return[Math.sin(a)*w,y+h*r+(h>.25?o*.9*r:0),(q[3]*.6-.004)*r+Math.cos(a)*d]},c=[0,y+.12*r,-.01],out=p=>nz([p[0]-c[0],(p[1]-c[1])*.8,p[2]-c[2]]);
  s.p(B.hd,K=>{// the cap: a dome with combed grooves. a = 0 is the front
    const top=y+.276*r;surf(K,84,22,(u,v)=>{const a=lerp(.72,TAU-.72,u),t=v,h=lerp(lerp(.200,.068,smooth(.72,1.45,Math.min(a,TAU-a))),.262,Math.pow(t,.8)),p=sk(a,h,.007+.006*Math.sin(t*PI)),k=smooth(.72,1,t);p[0]*=1-k;p[2]=lerp(p[2],-.012,k);p[1]=lerp(p[1],top,k*k);const g=.0022*Math.sin(a*34)*(1-k);const n=out(p);return ad(p,n,g)},(u,v)=>mix3(H(HR0),H(HR1),.35+.55*Math.sin(v*PI*.9)+.12*Math.sin(u*190)),M.skin,{flip:0});
    surf(K,40,14,(u,v)=>{const a=lerp(-.86,.86,u),h=lerp(.212-.075*Math.pow(Math.abs(a),1.1),.262,Math.pow(v,.8)),p=sk(a,h,.007),k=smooth(.65,1,v);p[0]*=1-k;p[2]=lerp(p[2],-.012,k);p[1]=lerp(p[1],top,k*k);return p},(u,v)=>mix3(H(HR0),H(HR1),.4+.5*v),M.skin,{});
    // the fringe: parted a little off the middle, swept to both sides, short wisps left over the brow
    const PT=.05,FR=[[1.42,.034,.0150,.006,HR0,.10],[1.24,.050,.0145,.010,HR1,.08],[1.08,.062,.0155,.013,0x966049,.06],[.94,.092,.0125,.018,HR1,.09],[.80,.104,.0125,.013,HR0,.03],[.68,.112,.0125,.021,HR1,.08],[.55,.120,.0110,.015,0x966049,.03],[.43,.122,.0105,.022,HR1,.10],[.31,.140,.0085,.017,HR0,.05]].filter((q,i)=>!FAR||i%2===0);for(const q of[-1,1])for(const[a1,h1,w,o,c]of[[.62,.128,.0190,.012,HR0],[.46,.140,.0165,.015,HR1],[.34,.153,.0125,.018,0x966049]]){const a0=PT*.6;lock(K,[sk(a0-q*.01,.262,.004),sk(a0+q*.03,.236,.009+o*.5),sk(a0+q*a1*.30,.212,.007+o),sk(q*a1*.72,.186,.006+o),sk(q*a1*1.02,lerp(.186,h1,.6),.004+o*.8),sk(q*a1*1.12,h1,.002+o*.5)],{w:u=>w*Math.pow(Math.sin(PI*clamp(.16+u*.835)),.75),th:.36,out,c0:HR0,c1:c,c2:HR1,n:24,seg:20,groove:.07,hl:.20})}for(const q of[-1,1])for(const[a1,h1,w,o,c,sw]of FR){const a0=PT*.6+q*.06*(1+a1),am=q*a1*(q<0?.96:1);lock(K,[sk(a0,.261,.002+o*.5),sk(lerp(a0,am,.42),.240,.006+o),sk(lerp(a0,am,.80),lerp(.204,.186,a1/1.4),.008+o),sk(am+q*.02,lerp(.182,.134,a1/1.4),.006+o),sk(am-q*sw*.3,lerp(.166,.096,a1/1.4),.003+o*.8),sk(am-q*sw,h1,.001+o*.5)],{w:u=>(FAR?1.45:1)*w*Math.pow(Math.sin(PI*clamp(.14+u*.86)),u<.5?.5:1.35),th:.42,out,c0:HR0,c1:c,c2:c===HR0?HR1:HR2,n:24,seg:20,groove:.07,hl:.20})}
    // back of the head: long clumps from the crown to the nape
    for(let i=0;i<15;i++){const a=PI+(i-7)*.27+(FAR?0:[.03,-.05,.06,0,-.04,.05,-.02][i%7]),j=i%2,wd=FAR?.024:[.0155,.0225,.0170,.0245,.0150,.0205,.0190,.0235][i%8];if(FAR&&j)continue;lock(K,[sk(PI+(i-7)*.10,.262,.004),sk(PI+(i-7)*.20,.225,.017),sk(a,.160,.021+j*.003),sk(a,.100,.016),sk(PI+(i-7)*.25,.045,.012)],{w:u=>wd*Math.pow(Math.sin(PI*clamp(.08+u*.80)),.7),th:.30,out,c0:HR0,c1:j?HR1:0x8f5b47,c2:HR1,n:15,seg:16,groove:.07,hl:.20})}
    // two rings of hair standing on the crown, the way the figures in the tombs wear it
    for(const q of[-1,1]){const n=22,L=[];for(let i=0;i<=n;i++){const a=i/n*TAU*.93-1.75,cx=q*.040,cy=y+.338*r;L.push([cx+q*Math.cos(a)*.036+q*.010*Math.sin(a+.6),cy+Math.sin(a)*.060,-.030+.012*Math.sin(a*2)])}for(let k=0;k<3;k++){const o=k*TAU/3;lock(K,L.map((p,i)=>{const t=i/n*TAU*1.5+o,d=nz([p[0]-q*.04,p[1]-y-.338*r,0]);return[p[0]+d[0]*Math.cos(t)*.0062,p[1]+d[1]*Math.cos(t)*.0062,p[2]+Math.sin(t)*.0062]}),{w:u=>.0100*(.72+.28*Math.sin(u*PI)),th:.9,thn:1,out:[0,0,1],c0:HR0,c1:k?HR1:0x8f5b47,c2:HR0,n:34,seg:6})}
      ball(K,q*.030,y+.272*r,-.026,.026,HR0,M.skin,.7)}
    // cord that binds the rings
    for(const q of[-1,1])lock(K,Array.from({length:13},(_,i)=>{const a=i/12*TAU;return[q*.031+Math.cos(a)*.0215,y+.288*r+q*Math.cos(a)*.002,-.028+Math.sin(a)*.0215]}),{w:()=>.0052,th:1,thn:1,out:[0,1,0],c0:VERM,c1:VERM,c2:VERM,mat:M.cloth,n:24,seg:6,cap:0})});
  // hanging hair on the chains
  const part=(ci,fn)=>{const[x0,y0,z0,L,n]=CHAINS[ci],b0=CHB[ci],Y0=y+y0*r;s.pp(fn,(x,yy)=>{const t=(Y0-yy)/L;if(t<=0)return[B.hd,b0,clamp(1+t*1.5)];const k=Math.min(n-1,t|0),f=clamp(t-k);return k>=n-1?[b0+n-1,b0+n-1,0]:[b0+k,b0+k+1,smooth(.35,1,f)*.999]})};
  for(let c=0;c<5;c++){const[x0,y0,z0,L,n]=CHAINS[c],Y0=y+y0*r,len=L*n*[.86,.97,1,.97,.86][c],R=RNG(c+3);part(c,K=>{for(const[dx,dz,l,w,cc]of FAR?[[0,.002,1,.036,HR1]]:[[0,.010,.97,.031,HR0],[-.014,-.004,.92,.0215,HR1],[.015,-.006,1,.0205,0x966049],[0,-.014,.80,.0130,HR1]]){const s1=(R()-.5)*.030,s2=(R()-.5)*.034;lock(K,[[x0*.92+dx*.4,Y0+.045,z0+dz*.5+.014],[x0+dx*.8,Y0-len*l*.14,z0+dz],[x0*1.05+dx+s1,Y0-len*l*.38,z0+dz-.006],[x0*1.08+dx*1.1-s1*.8,Y0-len*l*.62,z0+dz],[x0*1.06+dx+s2,Y0-len*l*.84,z0+dz-.004],[x0*1.0+dx*.5-s2*.4,Y0-len*l,z0+dz*.6]],{w:u=>w*Math.pow(Math.sin(PI*clamp(.24+u*.755)),.60),th:.40,out:[x0*2.5,0,-1],c0:cc===HR0?0x633c30:HR0,c1:cc,c2:cc===HR0?HR1:HR2,n:28,seg:18,groove:.08})}})}
  for(const c of[5,6]){const[x0,y0,z0,L,n]=CHAINS[c],q=Math.sign(x0),Y0=y+y0*r,len=L*n;part(c,K=>{for(const[dx,dz,l,w,cc]of[[0,0,1,.0135,HR1],[q*.006,-.012,.86,.0115,HR0],[-q*.004,.010,.66,.0070,0xac7d5e]].slice(0,FAR?1:3))lock(K,[[x0*.90+dx*.3,Y0+.078,z0+dz*.4-.012],[x0+dx,Y0+.01,z0+dz],[x0+q*.006+dx,Y0-len*l*.35,z0+dz+.004],[x0+q*.008+dx,Y0-len*l*.72,z0+dz],[x0+q*.004+dx,Y0-len*l*.90,z0+dz+.004],[x0-q*.014+dx,Y0-len*l,z0+dz*.5+.010]],{w:u=>w*Math.pow(Math.sin(PI*clamp(.03+u*.955)),.60),th:.5,out:[q,0,.8],c0:HR0,c1:cc,c2:HR2,n:20,seg:16,groove:.07});
    // each is bound with a dark cord, wound smooth, with gold at both ends and two turns between
    const cuff=(h0,h1,r,c,m,fl)=>surf(K,16,6,(u,v)=>{const a=u*TAU,b=Math.pow(Math.sin(PI*(.015+v*.97)),.30);return[x0+q*.003+Math.cos(a)*.0185*r*b,Y0+lerp(h0,h1,v),z0-.004+Math.sin(a)*.0225*r*b]},H(c),m,{flip:1});cuff(-.009,.035,1,INKC,M.cloth,.05);for(const h of FAR?[-.004,.027]:[-.004,.008,.016,.027])cuff(h-.0015,h+.0045,1.10,GOLD2,M.metal,.05)})}
  return sk};
const CHB=[];{let b=CH0;for(const c of CHAINS){CHB.push(b);b+=c[4]}for(const c of SHAWL){CHB.push(b);b+=c[5]}}
// a flower that opens like the sun: three rows of narrow petals round a seed of gold. built flat, facing +z, then turned
const flower=(K,P,N,R)=>{const b=K.single,s0=b.n;for(const[n,r0,r1,w,z0,z1,c,ph,c2]of[[16,.10,1,.115,-.02,.10,TERRA,0,0xdf9a68],[16,.10,.74,.090,.06,.22,CREAM,.5,0xfff4dc],[10,.06,.44,.080,.14,.34,GOLD2,.2,0xf0cf86]].slice(R<.05?1:0))for(let i=0;i<n;i++){const a=(i+ph)/n*TAU,d=[Math.cos(a),Math.sin(a),0],k=1-.07*(i%2);lock(K,[[d[0]*r0,d[1]*r0,z0],[d[0]*r1*k*.55,d[1]*r1*k*.55,lerp(z0,z1,.75)],[d[0]*r1*k,d[1]*r1*k,z1*.8]],{w:t=>w*Math.pow(Math.sin(PI*clamp(.20+t*.78)),.75),th:.30,out:[0,0,1],c0:c,c1:c,c2,mat:n===10?M.metal:M.skin,n:7,seg:6,cap:0})}ball(K,0,0,.20,.17,GOLD2,M.metal,.9);for(let i=0;i<7;i++){const a=i/7*TAU;ball(K,Math.cos(a)*.13,Math.sin(a)*.13,.32,.045,0xf6ead0,M.bone)}
  const z=nz(N),x=nz(cr([0,1,0],z)),yy=cr(z,x);for(let i=s0;i<b.n;i++){const p=b.p,q=[p[i*3]*R,p[i*3+1]*R,p[i*3+2]*R],n=b.nr,m=[n[i*4],n[i*4+1],n[i*4+2]];for(let k=0;k<3;k++){p[i*3+k]=P[k]+x[k]*q[0]+yy[k]*q[1]+z[k]*q[2];n[i*4+k]=x[k]*m[0]+yy[k]*m[1]+z[k]*m[2]}}};
// ---------- the whole of her
MO.ying={n:'阿应',dim:{hip:.93,wst:.17,sh:.475,shw:.146,ul:.265,fl:.245,tl:.46,sl:.41,hw:.075,nk:.455},scale:1.04,wp:null,peel:.12,hp:100,po:100,sp:0,notes:0,noGrip:1,r:.42,bones:NB,npc:1,rig:()=>G.YingRig,
 mk(s){const d=s.d,Y=d.hip+d.wst,y=Y+d.nk-.06,sy=Y+d.sh-.18,r=1.10;
  s.pp=(fn,wf)=>{const a=s.k.single.n;fn(s.k);for(let i=a;i<s.k.single.n;i++){const p=s.k.single.p,w=wf(p[i*3],p[i*3+1],p[i*3+2]);s.b.push(...w)}};
  const at=face(s,y,r);hair(s,y,r);
  // ---- neck and what shows of the chest
  s.p(B.ch,K=>surf(K,26,14,(u,v)=>{const a=u*TAU,q=key([[0,.112,.074,.006],[.35,.088,.060,.002],[.55,.047,.043,-.004],[.78,.0335,.0350,-.002],[1,.0345,.0365,.006]],v);return[Math.cos(a)*q[1],Y+.235+.265*v,Math.sin(a)*q[2]+q[3]]},H(SKIN),M.skin,{flip:1}),B.hd,(x,yy)=>smooth(Y+.40,Y+.475,yy)*.9);
  // ---- the body under cream silk: [height, half width, half depth, centre]
  const BD=[[-.10,.128,.098,-.006],[-.03,.112,.086,.0],[.04,.104,.080,.004],[.11,.110,.088,.010],[.17,.121,.101,.013],[.22,.126,.100,.009],[.27,.128,.088,.002],[.31,.112,.072,-.004],[.345,.074,.058,-.008],[.37,.052,.050,-.006]];
  const bd=(a,h,o=0)=>{const q=key(BD,h);return[Math.cos(a)*(q[1]+o),Y+h,Math.sin(a)*(q[2]+o)+q[3]]};
  // lapels: where the cloth stops, as an angle away from the front for a height
  const neck=h=>smooth(.24,.38,h)*.92;
  s.p(B.ch,K=>{surf(K,56,20,(u,v)=>{const h=lerp(-.10,.352,v),g=neck(h),a=PI/2+g+u*(TAU-2*g);return bd(a,h,.004+.0016*Math.sin(a*19)*(1-v))},H(CREAM),M.cloth,{flip:1});
    // crossed the way the living wear it
    const band=(q,o,lift)=>{const P=[];for(let i=0;i<=12;i++){const t=i/12,h=lerp(.378,.108,t),a=PI/2-q*lerp(1.02,-.62,Math.pow(t,.92));P.push(bd(a,h,.009+lift+(t<.1?.004:0)))}lock(K,[[-q*.004,Y+.386,-.049-lift*.3],[q*.026,Y+.388,-.044-lift*.3],[q*.047,Y+.386,-.022],...P],{w:t=>o.w*lerp(.62,1,smooth(.05,.28,t)),th:.16,out:p=>[p[0]*1.1,.05,p[2]-.0+.02],c0:o.c,c1:o.c,c2:o.c,mat:M.cloth,n:34,seg:8})};
    band(-1,{w:.0200,c:CREAM2},.0);band(-1,{w:.0150,c:TERRA},.004);band(1,{w:.0200,c:CREAM},.006);band(1,{w:.0150,c:TERRA},.010)},B.hip,(x,yy)=>smooth(Y+.05,Y-.08,yy)*.6);
  // ---- a short dark jacket over it, open in front, edged in gold
  for(const q of[1,-1])s.p(B.ch,K=>{const f=(u,v)=>{const h=lerp(.085,.352,v),g=lerp(.62,1.06,smooth(.0,1,v)),a=PI/2-q*lerp(g,PI,u);return bd(a,h,.013+.003*Math.sin(v*PI)+.0015*Math.sin(a*15)*(1-v))};surf(K,26,16,f,H(INKC),M.cloth,{flip:q>0?0:1});
     const L=[];for(let i=0;i<=16;i++)L.push(ad(f(0,i/16),[0,0,.002]));lock(K,L,{w:()=>.0088,th:.4,out:p=>[p[0],0,p[2]+.02],c0:TERRA,c1:TERRA,c2:TERRA,mat:M.cloth,n:26,seg:6});lock(K,L.map(p=>ad(p,[q*.0085,0,.0016])),{w:()=>.0020,th:.9,out:p=>[p[0],0,p[2]+.02],c0:GOLD2,c1:GOLD2,c2:GOLD2,mat:M.metal,n:26,seg:5});
     const D=[];for(let i=0;i<=20;i++)D.push(f(i/20,.0));lock(K,D,{w:()=>.0085,th:.4,out:p=>[p[0],-.05,p[2]],c0:TERRA,c1:TERRA,c2:TERRA,mat:M.cloth,n:28,seg:6})},q>0?B.uL:B.uR,(x,yy)=>smooth(.085,.17,Math.abs(x))*.45*smooth(Y+.36,Y+.22,yy));
  // ---- arms: dark half sleeves, cream sleeves that open at the wrist
  for(const q of[1,-1]){const x=q*d.shw,U=q>0?B.uL:B.uR,F=U+1,ey=sy-d.ul,wy=ey-d.fl;
   s.p(U,K=>{const f=(u,v)=>{const a=u*TAU,t=v,q2=key([[0,.066,.070,0,0],[.35,.062,.066,0,.0],[.62,.058,.062,.0,0],[.82,.051,.056,0,-.010],[1,.022,.034,0,-.038]],t),w=1+.05*Math.sin(a*6)*(1-t)*(1-t);return[x+q*q2[4]*1+Math.cos(a)*q2[1]*w,lerp(ey+.085,sy+.052,t),Math.sin(a)*q2[2]*w-.004]};surf(K,26,12,f,H(INKC),M.cloth,{flip:1});surf(K,26,2,(u,v)=>{const p=f(u,v*.12);return[x+(p[0]-x)*1.05,p[1]-.004,p[2]*1.05]},H(TERRA),M.cloth,{flip:1});surf(K,26,1,(u,v)=>{const p=f(u,.12+v*.03);return[x+(p[0]-x)*1.06,p[1]-.004,p[2]*1.06]},H(GOLD2),M.metal,{flip:1});surf(K,24,8,(u,v)=>{const a=u*TAU,w=1+.05*Math.sin(a*5+v*3);return[x+Math.cos(a)*lerp(.047,.053,v)*w,lerp(ey-.02,ey+.12,v),Math.sin(a)*lerp(.049,.055,v)*w]},H(CREAM),M.cloth,{flip:1})},F,(a,yy)=>smooth(ey+.075,ey-.02,yy)*.5);
   s.p(F,K=>{const S=[[0,.071,.088,-.022],[.10,.068,.084,-.020],[.35,.056,.070,-.012],[.70,.048,.052,-.002],[1,.047,.049,0]],SLV=0xc4b28e,f=(u,v)=>{const a=u*TAU,g=key(S,v),w=1+.07*Math.sin(a*5+v*4+q)*(1-v)*1.1+.02*Math.sin(a*11);return[x+Math.cos(a)*g[1]*w,lerp(wy+.018,ey+.025,v),Math.sin(a)*g[2]*w+g[3]]};surf(K,30,18,f,H(SLV),M.cloth,{flip:1,sway:(u,v)=>.10*(1-v)});surf(K,30,3,(u,v)=>{const p=f(u,v*.13);return[x+(p[0]-x)*1.03,p[1]-.003,p[2]*1.03]},H(TERRA),M.cloth,{flip:1,sway:(u,v)=>.10*(1-v*.13)});surf(K,30,1,(u,v)=>{const p=f(u,.13+v*.022);return[x+(p[0]-x)*1.035,p[1]-.003,p[2]*1.035]},H(GOLD2),M.metal,{flip:1,sway:()=>.087})});
   s.p(F,K=>{surf(K,12,4,(u,v)=>{const a=u*TAU,r=lerp(.0185,.030,v);return[x+Math.cos(a)*r*.9,lerp(wy-.004,ey+.02,v),Math.sin(a)*r]},H(SKIN),M.skin,{flip:1});const S2=[[0,.066,.082,-.020],[.35,.050,.062,-.010],[1,.040,.042,0]];surf(K,18,5,(u,v)=>{const a=u*TAU,g=key(S2,v);return[x+Math.cos(a)*g[1],lerp(wy+.022,ey-.02,v),Math.sin(a)*g[2]+g[3]]},(u,v)=>mix3(H(0xcfa574),H(0x7d5638),v),M.cloth,{sway:(u,v)=>.10*(1-v)})});
   hand(s,q,x,wy)}
  // ---- the skirt: high under the breast, striped, every stripe a pleat
  const n=24,SK=[[0,.330,.315,-.020],[.06,.318,.302,-.020],[.25,.268,.248,-.016],[.5,.212,.190,-.010],[.72,.166,.143,-.004],[.88,.126,.104,.002],[1,.1085,.0885,.010]],y0=.022,y1=Y+.135;
  const sf=(u,v)=>{const a=u*TAU,g=key(SK,v),fo=Math.pow(1-v,1.25),pl=.052*Math.sin(a*n/2)*(.25+fo)+.07*fo*Math.sin(a*3+.7)+.045*fo*Math.sin(a*5+2)+.07*fo*Math.cos(a-.5);return[Math.cos(a)*g[1]*(1+pl),lerp(y0,y1,v)+.010*fo*Math.sin(a*3),Math.sin(a)*g[2]*(1+pl)+g[3]]};
  const swy=(u,v)=>Math.pow(1-v,2)*.42;
  for(const q of[1,-1])s.p(B.hip,K=>{for(let i=0;i<n;i++){const u=(i+.5)/n,c=Math.cos(u*TAU);if((c>=0)!==(q>0))continue;const col=i%2?TERRA:CREAM,C=H(col),D=C.map((v,k)=>v*[.86,.78,.72][k]);surf(K,5,26,sf,(uu,v)=>mix3(D,C,smooth(0,.42,v)),M.cloth,{flip:1,u0:i/n,u1:(i+1)/n,v0:.052,sway:swy});surf(K,5,2,(uu,v)=>{const p=sf(uu,v);return[p[0]*1.004,p[1],(p[2]+.02)*1.004-.02]},H(INKC),M.cloth,{flip:1,u0:i/n,u1:(i+1)/n,v0:0,v1:.044,sway:swy});surf(K,5,1,(uu,v)=>{const p=sf(uu,v);return[p[0]*1.008,p[1],(p[2]+.02)*1.008-.02]},H(GOLD2),M.metal,{flip:1,u0:i/n,u1:(i+1)/n,v0:.044,v1:.054,sway:swy})}},q>0?B.tL:B.tR,(x,yy)=>smooth(d.hip+.02,.25,yy)*.34*smooth(0,.09,Math.abs(x)));
  // band under the breast, with its knot, two long ends and a small clay bell
  s.p(B.ch,K=>{const f=(o,h0,h1)=>(u,v)=>{const p=bd(u*TAU,lerp(h0,h1,v),0),g=key(SK,1);return[Math.cos(u*TAU)*(g[1]+o),Y+lerp(h0,h1,v),Math.sin(u*TAU)*(g[2]+o)+g[3]]};surf(K,36,4,f(.0085,.092,.150),H(INKC),M.cloth,{flip:1});for(const h of[.090,.147])surf(K,36,1,f(.0105,h,h+.0055),H(GOLD2),M.metal,{flip:1});
    for(let i=0;i<16;i++){const a=PI*(.02+i/15*.96),p=f(.0098,.120,.120)(a/TAU,0);ball(K,p[0],p[1],p[2],.0042,i%2?GOLD2:0xe9d9b6,i%2?M.metal:M.bone)}
    const kx=.034,ky=Y+.118,kz=.105;for(const[dx,dy,l,w,z,c]of[[-1,.42,.062,.0185,.004,TERRA2],[1,.36,.058,.0175,.004,TERRA2],[-1,.06,.050,.0140,.011,TERRA],[1,.02,.047,.0135,.011,TERRA]])lock(K,[[kx,ky,kz+z],[kx+dx*l*.45,ky+dy*l*.6,kz+z+.008],[kx+dx*l*.85,ky+dy*l*.8,kz+z+.002],[kx+dx*l,ky+dy*l*.5,kz+z-.010]],{w:t=>w*Math.pow(Math.sin(PI*clamp(.10+t*.80)),.8),th:.30,out:[0,0,1],c0:TERRA2,c1:c,c2:c,mat:M.cloth,n:12,seg:8});ball(K,kx,ky,kz+.012,.0125,TERRA,M.cloth,.9)},B.hip,()=>.45);
  s.p(B.hip,K=>{for(const[x0,x1,l,ph,c]of[[.028,.050,.62,0,TERRA],[.042,.092,.50,1.2,TERRA2]]){const L=[];for(let i=0;i<=10;i++){const t=i/10,hh=Y+.112-l*t,v=(hh-y0)/(y1-y0),a=PI/2-lerp(x0,x1*1.6,t)/.14*.42,p=sf(a/TAU,v);L.push([p[0]+.004*Math.sin(t*9+ph),hh,p[2]+.016+.006*Math.sin(t*7+ph)])}lock(K,L,{w:t=>.0135+.004*t,th:.12,out:[.25,0,1],c0:c,c1:c,c2:0xd08c60,mat:M.cloth,n:30,seg:6,sway:.22});const e=L[10];for(let i=0;i<5;i++)lock(K,[[e[0]+(i-2)*.0055,e[1]+.002,e[2]],[e[0]+(i-2)*.007,e[1]-.045,e[2]+.003]],{w:()=>.0024,th:.9,c0:GOLD2,c1:GOLD2,c2:GOLD,mat:M.cloth,n:4,seg:5,sway:.22})}
    // jade ring and bell on a cord
    const A=sf((PI/2+.30)/TAU,.80),cz=A[2]+.020;lock(K,[[A[0]+.02,Y+.10,.112],[A[0],Y+.02,cz-.004],[A[0],Y-.10,cz+.012]],{w:()=>.0026,th:1,thn:1,c0:VERM,c1:VERM,c2:VERM,mat:M.cloth,n:10,seg:5});lock(K,Array.from({length:17},(_,i)=>{const a=i/16*TAU;return[A[0]+Math.cos(a)*.0185,Y-.118+Math.sin(a)*.0185,cz+.016]}),{w:()=>.0058,th:.8,thn:1,c0:JADE2,c1:0xb8d8bc,c2:JADE2,mat:M.bone,n:28,seg:7,cap:0});
    surf(K,16,8,(u,v)=>{const g=key([[0,.0225],[.12,.0205],[.5,.0165],[.8,.0115],[1,.0030]],v)[1],a=u*TAU;return[A[0]+Math.cos(a)*g,Y-.192+v*.040,cz+.020+Math.sin(a)*g]},H(CLAY),M.bone,{flip:1});for(let i=-2;i<3;i++)lock(K,[[A[0]+i*.004,Y-.186,cz+.02],[A[0]+i*.007,Y-.260,cz+.024]],{w:()=>.0026,th:.9,c0:VERM,c1:VERM,c2:TERRA2,mat:M.cloth,n:5,seg:5,sway:.16})},B.tR,(x,yy)=>smooth(Y-.05,.30,yy)*.20);
  // ---- toes of the shoes, curled like a cloud, looking out from under the hem
  for(const q of[1,-1])s.p(q>0?B.oL:B.oR,K=>{const x=q*d.hw;surf(K,14,10,(u,v)=>{const a=u*TAU,z=lerp(-.06,.310,v),g=key([[0,.030,.030],[.3,.040,.040],[.75,.040,.034],[.93,.028,.026],[1,.004,.006]],v);return[x+Math.cos(a)*g[1],.030+Math.max(-.026,Math.sin(a)*g[2]),z]},H(TERRA2),M.cloth,{flip:0});lock(K,[[x,.034,.285],[x,.066,.322],[x,.092,.304],[x,.082,.284]],{w:t=>.030*(1-.45*t),th:.42,out:[0,.3,1],c0:TERRA,c1:TERRA,c2:GOLD2,mat:M.cloth,n:12,seg:8});surf(K,14,1,(u,v)=>{const a=u*TAU;return[x+Math.cos(a)*.043,.004+v*.012,.13+Math.sin(a)*.185]},H(CREAM),M.cloth,{flip:1})});
  // ---- shawl: it runs behind the back from one elbow to the other
  s.pp(K=>surf(K,44,7,(u,v)=>{const a=lerp(-.10,PI+.10,u),w=(v-.5)*lerp(.30,1,smooth(0,.16,Math.min(u,1-u))),dip=Math.sin(a),x=Math.cos(a)*(.222+.012*Math.sin(v*PI)),z=-Math.sin(a)*.150-.012+.012*Math.sin(v*PI*2+u*7);return[x,sy-d.ul+.055-dip*.080+w*(.075+.075*dip)+.006*Math.sin(u*20+v*4),z]},(u,v)=>mix3(H(JADE2),H(JADE),Math.abs(v-.5)*1.4),M.cloth,{}),(x)=>[B.ch,x>0?B.uL:B.uR,smooth(.09,.21,Math.abs(x))*.92]);
  SHAWL.forEach(([bn,ox,oy,oz,L,m],i)=>{const q=i?-1:1,X=q*d.shw+ox,Y0=sy+oy,Z=oz,b0=CHB[7+i],len=L*m;s.pp(K=>{const f=(u,v)=>{const t=1-v,w=lerp(.050,.150,Math.pow(t,.7)),fo=lerp(.020,.013,t),a=(u-.5);return[X+a*w*.86+fo*.40*Math.sin(u*PI*5+1),Y0+.045-(len+.045)*t+.018*Math.sin(u*PI*3)*t*t,Z+a*w*.45+fo*Math.sin(u*PI*5+t*1.6)]},cl=(u,v)=>v<.045?H(GOLD2):v<.10?H(CREAM2):v<.115?H(GOLD2):mix3(H(JADE),H(JADE2),.25+.6*v);surf(K,30,34,f,cl,M.cloth,{});},(x,yy)=>{const t=(Y0-yy)/L;if(t<=0)return[bn,b0,clamp(1+t*2.5)];const k=Math.min(m-1,t|0),g=clamp(t-k);return k>=m-1?[b0+m-1,b0+m-1,0]:[b0+k,b0+k+1,smooth(.2,1,g)*.999]})});
  // ---- the flower she is known by, and what swings from it
  const FP3=[.092,y+.226*r,.044];s.p(B.hd,K=>{flower(K,FP3,[.62,.20,.76],.080);flower(K,[-.088,y+.232*r,.006],[-.86,.30,.40],.030);
    // a comb of gold between the rings
    lock(K,Array.from({length:11},(_,i)=>{const a=PI*(.12+i/10*.76);return[Math.cos(a)*.058,y+.262*r+Math.sin(a)*.026,.034-.010*Math.sin(a)]}),{w:t=>.0058+.0030*Math.sin(t*PI),th:.5,out:[0,.4,1],c0:GOLD,c1:GOLD2,c2:GOLD,mat:M.metal,n:22,seg:6});for(let i=0;i<5;i++){const a=PI*(.24+i/4*.52);ball(K,Math.cos(a)*.060,y+.268*r+Math.sin(a)*.027,.040,.0052,i%2?0xf4e8cf:VERM,M.bone)}
    for(const q of[-1,1]){ball(K,q*.0885,y+.066*r,-.004,.0062,JADE2,M.bone);ball(K,q*.0885,y+.050*r,-.004,.0042,GOLD2,M.metal)}});
  s.p(FB.sway,K=>{for(const[dx,l,k]of[[-.020,.075,3],[0,.098,4],[.020,.082,3]]){const x=FP3[0]+dx*.55+.004,z=FP3[2]+.010-dx*.8,y2=FP3[1]-.050;lock(K,[[x,y2+.022,z],[x,y2-l,z]],{w:()=>.0013,th:1,c0:GOLD,c1:GOLD,c2:GOLD,mat:M.metal,n:6,seg:4});for(let i=0;i<k;i++)ball(K,x,y2-l*(i+.6)/k,z,.0044,i%2?0xf4e8cf:GOLD2,i%2?M.bone:M.metal);lock(K,[[x,y2-l,z],[x,y2-l-.012,z],[x,y2-l-.026,z]],{w:t=>.0062*Math.sin(PI*clamp(.1+t*.88)),th:.4,out:[.6,0,.8],c0:VERM,c1:TERRA,c2:GOLD2,mat:M.metal,n:7,seg:6})}});
  // ---- what she holds
  const L2=.0965;
  s.p(B.w,K=>{const c=0x6a4a30;lock(K,[[0,-.118,0],[0,.092,0]],{w:t=>.0052-.0008*t,th:1,thn:1,c0:c,c1:0x8c6a42,c2:c,mat:M.wood,n:8,seg:8});ball(K,0,-.121,0,.0062,GOLD2,M.metal);lock(K,[[0,.084,0],[0,.100,0]],{w:()=>.0066,th:1,thn:1,c0:GOLD,c1:GOLD2,c2:GOLD,mat:M.metal,n:4,seg:8});lock(K,[[0,.098,0],[0,.122,0],[0,.148,.001]],{w:t=>.0095*Math.pow(Math.sin(PI*clamp(.30+t*.70)),.8)+.0002,th:1,thn:1,c0:0xe8dcc4,c1:0xb06a3c,c2:0x6e3a20,mat:M.skin,n:10,seg:9})});
  s.p(FB.book,K=>{// the register, open: two leaves of a stitched book, columns of names
    const W=.118,L=.182;for(const q of[-1,1]){const lf=(u,v)=>[q*u*W,.010+.014*Math.sin(Math.min(1,u*1.15)*PI)*(1-u*.55)+(1-u)*.004,(v-.5)*L];surf(K,12,3,lf,(u,v)=>mix3(H(0xc9b48c),H(0xf0e4c8),smooth(0,.22,u)),M.bone,{flip:q>0?1:0});surf(K,12,2,(u,v)=>{const p=lf(u,v);return[p[0]*1.05,p[1]-.014,p[2]*1.06]},H(0x3a4a5c),M.cloth,{flip:q>0?1:0});surf(K,1,8,(u,v)=>{const p=lf(1,v);return[p[0],p[1]-u*.012,p[2]]},H(0xd8c8a4),M.bone,{flip:q>0?0:1});for(const e of[0,1])surf(K,10,1,(u,v)=>{const p=lf(u,e);return[p[0],p[1]-v*.012,p[2]]},H(0xd8c8a4),M.bone,{flip:(q>0)===(e>0)?1:0});
      const R=RNG(q+4);const ink=(u,v,w,h,c)=>{const p=lf(u,v);surf(K,1,1,(a,b)=>[p[0]+(a-.5)*w,p[1]+.0009,p[2]+(b-.5)*h],H(c),0,{flip:1})};for(let c=0;c<6;c++){const u=.15+c*.140;for(let k=0;k<9;k++){if(R()<.08||c===5&&q>0&&k>3)continue;const v=.10+k*.092,cc=c===2&&k<2?ROSE:0x2a2020,n=2+(R()*2.4|0);for(let z=0;z<n;z++)ink(u,v+(z-(n-1)/2)*.020,.0050+.0040*R(),.0010,cc);ink(u+(R()-.5)*.02,v,.0010,.0070+.0030*R(),cc)}}}});
  // the thumb that keeps it open, and the fingertips under its near edge: the book lies in a hand, not on a sleeve
  s.p(FB.book,K=>{for(const e of[1]){lock(K,[[-.012,-.020,e*(L2+.030)],[-.010,.006,e*(L2+.024)],[-.006,.021,e*(L2+.002)],[-.002,.019,e*(L2-.026)]],{w:t=>.0105*(1-.30*t),th:.85,thn:1,out:[0,1,0],c0:SKIN,c1:SKIN,c2:0xf0bfa4,n:12,seg:8,shade:.4});for(let i=0;i<4;i++){const x=-.030+i*.0165,e=-1;lock(K,[[x-.004,-.020,e*(L2-.040)],[x,-.021,e*(L2-.006)],[x+.002,-.012,e*(L2+.007)],[x+.002,.003,e*(L2+.008)]],{w:t=>.0082*(1-.22*t),th:.9,thn:1,out:[0,0,e],c0:SKIN,c1:SKIN,c2:0xf0bfa4,n:10,seg:7,shade:.4})}}});
  s.p(FB.page,K=>surf(K,10,3,(u,v)=>[u*.115,.012+.010*Math.sin(u*PI),(v-.5)*.178],H(0xf2e8d0),M.bone,{flip:1}))}};
// hands small enough to be worth drawing: palm, four fingers in three bends, a thumb. right one closed on a brush, left one open under a book
const hand=(s,q,x,wy)=>s.p(q>0?B.hL:B.hR,K=>{const R=q<0,c=SKIN;surf(K,14,8,(u,v)=>{const a=u*TAU,g=key([[0,.0225,.0200,.006],[.35,.0255,.0245,.004],[.7,.0190,.0205,.0],[1,.0195,.0205,0]],v);return[x+Math.cos(a)*g[1]*.62,lerp(wy-.066,wy+.045,v),Math.sin(a)*g[2]*1.15+g[3]]},H(c),M.skin,{flip:1});
  // palm looks inward (-q x); fingers spread along z
  for(let i=0;i<4;i++){const z=.0232-i*.0122,l=[.92,1,.95,.78][i]*.030,cu=R?[.55,.88,.98,1.06][i]:[.16,.20,.26,.34][i],P=[[x,wy-.056,z]];let a=R?.25:.05;for(let k=0;k<3;k++){a+=cu*(k?1:.7);const e=P[P.length-1],m=l*(1-.18*k);P.push([e[0]-q*Math.sin(a)*m,e[1]-Math.cos(a)*m,e[2]*1+(z>0?.0006:-.0006)])}lock(K,P,{w:t=>.0076*(1-.24*t),th:.95,thn:1,out:[q,0,0],c0:c,c1:c,c2:0xf0bfa4,n:9,seg:7,shade:.4})}
  lock(K,R?[[x-q*.004,wy-.018,.022],[x-q*.020,wy-.036,.037],[x-q*.036,wy-.056,.034],[x-q*.043,wy-.073,.026]]:[[x-q*.004,wy-.016,.022],[x-q*.012,wy-.034,.042],[x-q*.018,wy-.054,.054],[x-q*.023,wy-.071,.057]],{w:t=>.0088*(1-.36*t),th:.95,thn:1,out:[q,0,.3],c0:c,c1:c,c2:0xf0bfa4,n:9,seg:7,shade:.4});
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
G.YingRig=class extends G.Rig{
  constructor(me,dim,sc){super(me,dim,sc);this.me0=me;G.YING.rig=this;const d=this.d,Y=d.hip+d.wst,y=Y+d.nk-.06,r=1.10,h=this.hy=y;const add=b=>{this.bind.push(b);this.pos.push(v());this.q.push(Qn());this.sc.push([1,1,1])};const E=y+.1035*r;for(const b of[[0,E,.08],[0,E,.08],[0,E,.08],[0,E,.08],[0,y+.139*r,.08],[0,y+.0474*r,.09],[0,y+.0474*r,.09],[0,y+.0474*r,.09],[.096,y+.224*r-.028,.040],[0,0,0],[0,0,0]])add(b);
    this.ch=CHAINS.map(([x,yy,z,L,n],c)=>{const N=[];for(let i=0;i<=n;i++){const p=V3(x,y+yy*r-i*L,z);N.push({p:p.clone(),o:p.clone()});if(i<n)add([p.x,p.y,p.z])}return{x,y:yy*r,z,L,n,N,b:CHB[c],h:2}}).concat(SHAWL.map(([h,ox,oy,oz,L,n],c)=>{const N=[],B0=this.bind[h];for(let i=0;i<=n;i++){const p=V3(B0[0]+ox,B0[1]+oy-i*L,oz);N.push({p:p.clone(),o:p.clone()});if(i<n)add([p.x,p.y,p.z])}return{x:ox,y:oy,z:oz,L,n,N,b:CHB[7+c],h}}));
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
    this.own_=0;super.setPose({h:I.h||Z0,hr:Z0,c:C,hd:Hd,w:W,d:D,lh:L,ro:0,fw:0},dt,m==='paint'?16:this.fresh?5.5:99);this.fresh=1;this.own_=1;
    const k=this.kq?1-Math.exp(-7*dt):1;this.kq=1;this.hq[0]=this.hq[0]||Qn();this.hq[1]=this.hq[1]||Qn();this.handQ(1,I.F1,I.N1,QA);this.hq[0].slerp(QA,k);this.handQ(-1,I.F2,I.N2,QA);this.hq[1].slerp(QA,k);this.bt=damp(this.bt??I.bt,I.bt,6,dt);
    // face: lids, gaze, brows, mouth
    const fm=this.face||(m==='bow'?'joy':'');this.bl=(this.bl??2)-dt;if(this.bl<-.17){this.bl=1.6+Math.random()*3.6;if(Math.random()<.18)this.bl=.12}const bk=this.bl<0?1-Math.abs(this.bl+.085)/.085:0;f.lid=damp(f.lid,(m==='write'?.76:fm==='soft'?.70:fm==='up'||fm==='oh'?1:.87),9,dt);const l0=f.lid;f.lid=l0*(1-bk);f.joy=fm==='joy'?1:0;f.brow=damp(f.brow,fm==='up'?.0060:fm==='sad'?-.0015:m==='talk'?.0014+.0012*Math.sin(t*1.9):m==='write'?.0016:.0004,8,dt);
    f.gx=damp(f.gx,clamp((ha-lk.yaw)*.9,-1,1)*fw*.0032+Math.sin(t*.7)*Math.sin(t*1.9)*.0010,12,dt);f.gy=damp(f.gy,m==='write'?-.0022:0,8,dt);
    this.sp=Math.max(0,(this.sp||0)-dt);const v=this.sp>0?1:0,a=v*clamp(.42+.38*Math.sin(t*15.7)+.34*Math.sin(t*9.3+1)+.2*Math.sin(t*23));f.talk=damp(f.talk,a,26,dt);f.oh=damp(f.oh,v&&Math.sin(t*4.1)>.86?.8:fm==='oh'?.7:0,24,dt);
    super.solve(wx,wy,wz,yaw,vf,vs,dt,o);f.lid=l0}
  // the plain version stands in while her head is small on the screen
  lod(){const c=G.cam;if(!c||!this.at)return;const d=hyp(c.position.x-this.at[0],c.position.y-this.at[1]-1.4,c.position.z-this.at[2]),h=.30/(2*Math.max(.3,d)*Math.tan(c.fov*PI/360))*(G.H||1600),far=!G.YING.noLod&&(this.farOn?h<190:h<160);if(far===this.farOn)return;this.farOn=far;const me=this.me0;if(far&&!FARGEO){FAR=1;const s=new G.parts.S(MO.ying.dim);MO.ying.mk(s);FARGEO=s.mesh().geometry;FAR=0}this.near0=this.near0||me.geometry;me.geometry=far?FARGEO:this.near0}
  // the wrists follow what is held, not the forearm
  upload(){if(!this.ch)return super.upload();this.lod();const P=this.pos,Q=this.q,hd=P[2],hq=Q[2],f=this.f,B0=this.bind,S=this.sc,dt=Math.min(.04,this.dtt||.016);
    if(this.hq[0])Q[5].copy(this.hq[0]);if(this.hq[1])Q[8].copy(this.hq[1]);
    const hb=B0[2],on=(b,dx=0,dy=0)=>{P[b].set(B0[b][0]-hb[0]+dx,B0[b][1]-hb[1]+dy,B0[b][2]-hb[2]).applyQuaternion(hq).add(hd);Q[b].copy(hq)};
    const lid=clamp(f.lid),jy=f.joy>.5,o=!jy&&lid>.16,z=(b,s)=>{S[b][0]=s?1:0;S[b][1]=s;S[b][2]=s?1:0};on(18,0,(1-lid)*-.0035);on(21,f.gx,f.gy+(1-lid)*-.0035);on(19);on(20);on(22,0,f.brow);for(const b of[23,24,25])on(b);z(18,o?lid:0);z(21,o?lid:0);z(19,!jy&&!o?1:0);z(20,jy?1:0);const op=f.oh>.12,tk=!op&&f.talk>.10;z(23,!op&&!tk?1:0);z(24,tk?.25+.85*f.talk:0);z(25,op?.4+.75*f.oh:0);if(tk){S[24][0]=.80+.25*(1-f.talk)}
    // ornament: a damped swing
    on(26);const w=this.sw,ax=(hd.x-(this.hx??hd.x))/dt,az=(hd.z-(this.hz??hd.z))/dt;this.hx=hd.x;this.hz=hd.z;w[2]+=(-70*w[0]-5*w[2]-ax*9+Math.sin(this.breath*1.3)*.35)*dt;w[3]+=(-70*w[1]-5*w[3]+az*9+Math.sin(this.breath*1.05+1)*.3)*dt;w[0]=clamp(w[0]+w[2]*dt,-.6,.6);w[1]=clamp(w[1]+w[3]*dt,-.6,.6);Q[26].setFromEuler(EU.set(w[1],0,w[0]));
    // hair
    const dy=angDiff(this.ly,this.yaw);this.ly=this.yaw;const c0=Math.cos(-dy*.8),s0=Math.sin(-dy*.8),ch=P[1],T0=this.breath,qi=q2.copy(hq);
    for(const c of this.ch){const N=c.N;const sl=c.h!==2;a1.set(c.x,c.y,c.z).applyQuaternion(Q[c.h]).add(P[c.h]);N[0].p.copy(a1);const front=c.z>0&&!sl;if(!this.hin)for(let i=1;i<=c.n;i++){N[i].p.set(a1.x*(1+(front?0:.06*i)),a1.y-c.L*i,a1.z-(front||sl?0:.012*i));N[i].o.copy(N[i].p)}
      for(let k=0;k<2;k++){const h=dt/2,dr=Math.pow(.90,h*60);for(let i=1;i<=c.n;i++){const n=N[i];if(!k&&dy){const X=n.o.x,Z=n.o.z;n.o.x=X*c0-Z*s0*-1;n.o.z=Z*c0+X*s0*-1}a2.copy(n.p);const wx=(Math.sin(T0*.9+i*.55+c.x*9)*.5+Math.sin(T0*2.3+i)*.16)*(front?.5:.9),wz=(Math.sin(T0*.7+i*.5)*.32-.10)*(front?.5:1);n.p.x+=(n.p.x-n.o.x)*dr+wx*h*h;n.p.y+=(n.p.y-n.o.y)*dr-9.5*h*h;n.p.z+=(n.p.z-n.o.z)*dr+wz*h*h;if(front){const e=1-Math.exp(-5*h);n.p.x+=(a1.x-n.p.x)*e;n.p.z+=(a1.z-n.p.z)*e*.5}n.o.copy(a2)}
        for(let it=0;it<4;it++)for(let i=1;i<=c.n;i++){const n=N[i];
          // keep off the body: shoulders, back, skirt
          const yy=n.p.y-ch.y;const g=sl?[.150+Math.max(0,-yy)*.225,.125+Math.max(0,-yy)*.205,-.01]:yy>.30?[.085,.080,-.004]:yy>.16?[.150,.112,0]:yy>-.05?[.165,.158,-.004]:[.165+(-yy-.05)*.15,.158+(-yy-.05)*.15,0],bx=ch.x*.6,bz=ch.z*.6+g[2],ex=(n.p.x-bx)/g[0],ez=(n.p.z-bz)/g[1],l=hyp(ex,ez);if(l<1.10&&yy<.36){if(front){n.p.z=Math.max(n.p.z,bz+g[1]*1.12*Math.sqrt(Math.max(0,1-Math.min(1,ex*ex)))+.006)}else{const m=1.10/Math.max(l,.05);n.p.x=bx+ex*m*g[0];n.p.z=bz+ez*m*g[1]}}
          if(!front&&!sl&&n.p.z>-.06)n.p.z=-.06;{const top=N[i-1].p.y-c.L*.35;if(n.p.y>top){n.p.y=top;n.o.y=Math.max(n.o.y,top)}}a3.copy(n.p).sub(N[i-1].p);const L=a3.length()||1e-4;if(i===1)n.p.copy(N[0].p).addScaledVector(a3,c.L/L);else{const e=(L-c.L)/L*.5;n.p.addScaledVector(a3,-e);N[i-1].p.addScaledVector(a3,e)}}}
      for(let i=0;i<c.n;i++){const b=c.b+i;P[b].copy(N[i].p);a3.copy(N[i+1].p).sub(N[i].p).normalize();q1.setFromUnitVectors(DOWN,a3);Q[b].copy(q1);if(sl){if(i<3){EU.setFromQuaternion(qi.copy(Q[1]),'YXZ');Q[b].multiply(qi.setFromEuler(EU.set(0,EU.y,0)))}}else if(i<2){qi.copy(hq);EU.setFromQuaternion(qi,'YXZ');qi.setFromEuler(EU.set(0,EU.y*(i?.3:.7),0));Q[b].multiply(qi)}}}
    this.hin=1;
    // the book lies on the left hand; one leaf turns now and then
    const k=this.bookK;S[27]=k>.02?[k,k,k]:[0,0,0];if(this.bk){P[27].copy(this.bk.p);Q[27].copy(this.bk.q)}else{a1.set(-.030,-.052,.012).applyQuaternion(Q[5]);P[27].copy(P[5]).add(a1);Q[27].setFromEuler(EU.set(-(this.bt||.5),PI+.10,.06,'YXZ'));P[27].y+=.012}
    // the brush sits between finger and thumb
    if(this.kq){a1.set(.040,-.072,.022).applyQuaternion(Q[8]).add(P[8]);a2.set(0,-.050,0).applyQuaternion(Q[15]);P[15].copy(a1).add(a2)}P[28].copy(P[27]);const pg=this.pg;S[28]=pg>=0&&pg<=1?[1,1,1]:[0,0,0];Q[28].copy(Q[27]).multiply(q1.setFromAxisAngle(AX.set(0,0,1),PI*EASE.io(clamp(pg))));
    super.upload()}
};
G.YING={FB,NB};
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
 ['bell',R=>R.boss.bell,()=>[L('天亮了。','up'),L('原来我的颜色，是这样的。','joy')]],
 ['robe',R=>R.boss.robe,()=>[L('线断了。一百个人，各回各的。','soft'),L('我袖口也脱过线，是素来补的。她不说话，针脚很细。')]],
 ['feng',R=>R.boss.feng,()=>[L('上头不喊了。','up'),L('他每喊一声，我都答一声「在」。太远了，他听不见。','soft')]],
 ['bandit',R=>R.boss.bandit,()=>[L('你身上有股味道。','up'),L('……先别过来。我去拿皂角。','joy')]],
 ['xiao',R=>R.boss.xiao,()=>[L('你身上有点焦。别动，我看看。','up'),L('他照了一路，没有人替他照。','soft')]],
 ['mu',R=>R.boss.mu,()=>[L('风停了。','up'),L('我的铃响了三百年，今天头一回不响。'),L('上面那些门，该推得动了。')]],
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
 shades:'退了水的渠底，有五盏灯，跟着人走。',xiao:'西边的埠头，夜里有马蹄声。是纸的，踩不响石头。',feng:'很高的地方，有人喊名字。喊三声，最后一声拖得很长，没有人答。',robe:'唱诗阁后面有剪刀声。剪一下，停很久。',bell:'都静下来了。只剩最高的那口钟。'};
const TIPS=['先往北，过桥。从前送葬的，都走那条路。','雾别往深处蹚。没过胸口，就不是你的了。','门后面要是太静，先别进去。','箱子会不会喘气，站远了看。'];
const way=R=>{const g=mine(R),left=G.bossList().map(D=>D.id).filter(i=>!R.boss[i]&&WAY[i]&&(i!=='bell'));let t;if(R.boss.bell)t='天亮了，哪条路都看得清。你想走哪条，就走哪条。';else if(!left.length)t=WAY.bell;else{const P=[];if(!Object.keys(R.boss).length)P.push(TIPS[0]);P.push(...left.slice(0,2).map(i=>WAY[i]),...TIPS.slice(1));t=pick(P,g.w)}g.w++;return[L(t)]};
const menu=(M,a)=>({ask:[['补彩，变强',()=>{G.ui.level();return null}],['问问路',()=>[...way(M.R),menu(M,a)]],['说说话',()=>{const g=mine(M.R),t=pick(TALK,g.c++)(M.R);G.save();return[...t,menu(M,a)]}],['走了',()=>{const r=rig();if(r){r.mood=null;r.face='joy'}return null}]]});
const talk=(M,a)=>{const R=M.R,g=mine(R),out=[];
  if(!g.s.met){g.s.met=1;g.d=R.deaths;out.push(...FIRST());
    // a road walked before she was here: what is already done is not news to her
    for(const n of NEWS)if(n[0]!=='dif'&&n[1](R))g.s[n[0]]=1}
  else{const n=NEWS.find(n=>!g.s[n[0]]&&n[1](R));if(n){g.s[n[0]]=1;if(n[0]==='d30')g.s.d10=1;if(n[0]==='d30'||n[0]==='d10')g.s.d1=1;out.push(...n[2](R))}else out.push(L(pick(HI,g.h=(g.h||0)+1),'joy'))}
  G.save();out.push(menu(M,a));return out};
G.YING.talk=talk;G.YING.mine=mine;
if(G.folk)G.folk({id:'guide',n:'阿应',k:'ying',at:()=>G.HUB.guide,r:2.4,verb:'说话',when:M=>!M.rush,talk,tick(a,M,dt){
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
  const g0=Math.atan2(p.x-gx,p.z-gz);let best=null;for(const q of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2,PI]){const g=g0+q,x=gx+Math.sin(g)*1.06,z=gz+Math.cos(g)*1.06,y=G.ground(x,z,p.y,1,1);if(y===null||Math.abs(y-gy)>.5||G.blocked&&G.blocked(x,z,y))continue;
    for(const s of[1,-1]){const cam=g+PI+s*PI/2+s*.22;let free=0;for(let d=1;d<7.6;d+=.4)if(!G.solid(x+Math.sin(cam)*d,y+1.6,z+Math.cos(cam)*d))free+=.4;else break;const sc=free-Math.abs(q)*1.1;if(!best||sc>best.sc)best={sc,x,y,z,g,cam}}}
  if(!best)return null;return{p,r,t:0,x0:p.x,z0:p.z,y0:p.y,w0:p.yaw,...best,yaw:best.cam+.5,q:[]}};
const brush=(k)=>{const s=st;if(!s)return;s.q.push({k,t:0});if(s.q.length>1)s.q.splice(0,s.q.length-1);s.r.mood='paint';s.r.md='paint';s.r.mt=0;s.r.face='soft'};
const A=V3(),step=dt=>{const s=st;if(!s)return;dt=Math.min(dt,.05);const{p,r}=s;s.t+=dt;const u=EASE.io(clamp(s.t/.55));if(s.t<.7){p.x=lerp(s.x0,s.x,u);p.z=lerp(s.z0,s.z,u);p.y=lerp(s.y0,s.y,u)}p.yaw+=angDiff(p.yaw,s.yaw)*(1-Math.exp(-7*dt));
  const[gx,gy,gz,gw]=r.at,w=Math.atan2(p.x-gx,p.z-gz)+angDiff(Math.atan2(p.x-gx,p.z-gz),s.cam)*.34;const Y=gw+angDiff(gw,w)*(1-Math.exp(-5*dt));r.lvl=1;const b=s.q[0];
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
  leave();st=stage(M);if(st){st.r.mood='listen';st.r.face='joy';p.pose=dt=>{const s=st;if(s.rx!=null){p.x=s.rx;p.z=s.rz}G.Actor.prototype.pose.call(p,dt);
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
