// a barred door and a boss's curtain keep out whoever dodges into them, not only whoever walks: thousands of rolls from both sides at every angle, then the real dodge and 寻's blink. node test/bars.js
const{start}=require('./n');(async()=>{const r=await start({w:300,h:300});let bad=0;const ok=(n,v,x='')=>{console.log(v?'ok  ':'BAD ',n,x);if(!v)bad++};r.p.on('pageerror',e=>{console.log('ERR',e.message);bad++});
await r.go('xun',{tut:99,gate:false,bells:{quay:1}});await r.run(.3);
await r.ev(()=>{G.render=()=>{};for(const f of G.run.foes)if(f.a)f.a.remove();G.run.foes=[];
 // where a point is, seen from the bar: how far in front of it on side s, and how far along it
 window.off=(d,s,p)=>[((p.x-d.x)*Math.sin(d.a)+(p.z-d.z)*Math.cos(d.a))*s,Math.abs((p.x-d.x)*Math.cos(d.a)-(p.z-d.z)*Math.sin(d.a))];
 window.shut=()=>{for(const d of G.doors)for(const o of d.obs||[])o.r=.5;for(const w of G.winds)for(const o of w.obs||[])o.r=.42}});
const sweep=()=>r.ev(()=>{shut();const out={};let n=0;for(const[k,d]of[...G.doors.map(d=>['门 '+d.id,d]),...G.winds.map((d,i)=>['风幕 '+d.b+' '+i,d])]){if(!d.obs||!d.obs.length)continue;let t=0,w=0;for(const s of[-1,1])for(let o=-.46;o<.47;o+=.04)for(let q=-1.2;q<1.3;q+=.2)for(const from of[1.2,2]){
  const x=d.x+Math.cos(d.a)*o*d.w+Math.sin(d.a)*s*from,z=d.z-Math.sin(d.a)*o*d.w+Math.cos(d.a)*s*from,y=G.ground(x,z,d.y,2.4,2.4);if(y===null||G.blocked(x,z,y,.38))continue;
  const a=Math.atan2(-Math.sin(d.a)*s,-Math.cos(d.a)*s)+q,e={x,y,z};t++;let hit=0;const step=(l,r)=>{G.walk(e,Math.sin(a)*l,Math.cos(a)*l,r);const[f,g]=off(d,s,e);if(f<-.3&&f>-1.5&&g<d.w/2)hit=1};
  for(let i=0;i<24;i++)step(.16,.228);for(let i=0;i<40;i++)step(.08,.38);w+=hit}n+=t;if(w)out[k]=w+'/'+t}return{n,out}});
{const q=await sweep();ok('阕城：滚进门和风幕，一次也穿不过去',q.n>3000&&!Object.keys(q.out).length,q.n+' 次 '+JSON.stringify(q.out))}
// the real thing: stick held, one tap of the dodge; and the one who blinks
for(const[id,want]of[['xun','dodge'],['shi','dodge'],['xun','skill']]){await r.go(id,{tut:99,gate:false,bells:{quay:1}});await r.run(.3);
 const q=await r.ev(want=>{for(const f of G.run.foes)if(f.a)f.a.remove();G.run.foes=[];const p=G.P,out=[],st=new Set();for(const[i,s]of[['lang',1],['zhong',1],['gate',1],['reed',1],['top',-1]])for(const o of[-.2,-.05,.1,.25]){const d=G.doors.find(d=>d.id===i),x=d.x+Math.cos(d.a)*o*d.w+Math.sin(d.a)*s*2,z=d.z-Math.sin(d.a)*o*d.w+Math.cos(d.a)*s*2,y=G.ground(x,z,d.y,2.4,2.4);if(y===null||G.blocked(x,z,y,.38))continue;
   const a=Math.atan2(-Math.sin(d.a)*s,-Math.cos(d.a)*s);p.reset(x,y,z,a);/* the top gate stays up once you have been above it */for(const o of d.obs)o.r=.5;p.stam=p.stM;G.setLock(null);let t=0;G.readInput=()=>{p.mx=Math.sin(a);p.mz=Math.cos(a);if(want==='skill')p.hold=t<40;if(++t===8)p.want(want)};let through=0;for(let k=0;k<100;k++){G.frame(1/60);st.add(p.state);const[f,g]=off(d,s,p);if(f<-.3&&g<d.w/2+1)through=1}G.readInput=()=>{p.mx=p.mz=0};out.push(through)}return{n:out.length,t:out.reduce((a,b)=>a+b,0),st:[...st].join()}},want);
 ok(id+(want==='dodge'?' 朝门闪过去':' 按住技，影步穿门')+'，还在门这边',q.n>8&&!q.t&&q.st.includes(want==='dodge'?'evade':'blink'),JSON.stringify(q))}
// 穆's court: a dodge does not take you out of the fight, nor in without crossing
await r.go('xun',{tut:99,gate:true,bells:{quay:1}});await r.run(.3);
{const q=await r.ev(()=>{for(const f of G.run.foes)if(f.a)f.a.remove();G.run.foes=[];const p=G.P;p.reset(0,12,8,0);G.run.startBoss('mu');for(let i=0;i<30;i++)G.frame(1/60);const out=[];for(const[i,w]of G.winds.entries())if(w.b==='mu')for(const s of[-1,1])for(const o of[-.3,0,.3]){const x=w.x+Math.cos(w.a)*o*w.w+Math.sin(w.a)*s*1.6,z=w.z-Math.sin(w.a)*o*w.w+Math.cos(w.a)*s*1.6,y=G.ground(x,z,w.y,2.4,2.4);if(y===null||G.blocked(x,z,y,.38))continue;const a=Math.atan2(-Math.sin(w.a)*s,-Math.cos(w.a)*s);p.reset(x,y,z,a);p.inv=9;p.stam=p.stM;G.setLock(null);let t=0,th=0;G.readInput=()=>{p.mx=Math.sin(a);p.mz=Math.cos(a);if(++t===5)p.want('dodge')};for(let k=0;k<70;k++){G.frame(1/60);p.hp=p.hpM;p.inv=9;const[f,g]=off(w,s,p);if(f<-.3&&g<w.w/2+1)th=1}out.push(th)}return[out.length,out.reduce((a,b)=>a+b,0),G.run.fight]});ok('打穆的时候闪不出风幕，也闪不进来',q[0]>5&&!q[1],q.join())}
await r.ev(()=>G.toCity('xuan'));
{const q=await sweep();ok('悬关：也一样',q.n>200&&!Object.keys(q.out).length,q.n+' 次 '+JSON.stringify(q.out))}
await r.ev(()=>G.toCity('que'));
{const q=await sweep();ok('换过城再回来，也一样',q.n>3000&&!Object.keys(q.out).length,q.n+' 次 '+JSON.stringify(q.out))}
console.log(bad?bad+' bad':'all passed');await r.b.close();if(bad)process.exitCode=1})().catch(e=>{console.log(e);process.exit(1)});
