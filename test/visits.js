// The journal can point back to a conversation. It must never reveal a new address or open an unseen story.
const {S,talk}=require('./fk1'),assert=require('node:assert/strict');
(async()=>{
  const r=await S.start(),{ev,p,run,go}=r;
  const tap=q=>p.locator('#scr '+q).first().tap({timeout:7000});
  const pic=async n=>{if(process.env.PIC)await r.shot('visits-'+n)};
  const book=async()=>{await ev(()=>G.ui.pause());await tap('[data-journal]');await tap('[data-kind="2"]')};
  const lines=()=>ev(()=>G.journal.people(G.run.R));
  try{
    await go('xun',{tut:99,gate:true,bells:{quay:1},souls:40,sa:{yi:1,quay:1,market:1}});
    await run(1);assert.deepEqual(await lines(),[]);
    await book();assert.equal(await p.locator('[data-visit]').count(),0);
    await tap('[data-b]');await tap('[data-c]');
    for(const [id,answers]of [['guide',['问问路','走了']],['sh',['没见过']],['zh',[]]]){
      const t=await talk(r,id,answers);assert(!t.no&&!t.on,id+' must finish');
      const at=await ev(id=>G.run.R.visits?.[id],id);
      console.log(id,at);assert.equal(at?.length,3);
      assert(await ev(id=>G.journal.valid(G.run.R)&&!!G.journal.spot(G.run,id),id));
    }
    const visible=await lines();
    assert.deepEqual(visible.map(x=>x.id),['guide','sh','zh']);
    assert(!JSON.stringify(visible).match(/阿满|长命锁|名册|划掉|寿材|五个结/));
    await ev(()=>{
      const M=G.run;M.R.boss.mu=1;
      G.P.reset(-4,1,92,Math.PI);G.snapCam();M.save()
    });await run(1.2);
    await book();await tap('[data-who="1"]');await pic('sh');
    assert.match(await p.locator('.mementos').innerText(),/梆子/);
    const pos=await ev(()=>G.run.R.visits.sh);
    assert.notDeepEqual(pos,await ev(()=>G.folks.find(o=>o.id==='sh').at().slice(0,3)));
    await tap('[data-visit="sh"]');
    const map=()=>ev(()=>{const a=document.querySelector('#mapc').atlas.aim;return [a.key,a.x,a.y,a.z]});
    assert.deepEqual(await map(),['met/sh',...pos]);await pic('map');
    await tap('[data-c]');assert.equal(await p.locator('[data-visit="sh"]').count(),1);
    await tap('[data-visit="sh"]');await tap('#mapPin');assert(await ev(()=>!G.paused&&G.run.way.key==='met/sh'));
    await ev(()=>G.ui.map());assert.deepEqual(await map(),['met/sh',...pos]);
    await tap('[data-c]');
    await ev(a=>{G.P.reset(...a,Math.PI);G.snapCam()},pos);await run(.2);
    assert(await ev(()=>!G.run.way));
    const info=await ev(()=>{
      const R=G.run.R,J=G.journal;
      const entry=(f,id='zh')=>J.people({...R,folk:f}).find(q=>q.id===id);
      const base={zh:2,shan:1,ji:1,lao:1,k:{}};
      const invalid=[[],{unknown:[2,1,0]},{sh:[0,3]},{sh:[NaN,0,1]},{sh:[1e8,0,1]},{guide:['text',0,1]}];
      return [
        invalid.map(visits=>J.valid({...R,visits})),entry({zh:1,k:{lock:1}}),
        entry(base),entry({...base,box:1,struck:1}),entry({...base,zh:5}),
        entry({...base,g1:1,k:{p2:1}},'shan'),entry({...base,lao:2},'lao'),
        J.spot({R:{folk:base}},'zh')||null
      ]
    });
    assert(info[0].every(v=>!v));assert.match(info[1].lines.join(''),/长命锁/);
    assert.match(info[2].lines.join(''),/划掉/);assert.match(info[3].lines.join(''),/妥了/);
    assert.match(info[4].lines.join(''),/送了/);assert.match(info[5].lines.join(''),/还了 1 页，手里有 1 页/);
    assert.match(info[6].lines.join(''),/解了/);assert.equal(info[7],null);
    const before=await ev(()=>{G.run.save();return G.run.R.visits});
    await p.reload();await p.waitForFunction(()=>G.ready,null,{timeout:60000});
    await ev(async()=>{G.manual=true;await G.ui.start('xun')});await run(.5);
    assert.deepEqual(await ev(()=>G.run.R.visits),before);
    await ev(()=>{
      const R=G.run.R;
      Object.assign(R.folk,{zh:2,box:1,ji:1,ji_1:1,shan:1,lao:2});
      G.ui.journal(()=>{G.ui.close();G.ui.pause()},'zh')
    });
    for(const [width,height]of [[390,844],[320,568],[844,390],[568,320],[1280,720]]){
      await p.setViewportSize({width,height});await ev(()=>{G.ui.fit();G.resize()});await run(.1);
      const out=await ev(()=>{
        const s=document.getElementById('scr'),b=document.getElementById('jText');
        return [s.scrollWidth-s.clientWidth,s.scrollHeight-s.clientHeight,b.clientHeight,b.scrollWidth-b.clientWidth,
          [...s.querySelectorAll('.jTabs button')].filter(e=>e.scrollWidth>e.clientWidth+1).length]
      });
      console.log(width,out);assert(out[0]<2&&out[1]<2&&out[2]>=100&&out[3]<2&&!out[4]);
      await pic(width)
    }
    await tap('[data-leaf="1"]');assert.match(await p.locator('#jName').innerText(),/名册/);
    await tap('[data-leaf="-1"]');await tap('[data-b]');await tap('[data-c]');
    await ev(async()=>{
      const R=G.run.R;G.ui.title();R.city='xuan';R.at=null;R.bell='gd';await G.ui.start('xun')
    });
    await run(.6);assert(await ev(()=>G.city==='xuan'&&!G.journal.spot(G.run,'guide')));
    await book();assert.equal(await p.locator('[data-visit]').count(),0);
    assert.match(await p.locator('#jText').innerText(),/回到阕城/);
    console.log('ok · spoken contacts, remembered location, pin and return, no hint leaks, reload, city boundary')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
