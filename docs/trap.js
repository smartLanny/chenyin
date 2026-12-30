// The city's bad manners: two archers and a narrow bridge, somebody behind the gate, bodies that are not dead, a coffin at the top of a stair.
// each of them can be seen beforehand by whoever looks, and each stays where it was the next time
'use strict';
{
const T=THREE,TR=G.TRAP={};
// The arrival at this bell is also used by the crossing from 悬关.
TR.quay=[-2.9,1,93.3,PI+.12];
// ---- old roads: bells that are gone hand you to the nearest one that is left
G.hook('place',(M,B)=>{const R=M.R;if(M.rush)return;const old={market:'quay',gallery:R.boss&&R.boss.mu?'hub':'quay'}[R.bell]||(G.bells.some(b=>b.id===R.bell)?null:'quay');
  if(old){if(R.bell==='gallery'&&R.boss.mu)R.doors.lang=1;R.bell=old;R.bells[old]=1;return M.place(G.bells.find(b=>b.id===old)),{x:M.p.x,y:M.p.y,z:M.p.z,yaw:M.p.yaw}}
  // the boat puts a new traveller down at the end of the landing
  if(B.id==='quay'&&!R.bells.quay){const q=G.HUB.pier;return{x:q[0],y:q[1],z:q[2],yaw:q[3]}}
  // a step to the side of it, so that the bell, the open box and whoever keeps the house are all in sight
  if(B.id==='quay'){const [x,y,z,yaw]=TR.quay;return{x,y,z,yaw}}});

const dead=p=>!p||p.dead||p.gone;
// ---- one mind for whoever lies in wait. o.ph says how
class Wait extends G.MonBrain{
  constructor(a,o){super(a);this.o=o;this.set()}
  reset(){super.reset();if(this.o)this.set()}
  set(){const a=this.a;this.up=0;this.go=0;if(this.o.ph!=='cross'){a.hid=1;a.trap=1}if(this.o.ph==='dead')this.lie()}
  lie(){const a=this.a;a.state='down';a.prn=this.o.prn?1:0;a.dT=1.6;a.t=.62;a.pop=0;a.mx=a.mz=a.vx=a.vz=0;a.yaw=a.homeYaw??a.yaw;
    // every few seconds the chest moves
    if(a.jv&&(this.br=(this.br??2)-.033)<0){this.br=2.6+Math.random()*1.4;a.jv[0]+=1.1;a.jv[2]+=.7}}
  notice(p){if(this.a.hid)return;super.notice(p)}
  wake(by){const a=this.a,p=G.P;if(!a.hid)return;a.hid=0;a.trap=0;this.up=1;this.tg=p;this.react=by==='hit'?.3:this.o.ph==='corner'?.12:0;this.cd=0;this.jump=this.o.ph==='corner'?1:0;if(this.o.ph==='dead'&&by!=='hit'){a.state='down';a.t=1.6*.62;a.dT=1.6}G.sfx&&G.sfx.aggro(a)}
  tick(dt){const a=this.a,o=this.o,p=G.P;
    if(a.hid){a.mx=a.mz=0;a.faceT=null;a.yaw=a.homeYaw;a.po=0;if(o.ph==='dead')this.lie();if(dead(p))return;
      const d=hyp(p.x-o.at[0],p.z-o.at[1]);if(d<o.at[2]&&Math.abs(p.y-a.y)<1.5&&!(p.state==='leap')){if((this.go+=dt)>(o.wt||0))this.wake()}else this.go=0;return}
    if(this.jump&&a.state==='free'){this.jump=0;a.yaw=Math.atan2(p.x-a.x,p.z-a.z);a.begin(a.M.L[o.first??1],'L');this.cd=1.1;return}
    super.tick(dt)}
}
// the pair on the rafts take turns: one draws while the other's dart is in the air. they aim at where you are going to be
const X={t:0,n:0};
class Cross extends G.MonBrain{
  constructor(a,o){super(a);this.o=o;const s0=a.shoot;a.shoot=function(q,vi){const g=this.tg||G.P;if(g){const d=hyp(g.x-this.x,g.z-this.z),t=d/q.sp*.82;let vx=g.vx||0,vz=g.vz||0;const v=hyp(vx,vz);if(v>7){vx*=7/v;vz*=7/v}this.aim=Math.atan2(g.x+vx*t-this.x,g.z+vz*t-this.z)}return s0.call(this,q,vi)}}
  // from the shore they are no targets either: whoever shoots at them is shot at
  zone(p){const a=this.a;return!dead(p)&&(TR.onReed(p)||this.angry()&&hyp(p.x-a.x,p.z-a.z)<17&&!G.hidden(p,a.x,a.y,a.z))}
  notice(){} // these two do not call for help and do not leave their post
  tick(dt){const a=this.a,p=G.P;if(a.dead||a.state!=='free')return;a.mx=a.mz=0;const d=p?hyp(p.x-a.x,p.z-a.z):99;if(!this.zone(p)&&!(d<3.2&&!dead(p))){a.faceT=a.homeYaw;this.on=0;this.cd=.6;if(a.hp<a.hpM&&G.time-(a.lastT||0)>8)a.hp=a.hpM;return}
    if(!this.on){this.on=1;G.sfx&&G.sfx.aggro(a);this.cd=a.o_s>0?.35:1.25}this.tg=p;a.faceT=Math.atan2(p.x-a.x,p.z-a.z);this.cd-=dt;
    if(this.cd<0){if(d<2.6+a.r){a.begin(a.M.L[1],'L');this.cd=1.5}else{
      // Heavier darts on the rafts only. Keep the original stagger and the time to reach the second lid.
      const m=a.M.L[0];a.begin(this.m0||(this.m0={...m,proj:{...m.proj,p:m.proj.p??m.proj.d*.9,d:16},tp:'他们朝你要去的地方吹。箭一出管就滚，离得远也可以往回走'}),'L');this.cd=1.86}}}
}
G.FOES.filter(f=>f[5]&&f[5].ph==='cross').forEach((f,i)=>{const r=G.RAFTS[i];f[1]=r.x;f[2]=r.y;f[3]=r.z;f[4]=Math.atan2(-34-r.x,88-r.z)});
TR.onReed=p=>p.x<-18.4&&p.x>-35.4&&p.z>85.4&&p.z<100&&Math.abs(p.y-1)<1.2;
const rig=M=>{if(M.rush)return;for(const f of M.foes){const a=f.a,o=f.o;if(!a||!o.ph||a.ai instanceof Wait||a.ai instanceof Cross)continue;if(o.ph==='cross'){a.o_s=o.s;a.ai=new Cross(a,o);a.home=f}else a.ai=new Wait(a,o)}};
G.hook('run',rig);G.hook('tick',rig);

// ---- the coffin at the head of the great stair
const CF={x:0,z:-40.6,y:20,on:0,v:0,gone:0,k:0};TR.coffin=CF;
G.hook('props',sc=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;const c=0x3d2c26;for(const s of[-1,1])k.box(s*.46,0,0,.1,.66,2.5,c,4,{tp:1});k.box(0,0,1.22,1,.7,.1,0x4a3429,4);k.box(0,0,-1.22,1,.6,.1,c,4);k.box(0,.05,0,.9,.08,2.4,c,4);
  const n=7;for(let i=0;i<n;i++){const t0=PI*i/n,t1=PI*(i+1)/n,q=(t,e)=>[-Math.cos(t)*(e>0?.6:.54),.66+Math.sin(t)*(e>0?.32:.26),e*1.36],cc=hex(0x54392d);k.quad(q(t0,1),q(t1,1),q(t1,-1),q(t0,-1),cc,4);k.quad([0,.66,1.36],[0,.66,1.36],q(t1,1),q(t0,1),cc.map(v=>v*1.2),4);k.quad([0,.66,-1.36],[0,.66,-1.36],q(t0,-1),q(t1,-1),cc,4)}
  for(const z of[-.8,.8]){k.box(0,-.02,z,1.12,.1,.14,0x2f333c,6);for(const s of[-1,1]){k.box(s*.53,0,z,.06,.72,.14,0x2f333c,6);k.lathe(s*.6,.4,z,[[.001,-.03],[.09,-.03],[.09,.03],[.001,.03]],8,0x6b5028,6)}}
  const m=CF.m=new T.Mesh(k.single.geo(),G.fadeMat());m.castShadow=m.receiveShadow=true;sc.add(m);CF.ob=[-.8,0,.8].map(d=>G.addOb(CF.x,CF.y,CF.z+d,.62,1.2))});
