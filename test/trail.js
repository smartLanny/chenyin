// node test/trail.js xun,shi,du,jiang,zhu trail swing   (or L0,K1,H2,exec). Rows at HZ=30,60,90,120.
// Use BEFORE=1 to measure an older build without asserting the new limits.
// Each px tuple counts changes >18, changes >100, summed RGB peak change / 255, and changes >100 over the target.
// PIC=0 for numbers only. PLAY=1 lock-on, CLOSE=1 near the arc, AA=1 temporal filter, COST=1 CPU, COVER=1 pixel differences.
const {start}=require('./n'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const [ids='xun,shi,du,jiang,zhu',out='trail',modes='swing']=process.argv.slice(2),env=process.env;
const rate=(env.HZ||'30,60,90,120').split(',').map(Number),dir=path.join(__dirname,'../tmp',out);
const play=!!env.PLAY,close=!!env.CLOSE,aa=!!env.AA,pic=env.PIC!=='0',cover=!!env.COVER&&!aa;
(async()=>{
  fs.mkdirSync(dir,{recursive:true});
  const r=await start(play?(env.WIDE?{w:844,h:390}:{w:390,h:844}):{w:324,h:356});
  try{
    // Constant-speed arc with a known radius. Include the 30 Hz subdivision used by G.stepSim.
    const check=await r.ev(cost=>{
      const a=V3(),b=V3(),t=new G.Trail(),q=t.p,u=t.m.material.uniforms;
      const arc=(dt,s,x=0)=>{const i=Math.sin(s*8),j=Math.cos(s*8);t.tick(dt,true,a.set(x+2*i,1,2*j),b.set(x+i,1,j),x,0)};
      const len=()=>{let l=0;for(let k=6;k<q.length;k+=6)l+=Math.hypot(q[k]-q[k-6],q[k+1]-q[k-5],q[k+2]-q[k-4]);return +l.toFixed(4)};
      const sweep=steps=>{let s=0;t.on=false;arc(1/60,0);for(let j=0;j<80;j++){const dt=steps[j%steps.length];s+=dt;arc(dt,s)}return len()};
      const lengths=[30,60,90,120].map(hz=>sweep([1/(hz===30?60:hz)]));
      const raw30=sweep([1/30]),jitter=sweep([.009,.013,.008,.021,.016,.012]);
      const normal=sweep([1/60]);for(let i=0;i<20;i++)arc(.0001,80/60);
      const stop=len();arc(1/60,.1,18);const warp=len();
      sweep([1/60]);t.tick(1/60,true,a.set(0,15,2),b.set(0,15,1),0,0);const lift=len();
      sweep([1/60]);t.tick(1/60,false,a,b,0,0);arc(1/60,0);const next=len();
      sweep([1/60]);t.m.visible=false;arc(1/60,.1);const hidden=len();
      sweep([1/60]);u.c.value.set(1,.22,.08);t.tick(1/60,false,a,b,0,0);
      const recoloured=t.m.visible;
      sweep([1/60]);for(let i=0;i<13;i++)t.tick(1/60,false,a,b,0,0);
      const gone=!t.m.visible&&!t.on;
      // The very end must stay at the current blade. A brief up-and-back should leave no spike.
      const dash=(x,y)=>t.tick(1/120,true,a.set(x,y,2),b.set(x,y,1),0,0);
      t.on=false;dash(0,1);dash(.1,2.1);const at=q[1];dash(.2,1);
      let bend=0;for(let j=1;j<q.length;j+=6)bend=Math.max(bend,Math.abs(q[j]-1));
      const times=[];
      if(cost)for(let j=0;j<12;j++){const st=performance.now();for(let i=0;i<10000;i++)arc(1/60,i/60);if(j>=3)times.push((performance.now()-st)/10)}
      const result={lengths,raw30,jitter,normal,stop,warp,lift,next,hidden,recoloured,gone,at,bend,tri:t.g.index.count/3,us:cost?+times.sort((a,b)=>a-b)[4].toFixed(3):null};
      t.g.dispose();t.m.material.dispose();return result
    },!!env.COST);
    console.log('arc',JSON.stringify(check));
    if(!env.BEFORE){
      for(const l of [...check.lengths,check.raw30,check.jitter,check.stop])assert(Math.abs(l-check.normal)<.06&&l>2&&l<3.25,'inconsistent arc '+l);
      assert(check.warp===0&&check.lift===0&&check.next===0&&check.hidden===0&&!check.recoloured&&check.gone,'stroke survived a cut');
      assert(Math.abs(check.at-2.1)<.001&&check.bend<.001,'sharp fold in the stroke');
      assert(check.tri<=190)
    }
    for(const id of ids.split(',').filter(Boolean)){
      for(const mode of modes.split(',')){
        await r.ev(()=>{Math.random=RNG(67)});
        await r.go(id,{tut:99,gate:true,bells:{quay:1,market:1}});
        const {jpg,data}=await r.ev(({mode,rate,aa,pic,play,close,cover})=>{
          const M=G.run,p=G.P,R=G.render,c=G.cam,t=p.trail;
          for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
          G.readInput=()=>{};G.sv.q=1;G.sv.aa=aa?1:0;G.applyQ();
          const src=G.r.domElement,w=src.width,h=src.height,N=6;
          const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d',{willReadFrequently:cover});
          sheet.width=w*N;sheet.height=h*rate.length;
          const fov=c.fov,data=[];
          const target=play||mode==='exec'?new G.Actor('husk',{x:-35.5,y:1,z:54,yaw:0,seed:2}):null;
          if(target)target.ai={tick(){},next(){},reset(){},notice(){},hitBy(){}};
          const attack=mode==='swing'?(p.id==='zhu'?'R':'L0'):mode;
          const original=t.tick,draw=G.r.renderBufferDirect;
          let draws=0,masks=0;
          if(pic)G.r.renderBufferDirect=function(camera,scene,geo,mat,mesh,group){
            if(geo===t.g){if(mesh===t.m)draws++;else masks++}
            return draw.call(this,camera,scene,geo,mat,mesh,group)
          };
          for(let i=0;i<rate.length;i++){
            const hz=rate[i],dt=1/hz;
            G.render=()=>{};Math.random=RNG(18);
            p.reset(-35.5,1,57,Math.PI);p.mx=p.mz=0;p.rig.ph=p.rig.breath=0;p.stM=p.st=999;p.hp=p.hpM=99999;
            if(target){target.reset(p.x,1,p.z-(mode==='exec'?1.2:2.5),0);target.hp=target.hpM=99999;target.act=true;target.state='broken';target.brk=10;if(play)G.setLock(target)}
            G.snapCam();for(let k=0;k<36;k++)G.frame(1/60);
            let peak=0,gap=0,head=0,count=0,starts=0,hot=false,step=0,cuts=0;
            t.tick=function(d,act,a,b,x,z){
              const prev=this.on&&this.m.visible;
              original.call(this,d,act,a,b,x,z);
              if(act){
                if(!hot)starts++;else if(!prev||d>.003&&!this.g.drawRange.count)cuts++;
                count++;this.m.material.uniforms.s.value=.276;
                const q=this.p;
                head=Math.max(head,Math.hypot(a.x-q[0],a.y-q[1],a.z-q[2]),Math.hypot(b.x-q[3],b.y-q[4],b.z-q[5]));
                let l=0;for(let k=6;k<q.length;k+=6){const s=Math.hypot(q[k]-q[k-6],q[k+1]-q[k-5],q[k+2]-q[k-4]);l+=s;gap=Math.max(gap,s)}
                peak=Math.max(peak,l)
              }
              hot=!!act
            };
            const exec=mode==='exec',m=/^[LK]\d$/.test(attack)?p.M[attack[0]][+attack[1]]:p.M[attack];
            if(exec)p.exec(target);else p.begin(m,/^[LK]\d$/.test(attack)?attack[0]:attack);
            const t0=exec?p.E.hits[0][0]-.12:p.wt-p.vl,span=exec?.20:m.ac/p.sp+.04;
            const shots=[.25,.50,.75,1].map(v=>t0+span*v).concat(t0+span+.067,t0+span+.15);
            const px=[];let shade=0,mask=0;
            for(let j=0;j<N;j++){
              while(step<Math.round(shots[j]*hz)){G.frame(dt);step++;if(aa&&pic)R()}
              if(!pic)continue;
              const pos=c.position.clone(),rot=c.quaternion.clone(),cut=G.U.uCut.value;
              if(!play){
                const ang=p.yaw+(close?.8:2.8),d=close?1.7:5.3;
                c.position.set(p.x+Math.sin(ang)*d,p.y+(close?1.48:3.75),p.z+Math.cos(ang)*d);
                c.fov=close?54:41;c.updateProjectionMatrix();c.lookAt(p.x,p.y+1.12,p.z-.4);c.updateMatrixWorld();G.U.uCut.value=0
              }
              draws=masks=0;R();shade=Math.max(shade,draws);mask=Math.max(mask,masks);
              ctx.drawImage(src,j*w,i*h);
              if(cover&&!t.m.visible)px.push([0,0,0,0]);
              if(cover&&t.m.visible){
                const A=ctx.getImageData(j*w,i*h,w,h);t.m.visible=false;R();t.m.visible=true;ctx.drawImage(src,j*w,i*h);
                const B=ctx.getImageData(j*w,i*h,w,h).data,F=A.data;
                // A disk of radius 0.34 m at the target's chest, projected to this camera.
                const v=target&&target.rig.world(1,0,.12,0,V3()).applyMatrix4(c.matrixWorldInverse);
                const rad=v?-.17*h*c.projectionMatrix.elements[5]/v.z:0;
                if(v)v.applyMatrix4(c.projectionMatrix);
                const sx=v?(v.x+1)*w/2:0,sy=v?(1-v.y)*h/2:0;
                let fired=0,bright=0,energy=0,over=0;
                for(let k=0;k<B.length;k+=4){
                  const d=Math.max(Math.abs(F[k]-B[k]),Math.abs(F[k+1]-B[k+1]),Math.abs(F[k+2]-B[k+2]));
                  if(d>18)fired++;energy+=d;
                  if(d>100){bright++;if(v&&(k/4%w-sx)**2+(Math.floor(k/4/w)-sy)**2<rad*rad)over++}
                }
                px.push([fired,bright,Math.round(energy/255),over]);ctx.putImageData(A,j*w,i*h)
              }
              c.position.copy(pos);c.quaternion.copy(rot);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld();G.U.uCut.value=cut
            }
            t.tick=original;
            if(shade>1||mask>1)throw Error('extra trail draw');
            if(mode==='swing'&&(!(peak>0)||!count||cuts))throw Error('interrupted swing '+[peak,count,cuts]);
            if(!Number.isFinite(peak+gap+head)||head>.003)throw Error('bad trail '+[peak,gap,head]);
            data.push({hz,peak:+peak.toFixed(3),gap:+gap.toFixed(3),head:+head.toFixed(5),count,starts,cuts,shade,mask,px})
          }
          if(target){p.xt=null;target.remove()}
          G.r.renderBufferDirect=draw;G.render=R;return {data,jpg:pic?sheet.toDataURL('image/jpeg',.95).split(',')[1]:null}
        },{mode,rate,aa,pic,play,close,cover});
        console.log(id,mode,JSON.stringify(data));
        if(pic){assert(jpg);fs.writeFileSync(path.join(dir,id+'_'+mode+'.jpg'),Buffer.from(jpg,'base64'))}
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
