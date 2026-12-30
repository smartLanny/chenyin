// Follow the actual HUD arrow with the same floor, radius and collision checks used by the runner.
// Exercise the route independently of combat AI, temporary captions and the camera's auto-turn.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{ev,go,run}=r;
  try{
    const road={tut:99,gate:true,bell:'quay',boss:{mu:1,heng:1,robe:1,hounds:1,feng:1},all:1,bells:{quay:1,hub:1},doors:{lang:1}};
    await go('xun',road);await run(1.8);
    const report=await ev(()=>{
      const M=G.run,p=M.p,u=G.ui,problems=[],count={},samples=[],arrow=document.querySelector('#way svg');
      G.threat=G.inFight=u.busy=()=>false;M.fight=false;
      for(const [place,at]of [['quay',[-4,1,92.7]],['hub',[0,12,5.7]]]){
        p.reset(...at,Math.PI);G.snapCam();u.map();
        const c=document.querySelector('#mapc'),A=c.atlas,list=[],floor=G.gF;
        for(const m of A.marks){
          A.key=m.key;G.drawMap(c);
          if(A.aim.route)list.push(A.aim)
        }
        if(G.gF!==floor)problems.push('drawing the map changed the current floor');
        u.close();count[place]=list.map(a=>a.key);
        for(const [step,fps]of [[.06,90],[.12,60],[.16,30],[.215,30]])for(const data of list){
          const a=structuredClone(data);p.reset(...at,Math.PI);M.way=a;
          for(const e of document.querySelectorAll('#toast,#place,#hint'))e.classList.remove('on');
          let n=0,issue='';
          for(;n<5400;n++){
            G.time+=1/fps;u.bearing(M,p);
            if(!M.way)break;
            if(!a.route){issue='lost';break}
            if(document.querySelector('#way').hidden){issue='hidden';break}
            if(a.key.startsWith('boss/')&&Math.hypot(p.x-a.x,p.y-a.y,p.z-a.z)<2.4)break;
            const d=parseFloat(arrow.style.transform.slice(7))-G.camYaw;
            if(!G.walk(p,step*Math.sin(d),-step*Math.cos(d),p.r)){issue='blocked';break}
          }
          if(n>=5400||Math.hypot(p.x-a.x,p.z-a.z)>=2.4||Math.abs(p.y-a.y)>=2)issue||='missed';
          if(issue)problems.push([step,place,a.key,issue,n,p.x,p.y,p.z]);
          samples.push(n)
        }
        M.way=null
      }
      return {count,problems,trials:samples.length,steps:samples.reduce((a,b)=>a+b,0)}
    });
    assert.deepEqual(report.problems,[]);
    for(const k of ['area/quay','area/market','area/hub','area/dyers','area/choir','bell/hub'])assert(report.count.quay.includes(k),k);
    assert(report.count.hub.includes('bell/quay')&&report.trials>=100);
    console.log(report.trials,'journeys,',report.steps,'steps, all arrived');
    // A closed bar and an unvisited street must both stop the thread. Ordinary bearings remain available.
    await go('xun',road);await run(.4);
    const probe=await ev(()=>{
      const M=G.run,p=M.p,ui=G.ui;
      function search(){
        ui.map();const c=document.querySelector('#mapc');c.atlas.key='area/hub';G.drawMap(c);
        const aim=c.atlas.aim,found=!!aim.route;ui.close();return [aim.key,found]
      }
      const before=search();
      const remove=G.tempOb(p.x,p.y-1,p.z,7,5);
      const obstructed=search();remove();
      M.R.all=0;M.R.sa={hub:1,yi:1};M.seen.clear();
      const hidden=search();
      M.R.all=1;
      ui.map();const c=document.querySelector('#mapc');c.atlas.key='area/hub';G.drawMap(c);document.querySelector('#mapPin').click();
      const clicked=!!M.way?.route;
      p.reset(-35,1,24,0);G.time+=2;
      for(const e of document.querySelectorAll('#toast,#place,#hint'))e.classList.remove('on');
      ui.bearing(M,p);
      return {before,obstructed,hidden,clicked,direct:!!M.way&&!M.way.route}
    });
    assert.deepEqual(probe,{before:['area/hub',true],obstructed:['area/hub',false],hidden:['area/hub',false],clicked:true,direct:true});
    console.log('ok   blocking, discovery, pin and direct fallback')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
