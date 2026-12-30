// What the five heroes put on: the studded coat, the armour of bell iron, the bronze and the paper face, the bell helmet,
// what is wound on the weapon. Everything is laid on the clothes a hero already wears, whatever their cut (`shape`)
'use strict';
{
const{B,M,F}=G.parts,{nz}=G.sculpt,T=THREE,PI2=PI/2,DULL=()=>[1,0,1],col=c=>typeof c==='number'?hex(c):c,mul=(c,k)=>col(c).map(x=>x*k),mix=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t)),bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2));
const LEA=0x41342d,LEA2=0x5c4a3d,STUD=0x9c7d4c,TRIM=0x86693f,IRON=0x5d645f,IRON2=0x515853,CORD=0x7b5c40,LEAD=0x6d7074;
// shares of the height. A: half the width of the breast piece as an angle, yt/ys: its upper edge in the middle and at the straps, yb: lower edge, cap: how thick the clothes under it may stay
// belt: a new belt at this height, hip: where the skirt pieces hang from, tas: their edges as angles from the middle, th: their lower edge, arm: plates on the upper arm
const FIT={
 xun:{A:1.66,yt:.800,ys:.826,yb:.622,tk:.812,cap:.017,back:1,belt:.633,hip:.628,tas:[[.10,1.18],[1.28,2.45]],th:.478,arm:[.36,.92],greave:1,brace:1},
 shi:{A:1.72,yt:.742,ys:.742,yb:.622,tk:.70,cap:.030,hip:.552,tas:[[1.20,1.95]],th:.400,cop:1},
 jiang:{A:1.25,yt:.780,ys:.790,yb:.630,tk:.80,cap:.016,hip:.588,tas:[[.74,1.95]],th:.462,brace:1},
 du:{A:.76,yt:.782,ys:.800,yb:.650,tk:.80,cap:.016,hip:.612,tas:[[1.02,2.05]],th:.452,greave:1,brace:1},
 zhu:{A:.80,yt:.772,ys:.806,yb:.672,tk:0,cap:.060,hip:.655,tas:[[.17,.72]],th:.528,e:.007}};
// ---------- the form of everything worn so far, seen from the middle of the trunk: how far out it reaches at an angle and a height, and how much it goes with the legs
const shape=(s,h,o)=>{const b=s.k.single,H=h.H,C=72,y0=o.y0*H,y1=o.y1*H,dy=.0065*H,R=Math.ceil((y1-y0)/dy)+1,r=new Float32Array(C*R),w=new Float32Array(C*R),cz=o.cz,P=b.p,I=b.ix,W=s.b,ok=new Int8Array(b.n).fill(-1),lg=new Float32Array(b.n);
  const good=i=>{if(ok[i]>=0)return ok[i];let q=1,l=0;const b0=W[i*3],b1=W[i*3+1],f=W[i*3+2],m=b.c[i*4+3]>>4;for(const[a,k]of[[b0,1-f],[b1,f]]){if(o.head?a!==2&&a!==1&&k>.05:(a>2&&a<9||a>14)&&k>.3)q=0;if(a>8&&a<15)l+=k}if(!o.head&&(b0===2||b1===2))q=0;if(!o.head&&(m===11||m===12))q=0;lg[i]=l;return ok[i]=q};
  for(let t=0;t<I.length;t+=3){const a=I[t],c=I[t+1],d=I[t+2],ya=P[a*3+1],yc=P[c*3+1],yd=P[d*3+1];if(Math.max(ya,yc,yd)<y0||Math.min(ya,yc,yd)>y1)continue;if(!good(a)||!good(c)||!good(d))continue;
    const A=a*3,E=c*3,D=d*3,m=Math.max(hyp(P[A]-P[E],P[A+1]-P[E+1],P[A+2]-P[E+2]),hyp(P[A]-P[D],P[A+1]-P[D+1],P[A+2]-P[D+2]),hyp(P[D]-P[E],P[D+1]-P[E+1],P[D+2]-P[E+2])),n=clamp(Math.ceil(m/.013),1,14);
    for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,v=j/n,z=1-u-v,y=P[A+1]*z+P[E+1]*u+P[D+1]*v,g=Math.round((y-y0)/dy);if(g<0||g>=R)continue;const x=P[A]*z+P[E]*u+P[D]*v,e=P[A+2]*z+P[E+2]*u+P[D+2]*v-cz(y),l=hyp(x,e);if(o.max&&l>o.max)continue;const k=((Math.round(Math.atan2(e,x)/TAU*C)%C)+C)%C+g*C;if(l>r[k]){r[k]=l;w[k]=lg[a]*z+lg[c]*u+lg[d]*v}}}
  const at=(L,i,j)=>L[clamp(j,0,R-1)*C+((i%C)+C)%C];
  for(let k=0;k<3;k++)for(let j=0;j<R;j++)for(let i=0;i<C;i++)if(!r[j*C+i]){let t=0,g=0,n=0;for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=at(r,i+p,j+q);if(v){t+=v;g+=at(w,i+p,j+q);n++}}if(n){r[j*C+i]=t/n;w[j*C+i]=g/n}}
  // smooth, but never under what is there
  const soft=(L,n,keep)=>{for(let k=0;k<n;k++){const Q=L.slice();for(let j=0;j<R;j++)for(let i=0;i<C;i++){const v=(at(Q,i,j)*2+at(Q,i+1,j)+at(Q,i-1,j)+at(Q,i,j+1)+at(Q,i,j-1))/6;L[j*C+i]=keep?Math.max(v,Q[j*C+i]):v}}return L};
  soft(r,2,1);soft(r,2,0);soft(w,3,0);
  const rd=(L,a,y)=>{const u=a/TAU*C,v=clamp((y-y0)/dy,0,R-1.001),i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j;return lerp(lerp(at(L,i,j),at(L,i+1,j),f),lerp(at(L,i,j+1),at(L,i+1,j+1),f),g)};
  return{R:(a,y)=>rd(r,a,y),W:(a,y)=>rd(w,a,y),cz}};
