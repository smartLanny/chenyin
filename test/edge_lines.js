// GPU=1 node test/edge_lines.js. Check the actual display shader on a moving fleck and a continuous line.
const {start}=require('./n'),assert=require('node:assert/strict');

function patches(){
 const T=THREE,r=G.r,raw=r.render,auto=r.shadowMap.autoUpdate,prev=r.getRenderTarget(),n=11;
 let out;
 r.render=function(scene,c){
  const m=scene.children[0]?.material;
  if(!r.getRenderTarget()&&m?.uniforms?.sh)out=m;
  return raw.call(this,scene,c)
 };
 try{G.render()}finally{r.render=raw}
 const pixels=new Uint8Array(4*n*n),tex=new T.DataTexture(pixels,n,n);
 tex.minFilter=tex.magFilter=T.LinearFilter;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const m=new T.ShaderMaterial({vertexShader:out.vertexShader,fragmentShader:out.fragmentShader,depthTest:false,depthWrite:false,
  uniforms:{...out.uniforms,i:{value:tex},ip:{value:new T.Vector2(1/n,1/n)},uT:{value:0},stride:{value:1},sh:{value:.72},fade:{value:0},hurt:{value:0}}});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),m),rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false}),read=new Uint8Array(4);
 scene.add(q);q.frustumCulled=false;
 // Hold green and the grain seed fixed. The warm pair has a bright neighbour
 // but never reaches the opposite side. The blue and grey shapes are controls.
 function sample(shape,alpha,hot=false,sharp=.72,speed=1){
  const low=hot?193:32,green=hot?250:110;
  m.uniforms.stride.value=speed;m.uniforms.sh.value=sharp;
  return [[hot?255:174,green,hot?176:28],[green,green,green],[low,green,255]].map(rgb=>{
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const on=shape==='row'?y===5:shape==='column'?x===5:y===5&&(x===5||x===4);
    pixels.set(on?[...rgb,alpha]:[low,low,low,alpha],4*(n*y+x))
   }
   tex.needsUpdate=true;r.render(scene,cam);r.readRenderTargetPixels(rt,5,5,1,1,read);return read[1]
  })
 }
 try{
  r.shadowMap.autoUpdate=false;r.setRenderTarget(rt);
  return {pair:sample('pair',170),row:sample('row',170),column:sample('column',170),
    static:sample('pair',0),fresh:sample('pair',255),bright:sample('pair',170,true),
    stopped:sample('pair',170,false,.72,0),plain:sample('pair',170,false,0),error:r.getContext().getError()}
 }finally{r.shadowMap.autoUpdate=auto;r.setRenderTarget(prev);rt.dispose();m.dispose();tex.dispose();q.geometry.dispose()}
}
(async()=>{
 const r=await start();
 try{
  const {pair,error,...controls}=await r.ev(patches);
  console.log({pair,...controls});assert.equal(error,0);
  const [warm,grey,blue]=pair;
  assert.ok(grey-warm>=5&&grey-warm<=35);assert.ok(Math.abs(grey-blue)<=1);
  for(const [label,s] of Object.entries(controls))assert.ok(Math.max(...s)-Math.min(...s)<=1,label)
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
