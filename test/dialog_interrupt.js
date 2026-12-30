// [ENGINE=webkit|firefox] node test/dialog_interrupt.js. Pause on the first line, then on a question.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
  const r=await start(),{p,ev,run}=r;
  const tap=s=>p.locator(s).first().tap({timeout:4000});
  const check=async s=>assert(await ev(s=>{
    const el=document.querySelector(s),b=el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
  },s),s+' is covered');
  const words=()=>ev(()=>[document.querySelector('#talk p').textContent,...[...document.querySelectorAll('#talk button')].map(b=>b.textContent)]);
  const pause=async()=>{
    const said=await words(),t=await ev(()=>G.time);
    await ev(()=>{
      Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));
      delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))
    });
    await run(1);await check('#scr [data-c]');
    assert(await ev(()=>G.paused&&G.talking));assert.equal(await ev(()=>G.time),t);
    await tap('#scr [data-c]');await run(.3);
    assert(await ev(()=>!G.paused&&G.talking));assert.deepEqual(await words(),said)
  };
  try{
    await r.go('xun',{souls:3700,deaths:2,tut:99,bells:{quay:1,hub:1},gate:true});
    await ev(()=>{
      const [x,y,z,a]=G.HUB.guide;G.P.reset(x+Math.sin(a)*1.9,y,z+Math.cos(a)*1.9,a+Math.PI);G.snapCam()
    });
    await run(.9);await tap('#ctx');await run(2/60,60);await pause();
    for(let i=0;i<30&&!await ev(()=>!!document.querySelector('#talk.as'));i++){
      await p.touchscreen.tap(130,210);await run(.4)
    }
    assert((await words()).length>2);
    await p.setViewportSize({width:844,height:390});await run(.2);await pause();
    await check('#talk button:last-child');await tap('#talk button:last-child');await run(.7);
    assert(await ev(()=>!G.talking&&!G.paused&&G.run.R.souls===3700));
    console.log('ok first line, rotation, question, resume and dismiss');
    if(process.env.ENGINE&&process.env.ENGINE!=='chromium')return;
    await tap('#ctx');await run(2/60,60);assert(await ev(()=>G.talking));
    await ev(()=>G.r.getContext().getExtension('WEBGL_lose_context').loseContext());
    await p.waitForFunction(()=>G.dead&&document.querySelector('#load.dead'));
    await check('#load button');
    await Promise.all([p.waitForNavigation(),tap('#load button')]);
    await p.waitForFunction(()=>G.ready&&!G.dead,null,{timeout:60000});await ev(()=>{G.manual=true});
    await tap('[data-a=go]');await run(.5);
    assert.deepEqual(await ev(()=>[G.P.id,G.run.R.deaths,G.run.R.souls]),['xun',2,3700]);
    console.log('ok real WebGL loss during dialogue, touch to recover and continue')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
