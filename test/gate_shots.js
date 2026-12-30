// Use actual attacks against a piper on the far side of the closed and opened market gate.
// The last shot tests the opposite direction. BASE=1 reports the old behavior.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({desk:true,w:820,h:500,engine:process.env.ENGINE}),{go,ev,run,p}=r,miss=[];
  try{
    for(const [id,button]of [['du','KeyL'],['zhu','KeyJ'],['jiang','KeyL'],['xun','']]){
      await go(id,{tut:99,bells:{quay:1},bell:'quay',gate:false});await run(.4);
      await ev(()=>{
        for(const a of [...G.actors])if(a.mon)a.remove();
        G.run.foes=[];G.run.tick=()=>{};
        window.t=new G.Actor('piper',{x:0,y:2,z:33});
        t.act=true;t.ai={tg:G.P,tick(){},hitBy(){},notice(){},next(){}}
      });
      for(const open of [false,true]){
        if(open){await ev(()=>G.run.openDoor(G.gate));await run(2)}
        for(const fps of [20,30,60,120]){
          const health=await ev(enemy=>{
            const p=G.P;
            G.keyIn.clear();G.clearActions();G.setLock(null);
            p.reset(0,2,37.1,PI);t.reset(0,G.ground(0,32.93,2,1.6,1.6),32.93,0);G.snapCam();
            if(enemy)t.begin(t.M.L[0],'L');
            return enemy?p.hp:t.hp
          },!button);
          if(button)await p.keyboard.press(button);
          await run(button?1:1.4,fps);
          const out=await ev(enemy=>({hp:enemy?G.P.hp:t.hp,cover:G.covered(G.P,t),tag:enemy?t.tag:G.P.tag,cnt:G.P.cnt,rl:G.P.rl}),!button);
          const damage=health-out.hp;
          if(!open&&damage>0||open&&damage<=0||!open&&out.cnt>0)miss.push([id,open,fps,damage]);
          if(fps===60)console.log(id,open?'open':'closed',damage.toFixed(1),out)
        }
      }
    }
    if(process.env.BASE)console.log('unexpected',miss);else assert.deepEqual(miss,[]);
    // The spatial query also runs for a blink. Compare it with a full scan near
    // each active barrier, including endpoints, corner crossings and other floors.
    for(const city of ['que','xuan']){
      if(city==='xuan')await ev(()=>G.toCity('xuan'));
      const [tested,failed]=await ev(()=>{
        const rand=RNG(516),bars=G.obs.filter(o=>o.bar&&o.r>0);
        let tested=0,failed=0;
        for(const b of bars)for(let i=0;i<240;i++){
          const x=b.x+rand()*16-8,z=b.z+rand()*16-8,h=b.y+rand()*10-3;
          const a={x,y:h,z},u=i%8?b.x+rand()*20-10:x,v=i%8?b.z+rand()*20-10:z;
          const dx=u-x,dz=v-z,len=dx*dx+dz*dz||1;
          const hit=bars.some(o=>{
            if(h>=o.y+o.h||h<=o.y-1)return false;
            const k=clamp(((o.x-x)*dx+(o.z-z)*dz)/len);
            return (x+dx*k-o.x)**2+(z+dz*k-o.z)**2<(o.r+.1)**2
          });
          if(G.barred(a,u,v)!==hit)failed++;
          tested++
        }
        return [tested,failed]
      });
      console.log(city,tested,'segments',failed,'disagreements');
      assert.ok(tested>1000);assert.equal(failed,0)
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
