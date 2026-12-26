const{start}=require('./n');(async()=>{const r=await start();const n=[];const W=process.argv[2]||'all';
const go=async(name,at,pts,o={})=>{if(W!=='all'&&!W.split(',').includes(name))return;await r.go(o.id||'xun',{tut:99,gate:true,bells:{quay:1},doors:o.doors||{},boss:o.boss||{}});await r.run(.3);
 await r.ev(([at,pts,sp])=>{const p=G.P;p.reset(...at);p.safe={x:p.x,y:p.y,z:p.z};G.snapCam();window.W=pts;window.wi=0;window.log=[];const M=G.run;G.sv.auto=false;
  window.step=()=>{const q=W[wi];if(!q){G.inp&&0;return[0,0]}const dx=q[0]-p.x,dz=q[1]-p.z,l=Math.hypot(dx,dz);if(l<.4){wi++}return[dx/l*sp,dz/l*sp]};G.readInput=()=>{const[a,b]=step();p.mx=a;p.mz=b;if(p.state==='free'){}};},[at,pts,o.sp||1]);
 let hp=null;for(let i=0;i<(o.T||40);i++){await r.run(.25);const s=await r.ev(()=>({x:+G.P.x.toFixed(1),y:+G.P.y.toFixed(1),z:+G.P.z.toFixed(1),hp:Math.round(G.P.hp),st:G.P.state,wi,sh:G.shots.length,f:G.run.foes.filter(f=>f.a&&f.o.ph).map(f=>[f.o.ph,f.a.hid?1:0,f.a.state,Math.round(f.a.hp)].join('/')).join(' '),cf:G.TRAP.coffin.on.toFixed(1)+','+G.TRAP.coffin.z.toFixed(1)}));if(hp!==null&&s.hp<hp)console.log(name,(i*.25).toFixed(2),'挨打',hp,'到',s.hp,JSON.stringify(s));hp=s.hp;if((o.shots||[]).includes(i)){await r.shot('tp_'+n.length);n.push('tp_'+n.length)}if(i===(o.T||40)-1||s.st==='dead'){console.log(name,'完',JSON.stringify(s));break}}};
await go('cross',[-35.5,1,87.2,1.3],[[-33,88.1],[-27,89.9],[-17.6,92.7]],{T:36,shots:[2,8,12,16]});
await go('corner',[27.6,5,32,.15],[[28.3,36],[28.9,40],[31,54]],{T:26,doors:{dye:1},shots:[1,5,8,10],sp:.6});
await go('dead',[11.6,2,46.5,1.57],[[14.4,48],[15.6,48.5]],{T:26,shots:[1,6,12,18]});
await go('coffin',[0,14,-23,PIx=Math.PI],[[0,-31],[0,-38]],{T:26,shots:[1,6,9,12],sp:.8});
await r.grid(n,4,'trap');await r.b.close()})()
