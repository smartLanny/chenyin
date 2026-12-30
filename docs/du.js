// 渡, who brings boats in through the fog: an anchor that rides on its pole or flies on its chain, a salt gun, a lamp
'use strict';
{
const T=THREE,{B,M,BR,legs,arms,torso,skirt,head,headY,W,PAL,R0,F,WT}=G.parts;
const NL=20,HEAD=18,LINK=19,IRON=0x59616b,DARK=0x2c3035;
// ---------- the weapon. y runs outward from the hand, the long fluke is on +z
W.anchor=(s,glow=0xdfeaff)=>{
  s.p(B.w,K=>{K.lathe(0,-.62,0,[[.014,0],[.034,.03],[.028,.09],[.026,1.12]],9,0x3d3230,M.wood);for(const y of[-.05,-.38])K.lathe(0,y-.09,0,[[.034,0],[.034,.18]],9,0x9a8a66,M.cloth,{cap:false});
    K.lathe(0,.48,0,[[.03,0],[.052,.02],[.056,.07],[.04,.1]],10,BR,M.metal);for(let i=0;i<4;i++)K.lathe(0,.15+i*.078,0,[[.044,0],[.064,.016],[.064,.046],[.044,.062]],10,0x6d747c,M.metal,{cap:false})});
  s.p(HEAD,K=>{K.lathe(0,-.02,0,[[.001,0],[.036,.02],[.028,.07],[.032,.36],[.05,.43],[.03,.5],[.002,.6]],9,IRON,M.metal);K.box(0,.075,0,.34,.036,.04,IRON,M.metal,{j:0});for(const q of[-1,1])K.lathe(q*.17,.06,0,[[.001,0],[.034,.025],[.034,.045],[.001,.07]],7,0x7d858e,M.metal);
    K.tube([[0,.4,0],[0,.47,.12],[0,.43,.25],[0,.31,.35],[0,.17,.39]],.036,8,IRON,M.metal,{rf:t=>1-.3*t});K.tube([[0,.4,0],[0,.46,-.1],[0,.41,-.2],[0,.31,-.25]],.034,8,IRON,M.metal,{rf:t=>1-.4*t});
    // the flukes are beaten flat and ground bright
    const pl=(z,y,w,h,q)=>{const e=hex(0xb4bcc4),a=[0,y-h*.62,z+q*.05],t1=[w,y+h*.3,z],t2=[-w,y+h*.3,z],o=[0,y+h*.42,z+q*.06],i=[0,y+h*.3,z-q*.03];K.quad(a,t1,o,a,e,M.metal);K.quad(a,o,t2,a,e,M.metal);K.quad(a,t2,i,a,e,M.metal);K.quad(a,i,t1,a,e,M.metal)};pl(.39,.17,.1,.3,1);pl(-.25,.31,.065,.2,-1);
    for(const q of[-1,1])K.box(q*.031,.13,0,.006,.2,.014,glow,M.glow,{j:0})});
  for(let i=0;i<NL;i++)s.p(LINK+i,K=>{const L=[];for(let q=0;q<=12;q++){const a=q/12*TAU,x=Math.cos(a)*.036,y=Math.sin(a)*.036+(Math.sin(a)>=0?.078:-.078);L.push(i%2?[x,y,0]:[0,y,x])}K.tube(L,.0145,5,0x747b84,M.metal)});
  return{tip:1.1,mid:.42,g2:-.36}};
WT.du=[.12,.036];R0.du=1.02;
PAL.du={coat:0x2a3a40,in:0x1a2224,cape:0x5c573f,cape2:0x2f3024,trim:0x46504e,skin:0xa58a78};
// ---------- the body: waders, oilskin, a reed cape, and a lamp hung out over the head on an iron crook
const LAMP=[.19,.93,.3];
F.du={scale:1.12,n:'渡',dim:{sh:.53,shw:.205},cape:null,wp:'anchor',lean:.15,hp:96,sp:5,noGrip:1,tether:1,bones:LINK+NL,
  mk(s,p){G.duBody(s,p);const y=headY(s),Y=s.d.hip+s.d.wst;
   s.p(B.hd,K=>{K.lathe(0,y-.0,.012,[[.066,0],[.1,.045],[.108,.1]],12,0x6d7468,M.cloth,{cap:false});for(const q of[-1,1])K.lathe(q*.042,y+.112,.098,[[.001,0],[.0125,.009],[.001,.018]],7,0xe6f2ff,M.glow,{cap:false,j:0});if(p.hd===2)return;
     const TAR=0x2c2f2b,hc=hex(TAR),n=26,bk=a=>clamp(.4-Math.sin(a)*.6),R=a=>.168+.125*bk(a)**1.3,D=a=>-.03-.21*bk(a)**1.5;K.lathe(0,y+.15,0,[[.126,0],[.127,.045],[.108,.1],[.06,.135],[.004,.146]],16,TAR,M.skin);K.lathe(0,y+.156,0,[[.129,0],[.132,.01],[.129,.024]],16,0x6b5a3a,M.cloth,{cap:false});for(let i=0;i<4;i++){const a=i/4*PI,L=[];for(let q=0;q<=8;q++){const e=q/8*PI,r=.118*Math.cos(e);L.push([Math.cos(a)*r,y+.19+Math.sin(e)*.108,Math.sin(a)*r])}K.tube(L,.004,4,0x191b19,M.skin)}
     for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,r,h)=>[Math.cos(t)*r,y+.158+h,Math.sin(t)*r],c=hc.map(v=>v*(i%2?1:.9));K.quad(P(b,R(b),D(b)),P(a,R(a),D(a)),P(a,.12,.012),P(b,.12,.012),c,M.skin);K.quad(P(a,R(a),D(a)-.006),P(b,R(b),D(b)-.006),P(b,.1,.0),P(a,.1,.0),hc.map(v=>v*.4),M.cloth)}});
   s.p(B.ch,K=>{// three tiers of reeds, open at the breast
     const rn=RNG(5);[[Y+.22,.2,Y-.16,.33,46],[Y+.33,.17,Y+.02,.33,44],[Y+.42,.085,Y+.2,.27,36]].forEach(([y0,r0,y1,r1,n],t)=>{for(let i=0;i<n;i++){const a=PI/2+(i+.5)/n*TAU;const f=Math.abs(angDiff(PI/2,a));if(f<[.75,.6,.25][t])continue;const j=rn()*.11-.02,k=.78+.22*Math.abs(Math.cos(a)),lm=.5+rn()*.55,h=mixC(hex(p.cape),hex(p.cape2),rn()).map(v=>v*lm),c=Math.cos(a),q=Math.sin(a)*k;K.tube([[c*r0,y0,q*r0],[c*lerp(r0,r1,.62),lerp(y0,y1,.4),q*lerp(r0,r1,.62)],[c*(r1+j*.2),y1-j,q*(r1+j*.2)]],.024,5,h,M.cloth,{rf:u=>1-.5*u})}});
     K.lathe(0,Y+.38,0,[[.1,0],[.118,.03],[.1,.07],[.108,.1]],12,0x6f6146,M.cloth,{cap:false});
     // a coil of line over the shoulder
     for(let r=0;r<3;r++){const L=[];for(let i=0;i<=18;i++){const a=i/18*TAU;L.push([Math.cos(a)*(.2+r*.012)-.02,Y+.19-Math.cos(a)*.21,Math.sin(a)*(.205+r*.01)])}K.tube(L,.017,6,r%2?0x6a5b3e:0x7d6d4b,M.cloth)}
     // the crook
     K.tube([[.1,Y+.05,-.17],[.13,Y+.4,-.26],[.17,y+.34,-.2],[.19,y+.5,.02],[LAMP[0],Y+LAMP[1],LAMP[2]]],.0165,7,DARK,M.metal);for(const h of[.1,.3])K.box(.115,Y+h,-.2,.07,.03,.07,BR,M.metal,{j:0})});
   const cy=Y+.2;
   s.p(B.x1,K=>{K.lathe(0,cy-.05,0,[[.012,0],[.014,.05]],6,DARK,M.metal);K.lathe(0,cy-.12,0,[[.094,0],[.088,.012],[.05,.05],[.012,.075]],10,DARK,M.metal);K.lathe(0,cy-.27,0,[[.05,0],[.062,.03],[.062,.12],[.05,.15]],10,0xf3f7ff,M.glow,{j:0});K.lathe(0,cy-.3,0,[[.03,0],[.082,.012],[.082,.03],[.06,.04]],10,DARK,M.metal);for(let i=0;i<5;i++){const a=i/5*TAU;K.box(Math.cos(a)*.072,cy-.27,Math.sin(a)*.072,.012,.16,.012,DARK,M.metal,{j:0})}});
   s.p(B.x2,K=>{K.tube([[0,cy-.13,-.08],[0,cy-.05,-.055],[0,cy+.0,.02],[0,cy+.005,.14]],.027,7,0x5b4032,M.wood);K.tube([[0,cy+.035,-.05],[0,cy+.036,.1],[0,cy+.036,.27],[0,cy+.036,.36]],.027,9,0x8a7a55,M.metal,{rf:t=>t>.8?1+(t-.8)*4.2:1});K.lathe(0,cy+.055,-.03,[[.03,0],[.036,.02],[.012,.05]],8,BR,M.metal);K.box(0,cy+.02,.12,.066,.04,.022,BR,M.metal,{j:0})})}};
