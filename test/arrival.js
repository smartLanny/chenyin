// GPU=1 node test/arrival.js. Approach the market and the opposite bank in both directions.
const assert=require('node:assert/strict'),{launch}=require('./browser'),{listen}=require('./serve');
async function crossing(city){
 if(G.run)G.ui.title();
 G.sv.q=2;G.sv.aa=1;G.applyQ();
 const que=city==='que',R=G.newRoad('xun');
 Object.assign(R,{city,intro:2,gate:true,tut:99,bell:que?'quay':'gd',bells:{quay:1,hub:1,market:1,gd:1}});
 await G.ui.start('xun');
 const [x,y,z,dx,dz,n]=que?[-2.5,0,79,0,-1,88]:[27,-.6,35,-1,0,60];
 const target=G.actors.find(a=>a.f0&&(que?a.id==='husk'&&Math.abs(a.f0.x-1.7)<.05&&Math.abs(a.f0.z-22.2)<.05:a.id==='piper'&&Math.abs(a.f0.x+25.6)<.05));
 if(!target)throw Error('missing road enemy');
 const p=G.P,m=target.mesh.material,read=G.readInput,cam=G.cam,r=G.r,draw=r.renderBufferDirect;
 const gl=r.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,project=new THREE.Vector3();
 const skinKeys=()=>r.info.programs.filter(v=>v.cacheKey.includes(',SKIN,')).map(v=>v.cacheKey);
 let hit=null,entered=false,left=false,near=false,peak=0,draws=0,checks=0;
 const photo=(show,weight)=>{
  m.visible=show;m.blendAlpha=weight;G.taa.n=G.taa.f=0;G.render();
  const array=new Uint8Array(96*96*4);gl.readPixels(project.x,project.y,96,96,gl.RGBA,gl.UNSIGNED_BYTE,array);return array
 };
 const difference=(a,b)=>{
  let n=0;for(let i=0;i<a.length;i+=4)if(Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))>8)n++;
  return n
 };
 const yaw=Math.atan2(dx,dz);p.reset(x,G.ground(x,z,y,5,5)??y,z,yaw);p.inv=999;G.snapCam();
 const pre=new Set(skinKeys());
 r.renderBufferDirect=function(c,s,g,mat,o,k){
  if(c===cam&&s===G.scene&&o===target.mesh)draws++;
  return draw.call(this,c,s,g,mat,o,k)
 };
 try{
  for(let i=-10;i<2*n;i++){
   const sign=i<0?0:i<n?1:-1;
   G.readInput=()=>{p.mx=dx*sign;p.mz=dz*sign;p.faceT=yaw};
   draws=0;G.frame(1/30);
   if(draws>1)throw Error('duplicate colour draw');
   for(const a of G.actors){
    if(!a.mesh?.visible||!a.mesh.material?.defines?.SKIN||a.mesh.renderOrder!==2.5)continue;
    if(!a.f0||a.isP||a.boss||a.lord||a.hid||a.trap||a.f0.o.ph||a.cape||a.ai?.tg||a.state!=='free'||Math.hypot(a.x-p.x,a.z-p.z)<=42)throw Error('unexpected fade');
    checks++
   }
   if(!target.act){if(entered)left=true;continue}
   if(!target.vis)continue;
   const d=Math.hypot(target.x-p.x,target.z-p.z),v=m.transparent?m.blendAlpha:1;
   if(!entered&&i>=0){
    entered=true;
    project.set(target.x,target.y+1,target.z).project(cam);
    project.x=Math.max(0,Math.min(W-96,Math.round((1+project.x)*W/2-48)));
    project.y=Math.max(0,Math.min(H-96,Math.round((1+project.y)*H/2-48)));
    const old=m.visible,alpha=m.blendAlpha;
    const bg=photo(false,v),full=photo(true,1),on=photo(old,v),repeat=photo(false,v);
    m.visible=old;m.blendAlpha=alpha;
    hit={frame:i,d,weight:v,full:difference(full,bg),arrival:difference(on,bg),repeat:difference(repeat,bg)}
   }
   if(d<=42){
    if(m.transparent||m.blending!==THREE.NormalBlending||!m.visible||target.mesh.renderOrder!==0)throw Error('near material not restored');
    near=true
   }
   if(i>=0)peak=Math.max(peak,v);
   if(i%6===0)await new Promise(ok=>setTimeout(ok,0))
  }
  return {city,hit,left,peak,near,checks,late:skinKeys().filter(v=>!pre.has(v)).length,error:gl.getError()}
 }finally{G.readInput=read;r.renderBufferDirect=draw}
}
(async()=>{
 const b=await launch(),server=await listen();
 try{
  const page=await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:1.35,hasTouch:true,isMobile:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(server.url);await page.waitForFunction(()=>G.ready,null,{timeout:60000});await page.evaluate(()=>G.manual=true);
  for(const city of ['que','xuan']){
   const q=await page.evaluate(crossing,city);console.log(q);
   assert(q.hit&&q.hit.full>12&&q.hit.repeat===0);
   assert(q.hit.weight<.05&&q.hit.arrival<q.hit.full*.3,'sudden distant silhouette');
   assert(q.left&&q.checks>0&&q.peak>.6&&(city==='xuan'||q.near));assert.equal(q.late,0);assert.equal(q.error,0)
  }
  assert.deepEqual(errors,[])
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
