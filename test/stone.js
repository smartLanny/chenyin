// writes docs/stone.js: stands a walking body on every quarter metre of floor it can get to, looks for drawn faces closer than .8 to its axis (.95 to 1.45 above the floor, wood and iron from .5),
// and covers every place where the axis itself is in stone with round obstacles that take no free floor and no road away. run it again when a wall, a yard or a stair is moved
// stone_roads.json holds the roads a walking body must keep: a new road has to be added there by hand
// node test/stone.js [que|xuan]   (without a name both cities; the other one's half of the table is kept)
const{start}=require('./n');const fs=require('fs'),st=.25;
const scan=([LO,HI,R,mats])=>{for(const q of G.stone||[])q.r=-9;for(const d of G.doors||[])for(const q of d.obs||[])q.r=-9;for(const w of G.winds||[])for(const q of w.obs||[])q.r=-9;for(const q of G.city==='que'&&G.PAIR?G.PAIR.obs:[])q.r=-9;
 const D=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],st=.25,seen=new Map(),key=(i,y,k)=>i+','+Math.round(y)+','+k,Q=[];
 const seed=(x,y,z)=>{const i=Math.round(x/st),k=Math.round(z/st),g=G.ground(i*st,k*st,y,1.5,1.5);if(g===null)return;const K=key(i,g,k);if(!seen.has(K)){seen.set(K,1);Q.push([i,g,k])}};
 for(const b of G.bells)seed(b.x+1.6,b.y,b.z+1.2);seed(G.HUB.pier[0],G.HUB.pier[1],G.HUB.pier[2]);if(G.city==='que'){seed(0,3,219);seed(0,10,158);seed(33,1,143)}
 let i=0;while(i<Q.length&&i<9e5){const[a,y,b]=Q[i++];for(const[u,v]of D){const x=(a+u)*st,z=(b+v)*st,g=G.ground(x,z,y);if(g===null||G.blocked(x,z,g,.35))continue;const K=key(a+u,g,b+v);if(seen.has(K))continue;seen.set(K,1);{const f=G.gF;let top=-99;if(f.t==='s'&&Math.abs(f.y1-f.y0)>.3){const e=(x-f.x0)*f.dx+(z-f.z0)*f.dz;if(e<1.3||e>f.l-1.3)top=Math.max(f.y0,f.y1)+.6}Q.push([a+u,g,b+v,f.area+(f.roof?'*':''),top])}}}
 const col=new Map();for(const q of Q){const k=q[0]*100000+q[2];(col.get(k)||col.set(k,[]).get(k)).push(q)}
 const hit=new Map();const clip=(P,c,s)=>{const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=s*(a[1]-c),db=s*(b[1]-c);if(da>=0)o.push(a);if(da*db<0){const t=da/(da-db);o.push([a[0]+(b[0]-a[0])*t,c,a[2]+(b[2]-a[2])*t])}}return o};
 const dist=(P,x,z)=>{let ins=0,d=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[j],b=P[i],ex=b[0]-a[0],ez=b[2]-a[2],l=ex*ex+ez*ez,t=l?clamp(((x-a[0])*ex+(z-a[2])*ez)/l):0;d=Math.min(d,hyp(a[0]+ex*t-x,a[2]+ez*t-z));if((a[2]>z)!==(b[2]>z)&&x<(b[0]-a[0])*(z-a[2])/(b[2]-a[2])+a[0])ins=!ins}return ins?0:d};
 let tris=0;const skip=new Set([...(G.doors||[]).map(d=>d.m),...(G.winds||[]).map(d=>d.m),...G.bells.flatMap(b=>[b.bm,b.bn]),G.basket&&G.basket.m,G.basket&&G.basket.rope,...(G.city==='que'&&G.FAR.hoist.m||[])]);G.scene.updateMatrixWorld(true);const v=new THREE.Vector3();G.scene.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.index||m.isSkinnedMesh)return;for(let q=m;q;q=q.parent)if(!q.visible)return;const g=m.geometry,p=g.attributes.position,c=g.attributes.aC,ix=g.index;if(!p||!c||m.userData.uB||skip.has(m))return;const P=[];if(m.isInstancedMesh)return;for(let i=0;i<ix.count;i+=3){const V=[0,1,2].map(q=>{const n=ix.getX(i+q);v.fromBufferAttribute(p,n).applyMatrix4(m.matrixWorld);return[v.x,v.y,v.z]});const mt=Math.floor(c.getW(ix.getX(i))*255/16);if(mt===7||mt===8||mt===10||mt===15||mats&&!mats.includes(mt))continue;const x0=Math.min(V[0][0],V[1][0],V[2][0])-R,x1=Math.max(V[0][0],V[1][0],V[2][0])+R,z0=Math.min(V[0][2],V[1][2],V[2][2])-R,z1=Math.max(V[0][2],V[1][2],V[2][2])+R,y0=Math.min(V[0][1],V[1][1],V[2][1]),y1=Math.max(V[0][1],V[1][1],V[2][1]);if((x1-x0)*(z1-z0)>4000)continue;tris++;
   for(let a=Math.ceil(x0/st);a<=x1/st;a++)for(let b=Math.ceil(z0/st);b<=z1/st;b++){const L=col.get(a*100000+b);if(!L)continue;for(const q of L){if(y1<q[1]+LO||y0>q[1]+HI||y1<=q[4])continue;let C=clip(clip(V,q[1]+LO,1),q[1]+HI,-1);if(C.length<2)continue;const dd=dist(C,a*st,b*st);if(dd<R){const o=hit.get(q);if(o===undefined||dd<o)hit.set(q,dd)}}}}});
 const H=[.45,.7,.95,1.2,1.45];return Q.map(q=>[q[0],+q[1].toFixed(2),q[2],q[3],hit.has(q)?+hit.get(q).toFixed(3):9,H.filter(h=>G.solid(q[0]*st,q[1]+h,q[2]*st)).length])};
