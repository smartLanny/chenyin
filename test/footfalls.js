// GPU=1 node test/footfalls.js [xun,shi,du,zhu,jiang]. PIC=1 adds the 60 Hz approach and contact frames.
const {start}=require('./n'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
function measure([fps,kind,snap]){
 const p=G.P,r=p.rig,M=G.run,render=G.render,read=G.readInput,emit=G.emit,sound=G.sfx.step,dt=1/fps;
 const wet=kind==='water'||kind==='turn',pivot=kind==='pivot',down=kind==='stairs';
 const g=down&&G.floors.find(o=>o.t==='s'&&o.x0===0&&o.z0===34.5);
 const angle=wet?Math.PI*.92:0,z=down?26.25:wet?73:37,y=down?G.yF(g,0,z):wet?-6.5:2;
 const u=G.canal.children[0].material.uniforms,seen=new Set(),shots={},steps=[],rings=[],land=[];
 // Test the two-bone skinned sole against the actual top of each stone, independently of the audio trigger.
 const {position:v,aB}=p.mesh.geometry.attributes,U=r.own.uB.value,H=r.hm,w=V3(),boots=[[],[]];
 for(let i=0;i<v.count;i++){
  const b=aB.getX(i);if(b!==11&&b!==14)continue;
  w.fromBufferAttribute(v,i).sub(V3(...H.b[b])).applyQuaternion(H.iq[b]).add(V3(...H.c[b]));
  if(w.y<.038)boots[b===11?0:1].push([new THREE.Vector4(v.getX(i),v.getY(i),v.getZ(i),1),3*b,3*aB.getY(i),aB.getZ(i)])
 }
 const gap=i=>{
  let low=9;
  for(const [v,j,m,k] of boots[i]){
   const Y=lerp(v.dot(U[j+1]),v.dot(U[m+1]),k),Z=lerp(v.dot(U[j+2]),v.dot(U[m+2]),k);
   const at=down?g.y0+(g.y1-g.y0)*(Math.floor((g.z0-Z)*24/g.l)+.5)/24+(g.i%9)*.004+(g.drawY||0):y;
   low=Math.min(low,Y-at)
  }
  return low
 };
 let a=angle,k=0,start=0;
 const last=[false,false],pending=[false,false];
 try{
  G.render=()=>{};G.readInput=()=>{p.mx=Math.sin(a)*k;p.mz=Math.cos(a)*k;p.faceT=a;p.sprint=down&&k>0};
  p.reset(wet?14.1:0,y,z,angle);p.fl=g||null;p.stam=999;p.inv=999;G.snapCam();
  for(let i=0;i<fps*.8;i++)G.frame(dt);r.ph=.17;start=G.time;
  G.sfx.step=b=>{if(b===p)steps.push(G.time-start)};
  G.emit=(name,...args)=>{
   emit(name,...args);if(name!=='tick')return;
   const t=G.time-start;
   if(wet){
    G.canalTick();
    for(let j=0;j<u.uCount.value;j++){
     const v=u.uWake.value[j],id=v.x+','+v.z;if(seen.has(id))continue;seen.add(id);if(t>.19&&t<1.39)rings.push(t)
    }
   }
   for(let i=0;i<2;i++){
    const f=r.feet[i],stance=!!f.dn&&r.gait>.5;
    if(down&&stance&&!last[i]&&t>.16&&t<1)pending[i]=true;
    if(!stance)pending[i]=false;
    if(pending[i]&&gap(i)<.035){land.push(t);pending[i]=false}
    if(pivot&&f.t>=.88&&last[i]!==false&&last[i]<.88)land.push(t);
    last[i]=pivot?f.t:stance
   }
  };
  for(let j=1;j<=Math.ceil(1.65*fps);j++){
   const t=(j-1)/fps;k=pivot?0:t<(down?.96:1.45)?1:0;a=angle+(pivot&&t>.41||kind==='turn'&&t>.54?Math.PI:0);
   G.frame(dt);
   if(snap&&(down?[14,16,18,20,22,24,33,37,42]:wet?[14,17,19]:[32,36,41]).includes(j)){
    const c=G.cam,pos=c.position.clone(),rot=c.quaternion.clone(),fov=c.fov,cut=G.U.uCut.value;
    c.position.set(p.x+2.44,p.y+.83,p.z+.32);c.lookAt(p.x,p.y+.70,p.z);c.fov=50;c.updateProjectionMatrix();c.updateMatrixWorld();
    G.U.uCut.value=0;G.taa.n=G.taa.f=0;render();shots[j]=G.r.domElement.toDataURL('image/jpeg',.93);
    c.position.copy(pos);c.quaternion.copy(rot);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld();G.U.uCut.value=cut
   }
  }
  const dist=(a,b)=>a.map(t=>Math.round(Math.min(...b.map(s=>Math.abs(t-s)))*1000));
  const errors=wet?dist(rings,steps):pivot?dist(steps,land):dist(land,steps);
  return {errors,steps:steps.map(t=>Math.round(t*1000)),target:(wet?rings:land).map(t=>Math.round(t*1000)),shots}
 }finally{G.render=render;G.readInput=read;G.emit=emit;G.sfx.step=sound}
}
(async()=>{
 const r=await start({w:844,h:390});
 try{
  for(const id of (process.argv[2]||'xun').split(',')){
   await r.go(id,{tut:99,gate:true,bells:{quay:1,hub:1},boss:{mu:1,shades:1},doors:{lang:1}});await r.run(.6,60);
   await r.ev(()=>{
    for(const a of [...G.actors])if(a!==G.P)a.remove();
    const M=G.run;M.foes=[];M.tick=dt=>G.emit('tick',M,dt);M.sunk=1;M.ebb=100;G.U.uFogY.value=-9.4;G.setLock(null,0)
   });
   for(const fps of [30,60,90])for(const kind of ['stairs','water','turn','pivot']){
    const {errors,steps,target,shots}=await r.ev(measure,[fps,kind,!!process.env.PIC&&fps===60]);
    for(const [j,src] of Object.entries(shots))fs.writeFileSync(path.join(__dirname,'../tmp/fall-'+id+'-'+kind+'-'+j+'.jpg'),Buffer.from(src.split(',')[1],'base64'));
    console.log(id,kind,fps,'sound',steps.join(','),'contact',target.join(','),'offset ms',errors.join(','));
    if(kind!=='pivot')assert(errors.length>=2);else if(id==='xun')assert(errors.length);
    assert(errors.every(d=>d<=(kind==='stairs'?50:24)))
   }
  }
 }finally{await r.b.close()}
})();
