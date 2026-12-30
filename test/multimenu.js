// GPU=1 node test/multimenu.js   BASE=1 reports missed two-finger menu taps.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{p,ev,run}=r,c=await p.context().newCDPSession(p),bad=[];
 const at=async id=>{const b=await p.locator('#'+id).boundingBox();return [b.x+b.width/2,b.y+b.height/2]};
 const T=(type,...pts)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:pts.map(([x,y,id])=>({id,x,y}))});
 try{
  await r.go('shi',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.8);
  await ev(()=>{
   window.nMenu=0;window.pose0=[G.P.x,G.P.y,G.P.z,G.P.yaw];
   for(const k of ['pack','pause']){const f=G.ui[k];G.ui[k]=(...a)=>{nMenu++;return f(...a)}}
  });
  for(const [width,height,left] of [[390,844,false],[844,390,true]]){
   await p.setViewportSize({width,height});
   await ev(left=>{G.touchControls.left=left;G.ui.fit();G.resize()},left);await run(.1);
   const [x,y]=await at('stick'),move=[x,y-50,1];
   for(const kind of ['stick','last','away','cancel','single'])for(const id of ['bPause','bPack']){
    const b=[...await at(id),2],away=[b[0]-65,b[1]+75,2];
    await ev(()=>{nMenu=0;G.P.reset(...pose0)});
    if(kind==='single')await T('Start',b);
    else{
     await T('Start',[x,y,1]);await T('Move',move);await run(.08);
     assert.ok(await ev(()=>G.inp.mz<-.9));
     await T('Start',move,b)
    }
    await run(.05);
    assert.ok(await ev(()=>!G.paused&&!nMenu));
    if(kind==='last')await T('End',move);
    if(kind==='away')await T('Move',move,away);
    if(kind==='cancel')await T('Cancel');
    else await T('End',kind==='away'?away:b);
    await run(.06);
    const ok=!['away','cancel'].includes(kind);
    const state=await ev(()=>[G.paused,nMenu,G.inp.mx,G.inp.mz,G.inp.run,G.inp.hold]);
    if(state[0]!==ok||state[1]!==+ok||state[2]||state[3]!== (kind==='away'?-1:0)||state[4]||state[5])bad.push([width,kind,id,state]);
    const back=id==='bPause'?'scr [data-c]':'scr [data-x]';
    if(kind==='stick'&&state[0]){
     const btn=[...await at(back),2];
     await T('Start',move,btn);await T('End',btn);await run(.05);
     if(await ev(()=>G.paused))bad.push([width,kind,id,'still paused'])
    }
    if(kind==='stick'||kind==='away')await T('End');
    if(await ev(()=>G.paused))await p.locator('#'+back).first().tap({timeout:3000});
    await run(.1);assert.ok(await ev(()=>!G.paused&&!G.P.sprint&&!G.inp.pd&&!G.inp.mz))
   }
  }
  console.log('Mismatches:',JSON.stringify(bad));
  if(!process.env.BASE)assert.deepEqual(bad,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