const field=async W=>{let r;if(W==='xuan'){const{go}=require('./xuan_lib');r=await go({w:300,h:300},{boss:{mu:1}})}else{r=await start({w:300,h:300});await r.go('xun',{tut:99,gate:true,bells:{quay:1},boss:{mu:1,hounds:1,heng:1},doors:{basket:1}})}
 const o={hi:await r.ev(scan,[.95,1.45,.8,null]),lo:await r.ev(scan,[.5,.95,.8,[4,6]]),stairs:await r.ev(()=>G.floors.filter(f=>f.t==='s'&&!f.nd&&f.br!==2&&Math.abs(f.y1-f.y0)>=.3).map(f=>[f.x0,f.y0,f.z0,f.x1,f.y1,f.z1,f.w,f.l,f.dx,f.dz,f.area])),obs:await r.ev(()=>G.obs.map(o=>[o.x,o.y,o.z,o.r,o.h]))};await r.b.close();return o};

const solve=(city,o)=>{

const HAND=city==='que'?[[-34,6,-8,11.3,3],[-34,16.5,-8,10.8,3],[-20.4,21.2,-14.85,.3,3]]:[];
const SKIP=city==='que'?[[-10.8,-10.2,-1.2,-.5,74,78]]:[];   // slab edges over a stair: a road
const pts=o.hi.map(q=>({x:q[0]*st,y:q[1],z:q[2]*st,d:q[4],v:q[5],a:q[3],lo:9}));const id=new Map();o.hi.forEach((q,i)=>id.set(q[0]+','+q[1]+','+q[2],i));for(const q of o.lo){const i=id.get(q[0]+','+q[1]+','+q[2]);if(i!=null)pts[i].lo=q[4]}
const grid=new Map();pts.forEach((p,i)=>{const k=Math.floor(p.x)*10000+Math.floor(p.z);(grid.get(k)||grid.set(k,[]).get(k)).push(i)});
const near=(x,z,r,f)=>{for(let a=Math.floor(x-r);a<=Math.floor(x+r);a++)for(let b=Math.floor(z-r);b<=Math.floor(z+r);b++){const L=grid.get(a*10000+b);if(L)for(const i of L){const p=pts[i],q=(p.x-x)**2+(p.z-z)**2;if(q<r*r)f(p,i)}}};
const inS=p=>SKIP.some(s=>p.x>=s[0]&&p.x<=s[1]&&p.y>=s[2]&&p.y<=s[3]&&p.z>=s[4]&&p.z<=s[5]);
// roads stay open whatever the picture says
const prot=new Uint8Array(pts.length);if(city==='que'){const D=JSON.parse(fs.readFileSync(__dirname+'/stone_roads.json'));for(const n in D.roads)if(D.roads[n])for(const q of D.roads[n].L)near(q[0],q[2],.3,(p,i)=>{if(Math.abs(p.y-q[1])<1&&p.d>=.13)prot[i]=1})}
if(city==='que')pts.forEach((p,i)=>{if(p.a==='ridge'&&p.x<-19.8&&p.z>-3.4&&p.z<.4&&p.y<16)prot[i]=0});/* the house beside the ridge stair */const cut=new Uint8Array(pts.length);const OUT=[];const add=(x,y,z,r,h)=>{OUT.push([x,y,z,r,h]);let n=0;near(x,z,r+.35,(p,i)=>{if(p.y<y+h&&p.y>y-1){if(!cut[i])n++;cut[i]=1}});return n};
// what was there already
for(const[x,y,z,r,h]of o.obs)if(r>0)near(x,z,r+.35,(p,i)=>{if(p.y<y+h&&p.y>y-1)cut[i]=1});
for(const h of HAND)add(...h);const nh=OUT.length;
// the four posts at the ends of every stair
let np=0;for(const[x0,y0,z0,x1,y1,z1,w,l,dx,dz]of o.stairs)for(const s of[-1,1])for(const[t,y]of[[.1,y0],[l-.1,y1]]){const x=x0+dx*t+dz*s*(w+.38),z=z0+dz*t-dx*s*(w+.38);let any=0;near(x,z,.6,(p,i)=>{if(p.y<y+.8&&p.y>y-.7)any=1});if(any){add(+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),.22,.8);np++}}
const T=.13,FREE=.47,LOT=.08;const bad=i=>{const p=pts[i];return!cut[i]&&!prot[i]&&(p.d<T||p.lo<LOT&&p.a!=='reed')&&!inS(p)};
const list=[];for(let i=0;i<pts.length;i++)if(bad(i))list.push(i);list.sort((a,b)=>pts[a].d-pts[b].d||a-b);const n0=list.length,fail=[];
const D=p=>p.a==='reed'?p.d:Math.min(p.d,p.lo);
for(const i of list){if(cut[i])continue;const P=pts[i];let best=null,bs=0;for(const r of[.1,.2,.35,.55,.8,1.1])for(let u=-7;u<=7;u++)for(let v=-7;v<=7;v++){const x=P.x+u*.125,z=P.z+v*.125;if(Math.hypot(x-P.x,z-P.z)>r+.33)continue;for(const h of[3,1.2,.5]){let ok=1,s=0;near(x,z,r+.72,(p,j)=>{if(prot[j]&&p.y<P.y+h&&p.y>P.y-1&&p.d>.6)ok=0});if(!ok)continue;near(x,z,r+.35,(p,j)=>{if(!ok||!(p.y<P.y+h&&p.y>P.y-1))return;if(prot[j]&&!cut[j]){ok=0;return}const d=D(p);if(d>FREE&&p.v<3){if(!cut[j])ok=0;return}if(cut[j])return;s+=bad(j)?4:d<.3||p.v>=3?.6:-1});if(ok&&s>bs+1e-6){bs=s;best=[+x.toFixed(3),+P.y.toFixed(2),+z.toFixed(3),r,h]}}}
 if(best)add(...best);else fail.push(P)}
