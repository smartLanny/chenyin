// People on the road who are not there to fight: they stand, breathe, look round, and talk
'use strict';
{
const FILL=[1.1,.86,.6],LIST=[],A0=V3(),live=new Map(),P0=G.POSE0;let TK=null,tk=0,cX=null;
// {id,n,k,at,r,verb,when,tick,talk}. see design/parallel.md
G.folk=o=>{const i=LIST.findIndex(q=>q.id===o.id);if(i>=0)LIST.splice(i,1);LIST.push({r:2.4,verb:'说话',when:()=>true,...o});return o};
G.folkAt=id=>{const f=live.get(id);return f?f.a:null};G.folks=LIST;
const drop=(id,f)=>{const a=f.a;G.scene.remove(a.mesh);if(a.ghost)G.scene.remove(a.ghost);if(a.cape)G.scene.remove(a.cape.mesh);if(a.trail)G.scene.remove(a.trail.m);f.release();live.delete(id)};
const dropAll=()=>{for(const[id,f]of[...live])drop(id,f)};
const mix=(p,h,c)=>{const r={...p};r.hd=[p.hd[0]+h[0],p.hd[1]+h[1],p.hd[2]];r.c=[p.c[0],p.c[1]+c,p.c[2]];return r};
// the same person every time, and nobody is modelled twice
G.folkSeed=id=>[...id].reduce((h,c)=>h*31+c.charCodeAt(0)|0,7)&3;
const come=o=>{const[x,y,z,w]=o.at(),L=G.actors,n=L.length,a=new G.Actor(o.k,{x,y,z,yaw:w,seed:G.folkSeed(o.id)});L.length=n; // nobody can strike, target or count this body
  a.mon=true;a.act=true;a.npc=1;a.name=o.n;a.up=0;a.yaw=a.homeYaw=w;a.hy=0;a.hp_=0;a.state='free';a.lk=0;
  // head and shoulders follow whoever comes near, the pose is the one asked for
  a.posK=()=>{const b=a.say&&(typeof a.say==='string'?G[a.say]:a.say)||a.ip||G.IDLE[a.def.wp||'none'];return[mix(b,[a.hx||0,a.hy*.72],a.hy*.24),b.k||7]};
  return{a,o,release:G.tempOb(x,y,z,.42,2),x,y,z}};
const step=(M,dt)=>{const p=M.p;for(const o of LIST){let f=live.get(o.id);const on=!M.rush&&o.when(M);if(!on){if(f)drop(o.id,f);continue}const q=o.at(),d=hyp(q[0]-p.x,q[2]-p.z);if(!f){if(d<58&&Math.abs(q[1]-p.y)<24){f=come(o);live.set(o.id,f)}else continue}else if(d>66){drop(o.id,f);continue}
    const a=f.a;if(Math.abs(q[0]-f.x)+Math.abs(q[2]-f.z)+Math.abs(q[1]-f.y)>.02){f.release();f.release=G.tempOb(q[0],q[1],q[2],.42,2);f.x=q[0];f.y=q[1];f.z=q[2]}a.x=q[0];a.y=q[1];a.z=q[2];if(a.homeYaw!==q[3]){a.homeYaw=q[3];if(G.cine())a.yaw=q[3]}
    const on2=TK&&TK.a===a,ang=Math.atan2(p.x-a.x,p.z-a.z),want=on2||d<6&&!p.dead&&!G.cine()&&Math.abs(p.y-a.y)<2;let off=angDiff(a.homeYaw,ang);const turn=on2?clamp(off-Math.sign(off)*Math.min(Math.abs(off),.55),-2.6,2.6):0;a.yaw=dampAng(a.yaw,a.homeYaw+turn,3.2,dt);off=angDiff(a.yaw,ang);
    a.hy=damp(a.hy,want&&Math.abs(off)<1.9?clamp(off,-1.05,1.05):0,on2?6:3,dt);a.hx=damp(a.hx||0,want?clamp((a.y+1.45*a.s-(p.y+1.5))*.14,-.2,.25):0,4,dt);a.t+=dt;if(o.tick)o.tick(a,M,dt);a.pose(dt)}};
// ---------- the words
const box=document.createElement('div');box.id='talk';box.innerHTML='<div class="kt"><b></b><p></p><i></i></div><div class="kc"></div>';document.body.appendChild(box);const[tb,tc]=box.children,[nm,tx,ar]=tb.children;
{const s=document.createElement('style');s.textContent=`#talk{position:absolute;inset:0;z-index:30;display:none;flex-direction:column;justify-content:flex-end;align-items:center;padding:0 16px calc(26px + var(--sb));touch-action:manipulation;cursor:pointer;background:linear-gradient(#0000 52%,#080b0ee0 86%)}#talk.on{display:flex}
#scr.on~#talk,#load.dead~#talk{display:none}
#talk .kt{position:relative;width:min(100%,560px);min-height:104px;padding:4px 6px 22px;animation:tkin .28s;text-align:left}#talk b{display:block;font:400 21px/1.5 CY,CYT,serif;color:#f0c878;text-shadow:0 1px 4px #000}#talk p{margin:0;font-size:18px;line-height:1.62;color:#f3ead6;text-shadow:0 1px 3px #000;text-wrap:pretty}#talk p u{text-decoration:none;opacity:0}
#talk .kt i{position:absolute;right:8px;bottom:4px;width:9px;height:9px;transform:rotate(45deg);background:#f0c878;opacity:0}#talk.nx .kt i{opacity:1;animation:tkn 1s infinite alternate}@keyframes tkn{to{translate:0 5px;opacity:.45}}@keyframes tkin{from{opacity:0;translate:0 10px}}
#talk .kc{width:min(100%,560px);display:none;flex-direction:column;gap:9px;order:-1;margin-bottom:12px}#talk.as .kc{display:flex}#talk .kc button{align-self:flex-end;min-width:176px;max-width:100%;min-height:48px;padding:10px 20px;border-radius:3px;background:#10161be0;box-shadow:inset 0 0 0 1.5px #c9a35a;color:#f6ecd4;font-size:17px;text-align:left;animation:tkin .22s backwards}#talk .kc button:active{background:#c9a35a;color:#14100a}
.talk #pad,.talk #stick,.talk #ctx,.talk #hint,.talk #lock,.talk #tags,.talk #bPack,.talk #bPause,.talk #tl,.talk #toast{opacity:0!important;pointer-events:none!important}
@media (max-height:520px){#talk{padding-bottom:calc(14px + var(--sb));background:linear-gradient(#0000 40%,#080b0ee6 80%)}#talk .kt{min-height:78px}#talk p{font-size:17px;line-height:1.5}#talk .kc{position:absolute;right:calc(18px + var(--sr));bottom:calc(110px + var(--sb));width:auto;margin:0}#talk .kc button{min-height:42px;padding:7px 18px}}`;document.head.appendChild(s)}
const show=()=>{const T=TK;let l=T.q[T.i];while(typeof l==='function')l=T.q[T.i]=l(G.run,T.a);if(!l){end();return}T.ask=null;box.classList.remove('as','nx');tc.innerHTML='';
  if(l.ask){T.ask=l.ask;if(l.t)line(l);else fin();return}line(l)};
const line=l=>{const T=TK,s=typeof l==='string'?l:l.t||'';T.s=[...s];T.fresh=!!s;T.n=0;T.done=0;T.hold=l.hold||0;if(T.a){T.a.say=l.pose||null;T.a.st=G.time}T.cam=l.cam||null;nm.textContent=l.n??T.n0;tx.innerHTML='';T.on=document.createTextNode('');T.off=document.createElement('u');T.off.textContent=s;tx.append(T.on,T.off);if(l.on)l.on(T.a)};
// all of it is out: wait for a touch, or put the answers up
const fin=()=>{const T=TK;T.done=1;if(T.fresh){G.journal.line(T,nm.textContent,T.s.join(''));T.fresh=false}if(T.on){T.on.data=T.s.join('');T.off.textContent=''}const nx=T.q[T.i+1];if(!T.ask&&nx&&nx.ask&&!nx.t){T.i++;T.ask=nx.ask}
  if(T.ask){box.classList.add('as');T.ask.forEach(([n,f],i)=>{const b=document.createElement('button');b.textContent=n;b.style.animationDelay=i*.05+'s';b.onclick=e=>{e.stopPropagation();if(TK!==T)return;G.sfx&&G.sfx.ui&&G.sfx.ui();T.answer=n;const r=f?f(G.run,T.a):null;if(TK!==T)return;if(!r||G.paused){if(G.menuCam){G.mkCut=1;G.ui.dip()}end();return}T.q=Array.isArray(r)?r:[r];T.i=0;show()};tc.appendChild(b)})}else box.classList.add('nx')};
const next=()=>{const T=TK;if(!T||T.t<.18)return;if(!T.done){fin();return}if(T.ask)return;G.sfx&&G.sfx.ui&&G.sfx.ui();T.i++;show()};
const end=()=>{const T=TK;if(!T)return;TK=null;G.journal.end(T);G.talking=false;box.classList.remove('on','as','nx');document.body.classList.remove('talk');if(T.a)T.a.say=null;if(G.run)G.run.ctxT=.25;if(T.done_)T.done_()};
G.say=(q,o={})=>{if(!q||!q.length||!G.P)return false;if(TK)end();const p=G.P;G.setLock(null);p.sprint=false;p.mx=p.mz=0;p.buf=null;if(p.state==='charge')p.state='free';TK={q,i:0,a:o.a||null,n0:o.n??(o.a?o.a.name:''),done_:o.done,t:0,s:[]};G.talking=true;box.classList.add('on');document.body.classList.add('talk');cX=null;show();return true};
G.sayEnd=end;
box.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;e.preventDefault();next()});
addEventListener('keydown',e=>{if(!TK||G.paused)return;if(TK.ask&&TK.done){if(/^Digit[1-9]$/.test(e.code)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)tc.children[+e.code[5]-1]?.click();return}if((e.code==='Enter'||e.code==='Space')&&tc.contains(document.activeElement))return}if(['Space','Enter','KeyJ','KeyE'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)next()}},true);
// ---------- hooks
// City-scoped tick hooks stop immediately on departure, so clean up before laying the next road.
G.hook('leave',()=>{if(TK)end();dropAll()},'*');
G.hook('tick',(M,dt)=>{step(M,dt);const T=TK;if(!T)return;const p=M.p;T.t+=dt;if(p.dead||p.hurtT>0||M.fight){end();return}
  if(!T.done){const c=T.s[T.n-1],w='，、；：'.includes(c)?.11:'。？！…'.includes(c)?.2:.034;T.w=(T.w||0)+dt;while(T.w>w&&T.n<T.s.length){T.w-=w;T.n++;if(T.n%2&&T.a&&!'，。、？！…'.includes(T.s[T.n-1]))G.sfx&&G.sfx.murmur&&G.sfx.murmur(T.a);break}T.on.data=T.s.slice(0,T.n).join('');T.off.textContent=T.s.slice(T.n).join('');if(T.n>=T.s.length)fin()}});
