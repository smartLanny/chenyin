// Walkable floors, navigation, architecture, landmarks. 阕城 is written out here; any other city lays itself down through G.CITIES[id]
'use strict';
{
const worker=typeof importScripts==='function';
// The page hands the worker its versioned paths, or local text when the entire game is one file.
let sources,inline;
// In a standalone file WebKit can start a Blob worker, but cannot import a Blob created
// inside it. Encode the bundled scripts only on a cache miss, when they actually run.
const at=n=>inline?'data:text/javascript;charset=utf-8,'+encodeURIComponent(inline[n]):sources[n]||n;
const install=()=>{
if(worker)importScripts(...['three.js','util.js','water.js','kit.js','hub_map.js','zhao_map.js','far_map.js','intro_map.js','pair_map.js','xuan_map.js'].map(at));
const T=THREE;
G.CITIES=G.CITIES||{};G.CITIES.que={n:'阕城'};
// one city is laid at a time. everything below is made anew for it and hangs on G
const LAID={},KEYS=['AREAS','floors','inF','yF','ground','floorsAt','obs','addOb','tempOb','blocked','barred','covered','walk','arcY','leapOK','findLeap','drafts','bells','HUB','winds','doors','gate','basket','bossSpots','buildNav','nav','nearNode','path','terrain','buildWorld','wasFloor'];
G.layCity=id=>{if(G.city&&LAID[G.city])for(const k of KEYS)LAID[G.city][k]=G[k];G.city=id;if(LAID[id])Object.assign(G,LAID[id]);else{LAID[id]={};lay(id,G.CITIES[id])}};
const lay=(id,C)=>{const Q=id==='que';
const S0=0xa89f8f,S1=0x8d8a8c,SL=0x656b84,DK=0x4b5068,BONE=0xc6bca8,WOOD=0x74594a,BRASS=0xb89252,VERD=0x5f8f80,RED=0x7a4438,TILE=0x46536f,TILE2=0x74485a,TILE3=0x4d7a72,GLOW=0xffa24a,ICE=0x8fd0ff;
const AREAS=G.AREAS=!Q?C.areas:{
  quay:{n:'雾堤',wall:SL,pave:0x837e75,c:0},market:{fl:12,n:'沉市',wall:S1,pave:0x8a8172,c:0},dyers:{fl:12,n:'漂布巷',wall:0x9a7f78,pave:0x88796e,c:1},hub:{n:'停灵庭',wall:BONE,pave:0x968d7c,c:1},
  bellows:{fl:14,n:'风箱坊',wall:0x7c6a66,pave:0x776b64,c:0},ridge:{n:'塔脊',wall:SL,pave:0x767b89,c:2},choir:{fl:13,n:'百衣堂',wall:0xb7bccb,pave:0x8d939e,c:2},tower:{fl:13,n:'名册塔',wall:0x8f93ad,pave:0x888b98,c:2},
  gallery:{fl:13,n:'千管廊',wall:DK,pave:0x817c78,c:2},organ:{n:'抱钟台',wall:DK,pave:0x8d867b,c:3},canal:{fl:12,n:'沉渠',wall:0x5b7a78,pave:0x697e78,c:0}};
// ---- floors -------------------------------------------------------------
const F=G.floors=[];
const rect=(area,x,y,z,w,d,o)=>F.push(Object.assign({t:'r',area,x,y,z,hw:w/2,hd:d/2},o))-1;
const circ=(area,x,y,z,r,o)=>F.push(Object.assign({t:'c',area,x,y,z,r},o))-1;
const seg=(area,x0,y0,z0,x1,y1,z1,w,o)=>{const l=hyp(x1-x0,z1-z0);F.push(Object.assign({t:'s',area,x0,y0,z0,x1,y1,z1,w:w/2,l,dx:(x1-x0)/l,dz:(z1-z0)/l,x:(x0+x1)/2,y:Math.min(y0,y1),z:(z0+z1)/2},o))};
if(!Q)C.floors({F,rect,circ,seg,AREAS});else{
// quay
circ('quay',-4,0,76,6);seg('quay',-4,0,72,-4,0,64,4,{br:1});rect('quay',1,0,62.5,14,4.4,{br:1});seg('quay',5,0,61,5,2,52,4);
// canal under the quay, reached when the Hush is low or by those who can bear it
seg('canal',-9,0,76,-19,-6,76,3.4);rect('canal',-20,-6,70,6,15);rect('canal',-10,-6,64,17,9);seg('canal',-3,-6,66,8,-6.5,68,5);circ('canal',17.5,-6.5,70.5,10.5);seg('canal',15,-6.5,61,15,-5,55.5,4);
// market
rect('market',0,2,43,24,19);rect('market',14,2,47,6.4,6.4);
seg('market',0,2,34.5,0,7,25,5);rect('market',0,7,22.8,7.5,5);seg('market',0,7,21,0,12,14.8,5);
rect('market',-16,6.5,33,5.6,7,{roof:1});rect('market',15,6,36.5,5.4,6,{roof:1});rect('market',-11.5,9,24,6,5.4,{roof:1});
// dyers
seg('dyers',11,2,43,21,2,43,3.6);rect('dyers',23,2,43,6,6);seg('dyers',23,2,41,23,5,33.5,3.2);rect('dyers',24,5,28,11,12,{redo:1});seg('dyers',23,5,23,23,9,16.4,3.2,{was:1});rect('dyers',23,9,12,10.4,10.4,{redo:1});seg('dyers',18.2,9,11.2,11.7,12,7.73,3.4);
rect('dyers',33,9,31,5.6,8.5,{roof:1});rect('dyers',13.5,10.5,16.6,5.6,5.4,{roof:1});
// the back way: a stepped causeway from the dyers' yard to the landing behind the great gate
seg('dyers',19,5,27.2,3.1,7,23,3);
// hub
circ('hub',0,12,4,11);rect('hub',-.4,12,4,25.2,12);seg('hub',0,12,-6,0,14,-11,7);rect('hub',0,14,-14,15,7);rect('hub',-12.5,16.5,-5,6,5.6,{roof:1});rect('hub',16.5,16.5,3,5.6,5.6,{roof:1});
// bellows works
seg('bellows',-10,12,6,-17,12,6,4,{br:1});rect('bellows',-19,12,6,6.4,7);seg('bellows',-21.5,12,6,-30.5,6,6,3.8);rect('bellows',-34,6,6,9,11);seg('bellows',-34,6,10.5,-34,1,21,4.4);rect('bellows',-34,1,30,18,19);seg('bellows',-34,1,38.5,-34,1,47,4.4);circ('bellows',-35.5,1,54.5,13);
seg('bellows',-26,1,33,-17,2,42,3.6);seg('bellows',-17.6,2,42,-11,2,43,3.8);rect('bellows',-22.5,10.5,21,6,7,{roof:1});
// ridge
circ('ridge',-34,22,-8,10.5);seg('ridge',-29,22,-11,-23,22,-17,3.4);rect('ridge',-22,22,-18,5.6,5.6);seg('ridge',-22,22,-20,-17,21,-33.2,3);seg('ridge',-13.7,21,-37.8,-7,20,-43,3.4);rect('ridge',-23.5,16.5,-3,5.6,5.6,{roof:1});
seg('ridge',-20,22,-17,14,22,-18,2.8,{br:2});
// choir
seg('choir',7.6,12,-2.58,19,12,-6,3.8,{br:1});rect('choir',25,12,-8,13,13);seg('choir',25,12,-13.5,25,18,-23,4.4);rect('choir',25,18,-33,13,21);circ('choir',25,18,-54.5,12.5);
seg('choir',19.5,18,-30,13,18,-27,3.2);rect('choir',12,18,-25.5,5.4,5.4);seg('choir',11.5,18,-23.5,6,14,-15,3);rect('choir',16.5,22,-18,5.6,5.6);seg('choir',14.2,18,-48.9,8,20,-45,3.2,{br:1});
// score tower
seg('tower',30.5,12,-6,36,12,-6,3.2,{drawY:-.016});rect('tower',38,12,-6,5,5);seg('tower',38,12,-7.5,38,17,-16,3);rect('tower',38,17,-17.8,5,5);seg('tower',38,17,-19,38,21,-23.8,3);circ('tower',38,21,-28,4.6);
// gallery and organ court
rect('gallery',0,14,-23,13,13);seg('gallery',0,14,-29,0,20,-39.5,6.4);rect('gallery',0,20,-44,19,10.4);seg('gallery',-7,20,-48,-7,26,-57.3,4.2);seg('gallery',7,20,-48,7,26,-57.3,4.2);rect('gallery',0,26,-61,21,8);seg('organ',0,26,-64,0,30,-70.4,8,{was:1});circ('organ',0,30,-83,13,{was:1});
// from the west porch of the court up to the ridge, and out of the canal into the works
seg('ridge',-19,12,2.8,-19,18,-7,3);rect('ridge',-19,18,-8.6,4.4,3.6);seg('ridge',-19.4,18,-10,-21,22,-16.2,3);
seg('canal',-22.5,-6,74.5,-32,1,66.6,3);
for(const f of G.ext.floors)f({F,rect,circ,seg,AREAS});
}
// the city was paced out again after its houses had their places. late: laid without moving a single one of them. redo: its rail is drawn again round what is new. was: nothing stands there any more, it only keeps its turn at the dice
const D=[...F.filter(f=>!f.late),...F.filter(f=>f.late)];D.forEach((f,i)=>f.i=i);if(D.some(f=>f.was)){F.length=0;for(const f of D)if(!f.was)F.push(f)}
const inF=(f,x,z,m=0)=>{if(f.t==='r')return Math.abs(x-f.x)<=f.hw+m&&Math.abs(z-f.z)<=f.hd+m;if(f.t==='c')return(x-f.x)**2+(z-f.z)**2<=(f.r+m)**2;const px=x-f.x0,pz=z-f.z0,t=px*f.dx+pz*f.dz,s=px*f.dz-pz*f.dx;return t>=-m&&t<=f.l+m&&Math.abs(s)<=f.w+m};
const yF=(f,x,z)=>{if(f.t!=='s')return f.y;const t=clamp(((x-f.x0)*f.dx+(z-f.z0)*f.dz)/f.l);return lerp(f.y0,f.y1,t)};
G.inF=inF;G.yF=yF;
// was this spot floor once, in an older shape of the city
G.wasFloor=(x,z,y)=>/* the yard the dog-keeper had for a while */Q&&Math.abs(x-25.8)<5.9&&Math.abs(z-10.4)<7.1&&Math.abs(y-9)<2||D.some(f=>f.was&&inF(f,x,z,.3)&&Math.abs(yF(f,x,z)-y)<2);
const cell=new Map(),gone=new Map(),CS=5;for(const f of D){let x0,x1,z0,z1;if(f.t==='r'){x0=f.x-f.hw;x1=f.x+f.hw;z0=f.z-f.hd;z1=f.z+f.hd}else if(f.t==='c'){x0=f.x-f.r;x1=f.x+f.r;z0=f.z-f.r;z1=f.z+f.r}else{x0=Math.min(f.x0,f.x1)-f.w;x1=Math.max(f.x0,f.x1)+f.w;z0=Math.min(f.z0,f.z1)-f.w;z1=Math.max(f.z0,f.z1)+f.w}f.bb=[x0,x1,z0,z1];
  for(let a=Math.floor((x0-1)/CS);a<=Math.floor((x1+1)/CS);a++)for(let b=Math.floor((z0-1)/CS);b<=Math.floor((z1+1)/CS);b++){const k=a*1000+b,m=f.was?gone:cell;(m.get(k)||m.set(k,[]).get(k)).push(f)}}
const NONE=[];const near=(x,z)=>cell.get(Math.floor(x/CS)*1000+Math.floor(z/CS))||NONE;
// hid: a floor inside something. it can be walked on, but no roof, hill or map line knows of it
for(let i=D.length;i--;)if(D[i].hid)D.splice(i,1);
// ground height reachable from y; null when there is none. G.gF is the floor hit
G.ground=(x,z,y,up=.75,dn=.75)=>{let b=null;for(const f of near(x,z))if(inF(f,x,z)){const h=yF(f,x,z);if(h<=y+up&&h>=y-dn&&(b===null||h>b)){b=h;G.gF=f}}return b};
G.floorsAt=(x,z)=>near(x,z).filter(f=>inF(f,x,z));
// round obstacles
const OB=G.obs=[],obc=new Map(),unOb=()=>{OB.length=0;obc.clear()};G.addOb=(x,y,z,r,h=3,slots)=>{const o={x,y,z,r,h},q=Math.max(r,.7)+1;/* one that starts switched off (r<0) still needs its place in the grid */OB.push(o);for(let a=Math.floor((x-q)/CS);a<=Math.floor((x+q)/CS);a++)for(let b=Math.floor((z-q)/CS);b<=Math.floor((z+q)/CS);b++){const k=a*1000+b,L=obc.get(k)||obc.set(k,[]).get(k);L.push(o);if(slots)slots.push(L)}return o};
// People come and go. Keep the city and its exact buckets so a late removal can't touch a different city's index.
G.tempOb=(x,y,z,r,h)=>{
  const slots=[OB],o=G.addOb(x,y,z,r,h,slots);
  return ()=>{for(const L of slots){const i=L.lastIndexOf(o);if(i>=0)L.splice(i,1)}slots.length=0}
};
// e: whoever is walking. of all he touches, the bar he is walking into counts first, and a bar is never thinner than a body: a dodge does not slip past a barred door
G.blocked=(x,z,y,r=.35,e)=>{const L=obc.get(Math.floor(x/CS)*1000+Math.floor(z/CS));let q=null;if(L)for(const o of L)if(o.r>0&&y<o.y+o.h&&y>o.y-1){const d=(x-o.x)**2+(z-o.z)**2;if(d>=(o.r+(o.bar&&r<.38?.38:r))**2)continue;if(!e||o.bar&&d<(e.x-o.x)**2+(e.z-o.z)**2)return o;q=q||o}return q};
// A gate or wind curtain has no gaps. For a body-height attack also check substantial
// cover, leaving room to reach past a post. All lookups use the live obstacle radii.
G.barred=(a,x,z,y=a.y,lift=0)=>across(a.x,a.y+lift,a.z,x,y+lift,z);
G.covered=(a,b,point=b)=>across(a.x,a.y+1.15,a.z,point.x,b.y+1.15,point.z,a.r||.4,b.r||.4);
function across(ax,ay,az,bx,by,bz,ar=0,br=0){
  const dx=bx-ax,dz=bz-az,ll=dx*dx+dz*dz;
  if(!ll&&ar)return false;
  // Buckets reach at least 1 m beyond an obstacle. Sample every 2 m and test
  // the full segment in each bucket, including both ends for shots and blinks.
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))*.5));
  let last;
  for(let i=0;i<n;i++){
    const u=(i+.5)/n,key=Math.floor((ax+dx*u)/CS)*1000+Math.floor((az+dz*u)/CS);
    if(key===last)continue;last=key;
    const L=obc.get(key);if(!L)continue;
    for(const o of L){
      if(o.r<=0||!o.bar&&(!ar||o.r<.32||o.h<1.8))continue;
      const x=o.x-ax,z=o.z-az,t=clamp((x*dx+z*dz)/(ll||1));
      if(ar&&(t<=0||t>=1))continue;
      const y=lerp(ay,by,t);
      if(ar?y<o.y||y>o.y+o.h:y<=o.y-1||y>=o.y+o.h)continue;
      const r=o.bar?o.r+.1:o.r-.45*lerp(ar,br,t);
      if(r<=0||(x-t*dx)**2+(z-t*dz)**2>=r*r)continue;
      // The giant's bell has its own impassable footprint.
      if(!o.bar&&(x*x+z*z<o.r*o.r||(dx-x)**2+(dz-z)**2<o.r*o.r))continue;
      return true
    }
  }
  return false
}
// move with sliding; returns true if moved
G.walk=(e,dx,dz,r=.35)=>{const l=hyp(dx,dz);if(l<1e-5)return false;const a=Math.atan2(dx,dz);let post=null;for(const t of[0,.35,-.35,.75,-.75,1.15,-1.15,1.45,-1.45]){const k=l*Math.cos(t),x=e.x+Math.sin(a+t)*k,z=e.z+Math.cos(a+t)*k;const y=G.ground(x,z,e.y);if(y===null)continue;const ob=G.blocked(x,z,e.y,r,e);if(ob&&(x-ob.x)**2+(z-ob.z)**2<(e.x-ob.x)**2+(e.z-ob.z)**2){if(!t)post=ob;continue}e.x=x;e.z=z;e.y=y;e.fl=G.gF;return true}
  // dead centre against a thin post every one of those steps goes a hair nearer to it: walk round it, on the side he is on already
  if(post&&post.r<.5){const nx=e.x-post.x,nz=e.z-post.z,k=l*.6/(hyp(nx,nz)||1)*(nx*dz-nz*dx<0?-1:1),x=e.x-nz*k,z=e.z+nx*k,y=G.ground(x,z,e.y);if(y!==null){const ob=G.blocked(x,z,e.y,r,e);if(!ob||(x-ob.x)**2+(z-ob.z)**2>=(e.x-ob.x)**2+(e.z-ob.z)**2){e.x=x;e.z=z;e.y=y;e.fl=G.gF;return true}}}return false};
