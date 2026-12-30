// 行记. Read back only finished lines, answers actually given, and blows that really took health.
// The book stores text, never the callbacks that grant a gift or start another conversation.
'use strict';
{
const ui=G.ui,{open,on}=ui.x,book=G.journal={},$=id=>document.getElementById(id);
const road=()=>G.mode==='game'&&G.run&&!G.run.rush?G.run.R:null;
const plain=s=>String(s||'').replace(/[\x00-\x1f]+/g,' ').trim();
const CHATS=24,HITS=40;
// Keep only the spot where we last spoke. Someone who moves must be found again.
const people=['guide','sh','ji','zh','shan','lao'];
function meet(T,R){
  if(!R||G.city!=='que'||!T.a?.npc||T.met)return;
  const id=people.find(i=>G.folkAt(i)===T.a);
  if(!id)return;
  T.met=true;
  const p=G.P,visits=R.visits||(R.visits={});
  // The ground under the player's feet is reachable. The other person's seat has a collision hull.
  const one=v=>Math.round(v*100)/100;
  visits[id]=[one(p.x),one(p.y),one(p.z)]
}
const visitsValid=v=>v==null||typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([id,a])=>
  people.includes(id)&&Array.isArray(a)&&a.length===3&&a.every(x=>Number.isFinite(x)&&Math.abs(x)<1000));
const who=(id,R)=>id==='shan'&&R.folk?.shan_n?'缮':G.folks.find(o=>o.id===id)?.n;
book.spot=(M,id)=>{
  if(!M||M.rush||G.city!=='que'||!people.includes(id))return;
  const at=M.R.visits?.[id];
  if(at){const [x,y,z]=at;return {key:'met/'+id,n:who(id,M.R)+' · 旧处',x,y,z}}
};
// Earlier roads remember the choices, but not a location. Never consult a character's future dialogue or position.
book.people=R=>{
  const f=R.folk||{},items=f.k||{},q=[],z=f.zh||0;
  const add=(id,subject,...lines)=>q.push({id,n:who(id,R),subject,lines:lines.filter(Boolean)});
  if(R.guide?.s?.met||R.visits?.guide){
    const need=G.lvCost(G.roadLv(R)-1);
    add('guide','补彩','人身上的彩掉了，她能一笔一笔补上。','再补一回要 '+need+' 遗声。身上有 '+R.souls+'。')
  }
  if(f.sh||f.sh_d||R.visits?.sh)add('sh','梆子',
    f.sh_d?'天亮了。晌再也不用报更了。':f.sh_p===1?'我应了晌，天亮的时候叫他。':f.sh_p===2?'我叫晌在底下等。':'晌喊着快天亮了。问我见没见过晌午。',
    items.ban?'他给的梆子，在往低处去的路口敲。趁雾退下去，快去快回。':'');
  if(f.ji_m||f.ji||R.visits?.ji)add('ji',f.box?'小寿材':'寿材',
    f.box?'贾早就备好了那口小的，一文钱也没收。':
      f.ji_k&&!f.ji_q?'量完尺寸，连人带棺材给我踹下去了。下回得问问他。':
        f.ji?'贾把铺子搬去义庄了。身上有遗声，可以看看他的货。':'他请我躺进去试试。说是不合身不要钱。',
    z>=2&&z<4&&!f.box?'铸钟匠托我找一口小的。见着贾，问问他。':'');
  if(z||R.visits?.zh){
    const subject=z>=2?'阿满':items.lock||f.zh_n?'长命锁':'病儿';
    if(z>=4)add('zh',subject,'送了阿满一程。',z===4?'再去陪他爹坐一会儿。':'铸钟剩下的铜，原是要给孩子打铃铛的。');
    else if(z>=2)add('zh',subject,
      f.struck?'名册上，阿满的名字已经划掉了。':'去塔上找管名册的人，划掉阿满的名字。',
      f.box?'小寿材备好了。':'还得找一口小的。要让孩子能翻个身。',
      f.struck&&f.box?'都妥了。回去告诉他爹。':'');
    else add('zh',subject,'孩子烧得烫手。说话轻些。',
      items.lock?'拾到一把长命锁。拿给铸钟匠看看。':f.zh_n?'他说，抱孩子过渠时丢了长命锁。':'')
  }
  if(f.shan||f.shan_n||R.visits?.shan){
    const pages=[1,2,3].filter(i=>f['g'+i]).length,inHand=[1,2,3].filter(i=>items['p'+i]).length;
    add('shan','名册',
      f.shan_n?'写了那么多名字，今天才知道她叫缮。':'名册少了三页。每补回一页，她就肯替我重写一次命、力、耐。',
      '还了 '+pages+' 页，手里有 '+inHand+' 页。',
      z>=2&&!f.struck&&f.g2?'阿满那页已经交给她了。再开口问问。':'')
  }
  if(f.lao||f.lao_d||R.visits?.lao)add('lao','绳结',
    f.lao>=2?'五个结都解了。第六个，他叫我自己留着。':'一根绳，五个结。上岸的五个人，没一个回来坐过船。',
    f.lao_k&&!items.zhong&&!R.boss.dang?'他说，回空冢的钥匙在名册塔顶上。':'',
    f.lao_x?'风停了。往西的旧船能去悬关。':'',
    f.knock===2?'船工把篙借给那个人，叩了三下寨门。':f.knock===1?'吊脚寨里有人应了三声。问问老船工。':'',
    R.boss.mu?'义庄栈桥西边有副绞盘，能给送走的人放河灯。':'');
  return q
};

