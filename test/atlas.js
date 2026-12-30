// Use the actual map, including a pointer on a scaled sheet, the pause page and a boat round trip.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{p,ev,go,run}=r,errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  const tap=q=>p.locator(q).first().tap({timeout:4000});
  const shot=async n=>{if(process.env.PIC)await r.shot('atlas-'+n)};
  const key=()=>ev(()=>document.querySelector('#mapc').atlas.key);
  const names=()=>ev(()=>document.querySelector('#mapc').atlas.marks.map(v=>v.key));
  const pick=async id=>{
    const pos=await ev(id=>{
      const c=document.querySelector('#mapc'),a=c.atlas,b=c.getBoundingClientRect(),m=a.marks.find(m=>m.key===id);
      return m&&[b.x+b.width*m.a/a.w,b.y+b.height*m.b/a.h]
    },id);
    assert(pos,id);await p.touchscreen.tap(...pos);assert.equal(await key(),id)
  };
  const layout=async(w,h)=>{
    await p.setViewportSize({width:w,height:h});
    const box=await ev(()=>{
      G.ui.fit();G.resize();
      const c=document.querySelector('#mapc'),s=document.querySelector('#scr'),a=c.atlas;
      return [s.scrollWidth-s.clientWidth,s.scrollHeight-s.clientHeight,a.w,a.h,a.marks.filter(m=>m.a<0||m.a>a.w||m.b<0||m.b>a.h).map(m=>m.key)]
    });
    console.log('map',w,h,box);
    assert(box[0]<2&&box[1]<2&&box[2]>185&&box[3]>240);
    assert.deepEqual(box[4],[]);
    await shot(w+'-'+h)
  };
  const travel=async(city,pos)=>{
    await ev(([city,pos])=>G.travel(city,pos),[city,pos]);
    await p.waitForFunction(c=>G.mode==='game'&&G.city===c&&G.P&&!G.lost,city);
    await run(.3)
  };
  try{
    await go('xun',{tut:99,bells:{quay:1},sa:{yi:1},sb:{},boss:{mu:1},drop:{x:0,y:2,z:45,n:314}});
    await run(.6);await p.keyboard.press('m');
    const first=await names();console.log('before',first);
    assert(first.includes('bell/quay')&&first.includes('drop')&&!first.includes('area/gallery')&&!first.some(n=>n.startsWith('boss/')));
    assert.equal(await key(),'drop');
    assert.equal(await ev(()=>G.run.R.drop.city),'que');
    await tap('[data-cycle="1"]');assert.notEqual(await key(),'drop');
    await tap('[data-cycle="-1"]');assert.equal(await key(),'drop');
    await tap('#mapPin');assert(await ev(()=>!G.paused&&G.run.way.key==='drop'));
    await run(3.2);await p.waitForFunction(()=>!document.querySelector('#place.on,#toast.on'));await run(.05,60);
    assert(await ev(()=>!document.getElementById('way').hidden));await shot('pointer');
    // Entering a named district hides the compass only until the caption fades.
    await ev(()=>G.ui.place('沉市'));await run(.1);
    assert(await ev(()=>document.querySelector('#place.on')!==null&&document.getElementById('way').hidden));
    await run(3);await p.waitForFunction(()=>!document.querySelector('#place.on'),null,{timeout:5000});await run(.1);
    assert(await ev(()=>!document.getElementById('way').hidden&&G.run.way?.key==='drop'));
    const a=await ev(()=>{
      const m=G.run,p=m.p,t=m.way,way=document.getElementById('way'),arrow=way.querySelector('svg');
      const turn=ang=>{G.camYaw=ang;G.ui.bearing(m,p);return parseFloat(arrow.style.transform.slice(7))};
      const forward=Math.atan2(p.x-t.x,p.z-t.z),front=turn(forward),right=turn(forward+Math.PI/2),visible=!way.hidden;
      m.fight=1;G.ui.bearing(m,p);const hidden=way.hidden;m.fight=false;
      G.ui.bearing(m,p);
      return {front,right,visible,hidden,back:!way.hidden}
    });
    console.log('bearing',a);assert(Math.abs(a.front)<.01&&Math.abs(a.right-1.57)<.01&&a.visible&&a.hidden&&a.back);
    await p.keyboard.press('m');await tap('#mapPin');
    assert(await ev(()=>!G.run.way&&!G.paused));
    await ev(()=>{const R=G.run.R;R.all=1;R.bells.hub=1;G.ui.pause()});
    await tap('[data-m]');
    const many=await names();console.log('visited',many);
    assert(many.includes('boss/heng')&&!many.includes('boss/mu')&&!many.includes('area/pair'));
    for(const a of [[320,568],[390,844],[430,932],[568,320],[844,390],[720,566],[1440,900],[1024,1366]])await layout(...a);
    await pick('area/gallery');await tap('[data-c]');
    assert(await ev(()=>G.paused&&!!document.querySelector('[data-m]')));
    await tap('[data-m]');await pick('area/gallery');await tap('#mapPin');
    const point=await ev(()=>G.run.way);assert.equal(point.key,'area/gallery');
    assert(await ev(()=>{const t=G.run.way;return G.nearNode(t).f.area==='gallery'}));
    await ev(()=>{const t=G.run.way;G.P.reset(t.x,t.y,t.z,0);G.ui.bearing(G.run,G.P)});
    assert(await ev(()=>!G.run.way));
    await ev(()=>{G.P.reset(-5.2,.4,108.2,Math.PI);G.ui.map()});await tap('#mapPin');
    await travel('xuan',[0,0,57.4,Math.PI]);
    assert(await ev(()=>!G.run.way&&!G.dropHere(G.run.R)&&G.run.R.drop.n===314));
    await ev(()=>G.ui.map());await layout(393,852);await shot('xuan');
    assert(!(await names()).includes('drop'));assert.match(await p.locator('#mapNote').textContent(),/阕城/);
    await tap('[data-c]');await ev(()=>G.P.reset(0,2,45,Math.PI));await run(.05,60);
    assert(await ev(()=>G.run.R.drop?.n===314&&G.run.R.souls===0));
    await travel('que',[-5.2,.4,108.2,Math.PI]);
    await ev(()=>{G.ui.map()});assert((await names()).includes('drop'));await tap('#mapPin');
    await ev(()=>G.P.reset(0,2,45,Math.PI));await run(.1,60);
    assert(await ev(()=>!G.run.R.drop&&!G.run.way&&G.run.R.souls===314));
    assert.deepEqual(errors,[]);
    console.log('ok · map, heading, arrival, sealed rooms and city-scoped recovery')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
