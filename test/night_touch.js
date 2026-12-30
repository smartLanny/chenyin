// Chromium, [WIDE=1] node test/night_touch.js. Drag the list with one finger, without locator auto-scroll.
const {start}=require('./n'),assert=require('node:assert/strict'),old=require('./saves/2026-12-rush.json');
(async()=>{
  const wide=!!process.env.WIDE,r=await start(wide?{w:568,h:320}:{w:320,h:568}),{p,ev,run}=r;
  try{
    await ev(save=>{Object.assign(G.sv,save);G.save();G.ui.rushMenu()},old);
    await run(.6);
    const finger=await r.fingers(),state=()=>ev(()=>{
      const list=document.querySelector('.rs .in'),b=list.getBoundingClientRect(),buttons=[...list.querySelectorAll('[data-o]')];
      const hit=e=>{const d=e.getBoundingClientRect(),x=d.left+d.width/2,y=d.top+d.height/2;return e.contains(document.elementFromPoint(x,y))?[x,y]:null};
      return {x:b.left+b.width*.68,from:b.bottom-12,to:b.top+14,top:list.scrollTop,left:list.scrollWidth-list.clientWidth,
        seen:buttons.filter(hit).map(e=>e.dataset.o),bell:hit(buttons.at(-1)),resume:hit(document.querySelector('.rs [data-c]'))}
    });
    let s=await state();const seen=new Set(s.seen),original=await ev('JSON.stringify(G.sv.rush.cur)');
    assert.ok(s.resume&&s.left<=1&&!s.bell,JSON.stringify(s));
    for(let i=0;i<10&&!s.bell;i++){
      const {x,from,to,top}=s;
      for(let j=0;j<=9;j++)await finger(j?'touchMove':'touchStart',[{id:1,x,y:from-(from-to)*j/9}]);
      await p.waitForTimeout(130);await finger('touchEnd');
      await p.waitForFunction(t=>document.querySelector('.rs .in').scrollTop>t,top,{timeout:2000});
      s=await state();s.seen.forEach(id=>seen.add(id));assert.ok(s.resume)
    }
    assert.equal(seen.size,12,[...seen].join(','));
    await p.touchscreen.tap(...s.bell);await p.waitForFunction(()=>G.mode==='game'&&G.run?.rush?.only==='bell');
    await run(1.2);
    assert.equal(await ev('G.run.B.id'),'bell');assert.equal(await ev('JSON.stringify(G.sv.rush.cur)'),original);
    console.log('ok',wide?'568×320':'320×568',seen.size,'targets, last tap starts 抱钟人 and preserves the old night')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