G.hook('look',(M,p,act,nr)=>{if(TK||G.threat())return null;for(const f of live.values())if(nr(f.a,f.o.r,1.8))return{k:'folk',n:typeof f.o.verb==='function'?f.o.verb(M):f.o.verb,f:()=>{if(p.state!=='free')return;const q=f.o.talk(M,f.a);if(q)G.say(Array.isArray(q)?q:[q],{a:f.a,n:f.o.n})}};return null});
{const r0=G.readInput;G.readInput=dt=>{const T=TK,p=G.P;if(!T){r0(dt);return}p.mx=p.mz=0;p.sprint=false;p.hA=false;p.hold=false;p.buf=null;p.faceT=T.a?Math.atan2(T.a.x-p.x,T.a.z-p.z):null}}
// the lens goes to whoever is speaking: upper body, in the part of the picture the words leave free
G.talkCam=(dt,pos,tgt,land)=>{const T=TK,on=T&&T.a;if(!!on!==tk>0){tk=on?1:0;if(on)cX=null;if(!G.paused)G.ui.dip()}if(!on){cX=null;return 0}/* a line can ask for the lens to look at something else */if(T.cam){const q=T.cam;if(cX&&cX.c!==q&&!G.paused)G.ui.dip();cX={c:q};pos.set(q[0],q[1],q[2]);tgt.set(q[3],q[4],q[5]);return 1}if(cX&&cX.c){cX=null;G.ui.dip()}if(!cX){const p=G.P,a=T.a,w=Math.atan2(p.x-a.x,p.z-a.z),s=angDiff(w,G.camYaw)>=0?1:-1;/* whoever sits is met at eye level */a.rig.world(2,0,.14,0,A0);cX={a,w:w+s*.5,s,lo:a.up?0:clamp(A0.y-a.ly-1.62*a.s,-.6,0),seated:!a.up&&a.rig.hm?.L?.eye&&A0.y-a.ly<1.41*a.s}}if(!cX)return 0;const a=cX.a,s=a.s,up=(a.up||0)+cX.lo*(land?.9:.55),w=cX.w+Math.sin(G.time*.23)*.035,d=(land?1.95:2.15)*s,h=a.ly+(land?1.42:1.46)*s;A0.set(a.x+Math.sin(w)*d,h+.12*s+up,a.z+Math.cos(w)*d);pos.copy(A0);
  let sx=land?-.30*s:0;
  if(cX.seated){
    // A seated speaker can lean half a metre beyond his hips. Aim the camera through the head,
    // including the extra parallax when he leans towards us. Do not follow every nod.
    const b=a.rig,v=b.bind[2],eye=b.hm.L.eye,co=Math.cos(w),si=Math.sin(w);
    b.world(2,0,eye[1]-v[1],(eye[2]-v[2])*.55,A0);
    const x=A0.x-a.x,z=A0.z-a.z,depth=d-x*si-z*co;
    const aim=(x*co-z*si)*d/Math.max(d*.55,depth);
    cX.side=damp(cX.side??aim,aim,6,dt);
    sx=cX.side+(land?-.14*s:0)
  }
  A0.set(a.x+Math.cos(w)*sx,h-(land?.13:.27)*s+(a.up?0:up),a.z-Math.sin(w)*sx);tgt.copy(A0);G.light(pos.x-Math.cos(w)*.7*s,pos.y+.5,pos.z+Math.sin(w)*.7*s,FILL,4.2*s,0,a.fill??.8);return 1};
}
