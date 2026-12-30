// GPU=1 PIC=1 node test/focus.js. Same color and depth, three aperture sizes.
// Compare the final pass in isolation so TAA jitter cannot create a false win.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:844,h:390,desk:true,engine:process.env.ENGINE}),{p,ev,run}=r,errors=[];
  const tap=k=>p.locator('.camera [data-'+k+']').first().click({timeout:4000});
  const draw=()=>ev(()=>{for(let i=0;i<10;i++)G.frame(1/60,true)});
  const scene=()=>ev(()=>[G.time,G.P.hp,G.P.t,G.P.state,G.run.boss.hp,G.run.boss.t,G.run.time,G.P.lock?.id,localStorage.getItem('chenyin.save.v2')]);
  const pic=async name=>{if(process.env.PIC)await r.shot('lens-'+name)};
  p.on('pageerror',e=>errors.push(e.message.slice(0,200)));
  p.on('console',m=>{if(/SHADER|VALIDATE_STATUS|INVALID_FRAMEBUFFER_OPERATION/.test(m.text()))errors.push(m.text().slice(0,250))});
  try{
    await r.go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1,hub:1}});await run(1);
    await ev(()=>{G.P.reset(0,12,10,Math.PI);G.snapCam();G.run.startBoss('mu');G.setLock(G.run.boss)});
    await run(1.45,60);await ev(()=>G.P.attack());await run(.23,60);
    await ev(()=>G.ui.pause());await p.locator('#scr [data-photo]').click();await tap('center');await draw();
    const base=await scene(),programs=await ev(()=>G.r.info.programs.length);
    assert.ok(await ev(()=>G.photo.lens===null));await pic('sharp');
    await tap('depth');await draw();await pic('soft');
    const light=await ev(()=>G.photo.lens.plane.z);
    await tap('depth');await draw();await pic('strong');
    const stats=await ev(light=>{
      const r=G.r,g=r.getContext(),w=g.drawingBufferWidth,h=g.drawingBufferHeight;
      const lens=G.photo.lens,v=lens.plane,range=v.z,render=r.render;
      let layers;
      r.render=function(scene,cam){
        if(this.getRenderTarget())return render.call(this,scene,cam);
        try{
          layers=[0,light,range].map(x=>{
            v.z=x;render.call(this,scene,cam);
            const pixels=new Uint8Array(w*h*4);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,pixels);
            return pixels
          })
        }finally{v.z=range}
      };
      try{G.render()}finally{r.render=render}
      const [a,b,c]=layers,energy=[0,0,0];let detail=0,kept=0,change=0,total=0;
      for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
        const i=(w*y+x)*4;
        const delta=Math.abs(c[i]-a[i])+Math.abs(c[i+1]-a[i+1])+Math.abs(c[i+2]-a[i+2]);
        const edge=q=>Math.abs(q[i+1]-q[i+5])+Math.abs(q[i+1]-q[i-3])+Math.abs(q[i+1]-q[i+1+4*w])+Math.abs(q[i+1]-q[i+1-4*w]);
        if(y>.65*h){
          total++;if(delta>=6)change++;
          energy[0]+=edge(a);energy[1]+=edge(b);energy[2]+=edge(c)
        }
        if(x>.42*w&&x<.58*w&&y>.22*h&&y<.78*h&&edge(a)>24){
          detail++;if(!delta)kept++
        }
      }
      return {error:g.getError(),w,h,light,range,energy,change,total,detail,kept}
    },light);
    console.log('aperture',stats);assert.equal(stats.error,0);assert.ok(stats.light>0&&stats.range>stats.light);
    const [a,b,c]=stats.energy;
    assert.ok(stats.change>.01*stats.total&&a>b&&b>c&&c<a*.92,'background still sharp');
    assert.ok(stats.detail>250&&stats.kept>stats.detail*.35,'lost sharp detail on the subject');
    for(const target of ['rival','pair']){
      await tap('center');await draw();await pic(target);
      assert.ok(await ev(()=>{
        const c=G.cam,{x,y}=G.photo.lens.plane,d=y/(1/c.near-1/c.far);
        return Number.isFinite(d)&&d>c.near&&Math.abs(x+d/c.far-1)<1e-5
      }))
    }
    await tap('tone');await tap('shot');
    await p.waitForFunction(()=>G.photo?.preview&&document.querySelector('.proof img').naturalWidth>0,null,{timeout:20000});
    await pic('print');assert.ok(await ev(()=>document.querySelector('.proof img').naturalWidth>=1200));
    await tap('again');await p.setViewportSize({width:320,height:568});
    await ev(()=>{G.ui.fit();G.resize()});await draw();await pic('320');
    assert.deepEqual(await ev(()=>[...document.querySelectorAll('.filmBar button')].filter(b=>{
      const line=document.createRange();line.selectNodeContents(b);
      return b.scrollWidth>b.clientWidth+1||line.getClientRects().length!==1
    }).map(b=>b.textContent)),[]);
    await tap('depth');assert.equal(await ev(()=>G.photo.lens),null);
    await tap('depth');await tap('reset');assert.equal(await ev(()=>G.photo.lens),null);
    await tap('b');assert.deepEqual(await scene(),base);
    assert.ok(await ev(n=>G.r.info.programs.length<=n,programs));
    await ev(()=>{G.sv.aa=0;G.applyQ()});await p.locator('#scr [data-photo]').click();await draw();
    assert.equal(await p.locator('.camera [data-depth]').count(),0);await tap('b');
    assert.deepEqual(errors,[]);console.log('focus ok')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
