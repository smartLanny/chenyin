// Real encounter with no AI, timing, hit, gear or input overrides. The actor spawn alone is relocated.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({w:844,h:390}),{go,ev,p,run}=r,K=p.keyboard,fail=[];
 // Multi-touch injection uses Chromium. Repeat the same keyboard case on all engines.
 const cdp=!process.env.ENGINE||process.env.ENGINE==='chromium'?await p.context().newCDPSession(p):null;
 const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
 const at=async sel=>{const b=await p.locator(sel).boundingBox();return[b.x+b.width/2,b.y+b.height/2,2]};
 try{
  for(const device of cdp?['touch','key']:['key'])for(const fps of (process.env.FPS||'30,60,90,120').split(',').map(Number)){
   await ev(()=>{Math.random=RNG(7429);G.sv.auto=false});
   await go('xun',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.32,fps);
   await ev(()=>{G.keyIn.clear();G.clearActions();G.setLock(null);
    G.P.reset(5,G.ground(5,49.6,2,2,2),49.6,0);G.snapCam()});await run(.29,fps);
   const touch=device==='touch',N=[90,300,1],east=[147,300,1];
   if(touch)await p.touchscreen.tap(...(await at('#kL')).slice(0,2));else await K.press('KeyQ');
   await run(.18,fps);
   if(touch)await p.touchscreen.tap(...(await at('#kA')).slice(0,2));else await K.press('KeyJ');
   await run(.2,fps);
   const before=await ev(()=>{const q=G.P,a=q.lock;return {state:q.state,tag:q.tag,t:q.t,lock:a?.id,
    y:q.y,alert:G.inFight()||G.threat(),dir:PI*.5+G.camYaw,d:a?hyp(a.x-q.x,a.z-q.z):0}});
   if(touch){await T('touchStart',[N]);await T('touchMove',[east]);await T('touchStart',[east,await at('#kD')])}
   else{await K.down('KeyD');await K.press('Space',{delay:4})}
   await run(.05,fps);
   const still=await ev(()=>{const q=G.P;return [q.state,q.t,hyp(q.mx,q.mz),q.buf?.a??'-',hyp(q.buf?.mx??0,q.buf?.mz??0)]});
   if(touch)await T('touchEnd',[]);else await K.up('KeyD');
   await run(.22,fps);
   const after=await ev(dir=>{const q=G.P;return {state:q.state,ev:q.ev,err:Math.abs(angDiff(dir,q.da||0))*180/PI,t:q.t,hp:q.hp}},before.dir);
   if(process.env.PIC&&fps===30&&touch){
    await ev(()=>{G.render();G.render();return new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(()=>f(true))))});
    await r.shot((process.env.BASE?'old':'new')+'-844-field')
   }
   const ok=before.lock==='husk'&&before.alert&&before.state==='atk'&&still[0]==='atk'&&still[2]>.9&&still[3]==='dodge'&&still[4]>.9&&after.state==='evade'&&after.ev==='step'&&after.err<1;
   const line=[device,fps,before.lock,before.alert,before.tag,before.t.toFixed(3),before.y.toFixed(2),before.d.toFixed(2),still[0],still[1].toFixed(3),still[2].toFixed(1),still[3],still[4].toFixed(1),after.ev,after.err.toFixed(1),after.t.toFixed(3),after.hp,ok?'ok':'FAIL'].join(' ');
   console.log(line);if(!ok)fail.push(line)
  }
  if(!process.env.BASE)assert.deepEqual(fail,[])
 }finally{await r.b.close()}
})();
