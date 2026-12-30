// From inside the first passage the side wall must meet the north arch.
// GPU=1 node test/arch_seam.js
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start();
 try{
  await r.go('xun',{intro:1,inq:{l:1}});await r.run(.5);
  const result=await r.ev(()=>{
   const ray=new THREE.Raycaster(),walls=[],hits=[];
   G.scene.traverse(m=>{
    if(!m.isMesh||m.material!==G.wMat)return;
    const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();
    const b=g.boundingBox;if(b.min.z<210.2&&b.max.z>209.35&&b.min.x<3&&b.max.x>-3)walls.push(m)
   });
   ray.far=3;
   let count=0,open=0;
   for(const x of [-1,1])for(const y of [4.4,5.2])for(let i=1;i<34;i++){
    ray.set(V3(0,y,209.35+i*.025),V3(x,0,0));
    hits.length=0;ray.intersectObjects(walls,false,hits);
    count++;if(!hits.length)open++
   }
   return {count,open}
  });
  console.log(result);assert.equal(result.open,0)
 }finally{await r.b.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1});
