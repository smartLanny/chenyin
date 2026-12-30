// Real two-thumb input. Move from evade to attack in one sweep or in two taps.
// Check retries and false positives as well as the route back to ordinary play.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{p,ev,run}=r,cdp=await p.context().newCDPSession(p),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const at=async sel=>{const b=await p.locator(sel).first().boundingBox();return [b.x+b.width/2,b.y+b.height/2]};
  const T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
  const play=t=>run(t,60);
  const pic=async tag=>{if(process.env.PIC)await r.shot('book-'+tag)};
  const tap=async attr=>{await p.locator('#scr ['+attr+']').first().tap({timeout:4500});await play(.15)};
  const press=async(t,after=.2)=>{
    const A=await at('#kA');
    await T('touchStart',[...A,6]);await play(t);await T('touchEnd');await play(after)
  };
  const pause=async()=>{await p.locator('#bPause').tap();await play(.1)};
  const choose=async i=>{
    await tap('data-learn="'+i+'"');
    await p.waitForFunction(i=>G.mode==='game'&&G.run.rush?.lesson?.i===i&&!G.paused,i);
    await play(.45)
  };
  const state=()=>ev(()=>[G.run.rush.lesson?.ready,G.run.rush.learned.size,G.paused]);
  try{
    await tap('data-a=sel');await tap('data-f=xun');
    for(const [w,h,left,slide] of [[390,844,false,true],[568,320,true,true],[320,568,true,false],[844,390,false,false]]){
      await p.setViewportSize({width:w,height:h});
      await ev(left=>{Object.assign(G.touchControls,{left,layout:left?'dasuhl':'adsuhl'});G.ui.fit();G.resize();G.ui.fitTouch()},left);
      await play(.12);
      await tap('data-v');await pic(w+'-list');
      assert.equal(await ev(()=>document.querySelectorAll('[data-learn]').length),10);
      assert.equal(await ev(()=>{const s=document.querySelector('#scr');return s.scrollWidth<=s.clientWidth+1}),true);
      assert.deepEqual(await ev(()=>[...document.querySelectorAll('[data-learn]')].filter(b=>{
        const rect=b.getBoundingClientRect();
        return [...b.children].some(e=>{const r=e.getBoundingClientRect();return r.bottom>rect.bottom+1||r.right>rect.right+1})
      }).map(b=>b.innerText)),[]);
      if(w===320||w===568){
        const [cx,cy]=await at('.ml');
        await T('touchStart',[cx,cy+60,5]);
        for(let j=0;j<7;j++)await T('touchMove',[cx,cy+38-19*j,5]);
        await T('touchEnd');
        await p.waitForFunction(()=>document.querySelector('.ml')?.scrollTop>30,null,{timeout:2200});
        assert.equal(await ev(()=>document.querySelector('#scr').scrollTop),0)
      }
      await choose(6);
      assert.match(await ev(()=>document.querySelector('#drill p').textContent),/按住“[闪滚]”/);
      const x=left?w-88:88,y=h-98,u=[x,y-61,1],D=[...await at('#kD'),2],A=[...await at('#kA'),2];
      const stick=async()=>{await T('touchStart',[x,y,1]);await T('touchMove',u);await play(.09)};
      await stick();await T('touchStart',u,D);await play(.05);
      // A quick brush across the attack circle during a plain dodge must not swing.
      const n=await ev('G.inp.n');await T('touchMove',u,A);await T('touchEnd');await play(.9);
      assert.equal(await ev('G.inp.n'),n);assert.deepEqual(await state(),[false,0,false]);
      await pause();await tap('data-restart');await play(.36);
      await stick();await T('touchStart',u,D);
      for(let i=0;i<16&&!await ev('G.P.sprint && G.P.spT>0');i++)await play(.08);
      assert.equal(await ev('G.P.sprint'),true);await pic(w+'-run');
      assert.match(await ev(()=>document.querySelector('#drill p').textContent),/滑到红键/);
      if(slide){
        await T('touchMove',u,A);await play(.085);
        await T('touchMove',u,D);await T('touchMove',u,A);await play(.14);
        await T('touchEnd')
      }else{
        await T('touchEnd');await play(.115);await press(.05,.05)
      }
      assert.equal(await ev('G.inp.n'),n+1);
      assert.equal(await ev('G.P.tag'),'R');await play(2.3);
      assert.deepEqual(await state(),[true,1,true]);await pic(w+'-done');
      assert.equal(await ev('!!(G.inp.hold||G.inp.run||G.inp.pd||document.querySelector("#pad .on"))'),false);
      await tap('data-repeat');assert.deepEqual(await state(),[false,1,false]);
      await pause();await tap('data-v');await choose(3);
      // A fully charged hit is not a normal heavy.
      await press(1.55,2.25);assert.deepEqual(await state(),[false,1,false]);
      await pause();await tap('data-restart');await press(.33,2.9);
      assert.deepEqual(await state(),[true,2,true]);
      await tap('data-next');assert.equal(await ev('G.run.rush.lesson.i'),4);
      await press(.32,2.3);assert.deepEqual(await state(),[false,2,false]);
      await pause();await tap('data-v');await choose(0);await press(.07,1.7);
      assert.deepEqual(await state(),[false,2,false]);
      await pause();await tap('data-v');await choose(9);await press(.06,3.4);
      assert.deepEqual(await state(),[true,3,true]);await tap('data-free');
      assert.equal(await ev(()=>{const {rush:s}=G.run;return !s.lesson&&s.i===4&&s.spar&&s.foe.def===s.partner&&s.foe.poM<999&&!s.done.some(Boolean)}),true);
      await pause();await tap('data-v');
      assert.equal(await ev('document.querySelectorAll("#scr .ml .done").length'),3);
      await tap('data-b');await tap('data-q');
      console.log(w+'×'+h,left?'mirrored':'normal',slide?'sweep':'release + tap','ok')
    }
    await tap('data-go');await play(1.5);await ev(()=>G.ui.pause());await tap('data-v');
    assert.equal(await ev(()=>document.querySelectorAll('[data-learn]').length),0);
    assert.equal(await ev(()=>document.querySelectorAll('.ml p').length),10);
    assert.deepEqual(errors,[]);console.log('ok, ordinary road has a read-only move list')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
