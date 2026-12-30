// How the named ones think: the officiant, the god at the gate and his dogs, the umbrella, the bearers
'use strict';
{
const T=THREE,see=a=>{const t=G.P,dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ang=Math.atan2(dx,dz);return{t,dx,dz,d,e:d-a.r-t.r,ang,off:Math.abs(angDiff(a.yaw,ang)),ux:dx/d,uz:dz/d}},still=a=>{a.mx=a.mz=0},R=()=>Math.random();
const wild=w=>{let s=w.reduce((q,o)=>q+o,0)*R();for(let i=0;i<w.length;i++){s-=w[i];if(w[i]&&s<=0)return i}return-1};
const inFight=a=>G.run&&G.run.fight&&G.run.boss===a;
// ---------- fire left on the ground, and the line of light
const fires=[];G.burnAt=(a,k)=>{fires.push({x:a.x,y:a.y,z:a.z,t:5.5*k,T:5.5*k,r:1.05,h:0});G.sfx&&G.sfx.boom&&G.sfx.boom(a,1.6)};G.clearHaz=()=>{fires.length=0;if(beam)beam.visible=false;if(warn)warn.visible=false};
let beam=null,warn=null,bT=0,bL=1;
const mk=(h,f)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1,1,1).translate(0,.5,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{k:{value:0},uT:G.U.uT},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:f}));m.renderOrder=5;m.frustumCulled=false;m.visible=false;G.scene.add(m);return m};
const beamMk=()=>{if(beam)return;beam=new T.Group();beam.visible=false;G.scene.add(beam);
  const fs='varying vec2 v;uniform float k,uT;void main(){float w=abs(v.x-.5)*2.;float a=smoothstep(0.,.03,v.y)*smoothstep(1.,.92,v.y);float c=exp(-w*w*26.),h=exp(-w*w*5.);vec3 q=vec3(2.6,2.2,1.5)*c+vec3(2.4,.5,.16)*h*.8;gl_FragColor=vec4(q*a*k,1.);}',fv='varying vec2 v;uniform float k,uT;void main(){float a=smoothstep(0.,.02,v.x)*smoothstep(1.,.94,v.x);float s=.75+.25*sin(v.x*60.-uT*40.);float g=exp(-v.y*3.4);gl_FragColor=vec4((vec3(2.5,1.9,1.1)*g*g+vec3(1.7,.42,.14)*g)*a*s*k*.8,1.);}';
  const fl=mk(0,fs);fl.rotation.x=-PI/2;fl.removeFromParent();const vt=mk(0,fv);vt.removeFromParent();fl.visible=vt.visible=true;const ry=mk(0,fs.replace('c=exp(-w*w*26.),h=exp(-w*w*5.)','c=exp(-w*w*30.),h=exp(-w*w*6.)').replace('smoothstep(1.,.92,v.y)','(1.-v.y*.7)*smoothstep(1.,.9,v.y)'));ry.removeFromParent();ry.visible=true;beam.ry=ry;beam.add(fl,vt,ry);beam.fl=fl;beam.vt=vt;
  warn=mk(0,'varying vec2 v;uniform float k,uT;void main(){float w=abs(v.x-.5)*2.;float a=smoothstep(0.,.03,v.y)*smoothstep(1.,.8,v.y);gl_FragColor=vec4(vec3(2.4,.45,.16)*a*k*exp(-w*w*8.),1.);}');warn.rotation.x=-PI/2;warn.rotation.order='YXZ'};
