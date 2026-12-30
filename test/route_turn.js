// node test/route_turn.js — cross two marked turns while the lantern caption hides the arrow.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {p,b,go,run,ev,fingers}=await start(),tap=s=>p.locator(s).tap({timeout:4000});
  try{
    await go('jiang',require('./saves/2026-12-missing-lingt.json').road.jiang);
    await run(.55);await tap('#bPause');await tap('[data-m]');
    for(let i=0;i<16&&await ev(()=>document.querySelector('#mapc').atlas.key)!=='area/hub';i++)await tap('[data-cycle="1"]');
    const mark=await ev(()=>document.querySelector('#mapc').atlas.aim);
    assert.equal(mark.key,'area/hub');assert.ok(mark.route.line.some(q=>q.x>20),'bypass the closed gate');
    await tap('#mapPin');await run(.25);
    const stick=await fingers(),left={x:84,y:732,id:1},button=await p.locator('#kD').boundingBox();
    const sprint={x:button.x+button.width/2,y:button.y+button.height/2,id:2};
    // Outside Chromium, fingers() treats every two-point update as a fresh tap.
    const multi=(process.env.ENGINE||'chromium')==='chromium';
    const hold=down=>p.locator('#kD').dispatchEvent(down?'pointerdown':'pointerup',{
      pointerType:'touch',pointerId:sprint.id,clientX:sprint.x,clientY:sprint.y,buttons:down?1:0});
    await stick('touchStart',[left]);
    let turn=1;
    for(let i=0;i<28;i++){
      const q=await ev(()=>({x:G.P.x,z:G.P.z,yaw:G.camYaw,hidden:document.querySelector('#way').hidden,
        toast:!!document.querySelector('#toast.on'),sprinting:G.P.sprint}));
      if(q.z<78)break;
      const bend=mark.route.line[turn];
      if(Math.hypot(q.x-bend.x,q.z-bend.z)<1.15){
        assert.ok(q.toast&&q.hidden&&q.sprinting,'sprint under the caption at turn '+turn);
        turn++
      }
      const t=mark.route.line[turn],a=Math.atan2(t.x-q.x,q.z-t.z)+q.yaw;
      const pt={x:left.x+38*Math.sin(a),y:left.y-38*Math.cos(a),id:1};
      await stick('touchMove',i&&multi?[pt,sprint]:[pt]);
      if(!i)await (multi?stick('touchStart',[pt,sprint]):hold(true));
      await ev(()=>{const draw=G.render;G.render=()=>{};try{for(let k=0;k<7;k++)G.frame(1/60)}finally{G.render=draw}})
    }
    if(!multi)await hold(false);
    await stick('touchEnd',[]);await run(.3);
    assert.ok(turn>=3,'follow the drawn route under the caption');
    await p.waitForFunction(()=>!document.querySelector('#toast.on,#place.on'),null,{timeout:6000});await run(.2);
    assert.ok(await ev(()=>!G.run.R.gate&&G.P.z<78&&G.P.z>74),'still on the quay');
    assert.ok(await ev(()=>{
      const w=document.querySelector('#way'),r=G.run.way?.route,t=r?.line[r.step];
      const angle=parseFloat(w.querySelector('svg').style.transform.slice(7))-G.camYaw;
      return !w.hidden&&w.innerText.includes('沿路')&&!G.run.paperLead&&r?.step>=3&&t&&
        Math.cos(angle-Math.atan2(t.x-G.P.x,G.P.z-t.z))>.995
    }),'keep the next turn beyond the caption');
    console.log('ok  closed gate, two turns under the lantern caption, gold thread still active')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
