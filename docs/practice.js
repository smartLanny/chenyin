// Try an entry from the move list. Recognise the move that actually came out, not a sequence of key presses.
'use strict';
{
const {open,on}=G.ui.x,bar=document.getElementById('drill'),[title,tip,track]=bar.children;
const buttons={xun:'“弹”',shi:'“挡”',jiang:'“钩”',du:'“铳”',zhu:'“吞”'};
const write=(e,v)=>{if(e.textContent!==v)e.textContent=v};
const finishKey=()=>G.kb()||G.padActive?.()?'按红键':'按亮起的键';
G.Practice=class{
  constructor(S,i){
    this.S=S;this.i=i;this.L=G.MLIST[S.id];
    const [path,name,detail]=this.L[i],bits=path.split(',');
    this.name=name;this.detail=detail;this.combo=bits.pop();this.pre=bits[0];
    this.back=this.pre==='背后';this.chain=this.pre==='长链';this.run=this.pre==='跑动';
    this.step=this.pre==='闪开'||this.pre==='滚开';
    this.reply=['弹开','挡住','缠住','吞下','打断'].includes(this.pre);
    this.n=this.combo.match(/t/g)?.length||0;
    this.branch=this.n>0&&this.combo.endsWith('h');
    this.heavy=!this.pre&&this.combo==='h';
    this.shoot=S.id==='zhu'&&!this.pre&&this.combo==='ttt';
    const p=G.P,a=S.foe;
    const d=this.back?1.72:this.run?6.8:this.shoot?6:this.step?4.8:this.reply?2.32:this.chain?3.62:2;
    a.reset(0,12,p.z-d,this.back?PI:0);a.ai.tg=p;
    // Let the whole chain land without a forced execution halfway through practice.
    a.def={...S.partner,po:999};p.res=0;
    if(this.chain)p.morph(1);
    this.M=p.M;
    this.formKey=path==='技,h';
    this.lastTag=-1;this.delay=0;this.warn=0;this.ready=false;
    G.setLock(a);G.snapCam()
  }
  // The first active frame confirms a swing even if the partner has moved beyond its reach.
  actual(p,a){
    if(this.back)return p.state==='exec'&&p.E.back&&p.t>.18;
    if(this.formKey)return p.state==='blink'&&p.bk.t===a&&p.t>=.19;
    if(this.reply&&this.S.id==='du')return p.state==='exec'&&!p.E.back&&this.answered&&p.t>.18;
    if(p.state!=='atk'||p.t<p.wt)return false;
    if(this.reply)return this.answered&&p.tag==='C';
    if(this.run)return p.tag==='R';
    if(this.step)return p.tag==='D';
    if(this.branch)return p.tag==='K'&&p.mv===this.M.K[this.n-1];
    if(this.heavy)return p.tag==='H';
    if(this.combo==='f')return p.tag==='H2';
    const l=this.pre==='贴近'?this.M.N:this.M.L;
    return p.tag==='L'&&p.mv===l[this.n-1]
  }
  tick(dt){
    const S=this.S,p=G.P,a=S.foe;
    this.warn-=dt;
    if(this.ready){
      this.delay-=dt;
      if(this.delay<=0&&p.state!=='exec'&&p.state!=='flash')this.end();
      return
    }
    if(this.reply&&p.cnt<=0&&!(p.state==='atk'&&p.tag==='C'||p.id==='du'&&(a.state==='broken'||p.state==='exec')))this.answered=false;
    if(this.actual(p,a)){
      this.ready=true;this.delay=1.25;S.learned.add(this.i);
      G.sfx.pick();G.ringFx(p.x,p.y,p.z,.4,1.8,.55,[1.35,1,.43],.25);return
    }
    if(p.state==='atk'&&p.t>=p.wt&&this.lastTag!==p.atkN){
      this.lastTag=p.atkN;
      if(this.branch&&p.tag==='L'&&p.ln>this.n||this.heavy&&p.tag==='H2'||p.tag==='K'||this.combo==='f'&&p.tag==='H')this.warn=1.1
    }
    if(p.lastT!==S.last){S.last=p.lastT;this.warn=1.35}
    // A wrong branch may have changed the weapon. Restore the prescribed stance when both hands are free.
    if(p.state==='free'&&p.cT<=0&&p.id==='du'&&!!p.form!==this.chain){
      p.morph(this.chain?1:0);p.tie.snap=true;this.warn=1.1
    }
    if(a.state==='free'&&S.gap<=0){a.hp=a.hpM;a.po=0}
    if(p.hurtT<=0)p.hp=Math.min(p.hpM,p.hp+dt*12)
  }
  help(p,a){
    const k=buttons[p.id],turn=p.state==='charge',n=p.ln||0;
    if(this.ready)return ['成了　'+this.name,1,true];
    if(this.back){
      if(p.state==='exec'&&p.E.back)return ['正在背刺',.92,true];
      return p.mark()?['站在他身后，'+finishKey(),.75,true]:['绕到他背后，靠近他',0]
    }
    if(this.formKey)return ['对准他，按住技能键，直到绕到他背后',p.state==='parry'?clamp(p.t/.28):0];
    if(this.reply){
      const shield=p.id==='shi',go=(shield?'按住':'按')+k;
      if(this.answered&&(p.id==='du'?p.state==='exec'&&!p.E.back:p.state==='atk'&&p.tag==='C'))return ['接上了，等这一招出手',.92,true];
      if(this.answered&&(p.cnt>0||p.id==='du'&&a.state==='broken')){
        if(p.id==='du'&&p.finish===a)return [finishKey()+'处决',.84,true];
        return [p.id==='du'?'靠近跪下的对手，按红键处决':shield?'松开“挡”，马上按红键':'马上按红键还手',.84,true]
      }
      if(this.warn>0)return ['再试一次，等他快打到时'+go,0];
      const t=a.state==='atk'?a.wt-a.t:9,now=t<(p.id==='du'?.35:.21)&&t>-.04;
      return [now?'现在，'+go:shield?go+'，挡住后松开，马上按红键':'来招时'+go+'，接着按红键',a.state==='atk'?.7*clamp(a.t/a.wt):0,now]
    }
    if(this.run){
      if(p.state==='atk'&&p.tag==='R')return ['接上了，等这一招出手',.92,true];
      if(p.spT>0)return [p.sprint&&!G.padActive?.()&&!G.kb()?'滑到红键，或松手马上按红键':'趁还在跑，按红键',.75,true];
      if(G.padActive?.())return ['推左摇杆，按住 LT，跑起来按红键',0];
      if(G.kb())return ['向前走，按住 '+'Shift'+'，跑起来按红键',0];
      return ['向前走，按住'+(p.load===0?'“闪”':'“滚”')+'不松手，跑起来',0]
    }
    if(this.step)return p.state==='evade'&&!p.back?['马上按红键',.8,true]:['向前走，按'+(p.load===0?'“闪”':'“滚”')+'，再按红键',0];
    if(this.heavy){
      if(turn)return p.cgL?['已经蓄满，松手再试',0]:['现在就松手！',p.cg/p.M.cf,true];
      if(p.state==='atk'&&p.tag==='H')return ['接上了，等这一招出手',.92,true];
      if(p.state==='atk'||this.warn>0){
        if(p.tag==='K')return ['先停一下，直接按住红键',0];
        if(p.tag==='H2')return ['上次蓄满了，这回早些松手',0]
      }
      return ['按住红键，金光亮起前松手',0]
    }
    if(this.combo==='f')return [turn&&p.cgL?'松手！':'按住红键，手上亮起金光再松手',turn?p.cg/p.M.cf:0,turn&&p.cgL];
    if(this.branch){
      const hold=n===this.n&&(p.state==='atk'||p.cT>0);
      const first=this.n===1?'轻点一次红键':'轻点两次红键';
      return [hold?'再按一次，按住红键':this.warn>0?'先停一下，再'+first:first+'，接着按住红键',Math.min(n,this.n)/(this.n+1),hold]
    }
    const near=p.id==='zhu'&&p.near(2.5);
    if(this.shoot&&near)return ['先退远些，才放得出魂火',0];
    if(this.pre==='贴近'&&!near)return ['靠近他，才用得上杖',0];
    return ['连点红键，打出第 '+this.n+' 下',clamp(n/this.n)]
  }
  show(){
    const [text,q,on]=this.help(G.P,this.S.foe);
    write(title,G.FIGHTERS[this.S.id].n+' · '+this.name);write(tip,G.words(text));
    bar.classList.toggle('answer',!!on);
    const v=q.toFixed(3);if(v!==this.S.progress){this.S.progress=v;track.firstElementChild.style.transform='scaleX('+v+')'}
  }
  end(){
    G.paused=true;
    const S=this.S,i=this.i,done=S.learned.size,L=this.L;
    let next=i;
    do{next=(next+1)%L.length}while(next!==i&&S.learned.has(next));
    open(`<div class="pg box see drills"><div class="wrap duo"><div>
      <p class="lab">${G.FIGHTERS[S.id].n}　练成 ${done} / ${L.length} 招</p>
      <h2>${this.name}</h2><p>${this.detail}</p>
      <p class="lab">${done===L.length?'招式表上的招都使过了。':'想再练哪招，可以从招式表里挑。'}</p></div>
      <div class="acts">${done===L.length?'':`<button class="btn m" data-next>下一招 · ${L[next][1]}</button>`}
      <div class="two"><button class="btn" data-repeat>再练一次</button><button class="btn" data-book>招式表</button></div>
      <button class="btn" data-free>放手过招</button><button class="btn" data-b>回到选人</button></div></div></div>`);
    on('[data-next]',()=>S.practice(next));on('[data-repeat]',()=>S.practice(i));
    on('[data-book]',()=>S.book(()=>this.end()));on('[data-free]',()=>{S.spar=true;S.start(4)});
    on('[data-b]',()=>G.ui.select(S.id))
  }
};
}
