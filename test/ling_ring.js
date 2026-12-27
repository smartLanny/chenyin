// 骁的火圈：亮一角近一步，先在地上亮一圈再走过去，砍灭一角退一步，画到哪烧到哪，他自己不出圈，重来时还原。node test/ling_ring.js
const{start}=require('./n');(async()=>{const r=await start({w:390,h:844});let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log((v?'对  ':'错  ')+n,x)};await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1},lv:{vit:9,str:3,end:3}});
await r.ev(()=>{const M=G.run,D=G.BOSSES.xiao;window.p=G.P;for(const f of M.foes)if(f.a){f.a.remove();f.a=null}M.foes=[];for(const x in M.bs)if(x!=='xiao'){M.bs[x].a.remove();for(const c of M.bs[x].kin)c.remove();delete M.bs[x]}M.mkBoss('xiao');p.reset(...D.in);M.startBoss('xiao');window.a=M.boss;window.f=G.lingFire;window.C=D.c;window.goTo=null;window.god=1;G.readInput=()=>{p.mx=p.mz=0;if(goTo){const d=Math.hypot(goTo[0]-p.x,goTo[1]-p.z);if(d>.2){p.mx=(goTo[0]-p.x)/d;p.mz=(goTo[1]-p.z)/d}}if(god){p.hp=p.hpM;p.inv=.3}};window.lit=()=>G.lingStones.filter(s=>s.on&&s.lit).length;window.Rd=o=>Math.hypot(o.x-C[0],o.z-C[1]);
 // 每一帧都记：圈的大小，收得多快，他离中心多远
 window.L={v:0,out:0,t0:null,warn:9,back:0};window.step=n=>{const R=G.render;G.render=()=>{};for(let i=0;i<n;i++){const r0=f.r,go=f.go,w0=f.w;G.frame(1/30);const v=(r0-f.r)*30;if(v>0)L.v=Math.max(L.v,v);else L.back=Math.max(L.back,-v);if(f.go!=null&&go==null)L.t0=G.time;if(L.t0!=null&&r0>f.r+1e-6){L.warn=Math.min(L.warn,G.time-L.t0);L.t0=null}if(!a.mtd&&f.sw>6&&!a.dead)L.out=Math.max(L.out,Rd(a)+a.r-f.r)}G.render=R}});
