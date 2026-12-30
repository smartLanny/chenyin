// 试招. Use the ordinary controls, hit checks and reactions. The partner waits for the player to try the move.
'use strict';
{
const ui=G.ui,{open,on}=ui.x,NAMES=['连击','蓄力','化解','处决','放手过招'];
const keys={xun:'“弹”',shi:'“挡”',jiang:'“钩”',du:'“铳”',zhu:'“吞”'};
const bar=document.querySelector('#drill'),[title,tip,track]=bar.children,fill=track.firstElementChild;
const write=(e,s)=>{if(e.textContent!==s)e.textContent=s};
const court=(a,z)=>a.reset(0,12,z,z>4?PI:0);
class Drill {
  constructor(id){
    this.id=id;this.time=this.best=this.peak=0;this.drill=true;this.done=[false,false,false,false];
    this.learned=new Set();this.R=G.trialRoad(G.START_FOR[id],{});this.R.intro=2
  }
  async begin(move){
    ui.close();
    if(G.city!=='que'){G.setMode('title');await G.toCity('que')}
    G.startRun(this.id,this);
    const M=G.run;M.at='mu';M.layWinds();for(const w of G.winds){w.k=w.on?1:0;w.v=.1}
    M.foes=[{k:'husk',x:0,y:12,z:3,yaw:0,o:{}}];M.spawnAll();
    this.foe=M.foes[0].a;this.foe.ai.tick=dt=>this.face(dt);G.P.floor=this.foe.floor=1;
    this.partner=this.foe.def;this.foe.ai.answered=r=>this.contact(r);
    if(move==null)this.start(0);else this.practice(move);ui.black()
  }
  start(i){
    ui.close();const p=G.P,a=this.foe;
    this.nine=this.lesson=null;bar.classList.remove('nine');track.style.visibility='';a.def=this.partner;G.clearActions();
    court(p,5.65);court(a,i===2?3.32:3.65);p.safe={x:p.x,y:p.y,z:p.z};a.ai.reset();a.ai.tg=p;
    this.i=i;this.hits=this.damage=this.gap=this.hold=this.warn=0;
    this.swing=false;this.delay=1.25;this.last=p.lastT;this.next=null;
    p.res=i===4?100:0;G.setLock(a);G.snapCam();
    if(i===3){a.crack();a.brk=5}
    this.show()
  }
  book(back){ui.moves(this.id,back,i=>this.practice(i),this.learned)}
  practice(i){
    this.spar=false;this.start(4);
    this.lesson=new G.Practice(this,i);this.show()
  }
  nineBlows(deck){
    this.spar=false;this.start(4);G.P.res=0;
    this.nine=new G.Bout(this,deck,keys[this.id]);this.show()
  }
  face(dt){
    const p=G.P,a=this.foe;
    a.mx=a.mz=0;a.faceT=Math.atan2(p.x-a.x,p.z-a.z);
    if(this.nine){this.nine.face(dt);return}
    if(this.lesson?.back){a.faceT=PI;return}
    if(this.next!==null||!this.lesson?.reply&&this.i!==2&&!(this.i===4&&this.spar)||a.state!=='free'||p.state==='exec')return;
    this.swing=false;
    const d=hyp(p.x-a.x,p.z-a.z);
    if(d>2.45){a.mx=(p.x-a.x)/d*.58;a.mz=(p.z-a.z)/d*.58;return}
    if((this.delay-=dt)>0||Math.abs(angDiff(a.yaw,a.faceT))>.65)return;
    // A strike with a ring can be parried without making the partner kneel before the riposte.
    const m=this.lesson?.reply?a.M.L[0]:a.M.L[this.i===2?0:Math.floor(Math.random()*3)];
    const ring=this.lesson?.reply&&['xun','jiang'].includes(this.id);
    a.begin(ring?{...m,gd:1}:m,'L');
    this.swing=true;this.delay=this.i===2?1.45:.65
  }
  // A hook that caught his sleeve sets cnt too. Only his swing can confirm a deflection.
  contact(r){
    if(this.nine){this.nine.answer(r);return}
    if(!this.swing||this.next!==null)return;
    if(this.i===2&&(r>=3||r===2&&G.P.state==='evade'&&G.P.perf))this.pass(3);
    if(this.lesson?.reply&&r>=3)this.lesson.answered=true
  }
  // The gun stops a plain red blow before there can be any contact.
  interrupted(){
    const a=this.foe,p=G.P;
    return p.id==='du'&&a.state==='broken'&&a.opn&&p.cnt>0&&a.lastBy===p
  }
  onHit(by,o,d,q){
    if(o!==this.foe||this.next!==null)return;
    if(this.gap<=0){this.hits=0;this.damage=0}
    this.gap=1.65;this.hits++;this.damage+=d;
    this.best=Math.max(this.best,this.hits);this.peak=Math.max(this.peak,Math.round(this.damage));
    if(this.lesson)return;
    if(this.i===0&&this.hits>=3)this.pass(1);
    else if(this.i===1&&!q.exec&&by.tag==='H2')this.pass(2);
    else if(this.i===3&&q.exec===2&&!by.E.back)this.pass(4)
  }
  pass(n){
    if(this.next!==null)return;
    this.done[this.i]=true;this.next=n;this.hold=n===4?1.36:1.03;
    G.sfx.pick();G.ringFx(G.P.x,G.P.y,G.P.z,.5,2.5,.6,[1.35,1,.43],.25)
  }
  tick(dt){
    const a=this.foe,p=G.P;if(p.dead)return;
    this.gap-=dt;this.warn-=dt;
    if(this.nine){this.nine.tick(dt);return}
    if(this.swing&&this.interrupted())this.contact(3);
    if(this.lesson){this.lesson.tick(dt);return}
    if(this.next!==null){
      this.hold-=dt;
      if(this.hold<=0&&p.state!=='exec'){
        if(this.next===4)this.finish();else{this.start(this.next);ui.dip()}
        return
      }
    }else if(this.i===2&&this.swing){
      if(p.lastT!==this.last){this.warn=1.5;this.last=p.lastT}
    }
    if(this.i===4&&p.state==='free'&&p.dbl<=0)p.res=Math.min(100,p.res+dt*32);
    if(this.gap<=0&&a.state==='free')a.hp=a.hpM;
    if(p.hurtT<=0)p.hp=Math.min(p.hpM,p.hp+dt*12);
  }
  show(){
    if(this.nine){this.nine.show();return}
    if(this.lesson){this.lesson.show();return}
    const p=G.P,a=this.foe,i=this.i,b=i===2&&a.state==='atk'&&this.swing,ready=this.next!==null;
    const k=keys[p.id],go=p.id==='shi'?'按住'+k:'按'+k;
    const level=i===0?this.gap>0?this.hits/3:0:i===1?p.state==='charge'?p.cg/p.M.cf:0:i===2?b?a.t/a.wt:0:i===3?a.state==='broken'?1-a.t/a.brk:0:Math.max(0,this.gap/1.65);
    const now=b&&a.wt-a.t<=(p.id==='du'?.35:.21)&&a.t<a.wt+.04;
    const header=i===4?(this.spar?'对练':'放手过招')+'　'+this.hits+' 击 · '+Math.round(this.damage)+' 伤害':(i+1)+' / 4　'+NAMES[i];
    const prompt=ready?['三击连中','蓄满了','化开了','收手，练成了'][i]
      :i===0?'靠近后连点红键，打中三下'
      :i===1?p.cgL&&p.state==='charge'?'松手！':'按住红键，亮起金光再松手'
      :i===2?now?'现在，'+go:this.warn>0?'再来，等他挥刀再'+go:'刀快到身前时'+go+'，也能迎着刀闪开'
      :i===3?a.state==='broken'?'他跪下了，靠近按红键处决':'打空黄条，他跪下后靠近按红键'
      :p.res>=100?'按“绝”试绝技。暂停可换练法':'最多 '+this.best+' 击　最高 '+this.peak+' 伤害';
    write(title,header);write(tip,G.words(prompt));bar.classList.toggle('answer',!!(ready||now||p.state==='charge'&&p.cgL));
    const q=(ready?1:clamp(level)).toFixed(3);if(q!==this.progress){this.progress=q;fill.style.transform='scaleX('+q+')'}
  }
  pause(){
    G.paused=true;const back=()=>this.pause();
    open(`<div class="pg box see drills"><div class="wrap duo"><div><h2>${G.FIGHTERS[this.id].n} · 试招</h2><p>${this.nine?.help?'只练上轮没接准的招。这一轮每招都报时机。':this.nine?'接准才算。前三招报时机，最后三招只看兵器。':'用上路时的招式对练。双方都会回气，不会丢掉遗声。'}</p>
      <div class="two drillsteps">${NAMES.slice(0,4).map((s,i)=>`<button class="btn" data-step="${i}">${this.done[i]?"已练":i+1}　${s}</button>`).join('')}
      <button class="btn" data-step="4">只练出招</button><button class="btn" data-step="5">让他还手</button></div></div>
      <div class="acts"><button class="btn m" data-c>继续</button>${this.lesson?'<button class="btn" data-restart>重练 · '+this.lesson.name+'</button>':''}<button class="btn" data-nine>${this.nine?'重新接九招':'接九招 · 看光化解'}</button><div class="two"><button class="btn" data-v>挑一招练</button><button class="btn" data-s>设置</button></div><div class="two"><button class="btn" data-photo>留影</button><button class="btn" data-q>回去选人</button></div></div></div></div>`);
    on('[data-step]',b=>{const n=+b.dataset.step;this.spar=n===5;this.start(Math.min(4,n))});
    on('[data-nine]',()=>this.nineBlows());on('[data-restart]',()=>this.practice(this.lesson.i));on('[data-v]',()=>this.book(back));on('[data-s]',()=>ui.settings(back));on('[data-c]',ui.close);on('[data-q]',()=>ui.select(this.id))
  }
  finish(){
    G.paused=true;
    const missed=this.done.indexOf(false),all=missed===-1;
    const line=all?G.FIGHTERS[this.id].n+' 练成了连击、蓄力、化解和处决。':'还有'+NAMES.slice(0,4).filter((s,i)=>!this.done[i]).join('、')+'可以试试。';
    open(`<div class="pg box see drills"><div class="wrap"><h2>${all?'可以上路了':'练过了 '+this.done.filter(Boolean).length+' / 4 招'}</h2><p>${line}</p><p class="lab">还能留下来过几招。绝技用完了，收手一会儿就能再用。</p>
      <div class="acts">${all?'':'<button class="btn m" data-resume>接着练'+NAMES[missed]+'</button>'}<button class="btn${all?' m':''}" data-go>${G.sv.road[this.id]?'继续上路':'上路'}</button><div class="two"><button class="btn" data-book>挑一招练</button><button class="btn" data-nine>接九招</button></div><div class="two"><button class="btn" data-free>放手过招</button><button class="btn" data-b>回去选人</button></div></div></div></div>`);
    on('[data-nine]',()=>this.nineBlows());on('[data-book]',()=>this.book(()=>this.finish()));
    if(!all)on('[data-resume]',()=>this.start(missed));
    on('[data-go]',()=>ui.start(this.id));on('[data-b]',()=>ui.select(this.id));on('[data-free]',()=>{this.spar=true;this.start(4)})
  }
  setDiff(){}
  fell(){}
  lost(){ui.alive();if(this.nine)this.nineBlows(this.nine.help?this.nine.deck:null);else if(this.lesson)this.practice(this.lesson.i);else this.start(this.i)}
}
G.hook('prop',M=>{if(M?.rush?.drill)M.rush.show()});
G.startDrill=(id,move)=>new Drill(id).begin(move)
}
