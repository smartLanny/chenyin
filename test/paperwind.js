// GPU=1 node test/paperwind.js. Walk, sprint, dodge and swing through the two sets of offerings.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({desk:true,w:420,h:812}),{p,ev,go,run}=r,k=p.keyboard;
 try{
  const shot=async n=>{if(process.env.PIC)await r.shot('notes-'+n)};
  const at={x:-5.04,y:1,z:97,a:Math.PI,h:94,b:3,r:0};
  await go('xun',{tut:99,gate:true,at,bells:{quay:1}});await run(.5,60);
  const init=await ev(()=>{
   const piles=G.scene.children.filter(m=>m.userData.layered?.money);
   window.notes=piles.find(m=>m.userData.layered.money.length===90);
   window.chamber=piles.find(m=>m.userData.layered.money.length===44);
   window.read=mesh=>{
    const {position:p,aN:n}=mesh.geometry.attributes,home=p.origin??=p.array.slice(),norm=n.origin??=n.array.slice();
    let high=0,low=0,away=0,up=0,over=0;
    mesh.userData.layered.money.forEach(([x,y,z],i)=>{
     let air=0,cx=0,cz=0;
     for(let v=i*48;v<i*48+48;v+=3){
       const h=p.array[v+1]-home[v+1];high=Math.max(high,h);low=Math.min(low,h);
       air+=h;cx+=p.array[v];cz+=p.array[v+2]
     }
     if(air/16>.04)up++;
     if(Math.hypot(x-cx/16,z-cz/16)>.001){
       away++;
       if(G.blocked(cx/16,cz/16,y,.13))over++
     }
    });
    return {high,low,away,up,over,same:home.every((x,i)=>x===p.array[i])&&norm.every((x,i)=>x===n.array[i]),version:p.version}
   };
   return [piles.length,notes.visible,chamber.visible,read(notes),read(chamber)]
  });
  assert.deepEqual(init.slice(0,3),[2,true,false]);
  const reset=async()=>{
    await ev(()=>{G.run.rest(G.bells.find(b=>b.id==='quay'));G.P.reset(-5.04,1,97,Math.PI);G.snapCam()});
    await run(.3,60);assert.ok(await ev(()=>read(notes).same))
  };
  const draw=()=>ev(()=>{G.render();return G.r.getContext().getError()});
  const step=async(fps,key,t)=>{
    if(key)await k.down(key);
    await k.down('KeyW');await run(t,fps);
    const a=await ev(()=>read(notes));await k.up('KeyW');if(key)await k.up(key);
    return a
  };
  const slow=await step(60,'KeyC',.6);assert.ok(slow.away&&slow.high<.2);await reset();
  for(const hz of [30,60,90]){
    const a=await step(hz,'ShiftLeft',.6);console.log(hz,a.up,a.high);
    assert.ok(a.high>.3&&a.high>slow.high+.12&&a.up>=4&&a.low>-.018&&!a.over);
    if(hz===60)await shot('quay');assert.equal(await draw(),0);
    await run(2,hz);const q=await ev(()=>read(notes));
    assert.ok(q.away>=8&&!q.up&&q.high<.001&&!q.over&&!q.same);
    await run(1,hz);assert.deepEqual(await ev(()=>read(notes)),q);
    await reset()
  }
  for(const key of ['KeyJ','Space']){
    await k.press(key);await run(.09,60);
    if(key==='KeyJ')assert.ok(await ev(()=>G.P.state==='atk'&&G.P.t<G.P.wt&&read(notes).same));
    await run(.25,60);
    const a=await ev(()=>read(notes));console.log(key,a.up,a.high);
    assert.ok(a.high>.12&&a.up>0&&!a.over);
    await reset()
  }
  await go('xun',{intro:1,at:{...at,x:0,y:3,z:220.2}});await run(.4,60);
  assert.deepEqual(await ev(()=>[notes.visible,chamber.visible,read(chamber).same]),[false,true,true]);
  await step(60,'ShiftLeft',.54);const a=await ev(()=>read(chamber));console.log('arch',a.up,a.high);
  assert.ok(a.up>=4&&a.high>.3&&!a.over);
  await shot('arch');assert.equal(await draw(),0);
  await ev(()=>G.setMode('title'));
  assert.ok(await ev(()=>read(chamber).same&&read(notes).same));
  // Hold still behind the first mourner. His blade may catch the sheets, his wind-up may not.
  await ev(()=>{let seed=312;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646});
  await go('xun',{intro:1,at:{...at,x:0,y:3,z:211.45}});
  const [wound,raised]=await ev(()=>{
    const a=G.run.foes.find(f=>f.o?.t==='back').a,draw=G.render;
    let wound=false,raised=false;
    try{
      G.render=()=>{};
      for(let i=0;i<200&&!raised;i++){
        G.frame(1/60);
        if(a.state!=='atk')continue;
        if(a.t<a.wt){wound=true;if(!read(chamber).same)throw Error('wind-up')}
        else if(read(chamber).up>0)raised=true
      }
    }finally{G.render=draw}
    return [wound,raised]
  });
  assert.ok(wound&&raised);
  console.log(process.env.ENGINE||'chromium','paper, quiet floor, swing, dodge, arch and reset')
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
