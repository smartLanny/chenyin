// A faraway idle cape can leave the frame. Re-entering either view, approaching or striking keeps it live.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
  const r=await start(),{ev,run}=r;
  try{
    await r.go('xun',{tut:99,bell:'quay',bells:{quay:1,hub:1},gate:true});await run(.7);
    const loose=await ev(()=>G.actors.filter(a=>a.cape&&a.mon&&!a.act&&a.cape.mesh.visible).map(a=>a.id));
    assert.deepEqual(loose,[]);
    await ev(()=>{G.P.reset(0,12,12.4,Math.PI);G.P.inv=999;G.snapCam();G.run.startBoss('mu');G.setLock(G.run.boss)});
    await run(.8,60);
    const q=await ev(()=>{
      for(let i=0;i<5;i++)G.frame(1/60);
      const h=G.run.bs.heng.a,draw=G.render,see=G.seen,light=G.castsHere,step=h.cape.step;
      const samples=[];
      let n=0;
      h.cape.step=function(dt){n++;step.call(this,dt)};
      const frames=()=>{n=0;for(let k=0;k<20;k++)G.frame(1/60);samples.push([n,h.mesh.visible,h.cape.mesh.visible])};
      try{
        G.render=()=>{};
        frames();
        G.seen=()=>false;G.castsHere=()=>true;frames();
        G.seen=()=>true;G.castsHere=()=>false;frames();
        G.seen=()=>false;frames();
        G.P.reset(h.x,h.y,h.z+7,Math.PI);G.snapCam();frames();
        return samples;
      }finally{h.cape.step=step;G.seen=see;G.castsHere=light;G.render=draw}
    });
    console.log('cloth solve steps / body / cloth',q);
    assert.deepEqual(q,[[0,true,false],[20,true,true],[20,true,true],[0,true,false],[20,true,true]]);
    for(const id of ['xun','jiang','du','shi','zhu']){
      await r.go(id,{tut:99,bell:'quay',bells:{quay:1,hub:1},gate:true});await run(.6);
      const good=await ev(()=>{
        const p=G.P,b=p.rig,t=V3(),draw=G.render;G.render=()=>{};
        try{
          for(let k=0;k<90;k++){
            if(k%30===0){G.keyIn.press('a');G.keyIn.rel('a')}
            G.frame(1/60);
            b.world(0,0,0,0,t);const g=G.backMap(b,t);
            if(!g.every(Number.isFinite)||!g.some(x=>x<9)||G.backMap(b,t)!==g)return false;
            for(let i=0;i<30;i++)if(!Number.isFinite(G.backAt(g,.4*Math.cos(i),i/14)))return false
          }
          return true
        }finally{G.render=draw}
      });
      assert.ok(good,id)
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
