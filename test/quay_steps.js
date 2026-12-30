// GPU=1 node test/quay_steps.js. Walk the stair mouth while the mist is low, then test the actual city triangles.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {b,ev,go}=await start();
 try{
  await go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1},boss:{mu:1},at:{x:-9.1,y:0,z:76,a:-Math.PI/2,h:100,b:2,r:0,ebb:{left:105,level:-9.4}}});
  const q=await ev(()=>{
   const p=G.P,draw=G.render,ends=[],steps=[];
   // Keep the ordinary camera and input. A body can take the stairs in both directions.
   try{
    G.render=()=>{};
    for(const [x,y,a]of[[-8.1,0,-Math.PI/2],[-12.36,-2.016,Math.PI/2]]){
     p.reset(x,y,76,a);G.setLock(null);G.snapCam();G.inp.mz=0;
     for(let i=0;i<12;i++)G.frame(1/30);
     G.inp.mz=-1;
     for(let i=0;i<23;i++){G.frame(1/30);if(p.state==='free'&&Math.abs(p.x+10)<.8)steps.push([p.x,p.y,p.z])}
     ends.push([p.x,p.y,p.z])
    }
   }finally{G.inp.mz=0;G.render=draw}
   // Filter once, then cast vertical rays against only the nearby, upward-facing triangles.
   const cut=[],a=new THREE.Vector3(),b=a.clone(),c=a.clone();
   G.scene.traverse(o=>{
    if(!o.isMesh||o.material!==G.wMat||!o.geometry.index)return;
    const {index,attributes:{position:v}}=o.geometry;
    for(let i=0;i<index.count;i+=3){
     a.fromBufferAttribute(v,index.getX(i)).applyMatrix4(o.matrixWorld);
     b.fromBufferAttribute(v,index.getX(i+1)).applyMatrix4(o.matrixWorld);
     c.fromBufferAttribute(v,index.getX(i+2)).applyMatrix4(o.matrixWorld);
     if(Math.max(a.x,b.x,c.x)<-11||Math.min(a.x,b.x,c.x)>-9.5||
        Math.max(a.z,b.z,c.z)<74.3||Math.min(a.z,b.z,c.z)>77.7||
        Math.max(a.y,b.y,c.y)<-2||Math.min(a.y,b.y,c.y)>1)continue;
     cut.push([a.clone(),b.clone(),c.clone()])
    }
   });
   const ray=new THREE.Ray(new THREE.Vector3(),new THREE.Vector3(0,-1,0)),hit=new THREE.Vector3();
   let n=0,high=0,low=0,err=0;
   for(const dz of [0,.5,.8,1,1.25,1.4,1.5,1.62,1.69])for(const side of dz?[-1,1]:[1])for(let i=0;i<130;i++){
    const x=-10.87+i*.01,z=76+side*dz,y=G.ground(x,z,-.3,1,1.4);
    if(y===null||G.blocked(x,z,y,.35))continue;
    ray.origin.set(x,1.2,z);let top=-10;
    for(const [a,b,c]of cut)if(ray.intersectTriangle(a,b,c,true,hit))top=Math.max(top,hit.y);
    n++;err+=Math.abs(y-top);if(top>y+.24)high++;if(top<y-.24)low++
   }
   return {n,high,low,err:err/n,ends,steps:steps.length}
  });
  console.log(q);
  assert.ok(q.ends[0][0]< -11&&q.ends[0][1]< -1&&q.ends[1][0]> -9&&q.ends[1][1]===0&&q.steps>=12);
  assert.ok(q.n===2210&&q.low===0&&q.high<q.n*.05&&q.err<.10,'the apron or its stone rim cuts across the stair')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exit(1)});
