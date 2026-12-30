// GPU=1 node test/raft_cues.js — real reed bridge, both pipers and the two lids. No forced attacks.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {p,b,go,ev,run,fingers}=await start(),send=await fingers();
  const a=-20/Math.hypot(20,6),c=.3*a,bridge=(t,u)=>[-13.4+a*t-c*u,94+c*t+a*u,Math.atan2(a,c)];
  const swipe=async(x,y,dx,dy,seconds,hz)=>{
    await send('touchStart',[{x,y,id:6}]);await send('touchMove',[{x:x+dx,y:y+dy,id:6}]);
    await run(seconds,hz);await send('touchEnd',[])
  };
  try{
    for(const [width,height] of [[390,844],[844,390]]){
      await p.setViewportSize({width,height});await ev(()=>{G.ui.fit();G.resize()});
      for(const hz of [20,30,60])for(const mode of ['turn','watch','late','cover','push']){
        const label=[width,hz,mode].join(' '),walk=mode!=='cover'&&mode!=='push';
        const [x,z,yaw]=walk?[-35.5,87.2,1.3]:mode==='cover'?bridge(16.8,.4):bridge(14,0);
        await go('xun',{tut:99,gate:true,bells:{quay:1},at:{x,y:1,z,a:yaw,h:98,b:3,r:0}});
        if(walk){
          await run(.4,hz);await swipe(.23*width,.74*height,0,-64,.25,hz);await run(.13,hz);
          assert.ok(await ev(()=>G.TRAP.onReed(G.P)),label);
          if(mode==='late'){
            await run(1.12,hz);
            assert.ok(await ev(()=>G.shots.some(s=>s.by.o_s===1&&G.onScr(s.by))),label+' first dart already flying')
          }
          if(mode!=='watch')await swipe(width-12,height*.34,-361,0,1/hz,hz)
        }
        const r=await ev(hz=>{
          const p=G.P,draw=G.render,shots=new Set();
          let hits=0,marks=0,off=0,both=0;
          G.render=()=>{};
          try{
            for(let i=0;i<3.8*hz;i++){
              const before=p.hp;G.frame(1/hz);if(p.hp<before)hits++;
              if(document.querySelector('.edgeCue:not([hidden])'))marks++;
              let n=0;
              for(const s of G.shots){
                if(!s?.by?.o_s)continue;
                shots.add(s.by.o_s);n++;
                if(!G.onScr(s.by))off++
              }
              if(n===2)both++
            }
          }finally{G.render=draw}
          return {hits,shots:[...shots],marks,off,both}
        },hz);
        assert.deepEqual(r.shots,[1,-1],label);
        assert.equal(r.hits,mode==='cover'?1:2,label);
        assert.equal(r.marks,0,label+' should never reveal a piper');
        assert.ok(mode==='watch'?r.off===0:r.off>0,label);
        if(mode==='turn')assert.ok(r.both,label+' overlap');
        console.log(label,'offscreen frames',r.off,'hits',r.hits)
      }
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