// takes triangles out of the drawing
const drop=(s,fn)=>{const b=s.k.single,I=b.ix,Q=[];for(let t=0;t<I.length;t+=3)if(!fn(I[t],I[t+1],I[t+2]))Q.push(I[t],I[t+1],I[t+2]);b.ix=Q};
// nail heads: small six-sided domes. L: [place, outward, bones]
const studs=(s,L,r,c)=>{const b=s.k.single,hi=mul(c,1.18),lo=mul(c,.50);for(const[p,n,w]of L){const x=nz([n[2],0,-n[0]+1e-6]),y=nz([n[1]*x[2]-n[2]*x[1],n[2]*x[0]-n[0]*x[2],n[0]*x[1]-n[1]*x[0]]),t=b.n;const put=(q,m,k)=>{b.v(q[0],q[1],q[2],m[0],m[1],m[2],k[0],k[1],k[2],M.metal,0);const i=b.n-1;b.l[i*4]=255;b.l[i*4+2]=255;s.b.push(w[0],w[1],w[2])};
    put([0,1,2].map(k=>p[k]+n[k]*r*.62),n,hi);for(let i=0;i<6;i++){const a=i/6*TAU,d=[0,1,2].map(k=>x[k]*Math.cos(a)+y[k]*Math.sin(a));put([0,1,2].map(k=>p[k]+d[k]*r-n[k]*.001),nz([0,1,2].map(k=>d[k]*.8+n[k]*.6)),lo)}for(let i=0;i<6;i++){const a=t+1+i,e=t+1+(i+1)%6;y[1]*0;b.ix.push(t,a,e)}}};
const bnw=w=>typeof w==='number'?[w,w,0]:w;

