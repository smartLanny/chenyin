// Walkable destinations must survive moving the ink. Run with GPU=1, optional PIC=1 or ENGINE=webkit.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const desk=!!process.env.DESK;
  const r=await start({w:568,h:320,desk}),{p,b,go,run,ev}=r,errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  const tap=q=>p.locator(q).first()[desk?'click':'tap']({timeout:5000});
  const button=k=>tap('[data-chart="'+k+'"]');
  const shot=async k=>{if(process.env.PIC)await r.shot('sheet-'+k)};
  const state=()=>ev(()=>{
    const c=document.getElementById('mapc'),{frame:v,aim,key,marks,full}=c.atlas;
    const on=marks.filter(m=>!m.off).map(m=>m.key);
    return {v,on,key,full,aim:[aim.key,aim.x,aim.y,aim.z,aim.route?.total??null],scroll:document.getElementById('scr').scrollTop}
  });
  const choose=async k=>{
    const pos=await ev(k=>{
      const c=document.getElementById('mapc'),a=c.atlas,m=a.marks.find(m=>m.key===k),r=c.getBoundingClientRect();
      if(!m||m.off)return;
      return [r.x+r.width*m.a/a.w,r.y+r.height*m.b/a.h]
    },k);
    assert(pos,k+' off screen');
    if(desk)await p.mouse.click(...pos);else await p.touchscreen.tap(...pos);
    assert.equal((await state()).key,k)
  };
  const audit=async(w,h)=>{
    await p.setViewportSize({width:w,height:h});
    const result=await ev(()=>{
      G.ui.fit();G.resize();
      const c=document.getElementById('mapc'),{marks,w,h}=c.atlas,s=document.getElementById('scr'),bad=[];
      for(const [i,m]of marks.entries()){
        if(m.off||!(m.a>m.wide+10&&m.a<w-m.wide-10&&m.b>17&&m.b<h-17))bad.push(m.key);
        for(const n of marks.slice(i+1))if(Math.abs(m.a-n.a)<m.wide+n.wide+4&&Math.abs(m.b-n.b)<20)bad.push([m.key,n.key])
      }
      if(s.scrollHeight>s.clientHeight+1||s.scrollWidth>s.clientWidth+1)bad.push('scroll');
      return {bad,count:marks.length}
    });
    assert.deepEqual(result.bad,[]);return result.count
  };
  try{
    await go('xun',{tut:99,gate:true,bells:{quay:1},boss:{mu:1},swallow:1});
    await run(.7);
    await ev(()=>{
      const M=G.run;G.P.reset(-3.3,1,91.73,Math.PI);G.snapCam();
      M.seen.clear();Object.assign(M.R,{all:false,sa:{yi:1,quay:1,market:1},sb:{},
        drop:{x:-3.1,y:1,z:93.3,n:150,city:'que'}});
      G.ui.map()
    });
    const base=await state();assert(base.v.s>base.v.min*2);
    assert(!base.on.includes('area/hub'));
    await audit(568,320);await shot('drop');
    for(const k of ['bell/quay','drop','bell/quay','drop'])await choose(k);
    await button('fit');const full=await state();
    assert(full.full&&full.v.s===full.v.min);assert.deepEqual(full.on,base.on);
    await button('fit');await choose('area/market');
    const first=await state();assert(first.aim[4]>30);
    await button('plus');const zoomed=await state();
    assert(zoomed.v.s>first.v.s);assert.deepEqual(zoomed.aim,first.aim);
    const bounds=await p.locator('#mapc').boundingBox(),x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2;
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+61,y+59,{steps:6});await p.mouse.up();
    const moved=await state();
    assert(first.v.x-moved.v.x>4&&first.v.y-moved.v.y>4);
    assert.deepEqual(moved.aim,first.aim);
    await button('fit');assert.equal((await state()).v.s,first.v.s);
    // A real wheel should move the scene about the pointer. It must not scroll the page.
    if(desk||b.browserType().name()!=='webkit'){
      await p.mouse.move(x+26,y-19);await p.mouse.wheel(0,-118);
      await p.waitForFunction(n=>document.getElementById('mapc').atlas.frame.s>n,first.v.s,{timeout:4000});
      const wheel=await state();assert(wheel.v.x>first.v.x&&wheel.v.y<first.v.y);assert.equal(wheel.scroll,0);
      await button('fit')
    }
    if(!desk&&b.browserType().name()==='chromium'){
      const cdp=await p.context().newCDPSession(p);
      const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
      const points=d=>[{id:3,x:x-d,y},{id:4,x:x+d,y}];
      await touch('touchStart',points(25));
      for(const d of [36,45,53,64])await touch('touchMove',points(d));
      await touch('touchEnd',[]);
      const pinch=await state();
      assert(pinch.v.s>first.v.s*2);assert.deepEqual(pinch.aim,first.aim);
      await touch('touchStart',[{id:1,x,y}]);await touch('touchMove',[{id:1,x,y:y+87}]);await touch('touchEnd',[]);
      const dragged=await state();assert(pinch.v.y>dragged.v.y+2);
      assert.deepEqual(dragged.aim,first.aim);
      await button('fit');await choose('drop');await choose('area/market');
      await cdp.detach()
    }
    await tap('#mapPin');
    assert.deepEqual(await ev(()=>{const a=G.run.way;return [a.key,a.x,a.y,a.z,a.route?.total]}),first.aim);
    await ev(()=>{const R=G.run.R;R.all=true;R.boss={};G.ui.map()});
    for(const [w,h]of [[320,568],[568,320],[390,844],[844,390],[1024,768],[1366,768],[844,390],[568,320]]){
      const n=await audit(w,h);console.log(w,h,n);assert(n>=22)
    }
    const all=await state();await shot('full');
    for(const k of all.on)await choose(k);
    await button('fit');assert((await state()).on.length<all.on.length);
    for(let i=0;i<all.on.length;i++){
      await tap('[data-cycle="1"]');const m=await state();
      assert(m.on.includes(m.key),m.key)
    }
    await button('fit');await choose('bell/quay');await tap('[data-c]');
    assert(await ev(()=>!G.paused&&G.run.way.key==='area/market'&&G.run.R.drop.n===150));
    assert.deepEqual(errors,[]);console.log('ok · separate pins, full sheet, zoom, pan, cycle and same route')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
