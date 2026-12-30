// node test/end_cycle.js   Use an old summit save and a second, fully cursed fighter.
// Real movement, summit and menu input. Play the complete films and begin a second round.
const {start}=require('./n'),assert=require('node:assert/strict');
const old=require('./saves/2026-12-live-end.json');
(async()=>{
  const {b,p,ev,run}=await start({desk:true,w:844,h:390});
  p.setDefaultTimeout(15000);
  const click=s=>p.locator('#scr ['+s+']').click(),key=k=>p.keyboard.press(k);
  const read=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')));
  const stats=()=>ev(()=>{const M=G.run,q=G.P;return {mode:G.mode,city:G.city,id:M?.id,
    where:q&&[q.x,q.y,q.z].map(v=>+v.toFixed(1)),ctx:M?.ctx?.k,act:q?.state,dead:q?.dead,
    count:M?.R.curses?.length,full:M&&G.seven.full(M.R),held:M?.R.curse,ended:M?.R.ended,ends:G.sv.ends,
    screen:document.querySelector('#scr.on')?.innerText.slice(0,90)}});
  async function resume(id){
    if(id){await click('data-a=sel');await click('data-f='+id);await click('data-go')}
    else await click('data-a=go');
    await p.waitForFunction(()=>G.mode==='game'&&!G.lost&&G.P!=null);await run(.8)
  }
  const load=async()=>{await p.reload();await p.waitForFunction('G.ready===true');await ev(()=>{G.manual=true})};
  async function approach(){
    for(let i=0;i<40;i++){
      const d=await ev(()=>{
        const p=G.P,dx=-p.x,dz=-133.5-p.z,a=G.camYaw;
        if(G.run.ctx?.k==='end')return null;
        const x=dx*Math.cos(a)-dz*Math.sin(a),z=dx*Math.sin(a)+dz*Math.cos(a);
        return Math.abs(x)>Math.abs(z)?x>0?'KeyD':'KeyA':z>0?'KeyS':'KeyW'
      });
      if(!d)break;
      await p.keyboard.down(d);await run(.12);await p.keyboard.up(d)
    }
    await run(.2);assert.equal(await ev(()=>G.run.ctx?.k),'end');
    await key('KeyE');await run(1.3);
    return await ev(()=>[...document.querySelectorAll('#scr [data-e]')].filter(b=>!b.classList.contains('no')).map(b=>b.dataset.e))
  }
  async function finish(k,available){
    assert.deepEqual(await approach(),available);
    await click('data-e='+k);await run(({xia:33,jie:33,chen:35,chu:53})[k]);
    const S=await read(),R=S.road[S.cur];assert.equal(R.ended,k);assert.equal(R.at.y,44);
    assert.ok(await ev(()=>G.paused&&!G.cine()&&!!document.querySelector('#scr .fin')));
    console.log('ok',k,S.cur,S.ends,R.at.y)
  }
  try{
    await ev(s=>localStorage.setItem('chenyin.save.v2',JSON.stringify(s)),old);
    await load();await resume();
    const open=['xia','jie','chen'];assert.equal((await stats()).where[1],44);
    await finish('xia',open);await click('data-s');await run(.55);
    await finish('jie',open);await click('data-s');await run(.55);
    await finish('chen',open);await click('data-q');
    const prev=(await read()).road.xun;
    for(const k of ['eq','lv','inv','kills','deaths','souls','boss'])assert.deepEqual(prev[k],old.road.xun[k],k);
    await ev(()=>{
      const R=G.newRoad('shi'),S=G.seven,eq={...R.eq,arm:'chanma',ring:'duanjiao',ring2:'plume'};
      Object.assign(R,{intro:2,tut:99,city:'que',gate:true,bells:{gd:1,hub:1,quay:1},bell:'hub',
        lv:{vit:6,str:4,end:4},souls:1234,kills:69,deaths:8,eq,inv:[...R.inv,'chanma','duanjiao','plume','salt','suoyi'],
        outfits:[eq,{...eq,body:'suoyi',ring:'salt',ring2:null}],got:{gao:1,tomb_horn:1},folk:{k:{},sh_d:1},
        boss:{...Object.fromEntries(S.LIST.map(q=>[q[1],1])),bell:1,ding:1,xie:1,dang:1},curse:'grip',curses:['grip',...S.IDS],
        xseen:1,xie:2,doors:{cable:1,lift1:1,lift2:1,lift3:1,pair:1},at:{x:0,y:44,z:-133,a:Math.PI,h:111,b:3,r:42}});
      G.save()
    });
    await resume('shi');const before=(await read()).road.shi;
    assert.ok((await stats()).full);await finish('chu',['xia','jie','chu']);
    const done=await read();assert.equal(done.road.shi.curse,null);assert.equal(done.road.shi.curses.length,8);
    assert.deepEqual(done.ends,{xia:2,jie:1,chen:1,chu:1});assert.deepEqual(done.road.xun,prev);
    await click('data-n');await run(.9);
    assert.deepEqual(await ev(()=>[G.P.res,G.run.R.wake,G.run.R.deaths]),[0,undefined,8]);
    await load();await resume();
    assert.deepEqual(await ev(()=>[G.P.res,G.run.R.wake,G.run.R.deaths]),[0,undefined,8]);
    console.log('ok death count alone does not give a plume recharge on a new cycle');
    const next=await read(),R=next.road.shi;
    assert.deepEqual(next.ends,done.ends);assert.deepEqual(next.road.xun,prev);
    for(const k of ['lv','eq','outfits','inv','got','souls','kills','deaths'])assert.deepEqual(R[k],before[k],k);
    assert.deepEqual([R.cyc,R.ended,R.gate,R.bell,R.drop,R.curse],[1,null,false,'quay',null,null]);
    assert.deepEqual([R.curses,R.sealed,R.boss,R.doors,R.bells],[[],[],{},{},{quay:1}]);
    assert.deepEqual((await stats()).where,[-2.9,1,93.3]);assert.ok(await ev(()=>G.run.bs.mu&&!G.run.bs.mu.a.dead&&!G.P.dead));
    console.log('ok old save, four endings and both roads, gear and cycles');
    await key('Escape');await click('data-q');const paused=(await read()).road.shi;
    assert.ok(paused.time>=R.time);assert.deepEqual(paused,{...R,time:paused.time});await resume('xun');
    assert.equal((await stats()).where[1],44);assert.equal((await stats()).ended,'chen');assert.deepEqual((await read()).road.shi,paused);
    console.log('ok first fighter still at the summit')
  }catch(e){console.error(await stats());throw e}
  finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