// ---------- armour on trunk, hips and limbs
const body=(s,id,p,h)=>{const f=FIT[id],H=h.H,c=h.o.c,heavy=p.bd===2,wT=h.wt(1,{}),b=s.k.single,/* the breast piece moves with the cloth under it, a raised arm would push that through otherwise */wC=g=>g[1]>.70*H?h.near(...g).w:wT(g);if(!f||id==='shi'&&!heavy)return;/* his own armour is the studded coat's equal */
  const cz=y=>lerp(h.prof('legs',Math.min(y,.63*H)).cz,h.prof(1,Math.max(y,.60*H)).cz,smooth(.605*H,.640*H,y)),S0=shape(s,h,{y0:.38,y1:.86,cz});
  const RT=(a,y)=>{const r=h.R(1,y,a),q=clamp(S0.R(a,y),r+.008,r+f.cap);if(id!=='jiang')return q;/* a plate bridges the breast, it does not follow it */let m=q;const x=angDiff(PI2,a);if(Math.abs(x)<.9)for(const d of[.25,.5,.75])m=Math.max(m,(clamp(S0.R(PI2+d,y),0,h.R(1,y,PI2+d)+f.cap)*Math.cos(d))/Math.max(.55,Math.cos(x)));if(y<.735*H)m=Math.max(m,lerp(q,h.R(1,.735*H,a)+f.cap,smooth(f.yb*H,.735*H,y)));return Math.max(q,Math.min(m,q+lerp(.014,.042,smooth(f.yb*H,.735*H,y))))},on=(a,y,e=0)=>{const r=RT(a,y)+e;return[Math.cos(a)*r,y,cz(y)+Math.sin(a)*r]};
  // clothes that stand off further than the armour allows are pressed flat under it
  const wA=y=>{const v=y/H;return f.A>1?lerp(f.A,.66,smooth(.738,.800,v)):f.A*(1-.10*smooth(.72,.80,v))},top=u=>{const x=Math.abs(u*2-1);return lerp(f.yt,f.ys,smooth(.25,.80,x))*H},e0=(heavy?.011:.006)+(f.e||0);
  {const N=b.n,un=new Uint8Array(N);for(let i=0;i<N;i++){const y=b.p[i*3+1];if(y<(f.yb-.004)*H||y>.815*H)continue;const b0=s.b[i*3],b1=s.b[i*3+1],k=s.b[i*3+2],m=b.c[i*4+3]>>4,arm=(b0>2&&b0<9?1-k:0)+(b1>2&&b1<9?k:0);if(m===11||m===12||b0===2||b1===2||b0>8||b1>14||b1>8&&k>0||arm>.4||id==='xun'&&b.c[i*4]>1.55*b.c[i*4+1]/* his scarf stays on top */)continue;const x=b.p[i*3],z=b.p[i*3+2]-cz(y),a=Math.atan2(z,x);const back=Math.sin(a)<0,d=Math.abs(angDiff(back?-PI2:PI2,a));if(back&&!f.back||d>wA(y)+.12)continue;const r=hyp(x,z),l=RT(a,y)-.0015;if(y<f.tk*H&&r>l){b.p[i*3]=x*l/r;b.p[i*3+2]=cz(y)+z*l/r}
      // and what lies wholly under it is not drawn at all
      if((r<=l||y<f.tk*H)&&y>(f.yb+.012)*H&&d<wA(y)*.97-.05&&y<(back?f.yt+.018:top(.5+d/wA(y)*.5)/H)*H-.022*H)un[i]=1}drop(s,(a,c,d)=>a<N&&un[a]&&un[c]&&un[d])}
  // ---- breast and back piece. u across, v down
  const piece=bk=>{const m=bk?-PI2:PI2,nu=bk?16:18,nv=9,Y=(u,v)=>lerp(bk?lerp(f.yt+.018,f.ys,.6)*H:top(u),f.yb*H,v),at=(u,v,e=0)=>{const y=Y(u,v),a=m+(u*2-1)*wA(y)*(bk?.97:1);return on(a,y,e0+e+(heavy?.004*Math.sin(v*PI):.0022*Math.sin(v*6*PI)**2))};
    const base=col(heavy?IRON2:LEA);h.grid(nu,nv,(u,v)=>{const q=at(u,v);if(bk)h.bk.push([q,wC(q)]);return q},{flip:true,c:(u,v)=>{const x=Math.abs(u*2-1);return base.map(q=>q*(heavy?1:.92+.16*Math.sin(v*6*PI)**2)*(1-.18*smooth(.8,1,x)))},cb:0x2a211c,mat:heavy?M.metal:M.skin,uv:heavy?DULL:null,bone:wC,ao:(u,v)=>.7+.3*smooth(0,.15,v)});
    const Q=[];for(let i=0;i<=7;i++)Q.push(at(0,1-i/7,.001));for(let i=1;i<=nu;i++)Q.push(at(i/nu,0,.001));for(let i=1;i<=7;i++)Q.push(at(1,i/7,.001));h.lock(Q,()=>heavy?.0062:.0072,{c:heavy?TRIM:LEA2,mat:heavy?M.metal:M.skin,uv:heavy?DULL:null,d:.75,m:4,n:Q.length+6,bone:wC});
    if(!heavy){const L=[],row=6;for(let j=0;j<row;j++){const v=(j+.55)/row,n=bk?8:9;for(let i=0;i<n;i++){const u=(i+.5+(j%2?.25:-.25))/n;if(u<.04||u>.96)continue;const y=Y(u,v);if(y<(f.belt?f.belt+.016:0)*H)continue;const q=at(u,v,.0008),a=Math.atan2(q[2]-cz(y),q[0]);L.push([q,[Math.cos(a),0,Math.sin(a)],wC(q)])}}studs(s,L,.0072,STUD)}
    return at};
  if(id!=='shi'||heavy)piece(0);if(f.back)piece(1);
  // ---- bell iron: two round breast plates, a round plate on the belly, cords that cross between them
  if(heavy){const disc=(d,y,r,e,bs)=>{const a0=PI2+d,rr=RT(a0,y)+.02,flat=id==='jiang'?1:.45,D0=(()=>{let m=RT(a0,y);for(let i=0;i<12;i++){const t=i/12*TAU,da=Math.cos(t)*r/rr*H;m=Math.max(m,RT(a0-da,y+Math.sin(t)*r*H)*Math.cos(da))}return m})(),
        // the plate itself is flatter than the chest: its rim stands on it like the foot of a mirror
        at=(t,k,x)=>{const da=Math.cos(t)*k*r/rr*H,yy=y+Math.sin(t)*k*r*H,g=x<0?RT(a0-da,yy):lerp(RT(a0-da,yy),D0/Math.cos(da),flat);return on(a0-da,yy,g-RT(a0-da,yy)+e0+e+x)},pr=[[1.0,-.002],[1.0,.006],[.90,.010],[.84,.006],[.55,.012],[.22,.016],[.001,.017]];
      const w0=wC(on(a0,y,e0));h.grid(16,pr.length-1,(u,v,i,j)=>at(u*TAU,pr[j][0],pr[j][1]),{close:true,flip:false,bone:w0,c:(u,v)=>{const j=Math.round(v*6);return j<3?col(TRIM).map(q=>q*(j===0?.5:1)):mul(IRON,j===3?.62:1+.06*(j-3))},mat:M.metal,uv:DULL,ao:.95});
      const L=[];for(let i=0;i<bs;i++){const t=(i+.5)/bs*TAU,q=at(t,.66,.0105);L.push([q,nz([Math.cos(a0),0,Math.sin(a0)]),w0])}studs(s,L,.0055,mul(IRON,1.25));return at};
    const single=id==='jiang'||id==='zhu',yb=id==='zhu'?.730:id==='du'?.746:id==='jiang'?.745:.752,dx=id==='xun'?.60:.40,r=id==='xun'?.037:id==='du'?.027:id==='zhu'?.030:.036;
    if(id==='shi')disc(0,.668*H,.040,.004,10);else if(single)disc(0,yb*H,r,.003,10);else{for(const q of[1,-1])disc(q*dx,yb*H,r,.004,8);disc(0,(id==='xun'?.678:.692)*H,id==='xun'?.030:.024,.004,8)}
    const cord=(Q,w=.0052)=>{const P=[];for(let i=0;i<Q.length;i++)P.push(on(PI2+Q[i][0],Q[i][1]*H,e0+.006));h.lock(P,()=>w,{c:(u,v)=>mul(CORD,.78+.34*((v*Q.length*3+u)%1)),mat:M.skin,uv:null,d:.9,m:4,n:Q.length*3,bone:wC})};
    if(id==='shi'){for(const q of[1,-1])cord([[q*.24,.690],[q*.7,.706],[q*1.2,.712],[q*1.68,.716]]);cord([[0,.742],[0,.725],[0,.708]])}
    else if(single){for(const q of[1,-1])cord([[q*f.A*.78,f.ys-.005],[q*.40,yb+.020],[q*.20,yb+.010]]);cord([[0,yb-r],[0,(yb-r+f.yb)*.5],[0,f.yb+.003]])}
    else{const ym=(yb-r-.012),yl=id==='xun'?.708:.716;cord([[0,f.yt-.004],[0,yb+.01],[0,ym]]);for(const q of[1,-1])cord([[0,ym],[q*.42,ym-.012],[q*.85*Math.min(1,f.A/1.1),ym-.020],[q*Math.min(1.6,f.A*.96),ym-.022]]);cord([[0,ym],[0,lerp(ym,yl,.5)],[0,yl]]);const k=on(PI2,ym*H,e0+.010);h.grid(7,4,(u,v)=>{const a=u*TAU,g=(v-.5)*PI;return[k[0]+Math.cos(a)*Math.cos(g)*.011,k[1]+Math.sin(g)*.009,k[2]+Math.sin(a)*Math.cos(g)*.008]},{close:true,c:CORD,mat:M.skin,bone:wC})}}
  // ---- a belt with round plaques, where the hero's own is covered
  if(f.belt){const y0=f.belt*H,e=e0+.004;h.grid(32,3,(u,v,i,j)=>on(u*TAU-PI2,y0+[.0115,.0105,-.0105,-.0115][j]*H,e+[-.004,.004,.004,-.004][j]),{close:true,flip:true,c:(u,v)=>mul(LEA2,v<.1||v>.9?.5:.86),mat:M.skin,bone:wC});
    for(const d of[0,.42,-.42,.86,-.86,1.35,-1.35]){const a=PI2+d,q=on(a,y0,e+.004),n=[Math.cos(a),0,Math.sin(a)],x=[-n[2],0,n[0]],R=d?.0125:.0175;h.grid(8,3,(u,v,i,j)=>{const t=u*TAU,[r,g]=[[1,-.001],[.92,.0045],[.55,.0050],[.001,.0085]][j];return[0,1,2].map(k=>q[k]+x[k]*Math.cos(t)*R*r+(k===1?Math.sin(t)*R*r*.92:0)+n[k]*g)},{close:true,flip:false,c:(u,v)=>mul(STUD,v<.1?.45:v>.5&&v<.8?.72:1),mat:M.metal,uv:DULL,bone:wC})}}
  // ---- skirt pieces on the hips. they go with the clothes under them
  const legB=q=>g=>{const a=Math.atan2(g[2]-cz(g[1]),g[0]);/* a little ahead of the cloth in front and behind it at the back, so that a lifted knee does not come through */const k=S0.W(a,g[1]);return[B.hip,q>0?B.tL:B.tR,clamp(k+.16*k*Math.sin(a)+.05*smooth(0,.4,Math.sin(a)))]},hang=(a,y,e,yt)=>{let m=S0.R(a,y);/* straight down from the widest place above */const r=Math.max(m,S0.R(a,Math.min(yt,y+.035*H)))+e+(.010+.010*Math.max(0,Math.sin(a)))*clamp((yt-y)/(.15*H));return[Math.cos(a)*r,y,cz(y)+Math.sin(a)*r]};
  for(const q of[1,-1])f.tas.forEach(([d0,d1],n)=>{const yt=f.hip*H,yb=(f.th-(heavy?.022:0)+(n?.012:0))*H,w=legB(q),wd=v=>.05*v,A=(u,v)=>PI2-q*lerp(d0-(d0>.3?wd(v):0),d1+wd(v),u),lay=.007;
    if(heavy){const rows=4,m=Math.max(5,Math.round((d1-d0)*5.2));for(let i=rows-1;i>=0;i--){const y0=lerp(yt,yb,i/rows)+(i?.008*H:0),y1=lerp(yt,yb,(i+1)/rows),U=[];for(let k=0;k<m;k++)for(const g of[0,.10,.92])U.push([(k+g)/m,g===0?0:1,.88+.20*hash2(k*3+n,i*7),g===0?.42:g<.5?1.06:.94]);U.push([1,1,1,.8]);const vv=(i+1)/rows;
        h.grid(U.length-1,2,(u,v,I,j)=>{const g=U[I];return hang(A(g[0],vv),[y0,y1+(g[1]?0:.006),y1+.005][j],lay+[.001,.011,.002][j]+(g[1]?.003:0)*(j?1:.4),yt)},{flip:q<0,c:(u,v)=>{const g=U[Math.round(u*(U.length-1))];return mul(IRON,g[2]*g[3]*(v<.1?.60:v>.9?.4:1.02))},mat:M.metal,uv:DULL,ao:(u,v)=>v<.1?.6:v>.9?.4:1,bone:w});
        if(i<rows-1){const Q=[];for(let k=0;k<=m;k++)Q.push(hang(A(k/m,vv),y1+.016+(k%2?.0012:-.0012),lay+.0145,yt));h.lock(Q,()=>.0040,{c:CORD,mat:M.skin,uv:null,d:.9,m:3,n:m,bone:w})}}
      const Q=[];for(let k=0;k<=4;k++)Q.push(hang(A(0,k/4),lerp(yt,yb,k/4),lay+.011,yt));for(let k=1;k<=6;k++)Q.push(hang(A(k/6,1),yb,lay+.010,yt));for(let k=3;k>=0;k--)Q.push(hang(A(1,k/4),lerp(yt,yb,k/4),lay+.011,yt));h.lock(Q,()=>.0058,{c:TRIM,mat:M.metal,uv:DULL,d:.8,m:4,n:Q.length+5,bone:w})}
    else{const nu=Math.max(5,Math.round((d1-d0)*6)),nv=6,at=(u,v,e=0)=>{const x=Math.abs(u*2-1),y=lerp(yt,yb+.018*H*Math.pow(x,3),v);return hang(A(u,v),y,lay+e+.002*Math.sin(v*4*PI)**2,yt)};h.grid(nu,nv,(u,v)=>at(u,v),{flip:q<0,th:.004,c:(u,v)=>mul(LEA,.92+.16*Math.sin(v*4*PI)**2-.12*v),cb:0x2a211c,mat:M.skin,bone:w,ao:(u,v)=>.6+.4*smooth(0,.25,v)});
      const Q=[];for(let k=0;k<=5;k++)Q.push(at(0,k/5,.001));for(let k=1;k<=6;k++)Q.push(at(k/6,1,.001));for(let k=4;k>=0;k--)Q.push(at(1,k/5,.001));h.lock(Q,()=>.0066,{c:LEA2,mat:M.skin,uv:null,d:.75,m:4,n:Q.length+4,bone:w});
      const L=[];for(let j=0;j<4;j++)for(let i=0,m=Math.max(3,Math.round((d1-d0)*3.4));i<m;i++){const u=(i+.5+(j%2?.22:-.22))/m,g=at(u,(j+.62)/4.4,.0008),a=Math.atan2(g[2]-cz(g[1]),g[0]);L.push([g,[Math.cos(a),0,Math.sin(a)],w(g)])}studs(s,L,.0070,STUD)}
    // the strap they hang from
    if(!f.belt){const Q=[];for(let k=0;k<=6;k++)Q.push(hang(PI2-q*lerp(d0-.03,d1+.03,k/6),yt+.001*H,lay+.004,yt));h.lock(Q,()=>.0135,{c:LEA2,mat:M.skin,uv:null,d:.42,m:4,n:9,up:(v,g)=>[0,1,0],bone:w})}});
  if(!heavy)return;
  // ---- plates down the upper arm, under what hangs over the shoulder
  if(f.arm)for(const q of[3,6]){const m=q===3?0:PI,ul=h.o.dim.ul,y=t=>c[3][1]-t*ul,[t0,t1]=f.arm,wL=h.wt(q,{});for(let i=2;i>=0;i--){const a=y(lerp(t0,t1,i/3)-.02),d=y(lerp(t0,t1,(i+1)/3)+.03),at=(u,v,e=0)=>h.P(q,lerp(a,d,v)+.012*(1-Math.cos((u*2-1)*1.5))*v,m+(u*2-1)*1.75,.030+.012*v+e);
      h.grid(12,2,(u,v)=>at(u,v),{flip:true,c:(u,v)=>mul(IRON,1-.34*smooth(.4,0,v)),mat:M.metal,uv:DULL,th:.004,bone:wL,ao:(u,v)=>.55+.45*smooth(0,.5,v)});const Q=[];for(let k=0;k<=10;k++)Q.push(at(k/10,1,.001));h.lock(Q,()=>.0050,{c:TRIM,mat:M.metal,uv:DULL,d:.9,m:4,n:12,bone:wL})}}
  // broad caps over the shoulders, for him who has the neck to carry them
  if(f.cop)for(const q of[1,-1]){const A=B[q>0?'uL':'uR'],at=(u,v,g=0)=>{const az=(u*2-1)*1.12,e=lerp(38,-26,v)*PI/180,p0=h.cop(q,az,e,lerp(.052,.074,v)+g,{rz:.036,ry:.046,e:.004});return[p0[0],p0[1]-.012*(1-Math.cos(az))*v,p0[2]]};h.grid(12,4,(u,v)=>at(u,v),{flip:q>0,c:(u,v)=>mul(IRON,1-.30*smooth(.4,0,v)),mat:M.metal,uv:DULL,th:.007,bone:[B.ch,A,.62]});const Q=[];for(let k=4;k>=0;k--)Q.push(at(0,1-k/4,.001));for(let k=1;k<=12;k++)Q.push(at(k/12,1,.001));for(let k=1;k<=4;k++)Q.push(at(1,1-k/4,.001));Q.reverse();h.lock(Q,()=>.0070,{c:TRIM,mat:M.metal,uv:DULL,d:.9,m:4,n:26,bone:[B.ch,A,.62]});
    const L=[];for(let i=0;i<5;i++){const g=at(.14+.18*i,.70,.007);L.push([g,nz([g[0]-c[q>0?3:6][0]*.9,.25,g[2]-c[3][2]]),[B.ch,A,.62]])}studs(s,L,.0085,STUD)}
  // ---- forearms and shins
  const guard=(q,m,hw,y0,y1,e1,e2)=>{const w=h.wt(q,{}),at=(u,v,e=0)=>{const x=u*2-1;return h.P(q,lerp(y0,y1,v)-(.5-v)*2*.012*x*x,m+x*hw,lerp(e1,e2,v)+e+.004*Math.max(0,1-Math.abs(x)*2.2))};h.grid(10,4,(u,v)=>at(u,v),{flip:true,c:(u,v)=>mul(IRON,1.02-.16*bump(v,0,.12)),mat:M.metal,uv:DULL,th:.005,bone:w});const Q=[];for(let k=0;k<=8;k++)Q.push(at(k/8,0,.001));for(let k=1;k<=3;k++)Q.push(at(1,k/3,.001));for(let k=7;k>=0;k--)Q.push(at(k/8,1,.001));for(let k=2;k>=0;k--)Q.push(at(0,k/3,.001));h.lock(Q,()=>.0048,{c:TRIM,mat:M.metal,uv:DULL,d:.9,m:4,n:Q.length,bone:w})};
  if(f.brace)for(const q of[3,6])guard(q,q===3?0:PI,1.45,.574*H,c[5][1]+.018,.026,.020);
  if(f.greave)for(const q of[9,12])guard(q,PI2,1.05,id==='du'?.205*H:.214*H,.092*H,.026,.024)};