// great leap: best landing spot for a direction. Prefers ledges that cannot simply be walked to
G.arcY=(y0,y1,t)=>{const ap=Math.max(y0,y1)+1.6+Math.abs(y1-y0)*.06;const a=ap-y0,b=ap-y1,tp=Math.sqrt(a)/(Math.sqrt(a)+Math.sqrt(b));return t<tp?ap-a*(1-t/tp)**2:ap-b*((t-tp)/(1-tp))**2};
G.leapOK=(x0,y0,z0,x1,y1,z1)=>{for(let q=.1;q<.93;q+=.09){const y=G.arcY(y0,y1,q)+.55;if(G.solid(lerp(x0,x1,q),y,lerp(z0,z1,q)))return false}return true};
G.findLeap=(e,dx,dz,far=11.5)=>{const a=Math.atan2(dx,dz);let best=null,bs=-1e9;for(const t of[0,.2,-.2,.42,-.42,.62,-.62]){const sx=Math.sin(a+t),sz=Math.cos(a+t);let wy=e.y,walk=true;for(let d=1;d<=far;d+=.5){const x=e.x+sx*d,z=e.z+sz*d;if(walk){const g=G.ground(x,z,wy);if(g===null)walk=false;else wy=g}
      if(d<2.5)continue;for(const f of near(x,z)){if(!inF(f,x,z,-.45))continue;const y=yF(f,x,z);if(walk&&Math.abs(y-wy)<.8)continue;const up=y-e.y;if(up>7||up<-16||y<U.uFogY.value+.3)continue;if(up>0&&d<up*.35)continue;const s=(up>1?3:0)+(up<-2?-1.5:0)-Math.abs(t)*5-Math.abs(d-6)*.22+(f===G.leapLast?.8:0);if(s>bs&&!G.blocked(x,z,y,.5)&&G.leapOK(e.x,e.y,e.z,x,y,z)){bs=s;best={x,y,z,f}}}}}
  G.leapLast=best&&best.f;return best};
const U=G.U;
// ---- updrafts ------------------------------------------------------------
G.drafts=[];
// bells that remember a name, the wind curtains around the first arena, and the barred gate under the great stair
// two for the whole city: the coffin house below, the court above once 穆 is down. every shortcut leads back to one of them
if(!Q){for(const k of['bells','HUB','winds','doors','basket','bossSpots'])G[k]=C[k];G.gate=G.doors[0]}else{
G.bells=[{id:'quay',n:'义庄',x:-4,y:1,z:91,yaw:0},{id:'hub',n:'停灵庭',x:0,y:12,z:4,yaw:0,boss:'mu'}];
// where the guide of the house stands, and where the boat sets a new traveller down
G.HUB={n:'义庄',bell:'quay',guide:[-8.3,1,87.9,.1],pier:[-4,.4,109,PI]};
// go: a way into the fight with that boss. the others only close the place while he stands. to: opens once these are down
G.winds=[{b:'mu',x:0,y:12,z:14.5,a:0,w:5.4,go:1},{b:'mu',x:-12.7,y:12,z:6,a:-PI/2,w:4.6,go:1},{b:'mu',x:11.9,y:12,z:7.8,a:PI/2,w:4.2,go:1},{b:'mu',x:13.3,y:12,z:-4.29,a:PI*.593,w:4.6},{b:'mu',x:0,y:12,z:-7,a:PI,w:7.4},
 {b:'heng',x:-25.7,y:22,z:-14.3,a:2.22,w:4.2,go:1,c:1},{b:'hounds',x:62,y:8.6,z:18.85,a:0,w:4,c:1,r:1},{b:'hounds',x:56.2,y:9,z:13,a:-PI/2,w:4.4,c:1,r:1},{b:'xiao',x:-38.45,y:1,z:67.5,a:-.129,w:4.4,c:1,r:1},{b:'bell',x:0,y:44,z:-119.1,a:0,w:8,go:1,c:1},{b:'robe',x:25,y:18,z:-43.1,a:0,w:11,go:1,c:1},{b:'robe',x:13.3,y:18.25,z:-48.33,a:-1.01,w:3.8,c:1}];
// doors with a bar on one side. n: the way it faces, s: the side it opens from along that way
G.doors=[{id:'gate',x:0,y:2.1,z:33.9,w:5,a:0,s:-1,say:'通往沉市的门开了'},{id:'lang',x:0,y:14,z:-17.4,w:5.4,a:0,s:-1,say:'廊门开了，下面就是停灵庭'},{id:'side',x:9.3,y:16.2,z:-19.8,w:3.4,a:-.575,s:-1,say:'侧门开了，通停灵庭'},{id:'dark',x:-30.6,y:-.3,z:67.6,w:3.4,a:-2.275,s:-1,say:'暗门开了，通风箱坊'},{id:'dye',x:28.47,y:4.69,z:37,w:3.4,a:.151,s:-1,say:'晾布门开了，下面就是义庄'},{id:'reed',x:-16.2,y:1,z:93.16,w:3.4,a:1.279,s:-1,say:'苇门开了，通义庄'},{id:'top',x:0,y:26.4,z:-64.6,w:8.2,a:PI,s:0,why:'钟声压着门，推不动'},{id:'zhong',x:.1,y:30.6,z:-84.3,w:4.2,a:0,s:-1,say:'钟门开了，下面就是山门'}];
G.gate=G.doors[0];
// the basket that runs down a rope from the top of the tower to the quay
G.basket={x0:36,y0:21,z0:-25.6,x1:1.2,y1:0,z1:62.7};
G.bossSpots={low:{x:-35.5,y:1,z:54.5},mid:{x:25,y:18,z:-54.5},high:{x:0,y:44,z:-131},hub:{x:0,y:12,z:4}}}
// ---- nav graph -----------------------------------------------------------
// Populate neighboring cells in source order to preserve sums and equal-cost paths.
function neighborhood(list,X,Z,r,cell){const cells=new Map();r+=1e-6;
  for(const p of list){const x=p[X],z=p[Z];for(let i=Math.floor((x-r)/cell);i<=Math.floor((x+r)/cell);i++)for(let j=Math.floor((z-r)/cell);j<=Math.floor((z+r)/cell);j++){
    const k=i*1000+j;let a=cells.get(k);if(!a)cells.set(k,a=[]);a.push(p)}}
  return(x,z)=>cells.get(Math.floor(x/cell)*1000+Math.floor(z/cell))||NONE}
G.buildNav=function(){const N=[],grid=new Map(),st=2.6;const key=(a,b)=>a*1000+b;
  for(const f of F){const[b0,b1,b2,b3]=f.bb;const add=(x,z)=>{const y=yF(f,x,z);if(G.blocked(x,z,y,.5))return;const a=Math.floor(x/st),b=Math.floor(z/st);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const n of grid.get(key(a+i,b+j))||NONE)if(Math.abs(n.y-y)<1.5&&hyp(n.x-x,n.z-z)<1.55)return;const n={i:N.length,x,y,z,f,e:[]};N.push(n);(grid.get(key(a,b))||grid.set(key(a,b),[]).get(key(a,b))).push(n)};
    if(f.t==='s'){const k=Math.max(1,Math.round(f.l/2.3));for(let i=0;i<=k;i++){const t=f.l*i/k;add(f.x0+f.dx*t,f.z0+f.dz*t)}}else{for(let x=b0+.7;x<=b1-.6;x+=2.3)for(let z=b2+.7;z<=b3-.6;z+=2.3)if(inF(f,x,z,-.4))add(x,z);add(f.x,f.z)}}
  const walkable=(a,b,r=.3,st=.4)=>{const d=hyp(b.x-a.x,b.z-a.z),k=Math.ceil(d/st);let y=a.y;for(let i=1;i<=k;i++){const x=lerp(a.x,b.x,i/k),z=lerp(a.z,b.z,i/k);const g=G.ground(x,z,y);if(g===null||G.blocked(x,z,g,r))return false;y=g}return Math.abs(y-b.y)<.6};
  const around=neighborhood(N,'x','z',10.5,8);
  for(const a of N)for(const b of around(a.x,a.z)){if(a===b)continue;const d=hyp(a.x-b.x,a.z-b.z);if(d<4.1&&Math.abs(a.y-b.y)<3&&walkable(a,b))a.e.push({n:b.i,c:hyp(d,a.y-b.y),k:0})}
  // leaps between floors, at most two per floor pair per node
  for(const a of N){const seen=new Map();for(const b of around(a.x,a.z)){if(a.f===b.f)continue;const d=hyp(a.x-b.x,a.z-b.z),up=b.y-a.y;if(d<3||d>10.5||up>6.6||up<-15)continue;if(up>0&&d<up*.4)continue;if(a.e.some(e=>e.n===b.i))continue;const o=seen.get(b.f);if(o&&o.d<=d)continue;if(!G.leapOK(a.x,a.y,a.z,b.x,b.y,b.z))continue;seen.set(b.f,{d,n:b.i})}for(const o of seen.values())a.e.push({n:o.n,c:o.d*.75+5,k:1})}
  // a post in the middle of a stair takes the sample there, or the straight line past it, and the walk falls in two. where two parts nearly touch, look for one spot beside the post that can be walked to from both
  const up=N.map(n=>n.i),root=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i};for(const a of N)for(const e of a.e)if(!e.k)up[root(a.i)]=root(e.n);
  for(let i=0,l=N.length;i<l;i++){const a=N[i];for(const b of around(a.x,a.z)){if(root(i)===root(b.i)||hyp(a.x-b.x,a.z-b.z)>6||Math.abs(a.y-b.y)>4)continue;let c=null,bd=8.2;for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++){const x=(a.x+b.x)/2+u*.25,z=(a.z+b.z)/2+v*.25,d=hyp(x-a.x,z-a.z),q=hyp(x-b.x,z-b.z);if(d+q>=bd||d>4.1||q>4.1)continue;const y=G.ground(x,z,(a.y+b.y)/2,2.2,2.2);if(y===null||G.blocked(x,z,y,.36))continue;const p={x,y,z,by:1};if(walkable(a,p,.36)&&walkable(b,p,.36)&&walkable(p,a,.36,.12)&&walkable(p,b,.36,.12)){bd=d+q;c=p}}
    if(!c)continue;c.i=N.length;c.f=a.f;c.e=[];N.push(c);up.push(root(b.i));up[root(i)]=root(b.i);for(const m of[a,b]){const w=hyp(m.x-c.x,m.z-c.z,m.y-c.y);m.e.push({n:c.i,c:w,k:0});c.e.push({n:m.i,c:w,k:0})}}}
  for(const u of G.drafts){const a=G.nearNode(u,N),b=G.nearNode({x:u.tx,y:u.ty,z:u.tz},N);u.n=a.i;a.e.push({n:b.i,c:9,k:2,u})}
  G.nav=N;return N};
