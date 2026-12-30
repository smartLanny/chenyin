// A sheet can fit just the streets the traveller remembers, or the entire city.
// Keep the vertical projection used by the stairs, doors, bell pins and gold thread in one place.
'use strict';
{
const ui=G.ui,fy=(z,y)=>z*.6-y*.92;
const css=c=>`rgb(${c.map(v=>clamp(v)*255|0)})`;
const rooms={yi:[-21,97,1],quay:[-11,75,0],market:[-7,49,2],dyers:[31,24,5],hub:[0,9,12],bellows:[-34,34,1],
  ridge:[-30,-20,24],zhao:[-44,-76,30],deng:[21,-86,35],er:[62,23,9],luan:[52,68,2.4],gallery:[-13,-34,20],choir:[25,-33,18],tower:[45,-12,18]};
const openAir=new Set([...Object.keys(rooms),'organ','reed','canal']);
function room(c){
  const page=c.closest('.atlas'),wide=document.body.classList.contains('big')||innerWidth>innerHeight&&innerHeight<=560;
  let w=innerWidth/ui.k-40,h=innerHeight/ui.k-40;
  if(page){
    const style=getComputedStyle(page);
    w=page.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
    h=document.getElementById('scr').clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)-42;
    page.classList.toggle('side',wide)
  }
  return wide?{w:Math.max(120,Math.min(640,w-219)),h:Math.max(156,h-1)}:{w:Math.min(w,640),h:Math.max(165,h-146)}
}
function frame(A,W,H,F,known,marks,p){
  const bounds=all=>{
    let x0=p.x,x1=p.x,y0=fy(p.z,p.y),y1=y0;
    function add(x,z,y,w=0,d=0){
      const b=fy(z,y);
      x0=Math.min(x0,x-w);x1=Math.max(x1,x+w);y0=Math.min(y0,b-d*.6);y1=Math.max(y1,b+d*.6)
    }
    for(const f of F){
      if(!all&&!known(f.area))continue;
      if(f.t==='s'){
        add(f.x0,f.z0,f.y0,Math.abs(f.dz)*f.w,Math.abs(f.dx)*f.w);
        add(f.x1,f.z1,f.y1,Math.abs(f.dz)*f.w,Math.abs(f.dx)*f.w)
      }else add(f.x,f.z,f.y,f.hw??f.r,f.hd??f.r)
    }
    for(const {at}of marks)add(at.x,at.z,at.y);
    return {x:(x0+x1)*.5,y:(y0+y1)*.5,x0,x1,y0,y1}
  };
  const all=A?.allBox||bounds(true),found=A?.walkBox||bounds(false),fit=A?.full?all:found;
  if(A){A.allBox=all;A.walkBox=found}
  // The city stays still while paused. Its scale changes on rotation.
  const size=b=>Math.min((W-57)/Math.max(18,b.x1-b.x0),(H-57)/Math.max(20,b.y1-b.y0),15);
  const min=size(all),auto=size(found),near=Math.max(18,auto*1.85);
  let {x,y}=fit,s=A?.full?min:auto;
  if(A?.view){
    const v=A.view;
    s=clamp(v.z*min,min,near);
    x=clamp(v.x,all.x0,all.x1);y=clamp(v.y,all.y0,all.y1)
  }
  return {x,y,s,min,max:near,auto,w:W,h:H}
}
function marksFor(M,known,Q,A){
  const R=M.R,L=[],AR=G.AREAS;
  function pin(key,n,obj,rank,kind){
    const {x,y,z}=obj;
    const m={key,n,x,y,z,rank,kind};
    m.at=A?A.destination(m):{x,y,z};
    L.push(m)
  }
  const names=Q?Q.names:rooms;
  for(const [k,[x,z,y]]of Object.entries(names)){
    if(AR[k]&&!AR[k].off&&known(k))pin('area/'+k,AR[k].n,{x,z,y},3,'area')
  }
  const top=Q?Q.title:['organ',0,-125,44];
  if(top&&known(top[0])&&!AR[top[0]].off){
    const [k,x,z,y]=top;pin('area/'+k,AR[k].n,{x,y,z},2,'top')
  }
  for(const b of G.bells)if(!(b.sk>.5)&&R.bells[b.id])pin('bell/'+b.id,b.n+' · 归钟',b,0,'bell');
  for(const d of G.bossList()){
    if(!R.boss[d.id]&&!d.hide&&(R.all||R.sb?.[d.id]))pin('boss/'+d.id,G.bossName(d.id),d,1,'boss')
  }
  const visit=A?.visit;
  if(visit){
    const a=G.journal?.spot(M,visit);
    if(a)pin(a.key,a.n,a,1,'visit')
  }
  const lost=G.dropHere(R);
  if(lost)pin('drop','遗声',lost,0,'drop');
  return L
}

