// 石犁, who carries the bells. Armour cut on the body of body.js after design/cast/cy-shi
'use strict';
{
const{B,M,W,PAL,F}=G.parts,{horn,e:E,zs,nz}=G.sculpt,H=1.95,PI2=PI/2,OLD=()=>[1,0,1];
Object.assign(PAL.shi,{coat:0x625145,in:0x5e5044,cape:0x745d48,cape2:0x5b4937,trim:0xa58350,plate:0x7c7a76});
const LEA=0x675642,LEA2=0x5e4c3c,CORD=0x674d38,KNOT=0x7a5b41,VERD=0x77866f,VERD2=0x8d8060,BRASS=0xb0803c,HORN=0x4c3e36,HAIR=0x37312f;
const col=hex,mul0=(c,k)=>hex(c).map(x=>x*k),bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),dim3=(c,k)=>c.map(x=>x*k);
// ---------- a cloak with pleats and a sewn hem: the hanging net stays coarse, what is drawn is finer
if(!G.PleatCape){const WA=new THREE.Vector3(),WB=new THREE.Vector3(),WC=new THREE.Vector3();const C0=G.Cape;G.PleatCape=C0;G.Cape=class extends C0{
  constructor(r,o={}){super(r,o);if(!o.pleat)return;const{C,R}=this,T=THREE,q=o.sub||3,tw=o.tw??.020,cu=[],rv=[],dv=tw/(this.h/(R-1));
    for(let i=0;i<=(C-1)*q;i++)cu.push([i/q,0]);
    {const n=R-1;for(let j=0;j<=n;j++)rv.push([j,0]);rv.push([n-dv-1e-4,0],[n-dv,0]);rv.sort((a,b)=>a[0]-b[0]);for(const x of rv)x[1]=x[0]>=n-dv?1:0}
    const N=this.N=cu.length,K=this.K=rv.length,n=N*K;this.cu=cu;this.rv=rv;this.pl=o.pleat;this.wr=o.wrap||0;this.np=o.np||9;this.wd=o.hem||this.w*this.fl;this.zd=o.zd??-.25;
    const g=new T.BufferGeometry();this.rp=new T.BufferAttribute(new Float32Array(n*3),3);this.rp.setUsage(T.DynamicDrawUsage);this.rn=new T.BufferAttribute(new Float32Array(n*4),4);g.setAttribute('position',this.rp);g.setAttribute('aN',this.rn);
    const cl=new Uint8Array(n*4),l=new Uint8Array(n*4),tt=new Float32Array(n*3),A=col(o.c),B2=col(o.c2??o.c),tr=o.trim!=null&&(o.c===PAL.shi.cape)?col(o.trim).map(x=>Math.min(1,x*.98)):A.map((x,i)=>Math.min(1,(x+B2[i])*.85));
    for(let j=0;j<K;j++)for(let i=0;i<N;i++){const k=j*N+i,t=rv[j][0]/(R-1),u=cu[i][0]/(C-1),w=cu[i][1]||rv[j][1];for(let m=0;m<3;m++)cl[k*4+m]=clamp(w?tr[m]:lerp(A[m],B2[m],t)*(1-.34*smooth(.1,-.8,this.wave(u))*smooth(.05,.4,t)))*255;cl[k*4+3]=M.cloth*16+4;tt.set([u*Math.max(.25,this.w*1.6)+this.top[0]*3+7*this.w,t,0],k*3)}
    g.setAttribute('aT',new T.BufferAttribute(tt,3));g.setAttribute('aC',new T.BufferAttribute(cl,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));const ix=[];for(let j=0;j<K-1;j++)for(let i=0;i<N-1;i++){const a=j*N+i;ix.push(a,a+N,a+1,a+1,a+N,a+N+1)}g.setIndex(ix);this.mesh.geometry=g}
  // folds pinched on one side and round on the other
  wave(u){const q=u*TAU*this.np+Math.sin(u*9+1)*.8;return Math.sin(q+Math.sin(q)*.45)*.8+Math.sin(q*.5+1.3)*.2}
  // where the cape hangs while he stands: from the shoulders by the chest, further down by the hips
  want(i,j,O){const r=this.r,d=r.d,t=this.top,v=j/(this.R-1),u=i/(this.C-1)-.5,c1=d.hip+d.wst,X=u*lerp(this.w,this.wd,Math.pow(v,.8)),Z=lerp(t[2],this.zd,smooth(0,.35,v))+u*u*this.arc*(1-v*.55),Y=c1+t[1]-Math.abs(u)*.07-v*this.h*.985,k=smooth(0,.5,v);
    WA.set(X,Y-c1,Z).applyQuaternion(r.q[1]).add(r.pos[1]);WB.set(0,0,1).applyQuaternion(r.q[0]);const a=Math.atan2(WB.x,WB.z),c=Math.cos(a),s=Math.sin(a),q=r.pos[0];WB.set(q.x+X*c+Z*s,Y*clamp(q.y/(d.hip-.03),.45,1.1),q.z-X*s+Z*c);WA.lerp(WB,k);
    const cy=Math.cos(r.yaw),sy=Math.sin(r.yaw),S=r.s;O.set((WA.x*cy+WA.z*sy)*S+r.wx,WA.y*S+r.wy,(-WA.x*sy+WA.z*cy)*S+r.wz)}
  // the shared cloth brakes for as long as any speed is left over and then sinks like a feather: the last bit of speed is
  // dropped here, and the cloth is drawn towards the way it hangs, harder near the shoulders, so a blow does not throw it over his helmet
  hold(dt,fresh){const{C,R,p,o,r}=this,sp=Math.min(1,hyp(this.vx||0,this.vz||0)/5),up=WA.set(0,1,0).applyQuaternion(r.q[1]).y,K=(r.ride?0:1)*smooth(.35,.85,up)*(1-.86*sp);
    for(let j=1;j<R;j++){const v=j/(R-1),k=fresh?1:1-Math.exp(-dt*lerp(22,6,v)*K);for(let i=0;i<C;i++){const a=(j*C+i)*3;this.want(i,j,WC);const w=[WC.x,WC.y,WC.z],kk=Math.max(k,(1-Math.exp(-dt*18))*smooth(.15,.5,(p[a+1]-w[1])/r.s)*smooth(.3,.7,up));for(let n=0;n<3;n++){const e=(w[n]-p[a+n])*kk;p[a+n]+=e;o[a+n]=fresh?p[a+n]:o[a+n]+e}}}
    // On a shoulder cape use the chest direction through the whole swing. Hood tails keep their two original samples.
    if(!r.ride){const S=r.s,shoulder=this.b===1;
      if(shoulder){r.world(1,0,0,1,WA);r.world(1,0,0,0,WB);WA.sub(WB).setY(0).normalize()}
      const sx=shoulder?WA.x:Math.sin(r.yaw),cx=shoulder?WA.z:Math.cos(r.yaw),end=C*3*Math.min(7,R);
      for(const b of[4,7]){r.world(b-1,0,0,0,WA);r.world(b,0,0,0,WB);
        for(let n=0;n<(shoulder?4:2);n++){if(n===3)r.world(b+1,0,0,0,WC);else WC.copy(WA).lerp(WB,shoulder?n*.5:1-n*.45);
          const D=(shoulder?n===3?.125:n===0?.184:.207:n?.160:.172)*S,M=(shoulder?n===3?.165:.242:.235)*S;
          for(let a=C*3;a<end;a+=3){const dx=p[a]-WC.x,dz=p[a+2]-WC.z,x=dx*cx-dz*sx,y=(p[a+1]-WC.y)*(shoulder?.82:.7),q=1-(x*x+y*y)/(M*M);if(q<=0)continue;
            const z=dx*sx+dz*cx,g=z+D*Math.sqrt(q);
            if(g>0&&(shoulder?z<.23*S:g<.45*S)){const e=g*(shoulder?.95:.9);p[a]-=sx*e;p[a+2]-=cx*e;o[a]-=sx*e;o[a+2]-=cx*e}}}}}
    if(!r.ride&&G.cloth)G.cloth.keepOut(this,this.off+.026)}
  step(dt){const fresh=!this.init;if(this.rp&&hyp(this.vx||0,this.vz||0)<.3)this.vx=this.vz=0;super.step(dt);if(!this.rp)return;this.hold(dt,fresh);const{C,R,N,K,cu,rv,p}=this,fx=Math.sin(this.r.yaw),fz=Math.cos(this.r.yaw),P=this.rp.array,A=this.rn.array,na=this.na.array,s=this.r.s;
    for(let j=0;j<K;j++){const v=rv[j][0],j0=Math.min(R-2,v|0),f=v-j0,am=this.pl*s*(.25+.75*smooth(0,.9,v/(R-1)));for(let i=0;i<N;i++){const u=cu[i][0],i0=Math.min(C-2,u|0),e=u-i0,a=j0*C+i0,w0=(1-e)*(1-f),w1=e*(1-f),w2=(1-e)*f,w3=e*f,k=(j*N+i)*3,W=-(this.wave(u/(C-1))+.8)*am,x=Math.abs(u/(C-1)*2-1),g=this.wr*s*x*x*(.35+.65*Math.min(1,v/(R-1)*1.6));for(let m=0;m<3;m++)P[k+m]=p[a*3+m]*w0+p[a*3+3+m]*w1+p[(a+C)*3+m]*w2+p[(a+C)*3+3+m]*w3+(na[a*4+m]*w0+na[a*4+4+m]*w1+na[(a+C)*4+m]*w2+na[(a+C)*4+4+m]*w3)*W;P[k]+=fx*g;P[k+2]+=fz*g}}
    for(let j=0;j<K;j++)for(let i=0;i<N;i++){const a=(j*N+Math.min(N-1,i+2))*3,b=(j*N+Math.max(0,i-2))*3,c=(Math.min(K-1,j+2)*N+i)*3,d=(Math.max(0,j-2)*N+i)*3,ux=P[a]-P[b],uy=P[a+1]-P[b+1],uz=P[a+2]-P[b+2],vx=P[c]-P[d],vy=P[c+1]-P[d+1],vz=P[c+2]-P[d+2],nx=vy*uz-vz*uy,ny=vz*ux-vx*uz,nz=vx*uy-vy*ux,l=hyp(nx,ny,nz)||1,k=(j*N+i)*4;A[k]=nx/l;A[k+1]=ny/l;A[k+2]=nz/l;A[k+3]=.55+.45*smooth(-.9,.2,this.wave(cu[i][0]/(C-1)))}
    this.rp.needsUpdate=this.rn.needsUpdate=true}}}
