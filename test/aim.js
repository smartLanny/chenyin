// A locked soul or hook must not turn sideways with the movement input at the edge of auto-aim.
// GPU=1 [WIDE=1] [FPS=30,60,90,120] [PIC=1] node test/aim.js. BASE=1 logs the old behavior.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const w=process.env.WIDE?844:390,h=w===390?844:390;
 const r=await start({w,h,desk:true}),{p,ev,go,run}=r,fail=[];
 const rates=(process.env.FPS||'30,60,90,120').split(',').map(Number);
 try{
  for(const [id,key,far] of [['zhu','KeyJ',15],['jiang','KeyL',11],['du','KeyL',7.6]]){
   await go(id,{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.4);
   await ev(id=>{
    for(const a of [...G.actors])if(a.mon)a.remove();
    G.sv.auto=false;G.run.foes=[];G.run.tick=()=>{};
    const dummy=(x,z)=>{const a=new G.Actor(id==='du'?'husk':'piper',{x,y:2,z});a.act=true;
     a.ai={tg:G.P,tick(){},hitBy(){},notice(){},next(){}};return a};
    window.focused=dummy(0,39);window.flank=dummy(2.6,42);
    window.which=t=>t===focused?'A':t===flank?'B':'-';
   },id);
   const cases=id==='du'?[['gun',7.2],['short',8.4],['answer',4],['blocker',5.8]]:
    [['close',far-.4],['still',far+.7],['strafe',far+.7],['edge',far+1.35],
     ['cycle',far+.2],['retreat',far-.1],['free',far+.2],
     ...(id==='jiang'?[['out',14.5],['tier',15.7]]:[])];
   for(const fps of rates)for(const [name,d] of cases){
    const swap=name==='cycle'||name==='retreat';
    const startHP=await ev(({name,d,swap})=>{
     const q=G.P,a=focused,b=flank;G.keyIn.clear();G.clearActions();G.setLock(null);
     q.reset(0,2,50,PI);a.reset(0,G.ground(0,50-d,2,4,4),50-d,0);b.reset(2.6,2,swap||name==='free'?42:52,0);
     b.still=!(swap||name==='free');
     if(q.id==='jiang')q.tier=name==='tier'?1:0;
     G.snapCam();return [a.hp,b.hp]
    },{name,d,swap});await run(.2,fps);
    if(name!=='free'){await p.keyboard.press('KeyQ');await run(.25,fps)}
    const first=await ev(()=>which(G.P.lock));
    if(swap){
     await ev(()=>{window.didWheel=0;addEventListener('wheel',()=>window.didWheel=1,{once:true})});
     await p.mouse.wheel(0,120);await p.waitForFunction('didWheel');await run(.4,fps)
    }
    if(name==='retreat'){await p.keyboard.down('KeyS');await run(.28,fps);await p.keyboard.up('KeyS');await run(.2,fps)}
    const walk=['close','strafe','edge','tier','out','gun'].includes(name);
    if(walk){await p.keyboard.down('KeyD');await run(.14,fps)}
    const before=await ev(name=>{
     const a=focused,q=G.P,L=document.getElementById('lock'),u=new DOMMatrix(L.style.transform);
     const v=V3(a.x,a.ly+(a.lkY||1.15*a.s),a.z).project(G.cam);
     const px=hyp(u.e-(v.x+1)*innerWidth/2,u.f-(1-v.y)*innerHeight/2);
     if(name==='blocker'){flank.reset(.2,2,46,0);flank.still=0;flank.mesh.visible=true}
     if(name==='answer'){a.begin(a.M.L[0],'L');a.t=a.wt-.29}
     return {lock:which(q.lock),d:hyp(a.x-q.x,a.z-q.z),dy:a.y-q.y,px,show:L.style.opacity==='1',clear:!G.covered(q,a)}
    },name);
    await p.keyboard.press(key);await run(.31,fps);
    if(walk)await p.keyboard.up('KeyD');
    const shot=await ev(()=>{
     const q=G.P,a=focused,s=G.shots.find(s=>s.by===q),dir=s?s.a:q.yaw;
     return {tag:q.id==='du'?q.state:q.tag,tg:which(q.id==='du'?q.gt:q.tg),lock:which(q.lock),
      err:Math.abs(angDiff(Math.atan2(a.x-q.x,a.z-q.z),dir))*180/PI,home:which(s?.tg),cnt:q.cnt>0}
    });
    if(process.env.PIC&&fps===60&&['strafe','cycle','retreat'].includes(name))
     await r.shot([process.env.BASE?'old':'new',w,id,name].join('-'));
    await run(1.25,fps);
    const hp=await ev(()=>[focused.hp,flank.hp]),[a,b]=hp.map((x,i)=>+(startHP[i]-x).toFixed(2));
    let ok=before.clear&&(name==='free'||before.lock==='A'&&before.show&&before.px<.2)&&(!swap||first==='B')&&
     (name!=='retreat'||before.d>far+.4);
    if(name==='answer')ok&&=shot.cnt;
    else if(name==='short'||name==='out')ok&&=!a&&!b;
    else if(name==='free'||name==='blocker')ok&&=!a&&b>0;
    else ok&&=a>0&&!b&&shot.err<3&&shot.lock==='A';
    if(id!=='du'&&['strafe','still','edge','tier','retreat'].includes(name))ok&&=shot.tg==='-'&&shot.home==='-';
    const line=[w,id,fps,name,first+'>'+before.lock,before.d.toFixed(2),before.dy.toFixed(2),before.px.toFixed(2),shot.tag,shot.tg,shot.home,shot.err.toFixed(2),a,b,+shot.cnt,ok?'ok':'FAIL'].join(' ');
    console.log(line);if(!ok)fail.push(line)
   }
  }
  console.log('failed',fail.length);
  if(!process.env.BASE)assert.deepEqual(fail,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
