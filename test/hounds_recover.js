// node test/hounds_recover.js — the dog can still pounce when the roll is available after a thrust.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({desk:true,w:844,h:390}),k=r.p.keyboard,tests=[];
  try{
    for(const hz of [30,60,90])for(const dodge of [true,false]){
      await r.ev(()=>{G.setMode('title');G.sv.diff=1;G.ui.alive()});
      await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1}});
      await r.ev(()=>{
        const M=G.run,p=G.P;
        p.reset(62,9,14,PI);
        G.snapCam();
        M.startBoss('hounds');
        const {a,kin:[dog,other]}=M.B,m=a.M.L[3];
        a.reset(62,9,11,0);a.ai.reset();a.ai.cd=9;a.aim=0;
        other.reset(65,9,11,0);other.ai.cd=9;
        dog.reset(58.8,9,14,PI/2);dog.ai.cd=.1;dog.act=true;
        const t0=G.time,hurt=p.hurt,begin=dog.begin,dive=p.dodge,q=window.follow={hits:[]};
        p.hurt=function(d,po,by){
          const before=p.hp,r=hurt.apply(this,arguments);
          if(p.hp<before)q.hits.push([by.id,+(G.time-t0).toFixed(3),p.state]);
          return r
        };
        p.dodge=function(){
          const ok=dive.apply(this,arguments);
          if(ok)q.roll=+(G.time-t0).toFixed(3);
          return ok
        };
        dog.begin=function(){
          q.pounce=+(G.time-t0).toFixed(3);
          return begin.apply(this,arguments)
        };
        a.land(p,m.d,m.p,0,1,m)
      });
      await r.run(.19,hz);
      if(dodge){await k.down('KeyD');await k.press('Space')}
      await r.run(1.05,hz);
      if(dodge)await k.up('KeyD');
      const q=await r.ev(()=>follow);tests.push({hz,dodge,...q});
      console.log(hz,dodge,q)
    }
    for(const q of tests){
      assert.ok(q.pounce>0);
      assert.deepEqual(q.hits[0],['er',0,'down']);
      if(q.dodge){assert.ok(q.roll);assert.equal(q.hits.length,1)}
      else assert.equal(q.hits[1]?.[0],'xiao')
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
