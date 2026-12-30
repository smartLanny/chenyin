// HUD, touch controls, menus, saved progress
'use strict';
{
const $=i=>document.getElementById(i),U=G.U;const ui=G.ui={k:1/* how much larger than life the pages are drawn, desk.js */},IW=()=>innerWidth/ui.k,IH=()=>innerHeight/ui.k;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---------- saved progress. the first version kept its own key, which is left alone
const KEY='chenyin.save.v2';const DEF={road:{},cur:null,vm:.8,vs:.9,q:0,auto:true};let sv,old={};
try{old=JSON.parse(localStorage.getItem('chenyin.save.v1')||'{}')}catch(e){}
try{sv=Object.assign({},DEF,{vm:old.vm??.8,vs:old.vs??.9,q:old.q??0},JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){sv={...DEF}}
if(!sv.road||typeof sv.road!=='object')sv.road={};
// two of the first five became one: whichever road had gone further is kept
if(sv.road.wei){const l=R=>R?R.lv.vit+R.lv.str+R.lv.end+(R.boss&&R.boss.mu?100:0):-1;if(l(sv.road.wei)>l(sv.road.xun))sv.road.xun=sv.road.wei;delete sv.road.wei}if(sv.cur==='wei')sv.cur='xun';G.sv=sv;G.save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};
// ---------- HUD
const E={};for(const i of['hud','hpb','hpf','stf','pof','heals','score','bossb','tags','banner','toast','place','hint','stick','pad','dead','scr','tl','kS','kU','kH','kA','kD','kL','ctx','lock','item','bPack','word'])E[i]=$(i);
const css=c=>`rgb(${c.map(v=>clamp(v)*255|0)})`;
const re=e=>{e.classList.remove('on');void e.offsetWidth;e.classList.add('on')};
// Don't keep the next caption waiting after the last one has faded out.
for(const e of [E.toast,E.place])e.addEventListener('animationend',()=>e.classList.remove('on'));
ui.canNamePlace=()=>!ui.busy()&&!G.inFight()&&!E.toast.classList.contains('on');
let bq=[],bT=0,iT=0;ui.banner=(k,t,d='')=>{$('place').classList.remove('on');bq.push([k,t,d])};ui.busy=()=>bT>0||bq.length>0||iT>0;ui.place=n=>{E.place.textContent=n;re(E.place)};ui.toast=s=>{E.place.classList.remove('on');E.toast.textContent=s;re(E.toast)};ui.side=a=>{const p=G.P;if(!p)return;proj(a.x,a.y+1,a.z);const on=v.z<1&&Math.abs(v.x)<.92&&Math.abs(v.y)<.95;if(on)return;const y=G.camYaw||0,s=(a.x-p.x)*Math.cos(y)-(a.z-p.z)*Math.sin(y);re($('eg').children[s>0?1:0])};ui.word=(s,big)=>{E.word.textContent=s;E.word.classList.toggle('big',!!big);re(E.word)};
const fx=i=>{const L=[];if(i.dmg)L.push('伤害'+pc(i.dmg));if(i.pk)L.push('打掉韧性'+pc(i.pk));if(i.spd)L.push('攻速'+pc(i.spd));if(i.dr)L.push('减伤 '+Math.round(i.dr*100)+'%');if(i.po)L.push('韧性 +'+i.po);return L.join('，')},pc=v=>(v>0?' +':' −')+Math.round(Math.abs(v)*100)+'%',wt=i=>i.w>0?'重量 '+i.w:i.w<0?'减重 '+-i.w:'';
ui.item=i=>{E.place.classList.remove('on');E.item.classList.remove('brief');E.item.innerHTML=`${G.iconImg(i.id)}<b>${i.n}</b><span>${i.d}</span><small>${[fx(i),wt(i)].filter(Boolean).join('，')}</small>`;re(E.item);iT=3.6};
// what a finishing blow took out of him, counted up on his own bar
let bnV=0,bnT=0,pzN=-1;ui.nail=no=>{const q=E.bossb.querySelector('.pz');q.classList.remove('hit','no');void q.offsetWidth;q.classList.add(no?'no':'hit')};ui.bossHit=d=>{bnV+=d;bnT=1.9;const e=E.bossb.lastElementChild;e.textContent=Math.round(bnV);re(e)};
let gT=0;ui.gain=()=>{E.score.classList.toggle('p',true);gT=.12};
const FOG='别往低处走。寂雾淹过胸口就会一直掉血，找台阶往上跑';
ui.dead=(by,n,m)=>{E.banner.classList.remove('on');E.hint.classList.remove('on');bq=[];bT=0;{const q=E.dead.children;q[1].textContent=by?(m&&m.nm?`${by.name.replace(/的$/,'')}的「${m.nm}」`:'死在'+by.name+'手里'):'寂雾淹没了你';q[2].textContent=by?(m&&m.tp?(G.blowSay?G.blowSay(m):'')+m.tp:''):FOG;q[3].textContent=n===-1?'替死纸人替你烧掉了，遗声一份不少':n?`留下 ${n} 遗声，回去能捡`:'';q[4].textContent=G.run&&G.run.rush?'点一下，看这一夜的结果':'点一下，归钟会把你喊回来'}E.dead.classList.add('on');E.hud.classList.add('under')};ui.alive=()=>{E.dead.classList.remove('on');E.hud.classList.remove('under')};
E.dead.addEventListener('pointerdown',e=>{e.preventDefault();if(G.run&&G.run.deadT>1.5)G.run.deadT=9});
const lockRing=E.lock.querySelector('circle'),bossFill=E.bossb.querySelector('.f'),bossLag=E.bossb.querySelector('.lag'),bossPo=E.bossb.querySelector('.po'),nails=E.bossb.querySelectorAll('.pz i');
const tagP=[];const v=V3();const proj=(x,y,z)=>{v.set(x,y,z).project(G.cam);return v};
let hc='',ctxN=null,fmT=false;const rA=E.kA.querySelector('.ring circle'),rS=E.kS.querySelector('.ring circle');const bars=new WeakMap(),rings=new WeakMap();
const sc=(e,k)=>{k=clamp(k);if(bars.get(e)===k)return;bars.set(e,k);e.style.transform=`scaleX(${k.toFixed(3)})`};
const dash=(e,k)=>{if(rings.get(e)===k)return;rings.set(e,k);e.style.strokeDashoffset=k};
const label=(e,v)=>{if(e.textContent!==String(v))e.textContent=v};
ui.tick=function(dt){const p=G.P,M=G.run;if(!p||!M)return;const R=M.R,w=IW(),height=IH();ui.cues.tick(G.dt);
  bT-=dt;iT-=dt;
  // If a fight catches up with a pickup, leave its icon and name at the edge until the message expires.
  if(iT>0&&(p.lock||M.fight||G.inFight()))E.item.classList.toggle('brief',true);
  if(bT<=0&&iT<=0&&bq.length){const[k,t,d]=bq.shift();E.banner.classList.toggle('duel',!!M.fight&&!G.cine());E.banner.children[0].textContent=k;E.banner.children[1].textContent=t;E.banner.children[2].textContent=d;re(E.banner);bT=3.1}
  if(gT>0&&(gT-=dt)<=0)E.score.classList.remove('p');
  const h=clamp(p.hp/p.hpM);sc(E.hpf,h);p.lagH=p.lagH==null?h:h<p.lagH?Math.max(h,p.lagH-dt*.35):h;sc(E.hpb,p.lagH);sc(E.stf,p.stam/p.stM);sc(E.pof,p.poC/(p.poB||1)*smooth(.3,.5,G.time-(p.poE??-9)));E.tl.classList.toggle('low',h<.3&&!p.dead);E.tl.classList.toggle('starve',!!M.starve);E.tl.classList.toggle('dry',p.stam<=0);
  const hk=p.heals+'/'+p.healM;if(hc!==hk){hc=hk;const max=clamp(p.healM,0,24),full=clamp(p.heals,0,max);E.heals.innerHTML='<u></u>'.repeat(full)+'<u class="x"></u>'.repeat(max-full);E.kH.classList.toggle('no',!p.heals);E.kH.lastElementChild.textContent=p.heals}
  label(E.score,M.rush?.heading??R.souls);label(E.score.nextElementSibling,M.rush?.detail??'遗声');
  E.kU.classList.toggle('full',p.res>=100);dash(E.kU.lastElementChild.firstElementChild,289*(1-p.res/100));E.kL.classList.toggle('sel',!!p.lock);{const c=p.state==='charge',f=c&&p.cgL;E.kA.classList.toggle('cg',c&&!f);E.kA.classList.toggle('cgf',!!f);E.kD.classList.toggle('cx',c);E.hud.classList.toggle('fin',p.state==='exec'&&p.t<1.2);dash(rA,c?289*(1-clamp(p.cg/p.M.cf)):289);const r=p.rl>0;E.kS.classList.toggle('rl',r);dash(rS,r?289*p.rl/G.RELOAD:289);if(p.id==='du'&&fmT!==!!p.form){fmT=!!p.form;E.kA.querySelector('path').setAttribute('d',fmT?WICO.du2:WICO.du)}}E.kA.classList.toggle('kill',!!p.finish);E.bPack.classList.toggle('new',!!(R.fresh&&R.fresh.length));
  // what the context button offers
  const c=M.ctx,cn=c?c.n+(c.f?'':'·'):null;if(cn!==ctxN){ctxN=cn;E.ctx.classList.toggle('on',!!c);if(c){E.ctx.textContent=c.n;E.ctx.classList.toggle('no',!c.f)}}
  const B=M.boss&&!M.boss.dead&&M.fight?M.boss:null;E.bossb.classList.toggle('on',!!B);if(B){label(E.bossb.firstElementChild,B.name);const K=B.kin||B.lord&&B.lord.kin,FV=K&&(B.lord||B).ai.part,q=FV?(B.lord||B).ai.part():B.hp/B.hpM;E.bossb.classList.toggle('five',!!FV);sc(bossFill,q);sc(bossLag,q);if(bnT>0){bnT-=dt;if(bnT<=0){E.bossb.lastElementChild.classList.remove('on');bnV=0}}sc(bossPo,B.state==='broken'?0:1-B.po/B.poM);{const n=B.state==='broken'?2:Math.min(2,B.pz|0);if(n!==pzN){pzN=n;for(let i=0;i<2;i++)nails[i].classList.toggle('on',i<n)}}E.bossb.classList.toggle('brk',B.state==='broken'&&!B.ex)}
  // lock-on mark
  const L=p.lock;let sh=false;if(L&&!p.dead){
    const br=L.state==='broken'&&!L.ex&&L.brk>0;
    E.lock.classList.toggle('brk',br);E.lock.classList.toggle('ready',p.finish===L);
    if(br)dash(lockRing,Math.round(100*clamp(L.t/L.brk)));
    proj(L.x,L.ly+(L.lkY||1.15*L.s),L.z);if(v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1){sh=true;E.lock.style.transform=`translate(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*height).toFixed(1)}px)`}}E.lock.style.opacity=sh&&p.state!=="exec"?1:0;
  // bars over nearby enemies
  let n=0;for(const a of G.actors){if(a===p||a.dead||a.gone||a.boss||!a.vis||n>=8)continue;if(!(a.barT>0)&&a!==L)continue;const d=hyp(a.x-p.x,a.z-p.z);if(d>22)continue;proj(a.x,a.ly+(a.def.quad?1.35:2.15)*a.s,a.z);if(v.z>1||Math.abs(v.x)>1||Math.abs(v.y)>1)continue;let t=tagP[n];if(!t){t=document.createElement('div');t.className='tag';t.innerHTML='<div class="bar"><i class="lag"></i><i class="f"></i></div><div class="po"><i></i></div>';E.tags.appendChild(t);tagP.push(t)}const q=a.hp/a.hpM;sc(t.children[0].children[0],q);sc(t.children[0].children[1],q);sc(t.children[1].firstChild,a.state==='broken'?0:1-a.po/a.poM);t.classList.toggle('brk',a.state==='broken'&&!a.ex);t.style.transform=`translate(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*height-10).toFixed(1)}px)`;t.style.display='';n++}for(;n<tagP.length;n++)tagP[n].style.display='none';
  // The opening and the road can offer a lesson on the same frame. Only paint the final caption.
  const road=tut(dt,p,M),show=ui.firstHint?ui.firstHint(dt,p,road):road;
  if(show!=null||road!=null)label(E.hint,show??road);
  E.hint.classList.toggle('on',show!=null)};
// ---------- first lessons, each waits until it is done
// a straight way on foot between two people, no gate or wall in it
const open1=(p,a)=>{const n=Math.ceil(hyp(a.x-p.x,a.z-p.z)/.45);let y=p.y;for(let i=1;i<n;i++){const u=i/n,x=lerp(p.x,a.x,u),z=lerp(p.z,a.z,u),h=G.ground(x,z,y,.8,.8);if(h==null||G.blocked(x,z,h))return false;y=h}return true};
const SK={xun:'敌人快打到时点“弹”，把攻击弹开。按住不放，会闪到他背后',shi:'按住“挡”举起钟盾。挡住以后马上按红键，是反击',jiang:'按“钩”，小的敌人会被拽过来，大的会把你拽过去',zhu:'敌人快打到时按“吞”，除了抓人的手都能吞下。再按红键，吐回去',du:'敌人的兵器发红、快打下来时按“铳”，能把他打断。外面套着圈的打不断'};
const fgt=()=>G.inFight();
const LES=[['ul','绝技攒满了，按“绝”放出来',()=>cn.u>0||cn.t>8,(p,q)=>q.at&&p.res>=100],
 ['go','推左侧摇杆走动，拖右侧空处转视角',()=>cn.w>7],
 ['ev',()=>G.P.load===0?'按“闪”避开攻击。身上轻才闪得开，穿重了会变成翻滚':'按“滚”穿过攻击，翻过去的一瞬打不到你',()=>cn.d>1,()=>G.inFight()||G.threat()],
 ['bs','他还没发现你。轻推摇杆慢慢走，到背后按红键背刺',()=>cn.b>0||cn.t>9,p=>G.actors.some(a=>a.mon&&a.ai&&!a.boss&&!a.dead&&!a.def.quad&&!a.ai.tg&&a.vis&&hyp(a.x-p.x,a.z-p.z)<9&&Math.abs(a.y-p.y)<1.4&&Math.abs(angDiff(a.yaw,Math.atan2(a.x-p.x,a.z-p.z)))<1&&open1(p,a))],
 ['at','连点红键，是一套连招',p=>p.dealt>30,fgt],
 ['lk','按准星键锁定敌人。锁定后左右划，换一个目标',p=>p.lock&&!p.autoL||cn.t>9,fgt],
 ['sk',()=>SK[G.run.id],()=>cn.s>1,fgt],
 ['ex','黄条打空，敌人会跪倒。靠近按红键处决',()=>cn.x>0||cn.t>12,fgt],
 ['br',()=>G.run.id==='du'?'打一下，再按住红键：短钩会甩成长链。再来一次就收回':'打一两下，再按住红键，会接一招重的',()=>cn.k>0||cn.t>14,fgt],
 ['po','左上角的黄条是你的韧性。挨打会掉，掉空了就会被打断',()=>cn.t>7,(p)=>fgt()&&(p.poC<(p.poB||1)*.55||p.state==='hurt')],
 ['bo','黄条打空，头目就会跪倒\n下面两颗菱形，接住他一招亮一颗\n两颗全亮，他也会跪倒',()=>cn.t>9,()=>!!G.run.fight],
 ['ch','站稳了按住红键蓄力，武器亮了再松手，最狠',()=>cn.h>0||cn.t>16,(p,q)=>q.br]];
const cn={b:0,w:0,d:0,s:0,x:0,u:0,k:0,h:0,t:0};G.onAct=a=>{if(a==='dodge')cn.d++;if(a==='skill')cn.s++;if(a==='ult'&&G.P.res>=100)cn.u++};
let lsK=null;
function tut(dt,p,M){const R=M.R;if(p.state==='exec')p.E&&p.E.back?cn.b=1:cn.x=1;if(p.state==='atk'){if(p.tag==='K')cn.k=1;if(p.tag==='H2')cn.h=1}
  // roads begun before these lessons existed keep what they had learnt, and are shown the new ones
  if(!R.les){R.les={};['go','ev','at','lk','sk','ex','ul'].slice(0,R.tut||0).forEach(k=>R.les[k]=1);if(R.tut>=99)for(const l of LES)R.les[l[0]]=1}
  if(!R.les.go)cn.w+=(p.mvd||0)*G.dt;const l=p.dead||bT>0||iT>0||M.fight&&!(M.boss&&!M.rush&&!R.les.bo&&M.boss.act!==false)||M.rush?null:M.fight?LES.find(l=>l[0]==='bo'):LES.find(l=>!R.les[l[0]]&&(!l[3]||l[3](p,R.les)));if(!l)return null
  cn.t+=dt;const s=G.words(typeof l[1]==='function'?l[1]():l[1]);if(lsK!==l[0]){lsK=l[0];cn.t=0;cn.b=cn.d=cn.s=cn.x=cn.u=cn.k=cn.h=0}E.hint.classList.toggle('bo',!!M.fight);if(cn.t>.8&&l[2](p)){R.les[l[0]]=1;G.save()}return s}
// ---------- touch, mouse, keyboard
const inp=G.inp={mx:0,mz:0,hold:0,run:0,sk:false,camX:0,n:0};let sid=null,sx0=0,sy0=0,cid=null,cx0=0,cy0=0;const keys={};const acts={a:'attack',d:'dodge',s:'skill',u:'ult',h:'heal'};
const press=(k,el)=>{G.audio.start();if(!G.P||G.paused||G.mode!=='game')return;el&&el.classList.add('on');if(k==='l'){G.toggleLock();return}if(k==='e'){const c=G.run.ctx;if(c&&c.f)c.f();else if(c&&G.time-(c.no||-9)>1){c.no=G.time;G.sfx&&G.sfx.swing&&G.sfx.step&&G.sfx.step(G.P,1);G.vib(12);E.ctx.classList.remove('nay');void E.ctx.offsetWidth;E.ctx.classList.add('nay')}return}
  // Another action takes this swing's place. Holding the old button must not ask for it again.
  if(k!=='a'&&inp.hold>0)G.P.hU=1;
  // Direction and dodge can both arrive before the next frame. Sample before choosing sprint or buffering.
  if(k==='d')steerNow();
  if(k==='s')inp.sk=true;if(k==='d'&&G.P.state!=='charge'&&!G.inFight()&&hyp(G.P.mx,G.P.mz)>.4&&!G.threat()){inp.run=.0001;inp.pd=true;return}if(k==='a'){inp.hold=.0001;G.P.hU=0;G.P.want('attack',++inp.n)}else G.P.want(acts[k]);if(k==='d')inp.run=.0001;G.onAct(acts[k])};
const rel=(k,el)=>{el&&el.classList.remove('on');if(k==='a')inp.hold=0;if(k==='d'){if(inp.pd&&inp.run<.24&&G.P){G.P.want('dodge');G.onAct('dodge')}inp.pd=false;inp.run=0}if(k==='s')inp.sk=false};
// Each thumb owns its button until it lifts. A system gesture, a lost capture or a
// second finger on that button must not trigger a delayed dodge or release another hold.
const fingers=new Map();
for(const el of E.pad.querySelectorAll('.k')){
  const k=el.dataset.k;
  const release=(cancel=false)=>{
    const hand=fingers.get(el);if(!hand)return;fingers.delete(el);
    if(cancel){
      if(k==='d'||hand.slid)inp.pd=false;
      if(k==='a'&&G.P?.state==='charge')G.P.state='free'
    }
    rel(k,el);if(k==='a'&&hand.slid)rel('d',E.kD)
  };
  el.addEventListener('pointerdown',e=>{
    e.preventDefault();if(fingers.has(el)||G.paused||G.mode!=='game')return;
    try{el.setPointerCapture(e.pointerId)}catch{}
    fingers.set(el,{id:e.pointerId,release});press(k,el)
  });
  if(k==='a')el.addEventListener('pointermove',e=>{
    const hand=fingers.get(el);
    if(!hand||hand.id!==e.pointerId||hand.slid||!inp.hold||fingers.has(E.kD))return;
    const b=E.kD.getBoundingClientRect(),x=e.clientX-(b.left+b.width/2),y=e.clientY-(b.top+b.height/2);
    if(hyp(x,y)>=b.width*.56)return;
    hand.slid=true;rel('a',el);const p=G.P;if(p?.state==='charge')p.state='free';
    press('d',E.kD);inp.run=0;if(inp.pd){inp.pd=false;p.want('dodge');G.onAct('dodge')}
  });
  // While running, let the same thumb sweep onto attack. This is one tap,
  // never a charge or a second attack if the thumb crosses the circle twice.
  if(k==='d')el.addEventListener('pointermove',e=>{
    const hand=fingers.get(el),p=G.P;
    if(!hand||hand.id!==e.pointerId||hand.slid||fingers.has(E.kA)||inp.hold||!p?.sprint||p.state!=='free'||inp.run<.24)return;
    const b=E.kA.getBoundingClientRect();
    if(hyp(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)>=b.width*.5)return;
    hand.slid=true;rel('d',el);press('a');rel('a')
  });
  for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,e=>{
    if(fingers.get(el)?.id===e.pointerId)release(n!=='pointerup')
  })
}
E.ctx.addEventListener('pointerdown',e=>{e.preventDefault();press('e')});
const tz=$('touch');const stk=E.stick,nub=stk.firstElementChild;const stickHome=()=>{stk.classList.remove('on');stk.style.left=stk.style.top=stk.style.bottom='';nub.style.transform=''};
tz.addEventListener('pointerdown',e=>{G.audio.start();if(e.pointerType==='mouse'&&G.kb&&G.kb())return;/* stopping this one would also stop mousedown, and that is where the blows come from */e.preventDefault();if(G.mode!=='game'||G.paused)return;try{tz.setPointerCapture(e.pointerId)}catch(_){}
  if(sid===null&&(G.touchControls.left?e.clientX>=innerWidth*.5:e.clientX<innerWidth*.5)&&e.clientY>innerHeight*.34){sid=e.pointerId;const m=62*ui.k;sx0=clamp(e.clientX,m,innerWidth-m);sy0=Math.min(innerHeight-m,e.clientY);stk.style.left=sx0/ui.k+'px';stk.style.top=sy0/ui.k+'px';stk.style.bottom='auto';stk.classList.add('on');mv(e)}else if(cid===null){cid=e.pointerId;cx0=e.clientX;cy0=e.clientY}});
