// GPU=1 node test/boot_cast.js. FALLBACK=1 also runs without a city worker.
const {open}=require('./lib'),assert=require('node:assert/strict');
(async()=>{
  const fallback=!!process.env.FALLBACK;
  const r=await open(undefined,{warm:true,hasTouch:true,isMobile:true,init:fallback?()=>{
    const Native=window.Worker;
    window.Worker=class extends Native{
      constructor(url,...a){if(String(url).includes('world.js'))throw Error('No city worker');super(url,...a)}
    }
  }:undefined});
  try{
    const {p}=r;
    await p.waitForFunction(()=>G.ready||G.dead,null,{timeout:90000});
    assert(await p.evaluate(()=>!!G.ready&&!G.dead));
    const warm=await p.evaluate(()=>{
      G.manual=true;
      for(let i=0;i<200&&G.warmLeft();i++)G.warmTick();
      return [G.warmed,G.warmLeft()]
    });
    console.log('loading',warm);assert.equal(warm[1],0);
    if(fallback)assert.equal(warm[0].early,0);
    const out=await p.evaluate(()=>{
      const fixed=Object.keys(G.MONSTERS).filter(k=>G.MONSTERS[k].fixedLook);
      let same=0;
      const eq=(a,b)=>{
        const x=new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength);
        const y=new Uint8Array(b.array.buffer,b.array.byteOffset,b.array.byteLength);
        if(x.length!==y.length||a.itemSize!==b.itemSize||a.normalized!==b.normalized)return false;
        for(let i=0;i<x.length;i++)if(x[i]!==y[i])return false;
        same+=x.length;return true
      };
      for(const k of fixed){
        const f=G.MONSTERS[k],g=G.charGeo(k,undefined,0);
        const a=G.makeChar(k,undefined,1),b=G.makeChar(k,undefined,3);
        if(a.mesh.geometry!==b.mesh.geometry||a.rig===b.rig||a.mesh.userData.uB.value===b.mesh.userData.uB.value)throw Error('shared pose or duplicate '+k);
        for(let i=0;i<4;i++){
          if(G.charGeo(k,undefined,i)!==g)throw Error('miss '+k);
          // Build a reference variation in a separate cache entry. A future model that uses
          // its seed must start keeping the four versions again.
          let old;
          f.fixedLook=false;
          try{old=G.charGeo(k,{check:true},i)}finally{f.fixedLook=true}
          if(!eq(g.geo.index,old.geo.index)||!Object.entries(g.geo.attributes).every(([n,a])=>eq(a,old.geo.attributes[n])))throw Error('seed changed '+k+' '+i);
          if(JSON.stringify([g.wi,g.d,g.geo.straw])!==JSON.stringify([old.wi,old.d,old.geo.straw]))throw Error('attachments '+k)
        }
      }
      for(const k of ['husk','piper','guard','bearer']){
        const set=new Set();
        for(let i=0;i<4;i++)set.add(G.charGeo(k,undefined,i));
        if(set.size!==4)throw Error('palette '+k)
      }
      return {same,fixed}
    });
    console.log('ok',out);assert(out.same>0);
    await p.evaluate(()=>{Object.assign(G.newRoad('xun'),{intro:2,tut:99});return G.ui.start('xun')});
    await p.evaluate(()=>{for(let i=0;i<4;i++)G.frame(1/60)});
    assert(await p.evaluate(()=>G.P?.hp>0&&G.r.info.render.triangles>0))
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
