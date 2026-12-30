// [PIC=1 WIDE=1] node test/road_armor.js — the shins, sandals and beard, and the hauler's cloth in motion.
const {start}=require('./n'),assert=require('node:assert/strict');
const budget={qian:11585,bei:12390,drum:16000,ding:41736};
// Record the two garment meshes as they are made, without depending on the vertex order of other parts.
function waist(seed){
  const H=G.Human.prototype,orig={wrap:H.wrap,skirt:H.skirt},ranges=[];
  for(const op of ['wrap','skirt'])H[op]=function(...args){
    const b=this.s.k.single,k=b.ix.length,v=orig[op].apply(this,args);
    if(op==='skirt'||[9,12].includes(args[0]))ranges.push([op,k,b.ix.length]);
    return v
  };
  let a;
  try{a=new G.Actor('qian',{x:-34,y:1,z:61,yaw:PI,seed,pal:{test:seed}})}finally{Object.assign(H,orig)}
  const mesh=a.mesh.geometry,{aB,position:p}=mesh.attributes,ix=mesh.index.array,U=a.own.uB.value;
  const edges=[],cloth=[],seen=new Set(),verts=new Map(),at=i=>{if(!verts.has(i))verts.set(i,V3());return verts.get(i)};
  for(const [op,start,end] of ranges)for(let i=start;i<end;i+=3){
    const t=[ix[i],ix[i+1],ix[i+2]];
    if(op==='skirt')cloth.push(t.map(at));
    else for(const [k,b] of t.entries()){
      const c=t[(k+1)%3],key=Math.min(b,c)*p.count+Math.max(b,c);
      // Include the top four rows of trousers, from the waist to the knee.
      if(Math.min(p.getY(b),p.getY(c))<.535||seen.has(key))continue;
      seen.add(key);edges.push([at(b),at(c)])
    }
  }
  if(edges.length<220||cloth.length<200)throw Error('missing waist cloth or trousers');
  const ray=new THREE.Ray(),out=V3(),w=new THREE.Vector4();
  const bounds=cloth.map(()=>new THREE.Box3()),edge=new THREE.Box3();
  const through=()=>{
    for(const [i,v] of verts){
      const k=aB.getX(i)*3,j=aB.getY(i)*3,t=aB.getZ(i);
      w.set(p.getX(i),p.getY(i),p.getZ(i),1);
      for(let n=0;n<3;n++)v.setComponent(n,lerp(w.dot(U[k+n]),w.dot(U[j+n]),t))
    }
    let count=0;
    for(let i=0;i<cloth.length;i++)bounds[i].setFromPoints(cloth[i]);
    for(const [b,c] of edges){
      edge.min.copy(b).min(c);edge.max.copy(b).max(c);
      ray.origin.copy(b);ray.direction.subVectors(c,b).normalize();
      for(let i=0;i<cloth.length;i++){
        if(!edge.intersectsBox(bounds[i]))continue;
        const [x,y,z]=cloth[i];
        if(ray.intersectTriangle(x,y,z,false,out)&&b.distanceToSquared(out)<b.distanceToSquared(c)){count++;break}
      }
    }
    return count
  };
  const draw=G.render,states={};
  try{
    G.render=()=>{};a.ai=new G.MINDS.qian(a);
    for(const [label,x=0,z=0,move] of [['idle'],['forward',0,-1],['side',1],['reverse',0,1],
      ['swing',0,0,0],['second',0,0,1],['third',0,0,2],['rope',0,0,3],['pull',0,0,4]]){
      a.reset(-34,1,61,PI);G.P.reset(-34,1,54,0);a.act=true;a.rig.ph=0;
      a.ai.tick=()=>{a.mx=x;a.mz=z};
      for(let j=0;j<15;j++)G.frame(1/60);
      if(move!==undefined){a.begin(a.M.L[move],'L');if(a.state!=='atk')throw Error('missing attack '+label)}
      let worst=0;
      for(let j=0;j<72;j++){
        G.P.inv=2;G.frame(1/60);
        worst=Math.max(worst,through())
      }
      if((x||z)&&hyp(a.x+34,a.z-61)<.2)throw Error('did not move '+label);
      states[label]=worst
    }
  }finally{G.render=draw;a.remove()}
  return states
}