G.hook('warm',w=>{beamMk();w.show(beam);w.show(warn)},'*');
// how far the light gets before a post, a wall or the edge of a floor stops it
const reach=(x,y,z,a,L=15)=>{const s=Math.sin(a),c=Math.cos(a);let g=y;for(let d=1;d<L;d+=.3){const px=x+s*d,pz=z+c*d;if(G.solid(px,g+1.2,pz)||d>1.4&&G.blocked(px,pz,g,.02))return d;const q=G.ground(px,pz,g,.8,1.6);if(q!==null)g=q}return L};
G.eyeWarn=(a,u)=>{beamMk();const L=reach(a.x,a.y,a.z,a.aim);warn.visible=true;warn.position.set(a.x,a.y+.09,a.z);warn.rotation.set(-PI/2,a.aim+PI,0);warn.scale.set(.1+.32*(1-u),L,1);warn.material.uniforms.k.value=.35+1.1*u*u;return L};
G.eyeFire=a=>{beamMk();warn.visible=false;const L=bL=reach(a.x,a.y,a.z,a.aim);bT=.5;beam.visible=true;beam.position.set(a.x,a.y,a.z);beam.rotation.y=a.aim;beam.fl.position.set(0,.1,.6);beam.fl.rotation.set(-PI/2,PI,0,'YXZ');beam.fl.rotation.order='YXZ';beam.fl.scale.set(1.5,L-.6,1);beam.vt.rotation.y=-PI/2;beam.vt.position.set(0,.05,.6+(L-.6)/2);beam.vt.scale.set(L-.6,3.4,1);{a.rig.world(2,0,.13,.15,V);const ey=V.y-a.y,ez=.5,q=Math.min(L,a.r+3.2),dy=.1-ey,dz=q-ez,l=hyp(dy,dz);beam.ry.position.set(0,ey,ez);beam.ry.rotation.set(Math.atan2(dz,dy),0,0);beam.ry.scale.set(.75,l,1);beam.ry.wl=.75}
  const s=Math.sin(a.aim),c=Math.cos(a.aim);for(let d=1;d<L;d+=.45)G.burst(a.x+s*d,a.y+.1,a.z+c*d,3,3.4,[2.2,1.2,.5],{life:.5,size:.12,up:2.4});G.burst(a.x+s*L,a.y+1,a.z+c*L,16,5,[2.4,1.4,.6],{life:.4,size:.13});G.light(a.x+s*L*.4,a.y+1.4,a.z+c*L*.4,[2.6,1.6,.8],12,.4,2);G.shakeAt(a,.4);G.sfx&&G.sfx.shot(a,'lance');return L};
G.hazTick=dt=>{if(bT>0){bT-=dt;const k=clamp(bT/.5);beam.fl.material.uniforms.k.value=beam.vt.material.uniforms.k.value=k*k*1.5;beam.ry.material.uniforms.k.value=k*k*k*1.5;beam.ry.scale.x=.75*(.3+.7*k);beam.fl.scale.x=1.5*(.4+.6*k);if(bT<=0)beam.visible=false}
  const p=G.P;for(let i=fires.length-1;i>=0;i--){const f=fires[i];f.t-=dt;if(f.t<=0){fires.splice(i,1);continue}const k=Math.min(1,f.t/1.2,(f.T-f.t)*4);if(R()<dt*60*k){const a=R()*TAU,r=f.r*Math.sqrt(R());G.spark(f.x+Math.cos(a)*r,f.y+.1,f.z+Math.sin(a)*r,0,1.4+R()*1.6,0,.55,.2+R()*.24,[2.4,.62+R()*.5,.14],0,{dr:.4})}if(R()<dt*14*k)G.spark(f.x+(R()-.5)*f.r,f.y+.5,f.z+(R()-.5)*f.r,0,1.2,0,1.6,.5,[.09,.08,.08],1,{a:.5,dr:.5});G.light(f.x,f.y+.8,f.z,[2.2,.8,.25],5*k,0,.8*k);
    if(p&&!p.dead&&hyp(p.x-f.x,p.z-f.z)<f.r&&Math.abs(p.y-f.y)<1&&(f.h-=dt)<0&&!(p.inv>0)){f.h=.45;p.hp=Math.max(1,p.hp-4);p.hurtT=.2}}};
