// A hook thrown into a stationary partner must not count as catching a weapon.
// Win the nine-blow round with real keyboard events or the touch controls alone.
const assert=require('node:assert/strict'),{start}=require('./n');
const touch=!!process.env.TOUCH,fps=+(process.env.FPS||60);
(async()=>{
  const r=await start(touch?{}:{desk:true,w:1280,h:720}),{ev,p,b,run}=r,errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const click=s=>p.locator(s).first()[touch?'tap':'click']({timeout:4000});
  const press=key=>touch?click('#k'+key):p.keyboard.press({S:'KeyL',D:'Space',A:'KeyJ'}[key]);
  const pause=()=>touch?click('#bPause'):p.keyboard.press('Escape');
  const wait=limit=>ev(({fps,limit})=>{
    const draw=G.render,S=G.run.rush,p=G.P,a=S.foe;
    G.render=()=>{};
    try{
      for(let i=0;i<fps*6&&!G.paused;i++){
        if(limit==='hook'&&p.cnt>0)return true;
        if(limit==='swing'&&a.state==='atk'&&a.t<.1)return true;
        if(limit==='close'&&a.state==='atk'&&a.wt-a.t<.145)return true;
        if(limit==='nine'&&S.nine.active){
          const g=G.grade(a.mv);
          if(a.wt-a.t<(g===2?.02:.15))return {g,i:S.nine.rows.length,prompt:document.querySelector('#drill p').innerText}
        }
        G.frame(1/fps)
      }
    }finally{G.render=draw}
    return false
  },{fps,limit});
  try{
    await ev(()=>G.startDrill('jiang',G.MLIST.jiang.findIndex(m=>m[0]==='缠住,t')));
    await run(.28);await press('S');assert.equal(await wait('hook'),true);
    await press('A');await run(1.03,fps);
    assert.ok(await ev(()=>!G.run.rush.lesson.answered&&!G.run.rush.lesson.ready&&!G.run.rush.learned.size));
    await pause();await click('[data-step="2"]');assert.equal(await wait('swing'),true);
    await press('S');assert.equal(await wait('hook'),true);await run(.2,fps);
    assert.deepEqual(await ev(()=>[G.run.rush.i,G.run.rush.next]),[2,null]);
    await pause();await click('[data-step="2"]');assert.equal(await wait('close'),true);
    await press('S');await run(.48,fps);
    assert.deepEqual(await ev(()=>[G.run.rush.i,G.run.rush.next]),[2,3]);
    await pause();await click('[data-nine]');
    for(let i=0;i<9;i++){
      const q=await wait('nine');assert.equal(q.i,i,JSON.stringify(q));
      if(i===0)assert.match(q.prompt,touch?/钩/:/右键/);
      await press(q.g===2?'D':'S');
      await run(.41,fps)
    }
    await run(2,fps);
    const history=await ev(()=>G.run.rush.nine.rows.map(r=>r.how));
    console.log(touch?'touch':'keys',fps,history.join(' '));
    assert.equal(history.filter(t=>t==='缠住').length,6);
    assert.equal(history.filter(t=>t==='险避').length,3);
    assert.equal(await p.locator('[data-misses]').count(),0);assert.deepEqual(errors,[])
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
