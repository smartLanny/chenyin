// 鼓甲, a drowned soldier who beats time for the rest: a coat of small plates, a hood without a face, a drum on his belly. After design/cast/cy-drum
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.85,PI2=PI/2,f=MO.drum;
f.dim=G.bodyDim('big',H);f.peel=0;f.cape=null;
const LAM=0x574f49,LAMD=0x2a221d,RUST=0x80614b,TIE=0x94704c,EDGE=0x876a4a,ROPE=0xa89170,CORD=0x876a4a,HOOD=0x5e6062,SKN=0xad9c8d,CUFF=0xc2ad95,STRP=0xb8a48b,BELT=0x66523f,SKT=0x5a4b40,TROU=0xc9b59d,DSK=0xb59b82,DRM=0x6d5644,BOOT=0x625d59,RA=M.skin;
// bones past the usual 18 (17 is the drum): skirts as on 伍
const DR=17,FR=18,BK=19,TL=20,TR=21,WL=22,WR=23,NB=24;
const rgb=c=>typeof c==='number'?hex(c):c,dim3=(c,k)=>rgb(c).map(x=>x*k),mix3=(a,b,t)=>{a=rgb(a);b=rgb(b);return a.map((x,i)=>lerp(x,b[i],t))},bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],Fn=(x,...a)=>typeof x==='function'?x(...a):x;
const spl=(L,t)=>{const n=L.length-1,k=clamp(t)*n,i=Math.min(n-1,Math.floor(k)),u=k-i,g=j=>L[clamp(j,0,n)];return g(0).map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*u+(2*a-5*b+4*c-e)*u*u+(3*b-a-3*c+e)*u*u*u)})};
// a table with heights in its first column, read at a height
const tab=(K,y)=>{let i=0;while(i<K.length-2&&y<K[i+1][0])i++;const t=clamp((K[i][0]-y)/(K[i][0]-K[i+1][0]));return K[i].map((x,q)=>lerp(x,K[i+1][q],t))};
// angles that part a line on a surface in n equal lengths
const share=(at,a0,a1,n)=>{const A=[a0],D=[0];let p=at(a0);for(let i=1;i<=100;i++){const a=lerp(a0,a1,i/100),q=at(a);D.push(D[i-1]+hyp(q[0]-p[0],q[1]-p[1],q[2]-p[2]));A.push(a);p=q}const r=[];for(let k=0,i=0;k<=n;k++){const t=D[100]*k/n;while(i<99&&D[i+1]<t)i++;r.push(lerp(A[i],A[i+1],clamp((t-D[i])/(D[i+1]-D[i]||1))))}return r};
// twisted rope
const rope=(h,P,w,o={})=>{let l=0;for(let i=1;i<P.length;i++)l+=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);const n=o.n||Math.max(P.length-1,Math.round(l/w/3)),c=rgb(o.c||ROPE);h.lock(P,()=>w,{mat:RA,uv:null,d:.95,m:4,n,...o,c:(u,v)=>{const q=((v*n*.5+u)%1+1)%1;return c.map(x=>x*(q<.34?.60:1.02))}})};
const wire=(h,P,w,o={})=>h.lock(P,typeof w==='function'?w:()=>w,{c:EDGE,mat:M.skin,uv:null,d:.9,m:4,n:P.length-1,...o});
// one row of small plates that hangs over the next. S(a,y,e): the surface; A: the edges of the plates; y0 y1: the row, numbers or functions of the angle
const lam=(h,S,A,y0,y1,o)=>{const n=A.length-1,U=[],c=rgb(o.c||LAM),lf=o.lift??.012,e=o.e||0;for(let i=0;i<n;i++){const k=.84+.30*hash2(i*3+7,Math.round(97*Fn(y1,0))+(o.id||0)*5);for(const g of[0,.12,.92])U.push([lerp(A[i],A[i+1],g),g?1:0,k*(g>.5?.92:1.06)])}U.push([A[n],0,1]);
  const lip=o.lip===0?1:2;h.grid(U.length-1,lip,(u,v,i,j)=>{const[a,q]=U[i],t=Fn(y0,a),b=Fn(y1,a);return S(a,[t,b,b+.005][j],e+[.001,lf,lf-.009][j]+(q?.0035:-.002))},{flip:true,mat:M.skin,uv:null,c:(u,v)=>{const q=U[Math.round(u*(U.length-1))];return q[1]?c.map(x=>x*q[2]*(v<.1?.60:lip>1&&v>.9?.35:1.06)):hex(LAMD)},ao:(u,v)=>v<.1?.62:lip>1&&v>.9?.4:1,bone:o.bone,hole:o.hole&&((u,v)=>{const i=Math.floor(u*(U.length-1)/3);return o.hole((A[i]+A[i+1])/2,(Fn(y0,A[i])+Fn(y1,A[i]))/2)})})};
