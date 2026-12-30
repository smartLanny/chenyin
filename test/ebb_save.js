// node test/ebb_save.js — leave the canal as the mist falls, stays low and rises again.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {p,b,ev,run,go}=await start(),cdp=await p.context().newCDPSession(p);
 const tap=s=>p.locator(s).tap({timeout:4000});
 const road=(id,x,y,z,ebb)=>go(id,{city:'que',tut:99,gate:true,bells:{quay:1},bell:'quay',boss:{mu:1},
   at:{x,y,z,a:-Math.PI/2,h:6,b:2,r:0,ebb},folk:{k:{ban:1}},souls:245,xseen:1});
 const mist=()=>ev(()=>[Math.max(G.run.ebb||0,0),G.U.uFogY.value]);
 const saved=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road[G.run.id].at);
 const resume=async()=>{const old=await mist();await tap('#bPause');await tap('#scr [data-q]');await tap('#scr [data-a=go]');assert.deepEqual(await mist(),old)};
 const switchTo=async id=>{await tap('#bPause');await tap('#scr [data-q]');await tap('#scr [data-a=sel]');await tap('#scr [data-f='+id+']');await tap('#scr [data-go]')};
 try{
   await road('shi',-9.1,0,76);await road('xun',-9.1,0,76);await run(.4);assert.deepEqual(await mist(),[0,-1.4]);
   assert.equal(await ev(()=>G.run.look()?.n),'打更');await tap('#ctx');await run(1.2);
   const [left,fall]=await mist();assert.ok(left>99&&fall< -1.4&&fall> -9.4);
   await resume();await run(3.5);
   const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
   await touch('touchStart',[{x:86,y:740,id:1}]);await touch('touchMove',[{x:86,y:680,id:1}]);
   await run(1.8);await touch('touchEnd',[]);await run(.5);
   const low=await mist();assert.ok(low[0]>90&&low[1]===-9.4&&await ev(()=>G.P.y< -4.6&&G.P.hp===6));
   // Real pagehide saves the last few steps since the previous automatic save.
   await p.reload();await p.waitForFunction(()=>G.ready);await ev(()=>G.manual=true);await tap('#scr [data-a=go]');
   assert.deepEqual(await mist(),low);assert.ok((await saved()).y< -4.6);
   await run(2);assert.ok(await ev(()=>!G.P.inFog&&G.P.hp===6&&!G.P.dead));
   assert.ok(Math.abs((await mist())[0]-low[0]+2)<.01);await resume();
   const from=await mist();await switchTo('shi');assert.deepEqual(await mist(),[0,-1.4]);
   await run(.2);await switchTo('xun');assert.deepEqual(await mist(),from);assert.equal(await ev(()=>G.P.hp),6);
   console.log('ok  clapper, touch descent, pagehide, resume, switch roads, no extra time');
   // Short saves exercise the last seconds of the same effect without waiting 100 seconds.
   await road('shi',-19,-6,76,{left:.25,level:-9.4});await run(1);
   const [done,rise]=await mist();assert.ok(done===0&&rise> -9.4&&rise< -7);
   await resume();await run(3.5);assert.ok(await ev(()=>G.P.dead&&G.run.R.drop?.n===245));assert.equal(await saved(),null);
   await run(6);assert.deepEqual(await mist(),[0,-1.4]);assert.ok(await ev(()=>!G.P.dead&&G.run.R.drop?.n===245));
   await tap('#bPause');assert.ok(!(await saved()).ebb);await tap('[data-c]');
   for(const bad of [undefined,{left:101,level:-9.4},{left:4,level:-90},{left:'5',level:-9.4}]){
     await road('du',-9.1,0,76,bad);assert.deepEqual(await mist(),[0,-1.4])
   }
   console.log('ok  returning mist, death, revival, old and malformed saves');
   // Before the timer existed, a dry landing below the high water mark was safe at save time.
   const old=require('./saves/2026-12-canal.json').road.xun;
   await go('xun',old);assert.deepEqual(await mist(),[15,-9.4]);await run(2);
   assert.equal(await ev(()=>G.P.hp),6);await resume();
   assert.ok((await mist())[0]<13.01);assert.equal(await ev(()=>G.run.R.souls),245);
   await road('shi',-19,-6,76,{left:0,level:-1.4});
   await resume();assert.deepEqual(await mist(),[0,-1.4]);
   await road('shi',-19,-6,76,{left:'20',level:-9.4});assert.deepEqual(await mist(),[0,-1.4]);
   console.log('ok  one legacy escape window, no refreshed or malformed timer');
   const ebb={left:71,level:-9.4};
   await road('du',-4,1,92.7,ebb);await run(.4);await tap('#ctx');await run(1.2);
   assert.ok(await ev(()=>G.paused&&G.P.hp===G.P.hpM));assert.ok((await saved()).ebb.left>69&&(await saved()).ebb.left<71);
   await tap('#scr [data-x]');await run(.4);await resume();
   await road('du',-6.7,.4,108.8,ebb);await run(.4);await tap('#ctx');await run(1.2);
   await p.waitForFunction(()=>G.city==='xuan'&&G.mode==='game'&&!G.lost);
   assert.deepEqual(await mist(),[0,-1.4]);assert.ok(!(await saved()).ebb);
   console.log('ok  rest preserves the timer, the ferry leaves it behind')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
