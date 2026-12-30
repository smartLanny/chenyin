// GPU=1 node test/shield_release.js   BASE=1 reports a shield raised after release.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start();
 try{
  await r.go('shi',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await r.run(.7);
  const misses=await r.ev(()=>{
   const p=G.P,spawn=[p.x,p.y,p.z,p.yaw],k=G.keyIn,draw=G.render,miss=[];
   G.render=()=>{};
   function trial(fps,press){
    k.clear();p.reset(...spawn);G.snapCam();
    const seq=[[0,'a',1],[50,'a',0]];
    if(press)seq.push([press,'s',1],[press+65,'s',0]);
    seq.push([810,'s',1],[980,'s',0]);
    const pattern=fps==='skip'?[1000/60,1000/60,50,1000/60]:[1000/fps];
    let t=0,n=0,i=0,result=null;
    while(t<1400){
     const dt=pattern[n++%pattern.length];t+=dt;
     while(i<seq.length&&seq[i][0]<t-1e-6){const [,key,down]=seq[i++];down?k.press(key):k.rel(key)}
     G.frame(dt/1000);
     if(!result&&p.state==='guard'&&p.t>.03)result=[p.gOk,Math.round(p.stam*100)]
    }
    return result
   }
   try{for(const fps of [30,60,90,120,'skip']){
    const plain=trial(fps,0);
    for(const press of [350,400]){
      const got=trial(fps,press);
      if(!got?.[0]||!plain?.[0]||got[1]!==plain[1])miss.push([fps,press,plain,got])
    }
   }}finally{k.clear();G.render=draw}
   return miss
  });
  console.log('Released shield affected the next guard:',JSON.stringify(misses));
  if(!process.env.BASE)assert.deepEqual(misses,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
