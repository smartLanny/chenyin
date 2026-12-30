// GPU=1 [ENGINE=webkit|firefox] [PIC=1] node test/single_play.js
// Enter from the title, study a real tell, play it back and mix all three. Keep both old saves.
const {start}=require('./n'),assert=require('node:assert/strict'),old=require('./saves/2026-12-twelve.json');
(async()=>{
 const r=await start(),{ev,run,p}=r,errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error'||/INVALID_|GL_INVALID/.test(m.text()))errors.push(m.text().slice(0,180))});
 const tap=s=>p.locator('#scr '+s).first().tap({timeout:5000});
 const ready=async id=>{await p.waitForFunction(id=>G.mode==='game'&&G.run?.rush?.only===id&&!G.paused&&!G.lost,id,{timeout:60000});await run(.22,60)};
 const pause=async()=>{await p.tap('#bPause');await run(.12);assert.ok(await ev(()=>G.paused))};
 const snap=async name=>{if(process.env.PIC)await r.shot('one-'+name)};
 const saved=()=>ev(()=>{const {road,rush,vigil,letters,flights,cur}=JSON.parse(localStorage.getItem('chenyin.save.v2'));return {road,rush,vigil,letters,flights,cur}});
 const layout=async name=>{
  for(const [w,h] of [[320,568],[568,320],[844,390],[1440,840],[390,844]]){
   await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize()});await run(.1,60);
   const bad=await ev(()=>{
    const wrong=[];
    for(const el of document.querySelectorAll('.learn button,.learn li,.learn .wrap,.rs .rhead button,.rs .rhead span')){
     const a=el.getBoundingClientRect();
     if(el.scrollWidth>el.clientWidth+1||a.left<-.6||a.right>innerWidth+.6)wrong.push('width '+el.textContent.slice(0,14));
     if(el.tagName==='BUTTON'&&(a.bottom>innerHeight+.6||a.top<-.6||
       document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)?.closest('button')!==el))wrong.push('cover '+el.textContent.slice(0,14))
    }
    return wrong
   });
   assert.deepEqual(bad,[],name+' '+w+' '+JSON.stringify(bad));await snap(name+'-'+w)
  }
 };
 const trace=()=>ev(()=>{const S=G.run.rush,d=S.study.single;return [S.only,d?.pick,d?.tries.map(r=>[r.move.nm,r.how]),G.time,S.T,G.P.hp,G.P.state,G.run.boss.state,G.run.boss.t,S.study.film.write]});
 try{
  await ev(s=>{Object.assign(G.sv,s);G.sv.diff=1;G.save();G.ui.title()},old);
  const before=await saved();
  await tap('[data-a=rush]');await tap('[data-f=xun]');await tap('[data-study="2"]');await run(.2);
  assert.equal(await p.locator('.rs [aria-label^="一招 "]').count(),12);await layout('rush');
  await tap('[data-o=mu]');await layout('offer');await tap('[data-b]');
  await tap('[data-o=mu]');await tap('[data-rate="0"]');await tap('[data-one="0"]');await ready('mu');
  assert.ok(await ev(()=>G.run.rush.study.speed===.5&&G.run.rush.study.single.pick===0));
  await run(1.98,60);assert.equal(await ev(()=>document.querySelector('#study strong').textContent),'右抡');
  await snap('ready');
  // A real tap before impact. Render throughout the meeting so there is something to rewind.
  await ev(()=>{const a=G.run.boss;for(let i=0;i<60&&a.t<a.wt-.09;i++)G.frame(1/30)});
  await p.tap('#kD');
  await ev(()=>{for(let i=0;i<26;i++)G.frame(1/30)});
  assert.equal(await ev(()=>G.run.rush.study.evades),1);await snap('slip');await pause();
  await layout('pause');
  const state=await trace();
  await tap('[data-replay]');await run(.15);await tap('[data-step="-1"]');await run(.13);await snap('replay');
  await tap('[data-b]');assert.deepEqual(await trace(),state);
  await tap('[data-rate="2"]');await tap('[data-c]');await run(15,60);
  assert.deepEqual((await trace())[2],[['右抡','险避'],['右抡','中招'],['右抡','中招']]);
  await layout('end');await tap('[data-choose]');await layout('choose');
  await tap('[data-one="-1"]');await ready('mu');await run(18,60);
  assert.ok(await ev(()=>G.paused));assert.deepEqual((await trace())[2].map(r=>r[0]).sort(),['右抡','捶地','顶撞'].sort());
  await tap('[data-again]');await ready('mu');assert.equal((await trace())[1],-1);await pause();
  await tap('[data-full]');await ready('mu');await run(.8,60);assert.ok(await ev(()=>G.run.fight&&!G.run.rush.study.single));
  await pause();await tap('[data-choose]');await tap('[data-b]');await tap('[data-q]');
  await tap('[data-study="2"]');await tap('[data-o=ding]');await tap('[data-one="5"]');
  await ready('ding');assert.equal(await ev(()=>G.city),'xuan');await run(1.5,60);await pause();await tap('[data-q]');
  assert.ok(await ev(()=>document.querySelector('[data-study="2"]').getAttribute('aria-pressed')==='true'));
  await tap('[data-o=shades]');await tap('[data-one="0"]');await ready('shades');
  assert.deepEqual(await ev(()=>[G.city,G.run.boss.id,G.P.hp===G.P.hpM]),['que','me_xun',true]);
  await pause();await tap('[data-q]');
  assert.deepEqual(await saved(),before);assert.deepEqual(errors,[]);
  console.log('ok  触屏险避、回看、混练与重开、两座城、单招与整场切换，路上和连战记录不变')
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