// takes the polish off metal drawn with the kit
const dull=(b,n0,k)=>{for(let i=n0;i<b.n;i++)if((b.c[i*4+3]>>4)===M.metal)b.l[i*4]=k};
// ---------- the surface cloth and plates hang on: the widest reach of the body above each height, then wider towards the hem. gives a point for (angle, height, distance off it)
const hang=(h,o)=>{const{y0,y1,fx,fz,fb,amp=.012,folds=9,ph=0,fp=1}=o,mem=new Map(),cz0=h.prof('legs',y0).cz,cz1=h.prof('legs',y0-.1).cz,N=20;
  const hull=(k)=>{let r=mem.get(k);if(!r){r=[];let m=0;const a=k/80*TAU;for(let j=0;j<=N;j++){m=Math.max(m*.999,h.R('legs',Math.max(lerp(y0,y1,j/N),.30*H),a));r.push(m)}mem.set(k,r)}return r};
  return(a,y,e=0)=>{const t=clamp((y0-y)/(y0-y1)),q=((a/TAU%1)+1)%1*80,k=Math.floor(q),f=q-k,A=hull(k%80),C=hull((k+1)%80),u=t*N,i=Math.min(N-1,Math.floor(u)),g=u-i,r0=lerp(lerp(A[i],A[i+1],g),lerp(C[i],C[i+1],g),f),sx=Math.cos(a),sz=Math.sin(a),fl=Math.pow(t,fp),w=a*folds+ph;
    const r=r0+e+fl*(fx*sx*sx+(sz>0?fz:fb)*sz*sz)+amp*Math.pow(t,.8)*(Math.sin(w+Math.sin(w)*.5)*.75+Math.sin(w*.53+1.7)*.35);return[sx*r,y,lerp(cz0,cz1,smooth(0,.3,t))*(1-fl*.4)+sz*r]}};
// a row of small iron plates, each tucked under the next, the lower edge notched and turned in
const plates=(h,S,a0,a1,n,y0,y1,o)=>{const U=[],c=col(o.c),lf=o.lift??.009,w=PI2*.0;for(let i=0;i<n;i++)for(const f of[0,.09,.96])U.push([lerp(a0,a1,(i+f)/n),f===0?0:1,.86+.22*hash2(i*3+n,Math.round(y0*97)),f===0?.42:f<.5?1.06:.94]);U.push([a1,1,1,.8]);
  h.grid(U.length-1,2,(u,v,i,j)=>{const q=U[i],nt=q[1]?0:.007;return S(q[0],[y0,y1+nt,y1+.006][j],(o.e||0)+[0,lf,lf-.009][j]+(q[1]?.0038:0)*(j?1:.5))},{flip:true,c:(u,v)=>{const q=U[Math.round(u*(U.length-1))];return c.map(x=>x*q[2]*q[3]*(v<.1?.62:v>.9?.4:1.04))},mat:M.metal,uv:OLD,ao:(u,v)=>v<.1?.6:v>.9?.4:1,bone:o.bone})};