const mv=e=>{let dx=e.clientX-sx0,dy=e.clientY-sy0;const l=hyp(dx,dy),R=48*ui.k;if(l>R*1.5){sx0+=dx*(1-R*1.5/l);sy0+=dy*(1-R*1.5/l);stk.style.left=sx0/ui.k+'px';stk.style.top=sy0/ui.k+'px';dx=e.clientX-sx0;dy=e.clientY-sy0}const k=Math.min(1,l/R),q=hyp(dx,dy)||1;nub.style.transform=`translate(${dx/q*k*48}px,${dy/q*k*48}px)`;const m=k<.16?0:Math.min(1,(k-.16)/.62);inp.mx=dx/q*m;inp.mz=dy/q*m};
tz.addEventListener('pointermove',e=>{if(e.pointerId===sid)mv(e);else if(e.pointerId===cid){if(G.paused)return;const k=G.touchControls.look/100;G.look((e.clientX-cx0)*k,(e.clientY-cy0)*k);cx0=e.clientX;cy0=e.clientY}});
const end=e=>{if(e.pointerId===sid){sid=null;inp.mx=inp.mz=0;stickHome()}if(e.pointerId===cid){cid=null;G.lookEnd()}};tz.addEventListener('pointerup',end);tz.addEventListener('pointercancel',end);tz.addEventListener('lostpointercapture',end);
let menuTap=null;
const releaseTouch=()=>{
  menuTap=null;
  for(const f of fingers.values())f.release(true);
  if(sid!==null)end({pointerId:sid});if(cid!==null)end({pointerId:cid})
};
addEventListener('blur',releaseTouch);
document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseTouch()});
for(const n of['touchstart','touchmove','touchend','gesturestart','dblclick','contextmenu'])document.addEventListener(n,e=>{
  if(n==='touchstart'&&menuTap&&e.touches.length>1)menuTap.multi=true;
  if(e.cancelable&&!e.target.closest?.('#scr,button'))e.preventDefault()
},{passive:false});
const KM={KeyJ:'a',KeyK:'d',Space:'d',KeyL:'s',KeyU:'u',KeyF:'u',KeyH:'h',KeyR:'h',KeyQ:'l',Tab:'l',KeyE:'e'},PG={KeyM:'map',KeyI:'pack',Escape:'pause'};
// the way out of whatever page is open; a page without one has to be answered
const back=()=>{const leave=S.querySelector('.inspecting [data-leave]');if(leave){leave.click();return true}for(const q of['b','x','c','l']){const b=S.querySelector(`[data-${q}=""]`);if(b){b.click();return true}}return false};G.pageBack=back;
const code=c=>G.keyIn.code?.(c)??c;
addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  const c=code(e.code);if(!c)return;
  if(S.classList.contains('on')){if(PG[c]&&!e.code.startsWith('Shift'))back();return}
  if(G.mode!=='game'||PG[c]&&G.P&&G.P.dead)return;
  if(keys[c])return;
  keys[c]=1;
  if(KM[c]&&!G.paused){e.preventDefault();press(KM[c])}
  if(PG[c])ui[PG[c]]();
  if(c==='KeyC'&&!G.paused)inp.slow=!inp.slow
});
addEventListener('keyup',e=>{
  const c=code(e.code);if(!c||e.shiftKey&&e.code.startsWith('Shift'))return;
  if(keys[c]&&KM[c])rel(KM[c]);keys[c]=0
});
const steer=(x,z)=>{const p=G.P,y=G.camYaw||0,c=Math.cos(y),s=Math.sin(y);p.mx=x*c+z*s;p.mz=-x*s+z*c};
const steerNow=()=>{
  const x=(keys.KeyD?1:0)-(keys.KeyA?1:0),z=(keys.KeyS?1:0)-(keys.KeyW?1:0);
  if(!x&&!z)return steer(inp.mx,inp.mz);
  const l=hyp(x,z),speed=inp.slow?.5:1;
  steer(x/l*speed,z/l*speed)
};
G.keyIn={press,rel,keys,inp,steer,clear(){
  releaseTouch();for(const k in keys)keys[k]=0;
  sid=cid=null;stickHome();G.lookEnd();inp.mx=inp.mz=inp.hold=inp.run=0;inp.sk=inp.pd=inp.slow=inp.fast=inp.sh=false;
  for(const el of E.pad.querySelectorAll('.k.on'))el.classList.remove('on')
}};
G.readInput=dt=>{const p=G.P;if(inp.slow&&(G.inFight()||p.state==='exec'||keys.ShiftLeft||keys.ShiftRight))inp.slow=false;/* creeping ends with the blow it was for */const cx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),cz=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);if((cx||cz)&&!p.lock)G.look(cx*dt*340,cz*dt*220);
  steerNow();p.faceT=p.lock&&!p.lock.dead?Math.atan2(p.lock.x-p.x,p.lock.z-p.z):null;p.hold=inp.sk;
  if(p.id==='shi'){
    // A released shield cannot block. A queued raise would still spend stamina and start the cooldown.
    if(!p.hold&&p.buf?.a==='skill')p.buf=null;
    if(p.hold&&p.state==='free'&&(!p.buf||p.bT<=0))p.want('skill')
  }
  const fast=!!(keys.ShiftLeft||keys.ShiftRight||inp.fast);
  if(fast){if(!inp.run)inp.run=.25}else if(inp.run>0&&inp.sh)inp.run=0;inp.sh=fast;if(inp.run>0){inp.run+=dt;if(inp.run>.24&&p.state==='free'&&hyp(p.mx,p.mz)>.4&&!p.tired){p.sprint=true;inp.pd=false}}else p.sprint=false;
  // held: the light being drawn turns heavy, or the heavy follows as soon as the last swing lets go
  p.hA=inp.hold>0;
  if(p.hA){
    inp.hold+=dt;
    if(!p.hU){
      const drawing=p.state==='atk'&&p.tag==='L'&&p.byP===inp.n&&p.t<p.wt;
      // A light blade can hit before the usual threshold. Decide on its last wind-up tick.
      if(drawing&&(inp.hold>(p.id==='xun'?.12:.17)||!(p.hs>0)&&p.t+dt>=p.wt))p.toHeavy();
      else if(inp.hold>.3)p.want('heavy')
    }else if(p.buf?.a==='heavy')p.buf=null
  }
};
E.bPack.onclick=()=>ui.pack();$('bPause').onclick=()=>ui.pause();
// A touch overlapping the other thumb can lose its native click. Single taps stay native.
function menuTouch(el,back){
  el.addEventListener('touchstart',e=>{
    if(!menuTap){const t=e.changedTouches[0];menuTap={el,id:t.identifier,x:t.clientX,y:t.clientY}}
  },{passive:true});
  for(const n of ['touchmove','touchend','touchcancel'])el.addEventListener(n,e=>{
    const tap=menuTap;if(tap?.el!==el)return;
    for(let i=0;i<e.changedTouches.length;i++){
      const t=e.changedTouches[i];if(t.identifier!==tap.id)continue;
      const x=t.clientX,y=t.clientY,hit=hyp(x-tap.x,y-tap.y)<14&&el.contains(document.elementFromPoint(x,y));
      if(n==='touchmove'&&hit)return;
      menuTap=null;
      if(n==='touchend'&&hit&&tap.multi){
        if(e.cancelable)e.preventDefault();
        el.click();
        const close=back&&G.paused&&e.touches.length&&E.scr.querySelector(back);
        if(close)menuTouch(close)
      }
    }
  },{passive:n!=='touchend'})
}
menuTouch(E.bPack,'[data-x]');menuTouch($('bPause'),'[data-c]');
G.vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
// ---------- screens
const S=E.scr;const open=(h,m)=>{
  const held=G.run?.rush&&(sid!==null||cid!==null||fingers.size);
  releaseTouch();S.innerHTML=G.words(h,1);S.classList.add('on');S.scrollTop=0;ui.stagePage?.();G.menuCam=!!m;G.menuW=h.includes('shp pk');E.hud.classList.toggle('under',G.mode==='game');S.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{G.audio.start();G.sfx.ui()}));
  // Pause already handles Continue. On the results page the same data-c resumes a saved night.
  if(held)for(const b of S.querySelectorAll('.acts button:not([data-c]),.rend [data-c]'))menuTouch(b)
};
ui.close=()=>{if(G.P&&G.P.state==='charge')G.P.state='free';S.classList.remove('on');S.innerHTML='';ui.stagePage?.();G.paused=false;G.menuCam=false;E.hud.classList.remove('under');inp.hold=inp.run=0;inp.sk=inp.pd=false};const on=(q,f)=>S.querySelectorAll(q).forEach(b=>b.addEventListener('click',()=>f(b)));
const keep=f=>{const e=S.querySelector('.in')||S,y=e.scrollTop,y2=S.scrollTop;f();(S.querySelector('.in')||S).scrollTop=y;S.scrollTop=y2};
const roadLine=R=>`${G.roadLv(R)} 级，${(n=>n?'放倒了 '+n+' 个头目，':'')(G.bossList().filter(D=>R.boss[D.id]&&!D.hide).length)}${'在'+(R.intro===1?'空冢':(G.bells.find(b=>b.id===R.bell)||G.bells[0]).n)}`;
ui.title=()=>{G.setMode('title');const c=sv.cur&&sv.road[sv.cur]?sv.cur:null;open(`<div class="pg title"><h1>沉音</h1><p class="sub">雾海上的阕城，只剩死人还在应声</p><div class="btns">${c?`<button class="btn m" data-a="go">继续<small>${G.FIGHTERS[c].n}，${roadLine(sv.road[c])}</small></button>`:'<button class="btn m" data-a="sel">开始</button>'}<div class="two">${c?'<button class="btn" data-a="sel">换人</button>':'<button class="btn" data-a="how">玩法</button>'}<button class="btn" data-a="set">设置</button></div><button class="btn" data-a="rush">连战<small>${G.sv.rush&&G.sv.rush.cur?'这一夜还没打完':'头目一个接一个，从入夜到天亮'}</small></button></div><p class="note">${c?'进度存在这台设备的浏览器里':'一个人走的路。会死很多次<br>建议戴耳机，关掉静音键'}</p></div>`);on('[data-a=go]',()=>ui.start(c));on('[data-a=sel]',ui.select);on('[data-a=rush]',ui.rushMenu);on('[data-a=how]',()=>ui.how(ui.title));on('[data-a=set]',()=>ui.settings(ui.title))};
ui.start=id=>{sv.cur=id;G.road(id);G.save();ui.close();cn.w=cn.d=cn.s=cn.x=cn.u=cn.k=cn.h=cn.t=0;lsK=null;ctxN=null;hc='';G.startRun(id);const R=G.run.R;if(!R.bells.quay)ui.banner('','雾堤','渡船只送到这里')};
const bar=(n,v,m,t)=>`<p class="sb"><span>${n}</span><i><u style="width:${clamp(v/m)*100}%"></u></i><b>${t??Math.round(v)}</b></p>`;
let selId='xun';ui.select=chosen=>{const F=G.FIGHTERS;if(typeof chosen==='string'&&F[chosen])selId=chosen;else if(G.sv.cur)selId=G.sv.cur;G.setMode('select');const stg=()=>{const R=G.sv.road[selId];G.stage(selId,G.lookOf(R?R.eq:G.START_FOR[selId]))};stg();
  const draw=()=>{const id=selId,f=F[id],K=G.KIT[id],R=G.sv.road[id],s=G.sheet(id,R?R.eq:G.START_FOR[id],R?R.lv:{},R&&R.curse),L=G.LOADS[s.load];keep(()=>open(`<div class="pg sel roadpick"><header><button data-b>‹ 返回</button><button class="tryit" data-drill>试招</button><button data-v>招式表 ›</button></header><div class="in"><div class="tabs">${Object.keys(F).map(q=>`<button data-f="${q}" class="${q===id?'on':''}" aria-pressed="${q===id}">${F[q].n}<small>${G.BASE[q].ease}</small></button>`).join('')}</div>
   <div class="sbs">${bar('生命',s.hp,170)}${bar('体力',s.st,150)}${bar('韧性',s.po,70)}${bar('负重',s.ratio,1,L.d)}${(w=>bar('快慢',.15/w,1,w<.18?'最快':w<.23?'快':w<.3?'中':'最慢'))(G.MOVES[id].L[0].wu)}${(a=>bar('霸体',a+3,74,G.AP_STEP.find(q=>a>=q[0])[1]))(G.apOf(id,'H',G.MOVES[id].H))}</div><p class="sbn">韧性：平时能挨多重。霸体：出重招时能挨多重</p>
   <div class="mv"><button data-k="a"><b>${G.BASE[id].wn}</b><span>${{xun:'出手最快，连击五段，重击从人身上穿过去',shi:'最慢最重，出手时几乎打不断',jiang:'够得远，重击放出一道刃风',du:'短钩和链锚，连击里按住就变',zhu:'远处放追魂火，近处用杖打'}[id]}</span></button><button data-k="s"><b><em>技</em>${K.s}</b><span>${K.sd}</span></button><button data-k="u"><b><em>绝</em>${K.u}</b><span>${K.ud}</span></button><p class="moveText" aria-live="polite"></p></div>
   ${R?`<button class="lnk" data-new>从头开始这个角色</button>`:''}</div><div class="go">${dRow()}<button class="btn m" data-go>${R?`继续<small>${roadLine(R)}</small>`:'上路'}</button></div></div>`));
   on('[data-b]',ui.title);on('[data-drill]',()=>G.startDrill(selId));on('[data-v]',()=>ui.moves(selId,()=>ui.select(selId),i=>G.startDrill(selId,i)));on('[data-f]',b=>{if(selId!==b.dataset.f){selId=b.dataset.f;stg();draw();G.demo('a')}});
   // A short screen has room for one description beside the three demo choices.
   const explain=b=>{
     for(const q of S.querySelectorAll('.mv [data-k]'))q.setAttribute('aria-pressed',q===b);
     S.querySelector('.moveText').textContent=b.querySelector('span').textContent
   };
   explain(S.querySelector('.mv [data-k=a]'));
   on('[data-k]',b=>{S.querySelectorAll('.mv .on').forEach(q=>q.classList.remove('on'));b.classList.add('on');explain(b);G.demo(b.dataset.k)});
   on('[data-go]',()=>ui.start(selId));dOn(draw);let sure=0;on('[data-new]',b=>{if(!sure){sure=1;b.textContent='再点一次，旧进度会清掉';return}G.newRoad(selId);G.save();stg();draw()})};draw()};
