// BASE=tmp/weave/before.js BENCH=15 node test/weave.js   IDS=xun,jiang,sh_xun,me_jiang SETS=bare,helm,plate,heavy
// Timings are median microseconds per group of Hang layers on one actor, following five warmup rounds.
// BASE is a local copy of cast_xun.js made before the change. Both versions see the same posed rig.
const {start}=require('./n'),fs=require('fs'),assert=require('node:assert/strict');
const ids=(process.env.IDS||'xun,jiang,shi,du,zhu').split(','),sets=(process.env.SETS||'bare,helm,plate,heavy').split(',');
const runs=+(process.env.BENCH||0),batch=+(process.env.BATCH||110);
(async()=>{
  const r=await start({w:300,h:350});
  try{
    const paths=(process.env.BASE||'').split(',').filter(Boolean);
    const classes=paths.map(path=>{
      const file=fs.readFileSync(path,'utf8');
      const cls=file.slice(file.indexOf('class Hang extends'),file.indexOf('G.Hang=Hang;'));
      assert(cls.startsWith('class Hang extends G.Cape'));
      return cls.replace('extends G.Cape','extends Object.getPrototypeOf(G.Hang)')
    });
    await r.p.addScriptTag({content:'window.testsHang=['+classes.join(',')+']'});
    for(const id of ids){
      await r.ev(()=>{Math.random=RNG(274)});
      const shade=id.includes('_');
      await r.go(shade?'xun':id,{tut:99,gate:true,bells:{quay:1},inv:['head0','helm','body0','plate','arm0']});
      for(const set of (shade?['bare']:sets)){
        const row=await r.ev(({id,set,runs,batch,shade})=>{
          const M=G.run,R=G.render;
          G.render=()=>{};G.readInput=()=>{};
          for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
          const helm=set==='helm'||set==='heavy',plate=set==='plate'||set==='heavy';
          M.R.eq.head=helm?'helm':'head0';M.R.eq.body=plate?'plate':'body0';M.refit();
          const p=shade?new G.Actor(id,{x:-35.5,y:1,z:57,yaw:Math.PI,seed:3}):G.P;
          if(shade){p.ai={tick(){},next(){},reset(){},notice(){},q:[]};G.P.reset(-35.5,1,45,0)}
          p.reset(-35.5,1,57,Math.PI);p.act=true;p.hide=p.still=false;p.mx=p.mz=0;p.rig.ph=p.rig.breath=0;G.snapCam();
          const list=p.cape?.l||(p.cape?[p.cape]:[]),pal=p.pal;
          const opt=typeof p.def.cape==='function'?p.def.cape(pal):p.def.cape;
          const spec=(Array.isArray(opt)?opt:[opt]).filter(o=>o&&!(o.b===2&&pal.hd===2));
          if(!shade&&(helm!==(pal.hd===2)||plate!==(M.R.eq.body==='plate')))throw Error('outfit');
          // Only private typed arrays, excluding shared geometry buffers and detached JS index arrays.
          const current=[],old=testsHang.map(()=>[]),bytes=c=>Object.values(c).reduce((n,q)=>n+(ArrayBuffer.isView(q)&&q.buffer!==c.g2.index.array.buffer?q.byteLength:0),0);
          let count=0,words=0,clothTris=0,draws=0;
          const check=(a,b,name)=>{
            if(a.length!==b.length||a.constructor!==b.constructor)throw Error(name+' layout');
            const x=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),y=new Uint8Array(b.buffer,b.byteOffset,b.byteLength);
            for(let i=0;i<x.length;i++)if(x[i]!==y[i])throw Error(name+' byte '+i+' at '+count);
            words+=a.length
          };
          p.cape?.mesh.traverse(m=>{if(m.isMesh){draws++;clothTris+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3}});
          const random=Math.random;Math.random=RNG(162);
          for(const [i,c] of list.entries()){
            if(!(c instanceof G.Hang))continue;
            current.push(c);c.t=p.rig.ct;c.init=false;
            for(const [k,Ref] of testsHang.entries()){
              const b=new Ref(p.rig,{c:pal.cape,c2:pal.cape2,...spec[i]});
              if(c.lay){b.z0=c.z0;b.lay=c.lay}
              old[k].push(b);check(c.g2.index.array,b.g2.index.array,'indices');
              for(const attr of ['aT','aC','aL'])check(c.g2.attributes[attr].array,b.g2.attributes[attr].array,attr)
            }
          }
          Math.random=random;
          if((id.endsWith('xun')||id.endsWith('jiang'))&&!current.length)throw Error('missing hangs');
          if(current.length){
            const step=p.cape.step;
            p.cape.step=function(dt){
              for(const q of old)for(let j=0;j<current.length;j++)q[j].init=current[j].init;
              step.call(this,dt);
              for(const [j,c] of current.entries()){
                count++;
                if(!c.P2.version||c.P2.version!==c.A2.version||!c.P2.array.every(Number.isFinite)||!c.A2.array.every(Number.isFinite))throw Error('upload');
                for(const [k,q] of old.entries()){
                  const b=q[j];b.step(dt);
                  check(c.p,b.p,'p '+k);check(c.o,b.o,'o');check(c.na.array,b.na.array,'control normals');
                  check(c.P2.array,b.P2.array,'position '+k);check(c.A2.array,b.A2.array,'aN '+k);
                  if(c.t!==b.t||c.vx!==b.vx||c.vz!==b.vz)throw Error('cloth state')
                }
              }
            }
          }
          const advance=n=>{for(let j=0;j<n;j++)G.frame(1/[60,90,120,30][(j>>3)%4])};
          advance(15);p.mz=-1;advance(27);p.mz=0;advance(8);p.begin(p.M.L[0],'L');advance(65);
          p.reset(-35.5,1,57,Math.PI);p.mz=-1;if(shade)p.begin(p.M.L[1],'L');else p.dodge();advance(68);p.mz=0;advance(18);
          if(current.length)delete p.cape.step;
          p.cape?.mesh.traverse(m=>{
            if(m.isMesh)for(const a of ['position','aN'])if(!m.geometry.attributes[a].array.every(Number.isFinite))throw Error('invalid cloth '+a)
          });
          const versions=[...old,current],times=versions.map(()=>[]),profile=versions.map(v=>v.reduce((n,c)=>n+bytes(c),0));
          if(current.length){
            if(!count)throw Error('no cloth steps');
            const time=v=>{const t=performance.now();for(let i=0;i<batch;i++)for(const c of v)c.step(1/60);return (performance.now()-t)*1000/batch};
            if(runs)for(let i=-5;i<runs;i++)for(let j=0;j<versions.length;j++){
              const k=(j+i+10*versions.length)%versions.length,us=time(versions[k]);if(i>=0)times[k].push(us)
            }
            for(const v of old)for(const c of v){c.g2.dispose()}
          }
          if(shade)p.remove();G.render=R;
          return {parts:list.length,points:current.map(q=>q.N),tris:[(p.mesh.geometry.index?.count||p.mesh.geometry.attributes.position.count)/3,clothTris],draws,count,words,bytes:profile,
            us:times.map(t=>t.length?+t.sort((a,b)=>a-b)[t.length>>1].toFixed(2):0)}
        },{id,set,runs,batch,shade});
        console.log(id,set,JSON.stringify(row))
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
