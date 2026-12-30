// GPU=1 node test/short_touch.js. Exercise real touch while a landscape browser has its bars open.
// WebKit and Firefox cover native taps. Playwright exposes raw multi-touch only in Chromium.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:568,h:220}),{p,run,ev}=r,cdp=(process.env.ENGINE||'chromium')==='chromium'?await p.context().newCDPSession(p):null;
  const T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
  const at=async id=>{const b=await p.locator('#'+id).boundingBox();return[b.x+b.width/2,b.y+b.height/2]};
  const press=async id=>{
    const q=await at(id);
    if(cdp){await T('touchStart',[...q,5]);await run(.05);await T('touchEnd')}
    else await p.touchscreen.tap(...q);
    await run(.08)
  };
  const tap=k=>p.locator('#scr ['+k+']').first().tap({timeout:4000});
  const screen=async(w,h,insets=[44,44,6,10])=>{
    await p.setViewportSize({width:w,height:h});
    await ev(a=>{['sl','sr','st','sb'].forEach((k,i)=>document.documentElement.style.setProperty('--'+k,a[i]+'px'));G.ui.fit();G.resize()},insets);
    await run(.1)
  };
  const check=async(w,h,insets)=>{
    await screen(w,h,insets);
    const errors=await ev(([l,r,t,b])=>{
      const boxes=[],bad=[];
      for(const e of document.querySelectorAll('#pad .k,#stick,#bPack,#bPause,#ctx.on')){
        const {x,y,width:w,height:h}=e.getBoundingClientRect(),id=e.id,cx=x+w/2,cy=y+h/2;
        if(w<43||h<43||x<l-.1||y<t-.1||x+w>innerWidth-r+.1||y+h>innerHeight-b+.1)bad.push([id,'edge',x,y,w,h]);
        const hit=document.elementFromPoint(cx,cy);
        if(id==='stick'?hit?.id!=='touch':!e.contains(hit))bad.push([id,'blocked',hit?.id]);
        // Menu buttons have square hit boxes. Circles and pills have rounded corners.
        const rad=e.matches('#bPack,#bPause')?0:Math.min(w,h)/2,dx=w/2-rad,dy=h/2-rad;
        for(const z of boxes){
          const gap=Math.hypot(Math.max(0,Math.abs(z.cx-cx)-dx-z.dx),Math.max(0,Math.abs(z.cy-cy)-dy-z.dy));
          if(gap<z.rad+rad-.1)bad.push([id,'overlap',z.id])
        }
        boxes.push({id,cx,cy,rad,dx,dy})
      }
      if(boxes.length!==10)bad.push(['count',boxes.length]);
      return bad
    },insets||[44,44,6,10]);
    assert.deepEqual(errors,[],w+'x'+h+' '+JSON.stringify(errors))
  };
  try{
    await p.waitForFunction(()=>getComputedStyle(document.getElementById('load')).opacity==='0');
    await screen(390,844,[0,0,0,0]);await tap('data-a=set');await tap('data-touch');
    await screen(568,220);await tap('data-swap=a');
    await screen(390,844,[0,0,0,0]);await screen(568,220);await tap('data-swap=d');
    await tap('data-t=left][data-i="1"');await tap('data-t=size][data-i="2"');
    const small=await ev(()=>Math.min(...[...document.querySelectorAll('.mock button')].map(b=>b.getBoundingClientRect().width)));
    await tap('data-apply');await p.reload();await p.waitForFunction(()=>G.ready);await ev(()=>{G.manual=true});
    const saved={left:true,layout:'dasuhl',size:2,alpha:2,look:100};
    assert.deepEqual(await ev(()=>G.touchControls),saved);
    await r.go('shi',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(1.6);
    await ev(()=>{for(const a of [...G.actors])if(a.mon)a.remove();G.threat=()=>0});
    for(const left of [true,false]){
      await ev(left=>{
        Object.assign(G.touchControls,{left,layout:left?'dasuhl':'adsuhl'});G.ui.fitTouch();
        const b=G.bells.find(b=>b.id==='quay');G.P.reset(b.x+1.2,b.y,b.z,0);G.snapCam()
      },left);
      await run(.4);
      const flat=[0,0,0,0];
      for(const [w,h,a]of [
        [568,210,[44,44,6,21]],[568,220],[568,240],[568,255],[667,235,[59,0,0,21]],[480,210,flat],
        [568,260],[568,286,flat],[568,287,flat],[568,310,[44,44,0,21]],[568,319,[44,44,6,21]],
        [414,319],[568,320],[568,320,flat],[844,390]
      ])await check(w,h,a);
      await screen(568,220);
      if(process.env.PIC)await r.shot('short-'+(left?'left':'right'));
      await press('ctx');await run(1);assert(await ev(()=>G.paused&&!!document.querySelector('#scr.on')));
      await ev(()=>{G.ui.close();G.P.reset(-35.5,1,57,Math.PI);G.snapCam()});await run(.5);
      const a=await at('kA'),d=await at('kD'),[x,y]=await at('stick');
      assert(left?d[0]<a[0]&&a[0]<284&&x>284:d[0]<a[0]&&a[0]>284&&x<284);
      if(cdp){
        await T('touchStart',[x,y,1]);await T('touchMove',[x,y-54,1]);await run(.4);
        assert(Math.abs(await ev(()=>G.inp.mz))>.8);
        await T('touchStart',[x,y-54,1],[...a,2]);await run(.5,60);assert.equal(await ev(()=>G.P.state),'charge');
        await T('touchMove',[x,y-54,1],[...d,2]);await run(.08,60);assert.equal(await ev(()=>G.P.state),'evade');
        await T('touchEnd');await run(1.4);
        assert.deepEqual(await ev(()=>[G.inp.mx,G.inp.mz,G.inp.hold,G.inp.run]),[0,0,0,0]);
      }
      await press('kA');assert(await ev(()=>G.P.state==='atk'&&G.P.tag==='L'));await run(1.2);
      await press('kD');assert.equal(await ev(()=>G.P.state),'evade');await run(1.4);
      if(cdp){
        await T('touchStart',[...await at('kS'),5]);await run(.4);assert.equal(await ev(()=>G.P.state),'guard');
        await T('touchEnd');await run(.4);
      }else{
        // Both events can fall between frames. Check the raised input in the handler, then its release.
        await ev(()=>{window.raised=false;document.getElementById('kS').addEventListener('pointerdown',()=>{window.raised=G.inp.sk},{once:true})});
        await press('kS');assert(await ev(()=>window.raised&&!G.inp.sk&&G.P.state==='free'));await run(.7)
      }
      await ev(()=>{G.P.hp=40});await press('kH');await run(1.4);assert(await ev(()=>G.P.hp>80));
      await ev(()=>{G.P.res=100});await press('kU');assert(await ev(()=>G.P.state==='atk'&&G.P.tag==='U'));await run(2.6);
      await ev(()=>{
        const a=G.P;a.reset(-35.5,1,57,Math.PI);G.snapCam();
        const f=new G.Actor('husk',{x:a.x,y:a.y,z:a.z-2,yaw:0,seed:9});
        f.ai={tick(){},next(){},reset(){},notice(){},hitBy(){},q:[]};f.act=true;G.setLock(null)
      });
      await press('kL');assert.equal(await ev(()=>G.P.lock?.id),'husk');
      await press('kL');assert(await ev(()=>!G.P.lock));
      // A tap 6px inside either menu icon used to lock the target even when both centers worked.
      if(!left){
        await screen(568,260);
        for(const [id,dx,panel]of [['bPack',6,'.slots'],['bPause',-6,'[data-c]']]){
          const [x,y]=await at(id);await p.touchscreen.tap(x+dx,y);await run(.15);
          assert(await ev(s=>G.paused&&!G.P.lock&&!!document.querySelector('#scr '+s),panel),id);
          await ev(()=>G.ui.close());await run(.2)
        }
        await screen(568,220)
      }
      await ev(()=>{for(const a of [...G.actors])if(a.mon)a.remove()});
      if(cdp){
        // Releasing the menu finger while the other thumb stays on the stick still opens the pack.
        await T('touchStart',[x,y,1]);await T('touchMove',[x,y-54,1]);await run(.2);
        const pack=[...await at('bPack'),2];
        await T('touchStart',[x,y-54,1],pack);await T('touchEnd',pack);await run(.1);
        await T('touchEnd');assert(await ev(()=>G.paused&&!!document.querySelector('#scr .slots')));
      }else{await press('bPack');assert(await ev(()=>G.paused&&!!document.querySelector('#scr .slots')))}
      await ev(()=>G.ui.close());await run(.2);
      await press('bPause');assert(await ev(()=>G.paused&&!!document.querySelector('#scr [data-c]')));
      await ev(()=>G.ui.close());await run(.2);
      const before=await at('kA');
      await screen(568,260);await screen(844,390);await screen(390,844,[0,0,0,0]);await screen(568,220);
      assert.deepEqual(await at('kA'),before)
    }
    // The locked boat has a longer prompt than the bell. It still has to leave the stick free.
    await ev(()=>{G.P.reset(-4,.4,109.4,0);G.snapCam()});await run(.7);
    assert(await ev(()=>G.run.ctx?.k==='boat'&&!G.run.ctx.f));
    for(const [w,h,a]of [[414,210,[44,44,6,21]],[568,319,[44,44,0,21]]]){
      await check(w,h,a);
      assert(await ev(()=>{
        const el=document.getElementById('ctx'),r=new Range();r.selectNodeContents(el);
        return r.getClientRects().length<=2
      }),'boat prompt wraps outside the button')
    }
    assert(small>=27,'swap targets too small');
    assert.deepEqual(await ev(()=>G.sv.touch),saved);
    console.log('ok short landscape, safe edges, both hands, swap, reload, six keys, bell, pack, pause',cdp?'and stick, slide':'(native taps)')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
