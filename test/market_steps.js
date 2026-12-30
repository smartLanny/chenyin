// GPU=1 node test/market_steps.js. Walk through both landings and measure the baked triangles above the ramps.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {b,ev,go}=await start();
 try{
  await go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1,hub:1},boss:{mu:1}});
  const result=await ev(()=>{
   const p=G.P,draw=G.render,read=G.readInput,stairs=G.floors.filter(f=>f.t==='s'&&f.area==='market'&&f.dz===-1);
   const a=new THREE.Vector3(),b=a.clone(),c=a.clone(),ray=new THREE.Ray(a,new THREE.Vector3(0,-1,0));
   const cut=stairs.map(()=>[]);
   G.scene.traverse(o=>{
    if(!o.isMesh||o.material!==G.wMat||!o.geometry.index)return;
    const {index,attributes:{position:v}}=o.geometry;
    const end=Math.min(index.count,o.geometry.drawRange.count);
    for(let i=0;i<end;i+=3){
     a.fromBufferAttribute(v,index.getX(i)).applyMatrix4(o.matrixWorld);
     if(Math.abs(a.x)>6||a.z<10||a.z>30||a.y>14||a.y<4)continue;
     b.fromBufferAttribute(v,index.getX(i+1)).applyMatrix4(o.matrixWorld);
     c.fromBufferAttribute(v,index.getX(i+2)).applyMatrix4(o.matrixWorld);
     if((b.z-a.z)*(c.x-a.x)<=(b.x-a.x)*(c.z-a.z))continue;
     stairs.forEach((s,j)=>{
      if(Math.max(a.z,b.z,c.z)>=s.z1-.3&&Math.min(a.z,b.z,c.z)<s.z1+1.35&&
         Math.max(a.y,b.y,c.y)>=s.y1-1.5&&Math.min(a.y,b.y,c.y)<s.y1+.1)cut[j].push([a.clone(),b.clone(),c.clone()])
     })
    }
   });
   try{
    G.render=()=>{};G.setLock(null);
    for(const actor of [...G.actors])if(!actor.isP)actor.remove();
    G.run.foes=[];G.run.tick=()=>{};
    return stairs.map((s,j)=>{
     let checks=0,high=0,low=0,gap=0;
     for(const sign of [-1,1]){
      const z=s.z1-sign*1.1,y=G.ground(s.x1,z,s.y1,1.5,1.5);
      const dir=sign>0?0:Math.PI;let speed=0;
      p.reset(s.x1,y,z,dir);G.snapCam();G.readInput=()=>{p.mx=0;p.mz=speed;p.faceT=dir};
      for(let i=0;i<12;i++)G.frame(1/30);
      speed=sign;
      for(let i=0;i<30&&sign*(p.z-s.z1)<.8;i++)G.frame(1/30);
      if(sign*(p.z-s.z1)<.8||Math.abs(p.x-s.x1)>.15||p.state!=='free')throw Error('blocked market stair '+s.z1+' '+sign+' '+p.z)
     }
     for(const x of [-2.4,-2,-1,0,1,2,2.4])for(let i=-25;i<=125;i++){
      const z=s.z1+i*.01,y=G.ground(x,z,s.y1,1,1.5);
      if(y===null||G.blocked(x,z,y,.35))continue;
      ray.origin.set(x,s.y1+.1,z);
      let top=-100;
      for(const [u,v,w]of cut[j])if(ray.intersectTriangle(u,v,w,true,b))top=Math.max(top,b.y);
      checks++;high=Math.max(high,top-y);low=Math.max(low,y-top);gap+=Math.abs(top-y)
     }
     return {z:s.z1,checks,high,low,mean:gap/checks}
    })
   }finally{G.readInput=read;G.render=draw}
  });
  console.log(result);assert.equal(result.length,2);
  for(const q of result)assert.ok(q.checks>800&&q.high<.18&&q.low<.15&&q.mean<.08,'the landing cuts across a market tread at '+q.z)
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exit(1)});
