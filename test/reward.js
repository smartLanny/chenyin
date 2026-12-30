// node test/reward.js — finish real bosses with one scripted lethal hit, then test the save and the flight separately.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {ev,run,p,b}=await start({w:844,h:390,desk:true});
 const key=k=>p.keyboard.press(k),click=k=>p.locator('#scr ['+k+']').click({timeout:3500});
 const begin=async(opts={})=>{await ev(async opts=>{
   const R=G.newRoad('xun');Object.assign(R,{intro:2,bells:{quay:1},souls:170,gate:true,tut:99,
     at:{x:0,y:10.1,z:17.2,a:Math.PI,h:70,b:1,r:0}},opts);
   for(const k of [R.eq.ring,R.eq.ring2])if(k&&!R.inv.includes(k))R.inv.push(k);
   await G.ui.start('xun')
 },opts);await run(.3)};
 const end=async(id='mu')=>ev(id=>{
   const M=G.run;if(!M.fight)M.startBoss(id);
   const a=M.boss,r=M.R;if(a!==M.bs[id]?.a)throw Error('wrong opponent '+id);
   const base=Math.max(1,Math.round(a.def.notes*(1+r.cyc*.35)/30)),gain=30*Math.round(base*(1+(M.sheet.sl||0)));
   const total=r.souls+gain;if(a.crack&&id==='bell')a.crack();a.hurt(1e6,0,M.p,0,1,{exec:1});
   if(!a.dead)throw Error('survived '+id);return total
 },id);
 const state=()=>ev(()=>{const R=G.run.R,S=JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun;
   return [R.souls,S.souls,!!S.boss.mu,G.notes.length]});
 const reload=async()=>{await p.reload();await p.waitForFunction(()=>G.ready);await ev(()=>G.manual=true);await click('data-a=go');await run(.5)};
 try{
   await begin();await key('KeyE');await run(1.8);assert.equal(await ev(()=>G.run.B?.id),'mu');
   const first=await end();assert.deepEqual(await state(),[first,first,true,30]);
   await run(1.15);await key('Escape');await click('data-q');await click('data-a=go');await run(4);
   assert.deepEqual(await state(),[first,first,true,0]);
   await begin();await end();await reload();assert.deepEqual(await state(),[first,first,true,0]);
   console.log('ok  title, reload and persisted win',first);
   const eq=await ev(()=>({...G.START_FOR.xun,ring:'salt',ring2:'doll'}));
   await begin({eq,curse:'hunger',curses:['hunger']});assert.equal(await ev(()=>G.run.sheet.sl),.2);
   const boosted=await end();assert.deepEqual(await state(),[boosted,boosted,true,30]);
   await ev(()=>{G.dropNote(G.P.x,G.P.y,G.P.z,5)});await run(4.8);
   assert.equal(await ev(()=>G.notes.length),0);assert.equal(await ev(()=>G.run.R.souls),boosted+6);
   await ev(()=>{const M=G.run,b=G.bells.find(k=>k.id==='hub');M.rest(b);G.ui.bell(b)});
   await click('data-again');await run(.3);assert.ok(await ev(()=>G.run.R.cyc===1&&G.run.again));
   const twice=await end();assert.deepEqual(await state(),[twice,twice,true,30]);
   await ev(()=>{G.P.inv=0;G.P.hurt(1e5,0,null,0,1)});await run(7);
   assert.ok(await ev(()=>!G.P.dead&&!G.run.R.drop&&!G.run.R.inv.includes('doll')));
   assert.deepEqual(await state(),[twice,twice,true,0]);
   console.log('ok  separate pickups, salt rounding, curse, rematch, paper double',boosted,twice);
   await begin({eq:{...eq,ring2:'coin'}});const coin=await end();
   await ev(()=>{G.P.inv=0;G.P.hurt(1e5,0,null,0,1)});const lost=Math.round(.3*coin);
   assert.deepEqual(await ev(()=>[G.run.R.souls,G.run.R.drop?.n]),[coin-lost,lost]);
   await begin();await ev(()=>{for(let i=0;i<260;i++)G.dropNote(0,12,4)});
   const capped=await end();assert.equal((await state())[1],capped);
   await begin({boss:{mu:1,heng:1,robe:1},at:{x:0,y:44,z:-125,a:Math.PI,h:75,b:2,r:1}});
   const final=await end('bell');assert.deepEqual(await state(),[final,final,true,30]);
   await run(3.4);assert.ok(await ev(()=>!!G.cine()));await reload();
   assert.deepEqual(await state(),[final,final,true,0]);assert.ok(await ev(()=>G.run.R.boss.bell));
   console.log('ok  coin, bell keeper and ending',final);
   await ev(()=>G.startRush('xun','mu'));await run(1);await end();
   assert.deepEqual(await state(),[0,final,true,0]);await run(4);assert.equal(await ev(()=>G.sv.road.xun.souls),final);
   await ev(()=>G.startRush('xun'));await run(1);await end('dang');
   assert.deepEqual(await state(),[0,final,true,0]);await run(4.5);await click('data-b');
   assert.deepEqual(await ev(()=>[G.rushSave().cur?.i,G.sv.road.xun.souls,
     JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun.souls]),[1,final,final]);
   console.log('ok  no story payout from practice or putting down a full run')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
