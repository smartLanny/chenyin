// Everyone who fights: states, stamina, poise, guarding, evading, hits
'use strict';
{
const T=THREE;
G.HEAL_AT=.66; // The dose has been spent. A save can resume the action up to this instant.
// A distant idle fighter may cast into the picture even with his back to the camera.
// Keep the rig live and omit only cloth outside both views, with room for the next frame.
const clothArea=new T.Sphere();
function stepCloth(a,dt,fd){
  const c=a.cape;
  if(fd>25&&a.mon&&a.state==='free'&&!a.ai?.tg&&!a.mvd&&G.mode==='game'&&!G.cine()&&G.castsHere){
    const r=4*Math.max(1,a.s||1)+fd*.04;
    clothArea.center.set(a.x,a.y+1,a.z);clothArea.radius=r;
    if(!G.seen(a.x,a.y+1,a.z,r)&&!G.castsHere(clothArea)){
      c.mesh.visible=false;c.init=false;return
    }
  }
  c.step(Math.min(dt,.034))
}
const PALE=[.95,.9,.8],LAMP=[.9,.82,.7],GLOW={xun:[.55,1.4,1.9],shi:[1.8,1.15,.4],jiang:[1.9,.42,.6],zhu:[1.15,.85,2.1],du:[.98,1.1,1.5],husk:[1.6,.7,.4],piper:[.8,1.6,1.1],drum:[2,.8,.35],hound:[2,.8,.4],mu:[2.6,1,.3],bao:[2.2,1.3,.5],yan:[2.4,1.7,.8],heng:[.95,1.1,1.5],er:[2.1,1.5,.6],xiao:[1.3,1.4,1.6],zhi:[2.2,1.2,.4],guard:[1.5,1.4,1.2],bearer:[1.8,1,.5]};
G.GLOW=GLOW;const BRASS=[2.1,1.5,.6];
// Straight shots use the same origin and height tolerance when aiming and flying.
const SHOT_OFFSET=.8,shotY=a=>a.y+(a.boss?1.1:1.15);
const shotFits=(o,y)=>Math.abs(o.y+1-y)<=1.7*Math.max(1,o.s*.8);

// how each way of evading behaves: time, distance, untouchable until, stamina, when an attack or another move may follow
const EV=G.EVADE={step:{T:.36,L:3.9,i:.3,c:15,at:.2,out:.22},hop:{T:.38,L:2.9,i:.2,c:12,at:.24,out:.26},roll:{T:.62,L:4.7,i:.4,c:21,at:.47,out:.52},heavy:{T:.92,L:3.5,i:.32,c:28,at:.74,out:.82}};
// vermilion belongs to whatever can hurt the player and to nothing else
const HOT=G.HOT=[2.5,.42,.16],hue=(a,c)=>a.mon?HOT:c;
// how steady a body is while it swings: the weapon's own steadiness times what kind of move it is. three steps to read it by: a small blow, a heavy one, a boss's
// a quick one is stopped by whoever lands first, unless the thing he swings weighs as much as a bell. G is the gathering before a great blow. what would not hold off a dog's bite counts as nothing
const APM={L:1,D:.8,R:1.1,K:1.35,C:1.5,S:.5,H:1.7,H2:2.4,U:3,N:1,B:1,G:1.4};
G.apOf=(id,tag,m)=>{const a=(G.BASE[id]||0).ap||0,v=LT[tag]&&a<40?0:a*(APM[tag]||1);return Math.max(v<16?0:v,m&&m.armor?55:0)};
G.AP_STEP=[[90,'头目'],[40,'重击'],[18,'轻击'],[0,'无']];
// where a swing sends whoever it meets: sideways, away, up
const DIRK={r:[.95,.5,0],l:[-.95,.5,0],s:[.9,.55,0],z:[.9,.2,-.1],o:[.08,.35,-.9],g:[.3,.3,.85],u:[.1,.3,.95],t:[0,1,0],x:[0,.9,.15],p:[0,.7,-.5],q:[0,.9,.2]},TILT={r:.2,l:-.22,s:.08,z:.06,o:1.42,g:-.95,u:-1.4,p:1.5};
const list=G.actors=[];let uid=1;const setTimeout0=f=>G.after(.001,f);const LT={L:1,D:1,R:1,C:1,B:1};
// the weight of a swing carries on a little after it has landed
// what a blow does to the whole body: lean back and lean in (radians), sink and lean of the hips (metres), wound up and landed
const HEFT={r:[-.13,.34,.04,.1,-.06,.07],l:[-.12,.34,.04,.1,-.05,.07],o:[-.16,.2,-.02,.1,-.07,.08],t:[-.12,.36,.05,.1,-.09,.1],u:[.2,-.1,.12,-.02,-.02,.05],g:[.2,-.12,.12,-.02,-.04,.05],z:[.06,.2,.06,.06,-.05,.06],s:[.1,.2,.07,.09,0,.03],x:[-.1,.3,.05,.09,-.06,.08],c:[-.05,.12,.02,.04,-.03,.04],v:[-.08,.1,0,.05,-.03,.03]},BULK={xun:.85,shi:1.25,du:1.08,zhu:.8},NOHEFT=[0,0,0,0,0,0];
const settle=(E,u)=>{const o={...E};o.c=[E.c[0]*(1+.12*u),E.c[1]*(1+.16*u),E.c[2]];o.h=[E.h[0],E.h[1]-.045*Math.sin(u*PI),E.h[2]+.03*u];o.w=[E.w[0]*(1+.1*u),E.w[1]-.05*u,E.w[2]*(1-.12*u)];return o};
const VL=G.VL={r:.045,l:.045,z:.045,s:.045,o:.06,g:.05,t:.02,u:.04,x:.02,q:.03,b:0,p:0,i:0,c:0,v:0,f:0},VLM=G.VLM={r:.05,l:.05,s:.05,o:.06,t:.03,q:.03,b:0,i:0,y:.05,z:.05,g:.05,h:0,j:0,d:0,e:0};
// where the finishing blow should land, seen from the hands that deal it
const execQ=(a,x)=>({dy:x.ly+(x.boss?.62:x.def.quad?.34:.72)*x.s*1.05-(a.ly+(a.id==='shi'?1.05:.98)*1.1),ds:Math.max(.7,hyp(x.x-a.x,x.z-a.z)-x.r*.3),big:x.boss||x.id==='drum'||x.def.quad,idle:G.IDLE[x.def.wp||'none']});
const A0=V3(),A1=V3(),S0=s=>s==='atk'||s==='broken'||s==='dead'||s==='down';
// Folk can leave without Actor.remove. Only release per-instance buffers.
const dropCape=({target})=>target.traverse(m=>{if(m.geometry&&(m.material===G.capeMat||m.material.defines?.WORN/* er and heng wear a cloth of their own weave */))m.geometry.dispose()});
const dropTrail=({target})=>{target.geometry.dispose();target.material.dispose()};
const dropGhost=({target})=>target.material.dispose();
class Actor{
  constructor(id,o={}){this.uid=uid++;this.id=id;const c=G.makeChar(id,o.pal,o.seed??uid);Object.assign(this,{rig:c.rig,mesh:c.mesh,cape:c.cape,def:c.def,pal:c.pal});this.mon=!!G.MONSTERS[id];this.fid=c.def.base||id;this.boss=!!c.def.boss;this.duel=!!c.def.duel;this.up=0;this.name=o.name||c.def.n;this.isP=!!o.isP;this.M=this.M0=G.MOVES[id];this.form=0;if(c.def.tether)this.tie=new G.Tether(this);this.s=c.def.scale||1;this.r=c.def.r||.38;this.glow=GLOW[id];
    G.scene.add(c.mesh);if(c.cape)G.scene.add(c.cape.mesh);this.trail=new G.Trail();G.scene.add(this.trail.m);if(this.isP){const gh=this.ghost=new T.Mesh(c.mesh.geometry,G.ghostMat(c.mesh.userData,c.mesh.userData.nb));gh.addEventListener('removed',dropGhost);gh.frustumCulled=false;gh.renderOrder=1;G.scene.add(gh);c.mesh.renderOrder=2;if(c.cape)c.cape.mesh.renderOrder=2}
    if(c.cape)c.cape.mesh.addEventListener('removed',dropCape);this.trail.m.addEventListener('removed',dropTrail);
    this.own=c.mesh.userData;if(!this.mon)this.own.uTelC.value.set(...this.glow.map(v=>v*1.25+.15));this.own.uTone.value=this.isP?1.12:.86;this.b={dmg:1,atk:1,sp:1,rg:1,res:1,pK:1,dodge:1,low:0,bleed:0};this.poB=0;this.dr=0;this.load=1;this.healM=0;this.res=0;this.dealt=0;this.reset(o.x||0,o.y||0,o.z||0,o.yaw||0);
    if(this.isP||this.boss)this.rig.step=k=>G.sfx&&G.sfx.step(this,k);list.push(this)}
  reset(x,y,z,yaw){this.walkThru=0;this.rl=0;if(this.tie){this.morph(0);this.tie.snap=true}if(this.cape)this.cape.init=false;if(!this.sheet){this.hpM=Math.round(this.def.hp*(this.hpK||1));this.stM=100}Object.assign(this,{x,y,z,yaw,po:0,state:'free',t:0,mv:null,ci:0,cT:0,buf:null,bT:0,inv:0,stD:0,kx:0,kz:0,vf:0,vs:0,vx:0,vz:0,mx:0,mz:0,hs:0,ln:0,cg:0,cgL:0,lay:0,xb:null,spT:0,opn:0,pop:0,hU:0,tag:'',heals:this.healM,dead:false,gone:false,hurtT:0,lastBy:null,air:0,dis:0,flash:0,ly:y,cnt:0,bkT:0,iron:0,dbl:0,sprint:false,tired:false,poC:this.poB,poD:0,ex:false,ash:0,eyeO:0,eyeT:0,wedge:0,still:0,noCape:0,bl:0,flN:0,flG:0,sj:null,barT:0,guardK:0,tg:null,faceT:null,orb:0,prn:0,jx:[0,0,0],jv:[0,0,0],hsA:0,back:false,bpf:0,up:0,dpv:0,gN:0,hb:null,hv:null,rite:0,lm:null});this.hp=this.hpM;this.stam=this.stM;this.own.uDis.value=0;this.own.uFlash.value.w=0;this.trail.on=false;this.mesh.visible=true;if(this.cape)this.cape.init=false;for(const f of this.rig.feet){f.on=0;f.wx=f.wz=null/* both feet start where they will stand, not one on the other */}if(this.clone)this.dropClone();return this}
  remove(){this.ringOff();G.scene.remove(this.mesh);if(this.ghost)G.scene.remove(this.ghost);if(this.cape)G.scene.remove(this.cape.mesh);G.scene.remove(this.trail.m);this.dropClone();const i=list.indexOf(this);if(i>=0)list.splice(i,1)}
  // The body comes from the shared cache. The hanging cloth belongs to this actor alone.
  dress(look){
    const head=look.hd!==this.palK.hd;
    this.palK=look;this.pal={...G.parts.PAL[this.id],...look};
    const g=G.charGeo(this.id,look);
    this.mesh.geometry=this.ghost.geometry=g.geo;
    if(g.geo.hum)G.rigHuman(this.rig);
    if(head&&this.def.cape){
      if(this.cape)G.scene.remove(this.cape.mesh);
      this.cape=G.makeCape(this.def,this.rig,this.pal);
      if(this.cape){
        const m=this.cape.mesh;m.renderOrder=this.mesh.renderOrder;
        m.addEventListener('removed',dropCape);G.scene.add(m)
      }
    }
    this.dropClone()
  }
  get alive(){return!this.dead}
  get poM(){return this.def.po||40}
  // ---- intents
  // a press is kept until the body can answer it: longest for the one that saves your life
  want(a,o){const S=this.state;
    // A new parry press cannot complete the previous one's hold.
    if(a==='skill'&&S==='parry')this.pkd=1;
    this.buf={a,o,mx:this.mx,mz:this.mz};const m=this.mv;this.bT=a==='dodge'?.72:a!=='attack'?.32:S==='atk'&&m?clamp(this.wt+(m.ac+m.rc*.3)/this.sp-this.t+.08,.32,.8):S==='evade'?.52:.32}
  spend(n){if(this.stam<=0)return false;this.stam-=n;this.stD=.6;return true}
  canCancel(kind){const S=this.state;if(S==='free'||S==='guard')return true;if(S==='charge')return kind!=='atk';const m=this.mv;
    if(S==='atk'&&m){const T0=this.wt+m.ac/this.sp;if(kind==='atk')return this.t>T0+m.rc*.3/this.sp;return this.t>T0+m.rc*.12/this.sp||this.t<(this.tag==='H'||this.tag==='H2'?Math.max(.2,this.wt*.4):this.wt*.4)&&this.t<this.wt*.9&&!m.jump&&!m.rings}
    if(S==='evade'){const E=EV[this.ev];return this.t>(kind==='atk'?E.at:E.out)}
    if(S==='parry')return this.t>.4;if(S==='ward')return this.t>.46;if(S==='gun')return this.t>.3;if(S==='blink')return this.t>.24;if(S==='down')return kind==='dodge'&&this.t>.62;return false}
  // v: how far the picture runs ahead of the count, so that steel is on him when the blow counts
  // lean, sink and drive of the trunk, on top of the arms' own swing. slow to gather, quick to land, slow to come up
  heft(S,dt){const R=this.rig;let a=0,b=0,c=0,k=9,z=1;if(S==='atk'&&!this.sj&&!(this.air>.05)){const m=this.mv,[ph,u]=this.phase(this.vl),H=m.bash?HEFT.t:m.rev?NOHEFT:HEFT[m.k]||NOHEFT,g=(this.isP||!this.mon?BULK[this.fid]||1:this.boss?.75:.9)*(this.isP&&(this.tag==='H'||this.tag==='H2')?1.2:1);
      if(ph===0){const e=smooth(0,.8,u)*g;a=H[0]*e;b=H[2]*e;c=H[4]*e;k=this.mon?11:19}else if(ph===1||u<.4){a=H[1]*g;b=H[3]*g;c=H[5]*g;k=ph===1&&m.ac>.5?14:34;z=.82}}
    else if(S==='charge'){const H=HEFT[(this.cgL?this.M.H2:this.M.H).k]||NOHEFT,e=clamp(this.cg/this.M.cf)*(BULK[this.fid]||1)*1.15;a=H[0]*e;b=H[2]*e;c=H[4]*e;k=14}
    const V=R.wv||(R.wv=[0,0,0],R.wl=R.wd=R.wf=0,R.wv),n=Math.min(6,Math.ceil(dt*k/.45)),h=Math.min(dt,.1)/n;/* a mass on a spring, so that it starts and stops like one */for(let i=0;i<n;i++){V[0]+=((a-R.wl)*k*k-2*z*k*V[0])*h;V[1]+=((b-R.wd)*k*k-2*z*k*V[1])*h;V[2]+=((c-R.wf)*k*k-2*z*k*V[2])*h;R.wl+=V[0]*h;R.wd+=V[1]*h;R.wf+=V[2]*h}if(!a&&Math.abs(R.wl)+Math.abs(R.wd)+Math.abs(R.wf)<.002&&Math.abs(V[0])<.01)R.wl=R.wd=R.wf=V[0]=V[1]=V[2]=0}
  phase(v=0){const m=this.mv,t=this.t+v,ac=m.ac/this.sp,rc=m.rc/this.sp;return t<this.wt?[0,t/this.wt]:t<this.wt+ac?[1,(t-this.wt)/ac]:[2,(t-this.wt-ac)/rc]}
  strikeTarget(R){
    const a=this.pick(R);
    return this.isP&&a&&G.ask('aimAhead',this,a)?null:a
  }
  begin(m,tag){this.mv=this.lm=m;this.tag=tag;this.state='atk';if(this.mon)this.tint(m);this.ap=this.mon?0:G.apOf(this.id,tag,m);this.tkI=0;this.kR=0;this.swung=false;if(!LT[tag])this.ln=0;this.t=0;this.hit=new Set();this.gapM=new Map();this.vol=0;this.did=0;this.tele=0;this.sp=this.b.atk;this.late=!!m.hold&&Math.random()<.4;this.wt=m.wu/this.sp*(this.late?1+m.hold:1);this.vl=Math.min((m.vl??(this.mon?VLM:VL)[m.k]??.04)*(this.mon?1:G.BASE[this.id].vk||1)/this.sp,this.wt*.6);this.atkN=(this.atkN||0)+1;this.sj=null;if(m.morph){this.morph(m.morph>0?1:0);this.mph=1;G.sfx&&G.sfx.morph(this,m.morph>0)}
    const far=m.far||(m.proj?13:m.jump?m.jump+2:6),lk=this.lock&&!this.lock.dead?this.lock:null,d=lk?hyp(lk.x-this.x,lk.z-this.z):Infinity;
    let tg=d<Math.max(far,9)?lk:null,line=null;
    // Use the same near edge as pick(). Beyond assist range, keep only the bearing of a reachable lock.
    const q=m.proj;
    if(!tg&&lk&&this.isP&&q&&(q.kind==='soul'||q.kind==='hook')&&G.hostile(this,lk)&&!lk.hid
        &&Math.abs(lk.y-this.y)<=2.6&&d-lk.r<=SHOT_OFFSET*this.s+q.sp*q.ttl+q.r
        &&!G.covered(this,lk)&&!G.ask('aimAhead',this,lk)){
      if(d-lk.r<=far)tg=lk;
      else if(shotFits(lk,shotY(this)))line=lk
    }
    if(!tg&&!line)tg=this.strikeTarget(far);
    this.tg=tg;const aim=tg||line;
    if(aim)this.aim=Math.atan2(aim.x-this.x,aim.z-this.z);else if(hyp(this.mx,this.mz)>.2)this.aim=Math.atan2(this.mx,this.mz);else this.aim=this.yaw;
    this.trail.m.material.uniforms.c.value.set(...hue(this,this.glow).map(v=>v*(this.isP?.5:.34)));
    let L=m.lun||0;if(tg&&L>0){const d=hyp(tg.x-this.x,tg.z-this.z)-tg.r-this.r-.5*this.s;L=m.lun>6&&this.mon?clamp(d+2.5,3,L):m.thru?clamp(d+tg.r*2+2.2,3,L):clamp(d,0,L+(this.isP?.4:0))}/* what comes at you covers seven tenths of what its table says: the fights were weighed on shorter steps */this.lun=this.mon&&L<=6?L*.7:L;
    if(m.jump){const to=tg&&hyp(tg.x-this.x,tg.z-this.z)<m.jump+1&&Math.abs(tg.y-this.y)<5?{x:tg.x-Math.sin(this.aim)*1.4*this.s,y:tg.y,z:tg.z-Math.cos(this.aim)*1.4*this.s}:{x:this.x+Math.sin(this.aim)*4,y:this.y,z:this.z+Math.cos(this.aim)*4};const g=G.ground(to.x,to.z,to.y,1.2,1.2);this.sj=g===null?{x:this.x,y:this.y,z:this.z}:{x:to.x,y:g,z:to.z};this.sj.x0=this.x;this.sj.y0=this.y;this.sj.z0=this.z}
    this.ringOff();if((this.boss||this.id==='drum'||this.id==='jiguan')&&m.shock&&!m.rings)this.ringOn(m,this.wt,(m.jump?this.sj:this).y);
    if(G.sfx)G.sfx.wind(this,m)}
  // a kneeling enemy in reach turns the attack button into a finishing blow
  victim(){let b=null,bd=1e9;if(this.isP)for(const o of list)if(o.state==='broken'&&!o.ex&&!o.dead&&o.mon&&Math.abs(o.y-this.y)<1.6){const d=hyp(o.x-this.x,o.z-this.z)-o.r;if(d<2.7&&d<bd&&!G.covered(this,o)){bd=d;b=o}}return b}
  // somebody who has not turned round. not the big ones with a name, nor what runs on four feet, nor a man in mid-swing
  mark(){let b=null,bd=1e9;if(this.isP&&(this.state==='free'||this.state==='evade'||this.state==='atk'&&this.tag==='D'||this.state==='blink'))for(const o of list)if(o.mon&&!o.boss&&!o.dead&&!o.gone&&!o.ex&&!(o.emerge>0)&&!o.def.nostab&&!o.def.quad&&Math.abs(o.y-this.y)<1.1&&o.state!=='broken'&&o.state!=='down'&&o.state!=='leap'&&!(o.state==='atk'&&o.t>o.wt*.55&&o.t<o.wt+o.mv.ac)){const dx=o.x-this.x,dz=o.z-this.z,d=hyp(dx,dz)-o.r;if(d>1.75||d>bd)continue;const a=Math.atan2(dx,dz);if(Math.abs(angDiff(o.yaw,a))>.86||Math.abs(angDiff(this.yaw,a))>1.5||G.covered(this,o))continue;bd=d;b=o}return b}
  stab(x){this.exec(x,1)}
  // one button, read by when it is pressed: behind him, after a block, out of a step, out of a sprint, or the next of the chain
  attack(n){if(!this.canCancel('atk'))return false;this.byP=n;const x=this.victim();if(x){this.exec(x);return true}{const y=this.mark();if(y){this.stab(y);return true}}
    const M=this.M,L=M.L,S=this.state,live=S==='atk'&&LT[this.tag]||this.cT>0;if(this.stam<=0)return false;let m,tag='L',ci=1;if(this.bkT>0&&M.B){m=M.B;tag='B'}else if(this.cnt>0){m=M.C;this.cnt=0;tag='C'}else if(S==='evade'&&this.ev!=='hop'){m=M.D;tag='D'}else if(S==='free'&&this.spT>0&&M.R){m=M.R;tag='R'}else{const L1=M.N&&this.near(2.5)?M.N:L;if(!live||this.chL!==L1)this.ci=this.ln=0;this.chL=L1;m=L1[this.ci%L1.length];ci=this.ci+1}if(tag!=='L')this.ln=0;this.ci=ci;this.spT=0;this.spend(m.st);this.begin(m,tag);return true}
  // held: after a light it branches at once, from standing it gathers
  heavy(){if(this.state==='charge')return true;if(!this.canCancel('atk'))return false;const x=this.victim()||this.mark();if(x){this.hU=1;x.state==='broken'?this.exec(x):this.stab(x);return true}if(this.stam<=0)return false;
    const M=this.M,n=this.state==='atk'&&LT[this.tag]||this.cT>0?this.ln:0;this.hU=1;this.ci=0;if(n>0&&M.K){const m=M.K[n>1?1:0];this.spend(m.st);this.begin(m,'K');return true}
    this.state='charge';this.t=0;this.cgL=0;this.cg=this.orb>0?Math.max(0,M.cf-.2):0;this.mv=null;this.tg=this.lock||this.strikeTarget(7);if(this.tg&&this.faceT==null)this.yaw=Math.atan2(this.tg.x-this.x,this.tg.z-this.z);G.sfx&&G.sfx.gather(this);return true}
  // the finger is still down while a light is being drawn back: turn it into the heavy one
  toHeavy(){if(this.state!=='atk'||this.tag!=='L'||this.t>=this.wt)return false;const c=this.ci;this.stam=Math.min(this.stM,this.stam+this.mv.st);this.state='free';this.cT=.1;if(this.heavy())return true;this.state='atk';this.ci=c;return false}
  near(R){const t=this.lock&&!this.lock.dead?this.lock:this.pick(R+1);return!!t&&hyp(t.x-this.x,t.z-this.z)-t.r<R}
  release(){G.sfx&&G.sfx.hush(this);this.chS=false;const M=this.M,f=clamp(this.cg/M.cf),m=this.cgL?M.H2:M.H;this.spend(m.st);this.cT=0;this.begin(this.cgL?m:{...m,wu:Math.max(.1,m.wu-this.cg),d:m.d*(1+.3*f),p:m.p*(1+.3*f)},this.cgL?'H2':'H');if(this.orb>0){this.orb--;this.mv={...this.mv,proj:{...this.mv.proj,d:this.mv.proj.d*1.3,p:this.mv.proj.p*1.2,r:this.mv.proj.r*1.15}}}if(this.cgL){G.sfx&&G.sfx.loose(this);G.shake(.12)}}
  // the weapon's other shape brings its own moves
  morph(f){this.form=f;this.M=f?this.M0.alt:this.M0}
  // the point that does the cutting, wherever the weapon keeps it
  tipAt(k,out){const w=this.rig.wi;return this.tie&&this.form?this.tie.at(k,out):this.rig.world(15,0,w.tip*k,(w.tz||0)*k,out)}
  // ---- unique skill on one button
  skill(){const k=this.id;
    if(k==='du')return G.gunUp(this);
    if(k==='shi'){if(!this.canCancel('dodge'))return false;if(this.stam<=0)return false;this.gOk=G.time-(this.gEnd??-9)>.35;this.stam-=5;this.stD=Math.max(this.stD,.25);this.state='guard';this.t=0;G.sfx&&G.sfx.raise(this);return true}
    if(k==='xun'){if(!this.canCancel('dodge')||!this.spend(12))return false;const t=this.lock||this.pick(5);if(t)this.yaw=Math.atan2(t.x-this.x,t.z-this.z);this.state='parry';this.t=0;this.pkd=0;G.sfx&&G.sfx.dodge(this);return true}
    if(k==='zhu'){if(!this.canCancel('dodge')||!this.spend(12))return false;const t=this.lock||this.pick(6);if(t)this.yaw=Math.atan2(t.x-this.x,t.z-this.z);this.state='ward';this.t=0;G.wardFx(this);G.sfx&&G.sfx.ward(this);return true}
    if(k==='jiang'){if(!this.canCancel('atk')&&this.state!=='charge'||!this.spend(this.M.S.st))return false;let m=this.M.S;if(this.tier>0)m={...m,far:15,proj:{...m.proj,ttl:.47}};this.begin(m,'S');return true}
    return false}
  // gone from in front of him, there behind him
  blink(){{if(!this.spend(this.tier>1?8:16))return false;const t=this.lock&&hyp(this.lock.x-this.x,this.lock.z-this.z)<9?this.lock:this.pick(7.5);let to=null;
      if(t){const a=t.mon&&t.state!=='broken'?t.yaw+PI:Math.atan2(t.x-this.x,t.z-this.z);for(const q of[0,.5,-.5,1,-1,1.6,-1.6]){const x=t.x+Math.sin(a+q)*(t.r+this.r+.75),z=t.z+Math.cos(a+q)*(t.r+this.r+.75),y=G.ground(x,z,t.y,1.2,1.2);if(y!==null&&!G.blocked(x,z,y)&&!G.barred(this,x,z)){to={x,y,z};break}}}
      if(!to){const a=hyp(this.mx,this.mz)>.2?Math.atan2(this.mx,this.mz):this.yaw;let d=5;for(;d>.6;d-=.5){const x=this.x+Math.sin(a)*d,z=this.z+Math.cos(a)*d,y=G.ground(x,z,this.y,1.2,1.6);if(y!==null&&!G.blocked(x,z,y)&&!G.barred(this,x,z)){to={x,y,z};break}}if(!to)to={x:this.x,y:this.y,z:this.z}}
      this.bk={x0:this.x,y0:this.y,z0:this.z,...to,t};this.state='blink';this.t=0;this.inv=.34;this.bkT=1;if(t&&t.ai&&t.ai.notice)t.ai.blind=.62;G.sfx&&G.sfx.dodge(this);return true}
    return false}
  ult(){if(this.res<100||!this.canCancel('atk')&&this.state!=='charge')return false;this.res=0;const k=this.id;G.ui.word(G.KIT[k].u,1);G.sfx&&G.sfx.ult(this);
    if(k==='zhu'||k==='shi'||k==='du'){this.begin(this.M.U,'U');if(k==='shi')this.inv=.5;return true}
    if(k==='jiang'){this.state='flash';this.t=0;this.fn=0;this.fT=0;this.inv=9;G.slow(.35,.3);return true}
    this.dbl=this.tier>2?12:8;this.mkClone();G.ringFx(this.x,this.y,this.z,.3,3,.6,this.glow,.6);return true}
  dodge(){if(!this.canCancel('dodge'))return false;{const b=this.buf;if(b&&b.a==='dodge'&&hyp(this.mx,this.mz)<.2&&hyp(b.mx,b.mz)>.4){this.mx=b.mx;this.mz=b.mz}}const st=hyp(this.mx,this.mz)>.2,again=this.state==='evade'&&this.ev==='step';const k=this.load===2?'heavy':this.load===1?'roll':st?'step':'hop',E=EV[k];if(!this.spend(E.c*this.b.dodge))return false;if(this.curse==='thread')this.stD=1.1;
    this.back=!st;this.da=st?Math.atan2(this.mx,this.mz):this.yaw+PI;this.ev=k;if(st&&(k==='roll'||k==='heavy'||this.faceT==null))this.yaw=this.da;this.state='evade';this.t=0;this.inv=E.i*(again?.9:1)*(this.curse==='eye'?1.25:1)*(1+(this.b.iv||0));if(this.ash>0){this.ash=0;G.burst(this.x,this.y+1,this.z,22,3,[.3,.29,.28],{life:.8,size:.2,kind:1,a:.7})}this.perf=false;this.side=Math.random()<.5?1:-1;G.dust(this.x,this.y,this.z,k==='step'?4:3,1.6,.5);G.sfx&&(k==='roll'||k==='heavy'?G.sfx.roll(this,k==='heavy'):G.sfx.dodge(this));return true}
  heal(){if(!this.canCancel('dodge')||this.heals<=0||this.hp>=this.hpM)return false;this.heals--;this.state='heal';this.t=0;this.did=0;G.sfx&&G.sfx.breath(this);return true}
  jump(to){const d=hyp(to.x-this.x,to.z-this.z);this.lp={x0:this.x,y0:this.y,z0:this.z,x1:to.x,y1:to.y,z1:to.z,T:to.T||.3+d*.03,hy:to.hy,drag:to.drag};this.state='leap';this.t=0}
  exec(x,bk){const E=this.E=bk?G.BSTAB[this.id]:G.EXEC[this.id];if(bk){const a=Math.atan2(x.x-this.x,x.z-this.z);if(x.sj){x.x=x.sj.x;x.y=x.sj.y;x.z=x.sj.z;x.sj=null;x.air=0}x.po=0;x.state='broken';x.t=0;x.brk=9;x.mv=null;x.trail.on=false;x.yaw=a;x.opn=0;x.vx=x.vz=0;if(x.ai&&x.ai.notice&&!x.ai.tg)x.ai.tg=this;G.sfx&&G.sfx.cut&&G.sfx.cut(x)}this.state='exec';this.t=0;this.hU=1;this.did=0;this.owe=0;this.xt=x;x.ex=true;x.xb=this;x.brk=Math.max(x.brk,x.t+E.T+.4);this.inv=E.T+.3;this.ln=this.ci=0;this.cnt=0;this.bkT=0;this.yaw=Math.atan2(x.x-this.x,x.z-this.z);this.trail.m.material.uniforms.c.value.set(...BRASS.map(v=>v*.6));if(this.isP)G.zoomTo(.7,E.T-.25)}
  // nearest hostile, biased toward facing or stick
  pick(R){let b=null,bs=1e9;const st=hyp(this.mx,this.mz)>.25,a=st?Math.atan2(this.mx,this.mz):this.yaw;for(const o of list){if(!G.hostile(this,o)||o.hid)continue;const dy=Math.abs(o.y-this.y);if(dy>2.6)continue;const d=hyp(o.x-this.x,o.z-this.z)-o.r;if(d>R)continue;const s=d+Math.abs(angDiff(a,Math.atan2(o.x-this.x,o.z-this.z)))*(st?2.2:1.1);if(s<bs&&(!this.isP||!G.covered(this,o))){bs=s;b=o}}return b}
  // knocked out of an attack by a block or a deflection
  opened(by,k=1,gun){if(this.dead)return;G.sfx&&G.sfx.opened(this);const a=Math.atan2(this.x-by.x,this.z-by.z);if(this.sj){this.x=this.sj.x;this.y=this.sj.y;this.z=this.sj.z;this.sj=null;this.air=0}this.trail.on=false;this.yaw=a+PI;this.kx=Math.sin(a)*2.2;this.kz=Math.cos(a)*2.2;
    if(!this.boss){const kx=this.kx,kz=this.kz;this.crack();this.kx=kx;this.kz=kz;this.opn=1;if(this.state==='down')this.dT=1.9;return}
    if(this.duel&&this.linked()){this.po+=44*k;this.poT=5;this.kx*=.5;this.kz*=.5;this.jv[0]-=7;this.jv[1]+=5;if(this.po>=this.poM){this.crack();this.opn=1}else if(gun){this.state='reel';this.t=.6;this.mv=null;this.ai.cut=1}return}
    if(this.ai&&this.ai.q)this.ai.q.length=0;this.po+=62*k;this.poT=4;if(this.po>=this.poM){this.crack();this.opn=1;return}this.state='reel';this.t=0;this.mv=null}
  // a blow with all of him behind it: turned, and he comes on. only his poise remembers
  shrug(k=1){if(this.dead)return;if(this.boss&&G.blowTold&&G.run&&G.run.R&&G.run.R.les&&G.run.R.les.pz)G.blowTold('ry','红光套着圈的招，弹开了他也不停');this.po+=(this.boss?44:46)*k;this.poT=5;this.jv[0]-=5;if(this.po>=this.poM){this.crack();this.opn=1}}
  // more of the same string is still to come
  linked(){return!!(this.boss&&this.state==='atk'&&this.ai&&this.ai.q&&this.ai.q.length)}
  // taken by the throat
  caught(by){this.state='held';this.t=0;this.hb=by;by.hv=this;this.trail.on=false;this.sj=null;this.air=0;this.vx=this.vz=this.kx=this.kz=0;this.ln=this.ci=0;G.sfx&&G.sfx.hit(this,20,30);G.shake(.3);G.vib(40);setTimeout0(()=>{if(!by.dead&&this.state==='held')by.begin(by.M.T,'L')})}
  // the parry of someone who has all the time in the world
  parried(by,dx,dz,d,p){this.state='bguard';this.t=0;this.mv=null;this.hp=Math.max(1,this.hp-d*.1);this.po+=p*.3;this.poT=3;this.barT=5;this.kx=dx*1.4;this.kz=dz*1.4;// steel on steel: both stop for a moment where the two edges cross, and it flies from there
    const T=by.gapTo&&!by.def.quad&&by.state==='atk'&&by.mv&&by.mv.re>0?by.tipAt(.72,A1):null,hx=T&&hyp(T.x-this.x,T.z-this.z)<1.9?(T.x+this.x-dx*.55)/2:this.x-dx*.7,hz=T&&hyp(T.x-this.x,T.z-this.z)<1.9?(T.z+this.z-dz*.55)/2:this.z-dz*.7,hy=T?clamp(T.y,this.y+.8,this.y+1.6*this.s):this.y+1.2*this.s,W=[2.6,2.1,1.2];
    G.burst(hx,hy,hz,26,9,W,{life:.42,size:.13,kind:3,g:7});G.burst(hx,hy,hz,10,4,BRASS,{life:.3,size:.09,kind:3});G.spark(hx,hy,hz,0,0,0,.09,1.0,W,0);G.light(hx,hy,hz,BRASS,7,.18,1.3);this.hs=this.hsA=.06;by.hs=Math.max(by.hs,.06);by.hsA=.06;if(by.isP){G.shake(.12);G.vib(14)}this.jv[0]-=2.2;G.sfx&&G.sfx.block(this);if(this.po>=this.poM){this.crack(dx,dz);return 1}this.ai.guarded&&this.ai.guarded(by);return 4}
  // the moment every deflection shares, whoever does it and with whatever
  turned(by,dx,dz,o,res){this.res=Math.min(100,this.res+res*this.b.res);this.stam=Math.min(this.stM,this.stam+18);G.sfx&&G.sfx.parry(this);const hx=this.x-dx*.7,hz=this.z-dz*.7;const lk=!o.proj&&by.duel&&by.linked();G.burst(hx,this.y+1.3,hz,22,9,BRASS,{life:.38,size:.11,kind:3});G.spark(hx,this.y+1.3,hz,0,0,0,.16,2.6,BRASS,0);G.light(hx,this.y+1.3,hz,BRASS,6,.22,1.1);lk?G.slow(.25,.07):G.slow(.16,.2);G.shake(lk?.2:.26);this.give();G.vib(26);if(!o.proj){this.gv?by.shrug():by.opened(this);by.pry(this)}if(this.tier>1&&(this.id==='xun'||this.id==='shi'))this.ripple(by,34)}
  recoil(n){if(this.dead)return;this.po+=n;this.poT=3;if(this.po>=this.poM){this.crack();return}if(!this.boss){this.state='hurt';this.t=0;this.hT=.75}else this.hs=Math.max(this.hs,.18)}
  // the ring of a clean deflection, for those who have learned it
  ripple(not,p){G.ringFx(this.x,this.y,this.z,.4,4,.45,BRASS,.5);for(const o of list)if(o!==not&&G.hostile(this,o)&&Math.abs(o.y-this.y)<2){const dx=o.x-this.x,dz=o.z-this.z,d=hyp(dx,dz)||1;if(d-o.r<3.8&&!G.barred(this,o.x,o.z,o.y,.5))o.hurt(5*this.b.dmg,p,this,dx/d,dz/d,{shock:1,quiet:1})}}
  // four legs have no knee to put down: over it goes, and up again. nobody finishes a dog
  fell(T,dx=0,dz=0){this.po=0;this.opn=0;this.state='down';this.prn=0;this.t=0;this.dT=T;this.flG=T+1.3;this.pop=.34;this.sj=null;this.air=0;this.mv=null;this.gunN=0;this.kx=dx*3;this.kz=dz*3;this.trail.on=false;G.sfx&&G.sfx.brk(this);G.burst(this.x,this.y+.7*this.s,this.z,14,5,BRASS,{life:.45,size:.09,kind:3});G.dust(this.x,this.y,this.z,8,2,.7)}
  // two clean answers open a great one up, whatever his poise says. a string of blows counts once
  pry(by){if(!this.boss||!by||!by.isP||this.dead||this.gone||this.state==='broken'||G.time-(this.pzT||-9)<1.5){if(this.boss&&by&&by.isP&&!this.dead&&!this.gone&&this.state!=='broken'&&G.time-this.pzT>.12&&G.run&&G.run.boss===this)G.ui.nail(1);/* too soon after the last one: seen, not counted */return}this.pzT=G.time;this.pz=(this.pz||0)+1;if(this.pz<2){G.run&&G.run.pried&&G.run.pried(this);return}if(this.sj){this.x=this.sj.x;this.y=this.sj.y;this.z=this.sj.z;this.sj=null;this.air=0}if(this.ai&&this.ai.q)this.ai.q.length=0;this.mv=null;this.crack();this.opn=1;G.ui.word('破绽')}
  // struck in the middle of a jump: he drops where he is, or if there is nothing under him, where he was going
  unjump(){const j=this.sj;if(j&&this.air>0){const g=G.ground(this.x,this.z,j.y,1.4,1.4);if(g===null){this.x=j.x;this.z=j.z}this.y=g??j.y;this.dpv=.01;this.air=0}this.sj=null}
  crack(dx=0,dz=0){if(this.def.quad&&!this.def.box&&!this.boss){this.fell(1.5,dx,dz);return}this.po=0;this.ex=false;this.opn=0;this.state='broken';this.t=0;this.unjump();this.gunN=0;this.brk=this.boss?4.4:this.mon?2.8:1.05;this.kx=dx*2.4;this.kz=dz*2.4;this.trail.on=false;G.sfx&&G.sfx.brk(this);G.burst(this.x,this.y+1.2*this.s,this.z,16,6,BRASS,{life:.5,size:.1,kind:3});G.ringFx(this.x,this.y,this.z,.3,2.2*this.s,.5,BRASS,.35);if(this.boss)G.slow(.3,.35)}
  // returns 0 none, 1 hit, 2 evaded, 3 deflected, 4 blocked
  hurt(d,p,by,dx,dz,o={}){
    if(this.dead||this.gone||this.state==='held'&&!o.thrown)return 0;if(this.mon&&by&&by.isP&&G.run){if(G.run.idleBoss(this)){if(!G.run.poke(this,by))return 0}else if(!this.boss&&this.ai&&this.ai.hitBy)this.ai.hitBy(o)}if(this.hid){this.ai.wake('hit');d*=1.6;p=999}const S=this.state,gr=o.grab,EY=this.curse==='eye'?1.4:1,/* what can be done about this blow, see blow.js */gv=this.gv=by&&by.mon&&!o.proj?o.gd??(by.state==='atk'&&by.mv?G.grade(by.mv):0):0;
    // he opens his mouth, and whatever it was is gone: blade, dart or the shaking of the ground
    if(S==='ward'&&this.t<(this.tier>0?.54:.43)*Math.min(EY,1.25)&&by&&!gr){this.give();if(gv<2){if(!o.proj&&by.def.quad&&!by.boss)by.opened(this);else if(by.duel)by.recoil(34);if(!o.proj)by.pry(this)}this.orb=Math.min(3,this.orb+1);this.cnt=1.3;this.state='free';this.inv=.3;this.res=Math.min(100,this.res+22*this.b.res);this.stam=Math.min(this.stM,this.stam+20);if(this.tier>1)this.hp=Math.min(this.hpM,this.hp+this.hpM*.07);G.swallowFx(this,this.x-dx*.7,this.y+1.25,this.z-dz*.7);G.sfx&&G.sfx.swallow(this);G.slow(.22,.18);G.shake(.2);G.vib(24);if(this.isP)G.ui.word('吞下');return 5}
    // slipping through the blow itself, not merely away from it
    if(S==='blink'&&this.t<.17*EY&&by&&!gr&&!o.shock&&!o.proj&&!this.bpf&&gv<2){this.bpf=1;this.turned(by,dx,dz,o,18);this.bkT=1.4;if(this.isP)G.ui.word('看破');return 3}
    if(this.inv>0||S==='leap'&&!o.air){if(S==='evade'&&this.t<.24*EY&&!this.perf&&by&&!o.quiet){this.perf=true;this.give();this.res=Math.min(100,this.res+16*this.b.res);this.stam=Math.min(this.stM,this.stam+16);if(this.isP){G.slow(.45,.22);G.ui.word('险避');G.run?.rush?.study?.slip();G.run?.recording?.mark('dodge',o.source||by.lm)}G.ringFx(this.x,this.y,this.z,.3,2.4,.4,[.5,1.4,1.7],.35);G.sfx&&G.sfx.perfect(this)}return 2}
    if(gr){this.caught(by);return 1}
    // sheathed and still: whoever strikes first is answered before the blow arrives
    if(S==='stance'&&by&&!o.shock&&!o.exec){this.ai.counter(by);return 2}
    const fa=Math.abs(angDiff(this.yaw,Math.atan2(-dx,-dz)));
    if(this.duel&&by&&by.isP&&!o.exec&&!o.shock&&(S==='free'||S==='bguard')&&fa<1.35){if(p<(o.proj?46:36))return this.parried(by,dx,dz,d,p);this.state='reel';this.t=.45}
    // a hand reaching out is the one thing that can be beaten back. anybody's great blow does it, whatever it weighs
    if((this.boss||this.def.box)&&S==='atk'&&this.mv.grab&&this.t<this.wt&&by&&(p>=34||by.isP&&(by.tag==='H'||by.tag==='H2'))&&!o.exec){this.state='reel';this.t=0;this.mv=null;this.po+=40;this.poT=4;if(this.ai.q)this.ai.q.length=0;G.sfx&&G.sfx.opened(this);if(by.isP)G.ui.word('打断')}
    if((S==='parry'&&this.t<(this.tier>0?.34:.26)*EY||S==='atk'&&this.tag==='S'&&this.t<.24*EY&&this.M.S)&&fa<1.5&&by&&!o.shock&&!gr){if(gv>1){if(this.isP)G.ui.word('弹不开')}else{this.cnt=1.1;this.pT=S==='atk'?.3:0;this.state='free';this.inv=.3;this.turned(by,dx,dz,o,22);if(S==='atk'&&this.isP)G.ui.word('缠住');return 3}}
    if(S==='guard'&&fa<1.3&&by&&this.t>.03){const ok=this.gOk&&this.t<.22*EY&&gv<2;let c=ok?0:(p*.6+d*.32)*(this.tier>0?.75:1);this.stam-=c;this.stD=.7;this.cnt=.75;this.gT=.22;const hx=this.x-dx*.7,hz=this.z-dz*.7;this.kx=dx*(ok?.6:1+p*.045);this.kz=dz*(ok?.6:1+p*.045);G.burst(hx,this.y+1.1,hz,ok?18:8,ok?8:5,BRASS,{life:.3,size:.09,kind:3});G.light(hx,this.y+1.1,hz,BRASS,6,.2,1.1);G.shake(ok?.2:.12+p*.002);G.vib(18);this.hs=.05;
      this.give();if(ok){this.res=Math.min(100,this.res+20*this.b.res);G.sfx&&G.sfx.parry(this);G.slow(.3,by.duel?.08:.14);if(!o.proj){gv&&!by.boss?by.shrug():by.def.quad&&!by.boss?by.opened(this):by.duel&&!by.linked()&&!gv?by.opened(this,.7):by.recoil(by.boss?38:46);by.pry(this)}if(this.tier>1)this.ripple(by,34)}else{G.sfx&&G.sfx.block(this);this.res=Math.min(100,this.res+4*this.b.res);this.hp=Math.max(1,this.hp-d*.08*(1-this.dr));if(this.stam<=0){this.stam=0;this.crack(dx,dz);G.ui.word('钟盾被砸开')}}return 4}
    // the white umbrella: light blows slide off it, a heavy one turns it inside out
    if(this.up>.5&&by&&!o.exec&&!o.pierce&&fa<1.2&&S!=='broken'&&S!=='atk'){this.gN++;this.barT=5;if(p<36&&!(o.shock&&p>25)){this.hp=Math.max(1,this.hp-d*.08);this.po+=p*.3;this.poT=2.4;this.kx=dx*1.2;this.kz=dz*1.2;this.jv[0]-=4;G.burst(this.x-dx*.7,this.y+1.2,this.z-dz*.7,9,4,[1.5,1.5,1.4],{life:.3,size:.09,kind:3});G.sfx&&G.sfx.block(this);if(this.po>=this.poM)this.crack(dx,dz);return 4}this.up=0;this.umb=1.6;G.burst(this.x-dx*.6,this.y+1.3,this.z-dz*.6,16,5,[.9,.88,.8],{life:.8,size:.16,kind:1,a:.9})}
    // the coffin on his back takes what comes from behind
    if(this.def.coffin&&by&&!o.exec&&!o.shock&&fa>2.1){d*=.25;p*=.5;G.burst(this.x-dx*.6,this.y+1.3,this.z-dz*.6,8,4,[.7,.5,.35],{life:.4,size:.12,kind:1,a:.9});G.sfx&&G.sfx.block(this)}
    if(this.isP){if(this.b.hurt)d*=1+this.b.hurt;if(this.b.tear&&this.hp<this.hpM*.3)d*=1-this.b.tear}if(this.isP&&this.curse==='rite')d*=1.3;if(this.isP&&this.curse==='eye')d*=1.2;
    if(this.isP&&by&&by.lord&&by.def.quad){if(G.time-(this.dogT||-9)<1.2)p=0;else if(p>0)this.dogT=G.time}
    let front=false;if(this.mon&&this.def.shield&&S!=='broken'&&!o.exec&&!(S==='atk'&&this.t>this.wt*.7)&&fa<1.05&&!o.pierce){front=true;d*=.22;if(this.def.base&&p>=62){front=false;d*=2.4;this.po+=20;if(S==='free'){this.state='reel';this.t=.3}if(by&&by.isP)G.ui.word('砸开')}p*=.7}
    // the one with the lamp needs quiet to finish a word
    if(this.def.soft&&S==='atk'&&this.t<this.wt&&p>=8&&by&&!o.exec){this.state='reel';this.t=.25;this.mv=null;this.trail.on=false;if(this.ai.q)this.ai.q.length=0;if(by.isP)G.ui.word('打断')}
    if((S==='broken'||S==='reel'||S==='down'&&this.def.quad)&&!o.exec)d*=1.35;d*=1-this.dr;if(this.iron>0)d*=.7;this.hp-=d;if(this.floor&&this.hp<this.floor)this.hp=this.floor;if(!this.def.paper&&(this.vis||this.isP))G.flakes(this.x-dx*.2,this.y+1.15*this.s,this.z-dz*.2,Math.round(clamp(d*.32,4,18)),dx,dz,2.6+Math.min(3,p*.05),this.s,this.y+.03);this.lastBy=by||this.lastBy;this.lastT=G.time;if(!this.boss)this.flash=1;else if(!(G.time-this.flT<.22)){this.flash=.36;this.flT=G.time}this.hurtT=.35;this.barT=5;if(this.isP&&G.run)G.run.took=(G.run.took||0)+d;
    if(by&&!by.mon){by.res=Math.min(100,by.res+(o.shock?2.2:4.4)*by.b.res*(p>30?1.5:1));by.dealt+=d;if(by.isP)G.run&&G.run.onHit(by,this,d,o)}
    if(this.hp<=0&&this.rev>0&&this.isP){this.rev=0;if(G.run.rush)G.run.rush.m.lamp=2;this.hp=this.hpM*.35;this.inv=1.6;this.state='free';this.mv=null;G.ui.word('灯没灭',1);G.ringFx(this.x,this.y,this.z,.4,6,1,[2,1.4,.5],1.2);G.light(this.x,this.y+1.4,this.z,[2.4,1.6,.6],14,.8,2.4);G.slow(.2,.7);G.sfx&&G.sfx.bell&&G.sfx.bell(this);return 1}
    // A travelling wave or arrow keeps the name of the move that launched it.
    if(this.isP&&d>0){this.lastMove=o.source||by?.lm;G.journal.hit(by,this.lastMove,this.hp<=0);G.run?.rush?.study?.hit(by,this.lastMove);G.run?.recording?.mark('hurt',this.lastMove)}
    if(this.hp<=0){this.die(by,dx,dz);return 1}
    if(this.isP){ // the player's poise is a pool that armour fills
      this.poD=3.2;/* steady from a third of the way into the swing until it has landed, and open again while he gets over it */const armor=this.iron>0?999:S==='atk'?this.ap*(this.t<this.wt*.3?.5:this.tag==='U'||this.t<this.wt+this.mv.ac/this.sp+.05?1:0):S==='charge'?G.apOf(this.id,'G'):0;const eat=Math.max(0,p-armor);this.poC-=eat;
      if(!o.thrown&&(this.poC>0&&(S!=='heal'||this.sheet&&this.sheet.hh)||armor>=p)){this.held=1;this.flash=.5;if(!(G.time-this.hwT<1.4)){this.hwT=G.time;G.ui.word('扛住')}G.sfx&&G.sfx.hold(this);G.sfx&&G.sfx.hit(this,d*.6,p);return 1}
      this.poC=this.poB;this.poE=G.time;/* full again at once, but he has to see that it ran out */const big=p>=44;this.wince(dx,dz,o.dir,p);G.kick(dx,dz,big?.55:.32,big?1:.5);this.state=big?'down':'hurt';this.t=0;this.hT=.38;this.unjump();this.kx=dx*(big?7.5:1.6+p*.05);this.kz=dz*(big?7.5:1.6+p*.05);if(big){this.yaw=Math.atan2(-dx,-dz);this.dT=1.2}this.trail.on=false;G.sfx&&G.sfx.hit(this,d,p);return 1}
    this.wince(dx,dz,o.dir,o.exec?40:front?p*.4:p);if(!o.exec){this.po+=p;if(this.eyeO&&by&&by.isP&&by.tag==='H2'&&!o.shock&&!o.echo&&!(this.eyeT>0)){this.eyeT=12;this.po=this.poM;G.ui.word('刺中天眼')}this.poT=this.boss?4.5:2.6;if(this.def.quad&&!this.boss&&this.flG>0)this.po=Math.min(this.po,this.poM-1);if(this.po>=this.poM&&S!=='broken'&&S!=='leap')this.crack(dx,dz);
      else if(o.kd&&!this.boss&&this.id!=='drum'&&!front&&S!=='broken'&&S!=='leap'&&S!=='down'&&!(this.flG>0)){this.state='down';this.prn=0;this.t=0;this.dT=1.15;this.flG=2.6;this.pop=o.kd>1?1.05:.22;this.sj=null;this.yaw=Math.atan2(-dx,-dz);this.kx=dx*(o.kd>1?5:2.2);this.kz=dz*(o.kd>1?5:2.2);this.trail.on=false}
      else if(!this.boss&&!(S==='atk'&&(!this.mv||this.mv.armor))&&!front&&S!=='broken'&&S!=='leap'){ // small enemies flinch, but not forever
        if(this.flG>0){}else if(p>=6&&!(S==='atk'&&this.t>this.wt*.5&&p<(this.def.ap||18))){this.state='hurt';this.t=0;this.hT=p>=26?.5:.34;this.kx=dx*(1.4+p*.05);this.kz=dz*(1.4+p*.05);if(++this.flN>=3){this.flN=0;this.flG=1.4}}}}
    if(front){G.sfx&&G.sfx.block(this);G.burst(this.x-dx*.6,this.y+1.2,this.z-dz*.6,8,5,[2,1.5,.7],{life:.25,size:.09})}else G.sfx&&G.sfx.hit(this,d,p);
    return 1}
  // which way the blow throws a body: a pose for those it stops, a jolt for everybody
  wince(dx,dz,dir,p){const D=dir||[dx,0,dz],c=Math.cos(this.yaw),s=Math.sin(this.yaw),lx=D[0]*c-D[2]*s,lz=D[0]*s+D[2]*c,k=clamp(.45+p/55,.45,1.3)*(this.boss?.5:1);this.hitP=G.hurtPose(lx*k,lz*k,(D[1]||0)*k);const v=this.jv,q=(this.boss?7:6.5)*k;/* a light blow turns a big one's shoulders by three or four degrees: seen, and no more */v[0]+=lz*q-(D[1]||0)*q*-.5;v[1]+=lx*q*1.1;v[2]-=lx*q*.9;for(let i=0;i<3;i++)v[i]=clamp(v[i],-14,14)}
  die(by,dx,dz){if(by&&by.isP&&!this.ex&&!this.boss){G.slow(.32,.13);G.shake(.2)}this.dead=true;this.state='dead';this.t=0;this.hp=0;this.ash=0;if(this.def.paper)G.burnAt(this,1);else G.flakes(this.x,this.y+1.1*this.s,this.z,this.boss?60:26,dx*.5,dz*.5,2.4,this.s*1.15,this.y+.03);this.kx=dx*3.5;this.kz=dz*3.5;this.sj=null;this.trail.on=false;this.sprint=false;G.run&&G.run.onDeath(this,by);G.sfx&&G.sfx.die(this)}
  // ---- a second self that repeats every move a third of a second late
  // his master is down: the dog lies beside him
  lieDown(q){if(this.def.mute&&!q){this.ai.mourn=1;this.still=1;if(this.state!=='free'){this.state='free';this.mv=null;this.trail.on=false}return}if(q){this.dead=true;this.state='rest';this.mv=null;return}this.dead=true;this.state='dead';this.t=-1.4;this.mv=null;this.trail.on=false;this.vx=this.vz=0;this.lay=0}
  mkClone(){if(this.clone)return;const c=G.makeChar(this.id,this.palK,1);c.mesh.userData.uTone.value=.25;c.mesh.userData.uRim.value.set(.5,2.4,1.5);c.mesh.userData.uDis.value=.28;c.mesh.castShadow=false;G.scene.add(c.mesh);this.clone={m:c.mesh,h:[],i:0}}
  dropClone(){if(this.clone){G.scene.remove(this.clone.m);this.clone=null}}
  cloneTick(dt){const c=this.clone,u=this.own.uB.value,n=u.length;if(!c)return;const f=new Float32Array(n*4+1);for(let i=0;i<n;i++){f[i*4]=u[i].x;f[i*4+1]=u[i].y;f[i*4+2]=u[i].z;f[i*4+3]=u[i].w}f[n*4]=G.time;c.h.push(f);while(c.h.length>2&&c.h[1][n*4]<=G.time-.32)c.h.shift();const q=c.h[0],v=c.m.userData.uB.value,a=G.camYaw||0,ox=Math.cos(a)*.85,oz=-Math.sin(a)*.85;for(let i=0;i<n;i++)v[i].set(q[i*4],q[i*4+1],q[i*4+2],q[i*4+3]+(i%3===0?ox:i%3===2?oz:0));c.m.userData.uDis.value=this.dbl<.6?lerp(.95,.28,this.dbl/.6):.28;if(this.vis&&Math.random()<dt*30)G.spark(this.x+ox+(Math.random()-.5)*.6,this.y+Math.random()*1.7,this.z+oz+(Math.random()-.5)*.6,0,.6,0,.5,.1,[.3,1.6,1],0)}
  // ---- per frame
  tick(dt){
    if(this.hs>0){this.hs-=dt;this.pose(0.0001);return}this.hsA=0;
    if(this.chS!==(this.state==='charge')){if(this.chS&&G.sfx)G.sfx.hush(this);this.chS=!this.chS}
    this.t+=dt;this.inv-=dt;this.cT-=dt;this.bT-=dt;this.cnt-=dt;this.bkT-=dt;this.hurtT-=dt;this.flG-=dt;if(this.rl>0){if(this.rlS&&this.rl<=.92){this.rlS=0;if(this.isP&&G.sfx)G.sfx.load(this)}this.rl-=dt}if(this.sprint)this.spT=.34;else this.spT-=dt;if(this.barT>0)this.barT-=dt;if(this.iron>0)this.iron-=dt;if(this.dbl>0&&(this.dbl-=dt)<=0)this.dropClone();this.poT=(this.poT||0)-dt;if(this.rite>0)this.rite-=dt;if(this.umb>0)this.umb-=dt;if(this.eyeT>0)this.eyeT-=dt;if(this.ash>0){this.ash-=dt;if(this.vis&&Math.random()<dt*22)G.spark(this.x+(Math.random()-.5)*.6,this.y+.4+Math.random()*1.2,this.z+(Math.random()-.5)*.6,0,.3,0,.8,.16,[.34,.32,.3],1,{a:.55,dr:.4})}if(this.poT<0)this.po=Math.max(0,this.po-(this.boss?14:30)*dt);if((this.poD-=dt)<0&&this.poC<this.poB)this.poC=Math.min(this.poB,this.poC+this.poB*1.6*dt);
    const S0=this.state;if((this.stD-=dt)<0&&this.stam<this.stM)this.stam=Math.min(this.stM,this.stam+(S0==='free'?44:S0==='guard'?15:24)*this.b.rg*dt*(this.inFog?.5:1));if(this.stam>this.stM*.3)this.tired=false;
    const kd=Math.exp(-7*dt);if(Math.abs(this.kx)+Math.abs(this.kz)>.05&&this.state!=='leap'){G.walk(this,this.kx*dt,this.kz*dt,this.r);this.kx*=kd;this.kz*=kd}
    if(this.buf&&this.bT>0){const b=this.buf;if(this[b.a](b.o))this.buf=null}else this.buf=null;
    const ml=Math.min(1,hyp(this.mx,this.mz));let tvx=0,tvz=0;const S=this.state,go=S==='free'||S==='heal'||S==='guard'||S==='charge';
    if(this.sprint&&(S!=='free'||ml<.4||this.tired))this.sprint=false;
    if(go){let k=S==='heal'?.4:S==='guard'?.46:S==='charge'?.3:1;if(this.sprint){k*=1.42;this.stam-=G.inFight()?11*dt:0;this.stD=.35;if(this.stam<=0){this.stam=0;this.tired=true}}const f=this.sprint?null:this.faceT??(S==='charge'&&this.tg&&!this.tg.dead?Math.atan2(this.tg.x-this.x,this.tg.z-this.z):null);if(this.isP&&f!=null&&ml>.2&&S==='free'){k*=lerp(.8,.96,clamp(Math.cos(angDiff(f,Math.atan2(this.mx,this.mz)))*.5+.5))}
      const sp=this.def.sp*this.b.sp*k*(this.inFog&&!this.mon?.86:1);if(ml>.12){tvx=this.mx/Math.max(ml,1e-3)*sp*Math.max(.35,ml);tvz=this.mz/Math.max(ml,1e-3)*sp*Math.max(.35,ml);this.yaw=dampAng(this.yaw,f!=null?f:Math.atan2(this.mx,this.mz),this.def.turn??(this.boss?3:this.mon?7:15),dt)}else if(f!=null)this.yaw=dampAng(this.yaw,f,this.def.turn??(this.boss?3:this.mon?7:13),dt);
      if(S==='heal'){if(this.t>G.HEAL_AT&&!this.did){this.did=1;this.hp=Math.min(this.hpM,this.hp+this.hpM*(this.def.hk||.45)*(this.curse==='shade'?.67:1));G.burst(this.x,this.y+1,this.z,14,1.6,[.6,1.6,1.2],{life:.9,size:.13,up:1.4});G.ringFx(this.x,this.y,this.z,.2,1.8,.6,[.5,1.4,1],.3)}if(this.t>1.02)this.state='free'}
      if(S==='charge')this.tickCharge(dt);
      if(S==='guard'&&!this.hold){this.state='free';this.gEnd=G.time}}
    this.guardK=damp(this.guardK,S==='guard'?1:0,S==='guard'?26:12,dt);this.gT=(this.gT||0)-dt;
    const k=S==='free'?13:20;this.vx=damp(this.vx||0,tvx,k,dt);this.vz=damp(this.vz||0,tvz,k,dt);
    if(go){if(hyp(this.vx,this.vz)>.08){const px=this.x,pz=this.z;G.walk(this,this.vx*dt,this.vz*dt,this.r);this.mvd=hyp(this.x-px,this.z-pz)/dt}else this.mvd=0}
    if(S==='atk')this.tickAtk(dt);if(this.rng&&this.state!=='atk')this.ringOff();
    else if(S==='evade'){const E=EV[this.ev],D=E.T,rl=this.ev==='roll'||this.ev==='heavy',L=E.L*((this.id==='xun'||this.id==='zhu')&&!rl?1.12:1),q=u=>rl?1-Math.pow(1-clamp(u/.86),1.5):1-Math.pow(1-clamp((u-.05)/.8),2);const u0=q((this.t-dt)/D),u1=q(this.t/D);G.walk(this,Math.sin(this.da)*L*(u1-u0),Math.cos(this.da)*L*(u1-u0),this.r*.6);if(this.faceT!=null&&!rl)this.yaw=dampAng(this.yaw,this.faceT,16,dt);
      const h=rl?.26*D:D*.75;if(this.t>h&&this.t-dt<=h){G.dust(this.x,this.y,this.z,this.ev==='heavy'?9:4,this.ev==='heavy'?2.4:1.4,.55);if(rl&&G.sfx)G.sfx.thump(this,this.ev==='heavy');if(this.ev==='heavy')G.shake(.12)}if(this.t>D){this.state='free';this.vx=this.vz=0}}
    else if(S==='parry'){const W=this.tier>0?.36:.28;if(this.t>W&&this.hold&&this.isP&&!this.pkd){if(!this.blink())this.pkd=1}else if(this.t>.5){this.state='free';this.pkd=0}}
    else if(S==='ward'){if(this.t>.58)this.state='free'}
    else if(S==='gun')G.gunTick(this,dt)
    else if(S==='blink'){const b=this.bk,u=EASE.io(clamp(this.t/.2));const nx=lerp(b.x0,b.x,u),nz=lerp(b.z0,b.z,u);if(this.vis){for(let i=0;i<3;i++)G.spark(nx+(Math.random()-.5)*.5,this.y+.3+Math.random()*1.4,nz+(Math.random()-.5)*.5,0,.3,0,.4,.14,[.3,1.7,1],0)}this.x=nx;this.z=nz;this.y=lerp(b.y0,b.y,u);if(b.t&&u>.6)this.yaw=Math.atan2(b.t.x-this.x,b.t.z-this.z);this.own.uDis.value=Math.sin(clamp(this.t/.24)*PI)*.8;if(this.t>.26){this.own.uDis.value=0;this.state='free';this.vx=this.vz=0}}
    else if(S==='flash')this.tickFlash(dt);
    else if(S==='exec'){const x=this.xt,a=Math.atan2(x.x-this.x,x.z-this.z);const E=this.E,q=this.xq=execQ(this,x),big=q.big;if(this.did===0||x.boss)this.yaw=dampAng(this.yaw,a,20,dt);if(E.back&&!x.dead)x.yaw=this.yaw;if(x.mtd&&this.t<E.hits[0][0]){ // not in front of the horse's teeth: round to its shoulder
        const rl=angDiff(x.ho.yaw,Math.atan2(this.x-x.x,this.z-x.z));if(Math.abs(rl)<1.05){const l=hyp(this.x-x.x,this.z-x.z),w=x.ho.yaw+rl+(rl<0?-1:1)*Math.min(1.05-Math.abs(rl),dt*7);G.walk(this,x.x+Math.sin(w)*l-this.x,x.z+Math.cos(w)*l-this.z,this.r*.5)}}
      if(this.t<E.hits[0][0]){const d=hyp(x.x-this.x,x.z-this.z)-(x.r+this.r+E.dist*(x.boss?1.1:1)+(x.def.quad?.5:0)+(x.def.xr||0));{const q=Math.min(1,dt*22);G.walk(this,Math.sin(a)*d*q,Math.cos(a)*d*q,this.r*.5)}}
      while(this.did<E.hits.length&&this.t>=E.hits[this.did][0]){const i=this.did++,H=E.hits[i],fin=this.did===E.hits.length,dx=Math.sin(a),dz=Math.cos(a),fy=x.boss?1.1:H[2],hx=x.x-dx*x.r*.6,hy=x.y+fy*Math.min(1.9,x.s),hz=x.z-dz*x.r*.6;let d=this.M.X*(E.X||1)*this.b.dmg*(1+(this.b.xd||0))*(x.boss?2.45:1)*H[1]+this.owe;this.owe=0;if(!fin&&d>=x.hp){this.owe=d-(x.hp-1);d=Math.max(0,x.hp-1)}
        if(!x.dead){x.hurt(d,0,this,dx,dz,{exec:fin?2:1});if(x.boss&&this.isP)G.ui.bossHit(d)}G.burst(hx,hy,hz,fin?30:12,fin?10:6,BRASS,{life:.5,size:fin?.14:.1,dx:dx*3,dz:dz*3,kind:3});G.spark(hx,hy,hz,0,0,0,fin?.13:.1,fin?1.35:1.1,BRASS.map(v=>v*.8),0);x.flash=fin?.4:.3;G.light(hx,hy,hz,BRASS,fin?5.5:4.5,fin?.24:.14,fin?.62:.45);G.slow(fin?.1:.25,fin?.2:.07);G.shake(fin?.55:.22);G.vib(fin?70:20);G.sfx&&G.sfx.fin(this,x,i,fin);if(fin)this.res=Math.min(100,this.res+18*this.b.res);E.on&&E.on(this,x,i,hx,hy,hz);{const Z=G.vicOf(x);Z&&Z.on&&Z.on(x,this,i,fin)}
        if(fin&&!x.dead){x.po=0;x.kx=dx*E.kb;x.kz=dz*E.kb;x.brk=x.boss?x.t+.9:x.t+9}}
      E.tick&&E.tick(this,x,this.t,dt);{const Z=G.vicOf(x);Z&&Z.tick&&!x.dead&&Z.tick(x,this.t,E.hits,dt)}
      if(this.did===E.hits.length&&!x.dead&&!x.boss&&x.ex&&this.t>E.hits[E.hits.length-1][0]+.36){x.ex=false;x.xb=null;x.state='down';x.prn=E.back&&x.id!=='drum'?1:0;x.dT=1.5;x.t=.33;x.pop=0;x.pop2=0}
      if(this.t>E.T){this.state='free';this.E=null;const Z=G.vicOf(x);Z&&Z.end&&Z.end(x)}}
    else if(S==='leap'){const l=this.lp,u1=clamp(this.t/l.T),u=l.ease?EASE.io(u1):u1;this.x=lerp(l.x0,l.x1,u);this.z=lerp(l.z0,l.z1,u);this.y=lerp(l.y0,l.y1,u)+(this.walkThru?-(l.sag||0)*Math.sin(u*PI):Math.sin(u*PI)*(l.hy??.7));this.air=1-Math.abs(u-.5)*2;if(u>=1){this.x=l.x1;this.y=l.y1;this.z=l.z1;this.air=0;G.dust(this.x,this.y,this.z,6,2,.6);if(this.mon&&!this.flyP){this.state='hurt';this.t=0;this.hT=.6}else this.state='free'}}
    else if(S==='held'){const h=this.hb;if(!h||h.dead||h.state==='broken'||h.state==='reel'||this.t>.25&&!(h.mv&&h.mv.thr)||this.t>2.4){this.state='free';this.hb=null;const g=G.ground(this.x,this.z,this.y,3,3);if(g!==null)this.y=g}else if(h.gripAt){/* off the floor, in somebody's claws */const o=h.gripAt(A0),q=Math.min(1,dt*(this.t<.25?18:55));this.x=lerp(this.x,o.x,q);this.y=lerp(this.y,o.y,q);this.z=lerp(this.z,o.z,q);this.yaw=dampAng(this.yaw,h.yaw+PI,18,dt)}else{const a=h.yaw,D=h.def.box?.5:h.r+this.r+.32*h.s,q=Math.min(1,dt*16);this.x=lerp(this.x,h.x+Math.sin(a)*D,q);this.z=lerp(this.z,h.z+Math.cos(a)*D,q);this.yaw=dampAng(this.yaw,a+PI,18,dt)}}
    else if(S==='bguard'){if(this.t>.34)this.state='free'}
    else if(S==='stance'){if(this.faceT!=null)this.yaw=dampAng(this.yaw,this.faceT,5,dt)}
    else if(S==='bow'){if(this.t>this.aT)this.state='free'}
    else if(S==='hurt'){if(this.t>this.hT)this.state='free'}
    else if(S==='reel'){if(this.t>1){this.state='free';this.wedge=0}}
    else if(S==='down'){if(this.isP&&this.t>this.dT-.42)this.inv=Math.max(this.inv,.2);if(this.t>this.dT)this.state='free'}
    else if(S==='broken'){if(this.t>this.brk){this.state='free';this.ex=false;this.xb=null}else if(this.mon&&!this.ex&&this.vis&&Math.random()<dt*16)G.spark(this.x+(Math.random()-.5)*.8*this.s,this.y+.6*this.s+Math.random()*this.s,this.z+(Math.random()-.5)*.8*this.s,0,.9,0,.7,.11,BRASS,3)}
    else if(S==='act'){if(this.t>this.aT){this.state='free';const f=this.aF;this.aF=null;f&&f()}}
    else if(S==='dead'){const sh=this.def.shade,w=sh?.3:this.boss?1.6:this.isP?1.1:.75;this.dis=smooth(w,w+(sh?.9:this.boss?2.6:1.1),this.t);this.own.uDis.value=Math.max(this.dis,this.thin||0);if(this.vis&&this.dis>.02&&this.dis<.95&&Math.random()<dt*50){G.spark(this.x+(Math.random()-.5)*this.s,this.y+Math.random()*1.4*this.s,this.z+(Math.random()-.5)*this.s,0,1.4,0,.9,.1,[.6,1.1,1],0)}if(this.dis>=1){this.gone=true;this.mesh.visible=false}}
    // The buffer ran while stunned. Use a live dodge or held shield before the next actor can hit.
    if(this.isP&&this.state==='free'&&(S==='hurt'||S==='broken')){
      const a=this.buf?.a;
      if(a==='dodge'){if(this.dodge())this.buf=null}
      else if(this.id==='shi'&&this.hold&&(!a||a==='skill')&&this.skill())this.buf=null
    }
    // body separation
    if(S!=='leap'&&S!=='dead'&&S!=='held'&&S!=='evade'&&S!=='blink'&&S!=='flash'&&S!=='exec'&&!(S==='atk'&&this.mv&&this.mv.thru)&&!this.ex)for(const o of list)if(o!==this&&!o.dead&&!o.gone&&o.state!=='leap'&&o.state!=='held'&&!o.aloft&&Math.abs(o.y-this.y)<1.5){const dx=this.x-o.x,dz=this.z-o.z,m=(this.r+o.r)*.92,dd=dx*dx+dz*dz;if(dd<m*m&&dd>1e-5){const d=Math.sqrt(dd),q=(m-d)*(this.boss?.08:o.boss?.9:.5);G.walk(this,dx/d*q,dz/d*q,this.r)}}
    // the Hush
    this.inFog=this.y<G.U.uFogY.value+.55;if(this.inFog&&!this.mon&&!this.dead&&G.mode==='game'){this.hp-=5.5*dt;this.fogT=(this.fogT||0)+dt;if(this.hp<=0)this.die(null,0,0)}else this.fogT=0;
    if(this.cT<=0&&this.state==='free')this.ci=this.ln=0;
    if(this.fid==='zhu'&&this.state==='evade')this.own.uDis.value=Math.sin(clamp(this.t/EV[this.ev].i)*PI)*.72;else if((this.own.uDis.value>0||this.thin>0)&&this.state!=='blink'&&this.state!=='dead'&&!(this.emerge>0))this.own.uDis.value=this.thin||0;this.pose(dt);if(this.clone)this.cloneTick(dt);
  }
  // how far in front of him the ground gives way; and the ring that says so. it lies where he will be when the blow comes down, and it turns with him for as long as he can still turn.
  // if he holds the blow longer than the table says, the ring waits, almost closed. if he is stopped, it goes with the blow
  shockAt(m){return m.k==='o'?m.re*.62*this.s:m.k==='t'?m.re*.5:0}
  ringOn(m,life,y){const r=this.rng=G.teleFx(this.x,y,this.z,m.shock.r,life);if(r){r.by=this;this.ringTo(m)}}
  ringOff(){const r=this.rng;this.rng=null;if(r&&r.on&&r.by===this){r.on=0;r.m.visible=false}}
  ringTo(m){const r=this.rng;if(!r||!r.on||r.by!==this)return;const w=this.wt-this.t;if(r.l-r.t>w+.05)r.l=r.t+w;else r.t=Math.min(r.t,r.l-Math.min(.15,w));const j=m.jump&&this.sj||this,ac=m.ac/this.sp,st=this.lun>6?0:Math.min(this.wt,this.mon?.12:.18),L=this.lun*(EASE.o((ac*.62+st)/(ac+st))-EASE.o(clamp((this.t-this.wt+st)/(ac+st))))+this.shockAt(m);r.m.position.x=j.x+Math.sin(this.aim)*L;r.m.position.z=j.z+Math.cos(this.aim)*L}
  // the way a blow carries him: it begins a little before the blade, while the arm is still coming round, and is spent when the blade is
  stride(m,t,dt,wu,ac){const st=this.lun>6?0:Math.min(wu,this.mon?.12:.18),t0=t-dt-wu+st,t1=t-wu+st;if(t1<=0||t0>=ac+st)return;const L=this.lun*(EASE.o(clamp(t1/(ac+st)))-EASE.o(clamp(t0/(ac+st))));const sx=this.x,sz=this.z;G.walk(this,Math.sin(this.aim)*L,Math.cos(this.aim)*L,this.r);
    // a thread of light left hanging where the two blades went through
    if(m.thru&&this.vis&&t>=wu){const g=this.glow,l=hyp(this.x-sx,this.z-sz),n=Math.min(14,Math.ceil(l/.07)),ca=Math.cos(this.aim),sa=Math.sin(this.aim);for(let q=0;q<n;q++)for(const[o,h,w]of[[-.34,1.15,.2],[.3,.95,.2]]){const u=q/n;G.spark(lerp(sx,this.x,u)+ca*o,this.y+h,lerp(sz,this.z,u)-sa*o,0,0,0,.3,w,g,0)}}}
  tickAtk(dt){const m=this.mv,q=this.sp,wu=this.wt,ac=m.ac/q,rc=m.rc/q,t=this.t,s=this.s;const g=this.glow;
    if(this.lun&&!this.sj)this.stride(m,t,dt,wu,ac);
    if(t<wu){const tr=this.duel?(t<wu*.8?8:.6):this.boss?(t<wu*.72?3.6:.3):this.mon?(t<wu*.72?5:0):18;if(this.tg&&!this.tg.dead)this.aim=dampAng(this.aim,Math.atan2(this.tg.x-this.x,this.tg.z-this.z),tr*1.4,dt);this.yaw=dampAng(this.yaw,this.aim+(m.back?PI:0),this.duel?12:this.mon?7:22,dt);if(this.rng)this.ringTo(m);
      if(!this.tele&&t>wu-(this.mon?.32:.12)&&(this.mon||m.big)){this.tele=1;this.rig.world(15,0,this.rig.wi.tip*.8,0,A0);if(this.def.quad)this.rig.world(2,0,.1,.4,A0);if(m.back)this.rig.world(1,0,.12,-.30,A0);if(m.grab)this.rig.world(5,0,-.1,.05,A0);if(this.mon){this.spotOf&&this.spotOf(m,A0);this.glint(A0,m)}else G.spark(A0.x,A0.y,A0.z,0,0,0,.26,this.s*1.3,hue(this,g),0);G.sfx&&G.sfx.tele(this,G.grade(m));if(this.lord||this.ai&&this.ai.side)G.ui.side&&G.ui.side(this)}
      if(m.pull){const R0=13;for(const o of list)if(G.hostile(this,o)&&o.state!=='leap'){const dx=this.x-o.x,dz=this.z-o.z,d=hyp(dx,dz);if(d<R0&&d>2.6)G.walk(o,dx/d*dt*3.4*(1-d/R0*.4),dz/d*dt*3.4*(1-d/R0*.4),o.r)}this.rig.puff=smooth(0,wu,t);if(Math.random()<dt*60){const a=Math.random()*TAU,r=4+Math.random()*9;G.spark(this.x+Math.cos(a)*r,this.y+.6+Math.random()*2,this.z+Math.sin(a)*r,-Math.cos(a)*r*1.5,.4,-Math.sin(a)*r*1.5,.6,.2,[.6,.75,.7],3,{dr:.1})}}}
    else{const u0=clamp((t-dt-wu)/ac),u1=clamp((t-wu)/ac);
      // Subtracting dt can round a time just before wind-up back to the boundary and lose the combo.
      const first=!this.swung;this.swung=true;if(first&&LT[this.tag])this.ln++;
      if(m.k==='x'&&first&&this.vis){const c=g.map(v=>v+.2),x=this.x+Math.sin(this.aim)*1.25,z=this.z+Math.cos(this.aim)*1.25;for(const q of[.62,-.62])G.slash(x,this.y+1.15,z,this.aim,q,1.9,c,.2,.24)}
      if(m.tk){const i=Math.min(m.tk-1,Math.floor(u1*m.tk));if(i!==this.tkI){this.tkI=i;this.hit.clear();this.gapM.clear();this.atkN++}}
      if(m.flame&&t<wu+ac)G.flameFx(this,m,dt);if(m.pull)this.rig.puff=Math.max(0,1-(t-wu)/.25);
      if(t<wu+ac+dt){this.yaw=dampAng(this.yaw,this.aim+(m.back?PI:0),14,dt);if(m.re>0&&u1>0)this.sweep(m,m.tk&&u1<1?u1*m.tk%1:u1);
        if(m.proj){const V=m.proj.vol||1,n=m.proj.kind==='wave'&&this.isP&&u1<.5?0:Math.min(V,Math.floor(u1*V+.0001)+(u1>0?1:0));/* a wave leaves the edge as it goes by, not the shoulder */while(this.vol<n){this.shoot(m.proj,this.vol);this.vol++}}
        if(m.rings){const n=Math.min(m.rings,Math.floor(u1*m.rings)+1);while(this.vol<n){const R=m.rg?m.rg[this.vol]:m.shock.r;this.vol++;this.shock({...m.shock,r:R},0);if(this.isP){G.shake(.2+.12*this.vol);G.vib(24)}}}}
      if(!this.did&&(u1>=(m.k==='s'?1:.62))){this.did=1;if(m.shock&&!m.rings){this.shock(m.shock,this.shockAt(m))}if(this.isP&&(m.big||m.d>22))G.shake(m.big?.42:.2);if(this.boss)G.shakeAt(this,m.big?.6:.3);if(m.ship)G.tideRise(this);if(m.erupt)G.erupt(this,m.erupt);if(m.sun)G.sunRise(this);if(m.spit)G.shake(.35);if(m.quake)this.quake(m.quake,m.re*.62*s);if(m.thr){const v=this.hv;if(v&&v.state==='held'){v.state='free';v.inv=0;const a=this.yaw,g=G.ground(v.x,v.z,this.y,2,2);if(g!==null)v.y=g;this.land(v,m.d,99,Math.sin(a),Math.cos(a),null,{thrown:1});G.shake(.5)}this.hv=null}if(m.cry)this.ai.cry&&this.ai.cry(m);if(this.mon&&this.ai&&this.ai.landed)this.ai.landed(m);if(m.then==='iron'){this.iron=this.tier>2?12:8;G.ringFx(this.x,this.y,this.z,.4,3,.8,BRASS,.8)}}
      const lk=this.linked();if(t>wu+ac+(lk?Math.min(rc,m.lk??.12):rc)){this.state='free';this.cT=.42;this.mv=null;if(lk)this.ai.next();else if(m.nx&&this.tg&&!this.tg.dead){this.begin(this.M.L[1],'L')}}}
    if(this.sj&&t<wu+ac){const j=this.sj,u=clamp((t-wu*.35)/(wu*.65+ac*.55));if(u>0&&u<1){this.x=lerp(j.x0,j.x,u);this.z=lerp(j.z0,j.z,u);this.y=lerp(j.y0,j.y,u)+Math.sin(u*PI)*(m.hy??2.6)*Math.sqrt(s);this.air=Math.sin(u*PI)}else if(u>=1){this.x=j.x;this.y=j.y;this.z=j.z;this.air=0;this.sj=null}}}
  // gathering: slow steps, eyes on him, and a second stage that shows itself
  tickCharge(dt){const M=this.M,c0=this.cg;this.cg+=dt*this.b.atk;this.stD=.35;const tip=this.tipAt(.92,A0),g=this.glow;
    if(this.vis&&!this.cgL&&Math.random()<dt*(18+60*this.cg)){const a=Math.random()*TAU,e=Math.random()*PI-PI/2,r=.7+Math.random()*.5,x=Math.cos(a)*Math.cos(e)*r,y=Math.sin(e)*r,z=Math.sin(a)*Math.cos(e)*r;G.spark(tip.x+x,tip.y+y,tip.z+z,-x*3.4,-y*3.4,-z*3.4,.3,.13,g,0,{dr:0})}
    if(this.vis&&this.cgL&&Math.random()<dt*26)G.spark(tip.x+(Math.random()-.5)*.3,tip.y+(Math.random()-.5)*.3,tip.z+(Math.random()-.5)*.3,0,.9,0,.45,.16,g,3);
    if(c0<M.cf&&this.cg>=M.cf){this.cgL=1;this.held=1;this.flash=.8;G.burst(tip.x,tip.y,tip.z,20,6,g.map(v=>v*1.3+.4),{life:.4,size:.12,kind:3});G.spark(tip.x,tip.y,tip.z,0,0,0,.24,2.8,g.map(v=>v+.5),0);G.ringFx(this.x,this.y,this.z,.3,2,.36,g.map(v=>v*.5),.22);G.light(tip.x,tip.y,tip.z,g,7,.35,1.4);G.sfx&&G.sfx.full(this);if(this.isP){G.vib(30);G.shake(.1)}}
    if(!this.hA&&this.cg>.2||this.cg>M.cf+1.1)this.release()}
  // 千弦: six passes between whoever is near, the last one the heaviest
  tickFlash(dt){this.fT-=dt;if(this.fT<=0){const N=this.tier>2?8:6;if(this.fn>=N){this.inv=.25;this.state='free';this.vx=this.vz=0;return}const c=list.filter(o=>G.hostile(this,o)&&Math.abs(o.y-this.y)<2.4&&hyp(o.x-this.x,o.z-this.z)<10);if(!c.length&&this.fn>0){this.fn=N;this.fT=.1;return}
      const o=c.length?(this.lock&&c.includes(this.lock)&&this.fn%2===0?this.lock:c[Math.random()*c.length|0]):null;const a=o?Math.atan2(o.x-this.x,o.z-this.z)+(Math.random()-.5)*.5:this.yaw;const D=o?hyp(o.x-this.x,o.z-this.z)+o.r+1.5:5;let b={x:this.x,y:this.y,z:this.z};for(let d=D;d>.5;d-=.4){const x=this.x+Math.sin(a)*d,z=this.z+Math.cos(a)*d,y=G.ground(x,z,this.y,1.4,1.4);if(y!==null&&!G.blocked(x,z,y)&&!G.barred(this,x,z)){b={x,y,z};break}}
      const x0=this.x,z0=this.z,y0=this.y;const n=14;for(let i=0;i<=n;i++){const u=i/n;G.spark(lerp(x0,b.x,u),lerp(y0,b.y,u)+1.05,lerp(z0,b.z,u),0,0,0,.34,.34,[2.2,.7,1.7],0);if(i%2)G.spark(lerp(x0,b.x,u),lerp(y0,b.y,u)+1.05,lerp(z0,b.z,u),0,0,0,.5,.6,[.7,.2,.55],0)}
      this.x=b.x;this.y=b.y;this.z=b.z;this.yaw=a;if(this.cape)this.cape.init=false;const last=this.fn===N-1;if(o){const l=hyp(o.x-x0,o.z-z0)||1;this.land(o,last?46:19,last?60:16,(o.x-x0)/l,(o.z-z0)/l,null,{ult:1})}G.sfx&&G.sfx.shot(this,'wave');G.shake(last?.4:.16);this.fn++;this.fT=last?.32:.13}
    this.t=0}
  // how far the edge still is from somebody's body, as drawn
  gapTo(o){let q=9;const y1=o.y+1.85*(o.s||1);for(let k=.3;k<1.01;k+=.14){const c=this.tipAt(k,A1),v=Math.max(0,hyp(c.x-o.x,c.z-o.z)-o.r*.8),w=Math.max(0,c.y-y1,o.y-c.y);q=Math.min(q,hyp(v,w))}return q}
  sweep(m,u=1){const K=G.KIND[m.k],R=m.re*this.s+.25,arc=m.arc||K.arc;for(const o of list){if(this.hit.has(o)||!G.hostile(this,o))continue;if(Math.abs(o.y-this.y)>1.7+this.s*.5)continue;const O=o.hull?o.hull(this.x,this.z):o,dx=O.x-this.x,dz=O.z-this.z,d=hyp(dx,dz);if(d-o.r>R||m.in&&d<m.in*this.s)continue;const a=Math.abs(angDiff(this.aim+(m.ao||0),Math.atan2(dx,dz)));if(a>arc+Math.asin(Math.min(1,o.r/Math.max(d,o.r+.01)))&&!(m.thru&&this.isP&&d<o.r+this.r)/* a thrust that goes through a man has not missed him because it is already on the way out */)continue;/* the wound opens when the edge arrives, not when the arm sets off. a swing that is already leaving again, or nearly spent, counts as arrived */if(this.vis&&!m.bash&&!this.def.quad&&!this.def.titan&&u<(this.mon?.55:.72)){const e=this.gapTo(o),w=this.gapM.get(o);this.gapM.set(o,e);/* the drawn arm is a frame behind: strike when it will be there on the next */if(e>.16&&(u<.12||w===undefined||e<w-.004&&e*2-w>.16||e>=w-.004&&u<.3))continue}else if(u<=.12&&!m.tk)continue;
    if((this.isP||o.isP)&&G.covered(this,o,O))continue;
    this.hit.add(o);this.land(o,m.d,m.p,dx/(d||1),dz/(d||1),m)}}
  // a courtesy returned: breath for every blow answered
  give(){this.rite=3;if(this.b.gv)this.stam=Math.min(this.stM,this.stam+this.b.gv)}
  land(o,d,p,dx,dz,m,q={}){let k=this.b.dmg*(this.dK||1)*(this.isP&&G.run&&G.run.curseK?G.run.curseK(o,q):1);if(this.b.low&&this.hp<this.hpM*.4)k*=1+this.b.low;if(this.b.full&&this.hp>=this.hpM-.5)k*=1+this.b.full;if(this.b.ram&&this.tag==='H2'&&!q.echo)k*=1+this.b.ram;if(this.b.tl){if(G.time-(this.tlT??-9)>3)this.tlN=0;k*=1+this.b.tl*Math.min(5,this.tlN||0)}let cr=0;if(!this.mon&&!q.shock&&!q.proj&&o.state!=='broken'&&Math.abs(angDiff(o.yaw,Math.atan2(dx,dz)))<.95){cr=this.bkT>0?2:1;k*=1+(this.b.xd||0)*.5;k*=cr===2?2.2:1.2;p*=1.3;if(cr===2){this.bkT=0;if(this.tier>1)this.res=Math.min(100,this.res+14*this.b.res)}}
    if(m&&m.drag&&!o.boss&&o.id!=='drum'&&!o.dead){const v=Math.max(0,hyp(o.x-this.x,o.z-this.z)-1.6)*m.drag;setTimeout0(()=>{o.kx=-dx*v;o.kz=-dz*v})}
    const K=m&&!q.proj&&!q.shock?DIRK[m.k]:null,ca=Math.cos(this.aim),sa=Math.sin(this.aim),dir=K?[K[0]*ca+K[1]*dx,K[2],-K[0]*sa+K[1]*dz]:[dx,q.shock?.5:0,dz];
    const film=o.isP&&G.run?.recording,response=film&&film.action(),stance=o.state,age=o.t;
    const r=o.hurt(d*k,p*this.b.pK,this,dx,dz,{...q,source:q.source||m,dir,...(m&&(m.trip||m.lift)?{kd:m.lift?2:1}:{}),...(m&&m.grab?{grab:1}:{})});
    if(film&&r)G.run?.rush?.study?.single?.contact(r,stance,response,age,q);
    if(film&&r>=3)film.mark(r===4?o.state==='broken'?'break':'guard':'block',q.source||m,response);
    if(r===1&&this.isP&&this.curse==='ember'&&!q.shock&&!q.echo&&!q.quiet&&(q.proj?d>=60:this.tag==='H2')&&this.emN!==this.atkN){this.emN=this.atkN;G.emberAt(o,this)}
    if(r===1&&this.isP&&this.curse==='thread'&&!q.shock&&!q.echo&&!q.quiet&&!o.dead&&(q.proj||this.atkN!==this.tdA)){if(this.tdO!==o||G.time-this.tdT>2.6)this.tdN=0;this.tdO=o;this.tdT=G.time;this.tdA=this.atkN;if(++this.tdN>=3){this.tdN=0;G.tugAt(o,this)}}
    if(r===1&&this.isP&&this.b.tl&&!q.echo){this.tlN=Math.min(5,(this.tlN||0)+1);this.tlT=G.time}
    if(this.ai&&this.ai.answered&&o.isP&&!q.proj)this.ai.answered(r);
    // a branch that lands gives some of its breath back: changing the rhythm is worth it
    if(r===1&&this.isP&&this.tag==='K'&&this.state==='atk'&&!this.kR){this.kR=1;this.stam=Math.min(this.stM,this.stam+this.mv.st*.6)}
    if(r===1){if(this.rl>0&&!q.shock&&!q.proj)this.rl=Math.max(.01,this.rl-.28);const hs=q.shock?.03:Math.min(.2,clamp(.04+d*.0018,.045,.14)*(this.mon?1:G.BASE[this.id].hs||1));if(!q.shock&&!q.proj)this.hs=hs;o.hs=Math.max(o.hs,hs*(o.boss?.5:1.25));o.hsA=hs;const hx=o.x-dx*o.r*.8,hy=o.y+1.05*Math.min(o.s,1.8),hz=o.z-dz*o.r*.8;
      if((o.vis||this.vis)&&(!o.boss||this.isP||!(G.time-o.fxT<.14))){o.fxT=G.time;const g=this.glow;G.burst(hx,hy,hz,cr===2?22:10,7,[g[0]*1.1+.5,g[1]*1.1+.4,g[2]*1.1+.3],{life:.3,size:.1,dx:dx*4,dz:dz*4,kind:3});G.spark(hx,hy,hz,0,0,0,.11,1+d*.016,[g[0]*.8+.5,g[1]*.8+.5,g[2]*.8+.5],0);G.light(hx,hy,hz,g,5,.16,1.1);
        // the cut itself, and what it lets out, both going the way the steel went
        if(this.isP&&!q.shock&&!q.echo){const h=clamp(d/45,.3,1);if(K)G.slash(hx,hy,hz,this.aim,(TILT[m.k]??0)+(Math.random()-.5)*.2,(1+1.5*h)*Math.min(1.6,o.s),[1.9,1.8,1.65],.13+.12*h,.12+.08*h);const n=4+10*h|0;for(let i=0;i<n;i++){const v=2.4+Math.random()*5*(.6+h);G.spark(hx,hy+(Math.random()-.5)*.4,hz,dir[0]*v+(Math.random()-.5)*2.4,(dir[1]*.8+.35)*v+(Math.random()-.4)*2,dir[2]*v+(Math.random()-.5)*2.4,.32+Math.random()*.3,.1+Math.random()*.13,BLK,1,{g:12,a:.92,dr:.6})}}}
      if(this.isP){const w=G.BASE[this.id].hs||1;G.shake(clamp(d*.005*w,.04,.3));if(!q.shock&&!q.echo)G.kick(dir[0],dir[2],clamp(d*.012,.1,.6)*w,q.proj?.25:clamp(d/40,.25,1)*w);G.vib(d>28?18:9);if(cr===2)G.ui.word('背袭');
        if(this.b.bleed&&!q.shock&&!q.echo&&!o.dead&&o.blA!==this.atkN){o.blA=this.atkN;o.bl=(o.bl||0)+1;if(o.bl>=6){o.bl=0;o.hurt(10+Math.min(14,o.hpM*.03),0,this,0,0,{quiet:1,shock:1});G.burst(hx,hy,hz,24,6,[1.6,.12,.1],{life:.6,size:.13,g:9})}}
        if(this.curse==='shade'&&!q.echo&&!q.quiet)G.echoes.push({t:.3,x:o.x,y:o.y,z:o.z,o,by:this,d:d*.25,p:p*.25,dx,dz});
        if(this.dbl>0&&!q.echo)G.echoes.push({t:.32,x:o.x,y:o.y,z:o.z,o,by:this,d:d*.6,p:p*.6,dx,dz})}
      if(o.isP){G.shake(.3);G.vib(30)}}
    else if(r===4||r===5){this.hs=Math.max(this.hs,.07)}return r}
  // a blow that runs on under the paving
  quake(q,off){const a=this.aim,x0=this.x,y0=this.y,z0=this.z,hit=new Set();let y=y0;for(let i=1;i<=q.n;i++){const r=off+i*q.st,x=x0+Math.sin(a)*r,z=z0+Math.cos(a)*r,g=G.ground(x,z,y,1.3,1.3);if(g===null||G.blocked(x,z,g))break;y=g;G.after(i*q.dt,()=>{if(i===1&&G.sfx)G.sfx.quake(this);this.shock({mute:1,r:q.r,d:q.d,p:q.p,sp:15,hit},0,{x,y:g,z});G.shakeAt({x,y:g,z},.3)})}}
  shock(s,off=0,at){
    const Y=at?at.y:this.y,dx=Math.sin(this.aim??this.yaw)*off,dz=Math.cos(this.aim??this.yaw)*off;
    let x=at?at.x:this.x+dx,z=at?at.z:this.z+dz;
    // A long weapon can put the centre of the wave beyond a shut gate. Stop at the
    // near face. A separate ground effect (lightning, for instance) starts where it fell.
    if(!at&&off&&G.barred(this,x,z,Y,.5)){
      let lo=0,hi=1;
      for(let i=0;i<8;i++){const t=(lo+hi)*.5;if(G.barred(this,this.x+t*dx,this.z+t*dz,Y,.5))hi=t;else lo=t}
      x=this.x+dx*lo;z=this.z+dz*lo
    }
    const g=hue(this,this.glow);G.ringFx(x,Y,z,.4,s.r,s.r/(s.sp||14)*1.25,g,s.r*.14+.25);if((off||at)&&(this.boss||s.r>2.4))G.crack(x,Y,z,Math.min(4.2,s.r*.62),g);G.light(x,Y+1,z,g,Math.min(11,s.r*1.1+2),.35,1.2);G.dust(x,Y,z,Math.min(16,4+s.r*1.5|0),s.r*1.1,.8);if(s.d)G.shocks.push({x,y:Y,z,r:.4,R:s.r,sp:s.sp||14,d:s.d,p:s.p||20,by:this,source:this.lm,hit:s.hit||new Set(s.not?[s.not]:[])});G.sfx&&G.sfx.boom(this,s.r,s.mute)}
  shoot(p,vi){const grp=p.n>1?new Set():null;const sx=this.x+Math.sin(this.aim)*SHOT_OFFSET*this.s,sz=this.z+Math.cos(this.aim)*SHOT_OFFSET*this.s,sy=shotY(this);let vy=0;const tg=this.tg;if(tg&&!p.radial){const d=hyp(tg.x-sx,tg.z-sz);vy=clamp((tg.y+1-sy)/Math.max(d,1)*p.sp,-9,9)}for(let i=0;i<p.n;i++){const a=p.radial?this.aim+i/p.n*TAU+vi*.31:this.aim+(p.n>1?(i/(p.n-1)-.5)*(p.spread||0)*2:0)+(p.vol?(vi-1)*.12:0);G.shots.push({x:sx,y:sy,z:sz,vx:Math.sin(a)*p.sp,vy,vz:Math.cos(a)*p.sp,t:p.ttl,d:p.d,r:p.r,p:p.p,h:p.h,tg:p.h?tg:null,by:this,source:this.lm,kind:p.kind,hit:new Set(),a,g:grp})}G.sfx&&G.sfx.shot(this,p.kind)}
  pose(dt){const f=G.focus,fd=f?hyp(this.x-f.x,this.z-f.z):0;this.vis=!this.gone&&!this.hide&&fd<52;
    // someone standing about, well away and out of the picture: no pose, no triangles
    if(this.vis&&fd>15&&!this.isP&&!this.boss&&this.state==='free'&&G.mode==='game'&&!G.cine()&&!G.seen(this.x,this.y+1,this.z,3.2*Math.max(1,this.s||1)+fd*.05))this.vis=false;this.mesh.visible=this.vis;if(this.ghost)this.ghost.visible=this.vis&&!this.dead&&G.mode==='game'&&this.state!=='blink'&&!(G.run&&G.run.riding);if(this.cape)this.cape.mesh.visible=this.vis&&!this.noCape&&this.own.uDis.value<.4;this.rig.eyeO=this.eyeO;if(this.id==='guard')this.rig.umT=this.umb>0||S0(this.state)?0:1;if(!this.vis){this.trail.m.visible=false;return}
    // The simulation samples its 50 m boundary only four times a second.
    // Keep the ink in alpha. Draw idle road enemies over the water reflections, before warnings.
    if(this.f0){
      const m=this.mesh.material;
      if(fd>42&&f===G.P&&G.mode==='game'&&!this.boss&&!this.lord&&!this.cape&&!this.hid&&!this.trap&&!this.f0.o.ph&&this.state==='free'&&!this.ai?.tg&&!this.own.uDis.value){
        this.mesh.renderOrder=2.5;G.roadFade(m,1-smooth(42,50,fd))
      }else if(this.mesh.renderOrder===2.5){
        this.mesh.renderOrder=0;m.transparent=false;m.visible=true;m.blending=T.NormalBlending;
        m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor;m.blendAlpha=0
      }
    }
    const wp=(this.def.wp||'none')+(this.form?'2':''),S=this.state,car=this.walkThru&&!(G.run&&G.run.enter);/* carried by a basket, a cable, a coffin, a boat: he stands. only through the wind does he walk by himself */let P=(!this.form&&this.def.idle||G.IDLE[wp]),k=11,o={lean:this.def.lean};const sp=S==='free'||S==='heal'||S==='guard'?this.mvd||0:0;
    if(this.isP){
      o.backRoll=S==='evade'&&this.back&&(this.ev==='roll'||this.ev==='heavy');
      const g=this.fl;
      if(g?.t==='s'&&(S==='free'||S==='atk'||o.backRoll)&&!car&&!this.sj&&!g.nd&&g.br!==2&&Math.abs(g.y1-g.y0)>=.3&&
         G.inF(g,this.x,this.z)&&Math.abs(G.yF(g,this.x,this.z)-this.y)<.01)o.stair=g
    }
    if(S==='free'){if(this.isP){o.pace=true;o.reverse=this.mx*this.vx+this.mz*this.vz<-.1}
      if(sp>1.6*this.s)P=G.RUN[wp];if(this.up>.5)P=G.UMBG;if(this.brace)P=G.GUARD;if(this.sprint)o.lean=(o.lean||.16)+.16;k=12}
    else if(S==='heal'){P=G.HEAL;k=12}
    else if(S==='guard'){P=this.gT>0?G.GUARDH:G.GUARD;k=this.gT>0?40:26}
    else if(S==='gun'){P=G.gunPose(this);k=this.t<.12?44:this.t<.2?60:14}
    else if(S==='parry'){P=this.t<.05?G.PARRY0:this.t<.3?G.PARRY1:(!this.form&&this.def.idle||G.IDLE[wp]);k=this.t<.3?36:9}
    else if(S==='blink'){P=G.DG1;k=30;o.slide=.8;o.sd=[0,1]}
    else if(S==='flash'){P=G.KIND.t.E;k=60;o.slide=.9;o.sd=[0,1]}
    else if(S==='exec'){[P,k]=this.E.key(this.t,this.xq||execQ(this,this.xt),this.isP?dt:0);
      const h=this.E.hop&&this.E.hop(this.t);if(h!=null){o.hop=h;o.sd=[0,-1];if(this.isP)o.launch=h*.4}}
    else if(S==='charge'){const M=this.M,u=clamp(this.cg/M.cf),v=this.cgL?clamp((this.cg-M.cf)*3):0;P=G.chargePose((this.cgL?M.H2:M.H).k,this.cgL?.35+.55*v:u*.8,u>.6?Math.sin(G.time*52)*.008*(u-.5)*2:0);k=this.cgL?24:13}
    else if(S==='reel'){P=this.wedge?G.KIND.o.E:this.t<.55?G.OPEN:G.HURT;k=this.t<.55?34:8;if(this.wedge)o.lean=.1+.05*Math.sin(this.t*22)}
    else if(S==='held'){const bx=this.hb&&this.hb.def.box;P=bx?G.EATEN:G.CHOKE;k=this.t<.15?40:14;o.hang=bx?Math.sin(this.t*15)*.34:Math.sin(this.t*13)*.25*Math.exp(-this.t)+.05}
    else if(S==='bguard'){P=G.SWGUARD;k=this.t<.1?50:20}
    else if(S==='stance'){P=G.STANCE;k=9}
    else if(S==='bow'){P=this.t<this.aT*.72?G.BOW:(!this.form&&this.def.idle||G.IDLE[wp]);k=this.t<this.aT*.72?5:7}
    else if(S==='act'){P=this.aP||G.REACH;k=9}
    else if(S==='atk'){const m=this.mv,[ph,u]=this.phase(this.vl);
      if(this.isP&&this.id==='zhu'&&m===this.M.C)o.lampBrace=ph===2?smooth(.94,.39,u):1;
      // Keep the original edge through the last sweep, including its contact frame.
      if(this.fid==='jiang'&&m===this.M.L[0]&&this.t>=this.wt+m.ac/this.sp+dt)o.scytheReturn=true;
      if(ph===0){if(this.mon&&!m.bash){const lf=this.wt-this.t;P=G.windPose(m.k,smooth(.1,1,u)+.55*smooth(.17,.05,lf)+(this.late?.8*smooth(.45,.7,u):0),u>.55?Math.sin(this.t*46)*.012*u:0);k=lf<.17?20:Math.min(12,2.1/this.wt+1.7)}else{P=m.bash?G.BASHA:G.KIND[m.k].A;k=20/Math.max(.5,this.wt*4)+6}}else if(ph===1){P=m.bash?G.BASH:m.rings&&this.isP?G.KIND.p.E:G.poseAt(m.k,1,EASE.o(u));if(m.rev)P.hr=[0,lerp(-.6,TAU*m.rev+.2,u),0];k=m.ac>.6?9:46}else{P=u>.55&&m.rc>.25?(!this.form&&this.def.idle||G.IDLE[wp]):settle(m.bash?G.BASH:G.KIND[m.k].E,u/.55);k=u>.55?7:16}if(this.sj&&this.air>.05)o.air=this.air}
    else if(S==='evade'){const E=EV[this.ev],u=this.t/E.T;if(this.isP&&(!this.back||this.ev==='hop'))o.launch=this.t;const loc=angDiff(this.yaw,this.da);
      if(this.ev==='roll'||this.ev==='heavy'){const hv=this.ev==='heavy',s=clamp((u-.05)/.69),sg=this.back?-1:1;P=u<.1?G.RO0:u<.6?(hv&&this.id==='shi'?G.RO1H:G.RO1):u<(hv?.93:.82)?(hv&&this.id==='shi'?G.RO2H:G.RO2):(!this.form&&this.def.idle||G.IDLE[wp]);k=u<.1?30:u<.6?34:u<.82?18:hv?7:11;o.tuck=smooth(.02,.16,u)*(1-smooth(.58,.78,u));o.tum=sg*TAU*(hv?lerp(s,s*s*(3-2*s),.85):s*.45+s*s*(3-2*s)*.55);o.tz=this.side*(hv?.3:.16);o.gr=smooth(.03,.14,u)*(1-smooth(.66,.77,u));if(u>=.78)o.tum=null;o.fw=1}
      else{const sl=Math.sin(loc),cl=Math.cos(loc);P=u<.13?G.DG0:u<.6?G.stepPose(sl,cl):u<.86?G.DG2:(!this.form&&this.def.idle||G.IDLE[wp]);k=u<.13?38:u<.6?26:u<.86?20:12;o.hop=u;o.sd=[sl,cl]}}
    else if(S==='leap'){if(this.walkThru){k=8;if(!car)P=G.GUARD;else if(!P.lh&&this.rig.noGrip){/* the free hand is put where it hangs. let go of, it would drop there in one frame */const r=this.rig,d=r.d;P={...P,lh:r.shArm?[d.shw+.07,-.32,.25]:[d.shw+.1,-(d.ul+d.fl)*.86,.1]}}}else{const dr=this.lp&&this.lp.drag;P=this.flyP||(this.mon||dr?G.HURT:G.FLY);k=14;o.air=dr?.12:.3+this.air}}
    else if(S==='hurt'){P=this.hitP||G.HURT;k=this.t<.12?46:16;if(this.t>this.hT*.62){P=(!this.form&&this.def.idle||G.IDLE[wp]);k=9}}
    else if(S==='ward'){P=this.t<.46?G.WARD:(!this.form&&this.def.idle||G.IDLE[wp]);k=this.t<.1?38:12}
    else if(S==='broken'){const Z=G.vicOf(this),z=Z&&G.vicPose(Z,this);if(z)[P,k]=z;else if(this.ex&&this.xb&&this.xb.E){let l;[P,k,l]=this.xb.E.vic(this.xb.t,this.xb.xq||{big:this.r>.5});if(l)o.lie=l}else{const h=this.opn?.42:.2;P=this.t<h?(this.opn?G.OPEN:G.HURT):G.KNEEL;k=this.opn&&this.t<h?38:13}}
    else if(S==='down'){const u=this.t/this.dT;P=u<.62?(this.prn?G.PRONE:G.LIE):u<.86?G.KNEEL:(!this.form&&this.def.idle||G.IDLE[wp]);k=u<.12?16:u<.62?12:10;o.lie=smooth(.02,.2,u)*(1-smooth(.6,.8,u))*(this.prn?-1:1)}
    else if(S==='dead'){const X=this.xb;if(X&&!this.boss){if(X.E&&X.xt===this){let l;[P,k,l]=X.E.vic(X.t,X.xq||{big:0});if(l)o.lie=this.lay=l;else o.lie=this.lay||0}else{const f=this.lay<0;P=f?G.PRONE:G.LIE;k=8;o.lie=this.lay=damp(this.lay||0,this.id==='drum'?0:f?-1:1,9,dt);if(this.id==='drum')P=G.FALL}}else{P=G.FALL;k=this.boss?4:7}}
    if(this.def.quad){P=S==='rest'?G.QREST:S==='dead'||S==='down'?G.QFALL:S==='broken'?G.QBRK:S==='hurt'?G.QHURT:S==='atk'?P:G.IDLE.none;const l=S==='dead'?(this.lay=damp(this.lay||0,1,8,dt)):o.lie||0;o.lie=0;if(l>.01){this.fs=this.fs||(Math.random()<.5?1:-1);o.roll=l*this.fs;o.air=.01;o.kick=S==='down'?smooth(.15,.3,this.t)*(1-smooth(this.dT*.55,this.dT*.75,this.t)):0}if(S==='broken')k=this.t<.3?16:8}
    const c=Math.cos(this.yaw),s=Math.sin(this.yaw);const vf=car?0:this.walkThru?2.6:sp>.05?(this.vx*s+this.vz*c):0,vs=sp>.05?(this.vx*c-this.vz*s):0;
    // squash the visual step on stairs
    this.ly=S==='leap'||this.sj?this.y:this.dpv>0?Math.max(this.y,this.ly-(this.dpv+=34*dt)*dt):Math.abs(this.ly-this.y)>1.2?this.y:damp(this.ly,this.y,20,Math.max(dt,.0001));if(this.dpv>0&&this.ly<=this.y+.01){this.dpv=0;G.dust(this.x,this.y,this.z,12,3,.9);G.shakeAt(this,.4)}
    {const m=this.mv,b=S==='atk'&&m&&m.bash||S==='exec'&&this.id==='shi'&&this.t<.42;this.bsK=damp(this.bsK||0,b?.55:0,b?22:9,dt);this.rig.gd=Math.max(this.guardK,this.bsK,this.brK=damp(this.brK||0,this.brace&&S==='free'?.8:0,12,dt))}if(this.posK){const q=this.posK(S,dt);if(q){P=q[0];k=q[1]}}if(dt>.001){this.rig.setPose(P,dt,k);this.heft(S,dt)}const fl=this.def.float?this.def.float+Math.sin(G.time*1.4)*.06:0;let up=0;if(this.pop>0&&S==='down'){const q=this.t/(.3+this.pop*.22);if(q<1)up=this.pop*4*q*(1-q)}let ox=0,oz=0;if(S==='held'&&this.hb){if(this.hb.def.box)up=(.1+.05*Math.sin(this.t*14.5))*smooth(0,.16,this.t);else if(!this.hb.gripAt){this.hb.rig.world(5,0,-.1,.06,A0);up=clamp(A0.y-1.36*this.s-this.y,0,2.2)*smooth(0,.3,this.t)}}if(this.ex&&this.pop2>0){up=this.pop2;ox=this.pox||0;oz=this.poz||0;o.hang=this.swg||0}if(this.hs>0&&this.hsA){const q=Math.sin(G.time*118+this.uid)*.055*Math.min(1,this.hs/this.hsA)*clamp(this.hsA*12,.5,1.4)*(this.boss?1.4:1)*(this.isP?.5:1),y0=this.yaw+.6;ox+=Math.cos(y0)*q;oz-=Math.sin(y0)*q}{const j=this.jx,w=this.jv,h=Math.min(dt,.03);if(h>.001)for(let i=0;i<3;i++){w[i]+=(-430*j[i]-25*w[i])*h;j[i]=clamp(j[i]+w[i]*h,-.6,.6)}this.rig.J=j}o.dry=!car&&(!!this.sj||this.air>.05||S==='leap');o.car=car;o.up=up;this.rig.solve(this.x+ox,this.ly+fl+up,this.z+oz,this.yaw,vf,vs,dt,o);if(this.cape&&dt>.001)stepCloth(this,dt,fd);if(this.tie)this.tie.step(Math.min(dt,.034));
    const u=this.own.uFlash.value;this.flash=Math.max(0,this.flash-(G.dt||dt)*8);if(this.flash<=.02)this.held=0;{const m=this.mv,on=S==='atk'&&this.mon&&m,e=on?this.wt+m.ac/this.sp:0;const tel=on?(this.t<e?smooth(this.wt*.2,this.wt*.9,this.t)*(this.wt-this.t<.17&&this.t<this.wt?1.7:1):Math.max(0,1-(this.t-e)*6)):0;if(this.mon)this.own.uTel.value=damp(this.own.uTel.value,tel,30,G.dt||dt)}if(this.flash>.02)this.held?u.set(1.5,1.05,.4,this.flash*.7):u.set(1.5,1.2,.85,this.flash*(this.boss?.42:this.isP?.55:.4));else u.w=0;
    const g=this.glow,ch=S==='charge'?(this.cgL?1.5:clamp(this.cg/this.M.cf)):S==='atk'&&this.tag==='H2'&&this.t<this.wt+this.mv.ac/this.sp?1.3:0;if(!this.mon)this.own.uTel.value=damp(this.own.uTel.value,ch>1.4?1.05+.3*Math.sin(G.time*30):ch>1?1.2:ch*ch*.45,24,G.dt||dt);this.tipAt(1,A0);this.tie&&this.form?this.tie.at(.7,A1):this.rig.world(15,0,this.rig.wi.mid,this.rig.wi.mz||0,A1);if(this.fid==='zhu')G.mageTick(this,dt);const act=S==='exec'&&this.E&&!this.tie&&this.E.hits.some(h=>this.t>h[0]-.12&&this.t<h[0]+.08)||S==='atk'&&this.def.wp&&this.mv.re>0&&this.t>this.wt-this.vl&&this.t<this.wt-this.vl+this.mv.ac/this.sp+.04&&this.mv.k!=='p'&&this.mv.k!=='b';this.trail.tick(dt,act,A0,A1,this.x,this.z);
    if(this.isP&&!this.dead)G.light(this.x,this.ly+2.9,this.z+.9,LAMP,6.2,0,.62);
    if(!this.mon)G.light(A0.x,A0.y,A0.z,g,3.6+ch*2,0,.13+ch*.3+(act?.22:0));else if(this.boss)G.light(this.x,this.y+2.4*this.s,this.z+.5,this.def.base?PALE:g,7,0,this.still?.12:.34);
    // paint lets go as life does: the dead start out flaking, the living only when badly hurt
    const los=1-clamp(this.hp/this.hpM),pe=this.isP?.34*clamp(los*1.6-.6):this.mon?(this.def.box?(this.hid?.14:.14+.5*los):.34*(this.def.peel??1)+.4*los):.3*los;this.own.uPeel.value+=(pe-this.own.uPeel.value)*Math.min(1,dt*3);
    const rim=this.own.uRim.value;if(this.isP)this.iron>0?rim.set(1.5,1.05,.35):this.curse?rim.set(.62,.3,.16):rim.set(.26,.4,.46);else if((S==='broken'||S==='reel')&&!this.ex)rim.set(1.5,1,.35);else rim.set(.13,.15,.16)}
}
G.Actor=Actor;
const P=o=>Object.assign({},G.POSE0,o);
const BLK=[.032,.012,.014];
// local push: x to his left, z away behind him is negative, y up
G.hurtPose=(x,z,y)=>P({h:[x*.09,-.09-.05*Math.abs(y),z*.13],hr:[z*.16,x*.2,-x*.12],c:[z*.42-y*.3,x*.62,-x*.34],hd:[-z*.3-y*.35,-x*.55,x*.42],w:[-.38+x*.12,-.28+y*.16,.1-z*.1],d:[-.6+x*.4,.4+y*.3,.1],lh:[.42+x*.14,-.2+y*.1,.05-z*.12],fw:1});
G.WARD=P({h:[0,-.04,-.03],hr:[0,.1,0],c:[-.1,.32,0],hd:[.16,-.34,0],w:[-.3,-.08,.24],d:[-.06,.98,.1],lh:[.1,.02,.5],fw:.8});
G.HEAL=P({w:[-.3,-.42,.05],d:[-.25,.95,-.1],lh:[.05,.18,.28],c:[-.12,.15,0],hd:[-.3,-.1,0]});
G.DG0=P({h:[0,-.3,-.06],hr:[.35,.2,0],c:[.5,.25,.1],hd:[-.2,-.2,0],w:[-.28,-.34,-.05],d:[-.45,.1,-.9]});G.DG1=P({h:[0,-.4,.12],hr:[.6,.35,.12],c:[.42,.4,.12],hd:[-.55,-.5,0],w:[-.36,-.28,-.2],d:[-.35,.22,-.95],lh:[.34,-.34,.36]});G.DG2=P({h:[0,-.3,.04],hr:[.2,.15,0],c:[.4,.1,0],hd:[-.2,-.1,0],w:[-.24,-.36,.1],d:[-.4,.6,-.5],fw:1.2});
// a roll: dive, tuck over the shoulder, plant a foot and rise. the weapon lies along the axis so it never cuts the floor
G.RO0=P({h:[0,-.34,.12],hr:[.55,0,0],c:[.6,0,.1],hd:[.2,0,0],w:[-.22,-.36,.3],d:[-.9,.1,.3],lh:[.22,-.5,.42]});G.RO1=P({h:[0,-.47,0],hr:[.35,0,0],c:[1.05,0,.06],hd:[.7,0,0],w:[-.2,-.42,.24],d:[-1,.06,.12],lh:[.2,-.5,.3]});G.RO2=P({h:[0,-.42,.06],hr:[.3,0,0],c:[.62,.1,0],hd:[-.3,-.1,0],w:[-.26,-.36,.18],d:[-.8,.3,-.3],lh:[.3,-.6,.3],fw:1.5});
G.RO2H=P({h:[0,-.42,.02],hr:[.12,0,0],c:[.62,.1,0],hd:[-.2,0,0],w:[-.3,-.42,.42],d:[-.35,-.28,.9],lh:[.34,-.45,.35]});
G.RO1H=P({h:[0,-.47,0],hr:[.35,0,0],c:[1.05,0,.06],hd:[.7,0,0],w:[-.24,-.5,.12],d:[-.75,-.1,.62],lh:[.2,-.5,.3]});
// a quick step leans the way it goes
G.stepPose=(s,c)=>P({h:[s*.06,-.2,.1*c],hr:[c>0?.42*c:.12*c,.2*s,-.34*s],c:[c>0?.4*c:.05,.3*s,-.16*s],hd:[c>0?-.45:-.1,-.4*s,.2*s],w:[-.34,-.3,-.16*Math.max(.2,c)],d:[-.45,.25,-.9],lh:[.36+.1*s,-.3,.3]});
// a wind-up is the strike run backwards a little further with every frame
const WF=['h','hr','c','hd','w'];G.windPose=(k,e,j)=>{const K=G.KIND[k],A=K.A,M=K.M,o={d:A.d,lh:A.lh,fw:A.fw,ro:A.ro};for(const n of WF){const a=A[n],m=M[n];o[n]=[0,1,2].map(i=>a[i]+(a[i]-m[i])*.17*e+(n==='w'?j*(i+1):0))}o.h=[o.h[0],o.h[1]-.05*e,o.h[2]];return o};
G.BACK=P({h:[0,-.24,.12],hr:[-.1,0,0],c:[.4,-.3,0],hd:[-.2,.2,0],w:[-.2,-.3,.2],d:[-.6,.3,.3],fw:1.4});
G.FLY=P({h:[0,.1,0],hr:[.35,0,0],c:[.2,0,0],hd:[-.3,0,0],w:[-.35,-.1,-.05],d:[-.7,.35,-.6],lh:[.55,.05,-.1]});
G.HURT=P({h:[0,-.06,-.12],hr:[-.2,0,0],c:[-.35,.35,.1],hd:[.3,-.2,.1],w:[-.38,-.3,.1],d:[-.6,.4,.1],lh:[.4,-.2,.05],fw:.8});G.KNEEL=P({h:[0,-.42,0],hr:[.2,0,0],c:[.55,0,.08],hd:[.4,0,.1],w:[-.22,-.4,.35],d:[.1,.95,.1],lh:[.25,-.6,.2],fw:1.3});G.FALL=P({h:[0,-.74,.1],hr:[1.25,0,.2],c:[.35,.2,.1],hd:[.3,.3,0],w:[-.35,-.5,.2],d:[-.8,.05,.5],lh:[.45,-.5,.2],fw:1});
G.LIE=P({h:[0,-.1,0],hr:[0,0,0],c:[.12,.1,.05],hd:[.25,.1,0],w:[-.5,-.34,.06],d:[-.7,.6,.1],lh:[.52,-.4,.05]});
G.GUARD=P({h:[0,-.12,-.04],hr:[.05,-.25,0],c:[.16,-.32,0],hd:[-.08,.5,0],w:[-.34,-.42,-.08],d:[-.55,.55,-.6],lh:[.1,-.12,.46],fw:1.2});G.GUARDH=P({h:[0,-.2,-.14],hr:[-.05,-.3,0],c:[.02,-.4,0],hd:[.05,.5,0],w:[-.36,-.46,-.12],d:[-.55,.55,-.6],lh:[.12,-.08,.34],fw:1.5});
G.PARRY0=P({h:[0,-.08,-.06],c:[.04,-.55,0],hd:[0,.5,0],w:[-.3,-.3,.22],d:[-.85,.5,.2],fw:.8});G.PARRY1=P({h:[0,-.12,.08],hr:[0,.2,0],c:[.1,.5,0],hd:[0,-.4,0],w:[-.02,-.08,.44],d:[.7,.7,.12],fw:1.2});
G.REACH=P({h:[0,-.36,.06],hr:[.25,0,0],c:[.6,.1,0],hd:[-.2,0,0],w:[-.3,-.4,-.05],d:[-.45,.5,-.7],lh:[.12,-.34,.52],fw:1.3});G.PRAY=P({h:[0,-.5,0],hr:[.1,0,0],c:[.35,0,0],hd:[.45,0,0],w:[-.16,-.3,.42],d:[.04,1,.06],lh:0,fw:1.7});
G.QREST=P({w:[0,.05,.3],h:[0,-.62,0],hr:[0,0,0],c:[.02,.15,0],hd:[.42,.5,.1]});G.QHURT=P({w:[0,.5,0],h:[0,-.1,-.1],hr:[-.12,0,.2],hd:[-.3,.3,0]});G.QBRK=P({w:[0,.2,.34],h:[0,-.33,-.06],hr:[.14,.05,.1],hd:[.42,.3,.25]});G.QFALL=P({w:[0,.15,.1],h:[0,-.3,0],hr:[.04,0,0],c:[.05,.12,0],hd:[.3,.35,.1]});
// ---- world-level combat objects
G.shots=[];G.shocks=[];G.echoes=[];const later=[];G.after=(t,f)=>later.push({t,f});G.dropLater=()=>{later.length=0};
G.hostile=(a,b)=>a!==b&&!b.dead&&!b.gone&&!(b.emerge>0)&&!b.still&&a.mon!==b.mon;
const SC={ash:[1.2,1.1,1],dart:[.8,2.2,1],wave:[2.2,.5,.5],hook:[2.4,.9,.6],reed:[1.6,1.9,.8],note:[2.4,1.6,.6],gust:[2.4,1.2,.5],soul:[1.15,.85,2.2],lance:[1.35,1,2.5]};
// The muzzle may already be partway through a shut gate. Check from the owner on
// launch, then sweep the actual flight segment so a fast deflection can't skip a wall.
function flyShot(s,dt){
  const dx=s.vx*dt,dy=s.vy*dt,dz=s.vz*dt;
  if(!s.flying){
    s.flying=true;
    if(G.barred(s.by,s.x,s.z,s.y))return true
  }
  if(G.barred(s,s.x+dx,s.z+dz,s.y+dy))return true;
  if(s.kind!=='hook'){
    const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dz))/.4);
    for(let i=1;i<n;i++){
      const k=i/n;
      if(G.solid(s.x+dx*k,s.y+dy*k,s.z+dz*k)){
        s.x+=dx*k;s.y+=dy*k;s.z+=dz*k;return true
      }
    }
  }
  s.x+=dx;s.y+=dy;s.z+=dz;
  return s.kind!=='hook'&&G.solid(s.x,s.y,s.z)
}
G.combatTick=function(dt){
  G.tideTick(dt);G.sunTick(dt);G.hazTick&&G.hazTick(dt);
  for(let i=later.length-1;i>=0;i--){const e=later[i];if((e.t-=dt)<=0){later.splice(i,1);e.f()}}
  for(let i=G.echoes.length-1;i>=0;i--){const e=G.echoes[i];if((e.t-=dt)<=0){if(!e.o.dead&&!e.o.gone){G.spark(e.o.x,e.o.y+1.1,e.o.z,0,0,0,.14,1.5,[.4,2,1.3],0);e.by.land(e.o,e.d,e.p,e.dx,e.dz,null,{proj:1,echo:1,quiet:1})}G.echoes.splice(i,1)}}
  // Test against the impact point, not the fighter's current position. Half a metre
  // up keeps a closed gate solid where the stairs meet its sill.
  for(let i=G.shocks.length-1;i>=0;i--){const s=G.shocks[i];if(!s)continue;const r0=s.r;s.r+=s.sp*dt*(1.25-.5*s.r/s.R);for(const o of list){if(s.hit.has(o)||!G.hostile(s.by,o)||Math.abs(o.y-s.y)>1.3)continue;const dx=o.x-s.x,dz=o.z-s.z,d=hyp(dx,dz);if(d-o.r<=s.r&&d+o.r>=r0-.4&&!G.barred(s,o.x,o.z,o.y,.5)){s.hit.add(o);if(o.state==='leap')continue;s.by.land(o,s.d,s.p,dx/(d||1),dz/(d||1),null,{shock:1,source:s.source})}}if(s.r>=s.R)G.shocks.splice(i,1)}
  for(let i=G.shots.length-1;i>=0;i--){const s=G.shots[i];if(!s)continue;s.t-=dt;if(s.h)G.homeIn(s,dt);const c=hue(s.by,SC[s.kind]);let dead=flyShot(s,dt)||s.t<=0;
    if(!s.on&&G.focus&&hyp(s.x-G.focus.x,s.z-G.focus.z)<40){if(s.kind==='soul'||s.kind==='lance')G.magicShot(s,dt);else if(s.kind==='wave'){const ca=Math.cos(s.a),sa=Math.sin(s.a);for(let q=-8;q<=8;q++){const l=q*.15*s.r/1.1,b=q*q*.011,w=1-Math.abs(q)/9;G.spark(s.x+ca*l-sa*b,s.y-.1+q*.035,s.z-sa*l-ca*b,0,0,0,.06,.16+.26*w,c,0)}G.spark(s.x-Math.sin(s.a)*.3+(Math.random()-.5)*1.4*ca,s.y+(Math.random()-.5)*.5,s.z-Math.cos(s.a)*.3-(Math.random()-.5)*1.4*sa,0,.2,0,.3,.13,c,3)}else if(s.kind==='gust'){for(let q=-2;q<=2;q++)G.spark(s.x+Math.cos(s.a)*q*(s.kind==='gust'?.28:.42),s.y-.3+Math.random()*.6,s.z-Math.sin(s.a)*q*(s.kind==='gust'?.28:.42),0,0,0,.16,.5,c,0)}else{G.spark(s.x,s.y,s.z,0,0,0,.09,s.kind==='note'?.95:.6,c,s.kind==='note'?2:0);G.spark(s.x-s.vx*.012,s.y,s.z-s.vz*.012,0,0,0,.2,.26,c,0)}if(s.kind==='hook'){for(let q=1;q<14;q++){const b=s.by;G.spark(lerp(b.x,s.x,q/14),lerp(b.y+1.1,s.y,q/14),lerp(b.z,s.z,q/14),0,0,0,.05,.14,c,0)}}G.light(s.x,s.y,s.z,c,3.2,0,.5)}
    if(!dead)for(const o of list){if(s.hit.has(o)||!G.hostile(s.by,o)||!shotFits(o,s.y))continue;const O=o.hull?o.hull(s.x,s.z):o,dx=O.x-s.x,dz=O.z-s.z;if(hyp(dx,dz)>s.r+o.r||G.barred(s,O.x,O.z,o.y+1)||s.kind==='hook'&&G.covered(s.by,o,O))continue;s.hit.add(o);const l=hyp(s.vx,s.vz)||1;const r=s.by.land(o,s.d*(s.kind==='wave'&&s.g&&s.g.has(o)?.4:1),s.p??(s.kind==='hook'?16:s.kind==='gust'?26:s.d*.9),s.vx/l,s.vz/l,null,{proj:1,source:s.source});if(r===1&&s.kind==='reed'&&o.isP){o.kx=s.vx/l*5.2;o.kz=s.vz/l*5.2}/* a dart that finds you shoves you along */if(s.g)s.g.add(o);if(s.kind==='ash'&&r===1&&o.isP){o.ash=7;G.burst(o.x,o.y+1.1,o.z,26,3,[.36,.34,.32],{life:.9,size:.22,kind:1,a:.8})}
      if(s.on&&r!==2){s.on(o,r);dead=true;break}
      if(r===3){const b=s.by,a=Math.atan2(b.x-s.x,b.z-s.z);s.by=o;s.vx=Math.sin(a)*l*1.6;s.vz=Math.cos(a)*l*1.6;s.vy=(b.y+1-s.y)/Math.max(1,hyp(b.x-s.x,b.z-s.z))*l*1.6;s.d*=2.6;s.t=1.4;s.a=a;s.hit.clear();s.hit.add(o);break}
      if(s.kind==='hook'&&(r===1)){const b=s.by,a=Math.atan2(o.x-b.x,o.z-b.z),D=hyp(o.x-b.x,o.z-b.z);b.bkT=0;b.cnt=.9;if(b.tier>1&&!o.dead){o.hurt(16+Math.min(34,o.hpM*.022),0,b,0,0,{quiet:1,shock:1});G.burst(o.x,o.y+1.1,o.z,24,6,[1.6,.12,.1],{life:.6,size:.13,g:9})}if(!o.dead&&!o.boss&&o.state==='atk'&&G.grade(o.mv)===2&&o.t<o.wt+o.mv.ac/o.sp){/* nothing in it for a line to hold on to, and she is not drawn into it either */if(b.isP)G.ui.word('缠不住')}else if(!o.dead&&!o.boss&&o.id!=='drum'){const tx=b.x+Math.sin(a)*1.5,tz=b.z+Math.cos(a)*1.5,g=G.ground(tx,tz,b.y,1,1);if(g!==null){o.jump({x:tx,y:g,z:tz,T:.22})}}else if(!o.dead&&D>o.r+2){for(let d=D-o.r-1.1;d>1;d-=.4){const tx=b.x+Math.sin(a)*d,tz=b.z+Math.cos(a)*d,g=G.ground(tx,tz,b.y,1.4,1.4);if(g!==null&&!G.blocked(tx,tz,g)){b.jump({x:tx,y:g,z:tz,T:.2+d*.012});b.inv=.35;break}}}}
      if(r!==2&&s.kind!=='wave'){if(s.kind==='lance'&&!o.boss&&o.id!=='drum')continue;dead=true;break}}
    if(dead){if(s.end)s.end();else if(G.focus&&hyp(s.x-G.focus.x,s.z-G.focus.z)<34)G.burst(s.x,s.y,s.z,5,3,c,{life:.25,size:.09});if(s.by.isP&&G.run)G.noise(s.x,s.y,s.z,4.5);G.shots.splice(i,1)}}
  // the voices the dead leave behind drift to whoever felled them
  const p=G.P;for(let i=G.notes.length-1;i>=0;i--){const n=G.notes[i];n.t+=dt;if(n.y>n.gy+.55||n.vy>0){n.vy-=14*dt;n.y+=n.vy*dt;const x=n.x+n.vx*dt,z=n.z+n.vz*dt;const g=G.ground(x,z,n.gy,.8,.8);if(g!==null){n.x=x;n.z=z;n.gy=g}if(n.y<n.gy+.55){n.y=n.gy+.55;n.vy=0}}
    if(n.t>.6&&p&&!p.dead){const dx=p.x-n.x,dy=p.y+1.1-n.y,dz=p.z-n.z,d=hyp(dx,dy,dz),v=Math.min(d,(5+n.t*9)*dt);n.x+=dx/d*v;n.y+=dy/d*v;n.z+=dz/d*v;if(d<.55){if(n.paid)G.ui.gain();else G.run.gain(n.v);G.sfx&&G.sfx.note(n.v);G.spark(n.x,n.y,n.z,0,0,0,.2,.8,[1.2,1.6,1.4],2);G.notes.splice(i,1)}}}
};
}
