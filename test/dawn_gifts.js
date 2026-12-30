// Lose the page in the middle of a conversation. The next conversation
// must still let this character finish, including after an old, partial save.
const {S,talk}=require('./fk1'),assert=require('node:assert/strict');
(async()=>{
  const r=await S.start({engine:process.env.ENGINE}),{p,ev,run,go}=r;
  const check=!process.env.BASE,key='chenyin.save.v2';
  const read=()=>ev(k=>JSON.parse(localStorage.getItem(k)).road.xun,key);
  const set=async folk=>{
    await go('xun',{tut:99,gate:true,boss:{bell:1,mu:1,heng:1,robe:1},bell:'quay',folk:{sh:1,shan:1,k:{ban:1},...folk}});
    await run(.9)
  };
  const again=async()=>{
    await p.reload();await p.waitForFunction(()=>G.ready,null,{timeout:60000});await ev(()=>{G.manual=true});
    await p.locator('[data-a=go]').first().tap();await run(.82);
    assert.equal(await ev(()=>G.mode),'game')
  };
  async function interrupt(id,answers,where){
    const stop=Error('enough');
    try{const q=await talk(r,id,answers,{slow:true,shot:s=>{if(where.test(s.t))throw stop}});throw Error('no line '+where+': '+q.said.join('/'))}
    catch(e){if(e!==stop)throw e}
    // Let the regular periodic save fire while the line is on screen.
    await run(5.4,60);assert(await ev(()=>G.talking));
    const f=await read();
    console.log(id,where.source,JSON.stringify([f.folk.sh_d,f.inv.includes('plume'),f.folk.shan_n,f.folk.reg]));
    await again();
    return f
  }
  const count=q=>q.inv.filter(i=>i==='plume').length;
  try{
    for(const [promise,line] of [[1,/亮的/],[2,/你别哄/]]){
      await set({sh_p:promise});
      const saved=await interrupt('sh',['天亮了'],line);
      const a=await talk(r,'sh',['天亮了']);await run(1);
      assert(!a.no);
      const end=await read();
      console.log('feathers after return',promise,count(end));
      if(check){
        assert(!saved.folk.sh_d&&!count(saved));assert(end.folk.sh_d);assert.equal(count(end),1);
        assert(a.said.join('').includes('这个你拿着'));
        await talk(r,'sh');assert.equal(count(await read()),1)
      }
    }
    await set({});
    const first=await interrupt('shan',[],/钟不叫/);
    const b=await talk(r,'shan',['烧了吧']);
    console.log('burn offered',b.said.some(s=>s.includes('烧了吧')));
    if(check){
      assert(!first.folk.shan_n&&!first.folk.reg);
      assert(b.said.some(s=>s.includes('我叫缮')));assert.equal((await read()).folk.reg,1)
    }
    await set({});
    const second=await interrupt('shan',['留着吧'],/总得有人记得/);
    const c=await talk(r,'shan');
    console.log('introduced after keeping',c.said.some(s=>s.includes('我叫缮')));
    if(check){
      assert(!second.folk.shan_n);assert.equal(second.folk.reg,2);
      assert(c.said.some(s=>s.includes('我叫缮')));assert(!c.said.some(s=>s.includes('烧了吧')));
      assert.equal((await read()).folk.reg,2);
      const e=await talk(r,'shan',['走了']);
      assert(e.said.some(s=>s.includes('今天没有新名字')));assert(!e.said.some(s=>s.includes('我叫缮')))
    }
    // Versions before deferred completion set both flags at the first line.
    await set({sh_p:1,sh_d:1,shan_n:1});
    const a=await talk(r,'sh'),d=await talk(r,'shan',['留着吧']);
    console.log('legacy',!a.no,count(await read()),d.said.some(s=>s.includes('留着吧')));
    if(check){
      assert.equal(count(await read()),1);assert.equal((await read()).folk.reg,2);
      assert(d.said.some(s=>s.includes('我叫缮')));
      assert.equal((await read()).folk.shan_n,1)
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
