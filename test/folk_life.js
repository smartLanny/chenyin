// Characters who step off the road must leave the scene and the collision index together.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{go,ev,run,p}=r;
 const travel=async(city,at)=>{
   await ev(a=>G.travel(...a),[city,at]);
   await p.waitForFunction(c=>G.mode==='game'&&G.city===c&&G.P&&!G.lost,city);
   await run(.45)
 };
 const state=()=>ev(()=>({
   city:G.city,ob:G.obs.length,hidden:G.obs.filter(o=>o.r<0).length,
   live:G.folks.filter(q=>G.folkAt(q.id)?.mesh.parent===G.scene).map(q=>q.id),
   remembered:G.folks.filter(q=>G.folkAt(q.id)).map(q=>q.id)
 }));
 try{
   await go('xun',{gate:true,tut:99,bell:'quay',bells:{quay:1},boss:{mu:1}});
   await run(.6);
   const before=await state();
   const trips=await ev(()=>{
     const obs=[],M=G.run,p=G.P;
     // A short cut through the market and back, without making the host watch the walk.
     const visit=at=>{p.reset(...at,Math.PI);G.emit('tick',M,1/60)};
     for(let i=0;i<32;i++){
       visit([0,44,-124]);visit([-4,1,93]);
       if(i%4===3)obs.push(G.obs.length)
     }
     return obs
   });
   const after=await state();
   console.log('32 trips',before,trips,after);
   await travel('xuan',[0,0,57.4,Math.PI]);const away=await state();
   console.log('in xuan',away);
   await travel('que',[-4,1,93,Math.PI]);const home=await state();
   console.log('home',home);
   assert(before.live.includes('guide')&&after.live.includes('guide')&&home.live.includes('guide'));
   assert.equal(trips.at(-1),trips[0]);
   assert.deepEqual(away.live,[]);assert.deepEqual(away.remembered,[]);
   assert(Math.abs(home.ob-before.ob)<=2);
   await ev(()=>{G.ui.title()});
   const title=await state();assert.deepEqual(title.remembered,[]);
   console.log('ok · bounded grid and actors, even before the next frame')
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
