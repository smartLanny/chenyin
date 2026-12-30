// Follow the tongue triangles through a whole execution. [PIC=1] node test/dang_exec.js [xun,shi,...]
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:480,h:360}),pictures=[];
  try{
    for(const id of (process.argv[2]||'xun,shi,jiang,zhu,du').split(',')){
      await r.ev(id=>G.startRush(id,'dang'),id);await r.run(2);
      const tests=await r.ev(()=>{
        const b=G.run.boss,p=G.P,draw=G.render;
        const mesh=b.mesh.geometry,{position,aB,aC}=mesh.attributes,face=mesh.index.array;
        // The vermilion part of the head mesh is the tongue. Read its actual triangles after skinning.
        const tongue=[],verts=new Map();
        for(let i=0;i<aB.count;i++){
          const [r,g,bl]=aC.array.subarray(i*4,i*4+3);
          if(aB.getX(i)!==G.B.hd||Math.abs(r-156)>14||Math.abs(g-42)>7||Math.abs(bl-28)>6)continue;
          const v=V3().fromBufferAttribute(position,i).sub(V3(...b.rig.bind[2]));
          verts.set(i,{v,w:V3()})
        }
        for(let i=0;i<face.length;i+=3){
          const a=verts.get(face[i]),c=verts.get(face[i+1]),d=verts.get(face[i+2]);
          if(a&&c&&d)tongue.push(new THREE.Triangle(a.w,c.w,d.w))
        }
        if(tongue.length<64)throw Error('missing tongue triangles: '+tongue.length);
        const target=V3(),h=V3(),neck=V3();
        const distance=()=>{
          p.rig.world(2,0,.12,0,h);p.rig.world(2,0,-.02,0,neck);
          for(const {v,w} of verts.values())b.rig.world(2,v.x,v.y,v.z,w);
          let head=Infinity,throat=Infinity;
          for(const t of tongue){
            head=Math.min(head,t.closestPointToPoint(h,target).distanceTo(h));
            throat=Math.min(throat,t.closestPointToPoint(neck,target).distanceTo(neck))
          }
          return [head,throat]
        };
        G.render=()=>{};
        const tests=[];
        for(const [d,angle,fps] of [[1.46,0,90],[2.5,.12,60],[3.55,-.34,30],[2.5,Math.PI,60],[2.5,0,60]]){
          b.reset(0,10,144,0);p.reset(Math.sin(angle)*d,10,144+Math.cos(angle)*d,angle+Math.PI);
          G.setLock(b,1);b.crack();G.snapCam();
          for(let i=0;i<fps;i++)G.frame(1/fps);
          const hp=b.hp;
          p.attack(1);if(p.state!=='exec')throw Error('execution did not start');
          let head=Infinity,neck=Infinity,best=0;
          for(let i=0;i<fps*4&&p.state==='exec';i++){
            G.frame(1/fps);
            const [h,n]=distance();
            if(h<head){head=h;best=i+1}neck=Math.min(neck,n)
          }
          tests.push({d,angle,fps,head,neck,best,finished:p.state!=='exec'&&b.hp<hp})
        }
        G.render=draw;return tests
      });
      for(const t of tests)assert.ok(t.head>.21&&t.neck>.16&&t.finished,id+' '+JSON.stringify(t));
      console.log('ok ',id,'head',Math.min(...tests.map(t=>t.head)).toFixed(3),'neck',Math.min(...tests.map(t=>t.neck)).toFixed(3));
      if(process.env.PIC){
        await r.ev(()=>{const p=G.P,b=G.run.boss;b.reset(0,10,144,0);p.reset(0,10,146.5,Math.PI);b.crack();G.setLock(b,1);G.snapCam()});
        await r.run(1,60);await r.ev('G.P.attack(1)');await r.run(tests.at(-1).best/60,60);
        await r.ev(()=>{
          const c=G.cam,mid=G.P.rig.world(2,0,.12,0,V3()).lerp(G.run.boss.rig.world(2,0,-.17,.3,V3()),.5);
          c.fov=26;c.position.copy(mid).add(V3(4,.18,.1));c.lookAt(mid);c.updateProjectionMatrix();c.updateMatrixWorld();G.U.uCut.value=0
        });
        const f='dang_exec_'+id;await r.shot(f);pictures.push(f)
      }
    }
    if(pictures.length)r.grid(pictures,3,'dang_exec')
  }finally{await r.b.close()}
})()
