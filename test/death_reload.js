// node test/death_reload.js   CITY=que|xuan. Reload the actual death screen, then continue from the title.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const city=process.env.CITY||'xuan',que=city==='que';assert(['que','xuan'].includes(city));
  const {p,b,ev,run,go}=await start({desk:true,w:844,h:390});
  const read=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road[G.run.id]);
  const hit=()=>ev(()=>{const by=G.run.foes.find(f=>f.a&&!f.a.dead).a;G.P.hurt(999,28,by,0,1,{shock:1})});
  const status=()=>ev(()=>{const R=G.run.R;return [G.P.dead,G.P.res,R.inq?.h,R.deaths,R.souls,R.drop?.n]});
  async function reload(){
    await p.reload();await p.waitForFunction('G.ready===true');await ev(()=>{G.manual=true});
    await p.locator('#scr [data-a=go]').click();await run(2)
  }
  async function begin(r,extra={}){
    await go('xun',{city,bell:que?'quay':'gd',bells:{quay:1,gd:1},xseen:1,tut:99,
      at:{x:que?-6.7:0,y:que?0.4:0,z:que?108.8:57.4,a:Math.PI,h:75,b:1,r},boss:{mu:1,heng:1,robe:1,bell:1,dang:1},
      inq:{k:1,h:0},souls:321,...extra});
    await run(2)
  }
  try{
    await begin(0,{inv:['arm0','head0','body0','duanjiao','plume'],got:{tomb_horn:1},
      eq:{arm:'arm0',body:'body0',head:'head0',ring:'duanjiao',ring2:'plume'},folk:{k:{},sh_d:1}});
    await hit();await run(4);
    assert.deepEqual(await status(),[false,0,1,0,321,undefined]);assert.equal((await read()).wake,undefined);
    await hit();assert.deepEqual(await status(),[true,0,1,1,0,321]);
    const d=await read();assert.equal(d.at,null);assert.equal(d.wake,0);
    await reload();assert.deepEqual(await status(),[false,50,0,1,0,321]);
    const s=await read();assert.deepEqual([s.wake,s.at.r,s.inq.h,s.drop],[undefined,50,0,d.drop]);
    await hit();await run(4);await reload();
    assert.deepEqual(await status(),[false,50,1,1,0,321]);
    console.log('ok reload recharges both rings once, one death and one drop');
    for(const r of [23,83])for(const interrupt of [false,true]){
      await begin(r);await hit();assert.equal((await read()).wake,Math.min(r,50));
      if(interrupt)await reload();else await run(5.5);
      assert.deepEqual(await status(),[false,Math.min(r,50),0,1,0,321]);
      const q=await read();assert.equal(q.wake,undefined);assert.equal(q.at.r,Math.min(r,50));
      console.log('ok',interrupt?'reload':'normal',r,'->',q.at.r)
    }
    await begin(23,{inv:['arm0','head0','body0','doll'],more:1,
      eq:{arm:'arm0',body:'body0',head:'head0',ring:'doll',ring2:null}});
    await hit();await reload();const a=await read();
    assert.deepEqual([a.more,a.eq.ring,a.souls,a.deaths,a.drop,a.wake],[0,'doll',321,1,null,undefined]);
    await begin(17,{wake:33,deaths:1});assert.equal(await ev(()=>G.P.res),17);
    await begin(17,{wake:99,deaths:1,at:null});assert.equal(await ev(()=>G.P.res),0);
    console.log('ok one paper doll consumed, ignores stale or invalid death state')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
