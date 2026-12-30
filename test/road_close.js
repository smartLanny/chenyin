// [PIC=1 WIDE=1] node test/road_close.js — six real lines and the triangle budget of the six models.
const {start}=require('./n'),assert=require('node:assert/strict');
const budget={shang:25979,lao:21950,zhuz:21980,shan:21548,jia:21980,gao:13520};
(async()=>{
  const wide=!!process.env.WIDE,r=await start(wide?{w:844,h:390}:{}),images=[],errors=[],prefix='road_close'+(wide?'_w':'');
  r.p.on('pageerror',e=>errors.push(e.message));
  try{
    await r.go('xun',{tut:99,gate:true,bells:{quay:1},folk:{k:{}}});await r.run(1);
    await r.ev(()=>{const M=G.run;for(const f of M.foes)if(f.a)f.a.remove();M.foes=[]});
    const counts=await r.ev(ids=>ids.map(k=>{
      const a=new G.Actor(k,{x:-36,y:1,z:56,yaw:0,seed:3}),g=a.mesh.geometry,{position:p,aC}=g.attributes;
      // The face and neck are cut separately. The two sides of the join must agree to the last vertex.
      if(k==='shan'){
        const H=a.rig.hm.H,face=new Set(),neck=new Set();
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),y=p.getY(i),z=p.getZ(i),m=aC.array[4*i+3]>>4;
          if(y<.848*H||y>.882*H||z<.030*H||Math.abs(x)>.030*H)continue;
          if(m===G.MAT.face||m===G.MAT.skin)(m===G.MAT.face?face:neck).add([x,y,z].join())
        }
        const seam=[...face].filter(p=>neck.has(p)).length;
        if(seam<24)throw Error('open seam at the neck, only '+seam+' shared points')
      }
      const n=g.index.count/3,valid=p.array.every(Number.isFinite);a.remove();return [k,n,valid]
    }),Object.keys(budget));
    for(const [id,n,valid] of counts){
      assert.ok(n>0&&n<=budget[id]*1.15&&valid,id+' vertices or triangle count '+n);
      console.log(id,n,'triangles',Math.round(100*n/budget[id])+'%')
    }
    const lines=[['ji',0,'客官留步'],['lao',0,'上岸啦'],['shan',0,'别动'],['zh',0,'小声点'],['sh',1,'真亮啊'],['zh',2,'就差这一个早上']];
    for(const [id,step,line] of lines){
      await r.ev(([id,step])=>{
        G.sayEnd();const M=G.run,p=M.p;
        if(step){M.R.boss.bell=1;M.R.folk={k:{},sh_p:1,zh:5}}
        const f=G.folks.find(o=>o.id===id),[x,y,z,w]=f.at();
        for(const turn of [0,.4,-.4,.8,-.8,1.3,-1.3,2,-2,2.8]){
          const X=x+Math.sin(w+turn)*1.85,Z=z+Math.cos(w+turn)*1.85,g=G.ground(X,Z,y,1,1);
          if(g===null||G.blocked(X,Z,g,.4))continue;
          p.reset(X,g,Z,w+turn+Math.PI);G.snapCam();return
        }
        throw Error('nowhere to stand near '+id)
      },[id,step]);await r.run(1.2);
      await r.ev(id=>{if(G.run.ctx?.k!=='folk')throw Error('cannot speak to '+id);G.run.ctx.f()},id);
      for(let i=0;i<step;i++){await r.run(2.1);await r.ev(()=>document.querySelector('#talk').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})))}
      await r.run(.6);
      const info=await r.ev(([id,step])=>{
        const a=G.folkAt(id),b=a.rig,c=G.cam,L=b.hm.L,bind=b.bind[G.B.hd],w=(i,y=0)=>b.world(i,0,y,0,V3());
        const draw=G.render;G.render=()=>{};
        let clearance=Infinity,screen=Infinity,hand=Infinity;
        try{
          for(let i=0;i<54;i++){
            G.frame(1/60);if(!G.talking||!a.mesh.visible)throw Error('speaker gone '+id);
            if(id==='sh'){
              c.updateMatrixWorld();
              const lip=b.world(G.B.hd,0,L.lip[1]-bind[1],L.lip[2]-bind[2],V3()),tip=w(G.B.w,.294),heel=w(G.B.w,-.12);
              clearance=Math.min(clearance,(lip.y-Math.max(tip.y,heel.y))/b.s);
              const project=p=>{p.project(c);p.x*=c.aspect;return p.setZ(0)};
              const mouth=project(lip),shaft=new THREE.Line3(project(heel),project(tip));
              screen=Math.min(screen,shaft.closestPointToPoint(mouth,true,V3()).distanceTo(mouth))
            }else if(id==='zh'){
              const knee=w(G.B.sL),left=w(G.B.hL);
              hand=Math.min(hand,(left.y-knee.y)/b.s);
              if(!step&&left.distanceTo(knee)>.26*b.s)throw Error('hand away from knee')
            }
          }
        }finally{G.render=draw}
        const s=document.querySelector('#talk p').textContent;
        if(id!=='sh')return id==='zh'?{s,hand}:{s};
        // Skin the paper lantern and the clapper in the other hand. The lantern hangs from his left hip.
        const {position,aB,aC}=a.mesh.geometry.attributes,U=a.own.uB.value,p=new THREE.Vector4();
        const lamp=new THREE.Box3(),clapper=[];
        for(let i=0;i<aB.count;i++){
          const m=aC.array[i*4+3]>>4,k=aB.getX(i),j=aB.getY(i),t=aB.getZ(i);
          const paper=m===G.MAT.cloth&&k===G.B.hip&&j===G.B.tL&&Math.abs(t-.30)<.001;
          if(!paper&&!(k===G.B.hL&&j===G.B.hL))continue;
          p.set(position.getX(i),position.getY(i),position.getZ(i),1);
          const v=V3(...[0,1,2].map(n=>lerp(p.dot(U[k*3+n]),p.dot(U[j*3+n]),t)));
          if(paper)lamp.expandByPoint(v);else clapper.push(v)
        }
        if(lamp.isEmpty()||!clapper.length)throw Error('missing lantern or clapper');
        const gap=Math.min(...clapper.map(v=>lamp.distanceToPoint(v)))/b.s;
        return {s,clearance,screen,gap}
      },[id,step]);
      assert.ok(info.s.includes(line),JSON.stringify(info));
      if(id==='sh')assert.ok(info.clearance>.16&&info.screen>.10&&info.gap>.07,JSON.stringify(info));
      if(id==='zh')assert.ok(info.hand>(step?.38:.065),JSON.stringify(info));
      console.log('ok',info);
      if(process.env.PIC){const file=prefix+'_'+id+step;await r.shot(file);images.push(file)}
    }
    assert.deepEqual(errors,[]);
    if(images.length)r.grid(images,wide?2:3,prefix)
  }finally{await r.b.close()}
})()
