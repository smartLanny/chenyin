// node test/recover_input.js — real keys from the quay and in two duels. No forced attacks or player stats.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({desk:true,w:844,h:390}),{ev}=r,k=r.p.keyboard;
 const step=n=>r.run(n/60,60);
 async function setup(id,foe=''){
  await ev(async([id,foe])=>{
   const seed=foe==='hounds'?3:foe?1:8;
   G.sv.diff=1;Math.random=RNG(seed);
   Object.assign(G.newRoad(id),{intro:2,tut:99,bell:'quay',bells:{quay:1},gate:true});
   if(foe)await G.startRush(id,foe);else await G.ui.start(id);
   // Separate AI streams so drawing and dust counts cannot change the next attack.
   const enemies=G.actors.filter(a=>a.ai);
   enemies.forEach(({ai},i)=>{
    const tick=ai.tick,roll=RNG(seed*8192+i+1);
    ai.tick=function(dt){const rnd=Math.random;Math.random=roll;try{return tick.call(this,dt)}finally{Math.random=rnd}}
   });
   const p=G.P,hurt=p.hurt;
   const hits=window.contacts=[],tick=p.tick;
   window.recovered=null;
   p.tick=function(dt){
    const from=this.state,t=this.t;
    tick.call(this,dt);
    if((from==='down'||from==='broken')&&from!==this.state)window.recovered={from,t,dt,to:this.state,stam:this.stam,buf:this.buf?.a,ex:this.ex,xb:!!this.xb}
   };
   p.hurt=function(d,po,by,x,z,o){
    const pre={id:by?.id,i:enemies.indexOf(by),state:this.state,t:this.t,hp:this.hp,buf:this.buf?.a};
    const result=hurt.call(this,d,po,by,x,z,o);
    hits.push({...pre,result,end:this.state,after:this.hp});
    return result
   }
  },[id,foe]);
  await step(42)
 }
 const state=()=>ev(()=>{
  const p=G.P;
  return {state:p.state,t:p.t,stam:p.stam,hp:p.hp,buf:p.buf?.a,hold:p.hold,hits:contacts,open:recovered}
 });
 const walk=async n=>{await k.down('KeyW');await step(n);await k.up('KeyW')};
 const results=[];
 try{
  for(const dodge of [false,true]){
   await setup('xun');
   await k.down('ArrowRight');await step(5);await k.up('ArrowRight');await walk(372);
   await step(218);
   const ready=await state();
   assert.equal(ready.state,'hurt');assert.ok(ready.t>.08&&ready.t<.12&&ready.stam>20);
   if(dodge)await k.down('Space');await step(4);if(dodge)await k.up('Space');
   await step(12);
   const last=await state();
   assert.ok(last.state==='hurt'&&last.t<=.38&&last.t+1/60>.38);
   assert.equal(last.buf,dodge?'dodge':undefined);
   await step(1);
   const done=await state(),hit=done.hits.at(-1),first=done.hits.at(-2);
   assert.ok(first.id==='husk'&&hit.id==='husk'&&first.i!==hit.i&&first.end==='hurt');
   assert.equal(hit.hp,ready.hp);
   console.log('quay',dodge?'dodge':'wait',JSON.stringify(hit));
   results.push([hit.result,dodge?2:1,dodge?'dodge after hurt':'no automatic dodge']);
   if(dodge)results.push([done.hp,ready.hp,'the buffered dodge avoided the second club']);
   await step(32)
  }
  for(const kind of ['late','released','held']){
   await setup('shi','hounds');
   await k.down('KeyL');await walk(21);
   await step(126);await walk(42);await step(39);
   const hit=await state();
   assert.ok(hit.hold&&hit.state==='hurt'&&hit.hits.at(-1).id==='zhi');
   if(kind!=='held')await k.up('KeyL');
   await step(17);
   if(kind==='late')await k.down('KeyL');
   await step(4);
   const done=await state(),sweep=done.hits.at(-1);
   if(kind!=='released')await k.up('KeyL');
   assert.equal(sweep.id,'er');assert.equal(sweep.hp,hit.hp);
   if(kind==='late')assert.ok(sweep.state==='guard'&&sweep.t>0&&sweep.t<=.03,'the shield still takes 30ms to raise');
   console.log('hounds',kind,JSON.stringify(sweep));
   results.push([sweep.result,kind==='held'?4:1,'shield '+kind]);
   if(kind==='held')results.push([done.hp,hit.hp,'block after the shield startup']);
   await step(23)
  }
  // The ordinary knockdown already permits a dodge after .62s, never before.
  await setup('xun','mu');await walk(84);await step(67);
  assert.equal((await state()).state,'down');
  await k.press('Space');await step(35);
  const rise=(await state()).open;
  assert.ok(rise?.from==='down'&&rise.t<=.62&&rise.t+rise.dt>.62&&rise.to==='evade');
  console.log('stand up',JSON.stringify(rise));
  // Three rolls make Mu's leap and its shock wave break the shield without changing any stat.
  for(const kind of ['hold','expired','dodge']){
   await setup('shi','mu');
   await k.down('KeyD');
   for(let i=0;i<3;i++){await k.press('Space');await step(32)}
   await k.up('KeyD');await k.down('KeyL');await step(66);
   const broken=await state();
   assert.ok(broken.hold&&broken.state==='broken'&&broken.stam===0&&broken.hits.at(-1).id==='mu');
   if(kind==='expired'){await k.up('KeyL');await k.press('Space');assert.equal((await state()).buf,'dodge')}
   await step(36);
   if(kind==='dodge'){await k.press('Space');assert.equal((await state()).buf,'dodge')} // live dodge takes priority over a held shield
   await step(22);
   if(kind!=='expired')await k.up('KeyL');
   const rec=(await state()).open;
   assert.ok(rec?.from==='broken'&&rec.t<=1.05&&rec.t+rec.dt>1.05&&!rec.ex&&!rec.xb);
   console.log('broken',kind,JSON.stringify(rec));
   results.push([rec.to,{hold:'guard',expired:'free',dodge:'evade'}[kind],'after shield break '+kind]);
   results.push([rec.buf,undefined,'consumed or expired once']);
  }
  for(const [actual,expected,label] of results)assert.equal(actual,expected,label)
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
