// node test/pages_walk.js   After 穆, start at the western stair. Normal enemies, default gear.
// Walk up and clear the landing using real movement, lock and attack keys. PIC=1 for pictures.
const assert=require('node:assert/strict'),{start}=require('./n');
(async()=>{
  const r=await start({w:844,h:390,desk:true}),{p,b,ev,run}=r,k=p.keyboard;
  const move=async(code,t)=>{if(code)await k.down(code);await run(t);if(code)await k.up(code)};
  try{
    const spot={x:-17.25,y:18,z:-8.45};
    for(const id of ['xun','shi','jiang','du','zhu']){
      await r.go(id,{lv:{str:4,end:1,vit:2},boss:{mu:1},bells:{quay:1,hub:1},bell:'hub',sealed:['hunger'],at:{x:-19,y:12,z:3.6,a:Math.PI,h:108,b:4,r:0}});
      await run(.8);
      const terrain=await ev(q=>{
        const p=G.P,g=G.ground(q.x,q.z,q.y),f=G.gF;
        const a=G.run.foes.find(w=>w.k==='husk'&&w.y===18&&w.x<0);
        const route=G.path(p,q,(a,b,e)=>e.k===0);
        return [f.area,!!f.roof,g,!!G.blocked(q.x,q.z,q.y,p.r),!!route,Math.hypot(a.x-q.x,a.z-q.z)>1.7,!!a.a&&!a.a.dead]
      },spot);
      assert.deepEqual(terrain,['ridge',false,18,false,true,true,true],id+' real landing');
      const step=async(x,z,stop)=>{
        for(let i=0;i<180;i++){
          const s=await ev(([x,z])=>{
            const a=G.run.foes.find(w=>w.k==='husk'&&w.y===18&&w.x<0).a,p=G.P;
            if(p.dead)throw Error('defeated');
            const enemy=a&&!a.dead,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);
            const lx=dx*Math.cos(G.camYaw)-dz*Math.sin(G.camYaw),lz=dx*Math.sin(G.camYaw)+dz*Math.cos(G.camYaw);
            return {enemy,d,lock:!!p.lock,ctx:G.run.ctx?.k,reach:enemy&&Math.hypot(a.x-p.x,a.z-p.z)<(p.M.L[0].proj?3.8:p.M.L[0].re+.62),
              code:Math.abs(lx)>Math.abs(lz)?lx>0?'KeyD':'KeyA':lz>0?'KeyS':'KeyW'}
          },[x,z]);
          if(!s.enemy&&s.d<stop)return;
          if(s.enemy&&s.d<6&&!s.lock&&i%6===0)await k.press('KeyQ');
          if(s.reach){await k.press('KeyJ');await run(.15)}else await move(s.code,.1)
        }
        throw Error(id+' cannot reach '+[x,z]+' from '+await ev(()=>[G.P.x,G.P.y,G.P.z]))
      };
      await step(-19,-8.4,.75);await run(1.25);
      await step(spot.x,spot.z,.42);await run(.35);
      const info=await ev(()=>[G.run.ctx?.k,G.run.R.kills,G.P.state,G.P.y]);
      assert.deepEqual(info,['loot',1,'free',18],id+' pickup prompt');
      if(process.env.PIC)await r.shot('ridge_'+id);
      await k.press('KeyE');await run(1.1);
      const res=await ev(()=>[JSON.parse(localStorage.getItem('chenyin.save.v2')).road[G.P.id].folk.k.p3,G.run.ctx?.k||null,G.run.R.deaths]);
      assert.deepEqual(res,[1,null,0],id+' page collected once');console.log('ok',id,res);
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