// the lacing: a short stitch where two plates of a row meet
const stitch=(h,p,n,o={})=>{const l=o.l||.0095,w=o.w||.0030,x=[-n[2],0,n[0]];h.grid(1,1,(u,v)=>{const s=u*2-1,g=.002;return[p[0]+x[0]*s*w+n[0]*g-(v>.5?n[0]*(o.t||0):0),p[1]+l*(1-2*v),p[2]+x[2]*s*w+n[2]*g-(v>.5?n[2]*(o.t||0):0)]},{flip:true,c:dim3(o.c||TIE,o.k||1),mat:M.skin,uv:null,bone:o.bone})};
const outw=(p,cx=0,cz=0)=>nz([p[0]-cx,0,p[2]-cz]);
// skirts go with the thighs, the middle with bones of its own
const hang=h=>{const k0=h.o.dim.hip;return p=>{const l=p[0]>0,k=smooth(0,.12,Math.abs(p[0]))*smooth(k0+.08,k0-.15,p[1]);return p[2]<-.012*H?[BK,l?WL:WR,k*.88]:[FR,l?TL:TR,k*.94]}};
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,E0=L.eye[1],bt=h.wt(1,{}),hb=hang(h);
  // the trunk under its plates, and what hangs from the belt
  const C=(a,y,e)=>h.P(1,y,a,.007+e);
  const K=[[.57,.107,.086,.052],[.51,.1150,.087,.057],[.45,.127,.087,.066],[.40,.136,.091,.073],[.33,.149,.095,.082],[.262,.160,.095,.089]].map(r=>r.map(x=>x*H));
  const S=(a,y,e)=>{const[,x,zf,zb]=tab(K,y),cs=Math.cos(a),sn=Math.sin(a);return[cs*(x+e),y,sn*((sn>0?zf:zb)+e)]};
  const at0=(F,x,y,e=0,q=1)=>{let a=0,b=PI;for(let i=0;i<14;i++){const m=(a+b)/2;F(q*m,y,e)[0]>x?a=m:b=m}return q*(a+b)/2};
  const tr=(x,y,e=0,q=1)=>C(at0(C,x*H,y*H,e,q),y*H,e),sk=(x,y,e=0,q=1)=>S(at0(S,x*H,y*H,e,q),y*H,e);
  // rows of plates on a surface, laced where they meet. R: the heights, top to bottom; A: the edges
  const rows=(F,A,R,o)=>{const n=A.length-1,cl=o.closed;for(let r=0;r<R.length-1;r++){lam(h,F,A,R[r],R[r+1]-(o.gap??.002)*H,{lip:0,...o,id:(o.id||0)+r,c:o.cr?o.cr(r):o.c});if(o.st===0)continue;for(let i=cl?0:1;i<n;i++){const ab=typeof A[i]==='number'?A[i]:0,y=R[r+1]+(r===R.length-2?.0055:.0025)*(R[0]>1.01?H:.16);if(o.hole&&o.hole(ab-.01,y)&&o.hole(ab+.01,y))continue;const p=F(ab,y,(o.e||0)+(o.lift??.012)+.0015);stitch(h,p,outw(p,o.cx||0,o.cz||0),{bone:typeof o.bone==='function'?o.bone(p):o.bone,l:.0092,w:.0036,t:r===R.length-2?0:.0060,k:.85+.3*hash2(i,r+(o.id||0))})}}};
  // ---- bare grey forearms and hands
  h.cut('rest',{keep:v=>v.arm>.35?Math.min(.625*H-v.y,v.y-.47*H):-1,c:SKN,mat:M.skin,ao:v=>.45+.55*v.ao});h.hands(SKN,{L:'r',R:'g'});
  // ---- the hood: cloth drawn over the whole face, two holes cut for the eyes, tied under the chin
  {const mem={},hull=y=>{const k=Math.round(y*400);if(mem[k])return mem[k];const p=h.prof(2,k/400),n=p.N,Q=[];for(let i=0;i<n;i++){const a=i/n*TAU;Q.push([p.cx+Math.cos(a)*p.r[i],p.cz+Math.sin(a)*p.r[i]])}const zc=.022*H,r=[];for(let i=0;i<n;i++){const a=i/n*TAU,ux=Math.cos(a),uz=Math.sin(a);let m=1e9;for(let g=-17;g<=17;g++){const b=a+g*TAU/n,nx=Math.cos(b),nn=Math.sin(b);let s=-9;for(const q of Q)s=Math.max(s,q[0]*nx+(q[1]-zc)*nn);m=Math.min(m,s/(ux*nx+uz*nn))}r.push(m)}return mem[k]=r};
    const HR=(a,y)=>{const u=((a/TAU%1)+1)%1*72,i=Math.floor(u),r=hull(y);return lerp(r[i%72],r[(i+1)%72],u-i)},K2=[[-.060,.046,.062,-.02],[-.074,.041,.050,-.024],[-.086,.039,.040,-.028],[-.100,.043,.043,-.034],[-.118,.052,.050,-.042]];
    const HF=(a,dy,g=0)=>{const w=smooth(-.080,-.064,dy),t=tab(K2,dy),cs=Math.cos(a),sn=Math.sin(a),p2=[cs*(t[1]*H+g),E0+dy*H,.022*H+sn*((sn>0?t[2]-.022:.022-t[3])*H+g)];if(w<=0)return p2;const r=HR(a,E0+dy*H)+.0055+g,p1=[cs*r,E0+dy*H,.022*H+sn*r];return p1.map((x,i)=>lerp(p2[i],x,w))};
    const DY=[.016,.008,.001,-.006,-.015,-.027,-.041,-.054,-.066,-.075,-.083,-.094,-.107,-.118],ex=.0185*H;
    h.grid(22,DY.length-1,(u,v,i,j)=>{const a=lerp(-.55,PI+.55,u),q=DY[j],sg=Math.sin(a*3+j*1.3);return HF(a,q+(j>7&&j<12?.0022*Math.sin(a*2+j):0),(j>8?.0045*sg:.0012*sg)*smooth(-.04,-.075,q)-(j?0:.008))},{flip:true,c:(u,v,p)=>{const j=Math.round(v*(DY.length-1)),a=lerp(-.55,PI+.55,u);const dy=DY[j],x=Math.abs(p[0]);return dim3(HOOD,(1-.34*bump(dy,.003,.012)*bump(x,ex,.020*H))*(1-.22*smooth(.03*H,.06*H,x))*(j>8?.78+.22*Math.sin(a*3+j*1.3):1)*(1-.12*bump(dy,-.047,.006)*bump(x,0,.02*H)))},bone:p=>[B.hd,B.ch,smooth(E0-.074*H,E0-.114*H,p[1])]});
    // the holes, sewn round
    for(const q of[1,-1]){const at=(g,k,e)=>{const x=q*ex+Math.cos(g)*.0100*H*k,y=-.0012+Math.sin(g)*.0047*k*(1-.25*Math.cos(g)*q)-.0010*q*Math.cos(g)*k;let a=0,b=PI;for(let i=0;i<12;i++){const m=(a+b)/2;HF(m,y)[0]>x?a=m:b=m}return HF((a+b)/2,y,e)};h.grid(12,2,(u,v)=>at(u*TAU,[.02,.96,1.24][Math.round(v*2)],[.0012,.0022,.0010][Math.round(v*2)]),{close:true,flip:false,c:(u,v)=>v<.9?0x0d0b0b:dim3(HOOD,.42),mat:M.skin,uv:null,bone:B.hd})}
    // tied: a band drawn in under the chin, a knot, two ends
    h.lock(Array.from({length:9},(_,i)=>{const a=lerp(.1,PI-.1,i/8);return HF(a,-.0765-.003*Math.sin(a),.004)}),()=>.0095,{c:(u,v)=>dim3(HOOD,.8+.25*Math.sin(u*TAU*2+v*9)),mat:M.cloth,uv:null,d:.6,m:5,n:8,bone:B.hd});
    const k0=HF(PI2,-.080,.012),kp=(x,y,z)=>[k0[0]+x*H,k0[1]+y*H,k0[2]+z*H];h.lock([kp(-.010,.003,-.002),kp(0,0,.006),kp(.010,-.002,-.002)],()=>.014,{c:dim3(HOOD,1.12),mat:M.cloth,uv:null,d:.8,m:6,n:4,bone:B.hd,up:[0,0,1]});
    for(const[q,l,x]of[[1,.036,.013],[-1,.042,.004]])h.lock([kp(q*.003,-.004,.002),kp(q*.006+.002,-l*.5,.005),kp(q*x*.8+.002,-l,.003)],t=>.007+.007*t,{c:(u,v)=>dim3(HOOD,.8+.3*Math.sin(u*TAU*2)),mat:M.cloth,uv:null,d:.3,m:5,n:5,bone:[B.hd,B.ch,.4],up:[0,0,1]})}
  // ---- helmet: twelve iron plates laced edge to edge, a knob, a tuft of horse hair
  {const zc=.017*H,HK=[[.9430,1.0],[.957,1.005],[.975,.985],[.992,.915],[1.007,.765],[1.018,.55],[1.0255,.30],[1.0290,.06]],HS=(a,v,e=0)=>{const[y,r]=spl(HK,v),cs=Math.cos(a),sn=Math.sin(a);return[cs*(.0650*H*r+e),y*H+e*v*.8+.0085*H*smooth(.2,1,sn)*(1-smooth(0,.55,v)),zc+sn*((sn>0?.0665:.0630)*H*r+e)]},n=12,U=[];for(let i=0;i<n;i++)for(const g of[0,.10,.92])U.push([(i+g)/n*TAU+PI2+PI/n,g?1:0,.86+.28*hash2(i,41)]);U.push([TAU+PI2+PI/n,0,1]);
    h.grid(U.length-1,6,(u,v,i,j)=>HS(U[i][0],1-j/6,U[i][1]?.0030:-.0015),{flip:true,c:(u,v)=>{const q=U[Math.round(u*(U.length-1))];return q[1]?mix3(dim3(0x534e4a,q[2]*(1.02+.12*(1-v))),RUST,.42*smooth(.55,.9,hash2(Math.round(u*36),Math.round(v*6)))):hex(LAMD)},mat:M.skin,uv:null,bone:B.hd});
    for(let i=0;i<n;i++){const a=(i)/n*TAU+PI2+PI/n;for(const v of[.12,.34,.56]){const p=HS(a,v,.0040),n1=outw(p,0,zc);h.grid(2,1,(u,w)=>{const x=(1-2*u)*.0115,y=(1-2*w)*.0034;return[p[0]-n1[2]*x+(u===.5?n1[0]*.003:-n1[0]*.0015),p[1]+y,p[2]+n1[0]*x+(u===.5?n1[2]*.003:-n1[2]*.0015)]},{flip:false,c:EDGE,mat:M.skin,uv:null,bone:B.hd})}}
    rope(h,Array.from({length:25},(_,i)=>HS(-PI2+i/24*TAU,.02,.0045)),  .0088,{n:30,c:CORD,m:4,bone:B.hd,up:[0,1,0]});
    h.grid(10,4,(u,v)=>{const j=Math.round(v*4),a=u*TAU,r=[.010,.0125,.0125,.0085,.0060][j]*H,y=[1.026,1.030,1.036,1.0395,1.041][j]*H;return[Math.cos(a)*r,y,zc+Math.sin(a)*r]},{close:true,flip:false,c:(u,v)=>dim3(0x705842,[.6,1,1.1,.7,.6][Math.round(v*4)]),mat:M.skin,uv:null,bone:B.hd});
    const b0=[0,1.038*H,zc];for(let i=0;i<14;i++){const r1=hash2(i,3),r2=hash2(i,7),r3=hash2(i,11),sp=(r1-.5),l=.75+.45*r2;h.lock([[b0[0]+sp*.012,b0[1],b0[2]+(r3-.5)*.012],[b0[0]+(.010+sp*.020)*H,b0[1]+(.022+.007*r3)*H*l,b0[2]-(.008-(r3-.5)*.018)*H],[b0[0]+(.030+sp*.022)*H*l,b0[1]+(.026+.010*r3-.010*r1)*H*l,b0[2]-(.026-(r3-.5)*.030)*H*l],[b0[0]+(.046+sp*.020)*H*l,b0[1]+(.008+.022*r3-.014*r1)*H*l,b0[2]-(.044-(r3-.5)*.040)*H*l]],t=>.0100*(1-t*.88),{c:dim3(0x6b594c,.75+.5*r2),mat:M.skin,uv:null,d:.6,m:3,n:4,bone:B.hd})}
    // plates from the rim down over neck and shoulders, open in front
    const N1=[[.946,.0640,.0610,.0610,.017],[.928,.0665,.0600,.0640,.015],[.905,.0730,.0590,.0690,.010],[.880,.0835,.0590,.0740,.004],[.858,.0960,.0600,.0790,-.001],[.838,.1080,.0610,.0840,-.004]].map(r=>r.map(x=>x*H)),NS=(q,y,e)=>{const yy=y-(.0085*smooth(.3,.7,Math.sin(q*PI))-.0045)*H*smooth(.93*H,.84*H,y),t=tab(N1,y),g=Math.asin(.0365*H/t[1]),a=lerp(PI2+g,PI2+TAU-g,q),sn=Math.sin(a);return[Math.cos(a)*(t[1]+e),yy,t[4]+sn*((sn>0?t[2]:t[3])+e)]},nb=p=>[B.hd,B.ch,.62*smooth(.925*H,.842*H,p[1])];
    const A=share(q=>NS(q,.89*H,0),0,1,22),R=[.946,.929,.9115,.894,.8765,.8590,.8410].map(y=>y*H);h.grid(24,4,(u,v)=>NS(u,lerp(.944*H,.843*H,v),-.004),{flip:true,c:LAMD,mat:M.skin,uv:null,bone:nb});rows(NS,A,R,{bone:nb,lift:.0105,c:LAM,id:11});
    wire(h,Array.from({length:21},(_,i)=>NS(i/20,.8405*H,.011)),.0062,{c:CORD,bone:nb,m:3,up:[0,1,0]});for(const q of[0,1])wire(h,[.944,.92,.89,.865,.8405].map(y=>NS(q,y*H,.006)),.0060,{c:CORD,bone:nb,m:3,up:[q?-1:1,0,.6]})}
  // ---- the coat of plates
  {const N0=a=>{const cs=Math.cos(a),sn=Math.sin(a),k=Math.abs(sn);return[cs*.062*H,lerp(.848,sn>0?.834:.852,k)*H,(-.004+sn*(sn>0?.054:.052))*H]},y1=.806,Y0=(a,v,e)=>{const p=N0(a),q=C(a,y1*H,e);return[lerp(q[0],p[0]+Math.cos(a)*e*.6,v),lerp(q[1],p[1]+e*.7,v)+Math.sin(v*PI)*.012*H*Math.abs(Math.cos(a)),lerp(q[2],p[2]+Math.sin(a)*e*.6,v)]};
    h.grid(24,1,(u,v)=>Y0(u*TAU,1-v,-.004),{close:true,flip:true,c:LAMD,mat:M.skin,bone:B.ch});h.grid(26,5,(u,v)=>C(u*TAU,lerp(.815*H,.54*H,v),-.003),{close:true,flip:true,c:LAMD,mat:M.skin,bone:bt});
    const A=share(a=>C(a,.70*H,0),PI2,PI2+TAU,26);rows(Y0,share(a=>N0(a),PI2,PI2+TAU,22),[1,.5,0],{gap:0,bone:B.ch,lift:.009,closed:1,id:2,hole:(a,v)=>v>.5&&Math.sin(a)<.35});rows(C,A,[.808,.775,.742,.709,.676,.643,.610,.577,.545].map(y=>y*H),{bone:bt,closed:1,id:5,lift:.0095,hole:(a,y)=>Math.sin(a)>0&&Math.abs(Math.cos(a))<.70&&y<.715*H&&y>.552*H});
    rope(h,Array.from({length:19},(_,i)=>{const p=N0(-PI2+i/18*TAU);return[p[0],p[1]+.004,p[2]]}),.0085,{c:CORD,n:24,bone:B.ch,up:[0,1,0]})}
  // ---- shoulders: on his left the plates have rusted red
  for(const q of[1,-1]){const ub=q>0?B.uL:B.uR,ac=c[3][0]/H,az=c[3][2]/H,V1=[[.853,.010,.034],[.842,.040,.050],[.820,.0625,.057],[.788,.0730,.058],[.750,.0775,.057],[.716,.0795,.055]],PS=(t,y,e)=>{const[,ro,rz]=tab(V1,y/H),cs=Math.cos(t),d=cs>0?ro:.036;return[q*(ac+cs*(d+e/H))*H,y-.010*H*Math.max(0,cs)*smooth(.84,.80,y/H)+.004*H*(1-cs),(az+Math.sin(t)*(rz+e/H))*H]},T=q>0?1:-1,A=share(t=>PS(t,.77*H,0),2.30*T,-2.30*T,11),bn=p=>[B.ch,ub,lerp(.30,.80,smooth(.85*H,.72*H,p[1]))];
    h.grid(10,4,(u,v)=>PS(lerp(2.30,-2.30,u)*T,lerp(.850*H,.722*H,v),-.004),{flip:true,c:LAMD,mat:M.skin,uv:null,bone:bn});rows(PS,A,[.853,.822,.788,.752,.716].map(y=>y*H),{bone:bn,cx:q*ac*H,cz:az*H,id:q>0?31:21,lift:.013,cr:r=>q>0?mix3(RUST,0x7d6a58,.15+.12*(r&1)):LAM});
    wire(h,Array.from({length:11},(_,i)=>PS(lerp(2.30,-2.30,i/10)*T,.7165*H,.0135)),.0060,{c:CORD,m:3,bone:bn,up:[0,1,0]});
    // the sleeve below
    const lb=q>0?3:6,AS=(a,y,e)=>h.P(lb,y,a,.017+e),b2=h.wt(lb,{});h.grid(12,2,(u,v)=>AS(u*TAU,lerp(.735*H,.652*H,v),-.005),{close:true,flip:true,c:LAMD,mat:M.skin,uv:null,bone:b2});rows(AS,share(a=>AS(a,.69*H,0),0,TAU,11),[.722,.690,.659].map(y=>y*H),{bone:b2,closed:1,cx:c[3][0]*q,cz:c[3][2],id:q>0?51:61,lift:.010});
    h.wrap(lb,[[.668*H,.004],[.664*H,.014],[.650*H,.021],[.6345*H,.0175],[.6335*H,.011],[.630*H,.018],[.612*H,.0215],[.597*H,.014],[.594*H,.004]],{seg:14,disp:(a,v)=>.0050*Math.sin(a*2+v*6+q)+.0025*Math.sin(a*5-v*5),dy:a=>.006*Math.sin(a+q),c:(u,v)=>dim3(CUFF,(Math.round(v*8)===4||v>.9?.55:1)*(1-.22*smooth(.4,1,Math.sin(u*TAU*2+v*9)))),mat:M.cloth})}
  // ---- trousers bunched over the greaves
  for(const q of[9,12]){h.wrap(q,[[.325*H,.002],[.295*H,.010],[.264*H,.027],[.246*H,.026],[.236*H,.012]],{seg:14,disp:(a,v)=>.006*Math.sin(a*3+v*5+q)*v,c:(u,v)=>dim3(TROU,(1-.28*smooth(.1,-.9,Math.sin(u*TAU*3+v*5+q)))*(v>.9?.7:1)),mat:M.cloth});
    // greaves of plates, tied at the outer side behind
    const sd=q===9?1:-1,cx=c[q][0],cz=c[10][2],GS=(a,y,e)=>h.P(q,y,a,.012+.004*smooth(.13*H,.10*H,y)+e),g0=sd>0?-PI2+.62:-PI2-.62,A=share(a=>GS(a,.17*H,0),g0+.10,g0+TAU-.10,13);
    h.grid(14,4,(u,v)=>GS(u*TAU,lerp(.245*H,.085*H,v),-.006),{close:true,flip:true,c:dim3(BOOT,.8),mat:M.skin,uv:null,bone:q+1});rows(GS,A,[.243,.216,.189,.162,.135,.107].map(y=>y*H),{bone:q+1,cx,cz,lift:.010,id:q*7,cr:r=>dim3(LAM,1.12+.07*r)});
    for(const y of[.2445,.1075])wire(h,Array.from({length:15},(_,i)=>GS(lerp(g0+.10,g0+TAU-.10,i/14),y*H,y>.2?.003:.0115)),.0058,{c:dim3(CORD,1.15),m:3,bone:q+1,up:[0,1,0]});for(const e of[.10,-.10])wire(h,[.243,.20,.15,.107].map(y=>GS(g0+e,y*H,.008)),.0056,{c:dim3(CORD,1.15),m:3,bone:q+1,up:outw(GS(g0,.17*H,0),cx,cz)});
    for(const y of[.224,.128]){const p=GS(g0,y*H,.012),n=outw(p,cx,cz),T=[-n[2],0,n[0]],pt=(x,yy,z)=>[p[0]+T[0]*x+n[0]*z,p[1]+yy,p[2]+T[2]*x+n[2]*z];h.lock([pt(-.022,0,.002),pt(0,.001,.010),pt(.022,0,.002)],()=>.0075,{c:dim3(CORD,1.15),mat:RA,uv:null,m:4,n:3,d:.7,bone:q+1,up:n});for(const g of[1,-1])h.lock([pt(g*.004,0,.010),pt(g*.012,-.020,.011),pt(g*.010,-.042,.006)],()=>.0052,{c:dim3(CORD,1.15),mat:RA,uv:null,m:3,n:3,bone:q+1,up:n})}
    // boots: soft leather, one flat sole
    const x0=c[q][0],z0=c[11][2],OUT=(a,k=1)=>{const sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2;return[x0+Math.sign(cs)*Math.pow(Math.abs(cs),.82)*lerp(.050,.066,smooth(.05,.68,t))*k+sd*.012*smooth(.3,1,t),0,z0+lerp(-.090,.182,t)]},ft=p=>[q+1,q+2,smooth(.17,.09,p[1])];
    const TT=[[.003,1.02,1.02],[.020,1.04,1.03],[.021,.98,.985],[.050,.99,.965],[.078,.90,.83],[.104,.80,.50],[.130,.76,.35],[.165,.80,.31],[.205,.85,.31]];
    h.grid(16,TT.length-1,(u,v,i,j)=>{const a=u*TAU,p=OUT(a,TT[j][1]),z=p[2]-z0,w=j>5?.004*Math.sin(TT[j][0]*70+a*2):0;return[p[0]+Math.cos(a)*w,TT[j][0]+(j>4?.006*Math.sin(a*2+j):0),z0-.004+(z>0?z*TT[j][2]:z*lerp(1,.80,smooth(.03,.15,TT[j][0])))+Math.sin(a)*w]},{close:true,flip:false,c:(u,v)=>{const j=Math.round(v*8);return dim3(BOOT,j<2?.62:j===2?.5:(1.02+.10*Math.sin(j*2.4+u*TAU*2)+(j===4?.18*Math.max(0,Math.sin(u*TAU)):0))*(j>6?.9:1))},mat:M.skin,uv:null,bone:ft})}
  // ---- a brown skirt slit before and behind, over a darker one
  h.grid(28,2,(u,v)=>{const a=-PI2+u*TAU;return S(a,lerp(.55*H,.285*H,v),-.022+.006*Math.sin(a*9))},{close:true,flip:true,c:dim3(SKT,.55),bone:hb});
  for(const q of[1,-1]){const gp=v=>.02+.085*v*v;h.grid(26,5,(u,v,i,j)=>{const v1=[0,.25,.5,.75,.965,1][j],g=gp(v1),a=q>0?lerp(-PI2+g,PI2-g,u):lerp(PI2+g,PI2+PI-g,u);return S(a,lerp(.555*H,.262*H,v1),-.006+(.011*Math.sin(a*11+.7)+.005*Math.sin(a*23))*smooth(.15,1,v1)-(j===5?.004:0))},{flip:true,c:(u,v)=>{const g=gp(v),a=q>0?lerp(-PI2+g,PI2-g,u):lerp(PI2+g,PI2+PI-g,u);return dim3(SKT,(1-.26*smooth(.2,-.9,Math.sin(a*11+.7))*smooth(.1,.6,v))*(v>.93?.82:1))},bone:hb});
    const e=q>0?1:-1;
    // four hangings of plates
    for(const[a0,a1,k]of[[PI2-.33,-.22,0],[-.62,-PI2+.26,1]]){const X=e>0?[a0,a1]:[PI-a1,PI-a0],lo=Math.max(...X),hi=Math.min(...X),R=[.514,.488,.456,.424,.391,.358,.325].map(y=>y*H),A=share(a=>S(a,.42*H,0),hi,lo,k?6:7),wd=(a,y,e2)=>S(a,y,.006+e2);h.grid(4,3,(u,v)=>wd(lerp(hi,lo,u),lerp(.512*H,.332*H,v),-.002),{flip:true,c:LAMD,mat:M.skin,uv:null,bone:hb});rows(wd,A,R,{bone:hb,id:70+k*7+(e>0?3:0),lift:.0115,cr:r=>r>3&&k===0&&e>0?mix3(LAM,RUST,.35):LAM});
      wire(h,Array.from({length:7},(_,i)=>wd(lerp(hi,lo,i/6),.3255*H,.012)),.0056,{c:CORD,m:3,bone:hb,up:[0,1,0]})}}
  // ---- belt of hide, tied in front
  const bl=(a,y,e)=>{const p=S(a,y,e),q=C(a,Math.max(y,.52*H),e);return hyp(p[0],p[2])>hyp(q[0],q[2])?p:[q[0],y,q[2]]};
  h.grid(30,4,(u,v)=>{const a=u*TAU,j=Math.round(v*4);return bl(a,([.537,.535,.519,.503,.501][j]-.004*Math.max(0,Math.sin(a)))*H,[.004,.017,.019,.017,.002][j])},{close:true,flip:true,c:(u,v)=>dim3(BELT,(v<.1||v>.9?.6:1)*(.94+.12*hash2(Math.round(u*30),3))),mat:M.skin,uv:null,bone:p=>[B.hip,B.ch,.12]});
  {const o=bl(PI2,.508*H,.024),pt=(x,y,z)=>[o[0]+x*H,o[1]+y*H,o[2]+z],kb=p=>p[1]>.49*H?[B.hip,FR,0]:[B.hip,FR,smooth(.49*H,.44*H,p[1])],w=.0085,c0=ROPE;
    for(const q of[1,-1]){h.lock([pt(q*.002,0,.004),pt(q*.012,.007,.012),pt(q*.022,.001,.010),pt(q*.014,-.010,.012),pt(q*.002,-.002,.008)],()=>w,{c:c0,mat:RA,uv:null,m:4,n:8,d:.8,bone:B.hip,up:[0,0,1]});h.lock([pt(q*.001,0,.010),pt(q*.006,-.030,.014),pt(q*.007+.002,-.060,.016),pt(q*.010+.002,-.088-(q>0?.006:0),.014)],t=>w*(t>.9?1.25:1),{c:c0,mat:RA,uv:null,m:4,n:6,d:.7,bone:kb,up:[0,0,1]})}
    h.lock([pt(-.006,.001,.014),pt(.006,-.001,.014)],()=>.012,{c:dim3(c0,1.05),mat:RA,uv:null,m:5,n:2,bone:B.hip,up:[0,0,1]})}
  // ---- the drum
  const yc=.628*H,zb=.080*H,zf=.131*H,RD0=.116*H;{const PF=[[.0004,zf+.010,1],[.30,zf+.009,1],[.58,zf+.007,1],[.80,zf+.003,1],[.905,zf-.001,1],[.925,zf-.004,.4],[.945,zf+.002,0],[1.0,zf-.002,0],[1.015,zf-.016,0],[1.0,zf-.022,-1],[1.015,zb+.010,0],[.98,zb,0],[.3,zb+.004,-1]];
    h.grid(26,PF.length-1,(u,v,i,j)=>{const a=u*TAU;return[Math.cos(a)*RD0*PF[j][0],yc+Math.sin(a)*RD0*PF[j][0],PF[j][1]]},{close:true,flip:false,c:(u,v)=>{const j=Math.round(v*(PF.length-1)),k=PF[j][2],X=Math.cos(u*TAU)*PF[j][0],Y=Math.sin(u*TAU)*PF[j][0],m=clamp(.45+.42*Math.sin(X*4.1+Y*2.3+1)*Math.sin(Y*4.7-X*1.9)+.20*Math.sin(X*9+Y*7));return k===1?mix3(dim3(DSK,(j===4?.86:1.02)*(.92+.14*m)),0x8f7355,.60*smooth(.40,.95,m)):k>0?dim3(DSK,.5):dim3(DRM,k<0?.78:1.05)},mat:M.skin,uv:null,bone:DR})}
  // ---- its straps: over the shoulders, crossed on the back, round under the arms to the drum again
  const db=p=>p[2]>.03*H?[B.ch,DR,smooth(.765*H,.722*H,p[1])]:B.ch;
  for(const q of[1,-1]){const Q=[[.082,.722,0,1],[.071,.755,.022,1],[.062,.785,.022,1],[.058,.812,.022,1]].map(([x,y,e,k],i)=>i?tr(q*x,y,e,k):[q*x*H,y*H,.100*H]);Q.push([q*.060*H,.8475*H,.040*H],[q*.062*H,.861*H,-.004*H],[q*.056*H,.846*H,-.040*H]);for(const[x,y,e]of[[.040,.812,.022],[.008,.765,.024+(q>0?.007:0)],[-.028,.715,.022],[-.066,.660,.021],[-.088,.628,.020]])Q.push(tr(q*x,y,e,-1));Q.push(C(q>0?PI+.15:-.15,.612*H,.020),C(q>0?PI2+.85:PI2-.85,.612*H,.016));
    h.lock(Q,()=>.0168,{c:(u,v)=>dim3(STRP,(Math.sin(u*TAU)>.4?1.04:.82)*(1-.08*(Math.round(v*26)%2))),mat:M.skin,uv:null,d:.26,m:4,n:26,bone:db,up:(v,p)=>p[1]>.835*H?[p[0]*.15,1,p[2]*.6]:outw(p)});
    // the ends doubled back and wound with cord, a ring on the drum
    const e0=[q*.0815*H,.7245*H,.101*H],e1=tr(q*.073,.752,.022);h.lock([e0,[lerp(e0[0],e1[0],.5),lerp(e0[1],e1[1],.5),lerp(e0[2],e1[2],.5)+.002],e1],()=>.0200,{c:(u,v)=>dim3(STRP,Math.round(v*6)%2?1:.62),mat:M.skin,uv:null,d:.62,m:6,n:6,bone:DR,up:[0,0,1]});
    rope(h,Array.from({length:9},(_,i)=>{const a=i/8*TAU;return[e0[0]+Math.cos(a)*.016,e0[1]-.012+Math.sin(a)*.021,e0[2]+.004+Math.sin(a)*.006]}),.0075,{bone:DR,up:[0,0,1]})}
};
const V=V3(),W1=V3(),X2=V3(),X3=V3(),DN=V3(0,-1,0),Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion();
// they point where his legs do, without the twist. cloth is pushed and never pulled: the front does not follow a leg that goes back, nor the back one that comes forward
const skirts=(r,dt)=>{const b0=r.hm.b,p=r.pos,q=r.q,D=Math.min(dt||0,.04),sm=r.sk||(r.sk=[V3(0,-1,0),V3(0,-1,0)]),k=D>0?1-Math.exp(-14*D):1,wide=(i,t)=>{W1.set(...b0[i+1]);if(t)W1.lerp(X2.set(...b0[i+2]),t);W1.sub(X2.set(...b0[i])).normalize();V.x=i<12?Math.max(V.x,W1.x):Math.min(V.x,W1.x);V.normalize()},set=(n,i)=>{r.bind[n]=b0[i];p[n].copy(p[i]);q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(W1,V))};
  Q1.copy(q[0]).conjugate();let zf=-1,zb=1,zm=0,xm=0;for(const[t,w,i]of[[TL,WL,9],[TR,WR,12]]){V.copy(p[i+1]).sub(p[i]).applyQuaternion(Q1).normalize();V.z=Math.max(V.z,-.12);wide(i);set(t,i);
    X3.copy(p[i+1]).lerp(p[i+2],.6);V.copy(X3).sub(p[i]).applyQuaternion(Q1).normalize();zf=Math.max(zf,V.z);zb=Math.min(zb,V.z);zm+=V.z/2;xm+=V.x/2;V.z=Math.min(V.z,.12);wide(i,.6);set(w,i)}
  const c0=[0,(b0[9][1]+b0[12][1])/2,b0[9][2]];X3.copy(p[9]).add(p[12]).multiplyScalar(.5);for(const[n,o,z]of[[FR,sm[0],Math.max(0,lerp(zm,zf,.6))],[BK,sm[1],Math.min(0,lerp(zm,zb,.6))]]){V.set(xm*.8,-1,z);o.lerp(V.normalize(),k).normalize();r.bind[n]=c0;p[n].copy(X3);q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(DN,o))}};
