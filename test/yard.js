// the temple yard: from above, from the stair, in a fight, and where its fence stands. node test/yard.js <out>
const{start}=require('./n');(async()=>{const out=process.argv[2]||'yd';const r=await start({w:390,h:640}),N=[];r.p.on('pageerror',e=>console.log('ERR',e.message));await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1}});console.log(await r.ev(()=>`houses ${G.houses} obs ${G.obs.length} lamps ${G.kit?G.kit.lamps.length:'-'}`));
const cam=async(n,c,t,f)=>{await r.ev(([c,t,f])=>{const R=G._R||(G._R=G.render);G.render=()=>{const k=G.cam;k.position.set(...c);k.fov=f;k.near=.5;k.updateProjectionMatrix();k.lookAt(...t);G.U.uCut.value=0;R()}},[c,t,f]);await r.shot(out+n);N.push(out+n)};const back=()=>r.ev('G.render=G._R');
await r.ev(()=>{G.P.reset(23,9,15.6,PI);G.P.inv=99;G.snapCam()});await r.run(.2);
await cam('a',[25.2,11.6,10.5],[25.2,10.4,4.7],50);await cam('b',[21,12,9],[25.2,10,4.7],56);await back();
await r.ev(()=>{G.P.reset(23,9,16.2,PI);G.snapCam();G.readInput=()=>{G.P.mx=G.P.mz=0;G.P.inv=9};G.run.startBoss('hounds')});for(let i=0;i<4;i++){await r.run(i?.9:.5);await r.shot(out+'f'+i);N.push(out+'f'+i)}
// walk every way from the middle to the lip
console.log(await r.ev(()=>{let s='';for(let i=0;i<16;i++){const a=i/16*TAU,e={x:24.6,y:9,z:10.6};for(let k=0;k<200;k++){const x=e.x+Math.sin(a)*.1,z=e.z+Math.cos(a)*.1,g=G.ground(x,z,e.y);if(g===null||G.blocked(x,z,e.y,.35))break;e.x=x;e.z=z;e.y=g}s+=`${(i*22.5)|0}°:${hyp(e.x-24.6,e.z-10.6).toFixed(1)} `}return s}));
r.grid(N,4,out);await r.b.close()})().catch(e=>{console.log(e);process.exit(1)})
