// A visible skin, a real blink, and a fully dissolved skin in the motion buffer.
// GPU=1 node test/velocity_cut.js
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {ev,go,b}=await start();
 try{
  await ev(()=>{Math.random=RNG(673);G.sv.aa=1;G.sv.q=2;G.applyQ()});
  await go('zhu',{tut:99,bell:'quay',bells:{quay:1},gate:true,boss:{mu:1}});
  const q=await ev(()=>{
   const p=G.P,r=G.r,rt=G.rt,T=THREE,old=r.render,read=G.readInput;
   if(!rt.vel||!G.taa.on)return {skip:true};
   for(const a of G.actors.slice())if(a.mon)a.remove();
   p.reset(0,2,46,Math.PI);p.inv=999;G.snapCam();
   const {width:w,height:h}=rt.vel,v=new Uint8Array(w*h*4),target=new T.WebGLRenderTarget(w,h,{depthBuffer:false});
   const mat=new T.ShaderMaterial({uniforms:{img:{value:rt.vel.texture}},depthTest:false,depthWrite:false,
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'uniform highp sampler2D img;void main(){gl_FragColor=vec4(float(texelFetch(img,ivec2(gl_FragCoord.xy),0).x<4.));}'});
   const scene=new T.Scene(),m=new T.Mesh(new T.PlaneGeometry(2,2),mat);m.frustumCulled=false;scene.add(m);
   let seen=false;
   // Isolate the actual player proxy. The cloak and other characters can still move.
   r.render=function(s,c){
    if(r.getRenderTarget()!==rt.vel)return old.call(this,s,c);
    const rest=s.children.filter(a=>a.visible&&a.material.uniforms.uB?.value!==p.own.uB.value);
    for(const a of rest)a.visible=false;
    try{seen=s.children.some(a=>a.visible);return old.call(this,s,c)}finally{for(const a of rest)a.visible=true}
   };
   function count(){
    if(!seen||!G.taa.u.hV.value)throw Error('no player motion pass');
    seen=false;r.setRenderTarget(target);old.call(r,scene,G.cam);r.readRenderTargetPixels(target,0,0,w,h,v);r.setRenderTarget(null);
    let n=0;for(let i=0;i<v.length;i+=4)if(v[i])n++;return n
   }
   try{
    G.readInput=()=>{p.mx=1;p.mz=0};
    for(let i=0;i<4;i++)G.frame(1/60);
    if(!p.dodge())throw Error('no dodge');
    for(let i=0;i<15&&p.own.uDis.value<.68;i++)G.frame(1/60);
    const amount=p.own.uDis.value,blink=count(),step=a=>{p.own.uDis.value=a;G.render();return count()};
    const visible=step(0),gone=step(1),back=step(0);
    return {amount,blink,visible,gone,back,gl:r.getContext().getError()}
   }finally{r.render=old;G.readInput=read;mat.dispose();m.geometry.dispose();target.dispose()}
  });
  console.log(q);if(q.skip)return;
  assert.equal(q.gl,0);assert.ok(q.amount>=.68&&q.visible>200&&q.back>200);
  assert.equal(q.gone,0);assert.ok(q.blink>0&&q.blink<.8*q.visible)
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
