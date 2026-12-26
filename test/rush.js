// the night of fights end to end, played by the stand-in. node rush.js <fighter> <skill> [WIDE]
const{start}=require('./n');const brain=require('./brain');const[,,f='shi',sk='.9']=process.argv;const W=process.env.WIDE;(async()=>{const r=await start(W?{w:844,h:390}:{});const n=[];const s=async k=>{await r.shot('ru_'+n.length);n.push('ru_'+n.length)};
await r.ev(()=>{G.newRoad('shi').tut=99;G.sv.road.shi.eq.head='rope';G.sv.cur='shi'});await r.ev('G.ui.title()');await r.run(.4);await s();await r.ev("document.querySelector('[data-a=rush]').click()");await r.run(.4);await s();
await r.ev(f=>{document.querySelector(`[data-f=${f}]`)?.click()},f);await r.ev("document.querySelector('[data-go]').click()");await r.ev(brain,[+sk,'boss']);await r.ev('G.bot.goals=[]');await r.run(.15);await s();let t=0,last='';
while(t<620){await r.run(1);t++;const q=await r.ev(()=>({on:document.getElementById('scr').classList.contains('on'),h:(document.querySelector('#scr h2')||{}).textContent,p:!!document.querySelector('[data-p]'),d:G.P&&G.P.dead,i:G.run&&G.run.rush&&G.run.rush.i,dt:G.run&&G.run.deadT}));
 if(q.d&&last!=='d'&&q.dt>1){last='d';await r.run(1);await s()}
 if(q.on&&q.p){await r.run(.4);await s();console.log(t+'s pick',await r.ev("[...document.querySelectorAll('[data-p]')].map(e=>e.innerText.replace(/\\n/g,' ')).join(' | ')"),await r.ev('JSON.stringify(G.sv.rush.cur)'));await r.ev("document.querySelector('[data-p]').click()");await r.run(.2);await s()}
 else if(q.on){await r.run(.5);await s();console.log(t+'s end',q.h);break}}
await r.ev("document.querySelector('[data-m]').click()");await r.run(.4);await s();console.log(await r.ev('JSON.stringify(G.sv.rush)'));r.grid(n,W?3:6,W?'rushw':'rush');await r.b.close()})()
