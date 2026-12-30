// GPU=1 node test/reticle.js. A live opening against Er and a swipe to a dog.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),p=r.p;
 try{
  const send=await r.fingers(),touch=(type,x,y)=>send('touch'+type,type==='End'?[]:[{x,y,id:1}]);
  for(const [width,height] of [[390,844],[844,390]])for(const dog of [false,true]){
   await p.setViewportSize({width,height});
   await r.ev(async()=>{G.ui.fit();G.resize();await G.startRush('xun','hounds')});
   await r.run(.5);
   if(dog){
    const x=width*.7,y=height*.38;
    await touch('Start',x,y);await touch('Move',x+88,y);await touch('End')
   }
   const y=height*.75;
   await touch('Start',91,y);await touch('Move',91+(dog?-54:54),y);
   const s=await r.ev(()=>{
    const render=G.render,el=document.getElementById('lock'),v=V3();
    G.render=()=>{};let peak=0,missing=0,n=0,bar=0,tags=0;
    try{for(let i=0;i<42;i++){
     G.frame(1/30);
     const a=G.P.lock;if(!a)continue;
     const error=(e,y,pad=0)=>{
      v.set(a.x,a.ly+y,a.z).project(G.cam);
      const b=e.getBoundingClientRect(),x=(1+v.x)*innerWidth/2,h=(1-v.y)*innerHeight/2;
      return Math.hypot(x-b.x-b.width/2,h-b.y-pad*G.ui.k)
     };
     const d=error(el,a.lkY||1.15*a.s);
     if(v.z>=1||Math.abs(v.x)>1||Math.abs(v.y)>1)continue;
     n++;if(!Number(el.style.opacity))missing++;
     peak=Math.max(peak,d);
     if(a.def.quad){
      const tag=document.querySelector('#tags .tag');
      if(tag&&tag.style.display!=='none'){bar=Math.max(bar,error(tag,a.s*1.35,10));tags++}
     }
    }}finally{G.render=render}
    return {lock:G.P.lock?.id,n,missing,peak,tags,bar}
   });
   await touch('End');console.log(width,dog,s);
   assert.ok(s.n>15&&(!dog||s.tags>15));
   if(!process.env.BASE)assert.ok(!s.missing&&s.peak<.2&&s.bar<.2);
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
