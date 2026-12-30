// First crossing, from the works to the bolted gate. [HZ=30,60,90] [PIC=1] node test/reed.js [xun,shi,...]
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{ev,go,run}=r;
  try{
    for(const hz of (process.env.HZ||'60').split(',').map(Number))for(const id of (process.argv[2]||'xun,shi,jiang,zhu,du').split(',')){
      for(const cover of [false,true]){
        await go(id,{tut:99,gate:true,bell:'quay',bells:{quay:1}});await run(1.4);
        await ev(([cover,hz])=>{
          const p=G.P,M=G.run,draw=G.render,read=G.readInput;
          p.reset(-35.5,1,87.2,1.3);p.safe={x:p.x,y:p.y,z:p.z};G.snapCam();
          const length=Math.hypot(20,6),a=-20/length,b=-6/length;
          // Aim the stick using distance along the bridge and distance from its centre.
          const path=cover?[[16.8,.4],[13.1,-.38],[3.9,0]]:[[3.9,0]];
          let at=0,frame=0,hits=0,push=0,wait=0;
          const stopped=[];
          G.readInput=dt=>{
            // Give the player time to hear the dart strike before moving away.
            if((wait-=dt)>0){p.mx=p.mz=0;p.sprint=false;return}
            const [t,s]=path[at],dx=-13.4+a*t-b*s-p.x,dz=94+b*t+a*s-p.z,l=Math.hypot(dx,dz);
            p.mx=l>.15?dx/l:0;p.mz=l>.15?dz/l:0;p.sprint=cover&&l>.7
          };
          // Stop at each impact so a screenshot can be taken without advancing the simulation.
          window.crossBridge=()=>{
            G.render=()=>{};
            while(frame++<8*hz&&!p.dead){
              const hp=p.hp,shot=G.shots.find(q=>q.kind==='reed');
              G.frame(1/hz);
              if(shot&&(shot.d!==16||!(Math.abs(shot.p-9.9)<1e-6)||shot.by.M.L[0].proj.d!==11))throw Error('the heavier dart must be local to the rafts');
              if(hp>p.hp){hits++;push=Math.max(push,Math.hypot(p.kx,p.kz))}
              if(shot&&!G.shots.includes(shot)&&G.solid(shot.x,shot.y,shot.z)){
                stopped.push(shot.by.o_s);if(cover){wait=.18;at=Math.min(at+1,path.length-1);break}
              }
              if(Math.hypot(p.x+16.2,p.z-93.16)<1.25&&M.ctx?.k==='gate'&&M.ctx.f&&p.state==='free'){
                G.readInput=read;M.ctx.f();break
              }
            }
            G.render=draw;return {hits,stopped,push,frame,hp:p.hp,max:p.hpM}
          }
        },[cover,hz]);
        const step=async n=>{const s=await ev('crossBridge()');if(process.env.PIC&&id==='xun')await r.shot('reed_'+n);return s};
        if(cover){
          assert.deepEqual((await step('first')).stopped,[1],id+' first lid');
          assert.deepEqual((await step('second')).stopped,[1,-1],id+' second lid')
        }
        const s=await step(cover?'safe':'straight');await run(1.2,60);
        assert.ok(await ev('!!G.run.R.doors.reed'),id+' reached and opened the gate');
        if(cover)assert.ok(s.hp===s.max&&s.hits===0&&await ev('G.P.hp===G.P.hpM'),id+' unharmed');
        else assert.ok(s.hits>=(id==='xun'?2:1)&&s.hits+s.stopped.length>=2&&s.push>4&&s.hp>0&&(id!=='xun'||s.hp<=.7*s.max),id+' exposed to both darts and pushed back');
        console.log('ok ',hz,id,cover?'借掩护':'直走',Math.round(s.hp)+'/'+s.max,'挡箭',s.stopped.length)
      }
    }
  }finally{await r.b.close()}
})()
