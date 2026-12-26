// the locked boat and its key, played through the button. node test/kt.js
const{start}=require('./n');process.on('unhandledRejection',e=>{console.log(String(e.stack||e).slice(0,700));process.exit(1)});
(async()=>{const r=await start({w:390,h:844});r.p.on('pageerror',e=>console.log('ERR',e.message));const N=[];let bad=0;const sh=async()=>{const n='kt'+N.length;await r.shot(n);N.push(n)};
const ok=(l,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',l,x)},ctx=()=>r.ev(()=>{const c=G.run.ctx;return c?{n:c.n,f:!!c.f}:null}),q=()=>r.ev(()=>{const R=G.run.R;return{key:!!(R.folk&&R.folk.k&&R.folk.k.zhong),inq:R.inq,got:R.got}});
const put=async(x,y,z,a)=>{await r.ev(([x,y,z,a])=>{G.P.reset(x,y,z,a);for(const f of G.run.foes)if(f.a&&Math.hypot(f.a.x-x,f.a.z-z)<14)f.a.gone=true;G.snapCam()},[x,y,z,a]);await r.run(.7)},pier=()=>put(-4,.4,109.4,0),press=()=>r.ev(()=>G.run.ctx.f());
const road=async o=>{await r.go('xun',Object.assign({tut:99,gate:true,bells:{quay:1},fv:3},o));await r.run(.5)};
// 1 a new road that has lost to him
await road({inq:{h:0,k:1},boss:{}});await pier();let c=await ctx();ok('locked',c&&!c.f,JSON.stringify(c));await sh();
await put(-1.9,.4,108.3,-Math.PI/2);c=await ctx();ok('boatman can be spoken to',c&&c.f,JSON.stringify(c));
// 2 the key
await r.ev(()=>{G.run.R.boss.mu=1});await put(38,21,-24.6,Math.PI);await sh();await put(35.8,21,-29.2,-Math.PI/2);c=await ctx();ok('key offered',c&&c.f&&c.n==='取下钥匙',JSON.stringify(c));await sh();await press();await r.run(1.4);await sh();ok('key held',(await q()).key);await r.run(4.4);await sh();c=await ctx();ok('taken once',!c||c.n!=='取下钥匙');
await r.ev(()=>G.ui.pack());await sh();await r.ev(()=>{const e=document.querySelector('.kys');e&&e.scrollIntoView()});await sh();await r.ev(()=>G.ui.close());await r.ev(()=>{G.paused=false});
// 3 off with it, over, and back
await pier();c=await ctx();ok('unlock offered',c&&c.f&&c.n==='开锁',JSON.stringify(c));await press();for(const t of[.35,.5,.35,.3,.4,.95]){await r.run(t);await sh()}
await r.run(2.3);await sh();c=await ctx();ok('boat free',c&&c.f&&c.n==='回空冢找它',JSON.stringify(c));await press();await r.run(8.6);let z=await r.ev(()=>[G.P.z,!!G.run.bs.dang]);ok('on the isle, he is there',z[0]>130&&z[1],z);
await put(34,1,142.4,0);c=await ctx();ok('way back',c&&c.n==='坐船回去');await press();await r.run(8.6);z=await r.ev(()=>G.P.z);ok('home',z<115,z);
await r.ev(()=>{G.run.save();G.ui.start('xun')});await r.run(.5);await pier();c=await ctx();ok('still open after loading',c&&c.n==='回空冢找它',JSON.stringify(c));
// 4 roads from before the lock
await road({boss:{mu:1}});await pier();c=await ctx();ok('old, not up the tower: locked',c&&!c.f);
await road({boss:{mu:1},got:{paper:1}});await pier();c=await ctx();ok('old, was up the tower: has the key',c&&c.n==='开锁');
await road({boss:{dang:1}});await pier();c=await ctx();ok('old, has beaten him: open',c&&c.n==='坐船去空冢');
await road({boss:{dang:1},inq:{h:1}});await pier();c=await ctx();ok('old with a cell of its own: open',c&&c.n==='坐船去空冢');
await road({boss:{},got:{paper:1},inq:{h:0,k:1}});await pier();c=await ctx();ok('new, tower but key left hanging: locked',c&&!c.f);
await road({boss:{},at:[34,1,142]});await put(34,1,142.4,0);c=await ctx();ok('old, saved on the isle: can leave',c&&c.n==='坐船回去');
r.grid(N,7,'kt');console.log(bad?bad+' FAILED':'all passed');await r.b.close()})()
