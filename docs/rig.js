// Characters: flat-bone rig solved with IK, procedural poses, verlet cloth, weapon trails
'use strict';
{
const T=THREE,Q=()=>new T.Quaternion(),E=new T.Euler();
const B=G.B={hip:0,ch:1,hd:2,uL:3,fL:4,hL:5,uR:6,fR:7,hR:8,tL:9,sL:10,oL:11,tR:12,sR:13,oR:14,w:15,x1:16,x2:17};const NB=18;
const DIM={hip:.93,wst:.18,sh:.52,shw:.2,nk:.53,ul:.3,fl:.28,tl:.45,sl:.42,hw:.095,ank:.06};
// ---- builder: Kit in single-buffer mode with bone tags
class Skin{constructor(dim){this.d=Object.assign({},DIM,dim);this.k=new G.Kit();this.k.single=new G.Buf();this.k.vox=false;this.k.sub=9;this.b=[]}
  p(b0,fn,b1=b0,wf){const s=this.k.single.n;fn(this.k);const e=this.k.single.n;for(let i=s;i<e;i++){const p=this.k.single.p;const w=wf?clamp(wf(p[i*3],p[i*3+1],p[i*3+2])):0;this.b.push(b0,b1,w)}return this}
  // limb between two joints with a soft blend at the end joint
  limb(b0,b1,x,y0,y1,z,rad,c,mat,seg=9){const L=y0-y1,n=rad.length;return this.p(b0,k=>k.lathe(x,y1,z,rad.map((r,i)=>[r,L*i/(n-1)]),seg,c,mat,{cap:true,j:0}),b1,(px,py)=>smooth(y1+.09,y1-.01,py)*.5)}
  mesh(){const g=this.k.single.geo();g.setAttribute('aB',new T.BufferAttribute(new Float32Array(this.b),3));const m=G.skinMat(NB);const me=new T.Mesh(g,m.m);me.customDepthMaterial=m.d;me.castShadow=me.receiveShadow=true;me.frustumCulled=false;me.userData=m.own;return me}}
G.Skin=Skin;
// ---- pose helpers
const v=()=>V3();const tA=v(),tB=v(),tC=v(),tD=v(),X=v(),Y=v(),Z=v(),m4=new T.Matrix4();
const basis=(q,dir,front)=>{Y.copy(dir).negate();Z.copy(front).addScaledVector(Y,-front.dot(Y));if(Z.lengthSq()<1e-6)Z.set(.01,.02,1);Z.normalize();X.crossVectors(Y,Z);m4.makeBasis(X,Y,Z);q.setFromRotationMatrix(m4)};
const eul=(q,p,y,r)=>q.setFromEuler(E.set(p,y,r,'YXZ'));
const ZERO=[0,0,0];
G.POSE0={h:ZERO,hr:ZERO,c:ZERO,hd:ZERO,w:[-.2,-.34,.2],d:[.25,.9,.32],ro:0,lh:0,fw:0};
const lerpA=(a,b,t,o)=>{for(let i=0;i<a.length;i++)o[i]=a[i]+(b[i]-a[i])*t;return o};
// what can touch the floor in a roll: hips, chest, head, shoulders, knees, ankles
const GR=[0,1,2,3,6,10,13,11,14],GRr=[.15,.19,.1,.1,.1,.07,.07,.05,.05];
class Rig{
  constructor(mesh,dim,scale=1){this.mesh=mesh;this.own=mesh.userData;this.d=Object.assign({},DIM,dim);this.s=scale;this.pos=Array.from({length:NB},v);this.q=Array.from({length:NB},Q);const d=this.d;
    const hy=d.hip,cy=hy+d.wst;this.bind=[[0,hy,0],[0,cy,0],[0,cy+d.nk-.06,0],[d.shw,cy+d.sh-.18,0],[d.shw,cy+d.sh-.18-d.ul,0],[d.shw,cy+d.sh-.18-d.ul-d.fl,0],[-d.shw,cy+d.sh-.18,0],[-d.shw,cy+d.sh-.18-d.ul,0],[-d.shw,cy+d.sh-.18-d.ul-d.fl,0],[d.hw,hy-.03,0],[d.hw,hy-.03-d.tl,0],[d.hw,d.ank,0],[-d.hw,hy-.03,0],[-d.hw,hy-.03-d.tl,0],[-d.hw,d.ank,0],[0,0,0],[0,cy+.2,0],[0,cy+.2,0]];
    if(d.quad){const z0=-d.len/2,z1=d.len/2;this.bind=[[0,hy,z0],[0,hy,z1],[0,hy+d.nk,z1+.18],[d.shw,hy-.02,z1],[d.shw,hy-.02-d.ul,z1],[d.shw,d.ank,z1],[-d.shw,hy-.02,z1],[-d.shw,hy-.02-d.ul,z1],[-d.shw,d.ank,z1],[d.hw,hy-.02,z0],[d.hw,hy-.02-d.tl,z0],[d.hw,d.ank,z0],[-d.hw,hy-.02,z0],[-d.hw,hy-.02-d.tl,z0],[-d.hw,d.ank,z0],[0,0,0],[0,hy+d.nk,z1+.3],[0,hy,z0-.2]]}
    this.sc=Array.from({length:NB},()=>[1,1,1]);this.feet=[{x:0,y:0,z:0,t:1,sx:0,sy:0,sz:0,ex:0,ey:0,ez:0,on:0},{x:0,y:0,z:0,t:1,sx:0,sy:0,sz:0,ex:0,ey:0,ez:0,on:0}];this.ph=0;this.cur=JSON.parse(JSON.stringify(G.POSE0));this.tipW=v();this.midW=v();this.reach=2;this.step=null;this.gait=0;this.breath=Math.random()*9}
  // blend current pose toward P with rate k (large = snap)
  setPose(P,dt,k=18){const a=1-Math.exp(-k*dt),c=this.cur;/* a finished spin is the same as none: do not unwind it */if(Math.abs(c.hr[1])>PI&&Math.abs(P.hr?P.hr[1]:0)<1.7)c.hr=[c.hr[0],c.hr[1]-TAU*Math.round(c.hr[1]/TAU),c.hr[2]];for(const n of['h','hr','c','hd','w'])lerpA(c[n],P[n]||G.POSE0[n],a,c[n]);const d=P.d||G.POSE0.d;tA.set(...c.d).normalize();tB.set(...d).normalize();if(tA.dot(tB)<-.9){tA.x+=.3;tA.z+=.2}tA.lerp(tB,a).normalize();c.d[0]=tA.x;c.d[1]=tA.y;c.d[2]=tA.z;c.ro=lerp(c.ro,P.ro||0,a);c.sz=lerp(c.sz||0,P.sz||0,a);c.kk=lerp(c.kk||0,P.kk||0,a);const lh=P.lh||0;c.lhw=lerp(c.lhw||0,lh?1:0,a);if(lh){c.lh=c.lh||[...lh];lerpA(c.lh,lh,a,c.lh)}c.fw=lerp(c.fw,P.fw||0,a)}
  // wx,wy,wz: world root; yaw; vel: local forward/side speed
  solve(wx,wy,wz,yaw,vf,vs,dt,o={}){const d=this.d,c=this.cur,s=this.s,pos=this.pos,q=this.q;const sp=hyp(vf,vs);this.breath+=dt;const br=Math.sin(this.breath*1.7);
    const run=clamp(sp/(4.2*s));this.gait=damp(this.gait,sp>.35*s&&!o.air?1:0,14,dt);
    const Tt=d.quad?.42:lerp(.95,.62,run)*Math.sqrt(s),duty=lerp(.62,.42,run);this.ph=(this.ph+dt/Tt)%1;const G0=this.gait;
    const bob=(-Math.cos(this.ph*TAU*2)*.028-.02)*run*G0+br*.006*(1-G0);const lean=Math.min(run,1)*G0*(o.lean??.16);
    const hp=pos[0].set(c.h[0]+Math.sin(this.ph*TAU)*.018*G0,d.hip+c.h[1]+bob-.03,c.h[2]);
    eul(q[0],c.hr[0]+lean*.6*Math.sign(vf||1),c.hr[1]+Math.sin(this.ph*TAU)*.13*G0*run,c.hr[2]+Math.cos(this.ph*TAU)*.03*G0);
    // somebody in a saddle: hips where the horse puts them, and the turn of the body all above the belt
    const RD=this.ride,tw=RD?RD.tw:0;if(RD){hp.copy(RD.sad);hp.x+=c.h[0]*.3;hp.y+=.10+c.h[1]*.22+(RD.up||0);hp.z+=c.h[2]*.2;eul(q[0],RD.pit*.6+c.hr[0]*.4,tw*.16+c.hr[1]*.2,c.hr[2]*.3+(RD.rol||0)*.6)}
    if(d.quad){hp.z-=d.len/2;hp.y+=Math.sin(this.ph*TAU)*.05*G0*run;{const J=this.J||ZERO;eul(q[1],c.c[0]+J[0]-Math.sin(this.ph*TAU)*.09*G0*run,c.c[1]+J[1],c.c[2]+J[2])}pos[1].set(0,Math.sin(this.ph*TAU+1.1)*.05*G0*run,d.len).applyQuaternion(q[0]).add(hp);eul(q[2],c.hd[0]+c.c[0]*.5,c.hd[1]+c.c[1],c.hd[2]);pos[2].set(0,d.nk,.18).applyQuaternion(q[1]).add(pos[1])}
    else{const J=this.J||ZERO;eul(q[1],J[0]+c.c[0]+lean*.7+Math.cos(this.ph*TAU*2)*.045*G0*run,J[1]+c.c[1]+tw*.84+(RD?c.hr[1]*.8:0)-Math.sin(this.ph*TAU)*.36*G0*run,J[2]+c.c[2]+Math.sin(this.ph*TAU)*.05*G0*run);q[1].premultiply(tQ.copy(q[0]).slerp(ID,.45));/* the weight of a blow: the trunk goes towards what it hits, whichever way the shoulders are turned */const W=this.wl;if(!RD&&W!=null&&(W||this.wd)){hp.y-=this.wd;hp.z+=this.wf;q[0].premultiply(eul(tQ,W*.42,0,0));q[1].premultiply(eul(tQ,W,0,0))}pos[1].set(0,d.wst,0).applyQuaternion(q[0]).add(hp);
      eul(q[2],c.hd[0]-c.c[0]*.5-J[0]*.9,c.hd[1]+tw*.5-J[1]*.8,c.hd[2]-J[2]*.9);q[2].premultiply(tQ.copy(q[1]).slerp(ID,.55));pos[2].set(0,d.nk-.06,.0).applyQuaternion(q[1]).add(pos[1])}
    // weapon
    const cy=Math.cos(c.c[1]+c.hr[1]+tw),sy=Math.sin(c.c[1]+c.hr[1]+tw);const wp=pos[15];if(!d.quad){const WL=RD?0:this.wl||0,wy1=(Math.cos(WL)-1)*(d.sh-.18),wz1=Math.sin(WL)*(d.sh-.18);tA.set(c.w[0],c.w[1]+d.sh-.18+.0,c.w[2]);wp.set(tA.x*cy+tA.z*sy,tA.y+br*.008*(1-G0)+Math.sin(this.ph*TAU*2+.6)*lerp(.02,.05,run)*G0,-tA.x*sy+tA.z*cy).add(pos[1]);wp.y+=wy1;wp.z+=wz1;const dx=c.d[0]*cy+c.d[2]*sy,dz=-c.d[0]*sy+c.d[2]*cy;tB.set(dx+Math.sin(this.ph*TAU+.5)*.1*G0*run,c.d[1]+Math.sin(this.ph*TAU*2+1.2)*.11*G0*run,dz).normalize();
      const shp=tC.set(-d.shw,d.sh-.18,0).applyQuaternion(q[1]).add(pos[1]);tA.copy(wp).sub(shp);const R=(d.ul+d.fl)*.985;if(tA.length()>R)wp.copy(shp).addScaledVector(tA.normalize(),R);
      // no blade goes into the floor: the point slides along it instead
      if(this.wi&&this.wi.tip&&o.tum==null&&!o.lie&&!o.dry){const tl=this.wi.tip,lim=.06-(o.up||0)/s;if(wp.y+tB.y*tl<lim){const ny=clamp((lim-wp.y)/tl,-1,1),k=Math.sqrt(1-ny*ny)/(Math.hypot(tB.x,tB.z)||1e-4);tB.set(tB.x*k,ny,tB.z*k)}}
      Y.copy(tB);Z.set(Math.sin(c.ro)*cy,0,Math.cos(c.ro)).addScaledVector(Y,-(Math.sin(c.ro)*cy*Y.x+Math.cos(c.ro)*Y.z));if(Z.lengthSq()<.02)Z.set(0,1,0).addScaledVector(Y,-Y.y);Z.normalize();X.crossVectors(Y,Z);m4.makeBasis(X,Y,Z);q[15].setFromRotationMatrix(m4);
      this.arm(6,-1,wp);
      const gr=tD.set(0,this.grip2??-.42,0).applyQuaternion(q[15]).add(wp);if(RD&&!RD.both)gr.copy(RD.rein);else if(c.lhw>.01&&c.lh){tA.set(c.lh[0]*cy+c.lh[2]*sy,c.lh[1]+d.sh-.18,-c.lh[0]*sy+c.lh[2]*cy).add(pos[1]);tA.y+=wy1;tA.z+=wz1;if(this.noGrip)gr.copy(tA);else gr.lerp(tA,c.lhw)}else if(this.shArm){gr.set(d.shw+.07,d.sh-.5,.25).applyQuaternion(q[1]).add(pos[1])}else if(this.noGrip){const sw=Math.sin(this.ph*TAU)*.28*G0*run;gr.set(d.shw+.1,d.sh-.18-(d.ul+d.fl)*.86,.1+sw).applyQuaternion(q[1]).add(pos[1])}
      this.arm(3,1,gr)}
    // feet
    const cY=Math.cos(yaw),sY=Math.sin(yaw);
    for(let i=0;i<2;i++){const f=this.feet[i],sd=i?-1:1;const st=.14+c.fw*.16,fz=(i?1:-1)*(.08+c.fw*.24)+(c.sz||0);const hx=sd*(d.hw+.03+c.fw*.1);
      if(RD){tA.set(sd*.345,-.63,.20).applyQuaternion(tQ.copy(q[0]).slerp(ID,.35)).add(hp);f.lx=tA.x;f.ly=tA.y;f.lz=tA.z;f.pitch=-.15+RD.pit*.5;f.on=0;f.t=1;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.tuck>0){const k=o.tuck,hy=d.hip+c.h[1];f.lx=sd*(d.hw+.03);f.ly=lerp(d.ank+(i?0:.05),hy-.34,k);f.lz=lerp(i?.34:-.3,i?.34:.26,k);f.pitch=.5*k;f.on=0;f.t=1;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.hop!=null){ // push off, both feet clear of the floor, then the front foot brakes
        const u=o.hop,S=o.sd||[0,1],a=smooth(0,.14,u),fl=Math.sin(clamp((u-.13)/.5)*PI),ld=smooth(.5,.72,u),rs=smooth(.78,1,u);const lead=S[0]*sd>.35?1:S[0]*sd<-.35?0:i;const fr=lead?lerp(lerp(.12,.5,a),.34,ld)*(1-rs*.5):lerp(lerp(-.1,-.62,a),-.26,ld)*(1-rs*.4);
        f.lx=sd*(d.hw+.04)+S[0]*fr*.85;f.lz=S[1]*fr+(1-Math.abs(S[1]))*(i?.1:-.1);f.ly=d.ank+fl*(lead?.17:.3)+(lead?0:.05*a*(1-ld));f.pitch=(lead?-.35*fl:.95*fl+.4*a*(1-ld))*(S[1]<-.2?-.6:1);f.on=0;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.slide!=null){const k=o.slide,S=o.sd||[0,1],fr=i?lerp(.3,.5,k):lerp(-.36,-.72,k);f.lx=sd*(d.hw+.04)+S[0]*fr*.8;f.lz=S[1]*fr+(1-Math.abs(S[1]))*(i?.12:-.12);f.ly=d.ank+(i?0:.1*k);f.pitch=i?0:.7*k*S[1];f.on=0;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.hang!=null){f.lx=sd*(d.hw+.03);f.ly=d.ank+(i?.03:.09);f.lz=(i?.02:-.1)-o.hang*(i?.9:1.1);f.on=0;f.pitch=.85;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else if(o.air){const k=o.air;f.lx=sd*(d.hw+.02);f.ly=d.ank+.26+(i?.22:0)+k*.0+c.h[1];f.lz=(i?.2:-.28)+(o.kick||0)*Math.sin(G.time*15+i*2.4)*.2;f.on=0;f.pitch=.5}
      else if(G0>.5){const ph=(this.ph+(i?.5:0))%1,S=sp/s*Tt*duty;const ux=sp>.01?vs/sp:0,uz=sp>.01?vf/sp:1;let k,ly=0,pt=0;if(ph<duty){k=.5-ph/duty}else{const u=(ph-duty)/(1-duty);k=-.5+u*u*(3-2*u);ly=Math.sin(u*PI)*lerp(.09,.24,run);pt=Math.sin(u*PI)*.9*run-.35*smooth(.7,1,u)*run}
        f.lx=hx+ux*S*k*1;f.lz=uz*S*k+.02;f.ly=d.ank+ly;f.pitch=pt;f.on=0;f.wx=wx+(f.lx*cY+f.lz*sY)*s;f.wz=wz+(-f.lx*sY+f.lz*cY)*s}
      else{const tx=wx+(hx*cY+fz*sY)*s,tz=wz+(-hx*sY+fz*cY)*s;if(!f.on){f.on=1;f.x=f.wx??tx;f.z=f.wz??tz;f.t=1;if(hyp(f.x-tx,f.z-tz)>1.2*s){f.x=tx;f.z=tz}}const dd=hyp(tx-f.x,tz-f.z),ot=this.feet[1-i];if(f.t>=1&&dd>.17*s&&(ot.t>=.6||dd>.7*s)){f.t=0;f.sx=f.x;f.sz=f.z;if(this.step&&dd>.3*s)this.step(1)}if(f.t<1){f.t=Math.min(1,f.t+dt/(.17*Math.sqrt(s)));const u=f.t*f.t*(3-2*f.t);f.x=lerp(f.sx,tx,u);f.z=lerp(f.sz,tz,u)}
        const rx=(f.x-wx)/s,rz=(f.z-wz)/s;f.lx=rx*cY-rz*sY;f.lz=rx*sY+rz*cY;f.ly=d.ank+Math.sin(clamp(f.t)*PI)*.1;f.pitch=0;f.wx=f.x;f.wz=f.z;/* a boot put to something */if(i&&c.kk>.01){f.lz+=c.kk*.52;f.ly+=c.kk*.72;f.pitch=-c.kk*1.2}}
      if(this.step&&G0>.5&&!o.air){const ph=(this.ph+(i?.5:0))%1;const dn=ph<duty;if(dn&&!f.dn)this.step(run);f.dn=dn}
      const b=i?12:9;const hj=pos[b].set(sd*d.hw,d.quad?-.02:-.03,0).applyQuaternion(q[0]).add(hp);if(d.quad){tA.set(sd*d.hw,f.ly,f.lz-d.len/2)}else tA.set(f.lx,f.ly,f.lz);
      tB.set(sd*(RD?.95:.12),RD?.25:0,d.quad?-1:1);this.two(b,hj,tA,d.tl,d.sl,tB,1);eul(q[b+2],f.pitch,sd*.1,0);
      if(d.quad){const fb=i?6:3;const sj=pos[fb].set(sd*d.shw,-.02,0).applyQuaternion(q[1]).add(pos[1]);let lz,ly;if(o.air){lz=.35+(o.kick||0)*Math.sin(G.time*15+i*2.4+1.4)*.22;ly=d.ank+.25+c.h[1]}else if(G0>.5){const ph=(this.ph+.55+(i?.12:0))%1,S=sp/s*Tt*duty;if(ph<duty){lz=S*(.5-ph/duty);ly=d.ank}else{const u=(ph-duty)/(1-duty);lz=S*(-.5+u);ly=d.ank+Math.sin(u*PI)*.2}}else{lz=0;ly=d.ank}tA.set(sd*d.shw,ly,d.len/2+lz+(c.w[2]||0)*(i?1:.6));tB.set(0,0,1);this.two(fb,sj,tA,d.ul,d.fl,tB,1);eul(q[fb+2],0,0,0)}}
    if(d.quad){pos[16].copy(pos[2]).add(tA.set(0,0,.12).applyQuaternion(q[2]));q[16].copy(q[2]).multiply(eul(tQ,c.w[1]+.34,0,0));pos[17].set(0,0,-.2).applyQuaternion(q[0]).add(hp);eul(q[17],.3+Math.sin(this.breath*3)*.1,Math.sin(this.breath*4)*.3,0);if(this.extra)this.extra(this,dt)}
    else{pos[16].set(0,.2,0).applyQuaternion(q[1]).add(pos[1]);q[16].copy(q[1]);pos[17].copy(pos[16]);q[17].copy(q[1]);if(this.extra)this.extra(this,dt)}
    if(o.tum!=null){this.tumble(o.tum,o.tz||0,0);let lo=9;for(let i=0;i<GR.length;i++){const y=pos[GR[i]].y-GRr[i];if(y<lo)lo=y}const k=o.gr??1;for(let i=0;i<NB;i++)pos[i].y-=lo*k}else if(o.roll){const k=Math.abs(o.roll);this.tumble(1.42*o.roll,0,(pos[0].y-.25)*k,1)}else if(o.lie>0)this.tumble(-1.46*o.lie,.08,(pos[0].y-.17)*o.lie);else if(o.lie<0)this.tumble(-1.44*o.lie,-.06,-(pos[0].y-.19)*o.lie);
    this.wx=wx;this.wy=wy;this.wz=wz;this.yaw=yaw;this.upload()}
  // turn the whole body about its hips: a roll, or a fall onto the back
  tumble(a,tz,drop,side){const R=tumQ.setFromAxisAngle(side?tumA.set(0,0,1):tumA.set(1,tz*.5,tz).normalize(),a),C=tumC.copy(this.pos[0]);C.y+=drop?0:.08;C.z+=drop?0:.1;for(let i=0;i<NB;i++){const p=this.pos[i];p.sub(C).applyQuaternion(R).add(C);p.y-=drop;this.q[i].premultiply(R)}}
  arm(b,sd,t){const d=this.d,sj=this.pos[b].set(sd*d.shw,d.sh-.18,0).applyQuaternion(this.q[1]).add(this.pos[1]);tB.set(sd*.75,-.55,-.7).applyQuaternion(this.q[1]);tA.copy(t);this.two(b,sj,tA,d.ul,d.fl,tB,-1);this.q[b+2].copy(this.q[b+1])}
  two(b,A,Tg,l1,l2,pole,sg){const D=tC.copy(Tg).sub(A);let L=D.length();const mx=(l1+l2)*.997;if(L>mx){D.multiplyScalar(mx/L);L=mx}if(L<.05){D.set(0,-.05,0);L=.05}const u=X2.copy(D).divideScalar(L);const a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a));const p=Y2.copy(pole).addScaledVector(u,-pole.dot(u)).normalize();
    const kx=this.pos[b+1].copy(A).addScaledVector(u,a).addScaledVector(p,h);const e=this.pos[b+2].copy(A).add(D);const fr=Z2.copy(p).multiplyScalar(sg);basis(this.q[b],tE.copy(kx).sub(A).normalize(),fr);basis(this.q[b+1],tE.copy(e).sub(kx).normalize(),fr)}
  upload(){const u=this.own.uB.value,s=this.s,cy=Math.cos(this.yaw),sy=Math.sin(this.yaw);for(let i=0,n=this.pos.length;i<n;i++){const q=this.q[i],p=this.pos[i],b=this.bind[i],S=this.sc[i];const x=q.x,y=q.y,z=q.z,w=q.w;
      let a00=(1-2*(y*y+z*z))*S[0],a01=2*(x*y-z*w)*S[1],a02=2*(x*z+y*w)*S[2],a10=2*(x*y+z*w)*S[0],a11=(1-2*(x*x+z*z))*S[1],a12=2*(y*z-x*w)*S[2],a20=2*(x*z-y*w)*S[0],a21=2*(y*z+x*w)*S[1],a22=(1-2*(x*x+y*y))*S[2];
      const t0=p.x-(a00*b[0]+a01*b[1]+a02*b[2]),t1=p.y-(a10*b[0]+a11*b[1]+a12*b[2]),t2=p.z-(a20*b[0]+a21*b[1]+a22*b[2]);
      u[i*3].set((a00*cy+a20*sy)*s,(a01*cy+a21*sy)*s,(a02*cy+a22*sy)*s,(t0*cy+t2*sy)*s+this.wx);u[i*3+1].set(a10*s,a11*s,a12*s,t1*s+this.wy);u[i*3+2].set((-a00*sy+a20*cy)*s,(-a01*sy+a21*cy)*s,(-a02*sy+a22*cy)*s,(-t0*sy+t2*cy)*s+this.wz)}}
  // local point on bone (relative to the bone pivot) to world
  world(b,x,y,z,out){out.set(x,y,z).applyQuaternion(this.q[b]).add(this.pos[b]).multiplyScalar(this.s);const cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),X0=out.x,Z0=out.z;out.x=X0*cy+Z0*sy+this.wx;out.y+=this.wy;out.z=-X0*sy+Z0*cy+this.wz;return out}
}
const tumQ=Q(),tumA=v(),tumC=v(),tQ=Q(),ID=Q(),X2=v(),Y2=v(),Z2=v(),tE=v();
G.Rig=Rig;
// ---- verlet cape
const HD=v();
class Cape{constructor(rig,{w=.62,h=1.15,c=RED,c2,cols=7,rows=9,flare=1.7,b=1,top=[0,.34,-.13],arc=.55,rag=.35,mat=7,sway=1,back=1,edge=.72,hang=1,ax=0}={}){this.ax=ax;this.r=rig;this.C=cols;this.R=rows;this.w=w;this.h=h;this.fl=flare;this.b=b;this.top=top;this.arc=arc;this.sw=sway;this.bk=back;this.hg=hang;const n=cols*rows;this.p=new Float32Array(n*3);this.o=new Float32Array(n*3);this.init=false;const g=this.g=new T.BufferGeometry();this.pa=new T.BufferAttribute(this.p,3);this.pa.setUsage(T.DynamicDrawUsage);g.setAttribute('position',this.pa);this.na=new T.BufferAttribute(new Float32Array(n*4),4);g.setAttribute('aN',this.na);
    const col=new Uint8Array(n*4),l=new Uint8Array(n*4),A=hex(c),B2=hex(c2??c);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=(j*cols+i)*4,t=j/(rows-1);const e=(j===rows-1||i===0||i===cols-1)?edge:1;for(let q=0;q<3;q++)col[k+q]=lerp(A[q],B2[q],t)*255*e;col[k+3]=mat*16+4}const tt=new Float32Array(n*3);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)tt.set([i/(cols-1)*Math.max(.25,w*1.6)+top[0]*3+7*w,j/(rows-1),rag],(j*cols+i)*3);g.setAttribute('aT',new T.BufferAttribute(tt,3));g.setAttribute('aC',new T.BufferAttribute(col,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));const ix=[];for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const a=j*cols+i;ix.push(a,a+cols,a+1,a+1,a+cols,a+cols+1)}g.setIndex(ix);
    this.mesh=new T.Mesh(g,G.capeMat||(G.capeMat=G.clothMat()));this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;this.t=Math.random()*9;this.V=v()}
  step(dt){const{C,R,p,o,r}=this,s=r.s;const V=this.V;this.t+=dt;const pin=i=>{const u=i/(C-1)-.5;if(this.ax)r.world(this.b,this.top[0],this.top[1]-u*this.w,this.top[2],V);else r.world(this.b,this.top[0]+u*this.w,this.top[1]-Math.abs(u)*.07,this.top[2]+Math.abs(u)*Math.abs(u)*this.arc,V)};
    if(!this.init||hyp(p[0]-r.wx,p[2]-r.wz)>6*s){this.init=true;this.bx=r.wx;this.bz=r.wz;this.vx=this.vz=0;for(let j=0;j<R;j++)for(let i=0;i<C;i++){pin(i);const k=(j*C+i)*3,q=j/(R-1)*.16*s;p[k]=o[k]=V.x-Math.sin(r.yaw)*q;p[k+1]=o[k+1]=V.y-j/(R-1)*this.h*s;p[k+2]=o[k+2]=V.z-Math.cos(r.yaw)*q}}
    const n=Math.min(3,Math.max(1,Math.round(dt/.012))),h=dt/n,dr=Math.pow(.965,h*60),wv=this.hg<1?1.6:1,wx=Math.sin(this.t*1.3)*1.2*wv,wz=Math.cos(this.t*.9)*1.1*wv;const vL=this.h*s/(R-1);const bvx=clamp((r.wx-(this.bx??r.wx))/Math.max(dt,.004),-14,14),bvz=clamp((r.wz-(this.bz??r.wz))/Math.max(dt,.004),-14,14);this.bx=r.wx;this.bz=r.wz;const kv=1-Math.exp(-dt*9);if(hyp(bvx,bvz)<hyp(this.vx||0,this.vz||0)*.6)for(let q=C*3;q<o.length;q++)o[q]=lerp(o[q],p[q],.3);this.vx=(this.vx||0)+(bvx-(this.vx||0))*kv;this.vz=(this.vz||0)+(bvz-(this.vz||0))*kv;const bsp=Math.min(1,hyp(this.vx,this.vz)/5),ax=-this.vx*1.5,az=-this.vz*1.5,fl=1+bsp*3.4;
    for(let it=0;it<n;it++){for(let j=1;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3;const x=p[k],y=p[k+1],z=p[k+2];const w=Math.sin(this.t*4+i*.8+j*.6)*1.4;p[k]+=(x-o[k])*dr+(wx+w*.5*fl+ax)*h*h;p[k+1]+=(y-o[k+1])*dr-(13*this.hg-bsp*(this.hg<1?5.2:2.5)+(y>p[i*3+1]?24:0))*h*h+w*bsp*1.6*h*h;p[k+2]+=(z-o[k+2])*dr+(wz+w*fl+az)*h*h;o[k]=x;o[k+1]=y;o[k+2]=z}
      for(let i=0;i<C;i++){pin(i);const k=i*3;p[k]=V.x;p[k+1]=V.y;p[k+2]=V.z}
      if(this.hat)r.world(2,0,.12,0,HD);r.world(0,0,0,0,V);const bx=V.x,bz=V.z,rad=.23*s,cx=Math.cos(r.yaw),sx=Math.sin(r.yaw);
      for(let q=0;q<3;q++){for(let j=1;j<R;j++)for(let i=0;i<C;i++){this.con((j*C+i)*3,((j-1)*C+i)*3,vL,j===1);if(i)this.con((j*C+i)*3,(j*C+i-1)*3,this.w*s/(C-1)*lerp(1,this.fl,j/(R-1)),false)}
        for(let j=1;j<R;j++)for(let i=0;i<C;i++){const k=(j*C+i)*3;let dx=p[k]-bx,dz=p[k+2]-bz;if(j<4&&this.hat){const hx=p[k]-HD.x,hz=p[k+2]-HD.z,hy=p[k+1]-HD.y,hl=hyp(hx,hz);if(hy>-.12*s&&hl<this.hat*s){p[k+1]=HD.y-.12*s;o[k+1]=p[k+1]}}const fd=dx*sx+dz*cx;const lim=-(.13+(.13+.2*bsp)*Math.min(1,j/R*1.5))*s;if(fd>lim&&this.bk){const a=sx*(fd-lim)*.85,b=cx*(fd-lim)*.85;p[k]-=a;p[k+2]-=b;o[k]-=a*.9;o[k+2]-=b*.9}if(r.ride){const lx=(dx*cx-dz*sx)/s,lz=fd/s,g=r.ride.back(lx,lz);if(g!=null){const Y0=r.wy+g*s;if(p[k+1]<Y0){p[k+1]=Y0;o[k+1]=lerp(o[k+1],Y0,.6)}}}if(p[k+1]<r.wy+.05)p[k+1]=r.wy+.05}}
      // no row may drift further from the one above than the cloth allows, whatever the speed
      for(let j=1;j<R;j++)for(let i=0;i<C;i++){const a=(j*C+i)*3,b=((j-1)*C+i)*3,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=hyp(dx,dy,dz),m=vL*1.12;if(l>m){const q=m/l;p[a]=p[b]+dx*q;p[a+1]=p[b+1]+dy*q;p[a+2]=p[b+2]+dz*q}}}
    const N=this.na.array;for(let j=0;j<R;j++)for(let i=0;i<C;i++){const a=(j*C+Math.min(C-1,i+1))*3,b=(j*C+Math.max(0,i-1))*3,c=(Math.min(R-1,j+1)*C+i)*3,d=(Math.max(0,j-1)*C+i)*3;const ux=p[a]-p[b],uy=p[a+1]-p[b+1],uz=p[a+2]-p[b+2],vx=p[c]-p[d],vy=p[c+1]-p[d+1],vz=p[c+2]-p[d+2];let nx=vy*uz-vz*uy,ny=vz*ux-vx*uz,nz=vx*uy-vy*ux;const l=hyp(nx,ny,nz)||1,k=(j*C+i)*4;N[k]=nx/l;N[k+1]=ny/l;N[k+2]=nz/l;N[k+3]=.85}
    this.pa.needsUpdate=this.na.needsUpdate=true}
  con(a,b,L,pin){const p=this.p,dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],l=hyp(dx,dy,dz)||1e-5,k=(l-L)/l;if(pin){p[a]-=dx*k;p[a+1]-=dy*k;p[a+2]-=dz*k}else{const h=k*.5;p[a]-=dx*h;p[a+1]-=dy*h;p[a+2]-=dz*h;p[b]+=dx*h;p[b+1]+=dy*h;p[b+2]+=dz*h}}
}
const RED=0xb3271f;G.Cape=Cape;
// ---- weapon trail ribbon
const TN=96,TS=9;class Trail{constructor(){const g=this.g=new T.BufferGeometry();this.p=new Float32Array(TN*6);this.a=new Float32Array(TN*4);for(let i=0;i<TN;i++){this.a[i*4]=i/(TN-1);this.a[i*4+2]=i/(TN-1);this.a[i*4+3]=1}g.setAttribute('position',this.pa=new T.BufferAttribute(this.p,3));g.setAttribute('uv',new T.BufferAttribute(this.a,2));const ix=[];for(let i=0;i<TN-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(ix);
    this.m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor/* no contour round the stroke */,uniforms:{c:{value:V3(1,1,1)},k:{value:0},s:{value:0},uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',// a stroke of the brush: loaded at the head, running dry in streaks towards the tail
fragmentShader:'varying vec2 v;uniform vec3 c;uniform float k,s;uniform sampler2D uN;void main(){float x=v.x,y=v.y;float b=texture2D(uN,vec2(x*.09+s,y*.62+s*3.)).r*.62+texture2D(uN,vec2(x*.21-s,y*1.9)).r*.38;float dry=mix(.30,.98,pow(x,.5))+(1.-k*1.6)*.5;float w=smoothstep(.22,.62,y)*smoothstep(1.,.97-.05*b,y);float a=smoothstep(dry-.05,dry+.07,b+.24*smoothstep(.6,.92,y)+.12*(1.-x)*(1.-x))*w*smoothstep(1.,.72,x);float ed=smoothstep(.80,.96,y)*(1.-x);if(a<.004)discard;float h=smoothstep(.16,.0,x);vec3 q=c*(.16+.42*b+.9*ed*ed+1.6*h*ed);gl_FragColor=vec4(q*a,a*(.80-.3*ed));}'}));this.m.frustumCulled=false;this.m.visible=false;this.on=false;this.k=0}
  add(a,b,cx,cz){const p=this.p,l=this.l||(this.l=new Float32Array(6));if(!this.on){this.m.material.uniforms.s.value=Math.random();for(let i=0;i<TN;i++)p.set([a.x,a.y,a.z,b.x,b.y,b.z],i*6);this.on=true}
    else{ // walk the arc between the last two poses in polar steps, so a fast swing stays round
      p.copyWithin(TS*6,0,(TN-TS)*6);for(let q=0;q<2;q++){const o=q*3,v=q?b:a,x0=l[o]-this.cx,z0=l[o+2]-this.cz,x1=v.x-cx,z1=v.z-cz,r0=hyp(x0,z0),r1=hyp(x1,z1),a0=Math.atan2(x0,z0),da=angDiff(a0,Math.atan2(x1,z1));for(let i=0;i<TS;i++){const u=1-i/TS,r=lerp(r0,r1,u),A=a0+da*u,k=i*6+o;p[k]=lerp(this.cx,cx,u)+Math.sin(A)*r;p[k+1]=lerp(l[o+1],v.y,u);p[k+2]=lerp(this.cz,cz,u)+Math.cos(A)*r}}}
    l[0]=a.x;l[1]=a.y;l[2]=a.z;l[3]=b.x;l[4]=b.y;l[5]=b.z;this.cx=cx;this.cz=cz;this.k=1;this.pa.needsUpdate=true}
  tick(dt,act,a,b,cx,cz){if(act)this.add(a,b,cx,cz);else if(this.on){this.k-=dt*5;const p=this.p;p.copyWithin(30,0,(TN-5)*6);for(let i=1;i<5;i++)p.copyWithin(i*6,0,6);this.pa.needsUpdate=true;if(this.k<=0)this.on=false}this.m.visible=this.on;this.m.material.uniforms.k.value=Math.max(0,this.k)*.62}}
G.Trail=Trail;
}