// ---------- 执礼·衡. every answer is allowed as long as it comes in time, and he remembers which one you like
const S1=[[0,1,2],[0,1],[3,3,0],[4,5,2],[6],[10],[0,1,3],[2,1],[8,1]],S2=[[0,1,4,5,2],[3,3,3,9],[10,7,7],[1,0,11],[4,5,11],[6],[8,1,2],[5,2,9],[0,2,1,11]];
class Heng{
  constructor(a){this.a=a;this.q=[];this.reset()}
  reset(){this.cd=1.2;this.q.length=0;this.half=0;this.gd=0;this.gT=0;this.ans=[];this.last=-1;this.n=0;this.st=1;this.stT=0;this.bow=0;this.a.noCape=0}
  start(){const a=this.a;a.state='bow';a.t=0;a.aT=1.7;this.bow=1;this.h0=a.hp;this.cd=.55}
  run(s,late){const a=this.a,ms=a.M.L;this.q.length=0;this.q.push(...s);const i=this.q.shift();this.late=late;a.begin(ms[i],'L');if((i===5||i===1||i===7)&&!late)a.wt+=.22;if(late)this.stretch()}
  // the same answer three times running, and one blow of the next string comes late
  stretch(){this.a.wt*=1.5;this.a.late=true;this.late=0}
  next(){const i=this.q.shift();if(i==null)return;const a=this.a;a.begin(a.M.L[i],'L');if(this.late&&!this.q.length)this.stretch()}
  guarded(by){if(G.time-this.gT>3.2)this.gd=0;this.gT=G.time;if(++this.gd>=(this.half?2:3)){this.gd=0;const a=this.a;this.q.length=0;a.begin(a.M.L[3],'L');a.wt=.34;this.cd=.8;G.ui.word('还刺')}}
  counter(by){const a=this.a;if(this.stT<=0)return;this.stT=0;a.begin(a.M.L[7],'L');this.cd=1;G.sfx&&G.sfx.tele(a);G.slow(.3,.1)}
  answered(r){if(r===1){this.ans.length=0;return}this.ans.push(r);if(this.ans.length>3)this.ans.shift()}
  rude(){const a=this.a;this.bow=0;a.state='free';G.ui.word('失礼');this.run([7,0,1,2]);a.wt=.24}
  tick(dt){const a=this.a;if(a.dead)return;
    if(this.bow){if(a.state!=='bow'){this.bow=0}else{if(a.hp<this.h0||hyp(G.P.x-a.x,G.P.z-a.z)<3.1)this.rude();return}}
    if(a.state==='stance'){const s=see(a);a.faceT=s.ang;this.stT-=dt;if(this.stT<=0){a.state='free';this.run(this.half?[10,7]:[10]);this.cd=.9}return}
    if(a.state!=='free'){still(a);return}
    // a shot breaks one blow, not the whole string
    if(this.cut){this.cut=0;if(this.q.length&&!G.P.dead){a.faceT=see(a).ang;this.next();return}}
    if(!inFight(a)){still(a);a.faceT=a.homeYaw;return}const s=see(a),t=s.t;if(t.dead){still(a);return}a.faceT=s.ang;this.cd-=dt;
    if(!this.half&&a.hp<a.hpM*.5){this.half=1;a.b.atk=1.06;a.po=0;a.noCape=1;G.run.enrage(a);G.burst(a.x,a.y+2,a.z,40,3,[.8,.78,.72],{life:1.4,size:.24,kind:1,a:.9});this.run([11,1,0]);this.cd=1;return}
    if(t.state==='heal'&&s.e>1.6&&this.cd<.9){this.run([8]);this.cd=1.1;return}
    if(this.cd<0){const L=this.half?S2:S1;let w;
      if(s.off>1.7&&s.e<2.6)w=L.map(q=>q[0]===9||q[0]===0?1:0);
      else if(s.e>6.5)w=L.map(q=>q[0]===8?3:q[0]===10?1.4:0);else if(s.e>3.8)w=L.map(q=>q[0]===8?1.6:q[0]===10?1.2:q[0]===3?1:q[0]===0?.5:0);else w=L.map(q=>q[0]===8?0:q[0]===6?.9:q[0]===10?.5:1.2);
      if(this.last>=0)w[this.last]*=.15;if(this.n<2)w=w.map((v,i)=>L[i][0]===6||L[i].length>3?0:v);
      const same=this.ans.length===3&&this.ans.every(r=>r===this.ans[0]);
      if(s.e<4.6&&this.n>2&&R()<(this.half?.2:.16)&&!this.stood){this.stood=1;a.state='stance';a.t=0;this.stT=1.3+R()*.8;still(a);return}this.stood=0;
      const i=wild(w);if(i>=0){this.last=i;this.n++;if(same)this.ans.length=0;this.run(L[i],same?1:0);this.cd=(this.half?.45:.7)+R()*.65;return}}
    // he keeps his distance and walks a circle, sword low
    const near=this.cd<.35?2.1:3.5;if(s.e>near+.5){a.mx=s.ux;a.mz=s.uz}else{const b=s.e<near-1?-.7:0;a.mx=s.uz*this.st*.5+s.ux*b;a.mz=-s.ux*this.st*.5+s.uz*b;if(R()<dt*.35)this.st*=-1}}
}
// ---------- 守闸二郎. he is already coming down when you step in; two dogs, one clock between the three of them
const POSTS=[[58.3,16.5],[68.6,7]];
class Er{
  constructor(a){this.a=a;this.q=[];this.reset()}
  reset(){this.cd=1.4;this.q.length=0;this.open=0;this.grief=0;this.last=-1;this.n=0;this.imp=[];this.a.eyeO=0}
  // no two of them may land inside the same breath
  slot(at,gap=.6){
    this.imp=this.imp.filter(t=>t>G.time-.7);if(this.imp.some(t=>Math.abs(t-at)<gap))return false;
    // A dog can start before the next cut starts. Only count that cut while the chain is intact.
    const a=this.a;
    if(a.linked()){
      const m=a.mv,n=a.M.L[this.q[0]],end=a.wt-a.t+m.ac/a.sp+Math.min(m.rc/a.sp,m.lk??.12)+Math.max(0,a.hs);
      if(Math.abs(G.time+end+(n.wu+n.ac*.5)/a.b.atk-at)<gap)return false
    }
    this.imp.push(at);return true
  }
  start(){const a=this.a,t=G.P;a.state='free';a.yaw=Math.atan2(t.x-a.x,t.z-a.z);a.begin(a.M.L[5],'L');this.cd=1;this.imp=[G.time+.42,G.time+a.wt+.1];for(const k of a.kin)k.ai.first&&k.ai.first()}
  go(...s){const a=this.a,ms=a.M.L;this.q.length=0;this.q.push(...s);const i=this.q.shift(),m=ms[i];if(!this.slot(G.time+m.wu/a.b.atk+m.ac*.5,.5)){this.q.length=0;this.cd=.18;return false}a.begin(m,'L');this.last=i;this.n++;this.cd=(this.open?.6:.95)+R()*.8;return true}
  next(){const i=this.q.shift();if(i!=null){const a=this.a,m=a.M.L[i];a.begin(m,'L');this.imp.push(G.time+a.wt+m.ac*.5/a.sp)}}
  cry(m){const a=this.a;this.open=1;a.eyeO=1;a.b.atk=1.08;a.po=0;G.run.enrage(a);a.rig.world(2,0,.13,.15,V);G.burst(V.x,V.y,V.z,26,4,[1.6,1.1,.3],{life:.9,size:.14,kind:1});G.light(V.x,V.y,V.z,[2.6,1.8,.8],12,.7,2.4)}
  kinDown(v){if(v.id==='xiao'){this.grief=1;G.ui.toast('哮天倒下了')}}
  // the blade goes into a lamp post and stays there
  landed(m){if(m.k!=='o')return;const a=this.a,L=m.re*a.s+.2,s=Math.sin(a.aim),c=Math.cos(a.aim);for(const[x,z]of POSTS){const dx=x-a.x,dz=z-a.z,f=dx*s+dz*c,l=Math.abs(dx*c-dz*s);if(f>.2&&f<L&&l<.55){const mv=a.mv;a.state='reel';a.t=-.7;a.wedge=1;a.mv=null;a.trail.on=false;this.q.length=0;a.po+=50;a.poT=5;G.burst(x,a.y+1.7,z,26,7,[2.2,1.4,.6],{life:.5,size:.12});G.sfx&&G.sfx.block(a);G.ui.word('卡刀');G.shakeAt(a,.35);if(a.po>=a.poM){a.wedge=0;a.crack()}return}}}
  tick(dt){const a=this.a;if(a.dead)return;if(a.state==='free')this.cd-=dt;const m=a.mv;
    if(a.state==='atk'&&m.eye){const u=a.t/a.wt;if(u<1){if(u>.22)G.eyeWarn(a,clamp((u-.22)/.78));if(a.vis&&u>.1){a.rig.world(2,0,.13,.15,V);G.spark(V.x,V.y,V.z,0,0,0,.05,.2+.9*u,[2.4,1.1,.4],0)}this.shot=0}else{if(!this.shot){this.shot=1;this.bl=G.eyeFire(a);this.bh=0}const p=G.P,dx=p.x-a.x,dz=p.z-a.z,s=Math.sin(a.aim),c=Math.cos(a.aim),f=dx*s+dz*c,l=Math.abs(dx*c-dz*s);if(!this.bh&&a.t<a.wt+.3&&f>.2&&f<this.bl+.3&&l<.42+p.r&&Math.abs(p.y-a.y)<1.6){this.bh=1;a.land(p,34,54,s,c,null,{proj:1})}}}else if(!(m&&m.eye)&&a.state!=='atk')warn&&(warn.visible=false);
    if(a.state!=='free'){still(a);return}if(!inFight(a)){still(a);a.faceT=a.homeYaw;return}
    const s=see(a),t=s.t;if(t.dead){still(a);return}a.faceT=s.ang;
    if(!this.open&&(this.grief||a.hp<a.hpM*.5)){this.q.length=0;a.begin(a.M.L[8],'L');this.cd=.5;this.last=8;return}
    if(t.state==='heal'&&s.e>1.8&&this.cd<.8){if(this.go(s.e>4?4:3))return}
    if(this.cd<0){const O=this.open,w=Array(12).fill(0);if(s.off>1.6&&s.e<2){w[10]=4;w[9]=O?2:0}else if(s.e<2.6){w[0]=2;w[1]=2.2;w[10]=.5;w[9]=O?1.6:.2;w[11]=1}else if(s.e<5.2){w[1]=1.2;w[3]=1.8;w[0]=1.2;w[4]=.8;w[11]=O?1.4:.6;w[7]=O?1.2:0;w[6]=.5}else{w[4]=1.5;w[3]=s.e<7?1:0;w[6]=1.5;w[7]=O?1.8:0}
      if(this.last>=0)w[this.last]*=.25;const alone=a.kin.every(k=>k.dead);if(alone)w[6]=0;const i=wild(w);
      if(i===1){if(this.go(1,...(R()<.6?[2]:[]),...(O&&R()<.4?[0]:[])))return}else if(i===11){if(this.go(11,3))return}else if(i===9){if(this.go(9,...(O&&R()<.5?[0]:[])))return}else if(i>=0){if(this.go(i))return}}
    if(s.e>2.3){a.mx=s.ux*(s.e>5?1:.75);a.mz=s.uz*(s.e>5?1:.75)}else{a.mx=s.uz*.3;a.mz=-s.ux*.3}}
}
const V=V3();
// a dog keeps to one flank, and comes from there
class Dog{
  constructor(a,lord){this.a=a;this.L=lord;this.sd=a.id==='xiao'?-1:1;this.reset()}
  reset(){this.cd=1.5+(this.sd>0?.9:0);this.mourn=0;this.out=0}
  // The opening pounce should interrupt, but a buffered roll must beat the falling blade.
  answered(r){const p=G.P;if(r===1&&this.a.id==='xiao'&&this.a.mv===this.a.M.L[2]&&p.state==='hurt')p.hT=Math.min(p.hT,.12)}
  first(){const a=this.a,t=G.P;a.state='free';a.yaw=Math.atan2(t.x-a.x,t.z-a.z);if(a.id==='xiao'){a.begin(a.M.L[2],'L')}this.cd=a.id==='xiao'?2:1.7}
  tick(dt){const a=this.a,l=this.L;if(a.dead)return;if(this.mourn){const dx=l.x-a.x,dz=l.z-a.z,d=hyp(dx,dz);if(d>1.7){a.mx=dx/d*.32;a.mz=dz/d*.32;a.faceT=null}else{still(a);a.lieDown(1)}return}
    // A hit can stop one attacker while the other is still winding up. Compare both clocks.
    const p=G.P;
    if(p?.state==='hurt'&&p.hT>.2){
      const o=p.lastBy===l?a:p.lastBy===a?l:null;
      // Before the .12 s stride starts, the full lunge is still available.
      if(o?.state==='atk'&&o.mv?.re>0&&o.wt-o.t>.12){
        // Estimate contact at the usual start of sweep, with one step for a buffered action.
        const q=o.sj||o,hit=o.wt-o.t+Math.max(0,o.hs)+.12*o.mv.ac/o.sp;
        if(hit<p.hT-p.t+Math.max(0,p.hs)+dt&&hyp(q.x-p.x,q.z-p.z)<=o.mv.re*o.s+.25+p.r+o.lun)p.hT=.2
      }
    }
    if(a.state!=='free'){return}if(!inFight(l)){still(a);a.faceT=a.homeYaw;return}const s=see(a),t=s.t;if(t.dead){still(a);return}this.cd-=dt*(t.ash>0?1.9:1);this.out-=dt;a.faceT=s.ang;const X=a.id==='xiao',ms=a.M.L,bit=G.time-(t.dogT||-9)<1;
    if(this.cd<0&&!bit&&!(t.inv>.2&&t.state==='down')){const m=s.e<1.6?ms[1]:s.e<(X?6.4:5)?ms[0]:null;
      // The roll opens at .62. Allow one more frame and exclude the pause on impact.
      const early=m&&t.state==='down'&&t.t+m.wu<.65+Math.max(0,t.hs);
      if(m&&!early&&l.ai.slot(G.time+m.wu+m.ac*.5)){a.begin(m,'L');this.cd=(X?1.7:2.5)+R()*(X?1.2:1.6);this.out=1;return}if(m)this.cd=.12}
    // where to wait: to one side of him, away from the master
    const ba=Math.atan2(t.x-l.x,t.z-l.z)+this.sd*(l.dead?PI:1.25),D=this.out>0?4.6:3.7;let x=t.x+Math.sin(ba)*D,z=t.z+Math.cos(ba)*D;if(G.ground(x,z,a.y,1,1)===null||G.blocked(x,z,a.y,.4)){x=t.x-s.ux*D;z=t.z-s.uz*D}const dx=x-a.x,dz=z-a.z,d=hyp(dx,dz);if(d>.5){const k=Math.min(1,d/1.6);a.mx=dx/d*k;a.mz=dz/d*k;if(d>2.4)a.faceT=null}else still(a)}
}
// ---------- 执伞人. he lets you come
class Guard extends G.MonBrain{
  tick(dt){const a=this.a;if(a.dead){a.up=0;return}const t=this.tg;if(!t){a.up=0;super.tick(dt);return}
    const free=a.state==='free';if(!free){a.up=0;return}a.up=a.umb>0?0:1;if(this.blind>0){this.blind-=dt;still(a);a.faceT=a.yaw;return}this.cd-=dt;if(this.far(t)){this.drop();return}
    const s=see(a),W=this.way(t,dt,s.ux,s.uz);if(!W){a.up=this.cv&&!this.cv.at?0:a.up;if(this.angry()||this.cv){this.cover(t,dt);return}if((a.lowT=(a.lowT||0)+dt)>5){a.lowT=0;this.drop()}still(a);return}a.lowT=0;this.cv=null;if(W[2]){a.mx=W[0];a.mz=W[1];a.faceT=null;a.up=0;return}
    a.faceT=s.ang;if(this.react>0){this.react-=dt;still(a);return}const ms=a.M.L,can=G.tokens<2;
    if(a.gN>=2){a.gN=0;if(s.e<3){a.begin(ms[2],'L');G.tokens++;this.cd=1.3+R()*.6;return}}
    if(s.off>1.9&&s.e<2.4&&this.cd<.6&&can){a.begin(ms[3],'L');G.tokens++;this.cd=1.6;return}
    if(this.cd<0&&can&&s.e<3.2&&s.off<.7){a.begin(ms[R()<.55?0:1],'L');G.tokens++;this.cd=1.5+R()*1.1;return}
    const k=this.cd<.3?1.9:2.9;if(s.e>k+.4){const q=this.angry()?1:.8;a.mx=s.ux*q;a.mz=s.uz*q}else{const b=s.e<k-.8?-.5:0;a.mx=s.uz*this.st*.34+s.ux*b;a.mz=-s.ux*this.st*.34+s.uz*b;if(R()<dt*.4)this.st*=-1}}
}
// ---------- 抬棺人. they walk in step until one of them stops
class Bearer extends G.MonBrain{
  reset(){super.reset();this.alone=0;const a=this.a;a.b.atk=a.b.dmg=1;a.b.sp=1}
  pickM(d,r){const ms=this.a.M.L;return d>4.4+r?ms[2]:R()<.45?ms[1]:ms[0]}
  grieve(){const a=this.a;if(a.dead)return;this.alone=1;a.b.atk=1.22;a.b.dmg=1.25;a.b.sp=1.35;a.po=0;if(a.state==='hurt')a.state='free';G.ringFx(a.x,a.y,a.z,.4,4,.6,a.glow,.8);G.shakeAt(a,.25);G.sfx&&G.sfx.rage&&G.sfx.rage(a);if(G.P)this.notice(G.P);this.cd=Math.min(this.cd,.4)}
}
// walking straight into a well or a crate: step round it instead of leaning on it
G.around=(a,dt)=>{const w=hyp(a.mx,a.mz);if(a.stW>0){a.stW-=dt;if(w>.1&&a.state==='free'){const c=Math.cos(a.stS*1.2),s=Math.sin(a.stS*1.2),x=a.mx,z=a.mz;a.mx=x*c+z*s;a.mz=z*c-x*s}return}
  if(a.state!=='free'||w<.3||(a.mvd||0)>w*a.def.sp*.3){a.stT=0;return}a.stT=(a.stT||0)+dt;if(a.stT<.4)return;a.stT=0;a.stW=.7+R()*.4;const free=q=>{const h=Math.atan2(a.mx,a.mz)+q*1.2;let n=0;for(let d=.5;d<2.6;d+=.5){const x=a.x+Math.sin(h)*d,z=a.z+Math.cos(h)*d,g=G.ground(x,z,a.y);if(g===null||G.blocked(x,z,g,a.r))break;n++}return n};const l=free(1),r=free(-1);a.stS=l===r?(a.stS||(R()<.5?1:-1)):l>r?1:-1};
G.MINDS={heng:Heng,er:Er,xiao:Dog,zhi:Dog,guard:Guard,bearer:Bearer,mu:G.BossBrain};
}