(async()=>{
  const wide=!!process.env.WIDE,r=await start(wide?{w:844,h:390}:{}),errors=[],images=[],prefix='road_armor'+(wide?'_w':'');
  r.p.on('pageerror',e=>errors.push(e.message));
  try{
    await r.ev(()=>{Math.random=RNG(62)});
    await r.go('xun',{tut:99,gate:true,bells:{quay:1}});await r.run(3);
    await r.ev(()=>{const M=G.run;for(const f of M.foes)if(f.a)f.a.remove();M.foes=[]});
    for(let seed=0;seed<4;seed++){
      const clips=await r.ev(waist,seed);
      console.log('cloth',seed,JSON.stringify(clips));
      assert.ok(Object.values(clips).every(n=>n===0),'trousers through waist cloth, seed '+seed+' '+JSON.stringify(clips))
    }
    for(const [id,n] of Object.entries(budget)){
      // Use a fresh trial for the giant, who needs the fortress and the chain attached to his hand.
      if(id==='ding'){await r.ev(()=>G.startRush('xun','ding'));await r.run(2)}
      const entry=await r.ev(id=>{
        const M=G.run,p=M.p;
        let a;
        if(id==='ding'){
          a=M.boss;const d=hyp(p.x-a.x,p.z-a.z),x=lerp(a.x,p.x,4.3/d),z=lerp(a.z,p.z,4.3/d);
          p.reset(x,G.ground(x,z,a.y,1,1)??a.y,z,Math.atan2(a.x-x,a.z-z))
        }
        else{
          a=new G.Actor(id,{x:-34,y:1,z:60,yaw:PI,seed:3});
          a.ai=new (G.MINDS[id]||G.MonBrain)(a);a.f0={x:a.x,y:a.y,z:a.z,yaw:PI,o:{}};
          a.home={x:a.x,y:a.y,z:a.z};a.homeYaw=PI;
          p.reset(-34,1,60-(id==='qian'?3.8:id==='bei'?2.8:3.3),0);
          a.act=true;a.ai.tg=p;a.ai.rT=-1;a.ai.bT=-1;a.ai.hN=2;a.ai.cd=-1
        }
        window.roadFoe=a;G.setLock(a);G.snapCam();
        const geo=a.mesh.geometry,{position:v,aB,aC,aL}=geo.attributes,h=a.rig.hm,H=h.H,L=h.L;
        const shoe=new THREE.Box3(),greave=new THREE.Box3(),w=V3();
        let tip=-Infinity,hair=0,paint=0;
        for(let i=0;i<v.count;i++){
          const k=aB.getX(i),m=aC.array[4*i+3]>>4;
          w.fromBufferAttribute(v,i);
          // Undo the bind rotation before measuring the widths across each limb.
          if(k===10||k===11){
            w.sub(V3(...h.b[k])).applyQuaternion(h.iq[k]).add(V3(...h.c[k]));
            if(k===10&&m===G.MAT.skin&&w.y>.133*H&&w.y<.209*H)greave.expandByPoint(w);
            if(k===11&&m===G.MAT.cloth&&w.y<.05)shoe.expandByPoint(w)
          }
          if(k!==G.B.hd)continue;
          if(m===G.MAT.face&&w.y<L.eye[1]&&w.y>L.menton&&Math.abs(w.x)<.04)paint=Math.max(paint,aL.array[i*4+2]/255);
          if(m===G.MAT.hair&&w.y<L.eye[1]&&w.z<L.ear[2])hair++;
          if((m===G.MAT.skin||m===G.MAT.hair)&&w.y>L.lip[1]-.01&&w.y<L.nose[1]-.01&&Math.abs(w.x)<.018)tip=Math.max(tip,w.z)
        }
        const stats={triangles:geo.index.count/3};
        if(id==='qian')stats.paint=paint;
        if(id==='drum')stats.shin=greave.getSize(w).x/H;
        if(id==='bei')stats.nape=hair;
        if(id==='ding'){const size=shoe.getSize(w);Object.assign(stats,{foot:size.x/H,length:size.z/H,behindNose:(L.nose[2]-tip)/H})}
        if(!v.array.every(Number.isFinite))throw Error('bad vertices '+id);
        return stats
      },id);
      console.log(id,entry);
      assert.ok(entry.triangles>0&&entry.triangles<=n*1.15);
      if(id==='qian')assert.ok(entry.paint>.32&&entry.paint<.56);
      if(id==='drum')assert.ok(entry.shin>.066&&entry.shin<.086);
      if(id==='bei')assert.ok(entry.nape>120);
      if(id==='ding')assert.ok(entry.foot>.098&&entry.foot<.114&&entry.length>.159&&entry.length<.172&&entry.behindNose>.002&&entry.behindNose<.007);
      const move=await r.ev(()=>{
        const a=roadFoe,draw=G.render;G.render=()=>{};
        try{
          for(let i=0;i<600;i++){
            G.P.inv=2;G.frame(1/60);
            if(!a.own.uB.value.every(v=>Number.isFinite(v.lengthSq())))throw Error('invalid joint');
            if(a.state==='atk'&&a.t>.71*a.wt&&a.mesh.visible)return a.mv.nm||a.mv.k
          }
        }finally{G.render=draw}
      });
      assert.ok(move,id+' did not attack'); console.log(id,move);
      if(process.env.PIC){const path=prefix+'_'+id;await r.shot(path);images.push(path)}
      if(id!=='ding')await r.ev(()=>{G.setLock(null);roadFoe.remove()})
    }
    if(images.length)r.grid(images,wide?2:4,prefix);
    assert.deepEqual(errors,[])
  }finally{await r.b.close()}
})()
