// GPU=1 node test/arc.js   BASE=1 prints the old close-pass pitch jumps.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({w:844,h:390}),p=r.p,c=await p.context().newCDPSession(p);
 const touch=(type,x)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:x?[{x,y:292.5,id:1}]:[]});
 try{
  await r.ev(()=>{G.time=0});
  for(const rate of [30,60,90]){
   await r.ev(async()=>{
    Math.random=RNG(47);G.keyIn.clear();await G.startRush('xun','hounds');
    G.ui.fit();G.resize();
   });
   const step=(i0,i1)=>r.ev(([i0,i1,hz])=>{
    const render=G.render,q=G.cam.quaternion,v=V3(),p=G.P;
    const inside=(a,y)=>{v.set(a.x,a.ly+y,a.z).project(G.cam);return v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1};
    let old,max=0,off=0,near=Infinity;
    G.render=()=>{};
    try{for(let i=i0;i<i1;i++){
     Math.random=RNG(47*65536+i*137);G.frame(1/hz);
     const pitch=Math.asin(2*(q.w*q.x-q.y*q.z));
     if(old!=null)max=Math.max(max,Math.abs(pitch-old)*180/Math.PI);
     old=pitch;
     const a=p.lock;
     if(!a||a.id!=='er'||!inside(a,a.lkY||1.15*a.s)||!inside(p,1.15))off++;
     if(a)near=Math.min(near,Math.hypot(a.x-p.x,a.z-p.z));
    }}finally{G.render=render}
    return {max,off,near}
   },[i0,i1,rate]);
   const t=Math.round(.42*rate);
   await step(0,t);await touch('Start',91);await touch('Move',145);
   const s=await step(t,Math.round(1.6*rate));await touch('End');
   console.log(rate,s);assert.equal(s.off,0);assert.ok(s.near<4);
   if(!process.env.BASE)assert.ok(s.max<5,'one-frame pitch jump at '+rate+' Hz');
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
