// node test/zhu_staff.js — track the lower shaft against the skinned robe. TRACE=save/load compares shots.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
  const r=await start();
  try{
    await r.ev(()=>{Math.random=RNG(31)});
    await r.go('zhu',{tut:99,gate:true,bells:{quay:1,market:1}});
    const rows=await r.ev(rates=>{
      function measure(a){
        const r=a.rig,g=a.mesh.geometry,ix=g.index.array,{position:v,aB:b}=g.attributes;
        // Points attached to the pelvis, upper body or head, not the sleeve holding the lamp.
        const keep=i=>b.getX(i)<=2&&(!b.getZ(i)||b.getY(i)<=2);
        const faces=[],points=[],ref=new Map(),ray=new THREE.Ray(),hit=V3(),end=V3();
        function point(i){
          if(!ref.has(i)){
            const p={x:v.getX(i),y:v.getY(i),z:v.getZ(i),l:3*b.getX(i),h:3*b.getY(i),t:b.getZ(i),w:V3()};
            ref.set(i,p);points.push(p)
          }
          return ref.get(i).w
        }
        for(let i=0;i<ix.length;i+=3){
          const l=ix[i],m=ix[i+1],n=ix[i+2];
          if(keep(l)&&keep(m)&&keep(n))faces.push(point(l),point(m),point(n))
        }
        const f=(p,u)=>u.x*p.x+u.y*p.y+u.z*p.z+u.w;
        const mix=(p,u,k)=>f(p,u[p.l+k])*(1-p.t)+f(p,u[p.h+k])*p.t;
        if(faces.length<300||!r.wi?.tip)throw Error('missing body or staff');
        return ()=>{
          const u=a.own.uB.value;
          for(const p of points)p.w.set(mix(p,u,0),mix(p,u,1),mix(p,u,2));
          r.world(15,0,-.12,0,ray.origin);r.world(15,0,-.98,0,end);
          const len=ray.direction.subVectors(end,ray.origin).length();ray.direction.normalize();
          let n=0;
          for(let i=0;i<faces.length;i+=3)if(ray.intersectTriangle(faces[i],faces[i+1],faces[i+2],false,hit)&&hit.distanceTo(ray.origin)<=len)n++;
          return n
        }
      }
      const a=G.P,M=G.run,check=measure(a),rows=[],shoot=a.shoot;
      for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
      G.readInput=G.render=()=>{};
      for(const hz of rates)for(const id of ['H','H2','held','L2','U','K1']){
        a.reset(-35.5,1,57,PI);a.rig.ph=a.rig.breath=0;G.snapCam();
        for(let j=0;j<36;j++)G.frame(1/60);
        const row={hz,id,contact:0,frames:0,casts:[]};rows.push(row);
        const step=()=>{G.frame(1/hz);row.frames++;if(check())row.contact++};
        a.shoot=function(...args){
          const n=G.shots.length;
          shoot.apply(this,args);
          for(const {x,y,z,vx,vy,vz,d,kind,t} of G.shots.slice(n))row.casts.push([row.frames,kind,x,y,z,vx,vy,vz,d,t])
        };
        if(id==='held'){
          a.hA=1;if(!a.heavy())throw Error('did not start charge');
          while(a.state==='charge'&&row.frames<hz*1.5)step();
          if(a.state!=='charge'||!a.cgL)throw Error('did not reach full charge');
          a.hA=0;a.release()
        }else if(id==='K1'||id==='L2')a.begin(a.M[id[0]][+id[1]],id[0]);
        else a.begin(a.M[id],id);
        if(a.state!=='atk')throw Error('no attack '+id);
        while(a.state==='atk'&&row.frames<4*hz)step();
        if(a.state==='atk')throw Error('did not recover '+id);
        row.stam=a.stam
      }
      return rows
    },(process.env.HZ||'30,60,90').split(',').map(Number));
    const file=path.join(__dirname,'../tmp/zhu-staff.json'),trace=rows.map(({contact,...a})=>a);
    if(process.env.TRACE==='save')fs.writeFileSync(file,JSON.stringify(trace));
    if(process.env.TRACE==='load')assert.deepEqual(trace,JSON.parse(fs.readFileSync(file)));
    for(const q of rows){
      console.log(q.hz,q.id,q.contact+'/'+q.frames,'shots',q.casts.length);
      assert.equal(q.casts.length,q.id==='K1'||q.id==='U'?0:q.id==='L2'?3:1)
    }
    if(process.env.TRACE!=='save')assert.equal(rows.filter(q=>q.contact).length,0,'staff enters the robe')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
