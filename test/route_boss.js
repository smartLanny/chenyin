// Follow the HUD to a second attempt in each city. Only the streets before the court are on the map.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{ev,go,run,p}=r;
  try{
    for(const [id,city,bell,known] of [['mu','que','quay','yi quay market'],['ding','xuan','gd','ferry shoal niche well plank inn gate']]){
      await go('xun',{city,bell,bells:{[bell]:1},boss:city==='que'?{}:{mu:1},sb:{[id]:1},tut:99,gate:true,sa:Object.fromEntries(known.split(' ').map(k=>[k,1]))});
      await run(.55);
      const report=await ev(id=>{
        const M=G.run,u=G.ui,p=M.p,at=[p.x,p.y,p.z],arrow=document.querySelector('#way svg');
        const boss='boss/'+id,issues=[],steps=[],orig=[G.threat,G.inFight,u.busy];
        function pick(key,pin){
          u.map();const c=document.querySelector('#mapc'),a=c.atlas,floor=G.gF;
          a.key=key;G.drawMap(c);
          if(a.key!==key||floor!==G.gF)issues.push('mark/floor '+key);
          if(pin)document.querySelector('#mapPin').click();else u.close();
          return a.aim.route
        }
        const middle=id==='mu'?'market':'plank';
        delete M.R.sa[middle];if(pick(boss))issues.push('unknown');M.R.sa[middle]=1;
        G.threat=G.inFight=u.busy=()=>false;
        try{
          for(const key of id==='mu'?[boss]:['area/gate',boss]){
            const route=pick(key,true),data=M.way;
            if(!route){issues.push('no thread '+key);continue}
            if(key===boss&&(!route.entry||!!route.edge!==(id==='ding')))issues.push('wind '+key);
            const last=route.line.at(-1);
            if(G.ground(last.x,last.z,last.y)===null||!M.R.sa[G.gF.area])issues.push('unknown end');
            for(const [step,hz]of [[.16,30],[.06,90],[.215,30],[.12,60]]){
              p.reset(...at,Math.PI);M.way=structuredClone(data);
              for(const e of document.querySelectorAll('#toast,#place,#hint'))e.classList.remove('on');
              let n=0;
              for(;n<4000;n++){
                G.time+=1/hz;u.bearing(M,p);
                if(!M.way)break;
                if(!M.way.route&&!(key==='boss/ding'&&p.z<-25)){issues.push('lost '+key);break}
                const d=parseFloat(arrow.style.transform.slice(7))-G.camYaw;
                if(!G.walk(p,step*Math.sin(d),-step*Math.cos(d),p.r)){issues.push('blocked '+key);break}
              }
              if(M.way||Math.hypot(p.x-data.x,p.z-data.z)>2.4||Math.abs(p.y-data.y)>2)issues.push('miss '+key);
              steps.push(n)
            }
            if(key!==boss)p.reset(...at,Math.PI)
          }
        }finally{[G.threat,G.inFight,u.busy]=orig}
        return {issues,steps}
      },id);
      assert.deepEqual(report.issues,[]);
      await run(.15,60);assert.equal(await ev(()=>G.run.ctx?.k),'wind');
      await p.keyboard.down('KeyE');await run(.05,60);await p.keyboard.up('KeyE');await run(1.2,60);
      assert.equal(await ev(()=>G.run.fight&&G.run.B.id),id);
      console.log('ok',city,id,report.steps)
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
