// 拆招. Watch the opponent's actual wind-up. A projectile can still be in flight after the recovery.
'use strict';
{
const ui=G.ui,{open,on}=ui.x,bar=document.getElementById('study');
const [phase,title,hint,progress]=bar.children;
const speeds=[.5,.7,1],names=['半速','七成速','原速'];
const write=(e,s)=>{if(e.textContent!==s)e.textContent=s};
const light=m=>m.grab||m.thr?'抓取':['红光','红光带环','紫光'][G.blowLight(m)];
const rates=speed=>`<div class="rates">${names.map((n,i)=>`<button class="btn" data-rate="${i}" aria-pressed="${speed===speeds[i]}">${n}</button>`).join('')}</div>`;
const listen=set=>on('[data-rate]',b=>{
  set(speeds[+b.dataset.rate]);
  for(const q of document.querySelectorAll('.rates button'))q.setAttribute('aria-pressed',String(q===b))
});
G.hook('leave',()=>{bar.hidden=true},'*');
G.pickSingle=(hero,id,back,speed=.7,last)=>{
  const pool=G.singleMoves(id),one=i=>G.singleMove(id,hero,i);
  const rows=pool.map(i=>{
    const m=one(i),shape=['plain','halo','split'][G.blowLight(m)];
    return `<button data-one="${i}" class="motion"><i class="${shape}" aria-hidden="true"></i><b>${m.nm}</b>
      <small>${m.nm===last?'刚中这招':light(m)}</small></button>`
  }).join('');
  const who=id==='shades'?'五影 · 你':G.bossName(id);
  open(`<div class="pg box see learn choose"><div class="wrap duo">
    <div><p class="lab">${G.FIGHTERS[hero].n} · ${who}</p><h2>挑一招</h2>
      <p>挑同一招练三回，或混着练，每招来一回。回回都补满血和体力。</p>
      ${rates(speed)}</div>
    <div class="acts"><div class="swings">${rows}</div>
      <button class="btn" data-one="-1">混着练</button>
      <button class="btn" data-b>‹ 返回</button></div>
  </div></div>`);
  listen(v=>speed=v);
  on('[data-one]',b=>{if(b.isConnected)G.startStudy(hero,id,speed,+b.dataset.one)});
  on('[data-b]',back)
};
G.Study=class{
  constructor(speed,pick){
    if(pick!=null)this.single=new G.Single(pick);
    this.speed=speeds.includes(speed)?speed:.7;
    this.hits=this.evades=0;this.film=new G.Reel()
  }
  get pace(){return names[speeds.indexOf(this.speed)]}
  hit(by,m){
    this.hits++;
    if(this.single)this.single.hurt=true;
    if(m?.nm&&m.tp)this.last={n:m.nm,by:by?.name,tip:G.blowSay(m)+m.tp}
  }
  slip(){this.evades++;if(this.single)this.single.perfect=true}
  show(dt){
    const drill=this.single;
    if(drill){
      if(drill.done)return;
      drill.tick(dt);
      if(drill.done){this.page(G.run.rush,true);return}
    }
    const p=G.P,a=G.run.fight&&!p.dead&&G.attackThreat(p);
    this.active=a;
    if(!a&&!drill){if(!bar.hidden)bar.hidden=true;return}
    const m=a?a.mv:drill.move;
    let part,tone,k,tag;
    if(a){
      const [i,t]=a.phase();
      part=['起手','出手','收招'][i];tag=light(m);
      k=i?i===1?1:1-t:t;tone=i===2?'rest':G.blowLight(m)===2?'violet':'red'
    }else{
      const r=drill.result;
      part=drill.turn+' / 3';tag=r?r.how:drill.sent?'留神':'预备';
      k=r?.clean?1:0;tone=r&&!r.clean?'red':'rest'
    }
    write(phase,part);write(title,m.nm);write(hint,tag);
    progress.style.transform='scaleX('+clamp(k).toFixed(3)+')';
    if(bar.className!==tone)bar.className=tone;
    if(bar.hidden)bar.hidden=false
  }
  review(){
    const d=this.single,t=d.tries;
    const summary=`<p class="counts">无伤 ${t.filter(r=>r.clean).length} / ${t.length}</p>`;
    const marks=t.map((r,i)=>`<li class="${r.clean?'clean':''}"><span>${i+1}</span>${r.move.nm}<small>${r.action||''}</small><b>${r.how}</b></li>`).join('');
    const missed=t.find(r=>!r.clean),m=missed?.move||d.move;
    const tips={'右抓':'朝他伸来的手闪过去。整场交手还要防第二爪。','右抡':'等他抡过来再闪。整场交手还要防他回抡。','坐骑横扫':'看右手的椎。整场交手还会从左边再扫一次。','点名':'看地上的圈，缩满时弹开，或者往旁边躲。'};
    const tip=missed?.how==='震波击中'?'落地还会震开一圈。早退到圈外，或留一步迎着光圈闪。':tips[m.nm]||G.blowSay(m)+m.tp;
    return `${t.length?summary+`<ol class="attempts">${marks}</ol>`:''}<p class="last">${m.nm} · ${light(m)}</p><p>${tip}</p>`
  }
  page(S,won){
    const end=won!==undefined,id=S.only,d=this.single;
    if(end){ui.alive();bar.hidden=true}
    G.paused=true;
    let head=end?won?'放倒了':'再看一遍':'拆招';
    if(d)head=end?d.tries.every(r=>r.clean)?'三回无伤':'练过三回':d.pick<0?'混着练':'第 '+d.turn+' 回';
    const last=this.last,tip=last?`<p class="last">${last.by||G.bossName(id)} · ${last.n}</p><p>${last.tip}</p>`:
      '<p>横线填满时出手。收招时也要留意飞来的箭和脚下的火。</p>';
    const info=d?this.review():`<p class="counts">受击 ${this.hits} 次　险避 ${this.evades} 次</p>${tip}`;
    const reel=this.film.ready?'<button class="btn" data-replay>回看刚才</button>':'';
    const again=`<button class="btn${end?' m':''}" data-again>${d?'再练三回':'从头拆招'}</button>`;
    const play='<button class="btn m" data-c>继续</button>';
    const tools='<div class="two"><button class="btn" data-v>招式</button><button class="btn" data-s>设置</button></div><div class="two"><button class="btn" data-photo>留影</button><button class="btn" data-q>回到连战</button></div>';
    const choose=`<button class="btn" data-choose>${d?'换一招':'挑一招练'}</button>`;
    open(`<div class="pg box see learn"><div class="wrap duo"><div>
      <p class="lab">${G.FIGHTERS[S.id].n} · ${G.bossName(id)}　拆招不记成绩</p>
      <h2>${head}</h2>${info}
    </div><div class="acts">${rates(this.speed)}${end?'':play}
      ${reel?`<div class="two">${reel}${again}</div>`:again}
      ${d?`<div class="two">${choose}<button class="btn" data-full>整场拆招</button></div>`:choose}
      ${end?'<button class="btn" data-normal>单练 · 记成绩</button><button class="btn" data-b data-q>回到连战</button>':tools}</div></div></div>`);
    listen(v=>this.speed=v);
    const back=()=>this.page(S,won);
    on('[data-choose]',()=>G.pickSingle(S.id,id,back,this.speed,last?.n));
    on('[data-full]',()=>G.startStudy(S.id,id,this.speed));
    on('[data-replay]',()=>this.film.page(back));
    on('[data-v]',()=>ui.moves(S.id,back));on('[data-s]',()=>ui.settings(back));
    on('[data-c]',ui.close);on('[data-q]',()=>ui.rushMenu(d?'one':true));
    on('[data-again]',()=>G.startStudy(S.id,id,this.speed,d?.pick));on('[data-normal]',()=>G.startRush(S.id,id))
  }
};
}
