// What used to be made ready in the very frame that first needs it: shaders, painted sheets, the bodies of people further down the road.
// It waits in a line here. Most of the line runs behind the loading bar, what is left runs on the title page, a piece at a time
'use strict';
{
const T=THREE,LONG=5000,/* the longest the loading bar waits for it, in ms */Q=[];
const cold=/[?&]cold\b/.test(location.search); // open the page with ?cold to go without: to compare, and to start tests sooner
let r,gl,keep,made=0;
G.later=f=>{if(!cold)Q.push({f})};
// three points in one spot, with every column the shaders read, in the types the real shapes use. on an iPhone the layout is part of what gets built
const dot=(cloth,more)=>{const g=new T.BufferGeometry(),F=(n,k)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(3*k),k)),B=(n,C)=>g.setAttribute(n,new T.BufferAttribute(new C(12),4,true));
  F('position',3);if(cloth){F('aN',4);F('aT',3);F('pp',3)}else{B('aN',Int8Array);F('aB',3)}B('aC',Uint8Array);B('aL',Uint8Array);F('uv',2);for(const[n,k]of more||[])F(n,k);g.setIndex(new T.BufferAttribute(new Uint16Array([0,1,2]),1));return g};
const looks=m=>[m.type,m.side,m.transparent,m.blending,m.alphaToCoverage,m.polygonOffset,m.depthWrite,JSON.stringify(m.defines||0),m.vertexShader,m.fragmentShader].join('|');
// everything that can be painted, one small thing for each way of painting. none of it is ever thrown away, so the shaders outlive a change of city
function ways(){
  r=G.r;gl=r.getContext();keep=new T.Group();const D=dot(),C=dot(1),L=[],B=[],had=new Set(),P=r.properties,sc=G.scene;
  const add=(g,m,d,cast=true)=>{const q=new T.Mesh(g,m);q.frustumCulled=q.visible=false;q.castShadow=cast;q.receiveShadow=true;if(d)q.customDepthMaterial=d;keep.add(q);L.push(q);return q};
  // Keep the same atlas, shadow and lighting uniforms when a draw needs a separate material.
  function shared(m){
    const u=m.uniforms;if(u)m.uniforms={};
    const c=m.clone();if(u)m.uniforms=c.uniforms=u;
    return c
  }
  const w={
    // somebody's body: how many bones, or who; edit changes the shader the way his own file does
    skin(who,edit,more){const s=G.skinMat(+who||G.MONSTERS[who].bones||18);if(edit)edit(s.m);add(more?dot(0,more):D,s.m,s.d);return s},
    // The driver may build a new pipeline for a blend state even with the same program.
    road(who,edit){
      const s=w.skin(who,edit),m=shared(s.m);
      G.roadFade(m,.5);add(D,m,null,false);return s
    },
    stone(m,more){add(more?dot(0,more):D,m)},
    cloth(m){add(C,m)},
    // a shape that takes long to work out
    body(k,pal,seed){B.push([k,pal,seed])},
    // an effect that is there but hidden. its settings are shared, the material is a copy that stays
    show(o){o.traverse(q=>{const m=q.material;if(!m||!(q.isMesh||q.isPoints))return;const k=looks(m);if(had.has(k))return;had.add(k);const c=shared(m);
      // No posts or hulls in the title scene? A zero-instance draw is skipped
      // by the renderer. Prime one copy without touching the live draw count.
      let g=q.geometry;
      if(g.isInstancedBufferGeometry&&g.instanceCount===0){g=g.clone();g.instanceCount=1}
      const a=add(g,c,q.customDepthMaterial,q.castShadow);if(q.isPoints){a.isMesh=false;a.isPoints=true}})}};
  for(const n of G.NBS)if(n<74){const s=w.road(n);add(D,G.ghostMat(s.own),null,false)}
  add(D,G.worldMat());add(D,G.fadeMat());w.cloth(G.clothMat());w.cloth(G.capeMat||(G.capeMat=G.wornMat()));{const t=new G.Trail();add(D,t.m.material,null,false)}
  G.emit('warm',w);
  // whatever stands in the city and has not been drawn yet
  sc.traverse(o=>{if((o.isMesh||o.isPoints)&&o.material&&o.material!==G.wMat&&o.material!==G.cMat&&!P.get(o.material).currentProgram)w.show(o)});
  // compile traverses the whole group, even hidden meshes. Submit the lot before waiting on any of them.
  Q.unshift({f(){r.setRenderTarget(G.rt.main);try{r.compile(keep,G.cam,sc);gl.flush()}finally{r.setRenderTarget(null)}}});
  // Work out the bodies on the CPU while the driver is compiling.
  bodies();for(const b of B)geo(...b);
  // One shadow clear and multisample resolve per batch. Keep the real light, target formats and vertex layouts.
  for(let i=0;i<L.length;i+=8){const batch=L.slice(i,i+8);
    Q.push({ok:()=>batch.every(q=>{const p=P.get(q.material).currentProgram;return !p||p.isReady()}),f(){draw(batch)}})}
  for(const[m,g]of G.taa.ok?G.taa.ways(D,C):[])Q.push({f(){G.taa.warm(m,g)}});
}
// drawn out of sight, through the real targets with the real light. the next frame wipes it
const draw=batch=>{const sc=G.scene,off=sc.children.filter(c=>c.visible&&!c.isLight);for(const c of off)c.visible=false;for(const q of batch)q.visible=true;sc.add(keep);r.setRenderTarget(G.rt.main);
  try{r.render(sc,G.cam)}finally{r.setRenderTarget(null);sc.remove(keep);for(const q of batch)q.visible=false;for(const c of off)c.visible=true}};
