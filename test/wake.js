// GPU=1 node test/wake.js. PIC=1 writes small-screen PNGs, NOAA=1 WIDE=1 toggles AA and orientation.
// BENCH=1 DPR=1.5 measures a run, a fixed scene and the canal alone in a same-size RGBA8 target.
// Each sample waits on a single readback. For comparisons run under the same GPU load.
const {start}=require('./n'),assert=require('node:assert/strict'),fs=require('node:fs');
function pace(n){
 const p=G.P,r=p.rig,render=G.render,read=G.readInput,gl=G.r.getContext(),update=G.waterTick;
 const pix=new Uint8Array(4),sync=()=>gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix);
 const target=new THREE.WebGLRenderTarget(G.rt.main.width,G.rt.main.height);
 const median=a=>+a.slice().sort((a,b)=>a-b)[a.length>>1].toFixed(3);
 const a=Math.PI*.92,dt=1/60;let k=0;
 G.readInput=()=>{p.mx=Math.sin(a)*k;p.mz=Math.cos(a)*k;p.faceT=a};
 const prep=()=>{
   G.taa.n=G.taa.f=0;k=0;p.reset(14.1,-6.5,73,a);G.snapCam();G.render=()=>{};
   for(let i=0;i<48;i++)G.frame(dt);
   r.ph=.17;r.breath=0;G.render=render;k=1;
 };
 const fixed=(scene,count)=>{
   const times=[];
   if(!scene){G.r.setRenderTarget(target);G.r.clear();G.r.autoClear=false;G.waterTick()}
   const draw=scene?()=>G.render():()=>G.r.render(G.canal,G.cam);
   for(let i=0;i<6;i++)draw();sync();
   let calls,tris;
   for(let b=0;b<n;b++){
     G.r.info.reset();if(!scene)G.r.clear();const t=performance.now();for(let i=0;i<count;i++)draw();sync();times.push((performance.now()-t)/count);
     calls=G.r.info.render.calls/(scene?1:count);tris=G.r.info.render.triangles/(scene?1:count)
   }
   G.r.setRenderTarget(null);G.r.autoClear=true;return{ms:median(times),calls,tris,times:times.map(x=>+x.toFixed(2))}
 };
 try{
   const batch=[],issue=[];let calls=0,tris=0;
   for(let b=-1;b<n;b++){
     prep();G.render();sync();const t=performance.now();
     for(let i=0;i<72;i++){
       const u=performance.now();G.frame(dt);
       if(b>=0){issue.push(performance.now()-u);calls+=G.r.info.render.calls;tris+=G.r.info.render.triangles}
     }
     sync();if(b>=0)batch.push((performance.now()-t)/72)
   }
   const walk={ms:median(batch),issue:median(issue),calls:Math.round(calls/(n*72)),tris:Math.round(tris/(n*72)),times:batch.map(x=>+x.toFixed(2))};
   const water=G.canal.children[0].material.uniforms;
   const count=water.uCount?.value??-1,scene=fixed(true,36),active=fixed(false,80);
   if(water.uCount)water.uCount.value=0;
   // Freeze the uniforms for the empty-water control.
   G.waterTick=()=>{};
   const control=fixed(false,80);
   if(gl.isContextLost()||G.paused||G.P.dead||!tris||gl.getError())throw Error('bad sample');
   const d=gl.getExtension('WEBGL_debug_renderer_info');
   return{gpu:d&&gl.getParameter(d.UNMASKED_RENDERER_WEBGL),width:gl.drawingBufferWidth,height:gl.drawingBufferHeight,aa:G.taa.on,count,walk,scene,active,control,rand:Math.random()}
 }finally{G.render=render;G.readInput=read;G.waterTick=update;G.r.autoClear=true;G.r.setRenderTarget(null);target.dispose()}
}
function check([fps,mode,snap]){
 const p=G.P,r=p.rig,old=G.render,read=G.readInput,dt=1/fps;
 const bank=mode==='bank',a=bank?Math.PI/2-.15:Math.PI*.92;
 const [x,y,z]=bank?[-14,-6,63]:[14.1,-6.5,73];
 const u=G.canal.children[0].material.uniforms,eyes=G.cam.position,ankle=V3();
 const emit=G.emit,events=[],points=new Map(),shots={};
 let k=0,seen=0,steps=0,step=r.step;
 G.render=()=>{};G.readInput=()=>{p.mx=Math.sin(a)*k;p.mz=Math.cos(a)*k;p.faceT=a};
 r.step=function(){steps++;return step.apply(r,arguments)};
 try{
   p.reset(x,y,z,a);p.stam=999;p.inv=1000;G.snapCam();
   for(let i=0;i<fps*1.25;i++)G.frame(dt);
   r.ph=.17;r.breath=0;G.canalTick();
   if(u.uCount.value)throw Error('idle wake '+mode);
   const now=G.time;
   // A 30 Hz frame runs two solves. Compare each new spot with the foot of that solve.
   G.emit=(name,...args)=>{
     emit(name,...args);if(name!=='tick')return;
     G.canalTick();const t=G.time-now;
     seen=Math.max(seen,u.uCount.value);
     for(let j=0;j<u.uCount.value;j++){
       const w=u.uWake.value[j],key=[w.x,w.z].join('/');
       if(!points.has(key)){
         let distance=1e3,lift=1e3;
         for(const b of[11,14]){
           r.world(b,0,0,0,ankle);
           const d=Math.hypot(ankle.x-w.x,ankle.z-w.z);
           if(d<distance){distance=d;lift=ankle.y-r.d.ank*r.s-(w.y-.05)}
         }
         if(distance>1e-5||Math.abs(lift)>.066)throw Error('detached from sole '+[mode,t,distance,lift]);
         if(t>2.15)throw Error('still emitting '+mode);
         events.push([+t.toFixed(3),+w.x.toFixed(3),+w.z.toFixed(3),p.state])
       }
       if(points.get(key)>w.w)throw Error('contracted wave');points.set(key,w.w)
     }
   };
   for(let i=0;i<fps*3.2;i++){
     const t=i/fps;
     k=t<1.45&&mode!=='idle'?(mode==='walk'?.42:1):0;
     if(i===Math.floor(.52*fps)&&(mode==='step'||mode==='roll')){
       p.load=mode==='step'?0:1;if(!p.dodge()||p.ev!==mode)throw Error('dodge '+p.ev+' '+mode)
     }
     G.frame(dt);G.canalTick();
     if(snap&&i<fps*2.35)old();
     if(snap&&[0,45,58,71,95,112,140].includes(i))shots[i]=G.r.domElement.toDataURL();
     if(i===Math.floor(fps*.7)&&mode==='run'){
       const at=eyes.clone(),count=u.uCount.value;
       eyes.x+=40;G.canalTick();if(u.uCount.value)throw Error('distant wake');
       eyes.copy(at);G.canalTick();if(!count||u.uCount.value!==count)throw Error('lost nearby wake')
     }
   }
   if(u.uCount.value)throw Error('residue');
   return {fps,mode,events,seen,steps,shots}
 }finally{G.emit=emit;r.step=step;G.render=old;G.readInput=read}
}
function dry(){
 const p=G.P,M=G.run,read=G.readInput,render=G.render,u=G.canal.children[0].material.uniforms;
 let k=0,heading=0;
 G.readInput=()=>{p.mx=Math.sin(heading)*k;p.mz=Math.cos(heading)*k;p.faceT=heading};G.render=()=>{};
 const path=(x,y,z,a,s,n)=>{
   p.reset(x,y,z,a);G.snapCam();k=0;heading=a;
   for(let i=0;i<70;i++)G.frame(1/60);
   k=s;for(let i=0;i<n;i++){
     G.frame(1/60);G.canalTick();if(u.uCount.value)throw Error('dry wave '+[x,y,z,i])
   }
   if(Math.abs(y-p.y)>.02||Math.hypot(p.x-x,p.z-z)<1)throw Error('bad dry route '+[p.x,p.y,p.z]);
 };
 try{path(-4,0,70,Math.PI,1,61);path(-15.9,-6,64,Math.PI/2,.4,54);
   M.ebb=0;M.sunk=0;G.U.uFogY.value=-1.4;path(-9,-6,64,Math.PI/2,.66,68)
 }finally{G.render=render;G.readInput=read}
}
function fight(pic){
 const p=G.P,M=G.run,render=G.render,read=G.readInput,u=G.canal.children[0].material.uniforms,ankle=V3();
 const spots=new Set(),feet=new Map(),shots={};let hero=0,shade=0;G.render=()=>{};
 try{
   M.ebb=100;M.sunk=1;G.U.uFogY.value=-9.4;
   delete M.R.boss.shades;M.mkBoss('shades');p.reset(13.2,-6.5,70.3,Math.PI/2);p.inv=100;
   G.snapCam();M.startBoss('shades');
   let a=0;G.readInput=()=>{p.mx=.52*Math.sin(a);p.mz=.52*Math.cos(a);p.faceT=Math.PI/2};
   for(let i=0;i<440;i++){
     a=(i-254)/41;
     if(i===305){p.stam=999;p.begin(p.M.L[0],'L')}
     G.frame(1/60);G.canalTick();
     if(pic&&i>275)render();
     // The intro camera can bring an existing ripple into view after the foot has lifted.
     for(const a of G.actors)if(a.rig?.feet)for(const b of [11,14]){
       a.rig.world(b,0,0,0,ankle);feet.set([ankle.x,ankle.z].join('/'),{self:a===p,time:G.time})
     }
     for(let j=0;j<u.uCount.value;j++){
       const w=u.uWake.value[j],key=[w.x,w.z].join('/');if(spots.has(key))continue;
       const foot=feet.get(key);
       if(!foot||G.time-foot.time>.83)throw Error('unmatched combat wake');
       spots.add(key);if(foot.self)hero++;else shade++
     }
     if(pic&&[300,342].includes(i))shots[i]=G.r.domElement.toDataURL();
     if(i>=342&&hero&&shade&&u.uCount.value>0)break
   }
   return {hero,shade,total:spots.size,active:u.uCount.value,boss:M.B?.id,shots}
 }finally{G.render=render;G.readInput=read}
}

