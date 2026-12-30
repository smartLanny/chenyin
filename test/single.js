// GPU=1 [FPS=30] [ALL=1] node test/single.js
// First take the hit. Then avoid it using only the keys. No replacement AI, invulnerability or edits to stats.
const assert=require('node:assert/strict'),{start}=require('./n');
const FPS=+(process.env.FPS||60),all=!!process.env.ALL;
const route='dang hounds heng mu bandit shades xiao feng robe bell xie ding'.split(' ');
(async()=>{
  const {p,b,ev,go,run}=await start({desk:true,w:844,h:390}),K=p.keyboard;
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const until=async(mark,fps=FPS)=>{
    const ok=await ev(([mark,fps])=>{
      const d=G.run.rush.study.single,a=d.B.a,p=G.P,draw=G.render;
      G.render=()=>{};
      try{
        for(let i=0;i<fps*16;i++){
          if(mark==='hit'&&d.tries.length===1||mark==='reset'&&d.tries.length===1&&!d.result||
            mark==='now'&&d.sent&&a.state==='atk'&&a.t>=a.wt-.073||
            mark==='step'&&p.state==='evade'&&p.t>=.23||mark==='end'&&G.paused)return true;
          G.frame(1/fps)
        }
        return false
      }finally{G.render=draw}
    },[mark,fps]);
    assert.ok(ok,mark+' timed out')
  };
  const records=()=>ev(()=>JSON.stringify([G.sv.rush,G.sv.road,G.sv.letters,G.sv.vigil,G.sv.flights]));
  let played=0,clean=0;
  try{
    await go('xun',{intro:2,tut:99,gate:true,bells:{quay:1}});
    const before=await records();
    for(const id of route){
      const ids=await ev(id=>G.singleMoves(id),id);assert.equal(new Set(ids).size,3);
      for(const hero of all?['xun','shi','jiang','du','zhu']:['xun'])for(const i of ids){
        const m=await ev(async([hero,id,i])=>{
          Math.random=RNG(43+i);
          await G.startStudy(hero,id,1,i);
          const M=G.run,d=M.rush.study.single,a=M.boss,p=M.p;
          return {hero:p.id,n:d.move.nm,full:p.hp===p.hpM,boss:M.B.id,duel:a===p.lock&&a===M.B.a&&!a.kin.length,
            floor:[a,p].every(x=>G.ground(x.x,x.z,x.y,1,1)!=null)}
        },[hero,id,i]);
        const name=hero+' '+id+' '+m.n;
        assert.ok(m.n&&m.hero===hero&&m.boss===id&&m.full&&m.duel&&m.floor,JSON.stringify(m));
        await until('hit');await until('reset');
        const reset=await ev(()=>[G.P.hp===G.P.hpM,G.P.stam===G.P.stM,G.P.dead,G.P.lock===G.run.boss]);
        assert.deepEqual(reset,[true,true,false,true],name);
        // One step suffices to get under the spinning sleeve. A second covers the wave after a slam.
        if(hero==='shi'&&(m.n==='捶地'||m.n==='砸橛'||m.n==='夯')){
          // With his heavier roll, follow the wind-up cue and get clear of the aftershock.
          await K.down('KeyS');await until('now');await K.up('KeyS')
        }else{
          await until('now');await K.down('KeyW');await K.press('Space');
          if(m.n!=='走马灯'){await until('step');await K.press('Space')}
          await run(.03,FPS);await K.up('KeyW')
        }
        await until('end');
        const result=await ev(()=>{
          const s=G.run.rush.study.single;
          return {r:s.tries.map(t=>[t.move.nm,t.clean,t.how]),done:s.done,
            ui:[...document.querySelectorAll('#scr .attempts li')].map(li=>li.querySelector('b').textContent)}
        });
        assert.ok(result.done&&result.r.length===3&&result.r.every(t=>t[0]===m.n),name);
        assert.deepEqual(result.r.map(t=>t[2]),result.ui);
        const marks=result.r.map(t=>t[1]);
        assert.equal(marks[0],false,name+' did not land');
        assert.equal(marks[2],false,name+' did not repeat');
        assert.ok(marks[1],name+' '+JSON.stringify(result));
        if(marks[1])clean++;
        played++
      }
      console.log(id,played,clean)
    }
    assert.equal(await records(),before,'learning must not touch a road or a record');
    assert.deepEqual(errors,[]);
    console.log('ok',FPS,'Hz',played*3,'attempts',clean,'clean on the second try')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
