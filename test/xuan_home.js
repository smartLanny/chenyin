// node test/xuan_home.js   Take the boat, walk to 归渡, then choose 回义庄 without spending the ultimate.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {p,b,ev,run,go}=await start({desk:true,w:844,h:390});
  const click=s=>p.locator('#scr ['+s+']').click();
  const arrive=async city=>{
    await ev(()=>new Promise(done=>setTimeout(done,0)));
    await p.waitForFunction(c=>G.city===c&&G.P&&G.mode==='game'&&!G.lost,city);await run(.65)
  };
  const walk=async(x,z)=>{
    const held=new Set();
    for(let i=0;i<80;i++){
      const keys=await ev(([x,z])=>{
        const p=G.P,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<.45)return [];
        const c=Math.cos(G.camYaw),s=Math.sin(G.camYaw),h=(dx*c-dz*s)/d,v=(dx*s+dz*c)/d;
        const out=[];if(Math.abs(h)>.38)out.push(h>0?'KeyD':'KeyA');if(Math.abs(v)>.38)out.push(v>0?'KeyS':'KeyW');return out
      },[x,z]);
      for(const k of held)if(!keys.includes(k)){await p.keyboard.up(k);held.delete(k)}
      if(!keys.length){await run(.25);return}
      for(const k of keys)if(!held.has(k)){await p.keyboard.down(k);held.add(k)}
      await run(.1)
    }
    throw Error('cannot reach '+[x,z])
  };
  const back=()=>ev(()=>{
    const p=G.P,r=JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun;
    return [G.city,r.city,r.bell,Math.round(p.x*10),Math.round(p.z*10),p.hp===p.hpM,p.heals===p.healM,p.res,r.at?.r,r.souls,r.doors.lift3]
  });
  try{
    await go('xun',{city:'que',at:{x:-6.7,y:.4,z:108.8,a:Math.PI,h:79,b:2,r:83},bell:'quay',xseen:1,tut:99,
      bells:{gd:1,quay:1},gate:true,boss:{mu:1,xie:1},xie:2,doors:{lift1:1,lift3:1},souls:321});
    await run(2);assert.equal(await ev(()=>G.run.ctx?.k),'boat');
    await p.keyboard.press('KeyE');await run(1.8);await arrive('xuan');
    assert.deepEqual(await ev(()=>[G.P.hp,G.P.heals,G.P.res]),[79,2,83]);
    await walk(0,46.4);await walk(-4.6,44.2);assert.equal(await ev(()=>G.run.ctx?.k),'bell');
    await p.keyboard.press('KeyE');await run(1.5);assert.equal(await ev(()=>G.P.res),83);
    await click('data-home');await arrive('que');
    const expected=['que','que','quay',-29,933,true,true,83,83,321,1];
    assert.deepEqual(await back(),expected);
    await p.reload();await p.waitForFunction('G.ready===true');await ev(()=>{G.manual=true});
    await click('data-a=go');await arrive('que');assert.deepEqual(await back(),expected);
    console.log('ok  boat, bell, return home and reload keep 83% charge and the third lift stop')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
