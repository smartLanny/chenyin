// Capture a real attack, rewind, rotate the screen, keep fighting, then replay the finishing blow.
// GPU=1 [PIC=1] [WIDE=1] [ENGINE=webkit|firefox] node test/replay.js
const {start}=require('./n'),assert=require('node:assert/strict'),old=require('./saves/2026-12-twelve.json');
const wide=!!process.env.WIDE,engine=process.env.ENGINE||'chromium';
(async()=>{
  const r=await start({engine,...(wide?{w:844,h:390}:{})}),{p,ev,run}=r,errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error'||/INVALID_|GL_INVALID/.test(m.text()))errors.push(m.text().slice(0,280))});
  const btn=s=>ev(s=>{const b=document.querySelector('#scr ['+s+']');if(!b)throw Error('missing '+s);b.click()},s);
  const size=async(w,h)=>{await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize();G.frame(.016)})};
  const shot=async name=>{if(process.env.PIC)await r.shot('rewind-'+(wide?'wide-':'')+name)};
  const saved=()=>ev(()=>{const {cur,road,rush,letters,vigil}=JSON.parse(localStorage.getItem('chenyin.save.v2'));return {cur,road,rush,letters,vigil}});
  const playhead=()=>ev(()=>Number(document.querySelector('.replay input').value));
  const state=()=>ev(()=>{
    const {rush:S,boss:b}=G.run,p=G.P,f=S.study.film;
    return [G.time,S.T,p.hp,p.stam,p.x,p.z,p.yaw,p.state,p.t,b.hp,b.x,b.z,b.state,b.t,f.frames.length,f.write,S.study.hits,S.study.evades]
  });
  try{
    await ev(v=>{Object.assign(G.sv,v);G.sv.q=2;G.applyQ();G.save();Math.random=RNG(833)},old);
    const before=await saved();
    await ev(()=>G.startStudy('xun','mu',1));
    assert.deepEqual(await ev(()=>{
      G.frame(.016);
      const f=G.run.rush.study.film;
      return [!!f.target,f.frames.length,!!G.run.fight]
    }),[true,0,false]);
    await run(2.8,60);
    const summary=await ev(()=>{
      const S=G.run.rush.study,f=S.film,g=G.r.getContext();
      let i=0;
      for(;i<355&&!G.P.dead&&!G.paused;i++){
        G.frame(1/30);
        if(f.frames.length===60&&f.frames.some(v=>v.kind==='hurt'))break
      }
      const list=f.frames.slice(f.write).concat(f.frames.slice(0,f.write));
      return {size:[list[0].w,list[0].h],bytes:f.target?.width*f.target?.height*4,n:f.frames.length,slot:f.write,
        span:list.at(-1)?.t-list[0]?.t,ordered:list.every((v,j)=>!j||v.t>list[j-1].t),events:list.filter(v=>v.kind),hit:S.hits,dead:G.P.dead,err:g.getError()}
    });
    console.log('record',summary);
    assert.equal(summary.err,0);assert.equal(summary.n,60);assert.ok(summary.bytes<=60*92000*4);
    assert.ok(summary.span>=2.5&&summary.span<=3.1&&summary.ordered);
    assert.ok(summary.hit>0&&!summary.dead);
    await ev(()=>G.ui.pause());await shot('menu');
    const snap=await state();
    await btn('data-replay');
    const pixels=await ev(()=>{
      G.frame(.016);
      const r=G.r,g=r.getContext(),W=g.drawingBufferWidth,H=g.drawingBufferHeight,q=new Uint8Array(W*H*4);
      g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,q);
      let lit=0;for(let j=1;j<q.length;j+=4)if(q[j]>20)lit++;
      return {lit:lit/(W*H),err:g.getError(),paused:G.paused,label:document.querySelector('.replay .moment b').textContent}
    });
    console.log('screen',pixels);
    assert.equal(pixels.err,0);assert.ok(pixels.paused&&pixels.lit>.05);assert.equal(pixels.label,'受击');
    const impact=await playhead();await shot('hit');
    await btn('data-step="-1"');await run(.15,60);assert.equal(await playhead(),Math.max(0,impact-1));await shot('early');
    await btn('data-mark');await run(.1);assert.ok(summary.events.length>1||await playhead()===impact);
    await ev(()=>{const q=document.querySelector('.replay input');q.value=0;q.dispatchEvent(new Event('input'))});
    await run(.1);assert.equal(await playhead(),0);await btn('data-play');await run(.6,60);
    const slow=await playhead();assert.ok(slow>=4&&slow<=8,slow);
    await btn('data-speed');await run(.6,60);await btn('data-play');
    assert.ok(await playhead()-slow>=9);
    assert.deepEqual(await state(),snap);
    for(const [w,h]of [[320,568],[568,320],[390,844],[844,390],[1366,768]]){
      await size(w,h);
      const bad=await ev(()=>[...document.querySelectorAll('.replay button,.replay input,.replay header b,.replay .moment')].filter(e=>{
        const a=e.getBoundingClientRect();
        return a.height<10||a.left<-.5||a.right>innerWidth+.5||a.bottom>innerHeight+.5||a.top<-.5||e.scrollWidth>e.clientWidth+2
      }).map(e=>e.outerHTML.slice(0,127)));
      assert.deepEqual(bad,[],w+': '+JSON.stringify(bad));await shot(w)
    }
    assert.deepEqual(await state(),snap);assert.deepEqual(await saved(),before);
    const a=await p.locator('.filmDrag').boundingBox();
    await p.mouse.move(a.x+a.width*.4,a.y+a.height*.5);await p.mouse.down();
    await p.mouse.move(a.x+a.width*.82,a.y+a.height*.5,{steps:6});await p.mouse.up();
    assert.ok(await playhead()>36);
    if(engine==='chromium'){
      const cdp=await p.context().newCDPSession(p);
      for(const [type,x] of [['touchStart',.86],['touchMove',.2],['touchEnd',0]]){
        await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x:a.x+a.width*x,y:a.y+a.height*.5,id:8}]:[]})
      }
      assert.ok(await playhead()<8);await cdp.detach()
    }
    await p.keyboard.press('Escape');await run(.2);
    assert.equal(await ev('!!G.replay'),false);assert.deepEqual(await state(),snap);
    await btn('data-c');await ev(()=>G.frame(1/30));
    assert.ok(await ev(t=>G.time>t,snap[0]));
    assert.equal(await ev('G.r.getContext().getError()'),0);
    await ev(()=>{
      const b=G.run.boss;
      G.P.inv=0;G.P.hp=1;G.P.hurt(100,80,b,0,1,{source:b.M.L[0]});G.frame(.03)
    });
    await run(5);assert.equal(await ev('G.paused&&G.P.dead'),true);await shot('end');
    await btn('data-replay');await run(.1);await shot('fatal');await btn('data-b');
    assert.equal(await ev('!!document.querySelector("[data-normal]")'),true);
    const allocated=await ev(()=>{
      const F=G.run.rush.study.film;
      window.oldFilm=F;return G.r.info.memory.textures
    });
    await btn('data-again');await run(1.6);
    assert.deepEqual(await ev(()=>[oldFilm.target,oldFilm.frames.length,!!G.replay]),[null,0,false]);
    const released=await ev('G.r.info.memory.textures');assert.ok(released<allocated,allocated+' -> '+released);
    const events=await ev(()=>{
      const p=G.P,b=G.run.boss,f=G.run.rush.study.film,m=b.M.L[0];
      const seen=[];
      for(const state of ['evade','parry']){
        p.state='free';p.inv=0;
        if(state==='evade')p.dodge();else p.skill();
        p.t=.1;p.yaw=Math.PI;
        b.land(p,5,2,0,1,m,{gd:0});G.frame(1/30);
        const frame=f.frames.at(-1);seen.push([frame.kind,frame.hero,frame.move===m.nm])
      }
      p.inv=999;for(let i=0;i<4;i++)G.frame(1/30);
      return seen
    });
    assert.deepEqual(events,[['dodge','闪避',true],['block','弹开',true]]);
    await size(390,844);
    const packed=await ev(()=>{
      const f=G.run.rush.study.film;
      for(let i=0;i<9;i++)G.frame(1/30);
      const full=f.frames;
      return [full[0].w>full[0].h,full.at(-1).w<full.at(-1).h,
        full.every((a,i)=>full.slice(i+1).every(b=>a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y))]
    });
    assert.deepEqual(packed,[true,true,true]);
    await ev(()=>G.run.boss.die(G.P,0,1));await run(5);
    await btn('data-replay');await ev(()=>G.frame(.016));await btn('data-b');
    assert.equal(await ev('document.querySelector(".learn h2").textContent'),'放倒了');
    await btn('data-again');await run(1.3);
    const fail=await ev(()=>{
      const f=G.run.rush.study.film,g=G.r.getContext(),check=g.checkFramebufferStatus;
      g.checkFramebufferStatus=()=>g.FRAMEBUFFER_UNSUPPORTED;
      try{f.record(G.run.rush.study)}finally{g.checkFramebufferStatus=check}
      G.frame(.03);G.ui.pause();
      return [f.stopped,!f.target,!!document.querySelector('[data-replay]'),!!G.run.fight]
    });
    assert.deepEqual(fail,[true,true,false,true]);await btn('data-q');
    assert.deepEqual(await saved(),before);assert.deepEqual(errors,[]);
    console.log('ok: slider, clock, rotation, defense, resume, win, defeat, cleanup, unsupported target and old save')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