const lay=()=>{CF.on=CF.v=CF.gone=CF.k=0;CF.z=-40.6;CF.y=20;CF.hit=new Set()};
const obs=b=>{if(CF.ob)for(const o of CF.ob)o.r=b?.62:-9};
G.hook('run',()=>{lay();obs(1)});G.hook('rest',()=>{lay();obs(1)});G.hook('respawn',()=>{lay();obs(1)});
const Y=z=>z>-29?14:z<-39.5?20:lerp(14,20,(z+29)/-10.5);
G.hook('tick',(M,dt)=>{const p=M.p;if(M.rush||CF.gone)return;
  if(!CF.on){if(dead(p)||p.state==='leap')return;if(p.z<-31.2&&p.z>-37&&Math.abs(p.x)<3.3&&Math.abs(p.y-Y(p.z))<1){const w=M.foes.find(f=>f.a&&!f.a.dead&&f.a.pair===1);if(!w)return;CF.on=.001;CF.by=w.a;obs(0);G.sfx&&G.sfx.knock&&G.sfx.knock({x:CF.x,y:CF.y,z:CF.z,s:1.4});G.shakeAt({x:0,y:20,z:-40},.25)}return}
  CF.on+=dt;if(CF.on<.42){CF.z+=dt*.9;return}CF.v=Math.min(15,CF.v+dt*(CF.z<-29?15:-5));CF.z+=CF.v*dt;CF.y=Y(CF.z);if((CF.sn=(CF.sn||0)-dt)<0){CF.sn=.11;G.sfx&&G.sfx.thump({x:CF.x,y:CF.y,z:CF.z,s:1.3},1);G.dust(CF.x,CF.y,CF.z-1,4,1.6,.6);G.burst(CF.x,CF.y+.15,CF.z+1,5,4,[1.8,1.1,.4],{life:.3,size:.07})}
  for(const o of G.actors){if(o.dead||o.gone||CF.hit.has(o)&&!o.isP||o===CF.by||Math.abs(o.y-CF.y)>1.4||Math.abs(o.x-CF.x)>.62+o.r||Math.abs(o.z-CF.z)>1.5+o.r)continue;const s=Math.sign(o.x-CF.x)||1;if(o.mon){CF.hit.add(o);o.hurt(120,200,p,s*.5,.86,{shock:1})}else if(o.isP){if(CF.hit.has(o)){}else if(o.inv>0||o.state==='leap')continue;const r=CF.hit.has(o)?0:o.hurt(42,60,CF.by,s*.45,.89,{shock:1});if(r)CF.hit.add(o)}
    if(o.isP&&o.state!=='leap'){const w=.74+o.r-Math.abs(o.x-CF.x);if(w>0)G.walk(o,s*Math.min(w,.3),0)}}
  if(CF.z>-19.6||CF.v<1&&CF.z>-28){CF.gone=1;G.sfx&&G.sfx.smash&&G.sfx.smash({x:CF.x,y:CF.y,z:CF.z,s:1.5});G.shakeAt({x:CF.x,y:CF.y,z:CF.z},.6);G.dust(CF.x,CF.y,CF.z,22,3.4,1);G.burst(CF.x,CF.y+.5,CF.z,34,7,[.5,.34,.22],{life:.8,size:.16,g:9,up:2})}});