G.nearNode=(p,N=G.nav)=>{let b=null,bd=1e9;for(const n of N){const d=(n.x-p.x)**2+(n.z-p.z)**2+(n.y-p.y)**2*6;if(d<bd){bd=d;b=n}}return b};
G.path=(from,to,allow)=>{const N=G.nav,s=G.nearNode(from),t=G.nearNode(to);if(!s||!t)return null;const g=new Float32Array(N.length).fill(1e9),pr=new Int32Array(N.length).fill(-1),pe=[],cl=new Uint8Array(N.length),open=[s.i];g[s.i]=0;const f=new Float32Array(N.length);const H=n=>hyp(n.x-t.x,n.z-t.z,(n.y-t.y)*.6)*.8;f[s.i]=H(s);let it=0;while(open.length&&it++<2500){let bi=0;for(let i=1;i<open.length;i++)if(f[open[i]]<f[open[bi]])bi=i;const c=open[bi];open[bi]=open[open.length-1];open.pop();if(cl[c])continue;cl[c]=1;if(c===t.i){const out=[];let q=c;while(q!==-1){out.push({x:N[q].x,y:N[q].y,z:N[q].z,k:pe[q]?pe[q].k:0,u:pe[q]&&pe[q].u});q=pr[q]}return out.reverse()}
    for(const e of N[c].e){const m=N[e.n];if(m.y<U.uFogY.value+.6&&m.y<=N[c].y+.1&&m.i!==t.i)continue;const q=g[c]+e.c;if(q<g[e.n]&&(!allow||allow(N[c],m,e))){g[e.n]=q;pr[e.n]=c;pe[e.n]=e;f[e.n]=q+H(m);open.push(e.n)}}}return null};

// ---- terrain and city filler ----------------------------------------------
// Each floor shares one small record of the flags the hill reads at every sample.
const samp=[],samp1=[];for(const f of D){
  const hill={air:!!f.air,br:!!f.br,lie:f.lie||0};
  const n=(x,z)=>(f.late?samp1:samp).push([x,yF(f,x,z),z,f,hill]);if(f.t==='s'){const k=Math.ceil(f.l/1.5);for(let i=0;i<=k;i++)for(const s of[-1,0,1])n(f.x0+f.dx*f.l*i/k+f.dz*s*f.w,f.z0+f.dz*f.l*i/k-f.dx*s*f.w)}else{const[a,b,c,d]=f.bb;for(let x=a;x<=b+.01;x+=Math.min(1.5,(b-a)/3))for(let z=c;z<=d+.01;z+=Math.min(1.5,(d-c)/3))if(inF(f,x,z,.2))n(x,z)}}
let index,index1;const samples=(x,z)=>index?index(x,z):samp,samples1=(x,z)=>index1?index1(x,z):samp1;
const terr=G.terrain=!Q?C.terr({F,samp,inF,yF}):(x,z,old)=>{let h=1e9,wy=0,ws=0,md=1e9,ld=1e9,ly=0;for(const L of old?[samples(x,z)]:[samples(x,z),samples1(x,z)])for(const s of L){const hill=s[4],dx=x-s[0],dz=z-s[2],d=Math.sqrt(dx*dx+dz*dz);if(d>30||hill.air){/* the hill stays under a bridge */if(hill.br&&d<4)h=Math.min(h,s[1]-1.6);continue}const w=1/(d*d*d+2);wy+=s[1]*w;ws+=w;if(d<md)md=d;if(hill.lie&&d<ld){ld=d;ly=s[1]}const c=s[1]-(hill.lie||.9)+Math.max(0,d-1.6)*(dz>0?.72:1.5);if(c<h)h=c}
  const base=ws?wy/ws:-20;const n=(fbm(x*.09,z*.09)-.5)*7*smooth(1.5,8,md);const fall=Math.max(0,md-11)*1.15;/* the bank is cut away before the landing of the coffin-house, or it would lie over the two boats */const cove=9*Math.max(smooth(109.6,112.4,z)*smooth(-40,-12,x)*(1-smooth(8,34,x)),1-smooth(4.5,8,hyp(x+10.4,(z-107)*.9)));/* open ground keeps its height for some way before it falls off */const even=ld<20?Math.min(h,ly-.2-Math.max(0,ld-6.5)*.8+n*.12):-99;return Math.max(-16,Math.max(even,Math.min(h,base-1+n-fall))-cove)};
const cap=(x,z,hw,hd,S=samp)=>{let h=1e9;for(const s of S){const dx=Math.abs(s[0]-x)-hw-.8;if(dx>0)continue;const dz=(z-hd)-s[2];if(dz>-.3){const c=s[1]+Math.max(0,dz)*.74-.2;if(c<h)h=c}}return h};

