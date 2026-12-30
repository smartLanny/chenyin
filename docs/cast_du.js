// 渡, who brings boats in through the fog. Straw, oilcloth and rope cut on the body of body.js after design/cast/cy-du
'use strict';
{
const{B,M,W,PAL,F}=G.parts,{nz}=G.sculpt,H=1.96,PI2=PI/2,OLD=()=>[1,0,1];
Object.assign(PAL.du,{coat:0x535249,in:0x4b4846,cape:0xa08058,cape2:0x7c613f,trim:0xa98a5c,robe:0x46515e});
const HAT=0x4b4a47,HAT2=0x2b2826,GOLD=0xb08a52,EDGE=0xa5875c,CLOTH=0x7a7561,LEA=0x6a4d38,LEA2=0x8a6e4e,BRASS=0xb58f56,IRON=0x75685d,WOOD=0x5c4636,BAG=0xb9a990,CUFF=0xbcab98,STRAW=0xbb9d76,HAIR=0x2f2a28,HAIR2=0x3b3431;
const col=c=>typeof c==='number'?hex(c):c,bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),mul=(c,k)=>col(c).map(x=>x*k),mixc=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
const dull=(b,n0,k)=>{for(let i=n0;i<b.n;i++)if((b.c[i*4+3]>>4)===M.metal)b.l[i*4]=k};
// a row of a table by its first number, smoothly
const tab=(T,x)=>{const s=T[1][0]>T[0][0]?1:-1;let i=0;while(i<T.length-2&&(x-T[i+1][0])*s>0)i++;const a=T[i],b=T[i+1],t=clamp((x-a[0])/(b[0]-a[0]));return a.map((v,k)=>lerp(v,b[k],t))};
// twisted rope along points
const rope=(h,P,w,o={})=>{const n=o.n||P.length*3,k=o.k||n/3.2,c=col(o.c??STRAW);return h.lock(P,()=>w,{m:6,n,d:1,uv:null,mat:M.skin,f:(u,v)=>.80+.20*Math.cos((u-v*k)*TAU*2),bone:o.bone,...o,c:(u,v)=>{const q=Math.cos((u-v*k)*TAU*2);return c.map(x=>x*(.74+.30*q))}})};
// ---------- the surface skirts hang on: the widest reach of the body above each height, then wider towards the hem
const hang=(h,o)=>{const{y0,y1,fx,fz,fb,amp=.012,folds=9,ph=0,fp=1}=o,mem=new Map(),cz0=h.prof('legs',y0).cz,cz1=h.prof('legs',y0-.1).cz,N=20;
  const hull=k=>{let r=mem.get(k);if(!r){r=[];let m=0;const a=k/80*TAU;for(let j=0;j<=N;j++){m=Math.max(m*.999,h.R('legs',Math.max(lerp(y0,y1,j/N),.30*H),a));r.push(m)}mem.set(k,r)}return r};
  return(a,y,e=0)=>{const t=clamp((y0-y)/(y0-y1)),q=((a/TAU%1)+1)%1*80,k=Math.floor(q),f=q-k,A=hull(k%80),C=hull((k+1)%80),u=t*N,i=Math.min(N-1,Math.floor(u)),g=u-i,r0=lerp(lerp(A[i],A[i+1],g),lerp(C[i],C[i+1],g),f),sx=Math.cos(a),sz=Math.sin(a),fl=Math.pow(t,fp),w=a*folds+ph,wv=Math.sin(w+Math.sin(w)*.5)*.75+Math.sin(w*.53+1.7)*.35;
    const r=r0+e+fl*(fx*sx*sx+(sz>0?fz:fb)*sz*sz)+amp*Math.pow(t,.7)*wv,p=[sx*r,y,lerp(cz0,cz1,smooth(0,.3,t))*(1-fl*.4)+sz*r];p.w=wv*Math.min(1,t*3);return p}};
// the anchor keeps its shape; its iron loses the polish and most of the blue
{const w0=W.anchor;W.anchor=(s,g)=>{const b=s.k.single,n=b.n,r=w0(s,g);dull(b,n,150);for(let i=n;i<b.n;i++)if((b.c[i*4+3]>>4)===M.metal&&b.c[i*4+2]>b.c[i*4]){const m=(b.c[i*4]+b.c[i*4+1]+b.c[i*4+2])/3;b.c[i*4]=m*1.04;b.c[i*4+1]=m*.99;b.c[i*4+2]=m*.94}return r}}
F.du.dim=G.bodyDim('du',H);F.du.cape=null;
// ---------- where the lamp hangs from (off the chest) and where the gun hangs on the strap (off the hips)
const LAMP=[.372,.862,-.215],GUN=[.150,.190,.175],tA=V3(),tB=V3(),qA=new THREE.Quaternion(),qB=new THREE.Quaternion(),qC=new THREE.Quaternion(),q1=new THREE.Quaternion(),XA=V3(1,0,0),EU=new THREE.Euler();
{const E0=F.du.extra;F.du.extra=(r,dt)=>{E0(r,dt);const P=r.pos,Q=r.q,g=r.gunK||0;P[16].copy(tA.set(...LAMP).applyQuaternion(Q[1])).add(P[1]);
  // the barrel lies on the thigh and is pushed forward by it
  qB.copy(Q[0]).conjugate().multiply(Q[9]);q1.identity().slerp(qB,.62);qA.copy(Q[0]).multiply(q1).multiply(qC.setFromEuler(EU.set(1.60,-.10,.16)));tA.set(...GUN).applyQuaternion(Q[0]).add(P[0]).add(tB.set(0,-.036,.115).applyQuaternion(qA));
  qB.setFromAxisAngle(XA,-(r.gunP||0));P[17].copy(tA).lerp(tB.copy(P[5]).add(tA.set(0,-.03,.03)),g);Q[17].copy(qA).slerp(qB,g)}}
