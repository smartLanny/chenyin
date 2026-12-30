// Return from the cache, with an old or damaged cache, and offline. GC=1 checks for retained vertex buffers.
const {start}=require('./n'),assert=require('node:assert/strict');
async function cache(damage){
  const db=await new Promise((resolve,reject)=>{
    const q=indexedDB.open('chenyin.baked',1);
    q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);
  });
  try{
    return await new Promise((resolve,reject)=>{
      const t=db.transaction('city',damage?'readwrite':'readonly'),s=t.objectStore('city'),q=s.get('que');
      let byte;
      q.onsuccess=()=>{
        const a=q.result;if(!a)return;byte=a.grid[0];
        // Keep a good checksum for the old format. It must miss on its key alone.
        if(damage==='legacy')a.key=a.key.replace(/^que-\d+-(\d+-\d+).*$/,'que-1-$1');
        if(damage==='damaged')a.grid[0]^=1;
        if(damage)s.put(a,'que');
      };
      t.oncomplete=()=>resolve(byte);t.onabort=()=>reject(t.error);
    });
  }finally{db.close()}
}
function sample(){
  const city=G.scene.children.filter(m=>!m.matrixAutoUpdate&&(m.material===G.wMat||m.material===G.cMat));
  let hash=0,bytes=0;
  function add(a){
    const buf=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);bytes+=buf.length;
    for(let i=0;i<buf.length;i++)hash=Math.imul(hash^buf[i],16777619);
  }
  add(G.VX.d);
  for(const m of city){
    const g=m.geometry;for(const k of ['position','aC','aN','aL'])add(g.attributes[k].array);add(g.index.array);
  }
  return {hash,bytes,chunks:city.length,obs:G.obs.length,nav:G.nav.length,houses:G.houses};
}
async function travel([id,memory]){
  let old=0,disposed=0,worked=false,hit=false;
  if(memory)window.buffers=[];
  for(const m of G.scene.children)if(!m.matrixAutoUpdate&&(m.material===G.wMat||m.material===G.cMat)){
    old++;m.geometry.addEventListener('dispose',()=>disposed++);
    if(memory)window.buffers.push(new WeakRef(m.geometry.attributes.position.array.buffer));
  }
  const make=G.prepareCity;
  G.prepareCity=async progress=>worked=await make(q=>{hit=true;progress(q)});
  const t=performance.now();
  try{await G.toCity(id)}finally{G.prepareCity=make}
  const ms=Math.round(performance.now()-t);
  if(memory){G.setMode('title');G.frame(.016);G.frame(.016)}
  return {ms,old,disposed,worked,rebuilt:hit};
}
(async()=>{
  const r=await start(),ev=r.ev;
  try{
    const cdp=process.env.GC&&await r.c.newCDPSession(r.p);
    const swap=async id=>{
      const log=await ev(travel,[id,!!cdp]);
      assert.ok(log.old>0);assert.equal(log.old,log.disposed);
      if(cdp){
        await cdp.send('HeapProfiler.collectGarbage');
        assert.equal(await ev(()=>window.buffers.filter(ref=>ref.deref()).length),0,'old city still in memory');
      }
      return log;
    };
    const original=await ev(sample),byte=await ev(cache,false);
    assert.notEqual(byte,undefined,'no baked city');
    let second;
    for(const mode of ['hit','legacy','damaged','offline','again']){
      const out=await swap('xuan');
      const now=await ev(sample);
      if(second)assert.deepEqual(now,second);else second=now;
      const rebuild=mode==='damaged'||mode==='legacy';
      if(rebuild)assert.equal(await ev(cache,mode),byte);
      if(mode==='offline')await r.c.setOffline(true);
      const back=await swap('que');
      if(mode==='offline')await r.c.setOffline(false);
      console.log(mode,'xuan',out.ms,'que',back.ms,'ms',back);
      assert.deepEqual(await ev(sample),original);
      assert.equal(back.worked,mode!=='offline');assert.equal(back.rebuilt,rebuild);
      assert.equal(await ev(cache,false),byte,'damaged city was not replaced');
    }
    console.log('static geometry and grid, bytes',original.bytes,second.bytes);
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
