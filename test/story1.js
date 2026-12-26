// 晌 and 贾, the first half. node story1.js [w h] [fighter]
const{S,talk}=require('./fk1');(async()=>{const W=+process.argv[2]||390,Hh=+process.argv[3]||844,id=process.argv[4]||'xun';const r=await S.start({w:W,h:Hh});const errs=[];r.p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));r.p.on('console',m=>m.type()==='error'&&errs.push(m.text()));const T='s1'+W+'_',n=[];const sh=async k=>{await r.shot(T+k);n.push(T+k)};
await r.go(id,{souls:900,bells:{quay:1},les:{go:1,ev:1,at:1,lk:1,sk:1,ex:1,br:1,ch:1,bs:1,ul:1}});await r.run(.5);const say=(k,q)=>{console.log('--',k);console.log(q.said.join('\n'))};let c=0;
await r.ev("for(const f of G.run.foes)if(f.a&&f.y>-3){f.a.remove();f.a=null}");
say('sh',await talk(r,'sh',['没见过'],{shot:async(s,k)=>{if(k===0||k===4)await sh('a'+k)}}));await r.run(1);await sh('b');
say('sh again',await talk(r,'sh'));
await r.ev("G.P.reset(-9.8,0,76.2,-1.5);G.snapCam()");await r.run(.6);console.log('ctx',await r.ev('G.run.ctx&&G.run.ctx.n'));await r.ev('G.run.ctx.f()');await r.run(4);await sh('c');console.log('fog',await r.ev('G.U.uFogY.value'));await r.run(20);
say('ji',await talk(r,'ji',['不了'],{shot:async(s,k)=>{if(k===0)await sh('d')}}));say('ji2',await talk(r,'ji',['躺下']));
for(const[t,k]of[[1.2,'e1'],[1.8,'e2'],[1.6,'e3'],[.5,'e4'],[1.5,'e5'],[.75,'e6'],[.6,'e7'],[1.0,'e8'],[.55,'e9'],[3.4,'f'],[1.4,'g'],[1.2,'h']]){await r.run(t);await sh(k)}
console.log(await r.ev('JSON.stringify({p:[G.P.x,G.P.y,G.P.z],hp:G.P.hp/G.P.hpM,ebb:G.run.ebb,f:G.run.R.folk,fog:G.U.uFogY.value})'));
r.grid(n,W>Hh?3:6,T+'all');console.log('errors',errs.length,errs.slice(0,6));await r.b.close()})().catch(e=>{console.log(e);process.exit(1)});
