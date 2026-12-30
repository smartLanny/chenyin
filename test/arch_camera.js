// GPU=1 [FPS=60] [WIDE=1] [PASS=1] [AA=0] [PIC=1] node test/arch_camera.js
// Start with an empty profile. Run into the first passage, lock on, then stop or run past the guard.
process.env.DIFF??='1';
const {start}=require('./n'),assert=require('node:assert/strict');
const {WIDE,PASS,PIC,BASE,AA}=process.env,fps=+process.env.FPS||60,w=WIDE?844:390,h=WIDE?390:844;
(async()=>{
 const r=await start({w,h}),{p,ev}=r;
 try{
  const touch=await r.fingers();
  assert.equal(await ev(()=>Object.keys(G.sv.road).length),0);
  await p.tap('[data-a=sel]');await p.tap('#scr [data-go]');
  await p.waitForFunction(()=>G.mode==='game'&&G.P?.hp>0,null,{timeout:60000});
  if(AA!=null)await ev(aa=>{G.sv.aa=aa;G.applyQ()},+AA);
  await ev(fps=>{
   const draw=G.render;
   try{
    G.render=()=>{};let seen=false;
    for(let i=0;i<17*fps;i++){G.frame(1/fps);if(G.cine())seen=true;else if(seen)break}
    for(let i=0;i<Math.round(.45*fps);i++)G.frame(1/fps)
   }finally{G.render=draw}
   const walls=[],ray=new THREE.Raycaster(),hits=[],pt=V3(),dir=V3();
   G.scene.traverse(m=>{
    if(!m.isMesh||m.material!==G.wMat)return;
    const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();
    const b=g.boundingBox;if(b.min.z<226&&b.max.z>205&&b.min.x<5&&b.max.x>-5)walls.push(m)
   });
   // Test the view against the actual front faces. The mesh includes thinner brickwork than the navigation grid.
   const visible=a=>{
    pt.set(a.x,a.ly+1.53,a.z);
    const eye=G.cam.position;dir.subVectors(pt,eye);
    ray.near=G.cam.near;ray.far=dir.length()-.5;ray.set(eye,dir.normalize());
    hits.length=0;ray.intersectObjects(walls,false,hits);pt.project(G.cam);
    return !hits.length&&Math.abs(pt.x)<1&&Math.abs(pt.y)<1&&pt.z<1
   };
   window.arch={p:0,a:0,wind:0,seen:0,guard:G.run.foes.find(f=>f.o?.t==='back').a,visible}
  },fps);
  assert.ok(await ev(()=>G.run.R.intro===1&&!G.cine()&&G.P.id==='xun'&&!!arch.guard));
  const at={id:7,x:84,y:h-170},lock=Math.round((PASS?1.3:1.16)*fps),stop=Math.round((PASS?3.5:1.4)*fps);
  const box=await p.locator('#kL').boundingBox();
  await touch('touchStart',[{...at,y:h-108}]);await touch('touchMove',[at]);
  const take=new Set([lock,stop,...(PIC?[1.65,1.9,2,2.15,2.3,2.5].map(t=>Math.round(t*fps)):[]),Math.round(3.5*fps)]);
  let first=0;
  for(const next of [...take].sort((a,b)=>a-b)){
   await ev(([n,fps,pic,first])=>{
    const R=G.render;if(!pic)G.render=()=>{};
    try{
     const a=arch.guard;
     for(let j=0;j<n;j++){
      // Pin each tick so a wall-clock sound sample cannot change the following attack.
      Math.random=RNG(57+(first+j+1)*1031);G.frame(1/fps);G.cam.updateMatrixWorld();
      if(G.U.uCut.value!==0)throw Error('opened the tomb wall');
      if(!arch.visible(G.P))arch.p++;
      if(a.state==='atk'&&a.t<=a.wt){arch.wind++;if(arch.visible(a))arch.seen++;else arch.a++}
     }
    }finally{G.render=R}
   },[next-first,fps,!!PIC,first]);
   if(next===lock){
    await touch('touchStart',[at,{id:8,x:box.x+box.width/2,y:box.y+box.height/2}]);
    assert.ok(await ev(()=>G.P.lock===arch.guard))
   }
   if(next===stop)await touch('touchEnd',[]);
   if(PIC)await p.screenshot({path:'tmp/arch-'+w+'-'+next+'.jpg',type:'jpeg',quality:95});
   first=next
  }
  const s=await ev(()=>({playerHidden:arch.p,warning:arch.wind,visible:arch.seen,hidden:arch.a,position:G.P.z,hp:G.P.hp}));
  console.log(w,h,fps,s);
  assert.ok(s.warning>=.3*fps&&s.position<215);
  if(!BASE){
   assert.equal(s.playerHidden,0);
   if(PASS)assert.ok(s.visible>=.25*fps); // he can get behind the camera after the two pass
   else assert.equal(s.hidden,0)
  }
 }finally{await r.b.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1});
