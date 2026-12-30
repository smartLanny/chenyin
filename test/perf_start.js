// Time a real cold start, including an immediate tap while the title is still warming. GPU=1 for local hardware.
const {launch}=require('./browser'),{listen,BASE}=require('./serve');
const assert=require('node:assert/strict');
(async()=>{
  const s=process.env.PORT?null:await listen(),b=await launch(),bad=[];
  try{
    const p=await b.newPage({viewport:process.env.WIDE?{width:844,height:390}:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:+process.env.DPR||1});
    p.on('pageerror',e=>bad.push(e.message));p.on('console',m=>{if(m.type()==='error')bad.push(m.text().slice(0,300))});
    const now=()=>Math.round(performance.now()),t0=now();
    await p.goto(s?s.url:'http://localhost:'+process.env.PORT+BASE);
    await p.waitForFunction('G.ready===true',null,{timeout:90000});
    const t1=now(),warm=await p.evaluate(()=>G.warmed);
    console.log('ready ms',t1-t0,'warm',warm);
    await p.tap('[data-a=sel]');await p.tap('#scr [data-go]');
    const t2=now();
    await p.waitForFunction('G.mode==="game"&&G.P&&G.P.hp>0',null,{timeout:90000});
    const t3=now(),left=await p.evaluate(()=>G.warmLeft());
    console.log('enter ms',t3-t1,'after tap ms',t3-t2,'total ms',t3-t0,'left',left);
    assert.equal(left,0);assert.ok(warm.done+warm.left>0);assert.deepEqual(bad,[]);
  }finally{await b.close();if(s)s.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
