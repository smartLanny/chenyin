// node test/su_hop.js — take the second phase to the hall entrance and play the next cut.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start();
  try{
    await r.go('xun',{tut:99,gate:true,bells:{quay:1,market:1}});
    await r.ev(()=>{
      const M=G.run;
      for(const f of M.foes)if(f.a)f.a.remove();
      M.foes=[];
      M.mkBoss('robe');
      G.P.reset(...G.BOSSES.robe.in);
      M.startBoss('robe')
    });
    for(const fps of [30,60,90,120]){
      const cases=await r.ev(hz=>{
        const a=G.run.boss,p=G.P,w=G.winds.find(w=>w.b==='robe'&&w.go);
        const out=[];
        function take(move,x,z,px,pz,open=false){
          G.windOn(w,!open);
          p.reset(px,18,pz,0);
          a.reset(x,18,z,0);a.bare();a.ai.fl=0;
          a.ai.run([move,1]);
          const l=a.state==='leap'?a.lp:null;
          const x1=l?l.x1:x,z1=l?l.z1:z,y1=l?l.y1:18;
          const crossed=G.barred(a,x1,z1,y1),blocked=!!G.blocked(x1,z1,y1,a.r);
          const T=l?l.T:0;
          for(let i=0;i<Math.ceil(T*hz)+2;i++){
            a.ai.tick(1/hz);a.tick(1/hz)
          }
          out.push({move,open,crossed,blocked,follow:a.mv===a.M.L[1]&&a.state==='atk',x:x1,z:z1,T})
        }
        // Straight back, over the player, and a sidestep whose first choice is in the curtain.
        take('b',25,-44.4,25,-46);
        take('o',25,-46,25,-44.2);
        take('b',25,-44.2,23.5,-44.6);
        // The same routes are legal with the entrance open.
        take('b',25,-44.4,25,-46,true);
        take('o',25,-46,25,-44.2,true);
        G.windOn(w,true);
        return out
      },fps);
      console.log(fps,cases);
      for(const c of cases){
        assert.ok(!c.crossed&&!c.blocked&&c.follow,JSON.stringify(c));
        assert.ok(c.open?c.z>-43.1:c.z<-43.1)
      }
      assert.equal(cases[0].T,.28);assert.equal(cases[1].T,0);
      assert.ok(cases[2].z< -44.2);
      assert.equal(cases[3].T,.3);assert.equal(cases[4].T,.56)
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
