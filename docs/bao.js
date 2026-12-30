// 抱钟人, how he fights: he never leaves his seat. every blow is a hand, a sleeve, a bell or a head coming down on you
'use strict';
{
const T=THREE,SEAT=G.TITAN.SEAT,X0=SEAT[0],Y0=SEAT[1],Z0=SEAT[2],R=Math.random,A0=V3(),A1=V3(),BR=[2.1,1.5,.6],EM=[2.6,1.05,.32],HOT=[2.6,.42,.16],ICE=[.5,1.2,2.4];
const DN=V3(0,-1,0),CX=0,CZ=-131,RAD=12.6;
// ---------- marks on the floor that are not circles, walls of sound, and bells that fall
let fans=null,walls=null,bells=null;
const mk=()=>{if(fans)return;const sc=G.scene;fans=[];walls=[];bells=[];
  const fg=new T.PlaneGeometry(2,2).rotateX(-PI/2);
  for(let i=0;i<3;i++){const m=new T.Mesh(fg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{c:{value:V3()},a:{value:new T.Vector4()},f:{value:0},k:{value:0},md:{value:0},uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;void main(){vec4 p=modelMatrix*vec4(position,1.);v=(p.xyz-vec3(modelMatrix[3])).xz;gl_Position=projectionMatrix*viewMatrix*p;}',
    // md 0: a slice of a ring, a=(r0,r1,from,to), filled in the direction of travel. md 1: one side of the floor, a=(side,radius,0,0)
    fragmentShader:'varying vec2 v;uniform vec3 c;uniform vec4 a;uniform float f,k,md,uT;uniform sampler2D uN;void main(){float r=length(v),q,e,u;if(md<.5){float t=atan(v.x,v.y);u=(t-a.z)/(a.w-a.z);float d=min(min(r-a.x,a.y-r),min(u,1.-u)*abs(a.w-a.z)*r);if(d<0.)discard;q=d;}else{float d=min(a.y-r,v.x*a.x-.12);if(d<0.)discard;q=d;u=1.-clamp(v.x*a.x/a.y,0.,1.);}e=smoothstep(.16,.06,abs(q-.11));float n=texture2D(uN,v*.06+uT*.02).r;float g=step(u,f)*(.09+.12*smoothstep(f-.3,f,u))*(.6+.8*n)+.035;float l=smoothstep(.02,.0,abs(u-f))*.5*step(f,.995);float s=e*(md<.5?.75:.42)+g+l;if(md>1.5)s=(.35+1.1*n*n+.6*smoothstep(.62,.8,texture2D(uN,v*.16-uT*.21).r))*smoothstep(0.,1.2,q)*.9;gl_FragColor=vec4(c*s*k,s*k*.35);}'}));m.renderOrder=3;m.visible=false;m.frustumCulled=false;m.scale.set(24,1,24);sc.add(m);fans.push({m,t:0,l:1,on:0})}
  const wg=new T.CylinderGeometry(1,1,1,72,1,true).translate(0,.5,0);
  for(let i=0;i<4;i++){const m=new T.Mesh(wg,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:V3()},k:{value:0},uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;varying float z;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec2 v;varying float z;uniform vec3 c;uniform float k,uT;uniform sampler2D uN;void main(){float n=texture2D(uN,vec2(v.x*9.,v.y*.25-uT*.5)).r;float a=pow(1.-v.y,2.2)*(.55+.9*n)+smoothstep(.09,.0,v.y)*1.2;gl_FragColor=vec4(c*a*k*smoothstep(1.,4.,z),1.);}'}));m.renderOrder=5;m.visible=false;m.frustumCulled=false;sc.add(m);walls.push({m,s:null})}
  const b=new G.Kit();b.single=new G.Buf();b.vox=false;b.lathe(0,0,0,[[.62,0],[.66,.04],[.56,.22],[.47,.6],[.42,1.0],[.33,1.24],[.16,1.36],[.04,1.4]],20,0x6d6a48,6,{cap:false});for(const y of[.2,.72,.98])b.lathe(0,y,0,[[.5-.16*y+.06,0],[.54-.16*y+.07,.03],[.5-.16*y+.05,.07]],20,0x8a6c36,6,{cap:false});b.tube([[-.16,1.34,0],[-.14,1.56,0],[0,1.64,0],[.14,1.56,0],[.16,1.34,0]],.05,6,0x5b4524,6);for(let i=0;i<10;i++){const a=i/10*TAU;b.at(Math.cos(a)*.5,.36,Math.sin(a)*.5,PI/2-a,()=>{b.quad([-.05,0,.02],[.05,0,.02],[.05,.22,.02],[-.05,.22,.02],hex(0xff9430),8)})}
  const g=b.single.geo();for(let i=0;i<9;i++){const m=new T.Mesh(g,G.fadeMat());m.castShadow=true;m.visible=false;sc.add(m);bells.push({m,on:0})}};
const fan=(md,a,life,c)=>{mk();const F=fans.find(f=>!f.on)||fans[0];F.b=md===2;F.on=1;F.t=0;F.l=life;F.c=c;const u=F.m.material.uniforms;u.md.value=md;u.a.value.set(...a);u.c.value.set(...c);u.f.value=0;F.m.position.set(md?CX:X0,Y0+.1,md?CZ:Z0+2);F.m.visible=true;return F};
const wall=(a,s,c)=>{mk();const W=walls.find(w=>!w.s)||walls[0];W.s=s;W.m.material.uniforms.c.value.set(...c);W.m.position.set(s.x,Y0+.02,s.z);W.m.visible=true};
let cone=null,cT=0;const puff=(s,c)=>{if(!cone){cone=new T.Mesh(new T.CylinderGeometry(.09,1,1,40,8,true).translate(0,-.5,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:V3()},k:{value:0},uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;varying float e;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z));e=abs(dot(n,normalize(cameraPosition-p.xyz)));gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 v;varying float e;uniform vec3 c;uniform float k,uT;uniform sampler2D uN;void main(){float n=texture2D(uN,vec2(v.x*3.,v.y*.5+uT*1.3)).r*.65+texture2D(uN,vec2(v.x*7.,v.y*1.1+uT*2.1)).r*.45;float a=smoothstep(.38,.85,n)*smoothstep(0.,.3,v.y)*smoothstep(1.,.93,v.y)*smoothstep(.05,.8,e);gl_FragColor=vec4(c*a*k,1.);}'}));cone.frustumCulled=false;cone.renderOrder=5;G.scene.add(cone)}cone.s=s;cT=.95;cone.visible=true;cone.material.uniforms.c.value.set(...c)};
G.hook('warm',w=>{mk();if(!cone){puff({x:0},[1,1,1]);cT=0;cone.visible=false}w.show(fans[0].m);w.show(walls[0].m);w.show(cone);w.skin('bao',m=>{m.alphaToCoverage=true})},'*');
const dropBell=(a,x,z,T1,D)=>{mk();const b=bells.find(q=>!q.on);if(!b)return;b.on=1;b.t=0;b.T=T1;b.x=x;b.z=z;b.D=D;b.r=R()*6;b.m.visible=true;b.m.material.uniforms.uFade.value=1;G.teleFx(x,Y0,z,1.75,T1)};
G.clearBao=()=>{if(cone){cone.visible=false;cT=0}if(!fans)return;for(const f of fans){f.on=0;f.m.visible=false}for(const w of walls){w.s=null;w.m.visible=false}for(const b of bells){b.on=0;b.m.visible=false}};
const tools=(a,dt)=>{if(!fans)return;
  if(cT>0){cT-=dt;cone.visible=cT>0;a.rig.world(2,0,.9,1.6,A1);cone.position.copy(A1);const tx=CX+cone.s*6.2,tz=CZ+1,dx=tx-A1.x,dy=Y0-.6-A1.y,dz=tz-A1.z,l=hyp(dx,dy,dz);cone.quaternion.setFromUnitVectors(DN,A0.set(dx/l,dy/l,dz/l));cone.scale.set(5.6,l,5.6);cone.material.uniforms.k.value=.62*Math.sin(clamp(cT/.95)*PI)}
  for(const F of fans)if(F.on){F.t+=dt;const u=F.m.material.uniforms;u.f.value=clamp(F.t/F.l);u.k.value=F.b?Math.sin(clamp(F.t/F.l)*PI)**.5*1.05:Math.min(1,F.t*5)*(F.t>F.l?clamp(1-(F.t-F.l)*4):1);if(F.t>F.l+.25){F.on=0;F.m.visible=false}}
  for(const W of walls)if(W.s){const s=W.s,on=G.shocks.includes(s);if(!on){W.s=null;W.m.visible=false;continue}W.m.scale.set(s.r,1.5-.5*s.r/s.R,s.r);W.m.material.uniforms.k.value=.75*smooth(0,1.5,s.r)*smooth(s.R,s.R*.8,s.r)}
  for(const b of bells)if(b.on){b.t+=dt;const u=b.t/b.T;if(b.on===1){const y=17*(1-u*u);b.m.position.set(b.x,Y0+y,b.z);b.m.rotation.set(Math.sin(b.t*5+b.r)*.25*(1-u),b.r,Math.cos(b.t*4+b.r)*.2*(1-u));if(u>=1){b.on=2;b.t=0;b.tx=(R()-.5)*.7;b.tz=(R()-.5)*.7;const p=G.P,d=hyp(p.x-b.x,p.z-b.z);G.crack(b.x,Y0,b.z,1.7,EM);G.burst(b.x,Y0+.3,b.z,16,6,BR,{life:.45,size:.1,kind:3,up:2});G.dust(b.x,Y0,b.z,6,2.4,.7);G.shakeAt(b,.3);G.sfx&&G.sfx.boom({...a,x:b.x,z:b.z},2,1);if(!p.dead&&d<1.75+p.r&&!a.dead)a.strike(p,b.D,24,b.x,b.z,{proj:1,shock:1})}}
    else{const q=Math.min(1,b.t*7);b.m.position.set(b.x,Y0-.12,b.z);b.m.rotation.set(b.tx*q,b.r,b.tz*q);b.m.material.uniforms.uFade.value=clamp(1.6-b.t*.8);if(b.t>2){b.on=0;b.m.visible=false}}}};
// ---------- the body as something that can be hit: whichever piece of him is within reach
G.Titan=class extends G.Actor{
  constructor(k,o){super(k,o);this.part='bell';this.own.uTelC.value.set(2.3,.44,.15);this.camAt={x:X0,z:Z0};this.kind='titan';this.own.uNear.value=1;this.mesh.material.alphaToCoverage=true}
  reset(...q){super.reset(...q);this.y=this.ly=Y0;this.yaw=0;this.dw=0;const r=this.rig;if(r.H){r.nw=null;r.no.set(0,0,0);r.wax=1;r.coil=r.coilT=-3.2;r.fl=r.flT=0;for(const H of r.H){H.w=null;H.p.copy(H.to)}}if(this.ai)this.ai.reset();G.clearBao();return this}
  get poM(){return this.def.po}
  linked(){return this.state==='atk'&&this.ai.q.length>0}
  // where each piece is just now
  spots(){const o=[['bell',X0,Z0+3.5,3.1,this.ai&&this.ai.ring>0?1:.55]],r=this.rig,ai=this.ai;if(!ai)return o;for(let i=0;i<2;i++)if(ai.dn[i]>0){r.world(i?8:5,0,-1.35,0,A0);if(A0.y<Y0+3.6)o.push(['h'+i,A0.x,A0.z,1.45,1])}if(ai.hdn>0){r.world(2,0,1.7,1.0,A0);o.push(['head',A0.x,A0.z,1.75,1.3])}return o}
  pickPart(dt){const p=G.P,L=this.spots();let b=null,bs=1e9;for(const q of L){let s=hyp(q[1]-p.x,q[2]-p.z)-q[3];if(q[0]===this.part)s-=1;if(q[0]==='head')s-=this.state==='broken'?99:2;if(q[0]!=='bell')s-=2.2;if(s<bs){bs=s;b=q}}this.part=b[0];this.pk=b[4];this.x=b[1];this.z=b[2];this.r=b[3];this.lkY=b[0]==='bell'?3.2:b[0]==='head'?1.9:1.1}
  strike(o,d,p,x,z,q={}){const dx=o.x-x,dz=o.z-z,l=hyp(dx,dz)||1;return this.land(o,d,p,dx/l,dz/l,null,{dir:[dx/l,0,dz/l],...q})}
  hurt(d,p,by,dx,dz,o={}){if(this.dead||this.gone||by&&by.isP&&G.run&&G.run.idleBoss(this)&&!G.run.poke(this,by))return 0;const S=this.state,ex=o.exec,k=ex?1:S==='broken'?1.35:o.shock||o.ult?Math.max(.75,this.pk):this.pk,bell=this.part==='bell'&&!ex;d*=k*(1-this.dr);this.hp-=d;if(by&&!bell){const f=1.1/(hyp(dx,dz)||1);G.flakes(by.x+dx*f,by.y+1.5,by.z+dz*f,Math.round(clamp(d*.3,4,20)),-dx*.4,-dz*.4,3,1.7,by.y+.03)}this.lastBy=by||this.lastBy;this.lastT=G.time;this.barT=5;if(!(G.time-this.flT<.22)){this.flash=bell?.12:.36;this.flT=G.time}this.rig.j=Math.min(.12,this.rig.j+p*.0016);
    if(by&&!by.mon){by.res=Math.min(100,by.res+(o.shock?2.2:4.4)*by.b.res*(p>30?1.5:1));by.dealt+=d;if(by.isP)G.run&&G.run.onHit(by,this,d,o)}
    if(this.hp<=0){this.die(by,dx,dz);return 1}
    if(!ex&&S!=='broken'){this.po+=p*(bell&&k<1?.6:1);this.poT=4.5;if(this.po>=this.poM)this.crack()}
    if(bell&&!o.shock&&!o.proj){if(G.sfx)k<1?G.sfx.block(this):G.sfx.hit(this,d,p);if(by)G.spark(by.x+dx*1.1,by.y+1.3,by.z+dz*1.1,0,0,0,.12,1.2,BR,0)}else G.sfx&&G.sfx.hit(this,d,p);return 1}
  wince(){}
  recoil(n){if(this.dead)return;this.po+=n;this.poT=3;if(this.po>=this.poM)this.crack()}
  // a hand turned aside: in the middle of a string the other one is already on its way
  opened(by,k=1,gun){if(this.dead||this.state!=='atk')return;const ai=this.ai,more=ai.q.length>0;G.sfx&&G.sfx.opened(this);this.po+=(more?40:78)*k;this.poT=5;this.rig.j=.14;if(this.po>=this.poM){this.crack();return}ai.bounce(gun&&this.t<this.wt);if(more&&!gun){this.t=Math.max(this.t,this.wt+this.mv.ac);this.cutR=.32;return}ai.q.length=0;this.state='reel';this.t=0;this.rlT=2.1;this.mv=null}
  crack(){this.po=0;this.ex=true;this.state='broken';this.t=0;this.brk=6.6;this.mv=null;this.gunN=0;G.clearBao();G.shocks.length=0;this.ai.fall();G.sfx&&G.sfx.brk(this);G.slow(.25,.6);G.shake(.5)}
  die(by,dx,dz){this.dead=true;this.state='dead';this.t=0;this.hp=0;this.mv=null;G.clearBao();this.ai.end();G.run&&G.run.onDeath(this,by);G.sfx&&G.sfx.brk(this)}
  begin(m){this.mv=this.lm=m;this.state='atk';this.t=0;this.did=0;this.tele=0;this.vol=0;this.sp=1;this.cutR=0;this.wt=m.wu*this.ai.pace;this.atkN=(this.atkN||0)+1;this.aim=this.yaw=0;this.hit=new Set();this.tg=G.P;this.tint(m);G.sfx&&G.sfx.wind(this,m)}
  tick(dt){this.t+=dt;this.hs=0;this.hurtT-=dt;this.barT-=dt;this.poT=(this.poT||0)-dt;if(this.poT<0)this.po=Math.max(0,this.po-16*dt);const ai=this.ai,S=this.state,m=this.mv;
    if(S==='atk'){if(!this.tele&&this.t>this.wt-.34){this.tele=1;G.sfx&&G.sfx.tele(this,G.grade(m));const q=ai.act;if(q!=null&&q<2){this.rig.world(q?8:5,0,-1.4,0,A0);this.glint(A0,m,2.6)}else{this.rig.world(2,0,.6,1.2,A0);this.glint(A0,m,2.6)}}ai.play(m,this.t,dt);if(this.state==='atk'&&this.t>this.wt+m.ac+(this.cutR||(ai.q.length?m.lk??m.rc:m.rc))){this.state='free';this.mv=null;ai.next()}}
    else if(S==='reel'){if(this.t>this.rlT){this.state='free';ai.home(.8)}}
    else if(S==='broken'){if(this.t>this.brk&&!(this.ex&&this.xb&&this.xb.state==='exec')){this.state='free';this.ex=false;this.xb=null;ai.rise()}else if(!this.ex&&this.vis&&R()<dt*22){this.rig.world(2,0,2,1,A0);G.spark(A0.x+(R()-.5)*3,A0.y-1+R()*2.6,A0.z+R(),0,1.1,0,.9,.13,BR,3)}}
    else if(S==='dead')ai.dying(this.t,dt);
    ai.late(dt);this.pickPart(dt);tools(this,dt);this.pose(dt)}
  pose(dt){const f=G.focus;this.vis=!this.gone&&(!f||hyp(X0-f.x,Z0-f.z)<64);this.mesh.visible=this.vis;this.trail.m.visible=false;if(!this.vis)return;const r=this.rig,u=this.own.uFlash.value,h=G.dt||dt;this.flash=Math.max(0,this.flash-h*8);if(this.flash>.02)u.set(1.5,1.2,.85,this.flash*.4);else u.w=0;const S=this.state,m=this.mv,ai=this.ai;
    const tel=S==='atk'&&ai&&ai.act!=null?(this.t<this.wt?smooth(this.wt*.25,this.wt*.9,this.t)*(this.wt-this.t<.17?1.7:1):Math.max(0,1-(this.t-this.wt)*5)):0;this.own.uTelM.value=ai&&ai.act!=null?2+ai.act:4;this.own.uTel.value=damp(this.own.uTel.value,tel,26,h);
    if(dt>.0001)r.solve(0,Y0,0,0,0,0,dt);r.world(2,0,4.6,.4,A0);const fk=(1-r.fl)*(.9+.1*Math.sin(G.time*13)*Math.sin(G.time*7.3));if(fk>.05){G.light(A0.x,A0.y+.6,A0.z+2.2,[2.2,1.35,.6],17,0,.62*fk);if(R()<dt*9)G.spark(A0.x+(R()-.5)*2.6,A0.y+.6,A0.z+(R()-.5)*2.6,(R()-.5)*.4,1.1,0,1.6,.09,[2.2,1.1,.3],0,{dr:.3})}G.light(X0,Y0+2.4,Z0+7.6,[2.2,1.15,.4],7,0,.55+.5*(ai?ai.ring>0?1:0:0));
    this.own.uPeel.value+=(.20+.24*(1-clamp(this.hp/this.hpM))-this.own.uPeel.value)*Math.min(1,dt*2);
    this.own.uNear.value=damp(this.own.uNear.value,G.P.state==='exec'?0:1,8,h);const rim=this.own.uRim.value;S==='broken'||S==='reel'?rim.set(1.3,.85,.3):rim.set(.2,.17,.15)}
};
// ---------- moves. time is counted from the start of the wind-up; each knows its own shape
const m=(id,nm,tp,wu,ac,rc,d,p,o={})=>Object.assign({k:'titan',id,nm,tp,wu,ac,rc,d,p,st:0,re:0,far:99},o);
const L=[
 m('tap','点名','五根手指往下一插，圈缩满的那一下弹开，或者往旁边躲。他点两下三下，最后总有一下重的',.86,.1,.55,20,30,{lk:.16}),
 m('palm','覆掌','巴掌落下来以前会停一停。圈缩满再躲，然后去砍那只手。他抬头以后，巴掌落地还会震开一圈',1.12,.12,1.75,33,62,{big:1,lk:.5}),
 m('wipe','抹','袖子贴着地扫过来。朝着手滚过去，或者贴着钟站，他扫不到怀里',1.12,.62,1.5,30,56,{lk:.3}),
 m('wipe2','回抹','扫过去的手还会扫回来，别急着上',.55,.6,1.7,30,56,{}),
 m('knock','额钟','他拿额头撞钟。一圈一圈的声浪，等它到脚边再滚过去。撞完钟还在响，这时候砍钟最疼',1.3,.1,2.5,24,36,{big:1}),
 m('clasp','合抱','两只手从两边合过来。别一直贴着钟，看见手张开就往外滚',1.0,.12,1.6,42,72,{big:1}),
 m('head','探首','头扬起来就是要砸下来。最后一刻往旁边滚，头要过一会儿才抬得起来，那是最软的地方',1.25,.14,2.3,44,74,{big:1}),
 m('slam','摔钟','他把钟举过头顶。落地那一圈躲过去，后面还有两圈',1.75,.14,2.7,30,60,{big:1}),
 m('breath','吹为冬','他先吹一半，再呼另一半。地上哪边亮，就往另一边跑',1.35,1.95,1.1,30,40,{}),
 m('rain','落名','钟从天上掉下来，一半掉在脚下，一半掉在你前面。绕着小圈走，别停',.7,.1,.6,20,24,{lk:.1})];
G.MOVES.bao={L};const ID={};L.forEach((q,i)=>ID[q.id]=i);
const P1=[['tap','tap','palm'],['palm'],['wipe'],['tap','wipe'],['knock'],['palm','palm']],P2=[['tap','tap','tap','head'],['wipe','wipe2'],['head'],['slam'],['breath'],['rain','tap','tap','palm'],['palm','wipe'],['knock','head'],['rain','breath']];
const lx=x=>x-X0,lz=z=>z-Z0;
G.MINDS.bao=class{
  constructor(a){this.a=a;this.q=[];this.dn=[0,0];this.hdn=0;this.pace=1;this.act=null;this.reset()}
  reset(){this.cd=2.6;this.q.length=0;this.two=0;this.dn[0]=this.dn[1]=0;this.hdn=0;this.ring=0;this.n=0;this.last=-1;this.rainN=0;this.act=null;this.pace=1;this.pn=[0,0];this.home(.05);const r=this.a.rig;if(r.H){r.leanT=[.1,0,0];r.hdT=[.32,0,0];r.bellT=[0,0,0,0]}}
  start(){this.cd=2.4;const r=this.a.rig;r.hdT=[.02,0,0];r.hk=1.6}
  // hands back on the bell
  home(T0=.7,who){const r=this.a.rig;if(!r.H)return;for(let i=0;i<2;i++)if((who==null||who===i)&&!(this.pn[i]>0)){const q=i?-1:1;this.dn[i]=0;r.go(i,q*3.35,3.4,5.2,T0,{d:[-q*.8,-.2,.6],f:[q*.6,.1,.75],c:.5,up:T0>.3?1.2:0});r.H[i].k=5}if(who==null){r.leanT=[.1,0,0];r.lk=3;if(!this.two)r.head(0,0,0,.7);else r.head(0,.7,3.0,.8)}}
  // which hand is nearer to where it has to go
  near(x){const i=Math.abs(x)<1.6?(R()<.5?0:1):x>0?0:1;return this.pn[i]>0?1-i:i}
  // somebody has hold of one hand
  pin(i,x,z,T){const r=this.a.rig;this.pn[i]=T;this.dn[i]=T;this.flat(i,x,z,.45,EASE.i);r.H[i].k=9}
  flat(i,x,z,T0,e){this.a.rig.go(i,x-this.fd(i,x,z)[0]*1.7,.52,z-this.fd(i,x,z)[2]*1.7,T0,{d:this.fd(i,x,z),f:[0,1,.05],c:.06,e})}
  fd(i,x,z){const s=i?-3.7:3.7,dx=x-s*.6,dz=z+4,l=hyp(dx,dz)||1;return[dx/l,-.04,dz/l]}
  zone(x,z){const l=hyp(x-CX,z-CZ);if(l>RAD){x=CX+(x-CX)/l*RAD;z=CZ+(z-CZ)/l*RAD}return[x,z]}
  bounce(limp){const i=this.act;if(i==null||i>1)return;const H=this.a.rig.H[i],q=i?-1:1;this.a.rig.go(i,H.to.x+q*(limp?1.5:2.2),limp?.6:3.2,H.to.z-1.5,limp?.5:.16,{f:limp?[0,1,0]:[q*.3,-.6,.8],c:.8,e:EASE.o});this.dn[i]=2.2;if(!limp)G.after(.3,()=>{if(this.a.state==='reel'){this.a.rig.go(i,H.to.x,.6,H.to.z+.4,.42,{f:[0,1,0],c:.5});G.after(.4,()=>G.dust(X0+H.to.x,Y0,Z0+H.to.z,8,2.4,.8))}})}
  // everything lets go at once
  fall(){const r=this.a.rig,p=G.P;this.q.length=0;this.rainN=0;this.ring=0;this.act=null;this.pn=[0,0];for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*7.6,.6,10.5+R(),.55,{d:[q*.35,-.05,1],f:[q*.2,1,0],c:.55,up:1});this.dn[i]=0}r.leanT=[.62,0,0];r.lk=5;const cl=lz(p.z)<12.8,x=cl?clamp(lx(p.x)+(p.x>X0?-4.4:4.4),-6,6):clamp(lx(p.x),-3.6,3.6),z=cl?9:clamp(lz(p.z)-4.4,8.4,11);this.hx=x;r.side=x>0?-1:1;const u=()=>{r.head(x-r.nb.x,-.05-r.nb.y+.2,z-r.nb.z,.5,EASE.i)};r.hdT=[-.06,-x*.03,(x>0?-1:1)*.3];r.hk=7;G.after(.12,u);G.after(.66,()=>{if(this.a.state!=='broken')return;this.hdn=9;this.a.ex=false;r.nw={a:r.no.clone(),b:r.no.clone().add(V3(x-(r.nb.x+r.no.x),.25-(r.nb.y+r.no.y),z-(r.nb.z+r.no.z))),t:0,T:.2,e:EASE.o};G.shake(.6);G.dust(X0+x,Y0,Z0+z+1.5,16,4,1.1);G.crack(X0+x,Y0,Z0+z+1.2,3.4,EM);G.ringFx(X0+x,Y0,Z0+z+1.2,1,6,.5,BR,.6);G.sfx&&G.sfx.boom(this.a,4)})}
  rise(){const r=this.a.rig;this.hdn=0;this.cd=1.1;r.side=0;r.hdT=[.02,0,0];r.hk=3;this.home(1.1);this.a.po=0}
  run(s){this.q.length=0;this.q.push(...s);this.next()}
  next(){const id=this.q.shift();if(id==null){this.act=null;this.home(.75);this.cd=(this.two?.7:1.0)+R()*.8;return}this.set(id)}
  // the wind-up of each
  set(id){const a=this.a,r=a.rig,p=G.baoEye||G.P,M=L[ID[id]];this.pace=(this.two?.92:1)*(this.rainN>0?1.12:1);a.begin(M);this.fx=null;this.tr=1;const px=lx(p.x),pz=lz(p.z);
    if(id==='tap'||id==='palm'){let i=this.near(px);if(this.act===i&&this.dn[i]>0)i=1-i;if(this.pn[i]>0)i=1-i;this.act=i;const o=1-i;if(this.dn[o]>0)this.home(.6,o);this.dn[i]=0;const w=a.wt;if(id==='tap')r.go(i,px,8.4,pz-1.2,w*.55,{d:[0,-1,.25],f:[0,.25,1],c:.0,up:1.5});else r.go(i,px*1.05,9.6,pz-4.5,w*.6,{d:[px*.02,.5,1],f:[0,1,-.5],c:-.12,up:2.5});r.leanT=[id==='tap'?.28:.2,px*.02,0];r.lk=4;this.fx=G.teleFx(p.x,Y0,p.z,id==='tap'?1.7:2.75,w);this.fx.hold=0}
    else if(id==='wipe'||id==='wipe2'){let s;if(id==='wipe'){const i=this.near(-px);this.act=i;s=i?-1:1;if(this.dn[1-i]>0)this.home(.6,1-i)}else s=-this.sw;const i=this.act;this.sw=s;this.a0=s*.95;this.a1=-s*.92;this.w0=this.a0;const w=a.wt;if(id==='wipe')r.go(i,Math.sin(this.a0)*14.6,1.05,2+Math.cos(this.a0)*14.6,w*.55,{d:[Math.sin(this.a0),-.03,Math.cos(this.a0)],f:[s,.25,0],c:.16,up:3});else{const H=r.H[i];H.ft.set(s,.25,0);r.go(i,Math.sin(this.a0)*14.8,1.5,2+Math.cos(this.a0)*14.8,w*.5,{c:.16})}r.leanT=[.42,s*.25,0];r.lk=3.5;this.fan=fan(0,[8,19.2,Math.min(this.a0,this.a1),Math.max(this.a0,this.a1)],w,HOT);if(s>0){const u=this.fan.m.material.uniforms.a.value;u.set(8,19.2,this.a0,this.a1)}}
    else if(id==='knock'){this.act=3;this.home(.3);r.leanT=[-.34,0,0];r.lk=2.6;r.hdT=[-.5,0,0];r.hk=3}
    else if(id==='clasp'){this.act=2;for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*8.4,2.6,10.6,a.wt*.62,{d:[0,-.02,1],f:[q,0,0],c:-.1,up:1.5})}r.leanT=[.3,0,0];r.lk=4;this.fx=G.teleFx(X0,Y0,Z0+9.6,3.5,a.wt)}
    else if(id==='head'){this.act=3;this.home(.5);r.leanT=[.12,0,0];r.head(px*.2,3.0,-.4,a.wt*.62);r.hdT=[.5,px*.02,0];r.hk=4;r.side=R()<.5?1:-1;this.fx=G.teleFx(p.x,Y0,p.z,2.9,a.wt)}
    else if(id==='slam'){this.act=2;for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*2.9,2.6,4.6,.4,{d:[-q*.5,-.1,.9],f:[q*1,.1,.2],c:.5});r.H[i].k=14}r.leanT=[-.12,0,0];r.lk=3;r.hdT=[-.3,0,0];r.hk=3}
    else if(id==='breath'){this.act=3;this.home(.4);this.sd=px>0?1:-1;r.head(0,1.0,5.2,a.wt*.7);r.hdT=[-.25,0,0];r.hk=3;r.leanT=[0,0,0];this.fan=fan(1,[this.sd,12.9,0,0],a.wt,ICE);this.bk=0;this.bt=0}
    else if(id==='rain'){this.act=null;this.home(.3);this.rainN=this.a.hp<this.a.hpM*.25?9:6;this.rainT=.1;r.j=.1;r.hdT=[-.35,0,0];r.hk=4;G.sfx&&G.sfx.bell(a)}}
  // the blow itself
  play(M,t,dt){const a=this.a,r=a.rig,p=G.P,ey=G.baoEye||p,w=a.wt,id=M.id,L0=t-dt,on=(s)=>L0<s&&t>=s;
    if(id==='tap'||id==='palm'){const i=this.act,tap=id==='tap',lead=tap?.3:.38,D=tap?.11:.13;
      if(t<w-lead){const[x,z]=this.zone(ey.x+(ey.vx||0)*.12,ey.z+(ey.vz||0)*.12);this.tx=x;this.tz=z;this.fx.m.position.x=x;this.fx.m.position.z=z;if(t>w*.5){const H=r.H[i];H.to.x=damp(H.to.x,lx(x)*(tap?1:1.05),9,dt);H.to.z=damp(H.to.z,lz(z)-(tap?1.2:4.2),9,dt)}}
      if(on(w-lead)){const H=r.H[i];H.w=null;H.k=9;H.to.y+=1.3}
      if(on(w-D)){const x=lx(this.tx),z=lz(this.tz);r.H[i].w=null;if(tap)r.go(i,x,4.25,z-.15,D,{d:[0,-1,.06],f:[0,.06,1],c:0,e:EASE.i});else this.flat(i,x,z,D,EASE.i);r.leanT=[tap?.4:.5,x*.035,0];r.lk=16}
      if(on(w)){r.H[i].k=8;this.dn[i]=tap?.5:M.rc+.3;this.boomAt(this.tx,this.tz,tap?1.7:2.75,tap);if(!p.dead&&hyp(p.x-this.tx,p.z-this.tz)<(tap?1.7:2.75)+p.r*.6)a.strike(p,M.d,M.p,a.x,a.z);if(!tap&&this.two&&a.state==='atk')this.wave(this.tx,this.tz,7.5,12,24,10)}}
    else if(id==='wipe'||id==='wipe2'){const i=this.act;if(t<w&&t>w-.3){const k=(t-w+.3)/.3;r.H[i].to.x=Math.sin(this.a0*(1+.06*k))*14.6}
      if(t>=w&&L0<w+M.ac){const u=clamp((t-w)/M.ac),e=u*u*(3-2*u)*.6+u*.4,an=lerp(this.a0,this.a1,e),H=r.H[i];H.w=null;H.k=60;H.to.set(Math.sin(an)*14.6,1.0,2+Math.cos(an)*14.6);H.dt.set(Math.sin(an),-.03,Math.cos(an)).normalize();H.ft.set(this.sw,.25,-.1).normalize();r.leanT=[.46,-this.sw*.35*(u*2-1),0];r.lk=12;r.j=.03;this.dn[i]=0;
        const x=p.x-X0,z=p.z-Z0-2,pr=hyp(x,z),pa=Math.atan2(x,z),h=1.5/Math.max(pr,1),lo=Math.min(this.w0,an)-h,hi=Math.max(this.w0,an)+h;if(!a.hit.has(p)&&!p.dead&&pr>7.6&&pr<19&&pa>lo&&pa<hi){a.hit.add(p);const c=Math.cos(an),s=Math.sin(an);const gx=-this.sw*c+Math.sin(pa)*1.7,gz=this.sw*s+Math.cos(pa)*1.7,gl=hyp(gx,gz);a.land(p,M.d,M.p,gx/gl,gz/gl,null,{dir:[-this.sw*c,0,this.sw*s]})}
        for(let q=0;q<3;q++){const rr=8+R()*11;G.spark(X0+Math.sin(an)*rr,Y0+.2,Z0+2+Math.cos(an)*rr,-this.sw*Math.cos(an)*6,1.4+R()*2,this.sw*Math.sin(an)*6,.6,.7+R()*.6,[.17,.15,.13],1,{dr:3,gs:.9,a:.34})}if(on(w)){G.sfx&&G.sfx.quake&&G.sfx.quake(a);G.shake(.25)}this.w0=an}
      if(on(w+M.ac)&&a.state==='atk'){const H=r.H[i];H.k=6;H.to.y=.62;H.ft.set(0,1,.1);H.ct=.3;this.dn[i]=M.rc+.3;r.lk=4}}
    else if(id==='knock'){if(on(w-.16)){r.leanT=[.5,0,0];r.lk=26;r.hdT=[1.0,0,0];r.hk=26;r.head(0,-.4,.5,.16,EASE.i)}if(on(w)){this.toll(1);r.leanT=[.42,0,0];r.lk=5}if(on(w+.8)||on(w+1.6)&&this.two)this.toll(.8);if(on(w+1.2)){r.leanT=[.2,0,0];r.lk=2;r.hdT=[.3,0,0];r.hk=2;r.head(0,this.two?.7:0,this.two?3:0,1.2)}}
    else if(id==='clasp'){if(on(w-.13))for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*.95,2.1,9.4,.13,{d:[0,-.02,1],f:[q,0,0],c:.05,e:EASE.i})}
      if(on(w)){this.dn[0]=this.dn[1]=M.rc;this.boomAt(X0,Z0+9.6,3.5);const x=p.x-X0,z=p.z-Z0-9.6;if(!p.dead&&hyp(x,z)<3.5+p.r*.5)a.strike(p,M.d,M.p,X0+Math.sign(x||1)*1.5,Z0+3)}}
    else if(id==='head'){if(t<w-.36){const[x,z]=this.zone(ey.x+(ey.vx||0)*.14,ey.z+(ey.vz||0)*.14);this.tx=x;this.tz=z;this.fx.m.position.x=x;this.fx.m.position.z=z;r.hdT[1]=clamp(lx(x)*.04,-.5,.5)}
      if(on(w-.36)){r.no.y+=0;r.head(r.no.x,r.no.y+1.1,r.no.z-1.2,.22,EASE.o)}
      if(on(w-.14)){const x=lx(this.tx),z=lz(this.tz)-2.3;r.leanT=[.34,x*.03,0];r.lk=20;r.hdT=[.04,x*.012,r.side*.12];r.hk=24;r.nw={a:r.no.clone(),b:V3(x-r.nb.x,.9-r.nb.y,z-r.nb.z),t:0,T:.14,e:EASE.i};this.hw=[x,z]}
      if(t>w-.05&&t<w+M.rc-.5&&this.hw&&!r.nw){r.no.set(this.hw[0]-r.nb.x,.9-r.nb.y+.06*Math.sin(t*3),this.hw[1]-r.nb.z)}
      if(on(w)){this.hdn=M.rc-.35;this.boomAt(this.tx,this.tz,2.9);if(!p.dead&&hyp(p.x-this.tx,p.z-this.tz)<2.9+p.r*.6)a.strike(p,M.d,M.p,a.x,a.z);G.burst(this.tx,Y0+4.5,this.tz-2,24,5,[2.3,1.1,.3],{life:1,size:.12,up:1,g:4})}
      if(on(w+M.rc-.5)){this.hdn=0;this.hw=null;r.head(0,.7,3.0,.9);r.hdT=[.05,0,0];r.hk=3;r.side=0}}
    else if(id==='slam'){if(on(.42)){for(let i=0;i<2;i++){const H=r.H[i],q=i?-1:1;H.w=null}r.leanT=[-.2,0,0]}
      if(t>.42&&t<w-.14){const u=EASE.io(clamp((t-.42)/(w-.75))),y=6.4*u,z=1.6*u;r.bell[1]=r.bellT[1]=y+(t>w-.4?Math.sin(t*50)*.06:0);r.bell[2]=r.bellT[2]=z;r.bell[3]=r.bellT[3]=-.12*u;for(let i=0;i<2;i++){const H=r.H[i],q=i?-1:1;H.to.set(q*2.95,2.7+y,4.7+z);H.k=40}r.hdT=[-.45,0,0]}
      if(on(w-.14)){this.sl=[r.bell[1],r.bell[2]];r.leanT=[.55,0,0];r.lk=22;r.hdT=[.5,0,0];r.hk=16}
      if(t>w-.14&&L0<w){const u=clamp((t-w+.14)/.14),e=u*u;r.bell[1]=r.bellT[1]=this.sl[0]*(1-e);r.bell[2]=r.bellT[2]=lerp(this.sl[1],1.9,e);r.bell[3]=r.bellT[3]=.1*e;for(let i=0;i<2;i++){const q=i?-1:1;r.H[i].to.set(q*2.95,2.7+r.bell[1],4.7+r.bell[2]);r.H[i].k=90}}
      if(on(w)){for(let i=0;i<2;i++)r.H[i].k=5;this.toll(1.3,1);G.crack(X0,Y0,Z0+6.8,6,EM);G.shake(.8);this.ring=M.rc;if(!p.dead&&hyp(p.x-X0,p.z-Z0-5.4)<4.2)a.strike(p,46,90,X0,Z0+3)}
      if(on(w+.75))this.toll(.8);if(on(w+1.5)){this.toll(.8);r.bellT=[0,0,0,0];r.bk=1.6;r.leanT=[.1,0,0];r.lk=2}}
    else if(id==='breath'){if(t>w-.2)for(let h=0;h<2;h++){const t0=w+h*1.05,s=h?-this.sd:this.sd,c=h?[2.6,.8,.2]:ICE;if(on(t0-.2)){r.hdT=[.18,s*.62,0];r.hk=12;if(h)G.sfx&&G.sfx.tele(a)}if(h&&on(w+.12))fan(1,[s,12.9,0,0],1.05-.12,c);
        if(t>=t0&&t<t0+.8){r.world(2,0,.9,1.6,A0);if(on(t0)){fan(2,[s,12.9,0,0],.95,c);puff(s,c);G.shake(.4);G.sfx&&G.sfx.boom(a,8);this.bt=0}for(let i=0;i<dt*150;i++){const an=R()*PI,rr=12.4*Math.sqrt(R()),x=CX+s*Math.sin(an)*rr,z=CZ+Math.cos(an)*rr,T1=.32+R()*.2;G.spark(A0.x,A0.y,A0.z,(x-A0.x)/T1,(Y0+.3-A0.y)/T1,(z-A0.z)/T1,T1,.9+R()*.8,c,0,{dr:0});if(R()<.5)G.spark(x,Y0+.2,z,s*(R()-.3)*3,1.6+R()*3,1+R(),.7,h?.8+R()*.9:.5+R()*.6,c,h?0:3,{dr:.8})}G.light(CX+s*6,Y0+2,CZ,c,13,0,1.6);
          this.bt-=dt;if(!p.dead&&(p.x-CX)*s>.1&&Math.abs(p.y-Y0)<2&&this.bt<=0){this.bt=.5;const v=a.strike(p,this.bk===h+1?10:M.d,this.bk===h+1?6:M.p,A0.x,A0.z,{shock:1});if(v===1||v===4||v===5)this.bk=h+1}}}
      if(on(w+1.95)){r.head(0,.7,3.0,.8);r.hdT=[.02,0,0];r.hk=3}}}
  boomAt(x,z,r,sm){const a=this.a;G.ringFx(x,Y0,z,.4,r*1.5,.4,EM,r*.2);G.crack(x,Y0,z,r*(sm?.8:1.05),EM);G.dust(x,Y0,z,sm?6:16,r*1.6,sm?.7:1.1);G.burst(x,Y0+.3,z,sm?8:18,sm?5:8,BR,{life:.4,size:.1,kind:3,up:2});G.light(x,Y0+1,z,EM,8,.3,1.2);G.shakeAt({x,z},sm?.3:.62);G.sfx&&G.sfx.boom(a,sm?2.4:5);if(!sm)G.vib(20)}
  wave(x,z,r,d,p,sp){const a=this.a,s={x,y:Y0,z,r:.6,R:r,sp,d,p,by:a,hit:new Set()};G.shocks.push(s);wall(a,s,[2.0,1.05,.4]);return s}
  toll(k,slam){const a=this.a,z=Z0+(slam?5.4:3.5),s={x:X0,y:Y0,z,r:3,R:25,sp:12.5,d:slam?34:24,p:slam?60:36,by:a,hit:new Set()};G.shocks.push(s);wall(a,s,[2.2,1.35,.5]);this.ring=2.4;G.sfx&&(G.sfx.bell(a),G.sfx.boom(a,8));G.shake(.5*k);G.light(X0,Y0+4,Z0+7,EM,16,.7,2);G.burst(X0,Y0+3,Z0+6,30,8,BR,{life:.6,size:.12,kind:3});a.rig.j=.1}
  // things that go on whatever the hands are doing
  late(dt){const a=this.a,p=G.baoEye||G.P;for(let i=0;i<2;i++){if(this.dn[i]>0)this.dn[i]-=dt;if(this.pn[i]>0){this.pn[i]-=dt;this.dn[i]=this.pn[i];if(this.pn[i]<=0)this.home(.8,i)}}if(this.hdn>0&&a.state!=='broken')this.hdn-=dt;if(this.ring>0){this.ring-=dt;if(R()<dt*20){const an=R()*PI;G.spark(X0+Math.cos(an)*3.1,Y0+.6+R()*4,Z0+3.5+Math.sin(an)*3.1,0,.8,.6,.8,.14,BR,0)}}
    if(this.rainN>0&&!a.dead&&a.state!=='broken'&&(this.rainT-=dt)<0){this.rainT=.42;this.rainN--;const lead=this.rainN%2?.75:0,[x,z]=this.zone(p.x+(p.vx||0)*lead+(R()-.5)*1.2,p.z+(p.vz||0)*lead+(R()-.5)*1.2);dropBell(a,x,z,.95,L[ID.rain].d)}}
  tick(dt){const a=this.a;if(a.dead||a.state!=='free')return;const r=a.rig,p=G.baoEye||G.P,held=this.pn[0]>0||this.pn[1]>0;if(!(G.run&&G.run.fight&&G.run.boss===a)){return}
    // he cannot see. he turns an ear to the footsteps
    r.hdT[1]=damp(r.hdT[1],clamp(lx(p.x)*.05,-.55,.55),3,dt);r.hdT[2]=damp(r.hdT[2],clamp(-lx(p.x)*.02,-.2,.2),3,dt);
    if(G.P.dead)return;if(!this.two&&a.hp<a.hpM*.55){this.turn();return}
    this.cd-=dt;const lzp=lz(p.z),lxp=lx(p.x),near=lzp<11.2&&Math.abs(lxp)<4.4,far=lzp>19;if(p.state==='heal'&&far)this.cd-=dt;if(this.cd>0)return;
    const S=this.two?P2:P1,w=S.map((s,i)=>{const h=s[0];let v=1;if(near)v=h==='wipe'?.15:h==='tap'?.5:h==='breath'?1.3:1;if(far)v=h==='wipe'?.15:h==='head'?1.8:h==='knock'||h==='slam'?1.5:1;if(i===this.last)v*=.12;if(this.n<2&&h==='knock')v=0;if(held&&s.some(q=>q==='clasp'||q==='slam'))v=0;return v});if(near&&!held)w.push(this.stay>1.6?4:1.2);
    let s=w.reduce((q,o)=>q+o,0)*R(),i=0;for(;i<w.length;i++){s-=w[i];if(w[i]&&s<=0)break}this.last=i;this.n++;this.stay=0;this.run(i>=S.length?(this.two?['clasp','palm']:['clasp']):S[i])}
  // the second half: the face goes up, and there is a great deal more of him than anybody thought
  turn(){const a=this.a,r=a.rig;this.two=1;this.act=null;a.po=0;a.state='act';a.t=0;a.mv=null;this.q.length=0;G.run.enrage(a);r.hk=2;r.hdT=[.35,0,0];r.leanT=[-.05,0,0];r.head(0,3.8,1.6,1.5);r.coilT=.35;G.slow(.5,.6);G.shake(.5);for(let i=0;i<4;i++)G.after(.3+i*.35,()=>{G.shake(.35);for(let q=0;q<10;q++){const an=R()*TAU;G.dust(CX+Math.cos(an)*13,Y0,CZ+Math.sin(an)*13,2,2,1.2)}});G.after(1.7,()=>{if(a.dead)return;r.hdT=[-.1,0,0];r.head(0,.7,3.0,1);this.home(.6);a.state='free';this.run(['slam'])})}
  end(){const r=this.a.rig,p=G.P;this.q.length=0;this.rainN=0;this.ring=0;this.act=null;r.lk=1.5;r.hk=1.2;for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*3.35,3.4,5.2,3.2,{d:[-q*.8,-.2,.6],f:[q*.6,.1,.75],c:.5})}r.leanT=[.12,0,0];r.bellT=[0,0,0,0];r.coilT=-3.2;r.side=0;r.head(0,0,0,3.2);r.hdT=[.3,0,0]}
  // he goes back to how he was found. then the wax comes off
  dying(t,dt){const a=this.a,r=a.rig,on=s=>t-dt<s&&t>=s;if(on(3.4)){r.world(2,0,2,1.7,A0);r.wax=0;G.burst(A0.x,A0.y,A0.z,50,4,[.8,.74,.6],{life:1.4,size:.22,kind:1,a:1,g:9});G.burst(A0.x,A0.y,A0.z,26,3,[2.2,1.4,.5],{life:1.2,size:.12});G.light(A0.x,A0.y,A0.z+2,[2.6,1.8,.8],14,1.4,2);G.sfx&&G.sfx.crack&&G.sfx.crack(a);G.shake(.2);r.hdT=[.1,0,0]}if(t>4.6)r.flT=1}
  // for the stand-in player: how long until it lands where he stands
