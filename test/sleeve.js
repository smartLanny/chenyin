// [BASE=1] node test/sleeve.js. Exercise both wide sleeves while the elbows move behind the mantle.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start();
 try{
  await r.go('zhu',{tut:99,gate:true,bells:{quay:1}});
  const data=await r.ev(()=>{
   const p=G.P,caps=p.cape.l,samples=[];
   G.render=G.readInput=()=>{};Math.random=RNG(7001);
   for(const f of G.run.foes)if(f.a)f.a.remove();G.run.foes=[];
   if(caps.length!==2||caps[0].sd===caps[1].sd)throw Error('sleeves');
   const a=V3(),b=V3(),z=V3(),A=V3(),B=V3(),prev=V3();
   for(const hz of [30,60,90,120])for(const action of ['run','L0','K1','H','H2','dodge']){
    p.reset(-35.5,1,57,Math.PI);p.mx=p.mz=0;G.snapCam();
    const dt=1/hz;
    for(let i=0;i<hz;i++)G.frame(dt);
    if(action==='run')p.mz=-1;
    else if(action==='dodge'){p.mz=-1;if(!p.dodge())throw Error('dodge')}
    else if(action[0]==='H')p.begin(p.M[action],action);
    else p.begin(p.M[action[0]][+action[1]],action[0]);
    let behind=0,pinch=0,far=0,width=1,drift=0,fold=0,jump=0;
    for(let i=0;i<2*hz;i++){
     G.frame(dt);
     for(const sleeve of caps){
      const {r,p:points,C,sd}=sleeve,bone=sd>0?3:6;
      r.world(bone,0,0,0,a);r.world(bone+1,0,0,0,b);
      r.world(1,0,0,-1,z).sub(r.world(1,0,0,0,A)).normalize();
      const t=b.sub(a).dot(z)/r.s;
      if(t>.12)behind++;
      for(let j=0;j<4;j++){
       const at=(k,o)=>o.fromArray(points,3*(j*C+k));
       b.set(0,0,0);for(let k=1;k<=10;k++)b.add(at(k,A));b.multiplyScalar(.1);
       if(j===0)drift=Math.max(drift,b.distanceTo(a)/r.s);
       else {
        const d=b.distanceTo(prev)/r.s;
        if(d<.012)fold++;jump=Math.max(d,jump)
       }
       prev.copy(b);
       const hide=b.sub(a).dot(z)/r.s;if(t>.12)far=Math.max(far,hide);
       for(let k=1;k<=5;k++){
        const d=at(k,A).distanceTo(at(k+5,B))/r.s;
        width=Math.min(width,d);if(d<.072)pinch++
       }
      }
     }
    }
    samples.push({hz,action,behind,width,pinch,far,drift,fold,jump})
   }
   return samples
  });
  // Each of the first four cross-sections has five diameters. The tests
  // allow for compression against the torso, but not a flattened sleeve.
  const runs=data.filter(m=>m.action==='run');
  assert.equal(data.length,24);assert.ok(runs.every(m=>m.behind>m.hz));
  for(const m of data){
   console.log(JSON.stringify(m,(k,x)=>typeof x==='number'?+x.toFixed(4):x));
   if(process.env.BASE)continue;
   const id=m.hz+' '+m.action;
   assert.ok(m.width>.042,id+' pinched');
   assert.ok(m.drift<.145&&m.far<.2,id+' loose shoulder');
   assert.ok(m.jump<.077&&m.fold===0,id+' folded back')
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
