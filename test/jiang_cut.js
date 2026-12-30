// PIC=1 node test/jiang_cut.js before L0,L1,K0,R,run,dodge
// REF=before node test/jiang_cut.js after L0,L1,K0,R,run,dodge
// Each row gives Hz, hits, distance reads and peak first and second differences of tip position in metres.
const {start}=require('./n'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
const [out='jcut',actions='L0']=process.argv.slice(2),tmp=path.join(__dirname,'../tmp'),dir=path.join(tmp,out);
const hz=(process.env.HZ||'30,60,90,120').split(',').map(Number),pic=!!process.env.PIC;
(async()=>{
  const r=await start({w:314,h:330});
  try{
    fs.mkdirSync(dir,{recursive:true});
    for(const mode of actions.split(','))for(const id of (process.env.IDS||'jiang,helm,sh_jiang,me_jiang').split(',')){
      if(!mode.startsWith('L')&&id.endsWith('_jiang'))continue;
      await r.ev(()=>{Math.random=RNG(67)});
      await r.go('jiang',{tut:99,gate:true,bells:{quay:1,market:1},inv:['head0','helm','body0','brig','arm0']});
      const {frames,jpg}=await r.ev(({mode,id,hz,pic})=>{
        const p=G.P,M=G.run,R=G.render,C=G.cam;
        for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];G.readInput=()=>{};G.sv.q=1;G.sv.aa=0;G.applyQ();G.render=()=>{};
        if(id==='helm'){M.R.eq.head='helm';M.refit();if(p.cape.l[1].b!==1)throw Error('helmet missing')}
        const shade=id.endsWith('_jiang'),a=!shade?p:new G.Actor(id,{x:-35.5,y:1,z:57,yaw:Math.PI,seed:3});
        const src=G.r.domElement,w=src.width,h=src.height,N=8,sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
        sheet.width=w*N;sheet.height=h*hz.length;
        if(shade){a.ai={tick(){},next(){},reset(){},notice(){},q:[]};p.reset(-35.5,1,45,0)}
        const frames=[],rig=a.rig,u=rig.own.uB.value,T=a.trail;
        const point=(y,z)=>V3(...[45,46,47].map(i=>u[i].w+u[i].y*y+u[i].z*z));
        const attack=!['run','dodge'].includes(mode),m=attack&&(mode.length===1?a.M[mode]:a.M[mode[0]][+mode[1]]);
        const sweep=a.sweep,land=a.land,tick=T.tick;
        for(const rate of hz){
          const dt=1/rate;
          a.reset(-35.5,1,57,Math.PI);a.mx=a.mz=0;a.act=true;a.hide=a.still=false;rig.ph=rig.breath=0;G.snapCam();
          for(let k=0;k<36;k++)G.frame(1/60);
          const probes=[],poses=[],hits=[],reads=[],range=[],baseY=a.y,prev=V3(),last=V3();
          // Add targets only during the real sweep. No AI, physics, damage or hit-stop from the probes.
          for(let i=-22;i<=22;i++)for(let j=0;j<=31;j++)if(i*i+j*j>=4){
            probes.push({x:a.x+i*.2,y:baseY,z:a.z-j*.2,r:.38,s:1,mon:!a.mon,key:probes.length})
          }
          let n=0,active=0;
          const getGap=a.gapTo;
          a.gapTo=function(o){const d=getGap.call(a,o);if(o.key!=null)reads.push([n,o.key,d]);return d};
          a.land=function(o){if(o.key!=null)hits.push([n,o.key,a.t])};
          a.sweep=function(m,u){
            active=n+1;
            const old=G.actors.length;G.actors.push(...probes);
            try{sweep.call(this,m,u)}finally{G.actors.length=old}
          };
          T.tick=function(d,act,b,c,x,z){
            tick.call(this,d,act,b,c,x,z);n++;
            const wi=rig.wi,shown=point(wi.tip,wi.tz),raw=a.tipAt(1,V3()),rel=shown.clone().sub(V3(a.x,a.y,a.z));
            const grip=rig.world(15,0,0,0,V3()),shaft=rig.world(15,0,1,0,V3());
            const err=Math.max(shown.distanceTo(raw),shown.distanceTo(b),point(wi.mid,wi.mz).distanceTo(c));
            if(!Number.isFinite(err)||err>1e-5)throw Error('weapon, stroke or contact point misaligned '+err);
            poses.push([a.t,point(.636,1.272).y-a.y,n>1?prev.distanceTo(rel):0,n>2?rel.clone().sub(prev).sub(prev.clone().sub(last)).length():0]);
            last.copy(prev);prev.copy(rel);
            // Check every body bone in world space as well as the grip and the shaft.
            range.push([a.t,a.x,a.y,a.z,...u.slice(0,45).flatMap(q=>q.toArray()),...grip.toArray(),...shaft.toArray(),...raw.toArray()])
          };
          if(attack)a.begin(m,mode[0]);
          else{a.mz=-1;if(mode==='dodge'&&!a.dodge())throw Error('dodge failed')}
          const span=attack?m.ac/a.sp:.50,end=attack?a.wt+span:0,stop=attack?end+.24:.72;
          const shots=(attack?[-.075,-.02,.01,.023,.033,.045,.058,.073]:[.03,.10,.16,.23,.29,.37,.49,.6]).map(t=>Math.round((end+t)*rate));
          const fov=C.fov;
          for(let j=1;j<=Math.ceil(stop*rate);j++){
            G.frame(dt);
            if(pic&&shots.includes(j)){
              const pos=C.position.clone(),rot=C.quaternion.clone(),cut=G.U.uCut.value;
              C.position.set(a.x+2.25,a.y+3.2,a.z+4.95);C.fov=44;C.updateProjectionMatrix();C.lookAt(a.x+.45,a.y+1.4,a.z-.36);C.updateMatrixWorld();G.U.uCut.value=0;
              R();for(let ix=0;ix<N;ix++)if(shots[ix]===j)ctx.drawImage(src,ix*w,h*frames.length);
              C.position.copy(pos);C.quaternion.copy(rot);C.fov=fov;C.updateProjectionMatrix();C.updateMatrixWorld();G.U.uCut.value=cut
            }
          }
          a.gapTo=getGap;a.sweep=sweep;a.land=land;T.tick=tick;
          frames.push({rate,active,end,poses,hits,reads,range});
        }
        if(shade)a.remove();G.render=R;
        return {frames,jpg:pic?sheet.toDataURL('image/jpeg',.95).split(',')[1]:null}
      },{id,mode,hz,pic});
      const name=id+'_'+mode,ref=process.env.REF;
      if(jpg)fs.writeFileSync(path.join(dir,name+'.jpg'),Buffer.from(jpg,'base64'));
      const file=name+'.json',old=ref&&JSON.parse(fs.readFileSync(path.join(tmp,ref,file),'utf8'));
      fs.writeFileSync(path.join(dir,file),JSON.stringify(frames));
      const result=frames.map(({rate,end,active,poses,hits,reads,range},j)=>{
        const swing=!end?poses:poses.filter(p=>p[0]>=end&&p[0]<end+.09);
        // Each difference must lie entirely inside the first 90 ms of recovery.
        const max=(l,i)=>Math.max(0,...l.slice(i-1).map(p=>p[i])),round=x=>+x.toFixed(4);
        if(mode==='L0'){
          assert(active&&reads.length&&hits.length&&swing.length);
          assert(Math.min(...swing.map(p=>p[1]))>=0)
        }
        if(old){
          const b=old[j];
          assert.equal(rate,b.rate);assert.equal(active,b.active);assert.equal(end,b.end);
          assert.deepEqual(hits,b.hits);assert.deepEqual(reads,b.reads);assert.equal(range.length,b.range.length);
          for(let i=0;i<range.length;i++){
            const a=range[i],r=b.range[i];
            if(i<active||mode!=='L0')assert(a.every((v,k)=>v===r[k]),'changed pose at '+name+' '+rate+'Hz #'+i);
            else for(let k=0;k<a.length-3;k++)assert(Math.abs(a[k]-r[k])<1e-9,'changed body, grip or shaft at '+name+' '+rate+'Hz #'+i)
          }
          if(mode==='L0'){
            const before=b.poses.filter(p=>p[0]>=end&&p[0]<end+.09);
            for(const k of [2,3])assert(max(swing,k)<=max(before,k)+1e-6,'new jump at '+name+' '+rate+'Hz');
          }
        }
        return [rate,hits.length,reads.length,round(max(swing,2)),round(max(swing,3))]
      });
      console.log(name,JSON.stringify(result))
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(String(e).slice(0,1300));process.exitCode=1});
