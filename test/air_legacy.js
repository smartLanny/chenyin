// node test/air_legacy.js — old jumping attack saves and stacked landings.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {go,b,ev}=await start();
  try{
    const old={city:'que',x:-.9840308056912851,y:2.2943616329896876,z:61.99680616113826,n:321};
    const load=async(city,[x,y,z],drop=null,id='shi',r=0)=>{
      await go(id,{city,bell:city==='que'?'quay':'gd',bells:{quay:1,gd:1},boss:{mu:1},gate:true,tut:99,drop,
        at:{x,y,z,a:0,r,h:27,b:1,...(y<0?{ebb:{left:80,level:-9.4}}:{})}});
      return ev(()=>{const p=G.P;return [[p.x,p.y,p.z,p.hp,p.heals,p.res],G.run.R.drop]})
    };
    const market=[-7.69,4.56,43.33],ferry=[0,2.56,45.48];
    assert.deepEqual(await load('que',market,old),[[-7.69,2,43.33,27,1,0],{...old,y:0}]);
    assert.deepEqual((await load('xuan',ferry))[0],[0,0,45.48,27,1,0]);
    console.log('ok  recover old attack apexes and the missed drop');
    for(const [city,x,z,floors] of [['que',-3,62.2,[0,-6]],['xuan',-1.15,19.2,[5.4,11,28]]]){
      for(const y of floors){
        const drop={city,x,z,y:floors.find(a=>a!==y),n:432};
        assert.deepEqual(await load(city,[x,y,z],drop),[[x,y,z,27,1,0],drop])
      }
    }
    console.log('ok  both decks at the quay and all three floors by the lift');
    for(const d of [{x:-3},{x:0,z:62.2},{y:2.9},{y:1.95},{city:'xuan'},{x:5,z:59,y:3.1},{x:-5.9}]){
      const drop={...old,...d};
      assert.deepEqual((await load('que',market,drop))[1],drop)
    }
    assert.deepEqual((await load('que',market,old,'xun'))[1],old);
    assert.notEqual((await load('que',market,null,'shi',55))[0][3],27);
    console.log('ok  keep ambiguous, occupied, other-city and other-character positions')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
