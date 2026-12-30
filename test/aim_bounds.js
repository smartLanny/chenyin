// A piper too high or too far to hit must not steal a reachable shot from the ordinary fallback.
// Use a normal lock, a wheel step, back away without unlocking and fire.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({w:844,h:390,desk:true}),{p,ev,go,run}=r,fail=[];
 try{
  for(const [id,far,key] of [['zhu',15,'KeyJ'],['jiang',11,'KeyL']]){
   await go(id,{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.4);
   await ev(()=>{
    for(const a of [...G.actors])if(a.mon)a.remove();
    G.sv.auto=false;G.run.foes=[];G.run.tick=()=>{};
    const dummy=()=>{const a=new G.Actor('piper',{x:0,y:2,z:42});a.act=true;
     a.ai={tg:G.P,tick(){},hitBy(){},notice(){},next(){}};return a};
    window.focused=dummy();window.flank=dummy();window.which=t=>t===focused?'A':t===flank?'B':'-'
   });
   for(const [name,z,back] of [['height',30.7,.22],['short',30.7,0],['normal',32.6,.22],...(id==='jiang'?[['far',33.4,.85]]:[])]){
    const hp=await ev(([z,far])=>{
     const q=G.P,t=z+far+.2;
     G.keyIn.clear();G.clearActions();G.setLock(null);
     q.reset(0,2,t,PI);focused.reset(0,G.ground(0,z,2,4,4),z,0);flank.reset(2,2,t-6,0);
     G.snapCam();return[focused.hp,flank.hp]
    },[z,far]);await run(.3,60);await p.keyboard.press('KeyQ');await run(.35,60);
    const first=await ev(()=>which(G.P.lock));
    await ev(()=>{window.didWheel=0;addEventListener('wheel',()=>window.didWheel=1,{once:true})});
    await p.mouse.wheel(0,120);await p.waitForFunction('didWheel');await run(.32,60);
    if(back){await p.keyboard.down('KeyS');await run(back,60);await p.keyboard.up('KeyS');await run(.23,60)}
    const pre=await ev(()=>{const a=focused,q=G.P;return[which(q.lock),hyp(a.x-q.x,a.z-q.z),a.y-q.y,+G.covered(q,a)]});
    await p.keyboard.press(key);await run(.32,60);
    const shot=await ev(()=>{const q=G.P,s=G.shots.find(s=>s.by===q);return [which(q.tg),s?.vy??0]});
    await run(1.4,60);
    const dmg=await ev(hp=>[hp[0]-focused.hp,hp[1]-flank.hp],hp);
    const tooFar=name==='height'||name==='far',ok=first==='B'&&pre[0]==='A'&&!pre[3]&&(tooFar?!dmg[0]&&dmg[1]>0:dmg[0]>0&&!dmg[1]);
    const line=[id,name,first+'>'+pre[0],pre[1].toFixed(2),pre[2].toFixed(2),pre[3],shot[0],shot[1].toFixed(2),...dmg,ok?'ok':'FAIL'].join(' ');
    console.log(line);if(!ok)fail.push(line)
   }
  }
  if(!process.env.BASE)assert.deepEqual(fail,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
