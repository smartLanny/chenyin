const{go}=require('./xuan_lib');(async()=>{const r=await go({},{doors:{xz:1,lift1:1,lift2:1,cable:1},boss:{mu:1}});const S=()=>r.ev(()=>JSON.stringify({c:G.city,at:[G.P.x,G.P.y,G.P.z].map(v=>+v.toFixed(1)),hp:Math.round(G.P.hp),b:G.P.heals,bell:G.run.R.bell,ctx:G.run.ctx&&G.run.ctx.n,foes:G.run.foes.length,bs:Object.keys(G.run.bs)}));
const wait=c=>r.p.waitForFunction(c=>G.P&&G.mode==='game'&&!G.lost&&G.city===c,c);
await r.ev(()=>{G.P.hp=50;G.P.heals=1;G.run.R.souls=300});await r.at([-1.6,0,57.5,Math.PI]);await r.run(.4);console.log('船',await S());
await r.ev(()=>G.run.look().f());await r.run(1.2);await r.p.waitForTimeout(50);await wait('que');console.log('到阕城',await S());await r.run(.5);console.log(await S());
await r.at([-6.7,.4,108.8,0]);await r.run(.4);console.log('码头西边',await S());await r.ev(()=>G.run.look().f());await r.run(1.2);await r.p.waitForTimeout(50);await wait('xuan');await r.run(.5);console.log('到悬关',await S());await r.shot('q0');
// death: wake at the bell, find what was dropped
await r.at([24,-.6,32,0]);await r.run(.3);await r.ev(()=>{const f=G.run.foes[0].a;G.P.hp=1;G.P.inv=0;G.P.hurt(50,10,f,0,1)});await r.run(1.5);await r.shot('q1');await r.run(4);console.log('死后',await S(),await r.ev('JSON.stringify(G.run.R.drop)'));
// respawn while the last bell is in the other city
await r.ev(()=>{G.run.R.bell='quay';G.P.hp=1;G.P.inv=0;G.P.hurt(50,10,G.run.foes[0].a,0,1)});await r.run(6);console.log('记着阕城的钟而死在悬关',await S());
// reload the page in 悬关
await r.ev('G.run.save()');await r.p.reload();await r.p.waitForFunction('G.ready===true');await r.ev('G.manual=true');console.log('重开页面 城='+await r.ev('G.city'));await r.ev('G.frame(.03)');await r.shot('q2');await r.ev("G.ui.start('xun')");await r.run(.5);console.log(await S());
await r.ev('G.ui.map()');await r.p.waitForTimeout(100);await r.shot('q3');await r.ev('G.ui.close()');
// arena
await r.at([0,32.2,-32.3,Math.PI]);await r.run(.4);console.log('关门',await S());await r.shot('q4');await r.ev(()=>G.run.look().f());await r.run(1.6);await r.shot('q5');await r.run(2);await r.shot('q6');console.log(await S(),await r.ev('G.run.fight'));
// another fighter whose road is old
await r.ev(()=>{G.newRoad('shi');G.sv.road.shi.intro=2;G.ui.start('shi')});await r.p.waitForTimeout(100);await wait('que');await r.run(.3);console.log('旧存档',await S());await r.shot('q7');
await r.grid([0,1,2,3,4,5,6,7].map(i=>'q'+i),4,'q');await r.b.close()})()