const panel=(t,body,acts,cls='')=>`<div class="pg shp ${cls}"><div class="sheet"><h2>${t}</h2><div class="in">${body}</div><div class="acts">${acts}</div></div></div>`;
// ---------- the bell: spend voices, change gear, go on
const VOICE=n=>`<p class="vo"><b>${n}</b> 遗声</p>`;
ui.x={open,on,keep,panel};ui.black=()=>{const e=$('black');e.classList.remove('dip');re(e)};ui.dip=()=>{const e=$('black');if(e.classList.contains('on')&&e.getAnimations&&e.getAnimations().some(a=>a.playState==='running'))return;e.classList.remove('on','dip');void e.offsetWidth;e.classList.add('dip')};
ui.bell=b=>{if(G.ask('bell',G.run,b))return;G.paused=true;const M=G.run,R=M.R,home=b.id===G.HUB.bell;const draw=()=>{const lv=G.roadLv(R),can=R.souls>=G.lvCost(lv-1);
    keep(()=>open(panel(b.n+'的归钟',`${VOICE(R.souls)}<p class="nt">伤好了，息也满了。路上倒下的那些，也都站起来了。</p><p class="lab">现在 ${lv} 级。${home?can?'遗声够了，去找阿应补彩，人会更强':'攒够遗声，去找阿应补彩，人会更强':can?'遗声够了。阿应在义庄等着':'阿应在义庄'}</p>${G.seven.html(R)}${home?'':`<button class="btn w" data-home>回义庄<small>那里的钟记得你的名字，会把你叫回去</small></button>`}${b.boss?`<button class="btn w" data-again>再打一次穆<small>第 ${R.cyc+2} 轮，他和路上的敌人都会更强</small></button>`:''}`,`<button class="btn" data-p>行囊</button><button class="btn m" data-x>上路</button>`),1));
    G.seven.wire(M,draw);on('[data-p]',()=>ui.pack(()=>ui.bell(b)));on('[data-x]',ui.close);on('[data-home]',()=>{ui.close();G.toHub(M)});on('[data-again]',()=>{R.cyc++;R.bell=G.HUB.bell;R.bells[G.HUB.bell]=1;M.spawnAll();ui.close();M.rematch();M.save()})};draw()};
