// node test/road_pages.js   Real dialogue input and page reloads. Fixtures at 缮's desk and 阿满's grave.
// The three pages may be handed in in any order. Old saves may have the story flags but lack the permanent gifts.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
  const r=await start({desk:true,w:844,h:390}),{p,b,ev,run}=r;
  const read=()=>ev(()=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road.jiang);
  const key=async code=>{await p.keyboard.press(code);await run(.42)};
  async function startAt(grave,folk,items=[]){
    const [x,y,z]=grave?[-10,1,94.7]:[39.68,21,-28.16];
    await r.go('jiang',{at:{x,y,z,a:3,h:100,b:3,r:0},boss:{mu:1},bells:{quay:1,hub:1},bell:'hub',
      folk:{shan:1,zh:2,k:{},...folk},got:{paper:1},inv:['arm0','head0','body0','paper',...items]});
    await run(.8)
  }
  async function reload(){
    await p.reload();await p.waitForFunction('G.ready===true');await ev(()=>{G.manual=true});
    await p.locator('#scr [data-a=go]').click();await run(.8)
  }
  async function talk(choices,cut){
    assert.equal(await ev(()=>G.run.ctx?.k),'folk');await key('KeyE');
    const said=[];
    for(let j=0;j<45;j++){
      const q=await ev(()=>G.talking&&[document.querySelector('#talk p').textContent,
        [...document.querySelectorAll('#talk.as .kc button')].map(x=>x.textContent)]);
      if(!q)break;
      const [text,buttons]=q;
      if(said.at(-1)!==text)said.push(text);
      if(cut&&cut.test(text)){await run(4.5);assert.equal(choices.length,0);return said.join(' ')}
      if(!buttons.length){await key('Enter');continue}
      const want=choices.shift(),i=buttons.findIndex(x=>x.includes(want));
      assert.ok(i>=0,'missing '+want+' in '+buttons+' after '+text);
      await key('Digit'+(i+1))
    }
    assert.ok(!cut,'never reached '+cut);assert.equal(choices.length,0);assert.ok(said.length);return said.join(' ')
  }
  const all={g1:1,g2:1,g3:1};
  const count=async id=>(await read()).inv.filter(k=>k===id).length;
  try{
    {
      await startAt(false,{g1:1});
      assert.match(await talk(['划掉一个名字']),/沉渠/);
      await startAt(false,{k:{p1:1,p2:1,p3:1}});
      const hint=await talk(['划掉一个名字','再等等']);assert.match(hint,/在你手里/);assert.doesNotMatch(hint,/沉渠/);
      let f=(await read()).folk;assert.ok(!f.g2&&f.k.p2&&!f.struck);
      const taken=await talk(['划掉一个名字','其二','走了']);assert.match(taken,/满。四岁/);assert.match(taken,/住沉市/);
      f=(await read()).folk;assert.ok(f.g2&&!f.k.p2&&!f.struck&&f.k.p1&&f.k.p3);
      assert.equal(await count('zhen'),0);await talk(['划掉一个名字','再等等']);assert.ok(!(await read()).folk.struck);
      await talk(['划掉一个名字','问过了']);assert.ok((await read()).folk.struck);
      console.log('ok 缺其二时仍指沉渠，已拿时可拒绝或交付，读完再确认划名')
    }
    {
      for(const n of [1,2,3]){
        const f={...all,k:{['p'+n]:1}};delete f['g'+n];await startAt(false,f);
        const cut=[null,/饿死的人/,/满。四岁/,/你看了/][n];
        await talk(['其'+'一二三'[n-1]],cut);
        assert.ok((await read()).folk['g'+n]);assert.equal(await count('zhen'),1);
        await reload();await talk(['走了']);
        const s=await read(),keys=s.folk.k;
        assert.equal(await count('zhen'),1,'镇纸，末页 '+n);
        assert.ok(!keys.p1&&!keys.p2&&!keys.p3);assert.equal(s.fresh.filter(i=>i==='zhen').length,1);
        console.log('ok 最后交其'+n+'，说到一半刷新，镇纸只给一次')
      }
    }
    {
      await startAt(true,{...all,zh:4,box:1,struck:1});
      await talk([],/他不烫了/);assert.equal((await read()).folk.zh,4);assert.equal(await count('lingt'),0);
      await reload();assert.match(await talk([]),/给他打个铃铛/);
      assert.equal((await read()).folk.zh,5);await talk([]);assert.equal(await count('lingt'),1);
      console.log('ok 送葬后停在第一句刷新，继续能领到铃铛铜')
    }
    {
      await startAt(false,{g1:1,g3:1,k:{p2:1},zh:4});
      assert.equal(await count('zhen'),0);assert.equal(await count('lingt'),0);
      for(const inv of [[],['zhen'],['lingt'],['zhen','lingt']]){
        await startAt(true,{...all,zh:5,box:1,struck:1},inv);
        for(let i=0;i<2;i++){
          if(i)await reload();
          const r=await read();
          for(const id of ['zhen','lingt']){
            assert.equal(r.inv.filter(k=>k===id).length,1);
            assert.equal((r.fresh||[]).filter(k=>k===id).length,inv.includes(id)?0:1)
          }
          assert.equal(r.folk.zh,5);assert.ok(r.folk.g1&&r.folk.g2&&r.folk.g3)
        }
      }
      await startAt(false,{g1:1,g3:1,k:{p2:1}},['zhen']);
      assert.match(await talk(['其二','走了']),/都齐了/);assert.equal(await count('zhen'),1);assert.ok((await read()).folk.g2);
      await startAt(true,{...all,zh:4,box:1,struck:1},['lingt']);await talk([]);
      assert.equal((await read()).folk.zh,5);assert.equal(await count('lingt'),1);
      console.log('ok 老档只补缺件，已领、任务未完或上轮持有的都不重复发')
    }
  }catch(e){console.error('dialogue',await ev(()=>document.querySelector('#talk').innerText));throw e}
  finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