F.du.mk=function(s,p){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,f=G.FACES.du.s,sk=(f[0]<<16)+(f[1]<<8)+f[2],own=p.hd!==2,mask=!p.hd,Y=s.d.hip+s.d.wst,ye=L.eye[1],ze=L.ear[2],robe=col(p.robe??0x46515e),coat=col(p.coat),tr=col(p.in),wC=h.wt(1,{});
  // ---- skin. what hat and cloth hide is left out
  const ln=h.hairline({peak:.002,up:.002});
  h.head(sk,{face:'du',neck:mask?.846*H:.80*H,tint:h.shade(ln),keep:v=>Math.min(own?Math.min(ye+.062-v.r[1],.014-ln(v)):9,mask?Math.max(v.r[1]-(ye-.062),ye+lerp(-.068,-.158,(v.r[2]+.06)/.11)-v.r[1]):9)});
  // weathered hands: less red than the face, the sinews of the forearm and the backs of the fingers drawn by light and shade
  const sl=col(sk),sg=(sl[0]+sl[1]+sl[2])/3,sH=sl.map(x=>lerp(sg,x,.74));
  for(const[q,k]of[[1,'r'],[-1,'g']])h.cut('hand',{pose:k,sides:[q],mat:M.skin,off:0,smooth:0,c:v=>sH.map((x,i)=>x*[.95,.92,.90][i]*(.60+.42*v.ao)*(1-.10*smooth(.2,1,Math.sin(v.y*150))))});
  h.cut('rest',{keep:v=>v.arm>.4?v.s-1.40:-1,c:v=>mul(sH,.93-.15*smooth(.1,1,Math.sin(v.a*5+v.s*3))-.10*smooth(.2,-1,Math.sin(v.a))),mat:M.skin,ao:v=>.35+.65*v.ao});
  // a point on the front of the trunk by its x
  const front=(x,y,e=0)=>{let a=PI2-x/.15;for(let i=0;i<6;i++){const r=h.R(1,y,a)+e;a=PI2-Math.asin(clamp(x/r,-.98,.98))}const r=h.R(1,y,a)+e;return[Math.cos(a)*r,y,h.prof(1,y).cz+Math.sin(a)*r]};
  // ---- trousers: wide, gathered under the knee
  const kb=.292;h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-kb,.855-v.y),sub:1,where:v=>v.y<.46,c:v=>tr.map(x=>x*(1-.42*bump(v.y,kb,.022))*(1-.20*smooth(.2,1,Math.sin(v.a*7+Math.sin(v.y*26+v.a)*1.1))*smooth(.62,.34,v.y))),off:v=>{const y=v.y,o=.80+.20*Math.cos(v.a)-.70*Math.max(0,-Math.sin(v.a));return .010+.010*smooth(.90,.55,y)*o+.024*o*bump(y,.352,.042)-.012*smooth(.335,kb,y)+.0065*Math.sin(v.a*7+Math.sin(y*26+v.a)*1.1)*smooth(.62,.34,y)*smooth(kb,kb+.03,y)+.005*Math.sin(y*46+v.a*2.3)*bump(y,.36,.06)}});
  // ---- cloth wound round the shins
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(kb+.012-v.y,v.y-.045),sub:1,where:v=>v.y<.25&&v.y>.12&&v.z>-.03,c:v=>mul(tr,(1-.26*smooth(.1,1,Math.sin(v.y*70+Math.sin(v.a*1.6)*1.5)))*1.02),off:v=>.013+.005*Math.sin(v.y*70+Math.sin(v.a*1.6)*1.5)+.004*bump(v.y,.115,.04),ao:v=>.6+.4*v.ao});
  // ---- shoes plaited of straw: a cap of strands over the toes, a low wall round the heel, a corded sole
  const st=mixc(col(p.cape),[1,.96,.88],.30);h.cut('shell',{keep:v=>v.arm>.4?-1:.050-v.y,c:v=>st.map(q=>q*(.80-.16*Math.sin(v.y*330))),off:v=>v.ny<-.6?.003:.014,mat:M.skin});
  for(const q of[9,12]){const wb=h.wt(q,{}),o=q===9?1:-1,ring=(y,e,n=18,y2=0)=>{const R=[];for(let i=0;i<=n;i++){const a=PI2+i/n*TAU;R.push(h.P(q,y+y2*Math.sin(a),a,e))}return R};
    for(const[y,e,w]of[[.011,.019,.0090],[.029,.022,.0090]])rope(h,ring(y,e,20),w,{n:21,k:7,m:4,bone:wb,c:st});
    {const zA=c[11][2]+.088,cx=c[q+2][0],yA=.102,n=22,F1=1.75,cap=(u,v,e=0)=>{const f1=(u*2-1)*F1,rm=h.P(q,.030,PI2+f1,.022+e),k=Math.sin(f1/F1*PI2),a=[cx+k*.040,yA-.016*k*k+e,zA-.012+.018*(1-k*k)],m=[lerp(a[0],rm[0],.85),yA-.012-.014*k*k+e,lerp(a[2],rm[2],.80)],t=v;return[0,1,2].map(i=>a[i]*(1-t)*(1-t)+2*m[i]*t*(1-t)+rm[i]*t*t)};
      h.grid(n,5,(u,v,i)=>cap(u,v,i%2?.0022:-.0010),{flip:false,c:(u,v)=>mul(st,(Math.round(u*n)%2?1.02:.62)*(v>.9?.8:1)),mat:M.skin,bone:wb,ao:.95});const E0=[];for(let i=0;i<=10;i++)E0.push(cap(i/10,.03,.008));rope(h,E0,.0062,{n:14,k:5,m:4,bone:wb});
      const E1=[cap(0,.30,.006)];for(let i=0;i<=8;i++)E1.push(h.P(q,.054,PI2-F1-(TAU-2*F1)*i/8,.022));E1.push(cap(1,.30,.006));rope(h,E1,.0062,{n:22,k:7,m:4,bone:wb})}
    // rope under the knee, rope crossed behind the ankle and tied in front
    rope(h,ring(.281,.024,14),.0080,{n:21,k:7,m:5,bone:wb});rope(h,ring(.266,.021,14,.004),.0072,{n:21,k:7,m:5,bone:wb});
    const F0=(a,y,e=.021)=>h.P(q,y,a,e),kn=F0(PI2-o*.12,.186,.026);
    for(const d of[1,-1]){const R=[];for(let i=0;i<=14;i++){const t=i/14,a=PI2+t*TAU;R.push(F0(a,.186+d*.021*Math.sin(t*TAU)*(1-.35*Math.cos(t*TAU)),.022))}h.lock(R,()=>.0056,{c:STRAW,mat:M.skin,uv:null,d:.75,m:4,n:20,bone:wb})}
    const T=(L0,w=.0048)=>h.lock(L0.map(([x,y,z])=>[kn[0]+o*x,kn[1]+y,kn[2]+z]),()=>w,{c:STRAW,mat:M.skin,uv:null,d:.7,m:5,n:7,bone:wb});T([[0,0,.002],[-.018,.016,.010],[-.036,.006,.004],[-.020,-.004,.006],[0,0,.006]]);T([[0,0,.002],[.016,.015,.010],[.032,.006,.002],[.018,-.003,.006],[0,0,.006]]);T([[0,0,.004],[-.010,-.024,.012],[-.022,-.056,.012],[-.030,-.080,.020]]);T([[0,0,.004],[.006,-.026,.012],[.006,-.050,.014],[.013,-.066,.018]]);
    h.lock([[kn[0]-.008,kn[1],kn[2]+.004],[kn[0]+.008,kn[1],kn[2]+.004]],()=>.0085,{c:STRAW,mat:M.skin,uv:null,d:.9,m:6,n:3,bone:wb})}
  // ---- the robe: trunk and sleeves
  const fd=v=>Math.sin(v.y*21+v.x*17+Math.sin(v.x*31)*.8);
  h.cut('shell',{keep:v=>v.arm>.5?Math.min(1.42-v.s,v.s-.55):Math.min(v.y-.600*H,.845*H-v.y,Math.max(1.33-v.y,Math.min(v.z-.02,.19-Math.abs(v.x)))),sub:1,where:v=>v.arm>.5?v.s>.98:v.z>.07&&Math.abs(v.x)<.13&&v.y>.69*H&&v.y<.81*H,c:v=>v.arm>.5?robe.map(x=>x*(1-.30*smooth(.1,1,Math.sin(v.s*24+Math.sin(v.a+.5)*1.4)))):v.z<.02||Math.abs(v.x)>.17?mul(coat,.8):robe.map(x=>x*(1-.24*smooth(.2,1,fd(v)))),off:v=>v.arm>.5?.010+(.018*smooth(.9,1.2,v.s)+.009*Math.sin(v.s*24+Math.sin(v.a+.5)*1.4)*smooth(.85,1.1,v.s))*smooth(1.40,1.28,v.s):.008+.004*fd(v)*smooth(.80*H,.74*H,v.y)});
  // sleeves turned back, the lining outside
  for(const q of[3,6]){const y0=c[4][1]-.40*s.d.fl+.004,R=[[y0+.012,.010],[y0+.018,.021],[y0+.004,.025],[y0-.022,.024],[y0-.046,.021],[y0-.054,.015],[y0-.046,.004]];h.wrap(q,R,{seg:18,c:(u,v)=>mul(CUFF,1-.16*Math.max(0,Math.sin(u*TAU*4+v*5))),bone:h.wt(q,{}),ao:.95,disp:(a,v)=>.0035*Math.sin(a*4+v*5)})}
  // collars: a pale one, the blue one over it, and the edge that crosses the chest
  {const ell=(a,X,F0,K)=>{const x=Math.cos(a),z=Math.sin(a);return 1/Math.pow(Math.pow(Math.abs(x)/X,2.2)+Math.pow(Math.abs(z)/(z>0?F0:K),2.2),1/2.2)},col0=(d,up,c)=>h.grid(26,3,(u,v)=>{const a=-PI2+u*TAU,s0=Math.sin(a),yt=(s0>0?lerp(1.704,1.640,smooth(.1,1,s0)):lerp(1.704,1.722,-s0))+up,yb=s0>0?lerp(1.655,1.598,smooth(0,1,s0)):1.655,r=lerp(ell(a,.078,.088,.066),ell(a,.128,.098,.092),v*v)-d;return[Math.cos(a)*r,lerp(yt,yb,v),.008+Math.sin(a)*r]},{close:true,flip:true,c,bone:p=>[B.ch,B.hd,.35*smooth(1.66,1.72,p[1])]});col0(.009,.012,0xa39a8c);col0(0,0,mul(robe,.92));
    const band=(Q,e)=>{const n=Q.length-1;h.grid(2,n,(u,v,i,j)=>{const[x,y]=Q[j],a=Q[Math.max(0,j-1)],b=Q[Math.min(n,j+1)],l=hyp(b[0]-a[0],b[1]-a[1]),w=(u-.5)*.040;return front(x-(b[1]-a[1])/l*w,y+(b[0]-a[0])/l*w,e+(i===1?.002:0))},{flip:false,c:(u,v)=>mul(robe,u===0?.62:u===1?.72:.95),bone:wC,th:.004})};
    const ln2=(x0,y0,x1,y1,n)=>Array.from({length:n+1},(_,i)=>[lerp(x0,x1,i/n)+.012*Math.sin(i/n*PI),lerp(y0,y1,i/n)]);band(ln2(-.070,1.60,.02,1.44,4),.013);band(ln2(.075,1.60,-.125,1.29,8),.018)}
  // ---- skirts of the robe: three flaps of uneven length in front
  {const R0=hang(h,{y0:1.262,y1:.70,fx:.02,fz:.030,fb:.02,amp:.010,folds:15,ph:1}),flap=(a0,a1,y1,e,n,th=0)=>h.grid(n,6,(u,v)=>{const a=lerp(a0,a1,u);return R0(a,lerp(1.262,y1(u),v),lerp(-.006,e,smooth(.08,.26,v)))},{flip:true,c:(u,v,p)=>robe.map(x=>x*(1-.22*smooth(.1,-.9,R0(lerp(a0,a1,u),p[1]).w))),cb:mul(robe,.6),th,bone:h.wt('legs',{lw:.72})});
    flap(PI2+.10,PI2+1.10,()=>.700,.002,9);flap(PI2+.42,PI2+1.30,u=>.850-.01*u,.014,9);flap(PI2-1.05,PI2+.60,u=>.775-.010*Math.sin(u*9),.026,18,.005)}
  // ---- the oilcloth coat: two halves behind, two in front, edged with gold
  const yw=1.290,CS=hang(h,{y0:yw,y1:.365,fx:.085,fz:.055,fb:.135,amp:.013,folds:11,ph:.4});
  for(const q of[1,-1]){const w=h.wt('legs',{leg:q,lw:.80}),tb=q>0?B.tL:B.tR,wk=z=>{const y=z[1];if(y>.62){const k=w(z);return[k[0],k[1],lerp(k[2],1,smooth(.95,.62,y))]}return[tb,tb+1,.85*smooth(.62,.42,y)]},A=a=>q>0?a:PI-a,SS=(a,y,e)=>CS(A(a),y,e),nv=8;
    const panel=(A0,A1,hem,e,n,y0,o)=>{const pt=(u,v)=>{const y=lerp(y0,hem(u),v);return SS(lerp(A0(y),A1(y),u),y,e+(o.e?o.e(v):0))};h.grid(n,nv,pt,{flip:q>0,c:(u,v)=>{const k=pt(u,v).w;return coat.map(x=>x*(1-.34*smooth(.1,-.9,k))*(1+.10*smooth(.4,1,k)))},cb:mul(coat,.55),th:.006,ao:(u,v)=>.6+.4*smooth(0,.4,v),bone:o.w||w});
      const R=[];if(o.f)for(let i=o.f0||1;i<nv;i++)R.push(pt(1,i/nv));for(let i=n;i>=0;i--)R.push(pt(i/n,.998));if(o.b)for(let i=nv-1;i>=o.b;i--)R.push(pt(0,i/nv));h.lock(R,()=>.0042,{c:EDGE,mat:M.skin,uv:null,d:.9,m:4,n:R.length-1,bone:o.w||w})};
    panel(y=>-PI2+.13*smooth(.88,.42,y),()=>.10,u=>lerp(.395,.470,u),.002,11,1.262,{b:4,w:wk});
    panel(()=>-.12,y=>PI2-lerp(.86,.42,smooth(yw,.37,y)),u=>lerp(.430,.365,u),.026,11,yw,{f:1,b:4,e:v=>.010*smooth(.3,0,v)})}
  // ---- belt, buckle, a second thong under it with three bags of salt
  const by=a=>1.243-.046*smooth(.3,-.8,Math.sin(a)),Bl=(a,y,e)=>h.P(1,y,a,e+.010+.006*smooth(.3,-.4,Math.sin(a)));
  h.grid(32,5,(u,v,i,j)=>{const a=-PI2+u*TAU;return Bl(a,by(a)+[.019,.0225,.020,-.020,-.0225,-.019][j],[.010,.018,.021,.021,.018,.010][j])},{close:true,flip:true,c:(u,v)=>mul(LEA,v<.1||v>.9?.55:v<.3||v>.7?.80:1),mat:M.skin,bone:wC});
  {const y=1.243,oval=(cx,w,hh,e,n)=>{const R=[];for(let i=0;i<=n;i++){const t=i/n*TAU;R.push(front(cx+Math.cos(t)*w,y+Math.sin(t)*hh,e))}return R};h.lock(oval(0,.019,.0265,.036,12),()=>.0052,{c:BRASS,mat:M.metal,uv:()=>[.8,0,1],d:.8,m:5,n:18,bone:wC});
    // the belt's loose end: through the loop, over itself and down
    h.ribbon([front(-.030,y,.030),front(-.012,y+.001,.040),front(.012,y,.040),front(.034,y-.002,.034),front(.043,y-.022,.035),front(.047,y-.060,.044),front(.050,y-.108,.047)],t=>.0125*(t>.96?.55:1),mul(LEA,.92),{mat:M.skin,d:.22,m:5,n:16,up:[0,.05,1],bone:q=>q[1]>1.20?wC(q):[B.hip,B.tL,.3]});
    for(const x of[-.062,-.100,.088]){const q=front(x,y,.030),a=Math.atan2(q[2],q[0]),n=[Math.cos(a),0,Math.sin(a)];h.grid(8,3,(u,v,i,j)=>{const t=u*TAU,[r,g]=[[.0125,-.001],[.0115,.0035],[.0065,.0040],[.0002,.0065]][j];return[q[0]-n[2]*Math.cos(t)*r+n[0]*g,q[1]+Math.sin(t)*r,q[2]+n[0]*Math.cos(t)*r+n[2]*g]},{close:true,flip:true,c:(u,v)=>mul(BRASS,v<.1?.5:v>.5&&v<.8?.7:1),mat:M.metal,uv:()=>[.8,0,1],bone:wC})}
    const T=[];for(let i=0;i<=10;i++){const x=lerp(-.150,.125,i/10);T.push(front(x,1.207-.006*Math.sin(i/10*PI),.042))}h.lock(T,()=>.0068,{c:LEA,mat:M.skin,uv:null,d:.5,m:5,n:14,up:(v,q)=>[0,.1,1],bone:wC});
    const wL=h.wt('legs',{lw:.35});for(const[x,y1,k]of[[-.128,1.060,.95],[-.080,1.046,1],[-.026,1.052,1.02]]){const b=front(x,1.20,.052),z=b[2]+.004;h.lock([front(x,1.212,.050),[x,1.190,z+.002],[x,y1+.108,z]],()=>.0042,{c:mul(BAG,.9),mat:M.skin,uv:null,d:.8,m:5,n:4,bone:wL});
      const pr=[[.0005,-.002],[.019,.001],[.0295,.014],[.0320,.030],[.0265,.048],[.0180,.064],[.0100,.076],[.0085,.082],[.0150,.092],[.0175,.099],[.0110,.104],[.0004,.105]];h.grid(10,pr.length-1,(u,v,i,j)=>{const a=u*TAU,[r,y]=pr[j],fo=1+.09*Math.sin(a*5+x*90)*smooth(.03,.075,y);return[x+Math.cos(a)*r*k*fo,y1+y,z+Math.sin(a)*r*k*.80*fo]},{close:true,flip:false,c:(u,v)=>mul(BAG,(1-.20*Math.max(0,Math.sin(u*TAU*5+x*90))*smooth(.4,.7,v))*(.80+.2*smooth(0,.25,v))),bone:wL});
      h.lock(Array.from({length:9},(_,i)=>{const a=i/8*TAU;return[x+Math.cos(a)*.0105,y1+.079,z+Math.sin(a)*.0095]}),()=>.0040,{c:mul(BAG,.82),mat:M.skin,uv:null,d:1,m:4,n:8,bone:wL})}}
  // ---- the straw cape. a tent over shoulders and arms: for a way round (a) and a way down (l, 0 to 1) the place, the way down and the way out
  {const T=[[1.678,.130,1.594,.126,1.682,-.072],[1.654,.188,1.568,.146,1.656,-.112],[1.604,.258,1.532,.163,1.600,-.142],[1.540,.296,1.495,.172,1.540,-.162],[1.475,.310,1.440,.180,1.480,-.178],[1.356,.320,1.340,.186,1.375,-.192],[1.237,.330,1.250,.192,1.290,-.200],[1.108,.338,1.195,.198,1.215,-.206]],nT=T.length-1;
    const at=(a,l)=>{const u=clamp(l)*nT,i=Math.min(nT-1,Math.floor(u)),f0=u-i,g=(j,k)=>T[clamp(j,0,nT)][k],cu=k=>{const a0=g(i-1,k),b=g(i,k),d=g(i+1,k),e=g(i+2,k);return i?.5*(2*b+(d-a0)*f0+(2*a0-5*b+4*d-e)*f0*f0+(3*b-a0-3*d+e)*f0*f0*f0):lerp(b,d,f0)},x=Math.cos(a),z=Math.sin(a),F0=z>0,k=Math.pow(Math.abs(z),F0?1.15:1.6),X=cu(1),Z=Math.abs(cu(F0?3:5)),y=lerp(cu(0),cu(F0?2:4),k)-/* longer behind the arm */.075*(F0?0:bump(Math.abs(x),.72,.30))*smooth(.62,1,l),r=1/Math.pow(Math.pow(Math.abs(x)/X,F0?2.3:2.7)+Math.pow(Math.abs(z)/Z,F0?2.3:2.7),F0?1/2.3:1/2.7);return[x*r,y+(l>1?(1-l)*.55:0),.010+z*r]};
    const out=(a,l)=>{const p=at(a,l),q=at(a,Math.min(1,l+.03)),q0=at(a,Math.max(0,Math.min(1,l+.03)-.06)),d=nz([q[0]-q0[0],q[1]-q0[1],q[2]-q0[2]]),r=[Math.cos(a),0,Math.sin(a)],k=r[0]*d[0]+r[2]*d[2];return{p,d,n:nz([r[0]-d[0]*k,-d[1]*k+.001,r[2]-d[2]*k])}},S=(a,l,e)=>{const o=out(a,l);return[0,1,2].map(i=>o.p[i]+o.n[i]*e)};
    // half the opening in front, as an angle
    const gap=l=>lerp(.10,.60,smooth(0,.26,l))-.06*smooth(.3,.55,l)+.34*smooth(.72,1,l),wt=q=>{const x=Math.abs(q[0]),/* the outer rows follow the elbows all the way down */k=.88*smooth(.087,.245,x)*smooth(1.72,1.59,q[1])*lerp(.65,1,smooth(1.14,1.46,q[1]));return[B.ch,q[0]>0?B.uL:B.uR,k]};
    const c1=col(p.cape),c2=col(p.cape2),R=RNG(7);
    // what lies under: dark, closed, seen from inside too
    h.grid(26,6,(u,v)=>{const g=gap(v)+.03,a=PI2+g+u*(TAU-2*g);return S(a,v*.965,-.006)},{flip:true,c:(u,v)=>mul(c2,.62),cb:mul(c2,.5),mat:11,th:.006,ao:.7,bone:wt});
    const straw=(a,l0,l1,w,e0,e1,c,da,J,g0,nu=2)=>{const Q=J.map(t=>out(a+da*t,lerp(l0,l1,t))),nj=J.length-1;h.grid(nu,nj,(u,v,i,j)=>{if(nu<2)i*=2;const o=Q[j],x=nz([o.n[1]*o.d[2]-o.n[2]*o.d[1],o.n[2]*o.d[0]-o.n[0]*o.d[2],o.n[0]*o.d[1]-o.n[1]*o.d[0]]),t=J[j],k=(i-1)*w*(.62+.40*smooth(0,.7,t)),e=lerp(e0,e1,Math.pow(t,1.4))+(i===1?.0034:-.0012);return[0,1,2].map(m=>o.p[m]+x[m]*k+o.n[m]*e)},{flip:false,c:(u,v)=>{const t=J[Math.round(v*nj)];return c.map(x=>x*(u===.5?1:nu<2?.88:.78)*(t<.1?.38:t<.5?.64:t<.8?1:1.04))},mat:M.hair,uv:(u,v)=>[g0+u*.10,v*.5],ao:(u,v)=>.55+.45*smooth(0,.4,v),bone:wt})};
    const E=[.27,.44,.62,.80,1.0];for(let t=E.length-1;t>=0;t--)for(let k=0;k<2;k++){const l1=E[t],l0=t?E[t-1]-.085:0;
      // evenly round by length
      const ring=[];let len=0;const g=gap(l1),N=90;for(let i=0;i<=N;i++){const a=PI2+g+i/N*(TAU-2*g),q=at(a,l1);if(i)len+=hyp(q[0]-ring[i-1].q[0],q[1]-ring[i-1].q[1],q[2]-ring[i-1].q[2]);ring.push({a,q,l:len})}
      const w=(t?.0082:.0078)*(k?1:1.9),n=Math.round(len/(w*(k?2.28:1.65)));let j=0;for(let i=0;i<n;i++){const z=clamp((i+.5+(R()-.5)*.7)/n)*len;while(j<N-1&&ring[j+1].l<z)j++;const a=lerp(ring[j].a,ring[j+1].a,(z-ring[j].l)/(ring[j+1].l-ring[j].l||1)),v=.74+R()*.42,cc=mixc(c1,c2,R()*.38).map((x,m)=>x*v*(k?1.03:.82));
        // near the front edge the upper ends come together at the knot
        straw(a,l0+(k?.02:0),l1+(R()-.5)*(k?.078:.050)-(k?.018:-.012),w*(.80+R()*.45),k?.008:.002,(k?.024:.014)+R()*.010,cc,(R()-.5)*.05,k?[0,.5,1]:[0,.5,1],R()*.85,k?2:1)}}
    // Under the loose rows, a short sheaf goes round the elbow. It stays there when the arm swings out of the opening.
    for(const sd of[-1,1]){const A=sd>0?B.uL:B.uR,el=c[4],at=(u,v,e)=>{const a=lerp(-1.42,1.63,u),r=.096+e;
        return[sd*(el[0]+r*Math.sin(a)*(.74+.33*v)),el[1]+.168*(1-v)**3-r*Math.cos(a)-.026*v,el[2]+lerp(-.123,.088,v)+.018*Math.sin(a*3)*v]};
      h.grid(12,5,(u,v)=>at(u,v*.92,0),{flip:sd>0,c:(u,v)=>mul(c2,.62+.26*v),bone:A,mat:11});
      for(let i=0;i<22;i++){const u=(i+.5)/22,j=(R()-.5)*.065,hh=.90+.23*R(),color=mixc(c1,c2,.03+.7*R());
        h.grid(2,4,(x,v)=>at(u+(x-.5)*(.064+.015*v)+j*v,v*hh,.004+(x===.5?.0045:0)+.009*v),{flip:sd>0,c:(x,v)=>mul(color,(x===.5?.98:.72)*(.62+.53*v)),bone:A,mat:M.hair,uv:(x,v)=>[u+x*.10,v*.5]})}}
    // one more row inside the front edges: with an arm raised one sees straw there and not a hole
    for(const q of[1,-1])for(let i=0;i<13;i++){const l=lerp(.30,.98,(i+.5)/13),a=PI2-q*(gap(l)-.02+.10*R());straw(a,Math.max(0,l-.26),l+.05*R(),.0150,-.012,-.004,mul(mixc(c1,c2,.35+.3*R()),.86),(R()-.5)*.05,[0,.5,1],R()*.85,1)}
    // rope round the neck, its knot and two hanging ends
    const N0=[];for(let i=0;i<=24;i++){const a=PI2+.02+i/24*(TAU-.04),o=out(a,.02);N0.push([0,1,2].map(m=>o.p[m]+o.n[m]*(.012)))}rope(h,N0,.0125,{n:72,k:22,m:5,c:mul(c1,1.02),bone:wt});
    const k0=[0,1.592,N0[0][2]+.010];for(const[a,x,y,z]of[[0,.004,0,.004],[1.2,-.004,.004,.008]])h.lock([[k0[0]-.017+x,k0[1]+.010*Math.cos(a),k0[2]],[k0[0]+x,k0[1]+y,k0[2]+z+.006],[k0[0]+.017+x,k0[1]-.010*Math.cos(a),k0[2]]],()=>.0145,{c:mul(c1,.98),mat:11,uv:null,d:.9,m:6,n:4,bone:wC});
    for(const[x1,y1,q]of[[-.016,1.505,-1],[.020,1.478,1]])for(let i=0;i<3;i++){const x=x1+(i-1)*.0085,b=front(x,1.52,.030);h.lock([[q*.004+(i-1)*.003,k0[1]-.006,k0[2]+.008],[lerp(q*.006,x,.4),1.575,Math.max(b[2]+.012,k0[2]-.004)],[x,1.535,b[2]+.006],[x*1.05,y1+(i%2)*.012,front(x,y1,.028)[2]]],t=>.0050+.0022*t,{c:mul(c1,i===1?1:.78),mat:11,uv:null,d:.8,m:5,n:5,bone:wC})}
    // ---- the strap: over the straw behind, under it and over the robe in front
    {const st2=(Q,n,flip)=>{const m=Q.length-1;h.grid(2,m,(u,v,i,j)=>{const a=Q[Math.max(0,j-1)],b=Q[Math.min(m,j+1)],t=nz([0,1,2].map(k=>b.p[k]-a.p[k])),N1=Q[j].n,x=nz([N1[1]*t[2]-N1[2]*t[1],N1[2]*t[0]-N1[0]*t[2],N1[0]*t[1]-N1[1]*t[0]]),w=(u-.5)*2*.0155;return[0,1,2].map(k=>Q[j].p[k]+x[k]*w+N1[k]*(i===1?.0004:0))},{flip,c:u=>mul(LEA2,u===.5?1:.84),mat:M.skin,th:.005,bone:Q.b})};
      const Fq=[];for(let i=0;i<=9;i++){const t=i/9,p0=front(lerp(-.118,.128,t),lerp(1.595,1.262,t),.024+.006*Math.sin(t*PI));Fq.push({p:p0,n:nz([p0[0]*.9,.05,p0[2]-.0])})}Fq.b=wC;st2(Fq,9,true);
      const Bq=[];for(let i=0;i<=14;i++){const t=i/14,x=lerp(-.125,.150,t),l=lerp(.05,1.0,Math.pow(t,.92));let a=-PI2;for(let g=0;g<14;g++){const q=at(a,l);a+=(x-q[0])*3.2}const o=out(a,l);Bq.push({p:[0,1,2].map(k=>o.p[k]+o.n[k]*(.036-.014*smooth(.10,0,t))),n:o.n})}Bq.b=q=>[B.ch,B.hip,.5*smooth(1.32,1.2,q[1])];st2(Bq,14,true);
      // from the belt down to the gun, with a buckle
      const g0=Bq[14].p,e0=[c[0][0]+GUN[0]+.02,c[0][1]+GUN[1]-.03,c[0][2]+GUN[2]-.02];/* close to the belt, or it stands off his side like a loop */const Dq=[g0,h.P(1,1.222,-.95,.048),h.P(1,1.216,-.35,.046),h.P(1,1.212,.25,.046),e0].map(p0=>({p:p0,n:nz([p0[0],0,p0[2]])}));Dq.b=B.hip;st2(Dq,4,true)}
    // ---- the iron pole behind his left shoulder, held by two collars and a plate
    {const at0=(x,y,z)=>[x,y,z],Q=[at0(.088,1.395,-.222),at0(.108,1.54,-.205),at0(.128,1.685,-.190),at0(.140,1.86,-.187),at0(.146,2.050,-.186),at0(.148,2.066,-.186),at0(.158,2.082,-.187),at0(.212,2.146,-.196),at0(.226,2.156,-.198),at0(.244,2.158,-.200),at0(.338,2.166,-.212),at0(.356,2.163,-.214),at0(.368,2.150,-.215),at0(.372,2.128,-.215),at0(.372,2.112,-.215)],w=[B.ch,B.ch,0];
      h.grid(7,Q.length-1,(u,v,i,j)=>{const p0=Q[j],a=Q[Math.max(0,j-1)],b=Q[Math.min(Q.length-1,j+1)],t=nz([0,1,2].map(k=>b[k]-a[k])),x=nz([t[1]*1-t[2]*0,-t[0],0]),y=[x[1]*t[2]-x[2]*t[1],x[2]*t[0]-x[0]*t[2],x[0]*t[1]-x[1]*t[0]],g=u*TAU,r=j>12?.0125:.0170;return[0,1,2].map(k=>p0[k]+x[k]*Math.cos(g)*r+y[k]*Math.sin(g)*r)},{close:true,flip:true,c:(u,v)=>mul(IRON,.9+.25*Math.sin(v*40+u*9)*.5),mat:M.metal,uv:OLD,bone:w});
      const band=(p0,d,r,l,c0)=>{const t=nz(d),x=nz([t[1],-t[0],0]),y=[x[1]*t[2]-x[2]*t[1],x[2]*t[0]-x[0]*t[2],x[0]*t[1]-x[1]*t[0]];h.grid(9,3,(u,v,i,j)=>{const g=u*TAU,q=(v-.5)*l,rr=j===0||j===3?.015:r;return[0,1,2].map(k=>p0[k]+t[k]*(j===1?-l/2:j===2?l/2:q)+x[k]*Math.cos(g)*rr+y[k]*Math.sin(g)*rr)},{close:true,flip:true,c:c0,mat:M.metal,uv:OLD,bone:w})},d1=[.02,.16,.005];
      band([.1262,1.672,-.191],d1,.0235,.030,0x5b4739);band([.0975,1.455,-.214],[.02,.145,.017],.0225,.022,0x5b4739);band([.114,1.578,-.201],d1,.0240,.034,0x6b4f3b);
      s.p(B.ch,K=>{const n0=K.single.n;K.box(.078,1.560,-.196,.080,.034,.010,0x6b4f3b,M.metal,{j:0});for(const x of[.052,.082])K.lathe(x,1.572,-.203,[[.0005,0],[.0055,.002],[.0060,.006],[.0005,.010]],6,BRASS,M.metal,{cap:false,j:0});dull(K.single,n0,235)})}}
  const cy=Y+.2,b=s.k.single;
  // ---- the lamp: oiled paper on a frame of bent bamboo, between two wooden rings, a tuft of straw under it. it hangs from cy
  s.p(B.x1,K=>{const n0=K.single.n,L0=(pr,c0,m=M.wood,n=12)=>K.lathe(0,cy,0,pr,n,c0,m,{cap:false,j:0}),W0=0x4a382c,W1=0x6e543c,y0=-.262,y1=-.092,wd=t=>.0480+.0225*Math.pow(Math.sin(PI*(.10+.80*t)),.8);
    // the cord it hangs by, in a loop through the hook
    const R=[];for(let i=0;i<=8;i++){const a=i/8*TAU;R.push([Math.cos(a)*.012,cy-.018+Math.sin(a)*.019,0])}K.tube(R,.0042,5,STRAW,M.skin);for(const q of[-1,1])K.tube([[0,cy-.036,0],[q*.030,cy-.064,0],[q*.042,cy-.088,0]],.0034,4,STRAW,M.skin);
    // paper, brightest about the flame
    const N=7;for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,m=(a+b)/2;L0([[wd(a),lerp(y0,y1,a)],[wd(b),lerp(y0,y1,b)]],mixc(col(0x74491f),col(0xab8450),bump(m,.42,.34)),M.glow)}
    for(let i=1;i<N;i++){const t=i/N,y=lerp(y0,y1,t);K.lathe(0,cy,0,[[wd(t)-.001,y-.0016],[wd(t)+.0022,y],[wd(t)-.001,y+.0016]],12,W1,M.wood,{cap:false,j:0})}
    for(let i=0;i<6;i++){const a=(i+.5)/6*TAU,P0=[];for(let k=0;k<=5;k++){const t=k/5,r=wd(t)+.0030;P0.push([Math.cos(a)*r,cy+lerp(y0-.004,y1+.004,t),Math.sin(a)*r])}K.tube(P0,.0036,4,W0,M.wood)}
    // the rings of wood, the upper one closed with a lid that has a hole for the smoke
    L0([[.046,y1-.004],[.0560,y1-.003],[.0575,y1+.006],[.0540,y1+.013],[.030,y1+.018],[.016,y1+.017],[.014,y1+.008]],W0);L0([[.0005,y0-.012],[.046,y0-.013],[.0545,y0-.008],[.0555,y0+.001],[.0500,y0+.005],[.044,y0+.004]],W0);
    for(const y of[y1+.004,y0-.004])L0([[.0562,y-.0025],[.0582,y],[.0562,y+.0025]],BRASS,M.metal);
    K.tube([[0,cy+y0-.010,0],[0,cy+y0-.026,0]],.0065,5,BRASS,M.metal);K.lathe(0,cy+y0-.085,0,[[.0005,.004],[.0125,0],[.0105,.030],[.0060,.058],[.0050,.062]],7,STRAW,M.skin,{cap:false,j:0});dull(K.single,n0,235)});
  // ---- the salt gun: a straight stock, a wooden barrel in brass bands, a flared mouth
  s.p(B.x2,K=>{const n0=K.single.n,y=.036;K.tube([[0,cy+y-.012,-.110],[0,cy+y-.008,-.060],[0,cy+y,0],[0,cy+y,.060]],.0215,8,WOOD,M.wood,{rf:t=>1.02+.10*t});K.tube([[0,cy+y,.050],[0,cy+y,.205]],.0225,8,IRON,M.metal,{rf:t=>1.05-.10*t});
    for(const q of[1,-1])K.tube([[0,cy+y-q*.020,.070],[0,cy+y-q*.046,.080],[0,cy+y-q*.050,.105],[0,cy+y-q*.034,.122],[0,cy+y-q*.022,.135]],.0046,5,BRASS,M.metal,{});K.tube([[0,cy+y+.018,-.030],[0,cy+y+.046,-.045],[0,cy+y+.050,-.066]],.0075,5,BRASS,M.metal,{rf:t=>1-.5*t});dull(K.single,n0,220)});
  {const y=.036;const T=(z0,P0,c0)=>{const seg=10;h.grid(seg,P0.length-1,(u,v,i,j)=>{const a=u*TAU,[r,z]=P0[j];return[Math.cos(a)*r,cy+y+(z0+z<0?.09*(z0+z):0)+Math.sin(a)*r,z0+z]},{close:true,flip:true,c:c0,mat:M.metal,uv:()=>[.85,0,1],bone:[B.x2,B.x2,0]})};
    T(-.118,[[.0005,0],[.0190,.002],[.0255,.008],[.0255,.020],[.0225,.026]],BRASS);T(.040,[[.022,0],[.0275,.003],[.0275,.017],[.022,.020]],BRASS);T(.187,[[.021,0],[.0270,.003],[.0270,.018],[.0215,.022],[.0230,.050],[.0290,.078],[.0400,.102],[.0430,.106],[.0430,.112],[.0360,.112],[.0230,.070]],BRASS);}
  if(!own)return;
  // ---- hair: combed down to a low knot under the brim, loose strands about the ears
  {const kn=[0,ye-.012,L.back-.012];h.cap(ln,{to:kn,c:HAIR,off:v=>.0075*U+.003*U*smooth(0,L.back,v.r[2]),n:19,rough:.4,sub:0,cut:{keep:v=>Math.min(ln(v),ye+.052-v.r[1])}});h.knot([0,kn[1],kn[2]-.006],.0250,HAIR,{sx:1.25,sy:1.0,tilt:.2});
    for(const q of[-1,1]){const S=(P0,w,c0=HAIR)=>h.wisp(P0.map(([x,y,z])=>[q*x,y,z]),w,c0,{n:8,m:4});
      S([[.030,.036,.044],[.0405,.024,.0430],[.0440,.006,.0400],[.0448,-.012,.0375],[.0452,-.026,.0375]],.0060);S([[.030,.034,.032],[.0425,.020,.0310],[.0462,.000,.0275],[.0475,-.022,.0250],[.0490,-.040,.0255]],.0062,HAIR2);
      S([[.034,.012,-.008],[.0440,-.004,-.0130],[.0470,-.024,-.0150],[.0490,-.048,-.0140],[.0530,-.066,-.0110]],.0100);S([[.032,.010,-.018],[.0420,-.008,-.0230],[.0450,-.030,-.0250],[.0465,-.054,-.0240],[.0520,-.078,-.0200]],.0110,HAIR2);S([[.024,.006,-.030],[.0340,-.012,-.0340],[.0370,-.034,-.0350],[.0385,-.058,-.0330],[.0420,-.080,-.0300]],.0110);S([[.012,.000,-.038],[.0210,-.016,-.0410],[.0240,-.038,-.0400],[.0250,-.062,-.0380],[.0290,-.078,-.0370]],.0100,HAIR2);S([[.002,-.004,-.040],[.0070,-.020,-.0430],[.0090,-.040,-.0420],[.0095,-.058,-.0400],[.0100,-.070,-.0390]],.0100);
      const R=RNG(q>0?3:9);for(const[x,y,z,l,n]of[[.043,.012,.040,.060,2],[.046,-.012,-.012,.075,2],[.042,-.016,-.026,.080,1]])for(let i=0;i<n;i++){const l1=l*(.7+R()*.5),o=.006+R()*.010,b=(R()-.5)*.014;S([[x-.003,y+.012,z],[x+.001,y,z+b*.2],[x+.003,y-l1*.4,z+b*.5],[x+.003+o*.5,y-l1*.75,z+b],[x+.002+o*1.3,y-l1,z+b*1.6]],.0022+R()*.0012,R()<.4?HAIR2:HAIR)}}
    for(const[a,b,y,w]of[[-.004,-.020,.0165,.0024],[.006,.024,.0170,.0026],[-.016,-.033,.010,.0030],[.018,.035,.011,.0028]])h.bang(a,b,y,w,{c:HAIR,y0:.040,l:.006})}
  // ---- the hat: a stepped iron dome, a gilt band, a wide sloping brim bound with cane. tipped a little back
  {const zc=.052,ti=.125,up=.012,ct=Math.cos(ti),sn=Math.sin(ti),pt=(r,y,a,e=0)=>{const x=Math.cos(a)*(r+e),z=Math.sin(a)*(r+e)*lerp(1.09,1.0,smooth(.12,.24,r));return[x,ye+up+y+z*sn,zc+z*ct]},c0=col(HAT),hat=(pr,n,o)=>h.grid(n,pr.length-1,(u,v,i,j)=>pt(pr[j][0],pr[j][1],u*TAU,pr[j][2]||0),{close:true,flip:true,...o});
    const O=[[.0005,.187],[.030,.1855],[.049,.180],[.0545,.1725],[.0560,.1665],[.0550,.1650],[.0740,.1555],[.0920,.1380],[.1060,.1130],[.1140,.0880],[.1170,.0720],[.1220,.0600],[.1480,.0460],[.1780,.0275],[.2100,.0060],[.2350,-.0125],[.2430,-.0190]];
    hat(O,32,{c:(u,v)=>{const j=Math.round(v*(O.length-1)),i=Math.round(u*32),r=O[j][0];return c0.map(x=>x*(i%4===0&&j>5?.72:1.0)*(j===5?.45:1)*(.90+.20*hash2(i*3+1,j*7)))},mat:M.skin,ao:(u,v)=>1});
    hat([[.2430,-.0200],[.2080,.0020],[.1740,.0220],[.1400,.0400],[.1180,.0540],[.1120,.0760],[.1000,.1050]],30,{c:(u,v)=>mul(HAT2,1.15-.45*v),mat:M.skin,ao:(u,v)=>.9-.4*v});
    // band and binding
    hat([[.1155,.0850],[.1235,.0840],[.1255,.0790],[.1275,.0650],[.1270,.0590],[.1205,.0560]],42,{c:(u,v)=>{const j=Math.round(v*5),i=Math.round(u*42);return mul(GOLD,j===0||j===5?.55:(j===2||j===3)&&i%3===0?.72:1)},mat:M.metal,uv:()=>[.8,0,1]});
    const Q=[];for(let i=0;i<=40;i++)Q.push(pt(.2435,-.0190,i/40*TAU));h.lock(Q,()=>.0058,{c:(u,v)=>mul(EDGE,Math.round(v*80)%5===0?.55:1),mat:M.skin,uv:null,d:.9,m:5,n:80});
    // cracks in the lacquer
    const R=RNG(21),rj=r=>tab(O,r)[1];for(let i=0;i<54;i++){let a=R()*TAU,r=i%3?lerp(.135,.232,R()):lerp(.060,.110,R()),d=R()*TAU;const L0=[];for(let k=0;k<4;k++){L0.push([a,clamp(r,i%3?.128:.058,i%3?.238:.112)]);d+=(R()-.5)*2.2;a+=Math.cos(d)*.012/r;r+=Math.sin(d)*.012}h.grid(1,3,(u,v,x,j)=>{const[a1,r1]=L0[j],w=.0005+.0005*Math.sin(j/3*PI),b0=L0[Math.max(0,j-1)],b1=L0[Math.min(3,j+1)],da=(b1[0]-b0[0])*r1,dr=b1[1]-b0[1],l=hyp(da,dr)||1,k=(u*2-1)*w,q=pt(r1+da/l*k,rj(r1+da/l*k)+.0014,a1-dr/l*k/r1);return q},{flip:false,c:0x6a5f50,mat:M.skin});}}
  if(!mask)return;
  // ---- the cloth over nose and mouth: it runs from a knot behind the head, every fold with it
  {const yT=[[0,-.018],[.12,-.021],[.25,-.037],[.40,-.052],[.5,-.058],[.7,-.056],[1,-.048]],yB=[[0,-.236],[.10,-.226],[.20,-.203],[.30,-.180],[.40,-.163],[.5,-.146],[.7,-.114],[1,-.080]],SH=[[-.018,.080,.120],[-.046,.080,.146],[-.080,.078,.147],[-.110,.080,.143],[-.140,.087,.136],[-.168,.089,.119],[-.195,.084,.117],[-.236,.060,.094]],z0=.035,cl0=col(CLOTH);
    const fold=(v,k)=>{const x=(v-.24)*30+k*2.2;return Math.sin(x+Math.sin(x)*.55)},am=(v,k)=>Math.min(1,smooth(.22,.50,v)*(1-.55*smooth(.8,1,k))+.45*smooth(.25,.6,k)*smooth(1,.8,k))*lerp(1,.22,smooth(.5,.85,k));
    const at=(u,v)=>{const q=u*2-1,k=Math.abs(q),a=PI2-q*(PI-.10),y=ye+lerp(tab(yT,k)[1],tab(yB,k)[1],v),dy=y-ye,[,X,Z]=tab(SH,dy),x=Math.cos(a),z=Math.sin(a),pw=lerp(1.72,2.15,smooth(-.03,-.12,dy)),Zz=z>0?Z:.112;let r=1/Math.pow(Math.pow(Math.abs(x)/X,pw)+Math.pow(Math.abs(z)/Zz,pw),1/pw);if(dy>-.125)r=Math.max(r,h.R(2,y,a)+.0045+(z<0?.008:0));r+=.0090*am(v,k)*fold(v,k)+.0015*Math.sin(q*9+v*5);return[x*r,y,z0+z*r]};
    h.grid(38,20,at,{flip:false,c:(u,v)=>{const k=Math.abs(u*2-1);return cl0.map(x=>x*(1-.52*am(v,k)*smooth(0,-.95,fold(v,k)))*(1+.07*am(v,k)*smooth(.3,1,fold(v,k))))},bone:q=>[B.hd,B.ch,.85*smooth(ye-.135,ye-.225,q[1])]});
    const kb=[0,ye-.064,-.092];h.lock([[-.020,kb[1]+.004,kb[2]+.004],[0,kb[1],kb[2]-.006],[.020,kb[1]+.004,kb[2]+.004]],t=>.016-.003*Math.abs(t*2-1),{c:mul(CLOTH,.95),mat:M.cloth,uv:null,d:.75,m:7,n:5,up:[0,.1,-1]});
    for(const[x,y,z]of[[-.046,-.168,-.112],[.038,-.176,-.108]])h.grid(2,5,(u,v,i,j)=>{const t=v,w=lerp(.007,.0215,Math.pow(t,.7))*(u*2-1),cx=x*Math.pow(t,1.2),fz=i===1?-.007*(1-t*.5):0;return[cx+w,kb[1]+y*.62*t+(t===1?(u-.5)*.022*Math.sign(x):0),kb[2]-.006+(z-kb[2]-.006)*Math.sin(t*PI2)+fz]},{flip:false,c:(u,v)=>mul(CLOTH,(u===.5?1.04:.80)*(.8+.2*v)),th:.003})}
};
}