// ---------- gear: every change shows at once on the fighter and in the numbers
const slotOf=k=>k==='ring2'?'ring':k;let pkS='body',frT=null,frA=0;
// what a change would do, as small up and down marks
const dl=(a,b)=>{const L=[];const q=(n,x,y,u='',inv)=>{const d=Math.round((y-x)*10)/10;if(d)L.push(`<span class="${d>0!==!!inv?'up':'dn'}">${n} ${d>0?'▲':'▼'}${Math.abs(d)}${u}</span>`)};q('生命',a.hp,b.hp);q('体力',a.st,b.st);q('伤害',a.dmg*100|0,b.dmg*100|0,'%');q('减伤',Math.round(a.dr*100),Math.round(b.dr*100),'%');q('韧性',a.po,b.po);q('攻速',Math.round(a.spd*100),Math.round(b.spd*100),'%');q('息',a.heals,b.heals);if(b.load===a.load)q('重量',a.w,b.w,'',1);else L.push(`<span class="${b.load<a.load?'up':'dn'}">变成${G.LOADS[b.load].n}装，${G.LOADS[b.load].d}</span>`);return L.join('')};
ui.pack=back=>{if(G.run?.rush||G.mode!=='game'||!back&&(S.classList.contains('on')||G.P.dead))return;if(!back&&(G.inFight()||G.run.fight)){ui.toast('打起来的时候，翻不了行囊');return}G.paused=true;const M=G.run,R=M.R,I=G.ITEMS;
  const draw=()=>{const s=M.sheet,L=G.LOADS[s.load],own=R.inv.filter(i=>I[i].slot===slotOf(pkS));if(pkS==='arm'&&!own.includes('arm0'))own.unshift('arm0');const free=pkS==='ring'||pkS==='ring2';
    keep(()=>open(panel('行囊',`<div><div class="ld"><p><b>${L.n}装</b>${L.long}</p><div class="lb"><i style="width:${Math.min(100,s.ratio*100)}%"></i><u style="left:36%"></u><u style="left:72%"></u></div><div class="ls"><span class="${s.load===0?'on':''}">轻，闪步</span><span class="${s.load===1?'on':''}">中，翻滚</span><span class="${s.load===2?'on':''}">重，沉滚</span></div><small><span>负重 <b>${s.w}</b> / ${s.cap}</span><span>韧性 <b>${s.po}</b></span><span>减伤 <b>${Math.round(s.dr*100)}%</b></span></small></div>
     <div class="slots">${G.SLOTS.map(([k,n])=>`<button data-s="${k}" class="${k===pkS?'on':''}${(R.fresh||[]).some(i=>I[i].slot===slotOf(k))?' new':''}">${R.eq[k]?G.iconImg(R.eq[k]):'<i class="ic"></i>'}<small>${n}</small>${R.eq[k]?I[R.eq[k]].n:'空'}</button>`).join('')}</div></div><div>
     <div class="its">${own.map(i=>{const q=I[i],e=R.eq[pkS]===i,o=free&&!e&&(R.eq.ring===i||R.eq.ring2===i);const nq={...R.eq};if(free){const z=pkS==='ring'?'ring2':'ring';if(nq[z]===i)nq[z]=nq[pkS]}nq[pkS]=e?(free?null:i):i;const D=e&&!free?'':dl(s,G.sheetFor(M.id,R,nq));return`<button data-i="${i}" class="${e?'on':''}">${G.iconImg(i)}<b>${q.n}${q.doll&&R.more?' ×'+(R.more+1):''}${(R.fresh||[]).includes(i)?'<em>新</em>':''}</b><i>${e?'用着':o?'在另一格':wt(q)}</i><span>${pkS==='arm'&&fx(q)?fx(q)+'。':''}${q.d}</span>${D?`<div class="dl">${e?'<small>脱下</small>':''}${D}</div>`:''}</button>`}).join('')||'<p class="lab">还没有找到饰物</p>'}</div>
     <div class="nums"><p><span>生命</span><b>${s.hp}</b></p><p><span>体力</span><b>${s.st}</b></p><p><span>伤害</span><b>${Math.round(s.dmg*100)}%</b></p><p><span>减伤</span><b>${Math.round(s.dr*100)}%</b></p><p><span>攻速</span><b>${Math.round(s.spd*100)}%</b></p><p><span>息</span><b>${s.heals}</b></p></div>
     <p class="lab">韧性 ${s.po}，挨这些招会不会被打断</p><div class="pz">${G.POISE_REF.map(([n,q])=>{const c=Math.max(0,Math.ceil(s.po/q)-1);return`<p class="${c?'ok':''}"><span>${n}</span><b>${c?'扛 '+Math.min(9,c)+' 下':'会被打断'}</b></p>`}).join('')}</div>${G.keysHtml?G.keysHtml(R):''}</div>`,`<button class="btn m" data-x>${back?'返回':'上路'}</button>`,'pk'),1));
    on('[data-s]',b=>{pkS=b.dataset.s;draw()});on('[data-i]',b=>{const i=b.dataset.i;R.fresh=(R.fresh||[]).filter(q=>q!==i);const nq={...R.eq};if(nq[pkS]===i){if(free)nq[pkS]=null}else{if(free){const o=pkS==='ring'?'ring2':'ring';if(nq[o]===i)nq[o]=nq[pkS]}nq[pkS]=i}
     // some things were not made to come off
     const br=free&&[R.eq.ring,R.eq.ring2].find(q=>q&&I[q].frag&&nq.ring!==q&&nq.ring2!==q);if(br){if(frT!==br||performance.now()-frA>4000){frT=br;frA=performance.now();ui.toast(I[br].n+'摘下来就碎了。真要摘，再点一次');return}frT=null;R.inv=R.inv.filter(q=>q!==br);ui.toast(I[br].n+'碎了')}R.eq=nq;M.refit();G.save();draw()});on('[data-x]',()=>{R.fresh=[];back?back():ui.close()})};if(R.fresh&&R.fresh.length){pkS=I[R.fresh[R.fresh.length-1]].slot}draw()};