(async()=>{
 const r=await start(process.env.WIDE?{w:844,h:390}:{}),{ev}=r;
 try{
   await ev(([q,aa])=>{Math.random=RNG(219);G.sv.aa=aa;G.sv.q=q;G.applyQ()},[+(process.env.Q||1),+!process.env.NOAA]);
   await r.go('xun',{tut:99,gate:true,bells:{quay:1,hub:1},boss:{mu:1,shades:1},doors:{lang:1}});
   await r.run(.65,60);
   await ev(()=>{
     const p=G.P,M=G.run;
     for(const a of [...G.actors])if(a!==p)a.remove();
     M.foes=[];G.setLock(null,0);M.sunk=1;M.ebb=100;G.U.uFogY.value=-9.4;p.inv=1000;
   });
   assert.ok(await ev(aa=>G.taa.on===(G.taa.ok&&aa),!process.env.NOAA));
   if(process.env.BENCH){console.log(JSON.stringify(await ev(pace,+(process.env.N||5))));return}
   const times={},pic=!!process.env.PIC,prefix=(process.env.WIDE?'wide-':'')+(process.env.NOAA?'plain-':'');
   const save=(mode,shots)=>{for(const [i,s]of Object.entries(shots))fs.writeFileSync(__dirname+'/../tmp/wake-'+prefix+mode+'-'+i+'.png',Buffer.from(s.split(',')[1],'base64'))};
   for(const fps of [60,30,90])for(const mode of ['idle','run','walk','bank','step','roll']){
     const {events,seen,steps,shots}=await ev(check,[fps,mode,pic&&fps===60]);save(mode,shots);
     assert.ok(seen<=5&&events.length<13);
     if(mode==='idle')assert.equal(events.length,0);
     else assert.ok(events.length>=3);
     if(mode==='step'||mode==='roll')assert.ok(events.some(e=>e[3]==='evade'&&e[0]>.7));
     if(mode==='walk'||mode==='run'){
       if(times[mode])assert.ok(Math.abs(events.length-times[mode].length)<=1&&events.slice(0,5).every((e,j)=>Math.abs(e[0]-times[mode][j][0])<.06));
       else times[mode]=events
     }
     console.log(fps,mode,events.length,'peaks',seen,'audio cues',steps)
   }
   await ev(dry);console.log('bridge, dry stones and high tide OK');
   const {shots,...stats}=await ev(fight,pic);console.log('fight',stats);save('fight',shots);
   assert.ok(stats.hero>0&&stats.shade>0&&stats.total===stats.hero+stats.shade&&stats.active>0);
   for(const city of ['xuan','que']){
     await ev(async city=>{
       const R=G.newRoad('xun');Object.assign(R,{city,bell:city==='xuan'?'gd':'quay',intro:2,tut:99,gate:true,bells:{gd:1,quay:1,hub:1},boss:{mu:1,shades:1}});
       await G.ui.start('xun');G.canalTick()
     },city);
     await r.run(.3,60);
     assert.ok(await ev(city=>{
       G.render();const c=G.canal;
       return city===G.city&&!G.r.getContext().getError()&&(city==='xuan'?!c.visible&&!c.children.length:c.children.length>0&&!c.children[0].material.uniforms.uCount.value)
     },city));console.log(city,'reset OK')
   }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
