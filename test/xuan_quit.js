// node test/xuan_quit.js — quit in transit, switch roads, reclaim a drop, ride both ways.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {p,b,ev,run}=await start({desk:true,w:844,h:390});
 const click=s=>p.locator('#scr ['+s+']').click(),key=k=>p.keyboard.press(k);
 const quit=async()=>{await key('Escape');await click('data-q')};
 const arrived=async city=>{
   // G.travel queues the city change for the next task, outside the frame.
   await ev(()=>new Promise(done=>setTimeout(done,0)));
   await p.waitForFunction(()=>G.mode==='game'&&!G.lost&&!!G.P);
   assert.equal(await ev(()=>G.city),city);await run(.3)
 };
 const enter=async id=>{
   if(id){await click('data-a=sel');await click('data-f='+id);await click('data-go')}
   else await click('data-a=go');
   await p.waitForFunction(()=>G.mode==='game'&&!G.lost&&!!G.P);
   await run(.4);await arrived('xuan')
 };
 const state=()=>ev(()=>{const p=G.P,R=JSON.parse(localStorage.getItem('chenyin.save.v2')).road[G.run.id];
   return [G.run.id,R.city,+p.x.toFixed(1),+p.z.toFixed(1),p.hp,p.heals,R.souls,R.drop?.n||0,!!R.doors.cable]});
 const ride=async()=>{await key('KeyE');await run(1.7);assert.ok(await ev(()=>G.run.riding&&G.P.state==='leap'&&G.P.x<-38))};
 try{
   await ev(()=>{
     const road=(id,x,y,z,a,h,b,doors,souls,drop=null)=>Object.assign(G.newRoad(id),{
       intro:2,city:'xuan',xseen:1,tut:99,bells:{gd:1,quay:1},bell:'gd',boss:{mu:1},at:{x,y,z,a,h,b,r:0},doors,souls,drop});
     road('xun',-35.2,30,-25,-Math.PI/2,77,2,{cable:1,lift1:1,lift2:1},245);
     road('shi',-1.6,0,57.5,Math.PI,58,1,{},80,{city:'xuan',x:-1.6,y:0,z:54.9,n:137});
     road('du',-1.15,0,24.9,Math.PI,72,2,{lift1:1,lift2:1},33);
     G.sv.cur='xun';G.save();G.ui.title()
   });
   await enter();const startAt=await state();await ride();await quit();await enter('shi');
   assert.deepEqual(await state(),['shi','xuan',-1.6,57.5,58,1,80,137,false]);
   await p.keyboard.down('KeyW');await run(.6);await p.keyboard.up('KeyW');
   assert.deepEqual((await state()).slice(6),[217,0,false]);await quit();
   await enter('du');await key('KeyE');await run(2);
   assert.ok(await ev(()=>G.XDEN.can()&&G.run.riding));await quit();
   assert.ok(await ev(()=>!G.XPLAY.lift.on&&!G.XDEN.can()&&!document.body.matches('.ride,.hop')));
   await enter('xun');assert.deepEqual(await state(),startAt);await ride();await quit();
   await enter();assert.deepEqual(await state(),startAt);
   await ride();await run(4);await arrived('que');
   assert.deepEqual(await state(),['xun','que',17,-18.4,77,2,245,0,true]);
   await key('KeyE');await run(1.2);await arrived('xuan');
   assert.deepEqual(await state(),['xun','xuan',-23.6,-25,77,2,245,0,true]);
   console.log('ok  cable, lift, switch roads, reclaim, resume, round trip')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
