// GPU=1 node test/clay.js. A timed swing, a backward dodge and a spell on the actual maps.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
 const engine=process.env.ENGINE||'chromium',r=await start({engine}),{ev,run,p}=r,errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const tap=s=>p.locator(s).tap({timeout:4000});
 const draw=()=>ev(()=>{G.frame(1/60);return G.r.getContext().getError()});
 const at={x:-6,y:0,z:78.6,a:-Math.PI/2,h:94,b:3,r:0};
 const road=async(id='xun',a=at)=>{await r.go(id,{tut:99,boss:{mu:1},bells:{quay:1},folk:{},at:a});await run(.5,60)};
 const hit=()=>ev(()=>broken.length);
 const face=async yaw=>{await ev(a=>{G.setLock(null);G.P.reset(-6,0,78.6,a);G.snapCam()},yaw);await run(.1,60)};
 const reset=async()=>{await ev(()=>{G.run.rest(G.bells.find(b=>b.id==='quay'));broken.length=0});await face(-Math.PI/2)};
 const same=()=>ev(()=>{
   const g=pot.geometry,{position,aN}=g.attributes;
   return [pot.visible,g.drawRange.count,position.array.every((x,i)=>x===home[i]),aN.array.every((x,i)=>x===norm[i])]
 });
 const snap=async name=>{if(process.env.PIC)await r.shot('clay-'+name)};
 try{
   await road();
   const initial=await ev(()=>{
     window.findPots=()=>G.scene.children.find(m=>m.userData.layered?.pots);
     window.pot=findPots();window.broken=[];
     const g=pot.geometry,f=G.sfx.clay;
     window.home=g.attributes.position.array.slice();window.norm=g.attributes.aN.array.slice();
     window.jars=pot.userData.layered.pots;
     G.sfx.clay=j=>{broken.push(j.first);return f(j)};
     return {count:jars.length,visible:g.drawRange.count,one:jars[0].last,fragments:jars.map(j=>j.ends.length)}
   });
   const visible=initial.visible;
   assert.ok(initial.count>=21&&initial.fragments.every(n=>n===12));assert.equal(visible,3*initial.one);
   assert.deepEqual(await same(),[true,visible,true,true]);
   await face(Math.PI/2);await tap('#kA');await run(.9,30);assert.equal(await hit(),0);
   await face(-Math.PI/2);await snap('before');
   await tap('#kA');await run(.10,60);
   assert.equal(await hit(),0);assert.ok(await ev(()=>G.P.state==='atk'&&G.P.t<G.P.wt));
   await run(.26,60);assert.equal(await hit(),3);assert.equal(await draw(),0);await snap('air');
   assert.deepEqual(await same(),[true,visible*2,false,false]);
   assert.ok(await ev(()=>{
    const g=pot.geometry,at=g.attributes.position.array,ix=g.index.array;
    return at.every(Number.isFinite)&&ix.subarray(0,g.drawRange.count).every(i=>i*3<at.length&&at[i*3+1]>=-.0001)
   }));
   await run(.61);await snap('floor');await run(1.4,30);
   assert.ok(await ev(()=>!pot.visible&&!pot.geometry.drawRange.count));
   await face(-Math.PI/2);await tap('#kA');await run(.8,30);assert.equal(await hit(),3);
   assert.deepEqual(await ev(()=>[G.run.R.souls,G.run.R.kills,G.P.lock?.id||null]),[0,0,null]);
   await reset();assert.deepEqual(await same(),[true,visible,true,true]);assert.equal(await draw(),0);
   // A protected target must be ignored, including when a fast step crosses it.
   await ev(()=>{window.wasCovered=G.covered;G.covered=(a,b)=>b.ends?true:wasCovered(a,b)});
   await tap('#kA');await run(.8,30);assert.equal(await hit(),0);
   await ev(()=>G.covered=wasCovered);await face(Math.PI/2);await tap('#kD');await run(.38,90);
   const n=await hit();assert.ok(n>=1&&n<=3);
   await ev(()=>G.run.respawn());await face(-Math.PI/2);
   assert.deepEqual(await same(),[true,visible,true,true]);
   await ev(()=>{broken.length=0;G.P.shock({r:4,d:4,p:7})});await run(.35,30);assert.equal(await hit(),3);
   await road('zhu',{...at,x:-4});await ev(()=>broken.length=0);await tap('#kA');await run(.55,60);
   assert.ok(await hit()>0);assert.ok(await ev(()=>G.shots.some(s=>s.by===G.P&&s.x< -8)));
   await ev(()=>G.startRush('xun','mu'));await run(.5);
   assert.ok(await ev(()=>!pot.visible));assert.equal(await draw(),0);
   await r.go('xun',{intro:1,tut:99,at:{...at,x:-2,y:3,z:223.35}});await run(.3);
   const count=await ev(()=>{broken.length=0;return pot.geometry.drawRange.count});
   assert.ok(count>=visible);await tap('#kA');await run(.6);assert.ok(await hit()>0);
   assert.equal(await draw(),0);assert.deepEqual(errors,[]);
   console.log(engine,initial.count,'jars, 12 pieces each, swing, dodge, shock, spell, reset, practice and tomb')
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
