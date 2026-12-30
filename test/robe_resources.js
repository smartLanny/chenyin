// GPU=1 node test/robe_resources.js. Visit both forms, keep shared geometry, release the three per-fight materials.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({engine:process.env.ENGINE||'chromium'}),{ev,run}=r;
  const draw=()=>ev(()=>{for(let i=0;i<4;i++)G.frame(1/30)});
  try{
    const after=[];
    for(let n=0;n<6;n++){
      await ev(n=>n%2?G.startRush('xun','robe'):G.startStudy('xun','robe',1),n);
      await ev(()=>{G.P.inv=90});await run(.9);await draw();
      const windup=await ev(()=>{const b=G.run.boss;b.ai.run([4]);return b.wt});
      await run(windup+.03);await draw();
      assert(await ev(()=>G.run.boss.sn.visible));
      await ev(()=>G.run.boss.shed0());await run(7.4);await draw();
      const out=await ev(()=>{
        const b=G.run.boss,ms=[b.robe.mesh,b.sn,b.nd],ps=ms.map(m=>G.r.properties.get(m.material).currentProgram);
        if(b.wr||!b.nd.visible||!ps[0]||!ps.every(p=>p===ps[0]))throw Error('missing pole or needles');
        const free=[0,0,0],seen=new Set(ms.map(m=>m.geometry));let geo=0;
        const bump=()=>geo++;
        for(const g of seen)g.addEventListener('dispose',bump);
        ms.forEach((m,i)=>m.material.addEventListener('dispose',()=>free[i]++));
        try{
          const before=ps[0].usedTimes;G.ui.title();
          return {free,geo,delta:before-ps[0].usedTimes,refs:ps[0].usedTimes,err:G.r.getContext().getError()}
        }finally{for(const g of seen)g.removeEventListener('dispose',bump)}
      });
      assert.deepEqual(out.free,[1,1,1]);assert.equal(out.geo,0);assert.equal(out.delta,3);assert.equal(out.err,0);
      after.push(out.refs);await draw()
    }
    assert.equal(new Set(after.slice(1)).size,1);console.log('pole and needles',after)
  }finally{await r.b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
