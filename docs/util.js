// 沉音 — shared helpers
'use strict';
const G = {};
if(typeof document!=='undefined'){
  G.VER=(v=>v?'?v='+v:'')(document.documentElement.dataset.v);
  // The address index.html gives a script, so that a worker shares the copy the page already has.
  G.src=n=>Array.from(document.scripts,s=>s.getAttribute('src')||'').find(u=>u.split('?')[0]===n)||(n==='sfx.js'?n+G.VER:n);
  // Right after an update a page can be put together from old and new files and fail to start. Fetch it once more, and only once.
  const again=()=>{if(G.ready)return;try{const k='chenyin.again',n=performance.getEntriesByType('navigation')[0];if(sessionStorage.getItem(k)&&(!n||n.type==='reload'))return;sessionStorage.setItem(k,1)}catch(e){return}location.reload()};
  addEventListener('error',again);addEventListener('unhandledrejection',again)}
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2, PI=Math.PI;
const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const damp=(a,b,k,dt)=>lerp(b,a,Math.exp(-k*dt));
const angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const dampAng=(a,b,k,dt)=>a+angDiff(a,b)*(1-Math.exp(-k*dt));
const hyp=Math.hypot;
function RNG(s){s=s>>>0||1;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash2(x,y){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
  return lerp(lerp(hash2(xi,yi),hash2(xi+1,yi),fx),lerp(hash2(xi,yi+1),hash2(xi+1,yi+1),fx),fy)}
const fbm=(x,y)=>vnoise(x,y)*.5+vnoise(x*2.1+7,y*2.1+3)*.27+vnoise(x*4.3+1,y*4.3+9)*.15+vnoise(x*8.7,y*8.7)*.08;
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const hex=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
const lin=h=>hex(h).map(c=>Math.pow(c,2.2));
const EASE={l:t=>t,i:t=>t*t,o:t=>1-(1-t)*(1-t),io:t=>t*t*(3-2*t),o3:t=>1-Math.pow(1-t,3),i3:t=>t*t*t,b:t=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2)};
// ---- joints for files that add to the game without editing it. see design/parallel.md
// G.hook(name,f) hangs f on a joint; G.emit runs every one of them; G.ask stops at the first that answers with something
G.ext={floors:[],build:[]};
{const H={};G.hook=(n,f)=>{(H[n]||(H[n]=[])).push(f)};G.emit=(n,...a)=>{for(const f of H[n]||[])f(...a)};G.ask=(n,...a)=>{for(const f of H[n]||[]){const r=f(...a);if(r)return r}return null}}
// the place every road starts from and leads back to. the map file fills this in; until then it is the quay
G.HUB={n:'义庄',bell:'quay',guide:[-8.3,1,87.9,.1],pier:[-4,.4,109,PI]};
// a road that was walked before there was a first lesson does not get sent back to it
G.introDone=R=>R.intro===2||R.intro===undefined&&(R.time>0||R.kills>0||Object.keys(R.bells).length>0);
