// chests, the mimic, the paper man, the ring that breaks, and whether anything stands in the road
const{start}=require('./n');const ok=(n,c,x='')=>console.log(c?'ok  ':'BAD ',n,x);(async()=>{const r=await start({w:390,h:844});r.p.on('pageerror',e=>console.log('ERR',e.message));await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1},souls:300,lv:{vit:3,str:2,end:2}});
await r.ev(()=>{for(const f of G.run.foes)if(f.a&&f.k!=='jiguan'){f.a.remove();f.a=null;f.bad=true}window.front=(x,y,z,a,d=1.35)=>G.P.reset(x+Math.sin(a)*d,y,z+Math.cos(a)*d,a+PI);window.inv=()=>G.run.R.inv.join(' ')});
// a true chest
await r.ev("{const c=G.chests.find(c=>c.l.k==='plate');front(c.x,c.y,c.z,c.yaw)}");await r.run(.2);let n=await r.ev("G.run.ctx&&G.run.ctx.n");ok('ctx',n==='打开',n);await r.ev("G.run.ctx.f()");await r.run(.6);await r.shot('cx0');await r.run(.8);ok('plate',await r.ev("G.run.R.inv.includes('plate')&&!!G.run.R.got.plate"));await r.run(.5);await r.shot('cx1');
// interrupted while opening: the lid stays up, the thing is still there
await r.ev("{const c=G.chests.find(c=>c.l.k==='doll1');front(c.x,c.y,c.z,c.yaw)}");await r.run(.2);await r.ev("G.run.ctx.f()");await r.run(.5);await r.ev("G.P.hurt(5,60,null,0,1)");await r.run(2);n=await r.ev("[G.run.ctx&&G.run.ctx.n,!!G.run.R.got.doll1].join()");await r.ev("{const c=G.chests.find(c=>c.l.k==='doll1');front(c.x,c.y,c.z,c.yaw)}");await r.run(.3);n+=' '+await r.ev("G.run.ctx&&G.run.ctx.n");await r.ev("G.run.ctx.f()");await r.run(.8);ok('interrupted',await r.ev("G.run.R.inv.includes('doll')"),n);
// the paper man
await r.ev("{const R=G.run.R;R.eq.ring='doll';G.run.refit();window.s0=R.souls;G.P.hurt(9999,60,null,0,1)}");await r.run(.6);await r.shot('cx2');ok('doll',await r.ev("G.run.R.souls===s0&&!G.run.R.drop&&!G.run.R.inv.includes('doll')&&!G.run.R.eq.ring"));await r.run(5);ok('alive',await r.ev("!G.P.dead"));
// the other kind
await r.ev("{const f=G.run.foes.find(f=>f.o.once==='mim2');front(f.x,f.y,f.z,f.yaw)}");await r.run(.3);n=await r.ev("G.run.ctx&&G.run.ctx.n");ok('mimic ctx',n==='打开',n);ok('no lock on it',await r.ev("(G.toggleLock(),!G.P.lock)"));const h0=await r.ev("G.P.hp");await r.ev("G.run.ctx.f()");await r.run(3.2);ok('bitten',await r.ev("G.P.hp")<h0-40,h0+' -> '+await r.ev("G.P.hp|0"));await r.run(1.5);await r.shot('cx3');
await r.ev("{const f=G.run.foes.find(f=>f.o.once==='mim2');f.a.hurt(9999,10,G.P,0,1)}");await r.run(2.5);ok('mimic gives',await r.ev("G.run.R.inv.includes('back')&&!!G.run.R.got.mim2"),await r.ev("inv()"));
await r.ev("G.run.spawnAll()");ok('stays dead',await r.ev("!G.run.foes.find(f=>f.o.once==='mim2').a"));
// struck first. there is only one of them in the city, so it is put back
await r.ev("{delete G.run.R.got.mim2;G.run.spawnAll();for(const f of G.run.foes)if(f.a&&f.k!=='jiguan'){f.a.remove();f.a=null}}");
await r.ev("{const f=G.run.foes.find(f=>f.o.once==='mim2');front(f.x,f.y,f.z,f.yaw,1.5);G.P.begin(G.P.M.L[0],'L')}");await r.run(.6);ok('struck first',await r.ev("{const a=G.run.foes.find(f=>f.o.once==='mim2').a;!a.hid&&a.state==='broken'}"),await r.ev("{const a=G.run.foes.find(f=>f.o.once==='mim2').a;a.state+' '+(a.hp|0)+'/'+a.hpM}"));
// the ring that breaks
await r.ev("{const R=G.run.R;R.inv.push('pair');R.eq.ring='pair';G.run.refit();G.setLock(null);for(const f of G.run.foes)if(f.a){f.a.remove();f.a=null;f.bad=true}G.P.reset(0,0,72,0)}");await r.run(6);await r.ev("G.ui.pack();document.querySelector('[data-s=ring]').click()");await r.shot('cx4');await r.ev("document.querySelector('[data-i=pair]').click()");ok('asks first',await r.ev("G.run.R.eq.ring==='pair'"));await r.ev("document.querySelector('[data-i=pair]').click()");ok('breaks',await r.ev("!G.run.R.eq.ring&&!G.run.R.inv.includes('pair')"));
// numbers
console.log(await r.ev(()=>{const f=eq=>{const s=G.sheet('xun',{...G.START,ring:eq},{vit:3,str:3,end:3});return eq+': hp'+s.hp+' st'+s.st+' dmg'+s.dmg.toFixed(2)+' cap'+s.cap+' rg'+s.rg};return[null,'pair','brand','burner'].map(f).join(' | ')}));
r.grid(['cx0','cx1','cx2','cx3','cx4'],5,'chest_t');await r.b.close()})()
