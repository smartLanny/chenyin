// 五丁, the last of the five who held the mountain. A giant of an old man, bare to the belt, with a piece of the bridge roped to his back. On the body of body.js after design/cast/cy-ding
'use strict';
{
const{B,M,W,PAL,F}=G.parts,MO=G.MONSTERS,{nz,horn,zs}=G.sculpt,H=1.87,PI2=PI/2;
const ROPE=0xaf9b80,ROPE2=0x6a543d,SKIRT=0x40352e,SKIRT2=0x362b25,TROUS=0x64503d,LEATH=0x98784f,CLASP=0x8a6236,CLASP2=0xa88048,OAK=0x584136,OAK2=0x4e3a30,OAK3=0x5f493c,POST=0x654d40,RAW=0xb8956c,HAIR=0xa29384,HAIR2=0x897b6e,HAIR3=0x5f5348,SCAR=0xa8705a;
const bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// the edge of torn cloth: teeth of uneven length, 0 to 1
const tears=(seed,n)=>{const R=RNG(seed),L=[];for(let i=0;i<=n;i++)L.push(R()<.24?.75+R()*.25:R()*.5);return u=>{const x=clamp(u)*n,i=Math.min(n-1,Math.floor(x));return lerp(L[i],L[i+1],x-i)}};
const cat=(L,t)=>{const k=clamp(t)*(L.length-1),i=Math.min(L.length-2,Math.floor(k)),f=k-i,g=j=>L[clamp(j,0,L.length-1)];return L[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})};
const f=MO.ding;/* the arms and legs hang further out than on the body he was made from: that is where the breadth of his shoulders comes from */f.dim=G.bodyDim('ding',H,{shw:.159*H,hw:.088*H});f.cape=[];f.peel=0;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,sy=c[3][1],ey=c[4][1],hy=c[5][1],by=.598*H,fc=G.FACES.ding.s,hx=x=>typeof x==='number'?hex(x):x,mul=(x,k)=>hx(x).map(v=>v*k),mix=(a,b,t)=>{a=hx(a);b=hx(b);return a.map((x,i)=>x+(b[i]-x)*t)},b0=s.k.single;
  const sk=[fc[0]/255,fc[1]/255,fc[2]/255],SK=[sk[0]*.93,sk[1]*.92,sk[2]*.90],SK3=SK.map(x=>Math.min(1,x*1.2)),DARK=[sk[0]*.56,sk[1]*.46,sk[2]*.40],SHD=[sk[0]*.68,sk[1]*.58,sk[2]*.51];
  // ---- head. the neck is thickened towards the shoulders
  const ln=h.hairline({up:.015,peak:.007}),sh=h.shade(ln);h.grid=()=>h;/* what lies behind closed lips is made below */h.head((fc[0]<<16)+(fc[1]<<8)+fc[2],{face:'ding',off:v=>.0085*H*smooth(.892*H,.868*H,v.r[1]+.25*Math.max(0,v.r[2])),keep:v=>.018*U-ln(v),tint:(q,v)=>sh(mix(q,SK,smooth(.875*H,.852*H,v.r[1])),v)});delete h.grid;h.grid(8,3,(u,v)=>{const a=(u-.5)*2;return[a*L.lip[0]*.96,L.lip[1]+(v-.5)*.0075*H,L.lip[2]-(.0052+.0120*a*a)*H]},{flip:true,c:0x7a4a3a,mat:M.skin,ao:.8});
  {const FP=q=>{const v=V3(P.fist[0]*(q>5?-1:1),P.fist[1],P.fist[2]).applyQuaternion(P.bq[q]);return[P.b[q][0]+v.x,P.b[q][1]+v.y,P.b[q][2]+v.z]},A=FP(5),C=FP(8),hc=SK.map((x,i)=>x*[.95,.92,.90][i]);for(const q of[1,-1])h.cut('hand',{c:hc,pose:'g',sides:[q],off:.002,smooth:0,mat:M.skin,move:v=>(v.r[0]>0?A:C).map((x,i)=>(v.r[i]-x)*.13)})}
  // ---- the body: an old man's, made broad by one movement repeated. each muscle is a swelling, and a darker line where it ends
  const GT=[[.862,0,.000,.000],[.84,.002,.006,.012],[.80,.006,.018,.018],[.76,.012,.024,.018],[.72,.020,.026,.015],[.68,.028,.028,.012],[.636,.036,.030,.010],[.60,.036,.032,.012],[.54,.034,.030,.014]],girth=y=>{let i=0;while(i<GT.length-2&&y<GT[i+1][0])i++;const a=GT[i],b=GT[i+1],t=smooth(0,1,clamp((a[0]-y)/(a[0]-b[0])));return[1,2,3].map(k=>lerp(a[k],b[k],t))};
  const YL=x=>.727+.026*smooth(.045,.004,x)+.038*smooth(.080,.122,x);/* the under edge of the breast */
  const ga=(x,w)=>Math.exp(-(x/w)*(x/w)),field=v=>{const x=Math.abs(v.x)/H,y=v.y/H,fr=smooth(-.10,.45,v.nz),bk=smooth(-.10,.45,-v.nz),tr=1-smooth(.35,.75,v.arm);let o=0,d=0,g=0;/* d: the dark of a furrow, g: the soft shade on the under side of a swelling */
    if(tr>0){const n2=v.nx*v.nx+v.nz*v.nz+1e-6,[gs,gf,gb]=girth(y);let q=gs*v.nx*v.nx/n2+(v.nz>0?gf:gb)*v.nz*v.nz/n2,e=0;
      // breast
      const yl=YL(x),pc=smooth(yl-.004,yl+.018,y)*(1-smooth(.772,.826,y))*smooth(.001,.020,x)*(1-smooth(.105,.135,x));q+=fr*.0125*pc;e=Math.max(e,fr*ga(y-yl,.0065)*.75*smooth(.004,.016,x)*(1-smooth(.10,.12,x)));g=Math.max(g,fr*smooth(yl+.040,yl,y)*smooth(yl-.012,yl-.002,y)*.62*smooth(0,.02,x)*(1-smooth(.11,.13,x)),fr*.5*smooth(.030,.004,x)*smooth(.725,.745,y)*(1-smooth(.79,.81,y)));e=Math.max(e,fr*.75*ga(x,.0045)*smooth(.60,.61,y)*(1-smooth(.80,.82,y)));
      // belly: three pairs, then the slanting ones at the side
      const rx=clamp((x-.001)/.0455),yr=(y-.606-.12*x)/.0365,rw=Math.abs(Math.sin(PI*yr)),rec=(x<.0465?1:0)*(1-smooth(.714,.727,y)),pw=Math.pow(Math.sin(PI*Math.pow(rx,.8))*rw,.5);q+=fr*rec*(.0110*pw-.0015);g=Math.max(g,fr*rec*.85*Math.pow(1-pw,1.3));e=Math.max(e,fr*.45*rec*Math.pow(1-rw,4)*(y>.612?1:0),fr*.4*ga(x-.0455,.005)*(1-smooth(.705,.725,y)));
      const ob=smooth(.050,.062,x)*(1-smooth(.110,.130,x))*smooth(.655,.675,y)*(1-smooth(.735,.755,y)),oq=(y-.62)/.024-x*9;q+=ob*.0055*(.5+.5*Math.sin(oq*TAU*.72))*smooth(-.5,0,v.nz);{const w=.5-.5*Math.sin(oq*TAU*.72);e=Math.max(e,ob*.45*Math.pow(w,4)*smooth(-.4,.1,v.nz));g=Math.max(g,ob*.8*w*w*smooth(-.4,.1,v.nz))}
      // collar bones, and the hollow over them
      const yc=.826+.12*x;q+=fr*.0045*ga(y-yc,.006)*smooth(.008,.02,x)*(1-smooth(.09,.12,x));e=Math.max(e,fr*.45*ga(y-yc+.012,.006)*smooth(.012,.03,x)*(1-smooth(.07,.10,x)));
      // back: the furrow of the spine, the cords beside it, shoulder blades, the broad muscle that runs to the arm
      q+=bk*(-.0070*ga(x,.009)+.0065*ga(x-.026,.013))*smooth(.57,.62,y)*(1-smooth(.80,.84,y))+bk*(.0085*ga(x-.062,.030)*ga(y-.765,.030)+.0100*ga(x-.088,.026)*ga(y-.715,.045));e=Math.max(e,bk*.85*ga(x,.006)*smooth(.58,.62,y)*(1-smooth(.81,.84,y)),bk*.5*ga(y-(.728+.35*(x-.05)),.0055)*smooth(.03,.05,x)*(1-smooth(.09,.11,x)),bk*.45*ga(x-(.048+.35*(.70-y)),.0055)*(1-smooth(.68,.72,y)));
      // the slope from neck to shoulder
      q+=.0190*ga(x-.055,.030)*smooth(.80,.845,y)*smooth(-.2,.6,v.ny);e=Math.max(e,.55*fr*ga(x-.062,.006)*ga(y-.752,.005));o+=q*tr;d=e*tr;g*=tr}
    if(v.arm>.25){const t=v.s,A=v.a,w=smooth(.25,.75,v.arm),out=Math.cos(A),ft=Math.sin(A),lob=(m,k)=>Math.pow(Math.max(0,Math.sin(PI*clamp((t-m)/(k-m)))),.75);let q=.0035;
      const de=lob(-.42,.50),dl=.44-.16*Math.abs(ft);q+=.0125*de*smooth(-.7,.35,out);q+=.0135*lob(.18,.96)*smooth(.05,.85,ft)+.0125*lob(.10,.88)*smooth(.05,.85,-ft)*(1-.3*smooth(.7,1,-ft));
      q+=.0125*lob(.86,1.78)*smooth(-.6,.5,out)+.0085*lob(.90,1.65)*smooth(-.3,.6,-out)+.003*smooth(1.6,1.9,t);
      const e=Math.max(.60*ga(t-dl,.030)*smooth(-.1,.4,out),.5*ga(ft+.05,.10)*smooth(.42,.52,t)*(1-smooth(.82,.92,t))*(out>0?1:.6),.45*ga(ft-.25-.5*(t-1.2),.09)*smooth(1.05,1.15,t)*(1-smooth(1.5,1.65,t))*smooth(0,.3,out),.4*ga(t-.96,.035)*smooth(.2,.7,ft));g=Math.max(g,w*.65*Math.max(ga(t-dl-.05,.07)*smooth(-.1,.4,out),smooth(.35,-.55,ft)*smooth(.35,.7,t)*(1-smooth(1.5,1.9,t))*.8,ga(t-1.0,.07)*smooth(0,.6,ft)*.8));o+=q*w;d=Math.max(d,e*w)}
    return[o*H,clamp(d),clamp(g)]};
  const rec=[],i0=b0.ix.length;h.cut('shell',{keep:v=>v.arm>.5?2.02-v.s:Math.min(v.y-.580*H,.868*H-v.y),sub:1,where:v=>v.arm<.6?v.y>.59*H&&v.y<.85*H&&(v.nz>-.1||v.y>.66*H):v.s<1.5&&v.nx*v.sd>-.3,mat:M.skin,smooth:1,off:v=>{const[o,d,g]=field(v);v.dk=d;v.sh=g;const t=o-(o+.0085*H)*smooth(.848*H,.866*H,v.y)*(1-v.arm)-(v.arm>.5?.0030*H*smooth(1.9,2.02,v.s):0);rec.push([v,t]);return t},c:v=>mix(mix(SK,SHD,v.sh),DARK,.74*v.dk*v.dk*(3-2*v.dk)),ao:v=>1-.45*v.dk});
  // the finished surface once more in standing space, so that ropes can be laid on it: what a level line from a point outwards meets last
  const SP=new Map(),bins=[];for(const[v,t]of rec)SP.set(v.id,[[v.x+v.nx*t,v.y+v.ny*t,v.z+v.nz*t],v.w]);for(let i=i0;i<b0.ix.length;i+=3){const T=[0,1,2].map(k=>SP.get(b0.ix[i+k])),Y=T.map(q=>q[0][1]);for(let k=Math.floor(Math.min(...Y)*50);k<=Math.floor(Math.max(...Y)*50);k++)(bins[k]||(bins[k]=[])).push(T)}
  const lay=(o,d,e=0,arm=0,far=9)=>{let m=-9,W0=null,N=null;for(const T of bins[Math.floor(o[1]*50)]||[]){const[a,b,g]=T.map(q=>q[0]);if(!arm&&(T[0][1][0][0]>2&&T[0][1][0][0]<9&&T[0][1][0][1]>.7))continue;const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[g[0]-a[0],g[1]-a[1],g[2]-a[2]],p=cr(d,e2),D=e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2];if(Math.abs(D)<1e-12)continue;const t=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],u=(t[0]*p[0]+t[1]*p[1]+t[2]*p[2])/D;if(u<-.001||u>1.001)continue;const q=cr(t,e1),v=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])/D;if(v<-.001||u+v>1.001)continue;const w=(e2[0]*q[0]+e2[1]*q[1]+e2[2]*q[2])/D;if(w>m&&w<far){m=w;W0=T[0][1];N=nz(cr(e1,e2))}}if(m<-8)return null;if(N[0]*d[0]+N[2]*d[2]<0)N=N.map(x=>-x);return{p:[o[0]+d[0]*(m+e),o[1],o[2]+d[2]*(m+e)],n:N,w:W0}};
  // front: a point given as it is seen from in front. round: by its angle about the trunk
  const front=(x,y,e)=>lay([x*H,y*H,0],[0,0,1],e),backP=(x,y,e)=>lay([x*H,y*H,0],[0,0,-1],e),round=(a,y,e)=>lay([0,y*H,.015*H],[Math.cos(a),0,Math.sin(a)],e);
  // ---- rope: three strands turning about each other. pts, how thick, how many turns to a length
  const rope=(pts,r,o={})=>{let len=0;for(let i=1;i<pts.length;i++)len+=hyp(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]);const n=o.n||Math.max(4,Math.round(len/(r*(o.fine||1.5)))),tw=len/(r*7.5);h.lock(pts,()=>r,{n,m:o.m||5,d:1,mat:M.skin,uv:null,bone:o.bone??B.ch,up:o.up||[.3,1,.2],f:(u,v)=>1+.09*Math.cos((u*2-v*tw*2)*TAU*.5*2),c:(u,v)=>mix(ROPE2,ROPE,.28+.72*(.5+.5*Math.cos((u*2-v*tw*2)*TAU*.5*2))),...o.x})};
  // four turns of it for a belt, and a bronze plate
  const bw=p=>[B.hip,B.ch,.4];for(let k=0;k<4;k++){const y=[.6365,.6170,.5985,.5835][k],A=[];for(let i=0;i<=26;i++){const a=i/26*TAU,Y=y+.0015*Math.sin(a*2+k*2),q=round(a,Math.max(Y,.594),[.006,.0075,.010,.013][k]*H).p;A.push([q[0],Y*H,q[2]])}rope(A,[.0112,.0112,.0108,.0080][k]*H,{n:44,bone:bw})}
  s.p(B.hip,K=>{const z=round(PI2,.62,0).p[2]+.027*H,y=.620*H;K.loft([zs(z-.012*H,.037*H,.037*H,y),zs(z+.004*H,.0375*H,.0375*H,y),zs(z+.007*H,.034*H,.034*H,y),zs(z+.0065*H,.031*H,.031*H,y)],22,CLASP2,M.metal,{cap:0});K.loft([zs(z+.0065*H,.031*H,.031*H,y),zs(z+.0085*H,.022*H,.022*H,y),zs(z+.009*H,.001,.001,y)],22,CLASP,M.skin,{cap:0})},B.ch,()=>.4);

  // thin drawn lines where muscles meet, finer than the net of the body could show them
  const ink=(L0,w,o={})=>{const n=o.n||8,G=[];for(let i=0;i<=n;i++){const[x,y]=cat(L0,i/n),g=lay([x*H,y*H,0],[0,0,o.back?-1:1],.0011*H,o.arm||0);if(!g)return;G.push(g)}h.grid(n,1,(u,v,i)=>{const a=G[Math.max(0,i-1)].p,b=G[Math.min(n,i+1)].p,g=G[i],t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),q=nz(cr(g.n,t)),x=(v-.5)*2*(w*H*Math.pow(Math.sin(PI*clamp(u*.94+.03)),.7)+.0002);return[0,1,2].map(k=>g.p[k]+q[k]*x)},{mat:M.skin,ao:.8,c:o.c||INK,bone:(p,u)=>{const W=G[Math.round(u*n)].w;return[W[0][0],W[1][0],W[1][1]]}})},INK=mul(DARK,.88);
  for(const q of[-1,1]){const X=L0=>L0.map(([x,y])=>[x*q,y]);
    ink(X([.010,.030,.052,.074,.094,.110].map(x=>[x,YL(x)-.001])),.0017,{n:12});
    for(let k=1;k<4;k++){const y=.606+.0365*k;ink(X([[.003,y+.003],[.016,y],[.031,y+.003],[.044,y+.011]]),.0012,{n:7})}
    ink(X([[.0450,.640],[.0480,.655],[.0470,.672]]),.0010,{n:4});ink(X([[.0465,.678],[.0480,.694],[.0420,.711]]),.0010,{n:4});
    // the arm: where the shoulder ends, the outer side of the biceps, the long muscle of the forearm
    ink(X([[.102,.760],[.122,.742],[.146,.731],[.164,.728]]),.0014,{arm:1});ink(X([[.157,.722],[.156,.694],[.149,.664]]),.0012,{arm:1});ink(X([[.152,.676],[.137,.640],[.131,.600]]),.0012,{arm:1,n:6});
    ink(X([[.014,.742],[.040,.722],[.066,.694],[.084,.660]]),.0012,{back:1});ink(X([[.036,.640],[.060,.652],[.090,.690]]),.0010,{back:1});}
  // nipples
  for(const q of[-1,1]){const a=front(q*.072,.7475,.0008*H);if(a)h.grid(8,1,(u,v)=>{const t=u*TAU,r=v*.0062*H,b=front(q*.072+Math.cos(t)*r/H*1.15,.7475+Math.sin(t)*r/H,.0008*H)||a;return b.p},{mat:M.skin,ao:.9,c:(u,v)=>v?mix(SK,0x8a5844,.75):mul(0x7a4a3a,.9),bone:B.ch})}

  // old scars, thin and paler than a wound
  for(const[x0,y0,x1,y1]of[[-.112,.806,-.050,.788],[.036,.797,.082,.779],[-.092,.690,-.056,.703],[.150,.742,.128,.716],[-.158,.728,-.136,.748],[.140,.612,.122,.592]]){const A=[],N=[];let W0=[1,1,0];for(let i=0;i<=5;i++){const g=lay([lerp(x0,x1,i/5)*H,lerp(y0,y1,i/5)*H,0],[0,0,1],.0006*H,1);if(g){A.push(g.p);N.push(g.n);W0=g.w}}if(A.length>3)h.lock(A,u=>.0021*H*Math.sin(PI*clamp(u*.96+.02))+.0003,{c:SCAR,mat:M.skin,uv:null,d:.3,m:3,n:6,up:v=>N[Math.round(v*(N.length-1))],bone:Array.isArray(W0[0])?[W0[0][0],W0[1][0],W0[1][1]]:W0})}
  // ---- ropes that carry the load: one cross before and behind; on each side a loop over the top beam, down behind, under the armpit and up over the shoulder
  const RR=.0098*H,soft=(L,n)=>{const O=[];for(let i=0;i<=n;i++)O.push(cat(L,i/n));return O};
  for(const q of[-1,1]){const A=[[.170*q*H,.878*H,-.040*H],[.156*q*H,.864*H,-.008*H],[.143*q*H,.852*H,.016*H]];for(let i=0;i<=12;i++){const u=i/12,x=lerp(.126,-.113,u),y=lerp(.834,.644,u)+.006*Math.sin(u*PI),g=front(x*q,y,(q>0?.009:.009+.013*bump(x,0,.030))*H);if(g)A.push(g.p)}rope(A,RR*1.12,{fine:1.8,m:6,bone:p=>[B.ch,B.uL+(q>0?0:3),.30*smooth(.105*H,.150*H,Math.abs(p[0]))]})}
  for(const q of[-1,1])for(const k of[-1,1]){const d=k*.0100,fz=(x,y,e)=>{const g=front(x*q,y,e*H);return g?g.p[2]/H:.05},bz=(x,y,e)=>{const g=backP(x*q,y,e*H);return g?g.p[2]/H:-.07},Q=[[.194+d*1.4,.955,-.078],[.194+d*1.5,.981,-.100],[.194+d*1.5,.984,-.150],[.192+d*1.4,.965,-.182],[.186+d,.915,-.187],[.176+d,.860,-.184],[.163+d,.800,-.163],[.150+d,.757,-.118],[.136+d,.722,bz(.118,.72,.012)-.012],[.134+d,.704,-.010],[.130+d,.718,.036],[.122+d,.752,fz(.110,.752,.010)-.004],[.124+d,.790,fz(.112,.785,.010)],[.133+d,.826,fz(.112,.822,.012)-.008],[.150+d,.852,.006],[.170+d,.872,-.034],[.184+d,.900,-.064],[.192+d*1.2,.930,-.076],[.194+d*1.4,.955,-.078]];
    rope(soft(Q,38).map(p=>[p[0]*q*H,p[1]*H,p[2]*H]),RR,{fine:2.1,bone:B.ch})}
  for(const q of[-1,1]){const A=[];for(let i=0;i<=8;i++){const u=i/8,g=backP(q*lerp(-.074,.118,u),lerp(.790,.644,u),(q>0?.0085:.0165)*H);if(g)A.push(g.p)}rope(A,RR*.95,{fine:1.9})}
  // round the wrists
  for(const q of[3,6])for(let k=0;k<3;k++){const y=.541-k*.0140,A=[];for(let i=0;i<=10;i++){const a=i/10*TAU,g=lay([c[q][0],y*H,c[q+2][2]],[Math.cos(a),0,Math.sin(a)],.006*H,1,.050*H);A.push(g?g.p:h.P(q,y*H,a,.02))}rope(A,.0076*H,{n:20,m:4,bone:q+1})}
  // ---- a piece of the bridge, thin from front to back: whole beams before and behind, the long ones between them broken off. the grain is drawn by the hair shader, along each timber
  s.p(B.ch,K=>{const b=K.single,R=RNG(9),jt=k=>(R()-.5)*(k||.003),
    face=(p,n,c0,c1,mat,uv)=>{const i0=b.n;p.forEach((q,i)=>{const k=i<2?c0:c1,id=b.v(q[0]*H,q[1]*H,q[2]*H,...n,...k,mat,0);if(uv)for(let j=0;j<3;j++)b.l[id*4+j]=clamp(uv[i][j])*255;else b.l[id*4+2]=255});b.ix.push(i0,i0+1,i0+2,i0,i0+2,i0+3)},
    // a timber along x, or standing (v): edges worn light above, dark below; ends show the cracked heart
    beam=(x0,x1,y0,y1,z0,z1,c,v)=>{const u0=R()*.6,C=(x,y,z)=>v?[y,x,z]:[x,y,z],N=(x,y,z)=>v?[y,x,z]:[x,y,z],fl=v?-1:1,[A0,A1,B0,B1]=v?[y0,y1,x0,x1]:[x0,x1,y0,y1],e=Math.min(.0045,(B1-B0)*.16),L0=A1-A0,j=[jt(),jt(),jt(),jt()],g=(q,k)=>[u0+q*(B1-B0)*5,k*L0*1.2,0],put=(P,n,k0,k1,uv)=>{if(v)P=[P[1],P[0],P[3],P[2]],uv=uv&&[uv[1],uv[0],uv[3],uv[2]];face(P,n,mul(c,k0),mul(c,k1),uv?M.hair:M.skin,uv)};
      for(const[z,nz1]of[[z1,1],[z0,-1]])for(const[a,q,k0,k1]of[[0,e/(B1-B0),.55,.80],[e/(B1-B0),1-e/(B1-B0),.92,1.0],[1-e/(B1-B0),1,1.45,1.55]]){const ya=lerp(B0,B1,a),yb=lerp(B0,B1,q),P=[C(A0+j[0],ya,z),C(A1+j[1],ya,z),C(A1+j[2],yb,z),C(A0+j[3],yb,z)],U=[g(a,0),g(a,1),g(q,1),g(q,0)];nz1>0?put(P,N(0,0,1),k0,k1,U):put([P[1],P[0],P[3],P[2]],N(0,0,-1),k0,k1,[U[1],U[0],U[3],U[2]])}
      const D=(z1-z0)/(B1-B0);put([C(A0+j[3],B1,z1),C(A1+j[2],B1,z1),C(A1+j[2],B1,z0),C(A0+j[3],B1,z0)],N(0,1,0),1.3,1.1,[g(0,0),g(0,1),g(D,1),g(D,0)]);put([C(A0+j[0],B0,z0),C(A1+j[1],B0,z0),C(A1+j[1],B0,z1),C(A0+j[0],B0,z1)],N(0,-1,0),.6,.6,[g(0,0),g(0,1),g(D,1),g(D,0)]);
      for(const[X,ja,jb,n]of[[A1,j[1],j[2],1],[A0,j[0],j[3],-1]]){const Q=[C(X+ja,B0,z1),C(X+ja,B0,z0),C(X+jb,B1,z0),C(X+jb,B1,z1)],m=C(X+(ja+jb)/2-n*.002,(B0+B1)/2,(z0+z1)/2);for(let i=0;i<4;i++){const p=Q[i],q=Q[(i+1)%4];n*fl>0?face([p,q,m,m],N(n,0,0),mul(c,1.12+.12*(i%2)),mul(c,.72),M.skin):face([q,p,m,m],N(n,0,0),mul(c,1.12+.12*(i%2)),mul(c,.72),M.skin)}}},
    // where a beam broke: slats of pale wood, each torn off at its own length
    torn=(x,sd,y0,y1,z0,z1,l)=>{for(let i=0;i<4;i++)for(let k=0;k<2;k++){const ya=lerp(y0,y1,i/4)-.0004,yb=lerp(y0,y1,(i+1)/4)+.0004,za=lerp(z0,z1,k/2),zb=lerp(z0,z1,(k+1)/2),g=l*(.25+.9*R()),X=x+sd*g,t=lerp(ya,yb,.2+.6*R()),u0=R()*.8,k0=.80+.35*R(),x0=x-sd*.010,U=[[u0,0,0],[u0,.3,0],[u0+.08,.3,0],[u0+.08,0,0]],h0=(yb-ya)*(.30+.2*R()),dz=(zb-za)*.12,X2=X-sd*g*.30*R(),P=[[x0,ya,zb],[X2,t-h0,zb-dz],[X,t+h0,zb-dz],[x0,yb,zb],[x0,ya,za],[X2,t-h0,za+dz],[X,t+h0,za+dz],[x0,yb,za]],Fc=(a,n,k1)=>face((sd>0?a:[a[1],a[0],a[3],a[2]]).map(i=>P[i]),n,mul(RAW,k0*k1),mul(RAW,k0*k1*1.1),M.hair,U);
        Fc([0,1,2,3],[0,0,1],1);Fc([5,4,7,6],[0,0,-1],1);Fc([3,2,6,7],[0,1,0],1.15);Fc([4,5,1,0],[0,-1,0],.65);Fc([1,5,6,2],[sd,0,0],1.2)}},
    broken=(hl,l,y0,y1,z0,z1,c)=>{const a=hl*(.985+.03*R()),e=hl*(.985+.03*R());beam(-a,e,y0,y1,z0,z1,c);torn(e,1,y0,y1,z0,z1,l*(.85+.4*R()));torn(-a,-1,y0,y1,z0,z1,l*(.85+.4*R()))};
    // the dark inside, so that no daylight shows between the tiers
    beam(-.262,.262,.868,.925,-.140,-.130,0x2b211b);beam(-.205,.205,.800,.880,-.133,-.123,0x2b211b);
    beam(-.282,.282,.950,.9735,-.133,-.104,OAK3);beam(-.276,.286,.949,.972,-.166,-.136,OAK);
    beam(-.332,.332,.912,.951,-.120,-.090,OAK);broken(.337,.033,.914,.949,-.147,-.121,OAK2);beam(-.314,.314,.913,.950,-.175,-.148,OAK3);
    broken(.284,.026,.8735,.8985,-.120,-.092,OAK2);broken(.286,.026,.8735,.898,-.172,-.144,OAK);
    broken(.240,.022,.8515,.8730,-.120,-.095,OAK3);broken(.236,.024,.8515,.873,-.168,-.142,OAK2);
    beam(-.226,.226,.795,.832,-.121,-.098,OAK);beam(-.222,.225,.7955,.833,-.150,-.123,OAK3);
    for(const x of[-.212,-.150,.150,.212])beam(x-.013,x+.013,.829,.853,-.158,-.104,OAK2,1);
    // posts that lock the tiers, before and behind, and the bracket feet
    for(const x of[-.1545,-.0925,.0925,.1545])beam(x-.0115,x+.0115,.868,.914,-.100,-.089,POST,1);
    for(const x of[-.0966,0,.0966]){beam(x-.0145,x+.0145,.866,.915,-.181,-.165,POST,1);beam(x-.0145,x+.0145,x?.814:.804,.856,-.177,-.148,POST,1);beam(x*1.09-.0155,x*1.09+.0155,.777,.800,-.156,-.108,POST,1)}});
  // ---- the torn skirt, wound left over right
  const SY=.590*H,HM=.262*H,F0=[[.126,.089,.024],[.142,.097,.022],[.154,.102,.020],[.166,.108,.018],[.177,.114,.017],[.187,.119,.017],[.196,.124,.017]],
    fold=(a,t)=>{const q=a*6+Math.sin(a*2.3+.9)*1.0;return Math.sin(q*2+Math.sin(q*2)*.6)*.66+Math.sin(q*3.7+1.7+t*1.0)*.34},
    skin=(a,y,l)=>{const t=clamp((SY-y)/(SY-HM)),[w,d,m]=cat(F0,t),r=1/Math.sqrt((Math.cos(a)/w)**2+(Math.sin(a)/d)**2),R=r*H+l+(.006+.024*Math.pow(t,.7))*fold(a,t);return[Math.cos(a)*R,y,m*H+Math.sin(a)*R]},
    legs=p=>{const lf=p[0]>0,k=p[1]>c[10][1]-.01*H;return[B.hip,k?(lf?B.tL:B.tR):(lf?B.sL:B.sR),smooth(.57*H,.40*H,p[1])*.82*smooth(0,.09,Math.abs(p[0]))]},OV=[];
  const cloth=(a0,a1,y1,l,k,o={})=>{const n=o.seg||Math.round(Math.abs(a1-a0)*13),G0=(x,t)=>typeof x==='function'?x(t):x,A=(u,v)=>lerp(G0(a0,v),G0(a1,v),u),ab=OV.slice();h.grid(n,o.rows||10,(u,v)=>skin(A(u,v),lerp(SY,y1(u),v),l*(.3+.7*smooth(0,.1,v))),{flip:true,mat:M.skin,c:(u,v,p)=>{const a=A(u,v);let q=1;for(const[b0,b1,g]of ab){const w=((a-b0(v))%TAU+TAU)%TAU,W=b1(v)-b0(v);if(w>W){const e=Math.min(w-W,TAU-w);if(e<.16&&p[1]>g-.05)q=Math.min(q,lerp(.62,1,smooth(.02,.16,e)))}}const ed=o.close?0:Math.max(smooth(.05,.02,u),smooth(.95,.98,u));return mul(SKIRT,k*q*(1+.35*ed)*(1+.16*fold(a,(SY-p[1])/(SY-HM))*smooth(.02,.3,v))*(1+.25*smooth(.9,.3,p[1])))},ao:(u,v,p)=>1-.62*smooth(.1,-.8,fold(A(u,v),(SY-p[1])/(SY-HM)))*smooth(.02,.3,v),bone:legs,close:!!o.close,...o.x})};
  const hem=(seed,n,y,d)=>{const r=tears(seed,n);return u=>(y(u)-d*r(u))*H};
  {const a0=v=>PI2+.36+.62*smooth(0,1,v),a1=v=>PI+1.10;cloth(a0,a1,hem(5,15,u=>.300+.010*u,.080),.032,1.06,{rows:10,seg:30});OV.push([a0,a1,.24*H]);
   const b0=v=>-PI2+.36+.42*smooth(0,1,v),b1=v=>.62;cloth(b0,b1,hem(8,12,u=>.308-.01*u,.075),.030,1.05,{rows:9,seg:24});OV.push([b0,b1,.25*H])}
  cloth(0,TAU,(g=>u=>g(u))(hem(3,38,u=>.292-.012*Math.sin(u*TAU*2),.078)),0,.94,{seg:76,rows:12,close:true});
  // the ends of the belt
  for(const[a,y,l,sw]of[[1.16,.415,.030,.3],[1.03,.3285,.036,-.2],[.90,.392,.030,.5]]){const A=[];for(let i=0;i<=8;i++){const Y=lerp(.606,y,i/8)*H,p=skin(lerp(1.05,a,smooth(0,.35,i/8))+.012*Math.sin(i*.9+sw*9),Math.min(Y,SY),l+.012);A.push([p[0],Y,p[2]+(i===0?.016:0)])}const e=A[8],nd=nz([e[0],0,e[2]]);for(let k=-2;k<=2;k++)h.lock([[e[0]+k*.004,e[1]+.02,e[2]],[e[0]+k*.007,e[1]-.012,e[2]],[e[0]+k*.011,e[1]-.034-.008*(k&1),e[2]+.002]],u=>.0052*(1-.75*u),{c:k&1?ROPE2:ROPE,mat:M.cloth,uv:null,n:3,m:3,d:.5,up:nd,bone:legs});rope(A,.0088*H,{bone:p=>{const w=legs(p);return p[1]>.575*H?[B.hip,B.ch,.4]:w}})}
  // ---- breeches, tied under the knee, and the shins bound over them
  for(const q of[9,12]){const wv=(a,y)=>.009*Math.sin(a*3+y*30)+.006*Math.sin(a*5-y*55);h.wrap(q,[[.43*H,()=>.018],[.34*H,()=>.034],[.275*H,a=>.050],[.236*H,a=>.050],[.212*H,a=>.020],[.204*H,()=>.010]],{seg:20,fine:2,mat:M.skin,c:(u,v)=>mul(TROUS,1.05-.25*smooth(.8,1,v)),disp:(a,v,y)=>wv(a,y)*smooth(0,.4,v)*(1-smooth(.85,1,v))});
    h.wrap(q,[[.208*H,()=>.012],[.190*H,()=>.026],[.165*H,()=>.020],[.135*H,()=>.016],[.105*H,()=>.014],[.094*H,()=>.012]],{seg:18,fine:2,mat:M.skin,c:(u,v)=>mul(TROUS,1.18+.12*Math.sin(v*34+u*6)),disp:(a,v,y)=>.004*Math.sin(y*230+Math.sin(a+1)*2.5)});
    const ring=(y,tilt,ph,e)=>{const A=[];for(let i=0;i<=12;i++){const a=i/12*TAU;A.push(h.P(q,(y+tilt*Math.sin(a+ph))*H,a,e))}return A},x=q===9?1:-1;rope(ring(.2065,.002,0,.024),.0070*H,{n:22,m:4,bone:q+1});for(const[y,g]of[[.146,.016],[.146,-.016],[.122,.003]])rope(ring(y,g,x>0?0:PI,.030),.0058*H,{n:22,m:4,bone:q+1})}
  // ---- feet: strap sandals on a sole of rope
  // The same spread for flesh, leather and rope. Move cut pieces in rest space,
  // then put the straps round the widened foot in standing space.
  const spread=(x,y)=>(x-Math.sign(x)*c[11][0])*.39*smooth(.096*H,.04*H,y);
  const delta=V3(),move=v=>delta.set(spread(v.x,v.y),0,0).applyQuaternion(P.bq[v.bn]).toArray();
  const sole=([x,y,z],sd)=>[sd*(x+spread(x,y)),y,z];
  h.cut('foot',{c:SK3,mat:M.skin,move});h.cut('rest',{keep:v=>v.leg>.5?.112*H-v.y:-1,c:SK3,mat:M.skin,off:v=>.004*H*smooth(.05*H,.09*H,v.y),move});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.018-v.y,.25-v.ny),c:ROPE,off:.0170,mat:M.cloth,move});
  {const V=P.sv,ix=h.d.ix,Tr=[];for(const g of['foot','rest']){const[a,n]=h.d.J.t[g];for(let t=a;t<a+n;t+=3){const I=[ix[t]*3,ix[t+1]*3,ix[t+2]*3];if(V[I[0]+1]<.10*H)Tr.push(I)}}
    // where a line from outside first meets the foot
    const hit=(o,d)=>{let m=9;for(const[a,b,e]of Tr){const e1=[V[b]-V[a],V[b+1]-V[a+1],V[b+2]-V[a+2]],e2=[V[e]-V[a],V[e+1]-V[a+1],V[e+2]-V[a+2]],p=cr(d,e2),D=e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2];if(Math.abs(D)<1e-12)continue;const t=[o[0]-V[a],o[1]-V[a+1],o[2]-V[a+2]],u=(t[0]*p[0]+t[1]*p[1]+t[2]*p[2])/D;if(u<0||u>1)continue;const q=cr(t,e1),v=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])/D;if(v<0||u+v>1)continue;const w=(e2[0]*q[0]+e2[1]*q[1]+e2[2]*q[2])/D;if(w>0&&w<m)m=w}return m<9?m:null};
    const fx=.0615*H,thong=(A,w,o={})=>{for(const sd of[1,-1])h.lock(A.map(p=>sole(p,sd)),()=>w,{c:o.c||LEATH,mat:M.skin,uv:null,d:.9,m:3,n:o.n||A.length+3,bone:sd>0?11:14,...o})};
    const over=(z0,z1,k)=>{const A=[];for(let i=0;i<=8;i++){const t=i/8,a=PI*(.03+.94*t),z=lerp(z0,z1,t)*H,d=[-Math.cos(a),-Math.sin(a),0],o=[fx-d[0]*.09*H,.006*H-d[1]*.09*H,z],m=hit(o,d)??.05*H;A.push([o[0]+d[0]*(m-k),Math.max(.004,o[1]+d[1]*(m-k)),z])}return A};
    for(const[a,b,k]of[[.066,.074,.004],[.004,.058,.005],[.056,.002,.008]])thong(over(a,b,k),.0088,{d:.45,up:(v,p)=>nz([p[0]-Math.sign(p[0])*fx,.035*H,0])});
    // The ankle tie is closed and bends with the joint, including the back of the heel.
    for(const q of[9,12])h.grid(20,4,(u,v)=>{
      const a=u*TAU,y=(.066+.002*Math.sin(a))*H+.018*(.5-v),p=h.P(q,y,a,.004+.006*Math.sin(v*PI));
      p[0]+=spread(p[0],y);return p
    },{close:true,flip:true,c:(u,v)=>mul(LEATH,.72+.32*Math.sin(v*PI)),mat:M.skin,bone:h.wt(q,{})});
    {const A=[];for(let i=0;i<=20;i++){const a=i/20*TAU,o=[fx+Math.cos(a)*.05*H,.010*H,.030*H+Math.sin(a)*.12*H],d=nz([fx-o[0],0,.030*H-o[2]]),m=hit(o,d)??.04*H;A.push([o[0]+d[0]*(m-.012),.012,o[2]+d[2]*(m-.012)])}for(const sd of[1,-1])rope(A.map(p=>sole(p,sd)),.0135,{n:34,m:4,bone:sd>0?11:14})}}
  // ---- hair, combed up from every side into a knot with a wooden pin through it
  const kb=[0,L.top[1]+.004*H,.004*H];h.cap(ln,{to:kb,c:HAIR2,sub:0,off:v=>(.0075+.004*smooth(.02*U,.07*U,v.r[1]-L.eye[1]))*U,n:30,rough:.35});
  h.sph([0,1,0]);const sc=h.sc;
  for(const q of[-1,1])for(let i=0;i<31;i++){const g=clamp((i+.5*(hash2(i,q)-.5))/30),a=lerp(.02,PI-.12,g),// where it grows, from the brow round to the nape
      A=g<.36?h.at(q*lerp(.002,.041,g/.36),lerp(.0520,.034,Math.pow(g/.36,2)),lerp(.054,.036,Math.pow(g/.36,1.4))):g<.6?h.at(q*lerp(.043,.047,(g-.36)/.24),lerp(.022,.006,(g-.36)/.24),lerp(.032,-.012,(g-.36)/.24)):h.at(q*lerp(.044,.004,(g-.6)/.4),lerp(-.012,-.046,smooth(0,1,(g-.6)/.4)),lerp(-.024,-.052,(g-.6)/.4)),
      C=[q*Math.sin(a)*.024*U,L.top[1]-.004*U,kb[2]+Math.cos(a)*.024*U];h.comb(A,C,u=>.0052*U*(.12+.88*smooth(0,.39,u))*(1-.42*smooth(.6,1,u)),{solid:1,c:[HAIR,0xb2a394,HAIR][i%3],lift:u=>.0072+.0050*Math.pow(Math.sin(clamp(u*1.1)*PI*.8),1.3)+.0010*Math.sin(i*2.3),d:.15,n:6,m:3})}
  const BN=(a,e,g=0)=>{const r=.0335*H*(1+.05*Math.cos((a+1.5*e)*3)*Math.cos(e))+g;return[Math.cos(a)*Math.cos(e)*r*1.04,1.0285*H+Math.sin(e)*r*.90-Math.sin(a)*Math.cos(e)*r*.18,Math.sin(a)*Math.cos(e)*r]};
  h.grid(18,8,(u,v)=>BN(u*TAU,lerp(-.62,1.0,v)*PI2),{close:true,flip:true,c:(u,v)=>mul(mix(HAIR2,HAIR,.5+.5*Math.cos((u*TAU+1.5*lerp(-.62,1,v)*PI2)*3)),1-.25*smooth(.25,0,v)),mat:M.hair,bone:B.hd,uv:(u,v)=>{const q=u*2+v*.55;return[Math.abs((q%2+2)%2-1)*.9+.05,v]}});
  for(let i=0;i<8;i++){const a0=i/8*TAU+.3,A=[],N=[];for(let j=0;j<=6;j++){const t=j/6,e=lerp(-.55,.92,t)*PI2,p=BN(a0-1.5*(e+.86)+.12*Math.sin(i*2.1),e,.0012*H);A.push(p);N.push(nz([p[0],p[1]-1.0285*H,p[2]]))}h.lock(A,t=>.0082*H*(.6+.4*Math.sin(t*PI))*(1-.5*t),{c:[HAIR,HAIR2,0xab9c8c][i%3],solid:1,d:.13,n:8,m:4,up:v=>N[Math.min(6,Math.round(v*6))]})}
  {const A=[];for(let i=0;i<=12;i++){const a=i/12*TAU;A.push([Math.cos(a)*.0310*H,(1.0045+.004*Math.sin(a))*H,.003*H+Math.sin(a)*.0305*H])}h.lock(A,()=>.0052*H,{c:0x8a6a4e,mat:M.cloth,uv:null,d:1,m:5,n:16})}
  h.lock([[-.069*H,1.0100*H,.006*H],[0,1.0070*H,.004*H],[.054*H,1.0045*H,.002*H]],()=>.0045*H,{c:0x7a5233,mat:M.wood,uv:null,d:1,m:6,n:4,f:(u,v)=>v<.01||v>.99?.6:1});
  // tufts that got away over the ears, and at the nape
  for(const q of[-1,1])for(const[A,w,k]of[
    [[[.038,.034,.020],[.0500,.022,.010],[.0590,.014,.000],[.0670,.016,-.006],[.0720,.024,-.010]],.0092,HAIR],
    [[[.040,.026,.006],[.0520,.012,-.004],[.0620,.002,-.010],[.0710,.001,-.014],[.0780,.007,-.018]],.0094,HAIR2],
    [[[.042,.014,-.010],[.0525,-.004,-.018],[.0600,-.018,-.022],[.0670,-.026,-.022],[.0730,-.026,-.022]],.0092,HAIR],
    [[[.042,.004,-.020],[.0500,-.020,-.028],[.0540,-.040,-.030],[.0600,-.054,-.026]],.0092,HAIR2],
    [[[.034,-.012,-.042],[.0390,-.038,-.046],[.0380,-.058,-.048],[.0430,-.074,-.046]],.0100,HAIR],
    [[[.020,-.022,-.052],[.0230,-.046,-.055],[.0190,-.066,-.056],[.0230,-.082,-.056]],.0100,HAIR2],
    [[[.006,-.024,-.055],[.0080,-.048,-.058],[.0040,-.068,-.058],[.0070,-.084,-.060]],.0095,HAIR],
    [[[.041,.012,.030],[.0460,-.003,.030],[.0460,-.010,.026],[.0430,-.016,.026]],.0032,HAIR2]])h.wisp(A.map(([x,y,z])=>[q*x,y,z]),w,k,{n:8,m:4,d:.22});
  // Fine strands lie almost flush on the brow and jaw. A shallow ridge takes the light.
  const strand=(A,w,o)=>{
    const n=o.n,up=o.up;
    h.grid(2,n,(u,t,i)=>{
      const p=cat(A,t),a=cat(A,t-.5/n),b=cat(A,t+.5/n),normal=typeof up==='function'?up(t,p):up;
      const across=nz(cr(normal,b.map((q,k)=>q-a[k]))),r=w(t);
      return p.map((v,k)=>v+r*(i===1?normal[k]*.18:across[k]*(i-1)))
    },{c:o.c,mat:M.skin,bone:o.bone})
  };
  // Brows grow straight out from the bridge. The outer hairs lie low at the temples.
  G.sew(h).furrow(sk,[[.023,.024,.0006,.0015,.26],[.027,.030,.0007,.002,.27],[.023,.036,.00055,.002,.21]]);
  for(const side of[-1,1]){
    const brow=(x,j,e)=>{
      const y=L.eye[1]+(.009+.0078*smooth(.006,.026,x)-.0042*smooth(.028,.042,x)+j)*U;
      const z=h.face(Math.min(x,.034)*U,y)??.05*H;
      return[side*x*U,y,z+(e-Math.max(0,x-.034)*1.2)*U]
    };
    for(let i=0;i<20;i++){
      const u=i/19,x=.005+u*.028,j=(hash2(i,side)-.5)*.0077,k=hash2(i,4);
      const A=[brow(x,j-.001,0),brow(x+.004,j,.0024),brow(x+.009,j+.001,.0030),brow(x+.010+k*.0048,j+.0006,.0010)];
      strand(A,t=>(.0018+.0011*k)*U*Math.sin(.25+2.89*t),{c:mix(HAIR,0xd2c6b7,k),n:5,up:[0,.5,1]})
    }
  }
  // the beard on the cheeks: hair lying on the skin, from the ear slanting to the corner of the mouth
  {const rel=v=>[Math.abs(v.r[0])/U,(v.r[1]-L.eye[1])/U,(v.r[2]-L.ear[2])/U],ly=(L.lip[1]-L.eye[1])/U;h.cut('head',{keep:v=>{const[x,y,z]=rel(v);return Math.min(-.002-.58*Math.max(0,z-.012)+.0016*Math.sin(z*900)-y,z-.0085,Math.max(x-.0170,ly-.009-y))*U},off:v=>.0042*U*smooth(0,.008*U,v.k),mat:M.skin,ao:1,c:v=>{const[x,y,z]=rel(v);return mix(SK,mix(HAIR2,HAIR,.58+.35*Math.cos((z+.31*y)*790)),.45+.55*smooth(0,.006*U,v.k))}})}
  // ---- the beard, full from ear to ear and drawn to a point
  const bb=p=>[B.hd,B.ch,.35*smooth(.845*H,.800*H,p[1])];
  {const T0=[[.901,.028,.044,.018],[.889,.0385,.050,.026],[.874,.0390,.057,.028],[.859,.0330,.066,.026],[.844,.0265,.074,.022],[.829,.0190,.080,.017],[.813,.0105,.084,.011],[.797,.002,.086,.003]],
      pt=(u,v,o=0)=>{const[y,w,z,d]=cat(T0,v),a=PI*(1.12-1.24*u),x=u*2-1,wv=(.0014*Math.sin(x*9+v*12)+.0010*Math.sin(x*21-v*9))*smooth(.05,.3,v);return[(Math.cos(a)*w+wv)*H+o*Math.cos(a),y*H,(z+Math.max(-.2,Math.sin(a))*d)*H+o*Math.sin(a)]};
    h.grid(32,14,(u,v)=>pt(u,v,.0022*Math.sin(u*TAU*13+Math.sin(v*8)*1.2)*smooth(0,.15,v)),{c:(u,v)=>mix(HAIR,HAIR3,.27-.20*Math.sin(u*TAU*13+Math.sin(v*8)*1.2)),mat:M.skin,bone:bb});
    h.grid(8,6,(u,v)=>{const p=pt(1-u,v,-.004);return[p[0],p[1],Math.min(p[2],(cat(T0,v)[2]-.001)*H)]},{c:HAIR3,mat:M.skin,bone:bb});
    for(let i=0;i<59;i++){const x=((i*23)%59+.5)/59,m=1-Math.abs(x*2-1),st=.02+.12*(i%3),en=lerp(.46,1.03,Math.pow(m,.7))-.08*(i%3===1?1:0),A=[],N=[];for(let j=0;j<=8;j++){const t=j/8,v=lerp(st,en,t),u=lerp(x,.5,.35*t*t)+.018*Math.sin(t*11+i*1.9)*smooth(0,.3,t),p=pt(u,v,-.007*smooth(.16,0,t)+.0012+.0020*Math.sin(t*PI)+i*.000042);A.push(p);N.push(nz([p[0],.02,.05+Math.max(0,p[2]-.05*H)]))}strand(A,t=>.0026*H*(.45+.55*smooth(0,.25,t))*Math.pow(1-t,.55)+.0002,{c:mix(HAIR2,0xbbae9e,hash2(i,14)),n:8,bone:bb,up:v=>N[Math.min(8,Math.round(v*8))]})}
    for(const q of[-1,1])for(let i=0;i<16;i++){const g=i/15,x=lerp(.0375,.0225,g)*U,y=L.eye[1]+lerp(-.030,-.0520,g)*U,z0=h.face(x,y)??.03*H,A=[[x*.97,y+.006*U,z0-.0010*U],[x*1.0,y-.010*U,z0+.0030*U],[x*.95,y-.028*U,z0+.0060*U],[x*.80,y-.050*U,z0+lerp(.018,.012,g)*U]].map(p=>[q*p[0],p[1],p[2]]);strand(A,u=>.0029*U*(.18+.82*smooth(0,.35,u))*Math.pow(1-u,.6)+.0002,{c:i%2?0xb0a192:HAIR,n:6,bone:bb,up:(v,p)=>nz([p[0]*1.2,0,p[2]-.01*H])})}
    // One continuous moustache follows the face. The lips have an opening in the mesh:
    // carry the hair across it at the depth of the upper lip.
    const lip=(x,v,e=0)=>{
      const t=Math.pow(Math.abs(x)/.033,1.5),y=L.eye[1]-U*lerp(.0318+.014*t,.046+.019*t,v);
      const z=h.face(x*U,y)??L.lip[2];
      return[x*U,y,Math.min(L.nose[2]-.0034*U,z+(.001+.0039*Math.sin(v*PI)+e)*U)]
    };
    h.grid(32,5,(u,v)=>lip((u*2-1)*.033,v),{c:(u,v)=>mix(HAIR2,HAIR,.24+.64*Math.sin(v*PI)),mat:M.skin,bone:B.hd});
    for(const q of[-1,1])for(let i=0;i<17;i++){
      const k=hash2(i,q),j=i/16,x0=.0003+.018*j,x1=.004+.028*j,A=[];
      for(let m=0;m<=6;m++){
        const u=m/6,v=.06+(.82+.19*k)*u,x=lerp(x0,x1,Math.sin(u*PI*.48));
        A.push(lip(x*q,v,.0004+.0012*Math.sin(u*PI)))
      }
      strand(A,u=>(.0016+.0013*k)*U*Math.sin(.29+2.85*u),{c:mix(HAIR2,0xc1b3a3,k),n:6,up:[0,.2,1]})
    }}
};
}
