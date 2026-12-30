// A keyboard, a mouse, a big screen: which hand is on the game, what the keys are called, how large the pages are drawn
'use strict';
{
const $=i=>document.getElementById(i),ui=G.ui,body=document.body,S=$('scr'),cv=$('c'),{press,rel,inp,keys}=G.keyIn,now=()=>performance.now();
// ---------- which hand. the last thing touched decides; a phone never shows a key, whatever is plugged into it
const mq=q=>matchMedia(q).matches,phone=()=>mq('(pointer:coarse)')&&Math.min(screen.width,screen.height)<600;
let kb=false,pt='',tAt=-1e4;G.kb=()=>kb;
// a thumb on the glass lets go of what the mouse was holding, never of the keys: on a tablet both are used at once
const hand=k=>{k=k&&!phone();if(k===kb)return;kb=k;body.classList.toggle('kb',k);if(!k)lift()};
// ---------- the same words for a thumb and for a key. the first list is what is written in the pages and the lessons
const W=[['推左侧摇杆走动，拖右侧空处转视角','WASD 走动，移动鼠标转视角'],['推左侧摇杆，往外走','按 WASD，往外走'],['拖右侧空处，转动视角','移动鼠标，转动视角'],['轻推摇杆慢慢走','按一下 C，慢慢走'],['轻推摇杆靠近','按一下 C 放慢脚步，靠近'],
 ['锁定后左右划，换一个目标','锁定后拨滚轮，换一个目标'],['按准星键锁定','按 Q 锁定'],['手指直接滑到闪避键上','直接按空格闪开'],['按住技能键','按住右键'],['红键','左键'],['<s>技</s>','<s>右键</s>'],
 ['点“弹”','按右键'],['“弹”','右键'],['“挡”','右键'],['“钩”','右键'],['“吞”','右键'],['“铳”','右键'],['“闪”','空格'],['“滚”','空格'],['按“绝”','按 F '],['按“息”','按 R '],
 ['点一下，看这一夜','按空格，看这一夜'],['点一下，归钟会','按空格，归钟会'],['点一下，长明灯会','按空格，长明灯会'],['再点一下跳过','再按一下跳过'],['<br>建议戴耳机，关掉静音键','<br>建议戴耳机']],M=new Map(W),RX=new RegExp(W.map(w=>w[0]).join('|'),'g');
// a line that is written again every frame gets one wording, a page that stays gets both, and the style sheet shows the right one
G.words=(s,both)=>s==null?s:both?s.replace(RX,m=>`<t-w>${G.touchWords(m)}</t-w><k-w>${M.get(m)}</k-w>`):kb?s.replace(RX,m=>M.get(m)):G.touchWords(s);
{const d0=ui.dead;ui.dead=(...a)=>{d0(...a);const e=$('dead').lastElementChild;e.textContent=G.words(e.textContent)};const c=document.querySelector('#cine small');c.innerHTML=G.words(c.textContent,1);
 // the name of the key on every button. second in line: the first and the last child are looked for elsewhere
 for(const[i,t]of[['kA','左键'],['kS','右键'],['kD','空格'],['kU','F'],['kH','R'],['kL','Q'],['bPack','I'],['bPause','Esc']]){const k=document.createElement('kbd');k.textContent=t;$(i).firstElementChild.after(k)}}
// ---------- how large. a big screen gets the phone's pages enlarged by its height, and beside the fighter, not under him
ui.fit=()=>{const w=innerWidth,h=innerHeight,big=w>=720&&h>560&&w>h,k=big?clamp(Math.min(h/760,w/1180),1,3):w>=640&&h>w?clamp(w/640,1,1.25):1;ui.k=k;body.classList.toggle('big',big);body.classList.toggle('nar',big&&w/k<1210);/* no room for his bar beside the row of keys */body.classList.toggle('scl',k>1);document.documentElement.style.setProperty('--u',k);const c=$('mapc');if(c&&G.run&&G.P)G.drawMap(c);ui.fitTouch?.()};
ui.fit();addEventListener('resize',ui.fit);addEventListener('orientationchange',()=>setTimeout(ui.fit,250));
// ---------- the mouse. held inside the window while you play, let go whenever there is something to click
let held=false,lostAt=-1e4,mine=false,bad=0,asking=false,seen=false,mx=0,mAt=-1e4,skip=0,late=false;const down={},page=()=>S.classList.contains('on'),talkAsk=()=>$('talk').classList.contains('as');
const play=()=>G.mode==='game'&&!page(),want=()=>kb&&seen&&play()&&!talkAsk()&&!document.hidden&&!$('load').matches(':not(.done)');
const lift=()=>{for(const b in down)if(down[b]){const k=down[b];down[b]=0;rel(k)}},drop=()=>{for(const k in keys)keys[k]=0;for(const b in down)down[b]=0;inp.hold=inp.run=0;inp.sk=inp.pd=false};
const grab=()=>{if(!cv.requestPointerLock)bad=9;if(held||asking||bad>3||!want()||now()-lostAt<1350)return;asking=true;const no=()=>{if(asking){asking=false;bad++}};try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(no)}catch(e){no()}};
document.addEventListener('pointerlockerror',()=>{if(asking){asking=false;bad++}});
document.addEventListener('pointerlockchange',()=>{asking=false;const on=document.pointerLockElement===cv;if(on){held=true;bad=0;skip=2;body.classList.add('lk');if(!want())letGo();return}if(!held)return;held=false;body.classList.remove('lk');if(mine){mine=false;return}
 // Esc takes the mouse back before anybody here hears of the key: it means the same as the pause button
 lostAt=now();drop();if(play()&&!G.P.dead)ui.pause()});
