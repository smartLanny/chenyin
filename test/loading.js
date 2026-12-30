// GPU=1 node test/loading.js. Stall the big stylesheet, then withhold critical files one at a time.
const {listen}=require('./serve'),{launch}=require('./browser'),pw=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const engine=process.env.ENGINE||'chromium',b=engine==='chromium'?await launch():await pw[engine].launch(),s=await listen();
 let resume;
 try{
  const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:engine!=='firefox'});
  const url=s.url+'?cold',errors=[];
  const stall=new Promise(ok=>{resume=ok});
  let block='',fonts=0;
  await p.route('**/fonts.css?*',async route=>{
    if(++fonts===1)await stall;
    if(block==='fonts.css')return route.abort();
    await route.continue()
  });
  for(const name of ['style.css','main.js'])await p.route('**/'+name+'?*',r=>block===name?r.abort():r.continue());
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
    window.steps=[];
    new MutationObserver(changes=>{
      for(const c of changes)if(c.target.matches('#load .bar i')){
        const m=c.target.style.transform.match(/^scaleX\(([^)]+)\)/);
        if(m)steps.push(+m[1])
      }
    }).observe(document,{subtree:true,attributes:true,attributeFilter:['style']})
  });
  const ready=async()=>{
    await p.waitForFunction(()=>typeof G!=='undefined'&&G.ready&&!G.dead&&
      +getComputedStyle(document.querySelector('#load')).opacity===0,null,{timeout:60000});
    const a=await p.evaluate(()=>{G.manual=true;return steps});
    assert.ok(a.length&&a.at(-1)===1&&a.every((n,i)=>!i||n>=a[i-1]),a.join())
  };
  await p.goto(url,{waitUntil:'commit'});
  await p.waitForFunction(()=>typeof G!=='undefined'&&G.scene&&document.getElementById('bookface')&&
    !document.getElementById('bookface').sheet,null,{timeout:15000});
  assert.equal(fonts,1);assert.ok(await p.locator('#load .loadbell').isVisible());
  resume();await ready();
  assert.equal(fonts,1);
  assert.ok(await p.evaluate(()=>['CY','CYT'].every(name=>[...document.fonts].some(f=>f.family===name&&f.status==='loaded'))));
  assert.ok(await p.evaluate(()=>{G.newRoad('xun').souls=731;G.save();return JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun.souls===731}));
  for(const name of ['main.js','style.css']){
    block=name;await p.goto(url,{waitUntil:'domcontentloaded'});
    const retry=p.locator('#load.dead button');
    await retry.waitFor({timeout:5000});
    await p.setViewportSize({width:568,height:270});
    const box=await retry.boundingBox();
    assert.ok(box&&box.y>=0&&box.y+box.height<=270);
    block='';
    await Promise.all([p.waitForNavigation({waitUntil:'commit'}),retry.tap({timeout:5000})]);
    await ready();
    assert.equal(await p.evaluate(()=>G.sv.road.xun.souls),731)
  }
  // The system typeface is still usable if the font request fails.
  block='fonts.css';await p.goto(url,{waitUntil:'domcontentloaded'});await ready();
  assert.equal(await p.evaluate(()=>G.sv.road.xun.souls),731);assert.deepEqual(errors,[]);
  console.log(engine,'slow and missing fonts, early paint, progress, script and style retry, save intact')
 }finally{resume?.();await b.close();s.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
