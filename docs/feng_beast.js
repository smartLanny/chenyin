// 飞廉: the wind, as the lacquer carvers of the south gave it a body. a deer's barrel and hind legs, the forelegs and head of a bird,
// antlers, a leopard's coat, a snake for a tail. it used to stand in tombs, to carry the dead up. it has its own skeleton
'use strict';
{
const T=THREE,{B,S,M,BR,W}=G.parts,{e,zs,horn,strip,orb2,orb}=G.sculpt,MO=G.MONSTERS;
const LAC=0x2b2224,LAC2=0x3d2b28,LAC3=0x191416,OX=0x6b3324,GILT=0xb08a45,DGILT=0x7d602f,LIME=0xe4dcc6,LIME2=0xc4b99c,AZ=0x3f6b9a,AZ2=0x274566,AZ3=0x7fa3bb,MAL=0x4c8a74,MAL2=0x2d5a4d,BONE=0xd2c4a2,BONE2=0x9c8a68,INK=0x14100f,HIDE=0xcbb084,HIDE2=0xa88a5c,SPOT=0x4a2c1c,/* three values and no more, or he is a heap of scraps on a small screen: pale wings, a body in between, a dark man on top */COV=0x2d4145,COV2=0x202c32,NCK=0x2f6455;
// ---------- bones
const P=0,C=1,N1=2,N2=3,HD=4,JW=5,FL=6,FR=9,HL=12,HR=16,WL=20,WR=25,TL=30,NT=5,NB=35;// a wing: arm, forearm, the flight feathers of the forearm, inner hand, outer hand
const FX=.16,HX=.15,SH=[.17,1.58,.36],EL=[.92,1.74,.04],WRI=[1.66,1.72,.42],TIP=[2.46,1.68,.20],SEC=[1.26,1.73,.22];
const FK=[FX,.60,.20],FA=[FX,.085,.42];// a bird's leg bends the wrong way
const mir=(p,q)=>[p[0]*q,p[1],p[2]];
const BIND=[[0,1.26,-.50],[0,1.24,.34],[0,1.46,.62],[0,1.80,.80],[0,2.16,.90],[0,2.12,.99]];
for(const q of[1,-1])BIND.push(mir([FX,1.02,.40],q),mir(FK,q),mir(FA,q));
for(const q of[1,-1])BIND.push(mir([HX,1.14,-.58],q),mir([HX+.015,.80,-.38],q),mir([HX,.515,-.72],q),mir([HX,.14,-.675],q));
for(const q of[1,-1])BIND.push(mir(SH,q),mir(EL,q),mir(SEC,q),mir(WRI,q),mir(WRI,q));
const TZ=.40,TY0=[0,1.30,-.92];for(let i=0;i<NT;i++)BIND.push([0,TY0[1],TY0[2]-i*TZ]);
// ---------- the barrel: rump to breast. z, half width, half height, centre
const HOOP=[[-.96,.03,.05,1.27],[-.90,.12,.15,1.25],[-.74,.205,.235,1.215],[-.54,.225,.255,1.20],[-.28,.205,.235,1.21],[-.02,.215,.255,1.20],[.22,.24,.305,1.18],[.42,.235,.325,1.20],[.58,.19,.29,1.27],[.70,.12,.20,1.34],[.76,.03,.06,1.37]];
const hoop=z=>{let i=0;while(i<HOOP.length-2&&z>HOOP[i+1][0])i++;const a=HOOP[i],b=HOOP[i+1],t=clamp((z-a[0])/(b[0]-a[0]));return[1,2,3].map(k=>lerp(a[k],b[k],t))};
const on=(a,z,l=.004)=>{const h=hoop(z);return[Math.cos(a)*(h[0]+l),h[2]+Math.sin(a)*(h[1]+l),z]};
const wB=(x,y,z)=>smooth(-.38,.22,z),sx=(y,z,a,w,h,x=0)=>[x,y,z,w,0,0,0,-Math.sin(a)*h,Math.cos(a)*h];
const nv=a=>{const l=hyp(...a)||1;return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mixc=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
// one feather. root, direction, the way its face looks, length, width. painted: a dark shaft, a pale edge, bars towards the tip
const plume=(K,p,d,o,L,w,c,o2={})=>{const b=K.single,n=o2.n||7,D=nv(d),N0=nv(o),U=nv(cr(N0,D)),N=cr(D,U),A=hex(c),tip=hex(o2.tip??c),bar=o2.bar!=null?hex(o2.bar):null,ed=o2.edge!=null?hex(o2.edge):null,bend=o2.bend??.10,sw=o2.sweep||0,ex=o2.sway||0,m=o2.mat??M.cloth;
  const co=[-1,-.72,-.07,.07,.72,1],s0=b.n;for(let i=0;i<=n;i++){const t=i/n,wd=w*(t<.12?lerp(.35,.8,t/.12):t<.62?lerp(.8,1,(t-.12)/.5):Math.pow(Math.max(0,1-Math.pow((t-.62)/.38,2.1)),.62)),cb=-bend*L*t*t;
    for(const u of co){const l=L*(t-.03*Math.abs(u)*(1-t)),q=u*wd+sw*L*t*t,h=cb-Math.abs(u)*wd*.22;const x=p.map((v,k)=>v+D[k]*l+U[k]*q+N[k]*h);let c1=mixc(A,tip,smooth(.45,.95,t));if(bar&&(Math.abs(t-.70)<.045||Math.abs(t-.86)<.04))c1=bar;if(ed&&Math.abs(u)>.9)c1=ed;if(!o2.q&&Math.abs(u)<.1&&t<.93)c1=mixc(c1,[.05,.04,.04],.78);const g=o2.q?lerp(.72,1.1,smooth(.1,.9,t)):lerp(.66,1.04,smooth(0,.35,t));
      const nn=o2.q?N0:nv(N.map((v,k)=>v+U[k]*u*.34+D[k]*bend*1.6*t));b.v(x[0],x[1],x[2],nn[0],nn[1],nn[2],c1[0]*g,c1[1]*g,c1[2]*g,m,ex*t*t)}}
  const q=co.length;for(let i=0;i<n;i++)for(let k=0;k<q-1;k++){const a=s0+i*q+k;b.ix.push(a,a+q,a+1,a+1,a+q,a+q+1)}};
G.plume=plume;
const PA=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const spline=(L,n=4)=>{const o=[];for(let i=0;i<L.length-1;i++){const p=[L[Math.max(0,i-1)],L[i],L[i+1],L[Math.min(L.length-1,i+2)]];for(let j=0;j<n;j++){const t=j/n;o.push([0,1,2].map(k=>.5*(2*p[1][k]+(p[2][k]-p[0][k])*t+(2*p[0][k]-5*p[1][k]+4*p[2][k]-p[3][k])*t*t+(3*p[1][k]-p[0][k]-3*p[2][k]+p[3][k])*t*t*t)))}}o.push(L[L.length-1]);return o};
MO.lian={n:'飞廉',quad:1,bones:NB,dim:{},wp:null,hp:1,po:1,sp:1,scale:1.42,rig:()=>G.LianRig,mk(s){
  const seg=18;
  s.p(P,K=>{K.loft(HOOP.map(h=>zs(h[0],h[1],h[2],h[3])),seg,HIDE,M.cloth,{cap:3,j:.03,cf:(t,u)=>1.12-.30*Math.max(0,-Math.sin(u*TAU))});
    // the spine: a ridge of short plumes that lie back
    for(let i=0;i<13;i++){const z=lerp(.38,-.86,i/12),q=on(PI/2,z,.0);for(const d of[-1,1])plume(K,[d*.018,q[1]-.012,z],[d*.16,.30,-1],[d*.9,1,.1],.20-.05*Math.abs(i/12-.5),.042,i%2?MAL2:AZ2,{n:4,q:1,bend:.05})}},C,wB);
  // the leopard's coat, laid on in gold: a broken ring round a dark heart, smaller towards belly and leg
  s.p(P,K=>{const R=RNG(12);const ros=(a,z,r)=>{for(let k=0;k<3;k++){const a0=k/3*TAU+R()*.5,L=[];for(let j=0;j<=5;j++){const b=a0+j/5*1.45,h=hoop(z);L.push(on(a+Math.cos(b)*r/h[1]*1.05,z+Math.sin(b)*r*1.2,.003))}horn(K,L,t=>.0125*(r/.045)*(.55+.75*Math.sin(t*PI)),SPOT,M.cloth,4,{flat:.4,j:.12})}};
    for(let r=0;r<5;r++)for(let i=0;i<7;i++){const z=lerp(-.80,.44,(i+(r%2?.5:0))/7)+(R()-.5)*.03,a=lerp(-.35,1.25,r/4);for(const q of[0,1]){if(z>.24&&a>.5)continue;ros(q?PI-a:a,z,lerp(.040,.060,smooth(-.3,.7,a))*(.85+R()*.3))}}
    // pale belly, hooped with ink
    for(let i=0;i<13;i++){const z=lerp(-.66,.50,i/12),L=[];for(let j=0;j<=10;j++)L.push(on(-PI/2+(j/10-.5)*1.5,z,.004));horn(K,L,t=>.030*Math.sin(PI*clamp(t*.92+.04))+.004,LIME2,M.cloth,4,{flat:.28})}},C,wB);
  // ---------- hind legs, a deer's
  for(const q of[1,-1]){const h=q>0?HL:HR,x=q*HX;
    s.p(h,K=>{K.loft([sx(.755,-.40,-.35,.050,.070,x+q*.012),sx(.83,-.42,-.3,.078,.115,x+q*.018),sx(.95,-.48,-.22,.10,.175,x+q*.012),sx(1.09,-.54,-.1,.105,.205,x),sx(1.24,-.57,0,.08,.18,x-q*.02),sx(1.35,-.57,0,.03,.09,x-q*.05)],12,HIDE,M.cloth,{cap:3});
      const L=[];for(let i=0;i<=18;i++){const t=i/18,a=t*TAU*1.4+.4,r=.115*(1-t*.84);L.push([x+q*(.108+.006*(1-t)),1.03+Math.sin(a)*r,-.53+Math.cos(a)*r])}horn(K,L,t=>.012*(1-t*.5),SPOT,M.cloth,5,{flat:.5})},h+1,(a,y)=>smooth(.86,.76,y)*.5);
    s.p(h+1,K=>{K.loft([sx(.50,-.72,.75,.027,.040,x),sx(.58,-.655,.75,.034,.048,x),sx(.68,-.54,.75,.050,.078,x+q*.006),sx(.80,-.43,.5,.058,.09,x+q*.012),sx(.87,-.40,.2,.044,.07,x+q*.014)],10,HIDE2,M.cloth,{cap:3});for(let i=0;i<3;i++)plume(K,[x,.60+i*.07,-.70+i*.07],[q*.1,-.5,-1],[0,1,-.4],.17-.02*i,.040,i%2?AZ2:MAL2,{n:4,q:1})},h+2,(a,y)=>smooth(.60,.50,y)*.5);
    s.p(h+2,K=>{K.loft([sx(.155,-.675,0,.026,.032,x),sx(.21,-.68,0,.022,.027,x),sx(.36,-.702,0,.023,.032,x),sx(.47,-.72,0,.029,.048,x),sx(.525,-.735,.1,.030,.052,x),sx(.565,-.755,.2,.018,.03,x)],9,HIDE2,M.cloth,{cap:3});for(const y of[.24,.30,.44])K.loft([e(y,.030,.036,-.684-.02*smooth(.3,.44,y),x),e(y+.018,.030,.036,-.686-.02*smooth(.3,.44,y),x)],9,GILT,M.metal)},h+3,(a,y)=>smooth(.21,.14,y)*.5);
    s.p(h+3,K=>{K.loft([sx(.045,-.62,.45,.034,.038,x),sx(.10,-.648,.4,.028,.031,x),sx(.16,-.671,.1,.026,.031,x)],9,LAC2,M.wood,{cap:3});for(const d of[-1,1])K.loft([[x+d*.020,0,-.60,.022,0,0,0,0,.062],[x+d*.018,.03,-.61,.021,0,0,0,0,.056],[x+d*.012,.082,-.635,.017,0,0,0,0,.034]],8,INK,M.bone,{cap:3})})}
  // ---------- forelegs, a crane's thigh and an eagle's grip
  for(const q of[1,-1]){const f=q>0?FL:FR,x=q*FX;
    s.p(f,K=>{K.loft([sx(.56,.195,.5,.030,.036,x),sx(.64,.215,.4,.045,.055,x),sx(.78,.28,.35,.075,.095,x+q*.004),sx(.93,.36,.2,.092,.135,x),sx(1.08,.41,0,.085,.15,x-q*.01),sx(1.22,.41,0,.04,.09,x-q*.04)],11,HIDE2,M.cloth,{cap:3});
      for(let r=0;r<4;r++)for(let i=0;i<7;i++){const a=(i+(r%2)*.5)/7*TAU,y=lerp(1.02,.72,r/3),z=lerp(.40,.265,r/3),w=lerp(.085,.062,r/3);plume(K,[x+Math.cos(a)*w,y,z+Math.sin(a)*w*1.35],[Math.cos(a)*.35,-1,Math.sin(a)*.35-.28],[Math.cos(a),.25,Math.sin(a)],.17,.042,r%2?MAL:0x3f7a66,{n:4,q:1,bend:.12})}},f+1,(a,y)=>smooth(.68,.58,y)*.5);
    s.p(f+1,K=>{K.loft([sx(.095,.405,-.3,.026,.030,x),sx(.20,.36,-.42,.022,.026,x),sx(.36,.295,-.42,.023,.027,x),sx(.50,.236,-.42,.029,.034,x),sx(.60,.195,0,.033,.038,x),sx(.65,.205,0,.020,.026,x)],9,0x8c6f3c,M.bone,{cap:3});for(let i=0;i<8;i++){const t=i/8,y=lerp(.16,.54,t),z=lerp(.377,.22,t);K.loft([[x,y,z+.020,.022,0,0,0,.020,.012],[x,y+.022,z+.016,.024,0,0,0,.012,.010]],6,i%2?0xa5874c:0x6f5630,M.bone,{cap:3})}},f+2,(a,y)=>smooth(.17,.09,y)*.5);
    s.p(f+2,K=>{const toe=(a,l,r)=>{const c=Math.cos(a),n=Math.sin(a),pt=(t,h)=>[x+n*l*t,h,.42+c*l*t];horn(K,[[x,.075,.42],pt(.35,.070),pt(.7,.042),pt(1,.034)],t=>r*(1-.35*t)*(1+.18*Math.sin(t*16)),0x8c6f3c,M.bone,7);horn(K,[pt(.93,.045),pt(1.18,.075),pt(1.42,.035),pt(1.50,-.02)],[r*.80,.002],INK,M.bone,6)};for(const a of[-.52,0,.52])toe(a+q*.05,.205,.030);toe(PI,.14,.026);K.loft([e(.05,.036,.036,.42,x),e(.10,.030,.030,.41,x)],8,0x8c6f3c,M.bone,{cap:3})})}
  // ---------- the neck: short plumes laid like tiles, green over blue, a white throat
  const NK=[[1.16,.56,.95,.150,.230],[1.30,.63,.78,.142,.215],[1.44,.70,.62,.122,.186],[1.58,.765,.50,.102,.152],[1.74,.815,.36,.086,.122],[1.90,.850,.24,.074,.100],[2.05,.875,.20,.066,.088],[2.15,.895,.30,.060,.078]];
  const pk=y=>{let i=0;while(i<NK.length-2&&y>NK[i+1][0])i++;const a=NK[i],b=NK[i+1],t=clamp((y-a[0])/(b[0]-a[0]));return a.map((v,k)=>lerp(v,b[k],t))};
  const wn=(a,y)=>smooth(1.62,1.94,y),wc=(a,y)=>smooth(1.24,1.52,y);
  s.p(C,K=>K.loft(NK.slice(0,4).map(n=>sx(...n)),14,NCK,M.cloth,{}),N1,wc);s.p(N1,K=>K.loft(NK.slice(3).map(n=>sx(...n)),14,NCK,M.cloth,{cap:2}),N2,wn);
  const ruff=(b0,b1,wf,y0,y1,rows,cnt)=>s.p(b0,K=>{for(let r=0;r<rows;r++){const y=lerp(y0,y1,r/(rows-1||1)),n=pk(y);for(let i=0;i<cnt;i++){const a=(i+(r%2)*.5)/cnt*TAU,c=Math.cos(a),d=Math.sin(a),p=[c*n[3]*1.01,y-Math.sin(n[2])*n[4]*d,n[1]+Math.cos(n[2])*n[4]*d],ou=[c,-Math.sin(n[2])*d*.9+.15,Math.cos(n[2])*d];const fr=d>.45,back=d<-.55;const L=lerp(.27,.17,smooth(1.2,2.1,y));
      plume(K,p,[c*.30,-1,d*.22-.42],ou,L*(back?1.25:1),lerp(.080,.050,smooth(1.2,2.1,y)),fr?LIME:NCK,{n:4,q:1,bend:.14})}}},b1,wf);
  ruff(C,N1,wc,1.30,1.60,3,10);ruff(N1,N2,wn,1.68,2.08,4,9);
  // breast plumes hang longer
  s.p(C,K=>{for(let r=0;r<3;r++)for(let i=0;i<7;i++){const u=(i+(r%2)*.5)/6.5-.5,y=1.36-r*.10,z=.72-.02*r-Math.abs(u)*.18;plume(K,[u*.24,y,z],[u*.5,-1,-.05-r*.12],[u*.8,.2,1],.27,.055,r%2?LIME:LIME2,{n:5,q:1,bar:r==2?OX:null,bend:.12})}});
  // ---------- the head
  s.p(HD,K=>{const y=2.20,z=.93;K.loft([zs(z-.12,.040,.050,y),zs(z-.09,.066,.078,y+.004),zs(z-.02,.082,.092,y+.010),zs(z+.06,.078,.084,y+.006),zs(z+.12,.060,.064,y-.004),zs(z+.16,.040,.046,y-.012)],15,MAL2,M.skin,{cap:3});
    // the beak: long, a hook at the end, gilded along the ridge
    const bk=[[z+.12,.046,.040,y+.002],[z+.20,.036,.034,y-.004],[z+.30,.024,.026,y-.010],[z+.40,.015,.019,y-.018],[z+.46,.010,.016,y-.036]];K.loft(bk.map(b=>zs(...b)),10,0xc9b277,M.bone,{cap:3});horn(K,[[0,y-.022,z+.44],[0,y-.046,z+.485],[0,y-.092,z+.478]],[.013,.001],INK,M.bone,6);horn(K,[[0,y+.044,z+.13],[0,y+.032,z+.24],[0,y+.012,z+.38],[0,y-.014,z+.465]],t=>.011*(1-t*.5),GILT,M.metal,5);
    for(const q of[-1,1]){// a long painted eye, white cheek, black stripe through it
      const E=(u,v,l)=>[q*(.079+l-.18*u*u),y+.018+v,z+.055+u];const rim=[];for(let j=0;j<=16;j++){const a=j/16*TAU;rim.push(E(Math.cos(a)*.036,Math.sin(a)*.0185*(1-.2*Math.cos(a)),.002))}K.loft([[...E(0,0,-.012),0,0,.032,0,.0165,0],[...E(0,0,.001),0,0,.030,0,.0150,0],[...E(0,0,.003),0,0,.004,0,.002,0]],12,0xf2dfae,0,{cap:2});horn(K,rim,()=>.0062,INK,0,5,{cap:0,j:0});orb(K,...E(.004,0,-.002),.0088,0xffc050);
      horn(K,[E(.034,-.004,.001),E(.060,-.014,-.006),[q*.040,y+.002,z+.155]],[.0075,.003],INK,0,5);horn(K,[E(-.034,.004,.001),E(-.075,.016,.004),E(-.13,.045,.0)],[.0085,.002],INK,0,5);
      for(let i=0;i<4;i++)plume(K,[q*(.074-.004*i),y-.028+i*.004,z+.045-i*.034],[q*.25,-.45,-1],[q,.1,0],.10,.026,i%2?LIME:LIME2,{n:3,edge:OX});
      K.loft([[q*.032,y+.010,z+.185,.004,0,0,0,.005,.014],[q*.035,y+.010,z+.186,.0015,0,0,0,.002,.006]],7,INK,0,{cap:3});
      // antlers. they were an old stag's before the lacquer
      const M0=spline([[q*.040,y+.080,z-.030],[q*.100,y+.205,z-.10],[q*.235,y+.34,z-.17],[q*.355,y+.50,z-.15],[q*.40,y+.69,z-.06],[q*.375,y+.86,z+.045]],5);horn(K,M0,t=>.030*(1-t*.86)*(1+.10*Math.sin(t*40)),BONE,M.bone,9);const at=t=>{const u=t*(M0.length-1),i=Math.min(M0.length-2,u|0);return PA(M0[i],M0[i+1],u-i)};
      for(const[t,dx,dy,dz,r]of[[.13,.02,.12,.20,.019],[.36,.19,.10,-.06,.018],[.47,-.05,.22,.08,.019],[.64,.18,.17,-.03,.016],[.74,-.11,.20,.05,.014],[.87,.11,.12,.05,.010]]){const b=at(t);horn(K,spline([b,[b[0]+q*dx*.62,b[1]+dy*.40,b[2]+dz*.62],[b[0]+q*dx,b[1]+dy,b[2]+dz]],3),t=>r*(1-t*.94)+.001,BONE,M.bone,7)}
      for(const t of[.06,.27,.56]){const b=at(t),c=at(t+.035);horn(K,[b,c],()=>.034*(1-t*.80),GILT,M.metal,9,{cap:3})}
      // rags of silk that somebody tied there, to be carried up
      const b=at(.42);for(let i=0;i<2;i++)strip(K,b[0],b[1],b[2],.34+.12*i,.032,i?AZ3:LIME,{a:q>0?.3:2.8,bend:.10,n:5,ink:1})}
    // crest
    for(let i=0;i<7;i++){const t=i/6;plume(K,[(i%2?1:-1)*.012,y+.088-.02*t,z+.03-t*.11],[(i%2?1:-1)*.10,.72-.62*t,-1],[0,1,.6],.25+.13*Math.sin(t*PI),.028,i%2?AZ:MAL,{n:5,tip:LIME,bend:.16,sway:.5})}});
  s.p(JW,K=>{const y=2.20,z=.93;K.loft([zs(z+.09,.040,.022,y-.046),zs(z+.18,.031,.018,y-.044),zs(z+.30,.019,.013,y-.044),zs(z+.41,.008,.008,y-.050)],9,0xa38d5a,M.bone,{cap:3});horn(K,[[0,y-.034,z+.12],[0,y-.026,z+.24],[0,y-.030,z+.36]],[.014,.003],0x5c2a22,M.skin,5,{flat:.4})});
  // ---------- wings
  for(const q of[1,-1]){const w=q>0?WL:WR,A=mir(SH,q),E=mir(EL,q),R=mir(WRI,q),Z=mir(TIP,q),up=[0,1,0];
    const limb=(b0,b1,a,b,r0,r1,wf)=>s.p(b0,K=>{horn(K,[PA(a,b,-.06),PA(a,b,.2),PA(a,b,.5),PA(a,b,.8),b],t=>lerp(r0,r1,t)*(1+.22*Math.sin(t*PI)),0x6a5338,M.cloth,10,{flat:.72,up:[0,0,1]});for(const[e,r]of[[a,r0],[b,r1]])K.loft([zs(e[2]-r*.95,r*.25,r*.25,e[1],e[0]),zs(e[2]-r*.6,r*.86,r*.78,e[1],e[0]),zs(e[2],r*1.10,r*.98,e[1],e[0]),zs(e[2]+r*.6,r*.86,r*.78,e[1],e[0]),zs(e[2]+r*.95,r*.25,r*.25,e[1],e[0])],10,0x6a5338,M.cloth,{cap:3});const D=nv([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),n=Math.round(hyp(b[0]-a[0],b[2]-a[2])/.085);for(const h of[1,-1])for(let i=0;i<n;i++){const t=(i+.5)/n,p=PA(a,b,t),r=lerp(r0,r1,t);plume(K,[p[0]+(i%2?.01:0),p[1]+h*r*.70,p[2]+r*.95],[D[0]*.55,-h*.10,-1],[0,h,.35],.17+.05*hash2(i,h+2),.050,h>0?(i%3===1?MAL2:AZ2):(i%3===1?LIME2:OX),{n:4,q:1,edge:h>0?AZ:LIME2,bend:h*.16})}for(const t of[.5]){const p=PA(a,b,t),n=PA(a,b,t+.06);horn(K,[p,n],()=>lerp(r0,r1,t)*1.34,GILT,M.metal,10,{flat:.80,up:[0,0,1]})}},b1,wf);
    limb(w,w+1,A,E,.080,.056,x=>smooth(.80,.95,Math.abs(x))*.5);limb(w+1,w+4,E,R,.056,.042,x=>smooth(1.56,1.68,Math.abs(x))*.5);limb(w+4,w+4,R,Z,.042,.018);
    // where a feather sits: on the bones, and pointing how far back. a runs from straight out to straight behind
    const dir=(a,rise=.0)=>[q*Math.cos(a),rise,-Math.sin(a)];
    const prim=[];for(let i=0;i<10;i++){const t=i/9;prim.push({p:PA(Z,R,Math.pow(t,.9)),a:lerp(.10,1.22,Math.pow(t,.85)),L:lerp(1.30,1.10,t)*(1+.20*Math.sin(Math.min(1,t*2.1+.18)*PI*.72)),i,b:i<5?w+4:w+3})}
    const seco=[];for(let i=0;i<9;i++){const t=(i+.45)/9;seco.push({p:PA(R,E,t),a:lerp(1.30,1.56,t),L:lerp(1.10,.96,t),i})}
    const tert=[];for(let i=0;i<6;i++){const t=(i+.4)/6;tert.push({p:PA(E,A,t),a:lerp(1.58,1.50,t),L:lerp(.94,.66,t),i})}
    const put=(f,b0,b1,l,wd,c,h,o,wf)=>s.p(b0,K=>plume(K,[f.p[0],f.p[1]+h,f.p[2]-.01],dir(f.a,o.rise||0),[0,h<0?-1:1,0],f.L*l,wd,c,{sweep:-q*.05*(h<0?-1:1),...o}),b1,wf);
    const far=f=>(x,y,z)=>smooth(.03,.32,hyp(x-f.p[0],z-f.p[2]));
    for(const f of prim){put(f,f.b,f.b,1,.092,LIME,.0,{n:10,tip:INK,bend:.10,sway:.35});put(f,f.b,f.b,.40,.074,COV,.026,{n:6,q:1,bend:.10});put(f,f.b,f.b,.20,.062,COV2,.044,{n:4,q:1,bend:.1});put(f,f.b,f.b,.44,.070,LIME2,-.024,{n:5,edge:AZ3,bend:-.10});put(f,f.b,f.b,.24,.06,OX,-.040,{n:4,edge:LIME2,bend:-.1})}
    for(const f of seco){const wf=far(f);put(f,w+1,w+2,1,.088,LIME,0,{n:8,tip:INK,bend:.14,sway:.25},wf);put(f,w+1,w+2,.48,.078,COV,.030,{n:6,q:1,bend:.13},wf);put(f,w+1,w+2,.26,.070,COV2,.050,{n:4,q:1,bend:.12},wf);put(f,w+1,w+2,.14,.06,COV2,.064,{n:3,q:1,bend:.1},wf);put(f,w+1,w+2,.52,.074,LIME2,-.028,{n:5,edge:AZ3,bend:-.1},wf);put(f,w+1,w+2,.28,.064,OX,-.046,{n:4,edge:LIME2,bend:-.1},wf)}
    for(const f of tert){const wf=far(f),b=w;put(f,b,w+2,1,.095,LIME2,.004,{n:7,tip:LAC,bend:.16,sway:.2},(x,y,z)=>wf(x,y,z)*.55);put(f,b,w+2,.50,.084,COV,.034,{n:5,q:1,bend:.14},(x,y,z)=>wf(x,y,z)*.4);put(f,b,b,.30,.074,COV2,.056,{n:4,q:1,bend:.1});put(f,b,w+2,.6,.08,LIME2,-.03,{n:5,edge:AZ3,bend:-.1},(x,y,z)=>wf(x,y,z)*.4)}
    s.p(C,K=>{const F=[q*.10,1.40,.40],L=[F,PA(F,A,.55),A,PA(A,E,.16),PA(A,E,.36)];horn(K,L,t=>lerp(.165,.070,Math.pow(t,.8)),HIDE2,M.cloth,12,{flat:.86,up:[0,0,1]});for(let r=0;r<3;r++)for(let i=0;i<5;i++){const b=PA(A,E,-.05+r*.14),u=(i/4-.5)*2.5,cy=Math.cos(u),sz=Math.sin(u),R=.10-r*.012;plume(K,[b[0],b[1]+cy*R*.86,b[2]+sz*R],nv([q*.75,-.10*cy,-.55]),[0,cy,sz],.25,.055,COV2,{n:4,q:1,bend:.10})}},w,x=>smooth(.10,.30,Math.abs(x)));
    // the thumb, and the shoulder heaped with small plumes
    s.p(w+4,K=>{for(let i=0;i<3;i++)plume(K,PA(R,Z,.04+.05*i),[q*.9,.05,.18-.12*i],[0,1,.2],.36-.06*i,.034,i%2?AZ:LAC2,{n:5,edge:GILT,bend:.08})});
    s.p(C,K=>{for(let r=0;r<4;r++)for(let i=0;i<6;i++){const u=i/5,x=q*lerp(.145,.235,r/3),z=lerp(.52,.12,u)-(r%2)*.03;plume(K,[x,1.62-r*.085-Math.abs(u-.4)*.05,z],[q*.42,-.42-.2*r,-1],[q*.8,.9,0],.22,.05,COV2,{n:4,q:1,bend:.1})}},w,(x,y)=>smooth(.12,.24,Math.abs(x))*.5)}
  // ---------- the tail: a snake, banded, and where its head would be, five long plumes
  for(let i=0;i<NT;i++){const z0=TY0[2]-i*TZ,y=TY0[1],r=t=>lerp(.098,.026,Math.pow(clamp((i+t)/NT),.8));s.p(TL+i,K=>{const sec=[];for(let j=0;j<=6;j++){const t=j/6;sec.push(zs(z0+.03-t*(TZ+.03),r(t),r(t)*.95,y))}K.loft(sec,11,i%2?0x4f8069:0x44705c,M.cloth,{cap:3});for(let j=0;j<4;j++){const t=.08+j*.24,L=[];for(let k=0;k<=14;k++){const a=k/14*TAU;L.push([Math.cos(a)*(r(t)+.002),y+Math.sin(a)*(r(t)*.95+.002),z0-t*TZ+.022*Math.cos(a*4)])}horn(K,L,()=>.0078,j%2?SPOT:GILT,M.cloth,4,{cap:0,flat:.6})}},Math.min(NT-1,i+1)+TL,(a,b,z)=>smooth(z0-TZ*.55,z0-TZ,z)*.5)}
  s.p(TL+NT-1,K=>{const z=TY0[2]-NT*TZ+.04;for(let i=0;i<7;i++){const u=i/6-.5;plume(K,[u*.03,TY0[1]+.004*(i%2),z],[u*.95,.04,-1],[0,1,0],.98-.34*Math.abs(u)*2,.072,LIME,{n:9,tip:INK,bend:.08,sway:.8});plume(K,[u*.03,TY0[1]+.016,z+.01],[u*.95,.05,-1],[0,1,0],.40,.055,i%2?MAL:MAL2,{n:4,edge:GILT,bend:.08})}});
  // ---------- harness: a pad, a girth and a breast rope. no reins, nobody ever steered it
  s.p(C,K=>{K.loft([[0,1.455,-.26,.11,0,0,0,.02,0],[0,1.470,-.18,.17,0,0,0,.034,0],[0,1.478,.0,.175,0,0,0,.034,0],[0,1.492,.12,.12,0,0,0,.026,0]],14,OX,M.cloth,{cap:3});for(const z of[-.24,.10])horn(K,Array.from({length:13},(_,i)=>{const a=lerp(.35,PI-.35,i/12);return[Math.cos(a)*.19,1.40+Math.sin(a)*.105,z]}),()=>.013,GILT,M.metal,5);
    for(const z of[-.16,.03]){const L=[];for(let i=0;i<=26;i++)L.push(on(i/26*TAU,z,.012));horn(K,L,()=>.017,z<0?0x8a7a58:0xa9a08c,M.cloth,5,{cap:0,flat:.6})}},P,(x,y,z)=>1-wB(x,y,z))}};
// ---------- the skeleton
const EU=new T.Euler(),eq=(q,p,y,r)=>q.setFromEuler(EU.set(p,y,r,'YXZ')),QA=new T.Quaternion(),QB=new T.Quaternion(),QC=new T.Quaternion(),tA=V3(),tB=V3(),tC=V3(),X1=V3(),Y1=V3(),Z1=V3(),mm=new T.Matrix4(),X2=V3(0,.25,1);
const face=(q,dir,fr)=>{Y1.copy(dir).negate().normalize();Z1.copy(fr).addScaledVector(Y1,-fr.dot(Y1));if(Z1.lengthSq()<1e-6)Z1.set(0,.1,1);Z1.normalize();X1.crossVectors(Y1,Z1);mm.makeBasis(X1,Y1,Z1);return q.setFromRotationMatrix(mm)};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
// y z p r b: the body. n1 n2 hd ny: neck. j: beak. wo: wings open, wu: raised, wf: how deep they beat, wr: how fast, wt: twisted forward. fly: legs let go of the ground, cl: talons thrown forward. fw fy fz: one asks for a foreleg
const PZ={y:0,z:0,p:0,r:0,b:0,n1:0,n2:0,hd:0,ny:0,j:0,tl:0,wo:.12,wu:.10,wf:0,wr:1,wt:0,fly:0,cl:0,fw:0,fy:0,fz:0,hh:0,wL:0,wR:0};
G.LianRig=class extends G.Rig{
  constructor(mesh,dim,scale){super(mesh,{},scale);this.bind=BIND;while(this.pos.length<NB){this.pos.push(V3());this.q.push(new T.Quaternion());this.sc.push([1,1,1])}
    this.off={};for(const b of[6,7,9,10,12,13,14,16,17,18]){const a=BIND[b],c=BIND[b+1];face(QA,tA.set(...sub(c,a)),tB.set(0,0,1));this.off[b]=QA.clone().invert()}
    this.A={...PZ};this.T={...PZ};this.k=9;this.ph=0;this.wp=0;this.gait=0;this.dn=[1,1,1,1];this.pit=0;this.saddle=V3();this.sp=0;this.tq=Array.from({length:NT},()=>new T.Quaternion());this.beat=0}
  setPose(){}
  to(o,k=9){this.T={...PZ,...o};this.k=k}
  solve(wx,wy,wz,yaw,v,tr,dt){const A=this.A,Tt=this.T,h=Math.min(dt,.05),P0=this.pos,q=this.q;for(const n in PZ)A[n]=damp(A[n],Tt[n],this.k,h);this.breath+=h;const br=Math.sin(this.breath*1.4);
    v/=this.s;const fl=A.fly;this.sp=damp(this.sp,(Math.abs(v)+Math.min(.9,Math.abs(tr)*.5))*(1-fl),10,h);const sp=this.sp,g=this.gait=damp(this.gait,sp>.22?1:0,10,h),w1=smooth(1.2,2.6,sp);
    // wings: one beat, the arm first, then the forearm, then the hand
    const wph0=this.wp;this.wp=(this.wp+h*A.wr)%1;if(this.wp<wph0&&A.wf>.25&&this.flap)this.flap(A.wf);const wp=this.wp*TAU,sB=Math.sin(wp),beat=A.wf*sB;this.beat=Math.cos(wp)*A.wf;
    const Tm=lerp(1.0,.60,w1),du=lerp(.62,.46,w1),off=[0,.5,.5,1];this.ph=(this.ph+h/Tm)%1;const ph=this.ph;
    const bob=-.012*g*Math.cos(ph*TAU*2)+br*.007*(1-g)-beat*.16*fl,pit=A.p,rol=A.r+g*.03*Math.sin(ph*TAU)*(1-w1);this.pit=pit;
    P0[P].set(0,1.26+A.y+bob,-.50+A.z);eq(q[P],pit*.82+A.hh,-A.b*.4,rol);eq(q[C],pit,A.b*.4,rol);P0[C].set(0,-.02,.84).applyQuaternion(eq(QA,pit*.9+A.hh*.5,A.b*.1,rol)).add(P0[P]);
    // the head stays where it was while the body moves under it, as birds do
    const nk=g*.09*Math.sin(ph*TAU*2+1)+br*.014-beat*.10*fl;q[N1].copy(q[C]).multiply(eq(QA,A.n1+nk,A.ny*.36,0));P0[N1].set(0,.22,.28).applyQuaternion(q[C]).add(P0[C]);
    q[N2].copy(q[N1]).multiply(eq(QA,A.n2-nk*.5,A.ny*.34,0));P0[N2].set(0,.34,.18).applyQuaternion(q[N1]).add(P0[N1]);
    q[HD].copy(q[N2]).multiply(eq(QA,A.hd-nk*.9,A.ny*.30,-A.ny*.12));P0[HD].set(0,.36,.10).applyQuaternion(q[N2]).add(P0[N2]);q[JW].copy(q[HD]).multiply(eq(QA,.03+A.j*.55,0,0));P0[JW].set(0,-.04,.09).applyQuaternion(q[HD]).add(P0[HD]);
    for(let i=0;i<2;i++){const sd=i?-1:1,w=i?WR:WL,o=clamp(A.wo+(i?A.wR:A.wL),0,1.1),f=1-o,lift=A.wu+beat*.95+(1-fl)*br*.02;
      // folded: the arm goes back and up, the forearm comes forward, the hand goes back again
      const R=(Q,b,off,p,y,r)=>{P0[b].set(off[0]*sd,off[1],off[2]).applyQuaternion(q[Q]).add(P0[Q])};
      R(C,w,sub(SH,BIND[C]));q[w].copy(q[C]).multiply(eq(QA,A.wt,sd*f*1.02,sd*(lift+f*.30)));
      R(w,w+1,sub(EL,SH));q[w+1].copy(q[w]).multiply(eq(QA,A.wt*.3,-sd*f*(o>.2&&o<1?2.15-1.1*Math.sin((o-.2)/.8*PI):2.15),sd*(A.wf*.50*Math.sin(wp-.75)-.06*fl-f*.16)));
      R(w+1,w+2,sub(SEC,EL));q[w+2].copy(q[w+1]).multiply(eq(QA,A.wt*.2,sd*f*1.42,sd*(A.wf*.10*Math.sin(wp-1.1)+f*.42)));
      R(w+1,w+3,sub(WRI,EL));P0[w+4].copy(P0[w+3]);const hz=A.wf*.62*Math.sin(wp-1.35)-.03*fl;q[w+4].copy(q[w+1]).multiply(eq(QA,0,sd*f*2.42,sd*(hz+f*.12)));q[w+3].copy(q[w+1]).multiply(eq(QA,0,sd*f*2.02,sd*(hz*.6+f*.2)))}
    // the tail follows whatever is in front of it, a little late
    for(let i=0;i<NT;i++){const b=TL+i,pr=i?TL+i-1:P,u=i/(NT-1);QB.copy(i?this.tq[i-1]:q[P]).multiply(eq(QA,(i?.0:-.05)+A.tl*(.34-.05*i)-(1-fl)*(i===0?.42:i<3?.10:-.30)*(1-clamp(A.tl)),Math.sin(this.breath*1.6-i*.85)*(.10+.05*i)-A.b*.35-clamp(tr,-2,2)*.10,0));this.tq[i].slerp(QB,1-Math.exp(-(13-i*1.7)*h));q[b].copy(this.tq[i]);if(i)P0[b].set(0,0,-TZ).applyQuaternion(q[pr]).add(P0[pr]);else P0[b].set(0,TY0[1]-1.26,TY0[2]+.50).applyQuaternion(q[P]).add(P0[P])}
    // legs. on the ground they walk; in the air the hind ones trail and the fore ones hang or reach
    for(let i=0;i<4;i++){const hind=i===0||i===2,sd=i<2?1:-1,b=hind?(sd>0?HL:HR):(sd>0?FL:FR),z0=hind?-.675:.42,y0=hind?.14:.085,u=(ph+1-off[i]%1)%1,S=Math.min(sp*Tm*du,.95);let fz,fy=y0,pt=0;
      if(u<du){const k=u/du;fz=z0+S*(.5-k)*Math.sign(v||1);if(this.dn[i]===0&&this.step&&g>.5&&fl<.3)this.step(hind,sd);this.dn[i]=1}else{const k=(u-du)/(1-du),kk=k*k*(3-2*k);fz=z0+S*(-.5+kk)*Math.sign(v||1);fy+=(hind?.13:.20)*Math.sin(k*PI);pt=(hind?.8:.9)*Math.sin(k*PI);this.dn[i]=0}
      fz=lerp(z0,fz,g);fy=lerp(y0,fy,g);pt*=g;let fx=sd*(hind?HX:FX);const J=P0[b];hind?J.set(sd*HX,-.12,-.08).applyQuaternion(q[P]).add(P0[P]):J.set(sd*FX,-.22,.06).applyQuaternion(q[C]).add(P0[C]);
      const W0=Math.max(fl,hind?0:A.fw);if(W0>.002){const sw=Math.sin(this.breath*2.3+(sd>0?0:1.5))*.05;if(hind)tA.set(sd*.0,-.66+sw*.5,-.74+sw);else{const c=A.cl*fl,r=A.fw*(1-fl);tA.set(sd*.02,lerp(lerp(-.62,-.52,c),A.fy,r)+sw*.4,lerp(lerp(-.34,.52,c),A.fz,r)+sw*(1-c))}tA.applyQuaternion(hind?q[P]:q[C]).add(J);fz=lerp(fz,tA.z,W0);fy=lerp(fy,tA.y,W0);fx=lerp(fx,tA.x,W0);pt=lerp(pt,hind?1.25+pit:lerp(1.0+pit,-.55,Math.max(A.cl,A.fw)),W0)}
      if(fl<.5)fy=Math.max(fy,y0*.8);tC.set(fx,fy,fz);
      if(hind){const dy=J.y-fy,dz=J.z-fz,L=hyp(dy,dz),a=Math.atan2(dz,dy),fo=clamp((1.0-L)/.5,-.1,1),ca=-.12+(a-.095)*.72-fo*1.25;tA.set(fx,fy+Math.cos(ca)*.378,fz+Math.sin(ca)*.378);tB.set(sd*.10,.15,1);this.two(b,J,tA,.3945,.4437,tB,1);const H=P0[b+2];tB.copy(tC).sub(H).normalize();face(q[b+2],tB,X2);P0[b+3].copy(H).addScaledVector(tB,.3777)}
      else{tB.set(sd*.10,.1,-1);this.two(b,J,tC,.4652,.5601,tB,-1)}
      const last=hind?b+3:b+2;eq(q[last],pt,0,0);for(let c=b;c<last;c++)q[c].multiply(this.off[c])}
    this.saddle.set(0,.30,-.42).applyQuaternion(q[C]).add(P0[C]);
    if(Math.abs(A.r)>.6){let lo=9;for(let i=0;i<20;i++)lo=Math.min(lo,P0[i].y-(i<5?.16:.05));for(let i=0;i<NB;i++)P0[i].y-=Math.min(0,lo)}
    this.wx=wx;this.wy=wy;this.wz=wz;this.yaw=yaw;this.upload()}
};
}
// a feather seen on its edge is thinner than a pixel, and colour read off its rim runs wild: bright specks that crawl along the wing. read it from inside the feather instead
{const mc=G.makeChar,cen=t=>t.replace('varying vec4 vC; varying vec4 vL;','centroid varying vec4 vC; centroid varying vec4 vL;'),fit=m=>{m.vertexShader=cen(m.vertexShader);m.fragmentShader=cen(m.fragmentShader)};
G.makeChar=function(id,...a){const c=mc.call(this,id,...a);if(id==='lian'||id==='feng')fit(c.mesh.material);return c};
G.hook('warm',w=>w.skin('feng',fit),'*')}
