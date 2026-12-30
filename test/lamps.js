// [PIC=1] [Q=1] [AA=0] GPU=1 node test/lamps.js. Read across the paper and a rib, after bloom.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({w:720,h:480,desk:true}),{go,ev,run}=r;
 try{
  await ev(([q,aa])=>{G.sv.q=q;G.sv.aa=aa;G.applyQ();Math.random=RNG(124)},[+(process.env.Q||2),+(process.env.AA??1)]);
  await go('xun',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(1.1,60);
  for(const [spot,x,y,z,d=1.45] of [
   ['quay',-8.1,2.38,72.6],['road',-8.1,2.38,72.6,4.5],['gate',-6.15,3.48,84.9],['ice',18.3,20.38,-23.2,1.2],
   ['xuan',-17.2+.6*Math.cos(2.8),5.16,35.6+.6*Math.sin(2.8)]
  ]){
   if(spot==='xuan'){await ev(()=>G.startRush('xun','xie'));await run(1.5,60)}
   const s=await ev(([x,y,z,d])=>{
    G.P.reset(x-1.6,y-2,z+2.5,Math.PI);G.P.inv=99;G.snapCam();G.frame(1/60);G.ui.hud(false);
    const c=G.cam;c.position.set(x,y,z+d);c.lookAt(x,y,z);c.fov=50;c.updateProjectionMatrix();c.updateMatrixWorld();
    if(d<2)G.U.uCut.value=0;
    G.taa.n=0;for(let i=0;i<9;i++)G.render();
    const gl=G.r.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
    const n=Math.round(.13*h/(2*(d-.18)*Math.tan(25*Math.PI/180))),a=new Uint8Array(2*n*4*5);
    gl.readPixels((w>>1)-n,(h>>1)-2,2*n,5,gl.RGBA,gl.UNSIGNED_BYTE,a);
    let white=0,red=0,blue=0;const v=[];
    for(let i=0;i<a.length;i+=4){
     const r=a[i],g=a[i+1],b=a[i+2];red+=r;blue+=b;
     if(Math.min(r,g,b)>210&&g>239)white++;
     v.push(.25*r+.6*g+.15*b)
    }
    v.sort((a,b)=>a-b);
    return {samples:v.length,white:+(white/v.length).toFixed(2),tint:Math.round((red-blue)/v.length),
      light:Math.round(v[v.length*.9|0]),dark:Math.round(v[v.length*.1|0])}
   },[x,y,z,d]);
   if(process.env.PIC)await r.shot('lamp-'+spot);
   console.log(spot,s);
   if(!process.env.BASE){
    assert.ok(s.white<.24&&s.light>108&&s.light-s.dark>14,spot);
    assert.ok((spot==='ice'?-1:1)*s.tint>24,spot)
   }
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
