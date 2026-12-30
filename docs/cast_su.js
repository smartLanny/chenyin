// 素, who sews the robes of the dead. Undyed cloth on the body of body.js after design/cast/cy-su
'use strict';
{
const{B,M,W,PAL,F}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.935,PI2=PI/2;
const WH=0xac9d89,WH2=0xa99784,WH3=0x8d7c6c,PALE=0xc2b3a3,BLK=0x322b28,HAIR=0x2b2523,HAIR2=0x332c28,CL=M.skin,WOOD=0xbc976e,CORD=0x5b3b2c,RED=0x7e4338,BRZ=0x9c8558,STONE=0x474b48,SOLE=0x8d6f55;
const bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// the edge of torn cloth, 0 to 1: strips of uneven length with small bites in them
const tears=(seed,n)=>{const R=RNG(seed),mk=k=>Array.from({length:k+1},()=>R()),A=mk(n),C=mk(n*3),at=(L,u)=>{const x=clamp(u)*(L.length-1),i=Math.min(L.length-2,Math.floor(x));return lerp(L[i],L[i+1],x-i)};return u=>clamp(.70*Math.pow(at(A,u),1.4)+.34*at(C,u))};
// how cloth lies when it is thrown over both shoulders: for every direction the way from the neck outwards, then down. at(a,s,e): s along the cloth
const drape=(h,o)=>{const P=h.o,d=h.d,n=d.n,sv=P.sv,[t0,tn]=d.J.t.shell,N=72,Hh=h.H,y0=o.top,y1=o.bot,K=o.k||34,cz=o.cz??0,R=[];const lv=k=>lerp(y0,y1,Math.pow(k/K,1.25));
  const Pt=Array.from({length:K+1},()=>[]);for(let t=t0;t<t0+tn;t+=3)for(const s of[0,n]){const I=[d.ix[t]+s,d.ix[t+1]+s,d.ix[t+2]+s],Y=I.map(i=>sv[i*3+1]),lo=Math.min(...Y),hi=Math.max(...Y);if(hi<y1||lo>y0)continue;for(let k=0;k<=K;k++){const y=lv(k);if(y<lo||y>hi)continue;for(let q=0;q<3;q++){const w=(q+1)%3;if((Y[q]>y)===(Y[w]>y))continue;const f=(Y[q]-y)/(Y[q]-Y[w]);Pt[k].push([lerp(sv[I[q]*3],sv[I[w]*3],f),lerp(sv[I[q]*3+2],sv[I[w]*3+2],f)-cz])}}}
  let last=new Float32Array(N).fill(o.r0??.05);for(let k=0;k<=K;k++){const L=Pt[k].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),r=new Float32Array(N);if(L.length>2){const hull=[];for(const S of[L,L.slice().reverse()]){const m=hull.length;for(const p of S){while(hull.length>=m+2){const a=hull[hull.length-2],b=hull[hull.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)hull.pop();else break}hull.push(p)}hull.pop()}
      for(let i=0;i<N;i++){const a=i/N*TAU,ux=Math.cos(a),uz=Math.sin(a);for(let j=0;j<hull.length;j++){const p=hull[j],q=hull[(j+1)%hull.length],ex=q[0]-p[0],ez=q[1]-p[1],D=ux*ez-uz*ex;if(Math.abs(D)<1e-9)continue;const t=(p[0]*ez-p[1]*ex)/D,g=(p[0]*uz-p[1]*ux)/D;if(t>0&&g>=-1e-6&&g<=1+1e-6)r[i]=Math.max(r[i],t)}}}
    for(let g=0;g<2;g++){const c=r.slice();for(let i=0;i<N;i++)r[i]=Math.max(c[i],(c[(i+1)%N]+c[(i+N-1)%N])/2)}for(let i=0;i<N;i++)r[i]=Math.max(r[i],last[i]*(1+.0));R.push(r);last=r}
  const ds=.012,Ls=[];for(let i=0;i<N;i++){const L=[[R[0][i],y0]];let c=[R[0][i],y0],left=ds;for(let k=1;k<=K;k++){const q=[R[k][i],lv(k)];let l=hyp(q[0]-c[0],q[1]-c[1]);while(l>=left){const f=left/l;c=[lerp(c[0],q[0],f),lerp(c[1],q[1],f)];L.push(c);l-=left;left=ds}left-=l;c=q}Ls.push(L)}
  const one=(i,s)=>{const L=Ls[((i%N)+N)%N],x=clamp(s/ds,0,L.length-1.001),j=Math.floor(x),f=x-j,a=L[j],b=L[j+1];return[lerp(a[0],b[0],f),lerp(a[1],b[1],f),b[0]-a[0],b[1]-a[1]]};
  return{at(a,s,e=0){const x=a/TAU*N,i=Math.floor(x),f=x-i,p=one(i,s),q=one(i+1,s),r=lerp(p[0],q[0],f),y=lerp(p[1],q[1],f),dr=lerp(p[2],q[2],f),dy=lerp(p[3],q[3],f),l=hyp(dr,dy)||1,R=r-dy/l*e;return[Math.cos(a)*R,y+dr/l*e,cz+Math.sin(a)*R]},
    s(a,y){const i=Math.round(a/TAU*N),L=Ls[((i%N)+N)%N];for(let j=0;j<L.length;j++)if(L[j][1]<=y)return j*ds;return(L.length-1)*ds}}};