const run=s=>r.ev(n=>step(n),Math.round(s*30)),run4=async s=>{for(let i=0;i<s;i+=4)await run(Math.min(4,s-i))};
await run(3.2);const r0=await r.ev(()=>f.on);await r.ev(()=>{a.state='free';a.mv=null;a.hp=a.hpM*.5;goTo=[C[0],C[1]+3]});await run4(7);
let q=await r.ev(()=>[f.on,+f.r.toFixed(2),+f.sw.toFixed(1),lit()]);ok('骑马的时候没有圈，下了马才烧起来',!r0&&q[0]===1&&q[2]>6,q+'');
await run4(16);q=await r.ev(()=>[+f.r.toFixed(2),lit(),f.steps[lit()]]);ok('四角都亮了，圈收到最里一步',q[1]===4&&q[0]===q[2],q+'');
q=await r.ev(()=>[+L.v.toFixed(2),+L.warn.toFixed(2),+L.out.toFixed(2)]);ok('收得比人走得慢，收之前地上至少亮一秒',q[0]<1.2&&q[0]>0&&q[1]>=1,q+'');ok('他自己不出圈',q[2]<=.15,q[2]);
// 圈边上烧人，圈里半步不烧
const burn=async d=>{await r.ev(d=>{god=0;goTo=null;p.state='free';p.hp=p.hpM;p.inv=0;p.kx=p.kz=0;p.x=C[0]+Math.sin(2.2)*(f.r-d);p.z=C[1]+Math.cos(2.2)*(f.r-d);a.x=C[0];a.z=C[1];window.tk0=a.ai.tick;a.ai.tick=()=>{};a.state='free';a.mv=null;window.h0=p.hp},d);await run(.2);const v=await r.ev(()=>{a.ai.tick=tk0;god=1;return h0-p.hp});return v};
const b1=await burn(.2),b2=await burn(1.1);ok('画到哪烧到哪',b1>5&&b2===0,b1.toFixed(0)+' '+b2);
await r.ev(()=>{a.ai.tick0=a.ai.tick;a.ai.tick=()=>{};let n=0;for(const s of G.lingStones)if(s.lit&&n<2){s.lit=0;n++}});await run(1.5);q=await r.ev(()=>[+f.r.toFixed(2),lit(),f.steps[lit()]]);ok('砍灭两角，退两步',q[1]===2&&q[0]===q[2],q+'');
await r.ev(()=>{a.ai.tick=a.ai.tick0;a.hp=a.hpM*.2;for(const s of G.lingStones)if(s.on)s.lit=1});await run4(12);q=await r.ev(()=>[+f.r.toFixed(2),lit(),f.mad]);ok('快打完时再近一步，烧到四角的石头',q[2]===1&&q[1]===4&&q[0]===7.1,q+'');
// 朝着亮着的石头出刀，锁着他也砍得到石头；烧到人的时候，说的是火圈
await r.ev(()=>{a.ai.tick0=a.ai.tick;a.ai.tick=()=>{};a.state='free';a.mv=null;window.s1=G.lingStones.find(s=>s.on&&s.lit);const w=Math.atan2(s1.x-C[0],s1.z-C[1]);p.state='free';p.mv=null;p.kx=p.kz=p.vx=p.vz=0;p.x=s1.x-Math.sin(w+.5)*1.55;p.z=s1.z-Math.cos(w+.5)*1.55;a.x=C[0];a.z=C[1];p.yaw=p.aim=Math.atan2(a.x-p.x,a.z-p.z);G.setLock(a,1);goTo=[s1.x,s1.z];window.n0=lit()});
await r.ev(()=>{step(1);p.want('attack')});await run(.6);q=await r.ev(()=>[n0,lit(),s1.lit]);ok('锁着他，推着杆朝石头出刀，灭的是石头',q[1]===q[0]-1&&!q[2],q+'');
await r.ev(()=>{a.ai.tick=a.ai.tick0;goTo=[C[0],C[1]+3];for(const s of G.lingStones)if(s.on)s.lit=1});await run4(4);
await r.ev(()=>{god=0;goTo=null;p.state='free';p.mv=null;p.inv=0;p.hp=1;a.ai.tick0=a.ai.tick;a.ai.tick=()=>{};a.state='free';a.mv=null;p.x=C[0]+Math.sin(2.2)*(f.r+.3);p.z=C[1]+Math.cos(2.2)*(f.r+.3);window.said=null;const l0=a.land.bind(a);a.land=(...q)=>{const v=l0(...q);if(p.hp<=0&&said===null)said=(a.lm||{}).nm||'';return v}});await run(.4);q=await r.ev(()=>{a.ai.tick=a.ai.tick0;return[said,p.dead,(a.lm||{}).nm||'']});ok('被圈烧死，记下的是火圈，不是他手上那一招',q[0]==='火圈'&&q[1]&&q[2]!=='火圈',q+'');
await r.ev(()=>{p.dead=false;p.state='free';p.hp=p.hpM});
// 死了重来
await r.ev(()=>{god=0;p.inv=0;p.hurt(99999,99,a,0,1,{})});await run4(8);q=await r.ev(()=>[f.on,f.ring<.02,f.r===f.steps[0],f.go,lit()]);ok('倒下再来，圈和四角都还原',!q[0]&&q[1]&&q[2]&&q[3]===null&&q[4]===0,q+'');
console.log(bad?bad+' 处不对':'都对');await r.b.close();process.exit(bad?1:0)})().catch(e=>{console.log(e);process.exit(1)})
