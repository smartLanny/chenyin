// roads saved before the two bells went away, and one that lay down on every spot the old city had
const{start}=require('./n');(async()=>{const r=await start({w:300,h:300});const ok=(n,b,t)=>console.log(b?'ok  ':'FAIL',n,t??'');
const pos=()=>r.ev('[G.P.x,G.P.y,G.P.z,G.run.R.bell].map(v=>typeof v==="number"?+v.toFixed(1):v).join()');
for(const[n,R,w]of[['新的一段路在码头上岸',{},'-4,0.4,109,quay'],['存在沉市归钟',{bell:'market',bells:{quay:1,market:1}},'-2.9,1,93.3,quay'],['存在千管廊，穆已倒',{bell:'gallery',bells:{quay:1,market:1,hub:1,gallery:1},boss:{mu:1}},'2.2,12,4.8,hub'],['存在千管廊，穆还在',{bell:'gallery',bells:{quay:1,gallery:1}},'-2.9,1,93.3,quay'],['没听过的归钟',{bell:'zzz',bells:{quay:1}},'-2.9,1,93.3,quay']]){await r.go('xun',{tut:99,...R});const p=await pos();ok(n,p===w,p)}
await r.go('xun',{tut:99,bells:{quay:1,gallery:1},boss:{mu:1},bell:'gallery',at:{x:-5,y:20,z:-41,a:0,h:50,b:2,r:10}});ok('退出时站的地方不变',(await pos())==='-5,20,-41,hub',await pos());
await r.ev(()=>{G.P.hp=1;G.run.onDeath(G.P,null);G.P.dead=true;G.P.state='dead'});await r.run(5);ok('死后从停灵庭醒来',(await pos()).endsWith('hub'),await pos());
await r.go('xun',{tut:99,bells:{quay:1},got:{v1:1,v2:1,v3:1,v4:1,doll2:1,mask:1,lead:1,elite:1,first:1},inv:['arm0','head0','body0','mask','lead'],down:[3,60,99]});await r.run(1);ok('拿过的东西还在，带东西的敌人不再出现',await r.ev(()=>G.run.R.inv.includes('mask')&&!G.run.foes.some(f=>f.o.once==='mask'&&f.a)));
await r.go('xun',{tut:99,bells:{quay:1}});ok('守炉的鼓甲还在，身上不带东西',await r.ev(()=>G.FOES.some(f=>f[5]&&f[5].once==='elite'&&!f[5].it)));ok('地上的东西',true,await r.ev(()=>G.LOOT.length+' 处，开局看得见 '+G.LOOT.filter(l=>!l.b).length));
await r.b.close()})()
