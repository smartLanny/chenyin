// GPU=1 node test/footing.js [output] [xun,shi,jiang,du,zhu]   PIC=1 CLOSE=1 VIEW=-1 SIDE=-1 HZ=30,60,90 CASES=back,up,down,rushDown,strafe
// HZ=20,24,30,60,90 CASES=rushDown also checks the knee at each simulation step.
// Record with TRACE=save, then compare with REF=<output> using the same cases, rates and side.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [out='footing',names='xun,shi,jiang,du,zhu']=process.argv.slice(2),tmp=path.join(__dirname,'../tmp'),dir=path.join(tmp,out);
const cases=(process.env.CASES||'flat,side,back,heavyBack,slopeUp,slopeDown,up,down,rushDown,strafe,across,steep,exit,backUp,backDown,attack').split(',');
const hz=(process.env.HZ||'30,60,90').split(',').map(Number);
function capture({name,hz,pic,close,side,view}){
  const p=G.P,r=p.rig,M=G.run,R=G.render,C=G.cam,src=G.r.domElement;
  G.render=()=>{};G.sv.q=1;G.sv.aa=0;G.applyQ();
  for(const a of [...G.actors])if(!a.isP)a.remove();M.foes=[];M.tick=()=>{};G.setLock(null,0);
  const back=/back/i.test(name),flat=['flat','back','heavyBack','side'].includes(name);
  const mild=name.startsWith('slope'),down=/down$/i.test(name);
  const f=flat?null:G.floors.find(o=>o.t==='s'&&o.x0===(mild?5:0)&&o.z0===(mild?61:name==='steep'?21:34.5));
  const t=flat?0:name==='exit'?f.l-2.1:name==='across'?f.l*.53:down?f.l-1.25:1.25;
  const x=flat?-35.5:f.x0+t*f.dx-(name==='across'?1.4:0),z=flat?54.5:f.z0+t*f.dz,y=flat?1:G.yF(f,x,z);
  const face=flat?0:name==='strafe'?Math.PI/2:(down!==back?0:Math.PI);
  const rise=f&&f.y1-f.y0,n=f&&Math.max(2,Math.round(Math.abs(rise)/.21));
  // The stone blocks have flat tops. G.ground instead uses a continuous incline.
  const ground=(x,z)=>{
    if(!f)return 1;
    const u=((x-f.x0)*f.dx+(z-f.z0)*f.dz)/f.l;
    if(u<0||u>1)return u<0?f.y0:f.y1;
    return f.y0+rise*(Math.floor(u*n)+.5)/n+(f.i%9)*.004+(f.drawY||0)
  };
  // Use actual boot vertices transformed by both bones and weights, including the toe.
  const {position:v,aB}=p.mesh.geometry.attributes,U=r.own.uB.value,H=r.hm,w=V3();
  const shoes=[[],[]];
  for(let i=0;i<v.count;i++){
    const j=aB.getX(i);if(j!==11&&j!==14)continue;
    w.fromBufferAttribute(v,i).sub(V3(...H.b[j])).applyQuaternion(H.iq[j]).add(V3(...H.c[j]));
    if(w.y<.038)shoes[j===11?0:1].push([new THREE.Vector4(v.getX(i),v.getY(i),v.getZ(i),1),3*j,3*aB.getY(i),aB.getZ(i),w.z])
  }
  if(shoes.some(s=>!s.length))throw Error('missing boot vertices');
  for(const shoe of shoes)shoe.sort((a,b)=>b[4]-a[4]);
  const W=src.width,L=src.height,sheet=pic&&document.createElement('canvas'),ctx=pic&&sheet.getContext('2d'),rows=[];
  const times=back?[.10,.32,.53,.58,.62,.66,.70,.77]:name==='attack'?[1.15,1.28,1.34,1.4,1.52,1.68,1.92,2.44]:[.19,.32,.46,.64,.80,.96,1.13,1.68];
  if(pic){sheet.width=W*times.length;sheet.height=L*hz.length}
  let mx=0,mz=0;
  G.readInput=()=>{p.mx=mx;p.mz=mz;p.faceT=face};
  for(const rate of hz){
    const step=()=>G.frame(1/rate);
    mx=mz=0;p.reset(x,y,z,face);p.fl=f;p.rig.breath=0;G.snapCam();for(let i=0;i<rate*.75;i++)step();r.ph=.32;
    if(back){p.load=name==='heavyBack'?2:1;if(!p.dodge()||!p.back)throw Error('missing back roll');p.side=side}
    const span=back?G.EVADE[p.ev].T:1,shots=times.map(t=>Math.round(rate*t*span)),frames=[];
    const toe=[],stance=[],jumps=[],solve=r.solve;
    // A slow display may skip an entire knee pose. Track both real solves,
    // and keep measuring the on-screen toe, even when the boot is in flight.
    const knee={step:0,speed:0,count:0},last=[[],[]];
    if(name==='rushDown')r.solve=function(...args){
      const result=solve.apply(this,args);
      for(const k of [0,1]){
        const [b,a]=last[k],c=r.world(10+k*3,0,0,0,V3()).sub(V3(p.x,p.y,p.z));
        if(b)knee.speed=Math.max(knee.speed,c.distanceTo(b)/args[6]);
        if(a)knee.step=Math.max(knee.step,c.clone().addScaledVector(b,-2).add(a).length());
        last[k]=[c,b]
      }
      knee.count++;
      return result
    };
    const duration=back?span+.37:name==='attack'?2.85:1.82;
    for(let i=1;i<=Math.ceil(duration*rate);i++){
      const time=i/rate;
      if(!back&&time<.94){
        if(name==='side'||name==='across')mx=name==='side'?1:.49;
        else if(name==='rushDown'){mz=1;p.sprint=true}
        else mz=flat?1:(down?1:-1)*(name==='steep'?.56:.77)
      }else mx=mz=0;
      if(name==='attack'&&i===Math.round(1.32*rate)&&(!p.attack(1)||p.state!=='atk'))throw Error('missing stair attack');
      step();
      if(pic&&shots.includes(i)){
        const eye=C.position.clone(),rot=C.quaternion.clone(),cut=G.U.uCut.value,fov=C.fov;
        C.position.set(p.x+view*(close?1.6:2.68),p.y+(close?.64:1.25),p.z+.36);
        C.fov=50;C.lookAt(p.x,p.y+(close?.50:.96),p.z);C.updateProjectionMatrix();C.updateMatrixWorld();G.U.uCut.value=0;
        R();for(let j=0;j<shots.length;j++)if(shots[j]===i)ctx.drawImage(src,j*W,rows.length*L);
        C.position.copy(eye);C.quaternion.copy(rot);C.fov=fov;C.updateProjectionMatrix();C.updateMatrixWorld();G.U.uCut.value=cut
      }
      const feet=shoes.map((vertices,k)=>{
        let lo=9,tip;
        for(const [v,j,m,t] of vertices){
          const x=lerp(v.dot(U[j]),v.dot(U[m]),t),y=lerp(v.dot(U[j+1]),v.dot(U[m+1]),t),z=lerp(v.dot(U[j+2]),v.dot(U[m+2]),t);
          lo=Math.min(lo,y-ground(x,z));tip??=y
        }
        const ankle=r.world(11+k*3,0,0,0,V3()),knee=r.world(10+k*3,0,0,0,V3());
        // The stride wraps before the sole touches stone. Isolate the toe rotation from the ankle's descent.
        const h=tip-ankle.y,dn=r.feet[k].dn;
        if(time>.3&&time<.94&&dn&&!stance[k])jumps.push(Math.abs(h-toe[k]));
        toe[k]=h;stance[k]=dn;
        return [lo,r.feet[k].ly-r.d.ank,...ankle.toArray(),...knee.toArray(),r.feet[k].pitch]
      });
      frames.push({time,feet,root:[p.x,p.y,p.z],state:[p.state,p.t,p.vx,p.vz,p.yaw,p.inv,p.stam,p.did,r.ph,r.gait],
        upper:[0,1,2,3,4,5,6,7,8,15].flatMap(j=>[...r.pos[j].toArray(),...r.q[j].toArray()]),floor:p.fl?.i})
    }
    if(name==='rushDown')r.solve=solve;
    rows.push({rate,span,frames,jumps,knee:name==='rushDown'?knee:undefined})
  }
  G.render=R;return {rows,jpg:pic?sheet.toDataURL('image/jpeg',.95).split(',')[1]:null}
}
// cm: support sink and gap, settled error, horizontal slip, knee/ankle second differences, rolling toe depth, support sink during a strike.
function metrics({frames,span}){
  const m={sink:0,air:0,rest:0,slip:0,knee:0,foot:0,roll:0,strike:0};
  frames.forEach((c,i)=>{
    const a=frames[i-2],b=frames[i-1];
    c.feet.forEach((f,j)=>{
      if(!f.every(Number.isFinite))throw Error('invalid leg');
      if(c.state[0]==='evade'&&c.time>=span*.48&&c.time<=span*.77)m.roll=Math.max(m.roll,-f[0]);
      if(c.state[0]==='atk'&&f[1]<.014)m.strike=Math.max(m.strike,-f[0]);
      if(c.state[0]==='free'&&f[1]<.014){
        m.sink=Math.max(m.sink,-f[0]);m.air=Math.max(m.air,f[0]);
        if(i>=frames.length-5)m.rest=Math.max(m.rest,Math.abs(f[0]));
        if(b&&b.state[0]==='free'&&b.feet[j][1]<.014)m.slip=Math.max(m.slip,Math.hypot(f[2]-b.feet[j][2],f[4]-b.feet[j][4]))
      }
      if(a)for(const [k,t] of [[2,'foot'],[5,'knee']])m[t]=Math.max(m[t],Math.hypot(...[0,1,2].map(d=>f[k+d]-c.root[d]-2*(b.feet[j][k+d]-b.root[d])+a.feet[j][k+d]-a.root[d])))
    })
  });
  return Object.fromEntries(Object.entries(m).map(([k,v])=>[k,+(v*100).toFixed(1)]))
}
(async()=>{
  const r=await start({w:224,h:280});fs.mkdirSync(dir,{recursive:true});
  try{
    for(const id of names.split(',')){
      await r.ev(()=>{Math.random=RNG(71)});await r.go(id,{tut:99,gate:true,bells:{quay:1,hub:1}});
      for(const name of cases){
        const file=id+'-'+name,{rows,jpg}=await r.ev(capture,{name,hz,pic:!!process.env.PIC,close:!!process.env.CLOSE,side:process.env.SIDE==='-1'?-1:1,view:process.env.VIEW==='-1'?-1:1});
        if(jpg)fs.writeFileSync(path.join(dir,file+'.jpg'),Buffer.from(jpg,'base64'));
        if(process.env.REF){
          const ref=JSON.parse(fs.readFileSync(path.join(tmp,process.env.REF,file+'.json')));
          for(const [j,q] of rows.entries()){
            assert.equal(q.rate,ref[j].rate);assert.equal(q.frames.length,ref[j].frames.length);
            for(const [i,c] of q.frames.entries()){
              const b=ref[j].frames[i];
              if(name==='down'||name==='rushDown'||name==='backUp'||name==='backDown')for(const j of [0,1])assert.deepEqual(c.feet[j].slice(5,8),b.feet[j].slice(5,8),file+' '+q.rate+' Hz '+i+' knee');
              if(name==='flat'||name==='side')assert.deepEqual(c.feet,b.feet,file+' '+q.rate+' Hz '+i+' feet');
              for(const k of ['state','root','upper'])assert.equal(JSON.stringify(c[k]),JSON.stringify(b[k]),file+' '+q.rate+' Hz '+i+' '+k)
            }
          }
        }
        fs.writeFileSync(path.join(dir,file+'.json'),JSON.stringify(rows));
        const stats=rows.map(metrics);
        console.log(file,JSON.stringify(stats.map(Object.values)));
        if(process.env.TRACE!=='save')for(const [i,m] of stats.entries()){
          const at=file+' '+rows[i].rate+' Hz '+JSON.stringify(m);
          // A boot already lifted by 10 cm should not disappear into the tread on the way forward.
          if(name==='rushDown')for(const c of rows[i].frames)if(c.time>.2&&c.time<.94)
            for(const f of c.feet)if(f[1]>.10)assert.ok(f[0]>-.09,at+' swing '+c.time);
          if(name==='down'||name==='rushDown'){
            assert.ok(m.air<(name==='down'?38:65),at);
            const d=rows[i].jumps;
            assert.ok(d.length&&Math.max(...d)<.01,at+' toe relative to ankle (cm) '+d.map(x=>(100*x).toFixed(2)))
          }
          if(name==='rushDown'){
            const {rate,knee,frames}=rows[i];
            assert.ok(knee.count>=frames.length&&knee.step<.33&&knee.speed<8,at+' solve '+JSON.stringify(knee));
            // Compare change of velocity over the display interval against
            // the 30 Hz limit, while also testing the unscaled steps above.
            assert.ok(m.knee*Math.min(30,rate)<33*30&&m.rest<21&&m.sink<40,at)
          }
          else if(name==='back'||name==='heavyBack')assert.ok(m.roll<7,at);
          else if(name==='backUp'||name==='backDown')assert.ok(m.roll<27&&m.rest<14&&m.knee<65,at);
          else if(name==='attack')assert.ok(m.strike<18&&m.rest<21&&m.knee<33,at);
          else assert.ok(m.rest<21&&m.sink<40&&m.knee<33,at)
        }
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
