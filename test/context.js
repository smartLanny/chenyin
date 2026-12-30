// Lose an actual WebGL context after the last automatic save. Re-open by touching the recovery button.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{ev,p,run}=r;
  try{
    await r.go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1}});
    await run(2);
    const old=await ev(()=>{const q=G.run.R;q.souls+=761;G.P.hp=53;G.P.heals=1;return [G.run.id,q.souls,q.bell]});
    await ev(()=>{
      const gl=G.r.getContext(),ext=gl.getExtension('WEBGL_lose_context');
      if(!ext)throw Error('WEBGL_lose_context unavailable');
      ext.loseContext()
    });
    await p.waitForFunction(()=>G.dead&&document.querySelector('#load.dead'));
    const check=await ev(()=>{const s=JSON.parse(localStorage.getItem('chenyin.save.v2')),R=s.road[s.cur];return [s.cur,R.souls,R.bell,R.at?.h,R.at?.b]});
    assert.deepEqual(check,[...old,53,1]);
    if(process.env.PIC)await p.screenshot({path:require('node:path').join(__dirname,'../tmp/recover.jpg')});
    await Promise.all([p.waitForNavigation(),p.locator('#load button').tap({timeout:3000})]);
    await p.waitForFunction(()=>G.ready&&!G.dead&&+getComputedStyle(document.getElementById('load')).opacity===0,null,{timeout:75000});
    await p.locator('[data-a=go]').tap({timeout:5000});
    await p.waitForFunction(()=>G.mode==='game'&&G.P?.id==='xun');
    assert.deepEqual(await ev(()=>[G.P.id,G.run.R.souls,G.run.R.bell,G.P.hp,G.P.heals]),check);
    console.log('ok   WebGL loss, recovery, save and resume',check);
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