const mixC=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const tA=V3(),qA=new T.Quaternion(),qB=new T.Quaternion(),E=new T.Euler(),XA=V3(1,0,0);
F.du.extra=(r,dt)=>{const P=r.pos,Q=r.q;
  P[16].copy(tA.set(LAMP[0],LAMP[1],LAMP[2]).applyQuaternion(Q[1])).add(P[1]);
  // the lamp swings on what the body does
  const l=r.lm||(r.lm={x:0,z:0,vx:0,vz:0,px:r.wx||0,pz:r.wz||0,sx:0,sz:0});if(dt>.002){const c=Math.cos(r.yaw||0),s=Math.sin(r.yaw||0);let wx=((r.wx||0)-l.px)/dt,wz=((r.wz||0)-l.pz)/dt;if(hyp(wx,wz)>25)wx=wz=0;l.px=r.wx||0;l.pz=r.wz||0;const ax=clamp((wx-l.sx)/dt,-60,60),az=clamp((wz-l.sz)/dt,-60,60);l.sx=wx;l.sz=wz;const f=ax*s+az*c,q=ax*c-az*s,n=Math.min(3,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){l.vx+=(-70*l.x-4.2*l.vx+f*.7)*h;l.vz+=(-70*l.z-4.2*l.vz-q*.7)*h;l.x=clamp(l.x+l.vx*h,-.9,.9);l.z=clamp(l.z+l.vz*h,-.9,.9)}}
  Q[16].setFromEuler(E.set(l.x+Math.sin((r.breath||0)*1.1)*.03,0,l.z));
  // the gun rides at the hip until the hand wants it
  const g=r.gunK||0;tA.set(.215,-.02,-.05).applyQuaternion(Q[0]).add(P[0]);qA.setFromAxisAngle(XA,1.95).premultiply(Q[0]);qB.setFromAxisAngle(XA,-(r.gunP||0));P[17].copy(tA).lerp(tA.copy(P[5]).add(V3(0,-.03,.03)),g);Q[17].copy(qA).slerp(qB,g)};