// shapes are worked out once and kept: whoever is met first on the road that is open
const S=new Set(),geo=(k,pal,seed)=>{const f=G.MONSTERS[k]||G.parts.F[k];if(!f)return;const n=G.charKey(k,pal,seed);if(S.has(n))return;S.add(n);Q.push({f(){G.charGeo(k,pal,seed)}})};
const cast=G.bootLooks=G.costumes('cast');
function prepareCast(city){
  // Keep the peak at startup down on devices with few cores or little memory.
  if(!(navigator.hardwareConcurrency>=6)||navigator.deviceMemory<=4||navigator.connection?.saveData)return;
  // With a city build in flight, bodies() also queues these people on the page.
  // Still take warm cache hits, but leave fresh duplicates in the disk cache.
  const jobs=[],skipOutput=[],local=city&&G.city==='que';
  const first=G.sv.cur||'xun';
  for(const id of new Set([first,...Object.keys(G.START_FOR)])){
    const eq=G.sv.road[id]?.eq||G.START_FOR[id];
    if(eq){const pal=G.lookOf(eq);jobs.push([id,pal,1]);if(local&&id===G.sv.cur&&G.sv.road[id]?.eq)skipOutput.push(G.charKey(id,pal,1))}
  }
  for(const o of G.folks||[])if(['shang','jia','shan','zhuz','lao'].includes(o.k)){const seed=G.folkSeed(o.id);jobs.push([o.k,undefined,seed]);if(local)skipOutput.push(G.charKey(o.k,undefined,seed))}
  cast.prepare(jobs,skipOutput)
}
function bodies(){
  const id=G.sv.cur,R=id&&G.sv.road[id],friends=()=>{
    if(R&&R.eq)geo(id,G.lookOf(R.eq),1);
    for(const o of G.folks||[])geo(o.k,undefined,G.folkSeed(o.id))
  };
  // Leave the cast until last if it is being built elsewhere. Never wait for a worker.
  if(!cast.busy)friends();
  for(const i in G.BOSSES){const D=G.BOSSES[i];if((D.city||'que')!==G.city||R&&R.boss&&R.boss[D.id])continue;for(const[k,x]of[[D.k,D.x],...(D.kin||[])])if(!G.MONSTERS[k].base)geo(k,undefined,(x*3|0)&3)}
  for(const[k,x,,z]of(G.CAST[G.city]||G.CAST.que).foes)geo(k,undefined,(x*7+z*3|0)&15);
  if(cast.busy)friends()
}
// While the worker builds the city, the main thread can already make the first few
// costumes. Yield after a short batch. A cache hit stops this work at the next turn.
// Anything left is still in Q and goes through the normal loading path.
let early=0;
G.warmBodies=city=>{
  if(cold)return;
  prepareCast(city);
  if(!city||G.city!=='que')return;
  const start=Q.length;
  bodies();
  let left=Q.length-start,finished=false;
  const stop=()=>{finished=true};
  city.then(stop,stop);
  const build=()=>{
    if(finished||G.dead||!left)return;
    const t=performance.now();
    do{
      const [job]=Q.splice(start,1);
      try{job.f()}catch(e){console.error(e)}
      early++;left--
    }while(left&&performance.now()-t<18);
    if(left)setTimeout(build,0)
  };
  setTimeout(build,0)
};
// one piece. false: the next one is still being worked on elsewhere
const step=hard=>{const q=Q[0];if(!q)return true;if(q.ok&&!hard&&!q.ok()&&(q.n=(q.n||0)+1)<60)return false;Q.shift();try{q.f()}catch(e){console.error(e)}return true};
const rest=ms=>new Promise(f=>setTimeout(f,ms));
G.warmUp=async bar=>{if(cold)return;try{ways()}catch(e){/* the game can do without */console.error(e);G.r.setRenderTarget(null)}const t0=performance.now(),n0=Q.length;let t=t0;made=1;
  while(Q.length&&performance.now()-t0<LONG&&!G.dead){const go=step();if(!go||performance.now()-t>30){bar(1-Q.length/n0);await rest(go?0:12);t=performance.now()}}
  // Do not let a readback block the main thread beyond the loading budget.
  if(!Q.length&&!G.dead){const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    if(fence){gl.flush();try{while(!G.dead&&performance.now()-t0<LONG&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)await rest(12)}finally{gl.deleteSync(fence)}}}
  G.warmed={ms:Math.round(performance.now()-t0),done:early+n0-Q.length,left:Q.length,early}};
G.warmLeft=()=>Q.length;
// on the title page and while choosing: a piece every other frame
let odd=0;G.warmTick=()=>{if(Q.length&&made&&(G.mode==='title'||G.mode==='select')&&(odd^=1))step()};
// somebody was faster than the line: the rest goes behind a bar, and only then does the road, or the night, begin
{let busy=null;const l=document.getElementById('load'),b=l.querySelector('i'),bar=go=>(...a)=>{if(busy)return busy;if(!Q.length||!made||G.manual)return go(...a);
  const n=Q.length;l.querySelector('p').textContent='正在收拾行装';l.classList.remove('done');G.lost=true;
  return busy=(async()=>{try{while(Q.length&&!G.dead){const t=performance.now();while(Q.length&&performance.now()-t<30)if(!step())break;b.style.transform=`scaleX(${1-Q.length/n})`;await rest(12)}
    G.lost=false;if(G.dead)return;await go(...a);l.classList.add('done')}finally{G.lost=false;busy=null}})()};
G.ui.start=bar(G.ui.start);G.startRush=bar(G.startRush);if(G.startLetters)G.startLetters=bar(G.startLetters);if(G.startStudy)G.startStudy=bar(G.startStudy);if(G.startVigil)G.startVigil=bar(G.startVigil);if(G.startDrill)G.startDrill=bar(G.startDrill)}
}
