// node test/pair.js   千管廊管子后面的合葬室：打哪三根才开，走得进去，拿得到合葬环，读档还开着，连战里关着。有错退出码是 1
(async()=>{const r=await require('./n').start();const bad=[],ok=(n,v)=>{console.log(v?'ok ':'?? ',n);if(!v)bad.push(n)};
const go=async(id='xun',road={})=>{await r.go(id,{tut:99,bells:{quay:1,hub:1},boss:{mu:1},doors:{lang:1},...road});await r.run(.4);await r.ev(()=>{window.W=[0,0];G.readInput=()=>{G.P.mx=W[0];G.P.mz=W[1];G.P.sprint=false};G.run.foes.forEach(f=>{if(f.a){f.a.remove();f.a=null}});G.run.foes=[]})};
const put=(x,y,z,yaw=Math.PI)=>r.ev(([x,y,z,yaw])=>{const p=G.P;p.reset(x,G.ground(x,z,y,2,2)??y,z,yaw);p.state='free';p.inv=0;p.stam=p.stM;G.setLock(null);W[0]=W[1]=0;G.camYaw=yaw;G.snapCam()},[x,y,z,yaw]);
const st=()=>r.ev(()=>({open:G.PAIR.open(),x:G.P.x,y:G.P.y,z:G.P.z,sv:G.run.R.doors.pair,solid:G.solid(0,22,-51),off:!!G.AREAS.pair.off}));
const walk=async(x,z,sec)=>{await r.ev(a=>{W[0]=a[0];W[1]=a[1]},[x,z]);await r.run(sec);await r.ev(()=>{W[0]=W[1]=0})};
const hit=async()=>{await r.ev(()=>{G.P.attack()});await r.run(.9)};
await go();await put(0,20,-46.5);await walk(0,-1,2);let s=await st();ok('关着的时候走不进去 z='+s.z.toFixed(2),!s.open&&s.z>-50.2&&s.solid&&s.off);
for(const x of[-3.6,-2,2,4]){await put(x,20,-49.1);await hit();s=await st();ok('打旁边的管子不开 x='+x,!s.open)}
await put(0,20,-44.9);await hit();s=await st();ok('隔着五米多砍不到，不开',!s.open);
await go();await put(0,20,-49);await hit();s=await st();ok('打中间的管子就开，存档记下了',s.open&&s.sv===1);await r.run(3);s=await st();ok('石头让开了',!s.solid);await walk(0,-1,2.2);s=await st();ok('走进去了，停在棺床前面 z='+s.z.toFixed(2),s.z<-53&&s.z>-54);
ok('地图上这才有它',!s.off);await walk(1,0,.25);const L=await r.ev(()=>{const M=G.run,q=M.look();if(q&&q.k==='loot')q.f();return q&&q.k});await r.run(1);
s=await r.ev(()=>({inv:G.run.R.inv.includes('pair'),x:G.P.x,z:G.P.z,i:G.CAST.que.loot.findIndex(l=>l.k==='pair'),n:G.CAST.que.loot.length}));ok(`站在棺床前面就捡得到合葬环 (${s.x.toFixed(1)}, ${s.z.toFixed(1)})`,L==='loot'&&s.inv);ok('它排在拾取表的最后',s.i===s.n-1);
// 出得来
await walk(1,0,1.2);await walk(0,-1,1.6);s=await st();ok(`棺床右边走得进去 (${s.x.toFixed(1)}, ${s.z.toFixed(1)})`,s.z<-55.9);await walk(0,1,1.4);await walk(-1,0,.62);await walk(0,1,2.4);s=await st();ok('走得出来 z='+s.z.toFixed(2),s.z>-49);
for(const id of['shi','jiang','du','zhu']){await go(id);await put(0,20,-48.9);await hit();s=await st();ok(id+' 也打得开',s.open)}
await go('zhu');await put(-1,20,-44);await r.ev(()=>{const p=G.P;G.shots.push({x:-1,y:21.3,z:-46,vx:0,vy:0,vz:-14,t:1,r:.2,d:1,by:p,kind:'dart',hit:new Set()})});await r.run(.8);s=await st();ok('飞过去的东西打中也开',s.open);
await go('xun');await put(1,20,-48.6);await r.ev(()=>{G.P.mz=-1;W[1]=-1;G.P.dodge&&G.P.dodge()});await r.run(.7);s=await st();ok('滚上去也开',s.open);
await go('xun',{doors:{lang:1,pair:1}});s=await st();ok('读档还开着',s.open&&!s.solid);await put(0,20,-47);await walk(0,-1,2.6);s=await st();ok('直接走进去',s.z<-53);
await go('xun',{doors:{lang:1}});s=await st();ok('换一条没开过的路，又关着',!s.open&&s.solid);
await r.ev(()=>G.startRush&&G.startRush('xun'));await r.run(.5);s=await r.ev(()=>({rush:!!G.run.rush,open:G.PAIR.open()}));console.log('   连战',JSON.stringify(s));if(s.rush)ok('连战里关着',!s.open);
if(r.errs)console.log(r.errs);await r.b.close();console.log(bad.length?'错：'+bad.length:'都对');process.exit(bad.length?1:0)})()
