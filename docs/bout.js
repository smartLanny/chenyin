// 接九招. Three coached blows, three with just the tell, then three by eye.
// The partner's actual contact result decides the mark. Opening fire early or
// firing a hook into an idle target is not a counter, even if it sets cnt.
'use strict';
{
const {open,on}=G.ui.x,bar=document.getElementById('drill'),[title,tip,track]=bar.children;
const ink=document.createElement('span');ink.className='nineInk';bar.append(ink);
const shapes=['plain','halo','split'],colors=['红光','红圈','紫光'],moves={xun:'弹开',shi:'巧挡',jiang:'缠住',zhu:'吞下',du:'打断'};
const write=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function blows(){
  const d=[];
  for(let i=0;i<3;i++){
    const order=[0,2,1];
    if(i)for(let j=2;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]]}
    for(const g of order)d.push({g,side:(g+i)%3,wind:[[.92,1,.98],[.76,.88,.68],[.57,.84,.66]][i][g]})
  }
  return d
}
G.Bout=class{
  constructor(S,deck,key){
    this.S=S;this.a=S.foe;this.deck=deck||blows();this.help=!!deck;this.key=key;
    this.rows=[];this.chain=this.best=this.score=0;this.rest=1.45;
    this.a.def={...S.partner,po:999,nostab:1};
    ink.innerHTML='<i></i>'.repeat(this.deck.length);bar.classList.add('nine')
  }
  get beat(){return this.deck[this.rows.length]}
  get coach(){return this.help||this.rows.length<3}
  get bare(){return !this.help&&this.rows.length>=6}
  get slip(){
    const g=this.beat.g,id=this.S.id;
    return g===2&&id!=='zhu'||g===1&&id==='du'
  }
  face(dt){
    const a=this.a,p=G.P;
    if(this.active||!this.beat||a.state!=='free'||p.state==='exec')return;
    const d=hyp(p.x-a.x,p.z-a.z);
    if(d>2.4){a.mx=(p.x-a.x)/d*.87;a.mz=(p.z-a.z)/d*.87;return}
    if(this.rest>0||Math.abs(angDiff(a.yaw,a.faceT))>.5)return;
    const {g,side,wind}=this.beat;
    p.hp=p.hpM;a.hp=a.hpM;a.po=0;
    a.begin({...a.M.L[side],gd:g,wu:wind,rc:.54,armor:1},'L');
    this.active=true;this.last=null;this.dodged=false
  }
  answer(r){
    if(!this.active)return;
    const p=G.P;
    if(r===3||r===5)this.mark(true,p.bpf&&p.state==='blink'?'看破':moves[p.id]);
    // A precise guard is the only shield contact that costs no health.
    else if(r===4)this.mark(p.hp===p.hpM,p.hp===p.hpM?'巧挡':'硬挡');
    else if(r===2){
      const clean=p.state==='evade'&&p.perf;
      this.mark(clean,clean?'险避':'避早了')
    }else this.mark(false,'中招')
  }
  mark(ok,how){
    if(!this.active)return;
    this.active=false;this.last={beat:this.beat,ok,how};
    ink.children[this.rows.length].className=ok?'clear':'miss';
    this.rows.push(this.last);
    if(ok){this.score++;this.best=Math.max(this.best,++this.chain)}else this.chain=0;
    this.rest=this.beat?this.coach?1.12:this.bare?.72:.9:1.25;
    if(this.a.state==='broken')this.a.brk=Math.min(this.a.brk,.83)
  }
  tick(dt){
    const p=G.P,a=this.a;
    if(this.active){
      if(a.state==='atk'&&p.state==='evade'&&a.t>=a.wt-.15)this.dodged=true;
      if(this.S.interrupted())this.mark(true,'打断');
      else if(a.state!=='atk')this.mark(false,'截招');
      else if(a.t>a.wt+a.mv.ac/a.sp)this.mark(false,this.dodged?'避开':'落空')
    }else{
      this.rest-=dt;
      if(!this.beat&&this.rest<=0&&p.state!=='exec'&&!this.done){this.done=true;this.end()}
    }
  }
  hint(){
    const p=G.P,a=this.a,r=this.last;
    if(r&&(this.rest>.18||!this.beat)){
      if(r.ok)return [r.how+'　连成 '+this.chain+' 招',1,true];
      if(r.how==='硬挡')return [r.beat.g===2?'紫光挡得住，险避才算准':'挡早了，等棍子快落下再举盾',0];
      if(r.how==='避早了'||r.how==='避开')return ['避开了，晚些闪才有险避',0];
      if(r.how==='落空')return ['棍子落空了，贴近些',0];
      if(r.how==='截招')return ['收手，等他先出招',0];
      return [r.beat.g===2&&p.id!=='zhu'?'紫光，迎上去闪':r.beat.g===1&&p.id==='du'?'红圈打不断，迎上去闪':'没接住，再看他起手',0]
    }
    if(!this.active)return [this.bare?'最后三招，只看兵器':this.coach?'等他挥棍，按准时机':'看光，等他出手',0];
    if(this.bare)return ['看他的手',0];
    const dodge=p.load===0?'“闪”':'“滚”',slip=this.slip;
    const key=slip?dodge:this.key,go=p.id==='shi'&&!slip?'按住':'按';
    const left=a.wt-a.t,now=this.coach&&left>0&&left<(p.id==='du'&&!slip?.35:.2);
    const label=colors[this.beat.g];
    const cue=now?label+'　现在，'+go+key:this.coach?label+(slip?'　迎着棍子按':'　等他挥棍再'+go)+key:label;
    return [cue,clamp(a.t/a.wt),now]
  }
  show(){
    const [msg,q,ready]=this.hint(),n=this.deck.length;
    write(title,(this.help?'补练':'接九招')+'　'+Math.min(n,this.rows.length+(this.last?0:1))+' / '+n);
    write(tip,G.words(msg));bar.classList.toggle('answer',!!ready);track.style.visibility=this.bare?'hidden':'';
    const f=q.toFixed(3);
    if(f!==this.S.progress){this.S.progress=f;track.firstElementChild.style.transform='scaleX('+f+')'}
  }
  end(){
    G.paused=true;
    const S=this.S,n=this.deck.length,lost=this.rows.filter(r=>!r.ok).map(r=>r.beat);
    const medals=this.rows.map(({beat,ok,how})=>`<span class="${ok?'clear':'miss'}"><small><i class="${shapes[beat.g]}" aria-hidden="true"></i>${colors[beat.g]}</small>${how}</span>`).join('');
    open(`<div class="pg box see drills"><div class="wrap duo"><div>
      <p class="lab">${G.FIGHTERS[S.id].n} · ${this.help?'补练':'接九招'}　最多连成 ${this.best} 招</p>
      <h2>${lost.length?'接准 '+this.score+' / '+n+' 招':this.help?'全接住了':'九招全中'}</h2>
      <div class="nineRows">${medals}</div></div><div class="acts">
      ${lost.length?'':'<p>下一轮，后六招还是混着来。</p>'}
      ${lost.length?`<button class="btn m" data-misses>补练失手的 ${lost.length} 招</button>`:''}
      <button class="btn${lost.length?'':' m'}" data-nine>再接九招</button>
      <div class="two"><button class="btn" data-free>放手过招</button><button class="btn" data-b>回去选人</button></div>
      </div></div></div>`);
    on('[data-misses]',()=>S.nineBlows(lost));on('[data-nine]',()=>S.nineBlows());
    on('[data-free]',()=>{S.spar=true;S.start(4)});on('[data-b]',()=>G.ui.select(S.id))
  }
}
}
