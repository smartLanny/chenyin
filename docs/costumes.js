// Tailor the people in the first menu and the shadows at the bottom of the canal.
// Only these human models can travel as vertex buffers. The page still handles
// material creation, poses, actors and their order, including on a cache miss.
'use strict';
if(typeof importScripts==='function'){
  // One replaceable outfit per model. No actor, combat state or save data.
  // The city has its own cache. Failure to read or write either is harmless.
  const cache=()=>new Promise(resolve=>{
    let db,done=false;
    const end=items=>{if(done)return;done=true;clearTimeout(timer);resolve({db,items})};
    const timer=setTimeout(()=>end(),1250);
    try{
      const req=indexedDB.open('chenyin.costumes',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('looks');
      req.onerror=req.onblocked=()=>end();
      req.onsuccess=()=>{
        if(done){req.result.close();return}
        db=req.result;db.onversionchange=()=>db.close();
        try{
          const all=db.transaction('looks').objectStore('looks').getAll();
          all.onsuccess=()=>end(all.result);all.onerror=()=>end()
        }catch{end()}
      }
    }catch{end()}
  });
  function store(db,id,data){
    return new Promise(resolve=>{
      try{
        const tx=db.transaction('looks','readwrite');
        tx.onabort=tx.oncomplete=()=>resolve();
        tx.objectStore('looks').put(data,id)
      }catch{resolve()}
    })
  }
  const mix=(s,v=2166136261)=>{
    for(let i=0;i<s.length;i++)v=Math.imul(v^s.charCodeAt(i),16777619);
    return v
  };
  const buffers=({body:b,bones})=>[bones.buffer,b.p.buffer,b.nr.buffer,b.l.buffer,b.c.buffer,b.ix.buffer];
  function check({key,body,bones,wi,straw,bk,face,mask}){
    let h=mix(JSON.stringify([key,body.n,wi,straw,bk,face,mask]));
    for(const a of buffers({body,bones})){
      const v=new Uint32Array(a,0,a.byteLength>>2);
      for(let i=0;i<v.length;i++)h=Math.imul(h^v[i],16777619);
      if(a.byteLength%4)for(const b of new Uint8Array(a,v.byteLength))h=Math.imul(h^b,16777619)
    }
    return h
  }
  function build(job){
    const {s,wi}=G.buildSkin(...job),b=s.k.single,n=b.n;
    G.toRest(s);
    const body={n,p:b.p.slice(0,n*3),nr:b.nr.slice(0,n*4),l:b.l.slice(0,n*4),c:b.c.slice(0,n*4),
      ix:n>65535?new Uint32Array(b.ix):new Uint16Array(b.ix)};
    const bones=new Float32Array(s.b),face=s.hum.o.face;
    // A copper or paper mask registers new projection dimensions while it is made.
    const mask=G.FACES[face]?.pic?G.FACES[face]:null;
    return {key:G.charKey(...job),body,bones,wi,straw:s.straw,bk:s.hum.bk,face,mask}
  }
  async function prepare({scripts,inline,mat,jobs,keys,keep,skipOutput}){
    const pending=keep?cache():null;
    // The web version sends fingerprinted URLs. A portable file sends script text instead.
    const version=keep?scripts.reduce((h,s)=>mix(s,h),mix('1'+JSON.stringify(mat))):0;
    const {db,items}=await pending||{},writes=[],todo=[],skip=new Set(skipOutput||[]);
    for(let i=0;i<jobs.length;i++){
      const entry=items?.find(x=>x?.version===version&&x.data?.key===keys[i]);
      if(entry)try{
        const {data}=entry;
        if(entry.check===check(data)){
          postMessage({...data,cached:true},buffers(data));
          continue
        }
      }catch{}
      if(db||!skip.has(keys[i]))todo.push(jobs[i])
    }
    if(todo.length){
      const src=x=>inline?'data:text/javascript;charset=utf-8,'+encodeURIComponent(x):x;
      importScripts(...scripts.slice(0,2).map(src));
      G.MAT=mat;
      importScripts(...scripts.slice(2).map(src));
      Math.random=()=>{throw Error('costume uses the live random stream')};
      for(const job of todo){
        const data=build(job);
        if(db)writes.push(store(db,job[0],{version,check:check(data),data}));
        if(!skip.has(data.key))postMessage(data,buffers(data))
      }
    }
    db?.close();
    await Promise.all(writes)
  }
  self.onmessage=async({data})=>{
    try{await prepare(data)}catch{} // Any missing model is built by the page.
    postMessage(null)
  }

}else{
  const files=['three.js','util.js','kit.js','rig.js','body.js','faces.js','human.js','chars.js','du.js','heroes.js',
    'cast_xun.js','cast_shi.js','cast_jiang.js','cast_du.js','cast_zhu.js','cast_gear.js'];
  const town=['roadmen.js','cast_shang.js','cast_jia.js','cast_shan.js','cast_zhuz.js','cast_lao.js'];
  // Keep separate lifetimes. A late reply from a cancelled job must never
  // take the place of a new one, even for the same actor.
  G.costumes=tag=>{
    const ready=new Map();
    let worker,timer;
    const stop=()=>{clearTimeout(timer);worker?.terminate();worker=null};
    return {
      get busy(){return !!worker},
      get size(){return ready.size},
      clear(){stop();ready.clear()},
      take(key){const v=ready.get(key);ready.delete(key);return v},
      prepare(looks,skipOutput=[]){
        if(worker||typeof Worker==='undefined')return;
        const todo=new Map();
        for(const job of looks){
          const k=G.charKey(...job);
          if(!ready.has(k)&&!G.builtSkin(...job))todo.set(k,job)
        }
        if(!todo.size)return;
        try{
          const w=worker=new Worker(G.src('costumes.js')+'#'+tag);
          w.onerror=e=>{e.preventDefault();if(w===worker)stop()};
          w.onmessageerror=()=>{if(w===worker)stop()};
          w.onmessage=({data})=>{
            if(w!==worker)return;
            if(!data)return stop();
            const job=todo.get(data.key);
            if(!job)return stop();
            if(!G.builtSkin(...job))ready.set(data.key,data);
            todo.delete(data.key)
          };
          timer=setTimeout(stop,12000);
          const list=tag==='cast'?files.concat(town):files;
          w.postMessage({scripts:list.map(G.sourceText||G.src),inline:!!G.sourceText,mat:G.MAT,keep:tag==='cast',keys:[...todo.keys()],jobs:[...todo.values()],skipOutput})
        }catch{stop()}
      }
    }
  }
}
