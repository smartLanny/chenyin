// GPU=1 [WIDE=1] [DPR=2] [AA=0] [Q=0|1|2] node test/crypt_occlusion.js
// Render each pose with and without the tomb walls' occlusion test. Check the
// final pixels and the exact city index ranges submitted to the sun.
process.env.DIFF??='1';
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(process.env.WIDE?{w:844,h:390}:{});
 try{
  await r.ev(({q,aa})=>{G.sv.q=q;G.sv.aa=aa;G.applyQ();Math.random=RNG(57)}, {q:+(process.env.Q??2),aa:+(process.env.AA??1)});
  await r.go('xun',{intro:1,inq:{l:0}});
  const rows=await r.ev(()=>{
   const S=G.TOMB,mask=S.occlusion,frame=G.render,p=G.P,gl=G.r.getContext(),rows=[];
   const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,a=new Uint8Array(w*h*4),b=new Uint8Array(a.length);
   const meshes=new Map(),shadow=[];
   G.scene.traverse(o=>{
    if(!o.drawCity)return;
    const city=o.drawCity;meshes.set(o,city);
    o.drawCity=function(r,c,s,m,draw,solid,cut){
     if(c!==G.sun.shadow.camera)return city.apply(o,arguments);
     return city(r,c,s,m,function(c,s,g,m,o,k){
      shadow.push(o.id,g.drawRange.start,g.drawRange.count);
      return draw.call(this,c,s,g,m,o,k)
     },solid,cut)
    }
   });
   const read=(out,on)=>{
    S.occlusion=on?mask:()=>null;shadow.length=0;
    G.taa.f=1;G.taa.n=0;frame();gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out);
    const v=G.r.info.render;return {tri:v.triangles,calls:v.calls,sun:shadow.join(',')}
   };
   const shot=name=>{
    frame();frame();
    // Repeated draws after a teleport can change the character LOD. Compare one fitted pose.
    const fit=G.fitSkins;
    try{
     G.fitSkins=()=>{};
     const A=read(a,false),B=read(b,true);let diff=0;
     if(A.sun!==B.sun)throw Error('Shadow changed during '+name);
     for(let i=0;i<a.length;i+=4)if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])diff++;
     rows.push({name,diff,shadows:shadow.length/3,before:A.tri,after:B.tri,removed:A.tri-B.tri,draws:A.calls-B.calls})
    }finally{S.occlusion=mask;G.fitSkins=fit}
   };
   try{
    G.render=()=>{};let seen=false;
    for(let i=0;i<17*60;i++){
     G.frame(1/60);if(G.cine()){seen=true;if(i===120)shot('opening')}else if(seen)break
    }
    if(!seen||G.cine())throw Error('Missing opening sequence');
    for(let i=0;i<27;i++)G.frame(1/60);
    G.inp.mz=-1;G.inp.fast=false;
    for(let i=0;i<=116;i++){
     if(i===70)G.toggleLock();if(i===84)G.inp.mz=0;
     Math.random=RNG(57+(i+1)*1031);G.frame(1/60);
     if(i===63)shot('arch')
    }
    shot('windup');
    G.U.uCut.value=1;shot('cutaway');G.U.uCut.value=0;
    G.ui.pause();shot('paused');document.querySelector('#scr [data-photo]').click();
    if(!G.photo)throw Error('Missing photo mode');
    G.photo.stick(.2,1,0,0);G.photo.frame(1/60);shot('photo');
    document.querySelector('#scr [data-b]').click();document.querySelector('#scr [data-c]').click();
    if(G.paused||G.photo)throw Error('Did not return from photo mode');
    shot('resumed');G.setLock(null);
    for(const [name,x,y,z,yaw] of [['well',0,3,201,Math.PI],['stairs',0,4.2,194.35,Math.PI],['side',-9.4,5.5,186.4,Math.PI/2],['return',0,3,207,0],['sea',34,1,145,Math.PI]]){
     p.reset(x,y,z,yaw);G.snapCam();for(let i=0;i<12;i++)G.frame(1/60);shot(name)
    }
    if(gl.getError()||gl.isContextLost())throw Error('WebGL error')
   }finally{G.render=frame;S.occlusion=mask;for(const [o,f] of meshes)o.drawCity=f}
   return rows
  });
  console.table(rows);
  assert.ok(rows.some(v=>v.name==='opening'));
  for(const v of rows){
   assert.equal(v.diff,0,v.name);
   if(['opening','cutaway','paused','photo','sea'].includes(v.name))assert.equal(v.removed,0,v.name);
   if(['arch','windup','resumed','well'].includes(v.name))assert.ok(v.removed>10000&&v.shadows>0,v.name)
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
