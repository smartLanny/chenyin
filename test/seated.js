// Walk up to the bell founder from both sides of the bed. The scripted cutaway must still point at the child.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{p,ev,go,run}=r;
 try{
  await go('xun',{tut:99,gate:true,bell:'quay',bells:{quay:1},folk:{k:{}}});
  await ev(()=>{const M=G.run;for(const f of M.foes)if(f.a)f.a.remove();M.foes=[]});
  for(const [w,h] of [[390,844],[844,390],[320,740],[1280,720]]){
    await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize()});
    const data=[];
    for(const t of [0,-.65,.65,-1.4,1.4,-2.1,2.1,Math.PI]){
      const ok=await ev(t=>{
        G.sayEnd();G.run.R.folk={k:{}};
        const [x,y,z,a]=G.folks.find(f=>f.id==='zh').at();
        const X=x+Math.sin(a+t)*1.85,Z=z+Math.cos(a+t)*1.85,g=G.ground(X,Z,y,1,1);
        if(g==null||G.blocked(X,Z,g,.35))return false;
        G.P.reset(X,g,Z,a+t+Math.PI);G.snapCam();return true
      },t);
      if(!ok)continue;await run(1.5,60);
      if(!await ev(()=>{if(G.run.ctx?.k!=='folk')return false;G.run.ctx.f();return G.talking&&G.folkAt('zh').say!=null}))continue;
      await run(1.45,60);
      const v=await ev(()=>{
        const a=G.folkAt('zh'),b=a.rig,L=b.hm.L,v=b.bind[2],eye=b.world(2,0,L.eye[1]-v[1],L.eye[2]-v[2],V3()),center=b.world(2,0,.14,0,V3());
        const point=q=>{q.project(G.cam);return [+(q.x*.5+.5).toFixed(3),+(.5-q.y*.5).toFixed(3)]};
        const height=+(center.y-a.ly).toFixed(2);
        return {face:point(eye),head:point(center),height,s:a.s}
      });
      data.push([t,...v.face,...v.head,v.height,v.s]);
      if(process.env.PIC&&data.length===1)await r.shot((process.env.BASE?'seated-old-':'seated-')+w);
      if(data.length===1){
       await ev(()=>document.querySelector('#talk').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));
       await run(.9);
       assert.ok(await ev(()=>G.cam.position.distanceTo(V3(9.76,3.34,37))<.01),'scripted cutaway');
       if(process.env.PIC&&w===390)await r.shot('seated-child')
      }
    }
    console.log(w,JSON.stringify(data));
    assert.ok(data.length>=2);
    if(!process.env.BASE)for(const [,x,y] of data)assert.ok(x>.27&&x<.73&&y>.15&&y<.62,'face '+[w,x,y]);
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
