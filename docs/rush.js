// 连战. A night begun under the old rules keeps its own order, all the way to the bell.
'use strict';
{
const ui=G.ui,LV={vit:3,str:2,end:2},LVN=8;
const HOURS={dang:'掌灯',hounds:'入夜',heng:'一更',mu:'二更',bandit:'二更半',shades:'三更',xie:'三更半',ding:'四更',xiao:'四更半',feng:'五更',robe:'鸡叫',bell:'天亮前'};
const NIGHT=Object.keys(HOURS),OLD=['hounds','heng','mu','bandit','shades','xiao','feng','robe','bell'];
const route=c=>c&&c.n===OLD.length?OLD:NIGHT;
const watch=(list,id)=>list===OLD&&id==='xiao'?'四更':HOURS[id];
const tm=s=>{const m=s/60|0,q=s-m*60;return m?m+' 分 '+String(q|0).padStart(2,'0')+' 秒':q.toFixed(1)+' 秒'};
const sv=G.rushSave=(d=G.diff())=>{
  const q=G.sv.rush||(G.sv.rush={}),s=d===2?'':d;
  // 伍 was added after 穆 in the first revision. That migration must only run once.
  if(q.cur&&!q.cur.n){if(q.cur.i>2)q.cur.i++;q.cur.n=OLD.length}
  q['f'+s]=q['f'+s]||{};q['b'+s]=q['b'+s]||{};
  return{f:q['f'+s],b:q['b'+s],get cur(){return q.cur},set cur(v){q.cur=v}}
};
const current=q=>{const c=q.cur;return c&&G.FIGHTERS[c.id]&&Number.isInteger(c.i)&&route(c)[c.i]?c:null};
// Keep the best time and number of clean fights for each length. Individual bosses share one book.
const count=f=>f.n||(f.best?8:OLD.length);
function page(q,id,n){
  const f=q.f[id]||(q.f[id]={n,far:0}),old=count(f);
  if(old===n)return f;
  if(old<n){const {past,...entry}=f;return q.f[id]={n,far:0,past:{...past,[old]:entry}}}
  const past=f.past||(f.past={});return past[n]||(past[n]={n,far:0})
}
const CARDS=[
 {k:'xi',n:'多备一口气',d:'息 +2，今晚最多能带的也多一口',f:(S,p)=>{S.m.xi=(S.m.xi||0)+1;p.healM++;p.heals=Math.min(p.healM,p.heals+2)}},
 {k:'soup',n:'一碗热汤',d:'生命全满，今晚生命上限 +15',f:(S,p)=>{S.m.hp=(S.m.hp||0)+15;S.fit();p.hp=p.hpM}},
 {k:'staff',n:'哭丧棒',d:'今晚伤害 +14%',f:S=>{S.m.dmg=(S.m.dmg||0)+.14;S.fit()}},
 {k:'belt',n:'孝带扎紧',d:'今晚韧性 +18，少受一成伤',f:S=>{S.m.po=(S.m.po||0)+18;S.m.dr=(S.m.dr||0)+.1;S.fit()}},
 {k:'lamp',n:'长明灯',d:'今晚头一回该死的时候不死，留三成半的生命',one:1,f:S=>{S.m.lamp=1}},
 {k:'wish',n:'满愿',d:'绝技立刻攒满，今晚攒得快三成半',f:(S,p)=>{S.m.res=(S.m.res||0)+.35;S.fit();p.res=100}},
 {k:'shoe',n:'新草鞋',d:'今晚体力恢复快三成，上限 +20',f:S=>{S.m.rg=(S.m.rg||0)+.3;S.m.st=(S.m.st||0)+20;S.fit()}},
 {k:'shear',n:'剪魂剪',d:'今晚处决和背袭重三成，处决后回一成血',f:S=>{S.m.xd=(S.m.xd||0)+.3;S.m.xh=.1;S.fit()}}];
class Rush{
  constructor(id,only,c,speed,pick){
    this.id=id;this.only=only||null;this.list=only?[only]:route(c);
    const own=G.sv.road[id],eq={...(c?.eq||own?.eq||G.START_FOR[id])};
    this.time=0;this.T=c?.T||0;this.i=c?.i||0;this.un=c?.un||0;this.m={...c?.m};
    this.st=c?.st?[...c.st]:[];this.df=Math.min(G.diff(),c?.df??2);
    this.R=G.trialRoad(eq,LV,c?.curse);
    if(only&&speed)this.study=new G.Study(speed,pick)
  }
  get full(){return !this.only}
  get heading(){return this.study?.single?'第 '+this.study.single.turn+' 回':this.study?'拆招':this.only?'单练':Math.min(this.i+1,this.list.length)+' / '+this.list.length}
  get detail(){return this.study?this.study.pace:G.DIFF[this.df].n}
  label(){return watch(this.list,this.list[this.i])+'　'+(this.i+1)+' / '+this.list.length}
  setDiff(d){if(this.awarded)return;this.df=Math.min(this.df,d);if(this.full){const c=sv().cur;if(c)c.df=this.df}}
  fit(){const M=G.run,p=G.P,m=this.m,s=G.sheetFor(this.id,this.R);s.hp+=m.hp||0;s.dmg*=1+(m.dmg||0);s.po+=m.po||0;s.dr=Math.min(.7,s.dr+(m.dr||0));s.res*=1+(m.res||0);s.rg+=m.rg||0;s.st+=m.st||0;s.xd+=m.xd||0;s.xh+=m.xh||0;s.heals+=m.xi||0;M.sheet=s;const h=p.heals;G.applySheet(p,s);p.heals=Math.min(h,p.healM);p.curse=this.R.curse}
  // Rebuild the fight from the same snapshot on a reload and on the other side of the gorge.
  async begin(c){
    this.awarded=false;this.cards=null;this.df=Math.min(this.df,G.diff());
    const id=this.list[this.i],D=G.BOSSES[id],city=D.city||'que';
    ui.close();
    if(G.city!==city){G.setMode('title');await G.toCity(city)}
    G.startRun(this.id,this);
    const M=G.run,p=G.P,[x,y,z,a]=D.in;
    this.fit();p.reset(x,G.ground(x,z,y,1,1)??y,z,a);p.rev=this.m.lamp===1?1:0;
    if(c){p.hp=clamp(c.hp??p.hpM,1,p.hpM);p.heals=Math.min(p.healM,c.h??p.healM);p.res=c.r??0}
    p.inv=.35;p.safe=M.fightAt={x:p.x,y:p.y,z:p.z};
    M.at=id;M.took=0;
    if(id==='shades')G.sinkTick(M,0); // drain the canal before the first breath
    M.layWinds();for(const w of G.winds){w.k=w.on?1:0;w.v=.1}
    G.snapCam();this.t0=this.T;
    if(c?.pick&&this.st.length){ui.rushPick(this,this.deal(c.pick));return}
    if(D.at0)[D.x,D.yaw]=D.at0;
    const B=M.mkBoss(id);
    if(this.study?.single)this.study.single.enter(B);
    else this.wait=id==='hounds'?.25:.7;
    if(this.full&&(!c?.eq||c.df!==this.df))this.keep();
    ui.black()
  }
  tick(dt){if(this.wait>0&&(this.wait-=dt)<=0)G.run.startBoss(this.list[this.i]);if(G.run.fight&&!G.P.dead)this.T+=dt;this.study?.show(dt)}

  pause(){
    if(this.study)return this.study.page(this);
    G.paused=true;
    const title=this.only?'单练 · '+G.bossName(this.only):this.label()+' · '+G.bossName(this.list[this.i]);
    const back=()=>this.pause();
    const note=this.awarded&&(this.full||this.record)?(this.cards?'这一场已过，先放下也能接着挑':'这一场已经记下'):this.full?'放下以后，这一夜从现在这个头目重新接着打':'三场连着打，离开后要从第一封重来。';
    const again=this.only?'<div class="two"><button class="btn" data-again>重来</button><button class="btn" data-read>拆招<small>慢看，不记成绩</small></button></div>':'';
    open(`<div class="pg box see"><div class="wrap duo"><div><h2>暂停</h2><p>${G.FIGHTERS[this.id].n}，${title}</p>
      ${this.only?'':'<p class="lab">'+note+'</p>'}</div>
      <div class="acts"><button class="btn m" data-c>继续</button>${again}
      <div class="two"><button class="btn" data-v>招式</button><button class="btn" data-s>设置</button></div>
      <div class="two"><button class="btn" data-photo>留影</button><button class="btn" data-q>${this.full?'先放下':'离开'}</button></div></div></div></div>`);
    on('[data-c]',ui.close);on('[data-v]',()=>ui.moves(this.id,back));on('[data-s]',()=>ui.settings(back));
    on('[data-again]',()=>G.startRush(this.id,this.only));on('[data-read]',()=>G.startStudy(this.id,this.only));
    on('[data-q]',()=>{if(this.abandon)return this.abandon(back);ui.close();ui.rushMenu()})
  }
  // Save the win before the fall animation. Keep the actor free to drink until the cards appear.
  refill(){const p=G.P;return {heals:Math.min(p.healM,p.heals+1),hp:Math.min(p.hpM,p.hp+p.hpM*.35),res:p.res}}
  won(){
    if(this.study||this.awarded||G.P.dead)return;
    this.awarded=true;
    const id=this.list[this.i],t=this.T-this.t0,cl=!G.run.took,q=sv(this.df),b=q.b[id]||(q.b[id]={});
    const rec=b.t==null||+t.toFixed(1)<b.t;if(rec)b.t=+t.toFixed(1);
    if(cl){b.u=1;this.un++}this.st.push({id,t,cl,rec});
    if(this.only){G.save();return}
    const i=this.i+1,f=page(q,this.id,this.list.length);f.far=Math.max(f.far||0,i);
    if(i>=this.list.length){
      q.cur=null;if(f.best==null||+this.T.toFixed(1)<f.best){f.best=+this.T.toFixed(1);f.n=i;this.rec=1}
      f.un=Math.max(f.un||0,this.un);G.save();return
    }
    const p=this.refill();this.cards=this.deal(null,i,p.hp);this.keep(this.cards,i,p)
  }
  next(){
    if(this.study){this.study.page(this,true);return}
    if(!this.awarded)return;
    if(this.only){ui.rushEnd(this,1);return}
    if(++this.i===this.list.length){ui.rushEnd(this,2);return}
    Object.assign(G.P,this.refill());this.keep(this.cards);ui.rushPick(this,this.cards)
  }
  keep(cards,i=this.i,p=G.P){
    const q=sv(this.df);
    // Never share a mutable gift with a saved checkpoint. In particular a burnt lamp stays burnt
    // only once this fight is won. Pausing starts this same fight over.
    q.cur={df:this.df,n:this.list.length,id:this.id,i,T:this.T,un:this.un,m:{...this.m},eq:{...this.R.eq},hp:p.hp,h:p.heals,r:p.res,curse:this.R.curse,st:[...this.st],pick:cards?.map(c=>c.k)};
    G.save();return q.cur
  }
  deal(keys,i=this.i,hp=G.P.hp){
    const k=G.BOSSES[this.list[i-1]].curse,c=G.CURSES[k];
    const curse=c&&this.R.curse!==k?{k:'curse',cu:1,n:c.n,d:c.up+'。'+c.down,f:S=>{S.R.curse=k;S.fit()}}:null;
    if(keys){const saved=keys.map(id=>id==='curse'?curse:CARDS.find(c=>c.k===id));if(saved.length===3&&saved.every(Boolean))return saved}
    const pool=CARDS.filter(c=>!(c.one&&this.m[c.k])&&(c.k!=='soup'||hp<=G.P.hpM*.8));
    const draw=()=>pool.splice(Math.random()*pool.length|0,1)[0];
    return[draw(),draw(),curse||draw()]
  }
  fell(by,m){
    this.by={n:by?by.name:'寂雾',m:m&&m.nm,tp:m&&m.tp};
    if(!this.full)return;
    const q=sv(this.df),f=page(q,this.id,this.list.length);
    f.far=Math.max(f.far||0,this.i);q.cur=null;G.save()
  }
}
G.night={Rush,CARDS,tm};
G.rushLost=()=>{const S=G.run&&G.run.rush;if(S?.lost)S.lost();else if(S)ui.rushEnd(S,0)};
G.startRush=(id,only,cur)=>new Rush(id,only,cur).begin(cur);
G.startStudy=(id,only,speed=.7,pick)=>new Rush(id,only,null,speed,pick).begin();
// ---------- the book, a gift between fights, and the last page
const {open,on,keep,dRow,dOn}=ui.x;
let sel=null;
const resume=c=>{sel=c.id;return G.startRush(c.id,null,c)};
const nextName=c=>G.bossName(route(c)[c.i]);
const resumeButton=(c,primary=true)=>`<button class="btn${primary?' m':''}" data-c>${c.pick?'接着挑':'接着打'}<small>${G.FIGHTERS[c.id].n} · ${c.i+1}/${c.n}　${nextName(c)}</small></button>`;
const summary=f=>f?.best?'到天亮':f?.far?'过 '+f.far+' 场':'没打过';
function oldTimes(f){
  if(!f)return '';
  const old={...f.past};if(count(f)!==NIGHT.length)old[count(f)]=f;
  return Object.entries(old).map(([n,b])=>b.best?`旧 ${n} 场　最快 ${tm(b.best)}`:b.far?`旧 ${n} 场　过了 ${b.far} 场`:'').filter(Boolean).join('　')
}
ui.rushMenu=mode=>{
  let tab=mode==='one'?2:mode===true?1:0;
  const F=G.FIGHTERS,modes=['单练','拆招','一招'];
  if(!sel)sel=current(sv())?.id||(F[G.sv.cur]?G.sv.cur:'xun');
  G.setMode('select');
  const stage=()=>G.stage(sel,G.lookOf(G.sv.road[sel]?.eq||G.START_FOR[sel]));stage();
  const draw=()=>{
    const q=sv(),c=current(q),f=q.f[sel],old=oldTimes(f),best=f?.n===NIGHT.length&&f.best;
    const tabs=Object.keys(F).map(k=>`<button data-f="${k}" class="${k===sel?'on':''}" aria-pressed="${k===sel}">${F[k].n}<small>${summary(q.f[k])}</small></button>`).join('');
    const fights=NIGHT.map((id,i)=>{
      const b=q.b[id],n=G.bossName(id);
      return `<button data-o="${id}" aria-label="${modes[tab]} ${n}"><i>${String(i+1).padStart(2,'0')}</i><b>${n}</b><span>${b?.t!=null?tm(b.t)+(b.u?'<em>无伤</em>':''):HOURS[id]}</span></button>`
    }).join('');
    keep(()=>open(`<div class="pg sel rs"><header><button data-b>‹ 返回</button><span>连战<i> · 从掌灯到天亮</i></span></header>
      <div class="in"><div class="tabs">${tabs}</div>
      <div class="rl"><p>${LVN} 级，带路上的装备。赢一场回三成半血和一口息，三样里挑一样。</p>${old?`<p class="old">${old}</p>`:''}</div>
      <div class="rhead"><div class="rmode">${modes.map((t,i)=>`<button data-study="${i}" aria-pressed="${i===tab}">${t}</button>`).join('')}</div>
        <span>${['点名字开打，不影响连战','暂停可回看，不记成绩','选对手，挑一招练三回'][tab]}</span></div><div class="wl">${fights}</div></div>
      <div class="go">${dRow()}${c?`<div class="two">${resumeButton(c)}<button class="btn" data-go>重新入夜</button></div>`:`<button class="btn m" data-go>入夜 · ${NIGHT.length} 场${best?`<small>最快 ${tm(best)}</small>`:''}</button>`}</div></div>`));
    on('[data-b]',ui.title);
    on('[data-f]',b=>{if(sel!==b.dataset.f){sel=b.dataset.f;stage();draw();G.demo('a')}});
    dOn(draw);on('[data-c]',()=>resume(c));on('[data-study]',b=>{tab=+b.dataset.study;draw()});
    on('[data-o]',b=>{
      if(tab===2)G.pickSingle(sel,b.dataset.o,draw);
      else (tab?G.startStudy:G.startRush)(sel,b.dataset.o)
    });
    on('[data-go]',()=>{
      if(!c)return G.startRush(sel);
      open(`<div class="pg box see"><div class="wrap"><h2>重新入夜？</h2><p>${F[c.id].n}${c.i?'已过 '+c.i+' 场，下一场是':'正要见'}${nextName(c)}。</p><p class="lab">重新入夜会丢掉这次进度，战绩还在。</p><div class="acts two"><button class="btn" data-b>返回</button><button class="btn m" data-new>重新入夜</button></div></div></div>`);
      on('[data-b]',draw);on('[data-new]',()=>G.startRush(sel))
    })
  };draw()
};
ui.rushPick=(S,L)=>{
  G.paused=true;const p=G.P,l=S.st[S.st.length-1],next=S.list[S.i],curse=G.CURSES[S.R.curse];
  const cards=L.map((c,i)=>`<button data-p="${i}" class="${c.cu?'cu':''}"><b>${c.n}</b>${c.cu?`<i>${curse?'换下'+curse.n:'诅咒'}</i>`:''}<span>${c.d}</span></button>`).join('');
  open(`<div class="pg shp cz rpick"><div class="sheet"><div class="rhead"><h2>${G.bossName(l.id)}</h2><button data-b>先放下</button></div>
    <div class="in"><p class="lab">用时 ${tm(l.t)}${l.cl?' · 无伤':''}${l.rec?' · 最快的一次':''}</p>
    <p class="life">生命 ${Math.ceil(p.hp)} / ${p.hpM}　息 ${p.heals} / ${p.healM}　绝技 ${Math.floor(p.res)}%</p>
    <div class="lv one cd">${cards}</div></div><p class="nx">挑一样　${S.i+1} / ${S.list.length}　<b>${G.bossName(next)}</b></p></div></div>`,1);
  let done=false;
  on('[data-b]',()=>{sel=S.id;ui.rushMenu()});
  on('[data-p]',b=>{if(done)return;done=true;L[+b.dataset.p].f(S,p);G.sfx.pick();S.begin(S.keep())})
};
ui.rushEnd=(S,w)=>{
  if(S.study){S.study.page(S,!!w);return}
  ui.alive();G.paused=true;
  const one=S.only,id=S.list[Math.min(S.i,S.list.length-1)],q=sv(S.df),b=q.b[id],by=S.by,c=current(q);
  const t=w===2?'天亮了':w===1?'放倒了':one?'没打过':'没撑过'+watch(S.list,id);
  const split=(id,d,failed)=>`<p class="${failed?'x':''}"><i>${watch(S.list,id)}</i><b>${G.bossName(id)}</b><span>${d}</span></p>`;
  const prior=S.i-S.st.length;
  const rows=one?'':`<div class="wl r">${prior>0?`<div class="lab">先前已过 ${prior} 场</div>`:''}${S.st.map(r=>split(r.id,tm(r.t)+(r.cl?'<em>无伤</em>':''))).join('')}${!w?split(id,'没过去',true):''}</div>`;
  const result=one?`<p>${G.bossName(id)}　${tm(S.T)}${S.un?' · 无伤':''}</p>${b?.t!=null?`<p class="lab">${S.st[0]?.rec?'这是最快的一次':'最快 '+tm(b.t)}</p>`:''}`:
    `<p>过了 ${S.i} / ${S.list.length} 场　${tm(S.T)}</p><p class="lab">${S.un} 场无伤${S.rec?' · 最快的一夜':''}</p>`;
  open(`<div class="pg box see rend"><div class="wrap duo"><div><p class="rlab">${G.FIGHTERS[S.id].n} · ${G.DIFF[S.df].n} · ${one?'单练':'连战'}</p><h2>${t}</h2>${result}
    ${by&&!w?`<p class="cause">${by.m?`${by.n}的「${by.m}」`:by.n}</p><p class="lab">${by.tp||''}</p>`:''}${rows}</div>
    <div class="acts"><button class="btn m" data-a>${one?'再来一次':'再来一夜'}</button>${!one&&!w?`<button class="btn" data-o>单练 · ${G.bossName(id)}</button>`:''}
    ${one&&!w?'<button class="btn" data-read>拆招<small>慢看起手，不记成绩</small></button>':''}${one&&c?resumeButton(c,false):''}<button class="btn" data-m data-b>回到连战</button></div></div></div>`);
  on('[data-read]',()=>G.startStudy(S.id,id));on('[data-a]',()=>G.startRush(S.id,one));on('[data-o]',()=>G.startRush(S.id,id));on('[data-c]',()=>resume(c));on('[data-m]',()=>{sel=S.id;ui.rushMenu()})
};
}
