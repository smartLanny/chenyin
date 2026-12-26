// 连战. one night, every bearer in turn, from nightfall to the first light
'use strict';
{
const ui=G.ui,LV={vit:3,str:2,end:2},LVN=8;
const sv=(d=G.diff())=>{const q=G.sv.rush||(G.sv.rush={}),s=d===2?'':d;/* a night begun before 伍 was on the list */if(q.cur&&!q.cur.n){if(q.cur.i>2)q.cur.i++;q.cur.n=9}q['f'+s]=q['f'+s]||{};q['b'+s]=q['b'+s]||{};return{f:q['f'+s],b:q['b'+s],get cur(){return q.cur},set cur(v){q.cur=v}}};G.rushSave=sv;
// the whole list, finished or not. what is not built yet is named and stepped over
const NIGHT=[['hounds','入夜'],['heng','一更'],['mu','二更'],['bandit','二更半'],['shades','三更','五影'],['xiao','四更','守陵将·骁'],['feng','五更','呼名者·皋'],['robe','鸡叫','百衣和素'],['bell','天亮前','抱钟人']];
const live=()=>NIGHT.filter(q=>G.BOSSES[q[0]]),wn=id=>(NIGHT.find(q=>q[0]===id)||[])[1]||'';
const tm=s=>{const m=s/60|0,q=s-m*60;return m?m+' 分 '+String(q|0).padStart(2,'0')+' 秒':q.toFixed(1)+' 秒'};
// ---------- what may be taken up between two fights
const CARDS=[
 {k:'xi',n:'多备一口气',d:'息 +2，今晚最多能带的也多一口',f:(S,p)=>{S.m.xi=(S.m.xi||0)+1;p.healM++;p.heals=Math.min(p.healM,p.heals+2)}},
 {k:'soup',n:'一碗热汤',d:'生命全满，今晚生命上限 +15',f:(S,p)=>{S.m.hp=(S.m.hp||0)+15;S.fit();p.hp=p.hpM}},
 {k:'staff',n:'哭丧棒',d:'今晚伤害 +14%',f:S=>{S.m.dmg=(S.m.dmg||0)+.14;S.fit()}},
 {k:'belt',n:'孝带扎紧',d:'今晚韧性 +18，少受一成伤',f:S=>{S.m.po=(S.m.po||0)+18;S.m.dr=(S.m.dr||0)+.1;S.fit()}},
 {k:'lamp',n:'长明灯',d:'今晚头一回该死的时候不死，留三成半的生命',one:1,f:S=>{S.m.lamp=1;S.p().rev=1}},
 {k:'wish',n:'满愿',d:'绝技立刻攒满，今晚攒得快三成半',f:(S,p)=>{S.m.res=(S.m.res||0)+.35;S.fit();p.res=100}},
 {k:'shoe',n:'新草鞋',d:'今晚体力恢复快三成，上限 +20',f:S=>{S.m.rg=(S.m.rg||0)+.3;S.m.st=(S.m.st||0)+20;S.fit()}},
 {k:'shear',n:'剪魂剪',d:'今晚处决和背袭重三成，处决后回一成血',f:S=>{S.m.xd=(S.m.xd||0)+.3;S.m.xh=.1;S.fit()}}];
class Rush{
  constructor(id,only,cur){this.id=id;this.only=only||null;this.list=only?[only]:live().map(q=>q[0]);const own=G.sv.road[id];this.eq={...(own?own.eq:G.START_FOR[id])};this.time=0;this.T=cur?cur.T:0;this.i=cur?cur.i:0;this.un=cur?cur.un:0;this.m=cur?cur.m:{};this.cur=cur;this.st=[];this.df=Math.min(G.diff(),cur?cur.df??2:2);
    this.R={lv:{...LV},souls:0,eq:this.eq,inv:[],got:{},bell:'quay',bells:{quay:1},gate:true,boss:{},curse:cur?cur.curse:null,curses:[],sealed:[],drop:null,deaths:0,time:0,cyc:0,tut:99,kills:0,doors:{},fv:5}}
  p(){return G.P}
  // tonight's gifts are laid over the ordinary sheet
  fit(){const M=G.run,p=G.P,m=this.m,s=G.sheetFor(this.id,this.R);s.hp+=m.hp||0;s.dmg*=1+(m.dmg||0);s.po+=m.po||0;s.dr=Math.min(.7,s.dr+(m.dr||0));s.res*=1+(m.res||0);s.rg+=m.rg||0;s.st+=m.st||0;s.xd+=m.xd||0;s.xh+=m.xh||0;s.heals+=m.xi||0;M.sheet=s;const h=p.heals;G.applySheet(p,s);p.heals=Math.min(h,p.healM);p.curse=this.R.curse}
  begin(first){const M=G.run,p=G.P,id=this.list[this.i],D=G.BOSSES[id],k=first&&!this.cur?null:{hp:this.cur&&first?this.cur.hp:p.hp,h:this.cur&&first?this.cur.h:p.heals,r:this.cur&&first?this.cur.r:p.res};this.fit();
    for(const x in M.bs){const B=M.bs[x];B.a.remove();for(const c of B.kin)c.remove();delete M.bs[x]}if(M.left){M.left.remove();M.left=null}G.dropLater();G.clearHaz();G.shots.length=G.shocks.length=G.echoes.length=0;M.boss=M.B=M.fell=null;M.fight=false;M.after=0;M.at=id;if(D.at0)[D.x,D.yaw]=D.at0;M.mkBoss(id);const[x,y,z,a]=D.in;p.reset(x,G.ground(x,z,y,1,1)??y,z,a);p.rev=this.m.lamp===1?1:0;p.hp=p.hpM;if(k){p.hp=Math.min(p.hpM,k.hp);p.heals=Math.min(p.healM,k.h);p.res=k.r}
    p.inv=.35;p.safe={x:p.x,y:p.y,z:p.z};M.layWinds();for(const w of G.winds){w.k=w.on?1:0;w.v=.1}M.took=0;M.fightAt=p.safe;G.snapCam();this.t0=this.T;this.wait=id==='hounds'?.25:.7;this.cur=null;ui.black()}
  tick(dt){if(this.wait>0&&(this.wait-=dt)<=0)G.run.startBoss(this.list[this.i]);const M=G.run;if(M.fight&&!G.P.dead)this.T+=dt}
  // he is down: write it in the book, then a choice, then the next one
  next(){const M=G.run,p=G.P,id=this.list[this.i],t=this.T-this.t0,cl=!M.took,q=sv(this.df),b=q.b[id]||(q.b[id]={});const rec=!b.t||t<b.t;if(rec)b.t=+t.toFixed(1);if(cl){b.u=1;this.un++}this.st.push({id,t,cl,rec});
    if(this.only){G.save();ui.rushEnd(this,1);return}this.i++;const f=q.f[this.id]||(q.f[this.id]={far:0});f.far=Math.max(f.far,this.i);
    if(this.i>=this.list.length){q.cur=null;if(!f.best||f.n!==this.i||this.T<f.best){f.best=+this.T.toFixed(1);f.n=this.i;this.rec=1}f.un=Math.max(f.un||0,this.un);G.save();ui.rushEnd(this,2);return}
    p.heals=Math.min(p.healM+0,p.heals+1);p.hp=Math.min(p.hpM,p.hp+p.hpM*.35);this.keep();ui.rushPick(this,this.deal())}
  keep(){const p=G.P,q=sv();q.cur={df:this.df,n:this.list.length,id:this.id,i:this.i,T:+this.T.toFixed(1),un:this.un,m:this.m,hp:Math.round(p.hp),h:p.heals,r:Math.round(p.res),curse:this.R.curse};G.save()}
  deal(){const pool=CARDS.filter(c=>!(c.one&&this.m[c.k])),o=[];if(G.P.hp>G.P.hpM*.8){const i=pool.findIndex(c=>c.k==='soup');pool.splice(i,1)}while(o.length<2)o.push(pool.splice(Math.random()*pool.length|0,1)[0]);
    // the third is always what the last one was carrying
    const D=G.BOSSES[this.list[this.i-1]],c=G.CURSES[D.curse];if(c&&this.R.curse!==D.curse)o.push({k:'curse',cu:1,n:c.n,d:c.up+'。'+c.down,f:S=>{S.R.curse=D.curse;S.fit()}});else o.push(pool[Math.random()*pool.length|0]);return o}
  lost(){const q=sv(this.df);if(!this.only){q.cur=null;const f=q.f[this.id]||(q.f[this.id]={far:0});f.far=Math.max(f.far,this.i)}G.save();ui.rushEnd(this,0)}
}
G.rushLost=()=>{const S=G.run&&G.run.rush;if(S)S.lost()};
// ---------- the pages
const X=ui.x,{open,on,keep,dRow,dOn}=X;
const loan=`连战里人人都是 ${LVN} 级，兵器和衣服用自己路上的`;
let sel=null;
ui.rushMenu=()=>{if(!sel)sel=G.sv.cur&&G.FIGHTERS[G.sv.cur]?G.sv.cur:'xun';G.setMode('select');const stg=()=>{const R=G.sv.road[sel];G.stage(sel,G.lookOf(R?R.eq:G.START_FOR[sel]))};stg();
  const draw=()=>{const q=sv(),c=q.cur&&G.FIGHTERS[q.cur.id]&&q.cur.i<live().length?q.cur:null,f=q.f[sel]||{},F=G.FIGHTERS;keep(()=>open(`<div class="pg sel rs"><header><button data-b>‹ 返回</button><span>从入夜打到天亮</span></header><div class="in"><div class="tabs">${Object.keys(F).map(k=>`<button data-f="${k}" class="${k===sel?'on':''}">${F[k].n}<small>${q.f[k]&&q.f[k].best?'到天亮':q.f[k]&&q.f[k].far?'过 '+q.f[k].far+' 场':'没打过'}</small></button>`).join('')}</div>
   <p class="lab rl">一个接一个，中间不歇。赢一场回一口息，三样里挑一样。${loan}。</p>
   <div class="wl">${NIGHT.map(([id,w,n])=>{const D=G.BOSSES[id],b=q.b[id]||{};return D?`<button data-o="${id}"><i>${w}</i><b>${G.bossName(id)}</b><span>${b.t?tm(b.t)+(b.u?'<em>无伤</em>':''):'单独练'}</span></button>`:`<p><i>${w}</i><b>？</b><span>${n}，还在路上</span></p>`}).join('')}</div></div>
   <div class="go">${dRow()}${c?`<div class="two"><button class="btn m" data-c>接着打<small>${F[c.id].n}，${wn(live()[c.i][0])}</small></button><button class="btn" data-go>重新入夜</button></div>`:`<button class="btn m" data-go>入夜${f.best&&f.n===live().length?`<small>最快 ${tm(f.best)}</small>`:''}</button>`}</div></div>`));
   on('[data-b]',ui.title);on('[data-f]',b=>{if(sel!==b.dataset.f){sel=b.dataset.f;stg();draw();G.demo('a')}});on('[data-go]',()=>G.startRush(sel));dOn(draw);on('[data-c]',()=>{const c=sv().cur;sel=c.id;G.startRush(c.id,null,c)});on('[data-o]',b=>G.startRush(sel,b.dataset.o))};draw()};
ui.rushPick=(S,L)=>{G.paused=true;const p=G.P,D=G.BOSSES[S.list[S.i]],l=S.st[S.st.length-1];open(`<div class="pg shp cz"><div class="sheet"><h2>${G.WATCH[Math.min(S.i,8)]}</h2><div class="in"><p class="lab">${G.bossName(l.id)}，用了 ${tm(l.t)}${l.cl?'，没挨一下':''}${l.rec?'，最快的一次':''}。息 ${p.heals}，生命 ${Math.round(p.hp)} / ${p.hpM}</p><div class="lv one cd">${L.map((c,i)=>`<button data-p="${i}" class="${c.cu?'cu':''}"><b>${c.n}</b>${c.cu?'<i>诅咒</i>':''}<span>${c.d}</span></button>`).join('')}</div></div><p class="nx">挑一样，然后见 <b>${G.bossName(D.id)}</b></p></div></div>`,1);
  let done=0;on('[data-p]',b=>{if(done)return;done=1;const c=L[+b.dataset.p];ui.close();c.f(S,p);G.sfx.pick();S.keep();S.begin()})};
ui.rushEnd=(S,w)=>{ui.alive();G.paused=true;const one=S.only,D=G.BOSSES[S.list[Math.min(S.i,S.list.length-1)]],b=sv(S.df).b[D.id]||{},by=S.by;const t=w===2?'天亮了':w===1?'放倒了':one?'没打过':'没撑过'+wn(D.id);
  const row=S.st.map(q=>`<p><i>${wn(q.id)}</i><b>${G.bossName(q.id)}</b><span>${tm(q.t)}${q.cl?'<em>无伤</em>':''}</span></p>`).join('')+(w===0&&!one?`<p class="x"><i>${wn(D.id)}</i><b>${G.bossName(D.id)}</b><span>没过去</span></p>`:'');
  open(`<div class="pg box see"><div class="wrap duo"><div><h2>${t}</h2>${one&&w?`<p>${G.bossName(D.id)}，用了 ${tm(S.st[0].t)}${S.st[0].cl?'，没挨一下':''}</p><p class="lab">${S.st[0].rec?'这是最快的一次':'最快是 '+tm(b.t)}</p>`:w===2?`<p>一夜用了 ${tm(S.T)}${S.rec?'，最快的一次':''}</p><p class="lab">${S.un?S.un+' 场没挨一下':'每一场都挂了彩'}</p>`:''}${by&&!w?`<p>${by.m?`${by.n}的「${by.m}」`:by.n}</p><p class="lab">${by.tp||''}</p>`:''}${one?'':`<div class="wl r">${row}</div>`}</div><div class="acts"><button class="btn m" data-a>${one?'再来一次':'再来一夜'}</button>${!one&&!w?`<button class="btn" data-o>单独练${G.bossName(D.id)}</button>`:''}<button class="btn" data-m>回到连战</button></div></div></div>`);on('[data-a]',()=>G.startRush(S.id,one));on('[data-o]',()=>G.startRush(S.id,D.id));on('[data-m]',()=>{sel=S.id;ui.rushMenu()})};
G.startRush=(id,only,cur)=>{ui.close();const S=new Rush(id,only,cur);G.startRun(id,S);S.begin(1)};
}
