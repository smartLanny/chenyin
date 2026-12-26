// every page of the interface at a given size. node test/scr.js <out> <w>x<h>[,<w>x<h>] [pages] ; DESK=1 a computer with a mouse, KEY=1 a key was pressed
const{start}=require('./n');(async()=>{const[out,sz,pg]=process.argv.slice(2);const all='title,select,how,settings,rush,hud,fight,boss,pause,map,bell,pack,curse,moves,talk,dead'.split(',');const want=pg?pg.split(','):all;
for(const z of sz.split(',')){const[w,h]=z.split('x').map(Number);const r=await start({w,h,desk:!!process.env.DESK});const errs=[];(r.p||r).on('pageerror',e=>errs.push(String(e).slice(0,200)));
 await r.ev(()=>{G.sv.q=2;G.applyQ()});
 const key=async()=>{if(process.env.KEY){await r.p.keyboard.press('ShiftRight');await r.ev(()=>G.desk&&G.desk.test&&G.desk.test())}};await key();const n=[];const sh=async f=>{await r.run(.4);if(f==='boss')await r.ev(()=>{const e=document.getElementById('bossb');e.classList.add('on');e.firstElementChild.textContent='执礼·衡';for(const q of e.querySelectorAll('.bar i'))q.style.transform='scaleX(.7)';e.getAnimations().forEach(a=>a.finish())});await r.shot(out+'_'+w+'_'+f);n.push(out+'_'+w+'_'+f)};
 const clr=()=>r.ev(()=>{const s=document.getElementById('scr');if(G.mode==='game'){G.ui.close()}else{s.classList.remove('on');s.innerHTML=''}});
 for(const f of want)try{
  if(f==='title')await r.ev(()=>G.ui.title());
  else if(f==='select')await r.ev(()=>G.ui.select());
  else if(f==='rush')await r.ev(()=>G.ui.rushMenu());
  else if(f==='how'&&!want.game)await r.ev(()=>G.ui.how(G.ui.title));
  else if(f==='settings'&&!want.game)await r.ev(()=>G.ui.settings(G.ui.title));
  else{if(!want.game){want.game=1;await r.go(process.env.WHO||'xun',{tut:99,gate:true,bells:{yi:1,quay:1,market:1,hub:1},bell:'hub',boss:{mu:1,hounds:1,heng:1},doors:{lang:1,basket:1},souls:900,inv:['nail','hemp','coin'],curses:['eye'],seen:['ridge','gallery','choir','tower']});await r.run(4)}
   if(f==='hud'){await clr();await r.run(2)}
   if(f==='fight'){await clr();await r.ev(()=>{const p=G.P,m=G.actors.find(a=>a.mon&&!a.boss&&!a.dead&&!a.def.quad);m.x=p.x+Math.sin(p.yaw)*3;m.z=p.z+Math.cos(p.yaw)*3;m.y=p.y;m.barT=9;G.setLock(m);G.ui.item(G.ITEMS.hemp);const h=document.getElementById('hint')});await r.run(.5)}
   if(f==='boss'){await clr();await r.run(.05)}
   if(f==='pause')await r.ev(()=>{G.ui.close();G.ui.pause()});if(f==='map')await r.ev(()=>{G.ui.close();G.ui.map()});
   if(f==='bell')await r.ev(()=>{G.ui.close();G.ui.bell(G.bells.find(b=>b.id==='hub')||G.bells[0])});if(f==='pack')await r.ev(()=>{G.ui.close();G.ui.pack()});
   if(f==='curse')await r.ev(()=>{G.ui.close();G.ui.curse('eye')});if(f==='moves')await r.ev(()=>{G.ui.close();G.ui.pause();document.querySelector('#scr [data-v]').click()});
   if(f==='yg')await r.ev(()=>{G.ui.close();G.ui.lift?G.ui.lift():0});
   if(f==='talk')await r.ev(()=>{G.ui.close();const a=G.actors.find(q=>q!==G.P&&!q.mon)||G.P;G.say([{ask:[['问问这口钟的事',()=>0],['我想补彩',()=>0],['没什么，走了',()=>0]],t:'钟响一声，就是有人喊你的名字。你若是听见了，便应一声，别往水里看。'}],{n:'阿应'})});if(f==='talk')await r.run(9);
   if(f==='dead')await r.ev(()=>{G.ui.close();G.sayEnd();G.ui.dead({name:'寂民'},420,{nm:'拖刀',tp:'他抬手慢，等他劈下来再闪'})})}
  await sh(f)}catch(e){console.log(f,String(e).slice(0,300))}
 console.log(z,errs.slice(0,4));const c=w>h*1.2?(w>2*h?2:3):6;if(n.length>1)r.grid(n,c,out+'_'+w);await r.b.close()}})()
