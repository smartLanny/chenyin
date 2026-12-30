// node test/combo.js — staged stamina and stagger; real key events, actor timers and damage.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({desk:1,w:820,h:420}),{ev,run}=r,k=r.p.keyboard,bad=[];
 try{
  // A second tap must not finish the first press's hold. A real second hold still works.
  const twice=async (wait,hold)=>{
   await k.down('KeyL');await run(.067,60);await k.up('KeyL');await run(wait,60);
   assert.ok(await ev(()=>!G.inp.sk&&G.P.state==='parry'));
   await k.down('KeyL');await run(.1,60);if(!hold)await k.up('KeyL');
   await run(.22,60);
   if(!await ev(()=>G.P.state==='parry'&&G.P.stam===G.P.stM-24))bad.push(['early blink',wait,hold]);
   if(hold){
    await run(.22,60);if(!await ev(()=>G.P.state==='blink'))bad.push(['late blink',wait]);
    await k.up('KeyL')
   }
   await run(2,60)
  };
  await ev(()=>G.startRush('xun','mu'));await run(.9,60);
  await ev(()=>{
   const p=G.P,b=G.run.boss,at=[p.x,p.y,p.z,p.yaw];
   b.ai.tick=()=>{};window.low=()=>{p.reset(...at);p.hp-=10;p.stam=8}
  });
  await twice(.26,false);
  // The second half of a held parry costs stamina. Fail it, then interrupt the recovery.
  for(const fps of [30,60,120])for(const by of ['wait','heal','hit']){
   await ev(()=>low());await k.down('KeyL');await run(.43,fps);
   assert.ok(await ev(()=>G.P.state==='parry'&&G.P.stam<=0));
   if(by==='heal')await k.press('KeyR');
   if(by==='hit')await ev(()=>G.P.hurt(10,45,G.run.boss,0,1,{shock:1}));
   await run(.04,fps);await k.up('KeyL');
   assert.equal(await ev(()=>G.P.state),{wait:'parry',heal:'heal',hit:'down'}[by]);
   await run(4,fps);assert.ok(await ev(()=>G.P.state==='free'&&G.P.stam===G.P.stM));
   await k.down('KeyL');await run(.45,fps);
   if(!await ev(()=>G.inp.sk&&G.P.state==='blink'))bad.push([by,fps,'missed blink']);
   await k.up('KeyL');await run(.7,fps)
  }
  await r.go('xun',{tut:99,gate:true,bells:{quay:1}});await run(.8);await twice(.183,true);
  await ev(()=>{
   for(const a of [...G.actors])if(!a.isP)a.remove();
   G.run.foes=[];G.run.tick=()=>{};
   window.place=kind=>{
    for(const a of [...G.actors])if(!a.isP)a.remove();
    const p=G.P;G.setLock(null,0);p.reset(0,12,8,Math.PI);
    const foe=(id,x,z,yaw)=>{
     const a=new G.Actor(id,{x,y:12,z,yaw,seed:1});a.act=true;
     a.ai={tick(){},next(){},reset(){},notice(){},hitBy(){}};a.pose(1/60);return a
    };
    const back=kind==='stab';
    window.one=foe('husk',0,6.3,back?Math.PI:0);if(!back)one.crack();
    window.two=kind==='pair'?foe('husk',2,7.3,0):null;two?.crack();
    window.dog=foe('hound',-1.55,7.6,Math.PI/2);
    G.snapCam();return (back?p.mark():p.victim())===one
   }
  });
  for(const [kind,next,want] of [
    ['stab',null,'free'],['finish',null,'free'],['pair',null,'free'],
    ['pair','KeyJ','exec'],['finish','KeyJ','L'],['finish','Space','evade'],['finish','KeyL','parry']
  ]){
   assert.ok(await ev(kind=>place(kind),kind));
   await k.down('KeyJ');await run(.14,60);
   // A real bite should hit the execution's invulnerability, not interrupt either input.
   const ready=await ev(()=>{
    const p=G.P,hp=p.hp,draw=G.render;let contact=false;
    dog.tg=p;dog.begin(dog.M.L[0],'L');G.render=()=>{};
    try{for(let i=0;i<220&&p.state==='exec'&&p.t<p.E.T-.18;i++){
      G.frame(1/60);if(dog.hit.has(p))contact=true
    }}finally{G.render=draw}
    return contact&&hp===p.hp&&p.state==='exec'&&p.xt===one&&one.dead&&(!two||p.victim()===two)
   });
   assert.ok(ready,kind);
   await k.up('KeyJ');await run(.05,60);
   if(next)await k.press(next);
   await run(.41,60);
   const found=await ev(()=>{
    const p=G.P;if(p.hA||G.inp.hold)return 'stuck';
    if(p.state==='exec'&&p.xt!==two)return 'wrong target';
    if(p.state==='free'&&p.stam!==p.stM)return 'lost stamina';
    return p.state==='atk'?p.tag:p.state
   });
   if(found!==want)bad.push([kind,next,want,found]);
   await run(2,60)
  }
  console.log('Unexpected actions',JSON.stringify(bad));assert.deepEqual(bad,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
