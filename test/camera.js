// GPU=1 node test/camera.js [robe xiao ...]   BASE=1 reports the old behaviour. PIC=1 also saves fixed views for comparison.
const { start } = require('./n'), assert = require('node:assert/strict');
const ids = process.argv.length > 2 ? process.argv.slice(2) : ['robe','xiao'];
(async () => {
  const r = await start();
  try {
    await r.go('xun', {tut:99,gate:true,bells:{quay:1,market:1},bell:'quay'});
    await r.run(.7);
    await r.ev(pic=>{window.CAM_PIC=pic}, !!process.env.PIC);
    const fails=[];
    for(const [w,h] of [[390,844],[844,390],[360,740],[1280,720]]) {
      await r.p.setViewportSize({width:w,height:h});
      await r.ev(()=>{G.ui.fit();G.resize()});
      for (const id of ids) {
        const data=await r.ev(({id,w,h})=>{
          const M=G.run,p=G.P,D=G.BOSSES[id],C=D.cut;
          for(const k of Object.keys(M.bs)){const a=M.bs[k];a.a.remove();for(const b of a.kin)b.remove();delete M.bs[k]}
          for(const e of document.querySelectorAll('#place,#word,#toast,#hint,#banner'))e.classList.remove('on');
          if(!C)throw Error('need arena centre '+id);
          G.paused=false;M.fight=false;M.boss=null;M.B=null;
          M.mkBoss(id);const A=M.bs[id],B=A.a;M.B=A;M.boss=B;M.fight=true;
          B.act=true;B.still=0;B.gone=false;B.hid=false;B.dead=false;
          B.x=C[0];B.z=C[1];B.y=B.ly=D.y;
          const d=C[2]-1.35, fr=60, n=fr*12;
          const move=t=>{
            const a=Math.PI*2*t, x=Math.sin(a), z=Math.cos(a);
            p.x=C[0]+x*d;p.z=C[1]+z*d;p.y=p.ly=D.y;p.yaw=a+Math.PI;
            B.yaw=a;B.x=C[0]+x*2*Math.cos(a*2);B.z=C[1]+z*2*Math.cos(a*2);
          };
          p.reset(...D.in);move(0);G.snapCam();G.setLock(B);G.paused=true;
          const draw=G.render;G.render=()=>{};
          const v=new THREE.Vector3(),pos=(a,y)=>{v.set(a.x,a.ly+y,a.z).project(G.cam);return [(v.x+1)/2,(1-v.y)/2]};
          const land=w>h,head=land?h>560?.10:.196:.203,foot=land?h>560?.80:.822:.732;
          let worst={k:-1},bad=0,off=0,drop=0,peak=0,min=1,max=0,minD=100,ct=0,span=0,longest=0;
          try {
            for(let i=-fr*3;i<n;i++){
              move(Math.max(i,0)/n);G.frame(1/fr);
              if(i<0)continue;
              const top=pos(B,B.wr?5.4:B.def.hd||(B.mtd?2.85:2.05)*B.s),bottom=pos(p,0),chest=pos(p,1.25),mid=pos(B,B.s);
              const overPad=!land&&chest[0]*w>w-182&&chest[1]*h>h-243;
              const k=Math.max(head-top[1],bottom[1]-foot,overPad?.02:0),sides=Math.max(Math.abs(chest[0]-.5),Math.abs(mid[0]-.5));
              if(k>0){bad++;longest=Math.max(longest,++span)}else span=0;
              if(sides>.46)off++;
              if(!Number.isFinite(k)||!p.lock||top[1]<.04||chest[1]>.9)drop++;
              min=Math.min(min,top[1]);max=Math.max(max,bottom[1]);minD=Math.min(minD,G.camD);
              if(k>worst.k)worst={k,t:i,top,bottom,chest,mid};
              if(ct)peak=Math.max(peak,Math.abs(bottom[1]-ct));ct=bottom[1];
            }
            if(window.CAM_PIC){
              move(0);G.snapCam();
              for(let i=-fr*3;i<=(id==='robe'?536:197);i++){move(Math.max(i,0)/n);G.frame(1/fr)}
              if(B.robe)B.robe.set(B.x,B.y,B.z,B.yaw);
              for(let j=0;j<36;j++){p.pose(.016);B.pose(.016)}G.ui.tick(.01);
            }
          }finally{G.render=draw}
          const pc=x=>Math.round(x*1000)/10;
          return {bad,off,drop,longest,top:pc(min),foot:pc(max),closest:+minD.toFixed(1),jump:pc(peak),worst:worst.t};
        },{id,w,h});
        console.log(w+'×'+h,id,JSON.stringify(data));
        if(data.bad>8||data.off||data.drop||data.longest>5||data.jump>2)fails.push([w,id,data]);
        if(process.env.PIC)await r.shot('camera-'+w+'-'+id);
      }
    }
    if(!process.env.BASE)assert.deepEqual(fails,[]);
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
