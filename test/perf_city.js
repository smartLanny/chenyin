// GPU=1 node test/perf_city.js. WIDE=1, NOAA=1, PIC=1, SWEEP=1 for landscape, plain shadows, pictures, or camera turns.
// For a same-camera comparison, run with CAMERAS=save against the reference build, then CAMERAS=load against the new one.
const { start } = require('./n'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const views = {
  que: [['quay',-3,1,93,3.14],['market',0,2,45,3.14],['turn',0,2,45,1.4],['choir',25,18,-30,3.14],['hounds',62,9,17.4,Math.PI]],
  xuan: [['ferry',0,0,43,3.14],['well',0,11,17,0],['plank',23,16,7,-2],['ding',0,33,-43,3.14]]
};
function cameras(saved){
  const c=G.cam,s=G.sun,U=G.U;
  const vectors=[c.position,c.quaternion,s.position,s.target.position,U.uPl.value,U.uTg.value,U.uAr.value];
  if(!saved)return {vectors:vectors.map(v=>v.toArray()),fov:c.fov,near:c.near,cut:U.uCut.value,low:U.uLow.value};
  vectors.forEach((v,i)=>v.fromArray(saved.vectors[i]));
  c.fov=saved.fov;c.near=saved.near;c.updateProjectionMatrix();c.updateMatrixWorld(true);
  U.uCut.value=saved.cut;U.uLow.value=saved.low;
}
function compare([pic,jitter]) {
  const r=G.r,gl=r.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
  const city=G.scene.children.filter(m=>!m.matrixAutoUpdate&&(m.material===G.wMat||m.material===G.cMat));
  const draw=r.renderBufferDirect,water=G.waterTick,fit=G.fitSkins,counts={};
  let pass;
  r.renderBufferDirect=function(c,s,g,m,o,k){
    const i=r.info.render,t=i.triangles,n=i.calls;
    draw.call(this,c,s,g,m,o,k);
    if(!pass||!city.includes(o))return;
    const q=counts[pass],sun=c===G.sun.shadow.camera;
    q[sun?'shadow':'eye']+=i.triangles-t;q.calls+=i.calls-n;
  };
  // Same jitter, same water and pose. Only the static city draw ranges change.
  const frame=name=>{
    pass=name;const q=counts[name]={eye:0,shadow:0,calls:0};G.taa.n=0;G.taa.f=jitter;G.render();
    q.total=r.info.render.triangles;q.draws=r.info.render.calls;
    const p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);
    if(pic&&name!=='repeat')q.png=gl.canvas.toDataURL();return p;
  };
  const keep=[];
  function restore(){for(const [o,drawCity,f,a,b,c,d]of keep){o.drawCity=drawCity;o.frustumCulled=f;o.onBeforeRender=a;o.onAfterRender=b;o.onBeforeShadow=c;o.onAfterShadow=d}}
  try{
    G.waterTick();G.waterTick=()=>{};
    // Both renders must use the same mesh detail, even if a reduced skin just became ready.
    fit?.call(G.scene);G.fitSkins=()=>{};
    const seen=frame('seen');
    for(const o of city){
      const g=o.geometry;
      keep.push([o,o.drawCity,o.frustumCulled,o.onBeforeRender,o.onAfterRender,o.onBeforeShadow,o.onAfterShadow]);
      // A different light uses the full original index, without the extra sun index.
      o.onBeforeShadow(r,o,G.cam,null,g,o.material);
      o.drawCity=null;o.onBeforeShadow=o.onAfterShadow=o.onBeforeRender=o.onAfterRender=()=>{};o.frustumCulled=false;
    }
    const all=frame('all'),miss=new Set(),limit=w*h/1000;let max=0,bright=0;
    for(let i=0;i<all.length;i+=4){
      const d=Math.max(Math.abs(all[i]-seen[i]),Math.abs(all[i+1]-seen[i+1]),Math.abs(all[i+2]-seen[i+2]));
      if(d>1&&miss.size<limit)miss.add(i);if(d>max)max=d;if(all[i]>16)bright++;
    }
    // A hardware MSAA edge can differ even on a second identical draw.
    // Retry sparse pixels only. Each one must match a real sample from the other path.
    const noise=miss.size,recheck=ref=>{
      const p=frame('repeat');
      for(const i of miss)if(Math.max(Math.abs(ref[i]-p[i]),Math.abs(ref[i+1]-p[i+1]),Math.abs(ref[i+2]-p[i+2]))<=1)miss.delete(i);
    };
    if(noise>0&&noise<limit){
      for(let i=0;miss.size&&i<4;i++)recheck(seen);
      restore();
      for(let i=0;miss.size&&i<4;i++)recheck(all);
    }
    return {counts,changed:miss.size,max,bright,error:gl.getError(),pixels:w*h,noise};
  } finally {
    r.renderBufferDirect=draw;G.waterTick=water;G.fitSkins=fit;
    restore();
  }
}
(async()=>{
  const wide=!!process.env.WIDE,r=await start(wide?{w:844,h:390}:{w:390,h:844}),pic=!!process.env.PIC;
  const mode=process.env.CAMERAS,file=path.join(__dirname,'../tmp','perf-cameras'+(wide?'-wide':'')+'.json');
  let failures=0,triangles=0,calls=0,frames=0,poses={};
  const check=async(name,jitter=4)=>{
    if(mode==='save')poses[name]=await r.ev(cameras);
    if(mode==='load'){assert.ok(poses[name],'missing view '+name);await r.ev(cameras,poses[name])}
    const {counts:{seen,all},changed,max,bright,pixels,error,noise}=await r.ev(compare,[pic,jitter]);
    console.log(name,'eye',seen.eye,'shadow',seen.shadow,'city calls',seen.calls,'total',seen.total,seen.draws,'changed',changed,'max',max,'noise',noise);
    if(pic)for(const [k,q]of Object.entries({seen,all}))fs.writeFileSync(path.join(__dirname,'../tmp','perf-'+(wide?'wide-':'')+name+'-'+k+'.png'),Buffer.from(q.png.split(',')[1],'base64'));
    assert.equal(error,0);assert.ok(bright>pixels*.05);assert.ok(seen.eye>0&&seen.shadow>0&&seen.eye+seen.shadow<all.eye+all.shadow);
    if(changed)failures++;
    triangles+=seen.eye+seen.shadow;calls+=seen.calls;frames++;
  };
  try{
    if(mode==='load')poses=JSON.parse(fs.readFileSync(file,'utf8'));
    for(const [city,spots] of Object.entries(views)){
      await r.ev(async ([city,plain])=>{
        if(plain){G.sv.aa=0;G.applyQ()}
        const R=G.newRoad('xun');Object.assign(R,{city,bell:city==='xuan'?'gd':'quay',intro:2,tut:99,gate:true,bells:{gd:1,quay:1,hub:1},boss:{mu:1},doors:{lang:1}});
        await G.ui.start('xun');
      },[city,!!process.env.NOAA]);
      await r.run(1);
      for(const [name,...pos]of spots){
        await r.ev(([x,y,z,a])=>{G.P.reset(x,G.ground(x,z,y,2,2)??y,z,a);G.snapCam()},pos);
        await r.run(.5);
        await check(name);
        if(process.env.SWEEP&&(name==='market'||name==='plank'))for(let i=0;i<24;i++){
          await r.ev(i=>{G.P.lock=null;G.look(41,12*Math.cos(i*Math.PI/6))},i);await r.run(1/30);
          await check(name+'-'+i,i);
        }
      }
    }
    if(mode==='save')fs.writeFileSync(file,JSON.stringify(poses));
    console.log('city totals',{frames,triangles,calls});
    assert.equal(failures,0,'cropped city differs from full render');
  } finally {await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
