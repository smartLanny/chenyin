// node test/hounds_entry.js — walk into the ordinary fight at level one. Dodge after the dog hits.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({w:844,h:390,desk:true}),key=r.p.keyboard,results=[];
  try{
    for(const hz of [30,60,90])for(const delay of [.15,.22,0,-1]){
      const dodge=delay!==0,empty=delay<0;
      await r.ev(()=>{G.setMode('title');G.sv.diff=1;G.ui.alive()});
      await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1}});
      await r.ev(()=>{
        const p=G.P;
        p.reset(...G.BOSSES.hounds.in);
        G.snapCam();
        const t0=G.time,hurt=p.hurt,evade=p.dodge,want=p.want,q=window.opening={hits:[],max:p.hpM};
        p.want=function(action){
          const r=want.apply(this,arguments);
          if(action==='dodge')q.pressed=[p.state,p.buf?.a];
          return r
        };
        p.hurt=function(d,po,by,x,z,o){
          const before=p.hp,r=hurt.apply(this,arguments);
          if(p.hp<before)q.hits.push([by?.id,o?.source?.nm||by?.lm?.nm,+(G.time-t0).toFixed(3),+p.hp.toFixed(3)]);
          return r
        };
        p.dodge=function(){
          const ok=evade.apply(this,arguments);
          if(ok)q.evade=+(G.time-t0).toFixed(3);
          return ok
        }
      });
      await r.ev(fps=>{
        const render=G.render;G.render=()=>{};
        try{for(let i=0;i<2*fps&&!opening.hits.length;i++)G.frame(1/fps)}
        finally{G.render=render}
      },hz);
      if(empty)await r.ev(()=>{G.P.stam=0;G.P.stD=2});
      await r.run(delay>0?delay:.2,hz);
      const at=await r.ev(()=>[G.run.fight,G.run.B?.id,G.P.state,G.P.stam]);
      if(dodge){await key.down('KeyD');await key.press('Space')}
      await r.run(1.2,hz);
      if(dodge)await key.up('KeyD');
      const q=await r.ev(()=>({...opening,alive:!G.P.dead}));
      console.log(hz,delay,at,q);
      results.push({hz,dodge,empty,at,...q})
    }
    for(const q of results){
      assert.deepEqual(q.at.slice(0,3),[true,'hounds','hurt']);
      assert.equal(q.at[3]>0,!q.empty);
      assert.equal(q.hits[0][0],'xiao');
      if(q.dodge)assert.deepEqual(q.pressed,['hurt','dodge']);
      if(q.dodge&&!q.empty){
        assert.ok(q.evade&&q.alive);
        assert.equal(q.hits.length,1)
      }else{
        assert.ok(!q.evade);
        assert.ok(q.hits.some(h=>h[0]==='er'))
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
