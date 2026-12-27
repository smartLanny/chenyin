// being carried is not walking: basket, hoist, cable, coffin lift, boat. no footfall, legs at rest under him. through a wall of wind he still walks
// node test/ride.js [fighter]   pictures in tmp/ride.jpg
const{start}=require('./n'),X=require('./xuan_lib');process.on('unhandledRejection',e=>{console.log(String(e.stack||e).slice(0,700));process.exit(1)});
(async()=>{const id=process.argv[2]||'xun';let bad=0;const ok=(l,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',l,x)};
// go on for so long and write down what the feet do meanwhile, as he sees them himself, and the furthest the free hand goes in one frame. on: what counts as being under way
const watch=(r,sec,on)=>r.ev(([sec,on])=>{const R=G.render,S=new Function('return '+on),o={n:0,steps:0,gait:0,w:0,hand:0};G.render=()=>{};let s0=null,h=null,lo=null,hi=null,was=0;
  for(let i=0;i<sec*30;i++){const p=G.P;if(!p||G.lost)break;if(p.rig.step!==s0){const f=p.rig.step;s0=p.rig.step=k=>{if(was)o.steps++;f&&f(k)}}was=S()?1:0;G.frame(1/30);if(!was||G.P!==p||!S())continue;o.n++;{const q=p.rig.pos[5],d=h?Math.hypot(q.x-h[0],q.y-h[1],q.z-h[2]):0;h=[q.x,q.y,q.z];if(o.n<12)continue;o.hand=Math.max(o.hand,d)}
    const v=p.rig.feet.flatMap(f=>[f.lx,f.ly,f.lz]);lo=lo?lo.map((a,j)=>Math.min(a,v[j])):v;hi=hi?hi.map((a,j)=>Math.max(a,v[j])):v;o.gait=Math.max(o.gait,p.rig.gait)}
  G.render=R;if(lo)o.w=+Math.max(...hi.map((a,j)=>a-lo[j])).toFixed(3);o.gait=+o.gait.toFixed(2);o.hand=+o.hand.toFixed(3);return o},[sec,on]);
const still=(l,o)=>ok(l,o.n>20&&!o.steps&&o.gait<.1&&o.w<.06&&o.hand<.1,JSON.stringify(o)),shot=(r,i)=>r.shot('rd'+i),add=(o,q)=>({n:o.n+q.n,steps:o.steps+q.steps,gait:Math.max(o.gait,q.gait),w:Math.max(o.w,q.w),hand:Math.max(o.hand,q.hand)});
const press=(r,n)=>r.ev(n=>{const c=G.run.look();if(!c||!c.f||!c.n.includes(n))return c?c.n:'-';c.f();return 1},n);
// the basket belongs to the first city: under him there, nowhere near him in the other
const bask=(r,l,on)=>r.ev(()=>{const p=G.P,q=G.basket.m.position;return Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z)}).then(d=>ok(l+(on?': in the basket':': the first basket stays away'),on?d<.3:d>20,d.toFixed(2)));
const RIDE="G.run&&G.run.riding&&G.P.state==='leap'",LIFT="G.city==='xuan'&&G.XPLAY.lift.on&&G.run.riding",SEA="G.cine()&&G.P.state==='leap'";
// the two cities side by side, each in a page of its own
const que=async()=>{const r=await start({});const put=async(x,y,z,a)=>{await r.ev(([x,y,z,a])=>{G.P.reset(x,y,z,a);for(const f of G.run.foes)if(f.a)f.a.gone=true;G.snapCam()},[x,y,z,a]);await r.run(.7)};
  await r.go(id,{tut:99,gate:true,bells:{quay:1},doors:{basket:1},boss:{mu:1,dang:1},inq:{h:1}});await r.run(.5);const b=await r.ev('(({x0,y0,z0,x1,y1,z1})=>({x0,y0,z0,x1,y1,z1}))(G.basket)');
  for(const[i,l,x,y,z]of[[0,'basket down',b.x0,b.y0,b.z0],[1,'basket up',b.x1,b.y1,b.z1]]){await put(x,y,z,0);const k=await press(r,'坐吊篮');ok(l+' offered',k===1,k);const o=await watch(r,4,RIDE);await bask(r,l,1);await shot(r,i);still(l,add(o,await watch(r,7.5,RIDE)));ok(l+' over',await r.ev("G.P.state==='free'&&!G.run.riding&&!G.P.walkThru"))}
  // the hoist has a basket of its own: that one goes with him and the other stays where it is
  {await r.ev("G.run.R.doors.hoist=1");const h=await r.ev('G.FAR.hoist');for(const[i,l,q]of[[6,'hoist down',h.a],[7,'hoist up',h.b]]){await put(...q,0);const k=await press(r,'坐吊篮');ok(l+' offered',k===1,k);const o=await watch(r,4,RIDE);await bask(r,l,0);await shot(r,i);still(l,add(o,await watch(r,9.2,RIDE)));ok(l+' over',await r.ev("G.P.state==='free'&&!G.run.riding&&!G.P.walkThru"))}}
  await put(-4,.4,109.4,0);{const k=await press(r,'坐船去空冢');ok('boat offered',k===1,k);const o=await watch(r,4,SEA);await shot(r,2);still('boat',o);await r.run(4.6)}
  // the one time he does walk by himself
  {const w=await r.ev(()=>{delete G.run.R.boss.heng;const w=G.winds.find(w=>w.go&&w.b!=='bell');G.run.mkBoss&&!G.run.bs[w.b]&&G.run.mkBoss(w.b);w.on=1;const D=G.BOSSES[w.b],dx=w.x-D.c[0],dz=w.z-D.c[1],l=Math.hypot(dx,dz);return{b:w.b,x:w.x+dx/l*1.6,y:w.y,z:w.z+dz/l*1.6}});await put(w.x,w.y,w.z,0);await r.ev(b=>G.run.cross(G.winds.find(w=>w.b===b)),w.b);const o=await watch(r,.9,"G.P.walkThru&&G.P.state==='leap'");ok('through the wind on his own feet: '+w.b,o.steps>=2&&o.gait>.8,JSON.stringify(o))}
  return r};
const xuan=async()=>{const r=await X.go({id},{doors:{xz:1,lift1:1,lift2:1,cable:1},boss:{mu:1}});await r.clean();
  for(const[i,l,at,n]of[[3,'coffin up',[-1.15,0,24.9,Math.PI],'上去'],[4,'coffin down',[-1.15,28,19.2,0],'下去']]){await r.at(at);await r.run(.3);const k=await press(r,n);ok(l+' offered',k===1,k);const o=await watch(r,2.6,LIFT);await bask(r,l);await shot(r,i);still(l,add(o,await watch(r,7,LIFT)/* it slows down past the gap in the rock */));ok(l+' over',await r.ev("G.P.state==='free'&&!G.run.riding&&!G.P.walkThru"))}
  await r.at([-35.2,30,-25,-Math.PI/2]);await r.run(.3);{const k=await press(r,'坐索道');ok('cable offered',k===1,k);const o=await watch(r,2.7,RIDE);await bask(r,'cable');await shot(r,5);still('cable',add(o,await watch(r,1.6,RIDE)))}
  return r};
const R=await Promise.all([que(),xuan()]);R[0].grid([0,1,2,3,4,5,6,7].map(i=>'rd'+i),8,'ride');for(const r of R)await r.b.close();
console.log(bad?bad+' FAILED':'all passed');if(bad)process.exitCode=1})()
