// GPU=1 PIC=1 node test/cues.js. Weapon flashes, visibility, safe area and local preference.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({engine:process.env.ENGINE}),{p,ev,run}=r,errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const shot=async name=>{if(process.env.PIC)await r.shot('cue-'+name)};
  const count=()=>ev("document.querySelectorAll('.edgeCue:not([hidden])').length");
  const click=s=>ev(s=>document.querySelector('#scr '+s).click(),s);
  try{
    await ev(()=>G.startDrill('xun'));
    await ev(()=>{
      G.run.rush.start(4);G.setLock(null);G.snapCam();G.audio.vs=0;
      window.sign=(dx,dz,g=0,mode='')=>{
        const a=G.run.rush.foe,p=G.P;
        a.reset(p.x+dx,p.y,p.z+dz,Math.atan2(-dx,-dz));a.ai.tg=p;
        a.begin({...a.M.L[0],re:10,gd:g},'L');
        const q=V3(a.x,a.y+1,a.z);
        if(mode==='near')q.set(0,p.y+1,p.z-1.5);
        if(mode==='hidden')a.hid=true;
        const old=G.solid;
        if(mode==='wall')G.solid=()=>1;
        try{a.glint(q,a.mv)}finally{G.solid=old;a.hid=false}
        G.ui.cues.tick(.016);
        const e=document.querySelector('.edgeCue:not([hidden])');
        if(!e)return null;
        const b=e.getBoundingClientRect();
        return {right:b.x+b.width/2-innerWidth/2,down:b.y+b.height/2-innerHeight/2,grade:e.dataset.grade,
          pointer:getComputedStyle(e).pointerEvents,seen:G.onScr(a),inside:b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight}
      }
    });
    for(const [w,h] of [[390,844],[844,390],[320,568],[568,320],[1280,720]]){
      await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize();G.snapCam()});await run(.26);
      // The wind curtain sits between z + 7.5 and z + 9. Only the nearer one should show up.
      for(const [x,z,g] of [[0,7.5,0],[9,5.5,1],[-9,5.5,2]]){
        const q=await ev(a=>sign(...a),[x,z,g]);
        if(!q) console.log(await ev(()=>{const a=G.run.rush.foe,p=G.P,v=V3(a.x,a.y+1,a.z).project(G.cam);return {state:a.state,a:[a.x,a.y,a.z,a.hid,a.still,a.mon,a.s,a.r],p:[p.x,p.y,p.z,p.emerge],inView:G.onScr(a),cover:G.covered(p,a),projection:v.toArray(),cam:G.cam.position.toArray(),hostile:G.hostile(a,p),m:[a.mv?.re,a.mv?.d],stone:Array.from({length:11},(_,i)=>G.solid(p.x,p.y+1,p.z+.4*i))}}));
        assert.ok(q,JSON.stringify([w,h,x,z,g]));
        assert.ok(q.inside&&!q.seen&&q.pointer==='none'&&Number(q.grade)===g,JSON.stringify(q));
        assert.ok(q.down>8&&(x?x*q.right>80:Math.abs(q.right)<5),JSON.stringify(q));
        assert.equal(await count(),1);
        if(w===390||w===844)await shot(w+'-'+g)
      }
      await ev(()=>G.ui.cues.tick(.45));assert.equal(await count(),0);
      for(const a of [[0,-2,0],[0,9,0],[0,7.5,0,'near'],[0,7.5,0,'hidden'],[0,7.5,0,'wall'],[0,20,0]])assert.equal(await ev(a=>sign(...a),a),null,JSON.stringify(a));
      await ev(()=>{sign(0,7.5);G.run.rush.foe.state='hurt';G.ui.cues.tick(.001)});
      assert.equal(await count(),0)
    }
    // An unmodified close attack. Check that the cue starts exactly on glint, not at the start of the attack.
    await p.setViewportSize({width:390,height:844});await ev(()=>{G.ui.fit();G.resize();G.snapCam()});await run(.2);
    const seen=await ev(()=>{
      const a=G.run.rush.foe,p=G.P;
      a.reset(p.x+3.65,p.y,p.z,-Math.PI/2);a.ai.tg=p;
      a.begin(a.M.L[0],'L');const was=G.onScr(a),t=a.t;
      const data=[];
      for(let i=0;i<45;i++){
        G.frame(1/60);const visible=!!document.querySelector('.edgeCue:not([hidden])');
        if(a.tele||visible){data.push({flash:!!a.tele,visible,t:a.t,wt:a.wt,was});break}
      }
      return data[0]
    });
    assert.ok(seen?.flash&&seen.visible&&seen.t<=seen.wt,JSON.stringify(seen));
    await shot('real');await ev(()=>G.ui.pause());
    assert.equal(await ev("getComputedStyle(document.querySelector('.edgeCue')).display"),'none');
    await click('[data-s]');await click('[data-edge="1"]');assert.equal(await count(),0);
    assert.equal(await ev("G.sv.edge"),0);assert.equal(await ev("sign(0,7.5)"),null);
    await p.reload();await p.waitForFunction('G.ready===true',null,{timeout:60000});await ev('G.manual=true');
    assert.equal(await ev('G.sv.edge'),0);await click('[data-a=set]');await click('[data-edge="0"]');await click('[data-b]');
    assert.equal(await ev("G.sv.edge"),1);assert.deepEqual(errors,[]);
    console.log('ok  5 sizes, directions, hidden, wall, interruption, live strike, pause, mute, reload')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
