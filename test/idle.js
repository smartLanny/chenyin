// A settled pause page keeps polling the gamepad but submits no frames. The very next input and resize must work.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
  const r=await start(),{ev,p}=r;
  try{
    await r.go('xun',{tut:99,gate:true,bells:{quay:1}});await r.run(1);
    const preference=await p.evaluateHandle(()=>matchMedia('(prefers-reduced-motion: reduce)'));
    for(const reduced of [true,false]){
      await p.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
      // The media change can reach the page on the next refresh.
      await p.waitForFunction(([query,on])=>query.matches===on,[preference,reduced],{timeout:5000});
      assert.equal(await ev('G.shakeLevel()'),reduced?2:0)
    }
    await preference.dispose();
    const counts=await ev(()=>{
      const render=G.render,pad=G.padTick;let n=0,b=0;G.render=()=>n++;G.padTick=t=>{b++;pad?.(t)};
      const play=k=>{n=0;for(let i=0;i<k;i++)G.frame(1/60,true);return n};
      try{
        G.ui.pause();const t=G.time,before=play(60),after=play(240),frozen=t===G.time;
        G.resize();const resize=play(1);
        G.sv.shake=1;G.save();
        const shake=G.shakeLevel();G.ui.close();
        const first=play(1),more=play(30);
        G.ui.pack();const moving=play(120);
        return {before,after,b,frozen,shake,resize,first,more,moving}
      }finally{G.render=render;G.padTick=pad}
    });
    console.log(counts);assert.ok(counts.before>30&&counts.before<50);
    assert.deepEqual({...counts,before:0},{before:0,after:0,b:452,frozen:true,shake:1,resize:1,first:1,more:30,moving:120});
    assert.equal(await ev("JSON.parse(localStorage.getItem('chenyin.save.v2')).shake"),1)
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
