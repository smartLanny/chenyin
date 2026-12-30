// What used to be made ready in the very frame that first needs it: shaders, painted sheets, the bodies of people further down the road.
// It waits in a line here. Most of the line runs behind the loading bar, what is left runs on the title page, a piece at a time
'use strict';
{
const T=THREE,LONG=5000,/* the longest the loading bar waits for it, in ms */Q=[],px=new Uint8Array(4);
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
  // the browser may work on all of them at once while the line moves on
  for(const q of L)Q.push({f(){r.setRenderTarget(G.rt.main);r.compile(q,G.cam,sc);r.setRenderTarget(null)}});
  for(const q of L)Q.push({ok:()=>{const p=P.get(q.material).currentProgram;return !p||p.isReady()},f(){draw(q)}});
  for(const[m,g]of G.taa.ok?G.taa.ways(D,C):[])Q.push({f(){G.taa.warm(m,g)}});
  bodies();for(const b of B)geo(...b);
}
// drawn out of sight, through the real targets with the real light. the next frame wipes it
const draw=q=>{const sc=G.scene,off=sc.children.filter(c=>c.visible&&!c.isLight);for(const c of off)c.visible=false;q.visible=true;sc.add(keep);r.setRenderTarget(G.rt.main);
  try{r.render(sc,G.cam)}finally{r.setRenderTarget(null);sc.remove(keep);q.visible=false;for(const c of off)c.visible=true}};
// shapes are worked out once and kept: whoever is met first on the road that is open
const S=new Set(),geo=(k,pal,seed)=>{const f=G.MONSTERS[k]||G.parts.F[k];if(!f)return;const n=k+JSON.stringify(pal||'')+(G.MONSTERS[k]?seed%4:0);if(S.has(n))return;S.add(n);Q.push({f(){G.charGeo(k,pal,seed)}})};
function bodies(){
  const id=G.sv.cur,R=id&&G.sv.road[id];if(R&&R.eq)geo(id,G.lookOf(R.eq),1);
  for(const o of G.folks||[])geo(o.k,undefined,G.folkSeed(o.id));
  for(const i in G.BOSSES){const D=G.BOSSES[i];if((D.city||'que')!==G.city||R&&R.boss&&R.boss[D.id])continue;for(const[k,x]of[[D.k,D.x],...(D.kin||[])])if(!G.MONSTERS[k].base)geo(k,undefined,(x*3|0)&3)}
  for(const[k,x,,z]of(G.CAST[G.city]||G.CAST.que).foes)geo(k,undefined,(x*7+z*3|0)&15);
}
// one piece. false: the next one is still being worked on elsewhere
const step=hard=>{const q=Q[0];if(!q)return true;if(q.ok&&!hard&&!q.ok()&&(q.n=(q.n||0)+1)<60)return false;Q.shift();try{q.f()}catch(e){console.error(e)}return true};
const rest=ms=>new Promise(f=>setTimeout(f,ms));
G.warmUp=async bar=>{if(cold)return;try{ways()}catch(e){/* the game can do without */console.error(e);G.r.setRenderTarget(null)}const t0=performance.now(),n0=Q.length;let t=t0;made=1;
  while(Q.length&&performance.now()-t0<LONG&&!G.dead){const go=step();if(go)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);/* wait for the graphics chip, or the bar would run ahead of it */if(!go||performance.now()-t>30){bar(1-Q.length/n0);await rest(go?0:12);t=performance.now()}}
  G.warmed={ms:Math.round(performance.now()-t0),done:n0-Q.length,left:Q.length}};
G.warmLeft=()=>Q.length;
// on the title page and while choosing: a piece every other frame
let odd=0;G.warmTick=()=>{if(Q.length&&made&&(G.mode==='title'||G.mode==='select')&&(odd^=1))step()};
// somebody was faster than the line: the rest goes behind a bar, and only then does the road, or the night, begin
{let busy=null;const l=document.getElementById('load'),b=l.querySelector('i'),bar=go=>(...a)=>{if(busy)return busy;if(!Q.length||!made||G.manual)return go(...a);
  const n=Q.length;l.classList.remove('done');G.lost=true;
  return busy=(async()=>{try{while(Q.length&&!G.dead){const t=performance.now();while(Q.length&&performance.now()-t<30)if(!step())break;b.style.transform=`scaleX(${1-Q.length/n})`;await rest(12)}
    G.lost=false;if(G.dead)return;await go(...a);l.classList.add('done')}finally{G.lost=false;busy=null}})()};
G.ui.start=bar(G.ui.start);G.startRush=bar(G.startRush)}
}
