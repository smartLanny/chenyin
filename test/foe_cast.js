// node test/foe_cast.js husk,guard foe idle,head,walk,0
// Also crest, jaw, braid, chest, waist, feet, left, right, hem, or a move number. One row per angle for actions.
// ANG=0,90,180,-90 N=10 STEP=3 DETAIL=hem SEED=3 DIR=90 DPR=2. RIDE=1 keeps the mount.
// PLAY=1 uses the locked game camera (WIDE=1 for landscape). BARE=1 removes Heng's cape.
const {start}=require('./n'),fs=require('fs'),path=require('path');
const [ids='husk,guard,bandit,feng',out='foe',modes='idle,head']=process.argv.slice(2);
const dir=path.join(__dirname,'../tmp',out),ang=process.env.ANG;
(async()=>{
  fs.mkdirSync(dir,{recursive:true});
  const play=process.env.PLAY==='1',wide=process.env.WIDE==='1';
  const r=await start(play?(wide?{w:844,h:390}:{w:390,h:844}):{w:312,h:388});
  const errors=[];r.p.on('pageerror',e=>errors.push(e.message));
  try{
    for(const id of ids.split(',')){
      await r.ev(()=>{Math.random=RNG(51)});
      await r.go('xun',{tut:99,gate:true,boss:{hounds:1,mu:1},bells:{quay:1,market:1}});
      console.log(id,await r.ev(({id,seed,ride,dir,play,bare,dist})=>{
        const M=G.run,p=G.P;
        for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
        for(const k in M.bs)if(k!==id){const B=M.bs[k];B.a.remove();for(const a of B.kin)a.remove();delete M.bs[k]}
        const D=G.BOSSES[id],a=window.castFoe=D?M.mkBoss(id).a:new G.Actor(id,{x:-35,y:1,z:56,yaw:PI,seed});
        if(!D)a.ai={reset(){},next(){}};
        else{M.B=M.bs[id];M.fight=true;M.boss=a}
        G.sv.q=1;G.sv.aa=0;G.applyQ();G.readInput=()=>{p.mx=p.mz=0};
        const [x,y,z]=D?[D.c[0],D.y,D.c[1]]:[-35.5,1,56];
        window.castStand=()=>{
          p.reset(x,y,z+dist,PI);p.hp=p.hpM=99999;G.snapCam();
          a.reset(x,y,z,0);a.act=true;a.hp=a.hpM=99999;
          if(id==='feng'||id==='xiao'){
            if(!ride){if(id==='feng')a.settle();a.mount(0);a.ho.mode='gone';a.ho.mesh.visible=false;a.hp=a.hpM*(id==='feng'?.45:.4);a.sh=4}
            a.asleep=0;a.ai.wk=1
          }
          if(id==='robe')a.bare();
          if(id==='heng'&&bare)a.noCape=1;
          if(play)G.setLock(a);
          a.state='free';a.rig.ph=0;a.rig.breath=0;a.rig.hem=null;
          window.castWalk=false;a.ai.tick=()=>{a.mx=castWalk?Math.sin(dir):0;a.mz=castWalk?Math.cos(dir):0}
        };
        castStand();
        let cloth=0;a.cape?.mesh.traverse(m=>{if(m.isMesh)cloth+=m.geometry.index.count/3});
        const geo=a.mesh.geometry,slots=a.own.uB.value.length/3;
        for(const attr of Object.values(geo.attributes))if(!attr.array.every(Number.isFinite))throw Error('invalid geometry');
        const indices=geo.attributes.aB.array;
        for(let k=0;k<indices.length;k+=3)if(indices[k]>=slots||indices[k+1]>=slots)throw Error('invalid joint index');
        return {body:geo.index.count/3,cloth,slots}
      },{id,seed:+(process.env.SEED??3),ride:process.env.RIDE==='1',dir:+(process.env.DIR||0)*Math.PI/180,play,bare:process.env.BARE==='1',dist:+(process.env.DIST||(play?3.4:5))}));
      for(const mode of modes.split(',')){
        const action=/^\d+$/.test(mode)||mode==='walk';
        const angles=play?[0]:(ang||(action?'0,90,135,180':'0,45,90,180,-90,-45')).split(',').map(Number);
        const {pic,...meta}=await r.ev(({mode,action,angles,n,step,detail,play})=>{
          const a=castFoe,p=G.P,c=G.cam,R=G.render,src=G.r.domElement,w=src.width,h=src.height;
          const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d'),H=a.rig.hm.H;
          sheet.width=(n>1?n:angles.length)*w;sheet.height=(n>1?angles.length:1)*h;
          const tick=n=>{for(let j=0;j<n;j++){p.inv=5;G.frame(1/60)}};
          castStand();G.render=()=>{};tick(42);
          let wt=0;
          if(mode==='walk'){window.castWalk=true;tick(28)}
          else if(action){
            const m=a.M.L[+mode];if(!m)throw Error('no such move');
            if(a.id==='bandit')a.ai.cast(m);else a.begin(m,'L');
            wt=a.wt;if(!(wt>0))throw Error('move did not start');
            tick(Math.max(0,Math.floor(wt*60)-(n>1?Math.round(n*.4)*step:0)));
          }
          const parts=action?detail:mode,focus={head:[2,.026,.37],crest:[2,.082,.35],jaw:[2,.004,.216,.022],braid:[2,-.005,.46],waist:[0,.06,.55],chest:[1,.14,.67],feet:[0,-.46,.52],left:[11,-.016,.235,.027],right:[14,-.016,.235,.027],hem:[0,-.29,.62]}[parts];
          const elevation=(parts==='feet'||parts==='left'||parts==='right') ? .42 : .105;
          const pos=c.position.clone(),q=c.quaternion.clone(),fov=c.fov;
          for(let j=0;j<n;j++){
            if(j)tick(step);
            if(!a.own.uB.value.every(v=>Number.isFinite(v.lengthSq())))throw Error('invalid joints');
            if(!a.mesh.visible)throw Error('actor hidden');
            if(play){R();ctx.drawImage(src,j*w,0);continue}
            p.mesh.visible=p.ghost.visible=false;if(p.cape)p.cape.mesh.visible=false;
            const v=V3();a.rig.world(focus?focus[0]:0,0,(focus?focus[1]:.02)*H,(focus?.[3]||0)*H,v);
            for(let i=0;i<angles.length;i++){
              const t=a.yaw+angles[i]*PI/180,k=focus?focus[2]:a.id==='feng'?1.66:1.40,d=H*(a.s||1)*k*1.75;
              c.fov=32;c.position.set(v.x+d*Math.sin(t),v.y+d*elevation,v.z+d*Math.cos(t));
              c.updateProjectionMatrix();c.lookAt(v);c.updateMatrixWorld();G.U.uCut.value=0;
              R();ctx.drawImage(src,(n===1?i:j)*w,n===1?0:h*i);
            }
            c.position.copy(pos);c.quaternion.copy(q);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld();
          }
          G.render=R;return {pic:sheet.toDataURL('image/jpeg',.95).split(',')[1],wt,bones:a.rig.pos.length}
        },{mode,action,angles,n:action?+(process.env.N||10):1,step:+(process.env.STEP||3),detail:process.env.DETAIL,play});
        if(errors.length)throw Error(errors.join('\n'));
        if(!pic)throw Error('empty sheet');
        fs.writeFileSync(path.join(dir,id+'_'+mode+'.jpg'),Buffer.from(pic,'base64'));console.log(id,mode,meta)
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
