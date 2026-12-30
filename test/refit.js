// A helmet changes both the shared body mesh and the instance's own hair.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start();
  try{
    await r.go('jiang',{tut:99,gate:true,inv:['head0','helm','body0','brig','arm0'],bell:'quay',bells:{quay:1}});
    await r.run(.8);
    await r.ev(()=>{
      G.ui.pack();
      document.querySelector('[data-s=head]').click();
      const p=G.P;
      window.keep={p,rig:p.rig,base:p.mesh.geometry,cloth:p.cape,disposed:0,children:G.scene.children.length};
      p.cape.mesh.traverse(m=>{if(m.isMesh)m.geometry.addEventListener('dispose',()=>keep.disposed++)})
    });
    for(let i=0;i<6;i++){
      const hat=i%2===0;
      const v=await r.ev(hat=>{
        const p=G.P;
        document.querySelector('[data-i='+(hat?'helm':'head0')+']').click();
        const tail=p.cape.l[1];
        return {sameActor:keep.p===p&&keep.rig===p.rig,sameBody:p.mesh.geometry===keep.base,
          linked:p.rig.hm===p.mesh.geometry.hum&&p.mesh.geometry===p.ghost.geometry,
          count:p.cape.l.length,b:tail.b,h:tail.h,released:keep.disposed>0&&!keep.cloth.mesh.parent,
          stable:keep.children===G.scene.children.length,head:G.run.R.eq.head}
      },hat);
      assert.deepEqual(v,{sameActor:true,sameBody:!hat,linked:true,count:2,b:hat?1:2,h:hat?.42:.565,
        released:true,stable:true,head:hat?'helm':'head0'});
      await r.run(.65);
      if(i<2&&process.env.PIC)await r.shot('refit-'+(hat?'helm':'base'));
    }
    await r.ev(()=>{keep.cloth=G.P.cape;document.querySelector('[data-s=body]').click();document.querySelector('[data-i=brig]').click()});
    assert.ok(await r.ev(()=>G.P.cape===keep.cloth&&G.run.R.eq.body==='brig'));
    await r.ev(()=>{G.ui.close();G.run.save()});await r.run(.25);
    const echoes=await r.ev(()=>['sh_jiang','me_jiang'].map(id=>{
      const a=new G.Actor(id),n=a.cape.l.length;a.remove();return n
    }));
    assert.deepEqual(echoes,[2,2]);
    console.log('ok   绛换盔、摘盔各三次，头发随盔变，旧布料释放，铠甲和五影正常');
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
