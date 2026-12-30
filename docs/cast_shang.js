// 晌, who beats the watches of a night that does not end. Cut on his body after design/cast/cy-shang
'use strict';
{
const M=G.MAT,B=G.B;
// small helpers the five people of the road share (cast_shang, _jia, _shan, _zhuz, _lao)
G.sew=h=>{const s=h.s,{nz}=G.sculpt,cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],Z={cr,nz,
  bump:(x,m,w)=>Math.exp(-(((x-m)/w)**2)),mul:(c,k)=>(typeof c==='number'?hex(c):c).map(x=>x*k),mix:(a,b,t)=>{a=typeof a==='number'?hex(a):a;b=typeof b==='number'?hex(b):b;return a.map((x,i)=>lerp(x,b[i],t))},
  // the stage light swallows what is near the floor; this gives most of it back
  low:y=>1+.75*(1/Math.sqrt(lerp(.5,1,smooth(.02,.75,y)))-1),
  // the angle at which the trunk (or a limb) reaches x at height y, in front or behind
  ax:(limb,x,y,back)=>{let lo=0,hi=PI;for(let i=0;i<18;i++){const m=(lo+hi)/2;h.P(limb,y,back?-m:m,0)[0]>x?lo=m:hi=m}return back?-(lo+hi)/2:(lo+hi)/2},
  // a path of [x,height,ease] on the front (or, with a 4th value, the back) of the trunk for strap()
  on:P=>P.map(([x,y,e,b])=>[Z.ax(1,x,y,b),y,e||0]),
  tube:(P,r,c,mat,bone,o={})=>h.lock(P,typeof r==='function'?r:()=>r,{c,mat:mat??M.cloth,d:1,m:5,uv:null,bone,...o}),
  // a block with its middle at o and sides along X Y Z
  box(o,X,Y,W,w,t,d,c,mat,bone,k=1){const b=s.k.single,C=typeof c==='number'?hex(c):c,B=typeof bone==='number'?[bone,bone,0]:typeof bone==='function'?bone(o):bone;for(const[a,p,q,e,f,g]of[[X,Y,W,w,t,d],[X,Y,W,-w,t,d],[Y,W,X,t,d,w],[Y,W,X,-t,d,w],[W,X,Y,d,w,t],[W,X,Y,-d,w,t]]){const n=a.map(x=>x*Math.sign(e)),i0=b.n;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const kk=a===Y?(e>0?k:1):p===Y?(u>0?k:1):(v>0?k:1),P=[0,1,2].map(i=>o[i]+a[i]*e/2*(a===Y?1:kk)+p[i]*u*f/2*(p===Y?1:kk)+q[i]*v*g/2*(q===Y?1:kk)),id=b.v(...P,...n,...C,mat,0);b.l[id*4+2]=255;s.b.push(...B)}e>0?b.ix.push(i0,i0+1,i0+2,i0,i0+2,i0+3):b.ix.push(i0,i0+2,i0+1,i0,i0+3,i0+2)}},
  // a turned shape round an axis A from o. prof: [radius, distance along the axis]
  lat(o,A,prof,seg,c,mat,bone,q={}){A=nz(A);const X=nz(cr(A,Math.abs(A[1])>.8?[0,0,1]:[0,1,0])),Y=cr(A,X),n=prof.length-1;h.grid(seg,n,(u,v,i,j)=>{const[r,t]=prof[j],a=u*TAU;return[0,1,2].map(k=>o[k]+A[k]*t+(X[k]*Math.cos(a)+Y[k]*Math.sin(a))*r)},{close:true,flip:true,c:typeof c==='function'?(u,v)=>c(u,Math.round(v*n)):c,mat,bone,...q})},
  // what head() does to the skin at a place under the jaw, and what we want there: one skin from face to breast with a shadow under the chin only
  jaw(v){const L=h.L,H=h.H,y=v.r[1],z=v.r[2],u=y-.35*(L.chin[2]-z),k=.05*smooth(L.menton-.002*H,L.menton-.012*H,u)+.13*smooth(L.menton+.006*H,L.menton-.010*H,u)+.09*smooth(L.ear[2]+.040*H,L.ear[2]+.012*H,z)*(1-smooth(L.eye[1]+.02*H,L.eye[1]+.05*H,y)),nx=Math.abs(v.rn[0]),q=clamp(.62*smooth(.52,.97,nx)*smooth(L.menton-.01*H,L.menton+.01*H,y)*(1-smooth(L.eye[1]+.012*H,L.eye[1]+.03*H,y)*.5)+.75*smooth(.22,.80,-v.rn[1])+.55*smooth(.75,.25,v.ao)),
    sh=.30*smooth(L.menton+.006*H,L.menton-.008*H,u)*smooth(L.menton-.050*H,L.menton-.012*H,u)*(.5+.5*smooth(-.01*H,.03*H,z)),w=smooth(L.menton+.006*H,L.menton-.012*H,u);return{w,dark:[0,1,2].map(i=>(1-k*[.97,1,1][i])*Math.sqrt(1-[.40,.45,.45][i]*q)),want:[1-sh*.86,1-sh,1-sh],q}},
  // years in a face, as light and dark: the bags under the eyes, the fold from nose to mouth, the hollow of the cheek, the corners of the mouth. returns 0..1
  age(o){const L=h.L,H=h.H,ex=L.eye[0],ey=L.eye[1],g=(d,w)=>Math.exp(-(d/w)*(d/w)),seg=(x,y,P)=>{let m=9,T=0;for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],vx=c-a,vy=d-b,t=clamp(((x-a)*vx+(y-b)*vy)/(vx*vx+vy*vy)),l=hyp(x-a-vx*t,y-b-vy*t);if(l<m){m=l;T=(i+t)/(P.length-1)}}return[m,T]};
    return v=>{const x=Math.abs(v.r[0])/H,y=v.r[1]/H,E=ex/H,Y=ey/H,n=L.nose[1]/H,lx=L.lip[0]/H,ly=L.lip[1]/H;let s=0;if(v.rn[2]<.1)return 0;
      const b=seg(x,y,[[E-.0085,Y-.0050],[E-.003,Y-.0105],[E+.005,Y-.0105],[E+.011,Y-.0055]]);s+=(o.bag||0)*g(b[0],.0019);s+=(o.bag||0)*.5*g(x-E,.010)*g(y-Y+.016,.0035);
      const f=seg(x,y,[[.0100,n+.0040],[.0150,n-.0045],[.0190,ly+.0030],[.0195,ly-.0055]]);s+=(o.fold||0)*g(f[0],.0021)*(1-.6*f[1]);
      s+=(o.hollow||0)*g(x-.0325,.0085)*g(y-ly-.0100,.0110);const m=seg(x,y,[[lx*1.06,ly-.0006],[lx*1.25,ly-.0060],[lx*1.28,ly-.0120]]);s+=(o.mouth||0)*g(m[0],.0018)*(1-.5*m[1]);s+=(o.socket||0)*g(x-.0095,.0045)*g(y-Y-.0055,.0050);return clamp(s)}},
  // what shows between lips that do not quite close is lip, not a hole
  head(c,o){const g=h.grid,k0=h.cut,tn=o.tint,W=o.age?Z.age(o.age):null,grey=o.grey??.16;c=typeof c==='number'?hex(c):c;const q0={...o,tint:(q,v)=>{const j=Z.jaw(v);q=q.map((x,i)=>x*lerp(1,j.want[i]/j.dark[i],j.w));/* skin in the shade of the skull loses colour, it does not turn to wax */const l=q[0]*.45+q[1]*.45+q[2]*.10,m=grey*clamp(j.q*1.3+.25);q=q.map(x=>lerp(x,l,m));if(!tn)return q;const s=smooth((o.seam||.848)*H-.006*H,(o.seam||.848)*H+.022*H,v.r[1]),p=tn(q,v);/* the shade under the hair ends above the seam of the neck */return q.map((x,i)=>lerp(x,p[i],s))}};
    const old=v=>W?W(v):0;h.cut=function(p,q){if(p!=='head')return k0.call(this,p,q);q={...q};if(W&&q.uv){const u0=q.uv;q.uv=v=>{const r=u0(v);r[0]=clamp(r[0]+old(v));return r}}if(o.move){if(o.seam){const u=h.cut;delete h.cut;Z.moved(p,{...q,move:o.move},o.seam);h.cut=u;return this}q.move=o.move}return k0.call(this,p,q)};
    h.grid=function(a,b,f,q){return g.call(this,a,b,(u,v)=>{const p=f(u,v);p[2]-=.0012*h.H;return p},{...q,c:0x7a493c})};try{h.head(c,q0)}finally{delete h.grid;delete h.cut}},
  // a cut whose points are moved takes its light from its own triangles only, so its edge shows on the neck. below y0 (higher behind) it keeps the light of the body
  moved(part,q,y0){const b=s.k.single,H=h.H,i0=b.n,R=[],mv=q.move;h.cut(part,{...q,move:v=>{R.push([v.r[1]/H,v.r[2]/H,v.rn]);return mv(v)}});R.forEach(([y,z,n],i)=>{const e=lerp(.890,y0,smooth(-.02,.02,z)),t=smooth(e+.014,e,y),j=(i0+i)*4,l=Math.hypot(...n)||1;if(t>0)for(let g=0;g<3;g++)b.nr[j+g]=lerp(b.nr[j+g],n[g]/l*127,t)})},
  // weights of long cloth over both legs: the hip above, the thighs below it, the shins under the knee, and in the middle half of each leg,
  // so that the cloth lies over the lap of one who sits. a point has two bones, so the two strongest win. all: every side goes from the hip to the shins (for lapRig).
  // sit: the cloth in front goes from the hip to the shins and never turns with the thighs, or it would stand high over the lap and swallow the hands
  lap(o={}){const H=h.H,hp=h.o.dim.hip,kn=(o.kn??.29)*H,W=(o.w??.05)*H,z0=h.o.c[9][2];return p=>{const w=smooth(-W,W,p[0]),f=o.all?1:o.sit?smooth(1.5,1.05,Math.atan2(Math.abs(p[0]),p[2]-z0)):0,u=f===1?clamp((hp+.012*H-p[1])/((.262-(o.top||0))*H)):0;if(f===1)return u<.995?[B.hip,p[0]>0?B.sL:B.sR,u]:[B.sR,B.sL,w];const k=smooth(hp+.06,hp-.20,p[1])*(o.k??1)*(1-f),m=smooth(kn+.045*H,kn-.045*H,p[1])*(o.shin??1),g=k*m+f*clamp((o.all?(hp+.012*H-p[1])/((.262-(o.top||0))*H):(hp+.045*H-p[1])/(.240*H))),t=k*(1-m),q=[[B.hip,1-g-t],[B.tL,t*w],[B.tR,t*(1-w)],[B.sL,g*w],[B.sR,g*(1-w)]].sort((a,b)=>b[1]-a[1]);return[q[0][0],q[1][0],q[1][1]/(q[0][1]+q[1][1])]}},
  // furrows of the forehead lie in the skin and take its light. rows: [half length, height over the eyes, half width, sag of the ends, how dark]
  furrow(sk,rows){const b=s.k.single,mul=Z.mul,H=h.H,ey=h.L.eye[1],e=.004*H,F=(x,y)=>h.face(x,y)??0;for(const[x,y,w,a,d]of rows){const i0=b.n,n=10;for(let i=0;i<=n;i++){const u=i/n*2-1,X=u*x*H,Y=ey+(y-a*u*u+.0009*Math.sin(u*6+y*400))*H,W=w*H*Math.pow(1.02-u*u,.7),cc=mul(sk,1-d*(1-u*u*.7)),l=nz([F(X-e,Y)-F(X+e,Y),F(X,Y-e)-F(X,Y+e),2*e]);for(const g of[-1,1]){b.v(X,Y+g*W,F(X,Y+g*W)+.0003*H,...l,...(g<0?mul(cc,1+d*.6):cc),M.skin,0);b.l[(b.n-1)*4+2]=255;s.b.push(B.hd,B.hd,0)}}for(let i=0;i<n;i++){const q=i0+i*2;b.ix.push(q,q+2,q+1,q+1,q+2,q+3)}}},
  // the neck below the head, the same skin
  neck(sk,v){const j=Z.jaw(v),l=sk[0]*.45+sk[1]*.45+sk[2]*.10;return sk.map((x,i)=>lerp(x*j.want[i],l*j.want[i],.08))},
  // a net whose lit side looks towards dir
  out(nu,nv,F,dir,o={}){const e=.02,p=F(.5,.5),a=F(.5+e,.5),b=F(.5,.5+e),n=cr([0,1,2].map(i=>a[i]-p[i]),[0,1,2].map(i=>b[i]-p[i]));return h.grid(nu,nv,F,{...o,flip:n[0]*dir[0]+n[1]*dir[1]+n[2]*dir[2]>0})},
  // hair of the head as one skin combed away from its line towards a point: smooth, and a third of the price of cap()
  hood(ln,o){const U=h.U;h.sph([0,1,0]);const C=h.sc,A=nz(o.to.map((x,i)=>x-C[i])),X=nz(cr(A,[0,0,1])),Y=cr(X,A),nu=o.nu||48,nv=o.nv||8,dir=(a,t)=>{const c=Math.cos(t),q=Math.sin(t);return[0,1,2].map(i=>A[i]*c+(X[i]*Math.sin(a)+Y[i]*Math.cos(a))*q)},at=(d,e)=>{const r=h.sph(d)+e;return C.map((x,i)=>x+d[i]*r)},T=[];
    for(let i=0;i<=nu;i++){const a=i/nu*TAU;let lo=.2,hi=0;for(let t=.2;t<3;t+=.06){if(ln({r:at(dir(a,t),0)})<0){hi=t;break}lo=t}if(!hi)hi=lo+.01;for(let k=0;k<9;k++){const m=(lo+hi)/2;ln({r:at(dir(a,m),0)})<0?hi=m:lo=m}T.push(lo)}
    for(let g=0;g<(o.soft??1);g++){const W=T.slice();for(let i=0;i<=nu;i++)T[i]=(W[(i-1+nu)%nu]+2*W[i]+W[(i+1)%nu])/4}
    const E=o.edge??.35,c=typeof o.c==='number'?hex(o.c):o.c,F=(u,v,i)=>{const a=u*TAU,w=1-Math.pow(1-v,1.0),q=i??((u%1+1)%1)*nu,i0=Math.floor(q),t=lerp(o.t0??.10,i==null?lerp(T[i0],T[(i0+1)%nu],q-i0):T[i],w),d=dir(a,t),ed=smooth(0,E,1-v),k=(typeof o.off==='function'?o.off(d,at(d,0),v):o.off||.010)*U*(o.sink?1.15*ed-.15:.12+.88*ed),rg=(o.rough??.0030)*U*(Math.sin(a*(o.n||19)+Math.sin(a*3)*1.2)*.6+Math.sin(a*(o.n||19)*1.73+2)*.4)*smooth(0,.35,v)*(.25+.75*ed);return at(d,k+rg+(F.e||0))};Z.crown=(u,v,e)=>{F.e=e;const p=F(u,v);F.e=0;return p};/* the same surface, to lay single locks on */return h.grid(nu,nv,F,{close:true,flip:true,c:(u,v)=>{const q=c.map(x=>x*(1-.12*smooth(.7,1,v))*(o.tone?o.tone(u,v):1));return o.thin?Z.mix(q,o.thin,.55*smooth(.86,1,v)):q}/* the last row thins out into the skin */,mat:M.hair,uv:(u,v)=>[Math.abs(u*2-1)*.96+.02,v*.9],bone:B.hd,ao:(u,v)=>.75+.25*v,...o.g})},
  // a strap that goes straight over the shoulder at x, from the angle a0 (0 in front, PI/2 on top, PI behind) to a1
  over(x0,a0,a1,w,e,o={}){const P=h.o,V=P.sv,n0=P.n,[a,b]=h.d.J.vr.shell,H=h.H,cy=.75*H,cz=.004*H+P.c[1][2],N=40,r=new Float32Array(N),W=.020*H,sd=x0<0?n0:0;for(let i=a;i<b;i++){const k=(i+sd)*3;if(Math.abs(V[k]-x0)>W||V[k+1]<.62*H)continue;const y=V[k+1]-cy,z=V[k+2]-cz,j=((Math.atan2(y,z)/TAU*N)%N+N)%N,q=hyp(y,z),f=Math.floor(j);for(const g of[f,(f+1)%N])r[g]=Math.max(r[g],q)}
    for(let g=0;g<N;g++)if(!r[g])r[g]=(r[(g+N-1)%N]||r[(g+1)%N]||.09*H);for(let g=0;g<3;g++)for(let i=0,p=r[N-1],f=r[0];i<N;i++){const c=r[i];r[i]=(p+2*c+(i<N-1?r[i+1]:f))/4;p=c}
    const n=o.n||16,t0=h.top(x0),q=[];return h.grid(n,o.m||1,(u,v)=>{const A=lerp(a0,a1,u),k=((A/TAU*N)%N+N)%N,i=Math.floor(k),R=lerp(r[i],r[(i+1)%N],k-i)+(typeof e==='function'?e(u):e),s=Math.sin(A),x=x0+(v*2-1)*w*Math.sign(x0)+(o.dx?o.dx(u):0),p=[x,cy+s*R+(h.top(x)-t0)*Math.max(0,s),cz+Math.cos(A)*R];return p},{th:.004,flip:x0<0,bone:p=>{const m=h.near(...p);return m.w},...o})},
  // a body of cloth given by its outline: rows [height, half width, reach in front, reach behind] in shares of the body height.
  // S(a,y,e) is the point on it, S.ax the angle where it reaches x. never less than the body and g over it
  shape(rows,o={}){const H=h.H,limb=o.limb??1,cz=(o.cz||0)*H,pw=o.pow||2.3,g0=o.g??.006,at=(y,k)=>{y/=H;let i=0;while(i<rows.length-2&&y<rows[i+1][0])i++;const a=rows[i],b=rows[i+1],t=clamp((y-a[0])/(b[0]-a[0]));const q=t*t*(3-2*t)*.5+t*.5;return lerp(a[k],b[k],q)*H},mem=new Map();
    const R=(a,y)=>{const s=Math.sin(a),c=Math.cos(a),z=s>0?at(y,2)-cz:at(y,3)+cz;let r=Math.pow(Math.pow(Math.abs(c)/at(y,1),pw)+Math.pow(Math.abs(s)/z,pw),-1/pw);if(limb!=null&&y>(o.lo??.30)*H){const k=Math.round(a*60)+'_'+Math.round(y*120);let b=mem.get(k);if(b==null){const pr=h.prof(limb,y),q=h.P(limb,y,a,0);b=hyp(q[0]-0,q[2]-cz);mem.set(k,b)}r=Math.max(r,b+g0)}return r+(o.disp?o.disp(a,y):0)};
    const S=(a,y,e=0)=>{const r=R(a,y)+e;return[Math.cos(a)*r,y,cz+Math.sin(a)*r]};S.R=R;S.cz=cz;S.ax=(x,y,back)=>{let lo=0,hi=PI;for(let i=0;i<16;i++){const m=(lo+hi)/2;S(back?-m:m,y)[0]>x?lo=m:hi=m}return back?-(lo+hi)/2:(lo+hi)/2};S.on=P=>P.map(([x,y,e,b])=>[S.ax(x*H,y*H,b),y*H,e||0]);
    S.n=(a,y)=>{const p=S(a,y),q=S(a+.03,y),r=S(a-.03,y),u=S(a,y+.01),d=S(a,y-.01),n=nz(cr([u[0]-d[0],u[1]-d[1],u[2]-d[2]],[q[0]-r[0],0,q[2]-r[2]]));return n[0]*p[0]+n[2]*(p[2]-cz)<0?n.map(x=>-x):n};S.bone=o.bone||h.wt(limb??1,o.w||{});return S},
  // a strap along [angle,height,ease] on such a shape; sh moves it sideways off its line
  tape(S,P,w,e,o={}){const n=o.n||P.length*4,at=t=>{const k=clamp(t)*(P.length-1),i=Math.min(P.length-2,Math.floor(k)),f=k-i,g=j=>P[clamp(j,0,P.length-1)],c=q=>{const a=g(i-1)[q]??0,b=g(i)[q]??0,d=g(i+1)[q]??0,e=g(i+2)[q]??0;return.5*(2*b+(d-a)*f+(2*a-5*b+4*d-e)*f*f+(3*b-a-3*d+e)*f*f*f)};return[c(0),c(1),c(2)]};
    return h.grid(n,o.m||2,(u,v)=>{const q=at(u),a=S(...q.slice(0,2)),b0=at(u-.01),b1=at(u+.01),p0=S(b0[0],b0[1]),p1=S(b1[0],b1[1]),N=S.n(q[0],q[1]),x=nz(cr(N,nz([0,1,2].map(i=>p1[i]-p0[i])))),W=(typeof w==='function'?w(u):w)*(v*2-1)+(o.sh||0),p=a.map((z,i)=>z+x[i]*W),A=Math.atan2(p[2]-S.cz,p[0]);return S(A,p[1],e+q[2])},{th:.004,bone:S.bone,...o})},
  // a piece of cloth cut out of it: q(u,v) gives [angle,height]
  part(S,nu,nv,q,e,o={}){return h.grid(nu,nv,(u,v)=>{const[a,y]=q(u,v);return S(a,y,typeof e==='function'?e(a,y,u,v):e)},{flip:true,bone:S.bone,...o})},
  // locks laid side by side from the line of the hair to a knot, all the way round. S: [[x,y,z],lift] on her left from the brow to the nape, to: the knot, ax: its axis, r: the ring they end on
  sweep(S,o){const A=nz(o.ax),F=nz(cr([1,0,0],A)),n=S.length;S.forEach(([p,l],i)=>{for(const q of[-1,1]){const f=PI*(.04+.92*i/(n-1)),e=o.to.map((v,k)=>v+(k===0?q*Math.sin(f)*o.r:0)+F[k]*Math.cos(f)*o.r),j=hash2(i,q+3);h.comb([0,1,2].map(k=>(k?p[k]:q*p[0])+((k?p[k]:q*p[0])-o.to[k])*(o.out??.05)*(.2+1.6*j))/* it starts a little before the line, so that no edge of the skin of hair shows */,e,t=>o.w*(.85+.3*j)*(.22+.78*smooth(0,.26,t))*(1-.42*t),{c:o.c[(i*2+(q>0?1:0))%o.c.length],n:o.n||6,m:4,d:o.d??.20,sag:o.sag?o.sag(i/(n-1)):0,lift:t=>(o.e0??.0010)+(l+(o.alt??.0016)*(i%2)+.0006*j)*Math.pow(Math.sin(PI*Math.min(1,.03+t*.80)),o.rise??.95)})}})},
  // a small knot of hair wound on itself
  knot(p,r,c,o={}){const sy=o.sy??.8,k=o.coil??3;h.grid(16,8,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,q=r*(1+.10*Math.cos(a*2+v*k*TAU)*Math.cos(e));return[p[0]+Math.cos(a)*Math.cos(e)*q*(o.sx??1.05),p[1]+Math.sin(e)*q*sy,p[2]+Math.sin(a)*Math.cos(e)*q]},{close:true,flip:false,c,mat:M.hair,uv:(u,v)=>[(Math.abs(u*2-1)*.35+v*1.5)%1,u],bone:B.hd})},
  // a strap over anything: rough points are laid on the nearest cloth, their weights taken from it
  band(P,w,e,o={}){const n=o.n||16,Q=[],N=[],W=[];for(let i=0;i<=n;i++){const k=i/n*(P.length-1),j=Math.min(P.length-2,Math.floor(k)),f=k-j,g=q=>P[clamp(q,0,P.length-1)],p=[0,1,2].map(q=>{const a=g(j-1)[q],b=g(j)[q],c=g(j+1)[q],d=g(j+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f)});const m=h.near(...p),l=[0,1,2].reduce((t,q)=>t+(p[q]-m.p[q])*m.n[q],0);Q.push(p.map((x,q)=>x-m.n[q]*l));N.push(m.n);W.push(m.w)}
    for(let g=0;g<(o.soft??3);g++)for(const L of[Q,N]){const S=L.map(x=>x.slice());for(let i=1;i<n;i++)for(let k=0;k<3;k++)L[i][k]=S[i][k]*.5+(S[i-1][k]+S[i+1][k])*.25}
    return h.grid(n,o.m||2,(u,v,i)=>{const nn=nz(N[i]),a=Q[Math.max(0,i-1)],b=Q[Math.min(n,i+1)],t=nz([0,1,2].map(q=>b[q]-a[q])),x=nz(cr(nn,t)),ww=(typeof w==='function'?w(u):w)*(v*2-1),ee=typeof e==='function'?e(u):e;return[0,1,2].map(q=>Q[i][q]+nn[q]*ee+x[q]*ww)},{th:.004,bone:(p,u)=>W[Math.round(u*n)],...o})},
  // hanging cloth, and its surface kept so that things can be laid on it
  skirt(o){let F;const g=h.grid;h.grid=function(a,b,f,q){F={f:(u,v)=>f(u,v,1,1),bone:q.bone};F.n=(u,v)=>{const p=F.f(u,v),a=F.f(Math.min(1,u+.01),v),b=F.f(Math.max(0,u-.01),v),c=F.f(u,Math.min(1,v+.01)),d=F.f(u,Math.max(0,v-.01));const n=nz(cr([a[0]-b[0],a[1]-b[1],a[2]-b[2]],[c[0]-d[0],c[1]-d[1],c[2]-d[2]]));return n[0]*p[0]+n[2]*p[2]<0?n.map(x=>-x):n};F.at=(u,v,e)=>{const p=F.f(u,v),n=F.n(u,v);return p.map((x,i)=>x+n[i]*e)};return g.call(this,a,b,f,q)};try{h.skirt(o)}finally{delete h.grid}return F},
  lay:(F,nu,nv,q,e,o)=>h.grid(nu,nv,(u,v)=>{const[a,b]=q(u,v);return F.at(a,b,typeof e==='function'?e(u,v):e)},{flip:true,bone:F.bone,...o})};return Z};
