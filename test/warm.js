// 载入时有没有把着色器都准备好：走一遍，看路上还有没有临时编译的。node warm.js [road|boss|city|first|back]，不写就五段都跑。有漏的就列出来，算失败
// 换一种顶点排法、混合方式，iPhone 上也要重新准备，所以这些一起记
// EMPTY=1 强制标题上没有任何水面的倒影和船迹。
const{open}=require('./lib');const only=process.argv[2];
const spy=(empty=false)=>{const pr=WebGL2RenderingContext.prototype,act=new WeakMap();window.SEEN=new Set();window.LATE=[];window.WATCH=false;let prog=null;
const up=pr.useProgram;pr.useProgram=function(p){prog=p;up.call(this,p)};const lp=pr.linkProgram;pr.linkProgram=function(p){if(WATCH)LATE.push('编译');lp.call(this,p)};
const key=(gl,mode)=>{let a=act.get(prog);if(!a){const n=gl.getProgramParameter(prog,gl.ACTIVE_ATTRIBUTES),L=[];for(let i=0;i<n;i++){const q=gl.getActiveAttrib(prog,i),l=gl.getAttribLocation(prog,q.name);if(l>=0)L.push([q.name,l])}act.set(prog,a={L,id:act.n=(act.n||0)+1})}
 const P=k=>gl.getParameter(k),A=(l,k)=>gl.getVertexAttrib(l,gl['VERTEX_ATTRIB_ARRAY_'+k]);
 return[a.id,mode,a.L.map(([n,l])=>n+':'+(A(l,'ENABLED')?['SIZE','TYPE','NORMALIZED','STRIDE','DIVISOR'].map(k=>+A(l,k)).join('/'):'-')).join(' '),gl.isEnabled(gl.BLEND)?['BLEND_SRC_RGB','BLEND_DST_RGB','BLEND_SRC_ALPHA','BLEND_DST_ALPHA'].map(k=>P(gl[k])).join():'不混合',gl.isEnabled(gl.SAMPLE_ALPHA_TO_COVERAGE)?'a2c':'',P(gl.FRAMEBUFFER_BINDING)?P(gl.SAMPLES):'屏幕'].join(' | ')};
for(const k of['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']){const f=pr[k];pr[k]=function(...a){const q=key(this,a[0]);if(!SEEN.has(q)){SEEN.add(q);if(WATCH)LATE.push(q)}return f.apply(this,a)}}
const id=setInterval(()=>{if(typeof G!=='undefined'&&G.setSize&&G.waterTick){
 const s=G.setSize;G.setSize=(w,h)=>s(w,h,.05,.06);clearInterval(id);
 // Force a title with no boats, posts or reflected lights in view. A later
 // visit to the quays should still use layouts drawn once during loading.
 if(empty){
   const tick=G.waterTick;window.emptyWater=new Set();
   G.waterTick=()=>{
     tick();if(G.mode!=='title')return;
     for(const m of G.scene.children){
       const g=m.geometry,a=g?.attributes;
       if(g?.isInstancedBufferGeometry&&(a.iL||a.iP||a.iH)){
         g.instanceCount=0;m.visible=false;emptyWater.add(m)
       }
     }
   }
 }
}},1)};
const prep='('+spy+')('+!!process.env.EMPTY+')';
const old=JSON.stringify(require('./saves/2026-12-mid.json'));
// 停在悬关的存档：打开网页时阕城的东西都还没出现过
const far=(()=>{const S=JSON.parse(old),R=S.road[S.cur];Object.assign(R,{city:'xuan',at:null,bell:'gate',intro:2,tut:99,gate:true,bells:{quay:1,hub:1},boss:{mu:1,heng:1},folk:{ji:1,ji_1:1,lao:1,sh:1,zh:5,k:{ban:1}},les:Object.fromEntries(['go','ev','at','lk','sk','ex','br','ch','bs','ul'].map(k=>[k,1]))});return JSON.stringify(S)})();
const part=async name=>{const r=await open(null,{init:name==='first'||name==='back'?`${prep};localStorage.setItem('chenyin.save.v2',${JSON.stringify(name==='back'?far:old)})`:prep,warm:1}),p=r.p,ev=(f,a)=>p.evaluate(f,a);let bad=0;await p.waitForFunction('G.ready===true',null,{timeout:90000});
const line=await ev(()=>{G.manual=true;G.sv.diff=2;G.adapt=()=>{};const a=JSON.stringify(G.warmed);let n=0;while(G.warmLeft()&&n++<9999)G.warmTick();for(let i=0;i<3;i++)G.frame(1/30);WATCH=true;return a+' 剩下 '+G.warmLeft()});console.log(name,line);
if(process.env.EMPTY)require('node:assert/strict').equal(await ev(()=>emptyWater.size),4);
const see=async t=>{const L=await ev(()=>LATE.splice(0));bad+=L.length;console.log(name,t,L.length?'漏了 '+L.length:'ok');for(const x of L)console.log('   ',x)};
// n frames, but only the first two of every ten are drawn
const run=n=>ev(n=>{const R=G.render;for(let i=0;i<n;i++){if(G.P)G.P.hp=9999;G.render=i%10<2?R:()=>{};G.frame(1/30)}G.render=R},n);
const go=(o={},id='xun')=>ev(([o,id])=>{const R=G.newRoad(id);Object.assign(R,{intro:2,tut:99,gate:true,bells:{quay:1,hub:1},boss:{mu:1},doors:{lang:1,xz:1,lift1:1,lift2:1,cable:1}},o);return void G.ui.start(id)},[o,id]);
const at=(x,y,z,a=0)=>ev(([x,y,z,a])=>{G.P.state='free';G.P.reset(x,G.ground(x,z,y,2,2)??y,z,a);G.snapCam()},[x,y,z,a]);
const spots=()=>ev(()=>{const S={};for(const o of G.folks)S[o.id]=o.at().slice(0,3);for(const f of G.run.foes)if(f.a)S[f.k]=S[f.k]||[f.x,f.y,f.z];return Object.entries(S)});
if(name==='road'){await go();await run(20);await see('开局');await ev(()=>G.P.begin(G.P.M.L[0],'L'));await run(20);await ev(()=>{G.P.state='free';G.P.res=100;G.P.ult()});await run(40);await see('寻 出招');for(const[k,[x,y,z]]of await spots()){await at(x+1.6,y,z+1.6);await run(12);await see(k)}}
if(name==='road'){for(const f of['shi','jiang','du','zhu']){await go({},f);await run(10);for(const k of['skill','ult']){await ev(k=>{G.P.state='free';G.P.res=100;G.P.stam=99;G.P[k]()},k);await run(50)}await see(f+' 出招')}}
const bosses=async()=>{for(const id of await ev(()=>G.bossList().map(D=>D.id))){await ev(id=>{const M=G.run,D=G.BOSSES[id];M.fight=false;if(!M.bs[id])M.mkBoss(id);const B=M.bs[id];for(const a of[B.a,...B.kin])a.act=true;G.P.dead=false;G.P.state='free';G.P.reset(...D.in);G.snapCam();M.B=null;M.startBoss(id)},id);await run(150);await see(id)}};
if(name==='boss'){await go();await bosses()}
const sail=async(c,x,y,z,a)=>{await at(x,y,z,a);await run(20);await ev(()=>G.run.look().f());await run(36);await p.waitForFunction(c=>G.city===c&&!G.lost&&G.mode==='game',c,{timeout:60000});await run(12);await see('到 '+c);for(let i=0;i<8&&await ev(()=>!!G.cine());i++)await run(60)};
if(name==='city'){await go({folk:{ji:1,ji_1:1,lao:1,sh:1,zh:5,k:{ban:1}},les:Object.fromEntries(['go','ev','at','lk','sk','ex','br','ch','bs','ul'].map(k=>[k,1]))});await sail('xuan',-6.7,.4,109,1.5);for(const[k,[x,y,z]]of await spots()){await at(x+1.6,y,z+1.6);await run(12)}await see('悬关一圈');await bosses();await go({city:'xuan',folk:{ji:1,ji_1:1,lao:1,sh:1,zh:5,k:{ban:1}},les:Object.fromEntries(['go','ev','at','lk','sk','ex','br','ch','bs','ul'].map(k=>[k,1]))});await run(20);await sail('que',-1.6,0,57.5,Math.PI);await sail('xuan',-6.7,.4,109,1.5)}
if(name==='back'){await ev(()=>void G.ui.start(G.sv.cur));await p.waitForFunction(()=>G.mode==='game'&&!G.lost);await run(30);await see('在悬关接着玩');for(const t of['第一次','再来一次']){await sail('que',-1.6,0,57.5,Math.PI);await at(-10,-6,70);await run(20);await see('下沉渠，'+t);await sail('xuan',-6.7,.4,109,1.5)}}
// 已经有存档的人，换一个角色从头开始，也要过一遍新手关
if(name==='first'){await ev(()=>{G.newRoad('zhu');G.ui.start('zhu')});await run(300);await see('新手关')}
await r.b.close();return bad};
(async()=>{let n=0;for(const k of only?[only]:['road','boss','city','first','back'])n+=await part(k);console.log(n?'失败：漏了 '+n+' 个':'通过');process.exitCode=n?1:0})().catch(e=>{console.log(e);process.exit(1)});
