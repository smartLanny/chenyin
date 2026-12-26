// node test/nine.js   灵堂外墙上的九盏灯：穆倒下以前不亮，倒下以后一盏一盏亮到第八盏，衡倒下以后灭掉。错了退出码是 1。PIC=1 出图 tmp/nine.jpg
(async()=>{const r=await require('./n').start({dpr:process.env.PIC?2:1});const bad=[],ok=(n,v)=>{console.log(v?'ok ':'?? ',n);if(!v)bad.push(n)};
const go=async(road={})=>{await r.go('xun',{tut:99,bells:{quay:1,hub:1},bell:'hub',...road});await r.run(.4);await r.ev(()=>{G.readInput=()=>{G.P.mx=G.P.mz=0}})},n=()=>r.ev(()=>G.NINE.n),pics=[];
const pic=async k=>{if(process.env.PIC){await r.shot(k);pics.push(k)}};
await go({boss:{},bell:'quay'});await r.run(3);ok('穆还在，一盏也不亮',await n()===0);
await r.ev(()=>{const M=G.run,p=G.P;M.foes.forEach(f=>{if(f.a){f.a.remove();f.a=null}});p.reset(...G.BOSSES.mu.in);p.inv=999;G.snapCam();M.startBoss('mu')});await r.run(2);ok('打着的时候不亮',await n()===0);
await r.ev(()=>{const a=G.run.bs.mu.a;a.hp=1;a.hurt(60,0,G.P,0,1)});await r.run(.5);ok('穆倒下了',await r.ev(()=>!!G.run.R.boss.mu));await r.run(1.4);ok('先静一会儿',await n()===0);
const at=[];let t=1.9;const wait=async e=>{for(;t<e;t+=.1){await r.run(.1);const k=await n();if(k!==at.length){at.push(+t.toFixed(1));if(k===4||k===8)await pic('a'+k)}}};
await wait(8.5);ok('背对着它们，隔两秒多亮一盏 '+at.join(' '),at.length>1&&at.length<5&&at[1]-at[0]>2);const m=at.length;
await r.ev(()=>{const p=G.P,y=Math.atan2(-34-p.x,-8-p.z);p.yaw=y;G.camYaw=y;G.snapCam()});await wait(15.5);ok('转过来看，剩下的很快亮完，停在第八盏 '+at.slice(m).join(' '),at.length===8&&at[7]-at[m]<.7*(8-m)&&await n()===8);
await go({boss:{mu:1}});ok('读档时已经亮着八盏',await n()===8);const f=await r.ev(()=>{const p=G.P,h=[-34,-8];return Math.abs(((Math.atan2(h[0]-p.x,h[1]-p.z)-p.yaw+9.4248)%6.2832)-3.1416)});ok('在停灵庭醒来，脸朝着灯 差 '+f.toFixed(2),f<.35);await r.run(1);await pic('n1');
await r.ev(()=>{const M=G.run;M.R.boss.heng=1;G.emit('down',M,'heng')});await r.run(5);ok('衡倒下以后一盏一盏灭了',await n()===0);await pic('n2');
await go({boss:{mu:1,heng:1}});ok('以后读档也是灭的',await n()===0);
if(pics.length)r.grid(pics,pics.length,'nine');await r.b.close();console.log(bad.length?'错：'+bad.length:'都对');process.exit(bad.length?1:0)})()