G.buildWorld=function(data){const k=G.kit=new G.Kit(),R=()=>k.rnd();G.anim=[];unOb();let late=0;
  const post=(x,y,z,h=2.7,c=GLOW,ob=1)=>{k.box(x,y,z,.42,.35,.42,DK,1,{vox:false});k.cyl(x,y+.3,z,.075,.055,h-.3,8,0x343947,6,{vox:false});k.tube([[x,y+h-.1,z],[x+.05,y+h+.22,z],[x+.32,y+h+.3,z],[x+.5,y+h+.08,z]],.04,6,0x343947,6);k.paperLamp(x+.5,y+h-.55,z,c,1,true);k.lamp(x+.5,y+h-.35,z+.1,c,1.7,8.5);if(ob)G.addOb(x,y,z,.2)};
  if(data){k.unpack(data);G.VX.d=data.grid;G.houses=data.houses;G.TOMB.kl=data.tomb;G.post=post;for(const o of data.obs)G.addOb(o.x,o.y,o.z,o.r,o.h);return}
  if(Q){index=neighborhood(samp,0,2,30,16);index1=neighborhood(samp1,0,2,30,16)}
  // ----- floors: top, skirt, curbs
  const was=(x,z)=>gone.get(Math.floor(x/CS)*1000+Math.floor(z/CS))||NONE,other=(f,x,z,y)=>{for(const L of late?[near(x,z)]:[near(x,z),was(x,z)])for(const g of L)if(g!==f&&(late||!g.late)&&inF(g,x,z,.12)&&Math.abs(yF(g,x,z)-y)<.9)return true;return false};
  // Only the market stairs meet the south faces of these two landings.
  const heads=new Map();
  if(Q)for(const s of F)if(s.area==='market'&&s.t==='s'&&s.dz===-1){
    const f=F.find(g=>g.t!=='s'&&g.y===s.y1&&inF(g,s.x1,s.z1));if(f)heads.set(f,s)
  }
  const curb=(f,x,y,z,ang,len,st)=>{ // z axis of local frame points outward
    k.at(x,y,z,ang,()=>{if(st==='rail'){k.box(0,0,.28,.14,.95,.14,0x3a3f4e,6,{vox:false,j:0});k.box(0,.82,.28,len,.07,.07,0x4a4f60,6,{vox:false,j:0});k.box(0,.42,.28,len,.05,.05,0x3a3f4e,6,{vox:false,j:0})}
      else if(st==='wood'){k.box(0,0,.28,.17,1,.17,WOOD,4,{vox:false});k.box(0,.7,.28,len,.12,.08,WOOD,4,{vox:false})}
      else{const s=heads.get(f),foot=s&&z>s.z1-.6&&Math.abs(x-s.x1)<s.w+1?.3:0;
        k.box(0,-.05-foot,.27,len+.02,.42+foot,.34,st,1,{vox:false,j:.05});if(R()<.16)k.box(0,.37,.27,.46,.2,.46,st,1,{vox:false})}})};
  const HID=F.filter(f=>f.hid),mouth=f=>f.area==='quay'&&f.t==='c'?2.1:0;
  const edge=(f,px,pz,ox,oz,y,len,st)=>{if(other(f,px+ox*.6,pz+oz*.6,y))return;
    // At the western stair the canal is already below the edge probe. Keep the same dice.
    const m=(ox<0&&Math.abs(pz-f.z)<mouth(f)||HID.some(g=>inF(g,px+ox*.3,pz+oz*.3,.3)&&Math.abs(g.y-y)<.9))&&k.mark();
    curb(f,px,y,pz,Math.atan2(ox,oz),len,st);if(m)k.cut(m)};
  // Pull the paving and its moulding back to the top block. Shift the next row too so the corners do not fold.
  const trim=(f,s,m,M)=>{
    for(const [key,b]of k.ch)for(let i=(m.b.get(key)?.[0]||0)*3;i<b.n*3;i+=3){
      const x=b.p[i]-s.x1,z=b.p[i+2];
      if(Math.abs(x)>s.w||z<s.z1-.8||b.p[i+1]<f.y-.65)continue;
      if(Math.abs(x)>s.w/2)b.p[i]=s.x1+Math.sign(x)*(s.w+.1);
      const lip=(f.r?Math.hypot(x,z-f.z)-f.r:z-f.z-f.hd)-M;
      if(z>s.z1)b.p[i+2]=s.z1+.02+lip
    }
  };
  const lay=f=>{const A=AREAS[f.area],off=(f.i%9)*.004+(f.drawY||0),wall=A.wall,pv=A.pave,M=.5;if(f.nd)return;const st=f.br===2||A.bare?null:f.area==='bellows'||f.roof?'rail':f.area==='dyers'?'wood':A.st||wall;
    const topm=f.roof?(f.i%2?4:2):f.t==='c'?2:(A.fl||2),topc=f.roof?(f.i%2?0x7d6353:pv):pv;
    const stair=heads.get(f),mark=stair&&k.mark();
    if(f.t==='r'){const w=f.hw*2+M*2,d=f.hd*2+M*2;const bot=f.br?1.4:Math.min(14,f.y-Math.min(terr(f.x-f.hw,f.z+f.hd),terr(f.x+f.hw,f.z+f.hd),terr(f.x,f.z+f.hd+1),terr(f.x-f.hw,f.z))+2);
      k.box(f.x,f.y-bot+off,f.z,w,bot,d,wall,f.roof?0:1,{top:topm,topc,sub:1.25});
      if(!f.roof)k.box(f.x,f.y-.55+off,f.z,w+.3,.3,d+.3,wall,1,{vox:false}); // cornice
      if(mark)trim(f,stair,mark,M);
      if(f.br)for(const sx of[-1,1])for(const sz of[-1,1])k.box(f.x+sx*(f.hw-1),-16,f.z+sz*(f.hd-.4),1.5,f.y+15,1.5,wall,1);
      const n1=Math.round(f.hw*2/1.25)||1,n2=Math.round(f.hd*2/1.25)||1;if(st){for(let i=0;i<n1;i++){const x=f.x-f.hw+(i+.5)*f.hw*2/n1;edge(f,x,f.z+f.hd,0,1,f.y,f.hw*2/n1,st);edge(f,x,f.z-f.hd,0,-1,f.y,f.hw*2/n1,st)}for(let i=0;i<n2;i++){const z=f.z-f.hd+(i+.5)*f.hd*2/n2;edge(f,f.x+f.hw,z,1,0,f.y,f.hd*2/n2,st);edge(f,f.x-f.hw,z,-1,0,f.y,f.hd*2/n2,st)}}
      if(f.roof)facade(k,f.x,f.y-bot,f.z,w,bot,d,A,R)}
    else if(f.t==='c'){const span=mouth(f),lip=span&&k.mark(),bot=Math.min(18,f.y-Math.min(...[0,1,2,3,4,5,6,7].map(i=>terr(f.x+Math.cos(i*PI/4)*(f.r+1),f.z+Math.sin(i*PI/4)*(f.r+1))))+2);const r=f.r+M,sg=Math.max(20,Math.round(r*4));
      if(!A.bare){k.lathe(f.x,f.y-bot+off,f.z,[[r+.9,0],[r,bot*.35],[r,bot*.7],[r,bot-.6]],sg,wall,1,{cap:false,smooth:false,vox:true});k.lathe(f.x,f.y-.6+off,f.z,[[r,0],[r+.22,.1],[r+.22,.38],[r,.45],[r,.6]],sg,wall,1,{cap:false,smooth:false})}k.vbox(f.x,f.y-1,f.z,r*1.4,1,r*1.4);
      // ring-laid floor, one segment count throughout so the rings stay watertight
      const c0=k.col(pv,0);const n=Math.max(3,Math.ceil(r/1.25)),q0=lip?sg:Math.max(24,Math.round(r*4.2));for(let j=0;j<n;j++){const a=r*j/n,b=r*(j+1)/n;for(let i=0;i<q0;i++){const t0=i/q0*TAU,t1=(i+1)/q0*TAU;const ring=(j===n-2&&!A.bare)?.74:1;const cc=c0.map(v=>v*ring);const y=f.y+off;const P=(t,q)=>[f.x+Math.cos(t)*q,A.bare&&q===r?y-.4:y,f.z+Math.sin(t)*q];k.quad(P(t0,a),P(t1,a),P(t1,b),P(t0,b),cc,A.bare?11:2)}}
      if(mark)trim(f,stair,mark,M);
      // The rim hid three treads. Keep the cap and wall on the same arc with 5.5 cm for the chord.
      if(lip)for(const [key,b]of k.ch)for(let i=(lip.b.get(key)?.[0]||0)*3;i<b.n*3;i+=3){
        const z=b.p[i+2]-f.z;if(Math.abs(z)<span)b.p[i]=Math.max(b.p[i],f.x-Math.sqrt((f.r+.055)**2-z*z))}
      const m=st?Math.round(f.r*TAU/1.25):0;for(let i=0;i<m;i++){const t=(i+.5)/m*TAU,c=Math.cos(t),s=Math.sin(t);edge(f,f.x+c*f.r,f.z+s*f.r,c,s,f.y,f.r*TAU/m+.12,st)}}
    else{const ang=Math.atan2(f.dx,f.dz),rise=f.y1-f.y0,W=f.w*2+M*2;k.at(f.x0,0,f.z0,ang,()=>{
        if(f.br===2){bridgeLight(f);return}
        if(Math.abs(rise)<.3){k.box(0,f.y0-1.1+off,f.l/2,W,1.1,f.l+.6,wall,1,{top:f.area==='choir'?13:2,topc:pv,sub:1.25});const np=Math.max(1,Math.round(f.l/6));for(let i=0;i<np;i++){const L=f.l/np;if(L>2.4){const aw=L-1.4,H=1.2+aw/2*1.2+.76;k.at(0,f.y0-1.02-H,L*(i+.5),PI/2,()=>k.arch(0,0,0,aw,1.2,L,H,W-.3,wall,1,{pt:.2,seg:8}))}}for(let i=0;i<=np;i++)k.box(0,-16,f.l*i/np,W-.2,f.y0+11.4,1.5,wall,1)}
        else{const n=Math.max(2,Math.round(Math.abs(rise)/.21)),dl=f.l/n;for(let i=0;i<n;i++){const y=f.y0+rise*(rise>0?(i+.5):(i+.5))/n;const dep=i%3===0?1.6:.9;k.box(0,y-dep+off,dl*(i+.5),W-.5,dep,dl+.02,pv,0,{top:2,topc:pv,sub:1.6,j:.05,vox:false});k.box(0,y-.085+off,dl*(rise>0?i+.055:i+.945),W-.62,.1,.075,0xb9ae99,0,{vox:false,j:.1,sub:2});}
          // stringers and body
          const seg=Math.ceil(f.l/1.6);for(let i=0;i<seg;i++){const t0=i/seg*f.l,t1=(i+1)/seg*f.l,ya=lerp(f.y0,f.y1,i/seg),yb=lerp(f.y0,f.y1,(i+1)/seg);const wx=f.x0+f.dx*(t0+t1)/2,wz=f.z0+f.dz*(t0+t1)/2;const g=Math.max(1.6,Math.min(14,Math.min(ya,yb)-(f.area==='shen'?-1.4:terr(wx,wz))+1.6));/* the stair of the tomb island goes down into the Hush, not into thin air */k.vbox(0,Math.min(ya,yb)-g,(t0+t1)/2,W-.5,g-.1,t1-t0);const c=k.col(wall,.04);
            for(const s of[-1,1]){const xo=s*(W/2),xi=s*(W/2-.32),h=.42;const q=(a,b,c1,d)=>s>0?k.quad(a,b,c1,d,c,1):k.quad(b,a,d,c1,c,1);q([xo,Math.min(ya,yb)-g,t1],[xo,Math.min(ya,yb)-g,t0],[xo,ya+h,t0],[xo,yb+h,t1]);q([xi,ya-.3,t0],[xi,yb-.3,t1],[xi,yb+h,t1],[xi,ya+h,t0]);q([xi,ya+h,t0],[xi,yb+h,t1],[xo,yb+h,t1],[xo,ya+h,t0])}}
          for(const s of[-1,1])for(const[t,y]of[[.1,f.y0],[f.l-.1,f.y1]]){const x=f.x0+f.dx*t+f.dz*s*(f.w+.3),z=f.z0+f.dz*t-f.dx*s*(f.w+.3);k.box(s*(W/2-.12),y-.8,t,.6,1.6,.6,wall,1,{vox:false});k.box(s*(W/2-.12),y+.8,t,.74,.14,.74,wall,1,{vox:false})}}
      })}};
  for(const f of D)if(!f.late){if(!f.redo&&!f.was){lay(f);continue}/* what this floor takes out of the dice stays the same */const m=k.mark();k.vox=!f.was;lay(f);k.vox=true;k.cut(m)}
  {const r0=k.rnd;k.rnd=RNG(911);late=1;for(const f of F)if(f.late||f.redo)lay(f);late=0;
    if(F.some(f=>f.late)){// where he sat. he got down when nobody came to light the lamps, and took the dogs with him
      const LAC=0x6a2f28,OCH=0x9a7a45,CLAY=0xb9a684,o={vox:false};k.at(64.2,9,5.75,0,()=>{for(const[y,w,h,d,c]of[[0,2.3,.22,1.6,DK],[.22,2.0,.14,1.36,OCH],[.36,1.7,.40,1.12,LAC],[.76,2.0,.12,1.36,OCH],[.88,2.16,.12,1.48,DK]])k.box(0,y,0,w,h,d,c,1,o);
        for(let i=-3;i<=3;i++)k.box(i*.235,.40,.565,.17,.32,.03,i&1?OCH:0x4c6a60,1,o);/* two hollows where his feet were, the clay still pale */for(const g of[-1,1])k.box(g*.30,1.0,.12,.26,.025,.56,CLAY,1,o);k.box(.62,1.0,-.3,.3,.07,.2,CLAY,1,o);k.box(-.7,1.0,.35,.16,.09,.14,CLAY,1,o);
        // the board of flames that stood behind him
        const n=14,pt=(a,r)=>[Math.cos(a)*r*.98,2.05+Math.sin(a)*r*1.12,-.62];for(let i=0;i<n;i++){const a0=-.62+i/n*(PI+1.24),a1=-.62+(i+1)/n*(PI+1.24),m=(a0+a1)/2,z=.045;const c=hex(i&1?LAC:0x7d4230);for(const s of[1,-1]){const q=[pt(a0,.0),pt(a0,1.02),pt(a1,1.02),pt(a1,.0)].map(v=>[v[0],v[1],v[2]+s*z]);s>0?k.quad(q[0],q[1],q[2],q[3],c,4):k.quad(q[3],q[2],q[1],q[0],c,4);const t=[pt(a0,1.02),pt(m,i===4?1.12:1.34),pt(a1,1.02)].map(v=>[v[0],v[1],v[2]+s*z]);const b=hex(OCH);s>0?k.quad(t[0],t[1],t[1],t[2],b,4):k.quad(t[2],t[1],t[1],t[0],b,4)}}
        k.box(0,1.0,-.62,.5,1.1,.09,LAC,4,o);
        // the lamps, dry
        for(let i=0;i<5;i++)k.lathe(-.8+i*.4,.22,.74,[[.04,0],[.05,.05],[.11,.10],[.12,.13],[.08,.115],[.0,.11]],9,i===3?0x3a3532:0x6d6f6c,6,{})});G.addOb(64.2,9,5.6,1.05,3);G.addOb(63.4,9,5.6,.8,3);G.addOb(65,9,5.6,.8,3);
      for(const[x,a]of[[61.5,.25],[66.9,-.25]]){k.at(x,9,5.7,a,()=>{k.box(0,0,0,.95,.18,.8,DK,1,o);k.box(0,.18,0,.76,.34,.62,LAC,1,o);k.box(0,.52,0,.9,.1,.74,OCH,1,o);for(const[u,v]of[[-.16,.16],[.16,.16],[-.14,-.17],[.15,-.15]])k.box(u,.62,v,.12,.02,.15,CLAY,1,o)});G.addOb(x,9,5.7,.52,1)}}
    k.rnd=r0}
  function bridgeLight(f){ // taut strings strung between ridge and choir
    for(let i=0;i<=1;i++){const s=i?1:-1;k.box(s*1.9,f.y0-1.5,-.2,.6,5,.6,BRASS,6);k.box(s*1.9,f.y1-1.5,f.l+.2,.6,5,.6,BRASS,6)}
    // Keep the crest of each taut string inside the underside, even at midspan.
    for(let i=0;i<9;i++){const x=(i-4)*.4;k.tube([0,.25,.5,.75,1].map(t=>[x,f.y0-.08-Math.sin(t*PI)*.03,f.l*t]),.045,5,0xd9c48a,6)}
    // Keep the board tops between the stone lintel and the west landing, 8 mm apart.
    const n=Math.round(f.l/1.05),board=k.plank();for(let i=0;i<n;i++)k.box(0,f.y0-.09,f.l*(i+.5)/n,3.5,.094,.52,0x86705a,board,{vox:false,bot:true,j:.18});
    for(const s of[-1,1])for(let j=0;j<3;j++)k.tube(Array.from({length:13},(_,i)=>{const t=i/12;return[s*1.85,f.y0+.35+j*.5+(2*t-1)**2*(1.1+j*.55),f.l*t]}),.03,4,0xd9c48a,6)}

  if(!Q){C.build({k,R,F,AREAS,terr,samp,other,near,inF,yF});return}
  // ----- terrain
  {const st=1.6,x0=-76,z0=-172.8,nx=104,nz=180;const H=new Float32Array((nx+1)*(nz+1));for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)H[j*(nx+1)+i]=terr(x0+i*st,z0+j*st);/* no hill inside a room. pit: how far the room goes */for(const g of HID){const b=g.pit||g.bb,q=(v,o,r)=>Math[r]((v-o)/st);for(let j=q(b[2],z0,'floor');j<=q(b[3],z0,'ceil');j++)for(let i=q(b[0],x0,'floor');i<=q(b[1],x0,'ceil');i++)H[j*(nx+1)+i]=Math.min(H[j*(nx+1)+i],g.y-1.6)}const c=hex(0x6d6a74),c2=hex(0x59605e);
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const h=[H[j*(nx+1)+i],H[j*(nx+1)+i+1],H[(j+1)*(nx+1)+i+1],H[(j+1)*(nx+1)+i]];if(Math.max(...h)<-13)continue;const x=x0+i*st,z=z0+j*st;const q=.96+.08*hash2(i-10,j-38),cc=(h[0]>8?c:c2).map(v=>v*q);k.sub=9;k.quad([x,h[3],z+st],[x+st,h[2],z+st],[x+st,h[1],z],[x,h[0],z],cc,3);k.sub=1.7;const m=Math.min(...h);if(m>-13)k.vbox(x+st/2,Math.max(-14,m-3),z+st/2,st,Math.min(3,m+14),st)}}

  // ----- filler city
  function facade(k,x,y,z,w,h,d,A,R){ // windows, ribs and small pipes on the visible south, west and east faces
    const lvl=Math.floor((h-1.2)/2.7);const side=(rx,rz,ang,W)=>k.at(x+rx,y,z+rz,ang,()=>{const n=Math.max(1,Math.floor(W/1.9));for(let l=0;l<lvl;l++){const yy=h-2.3-l*2.7;if(yy<.3)break;for(let i=0;i<n;i++){if(R()<.22)continue;const xx=(i+.5)*W/n-W/2;const lit=R()<.2;const ww=.62,hh=1.15;k.box(xx,yy,.0,ww,hh,.05,lit?GLOW:0x191d2a,lit?8:.5,{vox:false,j:lit?.25:.1,sub:3});k.box(xx-ww/2-.07,yy-.1,.04,.14,hh+.2,.18,A.wall,0,{vox:false,sub:3});k.box(xx+ww/2+.07,yy-.1,.04,.14,hh+.2,.18,A.wall,0,{vox:false,sub:3});k.box(xx,yy+hh,.05,ww+.42,.17,.24,A.wall,0,{vox:false,sub:3});k.box(xx,yy-.18,.07,ww+.36,.12,.3,A.wall,0,{vox:false,sub:3});k.box(xx,yy,.04,.05,hh,.04,lit?0x2a2430:0x564238,.5,{vox:false,sub:3});if(lit&&R()<.6)k.lamp(xx,yy+.4,.7,GLOW,.9,4.5)}}});
    side(0,d/2,0,w);if(w>3)side(w/2,0,PI/2,d);/* the bell-founder's front has its own windows (below): these take their turn at the dice and are not put up */const own=x===15&&z===36.5,m=own&&k.mark();side(-w/2,0,-PI/2,d);if(own)k.cut(m)}
  // Reject distant floors before testing stairs one step at a time. Leave a centimetre for rounding.
  const placed=[];const lot=(x,z,w,d)=>{const e=1.15,hx=w/2+e+.01,hz=d/2+e+.01;
    for(const f of D){const bb=f.bb;if(x+hx<bb[0]||x-hx>bb[1]||z+hz<bb[2]||z-hz>bb[3])continue;if(late?f.was:f.late)continue;if(f.t==='s'){for(let t=0;t<=f.l;t+=1)if(Math.abs(f.x0+f.dx*t-x)<w/2+f.w+e&&Math.abs(f.z0+f.dz*t-z)<d/2+f.w+e)return false}else{const a=f.t==='c'?f.r:f.hw,b=f.t==='c'?f.r:f.hd;if(Math.abs(f.x-x)<w/2+a+e&&Math.abs(f.z-z)<d/2+b+e)return false}}for(const p of placed)if(Math.abs(p[0]-x)<(p[2]+w)/2+.1&&Math.abs(p[1]-z)<(p[3]+d)/2+.1)return false;return true};
  // a house in the way of what was laid late gives way to it, unless its roof ends well below a bridge
  const on=(f,x,z,w,d,top)=>{const e=1.2;if(f.br&&top<Math.min(f.y0??f.y,f.y1??f.y)-1.6)return false;if(f.t==='s'){for(let t=0;t<=f.l;t+=.8)if(Math.abs(f.x0+f.dx*t-x)<w/2+f.w+e&&Math.abs(f.z0+f.dz*t-z)<d/2+f.w+e)return true;return false}const a=f.t==='c'?f.r:f.hw,b=f.t==='c'?f.r:f.hd;return Math.abs(f.x-x)<w/2+a+e&&Math.abs(f.z-z)<d/2+b+e};
  // round the high places the roofs stay below the floor: a fight up there is seen against the sky
  const LOW=[[-35,-56,40,21],[-34,-8,23,22],[25,-54.5,24,18.5]];
  const keep=[[0,-100,34,14],[25,-54.5,17,16],[-35.5,54.5,16,16],[-37,-60,21,24]];
  const fill=(N,[X0,X1,Z0,Z1],keep,LOW)=>{for(let pass=0;pass<3;pass++)for(let i=0;i<N;i++){const w=lerp(3,[7,5.5,4][pass],R()),d=lerp(3,[6.5,5,4][pass],R()),x=lerp(X0,X1,R()),z=lerp(Z0,Z1,R());if(keep.some(q=>Math.abs(x-q[0])<q[2]&&Math.abs(z-q[1])<q[3]))continue;if(!lot(x,z,w,d))continue;let nd=1e9,ny=0,nf;for(const s of late?samples1(x,z):samples(x,z)){const q=hyp(s[0]-x,s[2]-z);if(q<nd){nd=q;ny=s[1];nf=s[3]}}if(nd>(late?9:13))continue;
    const o1=late?0:1,b=Math.min(terr(x-w/2,z+d/2,o1),terr(x+w/2,z+d/2,o1),terr(x,z,o1))-1.2;const c=Math.min(cap(x,z,w/2,d/2),late?cap(x,z,w/2,d/2,samp1):1e9,ny+lerp(3.5,8.5,R())*(nd<6?1:.8),...LOW.filter(q=>hyp(x-q[0],z-q[1])<q[2]+Math.max(w,d)*.7).map(q=>q[3]-R()*2.5));const H=c-b;const rh=Math.min(2.6,d*.42);const wallH=H-rh;if(wallH<2.4||c<-6)continue;placed.push([x,z,w,d]);const gone=!late&&F.some(f=>f.late&&on(f,x,z,w,d,c+.5))||c>cap(x,z,w/2,d/2,samp1)+.3,m0=gone&&k.mark();k.vox=!gone;
    const A=AREAS[nf.area];const wc=[A.wall,A.wall,0x857a78,0x6f7488][R()*4|0];const wm=R()<.5?1:0;k.sub=late?5:2.6;k.box(x,b,z,w,wallH,d,wc,wm);facade(k,x,late?Math.max(b,b+wallH-9.4):b,z,w,late?Math.min(wallH,9.4):wallH,d,A,R);k.sub=late?4.4:2.2;
    const rc=[TILE,TILE,TILE2,nf.area==='gallery'||nf.area==='choir'?TILE3:TILE2][R()*4|0];const y=b+wallH;const q=R();
    if(q<.14&&w<5.2){k.lathe(x,y,z,[[Math.max(w,d)*.64,-.25],[Math.max(w,d)*.36,rh*.7],[.05,rh*2]],8,rc,5,{cap:false,smooth:false});k.cyl(x,y+rh*1.9,z,.05,.02,1.1,5,BRASS,6)}else k.gable(x,y,z,w,d,rh,rc,{wall:wc,wm,alongX:w>=d});
    if(R()<.5){const px=x+(R()-.5)*w*.5,n=1+(R()*3|0);for(let j=0;j<n;j++)k.pipe(px+j*.36,y+rh*.25,z-d*.12,.15,rh*.9+1.1+j*.35,R()<.6?VERD:BRASS,{seg:8,foot:.3})}
    k.sub=1.7;k.vox=true;if(gone)k.cut(m0)}};
  fill(2600,[-54,54,-86,60],keep,LOW);
  // more roofs, along what was laid late
  if(samp1.length){const r0=k.rnd;k.rnd=RNG(4711);late=1;fill(1500,[-72,86,-128,76],G.FAR.keep,G.FAR.low);late=0;k.rnd=r0}
  G.houses=placed.length;
  // ----- shared props
  const column=(x,y,z,h,r,c=BONE,ob=1)=>{k.box(x,y,z,r*2.9,.35,r*2.9,c,0);k.lathe(x,y+.35,z,[[r*1.25,0],[r*1.3,.12],[r,.3],[r*.98,h*.5],[r*.88,h-.9],[r*1.1,h-.75],[r*1.35,h-.4]],14,c,0,{cap:false,vox:true});k.box(x,y+h-.1,z,r*3,.32,r*3,c,0);if(ob)G.addOb(x,y,z,r*1.45,h)};
  const banner=(x,y,z,w,h,c,ang=0)=>k.at(x,y,z,ang,()=>{k.box(0,.0,0,w+.4,.07,.07,0x3a3230,4,{vox:false});k.sub=.45;const cc=k.col(c,.12);k.face([-w/2,-h,0],[w,0,0],[0,h,0],cc,7,{sway:(u,v)=>(1-v)*.9,c2:cc.map(q=>q*.82)});k.sub=1.7});
  const crate=(x,y,z,s,a=0)=>k.at(x,y,z,a,()=>{k.box(0,0,0,s,s*.85,s,WOOD,4);k.box(0,s*.32,0,s*1.05,s*.1,s*1.05,0x4b3b33,4,{vox:false});G.addOb(...[k.P(0,0,0)].flatMap(p=>p),s*.62,s)});
  const barrel=(x,y,z,s=.45)=>{k.lathe(x,y,z,[[s*.8,0],[s,s*.9],[s*.8,s*2]],12,WOOD,4);k.lathe(x,y+s*.45,z,[[s*.96,0],[s*.98,.09]],12,0x3b3f4a,6,{cap:false});k.lathe(x,y+s*1.4,z,[[s*.95,0],[s*.93,.09]],12,0x3b3f4a,6,{cap:false});G.addOb(x,y,z,s,1)};
  const tree=(x,y,z,h,R2)=>{const r3=RNG(Math.round(x*7+z*13+900));const br=(p,d,l,r,n)=>{const q=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l];const m=[(p[0]+q[0])/2+(R2()-.5)*l*.22,(p[1]+q[1])/2,(p[2]+q[2])/2+(R2()-.5)*l*.22];k.tube([p,m,q],r,n>2?8:5,0x6b625f,11,{rf:n?t=>1-.42*t:t=>1-.74*t});if(!n)for(let i=0;i<2;i++){const a=r3()*TAU,s=i?.75:.22,v=[d[0]+Math.cos(a)*s,d[1]+.12,d[2]+Math.sin(a)*s],e=hyp(...v),L=l*(.55+r3()*.45),u=v.map(w=>w/e*L);k.tube([q,[q[0]+u[0]*.5,q[1]+u[1]*.5+(r3()-.4)*L*.14,q[2]+u[2]*.5],[q[0]+u[0],q[1]+u[1]-(r3()-.3)*L*.16,q[2]+u[2]]],r*.3,3,0x6b625f,11,{rf:t=>1-.9*t})}if(n>0){const c=n>2?3:2+(R2()<.45);for(let i=0;i<c;i++){const a=R2()*TAU,s=.45+R2()*.45;const v=[d[0]+Math.cos(a)*s,d[1]*.8+.12,d[2]+Math.sin(a)*s],e=hyp(...v);br(q,v.map(w=>w/e),l*(.62+R2()*.2),r*.58,n-1)}}};br([x,y-.2,z],[.08,1,.05],h*.36,h*.055,4);for(let i=0;i<5;i++){const a=i/5*TAU+R2();k.tube([[x,y+.35,z],[x+Math.cos(a)*.5,y+.08,z+Math.sin(a)*.5],[x+Math.cos(a)*1.1,y-.15,z+Math.sin(a)*1.1]],h*.03,5,0x6b625f,11,{rf:t=>1-.7*t})}G.addOb(x,y,z,.45)};
  const rubble=(x,y,z,n,s,c)=>{for(let i=0;i<n;i++){const a=R()*TAU,d=Math.sqrt(R())*s;const q=.15+R()*.35;k.at(x+Math.cos(a)*d,y-.05,z+Math.sin(a)*d,R()*3,()=>k.box(0,0,0,q*1.6,q,q*1.1,c,1,{vox:false,tp:.85}))}};
  // Keep the original three random samples per pot, including the glaze.
  const pots=(x,y,z)=>{let base;for(let i=0;i<3;i++){
    const r=.2+R()*.14,a=i?base+i*TAU/3+(R()-.5)*.14:(base=R()*TAU);
    k.jar(x+Math.cos(a)*.45,y,z+Math.sin(a)*.45,r,[0x8a5a48,0x5f7f86,0xa89272][i])
  }};
  // ----- 雾堤 quay
  {const bx=-4,bz=76;post(-8.6,0,72.6);post(.5,0,72.2);post(-6.3,0,67);post(-7.2,0,60.8,2.7);
    // moored skiff
    k.at(-9.4,-1.8,106.6,1.35,()=>{const n=11,hull=k.plank(),bench=k.plank(PI/2);for(let i=0;i<n;i++){const f=t=>{const s=Math.sin(PI*clamp(t,.02,.98))**.6;return[(t-.5)*7,s*1.05,.25+(2*t-1)**4*1.3]};const a=f(i/n),b=f((i+1)/n);for(const s of[-1,1]){const p=[[a[0],0,a[1]*.55*s],[b[0],0,b[1]*.55*s],[b[0],b[2]+.65,b[1]*s],[a[0],a[2]+.65,a[1]*s]];s>0?k.quad(...p,hex(0x5a4438),hull):k.quad(p[1],p[0],p[3],p[2],hex(0x5a4438),hull);const q=p.map(v=>[v[0],v[1]+.02,v[2]*.93]);s>0?k.quad(q[1],q[0],q[3],q[2],hex(0x6b5344),hull):k.quad(...q,hex(0x6b5344),hull)}k.quad([a[0],.08,a[1]*.55],[b[0],.08,b[1]*.55],[b[0],.08,-b[1]*.55],[a[0],.08,-a[1]*.55],hex(0x4d3a30),hull)}k.box(-1,.1,0,.3,.5,1.7,WOOD,bench,{vox:false});k.box(1.4,.1,0,.3,.5,1.5,WOOD,bench,{vox:false})});
    k.at(5,0,57,0,()=>{});// gate arch over quay stair
    k.arch(5,1.0,54.5,4.4,2.6,7.2,6.2,1.5,SL,1,{pt:.35,tc:BONE});for(let i=0;i<5;i++)k.pipe(3+i,7.2,54.5,.24,1.7+(2-Math.abs(i-2))*.75,VERD,{seg:10,foot:.6});
    crate(6.8,0,63.4,.9,.3);crate(7.1,0,62.2,.7,.8);barrel(-5,0,63.6);barrel(-4.1,0,64.0,.38);rubble(-1,0,79.5,7,1.2,SL);pots(-8,0,78.6)}
  // ----- 沉渠 canal
  {for(const[x,z]of[[-17,60.2],[-13,60.2],[-9,60.2],[-5,60.2]]){k.at(x,-6,z,0,()=>k.arch(0,0,-.8,2.6,2,4,4.1/* its top stays under the water (-1.75): a hand above it, it was a pale plank afloat */,1.2,0x5b7a78,1,{seg:8}))}for(let i=0;i<9;i++){const a=i/9*TAU+.2;if(Math.abs(Math.sin(a)+1)<.25||Math.cos(a)<-.8)continue;const x=17.5+Math.cos(a)*10,z=70.5+Math.sin(a)*10,h=2+R()*3;if(hyp(x-15,z-60.4)<3.4||hyp(x-7.4,z-68)<3.6)continue;column(x,-6.5,z,h,.42,0x7d9a94)}
    for(const[x,z]of[[-16,66],[-5,62],[9,73],[20,64],[-20,74]]){for(let j=0;j<6;j++){const a=R()*TAU,h=.5+R()*1.2;k.tube([[x+Math.cos(a)*.2,-6.6,z+Math.sin(a)*.2],[x+Math.cos(a)*.35,-6.4+h*.6,z+Math.sin(a)*.35],[x+Math.cos(a)*.65,-6.4+h,z+Math.sin(a)*.65]],.05,5,0x5f9f94,10);k.lathe(x+Math.cos(a)*.65,-6.45+h,z+Math.sin(a)*.65,[[.02,-.05],[.13,.03],[.1,.16],[.02,.2]],7,0x66ffd8,8,{cap:false})}k.lamp(x,-5.4,z,0x50e8c8,1.5,8)}}
  // ----- 沉市 market
  {const stall=(x,z,a,c)=>k.at(x,2,z,a,()=>{for(const sx of[-1,1])for(const sz of[-1,1])k.box(sx*1.35,0,sz*.8,.12,sz>0?2.15:2.6,.12,WOOD,4,{vox:false});k.box(0,.0,0,2.7,.85,1.3,WOOD,4);k.sub=.6;for(let i=0;i<6;i++){const u=(i-3)*.5;const cc=k.col(i===0||i===5?c:0xa89a82,.06);k.quad([u,2.1-.0,1.15],[u+.5,2.1,1.15],[u+.5,2.68,-1],[u,2.68,-1],cc,7,(q,t)=>.06);k.quad([u,1.82,1.17],[u+.5,1.82,1.17],[u+.5,2.1,1.15],[u,2.1,1.15],cc,7,(q,t)=>(1-t)*.25)}k.sub=1.7;for(let i=0;i<6;i++){const s=.12+R()*.1;k.lathe(-1.1+i*.42,.85,(R()-.5)*.7,[[s*.6,0],[s,s],[s*.5,s*2.1]],8,[0x9a5a42,0x6d8a7c,0xb39a62][i%3],9)}const p=k.P(-.7,0,0),q=k.P(.7,0,0);G.addOb(...p,.85,2);G.addOb(...q,.85,2)});
    stall(-8,38.4,.12,0x8a5630);stall(9.6,49.2,PI+.35,0x3f6f7d);stall(-8.8,46.5,1.35,0x8c6a2f);stall(8.6,40.2,-1.2,0x55606a);
    // drowned fountain
    k.lathe(-5.2,2,50.6,[[1.5,0],[1.55,.55],[1.3,.6],[1.25,.3]],18,BONE,0,{cap:false,smooth:false,vox:true});k.lathe(-5.2,2.3,50.6,[[1.27,0]],18,0x4a6a70,6,{});k.lathe(-5.2,2.1,50.6,[[.3,0],[.2,.8],[.7,1.15],[.75,1.25]],12,BONE,0);G.addOb(-5.2,2,50.6,1.6,1.5);
    post(-11,2,42.4);post(11,2,38.4);post(-3.3,2,35.4);post(3.3,2,35.4);post(3.9,2,52);for(let i=0;i<4;i++)banner(-11.6+i*.02,7.2,36+i*2.1,1.3,2.8+R(),[RED,0xb9ab95][i%2],PI/2);
    barrel(10.8,2,51.2);barrel(9.9,2,51.7,.4);pots(-10.9,2,35);pots(11,2,45);rubble(3,2,40,6,1,S0);
    // the bell-founder's house: timbers, shutters and a shop sign on the long wall that faces the square
    k.at(11.83,2,36.25,-PI/2,()=>{const TB=0x4a3428,W=6.4,o={vox:false};k.box(0,0,.02,W,.62,.16,DK,1);for(const y of[2.0,3.78])k.box(0,y,.03,W+.1,.17,.12,TB,4,o);for(const x of[-3.12,-1.05,1.05,3.12])k.box(x,.6,.03,.17,3.3,.1,TB,4,o);for(const[x0,x1]of[[-1.0,-.0],[1.0,.0]])k.tube([[x0,2.15,.06],[x1,3.76,.06]],.075,4,TB,4);
      for(const x of[-2.1,2.1]){k.box(x,2.42,.03,.72,1.06,.05,x<0?GLOW:0x191d2a,x<0?8:0,{vox:false,sub:3,j:.12});k.box(x,2.42,.06,.05,1.06,.05,TB,4,o);k.box(x,2.9,.06,.72,.05,.05,TB,4,o);k.box(x,2.28,.1,1.0,.11,.3,TB,4,o);k.box(x,3.49,.06,.94,.12,.16,TB,4,o);for(const s of[-1,1]){k.at(x+s*.56,2.42,.1,s*.32,()=>{k.box(0,0,0,.4,1.08,.06,0x4c6b66,4,o);for(const h of[.16,.8])k.box(0,h,.04,.36,.07,.03,0x3a5450,4,o)})}}
      k.box(-2.1,.0,.04,1.12,1.92,.1,TB,4,o);for(let i=0;i<4;i++)k.box(-2.46+i*.24,.06,.1,.225,1.74,.06,0x6b3f2e,4,o);for(const h of[.36,1.3])k.box(-2.1,h,.15,.96,.08,.04,0x2f333c,6,o);k.lathe(-1.78,.9,.18,[[.001,0],[.05,.02],[.05,.06],[.001,.08]],8,BRASS,6);k.box(-2.1,-.02,.42,1.4,.16,.7,DK,1);
      k.tube([[.3,3.3,.05],[.3,3.42,.6],[.3,3.42,1.15]],.035,5,0x2f333c,6);for(const z of[.62,1.06])k.box(.3,3.02,z,.02,.4,.02,0x2f333c,6,o);k.lathe(.3,2.32,.84,[[.36,0],[.365,.04],[.3,.12],[.24,.34],[.21,.52],[.12,.64],[.03,.7]],16,0x9a7a40,6,{cap:false});
      k.pipe(3.3,0,.14,.09,3.9,VERD,{seg:8,foot:.14});k.lamp(-2.1,2.9,.9,GLOW,1,5)});
    // great stair arches
    k.arch(0,2.1,33.9,5,3,7.6,6.2,1.1,BONE,1,{pt:.3});for(const s of[-1,1]){k.box(s*3.5,11,15.2,1.3,3.2,1.3,BONE,1);k.box(s*3.5,14.2,15.2,1.6,.25,1.6,BONE,0);k.pipe(s*3.5,14.4,15.2,.3,2.6,BRASS,{seg:12,foot:.7});G.addOb(s*3.5,12,15.2,.8)}for(const s of[-1,1])for(let i=0;i<3;i++)k.pipe(s*(2.3+i*.62),8.3,33.9,.24,2.9-i*.6,BRASS,{seg:10,foot:.6});
    for(const s of[-1,1]){post(s*4.1,7,24.6);}}
  // ----- 漂布巷 dyers
  {for(const[x,z,c]of[[20.6,32.2,RED],[26.8,28.3,0x2f6fb4],[21,24.3,0xc08a2e],[24,23.7,0x4c7d6a]]){k.lathe(x,5,z,[[1.05,0],[1.2,.5],[1.18,1],[1.02,1.02],[1,.8]],16,WOOD,4,{cap:false,vox:true});k.lathe(x,5.82,z,[[1.02,0]],16,c,9,{});k.lathe(x,5.3,z,[[1.2,0],[1.22,.1]],16,0x3b3f4a,6,{cap:false});G.addOb(x,5,z,1.25,1.2)}
    for(let r=0;r<4;r++){const z=33.6-r*3.5;for(const s of[-1,1])k.box(24+s*5.9,4.6,z,.16,5.2,.16,WOOD,4,{vox:false});k.tube([[18.1,9.7,z],[21,9.35,z],[24,9.25,z],[27,9.35,z],[29.9,9.7,z]],.035,4,0x5a4a3c,4);for(let i=0;i<6;i++){if(R()<.25||r<2&&i>2)continue;banner(19.3+i*1.85,9.3,z,1.35,1.6+R()*1,[RED,0x9a7a45,0x3c6a94,0xc7b8a0,0x6a3a48,0x4c8a7a][(i+r*2)%6])}}
    post(26.4,2,45.4);post(58.3,9,16.5);post(68.6,9,7);post(29,5,28,2.7);crate(69.6,9,17.4,.8,.4);pots(20.5,2,45.4);barrel(25.6,2,40.7)}
  // ----- 校音庭 hub: ring of tuning bars
  {for(let i=0;i<14;i++){const a=(i+.5)/14*TAU;const x=Math.cos(a)*10.7,z=4+Math.sin(a)*10.7;if(Math.abs(x)<3.6||Math.abs(z-4)<6.6||z>10||(x>0&&z<1&&z>-6))continue;const h=2.6+((i*5)%7)*.42;k.box(x,12,z,.95,.5,.95,BONE,0,{vox:false});k.at(x,12.5,z,PI/2-a,()=>{k.box(0,0,0,.6,h,.2,BRASS,6);k.box(0,h*.22,0,.72,.1,.3,0x4a3f3a,6,{vox:false});k.box(0,h*.78,0,.72,.1,.3,0x4a3f3a,6,{vox:false})});G.addOb(x,12,z,.45,4)}
    // flush tuning dial, kept dark so it never reads as an attack marker
    for(let i=0;i<48;i++){const a=i/48*TAU,l=i%4?.34:.8,w=i%4?.03:.055,c=Math.cos(a),s=Math.sin(a),P=(q,t)=>[c*q-s*t,12.07,4+s*q+c*t];k.quad(P(6.3-l,w),P(6.3,w),P(6.3,-w),P(6.3-l,-w),hex(0x4e463c),0)}
    for(let r of[2.2,6.4]){const n=Math.round(r*14);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;const P=(t,q)=>[Math.cos(t)*q,12.075,4+Math.sin(t)*q];k.quad(P(a,r),P(b,r),P(b,r+.1),P(a,r+.1),hex(0x4e463c),0)}}
    post(-12.6,12,9.4);post(11.4,12,9.5);post(-4.7,12,-5.9,3);post(4.7,12,-5.9,3);
    for(const s of[-1,1]){k.box(s*6.4,14,-11.2,1.4,1.3,1.4,BONE,0);tuner(s*6.4,15.3,-11.2,s)}
    crate(-12.4,12,-1.4,.8,.5);barrel(-11.4,12,-1.5)}
  function tuner(x,y,z,s){ // kneeling statue holding a pitch bar
    k.lathe(x,y,z,[[.62,0],[.58,.35],[.36,1.0],[.3,1.25],[.33,1.4],[.16,1.62]],12,BONE,0,{cap:false,vox:true});k.lathe(x,y+1.6,z,[[.1,0],[.21,.12],[.23,.3],[.12,.47],[.01,.5]],10,BONE,0,{cap:false});k.lathe(x,y+1.86,z,[[.62,0],[.1,.24],[.01,.3]],14,BONE,0,{cap:false});k.box(x+s*.42,y+.2,z+.3,.1,2.9,.1,BRASS,6,{vox:false});k.box(x+s*.42,y+2.4,z+.3,.5,.1,.1,BRASS,6,{vox:false});for(const q of[-.2,.2])k.box(x+s*.42+q,y+2.4,z+.3,.09,1,.09,BRASS,6,{vox:false})}
  // ----- great door and 千管廊
  // the wall stops under the bridge of strings that crosses it; its pipes stand on a ledge in front, clear of whoever walks up there
  {k.arch(0,14,-17.4,5.4,3.1,15,7.85,1.5,DK,1,{pt:.4,tc:BONE});for(let i=0;i<13;i++){const q=Math.abs(i-6);if(q<1)continue;k.pipe((i-6)*1.05,22,-14.85,.36,2.5+q*.42,i%2?BRASS:VERD,{seg:12,foot:.9})}k.box(0,22,-14.75,1.5,4.6,1,BONE,0);k.lathe(0,26.6,-14.75,[[1,0],[.7,.6],[.12,1.8]],8,BRASS,6,{cap:false});
    {const r0=k.rnd;k.rnd=RNG(177);k.box(0,21.5,-15.5,14.4,.5,2.3,DK,1,{bot:true});k.box(0,21.94,-14.42,14.7,.1,.2,BONE,0,{vox:false});for(const x of[-6.6,-3.9,3.9,6.6]){k.box(x,20.9,-15.75,.6,.6,1.8,DK,1,{vox:false,bot:true});k.box(x,20.3,-16.1,.5,.6,1.1,DK,1,{vox:false,bot:true})}k.rnd=r0}
    for(const s of[-1,1]){for(let i=0;i<4;i++){const z=-19.5-i*3;column(s*5.6,14,z,5.6,.4,DK);for(let j=0;j<3;j++)k.pipe(s*(7.5+(j%2)*.3),13,z-1.5+(j-1)*.8,.3,7+((i+j)%3)*1.2,j%2?VERD:BRASS,{seg:10,vox:true})}
      for(let i=0;i<9;i++){const z=-39.6-i*1.15,off=s<0?i<2:i>4,m=off&&k.mark();/* a road goes through the row here: these take their turn at the dice and are not put up */k.pipe(s*11.4,18,z,.42,7.5+Math.sin(i*.9)*2.6,i%2?BRASS:VERD,{seg:12,vox:!off});if(off)k.cut(m)}post(s*8.4,20,-40,2.8);post(s*3.9,14,-28.6);post(s*9.6,26,-58,2.8);post(s*4.7,26,-64.2,3)}
    // fan of pipes between side stairs
    for(let i=0;i<9;i++){const q=Math.abs(i-4),off=q<2,m=off&&k.mark();k.pipe((i-4)*1.0,20,-50.6-.12*q,.4,5.6-q*.55,i%2?VERD:BRASS,{seg:12,vox:!off});if(off)k.cut(m)}/* the three in the middle, and what they stand against, are in pair_map.js and pair.js */{const m=k.mark();k.vox=false;k.box(0,19,-52.5,9.6,6.6,2.4,DK,1);k.vox=true;k.cut(m)}
    for(const s of[-1,1])for(let i=0;i<3;i++)banner(s*(9.9),31.5-i*0,-60.5+i*2.4-.9,1.5,3.6,0x5c2a30,PI/2)}
  // ----- 唱诗阁 choir
  {const r2=RNG(5);tree(22,12,-10.5,5.2,r2);tree(28.6,12,-5,4.4,r2);k.lathe(25,12,-8,[[2.1,0],[2.15,.4],[1.9,.45],[1.85,.2]],20,0xb7bccb,0,{cap:false,smooth:false});k.lathe(25,12.24,-8,[[1.88,0]],20,0x3c5a72,6,{});G.addOb(25,12,-8,2.2,1);
    for(let i=0;i<5;i++)for(const s of[-1,1]){const x=25+s*6.9,z=-13+i*2.5;if(s>0&&Math.abs(z+6)<2.4)continue;if(s<0&&z>-8.5&&z<-3.5)continue;column(x,12,z,3.2,.2,0xc3c8d6,0)}
    // nave: side walls with lancets of cold glass, no roof so it reads from above
    for(const s of[-1,1])for(let i=0;i<6;i++){const z=-24.5-i*3.5;if(s<0&&i===2){/* the side door stands where the way to it runs */k.at(25+s*7.4,18,-29.1,PI/2,()=>k.arch(0,0,0,2.8,2.3,3.6,5.6,.9,0xb7bccb,1,{pt:.5}));continue}const off=s<0&&i===1,m0=off&&k.mark();k.vox=!off;k.at(25+s*7.4,18,z,s>0?-PI/2:PI/2,()=>{k.box(0,0,0,3.5,1.3,.9,0xb7bccb,1);k.box(-1.35,1.3,0,.8,5.2,.9,0xb7bccb,1);k.box(1.35,1.3,0,.8,5.2,.9,0xb7bccb,1);k.box(0,5.6,0,2,.9,.9,0xb7bccb,1);for(let a=0;a<3;a++)for(let b=0;b<6;b++)k.box((a-1)*.62,1.35+b*.71,0,.56,.65,.08,[0x4f7fae,0x6fa0b4,0x6f6a9c,0x46848e,0x9fb0be][(a*2+b*3+i)%5],8,{vox:false,j:.3,sub:3});k.lamp(0,3.6,1.3,0x86a4c4,.8,7)});
        k.box(25+s*8.5,14,z-1.75,1.6,7.6,.9,0xa7acbd,1);k.box(25+s*8.2,21.5,z-1.75,1,1.6,.7,0xa7acbd,1,{tp:.6});k.vox=true;if(off)k.cut(m0)}
    {const r0=k.rnd;k.rnd=RNG(313);/* what is left of the wall on both sides of that door */const C=0xb7bccb;k.box(17.6,18,-26.775,.9,6.5,1.05,C,1);k.at(17.6,18,-32.075,PI/2,()=>{k.box(0,0,0,2.35,1.3,.9,C,1);for(const q of[-1,1])k.box(q*.89,1.3,0,.57,5.2,.9,C,1);k.box(0,5.6,0,1.21,.9,.9,C,1);for(let a=0;a<2;a++)for(let b=0;b<6;b++)k.box((a-.5)*.61,1.35+b*.71,0,.56,.65,.08,[0x4f7fae,0x6fa0b4,0x6f6a9c,0x46848e,0x9fb0be][(a*2+b*3+1)%5],8,{vox:false,j:.3,sub:3});k.lamp(0,3.6,1.3,0x86a4c4,.8,7)});k.box(16.5,14,-32.1,1.6,7.6,.9,0xa7acbd,1);k.box(16.8,21.5,-32.1,1,1.6,.7,0xa7acbd,1,{tp:.6});k.rnd=r0}
    for(const s of[-1,1])for(let i=0;i<5;i++)column(25+s*4.3,18,-25.8-i*3.7,6,.36,0xc3c8d6);
    for(const s of[-1,1]){k.box(25+s*5.1,17,-22.9,5.2,4.2,1.1,0xb7bccb,1);k.box(25+s*3,17,-22.9,1.3,6.4,1.3,0xb7bccb,1);k.lathe(25+s*3,23.4,-22.9,[[.9,0],[.5,.9],[.05,2.4]],8,TILE3,5,{cap:false,smooth:false})}
    for(let i=0;i<4;i++)for(const s of[-1,1]){if(i===1&&s<0)continue;k.at(25+s*2.4,18,-28-i*3.2,0,()=>{k.box(0,0,0,1.9,.45,.42,WOOD,4);k.box(0,.0,.3,1.9,.95,.1,WOOD,4,{vox:false});G.addOb(...k.P(-.5,0,.1),.5,.8);G.addOb(...k.P(.5,0,.1),.5,.8)})}
    // apse: ring of tall panels with a broken rose
    for(let i=0;i<21;i++){const a=PI+(i+.5)/21*PI;const x=25+Math.cos(a)*13.6,z=-54.5+Math.sin(a)*13.6;k.at(x,17,z,-a-PI/2,()=>{k.box(0,0,0,2.05,2.4,.8,0xb7bccb,1);k.box(-.85,2.4,0,.42,6.5+Math.sin(i/16*PI)*3,.8,0xb7bccb,1);if(i%4!==1)for(let b=0;b<7+(Math.sin(i/16*PI)*3|0);b++)for(let c=0;c<2;c++)k.box((c-.25)*.62+.1,2.5+b*.86,0,.58,.8,.08,[0x4f7fae,0x6f6a9c,0x6fa0b4,0xa08a86,0x46848e][(b*2+c+i)%5],8,{vox:false,j:.3,sub:3});k.box(0,8.8+Math.sin(i/16*PI)*3,0,2.05,.5,.9,0xb7bccb,1);k.lamp(0,4.5,1.5,0x8ca6c4,.75,8)})}
    // a seam runs round the floor, stitch by stitch
    for(const[r,l,g]of[[11.3,.5,.34],[11.05,.5,.34],[6.2,.34,.3]]){const n=Math.round(r*TAU/(l+g));for(let i=0;i<n;i++){const a=i/n*TAU,b=a+l/r,p=(t,q)=>[25+Math.cos(t)*q,18.07,-54.5+Math.sin(t)*q];k.quad(p(a,r),p(b,r),p(b,r+.07),p(a,r+.07),hex(0x767c88),0)}}
    post(21,12,-3.2);post(29.4,12,-13);post(17.8,18,-23.2+0,2.7,ICE);post(33.6,18,-46,2.8,ICE,1)}
  const runner=(x,y,z0,z1,w,c)=>{const n=Math.max(1,Math.round(Math.abs(z1-z0)/1.3));for(let i=0;i<n;i++){const a=lerp(z0,z1,i/n),b=lerp(z0,z1,(i+1)/n);const wv=t=>hash2(t*7|0,3)*.05;k.quad([x-w/2+wv(i),y,a],[x+w/2+wv(i+9),y,a],[x+w/2+wv(i+10),y,b],[x-w/2+wv(i+1),y,b],k.col(c,.05),7);for(const s of[-1,1])k.quad([x+s*(w/2-.13)-.045,y+.006,a],[x+s*(w/2-.13)+.045,y+.006,a],[x+s*(w/2-.13)+.045,y+.006,b],[x+s*(w/2-.13)-.045,y+.006,b],hex(0xb08d4a),7)}};
  runner(25,18.09,-23.2,-46,2,0x63262a);runner(0,14.09,-17.5,-28.6,2.6,0x5a2228);runner(0,26.09,-59,-63.6,3,0x5a2228);
  // ----- 藏谱塔 tower: shelves of scores around open steps
  {k.cyl(38,8,-33.8,2.2,2,20,12,0x8f93ad,1,{smooth:false,vox:true});k.lathe(38,28,-33.8,[[2.9,-.3],[1.7,2.4],[.1,6.5]],12,TILE3,5,{cap:false,smooth:false});for(let i=0;i<6;i++){const a=PI*.15+i*.45;}
    for(let i=0;i<4;i++)k.at(41.3,12+i*0,-9-i*3,-PI/2,()=>{});for(const[x,y,z,a]of[[40.3,12,-5.2,-PI/2],[35.9,17,-19,PI/2]])k.at(x,y,z,a,()=>{k.box(0,0,0,2.2,2.5,.55,WOOD,4);for(let r=0;r<4;r++)for(let i=0;i<10;i++)if(R()<.85)k.box(-.92+i*.2,.15+r*.6,.27,.14,.3+R()*.17,.12,[0x7a2f30,0x9a8a5c,0x3d5a66,0xb7a98e][R()*4|0],0,{vox:false,sub:3});G.addOb(...k.P(-.5,0,0),.45);G.addOb(...k.P(.5,0,0),.45)});post(35.5,12,-8);post(41.6,21,-26.4,2.6);post(36.2,17,-15.8,2.6)}
  // ----- 风箱坊 bellows works
  {const bell=(x,z,s,a)=>k.at(x,1,z,a,()=>{for(let i=0;i<5;i++){const w=3.4*s,y=.35+i*.62*s;k.box(0,y,0,w*(i%2?.86:1),.3*s,2.3*s*(i%2?.84:1),0x6a4438,0,{vox:false});k.box(0,y+.3*s,0,w*(i%2?1:.86),.3*s,2.3*s*(i%2?1:.84),0x54352d,0,{vox:false})}k.box(0,.0,0,3.8*s,.36,2.7*s,WOOD,4);k.box(0,.35+5*.62*s,0,3.8*s,.3,2.7*s,WOOD,4);for(const q of[-1,1])k.box(q*1.7*s,0,0,.24,4.4*s,.24,0x3b3f4a,6,{vox:false});k.vbox(0,0,0,3.4*s,3.4*s,2.2*s);G.addOb(...k.P(-1*s,0,0),1.35*s);G.addOb(...k.P(1*s,0,0),1.35*s)});
    bell(-40,36.2,1,.0);bell(-28.4,24,.95,.0);
    k.box(-41,1,29,3.2,4.4,4,0x5c4a48,1);k.at(-39.3,1,29,PI/2,()=>{k.arch(0,0,.0,1.7,1,2.6,2.9,.5,0x5c4a48,1,{seg:8});k.box(0,.1,-.05,1.6,1.5,.1,0xff6a22,8,{vox:false})});k.lamp(-38.3,2,29,0xff7a30,3.4,12);G.addOb(-41,1,29,2.2);k.cyl(-41.4,5,29,.8,.62,7,12,0x5c4a48,1,{vox:true});
    for(let i=0;i<6;i++){const x=-41.5+i*2.9,off=i===2||i===3,m=off&&k.mark();/* nor on the stair */k.pipe(x,0,19.2,.55,8+((i*3)%4)*.9,i%2?VERD:BRASS,{seg:14,vox:!off});if(off)k.cut(m)}
    k.tube([[-38.8,7,.2],[-38.8,11.5,.2],[-34,12.6,.2],[-29.4,11.5,.2],[-29.4,5,.2]],.42,12,VERD,6);k.tube([[-24.6,1.2,28],[-24.6,6,28],[-24.6,7,29.5],[-24.6,7,37],[-24.6,1,38]],.36,12,BRASS,6);
    post(-30.2,6,10.6);post(-26,1,38.2);post(-42,1,38.6);post(-31,1,40.4,2.8);post(-37,1,40.4,2.8);post(-19.5,12,9);post(-36,1,20.9);crate(-30.5,6,1.6,1,.3);crate(-31.6,6,1.4,.7,.9);barrel(-26.4,1,36.8);barrel(-27.2,1,37.6,.4);
    for(let i=0;i<16;i++){const a=i/16*TAU+.1,x=-35.5+Math.cos(a)*14,z=54.5+Math.sin(a)*14;if([[-34,41],[-38.6,68],[-31,67.4]].some(q=>hyp(x-q[0],z-q[1])<3.2))continue;if(Math.sin(a)>.2)k.box(x,-1,z,1,3.0,1,0x7c6a66,1);else k.pipe(x,-1,z,.55,i<2||i===9||i===10?7+((i*5)%4):1.95+((i*5)%4)*.09/* cut off level with the floor: the lens hangs right over them */,i%2?VERD:BRASS,{seg:14,vox:true})}
    k.lathe(-35.5,1.05,54.5,[[3.4,0],[3.4,.03]],24,0x3b3f4a,6,{});for(let i=0;i<6;i++)k.box(-35.5,1.08,54.5-2.5+i,6*Math.sqrt(1-((i-2.5)/3.2)**2),.05,.14,0x23262f,6,{vox:false})}
  // ----- 塔脊 ridge
  {for(let i=0;i<7;i++){const a=PI*.75+i*.36;k.pipe(-34+Math.cos(a)*11.7,16,-8+Math.sin(a)*11.7,.5,10+((i*3)%5)*.8,i%2?VERD:BRASS,{seg:14,vox:true})}post(-24.6,22,-4.4,2.6,ICE);post(-24.4,22,-20.4,2.6,ICE);post(-13.4,21,-34.6,2.6,ICE);{const Y=22.07,M=0x656a77,ring=(r,w)=>{const n=Math.round(r*9);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=(t,q)=>[-34+Math.cos(t)*q,Y,-8+Math.sin(t)*q];k.quad(p(a,r),p(b,r),p(b,r+w),p(a,r+w),hex(M),0)}};ring(9.5,.12);ring(9.2,.05);ring(3.1,.09);
    // nine mats for nine days of mourning, only their outlines left in the stone
    for(let i=0;i<9;i++){const a=i/9*TAU+.2,c=Math.cos(a),s=Math.sin(a),p=(q,t)=>[-34+c*q-s*t,Y,-8+s*q+c*t],bar=(q0,q1,t0,t1)=>k.quad(p(q0,t0),p(q0,t1),p(q1,t1),p(q1,t0),hex(M),0);bar(5.4,7.6,-.8,-.72);bar(5.4,7.6,.72,.8);bar(5.4,5.48,-.8,.8);bar(7.52,7.6,-.8,.8)}}for(let i=0;i<4;i++)banner(-36.3+i*1.5,21.3,3.2+Math.abs(i-1.5)*-.3,1.1,3.4,0x35506f)}
  // ----- 万籁 the organ: towers, flats and case, silent
  {const z=-149,y0=40;k.box(0,y0-14,z-3,66,18,9,DK,1);k.box(0,y0+4,z-1.5,60,3,6,0x3b3142,4);k.box(0,y0+7,z-1.5,62,.6,7,BRASS,6);
    const tower=(x,w,h,n,rr)=>{k.lathe(x,y0+7,z+1.2,[[w*.62,0],[w*.72,.8],[w*.66,1.6]],16,0x4a3b4d,4,{vox:true});for(let i=0;i<n;i++){const a=PI*(.08+.84*i/(n-1)),q=Math.abs(i-(n-1)/2);k.pipe(x+Math.cos(a)*w*.5,y0+8.4,z+1.2+Math.sin(a)*w*.5,rr,h-q*h*.045,(i&1)?0xc7a96c:0xa9a79a,{seg:16,foot:rr*4})}const yt=y0+8.4+h+1;k.lathe(x,yt-1.2,z+1.2,[[w*.66,0],[w*.8,.7],[w*.8,1.3],[w*.55,1.9]],16,0x4a3b4d,4,{});k.lathe(x,yt+.7,z+1.2,[[w*.5,0],[w*.32,w*.55],[w*.1,w*.95],[.05,w*1.9]],12,BRASS,6,{cap:false});k.box(x,y0+7,z-3.4,w*1.35,h+2.5,3,0x3b3142,4)};
    const flat=(x0,x1,h0,h1,n)=>{for(let i=0;i<n;i++){const t=(i+.5)/n,x=lerp(x0,x1,t),h=lerp(h0,h1,t)+Math.sin(t*PI)*-2.2;k.pipe(x,y0+8,z+1,Math.abs(x1-x0)/n*.44,h,(i&1)?0xb99a60:0x9a9b92,{seg:12})}const w=Math.abs(x1-x0),x=(x0+x1)/2;k.box(x,y0+7,z-3.4,w,Math.max(h0,h1)+3,3,0x3b3142,4);const n2=8;for(let i=0;i<n2;i++){const a=i/n2,b=(i+1)/n2,g=t=>y0+9.2+lerp(h0,h1,t)-Math.sin(t*PI)*2.2;k.quad([lerp(x0,x1,a),g(a),z+1.6],[lerp(x0,x1,b),g(b),z+1.6],[lerp(x0,x1,b),y0+11+Math.max(h0,h1),z+1.6],[lerp(x0,x1,a),y0+11+Math.max(h0,h1),z+1.6],hex(0x4a3b4d),4)}};
    tower(0,7.5,34,9,.95);tower(-15,6,25,7,.95);tower(15,6,25,7,.95);tower(-27.5,5.4,31,7,.85);tower(27.5,5.4,31,7,.85);flat(-11.6,-4.4,17,24,9);flat(4.4,11.6,24,17,9);flat(-24.4,-18.3,24,17,7);flat(18.3,24.4,17,24,7);
    for(let i=0;i<10;i++){const a=i/10*TAU+.31;if(Math.abs(Math.sin(a))>.93)continue;const x=Math.cos(a)*14,zz=-131+Math.sin(a)*14;k.pipe(x,41,zz,.6,Math.sin(a)>.2?4.2:9+((i*3)%4)*1.3,i%2?VERD:BRASS,{seg:14,vox:true})}}
  // the arena floor: a rose of slabs, a five-line staff bent into a ring, and candles left for the silence
  {const cx=0,cz=-131,Y=44.07;const band=(r,w,c,m=0)=>{const n=Math.round(r*12);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,q)=>[cx+Math.cos(t)*q,Y,cz+Math.sin(t)*q];k.quad(P(a,r),P(b,r),P(b,r+w),P(a,r+w),hex(c),m)}};
    for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,m=(a+b)/2,P=(t,q,y=Y-.01)=>[cx+Math.cos(t)*q,y,cz+Math.sin(t)*q];k.quad(P(a,1.1),P(b,1.1),P(b,3),P(a,3),k.col(i%2?0x5d5358:0x8e8272,.05),1);k.quad(P(a,3.05),P(m,4.7),P(b,3.05),P(b,3.04),k.col(i%2?0x6f4a3c:0x4c4650,.05),0)}
    band(1,.1,0x3d3630);band(4.8,.12,0x3d3630);band(6.35,.09,0x453d36);band(8.3,.09,0x453d36);band(9.2,.16,0x3d3630);
    // names cut in the ring, four to a column, the way they are cut in the bell
    for(let i=0;i<64;i++)for(let r=0;r<4;r++){const h=(i*31+r*17)%23;if(h<3)continue;const a=i/64*TAU,q=6.72+r*.42,c=Math.cos(a),s=Math.sin(a),st=(u,v,w,l)=>{const P=(U,V)=>[cx+c*(q+V)-s*U,Y+.004,cz+s*(q+V)+c*U];k.quad(P(u-w/2,v),P(u+w/2,v),P(u+w/2,v+l),P(u-w/2,v+l),hex(h>19?0x6a3a22:0x3d3630),0)};st(0,.09,.3,.036);if(h%4!==1)st(0,-.05,.22,.034);st(h%3?.03:-.07,-.1,.04,.24);if(h%5>1)st(-.11,-.1,.034,.13);if(h%7>2)st(.12,-.08,.034,.15)}
    for(const[x,z,r]of[[0,-140.2,4.7],[4.4,-140.3,4.1],[-4.4,-140.3,4.1],[8.4,-141.6,2.6],[-8.4,-141.6,2.6],[0,-145,6]])G.addOb(x,44,z,r,9);
    tuner(-12,44,-135.6,-1);tuner(12,44,-135.6,1);G.addOb(-12,44,-135.6,.7);G.addOb(12,44,-135.6,.7)}
  const candles=(x,y,z,n=6,s=.42)=>{for(let i=0;i<n;i++){const a=i*2.4+x,r=s*Math.sqrt((i+.4)/n),h=.12+R()*.34,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;k.lathe(px,y+.02,pz,[[.085,0],[.062,.05],[.055,h]],7,0xc9b994,9,{j:.05});k.lathe(px,y+h+.03,pz,[[.02,0],[.034,.05],[.002,.16]],6,0xe08a38,8,{cap:false,j:0})}k.lamp(x,y+.75,z+.05,0xffa04a,1.35,5.5)};
  for(const[x,y,z,n]of[[-10.9,44,-134,8],[10.9,44,-134,8],[-11.7,44,-126.6,6],[11.7,44,-127,6],[-6.9,20,-41.2,6],[7.2,20,-41,6],[-9.3,20,-46.8,5],[16.4,18,-62.6,8],[33.6,18,-62.6,8],[25,18,-66.4,7],[35.2,18,-48.2,5],[-4.4,14,-19.4,5],[4.4,14,-25.6,5],[-11.4,12,9.5,6],[11.6,12,-1.5,5],[-2.8,12,-4.2,4],[-37.6,22,-17.4,6],[-43.9,22,-6,5],[36.2,21,-24.6,5],[-47.5,1,51,6],[-6.8,2,37.2,4],[7,2,48.6,5],[-13.2,-6,58.4,6],[9.6,-6,76,5],[4.9,0,76.2,4]]){const g=G.ground(x,z,y,.6,.6);if(g===null||G.blocked(x,z,g,.2)){continue}candles(x,g,z,n)}
  // music-stand graves, weeds and rubble scattered along edges
  for(const s of samp){if(R()<.085&&!s[3].br&&s[3].t!=='s'){const[x,y,z,f]=s;if(!inF(f,x,z,-.2)||inF(f,x,z,-1.1)||other(f,x,z,y))continue;const gone=f.was||F.some(g=>g.late&&inF(g,x,z,.4)),m0=gone&&k.mark(),q=R();if(q<.5)rubble(x,y,z,4,.5,AREAS[f.area].wall);else for(let i=0;i<7;i++){const a=R()*TAU,h=.25+R()*.4;k.tube([[x+Math.cos(a)*.15,y-.05,z+Math.sin(a)*.15],[x+Math.cos(a)*.24,y+h*.6,z+Math.sin(a)*.24],[x+Math.cos(a)*.42,y+h,z+Math.sin(a)*.42]],.025,4,[0x7c8a5e,0x8f8a5c,0x5f7a62][i%3],10,{rf:t=>1-t*.8,sway:t=>t*.25})}if(gone)k.cut(m0)}}
  G.post=post;
  for(const f of G.ext.build)f({k,R,post,column,tree,candles,rubble,terr});
  index=index1=null;
  // far ranges: three broken ridgelines standing in the Hush, each fainter than the one before it
  {k.sub=60;for(const[r,h0,h1,sd,c]of[[150,-16,30,3,0x5a6468],[190,-8,48,11,0x566066],[236,0,66,29,0x525c62]]){const n=300,L=[];for(let i=0;i<=n;i++){const a=PI+(i/n-.5)*PI*1.36+PI/2,q=i/n*13+sd,m=1-Math.abs(fbm(q,sd)*2-1),f=1-Math.abs(fbm(q*3.1,sd+5)*2-1),g=fbm(q*9,sd+9);const tp=smooth(0,.09,i/n)*smooth(1,.91,i/n),h=lerp(-24,h0,tp)+tp*h1*Math.pow(m,2)*(.62+.38*f)+h1*(.16*(f*.7+g*.5)+.07*fbm(q*23,sd)),rr=r+(g-.5)*9;L.push([Math.cos(a)*rr,h,Math.sin(a)*rr-20,Math.cos(a),Math.sin(a),h])}
    const cc=hex(c);for(let i=0;i<n;i++){const A=L[i],B=L[i+1],o=26;const s0=(B[1]-A[1])*.05,t=cc.map(v=>v*clamp(1+s0*.25,.8,1.15));k.nrm=[-A[3]*.86,.5,-A[4]*.86];k.quad([A[0]-A[3]*o,-24,A[2]-A[4]*o],[B[0]-B[3]*o,-24,B[2]-B[4]*o],[B[0],B[1],B[2]],[A[0],A[1],A[2]],t,3)}}k.nrm=null;k.sub=1.7}
};
};
G.layCity('que');
// Keep extensions in page order. Use the page builder if the two sets differ.
// Bump the revision for changes to helpers outside the builder bodies.
return ()=>{let h=2166136261;for(const f of [lay,G.Kit,G.Buf,G.solid,G.TOMB.dress,RNG,fbm,...G.ext.floors,...G.ext.build]){
  const s=String(f);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)}return 'que-2-'+(h>>>0)}};
