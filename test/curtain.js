// GPU=1 node test/curtain.js. From the market to the bellows, lock on under the hanging banners.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {ev,go,b}=await start();
 try{
  await ev(()=>{Math.random=RNG(39);G.sv.q=2;G.sv.aa=1;G.applyQ()});
  await go('xun',{city:'que',tut:99,bell:'quay',bells:{quay:1,market:1,gd:1},gate:true,boss:{mu:1}});
  const q=await ev(()=>{
   const p=G.P,r=G.r,c=G.cam,rt=G.rt,T=THREE;
   if(!G.taa.on||!rt.main.depthTexture)return {skip:true};
   p.reset(-1.3,2,44,-Math.PI/2);p.inv=999;G.snapCam();Math.random=RNG(131);
   const input=G.readInput,draw=G.render,path=[[-11,43],[-17.3,42],[-26,33]];
   let k=-15,i=0;
   G.readInput=()=>{
    p.faceT=null;p.mx=p.mz=0;if(k<0)return;
    while(i<path.length){
     const [x,z]=path[i],d=Math.hypot(x-p.x,z-p.z);
     if(d<.5){i++;continue}
     p.mx=(x-p.x)/d;p.mz=(z-p.z)/d;break
    }
   };
   const scene=new T.Scene(),w=rt.main.width,h=rt.main.height,pixels=new Uint8Array(w*h*4),out=new T.WebGLRenderTarget(w,h);
   // Redraw the same posed upper body in isolation and compare it to the game's resolved depth.
   const mat=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:p.mesh.material.vertexShader,defines:{...p.mesh.material.defines},
    uniforms:{...p.own,uT:G.U.uT,dep:{value:rt.main.depthTexture},nf:{value:new T.Vector2()},feet:{value:2}},
    fragmentShader:`uniform highp sampler2D dep;uniform vec2 nf;uniform float feet;varying vec3 vW;
    void main(){
     float d=texelFetch(dep,ivec2(gl_FragCoord.xy),0).r,z=nf.x*nf.y/(nf.y-(nf.y-nf.x)*d),y=vW.y-feet;
     gl_FragColor=vec4(float(y>.86&&y<2.1),float(1./gl_FragCoord.w-z>.55),float(y>1.4&&y<2.1),1.);
    }`});
   const m=new T.Mesh(p.mesh.geometry,mat);m.frustumCulled=false;scene.add(m);
   let worst=0,head=0,locked=0,sampled=0;
   try{
    G.render=()=>{if(k>=0)draw()};
    for(;k<91;k++){
     if(k===60)G.toggleLock();
     G.frame(1/30);
     if(k<50)continue;
     if(p.lock)locked++;
     const pr=c.projectionMatrix.elements,x=pr[8],y=pr[9],j=G.taa.u.jit.value;
     const shade=r.shadowMap.autoUpdate,color=r.getClearColor(new T.Color()),alpha=r.getClearAlpha();
     try{
      mat.uniforms.nf.value.set(c.near,c.far);mat.uniforms.feet.value=p.ly;m.geometry=p.mesh.geometry;
      r.shadowMap.autoUpdate=false;r.setClearColor(0,0);pr[8]-=2*j.x/w;pr[9]-=2*j.y/h;
      r.setRenderTarget(out);r.render(scene,c);r.readRenderTargetPixels(out,0,0,w,h,pixels)
     }finally{r.setRenderTarget(null);pr[8]=x;pr[9]=y;r.setClearColor(color,alpha);r.shadowMap.autoUpdate=shade}
     let n=0,oc=0,top=0,oh=0;
     for(let i=0;i<pixels.length;i+=4)if(pixels[i]){n++;if(pixels[i+1])oc++;if(pixels[i+2]){top++;if(pixels[i+1])oh++}}
     if(n>200&&top>50){worst=Math.max(worst,oc/n);head=Math.max(head,oh/top);sampled++}
    }
   }finally{G.render=draw;G.readInput=input;mat.dispose();out.dispose()}
   return {sampled,locked,worst,head,x:p.x,gl:r.getContext().getError()}
  });
  console.log(q);if(q.skip)return;
  assert.equal(q.gl,0);assert.equal(q.sampled,41);assert.ok(q.locked>=27&&q.x< -15);
  assert.ok(q.worst<.18&&q.head<.2,'hanging cloth obscures the runner')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exit(1)});
