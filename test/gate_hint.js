// node test/gate_hint.js — the last gate points to the unsolved side(s), independent of kill order.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {ev,go,run,p,b,shot}=await start({engine:process.env.ENGINE||'chromium',w:320,h:568});
 const begin=(boss,extra={})=>go('xun',{gate:true,tut:99,bells:{quay:1,hub:1},boss:{mu:1,...boss},got:{helm:1},...extra});
 try{
   for(const [boss,yes,no] of [[{},/西.*守灵.*东.*线/,/灵堂/],[{heng:1},/东.*百衣堂/,/灵堂|唱诗阁/],[{robe:1},/西.*塔脊/,/百衣|线/],[{heng:1,robe:1},/^$/,/门/]]){
     await begin(boss,{at:{x:-.8,y:26,z:-61.7,a:Math.PI,h:76,b:1,r:0}});await run(.5);
     const data=await ev(()=>{
       const d=G.doors.find(d=>d.id==='top'),e=document.querySelector('#ctx');
       return {n:e.classList.contains('on')?e.textContent:'',open:G.run.doorOpen(d),solid:d.obs.some(x=>x.r>0),
         west:G.BOSSES.heng.c[0]<d.x,east:G.BOSSES.robe.c[0]>d.x,area:G.AREAS.choir.n}
     });console.log('gate',boss,data);
     assert.ok(data.west&&data.east);assert.equal(data.area,'百衣堂');assert.equal(data.open,!!(boss.heng&&boss.robe));
     assert.notEqual(data.solid,data.open);assert.match(data.n,yes);assert.doesNotMatch(data.n,no);
     if(!data.open&&process.env.PIC){
       for(const [width,height] of [[320,568],[568,320]]){
         await p.setViewportSize({width,height});await ev(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));await run(.4);
         const rect=await ev(()=>{const box=id=>document.querySelector(id).getBoundingClientRect(),q=box('#ctx'),s=box('#stick');
           return [q.left,q.right,Math.min(s.right,q.right)-Math.max(s.left,q.left),Math.min(s.bottom,q.bottom)-Math.max(s.top,q.top)]});
         console.log(width,'left right stick dx dy',rect);assert.ok(rect[0]>=0&&rect[1]<=width&&(rect[2]<=0||rect[3]<=0));
         await shot((process.env.PIC==='1'?'':process.env.PIC+'/')+'gate-'+(Object.keys(boss)[0]||'none')+'-'+width)
       }
     }
   }
   await begin({heng:1},{sa:{gallery:1}});
   const ask=()=>ev(()=>{const m=G.YING.talk(G.run).at(-1).ask.find(q=>q[0]==='问问路')[1];return Array.from({length:6},()=>m()[0].t)});
   const hints=await ask();console.log('hints after hall',hints);
   assert.ok(hints.some(t=>/东.*百衣堂/.test(t)));assert.equal(hints.filter(t=>t.includes('百衣堂')).length,1);
   for(const boss of [{},{dang:1}]){
     await go('xun',{boss,bells:{quay:1}});assert.match((await ask())[0],/往北，过桥/)
   }
   await begin({});const before=await ask();assert.match(before[1],/守灵/);assert.ok(!before.some(t=>t.includes('百衣堂')));
   await begin({heng:1,robe:1});const cleared=await ask();assert.equal(cleared[0],before[0]);assert.match(cleared[1],/晾布门/);
   assert.ok(!cleared.some(t=>t.includes('百衣堂')||t.includes('守灵')));
   await begin({heng:1,shades:1,hounds:1,bandit:1,feng:1});
   const near=await ask();console.log('hints near end',near);assert.ok(near.some(t=>t.includes('百衣堂'))&&near.some(t=>t.includes('风箱坊')));
   await begin({},{souls:20,folk:{ji:1,ji_1:1,nw:[0,1,2,3],k:{}}});await run(.6);
   await ev(()=>G.folks.find(q=>q.id==='ji').talk(G.run,G.folkAt('ji')).at(-1).ask[0][1]());
   await p.locator('#scr [data-b=news]').click();await run(3);
   const line=await ev(()=>document.querySelector('#talk p').textContent);console.log('shop',line);assert.match(line,/风箱坊南头/);
   assert.ok(await ev(()=>G.BOSSES.xiao.c[1]>G.floors.find(f=>f.area==='bellows'&&f.x===-34&&f.y===1).z));
   console.log('ok  both kill orders, map, guide and merchant')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
