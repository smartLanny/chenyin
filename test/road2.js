// the new roads on foot, nobody in the way. node road2.js [shots] 
const{start}=require('./n');const brain=require('./brain');const[,,sh='0']=process.argv;(async()=>{const r=await start();
await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1,hub:1},bell:'hub',boss:{mu:1,hounds:1}});await r.run(1.5);await r.ev('G.buildNav()');await r.ev(brain,[.9,'road']);
await r.ev(()=>{const M=G.run,B=G.bot;for(const f of M.foes)if(f.a){f.a.remove();f.a=null}M.foes=[];G.P.hurt=()=>0;B.goals=[
 {n:'脊',x:-19,z:-8.6,y:18},{n:'脊顶',x:-22,z:-18,y:22},{n:'衡门外',x:-24.6,z:-15.4,y:22},{n:'钉',x:16.5,z:-18.6,y:22,loot:1},
 {n:'长廊',x:0,z:-24.5,y:14},{n:'线',x:8.2,z:-41,y:20,loot:1},{n:'归钟',x:-5.4,z:-39.8,y:20,bell:1},{n:'廊门',x:0,z:-18.6,y:14,door:'lang'},{n:'盐',x:-9,z:-62.5,y:26,loot:1},{n:'山顶门',x:0,z:-62.8,y:26.4},
 {n:'百衣堂前',x:24,z:-10,y:12},{n:'v2',x:30.2,z:-10.8,y:12,loot:1},{n:'百衣堂',x:24,z:-37,y:18},{n:'麻',x:12,z:-26.6,y:18,loot:1},{n:'侧门',x:10.4,z:-20.4,y:16.2,door:'side'},
 {n:'塔下',x:38,z:-5.4,y:12},{n:'钱',x:39.6,z:-16.4,y:17,loot:1},{n:'纸',x:35,z:-29.5,y:21,loot:1},{n:'吊篮',x:36,z:-25.6,y:21,bask:1},
 {n:'炉',x:15,z:56.2,y:-5,loot:1},{n:'v3',x:-3.2,z:61,y:-6,loot:1},{n:'暗门',x:-29.8,z:68.2,y:-.6,door:'dark'}];B.gi=0;
 // reach report straight from the graph, doors ignored
 const out=[];for(const g of B.goals){const s=B.path({x:0,y:12,z:6},g);const t=G.nearNode(g);out.push(g.n+(s?' '+Math.round(s.length):' 走不到')+' d'+hyp(t.x-g.x,t.z-g.z).toFixed(1)+' y'+t.y.toFixed(1))}window.rep=out});console.log(await r.ev('window.rep.join("; ")'));
console.log(await r.ev(()=>JSON.stringify(G.LOOT.map(l=>{const n=G.nearNode(l);return[l.k,hyp(n.x-l.x,n.z-l.z).toFixed(1),(n.y-l.y).toFixed(1),G.blocked(l.x,l.z,l.y,.3)?1:0]}).filter(q=>q[1]>1.2||Math.abs(q[2])>1||q[3]))));
console.log(await r.ev(()=>JSON.stringify(G.FOES.map((f,i)=>{const g=G.ground(f[1],f[3],f[2],1.6,1.6);return g===null||G.blocked(f[1],f[3],g,.4)?[i,f[0],f[1],f[2],f[3],g]:null}).filter(Boolean))));
const n=[];let gi=-1,t=0;while(t<(+process.argv[3]||300)){await r.run(1);t++;const s=await r.ev(()=>({g:G.bot.gi,n:(G.bot.goals[G.bot.gi]||{}).n,x:G.P.x.toFixed(1),y:G.P.y.toFixed(1),z:G.P.z.toFixed(1),c:G.run.ctx&&G.run.ctx.n,f:!!(G.run.ctx&&G.run.ctx.f),k:G.run.ctx&&G.run.ctx.k,st:G.P.state}));
 if(s.g!==gi){gi=s.g;console.log(t+'s',s.n,s.x,s.y,s.z);if(+sh){await r.shot('rd_'+n.length);n.push('rd_'+n.length)}}
 const g=await r.ev(()=>{const g=G.bot.goals[G.bot.gi],c=G.run.ctx,p=G.P;if(!g)return 'end';const d=hyp(p.x-g.x,p.z-g.z);if(g.door&&c&&c.k==='gate'&&c.f){c.f();G.bot.gi++;setTimeout(()=>0,0);window.rb=1;return 'open '+g.door}if(g.bask&&c&&c.k==='bask'){c.f();if(c.n==='坐吊篮')G.bot.gi++;return c.n}if(c&&c.k==='loot'&&c.f&&d<3){c.f();return 'loot'}return ''});if(g==='end')break;if(g.startsWith('open')){await r.run(2.5);await r.ev('G.buildNav();G.bot.path_=null')}if(g&&g!=='loot')console.log('   ',g);
 if(+sh&&s.st==='leap'&&t%3===0){await r.shot('rd_'+n.length);n.push('rd_'+n.length)}}
console.log(await r.ev('G.bot.log.join("; ")'),await r.ev('JSON.stringify([G.run.R.doors,Object.keys(G.run.R.got)])'));if(n.length)r.grid(n,8,'road2');await r.b.close()})()