danger(p){const a=this.a;let b=null;const put=t=>{if(t>-.04&&(b==null||t<b))b=t};if(bells)for(const q of bells)if(q.on===1&&hyp(p.x-q.x,p.z-q.z)<2.4)put(q.T-q.t);for(const s of G.shocks)if(s.by===a&&!s.hit.has(p))put((hyp(p.x-s.x,p.z-s.z)-s.r)/s.sp);
    if(a.state!=='atk')return b;const id=a.mv.id,t=a.wt-a.t,at=(x,z,r)=>x!=null&&hyp(p.x-x,p.z-z)<r;if(id==='tap'&&at(this.tx,this.tz,2.4)||id==='palm'&&at(this.tx,this.tz,3.4)||id==='head'&&at(this.tx,this.tz,3.5)||id==='clasp'&&at(X0,Z0+9.6,4.1)||id==='slam'&&at(X0,Z0+5.4,4.8))put(t);
    if(id==='wipe'||id==='wipe2'){const x=p.x-X0,z=p.z-Z0-2,pr=hyp(x,z);if(pr>7.2&&pr<19.4){const u=(Math.atan2(x,z)-this.a0)/(this.a1-this.a0);if(u>=0&&u<=1)put(t+a.mv.ac*u-.1)}}return b}
};
}
