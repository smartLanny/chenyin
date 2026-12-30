// Use only control presses to complete all four lessons. No edits to positions, timing, HP or gear.
const {start}=require('./n'),assert=require('node:assert/strict'),old=require('./saves/2026-12-rush.json');
(async()=>{
 const r=await start(process.env.WIDE?{w:844,h:390}:{}),{ev,run,p}=r,errors=[];
 const tap=async s=>{
   await p.locator(s).first().tap({timeout:5000});
   if(process.env.DETAIL)console.log('tap',s,await ev(()=>[G.run?.rush?.i,G.paused,document.querySelector('#scr h2')?.textContent]))
 };
 p.on('pageerror',e=>errors.push(e.message.slice(0,160)));
 const shot=async n=>{if(process.env.PIC)await r.shot((process.env.WIDE?'drill-wide-':'drill-')+n)};
 const save=()=>ev(()=>{const {road,cur,rush,vigil}=JSON.parse(localStorage.getItem('chenyin.save.v2'));return {road,cur,rush,vigil}});
 try{
  await ev(s=>{Object.assign(G.sv,s);G.save();G.ui.title()},old);const before=await save();
  if(process.env.CITIES)await ev(async()=>{await G.toCity('xuan');G.ui.title()});
  await p.waitForFunction(()=>+getComputedStyle(document.querySelector('#load')).opacity===0);
  if(process.env.DETAIL)await ev(()=>{document.addEventListener('click',e=>console.log('clicked',e.target.closest('button')?.outerHTML.slice(0,85)),true)});
  await tap('[data-a=sel]');
  for(const id of process.argv.length>2?process.argv.slice(2):['xun','shi','jiang','du','zhu']){
   await tap('[data-f='+id+']');await tap('[data-drill]');await p.waitForFunction(()=>G.mode==='game'&&G.run.rush?.drill&&!G.lost,null,{timeout:60000});
   await run(.8,60);
   assert.deepEqual(await ev(()=>[G.P.id,G.run.rush.i,G.city]),[id,0,'que']);
   await p.waitForFunction(()=>+getComputedStyle(document.querySelector('#load')).opacity===0);
   if(id==='xun'){
     await shot(id+'-start');await tap('#bPause');await shot(id+'-pause');await tap('.drills [data-v]');await p.keyboard.press('Escape');
     await tap('[data-c]');assert.ok(await ev('!G.paused'));
     await ev(()=>{G.ui.map();G.ui.pack()});assert.ok(await ev('!G.paused'));
     // Going straight to an execution does not count as completing the other lessons.
     await tap('#bPause');await tap('[data-step="3"]');await run(.22);await tap('#kA');await run(5,60);
     assert.ok(await ev(()=>G.paused&&document.querySelector('.drills [data-resume]')!==null));
     await shot('partial');await tap('[data-resume]');await run(.2);
     assert.equal(await ev('G.run.rush.i'),0)
   }
   for(let step=0;step<4;step++){
    if(id==='xun'&&step===2){
      // A parry that has ended before the wind-up, and taking the blow unguarded, both fail.
      await ev(()=>{G.keyIn.press('s');G.keyIn.rel('s')});await run(2.35,60);
      assert.deepEqual(await ev(()=>[G.run.rush.next,G.run.rush.i,G.P.hp<G.P.hpM]),[null,2,true]);
      await shot('retry');await run(1.2,60)
    }
    const result=await ev(({step,fps})=>{
     const s=G.run.rush,p=G.P,a=s.foe,log=[],K=G.keyIn,dt=1/fps;
     const push=k=>{K.press(k);K.rel(k)};
     const old=G.render;G.render=()=>{};
     let presses=0,held=false,responded=false,latest=-1;
     const state=()=>[s.i,s.next,p.state,p.tag,a.state,s.hits,+p.z.toFixed(1),+a.z.toFixed(1),Math.round(p.stam)];
     try{
       for(let i=0;i<fps*14&&!G.paused&&s.i===step;i++){
         if(i%Math.floor(fps/2)===0)log.push(state());
         if(s.next===null){
           if(step===0&&i%Math.round(fps*.29)===0){push('a');presses++}
           if(step===1){
             if(!held&&p.state==='free'){held=true;K.press('a');presses++}
             else if(held&&p.cgL){held=false;K.rel('a')}
           }
           if(step===2&&a.state==='atk'&&a.atkN!==latest&&a.wt-a.t<.18){latest=a.atkN;K.press('s');responded=true;presses++}
           if(step===3&&p.state==='free'&&a.state==='broken'){push('a');presses++}
         }
         if(responded&&s.next!==null){K.rel('s');responded=false}
         G.frame(dt)
       }
     }finally{if(responded)K.rel('s');if(held)K.rel('a');G.render=old}
     return {ok:step===3?G.paused&&!!document.querySelector('[data-free]'):s.i===step+1,presses,last:state(),log:log.slice(-9)}
    },{step,fps:+process.env.FPS||60});
    console.log(id,step,result.ok,result.presses,result.last.join('/'));
    if(!result.ok)throw Error(JSON.stringify(result));
    if(id==='xun'||id==='zhu'){await run(.38,60);await shot(id+'-'+(step+1))}
   }
   assert.ok(await ev(()=>!document.querySelector('.drills [data-resume]')&&G.run.rush.done.every(Boolean)));
   await tap('[data-free]');await run(.5);await tap('#kU');await run(.1,60);
   assert.ok(await ev(()=>G.run.rush.i===4&&G.P.res<100));
   await tap('#bPause');await tap('[data-step="4"]');await run(4);assert.ok(await ev(()=>G.run.rush.foe.state==='free'&&G.P.hp===G.P.hpM));
   await tap('#bPause');await tap('[data-step="5"]');await run(9);assert.ok(await ev(()=>G.run.rush.foe.atkN>0&&!G.P.dead));
   await tap('#bPause');await tap('[data-q]');
   assert.deepEqual(await save(),before);assert.ok(await ev(id=>G.mode==='select'&&document.querySelector('.tabs .on').dataset.f===id,id))
  }
  assert.deepEqual(errors,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