// drawn across his front for the sweep the mallet has to go round the drum, not through it
const reach=r=>{const b=r.hm.b[1];Q1.copy(r.q[1]).conjugate();V.copy(r.pos[15]).sub(r.pos[1]).applyQuaternion(Q1);const x=(V.x+b[0])/H,y=(V.y+b[1])/H,z=(V.z+b[2])/H,p=Math.max(0,.180-z)*smooth(-.155,-.095,x)*smooth(.82,.75,y);if(p<1e-4)return;
  V.z+=p*H;W1.set(0,1,0).applyQuaternion(r.q[15]);X3.copy(W1).applyQuaternion(Q1);X3.z=lerp(X3.z,Math.max(X3.z,-.02),clamp(p/.06));X3.normalize().applyQuaternion(r.q[1]);r.q[15].premultiply(Q2.setFromUnitVectors(W1,X3));r.pos[15].copy(V.applyQuaternion(r.q[1])).add(r.pos[1]);r.arm(6,-1,r.pos[15],W1.copy(X3))};
// the drum hangs from his chest by its straps, so it stays between chest and hip when he bends
const DP=[0,.735*H,.085*H];
f.bones=NB;f.extra=(r,dt)=>{while(r.pos.length<NB){r.pos.push(V3());r.q.push(new THREE.Quaternion());r.sc.push([1,1,1]);r.bind.push([0,0,0])}skirts(r,dt);const b=r.hm.b[1];r.bind[DR]=DP;r.pos[DR].set(DP[0]-b[0],DP[1]-b[1],DP[2]-b[2]).applyQuaternion(r.q[1]).add(r.pos[1]);r.q[DR].copy(r.q[1]).slerp(r.q[0],.35);reach(r)};
}
