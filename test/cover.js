// node test/cover.js — real KeyW/KeyJ input, with a live piper and staged contacts on the map.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({desk:1,w:820,h:500}),key=r.p.keyboard;
  const road=()=>r.go('xun',{tut:99,gate:false,bells:{quay:1}});
  try{
    await r.ev(()=>{Math.random=RNG(94)});await road();await r.run(.7);
    // Approach the piper in the choir from the far side of his column. Leave the AI active.
    await r.ev(()=>{
      const a=window.target=G.actors.find(a=>a.id==='piper'&&a.x>30&&a.y===18);
      const x=29.3,z=-40.6,yaw=Math.atan2(a.x-x,a.z-z);
      G.P.reset(x-Math.sin(yaw)*1.92,18,z-Math.cos(yaw)*1.92,yaw);G.snapCam()
    });
    await r.run(.14);await key.down('KeyW');await r.run(.23,60);await key.up('KeyW');
    const hp=await r.ev(()=>{
      const p=G.P,a=target;
      if(!a.vis||!a.act||hyp(p.x-a.x,p.z-a.z)>p.M.L[0].re+p.r||!G.covered(p,a))throw Error('piper setup');
      return a.hp
    });
    await key.press('KeyJ');await r.run(.21,60);
    assert.deepEqual(await r.ev(()=>[G.P.state,target.hp,G.covered(G.P,target)]),['atk',hp,true]);
    console.log('piper: live approach and attack behind column passed');

    // Only the combatants are staged. Obstacles, floor height, input, movement and damage are live.
    await r.ev(()=>{
      for(const a of [...G.actors])if(!a.isP)a.remove();
      G.run.foes=[];G.run.tick=()=>{};window.target=new G.Actor('husk',{x:0,y:2,z:37});
      window.setup=([x,z,X,Z,y,kind])=>{
        const p=G.P,a=target,w=Math.atan2(X-x,Z-z);
        const point=(x,z)=>{const h=G.ground(x,z,y,1.6,1.6);if(h===null||G.blocked(x,z,h,.4))throw Error('invalid placement');return [x,h,z]};
        G.setLock(null,0);G.keyIn.clear();p.reset(...point(x,z),w);a.reset(...point(X,Z),w+(kind==='stab'?0:PI));
        a.act=true;a.pose(1/60);p.pose(1/60);if(kind==='finish')a.crack();
        return {hp:a.hp,cover:G.covered(p,a),ready:p.victim()===a?'finish':p.mark()===a?'stab':'hit'}
      }
    });
    const contact=async(name,at,blocked,kind='hit')=>{
      const msg=name+' '+kind,pre=await r.ev(a=>setup(a),[...at,kind]);
      assert.equal(pre.cover,blocked,msg);assert.equal(pre.ready,blocked?'hit':kind,msg);
      await key.press('KeyJ');await r.run(.09,60);
      assert.equal(await r.ev(()=>G.P.state),blocked||kind==='hit'?'atk':'exec',msg);
      await r.run(.52,60);assert.equal(await r.ev(()=>target.hp)<pre.hp,!blocked,msg)
    };
    const gate=[0,34.87,0,32.93,2];
    for(const kind of ['hit','stab','finish'])await contact('shut',gate,true,kind);
    await contact('curtain',[0,15.41,0,13.59,12],true);
    await contact('wall',[-5.5,62.74,-5.5,65.26,-6],true);
    await contact('column',[28.3,-40.6,30.3,-40.6,18],true,'stab');
    await contact('glancing',[28.3,-40.1,30.3,-40.1,18],false);
    await contact('thin post',[29,27.34,29,28.66,5],false);
    await contact('low prop',[-5,64.56,-5,62.64,0],false);
    await contact('breakable stone',[-31.4,59.6,-29.4,59.6,1],false);
    await contact('stairs',[0,31.5,0,29.6,4],false);
    await r.ev(()=>G.run.openDoor(G.gate));await r.run(2);
    for(const kind of ['hit','stab','finish'])await contact('open',gate,false,kind);
    console.log('walls, edges, props, stairs and doors passed');

    await road();await r.run(.5);
    await r.ev(()=>{
      const M=G.run;for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
      M.mkBoss('bell');M.bs.bell.a.act=true;G.P.reset(...G.BOSSES.bell.in);M.startBoss('bell');
      M.boss.ai.tick=()=>{};G.P.reset(0,44,-134.25,PI);G.snapCam()
    });
    await r.run(.5);const bell=await r.ev(()=>G.run.boss.hp);
    await key.press('KeyJ');await r.run(.38,60);
    assert.ok(await r.ev(hp=>G.run.boss.part==='bell'&&G.run.boss.hp<hp,bell),'bell footprint');
    await road();await r.run(.35);
    for(const city of ['que','xuan','que']){
      if(await r.ev(()=>G.city)!==city)await r.ev(id=>G.toCity(id),city);
      const q=await r.ev(()=>{
        const g=G.doors.find(d=>d.obs.some(o=>o.r>0)),pt=(d,h=0)=>({x:g.x+Math.sin(g.a)*d,y:g.y+h,z:g.z+Math.cos(g.a)*d});
        return [G.city,G.covered(pt(-8),pt(8)),G.covered(pt(-8,12),pt(8,12)),G.covered({x:28.3,y:18,z:-40.6},{x:30.3,y:18,z:-40.6})]
      });
      assert.deepEqual(q,[city,true,false,city==='que'])
    }
    console.log('giant, long sightlines, floor separation and city restore passed')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
