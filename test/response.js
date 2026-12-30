// Hold attack while drinking, then ask for a dodge or a skill. The newer press must survive to the first legal frame.
// GPU=1 node test/response.js      BASE=1 prints a pre-change comparison
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start({desk:true,w:1280,h:720}),{ev,run,p}=r,K=p.keyboard,fail=[];
  const state=()=>ev('G.P.state');
  async function boot(id){await r.go(id,{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.18);await ev(()=>{G.P.hp=34;G.P.inv=6})}
  async function expectFrame(fps,name,expect){
    const v=await ev(fps=>{
      const R=G.render;G.render=()=>{};const p=G.P,seq=[];let k=0;
      try{for(;k<fps*.6;k++){G.frame(1/fps);seq.push(p.state);if(!['free','heal'].includes(p.state))break}}finally{G.render=R}
      return {fps,action:p.state,empty:seq.filter(x=>x==='free').length,frames:k+1}
    },fps);
    if(v.action!==expect||v.empty>1)fail.push({name,expect,...v})
  }
  try{
    for(const fps of [30,60,120]){
      for(const [key,s] of [['Space','evade'],['l','parry'],['','charge']]){
        await boot('xun');await K.press('r');await run(.45,fps);assert.equal(await state(),'heal');
        await K.down('j');await run(.4,fps);assert.equal(await state(),'heal');
        if(key)await K.press(key);
        await expectFrame(fps,'held attack then '+(key||'nothing'),s);
        await K.up('j');
      }
      for(const [key,s] of [['j','atk'],['Space','evade']]){
        await boot('shi');await K.down('l');await K.press(key);
        await expectFrame(fps,'guard then '+key,s);await K.up('l')
      }
      await boot('xun');await K.down('j');await run(.35,fps);assert.equal(await state(),'charge');
      await K.up('j');await run(.08,fps);assert.equal(await state(),'atk');
      await boot('xun');await K.down('w');await K.down('j');await run(.4,fps);assert.equal(await state(),'charge');
      await K.down('Space');await run(1/fps,fps);
      if(await state()!=='evade')fail.push({fps,name:'cancel while moving',action:await state()});
      await K.up('j');await K.up('w');await K.up('Space')
    }
    console.log('30, 60, 120 Hz. Missed inputs:',JSON.stringify(fail));
    if(!process.env.BASE)assert.deepEqual(fail,[])
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
