// [TOUCH=1] [FPS=30] node test/first_hook.js — keep the first hook lesson tied to the guard himself.
const {start}=require('./n'),assert=require('node:assert/strict');
const touch=!!process.env.TOUCH,hz=+(process.env.FPS||30);
(async()=>{
 const r=await start(touch?{}:{w:960,h:570,desk:true}),{ev,p}=r;
 try{
  const press=(key,css)=>touch?p.locator(css).tap({timeout:3000}):p.keyboard.press(key);
  const prepare=async setup=>{
   await ev(()=>{G.setMode('title');G.sv.diff=1;G.ui.alive()});
   await r.go('jiang',{intro:1,inq:{l:1,les:{go:1,bs:1,at:1,ev:1,lo:1,lk:1}}});
   await ev(setup=>{
    window.foe=t=>G.run.foes.find(f=>f.o?.t===t).a;
    if(!setup)return;
    const [x,z,a,X,Z,other]=setup;
    G.P.reset(x,5.5,z,a);G.setLock(null);G.snapCam();
    foe('ward').reset(X,5.5,Z,a+Math.PI);
    if(other)foe('well').reset(...other);
    // Hold the two targets in place, leaving the real shot, landing checks and hit reactions intact.
    for(const t of ['ward','well'])foe(t).ai.tick=()=>{};
   },setup);
   await r.run(.7,hz)
  };
  const prompt=()=>ev(()=>document.querySelector('#hint.on')?.textContent||'');
  const hook=async()=>{
   await press('KeyL','#kS');
   return ev(hz=>{
    const p=G.P,g=foe('ward'),w=foe('well'),render=G.render;
    let ready=false,pull=false,other=false,hint=false;
    G.render=()=>{};
    try{for(let i=0;i<hz;i++){
     G.frame(1/hz);
     ready||=p.cnt>0;pull||=g.state==='leap';other||=w.state==='leap';
     hint||=document.querySelector('#hint.on')?.textContent===G.words('现在按红键反击')
    }}finally{G.render=render}
    if(hint!==pull)throw Error('counter hint did not match the pull');
    if(document.querySelector('#hint.on')?.textContent===G.words('现在按红键反击')&&p.cnt<=0)throw Error('hint outlived counter');
    return [ready,pull,other,!!G.run.R.inq.les.sk]
   },hz)
  };
  const room=[0,187,Math.PI,0,182.8];
  for(const [name,pos,want]of[
   ['miss',[3,189,0,-11,186.5],[false,false,false,false]],
   ['wrong target',[0,187,Math.PI,3.6,182.8,[0,5.5,183.5,0]],[true,false,true,false]],
   ['no ground',[3.52,185.7,Math.PI/2,4.34,185.7],[true,false,false,false]],
   ['near edge',[3.6,187,Math.PI,3.6,182.8],[true,true,false,true]],
   ['centre',room,[true,true,false,true]]
  ]){
   await prepare(pos);if(name!=='miss')assert.match(await prompt(),/拽/);
   const got=await hook();console.log(name,got);assert.deepEqual(got,want,name);
   if(want[1])assert.ok(await ev(()=>Math.abs(Math.hypot(G.P.x-foe('ward').x,G.P.z-foe('ward').z)-1.5)<.1))
  }
  // Let an unmodified guard kill her. The unsolved lesson should survive the return to the lamp.
  await prepare();
  for(let i=0;i<100&&!await ev(()=>G.P.dead);i++)await r.run(1,hz);
  assert.ok(await ev(()=>G.P.dead));await r.run(1.7,hz);
  await press('Space','#dead');await r.run(.7,hz);
  assert.ok(await ev(()=>!G.P.dead&&G.run.R.inq.l===1&&!G.run.R.inq.les.sk));
  assert.match(await prompt(),/拽/);assert.deepEqual(await hook(),[true,true,false,true]);
  console.log('ok  重试后能再学勾拽')
 }finally{await r.b.close()}
})()