// the lacing over the seam of two rows, with a knot at every second plate
const lace=(h,S,a0,a1,n,y,e,bone,o={})=>{const P=[],g=Math.max(4,n>>1);for(let i=0;i<=g;i++)P.push(S(lerp(a0,a1,i/g),y+(i%2?.0012:-.0012),e));h.lock(P,()=>.0056,{c:CORD,mat:M.skin,uv:null,d:.9,m:3,n:g,bone});if(o.k===0)return;
  for(let i=0;i<n;i+=3){const a=lerp(a0,a1,(i+1)/n),p=S(a,y,e+.0015);if(Math.sin(a)<-.35)continue;h.lock([[p[0],p[1]+.0125,p[2]],p,[p[0],p[1]-.0125,p[2]]],t=>.0030+.0052*Math.sin(t*PI),{c:KNOT,mat:M.skin,uv:null,d:.75,m:4,n:2,up:[Math.cos(a),0,Math.sin(a)],bone:typeof bone==='function'?bone(p):bone})}};
// beading along a path
const bead=(h,P,w,c,bone,o={})=>h.lock(P,()=>w,{c,mat:M.metal,uv:()=>[.7,0,1],d:.8,m:4,n:P.length-1,bone,...o});
// the hammer keeps its shape; its iron loses the polish and most of the blue
{const w0=W.clapper;W.clapper=(s,g)=>{const b=s.k.single,n=b.n,r=w0(s,g);dull(b,n,150);for(let i=n;i<b.n;i++)if((b.c[i*4+3]>>4)===M.metal&&b.c[i*4+2]>b.c[i*4]){const m=(b.c[i*4]+b.c[i*4+1]+b.c[i*4+2])/3*1.15;b.c[i*4]=m*1.03;b.c[i*4+1]=m;b.c[i*4+2]=m*.94}return r}}
F.shi.dim=G.bodyDim('shi',H,{swingElbow:[-2.2,.74,-.88]});
F.shi.cape=[{w:.54,h:1.095,cols:9,rows:10,flare:1.6,top:[0,.350,-.140],arc:.31,rag:0,hang:1,bz:[.135,.06],off:.032,pleat:.022,np:9,wrap:.115,hem:.80,zd:-.25,trim:PAL.shi.trim}];
F.shi.mk=function(s,p){const h=G.hum(s),P=h.o,c=P.c,L=h.L,sy=c[3][1],ey=c[4][1],hy=c[5][1],f=G.FACES.shi.s,sk=(f[0]<<16)+(f[1]<<8)+f[2],bell=!p.hd,own=p.bd!==0,/* the plain travelling coat leaves his plates at home */cc=col(p.coat),ci=col(p.in),pl=p.plate,TR=p.trim,Y=s.d.hip+s.d.wst;
  // ---- skin. what the bell hides is left out
  const ln=h.hairline({peak:.002,up:.004});
  const sun=y=>1-.42*smooth(.824,.862,y/H),nkc=[.84,.94,1.0],nk0=col(sk),nkC=(v,Y0,Z)=>{const y=Y0/H,x=Math.abs(v.x)/H,t=clamp((y-.805)/.065),xl=lerp(.006,.034,t),d=x-xl,jaw=1-.30*smooth(L.menton+.004*H,L.menton-.006*H,Y0-.35*(L.chin[2]-Z))*smooth(.852,.868,y);return nk0.map((q,i)=>q*nkc[i]*sun(Y0)*jaw*(1.02+.16*bump(d,0,.0045)-.34*bump(d,-.0085,.006)-.34*bump(d,.011,.008)+.10*bump(x,0,.005)*bump(t,.62,.22)-.16*bump(x,0,.006)*bump(t,.05,.2)))};
  if(bell){const b0=s.k.single,n0=b0.n;h.head(sk,{face:'shi',lips:0,keep:v=>Math.min(L.eye[1]+.032*H-v.r[1],Math.max(Math.min(v.r[2]-L.ear[2]-.016,L.skull*.97-Math.abs(v.r[0])),v.r[1]-L.eye[1]+.034*H),v.r[1]-L.eye[1]+.040*H)});
    // nearer to the slit, or half of it is a black hole when seen at an angle
    for(let i=n0;i<b0.n;i++)b0.p[i*3+2]+=.010*H;
    // chin and jaw: plain skin in the shadow of the rim, or the painted beard would hang below it
    h.cut('head',{keep:v=>L.eye[1]-.038*H-v.r[1],c:v=>nkC(v,v.r[1],v.r[2]),mat:M.skin,ao:v=>.5+.4*v.ao})}
  else h.head(sk,{face:'shi',neck:.80*H,tint:h.shade(ln)});
  // the neck: shadow under the bell, the two cords that run down to the breastbone, the hollow between them
  if(bell)h.cut('rest',{keep:v=>v.arm>.35||v.z<-.02?-1:Math.min(v.y-.770*H,.874*H-v.y),sub:1,where:v=>v.z>.03&&Math.abs(v.x)<.04*H&&v.y<.855*H,mat:M.skin,ao:v=>.45+.55*v.ao,c:v=>nkC(v,v.y,v.z)});
  h.hands(sk,{L:'g',R:'g',keep:v=>hy-.100+.10*Math.max(0,v.z-c[5][2]-.03)-v.y});
  // ---- gloves without fingers
  h.cut('hand',{pose:'g',keep:v=>v.y-(hy-.112+.10*Math.max(0,v.z-c[5][2]-.03)),off:.0042,c:LEA2,mat:M.skin,ao:v=>.4+.6*v.ao});
  for(const q of[3,6]){h.wrap(q,[[hy+.030,.006],[hy+.026,.011],[hy+.006,.012],[hy+.002,.007]],{seg:14,c:LEA,mat:M.skin});h.wrap(q,[[hy-.012,.008],[hy-.016,.0105],[hy-.026,.0105],[hy-.030,.007]],{seg:14,c:LEA,mat:M.skin})}
  // ---- legs: full trousers gathered over the boots
  const kb=.212*H;h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-kb,.40*H-v.y),c:v=>ci.map(x=>x*(1-.40*bump(v.y,kb,.02))*(1-.12*Math.max(0,Math.sin(v.a*6+v.y*20)))),off:v=>{const y=v.y,o=.72+.28*Math.cos(v.a);return .010+.052*o*bump(y,kb+.055,.052)+.014*o*bump(y,kb+.13,.08)+.006*Math.sin(v.a*6+Math.sin(y*40)*1.4)*bump(y,kb+.06,.07)}});
  // boots: a soft shaft in wrinkles, a full toe, a thick welted sole
  const toe=v=>smooth(c[11][2]+.09,c[11][2]+.20,v.z);h.cut('shell',{keep:v=>v.arm>.4?-1:kb+.012-v.y,sub:1,where:v=>v.y<.14*H&&v.y>.042*H,c:v=>col(LEA).map(x=>x*(1-.45*bump(v.z,c[11][2]+.112,.007)*smooth(.055*H,.040*H,v.y)-.24*smooth(.3,1,Math.sin(v.y*88+Math.sin(v.a*2)*1.6))*bump(v.y,.085*H,.055))),off:v=>{const y=v.y;if(v.ny<-.6&&y<.02)return .002;return .013+.0105*Math.sin(y*88+Math.sin(v.a*2)*1.6)*bump(y,.080*H,.050)+.005*bump(y,.060*H,.012)+.004*smooth(c[11][2]+.106,c[11][2]+.118,v.z)+.012*toe(v)*smooth(0,.03,y)+.003*Math.sin(v.a*5+y*30)*smooth(.05*H,.12*H,y)},mat:M.skin});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.022-v.y,.35-v.ny),c:0x6b5a47,off:v=>v.ny<-.6?.004:.0195+.006*toe(v),mat:M.skin});
  for(const q of[9,12]){const o=q===9?1:-1,A=o>0?[PI2-1.12,PI2+.98]:[PI2-.98,PI2+1.12],y0=.2165*H,y1=.094*H,rows=[[y0,.020],[lerp(y0,y1,.12),.024],[lerp(y0,y1,.45),.021],[lerp(y0,y1,.8),.018],[y1,.021]],yt=a=>{const u=Math.abs((a-(A[0]+A[1])/2)/(A[1]-A[0])*2);return -.034*smooth(.55,1,u)},yb=a=>{const u=Math.abs((a-(A[0]+A[1])/2)/(A[1]-A[0])*2);return .010*smooth(.5,1,u)},rg=v=>lerp(1,.84,v),at=(a,v,e)=>{const m=(A[0]+A[1])/2,b=m+(a-m)*rg(v),y=lerp(y0,y1,v)+(v<.5?yt(a)*(1-v*2):yb(a)*(v*2-1));return h.P(q,y,b,(e||0)+lerp(.022,.019,v)+.007*Math.max(0,1-Math.abs(b-PI2)*1.6))};
    // greaves with a brass edge, a strap above and below
    h.grid(12,5,(u,v)=>at(lerp(A[0],A[1],u),v,0),{flip:true,c:(u,v)=>col(pl).map(x=>x*(1-.18*bump(v,0,.1))),mat:M.metal,uv:OLD,th:.006,ao:.95,bone:h.wt(q,{})});
    const R=[];for(let i=0;i<=12;i++)R.push(at(lerp(A[0],A[1],i/12),0,.001));for(let i=1;i<=6;i++)R.push(at(A[1],i/6,.001));for(let i=11;i>=0;i--)R.push(at(lerp(A[0],A[1],i/12),1,.001));for(let i=5;i>=0;i--)R.push(at(A[0],i/6,.001));bead(h,R,.0072,TR,h.wt(q,{}));
    for(const y of[.200*H,.104*H])h.strap(q,[[A[1]-.1,y],[PI+.4,y+.002],[PI*1.5,y],[TAU-.4,y+.002],[A[0]+.1+TAU,y]],.0095,{e:.021,c:LEA2,mat:M.skin,th:.005,m:1,n:14})}
  // ---- the coat under everything: shoulders and sleeves, wide above the elbow and gathered into the bracers
  const sleeve=col(0x45352b),crease=(q,a)=>Math.sin(q*34+1.6*Math.sin(a+.55+q*2)+.5*Math.sin(q*9-a))*smooth(.14,.40,q)*smooth(1.36,1.21,q);
  h.cut('shell',{keep:v=>v.arm>.5?Math.min(1.36-v.s,1):Math.min(v.y-.695*H,.835*H-v.y,Math.abs(v.x)-.070*H),sub:1,where:v=>v.arm>.4&&v.s>.32,
    c:v=>v.arm>.5?dim3(sleeve,(1+.25*crease(v.s,v.a))*(1-.30*smooth(1.2,1.36,v.s))):dim3(cc,.8),
    off:v=>{if(v.arm<.5)return .010;const q=v.s,a=v.a;return .012+.026*smooth(.1,.6,q)*smooth(1.42,1.2,q)+.027*bump(q,1.12,.17)+.011*crease(q,a)+.004*Math.sin(a*5+q*4)}});
  // ---- armour of the trunk
  const Ch=(a,y,e=0)=>{const r=Math.max(h.R(1,y,a),h.R(1,y+.035,a)*.5+h.R(1,y-.035,a)*.5)+.016+.022*bump(y,.622*H,.045*H)+e,q=h.prof(1,y);return[q.cx+Math.cos(a)*r,y,q.cz+Math.sin(a)*r]},wC=h.wt(1,{});
  const PR=(y0,y1,hw,n)=>{if(hw>=PI){plates(h,Ch,-PI2,PI*1.5,n,y0*H,y1*H,{c:pl,bone:wC});lace(h,Ch,-PI2,PI*1.5,n,y1*H+.014,.015,wC)}else for(const m of y0>.78?[PI2]:[PI2,-PI2]){plates(h,Ch,m-hw,m+hw,n,y0*H,y1*H,{c:pl,bone:wC});lace(h,Ch,m-hw,m+hw,n,y1*H+.014,.015,wC)}};
  if(own){PR(.636,.602,PI,24);PR(.670,.631,PI,24);PR(.706,.664,PI,24);PR(.744,.700,1.16,10);PR(.784,.738,1.02,9);
  for(const m of[PI2,-PI2])for(const q of[-1,1])bead(h,[.790,.765,.740,.715,.698].map((y,i)=>Ch(m+q*lerp(1.02,1.17,i/4),y*H,.014)),.0068,TR,wC)}
  else{const fd=v=>Math.sin(v.a*8+v.y*13+Math.sin(v.y*17)*1.2);h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-.598*H,.83*H-v.y),sub:1,where:v=>v.z>0&&v.y<.76*H,c:v=>cc.map(x=>x*(1-.22*smooth(.2,1,fd(v)))),off:v=>.014+.020*bump(v.y,.640*H,.022*H)+.005*fd(v)*smooth(.78*H,.68*H,v.y)});
    for(const[Q,e]of[[[[.62,.800],[1.10,.765],[PI2,.720],[PI2+.45,.676],[PI2+.80,.628]],.026],[[[PI-.62,.800],[PI-1.10,.765],[PI2-.02,.722]],.021]])h.strap(1,Q.map(([a,y])=>[a,y*H,0]),.021,{e,c:cc.map(x=>x*.78),th:.005,n:Q.length*4,bone:wC})}
  // ---- skirts: the coat in four panels, plates over it, all on one surface
  const yw=.605*H,yh=.283*H,S=hang(h,{y0:yw,y1:yh,fx:.040,fz:.046,fb:.070,amp:.009,folds:9,ph:.6}),gap=y=>lerp(.03,-.05,smooth(yw,yh,y)),mir=q=>q>0?(a,y,e)=>S(a,y,e):(a,y,e)=>{const r=S(PI-a,y,e);return[-r[0],r[1],r[2]]};
  for(const q of[1,-1]){const w=h.wt('legs',{leg:q,lw:.90}),SS=(a,y,e)=>S(q>0?a:PI-a,y,e),fl=q>0;
    const panel=(A0,A1,e,yh2,o)=>{h.grid(o.n,7,(u,v)=>{const y=lerp(yw,yh2,v),a=lerp(A0(y),A1(y),u);const r=SS(a,y,e);if(!o.nb&&Math.sin(a)<.2&&!(Math.round(u*o.n)%3))h.bk.push([SS(a,y,e+.045),w(r)]);return r},{flip:fl,c:(u,v)=>cc.map(x=>x*(1-.10*v)),cb:0x3a2f2a,th:.005,ao:(u,v)=>.6+.4*smooth(0,.6,v),bone:w});
      const R=[];if(o.f)for(let i=0;i<8;i++){const y=lerp(yw-.03,yh2,i/8);R.push(SS(A1(y),y,e+.002))}for(let i=o.n;i>=0;i--)R.push(SS(lerp(A0(yh2),A1(yh2),i/o.n),yh2+.003,e+.002));if(o.b)for(let i=7;i>=0;i--){const y=lerp(yw-.03,yh2,i/8);R.push(SS(A0(y),y,e+.002))}bead(h,R,.0070,TR,w,{d:.7})};
    panel(()=>-PI2+.03,()=>.06,.004,yh+.012,{n:10});panel(()=>-.13,y=>PI2-gap(y),.013,yh,{n:12,f:1,b:1});
    const T0=[.606,.566,.530,.494,.458,.4215,.381,.341];for(let i=0;i<7;i++){const y0=(T0[i]+.004)*H,y1=T0[i+1]*H,g=gap(y1)+.055,k=lerp(7,8.5,i/6)|0,o2=.017;
      // the row under the belt lies on top, so the lowest is laid first
      const run=(a0,a1,n)=>{if(!own)return;const X=fl?S:(a,y,e)=>S(a,y,e),b0=fl?a0:PI-a1,b1=fl?a1:PI-a0;plates(h,X,b0,b1,n,y0,y1,{c:pl,bone:w,e:o2});if(i<6)lace(h,X,b0,b1,n,y1+.014,o2+.015,w)};
      run(-.02,PI2-g,k);if(i<6)run(-PI2+.07,-.20,k-1)}}
  // ---- belt: leather, brass-edged, a buckle set with green stone, a clasp on each side
  const by=.6085*H,Bl=(a,y,e)=>Ch(a,y,e);h.grid(40,5,(u,v,i,j)=>Bl(-PI2+u*TAU,by+[.017,.021,.019,-.019,-.021,-.017][j],[.012,.022,.026,.026,.022,.012][j]),{close:true,flip:true,c:(u,v)=>col(LEA2).map(x=>x*(v<.1||v>.9?.6:v<.3||v>.7?.8:1)),mat:M.skin,bone:wC});
  for(let i=0;i<=10;i++)for(const d of[-.02,.02]){const q=Bl(-.1-i/10*(PI-.2),by+d,.058);h.bk.push([q,wC(q)])}
  {const b=Bl(PI2,by,.028),w0=wC(b);s.p(w0[0],K=>{},w0[1],()=>w0[2]);/* an oval plaque set with green stone */const ov=(pr,c0,m)=>h.grid(14,pr.length-1,(u,v,i,j)=>{const t=u*TAU,[r,g]=pr[j],x=Math.cos(t),y=Math.sin(t);return[b[0]+Math.sign(x)*Math.pow(Math.abs(x),.75)*r*.037,by+Math.sign(y)*Math.pow(Math.abs(y),.75)*r*.029,b[2]+g]},{close:true,flip:false,c:c0,mat:m,uv:m===M.metal?OLD:null,bone:w0});ov([[1,-.012],[1,.004],[.90,.0085],[.70,.0085],[.66,.004]],(u,v)=>mul0(TR,v<.1?.5:v>.9?.6:1),M.metal);ov([[.69,.004],[.60,.0085],[.30,.0115],[.001,.0125]],(u,v)=>mul0(0x55705f,.85+.4*v),M.skin);
    for(const m of[.02,PI-.02])for(const d of[-.10,.10])bead(h,[Bl(m+d,by+.027,.030),Bl(m+d,by,.030),Bl(m+d,by-.027,.030)],.0062,TR,wC)}
  // ---- six small bells on twisted cords
  for(const q of[1,-1])for(const[a,y1]of[[.30,.553],[.66,.551],[1.06,.554]]){const A=PI2-q*a,w=h.wt('legs',{leg:q,lw:.7}),e=[.032,.040,.044,.046],T0=[Bl(A,by+.030,.030),Bl(A,by-.004,.034),S(A,.587*H,.046),S(A,.570*H,.044),S(A,y1*H+.012,.042)],b=T0[4],k=w(b);for(const g of[0,1])h.lock(T0.map((p,i)=>[p[0]+(g?1:-1)*.0022*(i%2?1:-1),p[1],p[2]]),t=>.0052+.0012*Math.sin(t*40+g*PI),{c:g?KNOT:CORD,mat:M.skin,uv:null,d:.9,m:4,n:12,bone:w});
    s.p(k[0],K=>{const y=y1*H;K.lathe(b[0],y-.062,b[2],[[.0215,.004],[.0260,0],[.0262,.006],[.0205,.018],[.0175,.036],[.0150,.047],[.0060,.054],[.0052,.062],[.0001,.064]],9,BRASS,M.metal,{cap:false,j:0});K.lathe(b[0],y-.070,b[2],[[.0001,0],[.0062,.004],[.0062,.012]],5,0x6b5030,M.metal,{cap:false,j:0});h.lock},k[1],()=>k[2]);const R=[];for(let i=0;i<=6;i++){const t=i/6*TAU;R.push([b[0]+Math.cos(t)*.0085,y1*H+.0055+Math.sin(t)*.0085,b[2]])}h.lock(R,()=>.0026,{c:BRASS,mat:M.metal,uv:OLD,d:1,m:4,n:6,up:[0,0,1],bone:k})}
  // ---- bracers: iron outside, leather laced underneath
  for(const q of[3,6]){const o=q===3?1:-1,m=q===3?0:PI,y0=.594*H,y1=.511*H;h.wrap(q,[[y0+.018,.010],[y0+.006,.017],[lerp(y0,y1,.5),.011],[y1-.004,.010],[y1-.012,.004]],{seg:14,fine:2,c:(u,v)=>col(LEA).map(x=>x*(.8+.35*((v*6)%1))),mat:M.skin});
    const hw=1.92,at=(u,v,e=0)=>{const x=u*2-1,a=m+x*hw,cut=.022*smooth(.75,1,Math.abs(x));return h.P(q,lerp(y0,y1,v)+(v<.5?1-v*2:0)*(-cut+.010*(1-Math.abs(x)))+(v>.5?v*2-1:0)*cut*.5,a,e+lerp(.026,.0175,v)+.003*Math.cos(x*PI2))};
    h.grid(14,5,(u,v)=>at(u,v),{flip:true,c:(u,v)=>col(pl).map(x=>x*(1-.2*bump(v,.05,.1))),mat:M.metal,uv:OLD,th:.006,bone:h.wt(q,{})});const R=[];for(let i=0;i<=14;i++)R.push(at(i/14,0,.001));for(let i=1;i<=5;i++)R.push(at(1,i/5,.001));for(let i=13;i>=0;i--)R.push(at(i/14,1,.001));for(let i=4;i>=0;i--)R.push(at(0,i/5,.001));bead(h,R,.0072,TR,h.wt(q,{}));
    for(const t of[.22,.5,.78]){const y=lerp(y0,y1,t);h.strap(q,[[m+hw-.05,y],[m+PI,y+.003],[m+TAU-hw+.05,y]],.0045,{e:.016,c:KNOT,mat:M.skin,th:.004,m:1,n:6})}}
  // ---- three plates down each shoulder: the first over the point of it, the others round the arm
  if(own)for(const q of[1,-1]){const A=B[q>0?'uL':'uR'],cx=c[3][0],cz=c[3][2],cp=mul0(pl,.81);
    const lay=(at,hw,k,nv)=>{const n=12;h.grid(n,nv,(u,v)=>at((u*2-1)*hw,v,0),{flip:q<0,c:(u,v)=>cp.map(x=>x*(1-.34*smooth(.30,0,v))*(1+.10*bump(v,.8,.1))),mat:M.metal,uv:OLD,th:.007,ao:(u,v)=>.45+.55*smooth(0,.35,v),bone:[B.ch,A,k]});const R=[];for(let i=nv;i>=1;i--)R.push(at(-hw,1-i/nv,.0015));for(let i=0;i<=n;i++)R.push(at((i/n*2-1)*hw,1,.0015));for(let i=nv-1;i>=0;i--)R.push(at(hw,i/nv,.0015));bead(h,R,.0078,TR,[B.ch,A,k])};
    const tube=(ya,yb,ra,rb,za,zb)=>(az,v,g)=>{const rx=lerp(ra,rb,v)+g,rz=lerp(za,zb,v)+g,ca=Math.cos(az),sa=Math.sin(az),n=1/Math.pow(Math.abs(ca)**2.5+Math.abs(sa)**2.5,1/2.5);return[q*(cx+ca*rx*n),lerp(ya,yb,v)-.020*(1-Math.cos(az*1.15))*v,cz+sa*rz*n]};
    lay(tube(.746*H,.6940*H,.132,.174,.108,.130),1.24,.86,3);lay(tube(.785*H,.7340*H,.120,.164,.102,.126),1.40,.80,3);
    lay((az,v,g)=>{const e=lerp(60,-18,v)*PI/180,p=h.cop(1,az,e,lerp(.006,.046,v)+g,{rz:.036,ry:.042,e:.004});return[q*p[0],p[1]-.016*(1-Math.cos(az))*v,p[2]]},1.42,.68,5)}
  // ---- the fur: tufts in rows from the neck outwards, each row lying over the next
  {const R=RNG(12),fr=a=>bump(angDiff(PI2,a),0,.40),y0=a=>{const z=Math.sin(a);return(z<0?lerp(.862,.868,smooth(0,.8,-z)):lerp(.796,.862,Math.pow(Math.min(1,Math.abs(Math.cos(a))/.80),.85)))*H},mem={};
    // down the shoulders in a direction: the place and the way the hair lies
    const run=a=>{const k=Math.round(a*60),b=k/60;if(mem[k])return mem[k];const L0=[];let r=0,l=0,o=null;const yt=y0(b);for(let i=0;i<=60;i++){const y=yt-i*.0060,q=h.prof(1,y);r=Math.max(r,h.R(1,y,b)-.0);const p=[q.cx+Math.cos(b)*r,y,q.cz+Math.sin(b)*r];if(o)l+=hyp(p[0]-o[0],p[1]-o[1],p[2]-o[2]);L0.push([l,p]);o=p}return mem[k]=L0};
    const pt=(a,l,e)=>{const Q=run(a);let i=0;while(i<Q.length-2&&Q[i+1][0]<l)i++;const A=Q[i],C=Q[i+1],t=clamp((l-A[0])/(C[0]-A[0]||1),0,1.6),p=[0,1,2].map(k=>lerp(A[1][k],C[1][k],t)),d=nz([0,1,2].map(k=>C[1][k]-A[1][k])),rad=[Math.cos(a),0,Math.sin(a)],up=nz([rad[0]*-d[1],hyp(d[0],d[2]),rad[2]*-d[1]]);return[p.map((x,k)=>x+up[k]*e),up]};
    const reach=a=>{const s0=Math.sin(a);return s0>0?lerp(.275,.085-.055*fr(a),smooth(.35,.88,s0)):lerp(.275,.200,smooth(.15,.75,-s0))},C1=[0x856a55,0x785e4b,0x6a5342,0x937962];
    // a tuft: three thin locks that part towards their points, dark at the root and light at the tip
    const bf=s.k.single,vt=(p,n,c,w)=>{const id=bf.v(...p,...n,...c.map(x=>Math.min(1,x)),M.hair,0);bf.l[id*4]=Math.round(125+70*Math.sin(p[0]*27)+45*n[0]);bf.l[id*4+1]=Math.round(105+60*Math.cos(p[1]*12));s.b.push(...w);return id};
    const tuft=(Q,w0,cq,up,w)=>{const t=nz([0,1,2].map(m=>Q[2][m]-Q[0][m])),x=nz([up[1]*t[2]-up[2]*t[1],up[2]*t[0]-up[0]*t[2],up[0]*t[1]-up[1]*t[0]]);for(const q of[-1,1,0]){const o=q*w0*.52,sp=q*w0*(.50+.55*R())+(R()-.5)*w0*.4,k=q?.80+.22*R():1,g=.88+.24*R(),b=w0*.58,m=lerp(0,1,k*.62),M0=[0,1,2].map(e=>lerp(Q[1][e],Q[2][e],clamp((m-.33)/.33,0,1))),E0=[0,1,2].map(e=>lerp(Q[2][e],Q[3][e],clamp((k-.66)/.34,0,1))),h0=q?0:w0*.30,
      at=(P,c,h1)=>[0,1,2].map(e=>P[e]+x[e]*c+up[e]*h1),nn=z=>nz([0,1,2].map(e=>up[e]+x[e]*(z*.75+q*.3))),c=u=>cq.map(z=>z*g*u);
      const A=vt(at(Q[0],o-b,0),nn(-1),c(.42),w),B0=vt(at(Q[0],o+b,0),nn(1),c(.42),w),C=vt(at(M0,o+sp*.45-b*.62,h0),nn(-1),c(.92),w),D=vt(at(M0,o+sp*.45+b*.62,h0),nn(1),c(.92),w),T0=vt(at(E0,o+sp,h0*.6),nn(0),c(1.22),w);bf.ix.push(A,B0,D,A,D,C,C,D,T0)}};
    // dark under-wool, so that nothing shows between the tufts
    h.grid(28,4,(u,v)=>{const a=-PI2+u*TAU,l=reach(a)*v*1.05,b=pt(a,l,0)[0];return pt(a,l,.007+.031*smooth(.09,.180,Math.abs(b[0]))+.020*smooth(.1,.8,-Math.sin(a))*v)[0]},{close:true,flip:true,c:0x5a493b,mat:11,ao:.6,bone:p=>h.near(...p).w});
    const rows=6;for(let j=rows-1;j>=0;j--){const sj=j/(rows-1),ring=[],G0=96;let len=0;for(let i=0;i<=G0;i++){const a=-PI2+i/G0*TAU,q=pt(a,reach(a)*sj*.98,.01)[0];if(i)len+=hyp(q[0]-ring[i-1].q[0],q[1]-ring[i-1].q[1],q[2]-ring[i-1].q[2]);ring.push({a,q,l:len})}
      const n=Math.round(len/.0200);let g=0;for(let i=0;i<n;i++){const l1=(i+(j%2)*.5+.25+(R()-.5)*.5)/n*len;while(g<G0-1&&ring[g+1].l<l1)g++;const a=lerp(ring[g].a,ring[g+1].a,(l1-ring[g].l)/(ring[g+1].l-ring[g].l||1)),rc=reach(a),l0=Math.max(0,rc*sj*.98+(R()-.5)*.012-.008),b0=pt(a,l0+.05,0)[0],lift=.056*smooth(.095,.175,Math.abs(b0[0])),bk=.036*smooth(.1,.8,-Math.sin(a))*smooth(.06,.16,l0),ez=.012+lift+bk,ln0=(.083+.049*R())*(j<1?.8:1)*(1-.36*smooth(.35,.88,Math.sin(a))),[p0,up]=pt(a,l0,ez-lift*.3),w0=h.near(...p0).w,/* over the shoulder it goes with the plate it lies on */so=smooth(.115,.175,Math.abs(b0[0])),w=so>0?[B.ch,b0[0]>0?B.uL:B.uR,lerp(w0[1]>2?Math.min(.5,w0[2]):0,/* behind it stays with the back, or an arm swung forward bares the coat */lerp(.68,.43,smooth(.15,.65,-Math.sin(a))),so)]:w0,da=(R()-.5)*.09;
        tuft([0,.30,.66,1].map(t=>pt(a+da*t,l0+ln0*t,ez-lift*.3*(1-t)+.022*Math.sin(t*2.3)+.004*t)[0]),.0115+.0022*R()+.0015*smooth(.02,.034,lift),dim3(col(C1[(i*3+j)%4]),.88+R()*.24),up,w)}}
    // the cord that closes it
    for(const q of[1,-1]){const T0=[[q*.006,.815],[q*.012,.790],[q*.010,.762],[q*.016,.735],[q*.013,.712]].map(([x,y],i)=>{const b=Ch(PI2,y*H,.034);return[x,b[1],b[2]]});h.lock(T0,t=>.0042+.0045*bump(t,.62,.05)+.003*smooth(.9,1,t),{c:CORD,mat:M.skin,uv:null,d:.8,m:4,n:12,bone:B.ch})}}
  // ---- his shield, as it was: the wall of a broken bell
  shield(s,Y);
  if(p.hd===2)return;
  if(!bell){const tie=[0,L.top[1]-.004*H,L.back+.012*H];h.cap(ln,{to:tie,c:HAIR,off:.007*H,n:19,rough:.3});h.knot([0,tie[1]+.010*H,tie[2]-.004*H],.016*H,HAIR,{sx:1.1,sy:.8,tilt:.5});return}
  // ---- the bell. heights from the eyes and radii in shares of H
  {const ye=L.eye[1],zc=(L.nose[2]+L.back)/2-.007,KZ=1.045,c1=col(VERD),c2=col(VERD2),pr=[[-.0690,.0850],[-.0715,.0905],[-.0665,.0940],[-.0600,.0925],[-.0480,.0862],[-.0470,.0838],[-.0455,.0842],[-.0240,.0800],[-.0225,.0806],[-.0205,.0800],[-.0195,.0780],[-.0083,.0772],[.0108,.0750],[.0270,.0724],[.0385,.0694],[.0515,.0646],[.0625,.0582],[.0725,.0500],[.0805,.0410],[.0870,.0295],[.0905,.0150]];
    const rad=y=>{let i=0;while(i<pr.length-2&&y>pr[i+1][0])i++;if(i<4)i=Math.max(i,4);const a=pr[i],b=pr[i+1];return lerp(a[1],b[1],clamp((y-a[0])/(b[0]-a[0]||1)))},at=(a,y,e=0)=>{const r=(rad(y)+e)*H;return[Math.cos(a)*r,ye+y*H,zc+Math.sin(a)*r*KZ]};
    const hw=.50,n=28,An=[];for(let i=0;i<=n;i++)An.push(-PI2+i/n*TAU);/* two columns stand at the ends of the slit */const mv=(t)=>{let b=0;An.forEach((x,i)=>{if(Math.abs(x-t)<Math.abs(An[b]-t))b=i});An[b]=t};mv(PI2-hw);mv(PI2+hw);
    const js=pr.findIndex(q=>q[0]===-.0083),nv=pr.length-1;h.grid(n,nv,(u,v,i,j)=>{const[y,r]=pr[j],a=An[i];return[Math.cos(a)*r*H,ye+y*H,zc+Math.sin(a)*r*H*KZ]},{close:true,flip:false,hole:(u,v)=>{const i=Math.floor(u*n),j=Math.floor(v*nv),m=(An[i]+An[i+1])/2;return j===js&&Math.abs(m-PI2)<hw},c:(u,v)=>{const j=Math.round(v*nv),y=pr[j][0];return c1.map((x,k)=>lerp(x,c2[k],y>-.07&&y<-.064||j===8||j===5?.55:.0)*(j===4||j===10?.62:1))},cb:0x26302b,mat:M.metal,uv:OLD,th:.0075,ao:(u,v)=>.92});
    // the frame of the slit
    {const y0=-.0118,y1=.0143,w=hw+.045,R=[];const add=(a,y)=>R.push(at(a,y,.0012));for(let i=0;i<=8;i++)add(lerp(PI2-w,PI2+w,i/8),y1);for(const t of[.33,.67])add(PI2+w,lerp(y1,y0,t));for(let i=0;i<=8;i++)add(lerp(PI2+w,PI2-w,i/8),y0);for(const t of[.33,.67])add(PI2-w,lerp(y0,y1,t));R.push(R[0]);h.lock(R,()=>.0066,{c:VERD2,mat:M.metal,uv:OLD,d:.9,m:6,n:(R.length-1)*1,up:(v,q)=>nz([q[0],0,q[2]-zc])})}
    // studs in two rows
    for(const[y,o]of[[.0625,0],[.0385,.5]])for(let i=0;i<16;i++){const a=(i+o)/16*TAU+.1,b=at(a,y,0),b2=at(a,y+.004,0),t=nz([b2[0]-b[0],b2[1]-b[1],b2[2]-b[2]]),x=[-Math.sin(a),0,Math.cos(a)],nn=[t[1]*x[2]-t[2]*x[1],t[2]*x[0]-t[0]*x[2],t[0]*x[1]-t[1]*x[0]],sg=nn[0]*Math.cos(a)+nn[2]*Math.sin(a)<0?-1:1;h.grid(8,2,(u,v,I,j)=>{const g=u*TAU,[r,z]=[[.0178,-.001],[.0140,.0085],[.0004,.0145]][j],p0=Math.cos(g)*r,p1=Math.sin(g)*r;return[0,1,2].map(k=>b[k]+x[k]*p0+t[k]*p1+nn[k]*sg*z)},{close:true,flip:sg>0,c:(u,v)=>col(0x858663).map(q=>q*(v<.1?.42:v>.9?1.25:1)),mat:M.metal,uv:OLD})}
    // the band of thunder scrolls
    {const n=14,y0=-.0425,y1=-.0265,bar=(a,ya,b,yb)=>h.lock([at(a,ya,.0004),at(b,yb,.0004)],()=>.0040,{c:VERD2,mat:M.metal,uv:OLD,d:.8,m:4,n:1,up:[Math.cos(a),.2,Math.sin(a)]});for(let i=0;i<n;i++){const a0=PI2+(i+.08)/n*TAU,w=TAU/n*.84,X=[[0,0],[0,1],[1,1],[1,.28],[.42,.28],[.42,.64],[.70,.64]],q=i%2;for(let k=0;k<6;k++){const f=([x,y])=>[a0+w*(q?1-x:x),lerp(y0,y1,q?1-y:y)],A=f(X[k]),C=f(X[k+1]);bar(A[0],A[1],C[0],C[1])}}}
    // the ring it once hung by
    {const y=ye+.0895*H;h.grid(12,3,(u,v,i,j)=>{const a=u*TAU,[r,d]=[[.0300,-.004],[.0290,.005],[.0250,.0075],[.0010,.0080]][j];return[Math.cos(a)*r*H,y+d,zc+Math.sin(a)*r*H*.9]},{close:true,flip:false,c:VERD2,mat:M.metal,uv:OLD});const R=[],r=.0172*H;R.push([r*1.06,y+.004,zc]);for(let i=0;i<=10;i++){const a=i/10*PI;R.push([Math.cos(a)*r,y+.026+Math.sin(a)*r,zc])}R.push([-r*1.06,y+.004,zc]);h.lock(R,()=>.0185,{c:VERD,mat:M.metal,uv:OLD,d:.62,m:8,n:14,up:(v,q)=>nz([q[0],q[1]-y-.02,0])})}
    // two short horns, each out of a brass collar
    for(const q of[1,-1]){const X=(x,y,z)=>[q*x*H,ye+y*H,zc+z*H],Q=[X(.0680,-.0035,-.011),X(.0830,-.0030,-.0115),X(.0925,.0080,-.0135),X(.0935,.0220,-.0180),X(.0880,.0350,-.0240),X(.0790,.0455,-.0310)];h.lock(Q,t=>.0365*Math.pow(1-t*.98,.80)+.0006,{c:HORN,mat:M.hair,uv:(u,v)=>[.1+Math.abs(u*2-1)*.35,v],d:1,m:9,n:12,up:[0,0,1]});const R=[];for(let i=0;i<=14;i++){const t=i/14*TAU,y=-.0035+Math.sin(t)*.0180,z=-.011+Math.cos(t)*.0180,a=Math.atan2(z*H,.075*H),b=at(a,y,.0016);R.push([q*b[0],b[1],zc+z*H])}h.lock(R,()=>.0058,{c:TR,mat:M.metal,uv:OLD,d:1,m:5,n:14,up:[1,0,0]})}}
};
const shield=(s,Y)=>s.p(B.x2,K=>{const BR=PAL.shi.trim,cy=Y+.2,V=VERD,m0=K.single.n,prof=[[-.66,.6,.02],[-.62,.625,.0],[-.52,.56,.03],[-.36,.5,.055],[-.1,.455,.075],[.16,.43,.085],[.36,.4,.09],[.5,.36,.09]],A=.82,ob=(x,y,z,r,c)=>K.lathe(x,y-r,z,[[.001,0],[r*.75,r*.35],[r,r],[r*.75,r*1.65],[.001,r*2]],7,c,M.metal,{cap:false});
  K.loft(prof.slice().reverse().map(([h,w,z])=>[0,cy+h,z-.33,w,0,0,0,0,.44]),20,V,M.metal,{a0:PI/2-A,a1:PI/2+A,jag:.13,g0:1.12,g1:.82});K.loft(prof.slice().reverse().map(([h,w,z])=>[0,cy+h,z-.355,w,0,0,0,0,.43]),20,0x2f3c3a,M.metal,{a0:PI/2-A,a1:PI/2+A,jag:.13});
  const ring=(h,g,c,w0,z0)=>{const L=[];for(let i=0;i<=18;i++){const a=PI/2-A+2*A*i/18;L.push([Math.cos(a)*w0*1.012,cy+h,z0-.33+Math.sin(a)*.447])}horn(K,L,()=>g,c,M.metal,6,{cap:0})};ring(-.645,.02,BR,.612,.01);ring(-.5,.012,BR,.552,.034);ring(-.45,.008,BR,.532,.042);ring(.12,.011,BR,.432,.084);ring(.19,.011,BR,.427,.086);for(const q of[-1,1]){const L=prof.map(([h,w,z])=>[Math.cos(PI/2-q*A)*w*1.01,cy+h,z-.33+Math.sin(PI/2-A)*.445]);horn(K,L,()=>.013,BR,M.metal,5)}
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){const a=PI/2-A*.78+A*1.56*i/5,w=r?.475:.445;ob(Math.cos(a)*w,cy-.2+r*-.13+(r?-.02:.0),(r?.05:.068)-.33+Math.sin(a)*.445,.019,BR)}
  K.loft([[0,cy-.02,.108,.1,0,0,0,.1,0],[0,cy-.02,.145,.09,0,0,0,.09,0],[0,cy-.02,.175,.05,0,0,0,.05,0],[0,cy-.02,.215,.008,0,0,0,.008,0]],12,BR,M.metal,{cap:2});horn(K,[[.1,cy+.5,.098],[.05,cy+.4,.112],[.13,cy+.3,.108],[.09,cy+.2,.116],[.16,cy+.1,.1]],[.011,.003],0xffa53c,M.glow,4,{j:0});for(const h of[.1,-.18])horn(K,[[-.12,cy+h,.02],[0,cy+h,-.035],[.12,cy+h,.02]],()=>.02,LEA,M.skin,5);dull(K.single,m0,170)});
}