console.log(city,'坏点',n0,'手工',nh,'柱',np,'自动',OUT.length-nh-np,'盖不住',fail.length);for(const p of fail.slice(0,40))console.log('  x',p.x,p.y,p.z,p.a,'d',p.d,p.lo);
return OUT};
const f=n=>{const s=(+(+n).toFixed(3)).toString();return s.replace(/^(-?)0\./,'$1.')};
const enc=L=>{L.sort((a,b)=>a[4]-b[4]||a[3]-b[3]||a[1]-b[1]||a[0]-b[0]||a[2]-b[2]);const G=new Map();for(const[x,y,z,r,h]of L){const k=f(h)+'|'+f(r);(G.get(k)||G.set(k,[]).get(k)).push([f(x),f(y),f(z)].join(' '))}return [...G].map(([k,v])=>`  [${k.replace('|',',')},'${v.join(',')}']`).join(',\n')};

const OUT=__dirname+'/../docs/stone.js';const old=c=>{const s=fs.readFileSync(OUT,'utf8'),a=s.indexOf(c+':['),b=s.indexOf(c==='que'?'],\n xuan:[':']};',a);return a<0?'':s.slice(s.indexOf('\n',a)+1,b)};
(async()=>{const W=process.argv[2],T={};for(const c of['que','xuan']){if(W&&W!==c){T[c]=old(c);continue}
 
 T[c]=enc(solve(c,await field(c)))}
const out=`// Walls and posts that used to let a body through. where the drawn stone reaches over the floor, a row of round obstacles stands in it.
// written by test/stone.js, which looks for every place where a walking body meets a drawn face; do not edit by hand. run it again when a wall is moved
'use strict';
{
// [height, radius, 'x y z, x y z, ...']
const ST={que:[
${T.que}],
 xuan:[
${T.xuan}]};
// after the houses have their places and the candles are lit: nothing that was laid by the dice moves
G.hook('props',()=>{const L=G.stone=[];for(const[h,r,s]of ST[G.city]||[])for(const q of s.split(',')){const[x,y,z]=q.split(' ').map(Number);L.push(G.addOb(x,y,z,r,h))}},'*');
}
`;fs.writeFileSync(OUT,out);console.log('docs/stone.js',out.length)
})().catch(e=>{console.log(e);process.exit(1)})
