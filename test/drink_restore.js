// node test/drink_restore.js   Lose WebGL or reload as the last breath is being spent.
const assert=require('node:assert/strict'),{start}=require('./n'),old=require('./saves/2026-12-before-drink.json');
(async()=>{
  const r=await start(),{p,ev,run}=r,tap=s=>p.locator(s).first().tap({timeout:4000});
  const state=()=>ev(()=>[G.P.state,G.P.t,G.P.hp,G.P.heals,G.run.R.souls]);
  const begin=async()=>{
    await r.go('xun',{tut:99,gate:true,bells:{quay:1},souls:701});await run(.8);
    await ev(()=>{G.P.hp=25;G.P.heals=1;G.run.save()});
    await tap('#kH');await run(.28,60);
    const [s,t,h,b]=await state();assert.deepEqual([s,h,b],['heal',25,0]);return t
  };
  const resume=async()=>{
    await p.waitForFunction(()=>G.ready&&!G.dead,null,{timeout:60000});await ev(()=>{G.manual=true});
    await tap('#scr [data-a=go]')
  };
  try{
    const t=await begin();
    if(!process.env.ENGINE||process.env.ENGINE==='chromium'){
      await ev(()=>G.r.getContext().getExtension('WEBGL_lose_context').loseContext());
      await p.waitForFunction(()=>G.dead&&document.querySelector('#load.dead'));
      await Promise.all([p.waitForNavigation(),tap('#load button')])
    }else await p.reload();
    await resume();
    assert.deepEqual(await state(),['heal',t,25,0,701]);
    await run(.15,60);const mid=await state();assert(mid[1]>t&&mid[2]===25);
    await p.reload();await resume();assert.deepEqual(await state(),mid);
    await run(.2,60);assert.equal((await state())[2],25);
    await run(.1,60);assert.deepEqual((await state()).slice(2),[69.1,0,701]);
    await p.reload();await resume();await run(1.3);
    assert.deepEqual((await state()).slice(2),[69,0,701]);
    assert.equal(await ev(()=>G.run.R.at.drink),undefined);
    console.log('ok paid once, resumed twice, healed at the original time, no repeat');
    await begin();
    await ev(()=>{G.P.inv=0;G.P.hurt(1,300,G.run.foes.find(f=>f.a&&!f.a.dead).a,0,1,{shock:1})});
    await p.reload();await resume();await run(1.3);
    assert.deepEqual((await state()).slice(2),[24,0,701]);
    for(const drink of [undefined,null,-1,1,'0.2']){
      await r.go('xun',{...old.road.xun,at:{...old.road.xun.at,drink}});await run(1.3);
      assert.deepEqual((await state()).slice(2),[25,0,701])
    }
    console.log('ok no refund after a hit, no extra recovery on an old or invalid save')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