// ---------- stances
const P=o=>Object.assign({},G.POSE0,o),A=G.poseAim;
G.IDLE.anchor=P({w:[-.27,-.42,.14],d:[-.28,.62,.7],c:[.07,-.22,0],hd:[0,.22,0],h:[0,-.03,0],fw:.55});G.IDLE.anchor2=P({w:[-.3,-.12,.26],d:[-.5,.42,.74],lh:[.16,-.42,.24],c:[.08,-.35,0],hd:[0,.35,0],h:[0,-.06,0],fw:.8});
G.RUN.anchor=P({w:[-.3,-.4,-.04],d:[-.35,.3,-.88]});G.RUN.anchor2=P({w:[-.34,-.02,.02],d:[-.55,.6,-.55]});
const HOLD=0;G.gunPose=a=>{const t=a.t,k=t<.12?0:Math.max(0,1-(t-.12)*5);return A({w:a.form?[-.4,-.3,-.05]:[-.36,-.44,-.08],d:a.form?[-.7,.3,-.5]:[-.4,-.1,-.9],lh:t<.36?[.1,-.02+k*.16,.6-k*.14]:[.2,-.36,.3],c:[.02-k*.16,-.62,0],hr:[0,-.2,0],hd:[0,.75,0],h:[0,-.1,-.04-k*.08],fw:1.4})};
// ---------- the chain. pole top to anchor head, one bone a link
const top=V3(),pd=V3(),pz=V3(),o0=V3(),X=V3(),Y=V3(),Z=V3(),C=V3(),q0=V3(),q1=V3(),tan=V3(),aim=V3();
// where the head is while it flies: angle around the body, height, reach
const path=(a,m,e,R,out)=>{const k=m.k,s=a.s,y0=a.ly+1.32*s;let f=0,h=0,r=R;
  if(k==='r'||k==='z'){f=lerp(-2.05,1.75,e);h=k==='z'?-.95:lerp(.12,-.12,e);r=R*(.74+.26*Math.sin(e*PI*.9))}else if(k==='l'){f=lerp(2.0,-1.8,e);h=lerp(.1,-.1,e);r=R*(.74+.26*Math.sin(e*PI*.9))}
  else if(k==='s'){f=-1.6+TAU*(m.rev||1)*e;h=Math.sin(e*PI)*.12;r=R*(.72+.28*Math.min(1,e*3))}
  else if(k==='o'){const q=lerp(2.5,-.36,e),x=Math.cos(q)*R*(.8+.2*e),y=Math.sin(q)*R*.86;out.set(a.x+Math.sin(a.aim)*x,Math.max(a.y+.16,y0+y),a.z+Math.cos(a.aim)*x);return out}
  else if(k==='g'){const q=lerp(-2.4,1.15,e),x=Math.cos(q)*R*.8,y=Math.sin(q)*R*.8;out.set(a.x+Math.sin(a.aim)*x,Math.max(a.y+.16,y0+y),a.z+Math.cos(a.aim)*x);return out}
  else{r=R*Math.sin(Math.min(1,e*1.25)*PI/2);h=-.08}
  out.set(a.x+Math.sin(a.aim+f)*r,Math.max(a.y+.16,y0+h),a.z+Math.cos(a.aim+f)*r);return out};