if(worker){
  // The cache holds one disposable build. No save data or live objects go into it.
  const cache=()=>new Promise(resolve=>{
    let db,done=false;const finish=data=>{if(done)return;done=true;clearTimeout(timer);resolve({db,data})};
    const timer=setTimeout(()=>finish(),750);
    try{const req=indexedDB.open('chenyin.baked',1);req.onupgradeneeded=()=>req.result.createObjectStore('city');
      req.onerror=req.onblocked=()=>finish();req.onsuccess=()=>{if(done){req.result.close();return}
        db=req.result;db.onversionchange=()=>db.close();try{const q=db.transaction('city').objectStore('city').get('que');
          q.onsuccess=()=>finish(q.result);q.onerror=()=>finish()}catch{finish()}}}catch{finish()}});
  const arrays=a=>[a.p,a.nr,a.c,a.l,a.ix,a.grid];
  function check(a){let h=2166136261;
    const s=JSON.stringify([a.chunks,a.obs,a.houses,a.lamps,a.tomb]);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
    for(const v of arrays(a)){const n=v.byteLength>>2,p=new Uint32Array(v.buffer,0,n);for(let i=0;i<n;i++)h=Math.imul(h^p[i],16777619);
      const tail=new Uint8Array(v.buffer,n*4);for(const b of tail)h=Math.imul(h^b,16777619)}
    return h}
  const prepare=async({key:own,bytes,dir})=>{
    const text=Promise.all(['util.js','water.js','kit.js','hub_map.js','zhao_map.js','far_map.js','intro_map.js','pair_map.js','xuan_map.js','world.js','roadset.js','lock.js'].map(f=>inline?inline[f]:fetch(at(f)).then(r=>r.text())));
    const {db,data}=await cache();let a,writing=false,h=2166136261;for(const s of await text)for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);const key=own+'-'+(h>>>0)+'-'+dir;
    try{if(data&&data.key===key&&data.grid.byteLength===bytes&&data.check===check(data))a=data}catch{}
    if(!a){
      // A hit needs no second copy of Three or the map scripts.
      const recipe=install();G.KEYS={};G.ICOND={};importScripts(at('roadset.js'),at('lock.js'));postMessage(.1);
      if(own!==recipe()){if(db)db.close();postMessage(null);return}
      G.buildWorld();postMessage(.45);const b=G.kit.bake(dir);let q=0,last=0;
      while(q<1){q=b.step();if(q-last>.08){last=q;postMessage(.45+q*.35)}}
      a=G.kit.pack();a.grid=G.VX.d;a.obs=G.obs;a.houses=G.houses;a.tomb=G.TOMB.kl;G.kit.ch.clear();
      if(db)try{a.key=key;a.check=check(a);const tx=db.transaction('city','readwrite');
        tx.objectStore('city').put(a,'que');tx.oncomplete=tx.onabort=()=>self.close();writing=true}catch{}}
    if(db)db.close();
    postMessage(a,arrays(a).map(v=>v.buffer));if(writing)setTimeout(()=>self.close(),5000);else self.close()}
  self.onmessage=({data})=>{
    sources=data.files;
    inline=data.embedded?sources:null;
    prepare(data).catch(()=>postMessage(null))
  }
}else{
const recipe=install();
G.prepareCity=progress=>new Promise(resolve=>{
  if(G.city!=='que'||typeof Worker==='undefined'){resolve(false);return}
  let w,timer,done=false;const wait=ms=>{clearTimeout(timer);timer=setTimeout(()=>{timer=setTimeout(()=>finish(),250)},ms)};const finish=data=>{if(done)return;done=true;clearTimeout(timer);if(w){w.onmessage=w.onerror=w.onmessageerror=null;if(!data)w.terminate()}
    if(data)try{G.buildWorld(data);resolve(true);return}catch{}resolve(false)};
  try{
    const files=['three.js','util.js','water.js','kit.js','hub_map.js','zhao_map.js','far_map.js','intro_map.js','pair_map.js','xuan_map.js','world.js','roadset.js','lock.js'];
    const src=G.src||(n=>n),get=G.sourceText||src;
    w=new Worker(src('world.js')+'#city');
    w.onerror=e=>{e.preventDefault();finish()};w.onmessageerror=()=>finish();
    w.onmessage=({data})=>{if(typeof data==='number'){wait(20000);progress(data)}else finish(data)};
    wait(4000);w.postMessage({files:Object.fromEntries(files.map(n=>[n,get(n)])),embedded:!!G.sourceText,key:recipe(),bytes:G.VX.d.byteLength,dir:G.NIGHTS[0].dir})}catch{finish()}});
}
// tuning pillar meshes are dynamic; built in actors
}
