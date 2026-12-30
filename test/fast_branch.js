// node test/fast_branch.js — one light then hold, including the faster wind-up with 磨薄 equipped.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({desk:1,w:844,h:390}),{ev,run}=r,k=r.p.keyboard,bad=[];
 try{
  for(const id of ['du','xun']){
   await ev(id=>{
    const R=G.newRoad(id);Object.assign(R,{intro:2,tut:99,gate:true,bells:{quay:1}});
    R.inv.push('thin');R.eq.arm='thin';return G.ui.start(id)
   },id);
   await run(.8);
   const at=await ev(()=>[G.P.x,G.P.y,G.P.z,G.P.yaw]);
   for(const hz of [30,60,90,100,120,144,165,240])for(const hold of [false,true]){
    await ev(at=>{G.P.reset(...at);G.snapCam()},at);
    const down=async s=>{await k.down('KeyJ');await run(s,hz);await k.up('KeyJ')};
    await down(.067);await run(.49,hz);
    assert.ok(await ev(()=>G.P.ln===1));
    await down(hold?.425:.067);if(!hold)await run(.18,hz);
    const ok=await ev(hold=>{
     const p=G.P,m=G.MOVES[p.id],want=hold?m.K[0]:m.L[1];
     return p.state==='atk'&&p.mv===want&&p.stam===p.stM-m.L[0].st-want.st
    },hold);
    if(!ok)bad.push([id,hz,hold?'hold':'tap',await ev(()=>[G.P.tag,G.P.stam])])
   }
  }
  console.log('Wrong branch',JSON.stringify(bad));assert.deepEqual(bad,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