G.Tether=class{
  constructor(a){this.a=a;this.H=V3();this.O=V3();this.D=V3(0,-1,0);this.Zd=V3(0,0,1);this.L=.6;this.lk=1;this.snap=true;this.top=V3()}
  at(k,out){return k>=.9?out.copy(this.H).addScaledVector(this.D,.5*this.a.s):out.copy(this.top).lerp(this.H,k)}
  step(dt){const a=this.a,r=a.rig,s=r.s,S=a.state,m=S==='atk'?a.mv:null,H=this.H;r.world(15,0,0,0,o0);r.world(15,0,.55,0,top);r.world(15,0,1,0,pd).sub(o0).normalize();r.world(15,0,0,1,pz).sub(o0).normalize();this.top.copy(top);
    const [ph,u]=m?a.phase(a.vl):[2,1],E2=S==='exec'?a.E:null,tie=E2&&E2.tie&&E2.tie(a,a.xt,a.t);
    const out=tie||m&&(m.morph>0?ph>0:m.morph<0?ph<1||ph===1&&u<.8:a.form)||!m&&S!=='exec'&&a.form;
    if(this.snap){H.copy(top);this.O.copy(H);this.lk=a.form?0:1;this.L=.6;this.snap=false;this.D.copy(pd)}
    const was=this.lk;this.lk=out?0:Math.min(1,this.lk+dt*7);if(was<1&&this.lk>=1)this.O.copy(H);
    let R=0,fly=false;tan.copy(H);
    if(tie){H.copy(tie);this.L=H.distanceTo(top);fly=true}
    else if(m&&out){R=(m.re-.35)*s;const pull=m.morph<0;
      if(ph===0){if(pull||a.form&&!m.morph){path(a,m,0,Math.min(R,1.5*s),q0);const k=1-Math.exp(-dt*(pull?6:11));H.lerp(q0,k)}else H.copy(top)}
      else if(ph===1){const e=1-Math.pow(1-u,1.5);path(a,m,e,pull?lerp(R,.7*s,e*e):R,q0);const k=smooth(0,.16,u);H.lerp(q0,Math.max(k,.35))}
      else{const hold=m.k==='o'||m.k==='t';this.L=lerp(R,.62*s,smooth(hold?.3:.02,hold?.85:.6,u))}
      if(ph<2){this.L=Math.max(.6*s,H.distanceTo(top));fly=ph===1;const vm=.5/Math.max(dt,.004);this.O.copy(H).sub(q1.copy(H).sub(tan).multiplyScalar(Math.min(1,vm*dt)))}}
    else this.L=damp(this.L,.6*s,9,dt);
    if(!fly&&!(m&&out&&ph<2)&&this.lk<1){ // loose: it falls, drags, and swings under the pole
      const n=Math.min(3,Math.max(1,Math.ceil(dt/.012))),h=dt/n;for(let i=0;i<n;i++){q0.copy(H).sub(this.O).multiplyScalar(Math.pow(.955,h*60));const v=q0.length(),mx=16*h;if(v>mx)q0.multiplyScalar(mx/v);this.O.copy(H);H.add(q0);H.y-=16*h*h;const d=H.distanceTo(top);if(d>this.L)H.sub(top).multiplyScalar(this.L/d).add(top);if(H.y<a.y+.14){H.y=a.y+.14;this.O.x=lerp(this.O.x,H.x,.12);this.O.z=lerp(this.O.z,H.z,.12)}}}
    if(!out&&this.lk>0){H.lerp(top,EASE.i(this.lk));if(this.lk>=1)H.copy(top)}
    // draw: a line that lags behind the head and sags when it is slack
    const u0=r.own.uB.value,lock=this.lk>=1,d=H.distanceTo(top);tan.subVectors(H,tan);const sp=tan.length()/Math.max(dt,.004);if(sp>.01)tan.normalize();
    C.copy(top).lerp(H,.5);if(fly&&!tie)C.addScaledVector(tan,-Math.min(.2*d,sp*.03));if(!fly)C.y-=Math.max(0,this.L-d)*.5;
    const put=(b,p,k)=>{const x=X,y=Y,z=Z,i=b*3;u0[i].set(x.x*k,y.x*k,z.x*k,p.x);u0[i+1].set(x.y*k,y.y*k,z.y*k,p.y);u0[i+2].set(x.z*k,y.z*k,z.z*k,p.z)};
    const n=lock?0:Math.min(NL,Math.max(1,Math.round(d/(.25*s))));let D=this.D;
    for(let i=0;i<NL;i++){if(i>=n){X.set(1,0,0);Y.set(0,1,0);Z.set(0,0,1);put(LINK+i,top,0);continue}const t=(i+.5)/n,w=1-t;q0.copy(top).multiplyScalar(w*w).addScaledVector(C,2*w*t).addScaledVector(H,t*t);Y.copy(C).sub(top).multiplyScalar(w).addScaledVector(q1.copy(H).sub(C),t);if(Y.lengthSq()<1e-6)Y.set(0,-1,0);Y.normalize();Z.copy(pz).addScaledVector(Y,-pz.dot(Y));if(Z.lengthSq()<1e-4)Z.set(1,0,0).addScaledVector(Y,-Y.x);Z.normalize();X.crossVectors(Y,Z);put(LINK+i,q0,s*Math.min(1.25,Math.max(.8,d/n/(.25*s))))}
    if(lock){D.copy(pd);Y.copy(pd);Z.copy(pz);X.crossVectors(Y,Z);this.Zd.copy(pz)}
    else{q1.copy(H).sub(C);if(q1.lengthSq()<1e-5)q1.copy(pd);q1.normalize();if(!fly&&d<.75*s)q1.lerp(q0.set(0,-1,0),.6).normalize();D.lerp(q1,1-Math.exp(-dt*(fly?40:14)));if(D.lengthSq()<1e-5)D.copy(q1);D.normalize();if(this.lk>0)D.lerp(pd,this.lk).normalize();
      this.Zd.lerp(fly&&sp>1&&!tie?tan:q0.set(Math.sin(a.yaw),0,Math.cos(a.yaw)),1-Math.exp(-dt*(fly?30:8)));if(this.lk>0)this.Zd.lerp(pz,this.lk);Y.copy(D);Z.copy(this.Zd).addScaledVector(Y,-this.Zd.dot(Y));if(Z.lengthSq()<1e-4)Z.set(1,0,0).addScaledVector(Y,-Y.x);Z.normalize();X.crossVectors(Y,Z)}
    put(HEAD,H,s);
    r.gunK=damp(r.gunK||0,S==='gun'&&a.t<.4||E2&&E2.gun&&E2.gun(a.t,a.xq)?1:0,S==='gun'||E2?34:14,dt);
    // a drag of sparks where iron meets stone, and the lamp's own light
    if(a.vis&&fly&&H.y<a.y+.3&&Math.random()<.7)G.spark(H.x,a.y+.1,H.z,(Math.random()-.5)*2,1.5+Math.random()*2,(Math.random()-.5)*2,.3,.1,[1.9,1.5,1],0,{g:9});
    if(a.vis&&!a.dead){r.world(16,0,-.2,0,q0);G.light(q0.x,q0.y,q0.z,[1.05,1.15,1.3],4.6,0,.42);if(Math.random()<dt*5)G.spark(q0.x+(Math.random()-.5)*.1,q0.y,q0.z+(Math.random()-.5)*.1,0,.25,0,.9,.07,[1,1.1,1.3],0)}}
};
// ---------- the salt gun. it does little by itself; it is for the moment before he strikes
const RELOAD=G.RELOAD=2.4;
G.gunUp=a=>{if(!a.canCancel('dodge'))return false;if(a.rl>0){G.sfx&&G.sfx.dry(a);return true}if(!a.spend(13))return false;const t=a.lock&&!a.lock.dead&&hyp(a.lock.x-a.x,a.lock.z-a.z)<(a.lock.def.titan?24:10)?a.lock:a.pick(8);if(t)a.yaw=Math.atan2(t.x-a.x,t.z-a.z);a.gt=t;a.state='gun';a.t=0;a.gF=0;a.vx=a.vz=0;return true};
const seen=(a,o)=>{if(G.covered(a,o))return false;const x0=a.x,y0=a.y+1.4,z0=a.z,d=hyp(o.x-x0,o.z-z0),n=Math.ceil(d/.4),y1=o.y+Math.min(1.4,o.s);for(let i=1;i<n;i++){const u=i/n;if(G.solid(lerp(x0,o.x,u),lerp(y0,y1,u),lerp(z0,o.z,u)))return false}return true};
G.gunTick=(a,dt)=>{const t=a.gt;if(t&&!t.dead){a.yaw=dampAng(a.yaw,Math.atan2(t.x-a.x,t.z-a.z),30,dt);a.rig.gunP=Math.atan2(t.y+Math.min(2.6,t.s*1.1)-a.y-1.5,Math.max(1,hyp(t.x-a.x,t.z-a.z)))}else a.rig.gunP=0;
  if(a.t>.1&&!a.gF){a.gF=1;a.rl=RELOAD;a.rlS=1;const dx=Math.sin(a.yaw),dz=Math.cos(a.yaw),mz=a.rig.world(17,0,.036,.4,V3()),R=7.6;let b=null,bd=R;for(const o of G.actors){if(!G.hostile(a,o)||o.state==='leap'||Math.abs(o.y-a.y)>2.4)continue;const d=hyp(o.x-a.x,o.z-a.z);if(d-o.r>bd)continue;if(Math.abs(angDiff(a.yaw,Math.atan2(o.x-a.x,o.z-a.z)))>.2+Math.asin(Math.min(1,o.r/Math.max(d,o.r+.01))))continue;if(!seen(a,o))continue;bd=d-o.r;b=o}
    // his hand is over you wherever the rest of him sits
    const gi=a.lock&&a.lock.def.titan&&!a.lock.dead?a.lock:null,up=gi&&gi.state==='atk'&&gi.ai.danger(a)!=null;if(up){b=gi;bd=4;a.rig.gunP=.9}
    // The counter holds time for a fifth of a second. Leave the opening visible through the salt.
    const w=a.tier>0?.38:.3,gd=b&&b.state==='atk'&&b.mv&&b.wt-b.t<w&&b.t<b.wt+b.mv.ac/b.sp?G.grade(b.mv):-1,answer=gd===0||gd===1;
    const c=answer?[1.15,1.33,1.55]:[2,2.1,2.2];G.spark(mz.x,mz.y,mz.z,0,0,0,answer?.045:.09,answer?.82:1.7,[2.3,2.1,1.7],0);G.light(mz.x,mz.y,mz.z,[2,1.9,1.6],answer?4:7,answer?.07:.12,answer?.64:1.5);
    const L=b?Math.min(R,bd+.5):R,N=answer?18:34;for(let i=0;i<N;i++){const q=(Math.random()-.5)*.34,v=L/.16*(.5+Math.random()*.6),x=Math.sin(a.yaw+q),z=Math.cos(a.yaw+q);G.spark(mz.x,mz.y,mz.z,x*v,(Math.random()-.45)*3+(a.rig.gunP||0)*v*.6,z*v,.15+Math.random()*.08,answer?.08:.11,c,3,{dr:.8})}for(let i=0;i<5;i++)G.spark(mz.x+dx*i*.1,mz.y+.04,mz.z+dz*i*.1,dx*1.1+(Math.random()-.5)*.7,.7,dz*1.1+(Math.random()-.5)*.7,.28+Math.random()*.16,.34,[.3,.33,.36],1,{a:.26,gs:1.1});
    for(let i=G.shots.length-1;i>=0;i--){const q=G.shots[i];if(!q.by.mon)continue;const d=hyp(q.x-a.x,q.z-a.z);if(d<R&&Math.abs(angDiff(a.yaw,Math.atan2(q.x-a.x,q.z-a.z)))<.3&&!G.barred(a,q.x,q.z,q.y)){G.burst(q.x,q.y,q.z,8,4,c,{life:.3,size:.09});G.shots.splice(i,1)}}
    G.sfx&&G.sfx.gun(a);G.shake(.2);G.vib(24);a.kx=-dx*1.7;a.kz=-dz*1.7;
    if(b){const hq=up&&gi.ai.act!=null&&gi.ai.act<2?gi.rig.world(gi.ai.act?8:5,0,-1.2,0,V3()):null,hx=hq?hq.x:b.x-dx*b.r*.7,hy=hq?hq.y:b.y+Math.min(2.2,b.s*1.1),hz=hq?hq.z:b.z-dz*b.r*.7;if(!answer)G.burst(hx,hy,hz,16,6,c,{life:.35,size:.1,dx:dx*3,dz:dz*3});
      if(gd===2&&a.isP)G.ui.word('打不断');if(answer){a.res=Math.min(100,a.res+20*a.b.res);a.cnt=1.3;G.sfx&&G.sfx.parry(b);G.slow(.16,.2);G.shake(.28);G.burst(hx,hy,hz,20,10,[2.1,1.5,.6],{life:.4,size:.1,kind:3});if(a.isP&&!gd)G.ui.word('打断');{const n=b.gunN=(b.gunN||0)+1;const k=b.boss?[1,.6,.3][Math.min(2,n-1)]:1;gd?b.shrug(k):b.opened(a,k,1);b.pry(a);a.rl*=.4}b.lastBy=a;b.lastT=G.time;if(a.tier>1)a.ripple(b,34)}
      else b.hurt(7*a.b.dmg,12,a,dx,dz,{proj:1})}}
  if(a.t>.5)a.state='free'};
