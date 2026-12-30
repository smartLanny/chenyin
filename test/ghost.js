// GPU=1 node test/ghost.js. WIDE=1 NOAA=1 SWEEP=1 PIC=1 for landscape, plain shadows, camera turns or PNGs.
const {start}=require('./n'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const views={
  que:[['quay',-3,1,93],['market',0,2,45],['dye',31,3,58],['arch',-10,-6,62],['tomb',0,10,157],['mu',0,12,12.4]],
  xuan:[['ferry',0,0,43],['well',0,11,17,0],['den',0,4,3.2],['plank',23,16,7,-2],['ding',0,33,-43]]
};
function sample([jitter,pic,mode,fade,bossFade]){
 const r=G.r,gl=r.getContext(),t=G.taa,water=G.waterTick,draw=r.renderBufferDirect,fit=G.fitSkins;
 const p=G.P,b=G.run.boss,c=G.cam,U=G.U,w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
 const png={},old=U.uCut.value,prev=p.own.uDis.value,b0=b?.own.uDis.value,yes={},no={};
 let wall,actor,which,fast;
 const target=new THREE.Vector3(p.x,p.ly+1,p.z);
 if(mode==='actor'){
   const q=target.clone().lerp(c.position,.38);
   actor=new G.Actor('husk',{x:q.x,y:q.y-1,z:q.z,yaw:0,seed:3});actor.pose(1/60)
 }
 if(mode==='door'||mode==='screen'){
   const k=new G.Kit();k.single=new G.Buf();k.vox=false;
   k.box(0,-1.7,0,mode==='door'?2.7:.1,3.4,.16,0x735a46,4);
   wall=new THREE.Mesh(k.single.geo(),G.wMat);wall.position.copy(target).lerp(c.position,.5);
   wall.rotation.y=Math.atan2(c.position.x-p.x,c.position.z-p.z);G.scene.add(wall);
   U.uCut.value=0;
 }
 // The same scene and uniforms, with another identity to force the otherwise empty colour draw.
 const reference=Object.create(G.scene);
 r.renderBufferDirect=function(cam,sc,g,m,o,k){
   const a=r.info.render.triangles;
   const part=cam===c&&sc===G.scene&&(o===p.ghost?'ghost':o===p.mesh?'body':o===b?.mesh?'boss':null);
   if(!fast&&part&&(part==='ghost'||m.uniforms.uDis.value>=.92))sc=reference;
   draw.call(this,cam,sc,g,m,o,k);
   const n=r.info.render.triangles-a;
   if(part)which[part]=n;
   if(cam===G.sun.shadow.camera)which.sun+=n;
   if(G.rt.vel&&r.getRenderTarget()===G.rt.vel)which.motion+=n;
 };
 function frame(q,on,tag){
   which=q;fast=on;t.n=0;t.f=jitter;
   if(t.on)G.render();
   q.sun=q.motion=0;G.render();
   q.tris=r.info.render.triangles;q.calls=r.info.render.calls;
   const pixels=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
   if(tag&&pic)png[tag]=gl.canvas.toDataURL();return pixels;
 }
 try{
   p.own.uDis.value=fade;if(bossFade)b.own.uDis.value=bossFade;
   water();G.waterTick=()=>{};
   // Keep the exact fit, including the mesh detail chosen for this frame.
   fit.call(G.scene);G.fitSkins=()=>{};
   const a=frame(yes,true,'after'),z=frame(no,false,'before');
   if(!p.ghost.visible||!no.ghost||!no.body)throw Error('outline or skin absent from reference');
   const delta=(a,b,i)=>Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
   const missed=new Set();let peak=0;
   for(let i=0;i<a.length;i+=4){const d=delta(a,z,i);if(d>1&&missed.size<4096)missed.add(i);peak=Math.max(peak,d)}
   const n=missed.size;
   // A driver can resolve an MSAA edge differently on a repeat. Require a real match.
   for(let i=0;i<5&&missed.size&&n<4096;i++){
     const again=frame({},!!(i&1)),ref=i&1?z:a;
     for(const j of missed)if(delta(ref,again,j)<=1)missed.delete(j)
   }
   return {yes,no,n,peak,diff:missed.size,png,err:gl.getError(),aa:t.on}
 }finally{
   G.fitSkins=fit;G.waterTick=water;r.renderBufferDirect=draw;U.uCut.value=old;
   p.own.uDis.value=prev;if(b)b.own.uDis.value=b0;
   if(wall){G.scene.remove(wall);wall.geometry.dispose()}
   if(actor)actor.remove()
 }
}
(async()=>{
 const r=await start(process.env.WIDE?{w:844,h:390}:{});let frames=0,empty=0,save=0,bad=0;
 async function check(name,fade=.68,mode,bossFade=0,pic=!!process.env.PIC){
   const {yes,no,n,peak,diff,png,err,aa}=await r.ev(sample,[frames%8,pic,mode,fade,bossFade]);frames++;
   const omit=+(fade>.10001)+ +(fade>=.92)+ +(bossFade>=.92);
   const less=(fade>.10001?no.ghost:0)+(fade>=.92?no.body:0)+(bossFade>=.92?no.boss:0);
   empty+=omit;save+=no.tris-yes.tris;
   console.log(name,fade,'saved',no.tris-yes.tris,'diff',diff,'noise',n,'peak',peak);
   for(const [k,p]of Object.entries(png))fs.writeFileSync(path.join(__dirname,'../tmp/ghost-'+name+'-'+k+'.png'),Buffer.from(p.split(',')[1],'base64'));
   if(diff||err||yes.sun!==no.sun||yes.motion!==no.motion||aa&&!yes.motion||no.tris-yes.tris!==less||no.calls-yes.calls!==omit){console.log('unexpected',name,yes,no,err);bad++}
 }
 try{
   for(const [city,spots]of Object.entries(views)){
     await r.ev(async ([city,plain])=>{
       if(plain){G.sv.aa=0;G.applyQ()}
       const R=G.newRoad('zhu');Object.assign(R,{city,bell:city==='xuan'?'gd':'quay',intro:2,tut:99,gate:true,bells:{gd:1,quay:1,hub:1},doors:{lang:1}});
       await G.ui.start('zhu')
     },[city,!!process.env.NOAA]);
     await r.run(1);
     for(const [name,x,y,z,a=Math.PI]of spots){
       await r.ev(([name,x,y,z,a])=>{
         const p=G.P;p.reset(x,G.ground(x,z,y,2,2)??y,z,a);p.inv=100;G.snapCam();
         if(name==='mu'){const M=G.run;if(!M.bs.mu)M.mkBoss('mu');M.startBoss('mu');G.setLock(M.boss)}
       },[name,x,y,z,a]);
       await r.run(.5,60);await check(name);
       if(name==='market'){
         for(const d of [0,.1,.100000001,.10002,.68,.91999,.92,1])await check('door-'+d,d,'door');
         for(const mode of ['screen','actor'])for(const d of [0,.68])await check(mode+'-'+d,d,mode);
         await r.ev(()=>G.P.dress(G.lookOf({...G.run.R.eq,head:'helm',body:'brig'})));await r.run(.1,60);await check('armour');
         await r.ev(()=>G.P.dress(G.lookOf(G.run.R.eq)));await r.run(.1,60);
         const steps=await r.ev(()=>{
           const p=G.P;p.load=0;p.mx=1;p.mz=0;
           if(!p.dodge()||p.ev!=='step')throw Error('light step did not start');
           return Math.ceil(60*G.EVADE[p.ev].T)+2
         });
         let hidden=0;
         for(let i=0;i<steps;i++){
           await r.run(1/60,60);
           const f=await r.ev(()=>G.P.own.uDis.value);if(f>.1)hidden++;
           await check('evade-'+i,f,null,0,false)
         }
         assert.ok(hidden>0&&hidden<steps);assert.equal(await r.ev(()=>G.P.state),'free')
       }
       if(name==='mu')await check('fading-mu',.68,null,.95);
       if(process.env.SWEEP&&['market','mu','plank'].includes(name))for(let i=0;i<24;i++){
         await r.ev(i=>{if(!G.P.lock)G.look(42,21*Math.cos(i*Math.PI/6))},i);await r.run(1/30);
         await check(name+'-'+i,i%4?.56:.1,null,0,false)
       }
     }
   }
   console.log({frames,empty,save,bad});assert.ok(empty>0);assert.equal(bad,0)
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
