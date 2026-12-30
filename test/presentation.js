// GPU=1 DPR=2 Q=2 node test/presentation.js [seconds per setting]
// Isolate browser scheduling, presenting the canvas, game logic and drawing.
// CPU time only covers submitting commands. A fast queue can still be waiting for a slow display.
'use strict';
const {launch}=require('./browser'),{listen}=require('./serve');
const seconds=+(process.argv[2]||4),dpr=+(process.env.DPR||2),quality=+(process.env.Q||2);
const mode=process.env.PARTS?.split(',')||['blank','paint','paused','logic','ui','clear','draw','full','hidden','full','paused'];
const engine=process.env.ENGINE||'chromium';
const desk=!!process.env.DESK||engine==='firefox',viewport=process.env.WIDE?{width:844,height:390}:{width:390,height:844};
const sample=({what,seconds})=>new Promise(resolve=>{
  let task=()=>{},end=()=>{};
  if(what==='paint'){
    const canvas=document.createElement('canvas');
    document.body.style.margin='0';document.body.append(canvas);
    canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;
    canvas.style.cssText='width:100%;height:100%;display:block';
    const gl=canvas.getContext('webgl2');
    task=t=>{gl.clearColor(t%1200/1200,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)};
    end=()=>{gl.getExtension('WEBGL_lose_context')?.loseContext();canvas.remove()}
  }else if(what!=='blank'){
    const r=G.r,can=r.domElement,render=G.render,tick=G.ui.tick;
    if(what==='logic'||what==='ui')G.render=()=>{};
    if(what==='logic')G.ui.tick=()=>{};
    if(what==='hidden')can.style.display='none';
    if(what==='clear')task=t=>{r.setClearColor((t%1000|0)*8192);r.clear()};
    else if(what==='draw')task=()=>G.render();
    else if(what!=='paused')task=()=>G.frame(1/60,true);
    end=()=>{can.style.display='';G.render=render;G.ui.tick=tick}
  }
  const sample=[],wall=[],work=[],delay=[];
  const start=performance.now()+480;
  let last=0,old=0;
  const num=x=>+x.toFixed(2);
  const dist=a=>{
    a.sort((x,y)=>x-y);
    return [0,.5,.95,1].map(p=>num(a[Math.floor((a.length-1)*p)]))
  };
  function frame(t){
    const now=performance.now();
    task(t);
    const ms=performance.now()-now;
    if(now>=start&&last>=start){sample.push(t-old);wall.push(now-last);work.push(ms);delay.push(now-t)}
    if(now<start+seconds*1000||!sample.length){last=now;old=t;requestAnimationFrame(frame);return}
    end();const fps=num(1000*sample.length/wall.reduce((a,b)=>a+b));
    resolve({fps,n:sample.length,tick:dist(sample),wall:dist(wall),submit:dist(work),delay:dist(delay)})
  }
  requestAnimationFrame(frame)
});
(async()=>{
  const s=await listen();let b;
  try{
    b=engine==='chromium'?await launch():await require('playwright-core')[engine].launch();
    const c=await b.newContext({viewport,deviceScaleFactor:dpr,hasTouch:!desk,isMobile:!desk}),p=await c.newPage();
    await p.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><body></body>');
    p.on('pageerror',e=>{console.error(e);process.exitCode=1});
    console.log({seconds,viewport,dpr,desk,quality,engine,browser:b.version()});
    let ready=false;
    for(const what of mode){
      if(!ready&&what!=='blank'&&what!=='paint'){
        await p.goto(s.url);
        await p.waitForFunction('G.ready',null,{timeout:90000});
        console.log('screen',await p.evaluate(async q=>{
          G.manual=true;G.sv.q=q;G.applyQ();
          Object.assign(G.newRoad('xun'),{intro:2,tut:99,bells:{quay:1,market:1},bell:'market',gate:true});
          await G.ui.start('xun');G.P.reset(0,2,45,Math.PI);G.P.inv=999;G.snapCam();
          for(let i=0;i<45;i++)G.frame(1/60);
          const gl=G.r.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
          return [G.W,G.H,gl.drawingBufferWidth,gl.drawingBufferHeight,ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)]
        },quality));ready=true
      }
      const result=await p.evaluate(sample,{what,seconds});
      console.log(what,JSON.stringify(result))
    }
  }finally{await b?.close();s.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