// ---------- 涨潮: the boat that never came back, for as long as a wave lasts
let ship=null;const tides=[];
const build=()=>{const nz=22,ny=8,p=[],n=[],uv=[],ix=[];for(const q of[1,-1])for(let i=0;i<=nz;i++)for(let j=0;j<=ny;j++){const t=i/nz,v=j/ny,w=1.75*Math.pow(t,.52)*(1-.25*t*t),x=q*w*Math.pow(v,.62),dk=3.1-1.5*Math.pow(t,.7)+.5*t*t,y=v*dk,z=2.7-t*7.2+1.1*v*v*(1-t);p.push(x,y,z);uv.push(t,v);n.push(q*.8,.25-.5*(1-v),(1-t)*.6)}
  const K=(nz+1)*(ny+1);for(let q=0;q<2;q++)for(let i=0;i<nz;i++)for(let j=0;j<ny;j++){const a=q*K+i*(ny+1)+j;ix.push(a,a+1,a+ny+1,a+1,a+ny+2,a+ny+1)}
  // bowsprit and two ribs of mast
  const bar=(x0,y0,z0,x1,y1,z1,r)=>{const s=p.length/3,d=V3(x1-x0,y1-y0,z1-z0).normalize(),u=V3(0,1,.01).cross(d).normalize(),w=d.clone().cross(u);for(const[e,f]of[[0,1],[1,.6]])for(let k=0;k<5;k++){const a=k/5*TAU,c=Math.cos(a)*r*f,h=Math.sin(a)*r*f;p.push(lerp(x0,x1,e)+u.x*c+w.x*h,lerp(y0,y1,e)+u.y*c+w.y*h,lerp(z0,z1,e)+u.z*c+w.z*h);uv.push(e?.1:.3,.9);n.push(u.x*c/r+w.x*h/r,u.y*c/r+w.y*h/r,u.z*c/r+w.z*h/r)}for(let k=0;k<5;k++){const a=s+k,b=s+(k+1)%5;ix.push(a,b,a+5,b,b+5,a+5)}};bar(0,2.7,2.6,0,3.7,5.0,.11);bar(0,1.6,-.6,0,6.4,-1.3,.13);bar(-1.9,4.75,-1.05,1.9,5.05,-1.05,.08);
  // what is left of the sail
  {const s=p.length/3,nx=16,ny=7;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const u=i/nx,v=j/ny,e=2.25+.55*Math.sin(i*2.1)+.35*Math.sin(i*5.3);p.push((u-.5)*3.6*(1-.12*v),4.9+(u-.5)*.3-v*e,-1.0+Math.sin(v*2.2)*.75*(.6+.4*Math.cos((u-.5)*2.6)));uv.push(.12+.1*v,.86-u*.5);n.push((u-.5)*.8,.1,.8)}for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){if((i===5||i===11)&&j>2||i===2&&j>4)continue;const a=s+i*(ny+1)+j;ix.push(a,a+1,a+ny+1,a+1,a+ny+2,a+ny+1)}}
  for(const q of[-1,1])bar(q*1.35,2.0,-.9,0,6.0,-1.25,.03);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uT:G.U.uT,uN:G.U.uN,k:{value:0}},vertexShader:'varying vec2 v;varying vec3 n,e,w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);e=normalize(cameraPosition-p.xyz);gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:'varying vec2 v;varying vec3 n,e,w;uniform sampler2D uN;uniform float uT,k;void main(){float f=1.-abs(dot(normalize(n),e));float a=texture2D(uN,w.xy*.12+vec2(uT*.13,-uT*.05)).r,b=texture2D(uN,vec2(v.x*1.4,v.y*.7)+uT*.03).r;float pl=smoothstep(.1,.0,abs(fract(v.y*7.)-.5)-.4);float gun=smoothstep(.9,1.,v.y);float d=smoothstep(.0,.35,v.y+.25*a)*smoothstep(1.,.35,v.x+.35*b-.15);float body=(.16+.5*f*f+.4*gun+.2*pl*(1.-f))*d*smoothstep(.12,.6,a+b*.7);vec3 c=mix(vec3(.3,.5,.58),vec3(1.1,1.35,1.5),f*f*.7+gun*.5);float seam=smoothstep(.36,.5,abs(fract(v.y*9.+a*.35)-.5));float plk=.55+.45*fract(sin(floor(v.y*9.)*37.7)*91.3);vec3 wd=mix(vec3(.026,.045,.052),vec3(.085,.135,.145),plk*(.5+.5*b))*(1.-.65*seam);float lit=pow(f,6.);vec3 cc=mix(wd,vec3(.62,.86,.98),lit*.42+gun*.5);cc*=.75+.5*a;float nr=distance(cameraPosition,w);float al=clamp((.74+.1*lit+.2*gun)*d*smoothstep(.1,.45,a+b*.7),0.,.92)*k*smoothstep(3.2,7.5,nr);gl_FragColor=vec4(cc*al,al);}'}));m.frustumCulled=false;m.renderOrder=4;m.visible=false;G.scene.add(m);return m};
