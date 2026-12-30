// node test/air_save.js — save, die and reclaim during Stone's jumping attack.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {p,b,go,ev,run,shot,fingers}=await start(),tap=s=>p.locator(s).tap({timeout:4000});
  const photo=n=>process.env.PIC&&shot('air-'+n);
  const saved=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road.shi);
  const resume=async()=>{
    await tap('[data-a=go]');await p.waitForFunction(()=>G.mode==='game'&&!G.lost&&!!G.P);await run(.3,60)
  };
  try{
    // Set up one ordinary husk's overhead blow. Its own hit window catches the descent.
    await go('shi',{tut:99,gate:true,bell:'quay',bells:{quay:1},souls:321,
      at:{x:0,y:0,z:61.8,a:-1.57,r:100,h:1,b:1}});
    assert.ok(await ev(()=>{const p=G.P;return !G.blocked(p.x,p.z,p.y,p.r)}));
    await ev(()=>{const a=G.run.foes[0].a;a.ai.tg=G.P;a.begin(a.M.L[1],'L')});
    await run(.37,60);await tap('#kU');await run(.4,60);
    assert.ok(await ev(()=>G.P.tag==='U'&&G.P.y>2));await run(.28,60);
    const dead=await saved();
    assert.ok(await ev(()=>G.P.dead));assert.equal(dead.at,null);assert.equal(dead.drop.n,321);
    console.log('drop',dead.drop);await photo('death');
    await run(5.4,60);
    const stick=await fingers(),left={x:84,y:732,id:1};
    await stick('touchStart',[left]);
    for(let i=0;i<80;i++){
      const q=await ev(()=>({x:G.P.x,z:G.P.z,yaw:G.camYaw,n:G.run.R.souls}));
      if(q.n||Math.hypot(q.x,q.z-61.8)<.4)break;
      const a=Math.atan2(q.z>66?-2.9-q.x:-q.x,q.z-61.8)+q.yaw;
      await stick('touchMove',[{x:left.x+38*Math.sin(a),y:left.y-38*Math.cos(a),id:1}]);
      await run(.15,60)
    }
    await stick('touchEnd',[]);await run(.15,60);await photo('return');
    assert.equal(dead.drop.y,0,'drop rests on the lane');
    const picked=await saved();
    assert.deepEqual([picked.souls,picked.drop],[321,null]);
    await p.reload();await p.waitForFunction(()=>G.ready===true);await ev(()=>G.manual=true);await resume();
    assert.deepEqual(await ev(()=>[G.run.R.souls,G.run.R.drop]),[321,null]);
    console.log('ok  return on foot and collect once across reload');
    for(const [city,bell,x,y,z] of [['que','quay',-7.69,2,41.85],['xuan','gd',0,0,44]]){
      await go('shi',{city,bell,bells:{quay:1,gd:1},boss:{mu:1},tut:99,at:{x,y,z,a:0,r:100,h:27,b:1}});
      await run(.5,60);await tap('#kU');await run(.4,60);
      assert.ok(await ev(y=>G.P.y>y+2,y));await photo(city+'-up');
      await tap('#bPause');await tap('#scr [data-q]');await resume();await photo(city+'-back');
      assert.deepEqual(await ev(()=>{const p=G.P;return [p.x,p.y,p.z,p.hp,p.heals,p.res]}),[x,y,z,27,1,0]);
      console.log('ok ',city,'quit in the air, wounds and flasks kept')
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
