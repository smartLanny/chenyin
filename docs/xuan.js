// Going from one city to the other: the old one is taken down, the new one is put up, and only one of them ever stands
'use strict';
{
const T=THREE,$=i=>document.getElementById(i),ui=G.ui;
// ---- what belongs to the city that stands, so that it can be taken away again
const made=[];const own=f=>(...a)=>{const S=G.scene,b=new Set(S.children);const r=f(...a);for(const c of S.children)if(!b.has(c))made.push(c);return r};
{const m0=G.Kit.prototype.meshes;G.Kit.prototype.meshes=function(){const L=m0.call(this);made.push(...L);return L};G.buildProps=own(G.buildProps)}
const drop=()=>{for(const m of made){G.scene.remove(m);m.traverse&&m.traverse(q=>{if(q.geometry)q.geometry.dispose();if(q.material&&q.material!==G.wMat&&q.material!==G.cMat)q.material.dispose()})}made.length=0;for(const m of[G.wMat,G.cMat])m&&m.dispose()};
const NAME={que:'阕城',xuan:'悬关'};
const rest=()=>new Promise(r=>setTimeout(r,16));
let busy=null;
// ---- take one down, put the other up
G.toCity=id=>{if(busy)return busy;if(G.city===id)return Promise.resolve();return busy=(async()=>{const L=$('load'),bar=L.querySelector('i'),pr=x=>{bar.style.transform=`scaleX(${x})`;return rest()};L.querySelector('p').textContent='正在去'+NAME[id];L.classList.remove('done');G.lost=true;
  try{await pr(.05);await rest();drop();G.VX.d.fill(0);G.layCity(id);paint(id);await pr(.1);
   // A return crossing can use the same checked city as a reload. The local builder still works offline.
   if(!await G.prepareCity(x=>{bar.style.transform=`scaleX(${x})`})){
     G.buildWorld();await pr(.4);const b=G.kit.bake();let q=0;while(q<1){const t=performance.now();while(q<1&&performance.now()-t<40)q=b.step();await pr(.4+q*.45)}}
   for(const m of G.kit.meshes())G.scene.add(m);G.kit=null;G.buildProps();await pr(.94);G.buildNav();await pr(1)}
  finally{G.lost=false;busy=null}L.classList.add('done')})()};
// ---- each has its own hour
const Q0={...G.NIGHTS[0]},NIGHT={que:Q0,xuan:{id:'mu',sun:[1.18,1.02,.78],sky:[.105,.172,.228],gnd:[.078,.112,.112],fc:[.128,.176,.196],fd:[.032,.056,.088],ts:[.92,1.01,1.06],th:[1.03,1.0,.93],dir:[-.62,.7,.52]}};
const STAGE={que:[0,44,-127],xuan:[0,33,-44]};
const paint=id=>{Object.assign(G.NIGHTS[0],NIGHT[id]);if(G.stg)G.stg.set(...STAGE[id])/* before main.js has run, it reads the place from G.city itself */};
// ---- a road remembers which city it is in
const cityOf=id=>{const c=G.road(id).city;return G.CITIES[c]?c:'que'};
{const s0=ui.start;ui.start=id=>{const c=cityOf(id);if(c===G.city)return s0(id);G.setMode('title');return G.toCity(c).then(()=>s0(id))}}
// go to the other city. at: where the feet land
// not in the middle of a step: whoever asked is still being moved
let going=0;
G.travel=(id,at,bell)=>{if(going||!G.run)return;going=1;setTimeout(()=>{going=0;go(id,at,bell)},0)};
const go=(id,at,bell)=>{const M=G.run;if(!M)return;const R=M.R,p=M.p;M.save();R.city=id;R.down=[];R.at=at?{x:at[0],y:at[1],z:at[2],a:at[3],h:Math.round(p.hp),b:p.heals,r:Math.round(p.res)}:null;if(bell){R.bell=bell;R.bells[bell]=1}G.save();ui.close();return ui.start(M.id)};
// the first city to stand is the one the last road was in
{const c=G.sv.cur&&G.sv.road[G.sv.cur];if(c&&c.city&&c.city!=='que'&&G.CITIES[c.city]){G.layCity(c.city);paint(c.city);$('load').querySelector('p').textContent='正在搭起'+NAME[c.city]}}
}
