// node test/bao_hand.js bao [idle,tap,palm,wipe,clasp,slam]   BASE=1 measures the previous skeleton. PLAY=1 for the lock-on camera, WIDE=1 for landscape.
const {start}=require('./n'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const [out='bao',moves='idle,tap,palm,wipe,clasp,slam']=process.argv.slice(2),play=!!process.env.PLAY,wide=!!process.env.WIDE;
const dir=path.join(__dirname,'../tmp',out);
(async()=>{
  fs.mkdirSync(dir,{recursive:true});
  const r=await start(play?wide?{w:844,h:390}:{w:390,h:844}:{w:390,h:440});
  try{
    await r.ev(()=>{Math.random=RNG(5)});
    await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1}});
    const model=await r.ev(play=>{
      const M=G.run,D=G.BOSSES.bell,p=G.P;
      for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
      M.mkBoss('bell');const a=M.bs.bell.a;a.act=true;p.reset(...D.in);
      M.startBoss('bell');G.readInput=()=>{};a.ai.tick=()=>{};
      G.sv.q=1;G.sv.aa=+play;G.applyQ();
      const g=a.mesh.geometry,ids=g.attributes.aB;
      if(a.own.uB.value.length/3>39)throw Error('larger shader variant');
      let hand=0;const joints=new Set();
      for(let i=0;i<g.index.count;i++){
        const a=g.index.getX(i),b=ids.getX(a),c=ids.getY(a),w=ids.getZ(a);
        if(i%3===0&&(b>=20||[5,8,9,10,11,12].includes(b)))hand++;
        if(b>=20&&w<1)joints.add(b);
        if(c>=20&&w>0)joints.add(c)
      }
      for(const v of Object.values(g.attributes))if(!v.array.every(Number.isFinite))throw Error('invalid vertex');
      for(let i=0;i<ids.count;i++)if(Math.max(ids.getX(i),ids.getY(i))>=a.rig.pos.length)throw Error('missing bone');
      return {triangles:g.index.count/3,hand,joints:joints.size,bones:a.rig.pos.length,slots:a.own.uB.value.length/3}
    },play);
    console.log(model);
    if(!process.env.BASE){assert.equal(model.joints,18);assert.equal(model.bones,38)}
    await r.run(3,60);
    for(const mv of moves.split(',')){
      const {pic,...info}=await r.ev(({mv,play})=>{
        const a=G.run.boss,rig=a.rig,ai=a.ai,p=G.P,c=G.cam,s=G.TITAN.SEAT;
        const render=G.render,src=G.r.domElement,w=src.width,h=src.height;
        const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
        sheet.width=3*w;sheet.height=h;
        G.render=()=>{};const tick=n=>{for(let i=0;i<n;i++){p.inv=9;G.frame(1/60)}};
        a.state='free';a.mv=null;ai.reset();ai.home(.2);
        p.reset(['idle','clasp','slam'].includes(mv)?0:3.25,s[1],s[2]+({idle:13.6,clasp:10,slam:8}[mv]||14.1),Math.PI);
        G.setLock(a);
        G.snapCam();tick(65);const hits=[],strike=a.strike,land=a.land;
        a.strike=function(...q){hits.push(this.t);return strike.apply(this,q)};
        a.land=function(...q){if(mv==='wipe')hits.push(this.t);return land.apply(this,q)};
        if(mv!=='idle')ai.run([mv]);
        const wt=mv==='idle'?0:a.wt,idx=ai.act===1?1:0,b=idx?8:5;
        const pts=mv==='idle'?[0,.25,.50]:[wt*.72,wt+.04,wt+(mv==='wipe'?.54:.35)];
        const poses=[];let n=0;
        for(let i=0;i<pts.length;i++){
          const end=Math.ceil(pts[i]*60);tick(end-n);n=end;
          if(!a.own.uB.value.every(v=>Number.isFinite(v.lengthSq())))throw Error('invalid pose');
          const v=V3();rig.world(b,0,-1.35,0,v);poses.push(v.toArray().map(x=>+x.toFixed(3)));
          const pos=c.position.clone(),q=c.quaternion.clone(),up=c.up.clone(),fov=c.fov,cut=G.U.uCut.value;
          if(!play){
            p.mesh.visible=p.ghost.visible=false;if(p.cape)p.cape.mesh.visible=false;
            const dir=mv==='palm'&&i===0?-1:1;
            rig.world(b,0,-2,-.18,v);
            rig.world(b,i===2?-5:0,i===2?-7:-2,dir*(i===2?5:8),c.position);
            c.fov=i===2?34:36;c.up.set(0,1,0).applyQuaternion(rig.q[b]);
            if(mv==='idle'&&i===0||mv==='slam'&&i===0){
              rig.world(13,0,-3.12,2.45,v);c.up.set(0,1,0);c.position.copy(v);c.position.z+=9.7;c.position.y+=.7
            }
            if(mv==='wipe'&&i===2){rig.world(b,0,-2,8,c.position);c.position.y+=1.2}
            c.position.y=Math.max(c.position.y,s[1]+.48);c.lookAt(v);G.U.uCut.value=0;
            c.updateProjectionMatrix();c.updateMatrixWorld();
          }
          for(let j=0;j<(play?4:1);j++)render();ctx.drawImage(src,w*i,0);
          c.position.copy(pos);c.quaternion.copy(q);c.up.copy(up);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld();G.U.uCut.value=cut;
        }
        G.render=render;a.strike=strike;a.land=land;
        return {pic:sheet.toDataURL('image/jpeg',.95).split(',')[1],wt,idx,poses,hits,spots:a.spots()};
      },{mv,play});
      if(mv==='wipe')assert.ok(info.hits.length===1&&info.hits[0]>=info.wt&&info.hits[0]<info.wt+.62,'sweep');
      if(['tap','palm','clasp','slam'].includes(mv))assert.ok(info.hits.length===1&&Math.abs(info.hits[0]-info.wt)<.017,mv+' contact');
      if(['tap','palm'].includes(mv))assert.ok(info.spots.some(q=>q[0]==='h'+info.idx&&q[3]===1.45),mv+' punish');
      assert.ok(pic);fs.writeFileSync(path.join(dir,mv+'.jpg'),Buffer.from(pic,'base64'));console.log(mv,JSON.stringify(info));
    }
    if(process.env.COST)console.log('median solve (ms)',await r.ev(()=>{
      const r=G.run.boss.rig,times=[];
      for(let i=0;i<13;i++){
        const t=performance.now();
        for(let j=0;j<1000;j++)r.solve(0,44,0,0,0,0,1/60);
        if(i>=4)times.push((performance.now()-t)/1000);
      }
      return +times.sort((a,b)=>a-b)[4].toFixed(5)
    }));
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
