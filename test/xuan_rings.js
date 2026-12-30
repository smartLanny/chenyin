// node test/xuan_rings.js   Rest at both bells with real keys. Use Actor.hurt for each lethal blow.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {p,b,ev,run,go}=await start({desk:true,w:844,h:390});
  const key=k=>p.keyboard.press(k),click=s=>p.locator('#scr ['+s+']').click();
  const read=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road[G.run.id]);
  const stats=()=>ev(()=>{const p=G.P,R=G.run.R;return [p.dead,p.res,R.inq.h,R.deaths,R.souls]});
  const hit=()=>ev(()=>{const a=G.run.foes.find(f=>f.a&&!f.a.dead).a;G.P.hurt(999,28,a,0,1,{shock:1})});
  async function startAt(city,ring,ring2){
    const q=city==='que';
    await go('xun',{city,bell:q?'quay':'gd',bells:{quay:1,gd:1},xseen:1,tut:99,lv:{vit:4,str:6,end:2},
      at:{x:q?-4:-4.6,y:q?1:0,z:q?92.6:44.2,a:Math.PI,h:100,b:1,r:0},boss:{mu:1,heng:1,robe:1,bell:1,dang:1},
      got:{tomb_horn:1},inv:['arm0','head0','body0','duanjiao','plume'],eq:{arm:'arm0',body:'body0',head:'head0',ring,ring2},
      folk:{k:{},sh_d:1},inq:{k:1,h:1},souls:321});
    await run(2);assert.equal(await ev(()=>G.run.ctx?.k),'bell')
  }
  async function rest(){
    await key('KeyE');await run(1.4);assert.ok(await ev(()=>G.paused));
    await click('data-x');await run(.45)
  }
  try{
    for(const city of ['que','xuan']){
      const rings=city==='que'?['duanjiao','plume']:['plume','duanjiao'];
      await startAt(city,...rings);await rest();
      assert.deepEqual(await stats(),[false,50,0,0,321],city+' rest');
      const s=await read();assert.deepEqual([s.at.r,s.inq.h],[50,0]);
      await hit();assert.deepEqual(await stats(),[false,50,1,0,321],city+' horn');
      assert.ok(await ev(()=>G.P.hp===Math.round(.35*G.P.hpM)));
      await run(4);
      if(city==='xuan'){
        await p.reload();await p.waitForFunction('G.ready===true');await ev(()=>{G.manual=true});
        await click('data-a=go');await run(2);assert.deepEqual(await stats(),[false,50,1,0,321])
      }
      await hit();assert.deepEqual(await stats(),[true,50,1,1,0],city+' spent');
      const d=(await read()).drop;assert.deepEqual([d.city,d.n],[city,321]);
      await run(5.5);assert.deepEqual((await stats()).slice(0,4),[false,50,0,1],city+' respawn');
      console.log('ok',city,'rest, first blow at 35%, second lethal, drop and respawn')
    }
    await startAt('xuan','plume',null);await hit();await run(5.5);
    assert.deepEqual((await stats()).slice(0,4),[false,50,0,1]);
    await startAt('xuan',null,null);await rest();await hit();await run(5.5);
    assert.deepEqual((await stats()).slice(0,4),[false,0,0,1]);
    console.log('ok plume on respawn, no effects from unworn rings')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
