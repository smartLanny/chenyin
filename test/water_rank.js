// GPU=1 node test/water_rank.js — compare the visible prefix and every lamp's learned state with a full stable sort.
const {launch}=require('./browser'),{listen}=require('./serve'),fs=require('node:fs'),path=require('node:path');
function exercise(){
 const peek=G.surfaceTest,S=peek(),base=S.lamps.slice(),p=G.cam.position,U=G.U,dir=new THREE.Vector3(),random=RNG(2765);
 const extra=Array.from({length:7},(_,i)=>({x:0,y:.3,z:0,c:[1,.55,.24],b:i<4?1:.6,w:0,see:0}));
 const oldLights=G.floatLights;
 const solid=G.solid,test=(ok,msg)=>{if(!ok)throw Error(G.city+' frame '+step+' '+msg)};
 let step=0,checks=0,empty=0,cut=0;
 for(;step<360;step++){
  const k=step%36;
  if(!k)p.set(random()*70-35,2+random()*16,random()*140-35);
  p.x+=.033;p.z-=.02;
  G.cam.lookAt(p.x+Math.sin(step*.047),p.y-.24,p.z+Math.cos(step*.047));
  G.cam.getWorldDirection(dir);
  const F=U.uFogY.value=k===9?-9.4:k===10?-5.65:-1.4;
  U.uPl.value.y=k===11?-6:0;U.uCut.value=k===11?1:0;
  S.lamps.length=0;if(k>2)S.lamps.push(...base);
  G.floatLights=step%8?[]:undefined;
  for(let i=0;i<step%8;i++){
   const l=extra[i];l.x=p.x+dir.x*(i<4?3:6+i);l.z=p.z+dir.z*3;
   G.floatLights.push(l)
  }
  const all=S.lamps.concat(G.floatLights||[]),lamps=all.map(l=>({...l})),a=[],q=[],rays=[];
  const L=S.L.array.slice(),C=S.C.array.slice(),P=S.PA.array.slice();
  let y=F-.35,turn=peek().turn;
  for(const o of [-6,-6.5,G.focus?G.focus.y:0])if(Math.abs(y-o)<.07)y=o-.07;
  if(S.was.distanceToSquared(p)>9)for(let i=0;i<S.lamps.length;i++)lamps[i].k=0;
  const hc=p.y-y,open=smooth(-.6,1.2,F-1.2-U.uPl.value.y+.6)*U.uCut.value;
  const on=1-smooth(.35,2.2,Math.abs(F+1.4))>0&&hc>.3&&open<.6;
  if(on){
   for(const o of S.posts){
    const x=o.x-p.x,z=o.z-p.z,d=Math.hypot(x,z);
    if(d<55&&x*dir.x+z*dir.z>-3)q.push([d,o])
   }
   q.sort((a,b)=>a[0]-b[0]);
   for(let i=0;i<40;i++){
    const o=q[i]?.[1];
    if(o)P.set([o.x,o.r,o.z,o.h*Math.min(1,(40-i)/6)],4*i);else P[i*4+3]=0
   }
   for(const l of lamps){
    const x=l.x-p.x,z=l.z-p.z,d=Math.hypot(x,z),h=l.y-y,t=hc/(hc+h);l.s=0;
    if(d>150||d<.5||(x*dir.x+z*dir.z)*t<-3)continue;
    l.mx=p.x+x*t;l.mz=p.z+z*t;l.s=l.b/(6+d*t+d*.25);a.push(l)
   }
   a.sort((a,b)=>b.s-a.s);
   const n=Math.min(28,a.length),ask=a.slice(0,n).filter(l=>!l.k);
   for(let j=0;j<3&&n;j++)ask.push(a[turn++%n]);
   for(const l of ask){
    let v=1;
    const x=l.x-l.mx,h=l.y-y,z=l.z-l.mz,r=Math.hypot(x,h,z),e=Math.min(60,r/.5|0);
    for(let j=1;j<e-2;j++){
     const u=j/e;if(u*r<.7)continue;
     const at=[l.mx+x*u,y+h*u,l.mz+z*u];rays.push(at);if(solid(...at)){v=0;break}
    }
    l.see=v;l.k=1
   }
   for(let i=0;i<28;i++){
    if(i>=n){C[i*4+3]=0;continue}
    const l=a[i],w=l.see*(n<28?1:smooth(0,.25,1-i/28));
    l.w+=(w-l.w)*(l.k===1?1:.12);l.k=2;
    L.set([l.x,l.y,l.z],4*i);
    for(let j=0;j<3;j++)C[i*4+j]=l.c[j]*Math.min(1,1.25/l.b);
    C[i*4+3]=l.w*(1-smooth(.05,.55,open))
   }
   if(!n)empty++;if(a.length>28)cut++
  }
  let i=0;
  G.solid=(x,y,z)=>{const t=rays[i++];test(t&&t[0]===x&&t[1]===y&&t[2]===z,'ray');return solid(x,y,z)};
  try{G.waterTick()}finally{G.solid=solid}
  checks+=i;test(i===rays.length&&peek().turn===turn,'turn');
  test(S.sea.position.y===y&&S.uY.value===y,'waterline');
  for(const [key,arr] of [['PA',P],['L',L],['C',C]])test(S[key].array.every((v,i)=>Object.is(v,arr[i])),key);
  for(let i=0;i<lamps.length;i++)for(const key of ['k','see','w','s','mx','mz'])test(Object.is(lamps[i][key],all[i][key]),'lamp '+i+' '+key);
  const posts=on?Math.min(40,q.length):0;
  test((S.pm.visible?S.pg.instanceCount:0)===posts&&(S.rg.visible?S.pg.instanceCount:0)===posts,'posts');
  const end=S.st.visible?S.g.instanceCount:0;
  if(on)for(let i=end;i<28;i++)test(C[i*4+3]===0,'lost light');
  const boats=on?Math.min(3,G.hulls.filter(h=>h.m.visible&&h.m.parent).length):0;
  test((S.hm.visible?S.hg.instanceCount:0)===boats,'boats')
 }
 S.lamps.length=0;S.lamps.push(...base);G.floatLights=oldLights;
 test(checks>0&&empty>0&&cut>0,'bad coverage');
 return {city:G.city,frames:step,rays:checks,empty,cut}
}
(async()=>{
 const server=await listen(),b=await launch();
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const js=fs.readFileSync(path.join(__dirname,'../docs/water.js'),'utf8');
  await p.route(/\/water\.js(?:\?|$)/,r=>r.fulfill({contentType:'text/javascript',body:js.replace('G.waterTick=()=>','G.surfaceTest=()=>({turn,was,lamps,posts,uY,sea,g,pg,hg,L,C,PA,st,pm,rg,hm});G.waterTick=()=>')}));
  await p.goto(server.url+'?cold');await p.waitForFunction(()=>G.ready,null,{timeout:60000});
  for(const city of ['que','xuan']){
   await p.evaluate(async city=>{
    G.manual=true;if(G.run)G.ui.title();
    Object.assign(G.newRoad('xun'),{city,intro:2,tut:99,bell:city==='que'?'quay':'gd',bells:{quay:1,gd:1}});
    await G.ui.start('xun');if(G.city!==city)throw Error(city)
   },city);
   console.log(await p.evaluate(exercise))
  }
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