G.hook('prop',M=>{const m=CF.m;if(!m)return;m.visible=!!M&&!M.rush&&!CF.gone&&hyp(G.P.x-CF.x,G.P.z-CF.z)<60;if(!m.visible)return;m.position.set(CF.x+(CF.v>1?Math.sin(G.time*47)*.015:0),(Y(CF.z+1.2)+Y(CF.z-1.2))/2+.13,CF.z);m.rotation.x=Math.atan2(Y(CF.z-1.2)-Y(CF.z+1.2),2.4)});
// the yard of 守闸二郎 stands open until he moves. then the wind shuts both ways, so that a step back never ends the fight by mistake
G.hook('tick',M=>{if(M.rush)return;const on=!!(M.fight&&M.B&&M.B.id==='hounds');for(const w of G.winds)if(w.b==='hounds'&&w.on!==on)G.windOn(w,on)});
// the veil at the head of the stair to 招魂台, hung only if somebody waits behind it
if(G.BOSSES.feng&&!G.winds.some(w=>w.b==='feng')){const{head:H,a}=G.ZHAO_WAY;G.winds.push({b:'feng',x:H[0]-Math.cos(a)*.4,y:H[1],z:H[2]-Math.sin(a)*.4,a:PI/2-a,w:4.4,go:1})}
}
