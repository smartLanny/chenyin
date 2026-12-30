// GPU=1 node test/arena_draw.js. NOAA=1, WIDE=1, PIC=1, SWEEP=1. BENCH=1 runs interleaved fixed-camera batches.
const {start}=require('./n'),assert=require('node:assert/strict'),fs=require('node:fs');
function sample({px,pic,count,loops,kinds,angle,fade}){
 const r=G.r,gl=r.getContext();
 const water=G.waterTick,fit=G.fitSkins;
 const city=G.scene.children.filter(o=>o.drawCity),held=new Map(),c=G.cam,ar=G.U.uAr.value,old=ar.clone();
 const before=c.position.clone(),rot=c.quaternion.clone(),size=gl.drawingBufferWidth*gl.drawingBufferHeight;
 const sync=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel),pixel=new Uint8Array(4);
 let fast=false,row=null,noRing=false;
 for(const m of city){
   const f=m.drawCity;held.set(m,f);
   m.drawCity=function(r,c,sc,m,fn,solid,cut){
     if(!fast&&(ar.w>.01||noRing))solid=null;
     const watch=function(c,s,g,m,o,k){
       if(c===G.cam)row[m.defines?.SOLID?'solid':'cut']+=g.drawRange.count/3;
       return fn.call(this,c,s,g,m,o,k)
     };
     return f(r,c,sc,m,px?watch:fn,solid,cut)
   }
 }
 function set(name){
   fast=name==='fast';
   G.taa.n=0;G.taa.f=4;row={solid:0,cut:0};
   G.render();row={solid:0,cut:0};G.render();
   row.total=r.info.render.triangles;row.draws=r.info.render.calls
 }
 const read=()=>{const a=new Uint8Array(size*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
 try{
   if(angle!=null){
     const p=G.P;
     c.position.set(p.x+Math.sin(angle)*10,p.y+3.3,p.z+Math.cos(angle)*10);c.lookAt(p.x,p.y+1,p.z);c.updateMatrixWorld(true);
     ar.w=fade
   }
   G.waterTick();G.waterTick=()=>{};fit?.call(G.scene);G.fitSkins=()=>{};
   if(px){
     const result={},images={};let ref;
     for(const name of kinds){
       set(name);const a=read();if(!ref)ref=a;
       let max=0,noise=0;const bad=[];
       const delta=(a,b,i)=>Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
       for(let i=0;i<a.length;i+=4){const d=delta(a,ref,i);max=Math.max(max,d);if(d>1&&bad.length<2048)bad.push(i)}
       const info=row;noise=bad.length;
       for(let j=0;j<6&&bad.length&&noise<2048;j++){
         set(j%2?name:'base');const b=read(),q=j%2?ref:a;
         for(let i=bad.length-1;i>=0;i--)if(delta(q,b,bad[i])<=1)bad.splice(i,1)
       }
       // At an edge a sample can extrapolate to the wrong side of the ring. Log even tiny differences.
       let edge;
       if(bad.length&&bad.length<=3&&ar.w>.01&&bad.every(i=>delta(a,ref,i)<=3)){
         const w=ar.w;ar.w=0;noRing=true;set('base');const b=read();ar.w=w;noRing=false;
         edge=bad.map(i=>[i/4%gl.drawingBufferWidth,gl.drawingBufferHeight-1-Math.floor(i/4/gl.drawingBufferWidth),delta(a,ref,i),delta(a,b,i)])
       }
       result[name]={...info,noise,changed:bad.length,max,edge};
       if(pic){set(name);images[name]=gl.canvas.toDataURL()}
     }
     return {result,images,error:gl.getError(),arena:ar.toArray(),aa:G.taa.on}
   }
   const times=Object.fromEntries(kinds.map(k=>[k,[]]));
   for(let n=-1;n<count;n++)for(let j=0;j<kinds.length;j++){
     const name=kinds[(n%2?kinds.length-j-1:j)];
     set(name);sync();const t=performance.now();
     for(let q=0;q<loops;q++)G.render();sync();
     if(n>=0)times[name].push(+((performance.now()-t)/loops).toFixed(3))
   }
   const med=a=>+a.slice().sort((a,b)=>a-b)[a.length>>1].toFixed(3);
   const result={};for(const [k,t]of Object.entries(times))result[k]=[med(t),med(t.map((v,i)=>v-times.base[i]))];
   return {size:[G.W,G.H,gl.drawingBufferWidth,gl.drawingBufferHeight],result,times,error:gl.getError(),arena:ar.toArray(),aa:G.taa.on}
 }finally{
   for(const [m,f]of held)m.drawCity=f;
   G.waterTick=water;G.fitSkins=fit;
   ar.copy(old);c.position.copy(before);c.quaternion.copy(rot);c.updateMatrixWorld(true)
 }
}
(async()=>{
 const r=await start(process.env.WIDE?{w:844,h:390}:{}),{ev}=r;
 let improved=0;
 const bench=!!process.env.BENCH,plain=!!process.env.NOAA,angles=process.env.SWEEP?[[null,1],[0,.02],[1.5,.55],[3,1],[4.5,1]]:[[null,1]];
 const opts={px:!bench,kinds:['base','fast'],count:+(process.env.N||7),loops:+(process.env.F||20)};
 try{
   await ev(([aa,q])=>{Math.random=RNG(230);G.sv.aa=aa;G.sv.q=q;G.applyQ()},[+!plain,+(process.env.Q||1)]);
   for(const city of ['que','xuan']){
     if(process.env.LOCAL&&city==='xuan')break;
     await ev(async city=>{const R=G.newRoad('xun');Object.assign(R,{city,bell:city==='xuan'?'gd':'quay',intro:2,tut:99,gate:true,bells:{gd:1,quay:1,hub:1},doors:{lang:1}});await G.ui.start('xun')},city);
     await r.run(.6,60);
     const bosses=await ev(()=>G.bossList().filter(o=>o.cut).map(o=>o.id));
     for(const name of [...(city==='que'?['market','quay','arch']:['ferry']),...bosses]){
       if(process.env.AT&&!process.env.AT.split(',').includes(name))continue;
       await ev(name=>{
         const M=G.run,p=G.P,D=G.BOSSES[name];
         if(M.fight)M.quitBoss();
         const [x,y,z,a=Math.PI]=D?D.in:({market:[0,2,45],quay:[-3,1,93],arch:[-10,-6,62],ferry:[0,0,43]})[name];
         p.reset(x,y,z,a);p.inv=999;G.snapCam();
         if(D){if(!M.bs[name])M.mkBoss(name);M.startBoss(name);G.setLock(M.boss)}
       },name);
       await r.run(.65,60);
       await ev(name=>{const d=G.BOSSES[name]?.cut;if(d)G.U.uAr.value.set(d[0],d[1],d[2],1)},name);
       for(const [angle,fade]of angles){
         if(angle!=null&&!bosses.includes(name))continue;
         const {images,...q}=await ev(sample,{...opts,angle,fade,pic:!!process.env.PIC&&angle==null});
         if(images)for(const [k,v]of Object.entries(images))fs.writeFileSync(__dirname+'/../tmp/arena-'+name+'-'+k+'.png',Buffer.from(v.split(',')[1],'base64'));
         console.log(city,name,angle,JSON.stringify(q));
         assert.equal(q.error,0);
         if(!bench&&q.arena[3]>.01&&q.result.fast.cut<q.result.base.cut)improved++;
         if(!bench)for(const x of Object.values(q.result)){
           assert.ok(!x.changed||x.edge?.every(([,,,off])=>off===0));
           assert.equal(x.total,q.result.base.total);assert.equal(x.draws,q.result.base.draws)
         }
       }
     }
   }
   if(!bench&&!process.env.AT)assert.ok(improved>0);
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
