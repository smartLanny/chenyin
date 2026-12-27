// The hoist: from the ledge where the great bell slid to a stop, over the roofs, and down in front of the great door of 停灵庭.
// Whoever gets up there lets the basket go once; from then on the climb to the last bell starts a good deal higher.
// Its arm stands above that door from the first hour, with nothing on the rope. No word says what it is for
'use strict';
{
const T=THREE,H=G.FAR.hoist,{a:A,b:B,ca:CA,cb:CB}=H,OLD=0x4a3629,OAK=0x5a4334,IRON=0x3a3f4a,ROPE=0x4a4038,o={vox:false};
const HK=3.05,LIFT=1.1,RUN=7.4,DOWN=4.4,ALL=LIFT*.6+RUN+DOWN;H.T=ALL;
// which way the cable runs, and the way across it
const l=hyp(B[0]-A[0],B[2]-A[2]),ux=(B[0]-A[0])/l,uz=(B[2]-A[2])/l,vx=uz,vz=-ux,W0=Math.atan2(ux,uz);
const io=EASE.io,on=()=>!!(G.run&&G.run.R.doors.hoist);
// where the basket hangs so many seconds after it left the ledge: off the ground, along the cable, down the wall. y: its floor, c: the cable above it
const at=H.at=t=>{const s=io(clamp((t-LIFT*.6)/RUN)),c=lerp(CA,CB,s),top=c-HK;let y=lerp(A[1],top,io(clamp(t/LIFT)));y=lerp(y,B[1],io(clamp((t-LIFT*.6-RUN)/DOWN)));return{x:lerp(A[0],B[0],s),y,z:lerp(A[2],B[2],s),c}};
let D={},ride=null;
G.hook('props',()=>{const kit=G.SET.kit;D={};
  D.stand=kit(k=>{const beam=G.SET.beam;
    // the cable
    k.tube([[A[0]-ux*1.6,CA+.18,A[2]-uz*1.6],[B[0]+ux*.3,CB-.03,B[2]+uz*.3]],.055,5,ROPE,4);
    // up on the ledge: two legs, a beam across, and a strut each side, set against the outside of the parapet
    const P=(q,s,y)=>[A[0]+vx*q+ux*s,y,A[2]+vz*q+uz*s];for(const s of[-1,1]){k.tube([P(s*1.62,.0,A[1]-.15),P(s*1.3,-.1,CA+.3)],.11,6,OAK,4);k.tube([P(s*1.6,1.75,A[1]-1),P(s*1.36,.02,CA-.7)],.08,6,OLD,4)}k.tube([P(-1.62,-.1,CA+.34),P(1.62,-.1,CA+.34)],.12,6,OAK,4,{cap:1});k.at(A[0]-ux*.1,CA+.02,A[2]-uz*.1,W0,()=>k.box(0,0,0,.4,.42,.4,IRON,6,o));
    // over the door: two masts behind the pipes, and an arm that reaches out in front of them
    const mz=-15.82,top=CB+.62;for(const s of[-1,1]){const x=B[0]+.65+s*1.45;k.box(x,21.9,mz,.3,top-21.9,.3,OAK,4,o);k.box(x,21.9,mz,.46,.5,.46,IRON,6,o);k.box(x,top-.7,mz,.4,.2,.4,IRON,6,o);beam(k,[x,top-2.9,mz],[B[0]+s*.36,top-.1,B[2]-.5],.16,.18,OLD);beam(k,[x,top+.02,mz-.2],[B[0]+s*.2,top+.02,B[2]+.42],.2,.24,OAK)}
    k.box(B[0]+.65,top-.12,mz,3.5,.28,.3,OAK,4,o);k.box(B[0],top-.16,B[2]+.2,.7,.34,.3,IRON,6,o);
    // the wheel the rope runs over, and the end of it that nobody can reach
    k.lathe(B[0],CB-.02,B[2],[[.05,-.2],[.09,.0],[.06,.24]],8,IRON,6,{});k.tube([[B[0]+.24,CB+.5,B[2]+.05],[B[0]+.27,CB-.2,B[2]+.06],[B[0]+.24,CB-.9,B[2]+.03]],.035,5,0x9a8a6a,4)});
  D.stand.visible=true;
  for(const s of[-1,1])G.addOb(A[0]+vx*s*1.6,A[1],A[2]+vz*s*1.6,.12,2.4);
  // the basket is woven like the other one
  const m=D.m=new T.Mesh(G.basket.m.geometry,G.fadeMat());m.castShadow=true;G.scene.add(m);
  D.line=kit(k=>k.tube([[0,0,0],[0,1,0]],.04,5,0x9a8a6a,4));D.car=kit(k=>{k.box(0,-.2,0,.12,.34,.5,IRON,6,o);for(const s of[-1,1])k.at(0,.02,s*.16,PI/2,()=>k.lathe(0,-.03,0,[[.01,0],[.1,.0],[.1,.07],[.01,.07]],10,IRON,6,{}))});D.car.rotation.y=W0;
  D.car.visible=true;H.m=[m,D.line,D.car];for(const q of H.m)G.movers.push({m:q})});
const put=(q,s=0)=>{D.m.position.set(q.x,q.y-.05,q.z);D.m.rotation.z=s;const g=q.c-(q.y-.05+HK);D.line.position.set(q.x,q.y-.05+HK-.05,q.z);D.line.scale.y=Math.max(.02,g+.05);D.line.visible=g>.06;D.car.position.set(q.x,q.c+.02,q.z)};
G.hook('run',()=>{ride=null});
G.hook('look',(M,p,act,nr)=>{const f=q=>({x:q[0],y:q[1],z:q[2]}),top=nr(f(A),2,1.5),low=!top&&nr(f(B),2,1.5),R=M.R;if(!top&&!low)return null;if(low&&!R.doors.hoist)return{k:'bask',n:'绳子另一头没有放下来',f:null};
  return{k:'bask',n:R.doors.hoist?'坐吊篮':'放下吊篮',f:act(()=>{if(!R.doors.hoist){R.doors.hoist=1;G.sfx&&G.sfx.gate();G.ui.toast('吊篮放下去了');M.save();return}
    ride={t:0,up:low};M.riding=2;p.walkThru=1;p.state='leap';p.yaw=W0+(low?PI:0);p.vx=p.vz=0;step(M,p,0);G.sfx&&G.sfx.gate();G.setLock(null)},G.REACH,.6,f(top?A:B))}});
// the lens: along the cable on the way over, then round to the side while it goes down the wall, so that the court lies open next to him.
// on the way back it leaves the line of the cable before the end, or the cable would hang in front of his face
// he is carried by his own leap, which asks for the place at the moment it is drawn, or basket and man would shake against each other.
// whoever stands about does not make him out before he has been on his feet for half a second: he can do nothing up there
const step=(M,p,dt)=>{const r=ride;r.t+=dt;for(const f of M.foes)if(f.a&&f.a.ai&&!f.a.ai.tg)f.a.ai.lost=.6;const f=()=>at(r.up?ALL-p.t:p.t),w=r.up?W0+PI-.62*io(clamp((r.t-ALL+3)/2.6)):lerp(W0,-1.72,io(clamp((r.t-RUN*.86)/3.6)));p.t=r.t;p.air=0;const q=f();p.x=q.x;p.y=q.y;p.z=q.z;p.lp={get x0(){return f().x},get y0(){return f().y},get z0(){return f().z},get x1(){return f().x+Math.sin(w)*1e-4},get y1(){return f().y+(r.up?1e-5:-1e-5)},get z1(){return f().z+Math.cos(w)*1e-4},T:1e4,sag:0}};
G.hook('tick',(M,dt)=>{const r=ride,p=M.p;if(!r)return;if(p.dead||p.state!=='leap'||M.riding!==2){ride=null;return}
  if(r.t+dt>=ALL){const e=r.up?A:B;ride=null;p.x=e[0];p.y=e[1];p.z=e[2];p.vx=p.vz=0;p.state='free';G.dust(p.x,p.y,p.z,6,2,.6);G.sfx&&G.sfx.wood&&G.sfx.wood({x:p.x,y:p.y,z:p.z,s:1},.8);return}step(M,p,dt)});
G.hook('prop',(M,dt)=>{if(!D.m)return;const p=G.P;
  if(ride&&p){D.m.visible=D.car.visible=true;put(at(ride.up?ALL-ride.t:ride.t),Math.sin(G.time*1.6)*.03);return}
  // once it has been let go it waits at whichever end he is nearer to
  const low=M&&p&&on()&&hyp(p.x-B[0],p.z-B[2])<hyp(p.x-A[0],p.z-A[2]);put(low?{x:B[0],y:B[1],z:B[2],c:CB}:{x:A[0],y:A[1],z:A[2],c:CA});
  // three small things on the far side of the city need not be drawn
  if(p){const m=D.m.position,v=hyp(p.x-m.x,p.z-m.z)<120;D.m.visible=D.car.visible=v;D.line.visible=D.line.visible&&v}});
}
