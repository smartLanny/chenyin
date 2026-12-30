// Loose offerings at the first arch and the bell. The same sheets drop where the wind takes them.
'use strict';
{
const T=THREE,tilt=new T.Euler(0,0,0,'YXZ'),frame=new T.Matrix4();
const piles=[];
G.hook('props',sc=>{
  piles.length=0;
  for(const m of sc.children){
    const money=m.userData.layered?.money;
    if(!money)continue;
    const g=m.geometry,{position:p,aN:n}=g.attributes;
    p.setUsage(T.DynamicDrawUsage);n.setUsage(T.DynamicDrawUsage);
    g.boundingSphere.radius+=3;G.taa.trackWorld(m);
    const sheets=money.map(([x,y,z],i)=>({x,y,z,ox:x,oz:z,i,seed:i*2.4,h:0,yaw:0,delay:0}));
    const bounds=g.boundingSphere;
    piles.push({mesh:m,sheets,p,n,bounds,clock:0,home:p.array.slice(),norm:n.array.slice(),air:0,changed:false});
  }
},'*');

function reset(){
  for(const batch of piles)if(batch.changed){
    const {p,n,home,norm,sheets}=batch;
    for(const j of sheets){j.x=j.ox;j.z=j.oz;j.h=j.yaw=j.delay=0}
    p.array.set(home);n.array.set(norm);p.needsUpdate=n.needsUpdate=true;
    batch.air=0;batch.changed=false
  }
}
G.hook('run',reset);G.hook('rest',reset);G.hook('respawn',reset);G.hook('leave',reset);

function lift(j,p,dx,dz,force){
  const phi=j.seed+j.yaw,u=Math.sin(phi),v=Math.cos(phi);
  const a=Math.atan2(dx,dz)+.53*u;
  const drag=Math.min(.145,1.5/(.01+hyp(p.vx,p.vz)));
  j.vx=force*Math.sin(a)+drag*p.vx;
  j.vz=force*Math.cos(a)+drag*p.vz;
  j.vy=force*(1.74+.37*v);
  j.spin=(u<0?-1:1)*(2.3+force+2*v);
  j.h=.001;j.t=0
}

// The raised platform in the tomb has no hitbox for a player leaving the coffin.
function inSlab(x,z,y){
  const b=G.TOMB.box;
  return Math.abs(b.y-y)<.1&&Math.abs(x-b.x)<1.8&&Math.abs(z-b.z)<2.29
}
function drift(batch,j,dt){
  const phi=j.seed,t=j.t+=dt;
  j.vy=damp(j.vy,j.vy>0?-5.5:-1.22,j.vy>0?1.64:4.65,dt);
  j.h+=j.vy*dt;
  if(j.h<=0){j.h=0;j.delay=batch.clock+.32;batch.air--}
  const sway=.66*Math.sin(8*t+phi);
  j.vx=damp(j.vx,sway*Math.cos(phi),1.94,dt);
  j.vz=damp(j.vz,sway*Math.sin(phi),1.94,dt);
  const x=j.x+j.vx*dt,z=j.z+j.vz*dt,{center:c,radius:r}=batch.bounds;
  if((x-c.x)**2+(z-c.z)**2>(r-.45)**2||inSlab(x,z,j.y)||G.blocked(x,z,j.y,.17)||G.ground(x,z,j.y,.01,.032)===null){
    j.vx*=-.35;j.vz*=-.35
  }else{j.x=x;j.z=z}
  j.yaw+=dt*j.spin*Math.exp(-1.8*t);
  // Let the leading edge curl, then flatten it as it brushes the stone.
  const f=smooth(0,.27,j.h),wave=10*t+phi;
  const m=frame.makeRotationFromEuler(tilt.set(f*1.25*Math.sin(wave),j.yaw,.9*f*Math.cos(wave*.78))).elements;
  const fold=.043*f*Math.sin(wave*.72);
  const {home,p,n}=batch;
  for(let k=16*j.i;k<16*j.i+16;k++){
    const a=k*3,b=k*4,x=home[a]-j.ox,y=home[a+1]-j.y+((k&3)===0||(k&3)===3?fold:0),z=home[a+2]-j.oz;
    p.array[a]=j.x+m[0]*x+m[4]*y+m[8]*z;
    p.array[a+1]=j.y+j.h+m[1]*x+m[5]*y+m[9]*z;
    p.array[a+2]=j.z+m[2]*x+m[6]*y+m[10]*z;
    n.array[b]=127*m[4];n.array[b+1]=127*m[5];n.array[b+2]=127*m[6]
  }
}

function stir(batch,p){
  const m=p.mv,dodge=p.isP&&p.state==='evade';
  const swing=p.state==='atk'&&m&&m.re>0&&p.t>=p.wt&&p.t<p.wt+m.ac/p.sp;
  const run=p.isP&&p.state==='free'&&p.mvd>1.65;
  if(!dodge&&!swing&&!run)return;
  const stride=run?clamp((p.mvd-2)/5):0;
  const radius=dodge?2.25:swing?Math.min(4,m.re*p.s+.4):.78+1.12*stride;
  const force=dodge?3.25:swing?3:1.06+1.61*stride;
  for(const j of batch.sheets){
    if(j.h||j.delay>batch.clock)continue;
    const dx=j.x-p.x,dz=j.z-p.z,d=dx*dx+dz*dz;
    if(d>=radius*radius)continue;
    if(swing&&((m.in&&d<(m.in*p.s)**2)||Math.abs(angDiff(p.aim+(m.ao||0),Math.atan2(dx,dz)))>(m.arc||G.KIND[m.k].arc)+.1))continue;
    if(G.blocked(j.x,j.z,j.y,.17)||G.covered(p,j))continue;
    lift(j,p,dx,dz,force*(1-.34*d/(radius*radius)));batch.air++
  }
}
G.hook('tick',(M,dt)=>{
  if(M.rush||dt<=0)return;
  const p=M.p,floor=G.gF;
  for(const batch of piles){
    const {center:c,radius:r}=batch.bounds;
    batch.clock+=dt;
    if(Math.abs(p.y-c.y)<.45&&(p.x-c.x)**2+(p.z-c.z)**2<(r+4)**2){
      stir(batch,p);
      for(const a of G.actors)if(a.mon&&a.state==='atk'&&Math.abs(a.y-c.y)<.45&&(a.x-c.x)**2+(a.z-c.z)**2<(r+4)**2)stir(batch,a)
    }
    if(!batch.air)continue;
    for(const j of batch.sheets)if(j.h)drift(batch,j,dt);
    batch.changed=true;batch.p.needsUpdate=batch.n.needsUpdate=true
  }
  G.gF=floor
});
G.hook('prop',()=>{
  for(const b of piles)b.mesh.visible=b.bounds.distanceToPoint(G.cam.position)<32
})
}
