// node test/hounds_timing.js — default single fight. Miss the sweep, then try to dodge its return.
const {open}=require('./lib'),assert=require('node:assert/strict');
(async()=>{
 const {p,b}=await open(null,{engine:process.env.ENGINE,viewport:{width:844,height:390},isMobile:false,hasTouch:false}),k=p.keyboard;
 try{
  await p.waitForFunction(()=>G.ready);await p.evaluate(()=>G.manual=true);
  for(const [hz,dodge] of [[30,1],[60,1],[90,1],[60,0]]){
   await p.evaluate(async()=>{
    await G.startRush('xun','hounds');
    const hero=G.P,ai=G.run.bs.hounds.a.ai,tick=ai.tick,hurt=hero.hurt,t0=G.time;
    // Give the boss his own repeatable stream. Varying the frame rate also changes particle counts.
    let seed=1;
    ai.tick=function(dt){
     const r=Math.random;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
     try{return tick.call(this,dt)}finally{Math.random=r}
    };
    const q=window.trace={hits:[],returns:0,evade:0,open:0};
    hero.hurt=function(d,po,by,x,z,o){
     const hp=this.hp,r=hurt.call(this,d,po,by,x,z,o);
     if(hp>this.hp)q.hits.push([by.id,o.source?.nm||by.lm.nm,+(G.time-t0).toFixed(3),+(hp-this.hp).toFixed(2)]);
     return r
    };
    window.advance=(n,hz)=>{
     const draw=G.render;G.render=()=>{};
     try{for(let i=0;i<n;i++){
      G.frame(1/hz);const a=ai.a;
      if(a.state==='atk'&&a.mv===a.M.L[2])q.returns++;
      if(q.hits.some(x=>x[1]==='横扫')){
       if(hero.state==='evade')q.evade++;
       if(hero.canCancel('dodge'))q.open++
      }
     }}finally{G.render=draw}
    }
   });
   let f=0;
   const to=async t=>{const n=Math.round(t*hz);await p.evaluate(([steps,hz])=>advance(steps,hz),[n-f,hz]);f=n};
   await to(.45);await k.down('KeyW');await k.press('Space');await to(.91);await k.press('Space');await to(1.22);await k.up('KeyW');
   await to(4.95);assert.ok(await p.evaluate('G.P.state==="down"&&G.P.stam>20'));
   if(dodge){await k.down('KeyW');await k.press('Space');assert.ok(await p.evaluate('G.P.buf?.a==="dodge"'))}
   await to(5.68);if(dodge)await k.up('KeyW');
   const q=await p.evaluate('trace');console.log(hz,!!dodge,q);
   assert.ok(q.returns,'the return sweep must still occur');
   assert.equal(q.hits.at(-1)?.[1],'横扫','a dog may not stagger the fallen player into the return sweep');
   assert.ok(dodge?q.evade:q.open,'the player has a chance to act');
   if(!dodge){await to(6.7);assert.ok(await p.evaluate('trace.hits.at(-1)[0]==="xiao"'),'the dog still takes its turn')}
  }
 }finally{await b.close()}
})()
