// node test/night_save.js   Start on the first saved three-way choice. Use quick kills, real pauses and reloads.
const {start}=require('./n'),assert=require('node:assert/strict'),old=require('./saves/2026-12-twelve.json');
(async()=>{
  const {p,b,ev,run}=await start({w:844,h:390,desk:true});
  const click=k=>p.locator('#scr ['+k+']').click({timeout:8000});
  const read=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')));
  const ready=async id=>{
    await p.waitForFunction(k=>G.mode==='game'&&!G.lost&&G.run?.at===k,id);
    await run(1.4);assert.equal(await ev(()=>G.run.B?.id),id)
  };
  const reload=async()=>{
    await p.reload();await p.waitForFunction('G.ready===true',null,{timeout:60000});await ev('G.manual=true');
    await click('data-a=rush')
  };
  const pick=()=>ev(()=>[...document.querySelectorAll('#scr [data-p] b')].map(b=>b.textContent));
  const win=()=>ev(()=>G.run.boss.die(G.P,0,1));
  try{
    await ev(s=>{Object.assign(G.sv,s);G.save();G.ui.title()},old);
    await click('data-a=rush');await click('data-c');await click('data-p="0"');await ready('hounds');
    assert.equal(await ev(()=>G.P.rev),1);
    await ev(()=>G.P.hurt(999,20,G.run.boss,0,1,{shock:1}));
    assert.deepEqual(await ev(()=>[G.P.dead,G.P.rev,G.run.rush.m.lamp]),[false,0,2]);
    await win();await run(.6);
    const a=(await read()).rush.cur;
    assert.deepEqual([a.i,a.st.length,a.un,a.pick?.length,a.m.lamp],[2,2,1,3,2]);
    assert.equal(a.hp,87.5);assert.ok(a.T>old.rush.cur.T);assert.equal(a.pick[2],'curse');
    await p.keyboard.press('Escape');await click('data-q');await reload();
    assert.deepEqual((await read()).rush.cur,a);
    await click('data-c');assert.equal((await pick()).length,3);
    await click('data-p="2"');await ready('heng');
    assert.deepEqual(await ev(()=>[G.P.hp,G.P.rev,G.P.curse,G.run.rush.t0]),[a.hp,0,'eye',a.T]);
    console.log('ok lamp consumed, pause and reload preserve next choice, time and hero');
    // The hero can drink while the foe is falling. Count the intermission recovery once.
    await ev(()=>{G.P.hp=20;G.P.heals=2;G.P.res=43;G.run.took=1});
    await win();const first=(await read()).rush.cur;
    assert.deepEqual([first.hp,first.h,first.r,first.i],[63.75,3,43,3]);
    await p.keyboard.press('KeyR');await run(2.1);
    const hp=await ev(()=>G.P.hp);assert.ok(hp>20&&hp<100,hp);await run(2.1);
    const second=(await read()).rush.cur;
    assert.deepEqual(second,{...first,hp:Math.min(125,hp+43.75),h:2});
    console.log('ok same cards and time, one drink and one refill');
    const rest=['mu','bandit','shades','xie','ding','xiao','feng','robe','bell'];
    for(const id of rest){
      await click('data-p="0"');await ready(id);
      if(id==='xie')await ev(()=>{G.setDiff(0);G.setDiff(2)});
      await win();const save=await read();assert.deepEqual(save.road,old.road);
      if(id==='bell'){
        assert.equal(save.rush.cur,null);const f=save.rush.f0.xun;
        assert.deepEqual([f.n,f.far,f.un],[12,12,10]);assert.ok(f.best>0);
        assert.ok(save.rush.b0.bell.t>0);assert.equal(save.rush.f.xun.best,undefined);
        await run(11.6);assert.match(await ev(()=>document.querySelector('#banner').innerText),/天亮了/);
        await reload();assert.deepEqual((await read()).rush,save.rush);
        console.log('ok dawn before closing scene ends, lowest difficulty, clear saved',f);break
      }
      const c=save.rush.cur;assert.equal(c.st.at(-1).id,id);
      if(id==='shades'){
        await reload();await click('data-c');await p.waitForFunction(()=>G.city==='xuan'&&!G.lost&&!!document.querySelector('.rpick'));
        assert.deepEqual((await read()).rush.cur,c)
      }else await run(4.5);
      assert.equal((await pick()).length,3);assert.deepEqual((await read()).rush.cur,c)
    }
  }finally{await b.close()}
})().catch(e=>{process.exitCode=1;console.error(e)})