// a flat strip along points of a surface. S(t) gives [point, outward]
const sash=(h,S,w,o={})=>{const n=o.n||24,m=o.m||2,W0=typeof w==='function'?w:()=>w,C=[],soft=(L,k)=>{for(let g=0;g<k;g++){const M2=L.map(p=>p.slice());for(let i=1;i<L.length-1;i++)for(let q=0;q<3;q++)L[i][q]=M2[i][q]*.5+(M2[i-1][q]+M2[i+1][q])*.25}return L};for(let i=0;i<=n;i++)C.push(S(i/n));const Pc=soft(C.map(c=>c[0].slice()),o.soft??2),Nc=soft(C.map(c=>c[1].slice()),4),G0=[];
  for(let j=0;j<=m;j++){const L=[];for(let i=0;i<=n;i++){const a=Pc[Math.max(0,i-1)],b=Pc[Math.min(n,i+1)],p=Pc[i],t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),s=nz(cr(Nc[i],t)),x=(j/m*2-1)*W0(i/n),r=[0,1,2].map(k=>p[k]+s[k]*x);L.push(o.fit?o.fit(r,i/n,j/m):r)}G0.push(soft(L,o.soft??2))}return h.grid(n,m,(u,v,i,j)=>G0[j][i],{th:.004,...o})};
const cat=(L,t)=>{const k=clamp(t)*(L.length-1),i=Math.min(L.length-2,Math.floor(k)),f=k-i,g=j=>L[clamp(j,0,L.length-1)];return L[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})};
// her face is a longer oval than the body's: cheeks, jaw and ears come in, eyes, nose and mouth stay. only she has this body
const slim=(P,h)=>{if(P.slim){h.U=P.slim;return}P.slim=h.U;const d=G.BODY,[a,e]=d.vr.head,n=d.n,L=P.L,ey=L.eye[1]/H,mt=L.menton/H,X=(x,y)=>{const s=lerp(.031,.019,smooth(ey-.004,ey-.022,y))*H,k=1-.30*smooth(ey+.020,ey-.008,y)*smooth(mt-.030,mt-.004,y);return Math.abs(x)>s?Math.sign(x)*(s+(Math.abs(x)-s)*k):x};
  for(const V of[P.v,P.sv])for(const q of[0,n])for(let i=(a+q)*3;i<(e+q)*3;i+=3)V[i]=X(V[i],V[i+1]/H);L.ear[0]=X(L.ear[0],L.ear[1]/H);
  // below the eyes the face is shorter, and the painting with it; the neck takes up the difference
  const K=.84,Y=y=>y>ey||y<.846?y:y>mt?ey+(y-ey)*K:y+(ey-mt)*(1-K)*smooth(.846,mt,y);
  for(const V of[P.v,P.sv])for(let i=1;i<n*6;i+=3)V[i]=Y(V[i]/H)*H;for(const k of['nose','lip','chin','ear','nape'])L[k][1]=Y(L[k][1]/H)*H;L.menton=Y(mt)*H;const g=G.FACES.su;g.y=ey+(g.y-ey)*K;g.h*=K;
  // and her waist is narrow. the arms stay as they are
  const bw=h.d.bw,arm=j=>j>2&&j<9?1:0;for(let i=0;i<n*2;i++){const k=i%n*3,w=bw[k+2]/255,s=1-arm(bw[k])*(1-w)-arm(bw[k+1])*w;for(const V of[P.v,P.sv]){const y=V[i*3+1]/H;if(y>.55&&y<.80)V[i*3]*=1-.27*bump(y,.648,.058)*s}}};
const f=MO.su;f.dim=G.bodyDim('su',H,{shw:.138});/* the sheet has her shoulders narrow and sloping */
// The two ends slide sideways when she turns, but each row still hangs below the one above it.
class Tie extends G.PleatCape{
  con(a,b,len,pin){
    super.con(a,b,len,pin);
    if(a-b!==this.C*3)return;
    const p=this.p,k=a+1,y=p[b+1]-(.77-.44*a/p.length)*len;
    if(p[k]>y){p[k]=y;this.o[k]=Math.max(y,this.o[k])}
  }
}
const HG={rows:12,arc:.20,mat:15,edge:.95,hang:1,bz:[.085,.045],c:0x3b322d,c2:0x2f2825};
f.cape=[{...HG,w:.112,h:.80,cols:5,flare:-.15,p2:[.408,-.086],top:[0,.482,-.040],rag:.55,off:.022},{...HG,w:.084,h:.64,cols:4,flare:.05,p2:[.404,-.112],top:[.038,.480,-.036],rag:.7,off:.014},{...HG,w:.084,h:.72,cols:4,flare:.0,p2:[.404,-.112],top:[-.038,.480,-.036],rag:.7,off:.014},
 {cls:Tie,b:2,w:.055,h:.32,cols:4,rows:10,flare:1.01,top:[.017,.105,-.092],p2:[.069,-.102],c:PALE,c2:WH,rag:.26,arc:.048,hang:1.26,off:.012,bz:[.060,.075]},{cls:Tie,b:2,w:.055,h:.425,cols:4,rows:10,flare:1.01,top:[-.017,.105,-.095],p2:[.058,-.111],c:PALE,c2:WH,rag:.26,arc:.035,hang:1.26,off:.016,bz:[.060,.080]}];
