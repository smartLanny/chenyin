// Choosing an enemy must agree with melee reach. A pillar may briefly hide an existing lock.
// GPU=1 node test/targets.js   BASE=1 prints the preceding behavior
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:844,h:390,engine:process.env.ENGINE}),{ev,go,run}=r;
  try{
    await go('xun',{tut:99,gate:false,bells:{quay:1},bell:'quay'});await run(.4,60);
    const checks=await ev(()=>{
      const p=G.P,M=G.run,c=G.cam,result={};
      G.sv.auto=true;
      for(const a of [...G.actors])if(a.mon)a.remove();
      const make=(x,y,z)=>{const a=new G.Actor('husk',{x,y,z});a.ai={tg:p};return a};
      const a=make(0,2,32.93),b=make(-2.35,2,40.05);
      b.still=1;
      p.reset(0,2,37.1,PI);G.snapCam();G.setLock(null);
      G.toggleLock();result.closed=!p.lock;result.noAssist=!p.pick(8);
      G.setLock(null);M.onHit(p,a,1,{});result.closedAuto=!p.lock;G.setLock(null);
      M.openDoor(G.gate);G.toggleLock();result.open=p.lock===a&&p.pick(8)===a;
      const stage=()=>{
        p.reset(0,2,46,PI);a.reset(0,2,40,0);b.reset(-2.35,2,40.05,0);
        G.setLock(null);G.snapCam();c.clearViewOffset();c.position.set(0,4.5,49);
        c.lookAt(0,3,41);c.updateProjectionMatrix();c.updateMatrixWorld()
      };
      b.still=0;stage();
      result.visible=G.onScr(a)&&G.onScr(b);
      const post=G.tempOb(0,2,43,.65,4);
      G.toggleLock();result.preferVisible=p.lock===b;result.assist=p.pick(8)===b;
      G.setLock(b);G.cycleLock(1,1);result.cycle=p.lock===b;
      G.relock(b);result.relock=!p.lock;
      G.setLock(a);result.scripted=p.lock===a;
      post();stage();G.toggleLock();result.removed=p.lock===a;
      G.setLock(b);G.cycleLock(1,1);result.cycleFree=p.lock===a;
      const low=G.tempOb(0,2,43,.6,.6);G.setLock(null);G.toggleLock();result.low=p.lock===a;low();
      const rod=G.tempOb(0,2,43,.1,2.5);G.setLock(null);G.toggleLock();result.rod=p.lock===a;rod();
      stage();a.reset(0,2,50,PI);a.begin({...a.M.L[0],re:6},'L');
      const flash=()=>{a.glint(V3(a.x,3,a.z),a.mv);G.ui.cues.tick(.016);return !!document.querySelector('.edgeCue:not([hidden])')};
      const cover=G.tempOb(0,2,48,1,4);result.noCue=!flash();G.ui.cues.clear();cover();
      result.clearCue=flash();return result
    });
    console.log(checks);
    if(!process.env.BASE)for(const [k,v]of Object.entries(checks))assert.equal(v,true,k)
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
