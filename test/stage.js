// GPU=1 PIC=1 [CITIES=1] node test/stage.js. Resize, drag, inspect, try moves, return to play.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{ev,run,p}=r;
 const errors=[];p.on('pageerror',e=>errors.push(e.message.slice(0,180)));
 const tap=s=>p.locator(s).first().tap({timeout:3500});
 const shot=async n=>{if(process.env.PIC)await r.shot('stage-'+n)};
 const size=async(w,h)=>{await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize()});await run(.3)};
 try{
   await p.waitForFunction(()=>getComputedStyle(document.getElementById('load')).opacity==='0');
   for(const city of process.env.CITIES?['que','xuan']:['que']){
     if(city==='xuan')await ev(()=>G.toCity('xuan'));
     for(const mode of ['sel','rush']){
       await ev(()=>G.ui.title());await tap('[data-a='+mode+']');
       for(const [w,h] of [[320,568],[568,320],[375,667],[390,844],[844,390],[768,1024],[720,720],[1024,768],[1440,900],[1920,1080]]){
         await size(w,h);
         const data=await ev(()=>{
           const root=document.querySelector('.pg.sel'),s=document.getElementById('scr');
           const bad=[];
           for(const b of root.querySelectorAll('.inspect,[data-go],[data-b],[data-f],[data-letters]')){
             const {x,y,width:w,height:h}=b.getBoundingClientRect();
             if(!w||!h||x<-.1||y<-.1||x+w>innerWidth+.6||y+h>innerHeight+.6||document.elementFromPoint(x+w/2,y+h/2)?.closest('button')!==b)bad.push([b.textContent,[x,y,w,h].map(Math.round)])
           }
           return {bad,excess:s.scrollHeight-s.clientHeight,stage:G.stageView,art:G.scene.children.filter(o=>o.name==='painted-screen'&&o.visible&&o.position.equals(G.stg)).length}
         });
         if(data.art!==1||data.excess>1||data.bad.length)throw Error(JSON.stringify({city,mode,w,h,data}));
         if([390,844,1440].includes(w))await shot([city,mode,w].join('-'))
       }
       await size(390,844);
       for(const id of mode==='sel'?['xun','shi','jiang','du','zhu']:['xun']){
         await tap('[data-f='+id+']');await run(.27);
         const y=await ev(()=>document.querySelector('.showcase').getBoundingClientRect().height*.6);
         await p.mouse.move(119,y);await p.mouse.down();await p.mouse.move(310,y,{steps:8});await p.mouse.up();
         await run(.65);
         const turn=await ev(()=>{const a=G.actors.find(q=>!q.mon);return {cos:Math.cos(a.yaw-.3),id:a.id,mode:G.mode,dead:a.dead}});
         assert.ok(turn.id===id&&turn.cos<-.8&&turn.mode==='select'&&!turn.dead,JSON.stringify(turn));
         await tap('.inspect');await run(1);
         assert.equal(await ev('G.stageView.full'),true);if(mode==='sel')await shot(city+'-'+id+'-back');
         for(const k of mode==='sel'?['a','s','u']:['s']){
           await tap('[data-demo='+k+']');await run(.37);if(mode==='sel'&&k==='a')await shot(city+'-'+id+'-attack');await run(3.5);
           assert.ok(await ev(k=>G.actors.some(a=>!a.mon&&a.dmk===k&&Number.isFinite(a.x+a.y+a.z)),k))
         }
         if(mode==='sel'){
           await run(4);await shot(city+'-'+id+'-front');
           if(id==='du'||id==='zhu'){
             // Switch away during an ultimate. Even its queued follow-up must be gone.
             const ok=await ev(id=>{
               const a=G.actors.find(q=>!q.mon),shock=a.shock;
               let after=0,created=0,strikes=0;
               const name=id==='du'?'tideRise':'sunRise',spawn=G[name],draw=G.render;
               G[name]=(...args)=>{created++;return spawn(...args)};
               G.render=()=>{};
               try{
                 G.demo('u');
                 for(let i=0;i<180&&!created;i++)G.frame(1/60);
                 a.shock=(...args)=>{strikes++;return shock.apply(a,args)};
                 G.after(.1,()=>{after++});
                 G.demo('d');
                 for(let i=0;i<210;i++)G.frame(1/60);
                 return [created,after,strikes]
               }finally{a.shock=shock;G[name]=spawn;G.render=draw}
             },id);
             assert.deepEqual(ok,[1,0,0],id+' cancelled ultimate')
           }
         }
         await p.keyboard.press('Escape');await run(.05);assert.equal(await ev('G.stageView.full'),false)
       }
       await tap('[data-b]');await run(.1);assert.ok(await ev(()=>G.mode==='title'&&!G.cam.view?.enabled&&!G.scene.getObjectByName('painted-screen').visible));
       console.log('ok',city,mode)
     }
   }
   await tap('[data-a=sel]');await run(.4);await tap('[data-go]');await run(.4);
   await p.waitForFunction(()=>G.mode==='game'&&!G.lost);
   assert.equal(await ev(()=>!!G.cam.view?.enabled),false);assert.deepEqual(errors,[]);
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