// ---------- the bell helmet: a small bell cut open in front, with a guard of plates for neck and cheeks. L in shares of H from the eyes
const helm=(s,id,h)=>{const L=h.L,H=h.H,b=s.k.single,hood=id==='zhu',ye=L.eye[1],zf=L.eye[2]+(hood?.0060:.0085)*H,zb=hood?-.0555*H:L.back-.0165*H,rx=hood?.0635*H:L.skull+.0150*H,zc=(zf+zb)/2,rz=(zf-zb)/2,y0=ye+.0170*H,yT=hood?1.0275*H:L.top[1]+.0235*H,hh=yT-y0,sl=.10;
  // the wall: [height as a share, width]
  const W0=[[-.05,1.055],[.02,1.075],[.09,1.045],[.13,1.0],[.36,.985],[.40,1.0],[.45,.982],[.64,.945],[.80,.835],[.90,.665],[.965,.430],[1,.02]],rad=t=>{let i=0;while(i<W0.length-2&&t>W0[i+1][0])i++;const p=W0[i],q=W0[i+1];return lerp(p[1],q[1],clamp((t-p[0])/(q[0]-p[0])))},at=(a,t,e=0)=>{const r=rad(t),x=Math.cos(a),z=Math.sin(a);return[x*(rx*r+e),y0+hh*t+z*sl*rz*(1-t),zc+z*(rz*r+e)]};
  // hair, hat and skull under it: gone where nobody can see them, pressed in where they come out at the rim
  const N=b.n,st=new Uint8Array(N);for(let i=0;i<N;i++){if(s.b[i*3]!==2)continue;const x=b.p[i*3],y=b.p[i*3+1],z=b.p[i*3+2]-zc,r=hyp(x/rx,z/rz),rim=y0+z*sl;if(y>rim+.004*H)st[i]=1;else if(r>1.42&&y>ye-.050*H||r>1.24&&z<-.3*rz&&y>ye-.030*H&&!hood)st[i]=2;if(st[i]===1&&r>1.45&&id==='du')st[i]=2;if(st[i]===1){const t=clamp((y-y0-z*sl)/hh,0,.97),l=Math.max(.05,rad(t)-.10);if(r>l){b.p[i*3]=x*l/r;b.p[i*3+2]=zc+z*l/r}if(y>y0+hh*.93)b.p[i*3+1]=y0+hh*.93}}
  drop(s,(a,c,d)=>a<N&&(st[a]===2||st[c]===2||st[d]===2||st[a]&&st[c]&&st[d]&&b.p[a*3+1]>y0+.012*H&&b.p[c*3+1]>y0+.012*H&&b.p[d*3+1]>y0+.012*H));
  const BZ=col(0x7f6a45),VG=col(0x5f6a58),DK=0x4f4a38;
  h.grid(30,W0.length-1,(u,v,i,j)=>at(u*TAU,W0[j][0]),{close:true,flip:false,c:(u,v)=>{const j=Math.round(v*(W0.length-1));return mix(BZ,VG,.45+.35*Math.sin(u*TAU*2+j)*Math.sin(j*1.7+u*9)).map(q=>q*(j===3||j===5||j===6?.62:j===0?.5:1))},mat:M.metal,uv:DULL});
  h.grid(24,1,(u,v)=>at(u*TAU,v?.10:-.05,v?-.010:-.004),{close:true,flip:true,c:0x2a241c,mat:M.skin});
  // ribs, bosses, the ring it hung by
  for(let i=0;i<4;i++){const a=PI2+i*PI2,P=[];for(let k=0;k<=5;k++)P.push(at(a,lerp(.43,.95,k/5),.0015));h.lock(P,()=>.0046,{c:0x8c7348,mat:M.metal,uv:DULL,d:.8,m:4,n:6})}
  const S=[];for(const[t,n,o]of[[.53,16,.5],[.72,12,.5]])for(let i=0;i<n;i++){const a=(i+o)/n*TAU+PI2,q=at(a,t),z=rz/rx;S.push([q,nz([Math.cos(a)*z,.35+(t-.5),Math.sin(a)/z]),[2,2,0]])}studs(s,S,.0098,0x8f7a4e);
  {const S2=[];for(let i=0;i<10;i++){const a0=PI2+(i+.12)/10*TAU,w=TAU/10*.76,X=[[0,0],[0,1],[1,1],[1,.25],[.4,.25],[.4,.62],[.72,.62]],f=([x,y])=>at(a0+w*(i%2?1-x:x),lerp(.17,.33,i%2?1-y:y),.0010);h.lock(X.map(f),()=>.0030,{c:0x8f7a4e,mat:M.metal,uv:DULL,d:.8,m:3,n:12,up:(v,p0)=>nz([p0[0],0,p0[2]-zc])})}
    const R=[],r=.0125*H;for(let i=0;i<=8;i++){const a=i/8*PI;R.push([Math.cos(a)*r,yT-.003+Math.sin(a)*r*1.25,zc])}h.lock(R,()=>.0082,{c:0x6f6242,mat:M.metal,uv:DULL,d:.8,m:6,n:12,up:[0,0,1]})}
  // ---- the guard: three rows of plates, laid over hair, hood and collar
  const HS=shape(s,h,{y0:.835,y1:.985,cz:()=>zc,head:1,max:.092*H}),op=v=>lerp(.98,.80,v),yl=a=>lerp(.862,.850,smooth(.3,-.8,Math.sin(a)))*H,w=g=>[2,1,.55*smooth(.880*H,.850*H,g[1])],G0=(u,v,e=0)=>{const a=PI2+op(v)+u*(TAU-2*op(v)),t0=at(a,.02),y=lerp(t0[1]-.001*H,yl(a),v),r1=hyp(t0[0],t0[2]-zc)+.001,r=Math.min(Math.max(r1-.006+.006*v,HS.R(a,y)+.006),r1+.055)+.010*v*v+e;return[Math.cos(a)*r,y,zc+Math.sin(a)*r]};
  for(let i=2;i>=0;i--){const m=20,U=[];for(let k=0;k<m;k++)for(const g of[0,.10,.92])U.push([(k+g)/m,g===0?0:1,.88+.20*hash2(k*3,i*5),g===0?.42:g<.5?1.06:.94]);U.push([1,1,1,.8]);const v0=i/3-(i?.05:0),v1=(i+1)/3;
    h.grid(U.length-1,2,(u,v,I,j)=>{const g=U[I];return G0(g[0],[v0,v1-(g[1]?0:.05),v1-.03][j],[0,.0075,.0005][j]+(g[1]?.0026:0)*(j?1:.4))},{flip:true,c:(u,v)=>{const g=U[Math.round(u*(U.length-1))];return mul(IRON,g[2]*g[3]*(v<.1?.6:v>.9?.4:1.02))},mat:M.metal,uv:DULL,ao:(u,v)=>v<.1?.6:v>.9?.4:1,bone:w});
    if(i<2){const Q=[];for(let k=0;k<=m;k++)Q.push(G0(k/m,v1-.12+(k%2?.012:-.012),.0110));h.lock(Q,()=>.0036,{c:CORD,mat:M.skin,uv:null,d:.9,m:3,n:m,bone:w})}}
  {const Q=[];for(let k=0;k<=4;k++)Q.push(G0(0,k/4,.007));for(let k=1;k<=14;k++)Q.push(G0(k/14,1,.008));for(let k=3;k>=0;k--)Q.push(G0(1,k/4,.007));h.lock(Q,()=>.0050,{c:TRIM,mat:M.metal,uv:DULL,d:.8,m:4,n:30,bone:w});}};

