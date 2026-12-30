// GPU=1 PIC=1 node test/hud.js. Real boss entry, a pickup during combat, then break and execute a locked enemy.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{p,go,ev,run}=r;
 try{
  for(const [width,height] of [[390,844],[844,390],[568,320],[320,568],[1280,720]]){
   const shot=async name=>{if(process.env.PIC)await r.shot('fight-'+width+'-'+name)};
   await p.setViewportSize({width,height});await ev(()=>{G.ui.fit();G.resize()});
   await go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1}});await run(1);
   await ev(()=>{G.ui.place('风箱坊');G.ui.toast('走吧')});
   assert.ok(await ev(()=>!G.ui.canNamePlace()&&!document.querySelector('#place.on')));
   await ev(()=>{
     const M=G.run,D=G.BOSSES.mu;
     G.P.reset(...D.in);G.snapCam();if(!M.bs.mu)M.mkBoss('mu');
     M.bs.mu.a.act=true;M.startBoss('mu');
     for(const e of document.querySelectorAll('#toast'))e.classList.remove('on')
   });
   await run(.85,60);await shot('entry');
   const info=await ev(()=>{
     const rect=s=>document.querySelector(s).getBoundingClientRect(),b=rect('#banner'),l=rect('#lock'),h=rect('#bossb');
     return {duel:!!document.querySelector('#banner.duel.on'),bars:!!document.querySelector('#bossb.on'),over:l.x>b.x-10&&l.x<b.right+10&&l.y>b.y-10&&l.y<b.bottom+10,
       hidden:h.bottom<0||h.right>innerWidth+1,line:[b.y,b.bottom,l.y].map(Math.round)}
   });
   console.log(width,'entry',info);assert.ok(info.duel&&info.bars&&!info.over&&!info.hidden);
   await run(2.7);
   await ev(()=>G.ui.item(G.ITEMS.helm));await run(.25);
   assert.ok(await ev(()=>{const e=document.querySelector('#item.on.brief');if(!e)return false;
     const b=e.getBoundingClientRect();return b.width<innerWidth*.5&&b.height<62&&b.left>=0&&b.right<innerWidth}));
   await shot('item');
   await go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1}});await run(1);
   assert.equal(await ev(()=>G.ui.busy()||!!document.querySelector('#item.on')),false);
   await ev(()=>{
     const p=G.P;p.reset(0,12,9,Math.PI);G.snapCam();
     for(const a of G.actors.slice())if(a.mon)a.remove();
     G.run.foes=[];G.run.bs={};
     const e=new G.Actor('husk',{x:0,y:12,z:4,yaw:0});e.crack();G.setLock(e);p.inv=10
   });
   await run(.6,60);
   // Firefox serializes a unitless SVG dash offset with a px suffix.
   const look=()=>ev(()=>{const e=document.querySelector('#lock');return [e.classList.contains('brk'),e.classList.contains('ready'),parseFloat(e.querySelector('circle').style.strokeDashoffset),+e.style.opacity]});
   const q=await look();assert.ok(q[0]&&!q[1]&&q[2]>0&&q[3]===1,JSON.stringify(q));
   await shot('open');await ev(()=>{G.P.z=6;G.snapCam();G.setLock(G.actors.find(a=>a.id==='husk'))});await run(.35,60);
   const t=await look();assert.ok(t[0]&&t[1]&&t[2]>q[2]&&t[3]===1,JSON.stringify(t));
   await shot('finish');await p.locator('#kA').tap({timeout:3000});await run(.2,60);
   assert.equal(await ev(()=>G.P.state),'exec');assert.equal((await look())[3],0)
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
