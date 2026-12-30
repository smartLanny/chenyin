// Full route and checkpoints, with quick kills. [WIDE=1] [PIC=1] node test/rush_route.js
// test/rush.js is the companion that plays each fight without these shortcuts.
const assert=require('node:assert/strict'),{start}=require('./n'),old=require('./saves/2026-12-rush.json');
const wide=!!process.env.WIDE,pic=!!process.env.PIC;
const ids=['dang','hounds','heng','mu','bandit','shades','xie','ding','xiao','feng','robe','bell'];
(async()=>{
  const r=await start(wide?{w:844,h:390}:{}),{ev,run}=r;
  const click=s=>ev(s=>{const b=document.querySelector('#scr '+s);if(!b)throw Error('Missing '+s+' on '+document.querySelector('#scr').innerText);b.click()},s);
  const shot=async name=>{if(pic){await run(.15);await r.shot('night_'+(wide?'wide_':'')+name)}};
  const ready=()=>r.p.waitForFunction('!G.lost && G.mode==="game" && G.run && G.P',null,{timeout:60000});
  const load=async()=>{await r.p.reload();await r.p.waitForFunction('G.ready===true',null,{timeout:60000});await ev('G.manual=true');await click('[data-a=rush]')};
  const stored=()=>ev("JSON.parse(localStorage.getItem('chenyin.save.v2'))");
  const kill=async id=>{await ev(()=>{G.P.inv=99;G.run.boss.die(G.P,0,1)});await run(id==='bell'?19:5)};
  const fight=async id=>{
    await ready();await run(1.2);
    const a=await ev(()=>{const M=G.run,p=G.P,B=M.B;return {at:M.at,boss:B?.id,other:Object.keys(M.bs),city:G.city,
      floor:G.ground(p.x,p.z,p.y,1,1)!=null,foes:M.foes.length,dead:p.dead,locked:G.winds.every(w=>!!w.on===(w.b===M.at))}});
    assert.deepEqual(a,{at:id,boss:id,other:[id],city:['xie','ding'].includes(id)?'xuan':'que',floor:true,foes:0,dead:false,locked:true})
  };
  try{
    await ev(save=>{Object.assign(G.sv,save);G.save()},old);await load();
    assert.deepEqual(await ev(()=>[...document.querySelectorAll('.rs [data-o]')].map(b=>b.dataset.o)),ids);
    await shot('old');await click('[data-c]');await fight('heng');
    assert.deepEqual(await ev(()=>[G.run.rush.list.length,G.P.hpM,G.P.heals,G.run.rush.T>=1.7]),[9,140,3,true]);
    await ev('G.ui.pause()');await click('[data-q]');
    const before=(await stored()).rush.cur;
    assert.ok(before.n===9&&before.i===1);
    await ev(()=>G.hook('props',()=>{const w=G.winds.find(w=>w.b==='xie');window.openOnBuild=!w.on&&w.obs.every(o=>o.r<0)},'xuan'));
    await click('[data-o=xie]');await fight('xie');await shot('practice');
    assert.equal(await ev('window.openOnBuild'),true,'the route to the lift is open when the city builds its path graph');
    const a=await ev(()=>{
      const M=G.run,b=M.boss,p=G.P,H=b.hpM;G.setDiff(0);const half=H===2*b.hpM;G.setDiff(2);
      const reset=G.XDEN.cof.every(c=>!c.st&&!c.by),inside=G.XDEN.in(p);
      p.inv=99;b.ai.mount(G.XDEN.cof[0]);return {half,reset,inside}
    });
    assert.deepEqual(a,{half:true,reset:true,inside:true});await run(1.3);
    await ev(()=>{G.run.boss.ai.thrown(1)});await run(1.4);
    assert.equal(await ev('Math.abs(G.run.boss.y-G.XDEN.cave.y)<.2'),true,'the carpenter falls back to the floor');
    await ev(()=>{const p=G.P;p.reset(-.5,4,3.4,0);p.inv=99;G.input0=G.readInput;G.readInput=()=>{p.mx=0;p.mz=1;p.sprint=true}});
    await run(1.4);assert.equal(await ev(()=>{G.readInput=G.input0;return G.P.z<5.8&&G.XDEN.in(G.P)}),true,'the way to the lift is closed');
    await ev(()=>{G.P.die(G.run.boss,0,1)});await run(5);await shot('loss');
    assert.deepEqual((await stored()).rush.cur,before,'practice death leaves the night untouched');
    await click('[data-a]');await fight('xie');
    assert.equal(await ev('G.XDEN.cof.every(c=>!c.st&&!c.by)'),true);
    await kill('xie');await shot('win');assert.deepEqual((await stored()).rush.cur,before);
    await click('[data-c]');await fight('heng');await ev('G.ui.pause()');await click('[data-q]');
    await click('[data-go]');await click('[data-b]');assert.deepEqual((await stored()).rush.cur,before);
    console.log('ok  九场存档，单练失手、重打、胜后续战，楔从棺材落回地面');
    const previous={n:9,far:9,best:372.5,un:3};
    await ev(f=>{G.sv.rush.f.xun=f;G.sv.road.xun.eq.ring='wick';G.sv.road.xun.inv.push('wick');G.save();G.ui.rushMenu()},previous);
    const story=(await stored()).road;
    await click('[data-go]');await click('[data-new]');
    for(const [i,id] of ids.entries()){
      await fight(id);
      if(['dang','xie','ding','xiao','bell'].includes(id))await shot(id);
      const c=(await stored()).rush.cur;
      assert.equal(c.i,i);assert.equal(c.n,ids.length);assert.equal(c.df,2);assert.equal(c.st.length,i);
      assert.equal(c.eq.ring,'wick');assert.equal(c.pick,undefined);
      if(id==='xie'||id==='xiao'){
        assert.equal(await ev('G.P.curse'),id==='xie'?'shade':'grip');
        assert.deepEqual(await ev('G.run.rush.m'),c.m);
        await ev('G.ui.pause()');
        assert.ok((await ev("document.querySelector('#scr').innerText")).includes((i+1)+' / 12'));
        await click('[data-q]');await click('[data-c]');await ready();
        assert.deepEqual(await ev('[G.P.hp,G.P.heals,G.P.res,G.run.rush.T]'),[c.hp,c.h,c.r,c.T]);await fight(id)
      }
      if(id==='shades')await ev(()=>{G.P.hp=20;G.P.res=37;G.P.heals=1;G.run.took=1});
      await kill(id);
      if(id==='bell')break;
      const picks=await ev(()=>[...document.querySelectorAll('[data-p]')].map(e=>e.innerText)),snap=(await stored()).rush.cur;
      assert.equal(new Set(picks).size,3);assert.equal(new Set(snap.pick).size,3);assert.equal(snap.st.at(-1).id,id);
      if(id==='shades'){
        await shot('pick');await click('[data-b]');await shot('resume');await load();await click('[data-c]');await ready();await run(1);await shot('reloaded');
        assert.deepEqual(await ev(()=>[...document.querySelectorAll('[data-p]')].map(e=>e.innerText)),picks);
        assert.equal(await ev('G.paused&&!G.run.fight'),true);
        assert.deepEqual((await stored()).rush.cur,snap,'reloading cannot reroll or skip a choice');
        assert.deepEqual(await ev('[G.P.hp,G.P.heals,G.P.res]'),[snap.hp,snap.h,snap.r])
      }
      const idx=['shades','ding'].includes(id)?2:0;
      await click('[data-p="'+idx+'"]');await ready();
      const after=(await stored()).rush.cur;
      assert.equal(after.i,i+1);assert.equal(after.pick,undefined);
      assert.deepEqual(await ev('[G.P.hp,G.P.heals,G.P.res,G.run.rush.m,G.P.curse]'),[after.hp,after.h,after.r,after.m,after.curse]);
      if(idx===2)assert.deepEqual([after.hp,after.h,after.r],[snap.hp,snap.h,snap.r]);
      console.log('ok  '+id+' → '+ids[i+1])
    }
    await shot('dawn');const save=await stored(),f=save.rush.f.xun;
    assert.equal(await ev("document.querySelector('#scr h2').textContent"),'天亮了');
    assert.equal(await ev("document.querySelectorAll('.rend .wl p').length"),ids.length);
    assert.equal(f.n,12);assert.equal(f.far,12);assert.ok(f.best>0);assert.deepEqual(f.past[9],previous);
    assert.equal(save.rush.cur,null);assert.deepEqual(save.road,story);assert.equal(save.cur,'xun');
    for(const id of ids)assert.ok(save.rush.b[id].t!=null,id);
    await click('[data-m]');await shot('records');
    assert.equal(await ev(()=>[...document.querySelectorAll('#scr,.rs .in,.rs .go')].every(e=>e.scrollWidth<=e.clientWidth+1)),true,'no horizontal overflow');
    assert.match(await ev("document.querySelector('#scr').innerText"),/旧 9 场/);
    await click('[data-go]');await fight('dang');await ev(()=>{G.setDiff(0);G.setDiff(2);G.ui.pause()});await click('[data-q]');
    assert.equal((await stored()).rush.cur.df,0);
    await click('[data-c]');await fight('dang');await ev(()=>G.P.die(G.run.boss,0,1));
    assert.equal((await stored()).rush.cur,null,'closing the game during the death screen cannot undo a loss');await run(5);
    assert.equal((await stored()).rush.cur,null);await click('[data-o]');await fight('dang');
    assert.equal(await ev('G.run.rush.only'),'dang');assert.deepEqual((await stored()).road,story);
    await ev(()=>{G.ui.pause()});await click('[data-q]');await click('[data-b]');await click('[data-a=go]');await ready();
    assert.equal(await ev('G.run.id==="xun"&&!G.run.rush&&!G.run.R.boss.dang'),true);
    console.log('ok  跨城、三选一、战绩、旧纪录、最低难度、败后单练、故事存档')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
