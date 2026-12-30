// The old boatman with five knots on his rope. Cut on his body after design/cast/cy-lao. The helpers of G.sew are in cast_shang.js
'use strict';
{
const M=G.MAT,B=G.B,MO=G.MONSTERS,H=1.765,f=MO.lao;f.dim=G.bodyDim('lao',H);f.peel=0;
const SLATE=0x777874,SLATE2=0x6a6c69,CUFF=0xb5a999,ROPE=0xa58e70,TROU=0x5a5752,SHOE=0x79644f,SOLE=0x94795c,ST0=0x7a6147,ST1=0xae9068,STD=0x5e482d,HAT0=0x8a6b45,HAT1=0xb99669,RIM=0xa8834f,CORD=0xa99a86,W0=0x9b9289,W1=0xada49b,W2=0xbfb6ac;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,Z=G.sew(h),{bump,mul,mix,tube,box,lat,nz,cr}=Z,sk=G.FACES.lao.s.map(x=>x/255),PI2=PI/2,wy=.606*H,E=(x,y,z)=>[x*H,L.eye[1]+y*H,z*H],tab=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1];return lerp(a[1],b[1],clamp((y-a[0])/(b[0]-a[0])))},rn=(i,j)=>hash2(i*1.7+3,j*2.3+11);
  // ---- skin: a lean face and neck, forearms, bare calves
  const VT=[[.748,0],[.81,.027],[.845,.043],[.95,.043]],V=v=>tab(VT,v.y/H)*H-Math.abs(v.x-.003*H);
  const lean=v=>{const y=v.r[1]/H,x=v.r[0]/H,z=v.r[2]/H,k=smooth(.930,.900,y)*smooth(.845,.875,y);return[-x*(.06*k+.10*bump(y,.897,.013)*smooth(.018,.032,Math.abs(x))*smooth(.005,.03,z))*H,0,0]};
  // under the thick of the fringe the scalp is left out
  const D=PI/180,UP=[[56,.014],[64,.032],[74,.046],[90,.051],[112,.050],[132,.041],[150,.029],[166,.018],[180,.014]].map(([a,y])=>[a*D,y]),LO=[[56,.010],[64,-.003],[71,-.011],[78,.006],[86,.017],[96,.016],[104,.004],[114,-.014],[130,-.029],[150,-.043],[180,-.047]].map(([a,y])=>[a*D,y]),up=q=>tab(UP,Math.abs(q)),lo=q=>tab(LO,Math.abs(q)),Q0=56*D,zc=L.ear[2]*.6;
  // the cords of an old neck, running together over the breastbone
  const cord=(c,v)=>{const y=v.r[1]/H,x=Math.abs(v.r[0])/H,z=v.r[2]/H,k=smooth(.800,.822,y)*smooth(.880,.858,y)*smooth(0,.02,z),t=.007+.27*(y-.806);return c.map(q=>q*(1-.22*k*bump(x,t+.0060,.0055)-.10*k*bump(x,0,.004)+.07*k*bump(x,t,.0035)))};
  Z.head(sk,{face:'lao',age:{bag:.30,fold:.22,mouth:0,hollow:.18,socket:.05},move:lean,seam:.848,tint:cord,keep:v=>{const x=Math.abs(v.r[0]),q=Math.atan2(x,v.r[2]-zc),y=(v.r[1]-L.eye[1])/H;return q>Q0+.3&&Math.abs(q-98*D)>.44&&x<.0405*H&&y<up(q)-.013&&y>lo(q)+.013?-1:v.r[1]-.822*H}});h.hands(sk,{L:'r',R:'g'});
  h.cut('rest',{keep:v=>v.arm>.45?v.s-1.35:v.arm>.2?-1:v.y<.40*H?-1:v.z>.01?Math.max(Math.min(V(v)+.014,.848*H-v.y),Math.min(v.y-.832*H,.060*H-Math.abs(v.x))):Math.min(v.y-.835*H,.055*H-Math.abs(v.x)),c:v=>v.y>.70*H&&v.arm<.3?cord(Z.neck(sk,v),v):mul(sk,v.y<.4*H?.96*Z.low(v.y):.96),off:v=>v.arm>.4?-.002*bump(v.s,1.5,.3):0,mat:M.skin,ao:v=>.35+.65*v.ao});
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.275*H-v.y,v.y-.028*H),sub:0,mat:M.skin,c:v=>{const y=v.y/H,b=-Math.sin(v.a),s=Math.abs(Math.cos(v.a));return mul(sk,.98*Z.low(v.y)*(1-.13*bump(y,.125,.05)*smooth(.55,.95,s)*(b>0?1:.4)-.10*bump(y,.150,.012)*smooth(.3,1,b)+.05*bump(y,.19,.04)*smooth(.4,1,b)))},off:v=>{const y=v.y/H,b=-Math.sin(v.a),s=Math.abs(Math.cos(v.a));return -.004-.0085*smooth(.165,.085,y)+.0125*bump(y,.197,.055)*Math.max(0,b)-.0035*bump(y,.10,.05)*s+.004*bump(y,.052,.014)*s+.003*bump(y,.262,.02)*Math.max(0,-b)}});
  // ---- the wrapped jacket
  const S=Z.shape([[.875,.038,.052,.018],[.855,.055,.058,.032],[.83,.095,.060,.048],[.79,.105,.074,.062],[.74,.100,.086,.066],[.69,.096,.094,.060],[.645,.093,.098,.055],[.606,.088,.094,.050]],{g:.006,disp:(a,y)=>.005*bump(y,.640*H,.035)*Math.sin(a*7+y*20)});
  const leg=Z.lap({shin:0,k:.75}),K=Z.shape([[.612,.088,.094,.050],[.56,.101,.0995,.060],[.50,.109,.1035,.074],[.41,.114,.1045,.080]],{limb:'legs',g:.008,lo:.42,bone:leg,disp:(a,y)=>.0065*smooth(.60*H,.46*H,y)*(Math.sin(a*8+Math.sin(a*3))*.7+Math.sin(a*15+1)*.3)});
  h.cut('shell',{keep:v=>v.arm>.5?Math.min(1.44-v.s,v.s-.70):Math.min(v.y-(wy-.012),v.z<0?.70*H-v.y:9,Math.max(.074*H-Math.abs(v.x),.70*H-v.y),v.z>0&&v.arm<.15?-V(v)-.004:9),sub:0,c:v=>mul(SLATE,v.arm>.5?1-.08*Math.sin(v.s*20+v.a):1),
    move:v=>{if(v.arm>.6)return null;const a=Math.atan2(v.z,v.x),r=hyp(v.x,v.z),k=(1-smooth(.05,.6,v.arm))*smooth(.862*H,.815*H,v.y),t=S.R(a,v.y)-r-.004;return[Math.cos(a)*t*k,0,Math.sin(a)*t*k]},off:v=>v.arm<.5?.004+.005*smooth(.1,.5,v.arm):.010+.010*smooth(.5,1.2,v.s)+.005*Math.sin(v.s*17+Math.sin(v.a)*2)*smooth(.7,1,v.s)});
  for(const q of[3,6]){const o=q===3?0:PI;h.wrap(q,[[.590*H,.014],[.592*H,.026],[.585*H,.030],[.570*H,.031],[.560*H,.028],[.556*H,.022],[.560*H,.010]],{seg:14,dy:a=>.012*Math.cos(a-o),c:(u,v)=>mul(CUFF,v<.12?.7:v>.85?.55:1-.10*Math.max(0,Math.sin(u*TAU*3+v*9)))})}
  // skirts of the jacket: the right side under, the left one over it, every hem at its own height
  {const c1=(u,v)=>mul(SLATE,1.02-.08*v),hr=a=>tab([[PI2-.35,.412],[PI2+.33,.4180],[PI2+.62,.448],[PI,.478],[PI+.8,.468],[PI+PI2+.4,.450]],a),hl=a=>tab([[-PI2-.35,.470],[-.7,.470],[0,.486],[.6,.470],[PI2-.2,.440],[PI2+.1,.429]],a);
   Z.part(K,22,5,(u,v)=>{const a=lerp(PI2-.30,PI+PI2+.35,u);return[a,lerp(wy+.004,hr(a)*H,v)]},0,{flip:true,c:c1});
   Z.part(K,4,4,(u,v)=>{const x=lerp(-.004,-.050,u);return[K.ax(x*H,lerp(wy,.485*H,v)),lerp(wy+.004,(.483+.004*u)*H,v)]},.0050,{flip:true,th:.003,cb:0x3f484e,c:c1});
   Z.part(K,22,5,(u,v)=>{const a=lerp(-PI2-.30,K.ax(lerp(-.023,-.007,v)*H,lerp(wy,.43*H,v)),u);return[a,lerp(wy+.004,hl(a)*H,v)]},.0085,{flip:true,th:.004,cb:0x3f484e,c:(u,v)=>mul(SLATE,(1.02-.08*v)*(u>.97?.86:1))})}
  // the edges where it crosses on the breast
  Z.tape(S,S.on([[-.0440,.850],[-.0290,.812],[-.0120,.778],[.004,.746],[.014,.725]]),.0135,.0055,{n:12,m:1,flip:true,c:0x565d60,th:.003});Z.tape(S,S.on([[.0480,.850],[.0340,.812],[.0130,.765],[-.018,.710],[-.043,.662],[-.058,.622]]),.0165,.0095,{n:16,m:1,c:0x565d60,th:.004});
  // ---- the rope: one turn, and two ends with five knots, one for each he brought home
  const TW=k=>(u,v)=>mul(ROPE,.88+.30*Math.sin(u*TAU+v*k)),strand=k=>(u,t)=>1+.16*Math.sin(u*TAU+t*k);
  {const R=[];for(let i=0;i<=28;i++){const a=PI2+.5+i/28*TAU;R.push(K(a,wy-.004*H*Math.sin(a),.0165))}h.lock(R,()=>.0118,{c:TW(76),mat:M.cloth,uv:null,d:1,m:5,n:48,bone:p=>[B.hip,B.ch,.08],f:strand(76),up:[0,1,0]});
   const ball=(p,r,b,ph=0)=>h.grid(7,4,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,k=r*(1+.16*Math.sin(a*2+v*5+ph));return[p[0]+Math.cos(a)*Math.cos(e)*k*1.1,p[1]+Math.sin(e)*k*.92,p[2]+Math.sin(a)*Math.cos(e)*k]},{close:true,flip:false,c:(u,v)=>mul(ROPE,.90+.22*Math.sin(u*TAU*2+v*7+ph)),bone:b});
   const kn=K(K.ax(-.0514*H,wy),wy,.024),b0=[B.hip,B.tR,.12],at=(x,y,e=.017)=>K(K.ax(x*H,y*H),y*H,e);ball(kn,.0185,b0);ball([kn[0]+.010,kn[1]-.010,kn[2]+.004],.0135,b0,2);
   const A=[kn,at(-.0590,.588,.024),at(-.0640,.560),at(-.0665,.535),at(-.0675,.502)],D=[kn,at(-.0535,.585,.028),at(-.0530,.545,.022),at(-.0545,.500,.022),at(-.0550,.455,.022),at(-.0550,.424,.022)];
   for(const Q of[A,D])h.lock(Q,t=>.0078*(t>.93?1.3:1),{c:TW(Q===A?18:27),mat:M.cloth,uv:null,d:1,m:5,n:Q===A?10:15,bone:leg,f:strand(Q===A?18:27),up:[0,0,1]});for(const[x,y,e]of[[-.0665,.5396,.017],[-.0675,.5080,.017],[-.0538,.5184,.022],[-.0550,.4780,.022],[-.0550,.4390,.022]]){const p=at(x,y,e);ball(p,.0168,leg(p),y*90)}}
  // ---- wide trousers rolled up to the knee
  h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(v.y-.395*H,.535*H-v.y),mat:M.cloth,c:v=>mul(TROU,Z.low(v.y)),off:v=>.002+.012*smooth(.49*H,.42*H,v.y)});
  for(const q of[9,12]){const o=q===9?0:PI;h.wrap(q,[[.425,.010],[.385,.014],[.345,.018],[.310,.022],[.285,.025],[.268,.024],[.254,.018],[.246,.014],[.238,.013],[.235,.007],[.242,-.004]].map(([y,e],j)=>[y*H,a=>e+.0075*Math.sin(a*3+j*1.7+o)*smooth(0,3,j)*smooth(10,7,j)+.0035*Math.sin(a*8+j*2.3)*smooth(10,7,j)]),{seg:14,dy:a=>.010*Math.sin(a*2+o),c:(u,v)=>mul(TROU,Z.low(lerp(.425,.24,v)*H)*(v>.93?.5:1.04-.20*Math.max(0,Math.sin(v*24+Math.sin(u*TAU*2+o)*2)))) })}
  // ---- old cloth shoes
  {const fx=c[11][2];h.cut('shell',{keep:v=>v.arm>.4?-1:(.031+.021*smooth(fx+.05,fx-.035,v.z)+.014*smooth(fx+.05,fx+.11,v.z))*H-v.y,mat:M.skin,c:v=>mul(SHOE,Z.low(v.y)),off:v=>.010*smooth(-.9,-.2,v.ny)});h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.018-v.y,.4-v.ny),mat:M.skin,c:mul(SOLE,1.25),off:v=>.0140*smooth(-.9,-.2,v.ny)})}
  // ---- the straw cape: a dark lining in the shape of a bell, and five rows of flat straw over it
  const C=Z.shape([[.860,.045,.055,.034],[.845,.064,.057,.044],[.825,.096,.064,.060],[.795,.120,.080,.080],[.763,.136,.092,.090],[.711,.150,.101,.097],[.636,.161,.105,.101],[.584,.165,.106,.103],[.525,.164,.105,.102]],{limb:null,pow:2.2,bone:p=>{const w=.62*smooth(.075,.150,Math.abs(p[0])/H)*smooth(.86,.76,p[1]/H);return[B.ch,p[0]>0?B.uL:B.uR,w]}}),XO=[[.53,.082],[.584,.062],[.655,.044],[.70,.035],[.757,.027],[.815,.022],[.86,.020]],sa=(q,y)=>{const d=PI2-C.ax(tab(XO,y/H)*H,y);return PI2-d-q*(TAU-2*d)},yt=q=>tab([[0,.813],[.06,.830],[.16,.846],[.5,.853]],Math.min(q,1-q)),yb=q=>tab([[0,.662],[.03,.628],[.07,.580],[.12,.534],[.36,.530],[.43,.570],[.5,.603]],Math.min(q,1-q));
  h.grid(26,5,(u,v)=>{const y=lerp(yt(u),yb(u)+.018,v)*H;return C(sa(u,y),y,-.013*smooth(0,.12,v)*smooth(.6,.25,v))},{flip:true,th:.004,mat:M.skin,cb:0x6b5337,c:(u,v)=>mul(STD,1.25-.4*v),bone:C.bone});
  [[86,0,.42],[90,.07,.60],[104,.20,.78],[102,.40,.93],[108,.55,1.04]].forEach(([n,f0,f1],t)=>{for(let i=0;i<n;i++){const r0=rn(i,t),r1=rn(i,t+9),r2=rn(i,t+21),q=clamp((i+.5+(r0-.5)*.7)/n,.004,.996),Y0=yt(q),Y1=yb(q),y0=lerp(Y0,Y1,f0?f0+(r1-.5)*.06:-.012),y1=lerp(Y0,Y1,f1+(r2-.5)*.13),e0=[.0125,.0105,.0085,.0065,.0045][t],w=(.0045+.0020*r1),sk=(r2-.5)*.022+(q<.5?-1:1)*.004*(1-t*.2),ro=(r0-.5)*.0075,cc=mul(mix(ST0,ST1,rn(i,t+33)),1.04-.055*t);
    h.grid(1,f0?2:3,(u,v)=>{const y=lerp(y0,y1+(v===1?(u-.5)*(r1-.5)*.024:0),v)*H,a=sa(clamp(q+sk*v,.002,.998),y),p=C(a,y,e0+.006*v*v+(u-.5)*ro*1.4),W=(u*2-1)*w*(f0?1:lerp(.92,1,smooth(0,.4,v)));return[p[0]+Math.sin(a)*W,p[1],p[2]-Math.cos(a)*W]},{flip:false,mat:M.hair,uv:(u,v)=>[r0*.75+.2*u,v*.8],c:(u,v)=>mul(cc,(1.10-.20*v)*(u>.5?.86:1)),bone:C.bone})}});
  // the plaited edge at the neck
  {const R=[];for(let i=0;i<=22;i++){const q=i/22,y=(yt(q)+.003)*H;R.push(C(sa(q,y),y,.012))}h.lock(R,()=>.0105,{c:(u,v)=>{const j=Math.round(v*46);return mul(j%2?ST0:ST1,j%2?.62:1.02+.10*Math.sin(u*TAU))},mat:M.skin,uv:null,d:.85,m:4,n:46,bone:C.bone,f:(u,t)=>{const j=Math.round(t*46);return j%2?.68:1.12+.25*Math.sin(u*TAU+j*1.6)},up:[0,1,0]})}
  // ---- the hat on his back: a flat cone of plaited bamboo
  {const O=[0,.776*H,-.0935*H],N=nz([0,.20,-.980]),Y=nz([0,.980,.20]),b=B.ch,at=(r,a,d)=>[0,1,2].map(i=>O[i]+(i===0?Math.cos(a)*r*H:0)+Y[i]*Math.sin(a)*r*H+N[i]*d*H),dp=r=>.0375*Math.pow(1-r/.119,.92),k=s.k.single,RR=[.1180,.1060,.0945,.0835,.0730,.0630,.0535,.0440,.0350,.0270];
   for(let j=0;j<RR.length-1;j++){const NS=[48,48,46,42,38,32,28,24,18][j],sw=(j%2?-1:1)*TAU/NS*.75;for(let i=0;i<NS;i++){const a0=(i+.07)/NS*TAU,a1=(i+.93)/NS*TAU,r0=RR[j]-.0005,r1=RR[j+1]+.0005,g=rn(i,j+50),cc=mul(mix(HAT0,HAT1,.52+.26*g),1-.05*(j%2)),am=(a0+a1)/2,n=nz([0,1,2].map(q=>N[q]*.96+(q===0?Math.cos(am):0)*.26+Y[q]*Math.sin(am)*.26)),i0=k.n;for(const[r,a,d,m]of[[r0,a0,0,.80],[r0,a1,.0008,1],[r1,a1+sw,.0008,1.04],[r1,a0+sw,0,.86]]){const id=k.v(...at(r,a,dp(r)+d),...n,...mul(cc,m),M.skin,0);k.l[id*4+2]=255;s.b.push(b,b,0)}k.ix.push(i0,i0+2,i0+1,i0,i0+3,i0+2)}}
   h.grid(26,3,(u,v)=>at(lerp(.118,.002,v),u*TAU,dp(lerp(.118,.002,v))-.0035),{close:true,flip:true,mat:M.hair,uv:(u,v)=>[u*26%2*.45,v*2],bone:b,c:mul(HAT0,.62)});
   const R=[];for(let i=0;i<=30;i++)R.push(at(.119,i/30*TAU,-.0005));h.lock(R,()=>.0088,{c:(u,v)=>mul(RIM,Math.abs((v*14)%1-.5)>.36?.62:1+.08*Math.sin(u*TAU)),mat:M.skin,uv:null,d:1,m:5,n:28,bone:b,up:N});
   const o1=at(0,0,0);lat(o1,N,[[.0300,.0285],[.0305,.0325],[.0275,.0345],[.0255,.0325],[.0200,.0370],[.0100,.0400],[.0004,.0410]].map(([r,d])=>[r*H,d*H]),16,(u,j)=>mul(j<3?RIM:mix(HAT0,HAT1,.55),j===3?.6:1-.12*(Math.round(u*16)%2)),M.skin,b);
   // its cord, round the neck and down over the straw
   const Q=[C(C.ax(-.0800*H,.760*H),.760*H,.006),C(C.ax(-.0745*H,.780*H),.780*H,.024),C(C.ax(-.0640*H,.806*H),.806*H,.024),C(C.ax(-.0500*H,.834*H),.834*H,.021),[-.0480*H,.856*H,-.004*H],[-.0340*H,.864*H,-.034*H],[0,.866*H,-.050*H]],Q2=Q.slice(0,6).reverse().map(([x,y,z])=>[-x,y,z]);h.lock([...Q,...Q2],()=>.0085,{c:CORD,mat:M.cloth,uv:null,d:.35,m:4,n:20,bone:C.bone,up:(v,p)=>nz([p[0]*.5,.35,p[2]+.02])});
   for(const g of[-1,1])tube([[g*.020*H,.865*H,-.047*H],[g*.030*H,.874*H,-.066*H],at(.117,PI2-g*.28,-.002)],.0050,CORD,M.cloth,b,{m:4,n:4})}
  // ---- hair: bald on top, a white fringe from temple to temple
  const c0=(h.sph([0,1,0]),h.sc),HP=(q,y,e)=>{let t=0,r=.09*H;const Yy=L.eye[1]+y*H;for(let i=0;i<8;i++){t=Math.asin(clamp((Yy-c0[1])/r,-1,1));r=h.sph([Math.sin(q)*Math.cos(t),Math.sin(t),Math.cos(q)*Math.cos(t)])}const R=r+e*H;return[c0[0]+Math.sin(q)*Math.cos(t)*R,c0[1]+Math.sin(t)*R,c0[2]+Math.cos(q)*Math.cos(t)*R]};
  const qa=u=>u<.5?lerp(Q0,PI,u*2):-lerp(PI,Q0,u*2-1);
  h.grid(66,7,(u,v)=>{const q=qa(u),y=lerp(up(q),lo(q),v),sd=bump(Math.abs(q)/D,88,34);return HP(q,y,(.0010+(.0022+.0025*sd)*Math.sin(clamp(.05+v*.95)*PI)*(1-.25*v))*smooth(0,.03,Math.min(u,1-u))+.0010*Math.sin(u*233))},{flip:false,mat:M.skin,bone:B.hd,c:(u,v)=>{const g=mix(W0,W2,rn(Math.round(u*66),71));return mix(sk,g,smooth(-.08,.32,v)*smooth(0,.06,Math.min(u,1-u)))},ao:(u,v)=>.8+.2*v});
  const LK=(P,w,cc,up)=>h.lock(P,t=>w*H*Math.pow(Math.sin(PI*(.13+.87*t)),.6)+.0002,{c:cc,d:.24,m:3,n:4,up});
  for(let k=0;k<2;k++)for(let i=0;i<(k?50:42);i++){
    const g=(i+.5+(rn(i,k)-.5)*.6)/(k?50:42),q=qa(g),aq=Math.abs(q)/D,sg=Math.sign(q),r=rn(i,k+4),sd=bump(aq,86,30),sw=sg*(aq<100?.22:.15)*(.6+r);
    h.grid(2,5,(u,v)=>{
      const t=lerp(k?.39:.04,k?1.01+.05*r:.58,v),a=q+sw*v+(u*2-1)*.077*Math.sin(.4+v*2.7);
      const e=(.0026+.0025*sd)*Math.sin(t*PI)+.0009+.0008*(u===.5?1:0);
      return HP(a,lerp(up(a),lo(a),t),e)
    },{flip:false,mat:M.skin,c:(u,v)=>mix(sk,mul([W1,W2,W0][i%3],.76+.18*r),k?1:smooth(0,.35,v))})
  }
  // Strays round the temples come out of the fringe, not above the bare scalp.
  for(const q of[-1,1])for(let i=0;i<12;i++){
    const a=(60+i*2.8)*D,k=rn(i,q),u=up(a),l=lo(a),y=lerp(l,u,.25+.72*k);
    LK([HP(q*(a+.16),y,.001),HP(q*(a+.06),y-.002,.0032),HP(q*(a-.08),y-.004-.006*rn(i,7),.0005)],.0016+.0008*k,mix(W0,W2,k),[q,.3,0])
  }
  // A brow follows the face like a brush mark, without a hard lip of its own.
  Z.furrow(sk,[[.0275,.0290,.00075,.0026,.42],[.0310,.0365,.00090,.0034,.42],[.0285,.0440,.00080,.0030,.42],[.0200,.0510,.00060,.0020,.42]]);
  for(const q of[-1,1])for(let i=0;i<19;i++){
    const u=(i+.22*rn(i,q))/19,k=rn(i,1),col=mul(mix(W0,W2,k),.84),w=.00047+.0004*k,x=.005+.022*u;
    const brow=t=>{
      const X=lerp(x,Math.min(x+.006+.003*k,.0325),t),j=clamp((X-.0062)/.0285)*8,n=Math.min(7,j|0);
      const y=lerp(L.brow[n][1],L.brow[n+1][1],j-n)+(-.0162+.0038*(rn(i,4)-.5)+.0012*Math.sin(t*PI)+.0013*u*t)*H;
      return [q*X*H,y]
    };
    h.stroke([0,.25,.5,.75,1].map(brow),t=>w*H*Math.sin(.06+PI*t*.97),mix(col,sk,.24),.00058*H,M.skin);
    const m=t=>[q*(.0005+u*.009+t*(.003+u*.0095))*H,L.eye[1]-(.030+rn(i,6)*.002+(.006+u*.005)*t+.0019*t*t)*H];
    h.stroke([0,.25,.5,.75,1].map(m),t=>w*H*Math.sin(.14+PI*t*.95),mix(col,sk,.24),.0006*H,M.skin)
  }
  // A thin, uneven fringe under his chin, with a gap here and there between the tips.
  for(let i=0;i<16;i++){
    const x=(i-7.5)*.00082,j=rn(i,2),k=rn(i,5),l=.009+.009*j-.45*Math.abs(x),c=mix(W0,W2,k);
    h.grid(1,4,(u,v)=>[H*(x*(1-.48*v)+(u*2-1)*.00072*Math.sin(.24+2.88*v)+.0012*(j-.5)*v),L.chin[1]+(.002-l*v)*H,L.chin[2]+(.0009+(.0011+.0019*k)*Math.sin(v*PI)-.003*v*v)*H],{mat:M.skin,c:(u,v)=>mix(mul(c,.85),sk,.4*(1-v))})
  }
};
Object.assign(G.IDLE.pole2,G.calm(G.IDLE.pole2,{fw:-.20,y:.036,p:{c:[.08,-.06,0],hd:[-.05,.05,0],hr:[.01,-.04,0],w:[-.16,-.22,.24]}}));f.idle=G.IDLE.pole2;
}
