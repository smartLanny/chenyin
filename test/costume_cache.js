// The menu worker can be cancelled or served a damaged cache. It must never
// block play. Only valid packets for the requested costume can be consumed.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {b,p,ev}=await start({desk:true});
  try{
    await ev(()=>{
      window.shop=G.bootLooks;
      const ids=Object.keys(G.START_FOR);
      window.jobs=ids.map(id=>[id,G.lookOf(G.START_FOR[id]),1]);
      window.keys=jobs.map(q=>G.charKey(...q));
      const Native=Worker;
      window.Worker=class extends Native{
        constructor(u,...a){
          super(u,...a);
          if(u.endsWith('#cast'))this.addEventListener('message',e=>{
            if(e.data)window.parts.push([e.data.key,!!e.data.cached])
          })
        }
      };
      window.order=()=>{
        shop.clear();window.parts=[];
        shop.prepare([...jobs,...jobs]);shop.prepare(jobs);
        if(!shop.busy)throw Error('worker not started')
      }
    });
    async function make(){
      await ev(()=>order());
      await p.waitForFunction(()=>!shop.busy,null,{timeout:18000});
      const {result,size}=await ev(()=>({result:keys.map(k=>parts.find(v=>v[0]===k)?.[1]),size:shop.size}));
      assert.equal(size,5);
      return result
    }
    assert.deepEqual(await make(),Array(5).fill(false));
    assert.deepEqual(await make(),Array(5).fill(true));
    // Alter one position word and one version. Change the outfit of a third actor.
    await ev(async()=>{
      const db=await new Promise((ok,no)=>{
        const q=indexedDB.open('chenyin.costumes',1);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)
      });
      await new Promise((ok,no)=>{
        const tx=db.transaction('looks','readwrite'),store=tx.objectStore('looks');
        tx.oncomplete=ok;tx.onabort=()=>no(tx.error);
        for(const id of ['xun','shi']){
          const q=store.get(id);
          q.onsuccess=()=>{
            const v=q.result;
            if(id==='xun')v.data.body.p[0]=NaN;else v.version=-1;
            store.put(v,id)
          }
        }
      });
      db.close();
      jobs[2][1]=G.lookOf({head:'paper',body:'plate',arm:'thin'});
      keys[2]=G.charKey(...jobs[2])
    });
    assert.deepEqual(await make(),[false,false,false,true,true]);
    assert.deepEqual(await make(),Array(5).fill(true));
    await ev(()=>{
      if(!shop.take(keys[0]).body.p.every(Number.isFinite))throw Error('bad position');
      const v=G.charGeo(...jobs[2]);
      if(G.FACES[v.geo.hum.face]?.pic!=='zhi')throw Error('missing paper face');
      G.buildSkin('jiang');
      if(G.FACES[v.geo.hum.face]?.pic!=='zhi')throw Error('another look replaced the mask');
      G.ui.start('xun');
      if(shop.busy||shop.size)throw Error('unused costumes on the road')
    });
    console.log('ok cache hit, damaged position, stale version, mask, release')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