G.hook('warm',w=>{if(!ship)ship=build();w.show(ship)},'*');
G.tideRise=(a,back)=>{if(!ship)ship=build();const A0=a.aim,s=Math.sin(A0),c=Math.cos(A0),y0=G.camYaw||0,sd=-Math.sign(Math.sin(angDiff(y0+PI,A0))||1),x=back?a.x+s*11:a.x-s*1.2+c*2.1*sd,z=back?a.z+c*11:a.z-c*1.2-s*2.1*sd,t=a.tg&&!a.tg.dead?a.tg:null,D=t?Math.max(6,hyp(t.x-a.x,t.z-a.z)+2):8;const yaw=back?A0+PI:Math.atan2(a.x+s*D-x,a.z+c*D-z);tides.length=0;tides.push({a,t:0,yaw,x,z,y:a.y,hit:new Set(),back});if(a.isP&&!back)G.zoomTo(1.24,1.25);G.shake(.35);G.vib(50)};
G.tideTick=dt=>{const q=tides[0];if(!q){if(ship)ship.visible=false;return}q.t+=dt;const D=1.25,u=q.t/D,v=(q.back?10:12.2)*smooth(0,.2,u)*(1-.75*smooth(.8,1,u)),s=Math.sin(q.yaw),c=Math.cos(q.yaw),a=q.a;q.x+=s*v*dt;q.z+=c*v*dt;const g=G.ground(q.x,q.z,q.y,1.6,1.6);if(g!==null)q.y=damp(q.y,g,8,dt);
  ship.visible=true;ship.position.set(q.x,q.y-.25-1.4*(1-smooth(0,.16,u))-1.2*smooth(.85,1,u),q.z);ship.rotation.set(-.1+Math.sin(q.t*5)*.05,q.yaw,Math.sin(q.t*3.4)*.05,'YXZ');ship.material.uniforms.k.value=smooth(0,.14,u)*(1-smooth(.78,1,u));
  for(let i=0;i<7;i++){const o=(Math.random()-.5)*4.4,b=1.2-Math.abs(o)*1.1;G.spark(q.x+c*o+s*b,q.y+.15,q.z-s*o+c*b,c*o*1.3+s*3,2+Math.random()*3.4,-s*o*1.3+c*3,.5,.2,[.75,.95,1.05],i%3?0:3,{g:9});}G.dust(q.x+c*(Math.random()-.5)*3,q.y,q.z-s*(Math.random()-.5)*3,1,1.6,.9);G.light(q.x+s*3,q.y+2.4,q.z+c*3,[.9,1.1,1.3],9,0,1.1);G.shakeAt({x:q.x,y:q.y,z:q.z},.22);
  if(u>.08&&u<.95)for(const o of G.actors){if(q.hit.has(o)||!G.hostile(a,o)||Math.abs(o.y-q.y)>2.6)continue;const dx=o.x-q.x,dz=o.z-q.z,f=dx*s+dz*c,l=Math.abs(dx*c-dz*s);if(f>-2.6-o.r&&f<2.9+o.r&&l<2.1+o.r){q.hit.add(o);a.land(o,q.back?46:72,q.back?70:112,s,c,null,{ult:1});if(!o.dead&&!o.boss){o.kx=s*13;o.kz=c*13}}}
  if(u>=1){a.shock({r:4.6,d:q.back?14:26,p:40,sp:13},0,{x:q.x,y:q.y,z:q.z});tides.length=0;if(a.tier>2&&!q.back&&!a.dead)G.after(.25,()=>G.tideRise(a,1))}};
G.dropTide=()=>{tides.length=0;if(ship)ship.visible=false};
}
