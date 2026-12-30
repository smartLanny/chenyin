// Optional real-engine smoke test. Install the matching browsers with npx playwright-core install webkit firefox.
// node test/engines.js webkit firefox chromium
const {listen}=require('./serve'),{launch}=require('./browser'),pw=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../tmp');fs.mkdirSync(dir,{recursive:true});
async function play(url,id){
  const b=id==='chromium'?await launch():await pw[id].launch(),errors=[],warns=[];
  try{
    const touch=id!=='firefox';
    const ctx=await b.newContext({viewport:{width:390,height:844},...(touch?{hasTouch:true,isMobile:true}:{})});
    const p=await ctx.newPage(),ev=(f,a)=>p.evaluate(f,a),wait=f=>p.waitForFunction(f,null,{timeout:90000});
    const click=selector=>p.locator(selector).first()[touch?'tap':'click']({timeout:12000});
    const pic=label=>p.screenshot({path:path.join(dir,'engine-'+id+'-'+label+'.jpg'),quality:90});
    p.on('pageerror',e=>{const s=e.message.slice(0,300);errors.push(s);console.error('page',s)});
    p.on('console',e=>{
      const t=e.text().slice(0,300);
      if(e.type()==='error'){errors.push(t);console.error('console',t)}
      if(e.type()==='warning'&&warns.length<4)warns.push(t)
    });
    p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url().split('/').pop())});
    p.on('crash',()=>errors.push('page crashed'));
    await p.goto(url+(process.env.WARM?'':'?cold'));
    const ready=async()=>{
      await wait(()=>!!G.ready||!!G.dead);
      console.log(id,'boot',await ev(()=>[G.ready,G.dead,G.taa?.on,G.hdr,document.querySelector('#load p').textContent]));
      assert(await ev(()=>G.ready&&!G.dead));
      await wait(()=>G.SFXB&&getComputedStyle(document.querySelector('#load')).opacity==='0')
    };
    await ready();await pic('title');await click('[data-a=sel]');
    await wait(()=>G.mode==='select'&&document.querySelector('#scr [data-go]'));
    await click('#scr [data-go]');await wait(()=>G.mode==='game'&&G.P?.hp>0);
    await ev(()=>{
      G.manual=true;
      Object.assign(G.newRoad('xun'),{intro:2,tut:99,souls:780,bells:{quay:1},gate:true});
      G.ui.start('xun');
      window.advance=frames=>{
        const render=G.render;G.render=()=>{};
        try{for(let i=0;i<frames;i++)G.frame(1/60)}finally{G.render=render}
        for(let i=0;i<3;i++)G.frame(1/60)
      };
      advance(150)
    });
    const painted=await ev(()=>{
      const gl=G.r.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
      G.render();const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);
      let dark=0,lit=0;
      for(let i=0;i<a.length;i+=4){if(a[i]<65)dark++;if(a[i]>100)lit++}
      return {w,h,dark:dark/(w*h),lit:lit/(w*h),lost:gl.isContextLost(),gl:gl.getError()}
    });
    console.log(id,'world',painted);assert(!painted.lost&&!painted.gl&&painted.lit>.01&&painted.dark>.01);
    await pic('road');
    await p.keyboard.down('w');await ev(()=>advance(30));await p.keyboard.up('w');
    await p.keyboard.press('j');await ev(()=>advance(8));
    assert(await ev(()=>G.P.state==='atk'));
    await p.setViewportSize({width:844,height:390});
    await ev(()=>{G.ui.fit();G.resize();advance(60)});
    await p.keyboard.press('m');await pic('map');await click('[data-c]');
    await ev(()=>{G.run.save()});
    await p.reload();await ready();await click('[data-a=go]');await wait(()=>G.mode==='game'&&G.P?.hp>0);
    assert.equal(await ev(()=>G.run.R.souls),780);
    console.log(id,'warnings',warns.map(s=>s.slice(0,95)));
    assert.deepEqual(errors,[]);console.log('ok',id)
  }finally{await b.close()}
}
(async()=>{
 const srv=await listen(),ids=process.argv.slice(2);
 try{for(const id of ids.length?ids:['webkit','firefox']){
   try{await play(srv.url,id)}catch(e){console.error(id,e);process.exitCode=1}
 }}finally{srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