// These are the same plaster chips as in the bag. A handed-in object stays here as a memory.
function tokens(R,id){
  const f=R.folk||{},k=f.k||{},out=[];
  function put(code,where){
    const item=G.KEYS[code]||G.ITEMS[code];
    if(item&&where)out.push({code,n:item.n,where})
  }
  const held=code=>R.inv.includes(code)&&put(code,'在行囊里');
  if(id==='sh'){if(k.ban)put('ban','带在身上');held('plume')}
  if(id==='zh'){
    put('lock',f.zh>=2?'还给了他':k.lock&&'带在身上');
    held('lingt')
  }
  if(id==='ji'){
    put('box',f.zh>=4&&f.box?'已入土':k.box&&'带在身上');
    held('luban')
  }
  if(id==='shan')for(let i=1;i<=3;i++)put('p'+i,f['g'+i]?'已归还':k['p'+i]&&'带在身上');
  if(id==='lao'&&k.zhong)put('zhong','带在身上');
  return out
}
function remember(T,n,text){
  const R=road();
  text=plain(text);n=plain(n);
  if(!R||!text||!n)return;
  const list=R.heard||(R.heard=[]);
  // A very long conversation takes a second leaf. The newest entries go first.
  let leaf=T.leaf;
  if(!leaf||leaf.n!==n||leaf.lines.length>=9){
    leaf=T.leaf={n,city:G.city,lines:[]};
    list.unshift(leaf);if(list.length>CHATS)list.pop()
  }
  for(let i=0;i<text.length;i+=112)leaf.lines.push(text.slice(i,i+112))
}
book.line=(T,n,text)=>{
  meet(T,road());
  if(T.answer){remember(T,n,'我说　'+T.answer);T.answer=null}
  remember(T,n,text)
};
book.end=T=>{
  const R=road(),q=T.leaf;
  if(!q||!R?.heard?.includes(q))return;
  // Listening to the same directions twice should not turn out an older story.
  const a=R.heard;
  for(let i=a.length-1;i>0;i--){
    const b=a[i];
    if(b.n===q.n&&b.city===q.city&&b.lines.length===q.lines.length&&b.lines.every((s,j)=>s===q.lines[j]))a.splice(i,1)
  }
  G.save()
};
book.hit=(by,m,fell)=>{
  const R=road();
  if(!R||!by?.name||!m?.nm||!m.tp)return;
  const entries=R.blows||(R.blows=[]),n=by.name,move=m.nm;
  const i=entries.findIndex(q=>q.n===n&&q.move===move);
  const q=i<0?{n,move,times:0,falls:0}:entries.splice(i,1)[0];
  q.tip=plain(G.blowSay(m)+m.tp);q.times++;if(fell)q.falls++;
  entries.unshift(q);if(entries.length>HITS)entries.pop()
};
book.valid=R=>{
  const str=s=>typeof s==='string'&&s.length>0&&s.length<=128;
  const count=n=>Number.isSafeInteger(n)&&n>=0;
  return visitsValid(R.visits)&&(R.heard==null||Array.isArray(R.heard)&&R.heard.length<=CHATS&&R.heard.every(q=>str(q?.n)&&str(q.city)&&Object.hasOwn(G.CITIES,q.city)&&
    Array.isArray(q.lines)&&q.lines.length>0&&q.lines.length<=12&&q.lines.every(str)))&&
    (R.blows==null||Array.isArray(R.blows)&&R.blows.length<=HITS&&R.blows.every(q=>str(q?.n)&&str(q.move)&&str(q.tip)&&count(q.times)&&count(q.falls)&&q.times>=q.falls))
};
ui.journal=(back,visit)=>{
  const M=G.run,R=M.R;
  if(M.rush)return;
  G.paused=true;
  const friends=book.people(R),river=[];
  let kind=visit?2:!R.heard?.length&&R.blows?.length?1:0,filter='',i=0;
  open(`<div class="pg box journal"><div class="wrap">
    <header><h2>行记</h2><small>${G.FIGHTERS[M.id].n}</small><button class="btn" data-b>返回</button></header>
    <div class="jTabs${river.length?' withRiver':''}"><button data-kind="0">听过的话</button><button data-kind="1">吃过的招</button><button data-kind="2">旧识</button>${river.length?'<button data-kind="3">河灯</button>':''}</div>
    <div id="jNames"></div>
    <article><div class="jTitle"><h3 id="jName"></h3><small id="jInfo"></small></div><div id="jText" aria-live="polite"></div></article>
    <footer><button data-leaf="1">更早</button><span id="jCount"></span><button data-leaf="-1">更近</button></footer>
  </div></div>`);
  const S=$('scr'),body=$('jText'),names=$('jNames'),tabs=S.querySelectorAll('[data-kind]');
  const more=S.querySelector('[data-leaf="1"]'),less=S.querySelector('[data-leaf="-1"]');
  const all=()=>kind===3?river:kind===2?friends:kind===1?R.blows||[]:R.heard||[];
  const write=(s,c)=>{const p=document.createElement('p');p.textContent=s;if(c)p.className=c;body.append(p)};
  function note(q){
    const items=tokens(R,q.id);
    if(items.length){
      const list=document.createElement('div');list.className='mementos';
      for(const item of items){
        const tile=document.createElement('div'),title=document.createElement('span'),sub=document.createElement('small'),img=new Image();
        img.alt='';img.src=G.icon(item.code);title.textContent=item.n;sub.textContent=item.where;
        title.append(sub);tile.append(img,title);list.append(tile)
      }
      body.append(list)
    }
    for(const s of q.lines)write(s);
    const loc=book.spot(M,q.id);
    if(!loc){
      write(R.visits?.[q.id]?'上回在阕城见的面。回到阕城，才能在图上标出来。':'再说上几句话，就能记下这次见面的地方。','jEmpty');
      return
    }
    const b=document.createElement('button');
    b.type='button';b.className='btn';b.dataset.visit=q.id;b.textContent='在地图上看旧处';
    b.onclick=()=>{
      G.sfx?.ui();ui.close();
      ui.map(()=>ui.journal(back,q.id),q.id)
    };
    body.append(b);
    write('人会走动。图上只记上回见面的地方。','jMe')
  }
  function show(){
    const list=filter?all().filter(q=>q.n===filter):all(),q=list[i];
    $('jName').textContent=q?.n||'';
    $('jInfo').textContent=!q?'':kind>=2?q.subject:kind===1?'挨过 '+q.times+' 次'+(q.falls?' · 倒下 '+q.falls+' 次':''):G.CITIES[q.city]?.n||'';
    $('jCount').textContent=q?(i+1)+' / '+list.length:'';
    more.disabled=i+1>=list.length;less.disabled=i<=0;
    if(kind>=2)for(const b of names.children){
      const active=Number(b.dataset.who)===i;
      b.setAttribute('aria-pressed',String(active));
      if(active&&!names.hidden)b.scrollIntoView({block:'nearest',inline:'nearest'})
    }
    body.replaceChildren();
    if(!q)write(['跟路上的人说说话。听完的话，就记在这里。','碰上叫得出名字的招，挨过一次，就记在这里。','路上遇着人，停下来听两句。'][kind],'jEmpty');
    else if(kind===3){
      const div=document.createElement('div');
      div.className='riverWords';body.append(book.printLamp(q.id),div);
      for(const line of q.lines){const p=document.createElement('p');p.textContent=line;div.append(p)}
    }
    else if(kind===2)note(q);
    else if(kind===1){write(q.move,'jMove');if(q.n!==G.MONSTERS.piper.n)write(G.words(q.tip))}
    else for(const s of q.lines)write(s,s.startsWith('我说　')?'jMe':'');
    body.scrollTop=0
  }
  function choose(id){
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===kind)));
    const people=kind>=2;
    body.classList.toggle('riverPage',kind===3);
    S.querySelector('.journal').classList.toggle('people',people);
    i=kind===2?Math.max(0,friends.findIndex(o=>o.id===id)):0;filter='';
    more.textContent=kind===3?'下一盏':people?'下一位':'更早';less.textContent=kind===3?'上一盏':people?'上一位':'更近';
    names.replaceChildren();
    for(const n of people?all().map(q=>q.n):['',...new Set(all().map(q=>q.n))]){
      const b=document.createElement('button');
      b.textContent=n||'全部';b.dataset.who=names.children.length;
      b.setAttribute('aria-pressed',String(!n));
      b.onclick=()=>{
        G.sfx?.ui();
        if(people)i=Number(b.dataset.who);
        else{
          for(const el of names.children)el.setAttribute('aria-pressed',String(el===b));
          filter=n;i=0
        }
        show()
      };names.append(b)
    }
    names.hidden=names.children.length<=(people?1:2);names.scrollLeft=names.scrollTop=0;
    show()
  }
  on('[data-kind]',b=>{kind=Number(b.dataset.kind);choose()});
  on('[data-leaf]',b=>{i+=Number(b.dataset.leaf);show()});
  on('[data-b]',back);choose(visit)
};
addEventListener('resize',()=>{
  const b=document.querySelector('.journal.people #jNames [aria-pressed=true]');
  if(b)b.scrollIntoView({block:'nearest',inline:'nearest'})
});
}
