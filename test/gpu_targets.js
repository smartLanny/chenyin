// GPU=1 node test/gpu_targets.js. Optional arguments select one or more fallback cases.
const {listen}=require('./serve'),{launch}=require('./browser'),assert=require('node:assert/strict');
function emulate(mode){
 const p=WebGL2RenderingContext.prototype,ext=p.getExtension,count=p.getInternalformatParameter,check=p.checkFramebufferStatus,read=p.readPixels;
 window.reject=0;
 if(mode==='ldr')p.getExtension=function(k){return /^EXT_color_buffer_(half_)?float$/.test(k)?null:ext.call(this,k)};
 if(mode==='two'||mode==='single')p.getInternalformatParameter=function(t,f,n){
   const samples=count.apply(this,arguments);
   if(f===this.RGBA16F&&n===this.SAMPLES)return samples.filter(v=>mode==='two'&&v===2);
   return samples};
 p.checkFramebufferStatus=function(t){
   const ok=check.call(this,t);
   if(ok!==this.FRAMEBUFFER_COMPLETE||!this.getParameter(this.FRAMEBUFFER_BINDING))return ok;
   const size=k=>this.getFramebufferAttachmentParameter(t,this.COLOR_ATTACHMENT0,k);
   const half=size(this.FRAMEBUFFER_ATTACHMENT_RED_SIZE)===16,blue=size(this.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE);
   const depth=this.getFramebufferAttachmentParameter(t,this.DEPTH_ATTACHMENT,this.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE);
   if(mode==='badMain'&&half&&depth!==this.NONE||mode==='badHdr'&&half||mode==='badMs'&&half&&this.getParameter(this.SAMPLES)>2||mode==='badVelocity'&&half&&!blue||mode==='badInk'&&blue===10){
     reject++;return this.FRAMEBUFFER_UNSUPPORTED}
   return ok};
 if(mode==='badDepth')p.readPixels=function(x,y,w,h,f,k,b){
   const v=read.apply(this,arguments);
   if(!reject&&x===1&&y===1&&w===1&&h===1&&b?.length===4){b[0]=0;reject++}
   return v}
}
function test(){
 G.manual=true;const r=G.r,gl=r.getContext(),t=G.rt,aa=G.taa;
 const modes=[],snap=()=>{
   const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,a=new Uint8Array(w*h*4);
   G.frame(1/60);G.frame(1/60);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);
   let lo=255,hi=0;for(let i=0;i<a.length;i+=4){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i])}
   modes.push([aa.on,lo,hi,gl.getError(),G.W,G.H,w,h])
 };
 for(const x of [1,0,1]){G.sv.aa=x;G.applyQ();snap()}
 return {reject,ready:!!G.ready,dead:!!G.dead,lost:gl.isContextLost(),ok:aa.ok,hdr:G.hdr,probe:aa.probe,samples:t.main.samples,ink:t.ink.texture.internalFormat,vel:t.vel&&(t.vel.texture.format===THREE.RGFormat?'rg':'rgba'),modes}
}
(async()=>{
 const srv=process.env.PORT?{url:'http://localhost:'+process.env.PORT+'/chenyin/',close(){}}:await listen(),b=await launch(),args=process.argv.slice(2);
 try{
 for(const mode of args.length?args:['default','two','single','badMs','badHdr','badMain','badVelocity','badInk','badDepth','ldr']){
   const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),p=await c.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,200))});
   await p.addInitScript(emulate,mode);
   await p.goto(srv.url+'?cold');
   await p.waitForFunction(()=>G.ready||G.dead,null,{timeout:75000});
   const a=await p.evaluate(test);
   console.log(mode,JSON.stringify(a),errors);
   assert.deepEqual(errors,[]);assert.ok(a.ready&&!a.dead&&!a.lost);
   for(const [on,lo,hi,err]of a.modes){assert.equal(err,0);assert.ok(hi-lo>60)}
   assert.deepEqual(a.modes.map(q=>q[0]),[a.ok,false,a.ok]);
   if(mode.startsWith('bad'))assert.ok(a.reject>0);
   if(mode==='single')assert.equal(a.samples,0);
   if(mode==='two'||mode==='badMs')assert.ok(a.samples<=2);
   if(mode==='badHdr'||mode==='badMain'||mode==='ldr')assert.ok(!a.hdr&&!a.ok);
   if(mode==='badDepth')assert.ok(!a.ok);
   if(mode==='default'&&a.ok)assert.ok(a.hdr&&Math.abs(a.probe-64)<4);
   if(mode==='badVelocity')assert.equal(a.vel,'rgba');
   if(mode==='badInk')assert.equal(a.ink,null);
   await c.close()
 }}finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
