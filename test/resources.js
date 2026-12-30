// Exercise the real equipment refit and the same leave / re-enter path as hero selection.
// GPU=1 node test/resources.js. BASE=1 records a pre-change run without the budgets.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start();
 try{
  await r.go('jiang',{tut:99,gate:true,bells:{quay:1},bell:'quay'});
  await r.run(.6);
  const out=await r.ev(async()=>{
    const gl=G.r.getContext(),P=G.P,M=G.run,draw=()=>G.frame(1/60),snap=()=>({
      geometries:G.r.info.memory.geometries,uses:G.r.info.programs.reduce((a,b)=>a+b.usedTimes,0),
      children:G.scene.children.length
    });
    M.R.eq.body='brig';M.refit();for(let i=0;i<5;i++)draw();
    const kept=new G.Actor('jiang',{pal:P.palK,x:P.x+1,y:P.y,z:P.z,yaw:P.yaw});
    let held=0,bytes=0,freed=0,removed=0,stale=0,seen=new Set();
    kept.mesh.geometry.addEventListener('dispose',()=>held++);
    const shape=g=>{
      if(seen.has(g.id))return;
      seen.add(g.id);
      const size=g.index.array.byteLength+Object.values(g.attributes).reduce((s,a)=>s+a.array.byteLength,0);
      bytes+=size;g.addEventListener('dispose',()=>{removed++;freed+=size})
    };
    const equip=(head,body,arm)=>{
      Object.assign(M.R.eq,{head,body,arm});M.refit();draw();
      if(P.mesh.geometry!==P.ghost.geometry||P.mesh.geometry.hum!==P.rig.hm)stale++;
      shape(P.mesh.geometry)
    };
    const original=P.mesh.geometry;draw();const begin=snap();
    for(const head of ['head0','mask','helm'])for(const body of ['body0','brig','plate'])for(const arm of ['arm0','lead','thin']){
      equip(head,body,arm);await new Promise(f=>setTimeout(f,0))
    }
    const suited=snap(),active=held;
    equip('head0','brig','arm0');const same=original===P.mesh.geometry;kept.remove();
    equip('helm','plate','thin');
    const first=snap(),swap=()=>{
      const a=new G.Actor('xun',{isP:true,pal:{},x:P.x+.72,y:P.y,z:P.z,yaw:P.yaw});
      a.palK={};a.mkClone();a.dbl=3;a.trail.on=true;a.trail.k=1;draw();a.remove()
    };
    swap();swap();const before=snap();
    for(let i=0;i<20;i++)swap();
    draw();const after=snap();
    return {begin,suited,first,before,after,active,same,removed,stale,looks:seen.size,bytes,freed,gl:gl.getError()}
  });
  console.log(JSON.stringify(out));
  assert.equal(out.gl,0);assert.equal(out.active,0);assert.ok(out.same);assert.equal(out.looks,27);
  assert.equal(out.after.children,out.before.children);
  if(!process.env.BASE){
    assert.equal(out.stale,0,'stale skin');
    assert.ok(out.freed>out.bytes*.48,'most armour must leave the cache');
    assert.ok(out.suited.geometries-out.begin.geometries<=14,'too many GPU meshes');
    assert.ok(out.after.geometries<=out.before.geometries+2,'actor geometry leak');
    assert.ok(out.after.uses<=out.before.uses+4,'shader references retained')
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