function paper(x,w,h){
  x.save();
  const rim=x.createRadialGradient(.5*w,.52*h,0,.5*w,.52*h,Math.max(w,h)*.65);
  rim.addColorStop(0,'#5e9d920d');rim.addColorStop(1,'#040e1688');
  x.fillStyle=rim;x.fillRect(0,0,w,h);
  x.strokeStyle='#bfab7645';x.lineWidth=.8;x.strokeRect(5,5,w-10,h-10);
  x.strokeStyle='#e4c484ab';x.lineWidth=1;
  for(const i of [0,1])for(const j of [0,1]){
    x.save();x.translate(w*i,h*j);x.scale(i?-1:1,j?-1:1);
    x.beginPath();x.moveTo(5,24);x.lineTo(5,12);x.lineTo(12,12);x.lineTo(12,5);x.lineTo(24,5);x.stroke();x.restore()
  }
  x.restore()
}

// Relief is projected with the same rise and run for a courtyard and a stair.
// Stay inside the sheet when magnifying it past the width of the screen.
function water(x,W,H){
  const g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#15232f');g.addColorStop(.65,'#213c42');g.addColorStop(1,'#193238');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.beginPath();x.strokeStyle='#a0cdc616';x.lineWidth=.75;
  for(let i=1;i*12<H;i++){
    for(let j=-1;j*86<W;j++){
      const t=91*i+55*j,u=Math.sin(t*17.77);
      if(u>.31)continue;
      const a=j*86+57*Math.cos(t),b=i*12+u*3;
      x.moveTo(a,b);x.quadraticCurveTo(a+9,b-1.7,a+18,b);
      if(u<-.45){x.moveTo(a+14,b+3);x.quadraticCurveTo(a+22,b+1,a+31,b+3)}
    }
  }
  x.stroke();x.restore()
}
function streets(x,Q,F,s,X,Y,known){
  x.save();
  x.fillStyle='#31414c';
  if(Q)Q.back(x,X,Y,s);
  else for(let i=-14;i<=14;i++){
    const h=14+[8,4,0,3,7,3,0,5,9][Math.abs(i)%9];
    x.fillRect(X(i*2.1)-s*.8,Y(-145,44+h),s*1.6,h*s*.92)
  }
  function path(f,dy=0){
    x.beginPath();
    if(f.t==='c')x.ellipse(X(f.x),Y(f.z,f.y-dy),f.r*s,f.r*s*.6,0,0,TAU);
    else if(f.t==='r'){
      for(const [i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.lineTo(X(f.x+i*f.hw),Y(f.z+j*f.hd,f.y-dy))
    }else{
      const nx=f.dz*f.w,nz=-f.dx*f.w;
      for(const [a,b,y]of[[f.x0+nx,f.z0+nz,f.y0],[f.x1+nx,f.z1+nz,f.y1],[f.x1-nx,f.z1-nz,f.y1],[f.x0-nx,f.z0-nz,f.y0]])x.lineTo(X(a),Y(b,y-dy))
    }
    x.closePath()
  }
  const fog=G.U.uFogY.value;
  x.lineJoin='round';
  for(const f of F){
    if(!known(f.area)){path(f);x.strokeStyle='#a3c5c529';x.lineWidth=.85;x.stroke();continue}
    const wet=Math.max(f.y,f.y1??f.y)<fog+.5,op=(Q||openAir.has(f.area))&&!f.roof;
    const lum=op?lerp(.58,.98,clamp((f.y+10)/31)):.32,base=hex(G.AREAS[f.area].pave);
    path(f,Math.min(1.7,8/s));x.fillStyle=wet?'#16262d':css(base.map(v=>v*lum*.39));x.fill();
    path(f);x.fillStyle=wet?'#406367':css(base.map(v=>v*lum+.026));x.fill();
    x.strokeStyle=wet?'#729692':'#f6d49665';x.lineWidth=.85;x.stroke();
    if(op&&!wet)paving(x,f,s,X,Y);
    if(op&&f.t==='s'&&Math.abs(f.y1-f.y0)>.5){
      x.strokeStyle='#0f171f78';x.beginPath();
      const n=Math.max(2,Math.round(f.l/1.1));
      for(let i=1;i<n;i++){
        const t=i/n,px=lerp(f.x0,f.x1,t),pz=lerp(f.z0,f.z1,t),y=lerp(f.y0,f.y1,t);
        x.moveTo(X(px+f.dz*f.w),Y(pz-f.dx*f.w,y));x.lineTo(X(px-f.dz*f.w),Y(pz+f.dx*f.w,y))
      }
      x.stroke()
    }
  }
  landmarks(x,Q,s,X,Y,known);
  x.restore()
}
function gates(x,Q,s,X,Y,M){
  x.save();x.lineCap='round';
  x.strokeStyle='#e8a68b';x.lineWidth=2.5;
  if(!Q&&!M.R.gate){x.beginPath();x.moveTo(X(-2.6),Y(33.9,2.5));x.lineTo(X(2.6),Y(33.9,2.5));x.stroke()}
  for(const d of G.doors)if(d.id!=='gate'&&!M.doorOpen(d)){
    const c=Math.cos(d.a)*d.w*.5,q=Math.sin(d.a)*d.w*.5;
    x.beginPath();x.moveTo(X(d.x-c),Y(d.z+q,d.y+1));x.lineTo(X(d.x+c),Y(d.z-q,d.y+1));x.stroke()
  }
  if(Q)Q.over?.(x,X,Y,s,M.R);
  else if(M.R.doors.basket){
    const b=G.basket;
    x.strokeStyle='#ffe2a0aa';x.lineWidth=1.2;x.setLineDash([4,4]);x.beginPath();
    x.moveTo(X(b.x0),Y(b.z0,b.y0));x.lineTo(X(b.x1),Y(b.z1,b.y1));x.stroke()
  }
  if(M.R.all)for(const b of G.bells)if(!(b.sk>.5)&&!M.R.bells[b.id]){
    x.fillStyle='#888475';x.beginPath();x.arc(X(b.x),Y(b.z,b.y),3.6,0,TAU);x.fill()
  }
  x.restore()
}
function north(x){
  x.save();x.translate(25,29);
  x.strokeStyle='#c7ac76bc';x.lineWidth=1;x.beginPath();x.arc(0,0,8,0,TAU);x.stroke();
  x.fillStyle='#e3c88d';x.beginPath();x.moveTo(0,-13);x.lineTo(4,5);x.lineTo(0,1);x.lineTo(-4,5);x.fill();
  x.textAlign='center';x.font='11px CYT,serif';x.fillText('北',0,23);x.restore()
}

// Keep the steps readable at street scale. The shaded edge belongs to the lower face.
function paving(x,f,s,X,Y){
  if(s<4||f.t==='s')return;
  const a=X(f.x),b=Y(f.z,f.y),u=(f.hw??f.r)*s,v=(f.hd??f.r)*s*.6;
  if(a+u<0||b+v<0||a-u>x.canvas.width||b-v>x.canvas.height)return;
  x.save();
  x.strokeStyle='#fff1cf48';x.lineWidth=.85;
  if(f.t==='c'){
    x.beginPath();x.ellipse(a,b,u*.87,v*.87,0,0,TAU);x.stroke();
    if(u>19){
      x.beginPath();x.strokeStyle='#141f2277';
      for(let i=0;i<32;i++){
        const an=i*TAU/32,c=u*Math.cos(an),d=v*Math.sin(an);
        x.moveTo(a+c,b+d);x.lineTo(a+c*.87,b+d*.87)
      }
      x.stroke();
      x.beginPath();x.strokeStyle='#efd19c63';x.ellipse(a,b,u*.72,v*.72,0,0,TAU);x.stroke()
    }
  }else if(v>8&&u>9){
    x.strokeRect(a-u+3,b-v+2,u*2-6,v*2-4);
    x.beginPath();x.strokeStyle='#191e232e';
    const n=Math.ceil(v/Math.max(4,s*.45)),e=(v-2)*2/n;
    for(let i=0;i<n;i++){
      const y=b-v+2+i*e;
      if(i){x.moveTo(a-u+3,y);x.lineTo(a+u-3,y)}
      for(let j=3+e*(i%2?1:2.5);j<2*u-3;j+=3*e){x.moveTo(a-u+j,y);x.lineTo(a-u+j,y+e)}
    }
    x.stroke()
  }
  x.restore()
}
// Miniatures of the roofs and the well at the real corners of the two starting streets.
function landmarks(x,Q,s,X,Y,known){
  if(s<3.1)return;
  x.save();x.lineJoin='round';x.lineWidth=.9;x.globalAlpha=clamp((s-2.7)*.41);
  function roof(u,v,y,w,d,angle,color,light){
    const sn=Math.sin(angle),cs=Math.cos(angle);
    const at=(a,b,h)=>[X(u+cs*a+sn*b),Y(v-sn*a+cs*b,y+h)];
    function side(c,...pts){
      x.fillStyle=c;x.beginPath();for(const p of pts)x.lineTo(...p);x.closePath();x.fill();x.stroke()
    }
    const a=w*.53,b=d*.53;
    x.strokeStyle='#142029c7';
    side('#17262a80',at(-a,-b,0),at(a,-b,0),at(a,b,0),at(-a,b,0));
    side('#504437',at(-a,b,0),at(a,b,0),at(a,b,.7),at(-a,b,.7));
    const l=at(-a*.92,0,1.6),r=at(a*.92,0,1.6);
    side(color,at(-a,-b,1),at(a,-b,1),r,l);
    side(color,l,r,at(a,b,1),at(a*.68,b,.72),at(-a*.68,b,.72),at(-a,b,1));
    x.strokeStyle=light;x.beginPath();x.moveTo(...l);x.lineTo(...r);x.stroke()
  }
  if(!Q&&known('yi')){
    for(const [a,b,w,d]of[[-11.5,88.6,3.3,5.6],[3.2,97,3.2,3.4],[3.2,87.3,3.2,3.4]]){
      roof(a,b,1,d,w,PI/2,'#364353','#b5bfc3')
    }
    roof(-4,84.9,1,7,.95,0,'#58504b','#d9bc88');
    const a=X(-10.7),b=Y(96.9,1);
    x.strokeStyle='#403e35';x.lineWidth=1.2;x.beginPath();
    x.moveTo(a,b);x.lineTo(a-.25*s,b-1.4*s);x.lineTo(a-s,b-2*s);x.stroke();
    x.lineWidth=.7;
    for(const [u,v,r]of[[-1,1.9,1.14],[.66,1.7,1.34],[-.62,2.6,1.18]]){
      x.beginPath();x.ellipse(a+u*s,b-v*s,r*s,r*s*.58,0,0,TAU);x.fillStyle='#6d7658';x.fill();
      x.strokeStyle='#c5b387';x.stroke()
    }
  }
  if(!Q&&known('market')){
    for(const [a,b,t,k]of[[-8,38.4,.12,0],[9.6,49.2,PI+.35,1],[-8.8,46.5,1.35,0],[8.6,40.2,-1.2,1]]){
      roof(a,b,2,3,2,t,k?'#39596a':'#91663f','#e5c78a')
    }
    const a=X(-5.2),b=Y(50.6,2.55);
    x.strokeStyle='#d2c2a0';x.lineWidth=Math.min(2.6,s*.25);
    x.fillStyle='#284c54';x.beginPath();x.ellipse(a,b,s*1.43,s*.86,0,0,TAU);x.fill();x.stroke();
    x.fillStyle='#b3a58d';x.beginPath();x.ellipse(a,b-.46*s,.5*s,.28*s,0,0,TAU);x.fill()
  }
  x.restore()
}

// a,b are ink positions. A leader may move up to several lines on a crowded
// sheet. x,y,z always stay on the original floor for the compass and route.
function arrange(x,marks,W,H,X,Y,p){
  const dense=H<360&&marks.filter(({at})=>X(at.x)>0&&X(at.x)<W&&Y(at.z,at.y)>0&&Y(at.z,at.y)<H).length>=14;
  const small=H<370||W<300,px=X(p.x),py=Y(p.z,p.y);
  const taken=[{a:25,b:35,w:14,h:22},{a:px,b:py,w:15,h:15}];
  for(const m of marks.slice().sort((a,b)=>a.rank-b.rank)){
    const {kind:k,n,at}=m,ax=m.ax=X(at.x),ay=m.ay=Y(at.z,at.y);
    m.font=k==='top'?`${small?16:19}px CY,CYT,serif`:`${small?13:14}px CYT,serif`;
    x.font=m.font;
    const flag=m.flag=dense&&k==='boss';
    const icon=k==='visit'||k==='bell'||flag,badge=k==='boss'||k==='drop';
    const w=m.wide=icon?10:Math.ceil(x.measureText(n).width/2)+(badge?8:3);
    m.off=ax<5||ay<5||ax>W-5||ay>H-5;
    if(m.off){m.a=ax;m.b=ay;continue}
    let score=Infinity;
    // Test short offsets first. The common case is the original location.
    function place(a,b){
      a=clamp(a,w+13,W-w-13);b=clamp(b,21,H-21);
      let d=(a-ax)**2+1.38*(b-ay)**2;
      if(d>=score)return;
      for(const q of taken){
        const cx=w+q.w+6-Math.abs(a-q.a),cy=13+q.h-Math.abs(b-q.b);
        if(cx>0&&cy>0)d+=1e5+cx*cy*100;
        if(d>=score)return
      }
      score=d;m.a=a;m.b=b
    }
    place(ax,ay);
    if(score>0){
      for(let j=0;j<=6;j++){
        if((j*23)**2>score)break;
        for(const y of j?[ay-23*j,ay+23*j]:[ay]){
          place(ax,y);
          for(const q of taken){
            if(Math.abs(y-q.b)>q.h+14)continue;
            place(q.a+q.w+w+6.1,y);place(q.a-q.w-w-6.1,y)
          }
        }
      }
    }
    taken.push({a:m.a,b:m.b,w,h:10})
  }
}
function leaders(x,marks){
  x.save();x.lineWidth=1;x.lineCap='round';
  for(const m of marks)if(!m.off&&hyp(m.ax-m.a,m.ay-m.b)>12){
    x.strokeStyle=m.kind==='drop'?'#8ff0dcbd':m.kind==='boss'?'#ffb580a1':'#ead29891';
    x.beginPath();x.moveTo(m.ax,m.ay);x.lineTo(m.a,m.b);x.stroke();
    x.fillStyle=x.strokeStyle;x.beginPath();x.arc(m.ax,m.ay,1.75,0,TAU);x.fill()
  }
  x.restore()
}
function names(x,marks,p,X,Y,W,H){
  x.save();x.lineJoin='round';x.lineCap='round';x.textAlign='center';x.textBaseline='middle';
  function disk(a,b,r,fg,bg){
    x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=bg;x.fill();
    x.strokeStyle=fg;x.lineWidth=1.3;x.stroke()
  }
  function diamond(a,b,r,col){
    x.fillStyle=col;x.strokeStyle='#0a151a';x.lineWidth=1.5;
    x.beginPath();x.moveTo(a,b-r);x.lineTo(a+r*.74,b);x.lineTo(a,b+r);x.lineTo(a-r*.74,b);x.closePath();x.stroke();x.fill()
  }
  for(const m of marks)if(!m.off){
    const {a,b,wide:w,kind:k}=m;
    if(m.flag){
      disk(a,b,8,'#9f6144','#261e1a');diamond(a,b,5.6,'#ffab75')
    }else if(k==='bell'){
      disk(a,b,9.4,'#cba369','#182128');
      x.fillStyle='#ffd17c';x.beginPath();x.moveTo(a-5,b+3);
      x.bezierCurveTo(a-3,b+1,a-5,b-5,a,b-5);x.bezierCurveTo(a+5,b-5,a+3,b+1,a+5,b+3);x.fill();
      x.fillRect(a-1.2,b+3.6,2.4,1.6)
    }else if(k==='visit'){
      disk(a,b,9,'#cbb785','#182128');diamond(a,b,6,'#f0d799')
    }else{
      const drop=k==='drop',badge=k==='boss'||drop,col=drop?'#8ff0dc':badge?'#ffab75':k==='top'?'#ffe2a0':'#fff6df';
      if(badge){
        if(drop)disk(a-w+6,b,3.6,'#17403f',col);
        else diamond(a-w+6,b,5.5,col)
      }
      x.font=m.font;x.lineWidth=4;x.strokeStyle='#0b161af0';x.fillStyle=col;
      const t=a+(badge?5.5:0);
      x.strokeText(m.n,t,b+.65);x.fillText(m.n,t,b+.65)
    }
  }
  const a=X(p.x),b=Y(p.z,p.y);
  if(a>=5&&a<=W-5&&b>=5&&b<=H-5){
    x.save();x.translate(a,b);x.rotate(PI-p.yaw);
    x.fillStyle='#fff0cf';x.strokeStyle='#0d1719';x.lineWidth=2;
    x.beginPath();x.moveTo(0,-18);x.lineTo(5.5,-10.5);x.lineTo(-5.5,-10.5);x.closePath();x.stroke();x.fill();x.restore();
    disk(a,b,10.6,'#101b21','#ffefca');
    x.font='bold 13px CYT,serif';x.fillStyle='#18262d';x.fillText('你',a,b+.9)
  }
  x.restore()
}

// The toolbar lives outside the canvas. Even the lowest stair is reachable.
function tools(c,A,v){
  const find=a=>c.parentElement.querySelector('[data-chart="'+a+'"]'),limit=Math.min(v.w*.24,89);
  const n=[100,50,20,10,5,2,1].find(n=>n*v.s<=limit)||1;
  const scale=c.parentElement.querySelector('.mapBar');
  const title=n+' 米';
  if(scale.textContent!==title)scale.textContent=title;
  scale.style.width=n*v.s+'px';
  find('minus').disabled=v.s<=v.min+.001;
  find('plus').disabled=v.s>=v.max-.001;
  const b=find('fit'),t=A.view?'复位':A.full?'已走过':v.auto>v.min*1.12?'全城':'看近处';
  if(b.textContent!==t)b.textContent=t
}
G.drawMap=(c,pan=false)=>{
  const M=G.run,R=M.R,p=G.P,A=c.atlas,Q=G.city!=='que'&&G.CITIES[G.city].map;
  const {w:W,h:H}=pan?A:room(c),dp=2*ui.k,w=Math.round(W*dp),h=Math.round(H*dp);
  if(c.width!==w||c.height!==h){
    c.width=w;c.height=h;c.style.width=W+'px';c.style.height=H+'px'
  }
  const x=c.getContext('2d'),known=k=>R.all||R.sa?.[k]||M.seen.has(k);
  const F=A?.floors||G.floors.filter(f=>!G.AREAS[f.room||f.area].off).sort((a,b)=>.6*(a.z-b.z)-.1*(a.y-b.y));
  const marks=A?.marks||marksFor(M,known,Q,A),v=frame(A,W,H,F,known,marks,p),s=v.s;
  const X=a=>(a-v.x)*s+W/2,Y=(b,y)=>(fy(b,y)-v.y)*s+H/2;
  if(A){
    if(A.center&&A.view){
      const t=marks.find(m=>m.key===A.key)?.at;
      if(t&&(X(t.x)<36||X(t.x)>W-36||Y(t.z,t.y)<36||Y(t.z,t.y)>H-36)){
        A.view.x=v.x=t.x;A.view.y=v.y=fy(t.z,t.y)
      }
    }
    A.center=false;A.frame=v;A.floors=F;tools(c,A,v)
  }
  x.save();x.setTransform(w/W,0,0,h/H,0,0);water(x,W,H);
  x.beginPath();x.rect(5,5,W-10,H-10);x.clip();
  streets(x,Q,F,s,X,Y,known);
  paper(x,W,H);gates(x,Q,s,X,Y,M);
  arrange(x,marks,W,H,X,Y,p);
  leaders(x,marks);
  if(A)A.select(c,x,marks,W,H,X,Y,pan);
  north(x);names(x,marks,p,X,Y,W,H);
  x.restore()
};
G.mountMap=c=>{
  const A=c.atlas,fingers=new Map();
  let drag=false,last=null,box=null;
  function local(e){
    const r=box||c.getBoundingClientRect();
    return {x:(e.clientX-r.left)*A.w/r.width,y:(e.clientY-r.top)*A.h/r.height}
  }
  function move(from,to,k){
    const v=A.frame,s=clamp(v.s*k,v.min,v.max);
    if(s===v.s&&from===to)return;
    A.view={x:v.x+(from.x-v.w/2)/v.s-(to.x-v.w/2)/s,
      y:v.y+(from.y-v.h/2)/v.s-(to.y-v.h/2)/s,z:s/v.min};
    G.drawMap(c,true)
  }
  for(const b of c.parentElement.querySelectorAll('[data-chart]'))b.onclick=()=>{
    const act=b.dataset.chart,v=A.frame;
    if(act==='fit'){
      if(!A.view&&!A.full&&v.auto<=v.min*1.12){
        const p=G.P;
        A.view={x:p.x,y:fy(p.z,p.y),z:Math.max(2.5,5/v.min)}
      }else{A.full=!A.view&&!A.full;A.view=null}
      G.drawMap(c)
    }else{
      const o={x:v.w/2,y:v.h/2};move(o,o,act==='plus'?1.52:1/1.52)
    }
  };
  c.addEventListener('wheel',e=>{
    e.preventDefault();e.stopPropagation();const a=local(e);
    move(a,a,Math.exp(-clamp(e.deltaY*(e.deltaMode?18:1),-180,180)*.0035))
  },{passive:false});
  function pair(){
    const [a,b]=fingers.values();
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(4,hyp(a.x-b.x,a.y-b.y))}:a
  }
  c.addEventListener('pointerdown',e=>{
    if(e.button||fingers.size>=2)return;
    if(!fingers.size){drag=false;box=c.getBoundingClientRect()}
    fingers.set(e.pointerId,local(e));c.setPointerCapture(e.pointerId);
    if(fingers.size>1)drag=true;
    last=pair()
  });
  c.addEventListener('pointermove',e=>{
    if(!fingers.has(e.pointerId))return;
    fingers.set(e.pointerId,local(e));const p=pair();
    if(!drag&&hyp(p.x-last.x,p.y-last.y)<6)return;
    drag=true;move(last,p,p.d?p.d/last.d:1);last=p
  });
  const end=e=>{if(fingers.delete(e.pointerId))last=pair();if(!fingers.size)box=null};
  for(const k of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(k,end);
  c.addEventListener('click',e=>{
    if(drag)return;
    const p=local(e);let best=null,d=23;
    for(const m of A.marks)if(!m.off){
      const dx=Math.abs(p.x-m.a),dy=p.y-m.b,v=hyp(Math.max(0,dx-m.wide),dy)+dx*.23;
      if(v<d){d=v;best=m}
    }
    if(best){A.key=best.key;G.drawMap(c)}
  })
};
}
