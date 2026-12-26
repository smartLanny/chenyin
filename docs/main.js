// Boot, camera, lock-on, main loop
'use strict';
{
const T=THREE,U=G.U,$=i=>document.getElementById(i);G.time=0;G.ts=1;G.tokens=0;G.paused=false;G.mode='load';
let sh=0,slowT=0,slowK=1;G.shake=k=>{sh=Math.min(.8,Math.max(sh,k))};G.shakeAt=(a,k)=>{const f=G.focus;if(f){const d=hyp(a.x-f.x,a.z-f.z);if(d<26)G.shake(k*(1-d/26))}};G.slow=(k,t)=>{slowK=k;slowT=t};
// a blow leans on the lens for a moment, the way it went
const kk=V3(),kv=V3();let zp=0;G.kick=(x,z,k,zo=0)=>{const l=hyp(x,z)||1;kv.x+=x/l*k*5.2;kv.z+=z/l*k*5.2;kv.y-=k*1.1;zp=Math.min(1.2,zp+zo*.62)};
const look=V3(),cpos=V3(),tgt=V3(),fwd=V3(),tmp=V3();
let hvK=0,hv0=0,lkA=9,rimK=0,ofs=0,ofS=1,swg=0,cyV=0,exD=0,exP=0;let cy=0,cp=0,lkT=9,snap=true,zk=1,zt=0,zv=1,clr=1,lift=0,hot=0,intro=0,sw=0,mk=0,placeA=null,placeT=0;G.camYaw=0;let rk=0,rw=0,snap0=false,tk=0,mc0=false;const tcp=V3(),tct=V3(),tq=V3(),tr=V3();
// a camera behind the shoulder: [pitch, distance, field of view]
const VIEW={go:[.29,10,60],fight:[.4,10.8,60],boss:[.36,14.6,62],duel:[.33,11.4,60],yard:[.42,11.8,62],five:[.36,12.2,60],ride:[.38,14.2,63],robe:[.25,14.6,64]},VIEWL={go:[.25,7.4,48],fight:[.32,8.2,48],boss:[.27,11.4,50],duel:[.25,8.8,48],yard:[.36,7.6,57],five:[.27,9.2,48],ride:[.27,10.6,51],robe:[.17,12.6,56]};let vw=[...VIEW.go];
G.inFight=()=>hot>0;let fcW=0,fcT=0;G.faceCam=(w,t)=>{fcW=w;fcT=t};G.zoomTo=(k,t)=>{zk=k;zt=t};G.introCam=b=>{intro=2.1;G.setLock(b,1)};
G.snapCam=()=>{const p=G.P;if(p){cy=p.yaw+PI;cp=0;snap=true;lkT=9}};
G.threat=()=>{const p=G.P;return G.actors.some(a=>a.mon&&!a.dead&&!a.gone&&a.ai&&a.ai.tg&&hyp(a.x-p.x,a.z-p.z)<15&&Math.abs(a.y-p.y)<4)};
// ---- lock-on
const lockable=(a,R=15)=>{const p=G.P;return a.mon&&!a.dead&&!a.gone&&!a.hid&&!a.still&&hyp(a.x-p.x,a.z-p.z)-a.r<R&&Math.abs(a.y-p.y)<4.5};
G.setLock=(a,auto)=>{const p=G.P;if(!p)return;if(p.lock!==a&&a&&G.sfx)G.sfx.lock();if(p.lock!==a)lkA=0;p.lock=a||null;p.autoL=!!auto;sw=0};
const best=(R,f)=>{const p=G.P;let b=null,bs=1e9;for(const a of G.actors){if(!lockable(a,R)||f&&!f(a))continue;const an=Math.abs(angDiff(cy+PI,Math.atan2(a.x-p.x,a.z-p.z)));const d=hyp(a.x-p.x,a.z-p.z);if(an>1.25&&d>4)continue;const s=d+an*5-(a.boss?3.2:0);/* the master before his dogs */if(s<bs){bs=s;b=a}}return b};
G.toggleLock=()=>{const p=G.P;if(!p||p.dead)return;if(p.lock){G.setLock(null);if(G.run)G.run.noLock=4;return}const b=best(17);if(b)G.setLock(b);else{cy=p.yaw+PI;cp=0;lkT=9}};
G.relock=v=>{const b=best(9,a=>a!==v&&(a.boss||a.ai&&a.ai.tg));G.setLock(b,1)};
G.cycleLock=dir=>{const p=G.P,L=p.lock;if(!L)return;const a0=Math.atan2(L.x-p.x,L.z-p.z);let b=null,bs=9;for(const a of G.actors)if(a!==L&&lockable(a)&&G.onScr(a)){const d=-angDiff(a0,Math.atan2(a.x-p.x,a.z-p.z))*dir;if(d>0&&d<bs){bs=d;b=a}}if(b)G.setLock(b)};
G.look=(dx,dy)=>{const p=G.P;if(p&&p.lock){sw+=dx;if(Math.abs(sw)>64){G.cycleLock(Math.sign(sw));sw=0}}else cy-=dx*.0064;cp=clamp(cp+dy*.0046,-.5,.75);lkT=0};G.lookEnd=()=>{sw=0};
// how far the lens can back away before it meets stone
// stone also means the inside of a stair or a terrace, which is hollow in the model
let nearF=[],nfT=0,xc=null,xk=0;const xp=V3(),xm=V3();const buried=(x,y,z)=>{for(const f of nearF){const b=f.bb;if(x<b[0]||x>b[1]||z<b[2]||z>b[3]||!G.inF(f,x,z))continue;const t=G.yF(f,x,z);if(y<t+(t>G.P.ly+.8?1.7:.25)&&y>t-7)return true}return false};
const clearTo=(ox,oy,oz,pi,D,w=cy)=>{const c=Math.cos(pi),dx=Math.sin(w)*c,dy=Math.sin(pi),dz=Math.cos(w)*c;let run=0,ok=D;for(let d=.9;d<=D+.31;d+=.3){if(buried(ox+dx*d,oy+dy*d,oz+dz*d))return Math.min(ok,d-.45);if(G.solid(ox+dx*d,oy+dy*d,oz+dz*d)){if(++run===1)ok=d-.45;if(run>3)return ok}else run=0}return run?ok:D};
function camGame(dt){const p=G.P,M=G.run,land=innerWidth>innerHeight;lkT+=dt;if(G.menuCam){mk=G.mkCut?1:damp(mk,1,6,dt)}else{if(mc0&&mk>.3){mk=0;G.ui.dip()}mk=damp(mk,0,8,dt)}mc0=!!G.menuCam;G.mkCut=0; // out of a page the lens is simply back, it does not sweep through whatever stands there

  if(p.lock&&(!lockable(p.lock,p.lock.boss?40:19)||p.dead))G.setLock(null);const L=p.lock,B=L&&L.boss?L:null;
  let near=p.hurtT>0||p.state==='atk'&&!!p.tg;if(!near)for(const a of G.actors)if(a.mon&&!a.dead&&!a.gone&&a.ai&&(a.boss?M&&M.fight:a.ai.tg)&&hyp(a.x-p.x,a.z-p.z)<13&&Math.abs(a.y-p.y)<4){near=true;break}hot=near?2.2:hot-dt;
  const mv=hyp(p.mx,p.mz);const V=land?VIEWL:VIEW,MB=M&&M.fight&&M.boss,q=B||MB?(MB&&MB.D&&MB.wr!==0&&MB.D.view&&V[MB.D.view]||(MB&&MB.duel?V.duel:V.boss)):L||hot>0?V.fight:V.go;for(let i=0;i<3;i++)vw[i]=damp(vw[i],q[i],2.1,dt);
  if(fcT>0){fcT-=dt;if(!L){cy=dampAng(cy,fcW,2.6,dt);lkT=0}}
  if(L){const C=L.camAt||L,dx=C.x-p.x,dz=C.z-p.z,d=hyp(dx,dz);if(d>.4){const w=Math.atan2(dx,dz)+PI;const k=(L.boss?5.4:6.4)*Math.sqrt(clamp((d-.3)/2.2,.1,1));cyV+=(angDiff(cy,w)*k*k-2*k*cyV)*dt;lkA+=dt;/* it turns to a new one without a jerk, and never faster than the eye can follow */const vm=2.9*(.45+.55*smooth(0,.3,lkA));cyV=clamp(cyV,-vm,vm);cy+=cyV*dt}if(lkT>1.4)cp=damp(cp,0,1.4,dt)}
  else{cyV=damp(cyV,0,8,dt);if(mv>.2&&p.state!=='evade'&&lkT>.7){const c=Math.cos(cy),s=Math.sin(cy),lat=p.mx*c-p.mz*s;cy-=lat*dt*1.35*Math.min(1,(lkT-.7)*2);if(lkT>1.4)cp=damp(cp,0,1.1,dt)}}
  if((nfT-=dt)<0||snap){nfT=.3;nearF=G.floors.filter(f=>{const b=f.bb;return b[1]>p.x-17&&b[0]<p.x+17&&b[3]>p.z-17&&b[2]<p.z+17&&Math.abs((f.t==='s'?(f.y0+f.y1)/2:f.y)-p.y)<14})}
  // toe to toe, the lens steps out over one shoulder so the fighter never stands in front of the enemy
  let oT=0,close=0;if(L&&!p.dead){const d=hyp(L.x-p.x,L.z-p.z)-L.r;close=B?smooth(6,2.6,d):smooth(4.6,2.1,d);oT=close*(B?.3:.44);if(Math.abs(ofs)<.04&&oT>.02){const cl=q=>clearTo(p.x,p.ly+1.4,p.z,vw[0]+.2,9,cy+q);const a=cl(.44),b=cl(-.44);ofS=Math.abs(a-b)>1.5?(a>b?1:-1):-1}}
  ofs=damp(ofs,oT*ofS,3.2,dt);if(zt>0)zt-=dt;zv=damp(zv,zt>0?zk:intro>0?.86:1,zt>0?9:3,dt);if(intro>0)intro-=dt;
  exP=damp(exP,close*(B?.1:.17),3,dt);let pitch=clamp(vw[0]+cp+exP,-.12,1.15),D=vw[1]*zv,eT=-close*(B?1.2:1.9);let tx=p.x+(p.vx||0)*.1,tz=p.z+(p.vz||0)*.1,ty=p.ly+(land?1.35:1.2);
  if(L&&!p.dead){const dx=L.x-p.x,dz=L.z-p.z,d=hyp(dx,dz)||1,k=Math.min(d*(B?.36:.3),B?4:2.6)/d*Math.max(0,-(dx*Math.sin(cy)+dz*Math.cos(cy))/d);tx=p.x+dx*k;tz=p.z+dz*k;ty+=clamp(L.y-p.y,-1.5,1.5)*.3+(B?.8+intro*.35:0);eT+=clamp(d-5,0,7)*.42}
  exD=snap?eT:damp(exD,eT,2.6,dt);D+=exD;
  snap0=snap;if(snap){look.set(tx,ty,tz);clr=1;lift=0;ofs=0;swg=0}else{look.x=damp(look.x,tx,9,dt);look.z=damp(look.z,tz,9,dt);look.y=damp(look.y,ty,6,dt)}
  // with your back to the rim of a ring the lens would hang outside and show the roofs below: it climbs and comes in instead
  {const q=MB&&MB.D&&MB.D.cut;let o=0;if(q){const c=Math.cos(pitch)*D,w=cy+ofs;o=clamp((hyp(look.x+Math.sin(w)*c-q[0],look.z+Math.cos(w)*c-q[1])-q[2]-.5)/5.5)}rimK=snap?o:damp(rimK,o,2,dt);pitch=Math.min(1.15,pitch+rimK*(land?.2:.34));D*=1-rimK*(land?.08:.15)}
  // if stone is in the way, climb a little first, then come closer
  let bl=0,bc=0,bw=0;const tryW=w=>{let l0=0,c0=0;for(const l of[0,.2,.42,.68]){const c=clearTo(look.x,p.ly+1.4,look.z,Math.min(1.25,pitch+l),D,cy+ofs+w);if(c>c0+.9||c>=D-.01&&c0<D-.01){c0=c;l0=l}if(c0>=D-.01)break}return[c0,l0]};
  [bc,bl]=tryW(0);if(bc<5.4){const g0=Math.sign(swg)||1;for(const w of[.4,-.4,.8,-.8,1.2,-1.2]){const[c,l]=tryW(w*g0);if(c>bc+1.3){bc=c;bl=l;bw=w*g0;if(c>5.8)break}}}
  swg=snap?bw:damp(swg,bw,bw?2.6:1.5,dt);lift=damp(lift,bl,bl>lift?6:1.6,dt);const yw=cy+ofs+swg;G.camYaw=yw;const now=clamp(clearTo(look.x,p.ly+1.4,look.z,Math.min(1.25,pitch+lift),D,yw),3,D)/D;clr=snap?now:now<clr?Math.max(damp(clr,now,11,dt),clr-1.2*dt):damp(clr,now,2.4,dt);pitch=Math.min(1.25,pitch+lift);D*=clr;G.camD=D;snap=false;
  const c=Math.cos(pitch)*D,s=Math.sin(pitch)*D;cpos.set(look.x+Math.sin(yw)*c,look.y+s,look.z+Math.cos(yw)*c);tgt.copy(look);let fov=vw[2];
  // a finishing blow is seen from the side and close, then the lens goes back to where it was
  if(p.state==='exec'&&p.xt){const x=p.xt,b=x.boss,mk0=b?.5:land?.5:.43,mx=lerp(p.x,x.x,mk0),mz=lerp(p.z,x.z,mk0),my=p.ly+(x.def.titan?(land?2.2:2.7):b?2:land?1.2:1);if(!xc){xk=0;const a=Math.atan2(x.x-p.x,x.z-p.z)+PI,r=b?.72:1.05,fv=b?52:land?40:46,gp=hyp(x.x-p.x,x.z-p.z),tn=Math.tan(fv*PI/360),d=clamp(Math.max((gp*Math.sin(r)/2+(b?1.35:p.id==='shi'||p.id==='jiang'?1:.86))/(tn*innerWidth/innerHeight),(b?2.9:p.id==='du'?1.95:1.65)/tn),4.6,13),pi=b?.16:.24,c=q=>[clearTo(mx,my,mz,pi,d,a+q*r),a+q*r,q],u=c(1),v=c(-1);const k=Math.abs(u[0]-v[0])>.8?(u[0]>v[0]?u:v):Math.abs(angDiff(yw,u[1]))<Math.abs(angDiff(yw,v[1]))?u:v;xc=x.def.titan?{w:(mx>0?-1:1)*.62,d:land?7.6:10.2,pi:.13,s:(mx>0?-1:1),fov:land?46:58}:k[0]>2.6?{w:k[1],d:k[0],pi,s:k[2],fov:fv}:{no:1};xm.set(mx,my,mz)}else xm.set(damp(xm.x,mx,8,dt),damp(xm.y,my,8,dt),damp(xm.z,mz,8,dt));xk=damp(xk,1,8,dt)}else if(xc){xk=damp(xk,0,5,dt);if(xk<.004){xc=null;xk=0}}
  if(xc&&!xc.no&&xk>.004){const e=EASE.io(xk),w=xc.w+xc.s*p.t*.05,q=Math.cos(xc.pi)*xc.d;xp.set(xm.x+Math.sin(w)*q,xm.y+Math.sin(xc.pi)*xc.d,xm.z+Math.cos(w)*q);cpos.lerp(xp,e);tgt.lerp(xm,e);fov=lerp(fov,xc.fov,e)}
  // on the basket the lens hangs behind and above, so the whole city slides by underneath
  {const on=M&&M.riding&&p.lp&&p.state==='leap';rk=snap0?0:damp(rk,on?1:0,on?1.5:2.6,dt);if(rk>.004){if(on)rw=Math.atan2(p.lp.x1-p.lp.x0,p.lp.z1-p.lp.z0);const e=EASE.io(Math.min(1,rk*1.02)),d=land?8.5:10.5,sd=land?2.6:1.9,dn=on&&p.lp.y1<p.lp.y0;xp.set(p.x-Math.sin(rw)*d+Math.cos(rw)*sd,p.ly+(dn?5.4:4.2),p.z-Math.cos(rw)*d-Math.sin(rw)*sd);cpos.lerp(xp,e);xm.set(p.x+Math.sin(rw)*9,p.ly-(dn?1.6:-2.2),p.z+Math.cos(rw)*9);tgt.lerp(xm,e);fov=lerp(fov,land?56:68,e);if(on)cy=rw+PI}}
  // before somebody that size the lens stays low behind you and looks up at him, wherever his hands are
  {const still=M&&!M.fight&&M.bs.bell&&M.bs.bell.a.dead&&p.y>29&&p.z<-72.5?M.bs.bell.a:null;const on=(MB&&MB.D&&MB.D.view==='titan'||still)&&p.state!=='exec';tk=snap0?(on?1:0):damp(tk,on?1:0,on?2.2:5,dt);const TB=MB&&MB.camAt?MB:M&&M.bs.bell?M.bs.bell.a:null;if(TB&&tk>.003){const C=TB.camAt,dx=p.x-C.x,dz=p.z-C.z+7,l=hyp(dx,dz)||1,d=land?12.2:14.6,hh=land?5.6:7.2,e=EASE.io(Math.min(1,tk));/* you stand above the buttons, his face is under the bars: the slope of the lens follows from that */tq.set(p.x+dx/l*d*.8,p.ly+hh,p.z+Math.max(.72,dz/l)*d);tr.set(p.x*.42+C.x*.58,0,C.z+3);tr.y=tq.y-Math.tan(Math.atan2(hh-1,hyp(tq.x-p.x,tq.z-p.z))-(land?.33:.21)-intro*.1)*hyp(tr.x-tq.x,tr.z-tq.z);if(tk<.02||snap0){tcp.copy(tq);tct.copy(tr)}else{tcp.lerp(tq,1-Math.exp(-6*dt));tct.lerp(tr,1-Math.exp(-5*dt))}cpos.lerp(tcp,e);tgt.lerp(tct,e);fov=lerp(fov,land?60:69,e);const w=Math.atan2(cpos.x-tgt.x,cpos.z-tgt.z);G.camYaw=lerp(G.camYaw,G.camYaw+angDiff(G.camYaw,w),e);if(on)cy=G.camYaw}}
  if(mk>.002){ // in the menus the lens comes round to the front, with the fighter clear of the panel
    const a=p.yaw-.5+Math.sin(G.U.uT.value*.3)*.08,md=land?5.6:7.4;const mx=p.x+Math.sin(a)*md,mz=p.z+Math.cos(a)*md,my=p.ly+1.7;const sw2=land?(G.menuW?1.95:1.5):0,sx=Math.cos(a)*sw2,sz=-Math.sin(a)*sw2;const e=EASE.io(mk);cpos.lerp(tmp.set(mx,my,mz),e);tgt.lerp(tmp.set(p.x+sx,p.ly+(land?1.05:-.62),p.z+sz),e);fov=lerp(fov,land?38:44,e)}
  {const e=G.talkCam(dt,cpos,tgt,land);if(e>0){fov=lerp(fov,land?34:44,e);p.mesh.visible=p.vis&&e<.5;if(p.cape&&e>=.5)p.cape.mesh.visible=false;if(p.ghost)p.ghost.visible=false}}
  if(G.cine()){fov=G.cineCam(dt,cpos,tgt,land);if(p.ghost)p.ghost.visible=false}
  for(const q of['x','y','z']){const h=Math.min(dt,.03);kv[q]+=(-240*kk[q]-23*kv[q])*h;kk[q]=clamp(kk[q]+kv[q]*h,-.5,.5)}zp=damp(zp,0,11,dt);fov*=1-.055*zp;G.cam.fov=fov;G.cam.position.copy(cpos).add(kk);tgt.addScaledVector(kk,.55);if(sh>.002){const k=sh*sh*.5,t=G.time*38;G.cam.position.x+=Math.sin(t*1.1)*k;G.cam.position.y+=Math.sin(t*1.37+1)*k;sh=Math.max(0,sh-dt*1.9)}
  G.cam.lookAt(tgt);U.uPl.value.set(p.x,p.ly,p.z);if(U.uFl)U.uFl.value=p.ly+.03;{const C=G.cine(),nr=C&&C.near||.5;U.uCut.value=C?C.open?0:.7:G.talking?.7:1;if(G.cam.near!==nr)G.cam.near=nr}{const q=U.uAr.value,c=MB&&MB.D&&MB.D.cut;if(c&&!(q.w>.02&&q.x!==c[0]))q.set(c[0],c[1],c[2],snap0?1:damp(q.w,1,2.6,dt));else q.w=snap0&&!c?0:damp(q.w,0,3,dt)}U.uLow.value=damp(U.uLow.value,mk>.02?.05:B?.3:1.1,mk>.02?14:5,dt);{const g=U.uTg.value,L=p.lock||p.state==='exec'&&p.xt||null,w=L&&!p.dead?1.25*L.s*(L.s>1.5?.78:1):0;if(L){const k=snap||g.w<.15?1:1-Math.exp(-9*dt);g.x+=(L.x-g.x)*k;g.y+=(L.y+.95*L.s-g.y)*k;g.z+=(L.z-g.z)*k}g.w=damp(g.w,w,8,dt)}
  placeT-=dt;if(placeT<0&&!G.cine()&&M&&!M.rush&&!M.riding&&!M.fight){placeT=.4;const f=G.floors.find(f=>f.t!=='s'&&!f.roof&&G.inF(f,p.x,p.z)&&Math.abs(f.y-p.y)<1);if(f&&f.area!==placeA&&!G.ui.busy()){placeA=f.area;if(!M.seen.has(placeA)){M.seen.add(placeA);G.ui.place(G.AREAS[placeA].n)}}}}
let mt=0;
function camMenu(dt){mt+=dt;U.uCut.value=0;U.uAr.value.w=0;U.uTg.value.w=0;const c=G.cam,land=innerWidth>innerHeight;
  if(G.mode==='title'){const a=mt*.035;c.fov=land?38:56;const x=Math.sin(a)*46-6,y=20+Math.sin(a*.7)*5,z=108+Math.cos(a)*10;c.position.set(x,y,z);tgt.set(-2+Math.sin(a*.8)*5,land?31:20,-26);c.lookAt(tgt);look.set(0,8,30)}
  else{const st=G.stg;G.light(st.x+2.4,st.y+2.5,st.z+3.2,[1.7,1.5,1.25],9,0,1.15);G.light(st.x-2.3,st.y+2.7,st.z-1.9,[.7,1.05,1.7],7,0,1.5);G.light(st.x+2.2,st.y+1.6,st.z-2.2,[1.6,.8,.4],6,0,1);c.fov=land?32:44;const a=.28+Math.sin(mt*.25)*.1;if(land){c.position.set(st.x+Math.sin(a)*7.4+2.0,st.y+1.7,st.z+Math.cos(a)*7.4);tgt.set(st.x+1.9,st.y+1.2,st.z)}else{const q=7;c.position.set(st.x+Math.sin(a)*q,st.y+1.5,st.z+Math.cos(a)*q);tgt.set(st.x,st.y-.28,st.z)}c.lookAt(tgt);look.copy(st)}}
G.stg=V3(0,30,-79);
let stA=null,dmT=0;const clearStage=()=>{if(stA){stA.remove();stA=null}};
G.stage=(id,pal)=>{clearStage();G.focus=G.stg;stA=new G.Actor(id,{pal,x:G.stg.x,y:G.stg.y,z:G.stg.z,yaw:.3});stA.palK=pal;stA.curse=null;dmT=0};
// the fighter on the select screen shows a move when it is tapped
G.demo=k=>{const a=stA;if(!a)return;a.reset(G.stg.x,G.stg.y,G.stg.z,.3);G.shots.length=G.shocks.length=0;dmT=3.2;a.dmk=k;a.dmn=0;a.sk=0};
function demoTick(dt){const a=stA;if(!a)return;if(dmT<=0){if(a.guardK<.01&&a.state==='free'){const d=hyp(a.x-G.stg.x,a.z-G.stg.z);if(d>.1){a.mx=(G.stg.x-a.x)/Math.max(d,1)*.8;a.mz=(G.stg.z-a.z)/Math.max(d,1)*.8}else{a.mx=a.mz=0;a.faceT=.3}}return}
  dmT-=dt;a.sk-=dt;a.stam=a.stM;a.faceT=null;a.mx=a.mz=0;const M=a.M;if(a.dmk==='s'){if(a.id==='shi'){a.hold=dmT>1.4;if(a.dmn===0){a.skill();a.dmn=1}if(dmT<1.9&&a.dmn===1){a.gT=.25;a.dmn=2;G.burst(a.x+.2,a.y+1.2,a.z+.8,12,6,[2.1,1.5,.6],{life:.3,size:.09,kind:3});G.sfx&&G.sfx.block(a)}if(dmT<1.45&&a.dmn===2){a.state='free';a.begin(M.C,'L');a.dmn=3}}
    else if(a.dmn===0){a.dmn=1;a.yaw=.3;a.skill();if(a.id==='xun'||a.id==='zhu')dmT=1.2}
    else if(a.id==='zhu'&&a.dmn===1&&a.t>.2&&a.state==='ward'){a.dmn=2;a.orb=1;a.state='free';G.swallowFx(a,a.x+.3,a.y+1.3,a.z+.7);G.sfx&&G.sfx.swallow(a);dmT=1.8}else if(a.id==='zhu'&&a.dmn===2&&dmT<1.45){a.dmn=3;a.begin(M.C,'C')}}
  else if(a.dmk==='u'){if(a.dmn===0){a.dmn=1;if(a.id==='jiang'){a.dmn=2}else{a.res=100;if(a.id==='xun'){a.dbl=5;a.mkClone();a.dmn=3}else a.begin(M.U,'U')}}
    if(a.dmn>=2&&a.sk<=0&&a.state==='free'){a.sk=.05;a.cT=1;a.begin(M.L[(a.ci++)%M.L.length],'L')}}
  else if(a.dmk==='d'){if(a.dmn===0){a.dmn=1;a.mx=Math.sin(1.7);a.mz=Math.cos(1.7);a.dodge();dmT=.7}}
  else if(a.sk<=0&&a.state==='free'){const Q=demoSeq(a.id);if(a.dmn<Q.length){const[m,t]=Q[a.dmn++];if(m==='H2'){a.state='charge';a.t=0;a.cg=0;a.cgL=0;a.hA=true;a.dmc=1}else a.begin(m,t);dmT=Math.max(dmT,1.6)}}
  if(a.dmc&&a.cgL&&a.state==='charge'){a.dmc=0;a.release()}}
// tapped twice and then held, and for the ferryman out to the chain and back
const demoSeq=id=>{const M=G.MOVES[id],l=M.L.map(m=>[m,'L']);return id==='du'?[l[0],l[1],[M.K[0],'K'],[M.alt.L[1],'L'],[M.alt.K[0],'K']]:[l[0],l[1],[M.K[1],'K'],['H2']]};
const wipe=()=>{clearStage();G.cineOff();while(G.actors.length)G.actors[0].remove();G.run=null;G.P=null;G.shots.length=G.shocks.length=G.echoes.length=0;G.dropLater();G.navClear();G.dropTide();G.dropSun();G.clearHaz();G.clearFx()};
G.setMode=m=>{G.mode=m;G.paused=false;G.menuCam=false;G.ui.hud(m==='game');mt=m==='title'?mt:0;slowT=0;U.uGlow.value=1;if(m==='title'||m==='select'){wipe();U.uFogY.value=-1.4;G.applyNight(G.NIGHTS[0]);if(m==='title'){if(G.sv.ends)G.setDawn(1,1);else U.uFogK.value=.0026}for(const w of G.winds)w.m.visible=false;G.audio.section('title');G.focus=m==='title'?V3(0,8,30):G.stg}};
G.startRun=(id,rush)=>{wipe();G.mode='game';G.menuCam=false;sh=0;hot=0;intro=0;mk=0;placeA=null;placeT=0;vw=[...(innerWidth>innerHeight?VIEWL:VIEW).go];G.run=new G.Run(id,rush);G.focus=G.P;G.ui.hud(true);G.snapCam();G.audio.section('hunt')};
// ---- simulation step
let nearT=0;
function sim(dt){G.time+=dt;G.tokens=0;for(const a of G.actors)if(a.mon&&!a.boss&&a.state==='atk')G.tokens++;const M=G.run;
  if(M&&G.mode==='game'){if(G.cine())G.cineTick(dt);else G.readInput(dt);nearT-=dt;if(nearT<0){nearT=.25;const p=G.P;for(const a of G.actors)if(a.mon)a.act=hyp(p.x-a.x,p.z-a.z)<50&&Math.abs(p.y-a.y)<14}}else demoTick(dt);
  G.navTick();for(const a of[...G.actors]){if(!G.actors.includes(a))continue;if(a.emerge>0){a.emerge-=dt*1.1;a.own.uDis.value=clamp(a.emerge)}if(a.mon&&!a.act&&a.state!=='dead'&&M){a.mesh.visible=false;a.vis=false;a.trail.m.visible=false;continue}if(a.gone&&a.mon){continue}if(a.ai){a.ai.tick(dt);if(a.mon)G.around(a,dt);if(!G.actors.includes(a))continue}a.tick(dt)}
  G.combatTick(dt);if(M&&G.mode==='game')M.tick(dt)}
let pr;
function buildDyn(){G.buildProps();
  pr=new T.Mesh(new T.PlaneGeometry(2,2).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{k:{value:1}},vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k;void main(){float d=length(v),fw=fwidth(d);float a=smoothstep(.03+fw,.015,abs(d-.8));gl_FragColor=vec4(vec3(2.1,1.45,.55)*.8,a*.75*k);}'}));pr.renderOrder=4;pr.visible=false;G.scene.add(pr)}
// a thin ring marks a kneeling enemy who can be finished
function dynTick(dt){const p=G.P;const v=p&&G.mode==='game'&&!p.dead?p.victim()||p.mkd||(p.lock&&p.lock.state==='broken'&&!p.lock.ex?p.lock:null):null;pr.visible=!!v;if(v){const s=(v.r+.75)*1.25;pr.position.set(v.x,v.ly+.08,v.z);pr.scale.set(s,1,s);pr.material.uniforms.k.value=.7+.3*Math.sin(G.time*9)}G.propTick(dt)}
G.stepSim=(dt)=>{const n=dt>.026?2:1;for(let i=0;i<n;i++)sim(dt/n)};
// ---- frame
const FR=new T.Frustum(),FM=new T.Matrix4(),FS=new T.Sphere();G.seen=(x,y,z,r)=>{FS.center.set(x,y,z);FS.radius=r;return FR.intersectsSphere(FS)};
let lt=0,dprI=1;/* five steps of sharpness: drawn at DPR, gathered up to OUT; the last list is for the plain way */const DPR=[1.75,1.55,1.35,1.15,1],OUT=[3,2.6,2.2,1.8,1.5],DPR0=[2,1.7,1.4,1.15,1];const dp=()=>window.devicePixelRatio||1,outD=()=>G.taa.on?Math.min(dp(),OUT[dprI],Math.sqrt(3.2e6/(innerWidth*innerHeight))):Math.min(dp(),DPR0[dprI]),maxD=()=>G.taa.on?Math.min(outD(),DPR[dprI]):outD();
G.resize=()=>{const w=innerWidth,h=innerHeight;G.setSize(w,h,maxD(),outD())};
const shMap=s=>{const m=G.sun.shadow;if(m.mapSize.x!==s){m.mapSize.set(s,s);if(m.map){m.map.dispose();m.map=null}}};
G.applyQ=()=>{const q=G.sv.q;G.taa.on=G.taa.ok&&G.sv.aa!==0;dprI=q===1?0:q===2?3:Math.min(dprI,2);shMap(dprI>2?1024:1536);G.resize()};
// one step down when frames keep coming late, one step up when they have been on time for a while. a stutter while something loads does not count,
// and neither does a phone that holds every page to thirty frames to save its battery
const AD=G.adaptS={w:[],skip:90,md:'',good:0,since:99,hold:0,from:0,n:0};
const step=k=>{dprI+=k;shMap(dprI>2?1024:1536);G.resize()};
G.adapt=ms=>{const A=AD;if(G.sv.q!==0)return;if(ms>=90||G.mode!==A.md){A.skip=G.mode!==A.md?90:20;A.md=G.mode;A.w.length=0;return}if(A.skip>0){A.skip--;return}A.w.push(ms);if(A.w.length<50)return;const w=A.w.sort((a,b)=>a-b);let m=0;for(let i=0;i<44;i++)m+=w[i]/44;const even=w[43]-w[5]<4;w.length=0;A.since++;A.hold--;A.m=m;
  if(m>20.5){A.good=0;if(A.hold>0&&A.cap)return;if(even&&Math.abs(m-33.3)<1.5){if(!A.n++)A.from=dprI;else if(dprI===4){step(Math.min(A.from,1)-dprI);A.cap=1;A.hold=400;A.n=0;return}}else A.n=0;if(dprI<4){if(A.since<16)A.hold=220;step(1);A.since=99}return}
  if(A.cap){A.cap=0;A.hold=0}A.n=0;if(m<17.7&&dprI>0){if(++A.good>8&&A.hold<=0){A.good=0;A.since=0;step(-1)}}else A.good=0};
const sx=V3(),sy=V3();
G.frame=function(dt){let k=1;if(slowT>0){slowT-=dt;k=slowK}G.dt=dt*k;if(!G.paused){G.stepSim(dt*k);dynTick(dt*k);U.uT.value+=dt*k}else if(G.menuCam&&G.P){U.uT.value+=dt;G.P.pose(dt);for(const b of G.bells)if(hyp(b.x-G.P.x,b.z-G.P.z)<5)b.bm.visible=b.bn.visible=false}
  if(G.menuCam&&G.P&&G.P.ghost)G.P.ghost.visible=false;
  if(G.mode==='game'&&G.P){camGame(dt);if(!G.paused)G.ui.tick(dt)}else camMenu(dt);
  const f=G.focus||look;if(!G.paused)G.fxTick(dt*k);
  // sun follows, snapped to shadow texels so edges do not crawl
  const s=G.sun,ext=G.mode==='title'?56:G.mode==='select'?14:24;const cam=s.shadow.camera;if(cam.right!==ext){cam.left=cam.bottom=-ext;cam.right=cam.top=ext;cam.updateProjectionMatrix()}const o=tmp.copy(look);if(G.mode==='game'){o.x-=Math.sin(cy)*8;o.z-=Math.cos(cy)*8}fwd.copy(G.sunDir);sx.set(fwd.z,0,-fwd.x).normalize();sy.crossVectors(fwd,sx);const tx=ext*2/s.shadow.mapSize.x;const a=Math.round(o.dot(sx)/tx)*tx,b=Math.round(o.dot(sy)/tx)*tx,c=o.dot(fwd);tgt.set(0,0,0).addScaledVector(sx,a).addScaledVector(sy,b).addScaledVector(fwd,c);s.target.position.copy(tgt);s.position.copy(tgt).addScaledVector(fwd,62);s.target.updateMatrixWorld();s.updateMatrixWorld();
  const fu=G.fin.uniforms,p=G.P;const ig=p&&G.mode==='game';if(ig&&p.hurtT>hv0+.05)hvK=.72;hv0=ig?p.hurtT:0;hvK*=Math.exp(-5.5*dt);/* a blow is a flash at the edge, gone before the next decision */fu.hurt.value=damp(fu.hurt.value,ig?Math.max(hvK,p.hp<p.hpM*.3&&!p.dead?.3:0):0,16,dt);fu.desat.value=damp(fu.desat.value,ig&&p.dead?.75:slowT>0&&ig?.35:.05,6,dt);fu.ab.value=damp(fu.ab.value,slowT>0&&ig?.03:0,8,dt);
  G.cam.updateProjectionMatrix();G.cam.updateMatrixWorld();FR.setFromProjectionMatrix(FM.multiplyMatrices(G.cam.projectionMatrix,G.cam.matrixWorldInverse));G.render();G.audio.tick()};
function loop(t){requestAnimationFrame(loop);const ms=Math.min(100,t-lt||16);lt=t;if(document.hidden||G.lost||G.manual)return;G.adapt(ms);G.frame(Math.min(.05,ms/1000))}
// ---- boot
async function boot(){const bar=$('load').querySelector('i'),pr=x=>{bar.style.transform=`scaleX(${x})`;return new Promise(r=>setTimeout(r,16))};
  const cv=$('c');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();G.lost=true;const l=$('load');l.classList.remove('done');l.querySelector('p').textContent='画面中断了，请重新打开页面'});
  try{G.initGfx(cv)}catch(e){$('load').querySelector('p').textContent='这个浏览器打不开 WebGL，换 Safari 或 Chrome 试试';throw e}
  G.audio.vm=G.sv.vm;G.audio.vs=G.sv.vs;await pr(.08);G.buildWorld();await pr(.45);const b=G.kit.bake();let q=0;while(q<1){const t=performance.now();while(q<1&&performance.now()-t<40)q=b.step();await pr(.45+q*.35)}
  for(const m of G.kit.meshes())G.scene.add(m);G.kit=null;await pr(.84);G.initFx();buildDyn();G.buildNav();await pr(.92);
  G.applyQ();addEventListener('resize',G.resize);addEventListener('orientationchange',()=>setTimeout(G.resize,250));addEventListener('pagehide',()=>{if(G.mode==='game'&&G.run)G.run.save()});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.mode==='game'&&G.run)G.run.save();if(G.mode==='game'&&!G.paused)G.ui.pause();G.audio.ac&&G.audio.ac.suspend()}else G.audio.ac&&G.audio.ac.resume()});
  try{await Promise.race([document.fonts.load('40px CY','沉音').then(()=>document.fonts.load('16px CYT','归钟')),new Promise(r=>setTimeout(r,1500))])}catch(e){}
  G.ui.title();G.frame(.016);await pr(1);$('load').classList.add('done');G.ready=true;requestAnimationFrame(loop);
  // the recorded sounds come after the picture
  const s=document.createElement('script');s.src='sfx.js';s.onload=()=>{if(G.audio.on)G.audio.bank()};document.body.appendChild(s)}
const hr=window.claude&&window.claude.hot;if(hr&&hr.snapshot)hr.snapshot(()=>({}));
boot();
}
