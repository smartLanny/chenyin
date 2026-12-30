// node test/loot_save.js — finish the selected foes directly. Check the actual save before the pickup effect.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {ev,go,run,p,b}=await start({engine:process.env.ENGINE||'chromium',desk:true,w:844,h:390});
 const begin=async(opts={},id='xun')=>{await go(id,{gate:true,tut:99,bells:{quay:1},...opts});await run(.3)};
 const saved=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road[G.run.id]);
 const reload=async()=>{await p.reload();await p.waitForFunction(()=>G.ready);await ev(()=>G.manual=true);
   await p.locator('#scr [data-a=go]').click();await run(.5)};
 const travel=async city=>{await ev(c=>G.travel(c,null,c==='xuan'?'gd':'quay'),city);
   await p.waitForFunction(c=>G.city===c&&!G.lost&&G.P&&G.mode==='game',city);await run(.5)};
 const watch=()=>ev(()=>{if(!window.items){const item=G.ui.item;G.ui.item=i=>{items.push(i.id);item(i)}}window.items=[]});
 const messages=()=>ev(()=>window.items);
 const fall=async(k='brig',exec=true)=>ev(([k,exec])=>{
   const M=G.run,a=M.foes.find(f=>f.o.once===k).a;if(!a||a.dead)throw Error('not present '+k);
   a.ex=exec;a.die(M.p,0,1)
 },[k,exec]);
 const boss=async k=>ev(k=>{const M=G.run;if(!M.fight||M.B.id!==k)throw Error('expected '+k+', got '+M.B?.id);M.boss.die(M.p,0,1)},k);
 const got=(s,k,it)=>{assert.ok(s.got[k],k);for(const arr of [s.inv,s.fresh])assert.equal((arr||[]).filter(x=>x===it).length,1,it)};
 const absent=k=>ev(k=>!G.run.foes.find(f=>f.o.once===k).a,k);
 try{
   await begin();await fall();let R=await saved();got(R,'brig','brig');assert.equal(R.souls,65);
   await run(.55);await reload();await run(4);R=await saved();got(R,'brig','brig');
   assert.ok(await absent('brig'));assert.equal(await ev(()=>G.run.R.souls),65);
   console.log('ok  reload during execution, once-only armour and 65');
   const eq=await ev(()=>({...G.START_FOR.xun,ring:'salt'}));
   const salt={eq,inv:[...Object.values(eq).filter(Boolean)],curse:'hunger',curses:['hunger']};
   await begin(salt);await watch();await fall();R=await saved();assert.equal(R.souls,76);assert.equal(R.curse,'hunger');
   await run(.4);assert.deepEqual(await ev(()=>G.notes.length),0);await run(.3);
   assert.deepEqual(await ev(()=>G.notes.map(n=>n.v)),[...Array(11).fill(5),2,2,2,1,1,1,1]);
   assert.deepEqual(await messages(),[]);await run(1);assert.deepEqual(await messages(),['brig']);
   await run(5);assert.deepEqual(await ev(()=>[G.notes.length,G.run.R.souls]),[0,76]);
   await ev(()=>G.run.foes.find(f=>f.k==='husk'&&!f.o.once&&f.a).a.die(G.P,0,1));
   assert.equal(await ev(()=>G.run.R.souls),76);
   const ordinary=await ev(()=>G.notes.reduce((s,n)=>s+Math.round(n.v*1.2),0));assert.ok(ordinary>0);
   await run(6);assert.equal(await ev(()=>G.run.R.souls),76+ordinary);
   await begin({...salt,eq:{...eq,body:'brig'},inv:[...salt.inv,'brig']},'shi');await watch();await fall('brig',false);
   R=await saved();assert.equal(R.souls,76+54);assert.equal(R.inv.filter(x=>x==='brig').length,1);
   await run(6);assert.deepEqual(await messages(),[]);assert.equal(await ev(()=>G.run.R.souls),130);
   console.log('ok  curse, salt per note, separate ordinary notes and duplicate sale');
   const pit={x:52.5,y:2.4,z:60.5,a:0,h:80,b:1,r:0};
   await begin({at:pit});assert.ok(!await ev(()=>G.run.fight||G.run.bs.bandit));
   await begin({at:pit,boss:{mu:1,heng:1}});await boss('bandit');
   R=await saved();got(R,'bandit','wunail');assert.ok(R.wuHere&&R.boss.bandit);
   await reload();assert.ok(!await ev(()=>G.run.bs.bandit2||G.run.fight));
   await ev(()=>G.P.reset(-4,0,77.5,0));await run(.2);await ev(()=>G.P.reset(52.5,2.4,60.5,0));await run(.3);
   await watch();await boss('bandit2');R=await saved();got(R,'bandit2','wuhood');got(R,'bandit','wunail');
   await run(2.5);assert.deepEqual(await messages(),[]);await run(2.4);assert.deepEqual(await messages(),['wuhood']);
   console.log('ok  both encounters, no immediate return on reload, headwrap once');
   const intro={intro:1,inq:{l:2,seal:6},at:{x:0,y:10,z:152.5,a:Math.PI,h:80,b:1,r:0}};
   await begin(intro);await watch();await boss('dang');R=await saved();got(R,'tomb_horn','duanjiao');assert.ok(R.boss.dang&&R.inq.les.ul);
   await run(2.5);assert.deepEqual(await messages(),[]);assert.equal(await ev(()=>G.P.heals),1);
   await run(2.5);assert.deepEqual(await messages(),['duanjiao']);assert.ok(await ev(()=>G.P.heals===G.P.healM));
   await reload();got(await saved(),'tomb_horn','duanjiao');
   console.log('ok  horn, delayed message and refill, tutorial flag');
   // A new night resets the fight, keeps the horn, and pays for a duplicate only after a new kill.
   await begin({boss:{mu:1,heng:1,robe:1,bell:1,dang:1},ended:'chen',got:{tomb_horn:1},
     inv:['arm0','head0','body0','duanjiao'],inq:{o:1},folk:{k:{zhong:1}}});
   await ev(()=>{G.run.again2();G.ui.start('xun')});await run(.4);
   await ev(()=>G.P.reset(-4,.4,108.6,0));await run(.4);await p.keyboard.press('KeyE');await run(10);
   await ev(()=>G.P.reset(8.6,10,144,-Math.PI/2));await run(2);
   await boss('dang');assert.equal((await saved()).souls,135);await run(6);assert.equal(await ev(()=>G.run.R.souls),135);
   await begin({at:pit,cyc:1,boss:{mu:1},got:{bandit:1},inv:['arm0','head0','body0','wunail']});
   const second=await ev(()=>30*Math.max(1,Math.round(G.run.boss.def.notes*1.35/30)));
   await boss('bandit');await run(5);assert.equal(await ev(()=>G.run.R.souls),second);
   console.log('ok  next cycle: repeated horn sale, no repeated hook');
   const gotOld={brig:1,bandit:1,tomb_horn:1};
   await begin({got:gotOld,boss:{mu:1,dang:1,bandit:1}});await reload();assert.ok(await absent('brig'));
   assert.ok(!await ev(()=>G.run.R.inv.some(x=>['brig','duanjiao','wunail'].includes(x))));
   await begin({boss:{mu:1}});await watch();await fall('elite',false);await travel('xuan');got(await saved(),'elite','lead');
   await fall('gao');R=await saved();got(R,'gao','chanma');const total=R.souls;await travel('que');await run(3.5);
   assert.deepEqual(await messages(),[]);assert.ok(await absent('elite'));R=await saved();got(R,'gao','chanma');assert.equal(R.souls,total);
   console.log('ok  no retroactive payout, both cities, no stale message');
   for(const k of ['dang','bandit']){
     await ev(k=>G.startRush('xun',k),k);await run(1);await boss(k);await run(5);
     assert.deepEqual(await ev(()=>[G.run.R.souls,G.run.R.got]),[0,{}]);const story=await saved();
     assert.deepEqual([story.inv,story.got,story.souls],[R.inv,R.got,total])
   }
   console.log('ok  no story rewards from practice')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