// quiet: the feet together and the robe falling straight, the head bowed, one hand before the breast
f.idle=G.calm(G.IDLE.zhen,{fw:-.14,y:0,p:{c:[.045,.12,0]}});
f.peel=0;
f.mk=function(s){const h=G.hum(s),P=h.o;slim(P,h);const c=P.c,L=h.L,U=h.U,sy=c[3][1],ey=c[4][1],hy=c[5][1],by=.657*H,fc=G.FACES.su.s,sk=(fc[0]<<16)+(fc[1]<<8)+fc[2],w1=hex(WH),mul=(x,k)=>x.map(v=>v*k);
  // ---- skin
  const ln=h.hairline({up:.002});h.grid=()=>h;/* her lips are closed: what lies behind them is made below */const HS=h.shade(ln),dk=(y,z)=>{const t=y-.35*(L.chin[2]-z);return[.13*smooth(L.menton+.006*H,L.menton-.010*H,t)+.05*smooth(L.menton-.002*H,L.menton-.012*H,t),.13*smooth(L.menton+.003*H,L.menton-.008*H,t)]},NK=[1,.965,.915];
  /* one soft shadow under the chin, and the neck the colour of the face */h.head(sk,{face:'su',tint:(c,v)=>{const[a,b]=dk(v.r[1],v.r[2]);c=HS(c,v);return c.map((x,i)=>x/(1-a*[.97,1,1][i])*(1-b)*lerp(1,NK[i],clamp(b*6)))}});const nf=v=>clamp(.75*smooth(.22,.80,-v.rn[1])+.55*smooth(.75,.25,v.ao));/* shaded by the same rule as the head, so no seam shows */h.cut('rest',{keep:v=>v.arm>.35?-1:v.y-.80*H,c:v=>{const b=dk(v.r[1],v.r[2])[1],q=nf(v),s=.09*smooth(L.ear[2]+.040*H,L.ear[2]+.012*H,v.r[2]);return hex(sk).map((x,i)=>x*(1-b)*(1-s)*NK[i]*Math.sqrt(1-[.40,.45,.45][i]*q))},mat:M.face,ao:v=>.30+.70*Math.pow(v.ao,.8),uv:v=>[nf(v),0,0]});delete h.grid;h.grid(8,3,(u,v)=>{const a=(u-.5)*2;return[a*L.lip[0]*.96,L.lip[1]+(v-.5)*.0075*H,L.lip[2]-(.0052+.0120*a*a)*H]},{flip:true,c:0x7d5246,mat:M.skin,ao:.8});
  // she looks down: a second lid lowered over the painted eye, with its lashes. at its upper edge it wears the painted skin, so no seam shows
  h.face(0,0);const FZ=h.fz,near=(x,y,rx,ry)=>{h.fz=FZ.filter(t=>t.some((k,i)=>i<3&&Math.abs(P.v[k]-x)<rx&&Math.abs(P.v[k+1]-y)<ry))};/* only the triangles close by are asked, for speed */near(P.eye[0],P.eye[1],.022*H,.016*H);
  {const E=P.eye,x1=E[0],R=P.er*1.02,zm={},zf=(x,y)=>zm[x+'_'+y]??(zm[x+'_'+y]=Math.max(h.face(x,y)??-9,E[2]+Math.sqrt(Math.max(0,R*R-(x-x1)**2-(y-E[1])**2)))),top=u=>.02+.31*Math.pow(Math.sin(PI*Math.pow(u,.85)),.6)+.03*u,low=u=>lerp(-.115,-.050,u)+.065*Math.sin(PI*Math.pow(u,.9));
    for(const q of[-1,1]){const at=(u,y,f)=>{const x=x1*lerp(.50,1.66,u),Y=E[1]+y*x1;return[q*x,Y,zf(x,Y)+f]},lsh=hex(sk).map((x,i)=>x*[1.06,1,.96][i]);
      h.grid(12,5,(u,v)=>at(u,lerp(top(u),low(u),v),.0010*H*smooth(0,.4,v)),{flip:q>0,mat:M.face,ao:1,uv:(u,v)=>[0,0,smooth(.40,.05,v)],c:(u,v)=>lsh.map((x,i)=>x*(1-[.06,.20,.26][i]*v*v))});
      h.grid(12,1,(u,v)=>at(lerp(.02,1.04,u),low(u)+(v?-.022:.034)*(.35+.65*smooth(0,.5,u))*smooth(1.04,.84,u),.0013*H),{flip:q>0,mat:M.skin,ao:1,c:0x1d1411})}}
  // closed lips: the gap in the painted mouth is filled, then drawn as one thin line
  near(0,L.lip[1],.014*H,.010*H);
  {const Y=u=>L.lip[1]+(.0001+.0002*Math.cos(u*PI*2)+.0019*u*u)*H,Z=Array.from({length:13},(_,i)=>{const u=(i/6-1)*.97;let z=-9;for(const k of[-.0024,-.0012,0,.0012,.0024])z=Math.max(z,h.face(u*L.lip[0],Y(u)+k*H)??-9);return z});for(const[w,c,e]of[[.0017,0xb98474,.0002],[.00035,0x6e4438,.0007]])h.grid(12,1,(u,v,i)=>{const a=(u-.5)*2;return[a*L.lip[0],Y(a)+(.5-v)*2*(.0002+w*Math.cos(a*PI2))*H,Z[i]+e*H]},{flip:false,mat:M.skin,ao:1,c})}h.fz=FZ;
  h.hands(sk,{L:'r',R:'g'});
  h.cut('rest',{keep:v=>v.arm>.5?v.s-1.55:-1,c:sk,mat:M.skin});
  // ---- cloth shoes
  h.cut('shell',{keep:v=>v.arm>.4?-1:.052*H-v.y,sub:1,where:v=>v.y<.05,c:PALE,mat:CL,off:v=>.005+.010*smooth(c[11][2]+.10,c[11][2]+.2,v.z)*smooth(0,.02,v.y)});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.020-v.y,.25-v.ny),c:SOLE,off:.0155,mat:M.skin});
  // ---- the bodice, open in a V at the throat
  h.cut('shell',{keep:v=>v.arm>.5?.35-v.s:Math.min(v.y-(by-.03),.845*H-v.y,v.z>0?.800*H+Math.abs(v.x)*1.5-v.y:9),sub:1,where:v=>v.y<by+.16,mat:CL,c:v=>mul(w1,.97),off:v=>.006+.006*bump(v.y,by+.055,.03)*(1+.6*Math.sin(v.a*8+v.y*20))+.003*Math.sin(v.a*6+v.y*25)});
  const T=(a,y,e)=>h.P(1,y,a,e),nr=p=>nz([p[0],0,p[2]-.01*H]);
  // collars. the neck itself is an oval; below the shoulder line the cloth lies on the body
  const nk=(a,y,e)=>{const t=smooth(.848*H,.822*H,y),q=T(a,Math.min(y,.838*H),e),r=[Math.cos(a)*(.0345*H+e),y,.0125*H+Math.sin(a)*(.0365*H+e)];return[lerp(r[0],q[0],t),y,lerp(r[2],q[2],t)]};
  const collar=(q,L0,w,o)=>sash(h,t=>{const[a,y,e]=cat(L0,t),A=q>0?a:PI-a,p=nk(A,y,e);return[p,nz([Math.cos(A),.25+.5*smooth(.835*H,.85*H,y),Math.sin(A)])]},w,{bone:B.ch,...o});
  for(const[q,e]of[[-1,.007],[1,.012]]){collar(q,[[-PI2-.05,.850*H,e],[-.75,.853*H,e],[-.05,.857*H,e],[.55,.846*H,e],[1.02,.828*H,e],[PI2+.02,.800*H,e-.002],[PI2+.30,.782*H,e-.008]],.0190,{c:PALE,mat:CL,n:26,flip:q<0});}
  // ---- black cloth, crossed over the breast
  const F1=(L0,e)=>t=>{const[a,y,k]=cat(L0,t),p=T(a,y,e+(k||0));return[p,nr(p)]},FT=e=>r=>{const m=h.prof(1,r[1]),q=T(Math.atan2(r[2]-m.cz,r[0]-m.cx),r[1],e);return q};
  const seek=(S,x,a0,a1)=>{let m=9,q=0;for(let i=0;i<=60;i++){const a=lerp(a0,a1,i/60),d=Math.abs(S(a)-x);if(d<m){m=d;q=a}}return q},line=(L0,e)=>t=>{const[x,y]=cat(L0,t),Y=y*H,a=seek(a=>T(a,Y,e)[0],x*H,.15,PI-.15),p=T(a,Y,e);return[p,nr(p)]};
  for(const[q,e]of[[-1,.015],[1,.022]])sash(h,line([[.0365,.843],[.024,.803],[0,.757],[-.026,.712],[-.050,.664]].map(([x,y])=>[x*q,y]),e),.0262,{c:BLK,n:20,m:4,fit:FT(e),soft:6,bone:B.ch,flip:q>0});
  const sl=q=>p=>[q,q+1,smooth(ey+.07,ey-.06,p[1])];
  // ---- wide sleeves. the slack hangs at the back of the arm, which is below when the arm is raised
  for(const q of[3,6]){const o=q===3?1:-1,bk=a=>Math.pow(Math.max(0,-Math.sin(a)),1.3),rt=tears(q*7,12),y1=.480*H,rw=[[sy-.030*H,a=>.006],[sy-.060*H,a=>.008+.004*bk(a)],[lerp(sy,ey,.7),a=>.012+.012*bk(a)],[ey,a=>.016+.030*bk(a)],[lerp(ey,hy,.45),a=>.021+.052*bk(a)],[lerp(ey,hy,.8),a=>.024+.074*bk(a)],[y1,a=>.027+.090*bk(a)]];
    const fold=(a,v)=>(.0105*Math.sin(a*5+v*3+q)+.005*Math.sin(a*9-v*7))*smooth(.1,.75,v);
    h.wrap(q,rw,{seg:34,fine:2,bone:sl(q),c:(u,v)=>mul(w1,1-.15*smooth(.15,-.9,Math.sin(u*TAU*5+v*3+q)+.5*Math.sin(u*TAU*9-v*7))*smooth(.1,.5,v)),mat:CL,cb:WH3,disp:fold,dy:(a,v,u)=>-(.030*H*bk(a)*smooth(.7,1,v)+(v>.99?.062*rt(u):0)),ao:(u,v)=>.7+.3*smooth(0,.3,v)});
    const RW=rw.map(([y,e])=>[y,e(PI2),e(-PI2)-e(PI2)]),rl=(u,v)=>{const a=u*TAU,t=.852+.012*v,[y,e0,e1]=cat(RW,t);return h.P(q,y-.030*H*bk(a)*smooth(.7,1,t),a,e0+e1*bk(a)+fold(a,t)+.0022)};h.grid(34,1,rl,{close:true,flip:true,bone:sl(q),c:RED,mat:CL})}
  // ---- the short cape, torn, two layers of it
  const D=drape(h,{top:.846*H,bot:.62*H,cz:.012*H,r0:.046*H}),cb=p=>[B.ch,p[0]>0?B.uL:B.uR,smooth(.050*H,.140*H,Math.abs(p[0]))*.85*smooth(.85*H,.80*H,p[1])],A0=.80,A1=PI-.80-TAU;
  for(const[k,e0,hem,se]of[[1,.010,.692,5],[0,.018,.722,11]]){const tr=tears(se,17),wv=tears(se+1,9);
    h.grid(k?60:84,k?4:8,(u,v,i,j)=>{const sl=.08*smooth(.30,0,v),a=lerp(A0-sl,A1+sl,u),fr=smooth(.10,0,Math.min(u,1-u)),y=(hem+.008*wv(u)-.046*tr(u)-.006*fr)*H,S=D.s(a,y),e=e0+.006*(k?0:1)*v+(k?.75:1)*(.012*Math.sin(a*9)+.006*Math.sin(a*17+1))*smooth(.08,.8,k?.45+.55*v:v)*(1-.7*bump(a,-PI2,1.0));const p=D.at(a,S*(k?.45+.55*v:v),e);if(!v&&!k){const g=.005+.008*bump(Math.sin(a),0,.45);p[0]*=.92;p[2]=.012*H+(p[2]-.012*H)*.92;p[1]+=(g-.010*smooth(.045,0,Math.min(u,1-u)))*H}if(!k&&Math.sin(a)<-.25&&!(i%3)&&!(j%2))h.bk.push([p,cb(p)]);return p},{c:(u,v)=>{const a=lerp(A0,A1,u);return mul(w1,(k?.86:1.0)*(1+.06*smooth(.8,1,v))*(1-.16*smooth(.1,-.9,Math.sin(a*9)+.6*Math.sin(a*17+1))*smooth(.05,.6,v)))},mat:CL,cb:WH3,th:.004,bone:cb,ao:(u,v)=>k?.55+.2*v:1})}
  // the black cloth goes on over it, behind, and crosses again
  const back=(L0,e)=>t=>{const[x,y]=cat(L0,t),Y=y*H,a=seek(a=>D.at(a,D.s(a,Y),e)[0],x*H,-.12,.12-PI),S=D.s(a,Y),g=e*(.72+.28*smooth(0,.25,t)),p=D.at(a,S,g),p2=D.at(a,S,g+.02);h.bk.push([[p[0],p[1],p[2]-.004],B.ch]);return[p,nz([0,1,2].map(i=>p2[i]-p[i]))]};
  for(const[q,e]of[[1,.029],[-1,.036]])sash(h,back([[.060,.843],[.050,.824],[.028,.784],[0,.736],[-.022,.704],[-.042,.670]].map(([x,y])=>[x*q,y]),e),.0262,{c:BLK,n:24,m:3,soft:7,bone:B.ch,flip:q>0});
  // threads that hang from the torn edges
  const thread=(p,l,b)=>h.lock([p,[p[0]+.004,p[1]-l*.5,p[2]],[p[0]-.002,p[1]-l,p[2]+.002]],t=>.0013*(1-.5*t),{c:WH2,mat:M.skin,uv:null,d:.9,m:3,n:3,bone:b});
  for(const[a,l]of[[.52,.075],[.22,.05],[-.35,.07],[PI-.45,.06],[PI-.05,.08],[PI+.42,.055]]){const y=.690*H;thread(D.at(a,D.s(a,y),.022),l,cb)}
  // ---- the skirt: one to the ground, and what is left of three others over it. narrow at the hips, straight in front, wide behind at the hem
  const SY=by-.018,HM=.022*H,F0=[[.0535,.049,.032],[.071,.054,.031],[.088,.059,.027],[.103,.066,.023],[.116,.074,.019],[.126,.081,.015],[.134,.087,.012]],// half width, half depth, middle, from the waist to the hem
    fold=(a,t)=>{const q=a*8.5+Math.sin(a*2.3+.6)*1.1+.6;return Math.sin(q*2+Math.sin(q*2)*.7)*.62+Math.sin(q*3.3+1.7+t*1.1)*.38},
    skin=(a,y,lay)=>{const t=clamp((SY-y)/(SY-HM)),[w,d,m]=cat(F0,t),r=1/Math.sqrt((Math.cos(a)/w)**2+(Math.sin(a)/d)**2),R=r*H+lay+(.004+.024*Math.pow(t,.7))*fold(a,t);return[Math.cos(a)*R,y,m*H+Math.sin(a)*R]},
    /* below the knee the cloth goes with the shin, or a raised thigh would carry the hem up like a bell */legs=p=>{const lf=p[0]>0,k=p[1]>c[10][1];return[B.hip,k?(lf?B.tL:B.tR):(lf?B.sL:B.sR),smooth(SY-.05,.34*H,p[1])*.68*smooth(0,.10,Math.abs(p[0]))]},lit=y=>1+.22*smooth(.8,.05,y),OV=[];
  // each piece is shaded where the one above it ends, so they are made from the outside in
  const cloth=(a0,a1,y1,lay,k,o={})=>{const n=o.seg||Math.round(Math.abs(a1-a0)*16),F=(x,t)=>typeof x==='function'?x(t):x,A=(u,v)=>lerp(F(a0,v),F(a1,v),u),ab=OV.slice();
    h.grid(n,o.rows||12,(u,v)=>{const y=lerp(SY,y1(u),v);return skin(A(u,v),y,lay*(.3+.7*smooth(0,.1,v)))},{c:(u,v,p)=>{const a=A(u,v);let q=1;for(const[b0,b1,f]of ab){const w=((a-b0)%TAU+TAU)%TAU;if(w<b1-b0){const g=f(w/(b1-b0))-p[1];if(g>-.02)q=Math.min(q,1-.30*smooth(.12,.01,g))}else if(b1-b0<.5){/* beside a hanging end too */const d=Math.min(w-(b1-b0),TAU-w);if(d<.09&&p[1]>f(w>PI?0:1))q=Math.min(q,.66)}}return mul(w1,k*q*lit(p[1])*(1+.06*smooth(.9,1,v)))},mat:CL,cb:o.th?WH3:null,flip:true,th:o.th||0,ao:(u,v,p)=>1-.62*smooth(.1,-.8,fold(A(u,v),(SY-p[1])/(SY-HM)))*smooth(.02,.3,v),bone:legs,close:!!o.close});if(!o.close)OV.push([F(a0,.8),F(a1,.8),y1])};
  const pan=(a0,a1,L0,lay,k,seed,o={})=>{const n=Math.round(Math.abs(a1-a0)*(o.tn||3)),r=tears(seed,n);cloth(a0,a1,u=>(cat(L0,u)[0]-.050*r(u))*H,lay,k,o)};
  // the ends of the sash
  for(const[a0,a1,y,l,sd,k]of[[PI2-.26,PI2+.06,.345,.040,31,1.04],[PI2+.03,PI2+.33,.460,.046,34,1.05],[PI2-.55,PI2-.24,.285,.043,32,1.06],[PI2-.84,PI2-.52,.41,.036,33,1.03]]){const r=tears(sd,5);cloth(t=>a0+.08*t,t=>a1-.08*t,u=>(y-.034*r(u)+.03*(u-.5))*H,l,k,{seg:6,rows:8})}
  pan(PI2+.16,PI2+1.35,[[.615],[.575],[.545],[.53],[.58]],.040,1.03,24,{rows:4});
  pan(PI2+.10,PI*1.52,[[.43],[.395],[.33],[.275],[.28],[.36],[.43],[.41]],.028,1.0,23,{rows:9});
  pan(-1.62,PI2-.62,[[.47],[.41],[.35],[.30],[.36],[.42],[.40],[.45]],.026,1.0,25,{rows:9});
  pan(PI2+.55,PI*1.40,[[.200],[.140],[.085],[.070],[.11],[.24],[.28]],.013,.96,21,{rows:13});
  pan(-1.45,PI2-.50,[[.23],[.18],[.155],[.21],[.27],[.26],[.34]],.014,.97,22,{rows:13});
  {const r=tears(3,20);cloth(0,TAU,u=>(.060-.030*r(u%1))*H,0,.97,{seg:88,rows:15,close:true})}
  for(const[a,y,l]of[[.35,.30,.10],[1.25,.36,.07],[2.2,.31,.09],[3.0,.12,.08],[-.5,.33,.11],[-1.9,.30,.08],[4.0,.10,.07]])thread(skin(a,y*H,.030),l,legs);
  // ---- the belt: a cloth wound round three times, and a buckle of bronze and grey stone
  const bt=(y,w,e,k)=>h.wrap(1,[[y+w,e-.006],[y+w*.7,e],[y-w*.7,e+.001],[y-w,e-.006]],{seg:44,mat:CL,c:mul(w1,k),ao:.95,disp:a=>.0025*Math.sin(a*7+y*50)});
  bt(by+.022,.0125,.012,1.0);bt(by+.001,.0135,.014,.95);bt(by-.021,.0125,.015,1.01);
  {const z=h.P(1,by,PI2,.022)[2]+.004,bw=.034,bh=.0225,rr=(g,n=28)=>Array.from({length:n+1},(_,i)=>{const a=i/n*TAU+PI/4,c0=Math.cos(a),s0=Math.sin(a),k=1/Math.pow(Math.pow(Math.abs(c0),5)+Math.pow(Math.abs(s0),5),.2);return[c0*k*(bw+g),by+s0*k*(bh+g),z-.35*c0*c0*k*k*bw*bw]}),bn=[B.hip,B.ch,.4],R0=rr(0);
    h.lock(R0,()=>.0056,{c:BRZ,mat:M.metal,uv:()=>[.6,0,1],d:.9,m:6,n:32,up:[0,0,1],bone:bn});h.grid(28,2,(u,v,i)=>{const p=R0[i],k=[1,.80,0][Math.round(v*2)];return[p[0]*k,by+(p[1]-by)*k,z+[.001,.0052,.0062][Math.round(v*2)]]},{close:true,c:(u,v)=>mul(hex(STONE),v<.3?.8:1.05),mat:M.bone,bone:bn})}
  // a tag of plain wood on a cord, at her left hip
  {const a=PI2-.92,p=h.P('legs',.60*H,a,.075),q=h.P(1,by+.02,a+.06,.022),bn=[B.hip,B.tL,.22],t=nz([Math.cos(a),0,Math.sin(a)]),x=[t[2],0,-t[0]],w=.024,l=.112,y0=.612*H;
    h.lock([q,[p[0],lerp(q[1],y0,.5),p[2]],[p[0],y0+.008,p[2]]],()=>.0045,{c:CORD,mat:M.skin,d:1,m:5,n:7,uv:null,bone:bn});h.lock([[p[0],y0+.012,p[2]],[p[0]+x[0]*.008,y0-.002,p[2]+x[2]*.008],[p[0],y0-.016,p[2]]],()=>.0045,{c:CORD,mat:M.skin,d:1,m:5,n:5,uv:null,bone:bn});
    const n0=s.k.single.n,b=s.k.single;s.k.box(0,0,0,w*2,l,.014,WOOD,M.wood,{j:0});for(let i=n0;i<b.n;i++){const[X,Y,Z]=[b.p[i*3],b.p[i*3+1],b.p[i*3+2]],[nx,ny,nZ]=[b.nr[i*4],b.nr[i*4+1],b.nr[i*4+2]];b.p[i*3]=p[0]+x[0]*X+t[0]*Z;b.p[i*3+1]=y0-l+Y;b.p[i*3+2]=p[2]+x[2]*X+t[2]*Z;b.nr[i*4]=x[0]*nx+t[0]*nZ;b.nr[i*4+2]=x[2]*nx+t[2]*nZ;s.b.push(...bn)}}
  // ---- hair, parted in the middle, half of it tied up under the band
  const kb=[0,L.eye[1]+.016*U,L.back-.012*U];
  h.cap(ln,{to:kb,c:HAIR,sub:0,off:v=>(.0040+.0060*smooth(.048,.068,(v.r[1]-L.eye[1])/U)+.003*smooth(.02,-.03,(v.r[2]-L.ear[2])/U))*U*(.80+.20*smooth(0,.007*U,Math.abs(v.r[0])+Math.max(0,L.ear[2]-.02*U-v.r[2]))),n:34,rough:.3});
  for(const q of[-1,1]){for(let i=0;i<12;i++){const t=i/11,a=lerp(.60,2.35,t),A=[q*.0020*U,L.eye[1]+.02*U+Math.sin(a)*.060*U,L.ear[2]+.004*U+Math.cos(a)*.062*U],b=lerp(.42,2.75,Math.pow(t,.8)),C=[q*Math.max(.004,Math.sin(b)*.052)*U,L.eye[1]+lerp(.034,.020,t)*U,L.ear[2]+(-.004+Math.cos(b)*.056)*U];h.comb(A,C,u=>(.0080-.0015*t)*U*(.30+.70*smooth(0,.35,u)),{solid:1,c:[HAIR,HAIR2,0x2f2825][i%3],lift:u=>.0036+.0076*smooth(.85,.45,u)*lerp(smooth(-.1,.45,u),smooth(-.5,.3,u),t)+.0008*Math.sin(i*2.3)*(1-u),d:.13,n:8,m:4})}
    // under the band: drawn from the temple over the top of the ear to the back
    for(let i=0;i<7;i++){const t=i/6;h.comb(h.at(q*lerp(.031,.048,Math.pow(t,.6)),lerp(.029,.010,t),lerp(.055,-.004,t)),[q*lerp(.006,.032,t)*U,L.eye[1]+lerp(.004,-.026,t)*U,L.back+lerp(-.002,.012,t)*U],u=>.0074*U*(.12+.88*smooth(0,.4,u))*(1-.30*u),{solid:1,c:[HAIR,HAIR2][i%2],lift:u=>.0026+.0016*Math.sin(u*PI*.8)+.0006*(i%2),d:.14,sag:-.05*(1-t),n:9,m:4})}}
  // from the ears down it is drawn back, behind the shoulders
  h.grid=(a,b,F,o)=>{delete h.grid;return h.grid(a,b,(...q)=>{const p=F(...q),t=smooth(.915*H,.840*H,p[1]);return[p[0]*(1-.12*t),p[1],lerp(p[2],Math.min(p[2],-.034*H+.25*(p[2]+.034*H)),t)]},o)};h.curtain(.800*H,.812*H,{c:HAIR,top:-.006,a:1.28,e:.010,jag:2,over:[.822*H,.030]});delete h.grid;
  // over its lower edge the hair goes on in long strands that draw together on her back
  for(const[x0,x1,y1,w,k]of[[-.040,-.022,.715,.0100,HAIR2],[.040,.021,.700,.0100,HAIR],[-.029,-.015,.665,.0110,HAIR],[.028,.013,.680,.0110,HAIR2],[-.015,-.006,.640,.0110,HAIR2],[.014,.006,.625,.0110,HAIR],[0,0,.655,.0115,0x2f2825]]){const A=[],nn=9;for(let i=0;i<=nn;i++){const t=i/nn,y=lerp(.878,y1,t)*H,x=lerp(x0,x1,smooth(.1,1,t))*H,yd=Math.min(y,.826*H),a=seek(a=>D.at(a,D.s(a,yd),.039)[0],x,-.12-PI2*.3,.12-PI+PI2*.3);A.push([x,y,lerp(-.030*H,D.at(a,D.s(a,yd),.039+.0015*(k===HAIR))[2],Math.pow(smooth(.885*H,.795*H,y),.8))])}h.lock(A,t=>w*H*smooth(-.03,.25,t)*Math.pow(1-t,.6)+.0006,{c:k,d:.16,solid:1,n:9,m:4,up:[0,.15,-1],bone:p=>[B.hd,B.ch,smooth(.880*H,.835*H,p[1])]})}
  // loose strands at the temples
  // each hangs from the edge of the band along the side of the face: [angle from the side to the front, height, stand-off]
  for(const q of[-1,1]){const S=(Q,w,c=HAIR)=>{const N=[];h.lock(Q.map(([a,y,e])=>{const Y=L.eye[1]+y*U,A=q>0?a:PI-a,r=h.R(2,Math.max(Y,L.lip[1]-.004*H),A)+e*U,m=h.prof(2,Math.max(Y,L.lip[1])),k=nz([Math.cos(A),.1,Math.sin(A)]);N.push(k);return[Math.cos(A)*r,Y,m.cz+Math.sin(A)*r]}),t=>w*U*(.55+.45*smooth(0,.2,t))*Math.pow(Math.max(0,1-t),.5)+.0002,{c,d:.3,n:12,m:5,up:v=>N[Math.min(N.length-1,Math.round(v*(N.length-1)))]})};
    S([[.89,.028,.002],[.77,.012,.003],[.65,-.002,.004],[.57,-.025,.006],[.55,-.043,.007]],.00105,HAIR2);
    S([[.75,.027,.002],[.60,.011,.003],[.53,-.005,.004],[.47,-.023,.005],[.38,-.042,.006]],.0016);
    S([[.42,.022,.002],[.34,.004,.003],[.22,-.014,.004],[.17,-.034,.003],[.21,-.056,.005]],.0011)}
  // hair that falls behind the ears and before the shoulder
  for(const q of[-1,1])for(const[P,w,c]of[[[[.044,.006,-.004],[.0510,-.014,-.012],[.0530,-.040,-.020],[.0525,-.066,-.034],[.0500,-.092,-.052],[.0470,-.116,-.066]],.0056,HAIR],[[[.042,.004,-.018],[.0510,-.020,-.024],[.0530,-.050,-.034],[.0510,-.082,-.050],[.0470,-.120,-.070]],.0080,HAIR2]])h.wisp(P.map(([x,y,z])=>[q*x,y,z]),w,c);
  // ---- the band of mourning, folded over itself, knotted behind
  const hz=h.prof(2,L.eye[1]+.03*U).cz,HR=a=>{let m=0;for(let i=-3;i<=3;i++)for(const y of[.022,.034,.046])m=Math.max(m,h.R(2,L.eye[1]+y*U,a+i*.09)*(1-Math.abs(i)*.012));return m};
  for(const[y0,w,e,ti,ph,k]of[[.0292,.0058,.0052,.0012,.4,.93],[.0398,.0059,.0058,-.0012,2.2,.96],[.0345,.0058,.0076,.0032,1.1,1.02]])h.grid(56,4,(u,v)=>{const a=-PI2+u*TAU,sa=Math.sin(a),k0=smooth(-.97,-.70,sa),x=v*2-1,yy=L.eye[1]+(lerp(-.0185,0,smooth(-1,.9,sa))+.0345+(y0-.0345+ti*Math.sin(a*1+ph)+.0010*Math.sin(a*4+ph*3))*lerp(.55,1,k0)-x*w*lerp(.72,1,k0))*U,r=HR(a)+(e+.0026+.0040*smooth(.75,-.2,sa)+.0010*Math.cos(x*1.5)+.0006*Math.sin(a*7+x*2+ph))*U;return[Math.cos(a)*r,yy,hz+Math.sin(a)*r]},{close:true,flip:true,th:.0035,bone:B.hd,mat:CL,c:(u,v)=>mul(hex(PALE),k*(1-.10*bump(v,.35+.1*Math.sin(u*TAU*2+ph),.10)))});
  const kp=[0,L.eye[1]+.0165*U,hz-HR(-PI2)-.0075*U];h.grid(14,8,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,g=1+.10*Math.cos(a*5+v*2);return[kp[0]+Math.cos(a)*Math.cos(e)*.0078*U*g,kp[1]+Math.sin(e)*.0100*U,kp[2]-Math.sin(a)*Math.cos(e)*.0072*U*g]},{close:true,flip:true,mat:CL,c:PALE,bone:B.hd});
};
}
