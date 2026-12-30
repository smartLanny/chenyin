// The two cities, drawn as stacked elevations. Directions only come from marks already on the sheet.
'use strict';
{
const ui=G.ui,{open,on}=ui.x,U=G.U,$=id=>document.getElementById(id);
// A label may have been pushed aside to avoid hiding a stair. Aim at the closest clear patch of its own floor.
function aim(k){
  let a=k;
  if(k.key.startsWith('area/')){
    const id=k.key.slice(5);
    a=G.nearNode(k,G.nav.filter(n=>n.f?.area===id&&!n.f.roof&&!G.AREAS[n.f.room||id].off))||k
  }
  return {key:k.key,n:k.n,x:a.x,y:a.y,z:a.z,city:G.city}
}
const range=(a,p)=>Math.round(Math.hypot(a.x-p.x,a.z-p.z,a.y-p.y))+' 米'+(a.y-p.y>3?' · 高处':p.y-a.y>3?' · 低处':'');
// A gold thread is only offered where a traveller can already walk. Do not reveal rooms,
// take monster leaps, assume a lift is waiting or find shortcuts through a closed door.
const flat=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const familiar=(M,f)=>f&&!G.AREAS[f.room||f.area]?.off&&!!(M.R.all||M.R.sa?.[f.area]||M.seen.has(f.area));
function canWalk(M,a,b,slack=0,margin=0,profile=false){
  const d=flat(a,b),n=Math.max(1,Math.ceil((d-slack)/.17)),r=Math.max(M.p.r||0,.35)+margin;
  const end=d>0?Math.max(0,1-slack/d):1;
  let y=a.y,low=Math.min(a.y,b.y),at;
  for(let i=1;i<=n;i++){
    const k=i/n*end,x=a.x+(b.x-a.x)*k,z=a.z+(b.z-a.z)*k;
    y=G.ground(x,z,y);
    if(y===null||y<U.uFogY.value+.55||!familiar(M,G.gF)||G.blocked(x,z,y,r))return false
    if(profile&&y<low){low=y;at=k}
  }
  // A straight crossing between two stairs can dip below both ends.
  const ok=Math.abs(b.y-y)<.64;
  if(ok&&profile)b.dip=at&&{x:lerp(a.x,b.x,at),y:low,z:lerp(a.z,b.z,at)};
  return ok
}
function trace(M,a){
  const id=a.key.startsWith('boss/')&&a.key.slice(5),gates=id&&G.winds.filter(w=>w.b===id&&w.go&&w.on);
  if(!gates?.length)return trail(M,a);
  // A sealed court ends the walk outside the wind. Use the shortest known way in.
  const floor=G.gF;
  try{
    let best;
    for(const w of gates){
      const dx=Math.sin(w.a),dz=Math.cos(w.a),x=w.x+1.35*dx,z=w.z+1.35*dz,y=G.ground(x,z,w.y,1.4,1.4);
      const entry={key:a.key,x,y,z},stair=G.gF;
      // The mark already records a past encounter. A lazy spawn callback
      // may alter the scene, so never call one just to read the map.
      if(y===null||M.bs[id]?.a.dead)continue;
      let q=entry;
      // A fight may start before its last stair gets a place name. Stop the
      // thread on known ground and keep the ordinary bearing for that stair.
      if(!familiar(M,stair)){
        if(!M.R.sb?.[id]||gates.length!==1||stair.t!=='s')continue;
        for(let d=1.7;d<8&&G.gF===stair;d+=.35){
          const x=w.x+d*dx,z=w.z+d*dz,y=G.ground(x,z,q.y);
          if(y===null||G.blocked(x,z,y,M.p.r)){q=null;break}
          q={key:a.key,x,y,z}
        }
        if(!q||!familiar(M,G.gF))continue
      }
      if(flat(M.p,q)<5&&canWalk(M,M.p,q))return;
      const r=trail(M,q);
      if(r&&(!best||r.total<best.total)){best=r;r.entry=entry;if(q!==entry)r.edge=q}
    }
    return best
  }finally{G.gF=floor}
}
function trail(M,a){
  if(!G.nav?.length||M.riding||M.fight||M.p.dead||M.p.inFog||flat(M.p,a)<5)return;
  const start={x:M.p.x,y:M.p.y,z:M.p.z},floor=G.gF;
  const slack=a.key.startsWith('bell/')?1.2:0;
  try{
    // Start and finish on the correct level. The bell post itself is a solid object.
    function anchor(q,finish){
      let best,dist=25;
      for(const n of G.nav){
        const d=(q.x-n.x)**2+(q.z-n.z)**2+4*(q.y-n.y)**2;
        if(d>=dist||!familiar(M,n.f)||G.blocked(n.x,n.z,n.y,M.p.r))continue;
        if(finish?canWalk(M,n,q,slack):canWalk(M,q,n)){best=n;dist=d}
      }
      return best
    }
    const origin=anchor(start),end=anchor(a,true);if(!origin||!end)return;
    // An archway which was shut when the city was built can be open today.
    // A long edge is only useful if there is now continuous ground all the way.
    const list=G.path(origin,end,(u,v,e)=>e.k!==2&&familiar(M,v.f)&&canWalk(M,u,v));
    if(!list)return;
    list.push({x:a.x,y:a.y,z:a.z});
    // Pull the path taut over long, clear stretches and keep every actual turn.
    const line=[start];
    for(let i=0;i<list.length;){
      const from=line[line.length-1];
      let j=Math.min(list.length-1,i+7);
      while(j>i&&(flat(from,list[j])>10||!canWalk(M,from,list[j],j===list.length-1?slack:0,.09,true)))j--;
      const next=list[j];if(flat(from,next)>.05)line.push(next);
      i=j+1
    }
    if(line.length<2)return;
    let total=0,low=Infinity;
    for(let i=line.length-1;i>=0;i--){
      const q=line[i];q.left=total;q.low=low=Math.min(low,q.y);
      if(q.dip)low=Math.min(low,q.dip.y);
      if(i)total+=flat(q,line[i-1])
    }
    return {line,step:1,total,slack}
  }finally{G.gF=floor}
}
function stitch(x,route,marks,X,Y,w,h){
  x.save();
  // Leave the names, gate symbols and destinations readable over the thread.
  x.beginPath();x.rect(0,0,w,h);
  for(const m of marks)if(!m.off){
    const rx=Math.max(8,m.wide);
    x.rect(m.a-rx,m.b-8,2*rx,16)
  }
  const p=route.line[0];x.moveTo(X(p.x)+10,Y(p.z,p.y));x.arc(X(p.x),Y(p.z,p.y),10,0,TAU);x.clip('evenodd');
  x.beginPath();for(const p of route.line)x.lineTo(X(p.x),Y(p.z,p.y));
  x.lineJoin='round';x.lineCap='round';x.strokeStyle='#081418aa';x.lineWidth=3.4;x.stroke();
  x.setLineDash([3,3]);x.strokeStyle='#ffe095';x.lineWidth=1.8;x.stroke();x.restore()
}
// The graph is searched once, with the map open. On the road only check nearby bends.
// Walking far off the line returns the compass to a direct bearing.
function steer(M,p,a){
  const r=a.route;if(!r)return a;
  const line=r.line;
  // Do this before throttling visibility checks. At a sprint the player can
  // cross a short corner between two checks, then be pointed back at it.
  if(r.step+1<line.length&&flat(p,line[r.step])<.3&&Math.abs(p.y-line[r.step].y)<.55){
    r.from=line[r.step++];r.next=G.time+.09
  }
  // Suspend a flooded thread until the mist falls. Keep guiding the climb out.
  const v=line[r.step],d=v.dip;
  const low=d&&flat(p,v)>flat(d,v)?Math.min(v.low,d.y):v.low;
  if(low<U.uFogY.value+.55&&(low<p.y||a.y<=p.y))return a
  if(G.time<(r.next||0))return line[r.step];
  r.next=G.time+.12;
  const floor=G.gF;
  try{
    const near=r.from||line[0],goal=line[r.step],x=goal.x-near.x,z=goal.z-near.z;
    const f=clamp(((p.x-near.x)*x+(p.z-near.z)*z)/(x*x+z*z||1));
    // A landing and a stair do not rise at a constant grade.
    const sx=near.x+x*f,sz=near.z+z*f,y=lerp(near.y,goal.y,f);
    const side=Math.hypot(p.x-sx,p.z-sz,p.y-(G.ground(sx,sz,y,1.25,1.25)??y));
    if(side<5){
      for(let i=Math.min(line.length-1,r.step+2);i>r.step;i--){
        if(flat(p,line[i-1])>3.2)continue;
        const slack=i===line.length-1?r.slack:0;
        if(canWalk(M,p,line[i],slack,flat(p,goal)<.55?0:.065,true)){r.step=i;r.from={x:p.x,y:p.y,z:p.z};return line[i]}
      }
      // The segment was checked when it was drawn. A few centimetres of sideways
      // motion at a narrow post must not turn the arrow away from the next bend.
      if(side<.55||canWalk(M,p,goal,r.step===line.length-1?r.slack:0))return goal
    }
    a.route=null;return a
  }finally{G.gF=floor}
}
function select(c,x,marks,w,h,X,Y,pan){
  const A=c.atlas,M=G.run,R=M.R;
  A.marks=marks;A.w=w;A.h=h;
  const m=marks.find(q=>q.key===A.key)||marks.find(q=>q.key==='drop')||marks.find(q=>q.key.startsWith('bell/'))||marks[0];
  if(pan&&m){
    const path=A.paths.get(m.key);
    if(path)stitch(x,path,marks,X,Y,w,h);
    return ring(x,m)
  }
  const info=$('mapName'),pin=$('mapPin'),note=$('mapNote');
  const other=R.drop&&!G.dropHere(R)&&G.CITIES[R.drop.city]?.n;
  note.textContent=other?'遗声留在'+other:'只指方位，隔墙要绕行';
  for(const el of c.closest('.mapw').querySelectorAll('[data-cycle]'))el.disabled=marks.length<2;
  if(!m){pin.disabled=true;info.textContent='尚无地名';$('mapDist').textContent='走过的地方才会留下名字';return}
  A.key=m.key;A.aim={...m.at};
  const active=M.way?.key===m.key;
  if(!A.paths.has(m.key))A.paths.set(m.key,trace(M,A.aim));
  const path=A.paths.get(m.key);
  if(path){
    if(path.entry)Object.assign(A.aim,path.entry,{gate:true});
    A.aim.route=path;
    if(!other){
      const d=Math.round(path.total)+' 米';
      note.textContent=path.edge?'金线到坡脚约 '+d+'，上坡看箭头':path.entry?'沿金线到风幕约 '+d:'金线沿已走过的街巷，约 '+d
    }
    stitch(x,path,marks,X,Y,w,h)
  }
  if(m.key.startsWith('met/'))note.textContent=path?'上回见面的地方。沿路约 '+Math.round(path.total)+' 米':'上回见面的地方。隔墙要绕行';
  pin.textContent=active?'取消指引':path?'沿路指引':'指方向';
  info.textContent=m.n;$('mapDist').textContent=(path?'直线 ':'')+range(A.aim,M.p);
  ring(x,m)
}
function ring(x,m){
  if(m.off)return;
  const mx=m.a,my=m.b,rx=m.wide+5,ry=13;
  x.save();x.strokeStyle='#ffe09b';x.lineWidth=1.6;x.shadowColor='#140e04';x.shadowBlur=3;
  for(const i of [-1,1])for(const j of [-1,1]){
    x.beginPath();x.moveTo(mx+(rx-5)*i,my+ry*j);x.lineTo(mx+rx*i,my+ry*j);x.lineTo(mx+rx*i,my+(ry-5)*j);x.stroke()
  }
  x.restore()
}
ui.map=(back,visit)=>{
  const M=G.run;
  if(!M||M.rush||G.mode!=='game'||$('scr').classList.contains('on'))return;
  G.paused=true;
  const bird=M.R.swallow===1||M.R.swallow===2;
  open(`<div class="pg box atlas"><div class="wrap mapw">
    <div class="mapPane">
      <canvas id="mapc" aria-label="${G.CITIES[G.city].n}地图，点地名选中，拖动查看，双指缩放"></canvas>
      <div class="mapTools"><button data-chart="minus" aria-label="缩小">−</button>
        <span class="mapBar"></span><button data-chart="fit">全城</button>
        <button data-chart="plus" aria-label="放大">＋</button></div>
    </div>
    <section><h2>${G.CITIES[G.city].n}</h2>
      <div class="mapPick"><button data-cycle="-1" aria-label="上一处"><i></i></button><div aria-live="polite"><b id="mapName"></b><span id="mapDist"></span></div><button data-cycle="1" aria-label="下一处"><i></i></button></div>
      <p id="mapNote"></p>
      <div class="mapAct${bird?' flock':''}"><button class="btn m" id="mapPin">指方向</button>
        ${bird?'<button class="btn" data-swallow></button>':''}<button class="btn" data-c>收起</button></div>
    </section></div></div>`);
  const key=visit?'met/'+visit:M.way?.key;
  const c=$('mapc'),A=c.atlas={key,visit:key?.startsWith('met/')?key.slice(4):null,paths:new Map(),select,destination:aim};
  const close=()=>back?back():ui.close();
  on('[data-c]',close);
  on('[data-cycle]',b=>{
    const a=A.marks,i=a.findIndex(k=>k.key===A.key);
    A.key=a[(i+a.length+Number(b.dataset.cycle))%a.length].key;A.center=true;G.drawMap(c)
  });
  G.mountMap(c);
  if(bird){
    const b=document.querySelector('[data-swallow]');
    const paint=()=>{
      const on=M.R.swallow===1;
      b.textContent=on?'纸燕随行':'纸燕歇息';b.setAttribute('aria-pressed',String(on))
    };
    paint();
    b.onclick=()=>{M.R.swallow=M.R.swallow===1?2:1;M.save();paint()}
  }
  on('#mapPin',()=>{if(A.aim){M.way=M.way?.key===A.key?null:A.aim;ui.close()}});
  G.drawMap(c)
};
// The pointer belongs to this outing. Never carry it into a different city, a trial, or a new road.
const way=$('way'),arrow=way.querySelector('svg'),name=way.querySelector('b'),dist=way.querySelector('span');
ui.bearing=(M,p)=>{
  M.paperLead=null;
  const a=M.way||(!M.paper?.caught&&M.paper?.target);
  if(!a){if(!way.hidden)way.hidden=true;return}
  const dx=a.x-p.x,dz=a.z-p.z,dy=a.y-p.y,boss=a.key.startsWith('boss/');
  const edge=a.route?.edge;
  if(edge&&flat(p,edge)<1.2&&Math.abs(p.y-edge.y)<1.3)a.route=null;
  const reached=a.gate&&hyp(dx,dz)<1.4&&Math.abs(dy)<1.3;
  const done=boss?M.R.boss[a.key.slice(5)]||M.B?.id===a.key.slice(5)||reached:
    a.key==='drop'?!G.dropHere(M.R):hyp(dx,dz)<2.4&&Math.abs(dy)<2;
  if(a.city!==G.city||p.dead||M.rush||done){
    M.way=null;way.hidden=true;return
  }
  const quiet=!(G.talking||G.cine()||p.lock||M.fight||M.riding||G.inFight()||G.threat());
  const hide=!quiet||ui.busy()||$('toast').classList.contains('on')||$('place').classList.contains('on')||$('hint').classList.contains('on');
  if(hide!==way.hidden)way.hidden=hide;
  // The paper bird can stay over the road while a caption takes the arrow's place.
  const bird=quiet&&a.route&&M.R.swallow===1;
  if(hide&&!bird){
    // Follow a bend crossed under a place name or in a fight without showing the pointer.
    const r=a.route,q=r&&r.line[r.step];
    if(!q||Math.abs(p.y-q.y)>1.3||flat(p,q)>3.2)return
  }
  const v=steer(M,p,a),guided=v!==a;
  if(bird&&guided)M.paperLead=v;
  if(hide)return;
  const x=v.x-p.x,z=v.z-p.z;
  const c=Math.cos(G.camYaw),s=Math.sin(G.camYaw),theta=Math.atan2(x*c-z*s,-x*s-z*c);
  arrow.style.transform='rotate('+theta.toFixed(2)+'rad)';
  const d=guided?'沿路 '+Math.round(v.left+flat(p,v))+' 米':range(a,p);
  if(name.textContent!==a.n)name.textContent=a.n;
  if(dist.textContent!==d)dist.textContent=d
};
}
