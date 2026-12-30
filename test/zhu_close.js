// node test/zhu_close.js — real melee entries and a ward into the counter. TRACE=save/load compares the full sweep.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
  const r=await start();
  try{
    await r.ev(()=>{Math.random=RNG(31)});
    await r.go('zhu',{tut:99,gate:true,bells:{quay:1,market:1}});
    const rows=await r.ev(rates=>{
      const a=G.P,M=G.run,R=a.rig,T=a.trail;
      for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
      for(const f of [...G.actors])if(f!==a)f.remove();
      G.setLock(null,0);M.tick=G.readInput=G.render=()=>{};
      // Use the same skinned positions the vertex shader reads. Include the shoulder panel, omit both sleeves.
      const g=a.mesh.geometry,ix=g.index.array,{position:v,aB:b}=g.attributes;
      const keep=i=>b.getX(i)<=2&&(!b.getZ(i)||b.getY(i)<=2||b.getY(i)===6);
      const faces=[],body=[],points=new Map(),ray=new THREE.Ray(),hit=V3(),end=V3();
      function point(i){
        if(!points.has(i))points.set(i,{x:v.getX(i),y:v.getY(i),z:v.getZ(i),a:3*b.getX(i),b:3*b.getY(i),k:b.getZ(i),w:V3()});
        return points.get(i).w
      }
      const core=i=>!b.getZ(i)||b.getY(i)<=2;
      for(let i=0;i<ix.length;i+=3){
        const x=ix[i],y=ix[i+1],z=ix[i+2];
        if(!keep(x)||!keep(y)||!keep(z))continue;
        faces.push(point(x),point(y),point(z));
        if(core(x)&&core(y)&&core(z))body.push(point(x),point(y),point(z))
      }
      // Robe vertices below the knee, measured against the flat paving in this scene.
      const hem=[];
      for(let i=0;i<v.count;i++)if(b.getX(i)===0&&v.getY(i)<.4)hem.push(point(i));
      if(body.length<300||!hem.length||!R.wi?.tip)throw Error('missing body or staff');
      const dot=(p,u)=>u.x*p.x+u.y*p.y+u.z*p.z+u.w;
      const skin=(p,U,i)=>dot(p,U[p.a+i])*(1-p.k)+dot(p,U[p.b+i])*p.k;
      function inside(tri){
        const U=a.own.uB.value;
        for(const p of points.values())p.w.set(skin(p,U,0),skin(p,U,1),skin(p,U,2));
        R.world(15,0,-.12,0,ray.origin);R.world(15,0,-.98,0,end);
        const d=ray.direction.subVectors(end,ray.origin).lengthSq();ray.direction.normalize();
        for(let i=0;i<tri.length;i+=3)
          if(ray.intersectTriangle(tri[i],tri[i+1],tri[i+2],false,hit)&&hit.distanceToSquared(ray.origin)<=d)return true;
        return false
      }
      const rows=[],sweep=a.sweep,land=a.land,gap=a.gapTo,tick=T.tick;
      for(const hz of rates)for(const id of ['N0','N1','R','C']){
        a.reset(-35.5,1,57,PI);a.mx=a.mz=0;a.lock=null;a.act=true;R.ph=R.breath=0;G.snapCam();
        for(let j=0;j<36;j++)G.frame(1/60);
        const step=()=>G.frame(1/hz),target={x:a.x,y:a.y,z:a.z-2.15,r:.38,s:1,def:{},state:'free',mon:true};
        const attack=()=>{a.lock=target;const ok=a.attack(1);a.lock=null;if(!ok)throw Error('failed to enter '+id)};
        if(id==='C'){
          if(!a.skill())throw Error('no ward');
          for(let j=0;j<hz*.22;j++)step();
          if(a.hurt(7,4,target,0,1,{proj:1})!==5||!a.cnt)throw Error('shot was not swallowed')
        }else if(id==='R'){
          a.sprint=true;a.mz=-1;for(let j=0;j<hz*.22;j++)step();
          a.sprint=false;a.mz=0;target.z=a.z-4.55
        }else if(id==='N1'){
          attack();
          for(let j=0;j<2*hz&&!a.canCancel('atk');j++)step()
        }
        const probes=[],trace={pose:[],sweep:[],hit:[],read:[]};
        for(let z=-4;z<=30;z++)for(let x=-22;x<=22;x++)if(x*x+z*z>=16)
          probes.push({x:a.x+x*.2,y:a.y,z:a.z-z*.2,r:.38,s:1,mon:true,key:probes.length});
        let through=0,checked=0,contact=0,depth=0,n=0;
        a.sweep=function(m,u){
          trace.sweep.push([n,a.t,u,a.x,a.y,a.z,a.yaw,a.aim]);
          if(u<.72){checked++;if(inside(faces))through++}
          const k=G.actors.length;G.actors.push(...probes);
          try{sweep.call(this,m,u)}finally{G.actors.length=k}
        };
        a.gapTo=function(o){const d=gap.call(this,o);trace.read.push([n,o.key,d]);return d};
        a.land=function(o,d,p,x,z){trace.hit.push([n,o.key,a.t,d,p,x,z])};
        T.tick=function(dt,active,tip,mid,x,z){
          tick.call(this,dt,active,tip,mid,x,z);n++;
          const U=a.own.uB.value,W=R.wi,at=(y,z=0)=>V3(...[45,46,47].map(i=>U[i].w+U[i].y*y+U[i].z*z));
          const f=R.hm.fist,hand=V3(-f[0],f[1],f[2]).applyQuaternion(R.q[8]).add(R.pos[8]);
          const err=Math.max(hand.distanceTo(R.pos[15]),at(W.tip,W.tz).distanceTo(tip),at(W.mid,W.mz).distanceTo(mid),at(W.tip,W.tz).distanceTo(a.tipAt(1,V3())));
          if(!(err<1e-5))throw Error('grip or trail detached '+id+' '+err);
          if(inside(body))contact++;
          if(id==='C')for(const p of hem)depth=Math.max(depth,a.y-p.y);
          trace.pose.push([a.t,a.state,a.stam,a.x,a.y,a.z,a.yaw,a.aim,...R.q[8].toArray(),...U.slice(45,48).flatMap(q=>q.toArray())])
        };
        attack();
        const m=id[0]==='N'?a.M.N[+id[1]]:a.M[id];
        if(a.state!=='atk'||a.mv!==m)throw Error('wrong entry '+id);
        for(let j=0;j<2*hz&&a.state==='atk';j++)step();
        if(a.state==='atk'||!checked||!trace.hit.length||!trace.read.length)throw Error('empty or unfinished swing '+id);
        a.sweep=sweep;a.land=land;a.gapTo=gap;T.tick=tick;
        rows.push({id,hz,checked,through,contact,depth,trace})
      }
      return rows
    },(process.env.HZ||'20,30,60,120').split(',').map(Number));
    const file=path.join(__dirname,'../tmp/zhu-close.json'),trace=rows.map(q=>q.trace);
    if(process.env.TRACE==='save')fs.writeFileSync(file,JSON.stringify(trace));
    if(process.env.TRACE==='load'){
      const ref=JSON.parse(fs.readFileSync(file));
      assert.equal(trace.length,ref.length,'different sample counts');
      rows.forEach(({trace,id,hz},i)=>{
        for(const key of ['pose','sweep','hit','read']){
          assert.equal(trace[key].length,ref[i][key].length,id+' '+hz+' '+key+' count');
          trace[key].forEach((v,j)=>assert.deepEqual(v,ref[i][key][j],id+' '+hz+' '+key+' #'+j))
        }
      })
    }
    for(const q of rows){
      console.log(q.hz,q.id,'shaft',q.contact+'/'+q.trace.pose.length,'active',q.through+'/'+q.checked,'hits',q.trace.hit.length,q.id==='C'?'hem '+Math.round(q.depth*1000)+' mm':'');
      if(process.env.TRACE==='save')continue;
      if(q.id==='C'){
        assert.equal(q.contact,0,'lamp through body during counter');
        assert.equal(q.through,0,'lamp through shoulder at contact');
        assert(q.depth<.11,'counter puts the robe too far below the floor')
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
