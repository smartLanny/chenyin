// node test/cloth.js shi,du,zhu cloth idle,run,L0  (also H, H2, K1, dodge, exec, head, gear, follow, side). ANG=180,0,90,-90 STEP=3 N=12 DPR=2 WIDE=1 COST=1 ARMOUR=plate
const { start } = require('./n'), fs = require('fs'), path = require('path');
const [ids='shi,du,zhu,xun,jiang', out='cloth', views='idle,run,L0'] = process.argv.slice(2);
const dir=path.join(__dirname,'../tmp',out), wide=!!process.env.WIDE;
const angles=(process.env.ANG||'180,0,90,-90').split(',').map(Number);
const n=+(process.env.N||12), step=+(process.env.STEP||3);
(async()=>{
  fs.mkdirSync(dir,{recursive:true});
  const play=views.includes('follow')||views.includes('side');
  const r=await start(play?wide?{w:844,h:390}:{w:390,h:844}:{w:300,h:398});
  try{
    for(const id of ids.split(',')){
      await r.ev(()=>{Math.random=RNG(31)});
      await r.go(id,{tut:99,gate:true,bells:{quay:1,market:1}});
      console.log(id,await r.ev(play=>{
        const M=G.run,p=G.P;
        for(const q of M.foes)if(q.a)q.a.remove();
        M.foes=[];G.readInput=()=>{};G.sv.q=1;G.sv.aa=play?1:0;G.applyQ();
        const size=m=>(m.geometry.index?.count||m.geometry.attributes.position.count)/3;
        const h=p.rig.hm, H=h.H,L=h.L;
        let extra=0,draws=1;p.cape?.mesh.traverse(m=>{if(m.isMesh){extra+=size(m);draws++}});
        return {body:size(p.mesh),cloth:extra,draws,heads:+(H/(L.top[1]-L.menton)).toFixed(2),eyeChin:+((L.eye[1]-L.menton)/H).toFixed(4)};
      },play));
      if(process.env.COST)console.log(id,'median cloth step in ms',await r.ev(()=>{
        const p=G.P,dt=1/60;
        if(!p.cape)return 0;
        const times=[];
        for(let i=0;i<11;i++){
          const t=performance.now();
          for(let j=0;j<120;j++)p.cape.step(dt);
          if(i>1)times.push((performance.now()-t)/120);
        }
        return +times.sort((a,b)=>a-b)[4].toFixed(4);
      }));
      for(const mode of views.split(',')){
        const jpg=await r.ev(({mode,angles,n,step,armour})=>{
          const p=G.P,c=G.cam,src=G.r.domElement,render=G.render,M=G.run;
          const follow=mode==='follow'||mode==='side',head=mode==='head',gear=mode==='gear',run=mode==='run'||follow;
          const count=gear?4:head||mode==='idle'?1:n;
          const A=follow?[null]:angles;
          const cols=follow?4:count===1?A.length:count, rows=Math.ceil(count*A.length/cols);
          const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
          const w=src.width,h=src.height;
          sheet.width=cols*w;sheet.height=rows*h;
          const fov=c.fov;p.reset(-35.5,1,57,Math.PI);p.mx=p.mz=0;p.rig.ph=0;p.rig.breath=0;G.snapCam();
          const tick=n=>{G.render=()=>{};for(let j=0;j<n;j++)G.frame(1/60);G.render=render};
          if(armour){M.R.eq.body=armour;M.refit()}
          tick(36);
          if(run){p.mz=mode==='side'?0:-1;p.mx=mode==='side'?-1:0;tick(45)}
          if(/^[LK]\d$/.test(mode))p.begin(p.M[mode[0]][+mode[1]],mode[0]);
          if(mode==='H'||mode==='H2')p.begin(p.M[mode],mode);
          if(mode==='dodge'){p.mz=-1;if(!p.dodge())throw Error('dodge did not start')}
          let victim;
          if(mode==='exec'){
            victim=new G.Actor('husk',{x:p.x,y:p.y,z:p.z-1.2,yaw:0,seed:3});
            victim.reset(p.x,p.y,p.z-1.2,0);victim.state='broken';victim.brk=10;victim.hp=victim.hpM=9999;
            victim.ai={tick(){},next(){},reset(){},notice(){},hitBy(){}};victim.act=true;p.exec(victim);
          }
          const eq={...M.R.eq};
          for(let j=0;j<count;j++){
            if(gear){M.R.eq.body=['brig','plate','plate','body0'][j];M.R.eq.head=j===2?'helm':'head0';M.refit();tick(24)}
            else if(count>1)tick(step);
            for(const x of p.rig.pos)if(!isFinite(x.lengthSq()))throw Error('invalid pose');
            p.cape?.mesh.traverse(m=>{if(m.isMesh)for(const a of ['position','aN'])if(!m.geometry.attributes[a].array.every(Number.isFinite))throw Error('invalid cloth '+a)});
            A.forEach((a,i)=>{
              if(!follow){
                const t=p.yaw+a*Math.PI/180,v=V3();
                p.rig.world(head?2:0,0,head?.045:.075,0,v);
                const d=head?2.2:4.4;
                c.fov=head?17:33;c.position.set(v.x+Math.sin(t)*d,v.y+(head?.22:.55),v.z+Math.cos(t)*d);
                c.updateProjectionMatrix();c.lookAt(v);c.updateMatrixWorld();G.U.uCut.value=0;
              }
              render();const k=i*count+j;ctx.drawImage(src,k%cols*w,Math.floor(k/cols)*h);
            });
          }
          if(victim){p.xt=null;victim.remove()}
          c.fov=fov;c.updateProjectionMatrix();
          if(gear){M.R.eq=eq;M.refit()}
          return sheet.toDataURL('image/jpeg',.94).split(',')[1];
        },{mode,angles,n,step,armour:process.env.ARMOUR});
        const f=path.join(dir,id+'_'+mode+'.jpg');
        if(!jpg)throw Error('empty sheet');
        fs.writeFileSync(f,Buffer.from(jpg,'base64'));console.log('wrote',id,mode);
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
