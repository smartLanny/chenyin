// GPU=1 DPR=1.5 node test/pace.js. Fixed game time, including simulation, UI, scene and postprocessing.
// WARM_MS sets the wait between three short runs so that the skin worker can catch up.
// One readback per batch to include GPU work. This measures throughput, not display or input latency.
const { start } = require('./n');
(async () => {
  const wide = !!process.env.WIDE, r = await start(wide ? { w:844, h:390 } : {});
  try {
    await r.ev(q => {
      G.sv.q=q; G.applyQ();
      let seed=453; Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    },+(process.env.Q||1));
    await r.go('xun',{tut:99,bell:'quay',bells:{quay:1,market:1,hub:1},gate:true,doors:{lang:1}});
    await r.run(.8,60);
    console.log(await r.ev(()=>{
      const gl=G.r.getContext(),d=gl.getExtension('WEBGL_debug_renderer_info');
      return [d&&gl.getParameter(d.UNMASKED_RENDERER_WEBGL),gl.drawingBufferWidth,gl.drawingBufferHeight,G.level(),G.taa.on]
    }));
    for(const [spot,x,y,z] of [['quay',-3,1,93],['market',0,2,45],['mu',0,12,12.4]]){
      await r.ev(({spot,x,y,z})=>{
        const p=G.P,M=G.run;
        p.reset(x,y,z,Math.PI);p.inv=999;G.snapCam();
        if(spot==='mu'){if(!M.bs.mu)M.mkBoss('mu');M.startBoss('mu');G.setLock(M.boss)}
      },{spot,x,y,z});
      await r.run(.3,60);
      for(let k=0;k<3;k++){
        await r.ev(()=>{for(let i=0;i<6;i++)G.frame(1/60)});
        await r.p.waitForTimeout(Number(process.env.WARM_MS||100));
      }
      const a=await r.ev(([n,batches])=>{
        const gl=G.r.getContext(),pixel=new Uint8Array(4),sync=()=>gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
        const batch=[],issue=[];let calls=0,tris=0;
        G.frame(1/60);sync();
        for(let j=0;j<batches;j++){
          const t=performance.now();
          for(let i=0;i<n;i++){
            const t0=performance.now();G.frame(1/60);issue.push(performance.now()-t0);
            calls+=G.r.info.render.calls;tris+=G.r.info.render.triangles;
          }
          sync();batch.push((performance.now()-t)/n)
        }
        if(gl.isContextLost()||G.paused||G.P.dead||!tris)throw Error('interrupted sample');
        const med=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
        return {ms:+med(batch).toFixed(2),batch:batch.map(k=>+k.toFixed(2)),issue:+med(issue).toFixed(2),calls:Math.round(calls/issue.length),tris:Math.round(tris/issue.length),boss:G.run.fight};
      },[+(process.env.N||24),+(process.env.BATCHES||5)]);
      console.log(spot,JSON.stringify(a));
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