// long skirts. while somebody only stands, his bent knees must not push them about: the cloth hangs from two bones of its own that stay with the hips,
// and go over to the legs when he sits, walks or kicks. limb: the leg bone they turn into (B.tL thigh, B.sL shin)
{const V=V3(),Q1=new THREE.Quaternion();G.lapRig=(limb,back=0)=>class extends G.Rig{extra(r,dt){const h=r.hm;if(!h)return;const d=r.d,c=r.cur,sit=smooth(-.12,-.34,c.h[1]),k=clamp(Math.max(sit,smooth(.05,.5,c.kk||0),r.gait)),by=d.hip+d.wst+.2;for(const[j,b]of[[16,limb],[17,limb+3]]){const p=r.pos[j].set(0,by-d.hip,0).applyQuaternion(r.q[0]).add(r.pos[0]),q=r.q[j].copy(r.q[0]);if(k>0){const J=h.c[b];Q1.copy(r.q[0]).slerp(r.q[b],1-.85*sit);/* of one who sits it hangs from the knee */V.set(-J[0],by-J[1],-J[2]-back*sit).applyQuaternion(Q1).add(r.pos[b]);p.lerp(V,k);q.slerp(Q1,k)}}}}}
// the weights that go with it
// put right the poses that road.js made for one person, each once, when it is first used
G.mend=(id,fn)=>{const o=(G.folks||[]).find(q=>q.id===id),S=new WeakSet();if(!o)return;const t0=o.tick;o.tick=(a,M,dt)=>{if(t0)t0(a,M,dt);for(const q of[a.say,a.ip])if(q&&typeof q==='object'&&!S.has(q)){S.add(q);fn(q)}}};
G.lapBone=w=>{const m=b=>b===B.tL||b===B.sL?B.x1:b===B.tR||b===B.sR?B.x2:b;return p=>{const q=w(p);return[m(q[0]),m(q[1]),q[2]]}};
const MO=G.MONSTERS,H=1.81,f=MO.shang;f.dim=G.bodyDim('shang',H);f.dim.shw-=.013*H/* the sheet has him narrower in the shoulders than this body */;f.peel=0;
const BLUE=0x6b757e,CREAM=0xcdb898,TAN=0xc6aa82,LEA=0x9f8767,BROWN=0x7b7166,WRAPD=0x71675c,BAND=0xc6b498,BAMB=0xb8976a,STRAW=0xb99b72,HAIR=0x4d4741,HAIR2=0x5c544c,WOOD=0x986d52,DARK=0x4d3e34,BZ=0x9a7a40;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,Z=G.sew(h),{bump,mul,mix,ax,on,tube,box,lat,nz}=Z,sk=G.FACES.shang.s.map(x=>x/255),wy=.630*H,ey=c[4][1],hy=c[5][1],PI2=PI/2;
  // ---- skin: only what shows. the shirt is open down to the breastbone
  const l0=h.hairline({peak:.006,K:[[-.2,-.058],[-.030,-.056],[-.018,-.036],[-.011,.004],[-.004,.0135],[.002,.0125],[.0065,-.012],[.0125,-.018],[.0165,-.004],[.0225,.003],[.029,.009],[.036,.018],[.043,.0285],[.050,.0385],[.058,.0415],[.09,.0385]]}),ln=l0,V=v=>.034*H*Math.pow(clamp((v.y-.753*H)/(.070*H)),.85)-Math.abs(v.x);
  Z.head(sk,{face:'shang',tint:h.shade(ln),keep:v=>v.r[0]*v.sd>.0418*H&&v.r[1]<L.eye[1]+.022*U?1:Math.min(.010*U-ln(v),v.r[1]-.822*H)});h.hands(sk,{L:'g',R:'g'});
  h.cut('rest',{keep:v=>v.arm>.45?v.s-.93:v.arm>.2?-1:v.y>.815*H?.848*H-v.y:Math.min(v.z-.01,V(v)+.012),c:v=>v.y>.80*H&&v.arm<.3?Z.neck(sk,v):mul(sk,.94),mat:M.skin,ao:v=>.35+.65*v.ao});
  // ---- wide trousers, gathered at the knee
  const kb=.292*H;h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-kb,.42*H-v.y),sub:1,where:v=>v.y<.332*H&&v.y>.306*H,c:v=>mul(BROWN,Z.low(v.y)-.30*bump(v.y,kb+.006,.018)-.12*bump(v.y,.40*H,.03)),off:v=>{const y=v.y/H;return .004+.030*bump(y,.322,.020)+.020*bump(y,.365,.035)*(1+.35*Math.sin(v.a*3+y*60))+.006*Math.sin(v.a*5+Math.sin(y*90)*1.5)*bump(y,.33,.03)}});
  // the wrapped shins: dark cloth, pale bands over it, a cane down the outside
  for(const q of[9,12])h.wrap(q,[.310,.285,.250,.215,.175,.130,.090,.050].map(y=>[y*H,.0045]),{seg:10,c:(u,v)=>mul(WRAPD,Z.low(lerp(.31,.05,v)*H))});
  for(const q of[9,12]){const o=q===9?0:PI;for(const[y,w,t]of[[.289,.0085,.1],[.270,.0070,-.1],[.208,.0105,.06],[.158,.0085,-.08],[.128,.0060,.1],[.088,.0075,-.06]]){const w0=w*H;h.wrap(q,[[y*H+w0,.005],[y*H+w0*.5,.0135],[y*H-w0*.6,.0130],[y*H-w0,.004]],{seg:10,c:mul(BAND,Z.low(y*H)),dy:a=>t*.05*Math.sin(a+o)})}
    const S=[],a0=h.P(q,.284*H,o+(o?-.15:.15),.020),a1=h.P(q,.082*H,o+(o?-.15:.15),.022);for(let i=0;i<=4;i++)S.push(a0.map((x,k)=>lerp(x,a1[k],i/4)+(k?0:Math.sign(x)*.006*Math.sin(i/4*PI))));tube(S,t=>.0088*(1+.25*bump(t*3-Math.round(t*3),0,.1)),BAMB,M.skin,h.wt(q,{}),{m:5,n:9,c:(u,v)=>mul(BAMB,Z.low(lerp(.5,.15,v))*(1-.3*bump((v*3)%1,.95,.12)))});
    for(const y of[.262,.205])h.wrap(q,[[y*H+.006,.018],[y*H-.006,.018]],{seg:5,a0:o-.42+(o?-.15:.15),a1:o+.42+(o?-.15:.15),c:TAN,mat:M.skin,th:.004})}
  // straw shoes: ribs over the toe, a pale cloth inside
  const fx=c[11][2];h.cut('shell',{keep:v=>v.arm>.4?-1:(.040+.012*smooth(fx+.05,fx-.02,v.z))*H-v.y,mat:M.skin,c:v=>mul(STRAW,(v.y<.016?.75:1)*Z.low(v.y)),off:v=>(.006+.007*smooth(.05,.0,v.y)+.003*smooth(fx+.05,fx+.12,v.z))*smooth(-.9,-.2,v.ny)});
  for(const q of[9,12]){h.wrap(q,[[.060*H,.004],[.056*H,.013],[.048*H,.014],[.040*H,.008]],{seg:12,c:mul(BAND,1.35)});
    // plaited ribs over the instep
    for(const[z,y]of[[.055,.058],[.095,.044]]){const x0=c[q][0]*1.0,R=[];for(let i=0;i<=6;i++){const a=(i/6-.5)*2.5,p=h.near(x0+Math.sin(a)*.05,.012+Math.cos(a)*y*1.1,fx+z);R.push(p.p.map((x,k)=>x+p.n[k]*.012))}tube(R,.0045,mul(STRAW,1.25),M.skin,q+2,{m:4,n:6})}}
  // ---- the jacket: short sleeves turned up in a thick roll
  const elb=.90;h.cut('shell',{keep:v=>v.arm>.5?elb-v.s:Math.min(v.y-(wy-.03),.852*H-v.y,v.z>0&&v.arm<.2?-V(v):9),sub:1,where:v=>v.arm>.8&&v.s>.62&&v.s<.86,c:v=>mul(BLUE,1-.16*bump(v.y,wy+.03,.03)*(v.arm<.5?1:0)),off:v=>{if(v.arm<.5)return .005+.007*bump(v.y,wy+.065,.045)*(1+.35*Math.sin(v.a*8))+.003*Math.sin(v.a*5+v.y*24);const t=v.s,a=v.a;return .004+.009*bump(t,.68,.18)+.008*Math.sin(t*19+Math.sin(a+.6)*1.9)*bump(t,.62,.26)*(.65+.35*Math.cos(a-1.2))}});
  for(const q of[3,6])h.wrap(q,[[ey+.066,.012],[ey+.060,.031],[ey+.040,.036],[ey+.020,.033],[ey+.012,.024],[ey+.014,.010]],{seg:14,fine:1,c:(u,v)=>mul(BLUE,v>.85?.55:1.06-.1*v),disp:(a,v)=>.0035*Math.sin(a*3+v*6),dy:a=>.010*Math.sin(a+1)});
  // edges of the opening, the pale shirt inside it
  {const e=(q,y,g)=>[q*(.034*H*Math.pow(clamp((y-.753)/.070),.85)+g*H),y*H,0];for(const q of[1,-1]){const lo=q>0?.740:.752;h.strap(1,on([e(q,.815,.004),e(q,.790,.004),e(q,.765,.004),[q>0?-.004*H:0,lo*H,0]]),.0075,{e:.009,c:mul(BLUE,.80),th:.004,n:9,m:1});h.strap(1,on([e(q,.812,-.004),e(q,.785,-.005),e(q,.762,-.004),[q>0?-.002*H:.004*H,(lo+.006)*H,0]]),.0065,{e:.005,c:CREAM,th:.003,n:9,m:1})}}
  // ---- skirts: a short one before, one behind, and at each side a longer one with a pale edge and a hanging corner
  const cl=(a,t)=>mul(BLUE,1-.10*t),wt=wy-.012,trim=(F,side)=>{const W=.0052;for(const[a,b]of side)Z.lay(F,1,8,(u,v)=>[a+(b-a)*u,.42+.58*v],.0035,{c:CREAM,th:.003});Z.lay(F,10,1,(u,v)=>[u,1.002-.022*v],.0035,{c:CREAM,th:.003})};
  const SK={y0:wt,c:(u,v)=>cl(u,v),cb:0x4a535c,ease:.010,rows:6,fp:1,th:.004};
  const FR=Z.skirt({...SK,a0:.62,a1:PI-.62,y1:a=>(.420+.004*Math.sin(a*6)-.010*bump(a,1.35,.2))*H,seg:14,fx:.03,fz:.060,folds:9,amp:.012,ph:.3});
  Z.skirt({...SK,a0:PI+.55,a1:TAU-.55,y1:.413*H,seg:12,fx:.04,fz:.05,fb:.075,folds:8,amp:.012,ph:1});
  for(const q of[1,-1]){const m=a=>q>0?a:PI-a,F=Z.skirt({...SK,a0:t=>q>0?-.86:PI-(.84-.10*t),a1:t=>q>0?.84-.10*t:PI+.86,y1:a=>{const z=Math.sin(a);return(.376+.050*smooth(.45,-.6,z))*H},seg:10,rows:7,fx:.066,fz:.062,fb:.080,folds:9,amp:.014,ph:q>0?.6:2,lay:.007,leg:q});trim(F,q>0?[[.965,1]]:[[0,.035]])}
  // the long end of the sash, down the middle
  {const uc=x=>.5-x;Z.lay(FR,2,8,(u,v)=>[.435+.055*u-.012*v,Math.min(1.045,v*1.045)],v=>.010,{c:(u,v)=>mul(CREAM,.94+.06*u),th:.004})}
  // ---- belt: a strip of leather tied in front, its two ends hanging
  h.wrap(1,[[wy+.022,.012],[wy+.020,.021],[wy-.018,.021],[wy-.021,.012]],{seg:32,c:LEA,mat:M.skin,ao:.95});
  {const z=h.P(1,wy,PI2,.025)[2],b=B.hip,D=mul(LEA,.86);for(const[P,w]of[[[[-.030,.004,-.004],[-.012,.012,.012],[.012,.007,.016],[.030,-.004,-.003]],.013],[[[.026,.012,-.002],[.004,.002,.017],[-.012,-.012,.014],[-.022,-.022,.004]],.010]])h.lock(P.map(([x,y,q])=>[x,wy+y,z+q]),t=>w*(.75+.25*Math.sin(t*PI)),{c:D,mat:M.skin,uv:null,d:.55,up:[0,0,1],m:6,n:7,bone:b});
   for(const[P,w]of[[[[-.012,-.010,.012],[-.030,-.038,.015],[-.036,-.078,.019],[-.032,-.112,.024]],.0105],[[[.010,-.008,.012],[.020,-.036,.014],[.019,-.070,.018],[.026,-.092,.021]],.0100]])h.lock(P.map(([x,y,q])=>[x,wy+y,z+q]),t=>w*(.85+.15*t),{c:LEA,mat:M.skin,uv:null,d:.25,up:[0,0,1],m:5,n:7,bone:[B.hip,B.tR,.12]})}
  // ---- straps: two of bamboo cloth that carry the tray, two of linen crossed on the breast
  for(const q of[1,-1]){const je=y=>.013*bump(y*H,wy+.065,.065),A2=q>0?a=>a:a=>PI-a;Z.over(q*.060*H,-.34,PI-.25,.0115,.0135,{c:TAN,mat:M.skin,th:.005,n:19});
    h.strap(1,[...[[.059,.759],[.059,.744],[.060,.727],[.061,.700],[.062,.680]].map(([x,y])=>[ax(1,q*x*H,y*H),y*H,je(y)+.001]),[A2(.40),.666*H,.018],[A2(-.25),.664*H,.012],[A2(-.72),.668*H,.011],[A2(-1.05),.685*H,.010]],.0115,{e:.0170,c:TAN,mat:M.skin,th:.005,n:20,m:2,bone:B.ch});
    h.strap(1,on([[q*.062,.806],[q*.044,.787],[q*.022,.764],[0,.741],[-q*.030,.709],[-q*.056,.676],[-q*.076,.646]].map(([x,y])=>[x*H,y*H,je(y)*.6+.002+.004*(q+1)*.5+.004*bump(y,.775,.025)])),.0125,{e:.0150,c:CREAM,th:.004,n:18,m:2})}
  // ---- a cloth round the neck, two turns, higher behind than before
  {const fr=a=>Math.pow(.5+.5*Math.sin(a),2.6),R=(hi,lo,w,e,ph,k)=>h.ring(a=>lerp(hi,lo,fr(a))*H+.004*Math.cos(a+ph),t=>w*(1+.12*Math.sin(t*TAU*2+ph)),{ease:e,d:.52,n:22,m:6,f:(u,t)=>1+.12*Math.sin(u*TAU*3+t*TAU+ph),c:(u,t)=>mul(0xd5c1ac,k*(.86+.14*Math.sin(u*TAU*3+t*TAU+ph)))});R(.874,.850,.018,.003,.4,.92);R(.865,.838,.018,.006,2.1,1);R(.856,.825,.017,.007,3.9,.95)}
  // ---- on the belt: the spare clapper on its cord, and the paper lamp
  {const u=.70,p=FR.at(u,.36,.032),bone=[B.hip,B.tR,.22],X=nz([.94,-.24,.10]),Y=nz([.24,.95,.05]),W=Z.cr(X,Y),at=(x,y,z)=>[0,1,2].map(i=>p[i]+X[i]*x+Y[i]*y+W[i]*z);const w=.182,t=.074,d=.048;
    box(at(-w*.36,0,0),X,Y,W,w*.28,t,d,WOOD,M.skin,bone);box(at(w*.14,t*.33,0),X,Y,W,w*.72,t*.34,d,WOOD,M.skin,bone);box(at(w*.14,-t*.33,0),X,Y,W,w*.72,t*.34,d,0x7a523a,M.skin,bone);box(at(w*.14,0,-.002),X,Y,W,w*.70,t*.34,d*.55,0x241b18,0,bone);box(at(-w*.20,0,0),X,Y,W,.014,t*1.05,d*1.08,DARK,M.skin,bone);
    const t0=FR.at(u-.02,.01,.022);for(const q of[-.010,.012])tube([[t0[0]+q*.3,t0[1]+.014,t0[2]],[lerp(t0[0],p[0],.55)+q*.7,lerp(t0[1],p[1],.5),lerp(t0[2],p[2],.55)+.004],at(-w*.10+q*1.6,t*.5,0)],.0034,TAN,M.cloth,bone,{m:4,n:4})}
  {const a=.62,q=h.P('legs',.50*H,a,.080),o=[q[0]-.012,.488*H,q[2]+.012],bone=[B.hip,B.tL,.30],A=[0,1,0],T=[h.P(1,wy-.006,.78,.024)[0],wy-.012,h.P(1,wy-.006,.78,.024)[2]];
    lat(o,A,[[.001,0],[.041,.0],[.043,.018],[.036,.020]],12,DARK,M.skin,bone);lat(o,A,[[.036,.016],[.047,.030],[.0535,.058],[.0545,.090],[.0505,.120],[.040,.140]],14,(u,j)=>mul(0xd6c4ab,j%2?.94:1),M.cloth,bone);for(const y of[.040,.072,.104])lat(o,A,[[.0525-.10*Math.abs(y-.075)*.6,y-.0015],[.0555-.10*Math.abs(y-.075)*.6,y],[.0525-.10*Math.abs(y-.075)*.6,y+.0015]],14,0xa08c72,M.cloth,bone);lat(o,A,[[.040,.137],[.046,.139],[.047,.152],[.036,.156],[.034,.162],[.001,.163]],12,DARK,M.skin,bone);
    for(const g of[1,-1])tube([[o[0]+g*.036,o[1]+.150,o[2]],[o[0]+g*.034,o[1]+.176,o[2]],[o[0],o[1]+.205,o[2]]],.0042,LEA,M.skin,bone,{m:5,n:5});const rg=(y,r,cc)=>{const R=[];for(let i=0;i<=6;i++){const b=i/6*TAU;R.push([o[0]+Math.cos(b)*r,y+Math.sin(b)*r,o[2]+.004])}tube(R,.0034,cc,M.metal,bone,{m:4,n:6})};rg(o[1]+.212,.013,0x8a7448);tube([[o[0],o[1]+.222,o[2]],[lerp(o[0],T[0],.6),o[1]+.250,lerp(o[2],T[2],.6)],T],.0045,LEA,M.skin,bone,{m:5,n:4})}
  // ---- the gong on his back: a sun that smiles, beaten in relief. it hangs on a bone of its own, so he can swing it round.
  // all of it in shares of its radius: x y across, e towards whoever stands behind him
  {const cy=.692*H,cz=h.P(1,.74*H,-PI2,0)[2]-.050,R=.173*H,bone=B.x2,C=(x,y,e)=>[x*R,cy+y*R,cz-e*R+(cy+y*R-P.dim.hip-P.dim.wst-.2)*.08]/* the bone leans back a little; the gong does not */,BK=[0,0,-1],mt={mat:M.skin,bone},n2=(x,y)=>Math.sin(x*31+Math.sin(y*23)*1.7)*Math.sin(y*37+Math.sin(x*19)*1.3),
    ga=(x,a,y=0,b=1)=>Math.exp(-((x/a)**2)-((y/b)**2)),GR=0x7d6648,RAY=0xc6a065,RIM=0x9a7649,FACE=0xb8935d;
    // ground, beaten rim, the smooth hollow side that one sees from in front
    Z.out(48,3,(u,v)=>{const a=u*TAU,r=lerp(.42,.935,v),x=Math.cos(a)*r,y=Math.sin(a)*r;return C(x,y,.004*n2(x,y))},BK,{close:true,...mt,c:(u,v)=>mul(GR,(.94+.10*Math.sin(u*61)*Math.sin(v*9+u*37))*(1-.20*bump(v,0,.25)-.26*bump(v,1,.30)))});
    const lathe=(pr,seg,c,o={})=>h.grid(seg,pr.length-1,(u,v,i,j)=>C(Math.cos(u*TAU)*pr[j][0],Math.sin(u*TAU)*pr[j][0],pr[j][1]+(o.nick&&j>0&&j<4?-.010*Math.max(0,Math.sin(u*TAU*23+2*Math.sin(u*TAU*5))-.6)*2.5:0)),{close:true,flip:!!o.flip,...mt,c});
    lathe([[.925,.000],[.932,.042],[.955,.060],[.985,.050],[1.0,.012],[1.0,-.040],[.985,-.075],[.955,-.080],[.930,-.060],[.915,-.034]],42,(u,v)=>{const j=Math.round(v*9);return mul(RIM,[.55,.95,1.32,1.18,1,.86,.92,.98,.80,.62][j]*(1-.12*Math.max(0,Math.sin(u*TAU*23+2*Math.sin(u*TAU*5)))))},{nick:1});
    lathe([[.915,-.034],[.80,-.020],[.45,-.010],[.001,-.006]],26,(u,v)=>mul(0x745c40,[.80,.95,1.05,1.0][Math.round(v*3)]*(1+.05*Math.sin(v*20+u*31))));
    lathe([[.383,.010],[.390,.056],[.407,.066],[.425,.054],[.434,.000]],40,(u,v)=>mul(RAY,[.45,.82,1.0,.86,.42][Math.round(v*4)]));
    // rays: eight straight, eight that curl. each has a ridge down its middle and a dark foot
    const ray=(P,w,e,n)=>{const at=t=>{const k=clamp(t)*(P.length-1),i=Math.min(P.length-2,Math.floor(k)),f=k-i,g=j=>P[clamp(j,0,P.length-1)];return[0,1].map(q=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],d=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f)})};Z.out(4,n,(u,v)=>{const p=at(v),a=at(v-.03),b=at(v+.03),l=hyp(b[0]-a[0],b[1]-a[1])||1,s=(u*2-1)*w(v),k=Math.round(u*4);return C(p[0]-(b[1]-a[1])/l*s,p[1]+(b[0]-a[0])/l*s,[-.004,.74*e(v),e(v),.74*e(v),-.004][k])},BK,{...mt,c:(u,v)=>mul(RAY,[.40,.88,1.12,.96,.40][Math.round(u*4)]*(.94+.10*Math.sin(v*23)))})};
    for(let i=0;i<8;i++){const a=i*PI/4,c1=Math.cos(a),s1=Math.sin(a),r1=i%2?.885:.855;ray([[c1*.432,s1*.432],[c1*.60,s1*.60],[c1*r1,s1*r1]],t=>.064*(1-t)+.003,t=>.066*(1-.75*t),4);
      const b=a+PI/8,g=Math.cos(b)>0?-1:1,c2=Math.cos(b),s2=Math.sin(b);ray([[.425,-.012],[.480,.050],[.545,.062],[.600,.004],[.655,-.050],[.715,-.040],[.765,.008],[.812,.030],[.850,.006],[.850,-.040]].map(([r,s])=>[c2*r-s2*s*g,s2*r+c2*s*g]),t=>.066*(1-.62*t*t)*Math.pow(Math.min(1,(1-t)*7+.22),.8),t=>.064*(1-.35*t),13)}
    // the face, out of soft hills: cheeks, nose, lids, lips, chin. hollows are painted darker, so that it reads from far off
    const fh=(x,y)=>{const X=Math.abs(x),r=hyp(x,y)/.385,yb=.198-((X-.175)/.115)**2*.062,ym=-.160+1.7*x*x;return .040*(1-r*r)+.012+.030*ga(x,.034)*smooth(-.075,-.03,y)*smooth(.21,.06,y)+.034*ga(x,.046,y+.040,.042)+.022*ga(X-.066,.028,y+.046,.026)+.046*ga(X-.232,.082,y+.078,.082)+.018*ga(y-yb,.024)*smooth(.03,.07,X)*smooth(.32,.27,X)-.016*ga(X-.175,.085,y-.115,.030)+.018*ga(X-.180,.080,y-.050,.032)+.026*ga(x,.115,y-ym,.026)-.014*ga(X-.165,.030,y+.118,.030)+.030*ga(x,.085,y+.283,.052)+.014*ga(x,.16,y-.30,.05)};
    Z.out(33,11,(u,v)=>{const a=u*TAU,r=.386*Math.pow(v,.82),x=Math.cos(a)*r,y=Math.sin(a)*r;return C(x,y,v>.999?.008:fh(x,y))},BK,{close:true,...mt,c:(u,v)=>{const a=u*TAU,r=.386*Math.pow(v,.82),x=Math.cos(a)*r,y=Math.sin(a)*r,d=.045,q=fh(x,y)-(fh(x+d,y)+fh(x-d,y)+fh(x,y+d)+fh(x,y-d))/4;return mul(FACE,clamp(.92+q*34,.50,1.38)*(1-.45*smooth(.86,1,v)))}});
    // brows, the lids closed in a smile, the line of the mouth, the wings of the nose
    const ink=(P,w,c=0x4b3823)=>{const n=P.length-1;Z.out(1,n,(u,v)=>{const i=Math.round(v*n),p=P[i],a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1,s=(u*2-1)*w*Math.pow(Math.sin(PI*(.10+.82*v)),.7);const x=p[0]-(b[1]-a[1])/l*s,y=p[1]+(b[0]-a[0])/l*s;return C(x,y,fh(x,y)+.0065)},BK,{...mt,c})},arc=(x0,x1,f,n=8)=>Array.from({length:n+1},(_,i)=>{const x=lerp(x0,x1,i/n);return[x,f(x)]});
    for(const q of[-1,1]){ink(arc(.062,.292,x=>.186-((x-.175)/.115)**2*.060).map(([x,y])=>[q*x,y]),.0125);ink(arc(.075,.292,x=>.066-((x-.180)/.11)**2*.040).map(([x,y])=>[q*x,y]),.0115);ink(arc(.095,.265,x=>.034-((x-.180)/.085)**2*.020,6).map(([x,y])=>[q*x,y]),.0050,0x6b5233);ink([[.030,-.074],[.052,-.082],[.080,-.074],[.098,-.050]].map(([x,y])=>[q*x,y]),.0075);ink([[.128,-.118],[.146,-.128],[.156,-.146]].map(([x,y])=>[q*x,y]),.0060)}
    ink(arc(-.142,.142,x=>-.163+1.85*x*x,12),.0095);ink(arc(-.075,.075,x=>-.212+1.6*x*x,6),.0060,0x6b5233);
    // two holes, a plaited rope from one to the other, its loops over the rim, the ends to his shoulders
    const ha=.522,ho=q=>[q*Math.sin(ha)*.862,Math.cos(ha)*.862],pl=(P,r,n,b=bone,k=9)=>h.lock(P,typeof r==='function'?r:()=>r,{c:(u,v)=>mul(TAN,.76+.30*Math.abs(Math.sin(v*k*PI+u*TAU))),mat:M.skin,uv:null,d:1,m:5,n,bone:b});
    for(const q of[-1,1]){const[hx,hy]=ho(q);Z.out(10,1,(u,v)=>{const a=u*TAU,r=.050*v;return C(hx+Math.cos(a)*r,hy+Math.sin(a)*r,.010)},BK,{close:true,c:0x2b3036,mat:M.cloth,bone});
      pl([C(hx,hy-.010,.0),C(hx*1.01,hy+.045,.078),C(hx*1.05,hy+.115,.102),C(hx*1.08,hy+.165,.030),C(hx*1.08,hy+.150,-.115)],t=>.0125,9)}
    {const A=[];for(let i=0;i<=8;i++){const a=lerp(-ha,ha,i/8);A.push(C(Math.sin(a)*.905,Math.cos(a)*.905,.072+.006*Math.cos(a*3)))}pl(A,.0085,16,bone,26)}
    for(const q of[-1,1])for(const g of[0,1]){const a=C(ho(q)[0]*1.06,ho(q)[1]+(g?.02:.15),-.08),x=q*.066*H,b=[x,h.top(x)+.012-g*.018,-.040*H-g*.012];pl([a,[lerp(a[0],b[0],.5),lerp(a[1],b[1],.5)-.006*(g+1),lerp(a[2],b[2],.5)],b],.0062,5,p=>[B.ch,bone,smooth(b[2],a[2],p[2])],7)}}
  // the clapper he works with, a block of old wood hollowed from one side
  h.held(1,K=>{K.box(0,.030,0,.030,.030,.030,0x6e4a2c,M.wood,{j:0});K.box(0,.055,0,.060,.165,.072,WOOD,M.skin,{j:0,tp:.95});K.box(-.0305,.075,0,.003,.120,.020,0x1c1512,0,{j:0});K.box(.0305,.075,0,.003,.120,.020,0x1c1512,0,{j:0});for(const y of[.056,.200])K.box(0,y,0,.066,.014,.078,DARK,M.skin,{j:0})});
  // ---- hair: combed up from all sides into a knot on the crown
  const kc=h.at(0,.0735,-.018),tie=[0,kc[1]-.014*U,kc[2]+.002*U];
  Z.hood(ln,{to:tie,c:mul(HAIR,.88),t0:.12,nu:64,nv:9,edge:.38,rough:.0018,sink:1,thin:mix(HAIR,sk,.45),off:(d,p)=>.0045+.0030*smooth(L.top[1]-.004*U,L.top[1]-.03*U,p[1])+.0070*bump(p[1],L.eye[1]+.026*U,.030*U)*smooth(.055*U,.03*U,p[2]-L.ear[2])+.003*smooth(0,-.03*U,p[2]-L.ear[2])});
  // the locks of the nape begin out on the round of the hair, so that it runs down into them without a step
  const hc=(h.sph([0,1,0]),h.sc),out=(a,y,e)=>{const Y=L.eye[1]+y*U;let t=0,r=.09*U;for(let i=0;i<8;i++){t=Math.asin(clamp((Y-hc[1])/r,-1,1));r=h.sph([Math.sin(a)*Math.cos(t),Math.sin(t),Math.cos(a)*Math.cos(t)])+e*U}return[Math.sin(a)*Math.cos(t)*r/U,y,(hc[2]+Math.cos(a)*Math.cos(t)*r-L.ear[2])/U]};
  for(const q of[-1,1]){const S=(P,w,k=0)=>{if(P[1][1]<-.015){const a=Math.atan2(P[1][0],P[1][2]+(L.ear[2]-hc[2])/U),g=.006*k;P=[out(a,.012+g,.0105),out(a,-.010+g,.0140),...P.slice(1)]}
    for(const v of [0,1])h.wisp(P.map(([x,y,z],i)=>{const t=i/(P.length-1),e=v?1:-1;return[q*(x*(1-.07*t*t)+e*w*.42),y+(v?.005:-.002)*t*t,z-.22*w*e+.004*t*t]}),w*(v?.48:.60),k!==v?HAIR2:HAIR,{n:P.length>4?7:5,m:3,d:.20})};
    // thin at the temple, some curling out over the ear, the rest down behind it to the cloth
    S([[.036,.034,.044],[.0425,.020,.040],[.0425,.002,.032],[.0410,-.018,.030]],.0048);S([[.034,.030,.038],[.0430,.012,.030],[.0440,-.010,.024],[.0425,-.026,.0235]],.0042,1);S([[.030,.040,.050],[.0395,.028,.0475],[.0425,.010,.0425],[.0450,-.004,.0430]],.0030,1);
    S([[.040,.030,.008],[.0500,.017,.006],[.0560,.001,.008],[.0610,-.006,.014]],.0044);S([[.040,.026,-.006],[.0510,.008,-.008],[.0545,-.012,-.007],[.0610,-.022,-.001]],.0050,1);S([[.042,.016,-.012],[.0490,-.006,-.016],[.0500,-.028,-.014],[.0560,-.040,-.008]],.0048);
    S([[.038,.012,-.012],[.0465,-.018,-.017],[.0440,-.046,-.013],[.0375,-.071,-.006]],.0070,1);S([[.036,-.006,-.020],[.0460,-.028,-.024],[.0450,-.050,-.019],[.0505,-.064,-.012]],.0072);S([[.032,-.012,-.028],[.0410,-.036,-.031],[.0370,-.060,-.026],[.0320,-.086,-.018]],.0085);
    S([[.028,-.020,-.034],[.0355,-.042,-.037],[.0330,-.060,-.032],[.0370,-.072,-.028]],.0080,1);S([[.022,-.026,-.040],[.0270,-.046,-.042],[.0215,-.068,-.036],[.0230,-.088,-.031]],.0088);S([[.014,-.030,-.042],[.0180,-.050,-.0445],[.0125,-.068,-.040],[.0090,-.080,-.037]],.0085,1);S([[.004,-.030,-.043],[.0070,-.050,-.046],[.0065,-.070,-.041],[.0110,-.090,-.037]],.0088)}
  // The strands follow the same curve as the cap. They sit up towards the crown and flatten at the temples.
  for(let i=0;i<66;i++){
    const j=hash2(i,3),k=hash2(i,5),c=mix(HAIR,HAIR2,k),u0=(i+.24*j)/66;
    h.grid(2,9,(u,v)=>{
      const t=.035+v*(.9+.055*j),w=.0092*(.35+.65*Math.sin(PI*v))*(.85+.30*k);
      return Z.crown(u0+(u*2-1)*w+.004*Math.sin(PI*t*2+k*3),t,U*(.0003+(u===.5?.0018:.0004)*Math.sin(PI*v)))
    },{flip:true,c:(u,v)=>mul(c,.94+.09*Math.sin(v*5+j*4)),mat:M.hair,uv:(u,v)=>[u0*.88+.09*u,v,1]})
  }
  // The few short ends that escape lie along the skin.
  for(let i=-7;i<=7;i++){
    const x=(i+.4*hash2(i,4))*.0043*U;let y=L.eye[1]+.04*U;
    for(let j=0;j<4;j++)y-=ln({r:[x,y,h.face(x,y)]});
    const d=(.001+.002*hash2(i,2))*U;
    h.stroke([0,.3,.65,1].map(t=>[x+.0016*t*U*Math.sign(i),y-d+.0065*U*t]),t=>.00058*U*(.16+.84*t),mix(HAIR,sk,.35),.0008,M.skin)
  }
  Z.knot(kc,.0255*U,HAIR,{sx:1.08,sy:.80});
  for(const[a,b,r,k]of[[.3,2.4,1.10,1],[2.7,4.4,1.12,0],[4.6,6.2,1.10,1]]){const Q=[];for(let i=0;i<=5;i++){const t=lerp(a,b,i/5),e=.6*Math.sin(i/5*PI)-.2;Q.push([kc[0]+Math.cos(t)*Math.cos(e)*.0275*U*r,kc[1]+Math.sin(e)*.022*U*r,kc[2]+Math.sin(t)*Math.cos(e)*.0255*U*r])}h.lock(Q,t=>.0050*U*Math.sin(PI*(.12+.76*t)),{c:k?HAIR2:HAIR,d:.5,up:(v,q)=>nz([q[0]-kc[0],q[1]-kc[1],q[2]-kc[2]]),n:7,m:4})}
  // ---- a cock's tail for the cock that no longer crows: long sickles, dark green, one of them the colour of morning
  {const o=[0,kc[1]+.014*U,kc[2]],fe=(P,w,cc,c2,tw=0)=>{const Q=P.map(([x,y])=>[o[0]+x*H*1.06,o[1]+y*H*1.16,o[2]-x*H*(.95+tw)]);h.lock(Q,t=>w*H*(.16+.84*Math.pow(Math.sin(Math.min(1,.06+t*.94)*PI),.55)*(1-.30*t)),{c:(u,v)=>mul(mix(cc,c2,smooth(.15,.9,v)),.82+.30*Math.abs(Math.sin(v*40+Math.abs(u-.5)*9))),mat:M.hair,uv:(u,v)=>[.1+.8*Math.abs(u*2-1),v*.4],d:.13,m:6,n:9,up:[.55,.25,.55]});h.lock(Q,t=>.0022*(1-.6*t),{c:0x8d8468,mat:M.skin,uv:null,d:1.6,m:3,n:6,up:[.55,.25,.55]})};
    fe([[-.001,-.01],[-.004,.02],[-.002,.048]],.0060,0x37453f,0x4a5a52);fe([[.001,-.01],[.012,.045],[.038,.086],[.072,.103]],.0105,0x2f403a,0x46584f,.1);fe([[.003,-.01],[.024,.048],[.075,.087],[.132,.082],[.171,.034]],.0120,0x2c3d39,0x4a6056,-.05);fe([[.004,-.01],[.040,.038],[.090,.046],[.126,.012]],.0095,0x33453f,0x4d6258,.12);fe([[.005,-.01],[.034,.024],[.068,.024],[.100,-.012]],.0100,0xb58c4c,0xcba262,-.1)}
};
// ---------- bearing. feet close, knees straight, the clapper before the belt
const I=G.IDLE,PO=o=>Object.assign({},G.POSE0,o);
Object.assign(I.stick,G.calm(I.stick,{fw:-.12,y:.030,p:{c:[.05,-.05,.02],hd:[-.04,.05,-.03],w:[-.06,-.29,.33],hr:[0,-.03,-.02]}}));f.idle=I.stick;
// both arms to the edge of the sky, where it ought to be getting light. the head goes back, the heels come up
const YAY=PO({w:[-.50,.47,.02],d:[-.42,.88,.16],lh:[.50,.47,.02],c:[.02,0,0],hd:[-.30,0,0],h:[0,.034,.02],hr:[-.03,0,0],fw:-.12,k:7});G.ROADP.pose.YAY=YAY;
const o=(G.folks||[]).find(q=>q.id==='sh'),HP=G.HELP;
if(o){const at0=o.at,tk0=o.tick,EV=12,LEN=3.4;let mem=null,key='';
  // the way he faces at his three everyday places: away from whoever comes, half turned. it is settled while they are far off, so he does not turn with them
  let bw=null,bp=0;const DAY=[1.05,1.95,-2.3],back=p=>{const P=G.P;if(!P||!DAY.includes(p[3]))return p[3];const d=hyp(P.x-p[0],P.z-p[2]);if(bw===null||bp!==p[3]||d>20){const a=Math.atan2(P.x-p[0],P.z-p[2])+PI,q=n=>Math.abs(angDiff(p[3],a+n));bp=p[3];bw=a+(q(.5)<q(-.5)?.5:-.5);bw=Math.round(bw*50)/50}return bw};
  // he looks where the light should come from, so whoever walks up to him sees the sun on his back first
  o.at=()=>{const p=at0();if(!p)return p;const sh=HP&&HP.who==='sh',k=p.join()+(sh?'h'+HP.t.toFixed(2):back(p));if(k===key)return mem;key=k;mem=p.slice();if(sh)mem[3]=p[3]+PI*(1-smooth(1.25,1.95,HP.t));else mem[3]=back(p);return mem};
  o.tick=(a,M,dt)=>{tk0(a,M,dt);if(HP&&HP.who==='sh'||a.say||a.ip){a.yy=a.ip&&!a.yt?Math.min(a.yy||0,EV-2):a.yy;a.yt=0;return}
    a.yy=(a.yy??EV-3)+dt;if(a.yy>EV&&!a.yt&&(a.kt??9)>1.2)a.yt=LEN;if(a.yt>0){a.yt-=dt;a.kt+=dt/* the hour waits */;a.ip=YAY;if(a.yt<=0){a.yt=0;a.yy=0}}}}
// up the last stair with his back to us and his arms in the air, the sun on his back; then he turns round and strikes it
if(HP&&HP.shTick){const t0=HP.shTick;HP.shTick=(a,dt)=>{if(HP.t<1.30)HP.gn=0/* no stroke yet */;t0(a,dt);if(HP.t<1.30){a.ip=YAY;a.rig.gT=0}}}
}
