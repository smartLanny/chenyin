// GPU=1 node test/map_detail.js. PIC=1 also saves close views of the joins in tmp/.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');

function inspect(){
  const world=G.scene.children.filter(o=>!o.matrixAutoUpdate&&o.material===G.wMat);
  // A shadow or colour pass can have left the index cut to the last view.
  for(const m of world)m.onAfterShadow();
  const cast=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0);
  function ray(x,y,z,d=down){
    cast.set(new THREE.Vector3(x,y,z),d);cast.far=1;
    return cast.intersectObjects(world,false).map(h=>{
      const a=h.object.geometry.attributes,i=h.face.a*4+3;
      return {face:h.face,h:h.point.y,p:a.position,mat:a.aC.array[i],angle:a.aL.array[i]*Math.PI/255};
    });
  }
  // Check the stored direction against the long edge of every real board on the causeway.
  let planks=0,error=0;
  const n=Math.round(Math.hypot(21,6.3)/.34);
  for(let i=0;i<n;i++){
    const t=(i+.5)/n,hit=ray(-12.9-21*t,1.05,94.15-6.3*t).find(q=>q.mat===76&&q.h>.97);
    if(!hit)continue;
    const {p,face,angle}=hit,b=new THREE.Vector3().fromBufferAttribute(p,face.b);
    const edge=new THREE.Vector3().fromBufferAttribute(p,face.c).sub(b);
    if(edge.length()<.5)edge.fromBufferAttribute(p,face.a).sub(b);
    edge.normalize();error=Math.max(error,Math.abs(edge.x*Math.sin(angle)+edge.z*Math.cos(angle)));
    planks++;
  }
  // Find the cross-bench of the tied skiff and the floor under it.
  const yaw=1.35,bench=ray(-9.4-Math.cos(yaw),-1,106.6+Math.sin(yaw)).filter(q=>q.mat===76);
  const boat=bench.length===2&&Math.abs(Math.cos(bench[0].angle-bench[1].angle))<.01;
  // Sample both sides of the yard entrance and walk the path across it.
  let intrusions=0;
  for(let x=4.8;x<6;x+=.15)for(let z=90;z<93.5;z+=.2){
    const floor=ray(x,1.05,z).find(q=>q.mat===196||q.mat===36);
    if(!floor||floor.mat!==196||Math.abs(floor.h-1)>.001)intrusions++;
  }
  const path=Array.from({length:19},(_,i)=>G.ground(4.6+i*.14,92-i*.05,1));
  const panes=[12.68,12.867,13.04].map(x=>ray(x,4.25,40.4,new THREE.Vector3(0,0,-1))[0].mat);
  return {n,planks,error,boat,intrusions,level:path.every(y=>y===1),panes};
}
function picture([cam,target,fov,rope,pic]){
  const c=G.cam,r=G.r,b=G.basket.rope,original=b.material,gl=r.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
  c.position.set(...cam);c.lookAt(...target);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld();
  function draw(){
    G.taa.n=0;G.taa.f=0;for(let i=0;i<(G.taa.on?6:1);i++)G.render();
    if(!rope)return;
    const p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);return p;
  }
  const cut=draw(),png=pic&&gl.canvas.toDataURL();
  if(!rope)return {png};
  // Hold the character and camera still. Compare the cable with and without line-of-sight fading.
  const full=G.fadeMat();
  try{
    b.material=full;const solid=draw();b.visible=false;const off=draw();let kept=0,total=0;
    // Only the part crossing the figure should disappear. The end supports are off to the side.
    for(let y=h*.45|0;y<h*.85;y++)for(let x=w*.25|0;x<w*.75;x++){
      const i=(y*w+x)*4;
      kept+=Math.abs(cut[i]-off[i])+Math.abs(cut[i+1]-off[i+1])+Math.abs(cut[i+2]-off[i+2]);
      total+=Math.abs(solid[i]-off[i])+Math.abs(solid[i+1]-off[i+1])+Math.abs(solid[i+2]-off[i+2]);
    }
    return {png,total,fraction:kept/total};
  }finally{b.material=original;b.visible=true;full.dispose()}
}
(async()=>{
  const r=await start({w:780,h:470}),pic=!!process.env.PIC;
  try{
    await r.go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1,hub:1},boss:{mu:1},doors:{lang:1,basket:1}});
    await r.run(1);
    const q=await r.ev(inspect);console.log(q);
    const cap=async(name,pos,cam,target,fov,rope=false)=>{
      await r.ev(([x,y,z,a])=>{G.P.reset(x,y,z,a);G.P.inv=5;G.snapCam()},pos);await r.run(.36);
      const {png,total,fraction}=await r.ev(picture,[cam,target,fov,rope,pic]);
      if(pic)fs.writeFileSync(path.join(__dirname,'../tmp/detail-'+name+'.png'),Buffer.from(png.split(',')[1],'base64'));
      if(rope){console.log(name,{total,fraction});assert.ok(total>10000&&fraction<.45)}
    };
    if(pic){
      await cap('yard',[2.5,1,91.3,1.57],[2.5,3.9,92],[5.6,1,92],50);
      await cap('bridge',[-25.8,1,90.2,-1.86],[-23.7,3.7,90.9],[-26.4,1,90.1],48);
      await cap('skiff',[-4,.4,109,Math.PI],[-11.8,1.55,110.35],[-9.4,-1,106.6],46);
      await cap('boat',[-4,.4,109,0],[-3,1.8,116],[-3,-1,114.4],70);
      await cap('window',[10,2,42,1.55],[12.9,4.2,43.5],[12.9,4.2,40],55);
    }
    await cap('rope',[4.15,0,62.2,1.5],[.32,4.02,61.1],[4.15,1.36,62.1],55,true);
    assert.equal(q.n,q.planks);assert.ok(q.error<.007);assert.ok(q.boat);assert.equal(q.intrusions,0);assert.ok(q.level);
    assert.deepEqual(q.panes,[12,12,12]);
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
