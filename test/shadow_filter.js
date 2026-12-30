// GPU=1 node test/shadow_filter.js chromium firefox webkit. Measure the depth filter, including where a browser warns that LINEAR may sample as NEAREST.
const pw=require('playwright-core'),{launch}=require('./browser'),{listen}=require('./serve'),assert=require('node:assert/strict');
function sample(){
 G.manual=true;
 const r=G.r,g=r.getContext(),T=THREE;
 // The left half of a 2x2 target is at depth .25, the right half at 1. Compare at three positions across the boundary.
 const probe=()=>{
  const d=new T.DepthTexture(2,2,T.UnsignedIntType);d.compareFunction=T.LessEqualCompare;d.minFilter=d.magFilter=T.LinearFilter;
  const a=new T.WebGLRenderTarget(2,2,{depthTexture:d}),b=new T.WebGLRenderTarget(3,1,{depthBuffer:false});
  const sc=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1),m=new T.Mesh(new T.PlaneGeometry(1,2),new T.MeshBasicMaterial());m.position.set(-.5,0,-.25);sc.add(m);
  r.setRenderTarget(a);r.render(sc,c);m.material.dispose();m.material=new T.ShaderMaterial({uniforms:{d:{value:d}},vertexShader:'void main(){gl_Position=vec4(position.x*2.,position.y,0.,1.);}',fragmentShader:'uniform highp sampler2DShadow d;void main(){float u=gl_FragCoord.x*.125+.3125;gl_FragColor=vec4(textureLod(d,vec3(u,.5,.5),0.));}'});
  r.setRenderTarget(b);r.render(sc,c);const p=new Uint8Array(12);r.readRenderTargetPixels(b,0,0,3,1,p);r.setRenderTarget(null);
  for(const o of [a,b,m.material,m.geometry])o.dispose();
  return [p[0],p[4],p[8]]
 };
 const pcf=probe(),modes=[];
 for(const on of [1,0,1]){
   G.sv.aa=on;G.applyQ();G.render();
   const orig=g.blitFramebuffer,resolve=[];
   g.blitFramebuffer=function(...a){resolve.push(a[8]);return orig.apply(this,a)};
   try{G.render()}finally{g.blitFramebuffer=orig}
   modes.push({on:G.taa.on,depth:!!G.sun.shadow.map.depthTexture,resolve,error:g.getError()})
 }
 return {pcf,modes,taa:G.taa.ok,hdr:G.hdr,probe:G.taa.probe}
}
(async()=>{
 const srv=await listen(),ids=process.argv.slice(2);
 try{for(const id of ids.length?ids:['chromium']){
   const b=id==='chromium'?await launch():await pw[id].launch();
   try{
     const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
     p.on('pageerror',e=>errors.push(e.message));
     p.on('console',e=>{if(e.type()==='error')errors.push(e.text());if(e.type()==='warning'&&e.text().includes('Depth texture comparison'))console.log(id,e.text())});
     await p.goto(srv.url+'?cold');
     await p.waitForFunction(()=>G.ready||G.dead,null,{timeout:75000});
     const q=await p.evaluate(sample);console.log(id,JSON.stringify(q));
     assert.deepEqual(errors,[]);assert.deepEqual(q.modes.map(m=>m.on),[q.taa,false,q.taa]);
     for(const m of q.modes){
       assert.equal(m.error,0);assert.equal(m.depth,m.on);
       assert.ok(m.resolve.length<=1);
       if(m.resolve.length)assert.equal(m.resolve[0],0x4000|(m.on?0x0100:0))
     }
     assert.ok(q.pcf.every((x,i)=>Math.abs(x-[64,128,191][i])<=2),'Depth comparison did not interpolate between neighbouring samples')
   }finally{await b.close()}
 }}finally{srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
