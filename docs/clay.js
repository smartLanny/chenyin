// The pots have no collision or loot. They react to a rolling body, a close
// swing or a passing spell, without taking a lock or stopping the projectile.
'use strict';
{
const T=THREE,q=new T.Quaternion(),v=V3();
let batch;
function load(mesh){
  const g=mesh.geometry,{position:p,aN:n}=g.attributes,all=g.index.array;
  // The wall of an intact jar hides its lining. Reuse the same triangles
  // facing inwards only while the fragments turn in the air.
  g.setIndex(new T.BufferAttribute(new all.constructor(all.length*2),1));
  g.setDrawRange(0,0);
  g.boundingSphere.radius+=3;mesh.visible=false;
  for(const a of [p,n,g.index])a.setUsage(T.DynamicDrawUsage);
  let first=0;
  const pots=mesh.userData.layered.pots.map(j=>{
    const start=first;first=j.ends.at(-1);
    return {...j,start,stop:first}
  });
  batch={pots,mesh,p,n,idx:g.index,home:p.array.slice(),norm:n.array.slice(),all,dirty:true}
}
G.hook('props',sc=>{
  batch=null;
  for(const m of sc.children)if(m.userData.layered?.pots){load(m);break}
},'*');
function reset(){
  if(!batch)return;
  const {p,n,home,norm,pots}=batch;
  for(const j of pots)if(j.broken){
    j.broken=false;j.bits=null;
    p.array.set(home.subarray(j.start*3,j.stop*3),j.start*3);
    n.array.set(norm.subarray(j.start*4,j.stop*4),j.start*4);
    upload(p,j.start,j.stop);upload(n,j.start,j.stop)
  }
  batch.dirty=true
}
G.hook('run',reset);G.hook('rest',reset);G.hook('respawn',reset);
G.hook('leave',()=>{if(batch)batch.mesh.visible=false},'*');

function contact(p,j,dx,dz,d){
  if(Math.abs(p.y-j.y)<.8){
    if(p.state==='evade'&&d<p.r+j.r+.09&&!G.covered(p,j))return p.da;
    if(p.state==='atk'&&p.mv&&p.t>=p.wt+p.mv.ac*.2/p.sp&&p.t<p.wt+p.mv.ac/p.sp){
      const m=p.mv;
      if(m.re>0&&d<j.r+m.re*p.s&&(!m.in||d>=m.in*p.s)&&
        Math.abs(angDiff(p.aim+(m.ao||0),Math.atan2(dx,dz)))<(m.arc||G.KIND[m.k].arc)+.1&&!G.covered(p,j))return p.aim
    }
  }
  // Do not make a pot behind a wall respond to a spell on the other side.
  for(const s of G.shots)if(s.by===p&&s.r>0&&s.y>j.y-s.r&&s.y<j.y+2.14*j.r+s.r&&
    (j.x-s.x)**2+(j.z-s.z)**2<(s.r+j.r)**2&&!G.barred(s,j.x,j.z,j.y+j.r))return Math.atan2(s.vx,s.vz);
  for(const s of G.shocks)if(s.by===p&&Math.abs(s.y-j.y)<.8&&
    Math.abs(hyp(j.x-s.x,j.z-s.z)-s.r)<j.r+.25&&!G.barred(s,j.x,j.z,j.y+.1))return Math.atan2(j.x-s.x,j.z-s.z)
}
function breakJar(j,a){
  const R=RNG(j.start+473),bits=j.bits=[],h=batch.home;
  j.broken=true;j.t=0;batch.dirty=true;
  let lo=j.start;
  for(const hi of j.ends){
    const center=V3();for(let i=lo;i<hi;i++)center.add(v.fromArray(h,3*i));
    center.multiplyScalar(1/(hi-lo));
    const dir=Math.atan2(center.x-j.x,center.z-j.z),sp=1.1+R()*1.65;
    const vel=V3(Math.sin(dir)*sp+Math.sin(a)*1.2,1.4+R()*2.65,Math.cos(dir)*sp+Math.cos(a)*1.2);
    bits.push({lo,hi,center,pos:center.clone(),vel,axis:V3(Math.cos(dir),R()*.25-.125,-Math.sin(dir)).normalize(),
      angle:0,spin:5+R()*15,end:1.25+R()*.65});
    lo=hi
  }
  for(let i=0;i<5;i++){
    const k=R()*TAU;
    G.spark(j.x,j.y+.12,j.z,Math.cos(k),.25+R()*.5,Math.sin(k),.5+R()*.42,.36,[.54,.41,.29],
      1.04005+i*.0001,{dr:3.4,gs:1,a:.46})
  }
  G.sfx.clay(j)
}
// The chipped glaze and its normals travel on the original pieces. When a
// shard settles, shrink it into the paving. No mesh or material per shard.
function scatter(j,dt){
  const {p,n,home,norm}=batch;j.t+=dt;
  if(j.t>1.9){j.bits=null;return}
  for(const b of j.bits){
    const {pos,vel,center}=b;
    if(b.done)continue;
    const k=smooth(0,.52,b.end-j.t);
    if(!b.still){
      if(G.solid(pos.x+vel.x*dt,pos.y+.06,pos.z))vel.x*=-.36;
      if(G.solid(pos.x,pos.y+.06,pos.z+vel.z*dt))vel.z*=-.36;
      pos.addScaledVector(vel,dt);pos.y-=9*dt*dt;vel.y-=18*dt;b.angle+=dt*b.spin
    }else if(Math.abs(b.flat-b.angle)>.01)b.angle=damp(b.angle,b.flat,23,dt);
    else if(k===1)continue;
    b.done=k===0;q.setFromAxisAngle(b.axis,b.angle);
    let low=Infinity;
    for(let i=b.lo;i<b.hi;i++){
      v.fromArray(home,3*i).sub(center).multiplyScalar(k).applyQuaternion(q).add(pos).toArray(p.array,3*i);
      low=Math.min(low,v.y);
      v.fromArray(norm,4*i).applyQuaternion(q).toArray(n.array,4*i)
    }
    // Find the low edge after rotation. Pin this edge to the stone, even
    // while the piece dwindles, instead of burying its lower half.
    if(b.still||low<j.y){
      const d=j.y+.003-low;pos.y+=d;
      for(let i=b.lo;i<b.hi;i++)p.array[3*i+1]+=d;
      if(!b.still&&vel.y<0){
        if(vel.y> -1.8){
          b.still=true;
          // Every section was cut along a meridian of the jar. Tip it onto
          // its broad side, around that same horizontal tangent.
          b.flat=(Math.floor(b.angle/PI)+.5)*PI
        }
        else{vel.y*=-.29;vel.x*=.54;vel.z*=.54;b.spin*=.55}
      }
    }
  }
}
function upload(a,first,last){
  // Several simulation steps (or an offscreen reset) may precede one draw.
  const r=a.updateRanges[0],s=first*a.itemSize,e=last*a.itemSize;
  if(r){const end=Math.max(e,r.start+r.count);r.start=Math.min(s,r.start);r.count=end-r.start}
  else a.addUpdateRange(s,e-s);
  a.needsUpdate=true
}
G.hook('tick',(M,dt)=>{
  if(!batch||M.rush)return;
  const {mesh,pots,p,n,idx,all}=batch,hero=M.p;
  let first=Infinity,last=0;
  const moving=hero.state==='atk'||hero.state==='evade'||G.shots.length||G.shocks.length;
  for(let i=0;i<pots.length;i++){
    const j=pots[i],dx=j.x-hero.x,dz=j.z-hero.z,d2=dx*dx+dz*dz;
    if(!j.broken&&moving&&d2<22*22){
      const a=contact(hero,j,dx,dz,Math.sqrt(d2));
      if(a!=null)breakJar(j,a)
    }
    if(j.bits){
      scatter(j,dt);
      first=Math.min(first,j.start);last=Math.max(last,j.stop)
    }
    const show=(!j.broken||!!j.bits)&&d2<32*32;
    if(show!==j.show){j.show=show;batch.dirty=true}
  }
  if(last){upload(p,first,last);upload(n,first,last)}
  if(batch.dirty){
    let count=0;
    for(const j of pots)if(j.show){
      idx.array.set(all.subarray(j.first,j.last),count);count+=j.last-j.first;
      if(j.bits)for(let i=j.last-1;i>=j.first;i--)idx.array[count++]=all[i]
    }
    mesh.visible=count>0;mesh.geometry.setDrawRange(0,count);batch.dirty=false;
    if(count){idx.clearUpdateRanges();upload(idx,0,count)}
  }
})
}
