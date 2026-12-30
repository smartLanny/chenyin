// Chromium, node test/mouse_menu.js. Press on the very first frame of a choice.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:1000,h:620,desk:true}),{p,ev,run}=r;
  try{
    await r.go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1}});
    await run(1.6);
    await ev(()=>{
      const exit=document.exitPointerLock.bind(document);
      window.releases=0;
      document.exitPointerLock=()=>{releases++;return exit()}
    });
    const id=await ev('Object.keys(G.CURSES)[0]');
    for(let i=0;i<10;i++){
      if(!await ev('!!document.pointerLockElement'))await p.mouse.click(312,175);
      await p.waitForFunction(()=>document.pointerLockElement&&document.body.classList.contains('lk'),null,{timeout:3000});
      const [n,x,y]=await ev(async([id,seal])=>{
        const n=releases;G.ui.curse(id);await Promise.resolve();
        const b=document.querySelector(seal?'#scr [data-o]':'#scr [data-l]').getBoundingClientRect();
        return [releases-n,b.left+b.width/2,b.top+b.height/2]
      },[id,i===9]);
      // A locator would wait for the button to stabilise and miss the race with the cursor.
      await p.mouse.click(x,y);
      assert.equal(n,1,'the choice must release the pointer before the next frame');
      assert.ok(await ev(()=>!G.paused&&!document.querySelector('#scr.on')),'the first click should close the choice')
    }
    assert.ok(await ev(id=>G.run.R.sealed.includes(id)&&JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun.sealed.includes(id),id));
    console.log('ok 10 first clicks including seal and save')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
