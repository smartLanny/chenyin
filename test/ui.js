// every screen at a size: node test/ui.js <w> <h> <out> [id]
const{start}=require('./n');const[,,w='390',h='844',out='u',id='shi']=process.argv;(async()=>{const r=await start({w:+w,h:+h});const errs=[];r.p.on('pageerror',e=>errs.push(e.message));const n=[];const s=async(k,f,t=.6)=>{if(f)await r.ev(f);await r.run(t);await r.shot(out+k);n.push(out+k)};
await s('title',null);await s('sel',"G.ui.select()",1);const c=async(sel,i=0)=>{await r.ev(([s,i])=>{const e=[...document.querySelectorAll('#scr '+s)][i];if(!e)console.log('missing',s,i);else e.click()},[sel,i])};
await c('.tabs button',1);await s('sel2',null,1);
await r.go(id,{souls:180,inv:['arm0','lead','thin','head0','mask','helm','body0','brig','plate','rope','shard','string'],fresh:['plate'],bells:{quay:1},lv:{vit:1,str:0,end:1}});await r.run(1.5);await r.shot(out+'hud');n.push(out+'hud');
await s('bell',"G.run.rest(G.bells[0]);G.ui.bell(G.bells[0])");await s('pack',"G.ui.close();G.ui.pack()");await s('pack2',()=>{const b=document.querySelectorAll('#scr .slots button');b[2].click()});await s('pack3',()=>{const b=[...document.querySelectorAll('#scr .its button')];b[b.length-1].click()});
await s('pause',"G.ui.close();G.ui.pause()");await s('map',"G.ui.close();G.ui.map()");await s('mvs',"G.ui.moves(G.P.id,()=>{})");await s('how',"G.ui.how(()=>{})");await s('set',"G.ui.settings(()=>{})");await s('curse',"G.ui.curse('hunger')");
await r.ev("G.ui.close&&G.ui.close()");await r.ev("G.paused=false;G.P.hurt(9999,60,null,0,1)");await s('dead',null,1.4);
r.grid(n,+w>+h?3:7,out);console.log(n.length,errs);await r.b.close()})()
