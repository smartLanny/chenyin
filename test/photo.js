// GPU=1 PIC=1 node test/photo.js. Capture a real PNG without the HUD. A paused attack must resume with the same state.
const {start}=require('./n'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
  const r=await start({desk:!!process.env.DESK}),{p,ev,run}=r,errors=[];
  const tap=k=>p.locator('#scr [data-'+k+']').first().click({timeout:4000});
  const pic=async f=>{if(process.env.PIC)await r.shot('photo-'+f)};
  const view=()=>ev(()=>[...G.cam.position.toArray(),...G.cam.quaternion.toArray(),G.cam.fov,G.cam.near,...G.fin.uniforms.tintH.value.toArray(),G.fin.uniforms.desat.value]);
  const state=()=>ev(()=>[G.time,G.P.hp,G.P.state,G.P.t,G.P.stam,G.run.boss.hp,G.run.boss.t,G.run.boss.state,G.run.time,G.P.lock?.id]);
  const draw=()=>ev(()=>{for(let i=0;i<4;i++)G.frame(1/60,true)});
  const resize=async(width,height)=>{await p.setViewportSize({width,height});await ev(()=>{G.ui.fit();G.resize()});await draw()};
  const save=async f=>{
    const dim=await ev(()=>[G.r.domElement.width,G.r.domElement.height,G.rt.main.width,G.rt.main.height]);
    await tap('shot');await p.waitForFunction(()=>G.photo?.preview&&document.querySelector('.proof img')?.naturalWidth>0,null,{timeout:12000});
    await pic(f+'-proof');
    const [w,h,colors]=await ev(()=>{
      const img=document.querySelector('.proof img'),canvas=document.createElement('canvas');
      canvas.width=48;canvas.height=48;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,48,48);
      return [img.naturalWidth,img.naturalHeight,new Set(ctx.getImageData(0,0,48,48).data).size]
    });
    const [file]=await Promise.all([p.waitForEvent('download',{timeout:5000}),tap('download')]);
    assert.match(file.suggestedFilename(),/^沉音-.*\.png$/);
    const bytes=fs.readFileSync(await file.path());assert.equal(bytes.subarray(1,4).toString(),'PNG');
    assert.deepEqual([w,h],[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
    assert.ok(w*h>8e5&&colors>80,JSON.stringify({w,h,colors}));console.log(f,'png',w,h,colors,bytes.length);
    if(process.env.PIC)fs.writeFileSync(path.join(__dirname,'../tmp/photo-'+f+'.png'),bytes);
    await tap('again');assert.equal(await ev('G.photo.preview'),false);
    assert.deepEqual(await ev(()=>[G.r.domElement.width,G.r.domElement.height,G.rt.main.width,G.rt.main.height]),dim)
  };
  p.on('pageerror',e=>errors.push(e.message.slice(0,170)));
  try{
    await r.go('xun',{tut:99,bell:'quay',bells:{quay:1,hub:1},gate:true});await run(1);
    await ev(()=>{G.P.reset(0,12,10,Math.PI);G.snapCam();G.run.startBoss('mu');G.setLock(G.run.boss)});
    await run(1.45,60);await ev(()=>G.P.attack());await run(.23,60);await draw();
    await ev(()=>G.ui.pause());const v0=await view(),s0=await state();
    await tap('photo');await draw();assert.equal(await ev('!!G.photo && G.paused'),true);
    await pic('start');await tap('center');await tap('tone');
    await p.mouse.move(90,365);await p.mouse.down();await p.mouse.move(246,351,{steps:10});await p.mouse.up();await draw();
    assert.notDeepEqual(await view(),v0);await pic('portrait');
    await tap('clean');assert.ok(await ev('G.photo.clean'));await p.mouse.click(95,274);assert.equal(await ev('G.photo.clean'),false);
    await save('portrait');await tap('reset');await draw();assert.deepEqual(await view(),v0.map((v,i)=>i===12?.05:v));
    await tap('center');await tap('center');await tap('tone');await tap('tone');await resize(844,390);
    const close=(await view()).slice(0,3);
    if(process.env.DESK){
      await p.mouse.move(164,218);
      await p.mouse.wheel(0,100);
      await p.waitForFunction(pos=>{G.frame(1/60,true);return G.cam.position.toArray().some((x,i)=>x!==pos[i])},close,{timeout:4000})
    }else await p.locator('#scr [data-range="1"]').tap({timeout:4000});
    await draw();assert.notDeepEqual((await view()).slice(0,3),close,'zoom out');
    await pic('boss');await save('boss');
    for(const [w,h] of [[320,568],[568,320],[375,667],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]]){
      await resize(w,h);const bad=await ev(()=>[...document.querySelectorAll('.camera button')].filter(b=>{
        const r=b.getBoundingClientRect();if(!r.width)return false;
        return r.x<0||r.y<0||r.right>innerWidth+.5||r.bottom>innerHeight+.5||document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')!==b
      }).map(b=>b.textContent));
      assert.deepEqual(bad,[],w+'x'+h)
    }
    assert.deepEqual(await state(),s0);await p.keyboard.press('Escape');assert.equal(await ev('G.photo===null&&G.paused'),true);
    assert.deepEqual(await view(),v0);assert.deepEqual(await state(),s0);
    await tap('c');await run(.2);assert.ok((await state())[0]>s0[0]);
    await p.keyboard.press('p');await draw();assert.ok(await ev('G.paused&&!!G.photo'));
    const first=await view();await p.keyboard.down('ArrowLeft');await draw();await p.keyboard.up('ArrowLeft');assert.notDeepEqual(await view(),first);
    await p.keyboard.press('h');await p.keyboard.press('Escape');assert.ok(await ev('!!G.photo&&!G.photo.clean'));
    await p.keyboard.press('Escape');assert.equal(await ev('!G.paused&&G.photo===null'),true);
    await ev(()=>G.startDrill('du'));await run(.75);await ev(()=>G.ui.pause());await tap('photo');await draw();await tap('b');
    assert.ok(await ev(()=>G.paused&&!!document.querySelector('.drills')));
    assert.deepEqual(errors,[]);console.log('photo ok')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
