// GPU=1 node test/motion.js. FPS=30/60/90, PIC=1 for 60 Hz strips. TRACE=save/load compares the same gameplay against another build.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const fps=+(process.env.FPS||60),mode=process.env.TRACE,dir=path.join(__dirname,'../tmp');
const views={
  'xun-exec':3,'xun-walk':-1,'xun-turn':46,'xun-hop':-1,'xun-heavy':-1,'shi-exec':48,'jiang-exec':8
};
function capture([name,fps,phase,shots]){
 const p=G.P,r=p.rig,rend=G.render,inp=G.readInput,dt=1/fps,M=G.run,exec=name==='exec',b=M.boss;
 let x=0,z=0,face=null;
 const frames=[];
 try{
   G.render=()=>{};G.readInput=()=>{p.mx=x;p.mz=z;p.faceT=face};
   if(exec){b.reset(0,10,144,0);p.reset(0,10,146.5,Math.PI);b.crack();G.setLock(b,1)}
   else{
     for(const o of [...G.actors])if(!o.isP)o.remove();M.foes=[];p.reset(0,10,144,0);G.setLock(null,0);
   }
   G.snapCam();r.breath=0;
   const step=()=>{G.frame(dt)};
   for(let i=0;i<fps*.8;i++)step();
   r.ph=phase;
   const sample=i=>{
     let pic;
     if(shots&&shots.includes(i)){
       const c=G.cam;c.position.set(p.x+4.6,p.y+1.25,p.z+(exec?.65:1.05));
       c.fov=29;c.lookAt(p.x,p.y+1.08,p.z+(exec?-.38:.12));c.updateProjectionMatrix();c.updateMatrixWorld();
       G.taa.n=0;G.taa.f=0;G.U.uCut.value=0;for(let n=0;n<3;n++)rend();
       pic=G.r.domElement.toDataURL('image/jpeg',.91);
     }
     const bones=[2,10,13,11,14,15].map(b=>r.world(b,0,0,0,V3()).toArray().map(n=>+n.toFixed(5)));
     frames.push({i,pic,bones,root:[p.x,p.y,p.z],contact:r.d.ank*r.s+.016,
       state:[p.t,p.state,p.yaw,p.vx,p.vz,p.inv,p.stam,p.did,b?.hp,r.ph,r.gait]});
   };
   sample(-1);let T=2;
   if(['roll','heavy','step','hop','backroll','runroll','runstep','sidehop'].includes(name)){
     if(name.startsWith('run')){z=1;for(let i=0;i<fps*.65;i++)step();frames.length=0;sample(-1)}
     x=name==='sidehop'?1:0;z=['hop','backroll','sidehop'].includes(name)?0:1;
     p.load=name==='heavy'?2:name.endsWith('roll')?1:0;p.mx=x;p.mz=z;if(x)p.faceT=face=0;
     if(!p.dodge())throw Error('could not dodge '+name);p.side=1;T=G.EVADE[p.ev].T+.35;x=z=0;
   }else if(exec){p.attack(1);if(p.state!=='exec')throw Error('could not execute '+p.state);T=3.7}
   for(let i=0;i<T*fps;i++){
     const u=i/fps;if(name==='walk')z=u<1.25?.36:0;
     if(name==='run')z=u<1.25?1:0;
     if(name==='turn'){z=u<.8?1:u<1.5?-1:0}
     if(name==='side'){z=u<.8?1:0;x=u<.8?0:u<1.5?1:0;face=0}
     if(name==='pivot')face=u<.4?0:Math.PI;
     step();sample(i);if(exec&&p.state!=='exec'&&u>1.5)break;
   }
   return frames;
 }finally{G.render=rend;G.readInput=inp}
}

