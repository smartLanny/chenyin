// node test/hounds_cross.js — stagger from a bite under a spear, or a shock under a pounce.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({desk:true,w:844,h:390}),k=r.p.keyboard,results=[];
  try{
    for(const hz of [30,60,90])for(const dogFirst of [false,true])for(const mode of ['dodge','none','pause','empty','far']){
      await r.ev(()=>{G.setMode('title');G.sv.diff=1;G.ui.alive()});
      await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1}});
      await r.ev(([dogFirst,mode])=>{
        const M=G.run,p=G.P;
        p.reset(62,9,14,PI);G.snapCam();M.startBoss('hounds');
        const {a,kin:[dog,paper]}=M.B;
        // Keep the pounce close enough to reach even after an ordinary step to the right.
        for(const [b,x,z,dir] of [[a,62,11,0],[dog,59.2,14,PI/2],[paper,65,11,0]]){
          b.reset(x,9,z,dir);b.ai.reset();b.ai.cd=9;b.aim=dir;b.act=true
        }
        const t0=G.time,hurt=p.hurt,roll=p.dodge,q=window.sample={hits:[]};
        p.hurt=function(d,po,by){
          const hp=p.hp,v=hurt.apply(this,arguments);
          if(hp>p.hp)q.hits.push([by.id,+(G.time-t0).toFixed(3),+(hp-p.hp).toFixed(3)]);
          return v
        };
        p.dodge=function(){
          const v=roll.apply(this,arguments);
          if(v)q.dodge=+(G.time-t0).toFixed(3);
          return v
        };
        const next=dogFirst?a:dog;
        if(mode==='far')next.z=1;
        next.begin(next.M.L[dogFirst?3:0],'L');
        next.t=next.wt-(dogFirst?.38:.34);
        if(mode==='pause')next.hs=.25;
        p.poC=1;
        if(dogFirst){const m=dog.M.L[0];dog.land(p,m.d,m.p,1,0,m)}
        else{const m=a.M.L[0];a.land(p,m.shock.d,m.shock.p,0,1,null,{shock:1,source:m})}
        if(mode==='empty'){p.stam=0;p.stD=2}
      },[dogFirst,mode]);
      await r.run(.15,hz);
      const before=await r.ev(()=>[G.P.state,G.P.hT]);
      if(mode!=='none'&&mode!=='far'){await k.down('KeyD');await k.press('Space')}
      await r.run(.74,hz);
      if(mode!=='none'&&mode!=='far')await k.up('KeyD');
      const q=await r.ev(()=>sample);results.push({hz,dogFirst,mode,before,...q});
      console.log(hz,dogFirst,mode,before,q)
    }
    for(const q of results){
      assert.equal(q.before[0],'hurt');
      assert.equal(q.before[1],q.mode==='pause'||q.mode==='far'?.38:.2);
      if(q.mode==='dodge'||q.mode==='pause'){
        assert.ok(q.dodge);assert.equal(q.hits.length,1)
      }else{
        assert.ok(!q.dodge);assert.equal(q.hits.length,q.mode==='far'?1:2)
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