// ---------- faces that are put on. the picture is laid out like the painted faces and fitted to each head
const Lz=()=>Lz.v||(Lz.v=new G.Human({d:{body:'zhu',H:1.87}}).L);
const draw={
 tong(x,done){const im=new Image();im.onload=()=>{x.drawImage(im,0,0,384,512);
   // green rust in the hollows and along the edges, the bronze darker than the one 烛 wears
   x.globalCompositeOperation='multiply';x.fillStyle='rgb(238,240,226)';x.fillRect(0,0,384,512);const R=RNG(31);for(let i=0;i<26;i++){const e=i%3===0,a=R()*TAU,cx=e?192+Math.cos(a)*(95+R()*40):110+R()*164,cy=e?262+Math.sin(a)*(150+R()*30):120+R()*300,r=12+R()*34,g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(150,186,160,${.45+R()*.3})`);g.addColorStop(.6,'rgba(176,204,182,.30)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}
   x.globalCompositeOperation='source-over';done()};im.src=G.FACES.zhum.u},
 zhi(x,done){ // a face for the dead, folded out of white paper and painted in four strokes
   const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#a3977f');g.addColorStop(.5,'#b0a48c');g.addColorStop(1,'#8d816a');x.fillStyle=g;x.fillRect(0,0,384,512);x.lineCap='round';
   const {ey,ex,ly,by}=draw.pt(),k=(x0,y0,x1,y1,x2,y2,w,c)=>{for(let i=0;i<=40;i++){const t=i/40,p=(1-t)*(1-t)*x0+2*t*(1-t)*x1+t*t*x2,q=(1-t)*(1-t)*y0+2*t*(1-t)*y1+t*t*y2,r=w*(.35+.65*Math.sin(PI*(.12+.80*t)));x.fillStyle=c;x.beginPath();x.arc(p,q,r,0,TAU);x.fill()}};
   x.strokeStyle='rgba(92,78,58,.5)';x.lineWidth=2;for(const[a,b2,c,d]of[[190,0,194,512],[0,ey-66,384,ey-58]]){x.beginPath();x.moveTo(a,b2);x.lineTo(c,d);x.stroke()}
   for(const q of[-1,1]){const r=x.createRadialGradient(192+q*ex*1.18,(ey+ly)/2+6,4,192+q*ex*1.18,(ey+ly)/2+6,30);r.addColorStop(0,'rgba(128,40,32,.86)');r.addColorStop(.72,'rgba(134,50,38,.74)');r.addColorStop(1,'rgba(140,70,54,0)');x.fillStyle=r;x.fillRect(0,0,384,512);
     k(192+q*(ex-27),by+4,192+q*ex,by-15,192+q*(ex+34),by+2,5.2,'#1c1613');k(192+q*(ex-24),ey+1,192+q*ex,ey+9,192+q*(ex+27),ey-4,3.4,'#15100e');k(192+q*(ex-16),ey+4,192+q*ex,ey+10,192+q*(ex+17),ey+1,2.0,'#0c0908')}
   k(178,ly-2,192,ly+7,206,ly-2,5.5,'#8a2c22');k(182,ly+6,192,ly+11,202,ly+6,4,'#9a3a2c');k(180,ey+60,186,ey+66,190,ey+62,1.6,'#6b5d4a');k(204,ey+60,198,ey+66,194,ey+62,1.6,'#6b5d4a');done()}};
// where eyes, brow and lips lie on the picture, for a head like 烛's
draw.pt=()=>{const L=Lz(),H=1.87,f=G.FACES.zhum,X=x=>x/(f.w*H)*384,Y=y=>(.5-(y-f.y*H)/(f.h*H))*512;return{ey:Y(L.eye[1]),ex:X(L.eye[0]),ly:Y(L.lip[1]),by:Y(L.brow[4][1])}};
{const MY={},f0=G.faceTex;G.faceTex=id=>{const f=G.FACES[id];if(!f||!f.pic)return f0(id);if(MY[f.pic])return MY[f.pic];const c=document.createElement('canvas');c.width=384;c.height=512;const t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.NoColorSpace;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.w=[];MY[f.pic]=t;draw[f.pic](c.getContext('2d',{colorSpace:'srgb'}),()=>{t.needsUpdate=true;t.ok=1;for(const o of t.w)o.uFr.value.w=1});return t};
  // whoever changes what is on the face in the middle of a fight needs the other picture
  const r0=G.rigHuman;G.rigHuman=r=>{r0(r);let g=r.mesh.geometry;const U=r.upload;r.upload=function(){if(this.mesh&&this.mesh.geometry!==g){g=this.mesh.geometry;if(g.hum)G.faceOn(this.own,g.hum)}return U.call(this)}}}
const mask=(s,id,p,h)=>{const L=h.L,H=h.H,U=h.U,b=s.k.single,Z=Lz(),paper=p.pp,pic=paper?'zhi':'tong',key=pic+'_'+id,z=G.FACES.zhum,ky=((L.eye[1]-L.menton)/H)/((Z.eye[1]-Z.menton)/1.87),kx=(L.eye[0]/H)/(Z.eye[0]/1.87);
  if(!G.FACES[key])G.FACES[key]={s:z.s,pic,w:z.w*kx,h:z.h*ky,y:L.eye[1]/H+(z.y-Z.eye[1]/1.87)*ky};
  const msk=v=>{const y=v.r[1],q=v.r[2];return Math.min((q-L.ear[2])/U-.012+.12*Math.max(0,(L.lip[1]+.004*U-y)/U),(y-L.menton)/U+.0030-.42*Math.max(0,(L.chin[2]-q)/U-.004),(L.eye[1]+(id==='zhu'?.052:.040)*U-y)/U+.010*(1-Math.pow(Math.abs(v.r[0])/(.036*U),2)))};
  // the face behind it is not drawn, what is left of the skin loses its painting
  const N=b.n,in0=new Uint8Array(N);for(let i=0;i<N;i++){if((b.c[i*4+3]>>4)!==M.face&&s.b[i*3]!==2)continue;if((b.c[i*4+3]>>4)===M.face){b.l[i*4+2]=0;in0[i]=msk({r:[b.p[i*3],b.p[i*3+1],b.p[i*3+2]]})>.010?1:0}}drop(s,(a,c,d)=>a<N&&in0[a]&&in0[c]&&in0[d]);
  const base=paper?col(0x8a7f69):col(0x4a4130),uv=v=>[0,0,smooth(.06,.30,v.rn[2])];h.cut('head',{keep:msk,off:v=>{const x=Math.abs(v.r[0])/U-.0115,y=(v.r[1]-L.nose[1])/U-.002;return .0046*H*(1-.5*smooth(.2,.6,v.lid))*(1-.55*Math.exp(-(x*x+y*y)/.00006))*lerp(.5,1,smooth(.35,.8,v.ao))},c:v=>mul(base,lerp(.62,1,smooth(-.30,.10,v.rn[2]))),mat:M.face,ao:v=>.55+.45*v.ao,uv});
  h.cut('eye',{off:.0016*H,c:base,mat:M.face,ao:.9,uv:()=>[0,0,1]});
  // two cords to the back of the head
  for(const q of[-1,1])h.comb([q*.041*U,L.eye[1]+.010*U,L.ear[2]+.017*U],[q*.006*U,L.eye[1]+.002*U,L.back],()=>.0030,{c:paper?0x8a7a60:CORD,mat:M.skin,uv:null,d:.9,m:4,n:7,lift:t=>.004+(id==='zhu'?0:.011)*smooth(.15,.6,t)});
  h.o=Object.assign({},h.o,{face:key})};

// ---------- what is wound on the weapon, below its head: a strip of lead, or worn cloth. [from, to, how thick the haft is, its bend]
const HAFT={xun:[-.185,-.050,.0195],shi:[.24,.44,.0310],jiang:[.86,1.06,.0225,y=>.05*Math.sin((y+.78)/2.12*PI*1.1)],zhu:[.66,.86,.0215,()=>.004],du:[-.285,-.150,.0290]};
const wind=(s,id,wv,h)=>{const[y0,y1,r,z]=HAFT[id],lead=wv===1,n=lead?4:5,P=[],Zf=z||(()=>0);for(let i=0;i<=n*8;i++){const t=i/(n*8),a=t*n*TAU,y=lerp(y0,y1,t);P.push([Math.cos(a)*(r+.003),y,Zf(y)+Math.sin(a)*(r+.003)])}
  const wd=(y1-y0)/n*(lead?.46:.60);h.lock(P,t=>wd*(t<.03||t>.97?.5:1),{c:(u,v)=>mul(lead?LEAD:0x8d8470,.82+.24*Math.abs(Math.sin(v*n*PI*3))),mat:lead?M.metal:M.cloth,uv:lead?()=>[.85,0,1]:null,d:.30,m:4,n:n*8,up:(v,p)=>[p[0],0,p[2]-Zf(p[1])],bone:B.w});
  if(!lead)for(const q of[0,1])h.ribbon([[r,y1-.01,Zf(y1)],[r+.03,y1-.03-q*.02,.01+q*.02],[r+.05,y1-.10-q*.03,.02+q*.03],[r+.04,y1-.17-q*.05,.045+q*.02]],t=>.013*(1-.4*t),0x8d8470,{n:7,m:4,bone:B.w})};

G.armour=(s,id,p)=>{if(!s.hum||!FIT[id])return;const h=s.hum;if(p.bd)body(s,id,p,h);if(p.hd===2)helm(s,id,h);if(p.hd===1)mask(s,id,p,h);if(p.wv)wind(s,id,p.wv,h);/* every look keeps its own note of the picture on its face */h.o=Object.assign({},h.o)};
// under the helmet everyone keeps his hair (烛 his hood, 绛 the cloth over her eyes); `helm` presses it in
for(const id in FIT){const m=F[id].mk;F[id].mk=function(s,p){return m.call(this,s,p.hd===2?{...p,helm:true,hd:id==='jiang'?0:1}:p)}}
// two things the equipment has to say as well: which of the two faces it is, and that a coat without any armour is worn (0; nothing at all means the hero as drawn)
{let f=G.lookOf;const wr=q=>eq=>{const o=q(eq);if(eq.head==='paper')o.pp=1;if(eq.body&&!o.bd)o.bd=0;return o};if(f)f=wr(f);Object.defineProperty(G,'lookOf',{configurable:true,enumerable:true,get:()=>f,set:q=>{f=wr(q)}})}
}