// Acceleration is the change in displacement in one frame, relative to the actor. Slip uses world coordinates.
function metrics(frames,from=0,to=4){
  const q={foot:0,slip:0,knee:0,head:0,hand:0};
  for(let i=2;i<frames.length;i++){
    const a=frames[i-2],b=frames[i-1],c=frames[i];
    if(c.i/fps<from||c.i/fps>=to)continue;
    for(const [j,key] of ['head','knee','knee','foot','foot','hand'].entries()){
      const skip=Math.hypot(...c.bones[j].map((v,k)=>v-c.root[k]-2*(b.bones[j][k]-b.root[k])+a.bones[j][k]-a.root[k]));
      assert.ok(Number.isFinite(skip));q[key]=Math.max(q[key],skip);
      if(key==='foot'&&b.bones[j][1]-b.root[1]<=b.contact&&c.bones[j][1]-c.root[1]<=c.contact)
        q.slip=Math.max(q.slip,Math.hypot(c.bones[j][0]-b.bones[j][0],c.bones[j][2]-b.bones[j][2]));
    }
  }
  return q;
}
(async()=>{
  const pic=process.env.PIC&&fps===60,r=await start(pic?{w:286,h:350}:{w:540,h:420}),all={};
  const file=path.join(dir,'motion-'+fps+'.json'),trace=mode==='load'?JSON.parse(fs.readFileSync(file)):{};
  try{
    for(const id of ['xun','shi','jiang','du','zhu']){
      await r.go(id,{tut:99,gate:true,boss:{mu:1},bells:{quay:1,hub:1}});await r.run(.4);
      for(const name of ['walk','run','turn','side','pivot','roll','heavy','step','hop','sidehop','runstep','runroll','backroll','exec']){
        const key=id+'-'+name,first=views[key],shots=pic&&first!=null?Array.from({length:8},(_,i)=>first+i):null;
        if(name==='exec'){await r.ev(id=>G.startRush(id,'dang'),id);await r.run(2)}
        const frames=await r.ev(capture,[name,fps,.32,shots]),last=frames.at(-1);
        assert.equal(last.state[1],'free',key);
        if(name==='exec')assert.ok(last.state[8]<frames[0].state[8]);
        if(mode){
          // Include every sampled joint while running at constant speed.
          const log=frames.map(f=>[f.root,f.state,name==='run'&&f.i/fps>.4&&f.i/fps<1.2?f.bones:null]);
          if(mode==='save')trace[key]=log;
          else{
            assert.equal(log.length,trace[key].length,key);
            log.forEach((f,i)=>assert.equal(JSON.stringify(f),JSON.stringify(trace[key][i]),key+' frame '+i));
          }
        }
        const q=all[key]=name==='walk'||name==='run'?metrics(frames,0,.38):name==='turn'?metrics(frames,.78,1.08):metrics(frames);
        if(id==='xun'||name==='exec')console.log(key,Object.entries(q).map(([k,v])=>k+' '+(v*100).toFixed(1)).join(' '),'cm');
        if(shots){
          const names=[];
          for(const f of frames)if(f.pic){
            const n='motion-'+key+'-'+f.i;fs.writeFileSync(path.join(dir,n+'.jpg'),Buffer.from(f.pic.split(',')[1],'base64'));names.push(n);
          }
          assert.equal(names.length,8);r.grid(names,4,'motion-'+key);
        }
      }
    }
    if(mode==='save'){fs.writeFileSync(file,JSON.stringify(trace));return}
    if(fps===60){
      for(const id of ['xun','shi','jiang','du','zhu']){
        for(const name of ['walk','run','turn','step','hop','sidehop','runstep']){
          const q=all[id+'-'+name];assert.ok(q.slip<.1,id+' '+name+' '+JSON.stringify(q));
        }
        assert.ok(all[id+'-heavy'].foot<.3,id);
      }
      for(const key of ['xun-exec','shi-exec','jiang-exec']){
        const q=all[key];assert.ok(q.head<.32&&q.hand<.44,key+' '+JSON.stringify(q));
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
