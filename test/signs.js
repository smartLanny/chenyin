// 沉市两边的记号：西边的风箱一下一下地动，炉火跟着亮，穆倒下以后停；去二郎庙路边的布上有狗的影子，走近就跑，二郎倒下以后没有。错了退出码是 1。PIC=1 出图 tmp/signs.jpg，WIDE=1 换横屏
(async()=>{const W=process.env.WIDE,r=await require('./n').start({dpr:process.env.PIC?2:1,...(W?{w:844,h:390}:{})});const bad=[],ok=(n,v,x='')=>{console.log(v?'ok ':'?? ',n,x);if(!v)bad.push(n)},pics=[];r.p.on('pageerror',e=>{console.log('ERR',e.message);bad.push(e.message)});
const pic=async k=>{if(process.env.PIC){await r.shot(k);pics.push(k)}},go=async(boss,x,y,z,a,more={})=>{await r.go('xun',{tut:99,gate:true,bells:{quay:1},boss,...more});await r.run(.3);await r.ev(([x,y,z,a])=>{G.readInput=()=>{G.P.mx=G.P.mz=0};for(const f of G.run.foes)if(f.a){f.a.remove();f.a=null}const p=G.P;p.reset(x,y,z,a);p.inv=999;G.camYaw=a;G.snapCam();window.SND={bellows:0,pant:0};G.sfx=G.sfx||{};for(const k in SND){const f=G.sfx[k];G.sfx[k]=(...q)=>{SND[k]++}}},[x,y,z,a])};
const watch=async(sec,js)=>{const a=[];for(let t=0;t<sec;t+=.1){await r.run(.1);a.push(await r.ev(js))}return a},span=a=>Math.max(...a)-Math.min(...a),snd=()=>r.ev(()=>SND);
// ---- west
await go({},0,2,43,-1.7);let a=await watch(11,()=>G.SIGNS.heat);const n=a.filter((v,i)=>i&&a[i-1]<.5&&v>=.5).length;ok('站在广场上，炉火一亮一暗，十一秒里亮了 '+n+' 次',n>=3&&n<=5&&span(a)>.6,span(a).toFixed(2));ok('听得见风箱',(await snd()).bellows>=3,(await snd()).bellows);await pic('si0');
await r.ev(()=>{G.run.R.boss.mu=1});await r.run(5);a=await watch(6,()=>G.SIGNS.heat);ok('穆倒下以后，风箱停了',Math.max(...a)<.08,Math.max(...a).toFixed(3));const s0=(await snd()).bellows;await r.run(6);ok('也不响了',(await snd()).bellows===s0);await pic('si1');
await go({mu:1},0,2,43,-1.7);a=await watch(3,()=>G.SIGNS.air);ok('读档进来也是停的',a[a.length-1]<.05,a[a.length-1].toFixed(3));
// ---- east
await go({mu:1},0,2,43,1.6);await r.run(.6);await pic('si2');
await go({},24.6,5,27,2.2);let d=[];const see=new Set();for(let t=0;t<14;t+=.2){await r.run(.2);const w=await r.ev(()=>[G.SIGNS.dog.st,G.SIGNS.dog.x]);see.add(w[0]);d.push(w[1]);if(w[0]==='look'&&!see.has('shot')){see.add('shot');await r.run(1.8);await pic('si3')}}ok('影子走进来，停一停，再走出去',['in','look','go'].every(k=>see.has(k)),[...see].join());ok('听得见喘气',(await snd()).pant>5,(await snd()).pant);
const q=await r.ev(()=>G.FAR.sheet);for(let i=0;i<80&&await r.ev(()=>G.SIGNS.dog.st)!=='look';i++)await r.run(.2);
await r.ev(q=>{const p=G.P,x=q.x+Math.sin(q.a)*3.6,z=q.z+Math.cos(q.a)*3.6;p.reset(x,G.ground(x,z,q.y+.5,2,2)??q.y,z,q.a+Math.PI);G.snapCam()},q);await r.run(.2);const g=await r.ev(()=>G.SIGNS.dog.st);await r.run(3);ok('走近了，它马上跑掉，人站着就不再出现',g==='go'&&await r.ev(()=>G.SIGNS.dog.st)==='off',g);await r.run(12);ok('等着也不来',await r.ev(()=>G.SIGNS.dog.st)==='off');
await go({hounds:1},24.6,5,27,2.2);a=await watch(9,()=>G.SIGNS.dog.st==='off'?0:1);ok('二郎倒下以后没有影子',Math.max(...a)===0);await pic('si4');
if(pics.length)r.grid(pics,W?2:pics.length,'signs');await r.b.close();console.log(bad.length?'错：'+bad.length:'都对');process.exit(bad.length?1:0)})().catch(e=>{console.log(e);process.exit(1)})
