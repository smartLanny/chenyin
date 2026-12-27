// everything that happens around the yard of 义庄: shop, names, the child. node story2.js [w h] [fighter]
const{S,talk}=require('./fk1');(async()=>{const W=+process.argv[2]||390,Hh=+process.argv[3]||844,id=process.argv[4]||'xun';const r=await S.start({w:W,h:Hh});const errs=[];r.p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));r.p.on('console',m=>m.type()==='error'&&errs.push(m.text()));const T='s2'+W+'_',n=[];const sh=async k=>{await r.shot(T+k);n.push(T+k)};
await r.go(id,{souls:2000,lv:{vit:3,str:2,end:1},bells:{quay:1},got:{paper:1},folk:{ji:1,ji_k:1,k:{p2:1,p3:1,lock:1}},les:{go:1,ev:1,at:1,lk:1,sk:1,ex:1,br:1,ch:1,bs:1,ul:1}});await r.run(.5);const say=(k,q)=>{console.log('--',k);console.log(q.said.join('\n'))};
await r.ev("for(const f of G.run.foes)if(f.a){f.a.remove();f.a=null}");const tap=async s=>{await r.ev(s=>{const b=document.querySelector(s);if(!b)throw new Error('no '+s);b.click()},s)};
await r.run(1);await sh('k1');await r.run(3.5);
say('ji shop',await talk(r,'ji',['看看货'],{shot:async(s,k)=>{if(k===0)await sh('ji0')}}));await sh('shop');await tap('[data-b=doll]');await tap('[data-b=luban]');await tap('[data-b=luban]');console.log(await r.ev('JSON.stringify([G.run.R.souls,G.run.R.more,G.run.R.inv.slice(-3)])'));await sh('shop2');await tap('[data-b=news]');say('news',await talk(r,'ji',[],{cont:1}));
say('ji kick',await talk(r,'ji',['你踹我','走了']));
say('ji try',await talk(r,'ji',['你也躺一次','合上'],{shot:async(s,k)=>{if([2,4,5,6,7].includes(k))await sh('try'+k)}}));
say('zh',await talk(r,'zh',[],{shot:async(s,k)=>{if(k===0||k===2)await sh('zh'+k)}}));say('zh2',await talk(r,'zh',['给他'],{shot:async(s,k)=>{if(k===5||k===9)await sh('zhb'+k)}}));say('zh3',await talk(r,'zh'));
say('shan',await talk(r,'shan',['其一','其二','其三','划掉','问过了','替我重写'],{shot:async(s,k)=>{if(k===0||k===4||k===13)await sh('sn'+k)}}));
if(!await r.ev('G.paused')){say('shan b',await talk(r,'shan',['划掉','问过了']));await r.run(1.4);await sh('gift');await r.run(4);say('shan c',await talk(r,'shan',['替我重写']))}
await r.run(.3);await sh('rw');await tap('[data-m=vit]');await tap('[data-m=vit]');await tap('[data-p=end]');await sh('rw2');await tap('[data-p=str]');await tap('[data-ok]');await r.run(1);console.log(await r.ev('JSON.stringify([G.run.R.lv,G.run.R.souls,G.run.R.folk])'));
say('ji small',await talk(r,'ji',['小','四岁'],{shot:async(s,k)=>{if(k===4)await sh('sm')}}));await r.run(1.5);await sh('box');await r.run(4);
await r.ev('G.ui.pack()');await sh('pack');await r.ev("(()=>{const q=document.querySelector('.kys');q&&q.scrollIntoView()})()");await sh('pack2');await tap('[data-x]');await r.run(.5);
say('zh4',await talk(r,'zh',['都妥了']));for(const[t,k]of[[1.6,'b1'],[2.2,'b2'],[3,'b3'],[2,'b4'],[2.8,'b5'],[2.6,'b6'],[2.2,'b7'],[3.6,'b8']]){await r.run(t);await sh(k)}
await r.run(3);say('zh5',await talk(r,'zh',[],{shot:async(s,k)=>{if(k===1)await sh('zz')}}));await r.run(5);say('ji z',await talk(r,'ji'));say('lao',await talk(r,'lao',[],{shot:async(s,k)=>{if(k===1)await sh('lao')}}));
r.grid(n,W>Hh?4:8,T+'all');console.log(await r.ev('JSON.stringify([G.run.R.inv,G.run.R.folk])'));console.log('errors',errs.length,errs.slice(0,6));await r.b.close()})().catch(e=>{console.log(e);process.exit(1)});
