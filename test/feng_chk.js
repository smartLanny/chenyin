// the rules of the fight, without pictures. node test/feng_chk.js
const{start}=require('./n');(async()=>{const r=await start({w:390,h:844});let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log((v?'ok   ':'FAIL ')+n,x)};
const set=async(f='xun',cu)=>{await r.go(f,{tut:99,gate:true,bells:{quay:1,market:1},boss:{hounds:1,mu:1},lv:{vit:3,str:3,end:3}});await r.ev(cu=>{const M=G.run,D=G.BOSSES.feng,p=G.P;for(const f of M.foes)if(f.a){f.a.remove();f.a=null}M.foes=[];M.mkBoss('feng');p.reset(...D.in);p.hp=p.hpM;p.heals=p.healM;if(cu)p.curse=cu;G.readInput=()=>{p.mx=p.mz=0};M.bs.feng.a.act=true;M.startBoss('feng');window.a=M.bs.feng.a;window.p=p;window.think=a.ai.tick;const t0=a.ai.tick.bind(a.ai);window.mute=1;a.ai.tick=dt=>{if(!mute)t0(dt)};
  window.foot=()=>{a.settle();a.mount(0);a.ho.mode='gone';a.ho.mesh.visible=false;a.hp=a.hpM*.45;a.sh=4;a.asleep=0;a.ai.wk=1;a.state='free';a.x=-44;a.z=-92;p.x=-44;p.z=-84}},cu);await r.run(.1)};
await set();
// a wedge can be cut out, and what was coming for you goes home
await r.ev(()=>{foot();G.fengHaz.plant([-44,32,-90],p.x,p.z-1.4,.1,-1,a,{})});await r.run(.5);let h0=await r.ev(()=>{p.hp=p.hpM;p.aim=Math.PI;p.yaw=Math.PI;G.setLock&&G.setLock(null);p.begin(p.M.L[0]);p.aim=Math.PI;return[a.hp,a.po,G.fengHaz.WG.filter(w=>w.st).length]});await r.run(1.2);let h1=await r.ev(()=>[a.hp,a.po,G.fengHaz.WG.filter(w=>w.st).length]);ok('cut wedge',h0[2]===1&&h1[2]===0&&h1[0]<h0[0],h0+' -> '+h1);
// left alone, it calls the thunder down
await r.ev(()=>{p.state='free';p.hp=p.hpM;a.hp=a.hpM*.45;G.fengHaz.plant([-44,32,-90],p.x,p.z-1.2,.1,.9,a,{d:24,p:44})});await r.run(1.6);ok('armed wedge strikes',await r.ev(()=>p.hp<p.hpM&&a.hp===a.hpM*.45));
// two turned blows and he kneels
for(const mt of[1,0]){await set();if(!mt)await r.ev(()=>foot());else await r.ev(()=>{a.settle();a.asleep=0;a.ai.wk=1;a.state='free'});await r.ev(()=>{a.begin(a.M.L[a.mtd?0:12]);a.opened(p);a.pry(p)});await r.run(2);const s1=await r.ev(()=>a.state);await r.ev(()=>{a.begin(a.M.L[a.mtd?0:12]);a.opened(p);a.pry(p)});await r.run(.3);const s2=await r.ev(()=>a.state);await r.run(6);ok('two turns, kneel '+(mt?'mounted':'on foot'),s1!=='broken'&&s2==='broken',s1+' '+s2+' then '+await r.ev(()=>a.state))}
// the floor under his life: nothing takes him from the saddle to the grave in one go
await set();await r.ev(()=>{a.settle();a.asleep=0;a.ai.wk=1;a.state='free';a.hurt(99999,0,p,0,1,{})});await r.run(.1);let q=await r.ev(()=>[a.dead,a.hp/a.hpM]);await r.ev(()=>{mute=0});await r.run(6);ok('half first',!q[0]&&q[1]>=.499,q+' '+await r.ev(()=>[a.mtd,a.sh,a.state]));
// killed on foot
await r.ev(()=>{p.hp=p.hpM;p.inv=9;a.inv=0;a.hurt(99999,0,p,0,1,{})});await r.run(6);ok('dies',await r.ev(()=>a.dead&&G.run.R.boss.feng&&!G.run.fight),JSON.stringify(await r.ev(()=>[a.dead,G.run.R.boss,G.run.fight,G.fengHaz.zaps.length])));
await r.run(8);ok('body and horse gone',await r.ev(()=>!a.ho.mesh.visible));
// the curse: turned blow, thunder on the one who struck; a breath, thunder on you
await set('xun','thunder');await r.ev(()=>{foot();p.curse='thunder';p.inv=0;a.x=p.x;a.z=p.z-2.2;a.aim=0;window.h0=a.hp;p.aim=p.yaw=Math.PI;window.dd=0;window.mz=0;a.begin(a.M.L[12])});for(let i=0;i<60;i++){await r.ev(()=>{mz=Math.max(mz,G.fengHaz.zaps.length);if(a.state==='atk'&&a.t>a.wt-.08&&!dd){dd=1;p.want('skill')}});await r.run(1/30)}ok('curse, turned blow',await r.ev(()=>mz===1&&a.hp<h0),await r.ev(()=>[mz,a.hp-h0]+''));
await r.ev(()=>{p.state='free';a.x=-44;a.z=-98;p.hp=p.hpM*.5;p.heals=2;mz=0;window.lo=9e9;p.want('heal')});for(let i=0;i<70;i++){await r.ev(()=>{if(G.fengHaz.zaps.length&&!mz){mz=1;window.hh=p.hp}lo=mz?Math.min(lo,p.hp-hh):lo});await r.run(1/30)}ok('curse, breath',await r.ev(()=>mz===1&&!p.dead),await r.ev(()=>[mz,lo]+''));
// lost, and back again
await set();await r.ev(()=>{mute=0});await r.run(8);await r.ev(()=>{p.inv=0;p.hurt(9999,99,a,0,1,{})});await r.run(1);const d1=await r.ev(()=>p.dead);await r.run(6);const st=await r.ev(()=>[p.dead,G.run.fight,G.run.bs.feng&&G.run.bs.feng.a.mtd,G.run.bs.feng&&G.run.bs.feng.a.hp,G.fengHaz.zaps.length,G.fengHaz.WG.filter(w=>w.st).length,G.scene.children.filter(o=>o.visible&&o.userData&&o.userData.uDis).length]);ok('death and return',d1&&!st[0]&&!st[1]&&st[4]===0&&st[5]===0,JSON.stringify(st));
await r.ev(()=>{const G_=G.run;p.reset(-36.8,29.6,-70.2,-2.7);p.hp=p.hpM});await r.run(.6);const cx=await r.ev(()=>[G.run.ctx&&G.run.ctx.k,G.run.bs.feng&&G.run.bs.feng.a.asleep]);await r.ev(()=>G.run.ctx&&G.run.ctx.f());await r.run(4);ok('through the wind',await r.ev(()=>G.run.fight&&G.run.B.id==='feng'),JSON.stringify([cx,await r.ev(()=>[p.x,p.y,p.z])]));
// levels of difficulty
for(const d of[0,1,2]){console.log('     hp at difficulty',d,await r.ev(d=>{G.setDiff(d);G.run.mkBoss('feng');return G.run.bs.feng.a.hpM},d))}
console.log(bad?bad+' FAILED':'all ok');await r.b.close()})().catch(e=>{console.log(e);process.exit(1)})
