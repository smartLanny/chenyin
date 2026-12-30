// Carry the existing weapon flash into the picture when the attacker is out of sight.
// No polling for enemies. Only an actual flash can add a mark, even with the sound muted.
'use strict';
{
const hud=document.getElementById('hud'),point=V3(),pool=[];
const visible=()=>{
  point.project(G.cam);
  return point.z>=-1&&point.z<1&&Math.abs(point.x)<.99&&Math.abs(point.y)<.99
};
function mark(){
  const el=document.createElement('div');
  el.className='edgeCue';el.hidden=true;el.setAttribute('aria-hidden','true');
  el.innerHTML='<svg viewBox="-20 -20 40 40"><path d="M-9 -6L0 -16L9 -6M-13 -2Q0 -11 13 -2"/><path class="eye" d="M0 -5L3 3L0 11L-3 3Z"/><circle cx="0" cy="3" r="8"/><path class="bead" d="M0 0L3 3L0 6L-3 3Z"/></svg>';
  hud.appendChild(el);const q={el,t:0};pool.push(q);return q
}
let count=0;
function hide(q){if(q.a){q.a=null;q.el.hidden=true;count--}}
function clear(){for(const q of pool)hide(q)}
// Extend only an existing warning. A projectile must still belong to this strike,
// be travelling towards the player, and have yet to enter the picture.
function incoming(q,p){
  if(!q.move.proj)return false;
  for(const s of G.shots){
    if(!s||s.by!==q.a||s.source!==q.move||s.t<=0||s.hit?.has(p)||s.g?.has(p))continue;
    if((p.x-s.x)*s.vx+(p.z-s.z)*s.vz<=0)continue;
    point.set(s.x,s.y,s.z);
    if(!visible())return true
  }
  return false
}
function flash(a,m,v,g){
  if(a.id==='piper')return;
  const p=G.P;
  if(G.sv.edge===0||!p||p.dead||G.mode!=='game'||G.cine()||!a.mon||a.dead||a.gone||a.hid||a.still||!G.hostile(a,p))return;
  if(!m.d&&!m.grab&&!m.thr&&!m.proj&&!m.rings&&!m.shock)return;
  const dx=a.x-p.x,dz=a.z-p.z,d=hyp(dx,dz);
  if(d<.01||d>12||Math.abs(a.y-p.y)>3)return;
  const reach=Math.max((m.re||0)*a.s,(m.shock?.r||0))+(m.jump||m.lun||0)+a.r+p.r+1.2;
  if(!m.proj&&d>reach)return;
  point.copy(v);if(visible()||G.onScr(a)||G.covered(p,a))return;
  // Avoid giving away an opponent behind stone, on another floor, or around a corner.
  for(let i=.35;i<d-.3;i+=.35){
    const k=i/d;
    if(G.solid(p.x+dx*k,lerp(p.y,a.y,k)+1,p.z+dz*k))return
  }
  let q=pool.find(q=>q.a===a)||pool.find(q=>!q.a);
  if(!q)q=pool.length<3?mark():pool.reduce((a,b)=>a.t>b.t?a:b);
  if(!q.a)count++;
  q.a=a;q.t=0;q.move=m;q.el.dataset.grade=g
}
function tick(dt){
  if(!count)return;
  const p=G.P;
  if(!p||p.dead||G.sv.edge===0||G.cine()||p.state==='exec'){clear();return}
  const m=G.cam.matrixWorld.elements,w=innerWidth/G.ui.k,h=innerHeight/G.ui.k;
  const away=Math.min(w*.31,h*.39,208),rise=Math.min(h*.21,w*.31,141);
  for(const q of pool){
    const a=q.a;if(!a)continue;
    const age=q.t+=dt,flight=age>=.3&&incoming(q,p);
    if(a.dead||a.gone||a.hid||G.onScr(a)||(!flight&&(age>.42||a.state!=='atk'||a.mv!==q.move))){hide(q);continue}
    const dx=a.x-p.x,dz=a.z-p.z,n=hyp(dx,dz)||1;
    const x=(m[0]*dx+m[2]*dz)/n,y=(m[0]*dz-m[2]*dx)/n;
    const r=1+.085*Math.max(0,1-q.t*7);
    const at=G.ui.cuePoint(x*away*r,y*rise*r);
    const u=q.el.style;u.transform=`translate(${at.x.toFixed(1)}px,${at.y.toFixed(1)}px) rotate(${Math.atan2(x,-y).toFixed(3)}rad)`;
    u.opacity=flight?'1':clamp((.42-age)*10).toFixed(2);q.el.hidden=false
  }
}
G.ui.cues={flash,tick,clear};G.hook('leave',clear,'*')
}
