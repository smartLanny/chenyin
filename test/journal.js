// What can be read back is exactly what this fighter heard or suffered. Looking again must not replay a reward.
const {S,talk}=require('./fk1'),assert=require('node:assert/strict');
(async()=>{
  const r=await S.start(),{ev,p,run,go}=r,errors=[],key='chenyin.save.v2';
  const tap=q=>p.locator(q).first().tap({timeout:4000});
  const pic=async n=>{if(process.env.PIC)await r.shot('journal-'+n)};
  const read=()=>ev(()=>structuredClone({said:G.run.R.heard,hits:G.run.R.blows}));
  const journal=async()=>{await p.keyboard.press('Escape');await tap('[data-journal]')};
  p.on('pageerror',e=>errors.push(e.message));
  try{
    await go('xun',{tut:99,bells:{quay:1},souls:441,sa:{yi:1}});
    await run(.6);
    await ev(()=>{G.say(['不要记下还没看完的话'],{n:'路人'});G.sayEnd()});
    assert.equal((await read()).said,undefined);
    await journal();assert.match(await p.locator('#jText').textContent(),/听完/);
    await tap('[data-b]');await tap('[data-c]');
    const a=await talk(r,'guide',['问问路','走了']);
    assert(!a.no&&!a.on);const first=await read();console.log(first.said);
    assert(first.said.every(q=>q.n==='阿应'));
    const lines=first.said.flatMap(q=>q.lines);
    assert(lines.some(s=>s.includes('我说　问问路')));
    assert(!lines.some(s=>s.includes('我说　说说话')));
    await talk(r,'sh',['没见过']);await run(.8);
    assert((await read()).said.some(q=>q.n.includes('晌')));
    // The second attack starts while the first wave is still travelling.
    const t=await ev(()=>{
      const M=G.run,p=G.P;if(!M.bs.mu)M.mkBoss('mu');
      const b=M.bs.mu.a,[x,y,z]=[-4,1,94],L=G.MOVES.mu.L;
      p.reset(x,y,z,0);p.hp=p.hpM;p.inv=0;p.state='free';b.lm=L[2];
      b.shock({r:4,d:8,p:12},0,{x,y,z:z+1.15});
      b.lm=L[0];
      for(let i=0;i<10;i++)G.combatTick(1/60);
      const n=M.R.blows?.[0];
      return {n,want:L[2].nm,hp:p.hp}
    });
    console.log(t);assert(t.n&&t.n.move===t.want&&t.n.times===1&&t.n.falls===0);
    const state=await ev(()=>{
      const M=G.run,p=G.P,a=M.bs.mu.a;
      p.inv=1;p.state='free';a.lm=G.MOVES.mu.L[2];p.hurt(20,10,a,0,1);
      p.inv=0;p.hp=1;p.hurt(50,10,a,0,1);
      return [p.dead,M.R.blows[0],M.R.drop?.city]
    });
    assert.equal(state[0],true);assert.equal(state[1].times,2);assert.equal(state[1].falls,1);assert.equal(state[2],'que');
    await run(6);const stored=await read();
    const data=await ev(k=>JSON.parse(localStorage.getItem(k)),key);
    assert.deepEqual(data.road.xun.heard,stored.said);
    assert.deepEqual(data.road.xun.blows,stored.hits);
    await journal();await tap('[data-kind="1"]');
    assert.match(await p.locator('#jInfo').innerText(),/倒下 1 次/);
    assert((await p.locator('#jText').innerText()).includes(t.want));
    await pic('move');await tap('[data-kind="0"]');
    await p.getByRole('button',{name:'阿应',exact:true}).tap();
    for(const [width,height] of [[390,844],[320,568],[568,320],[844,390],[1366,768]]){
      await p.setViewportSize({width,height});await ev(()=>{G.ui.fit();G.resize()});
      const q=await ev(()=>{
        const s=document.querySelector('#scr'),txt=document.querySelector('#jText');
        return [s.scrollWidth-s.clientWidth,s.scrollHeight-s.clientHeight,txt.clientHeight,txt.scrollWidth-txt.clientWidth]
      });
      console.log(width,q);
      assert(q[0]<2&&q[1]<2&&q[2]>=100&&q[3]<2);
      await pic(width)
    }
    await tap('[data-b]');await tap('[data-c]');
    assert.deepEqual(await read(),stored);
    await ev(()=>{
      const R=G.run.R;
      for(let i=0;i<55;i++){
        const T={};G.journal.line(T,'路上','第'+i+'句话');
        G.journal.hit({name:'行人'},{nm:'第'+i+'招',tp:'先等等'},false)
      }
    });
    const last=await read();assert.equal(last.said.length,24);assert.equal(last.hits.length,40);
    assert(await ev(()=>G.journal.valid(G.run.R)));
    await go('shi',{tut:99,bells:{quay:1}});
    assert.deepEqual(await read(),{said:undefined,hits:undefined});
    assert.deepEqual(errors,[]);console.log('ok · heard branches, wave, death, capacity, save and independent roads')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
