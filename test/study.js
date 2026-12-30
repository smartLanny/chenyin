// [PIC=1] [ALL=1] node test/study.js. Real controls and clocks, and the same contacts as regular play.
const assert=require('node:assert/strict'),{start}=require('./n'),old=require('./saves/2026-12-rush.json');
(async()=>{
  const r=await start(),{p,ev,run}=r;
  const tap=s=>p.locator('#scr '+s).first().tap({timeout:5000});
  const size=async(w,h)=>{await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize()});await run(.12,60)};
  const shot=async s=>{if(process.env.PIC)await r.shot('study-'+s)};
  const book=()=>ev(()=>[G.sv.rush,G.sv.road]);
  const ready=()=>p.waitForFunction(()=>G.mode==='game'&&G.P&&G.run?.rush&&!G.lost);
  const fight=async()=>{await ready();await run(1.15,60);assert(await ev(()=>G.run.fight&&G.run.rush.only==='mu'))};
  const pause=async()=>{await p.tap('#bPause');await run(.2);assert(await ev(()=>G.paused))};
  const die=async()=>{await ev(()=>G.P.die(G.run.boss,0,1));await run(5)};
  const win=async()=>{await ev(()=>{G.P.inv=999;G.run.boss.die(G.P,0,1)});await run(5)};
  const clock=async(fps,speed)=>{
    const t=await ev(()=>G.time);await run(.4,fps);
    const elapsed=await ev(()=>G.time)-t;
    assert(Math.abs(elapsed-.4*speed)<.0001,[fps,speed,elapsed].join(' '))
  };
  try{
    await ev(s=>{Object.assign(G.sv,s);G.sv.diff=2;G.save();G.ui.title()},old);
    await tap('[data-a=rush]');await tap('[data-study="1"]');await run(.5);
    const before=await book();
    assert.equal(await ev(()=>document.querySelectorAll('.rs [aria-label^="拆招 "]').length),12);
    for(const [w,h]of [[320,568],[568,320],[844,390],[390,844]]){
      await size(w,h);
      assert(await ev(()=>[...document.querySelectorAll('.rmode button,.rhead span')].every(e=>e.scrollWidth<=e.clientWidth+1)));
      await shot('menu-'+w)
    }
    await tap('[data-o=mu]');await fight();
    assert.equal(await ev(()=>document.getElementById('score').textContent),'拆招');
    await ev(()=>{G.P.inv=90});
    await clock(60,.7);await pause();await clock(60,0);
    await tap('[data-rate="0"]');await tap('[data-c]');await clock(30,.5);
    await pause();await tap('[data-rate="2"]');await tap('[data-c]');await clock(120,1);
    await pause();await tap('[data-rate="1"]');await tap('[data-c]');
    await ev(()=>{G.P.inv=90;G.setLock(G.run.boss)});
    // Follow an actual AI swing through wind-up, active and recovery, even if it links to a second swing.
    const phases=new Set();
    for(let i=0;i<200&&phases.size<3;i++){
      await run(.05,60);
      const info=await ev(()=>{
        const b=G.run.boss,e=document.getElementById('study');
        if(b.state!=='atk'||!b.mv?.nm)return;
        return [b.phase()[0],e.hidden,e.children[0].textContent,b.mv.nm,e.children[1].textContent,b.t/b.wt]
      });
      if(!info)continue;
      const [i0,hidden,name,move,title,t]=info;
      assert(!hidden&&name===['起手','出手','收招'][i0]&&move===title);
      if(i0!==0||t>.55){if(!phases.has(i0))await shot('move-'+i0);phases.add(i0)}
    }
    assert.equal(phases.size,3);
    const impact=await ev(()=>{
      const p=G.P,b=G.run.boss,m=b.M.L[3],s=G.run.rush.study;
      p.state='evade';p.inv=.15;p.perf=false;p.t=.08;
      const hurt=()=>p.hurt(8,1,b,0,1,{source:m});
      hurt();hurt();p.state='free';p.inv=0;hurt();
      return [s.hits,s.evades,s.last.n,s.last.tip.includes(m.tp)]
    });
    assert.deepEqual(impact,[1,1,'长吸',true]);
    await pause();await tap('[data-rate="0"]');
    for(const [w,h]of [[320,568],[568,320],[844,390],[1366,768],[390,844]]){
      await size(w,h);await shot('pause-'+w);
      assert(await ev(()=>[...document.querySelectorAll('.learn button')].every(e=>{
        const a=e.getBoundingClientRect();return a.width>=40&&a.height>=35&&a.left>=0&&a.right<=innerWidth+.1&&e.clientWidth>=e.scrollWidth-1
      })),w+'x'+h)
    }
    await tap('[data-c]');await die();await shot('lost');
    assert.deepEqual(await book(),before);
    await tap('[data-again]');await fight();
    assert.deepEqual(await ev(()=>{const a=G.run.rush.study;return [a.speed,a.hits,a.evades]}),[.5,0,0]);
    await win();await shot('win');assert.deepEqual(await book(),before);
    await tap('[data-normal]');await fight();assert(await ev(()=>!G.run.rush.study&&document.getElementById('study').hidden));
    await pause();await shot('regular');await tap('[data-read]');await fight();
    await pause();await tap('[data-q]');assert(await ev(()=>document.querySelector('[data-study="1"]').getAttribute('aria-pressed')==='true'));
    await tap('[data-study="0"]');await tap('[data-o=mu]');await fight();
    await die();await tap('[data-read]');await fight();assert(await ev(()=>!!G.run.rush.study));
    await win();assert.deepEqual(await book(),before);
    await tap('[data-normal]');await fight();await win();
    const [q,road]=await book();assert(q.b.mu.t>0);assert.deepEqual(q.cur,before[0].cur);assert.deepEqual(road,before[1]);
    console.log('ok · three clock rates, actual attack phases, hit and dodge, instant restart, both results, ranked rematch, old night unchanged');
    if(process.env.ALL){
      const ranked=await book();
      for(const id of ['dang','hounds','heng','mu','bandit','shades','xiao','feng','robe','bell','ding','xie']){
        await ev(id=>G.startStudy('xun',id),id);await ready();await run(1.4,60);
        const q=await ev(()=>{
          G.P.inv=999;
          const prev=G.render,bar=document.getElementById('study'),seen=new Set();G.render=()=>{};
          try{
            for(let i=0;i<1000;i++){
              G.frame(1/30);
              if(!bar.hidden){
                const t=bar.children[1].textContent;
                if(!G.actors.some(b=>b.state==='atk'&&b.mv?.nm===t))throw Error('stale '+t);
                seen.add(t);
                if(seen.size>=3)break
              }
            }
          }finally{G.render=prev}
          return [G.mode,G.run.fight,[...seen]]
        });
        console.log(id,q);assert(q[0]==='game'&&q[1]&&q[2].length,id+' has no attack label')
      }
      assert.deepEqual(await book(),ranked)
    }
    await ev(()=>G.ui.title());assert(await ev(()=>document.getElementById('study').hidden));
    await r.go('xun',{tut:99,souls:273});await run(.3);
    assert.deepEqual(await ev(()=>{const s=document.getElementById('score');return [s.textContent,s.nextElementSibling.textContent]}),['273','遗声'])
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
