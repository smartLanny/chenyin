// 登钟路石台上的吊篮：下面先上不去，走到石台放下来，以后两头都能坐，读档还在，老存档不受影响，走去抱钟人的路短了多少。错了退出码是 1。PIC=1 出图 tmp/hoist.jpg
(async()=>{const r=await require('./n').start({dpr:process.env.PIC?2:1});const bad=[],ok=(n,v,x='')=>{console.log(v?'ok ':'?? ',n,x);if(!v)bad.push(n)},pics=[];r.p.on('pageerror',e=>{console.log('ERR',e.message);bad.push(e.message)});
const pic=async k=>{if(process.env.PIC){await r.shot(k);pics.push(k)}},put=async(q,a=0)=>{await r.ev(([x,y,z,a])=>{G.readInput=()=>{G.P.mx=G.P.mz=0};for(const f of G.run.foes)if(f.a){f.a.remove();f.a=null}G.P.reset(x,y,z,a);G.camYaw=a;G.snapCam()},[...q,a]);await r.run(.5)};
const look=()=>r.ev(()=>{const c=G.run.look();return c?[c.n,!!c.f]:['-',false]}),press=()=>r.ev(()=>{const c=G.run.look();c&&c.f&&c.f();return c&&c.n}),go=async q=>{await r.go('xun',{tut:99,gate:true,bells:{quay:1,hub:1},bell:'hub',boss:{mu:1},...q});await r.run(.4)};
const at=()=>r.ev(()=>[G.P.x,G.P.y,G.P.z].map(v=>+v.toFixed(1)));
await go({});const h=await r.ev(()=>G.FAR.hoist);
await put(h.b,2.6);let k=await look();ok('没放下来以前，下面只看得见空绳子',k[0]==='绳子另一头没有放下来'&&!k[1],k);await pic('ho0');
await put(h.a,-2.6);k=await look();ok('石台上可以把它放下来',k[0]==='放下吊篮'&&k[1],k);await pic('ho1');await press();await r.run(1.2);ok('放下以后记进存档',await r.ev(()=>G.run.R.doors.hoist===1&&G.P.state==='free'));
k=await look();ok('再按就是坐上去',k[0]==='坐吊篮',k);
const ride=async(l,to,mid)=>{await press();await r.run(.8);let t=.2;for(;t<20;t+=.25){await r.run(.25);if(!await r.ev(()=>G.run.riding))break;if(mid&&Math.abs(t-mid)<.13)await pic(mid>7?'ho3':'ho2')}
  const p=await at();ok(l+'，'+t.toFixed(1)+' 秒到，站在地上',Math.hypot(p[0]-to[0],p[1]-to[1],p[2]-to[2])<.3&&await r.ev(()=>G.P.state==='free'&&!G.P.walkThru),p)};
await ride('坐下去',h.b,6);await pic('ho4');k=await look();ok('下面接着就能坐回去',k[0]==='坐吊篮',k);await ride('坐上来',h.a,9);
// with everybody still standing up there: nobody hits him before he has had time to look round. and he does not slide about in the basket, whatever the frames are like
for(const fps of[60,30,20]){await go({doors:{hoist:1}});await r.ev(q=>{G.readInput=()=>{G.P.mx=G.P.mz=0};G.P.reset(...q,0);G.snapCam()},h.b);await r.run(.5);await press();
  const s=await r.ev(fps=>{const R=G.render,p=G.P,o={gap:0,hit:-1,t:0,hp:p.hp};G.render=()=>{};let was=0,on=0;for(let i=0;i<20*fps;i++){G.frame(1/fps);if(G.run.riding){on=1;const m=G.FAR.hoist.m[0].position;if(was++)o.gap=Math.max(o.gap,Math.hypot(p.rig.wx-m.x,p.rig.wz-m.z))}else if(on){o.t+=1/fps;if(o.hit<0&&p.hp<o.hp)o.hit=o.t;if(o.t>3)break}}G.render=R;return o},fps);
  ok('敌人都在，坐上来以后一秒内不挨打，'+fps+' 帧',s.t>3&&(s.hit<0||s.hit>1),'第一下 '+(s.hit<0?'没有':s.hit.toFixed(2)+' 秒'));ok('人和篮子不错开，'+fps+' 帧',s.gap<.02,s.gap.toFixed(3))}
await go({});await put(h.a);await press();await r.run(1.2);
// stop half way over: the next time he stands where he got in, never in the air
await press();await r.run(7);ok('还在半空里',await r.ev(()=>G.run.riding===2&&G.P.y>20),await at());const q=await r.ev(()=>{G.run.save();return G.run.R.at});ok('半空中退出，存的是上篮子的地方',Math.hypot(q.x-h.a[0],q.y-h.a[1],q.z-h.a[2])<.5,JSON.stringify(q));
await r.ev(()=>{G.ui.start('xun')});await r.run(.6);ok('读档以后还是放下来的，不在半空',await r.ev(()=>G.run.R.doors.hoist===1&&!G.run.riding&&G.P.state==='free'),await at());
await go({doors:undefined});await put(h.b);k=await look();ok('没有这一项的老存档照旧',k[0]==='绳子另一头没有放下来',k);
// how far it is on foot, on the floor itself, as far.js counts it
const far=(s,t)=>r.ev(([s,t])=>{for(const d of G.doors)for(const q of d.obs)q.r=-9;for(const w of G.winds)for(const q of w.obs)q.r=-9;const st=.4,D=[];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.abs(a)===1||Math.abs(b)===1)if(Math.abs(a)+Math.abs(b)!==2||a&&b)D.push([a,b,Math.hypot(a,b)*st]);
  const free=(x,z,y,up,dn)=>{const g=G.ground(x,z,y,up,dn);return g===null||G.blocked(x,z,g,.38)?null:g},key=(a,y,b)=>((a+400)*2000+b+1000)*200+Math.round(y/1.2)+50,done=new Set(),best=new Map(),bk=[],push=(a,y,b,d)=>{const i=Math.round(d*10);(bk[i]||(bk[i]=[])).push([a,y,b,d])};let S=null;for(let q=0;!S&&q<3;q+=.4)for(let i=0;!S&&i<12;i++){const x=s[0]+Math.sin(i*.5236)*q,z=s[2]+Math.cos(i*.5236)*q,y=free(x,z,s[1],2,2);if(y!==null)S=[x,y,z]}
  push(Math.round(S[0]/st),S[1],Math.round(S[2]/st),0);for(let i=0;i<bk.length;i++)for(const[a,y,b,d]of bk[i]||[]){const k=key(a,y,b);if(done.has(k))continue;done.add(k);const X=a*st,Z=b*st;if(Math.hypot(t[0]-X,t[2]-Z)<1&&Math.abs(t[1]-y)<1.6)return Math.round(d);for(const[u,v,c]of D){const g=free(X+u*st,Z+v*st,y,.6,1.6);if(g===null||Math.abs(u)+Math.abs(v)>1&&free(X+u*st/2,Z+v*st/2,y,.6,1.6)===null)continue;const e=d+Math.hypot(c,g-y),q=key(a+u,g,b+v);if((best.get(q)??1e9)<=e)continue;best.set(q,e);push(a+u,g,b+v,e)}}return null},[s,t]);
const inn=await r.ev(()=>G.BOSSES.bell.in),bell=[2.2,12,4.8],a=await far(bell,inn),b=await far(bell,h.b),c=await far(h.a,inn);ok('停灵庭归钟到抱钟人门口：一路走 '+a+' 米，坐吊篮只走 '+(b+c)+' 米',b&&c&&b+c<a*.5,[b,c]);
if(pics.length)r.grid(pics,pics.length,'hoist');await r.b.close();console.log(bad.length?'错：'+bad.length:'都对');process.exit(bad.length?1:0)})().catch(e=>{console.log(e);process.exit(1)})
