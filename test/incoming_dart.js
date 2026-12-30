// GPU=1 PIC=1 node test/incoming_dart.js. A piper has no direction marker, even with other cues enabled.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:320,h:568}),{ev,run}=r,fps=+process.env.FPS||60;
  try{
    const send=await r.fingers();
    await ev(()=>G.startDrill('xun'));await run(.4,60);
    const hp=await ev(()=>{
      G.sv.edge=1;
      const D=G.run.rush,p=G.P;D.foe.remove();
      const a=D.foe=new G.Actor('piper',{x:0,y:12,z:-3,yaw:0});
      a.ai=new G.MonBrain(a);a.ai.tick=()=>{};a.ai.tg=p;D.partner=a.def;
      p.reset(0,12,5.65,Math.PI);p.hp=p.hpM;p.inv=0;
      G.snapCam();G.setLock(null);
      if(!G.onScr(a)||hyp(a.x-p.x,a.z-p.z)>9)throw Error('not a visible, reachable target');
      a.begin(a.M.L[0],'L');
      return p.hp
    });
    await send('touchStart',[{x:319,y:250,id:5}]);
    await send('touchMove',[{x:0,y:250,id:5}]);await send('touchEnd',[]);await run(1/fps,fps);
    assert(await ev(()=>G.run.rush.foe.state==='atk'&&!G.onScr(G.run.rush.foe)));
    let incoming=0,visible=0,last;
    for(let i=0;i<2*fps;i++){
      await run(1/fps,fps);
      const q=last=await ev(()=>{
        const p=G.P,a=G.run.rush.foe,s=G.shots.find(s=>s?.by===a);
        const el=document.querySelector('.edgeCue:not([hidden])');
        let dart='';
        if(s&&(p.x-s.x)*s.vx+(p.z-s.z)*s.vz>0){
          const v=V3(s.x,s.y,s.z).project(G.cam);
          dart=v.z>=-1&&v.z<1&&Math.abs(v.x)<.99&&Math.abs(v.y)<.99?'seen':'incoming'
        }
        return {t:G.time,mark:!!el,dart,hp:p.hp}
      });
      assert.equal(q.mark,false,'unexpected piper cue at '+q.t);
      if(q.dart==='incoming'&&++incoming===1&&process.env.PIC)await r.shot('piper-behind');
      if(q.dart==='seen'&&++visible===1&&process.env.PIC)await r.shot('piper-dart-visible');
      if(q.hp<hp)break
    }
    assert(incoming&&visible&&last.hp<hp);
    const close=await ev(()=>{
      const p=G.P,a=G.run.rush.foe;
      p.reset(0,12,0,Math.PI);G.setLock(null);G.snapCam();G.frame(1/60);
      a.reset(3.65,12,0,-Math.PI/2);a.ai.tg=p;
      a.begin(a.M.L[1],'L');const off=!G.onScr(a);
      a.glint(V3(a.x,a.y+1,a.z),a.mv);G.ui.cues.tick(.016);
      return {off,mark:!!document.querySelector('.edgeCue:not([hidden])')}
    });
    assert.deepEqual(close,{off:true,mark:false});
    console.log({fps,incoming,visible,hit:last.t,damage:hp-last.hp})
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
