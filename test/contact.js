// Compare two independent TAA histories at the same pose, with just the shoe draw omitted in one.
// GPU=1 PIC=1 node test/contact.js [hero]    ENGINE=webkit and ENGINE=firefox use Playwright.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
function sample({pose,save}){
  const r=G.r,c=G.cam,p=G.P||G.actors[0],A=G.taa,gl=r.getContext(),canvas=r.domElement;
  const {width:w,height:h}=canvas;
  if(pose){
    const [x,y,z,aim,fov,b=0,d=0]=pose;
    c.clearViewOffset();c.position.set(p.x+x,p.y+y,p.z+z);c.fov=fov;
    c.lookAt(p.x+b,p.y+aim,p.z+d);c.updateProjectionMatrix();c.updateMatrixWorld();G.U.uCut.value=0
  }
  const render=r.render;
  let enabled=false,feet=0;
  r.render=function(scene,cam){
    const m=scene.children[0],u=m?.material?.uniforms;
    if(u?.heel&&u?.toe){
      feet=m.geometry.instanceCount;
      if(!enabled)return
    }
    return render.apply(this,arguments)
  };
  function read(flag){
    enabled=flag;A.n=A.f=0;
    for(let i=0;i<(A.on?8:1);i++){feet=0;G.render()}
    const q=new Uint8Array(w*h*4);
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,q);
    return {pixels:q,err:gl.getError(),calls:r.info.render.calls,tris:r.info.render.triangles}
  }
  try{
    const off=read(false),on=read(true);
    let pixels=0,energy=0;
    for(let j=1;j<off.pixels.length;j+=4){
      const d=off.pixels[j]-on.pixels[j];
      if(Math.abs(d)>1){pixels++;energy+=d}
    }
    return {feet,pixels,energy,errors:[on.err,off.err],calls:on.calls-off.calls,tris:on.tris-off.tris,
      img:save?canvas.toDataURL('image/png').split(',')[1]:null}
  }finally{r.render=render}
}
(async()=>{
  const id=process.argv[2]||'xun',r=await start({engine:process.env.ENGINE}),{go,run,ev,p}=r,errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,600))});
  const check=async(name,pose,expected,visible=expected>0)=>{
    const q=await ev(sample,{pose,save:!!process.env.PIC});
    if(q.img)fs.writeFileSync(path.join(__dirname,'../tmp/contact-'+name+'.png'),Buffer.from(q.img,'base64'));
    console.log(name,q.feet,q.calls,'draws',q.tris,'faces',q.pixels,'pixels',q.energy);
    assert.deepEqual(q.errors,[0,0]);assert.deepEqual(errors,[]);
    assert.equal(q.feet,expected,name);assert.equal(q.calls,+!!expected,name);assert.equal(q.tris,12*expected,name);
    if(visible)assert(q.energy>80&&q.pixels>10,'missing contact in '+name);
    else assert.equal(q.pixels,0,name)
  };
  const move=async(x=0,y=2,z=46)=>{
    await ev(([x,y,z])=>{G.P.reset(x,y,z,Math.PI);G.snapCam()},[x,y,z]);await run(.6,60)
  };
  try{
    const ok=await ev(()=>{Math.random=RNG(673);G.sv.aa=1;G.applyQ();return G.taa.on});
    if(!ok){console.log('Depth unavailable. Checking fallback only.')}
    await ev(id=>{G.setMode('select');G.stage(id,0);G.stageView={x:.5,y:.5,size:.58}},id);
    await run(.72,60);await check('stage',null,ok?2:0);
    await go(id,{tut:99,gate:true,bells:{quay:1},bell:'quay',boss:{mu:1}});
    await ev(()=>{for(const a of G.actors.slice())if(a.mon)a.remove()});
    const room=[-1.5,1.45,3.55,.87,33],boots=[1.6,1.1,-1.8,.22,29];
    await move(-5.4,1,89);await check('room',room,ok?2:0);
    await ev(()=>{G.sv.aa=0;G.applyQ()});await check('plain',room,0);
    if(!ok)return;
    await ev(()=>{G.sv.aa=1;G.applyQ()});
    await move(0,4.5,29.75);await check('steps',[1.9,1,1.9,.17,25],2);
    await move(14.1,-6.5,73);await check('canal',[1.45,1.,2.4,.2,26],0);
    await move();await ev(()=>{G.P.mesh.visible=false});await check('hidden',boots,0);
    await ev(()=>{G.P.mesh.visible=true;G.P.rig.wy+=.85;G.P.rig.upload()});await check('lifted',boots,0);
    await move();await ev(()=>{G.P.jump({x:.6,y:2,z:45,T:.62,hy:1.05})});
    await run(.3,60);await check('jump',[1.93,1.77,2.6,0,42],0);
    await move();await ev(()=>{
      const p=G.P,c=G.cam;c.clearViewOffset();c.position.set(p.x,p.y+2,p.z);
      c.lookAt(p.x+12,p.y+2,p.z);c.updateMatrixWorld()
    });await check('away',null,0);
    await ev(()=>{
      const p=G.P,s=window.panel=new THREE.Mesh(new THREE.BoxGeometry(4,3,.2),new THREE.MeshBasicMaterial({color:0x515669}));
      s.position.set(p.x,p.y+.5,p.z+1);G.scene.add(s)
    });
    await check('wall',[0,1.,2.5,.25,40],2,false);
    await ev(()=>{
      G.scene.remove(panel);panel.geometry.dispose();panel.material.dispose();delete window.panel;
      const M=G.run,p=G.P;M.mkBoss('heng');M.startBoss('heng');const t=M.boss;
      t.ai={tick(){t.mx=t.mz=0},reset(){},next(){}};
      t.reset(.42,2,45.42,0);t.act=true;p.reset(-.07,2,46.62,Math.PI);p.inv=10;G.setLock(t);G.snapCam()
    });await run(.42,60);
    await check('duo',[3.5,1.58,.81,.99,39,.1,-.63],4)
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
