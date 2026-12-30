// Actual moving camera and light matrices, replayed against the same fixed pose.
// TAA history runs continuously for 32 frames. No history is shared between the three passes.
const {start}=require('./n'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
function follow(name){
 const a=G.P,c=G.cam,s=G.sun,t=G.taa,r=G.r,draw=r.renderBufferDirect,render=G.render,gl=r.getContext();
 const {width:w,height:h}=r.domElement,bytes=new Uint8Array(w*h*4),frames=[],ref=[],samples={solid:[],live:[]};
 let mode='';
 try{
  G.render=()=>{};
  for(let j=0;j<32;j++){
   G.look(5.4,0);G.frame(1/30);
   frames.push({pos:c.position.clone(),qt:c.quaternion.clone(),fov:c.fov,l:s.position.clone(),b:s.target.position.clone()})
  }
  G.render=render;a.ghost.visible=false;if(a.cape)a.cape.mesh.visible=false;
  r.renderBufferDirect=function(cam,scene,g,m,o){
   if(cam===s.shadow.camera&&o===a.mesh){
    if(mode==='off')return;
    if(mode==='solid'){const u=m.uniforms.uDis,d=u.value;u.value=0;try{return draw.apply(this,arguments)}finally{u.value=d}}
   }
   return draw.apply(this,arguments)
  };
  for(mode of ['off','solid','live']){
   t.n=t.f=0;
   for(let j=-5;j<frames.length;j++){
    const p=frames[Math.max(0,j)];
    c.position.copy(p.pos);c.quaternion.copy(p.qt);c.fov=p.fov;c.updateProjectionMatrix();c.updateMatrixWorld();
    s.position.copy(p.l);s.target.position.copy(p.b);s.updateMatrixWorld();s.target.updateMatrixWorld();
    // Sweep the game's smooth dissolve over 20 frames and leave 9 frames for the TAA tail.
    a.own.uDis.value=smooth(3,23,j);a.mesh.visible=j<23;G.render();if(j<0)continue;
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
    if(mode==='off'){const q=new Uint8Array(w*h);for(let k=0;k<q.length;k++)q[k]=bytes[k*4+1];ref.push(q)}
    else{
     let n=0,e=0,p=0;const q=ref[j];
     for(let k=0;k<q.length;k++){const d=Math.abs(q[k]-bytes[k*4+1]);if(d>=3){n++;e+=d;p=Math.max(p,d)}}
     samples[mode].push([n,e,p])
    }
   }
  }
  return {name,steps:frames.length,taa:t.on,samples,err:gl.getError(),cam:frames[0].pos.distanceTo(frames.at(-1).pos)}
 }finally{G.render=render;r.renderBufferDirect=draw;a.mesh.visible=true;a.own.uDis.value=0}
}
(async()=>{
 const w=process.env.WIDE?844:390,r=await start({w,h:w===390?844:390}),{ev,go,run}=r;
 try{
  await ev(()=>{Math.random=RNG(303);G.sv.aa=1;G.sv.q=1;G.applyQ()});await go('zhu',{tut:99,gate:true,bells:{quay:1},bell:'quay'});
  await ev(()=>{for(const a of [...G.actors])if(a.mon)a.remove();G.run.foes=[];G.run.tick=()=>{};G.setLock(null)});
  for(const [name,x,y,z] of [['stairs',0,4.5,29.75],['market',0,2,46]]){
   await ev(([x,y,z])=>{G.P.reset(x,y,z,PI);G.snapCam()},[x,y,z]);await run(.6,60);
   const out=await ev(follow,name);assert.equal(out.err,0);assert(out.taa);assert(out.cam>.2);
   fs.writeFileSync(path.join(__dirname,'../tmp/track-'+name+'-'+w+'.json'),JSON.stringify(out));
   const sum=arr=>arr.reduce((n,x)=>n+x[1],0);
   for(const [mode,rows] of Object.entries(out.samples))console.log(w,name,out.cam.toFixed(2),mode,'first',sum(rows.slice(0,4)),'last visible',sum(rows.slice(20,23)),'after',sum(rows.slice(23)),'biggest change',Math.max(...rows.slice(1).map((p,i)=>Math.abs(p[1]-rows[i][1]))));
   assert(sum(out.samples.live.slice(20))<sum(out.samples.solid.slice(20))*.2)
  }
 }finally{await r.b.close()}
})();