ui.curse=id=>{G.paused=true;const c=G.CURSES[id],M=G.run;open(panel('诅咒：'+c.n,`<p class="ln">${c.line}</p><p class="lab">${c.from}留下的</p><div class="cur"><p class="up">${c.up}</p><p class="dn">${c.down}</p></div><p class="lab">背上以后，可以在归钟前放下或再背起。封掉的也能在那里拆开，要还掉那口息。</p>`,`<button class="btn m" data-w>背上它</button><button class="btn" data-o>封掉它<small>往后多带一口息</small></button><button class="btn" data-l>先不碰</button>`,'cz'),1);on('[data-w]',()=>{ui.close();M.curseTake(id,true);ui.toast(c.n+'缠上了你')});on('[data-o]',()=>{ui.close();M.curseTake(id,false);ui.toast('诅咒封住了，息多了一口')});on('[data-l]',ui.close)};
// what the red key can do, drawn as presses: a dot for a tap, a bar for a hold, a lit bar for a hold to the flash
ui.how=back=>{open(`<div class="pg box"><div class="wrap"><h2>玩法</h2><div class="how"><p class="kw"><b>键位。</b>WASD 走动，鼠标转视角，按住 Shift 跑，C 切换慢走。左键出招，右键技，空格闪避，F 绝，R 息。Q 或中键锁定，滚轮换目标。E 互动，I 行囊，M 地图，Esc 暂停。</p><p><b>体力。</b>绿条见底就挥不动、躲不开。收手半秒才开始恢复。</p><p><b>负重。</b>身上越重，躲得越笨。<br>轻装：闪步，快，能接连闪。<br>中装：翻滚，打不到你的时间最长。<br>重装：只能沉滚，起身慢，但是更能挨打。</p><p><b>韧性。</b>就是黄条。黄条没空，挨打也不会停手。穿得薄，黄条就短，狗咬一口就空，正在连点也会断，只有石犁例外。穿重一点才扛得住。敌人也有，打空了他会跪倒，靠近按红键处决。狗没有膝盖可跪，只会翻倒一会儿。</p><p><b>破绽。</b>头目的黄条底下有两颗钉。掐准一次，亮一颗，两颗全亮，他就跪倒，可以处决。一套连招里只算一次。</p><p><b>看光。</b>他要出手时，打人的那个地方会亮。<br>红光：弹开，他就停手。有的头目要打完一整套才停。<br>红光外面套一圈：弹得开，也算一颗钉，但是他不停。<br>紫光：弹不开，躲开它。石犁挡得住，烛吞得下，都不算钉。伸手抓人的谁都要躲，趁他刚伸手，重击能打断。<br>震开的那一圈、雷、火、天上掉下来的东西：弹不了，走开。<br>黄条打空了，什么招都会断。</p><p><b>出招。</b>连点红键是一套连招。打一两下再按住，接一招重的，打中会回一些体力。闪开、挡住、跑起来以后马上出招，招式都不一样。暂停里的招式表有全部招式。</p><p><b>蓄力。</b>按住红键，圈转满、武器亮了再松手，最狠。想收手，手指直接滑到闪避键上。</p><p><b>技。</b>每个人不同：寻弹开攻击，石犁举盾，绛甩弦钩，渡开铳打断，烛把招吞下去。掐准敌人打下来的一瞬，他会站不稳，靠近按红键处决。红光套圈的和紫光的除外。</p><p><b>背刺。</b>敌人没发现你时，慢慢走到他背后按红键。打起来以后绕到背后也行。</p><p><b>霸体。</b>兵器越重，出重招时越不容易被打断。轻招没有霸体，只有石犁例外。打完收手的时候，谁都没有。</p><p><b>绝。</b>打中敌人、弹开、挡住、险避都会攒，满一圈就能放。</p><p><b>归钟。</b>歇息会补满生命和息，路上的敌人也会重新站起来。</p><p><b>遗声。</b>死人留下的声音，用来变强。你死了，它会留在原地，回去捡。路上再死一次，就没了。</p><p><b>诅咒。</b>打倒头目后，他的诅咒可以背走。它给你力量，也要你付出代价。</p></div><div class="acts stk"><button class="btn m" data-b>知道了</button></div></div></div>`);on('[data-b]',()=>back())};
const mkey=k=>k.split(',').map(q=>/^[thf]+$/.test(q)?[...q].map(c=>`<i class="${c}"></i>`).join(''):`<s>${q}</s>`).join('');
ui.moves=(id,back,practice,learned)=>{
  const L=G.MLIST[id];
  const rows=L.map(([k,n,d],i)=>{
    const label=`<u>${mkey(k)}</u><b>${n}</b><span>${d}</span>`;
    return practice?`<button data-learn="${i}" class="${learned?.has(i)?'done':''}">${label}<em>${learned?.has(i)?'成':'›'}</em></button>`:`<p>${label}</p>`
  }).join('');
  const head=practice?`<div class="rhead"><h2>${G.FIGHTERS[id].n}的招式</h2><span>选一招试试　${learned?.size||0} / ${L.length}</span></div>`:`<h2>${G.FIGHTERS[id].n}的招式</h2>`;
  open(`<div class="pg box${practice?' movebook':''}"><div class="wrap">${head}<p class="lab lg"><i class="t"></i>点一下红键<i class="h"></i>按住<i class="f"></i>亮了再松手</p><div class="ml">${rows}</div><div class="acts stk"><button class="btn${practice?'':' m'}" data-b>${practice?'返回':'知道了'}</button></div></div></div>`);
  on('[data-b]',back);if(practice)on('[data-learn]',b=>{if(b.isConnected)practice(+b.dataset.learn)})
};
// one row, the same wherever it is asked: how long the great ones last
const dRow=()=>`<div class="dl"><span>难度<small>头目有多少命</small></span><div>${G.DIFF.map((q,i)=>`<button data-df="${i}" class="${G.diff()===i?'on':''}">${q.n}<small>${q.d}</small></button>`).join('')}</div></div>`,dOn=f=>on('[data-df]',b=>{G.setDiff(+b.dataset.df);G.sfx&&G.sfx.ui&&G.sfx.ui();f()});ui.x.dRow=dRow;ui.x.dOn=dOn;
ui.settings=back=>{open(`<div class="pg box"><div class="wrap"><h2>设置</h2><button class="btn" data-touch>触屏布局</button>${dRow()}<label class="line">音乐<input id="vM" type="range" min="0" max="100" value="${sv.vm*100}"></label><label class="line">音效<input id="vS" type="range" min="0" max="100" value="${sv.vs*100}"></label><label class="line kw">鼠标快慢<input id="vC" type="range" min="10" max="100" value="${(sv.ms||.4)*100}"></label><p class="lab">自动锁定打中的敌人</p><div class="opts">${['开','关'].map((n,i)=>`<button data-au="${i}" class="${sv.auto===!i?'on':''}">${n}</button>`).join('')}</div><p class="lab">画质</p><div class="opts">${['自动','清晰','流畅'].map((n,i)=>`<button data-q="${i}" class="${sv.q===i?'on':''}">${n}</button>`).join('')}</div>${G.taa.ok?`<p class="lab">抗锯齿</p><div class="opts">${['开','关'].map((n,i)=>`<button data-aa="${i}" class="${(sv.aa!==0)===!i?'on':''}">${n}</button>`).join('')}</div>`:''}<p class="lab">画外出招提示</p><div class="opts">${['开','关'].map((n,i)=>`<button data-edge="${i}" class="${(sv.edge!==0)===!i?'on':''}">${n}</button>`).join('')}</div><p class="lab">显示帧数</p><div class="opts">${['开','关'].map((n,i)=>`<button data-fp="${i}" class="${!!sv.fps===!i?'on':''}">${n}</button>`).join('')}</div><p class="lab">进度只存在这台设备的浏览器里</p><div class="acts stk"><button class="btn" data-b>返回</button></div></div></div>`);const vm=$('vM'),vs=$('vS');vm.oninput=()=>{sv.vm=G.audio.vm=vm.value/100;G.audio.vol();G.save()};vs.oninput=()=>{sv.vs=G.audio.vs=vs.value/100;G.audio.vol();G.save()};$('vC').oninput=e=>{sv.ms=e.target.value/100;G.save()};on('[data-q]',b=>{sv.q=+b.dataset.q;G.save();G.applyQ();ui.settings(back)});on('[data-aa]',b=>{sv.aa=b.dataset.aa==='0'?1:0;G.save();G.applyQ();ui.settings(back)});on('[data-edge]',b=>{sv.edge=1-+b.dataset.edge;ui.cues.clear();G.save();ui.settings(back)});on('[data-fp]',b=>{sv.fps=b.dataset.fp==='0'?1:0;G.save();ui.settings(back)});on('[data-au]',b=>{sv.auto=b.dataset.au==='0';G.save();ui.settings(back)});on('[data-touch]',()=>ui.touchSettings(()=>ui.settings(back)));dOn(()=>ui.settings(back));on('[data-b]',()=>back())};
const tm=s=>{s=Math.round(s);return(s/60|0)+' 分 '+String(s%60).padStart(2,'0')+' 秒'};
ui.pause=()=>{if(G.mode!=='game'||S.classList.contains('on'))return;if(G.run.rush)return G.run.rush.pause();G.paused=true;const M=G.run,R=M.R;open(`<div class="pg box see"><div class="wrap duo"><div><h2>暂停</h2><p>${G.FIGHTERS[M.id].n}　${G.roadLv(R)} 级</p><p class="lab">走了 ${tm((R.time||0)+M.time)}，倒下 ${R.deaths} 次，放倒 ${R.kills} 个</p>${(L=>L.length?`<p class="lab">放倒的头目：${L.map(D=>G.bossName(D.id)).join('、')}</p>`:'')(G.bossList().filter(D=>R.boss[D.id]&&!D.hide))}</div><div class="acts"><button class="btn m" data-c>继续</button><div class="two"><button class="btn" data-v>招式</button><button class="btn" data-m>地图</button><button class="btn" data-h>玩法</button><button class="btn" data-s>设置</button></div><button class="btn" data-q>回到标题</button><p class="lab">下次从这里继续</p></div></div></div>`);const back=()=>{S.classList.remove('on');ui.pause()};M.save();on('[data-c]',ui.close);on('[data-m]',()=>{S.classList.remove('on');ui.map(back)});on('[data-v]',()=>ui.moves(M.id,back));on('[data-h]',()=>ui.how(back));on('[data-s]',()=>ui.settings(back));on('[data-q]',()=>{M.save();ui.close();ui.title()})};
// ---------- map: the floors themselves drawn as a stacked elevation
ui.map=back=>{if(G.run?.rush||G.mode!=='game'||S.classList.contains('on'))return;G.paused=true;open(`<div class="pg box"><div class="wrap mapw"><canvas id="mapc"></canvas><div class="acts"><button class="btn" data-c>收起</button></div></div></div>`);const x=()=>back?back():ui.close();on('[data-c]',x);const c=$('mapc');c.addEventListener('click',x);drawMap(c)};
const OPEN={quay:1,yi:1,zhao:1,reed:1,market:1,dyers:1,bellows:1,hub:1,canal:1,ridge:1,gallery:1,choir:1,tower:1,organ:1,deng:1,er:1,luan:1};
// any other city says in CITIES[id].map how big a sheet it needs, where its middle is, and where the names go
const drawMap=G.drawMap=(c)=>{const QM=G.city!=='que'&&G.CITIES[G.city].map,[MW,MH,MX,MY]=QM?QM.sheet:[138,218,-5,148];const big=document.body.classList.contains('big'),land=innerHeight<560,W=big?Math.min(660,IW()-230):land?Math.min(560,innerWidth-190):Math.min(720,IW()-40);const s=big?Math.min(W/MW,(IH()-60)/MH):land?Math.min(W/MW,(innerHeight-30)/MH):Math.min(W/MW,(IH()-150)/MH),H=MH*s,dp=2*ui.k;c.width=W*dp;c.height=H*dp;c.style.height=H+'px';c.style.width=land||big?W+'px':'';const x=c.getContext('2d');x.scale(dp,dp);const ox=W/2+MX*s,oy=MY*s;const X=a=>ox+a*s,Y=(b,y)=>oy+b*s*.60-y*s*.92;const p=G.P,M=G.run,R=M.R,fy=U.uFogY.value;
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a2430');g.addColorStop(1,'#22333a');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#2f3a48';if(QM)QM.back(x,X,Y,s);else for(let i=-14;i<=14;i++){const h=14+[8,4,0,3,7,3,0,5,9][Math.abs(i)%9];x.fillRect(X(i*2.1)-s*.8,Y(-145,44+h),s*1.6,h*s*.92)}
  const old=R.all;/* a road from before this was kept */const KN=k=>old||!!(R.sa&&R.sa[k])||M.seen.has(k);const AR=G.AREAS,F=G.floors.filter(f=>!AR[f.room||f.area].off).sort((a,b)=>(a.z*.6-a.y*.1)-(b.z*.6-b.y*.1));const path=(f,dy=0)=>{x.beginPath();if(f.t==='c')x.ellipse(X(f.x),Y(f.z,f.y-dy),f.r*s,f.r*s*.6,0,0,7);else if(f.t==='r'){for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.lineTo(X(f.x+i*f.hw),Y(f.z+j*f.hd,f.y-dy))}else{const nx=f.dz*f.w,nz=-f.dx*f.w;for(const[a,b,y]of[[f.x0+nx,f.z0+nz,f.y0],[f.x1+nx,f.z1+nz,f.y1],[f.x1-nx,f.z1-nz,f.y1],[f.x0-nx,f.z0-nz,f.y0]])x.lineTo(X(a),Y(b,y-dy))}x.closePath()};
  for(const f of F){if(!KN(f.area)){path(f);x.strokeStyle='#8fa0a026';x.lineWidth=.8;x.stroke();continue}const wet=Math.max(f.y,f.y1||0)<fy+.5,op=(QM||OPEN[f.area])&&!f.roof,lum=(op?lerp(.5,.86,clamp((f.y+8)/24)):.24),base=hex(AR[f.area].pave);path(f,1.7);x.fillStyle=wet?'#1f2f33':css(base.map(v=>v*lum*.42));x.fill();path(f);x.fillStyle=wet?'#3c5a5a':css(base.map(v=>v*lum));x.fill();x.strokeStyle=wet?'#557a78':'#10161b80';x.lineWidth=.8;x.stroke();if(op&&f.t==='s'&&Math.abs(f.y1-f.y0)>.5){x.strokeStyle='#10161b66';const n=Math.round(f.l/1.3);for(let i=1;i<n;i++){const t=i/n,px=f.x0+f.dx*f.l*t,pz=f.z0+f.dz*f.l*t,y=lerp(f.y0,f.y1,t);x.beginPath();x.moveTo(X(px+f.dz*f.w),Y(pz-f.dx*f.w,y));x.lineTo(X(px-f.dz*f.w),Y(pz+f.dx*f.w,y));x.stroke()}}}
  x.textAlign='center';x.font=`${land?12:13}px CYT,serif`;const txt=(q,a,b,col='#fff6df')=>{x.lineWidth=3.4;x.strokeStyle='#0e1318dd';x.strokeText(q,a,b);x.fillStyle=col;x.fillText(q,a,b)};
  const LB=QM?QM.names:{yi:[-21,97,1],quay:[-11,75,0],market:[-7,49,2],dyers:[31,24,5],hub:[0,9,12],bellows:[-34,34,1],ridge:[-30,-20,24],zhao:[-44,-76,30],deng:[21,-86,35],er:[62,23,9],luan:[52,68,2.4],gallery:[-13,-34,20],choir:[25,-33,18],tower:[45,-12,18]};for(const k in LB)if(AR[k]&&KN(k)){const l=LB[k],hw=AR[k].n.length*(land?6:6.5)+4,a=clamp(X(l[0]),hw,W-hw);let b=Y(l[1],l[2])+4;if(p&&Math.abs(X(p.x)-a)<hw+12&&Math.abs(Y(p.z,p.y)-b+4)<15)b=Y(p.z,p.y)+(Y(p.z,p.y)<=b-3?24:-20);txt(AR[k].n,a,b)}x.font=`${land?15:18}px CY,CYT,serif`;QM?QM.title&&KN(QM.title[0])&&txt(AR[QM.title[0]].n,X(QM.title[1]),Y(QM.title[2],QM.title[3])+4,'#ffe2a0'):KN('organ')&&txt(AR.organ.n,X(0),Y(-125,44)+6,'#ffe2a0');x.font=`${land?11:12}px CYT,serif`;
  for(const b of G.bells){if(b.sk>.5)continue;const a=X(b.x),q=Y(b.z,b.y),lit=R.bells[b.id];if(!lit&&!old)continue;x.fillStyle='#0e1318';x.beginPath();x.arc(a,q,6.4,0,7);x.fill();x.fillStyle=lit?'#ffcf7a':'#7a766c';x.beginPath();x.moveTo(a-4,q+3);x.quadraticCurveTo(a-3,q-5,a,q-5);x.quadraticCurveTo(a+3,q-5,a+4,q+3);x.fill()}
  if(!QM&&!R.gate){x.strokeStyle='#e0a08a';x.lineWidth=2.4;x.beginPath();x.moveTo(X(-2.6),Y(33.9,2.5));x.lineTo(X(2.6),Y(33.9,2.5));x.stroke()}
  for(const d of G.doors)if(d.id!=='gate'&&!M.doorOpen(d)){x.strokeStyle='#e0a08a';x.lineWidth=2.2;const c=Math.cos(d.a)*d.w*.5,q=Math.sin(d.a)*d.w*.5;x.beginPath();x.moveTo(X(d.x-c),Y(d.z+q,d.y+1));x.lineTo(X(d.x+c),Y(d.z-q,d.y+1));x.stroke()}
  if(QM&&QM.over)QM.over(x,X,Y,s,R);if(!QM&&R.doors.basket){const b=G.basket;x.strokeStyle='#ffe2a0aa';x.lineWidth=1.2;x.setLineDash([4,4]);x.beginPath();x.moveTo(X(b.x0),Y(b.z0,b.y0));x.lineTo(X(b.x1),Y(b.z1,b.y1));x.stroke();x.setLineDash([])}
  for(const D of G.bossList())if(!R.boss[D.id]&&!D.hide&&(old||R.sb&&R.sb[D.id])){const a=X(D.x),q=Y(D.z,D.y);x.fillStyle='#ff9a6a';x.beginPath();x.moveTo(a,q-15);x.lineTo(a+4,q-11);x.lineTo(a,q-7);x.lineTo(a-4,q-11);x.fill();const n=G.bossName(D.id),h=x.measureText(n).width/2+3;txt(n,clamp(a,h,W-h),q+5,'#ff9a6a')}
  if(R.drop){const a=X(R.drop.x),q=Y(R.drop.z,R.drop.y);x.fillStyle='#8ff0dc';x.beginPath();x.arc(a,q,4,0,7);x.fill();txt('遗声',a,q-8,'#8ff0dc')}
  if(p){const a=X(p.x),q=Y(p.z,p.y);x.fillStyle='#0b1014';x.beginPath();x.arc(a,q,8.5,0,7);x.fill();x.fillStyle='#fff0cf';x.beginPath();x.arc(a,q,6,0,7);x.fill();x.save();x.translate(a,q);x.rotate(PI-p.yaw);x.beginPath();x.moveTo(0,-15);x.lineTo(5,-8);x.lineTo(-5,-8);x.fill();x.restore();{const nb=G.bells.find(b=>!(b.sk>.5)&&hyp(X(b.x)-a,Y(b.z,b.y)-q)<34);txt('你',a+(nb&&X(nb.x)>a?-18:18),q+5,'#fff0cf')}}};