const letGo=()=>{if(held&&!mine){mine=true;document.exitPointerLock()}};
G.mouseCam=()=>kb&&now()-mAt<9e3;
// words, scenes and the last moment wait for a touch anywhere: a held mouse has no place, so it is passed on
const poke=e=>e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerType:'mouse',pointerId:99}));
const waits=()=>G.talking?talkAsk()?null:$('talk'):G.cine()?$('cine'):G.P&&G.P.dead?$('dead'):null;
addEventListener('pointerdown',e=>{if(e.pointerId===99)return;pt=e.pointerType;hand(pt==='mouse');late=!!(kb&&play()&&waits())/* this press belongs to the scene, even if the scene is over by the time mousedown comes */},true);
addEventListener('mousemove',e=>{if(pt&&pt!=='mouse'&&now()-tAt<900)return;if(!e.movementX&&!e.movementY)return;pt='mouse';hand(true);seen=true;const x0=mx;mx=e.clientX;if(!play()||G.paused||G.talking||G.cine()||!kb)return;let dx=clamp(e.movementX,-700,700),dy=clamp(e.movementY,-700,700);if(skip>0){skip--;if(Math.abs(dx)+Math.abs(dy)>200)return}/* some browsers jump once when the mouse is caught */
 if(!held&&e.target.closest&&e.target.closest('button'))return;mAt=now();const k=.25+(G.sv.ms||.4)*.6;/* with a target held the lens is his, and a sideways hand would keep changing targets */G.look(G.P&&G.P.lock?0:dx*k,dy*k)});
for(const n of['touchstart','touchend'])addEventListener(n,()=>{tAt=now()},{capture:true,passive:true});
const BT=['a','l','s'];
addEventListener('mousedown',e=>{if(pt!=='mouse'||!kb||!play())return;seen=true;if(!held&&e.target.closest&&e.target.closest('button'))return;e.preventDefault();const w=waits();if(w||late){late=false;if(w&&held)poke(w);grab();return}if(G.talking||G.paused)return;grab();const k=BT[e.button];if(!k||down[e.button])return;down[e.button]=k;press(k)},true);
addEventListener('mouseup',e=>{const k=down[e.button];if(k){down[e.button]=0;rel(k)}},true);
addEventListener('click',()=>setTimeout(grab,0),true);
// a notch of a wheel is one step, however small the browser says it was. two fingers on a pad send dozens of small ones: the first counts, and then a long way more
let wT=-1e4,wF=-1e4,wS=0,wD=0;
addEventListener('wheel',e=>{if(e.ctrlKey||!kb||!play()||G.paused||G.talking||G.cine()||!G.P)return;const v=(e.deltaY||e.deltaX)*[1,34,400][e.deltaMode||0],t=now(),d=Math.sign(v);if(!d)return;const gap=t-wT>170;wT=t;if(gap||d!==wD){wS=0;wD=d}else wS+=Math.abs(v);const big=Math.abs(v)>=60;if(!(gap||t-wF>(big?25:260)&&(big||wS>300)))return;wF=t;wS=0;if(G.P.lock)G.cycleLock(d,1);else G.toggleLock(1)},{passive:true});
// ---------- keys that mean something else for a moment
addEventListener('keydown',e=>{if(e.metaKey||e.key==='Meta'){drop();return}if(e.ctrlKey||e.altKey)return;if((e.key!=='Escape'||kb)&&now()-tAt>6e3)hand(true);/* thumbs and keys together: the round buttons stay */const c=e.code;
 if(c==='Escape'&&now()-lostAt<350){e.stopImmediatePropagation();return}
 if(c==='Enter'&&page()&&!e.repeat&&!document.activeElement.closest('#scr button')){const b=S.querySelector('.btn.m:not(:disabled)');if(b&&!S.querySelector('.cz,.yg')){e.preventDefault();b.click()}return}
 const w=play()&&!G.talking?waits():null;if(w&&['Space','Enter','KeyJ','KeyE'].includes(c)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)poke(w)}},true);
addEventListener('keyup',()=>setTimeout(grab,0));addEventListener('blur',()=>{drop();mAt=-1e4});
// every frame: let go when a page comes up, and where the mouse cannot be held, keep turning while it rests against the edge
{const r0=G.readInput;G.readInput=dt=>{if(bad>3&&!held&&kb&&play()&&!G.talking&&!G.cine()&&now()-mAt<9e3&&document.hasFocus()&&G.P&&!G.P.dead&&!G.P.lock){const s=mx<=3?-1:mx>=innerWidth-4?1:0;if(s){mAt=now();G.look(s*dt*300,0)}}r0(dt)}}
// Let the first click reach a new menu or dialogue before another frame or timer fires.
const release=()=>{if(held&&!want())letGo()};
const watch=new MutationObserver(release);
for(const e of [S,$('talk')])watch.observe(e,{attributes:true,attributeFilter:['class']});
setInterval(release,60);
hand(mq('(hover:hover) and (pointer:fine)')&&!mq('(any-pointer:coarse)'));
}
