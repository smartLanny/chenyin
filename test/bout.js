// Play all nine swings on each road. No changes to poses, stamina, damage, heights or the enemy queue.
const assert=require('node:assert/strict'),{start}=require('./n'),save=require('./saves/2026-12-pair.json');
const fps=+(process.env.FPS||60),desk=!!process.env.DESK,w=+(process.env.WIDTH||(desk?1280:390)),h=+(process.env.HEIGHT||(desk?720:844));
function play({fps,how,until}){
  const d=G.run.rush,n=d.nine,p=G.P,a=d.foe,k=G.keyIn,draw=G.render;
  const start=G.time;
  let i=-1,raised=false,chip=0;
  const tap=s=>{k.press(s);k.rel(s)};
  G.render=()=>{};
  try{
    if(how==='hold'){k.press('s');raised=true}
    for(let f=0;f<fps*45&&!G.paused;f++){
      if(until==='start'&&n.active&&a.t>.25)break;
      if(until==='cue'&&n.active&&document.getElementById('drill').classList.contains('answer'))break;
      if(until==='last'&&n.active&&n.bare&&a.t>.22)break;
      if(n.active&&a.atkN!==i){
        const g=G.grade(a.mv);
        const dodge=g===2&&p.id!=='zhu'||g===1&&p.id==='du';
        const skip=how==='none'||how==='mixed'&&n.rows.length%2===1;
        // Use the normal movement stick and keys. A roll begun too far away will simply miss the swing.
        if(!skip&&how!=='hold'&&a.wt-a.t<(dodge?.025:p.id==='du'?.285:.16)){
          i=a.atkN;
          if(dodge){k.inp.mz=-1;tap('d')}
          else if(p.id==='shi'){k.press('s');raised=true}
          else tap('s')
        }
      }
      const count=n.rows.length;G.frame(1/fps);
      if(n.rows.length>count&&n.last.how==='硬挡')chip+=p.hpM-p.hp;
      if(!n.active){
        if(raised&&how!=='hold'){k.rel('s');raised=false}
        k.inp.mz=0
      }
    }
  }finally{if(raised)k.rel('s');k.inp.mz=0;G.render=draw}
  return {done:n.done,chip,points:n.score,rows:n.rows.map(r=>[r.beat.g,r.how,r.ok]),best:n.best,t:+(G.time-start).toFixed(2),len:n.deck.length,
    paused:G.paused,active:n.active,tip:document.querySelector('#drill p').textContent,where:[p.state,p.hp,a.state,a.hp,p.x,p.z,a.x,a.z]}
}
(async()=>{
 const r=await start({w,h,desk}),{b,p,ev,run}=r,errors=[];
 const tap=async s=>p.locator(s).first()[desk?'click':'tap']({timeout:5000});
 const pic=async key=>{if(process.env.PIC)await r.shot('nine-'+w+'-'+key)};
 const bout=(how='all',until='')=>ev(play,{fps,how,until});
 const pause=()=>desk?p.keyboard.press('Escape'):tap('#bPause');
 const saved=()=>ev(()=>{const {road,rush,vigil,cur}=JSON.parse(localStorage.getItem('chenyin.save.v2'));return {road,rush,vigil,cur}});
 const check=async()=>{
   const b=await ev(()=>[...document.querySelectorAll('#scr .btn')].filter(e=>{
     const t=e.getBoundingClientRect();
     return t.width&&t.height&&(t.x< -1||t.right>innerWidth+1||t.top< -1||t.bottom>innerHeight+1||e.scrollWidth>e.clientWidth+1)
   }).map(e=>[e.textContent,Math.round(e.getBoundingClientRect().bottom)]));
   assert.deepEqual(b,[])
 };
 p.on('pageerror',e=>errors.push(e.message));
 try{
   await ev(old=>{Object.assign(G.sv,old);G.save();G.ui.title()},save);
   await p.waitForFunction(()=>+getComputedStyle(document.querySelector('#load')).opacity===0);
   const before=await saved();await tap('[data-a=sel]');
   await ev(()=>G.startDrill('du',8));await run(.5);await pause();await check();await pic('move');
   await tap('[data-q]');
   for(const id of process.argv.length>2?process.argv.slice(2):['xun','shi','jiang','du','zhu']){
      await tap('[data-f='+id+']');await tap('[data-drill]');await run(.55);
      await pause();await check();
      if(id==='xun')await pic('pause');
      await tap('[data-nine]');await run(.2);
      const deck=await ev(()=>G.run.rush.nine.deck.map(b=>b.g));
      assert.equal(deck.length,9);
      for(let j=0;j<9;j+=3)assert.deepEqual(deck.slice(j,j+3).sort(),[0,1,2]);
      if(id==='xun'){
        const head=await bout('none','start');assert.ok(head.active);await pic('start');
        const frozen=()=>ev(()=>{const s=G.run.rush;return [s.foe.t,s.nine.rows.length,s.nine.rest,G.P.hp]});
        await pause();const old=await frozen();await run(3);assert.deepEqual(await frozen(),old);
        await tap('[data-c]');
        const cue=await bout('none','cue');assert.match(cue.tip,/现在/);await pic('cue');
        const end=await bout('none');assert.ok(end.done&&end.points===0&&end.best===0&&end.rows.length===9);
        await check();await pic('none');await tap('[data-nine]');
        const mixed=await bout('mixed');assert.equal(mixed.points,5,JSON.stringify(mixed));
        assert.equal(mixed.best,1);await check();await pic('mixed');
        const missing=await ev(()=>G.run.rush.nine.rows.filter(r=>!r.ok).map(r=>r.beat));
        await tap('[data-misses]');
        assert.deepEqual(await ev(()=>G.run.rush.nine.deck),missing);
        const extra=await bout();assert.equal(extra.points,4,JSON.stringify(extra));await pic('extra');
        await tap('[data-nine]');const cold=await bout('all','last');assert.ok(cold.active);assert.doesNotMatch(cold.tip,/紫光|红圈|红光|现在/);
        await pic('last')
      }
      if(id==='shi'){
        const held=await bout('hold');
        assert.ok(held.done&&held.points===0&&held.rows.some(x=>x[1]==='硬挡'),JSON.stringify(held));
        assert.ok(held.chip>0);assert.match(await ev(()=>G.KIT.shi.sd),/硬挡.*血/);
        await tap('[data-nine]')
      }
      const result=await bout();
      console.log(id,fps,result.rows.map(e=>e[1]).join(' '),result.points,result.t);
      assert.ok(result.paused&&result.done&&result.points===9&&result.best===9,JSON.stringify(result));
      await check();assert.equal(await p.locator('[data-misses]').count(),0);await pic(id);
      await tap('[data-free]');await run(.4);
      assert.ok(await ev(()=>!G.run.rush.nine&&G.run.rush.spar&&!document.querySelector('#drill.nine')&&G.run.rush.foe.def===G.run.rush.partner));
      await pause();await tap('[data-q]');
   }
   assert.deepEqual(await saved(),before);assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
