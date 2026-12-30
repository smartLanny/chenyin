// node test/focus_loss.js   A real Chromium window blur while the document stays visible.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
  const r=await start({w:844,h:390}),{p,c,ev,run}=r,cdp=await c.newCDPSession(p);
  const tap=s=>p.locator(s).first().tap({timeout:4500});
  const state=()=>ev(()=>[G.time,G.P.hp,G.P.heals,G.run.R.souls,G.run.R.deaths]);
  const away=async()=>{
    const before=await state();
    await ev(()=>{window.blurSeen=false;addEventListener('blur',e=>{blurSeen=e.isTrusted&&!document.hidden&&!document.hasFocus()},{once:true})});
    const other=await c.newPage();
    try{
      await other.bringToFront();await run(3,60);
      assert(await ev(()=>blurSeen),'expected a trusted blur while visible');
      assert.deepEqual(await state(),before,'game progressed without focus')
    }finally{await p.bringToFront();await other.close()}
    assert(await ev(()=>G.paused&&!!document.querySelector('#scr.on [data-c]')))
  };
  try{
    // By default Playwright makes every tab believe it has focus.
    await cdp.send('Emulation.setFocusEmulationEnabled',{enabled:false});
    await r.go('xun',{souls:743,tut:99,gate:true,bells:{quay:1}});await run(.6);
    await ev(()=>{
      const m=G.run,p=G.P,[x,y,z,a]=G.BOSSES.hounds.in;
      p.reset(x,G.ground(x,z,y,1,1)??y,z,a);p.hp=24;p.inv=.25;
      p.safe=m.fightAt={x:p.x,y:p.y,z:p.z};
      if(!m.bs.hounds)m.mkBoss('hounds');m.startBoss('hounds');G.snapCam()
    });
    await away();
    await tap('#scr [data-c]');await tap('#kD');await run(.08,60);
    assert(await ev(()=>!G.paused&&G.P.state==='evade'&&G.P.hp===24));
    await r.go('xun',{tut:99,gate:true,bells:{quay:1}});await run(.6);
    const {x,y,width,height}=await p.locator('#kA').boundingBox(),finger=await r.fingers();
    await finger('touchStart',[{x:x+width/2,y:y+height/2,id:1}]);await run(.45,60);
    assert(await ev(()=>G.P.state==='charge'&&G.inp.hold>0));
    await away();await finger('touchEnd');
    await p.setViewportSize({width:390,height:844});await tap('#scr [data-c]');await run(.3);
    assert(await ev(()=>G.P.state==='free'&&!G.inp.hold&&!document.querySelector('#pad .on')));
    await tap('#kA');await run(.1);assert(await ev(()=>G.P.state==='atk'));
    console.log('ok trusted blur, low health, resume, dodge, interrupted hold and rotate')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