const WICO={xun:'M8 41L34 7c1 6-1 11-5 16L14 43M6 34l10 9M27 43l13-15c1 4 0 7-3 10l-6 7M25 38l8 7',shi:'M9 43L26 22M20 12c4-5 9-7 14-5l7 8c2 5 0 10-5 14zM25 8l15 17',jiang:'M13 45L25 7M25 7c11-3 19 4 20 17-5-9-11-11-22-9M17 28l7 2',zhu:'M16 45V13c0-9 15-9 15 0v4M24 17h14l-2 16H26zM31 22v6M12 22h8',du2:'M4.5 40a4 4 0 108 0 4 4 0 10-8 0M12 32.5a4 4 0 108 0 4 4 0 10-8 0M19.5 25a4 4 0 108 0 4 4 0 10-8 0M26.5 21.5L40 8M23 11c4-7 11-9 17-3M40 8c6 6 4 13-3 17M30 12l7 7',du:'M12 44L28 20M28 20l5-8M20 14l16 9M41 12c2 9-2 15-11 16M33 6c-7 0-11 3-12 9'},SICO={xun:['弹','M10 38L30 18M24 8l4 9 10 3-9 5-2 10-6-8-10 1 6-8-4-9 9 3z'],shi:['挡','M24 5c6 4 11 5 16 5 0 16-4 27-16 33C12 37 8 26 8 10c5 0 10-1 16-5zM24 16v14'],jiang:['钩','M6 10c14 0 24 6 24 18a8 8 0 01-16 0M30 28l7-7M30 28l-7-6'],zhu:['吞','M24 9a15 15 0 1015 15M24 16a8 8 0 108 8M24 24h20M38 18l6 6-6 6'],du:['铳','M6 18h26l8-4v16l-8-4H18l-5 14H6l4-14zM18 26l3 7M43 16l3-2M44 22h3M43 28l3 2']};
ui.hud=b=>{E.hud.classList.toggle('drilling',!!(b&&G.run?.rush?.drill));E.hud.classList.toggle('off',!b);const id=b&&G.run?G.run.id:G.sv.cur||'xun';E.kA.querySelector('path').setAttribute('d',WICO[id]);E.kS.querySelector('path').setAttribute('d',SICO[id][1]);E.kS.querySelector('em').textContent=SICO[id][0];if(b){fmT=false;E.dead.classList.remove('on');bq=[];bT=iT=bnT=bnV=0;E.lock.style.opacity=0;E.bossb.classList.remove('on');E.bossb.lastElementChild.classList.remove('on');hc='';ctxN=null;E.ctx.classList.remove('on');for(const e of['banner','toast','place','word','item','hint'])E[e].classList.remove('on')}stickHome();inp.mx=inp.mz=0;inp.hold=inp.run=0;inp.sk=inp.pd=inp.slow=false;sid=cid=null};
let ldT=-1;const t0=ui.tick;ui.tick=dt=>{t0(dt);const p=G.P;if(p&&p.load!==ldT){ldT=p.load;E.kD.querySelector('em').textContent=ldT===0?'闪':'滚'}};
}
