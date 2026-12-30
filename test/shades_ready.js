// GPU=1 node test/shades_ready.js  — first normal-road visit to the canal
const {start}=require('./n');
const assert=require('node:assert/strict');
(async()=>{
  const t=await start({engine:process.env.ENGINE||'chromium'});
  try{
    await t.go(process.env.HERO||'xun',{gate:true,bell:'quay',bells:{quay:1,hub:1},folk:{k:{ban:1}}});
    await t.ev(()=>{
      const M=G.run,W=window.Worker,forms=u=>String(u).endsWith('#forms');
      if(G.shadeBodies.size)throw Error('prepared too soon');
      let attempts=0,stops=0,lost;
      window.Worker=class{constructor(url,...args){
        if(!forms(url))return new W(url,...args);
        if(++attempts===1)throw Error('blocked');
        lost=this
      }postMessage({jobs}){this.key=G.charKey(...jobs[0])}terminate(){stops++}};
      try{
        M.R.boss.shades=1;G.prepareShades(M);delete M.R.boss.shades;
        if(attempts)throw Error('dead boss');
        M.ebb=100;G.prepareShades(M);G.prepareShades(M);G.prepareShades(M);
        if(attempts!==2||stops!==0)throw Error('blocked or duplicate');
        lost.onmessage({data:{key:lost.key}});
        M.ebb=-.01;M.sunk=0;G.sinkTick(M,.03);
        if(stops!==1||G.shadeBodies.size)throw Error('fog rose');
        M.ebb=100;G.prepareShades(M);G.ui.title();
        lost.onmessage({data:{key:lost.key}});
        if(stops!==2||G.shadeBodies.size)throw Error('stale reply')
      }finally{window.Worker=W}
    });
    await t.go(process.env.HERO||'xun',{gate:true,bell:'quay',bells:{quay:1,hub:1},folk:{k:{ban:1}}});
    await t.ev(()=>{
      for(const f of G.run.foes)if(f.a&&f.y>-3){f.a.remove();f.a=null}
      G.P.reset(-9.8,0,76.2,-1.5);G.snapCam()
    });
    await t.run(.65);
    await t.ev(()=>{
      const M=G.run;
      if(!M.ctx||M.ctx.n!=='打更'||G.shadeBodies.size)throw Error('no bell');
      M.ctx.f()
    });
    await t.run(1);
    await t.ev(()=>{if(!(G.run.ebb>0))throw Error('fog did not fall')});
    await t.p.waitForFunction(()=>G.shadeBodies.size===4,null,{timeout:20000});
    const r=await t.ev(()=>{
      const M=G.run;M.ebb=90;M.sunk=1;G.U.uFogY.value=-9.4;
      G.P.reset(7.5,G.ground(7.5,68,-6.5,2,2)??-6.5,68,Math.PI/2);G.snapCam();
      const orig=G.buildSkin;
      G.buildSkin=(id,...args)=>{if(G.FIGHTERS[id])throw Error('rebuilt '+id);return orig(id,...args)};
      try{G.frame(1/30)}finally{G.buildSkin=orig}
      const list=M.bs.shades.kin,stat={n:list.length,bytes:0,left:G.shadeBodies.size};
      for(const a of list){
        const k=a.def.base,{s,wi}=orig(k),g=s.mesh().geometry,x=a.mesh.geometry;
        const same=(v,w)=>{
          const raw=v=>new Uint8Array(v.array.buffer,v.array.byteOffset,v.array.byteLength),A=raw(v),B=raw(w);
          if(v.itemSize!==w.itemSize||v.normalized!==w.normalized||A.length!==B.length||A.some((v,i)=>v!==B[i]))throw Error('mesh '+k);
          stat.bytes+=A.length
        };
        same(x.index,g.index);for(const name in g.attributes)same(x.attributes[name],g.attributes[name]);
        if(JSON.stringify([g.hbk,g.hum.face,s.straw,wi])!==JSON.stringify([x.hbk,x.hum.face,x.straw,a.rig.wi]))throw Error('attachments '+k);
        g.dispose()
      }
      G.ui.title();
      return stat
    });
    assert.equal(r.n,4);assert.equal(r.left,0);assert(r.bytes>0);
    console.log('canal costumes match',r)
  }finally{await t.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
