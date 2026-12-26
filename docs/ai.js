// Minds: the drowned city's dead, and the boss
'use strict';
{
const L=G.actors;
// darts only come from someone the player can see
const sv3=new THREE.Vector3(),onScr=a=>{sv3.set(a.x,a.y+1,a.z).project(G.cam);return sv3.z<1&&Math.abs(sv3.x)<.98&&Math.abs(sv3.y)<.98};
G.onScr=onScr;
const stop=a=>{a.mx=a.mz=0;a.faceT=null};
// ---------- finding a way round. a grid laid over the floor from where the asker stands, searched a little every frame, one asker at a time
const CS=.8,DR=[[1,0,1],[0,1,1],[-1,0,1],[0,-1,1],[1,1,1.42],[-1,1,1.42],[1,-1,1.42],[-1,-1,1.42]],MAXN=3200,jobs=[];let J=null;
// can someone this wide simply walk there. y of the end, or null
const straight=(x,y,z,tx,tz,r=.35)=>{const l=hyp(tx-x,tz-z),n=Math.ceil(l/.45);for(let i=1;i<=n;i++){const px=lerp(x,tx,i/n),pz=lerp(z,tz,i/n),g=G.ground(px,pz,y);if(g===null)return null;if(i<n&&G.blocked(px,pz,g,r*.9))return null;y=g}return y};
G.straight=straight;
const push=(h,n)=>{let i=h.length;h.push(n);while(i>0){const p=(i-1)>>1;if(h[p].f<=n.f)break;h[i]=h[p];i=p}h[i]=n};
const pop=h=>{const t=h[0],n=h.pop();if(h.length){let i=0;for(;;){let c=i*2+1;if(c>=h.length)break;if(c+1<h.length&&h[c+1].f<h[c].f)c++;if(h[c].f>=n.f)break;h[i]=h[c];i=c}h[i]=n}return t};
const key=(i,k,y)=>((i+512)*1024+(k+512))*64+Math.round(y/1.2)+12;
// ask for a road to t. done(points) or done(null) when there is none
G.seek=(a,t,done)=>{const j={a,x:a.x,y:a.y,z:a.z,tx:t.x,ty:t.y,tz:t.z,r:a.r,done,off:0};jobs.push(j);return j};
const open=j=>{j.h=[];j.m=new Map();const n={i:0,k:0,x:j.x,y:j.y,z:j.z,g:0,f:0,p:null,c:0};j.m.set(key(0,0,j.y),n);push(j.h,n);j.n=0};
const finish=(j,n)=>{let o=null;if(n){const P=[];for(let q=n;q;q=q.p)P.push(q);P.reverse();o=[];let c=P[0],i=0;
    // keep only the corners
    while(i<P.length-1){let b=i+1;for(let q=Math.min(P.length-1,i+14);q>i+1;q--){const y=straight(c.x,c.y,c.z,P[q].x,P[q].z,j.r);if(y!==null&&Math.abs(y-P[q].y)<.4){b=q;break}}c=P[b];i=b;o.push([c.x,c.y,c.z])}}
  j.h=j.m=null;j.done(o)};
G.navTick=()=>{let q=110;while(q>0){if(!J){J=jobs.shift();if(!J)return;if(J.off||J.a.dead||J.a.gone){J=null;continue}open(J)}
    if(J.off){J=null;continue}
    if(!J.h.length||J.n>MAXN||J.h[0].f>52){const j=J;J=null;finish(j,null);continue}
    const n=pop(J.h);if(n.c)continue;n.c=1;J.n++;q--;
    if(hyp(n.x-J.tx,n.z-J.tz)<1.25&&Math.abs(n.y-J.ty)<1.1){const j=J;J=null;finish(j,n);continue}
    for(const[di,dk,dc]of DR){const i=n.i+di,k=n.k+dk,x=J.x+i*CS,z=J.z+k*CS;let y=G.ground(n.x+di*CS/2,n.z+dk*CS/2,n.y);if(y===null)continue;y=G.ground(x,z,y);if(y===null||G.blocked(x,z,y,J.r))continue;const K=key(i,k,y),g=n.g+dc*CS;let m=J.m.get(K);if(m&&m.g<=g)continue;if(!m){m={i,k,x,y,z,c:0};J.m.set(K,m)}else if(m.c)continue;else m={...m},J.m.set(K,m);m.g=g;m.p=n;m.f=g+hyp(x-J.tx,z-J.tz)+Math.abs(y-J.ty)*.6;push(J.h,m)}}};
G.navClear=()=>{jobs.length=0;J=null};
// is there stone between his eyes and that spot
const hidden=(p,x,y,z)=>{const y0=p.y+1.35,l=hyp(x-p.x,z-p.z),n=Math.ceil(l/.4);for(let i=1;i<n;i++){const u=i/n;if(G.solid(lerp(p.x,x,u),lerp(y0,y+1,u),lerp(p.z,z,u)))return true}return false};
G.hidden=hidden;
G.MonBrain=class{
  constructor(a){this.a=a;this.reset()}
  reset(){this.cd=.5+Math.random()*.6;this.w=1+Math.random()*4;this.st=Math.random()<.5?1:-1;this.tg=null;this.react=0;this.stk=0;this.pv=-99;this.wT=0;this.rd=null;this.cut=0;this.cv=null;this.lost=0;if(this.job)this.job.off=1;this.job=null}
  // R: how far the shout carries
  notice(p,R){if(this.tg)return;this.tg=p;this.cv=null;this.cut=0;this.react=.22+Math.random()*.25;if(this.a.vis||hyp(this.a.x-p.x,this.a.z-p.z)<30)G.sfx&&G.sfx.aggro(this.a);this.shout(p,R||(this.a.def.quad?9:5.5))}
  shout(p,R){for(const o of L)if(o.mon&&!o.boss&&!o.lord&&o.ai&&o.ai.notice&&o!==this.a&&!o.dead&&!o.ai.tg&&hyp(o.x-this.a.x,o.z-this.a.z)<R&&Math.abs(o.y-this.a.y)<2.6)o.ai.notice(p)}
  // whoever is struck knows where it came from, however far, and so does everyone standing near. a knife in the back is quiet
  hitBy(o){const p=G.P;if(!p||p.dead||this.a.hid)return;this.pv=G.time;this.lost=0;if(o.exec){this.tg=this.tg||p;return}if(!this.tg){this.tg=null;this.notice(p,9);this.react=Math.min(this.react,.12+Math.random()*.12)}else this.shout(p,9);if(this.cv&&this.cv.at)this.cv=null}
  angry(){return G.time-this.pv<7}
  // does he still follow
  far(p){const a=this.a,h=a.home,q=this.angry(),d=hyp(p.x-h.x,p.z-h.z);return p.dead||d>(a.leash||21)*(q?1.9:1)||Math.abs(p.y-a.y)>(q?9:4)&&!this.rd}
  drop(){this.tg=null;this.lost=1.2;this.rd=null;this.cut=0;this.cv=null;this.wT=0;this.a.sprint=false;if(this.job){this.job.off=1;this.job=null}}
  // which way to go to get to him: straight if the floor allows it, else along the road that was found. null when there is none
  way(t,dt,ux,uz){const a=this.a;if((this.wT-=dt)<0){this.wT=.28+Math.random()*.14;const y=Math.abs(t.y-a.y)<6?straight(a.x,a.y,a.z,t.x,t.z,a.r):null;this.str=y!==null&&Math.abs(y-t.y)<1.2;
      if(this.str){this.rd=null;this.cut=0;if(this.job){this.job.off=1;this.job=null}}
      else if(!this.job&&(!this.rd&&!(this.again>G.time)||this.rd&&hyp(t.x-this.rx,t.z-this.rz)>2.2)){this.rx=t.x;this.rz=t.z;this.job=G.seek(a,t,o=>{this.job=null;this.rd=o;this.ri=0;this.cut=o?0:1;this.again=G.time+1.6})}}
    if(this.str)return[ux,uz];if(this.rd){let q=this.rd[this.ri];while(q&&hyp(q[0]-a.x,q[2]-a.z)<.55)q=this.rd[++this.ri];if(!q){this.rd=null;return[ux,uz]}const dx=q[0]-a.x,dz=q[2]-a.z,l=hyp(dx,dz)||1;return[dx/l,dz/l,1]}
    return this.cut||this.angry()&&this.job?null:[ux,uz]}
  // he can hurt me and I cannot get to him: behind something, or simply away, and lick the wounds there
  cover(p,dt){const a=this.a;let c=this.cv;if(!c){let b=null,bs=-1e9;for(let i=0;i<16;i++){const h=i/16*TAU,s=Math.sin(h),k=Math.cos(h);for(const d of[2.4,4.5,7,10]){const x=a.x+s*d,z=a.z+k*d,y=straight(a.x,a.y,a.z,x,z,a.r);if(y===null)break;const hd=hidden(p,x,y,z),pd=hyp(x-p.x,z-p.z);let v=(hd?14:0)+Math.min(pd,26)*.55-d*.5;for(const o of L)if(o!==a&&o.mon&&!o.dead&&o.ai&&o.ai.cv&&hyp(o.ai.cv.x-x,o.ai.cv.z-z)<1.1)v-=6;if(v>bs){bs=v;b={x,z,y,hd}}}}c=this.cv=b||{x:a.x,z:a.z,y:a.y};c.t=0;c.at=0}
    const dx=c.x-a.x,dz=c.z-a.z,l=hyp(dx,dz);c.t+=dt;if(l>.45&&!c.at&&c.t<4){a.mx=dx/l;a.mz=dz/l;a.faceT=null;a.sprint=!a.def.quad&&a.stam>10;return}
    if(!c.at){c.at=1;c.t=0}a.sprint=false;a.mx=a.mz=0;a.faceT=Math.atan2(p.x-a.x,p.z-a.z);this.mend(dt,.09);
    // out of sight and nothing happens: he lets it go. still in sight: further off
    if(c.t>(c.hd?6:2.4)){if(c.hd||!this.angry())this.drop();else this.cv=null}}
  mend(dt,k){const a=this.a;if(a.hp<a.hpM&&G.time-(a.lastT||0)>2.6)a.hp=Math.min(a.hpM,a.hp+a.hpM*k*dt)}
  idle(dt){const a=this.a,hm=a.home,dx=hm.x-a.x,dz=hm.z-a.z,l=hyp(dx,dz);a.sprint=false;this.mend(dt,.14);if(l>1){const w=this.way(hm,dt,dx/l,dz/l)||[dx/l,dz/l];a.mx=w[0]*.6;a.mz=w[1]*.6;a.faceT=null}else{a.mx=a.mz=0;a.faceT=a.homeYaw+Math.sin(G.time*.4+a.uid)*.35}}
  look(dt){const a=this.a,p=G.P;if(this.lost>0)this.lost-=dt;if(!this.tg&&p&&!p.dead){const d=hyp(p.x-a.x,p.z-a.z),dy=Math.abs(p.y-a.y);const beh=Math.abs(angDiff(a.yaw,Math.atan2(p.x-a.x,p.z-a.z)))>1.75,soft=hyp(p.mx,p.mz)<.62;const R=(a.see||(a.id==='piper'?13:10))*(beh?(p.sprint?.75:soft?.1:.2):soft?.8:1)*(1-(p.b.hush||0));if(d<R&&dy<2.6&&!(this.lost>0))this.notice(p)}}
  tick(dt){const a=this.a,p=G.P;if(this.blind>0){this.blind-=dt;if(a.state==='free'){a.mx=a.mz=0;a.faceT=a.yaw;return}}if(a.dead||a.state!=='free'){return}this.cd-=dt;this.w-=dt;
    if(this.tg&&this.far(p))this.drop();this.look(dt);
    const t=this.tg;if(!t){this.idle(dt);return}
    const dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz),r=t.r+a.r,ux=dx/(d||1),uz=dz/(d||1);a.faceT=Math.atan2(dx,dz);if(this.react>0){this.react-=dt;a.mx=a.mz=0;return}
    const ms=a.M.L,can=G.tokens<2,W=this.way(t,dt,ux,uz),bow=a.id==='piper';
    if(!W&&!(bow&&d<14)){a.lowT=(a.lowT||0)+dt;if(this.angry()||this.cv){this.cover(t,dt);return}
      // nobody has thrown anything yet: he waits at the edge, then goes back to what he was doing
      if(a.lowT>5){a.lowT=0;this.drop();return}a.mx=uz*this.st*.4;a.mz=-ux*this.st*.4;if(Math.random()<dt*.5)this.st*=-1;return}
    a.lowT=0;this.cv=null;const gx=W?W[0]:ux,gz=W?W[1]:uz,round=W&&W[2];
    if(bow){a.sprint=false;const seen=onScr(a);if(this.cd<0&&can){if(d<2.4+r){a.begin(ms[1],'L');this.cd=1.7}else if(d<14&&seen&&d>3){a.begin(ms[0],'L');this.cd=2+Math.random()*1.4}if(a.state==='atk'){G.tokens++;return}}if(d<4.5){a.mx=-ux;a.mz=-uz}else if(d>11||!seen){a.mx=gx;a.mz=gz}else{a.mx=uz*this.st*.5;a.mz=-ux*this.st*.5;if(Math.random()<dt*.4)this.st*=-1}return}
    const beh=a.id==='husk'&&d<3&&Math.random()<.3;const m=this.pickM?this.pickM(d,r):beh?ms[2]:ms[Math.random()<.42?1:0]||ms[0],R=(m.far||m.re+(m.lun||0)*.8)*(m.far?1:a.s)+r*.6;
    if(d<R&&this.cd<0&&can&&!round&&Math.abs(t.y-a.y)<2){a.sprint=false;a.begin(m,'L');G.tokens++;this.cd=(a.def.quad?1.5:a.id==='drum'?1.1:.75)+Math.random()*1;return}
    // shot at from afar: he comes running, and not in a straight line
    const run=this.angry()&&(d>5.5||round);a.sprint=run&&!a.def.quad&&a.stam>10;
    const keep=can&&this.cd<.5?(a.def.quad?3:1.2+r):a.def.quad?5:3.3;if(round||d>keep+.4){const w=run&&!round&&d>6?Math.sin(G.time*2.6+a.uid*1.7)*.55:0;a.mx=gx+gz*w;a.mz=gz-gx*w;if(run||round)a.faceT=null}else{const q=d<keep-.6?-.6:0;a.mx=uz*this.st*.42+ux*q;a.mz=-ux*this.st*.42+uz*q;if(Math.random()<dt*.5)this.st*=-1}
    if(!round&&a.mvd<.2&&d>3){this.stk+=dt;if(this.stk>.25){a.mx+=uz*this.st;a.mz-=ux*this.st;if(this.stk>1.4){this.st*=-1;this.stk=0}}}else this.stk=0}
};
// something struck the wall close by: whoever hears it turns round
G.noise=(x,y,z,r)=>{const p=G.P;for(const o of L)if(o.mon&&!o.boss&&!o.lord&&!o.dead&&!o.hid&&o.ai&&o.ai.notice&&!o.ai.tg&&!(o.ai.lost>0)&&hyp(o.x-x,o.z-z)<r&&Math.abs(o.y+1-y)<3){o.ai.pv=G.time-3;o.ai.notice(p);o.ai.react=.5}};
// 吞风者·穆. he reads distance, punishes a healer, and turns on whoever stands behind him
G.BossBrain=class{
  constructor(a){this.a=a;this.cd=1.6;this.last=-1;this.n=0}
  tick(dt){const a=this.a,t=G.P;if(a.dead||a.state!=='free')return;if(!G.run.fight||G.run.boss!==a){stop(a);a.faceT=a.homeYaw;return}this.cd-=dt;
    if(!this.rg&&a.hp<a.hpM*.52){this.rg=1;a.b.atk=1.1;a.po=0;this.cd=.2;a.begin(a.M.L[3],'L');this.last=3;G.run.enrage(a);return}
    if(!t||t.dead){stop(a);return}
    const dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz),e=d-a.r-t.r,ang=Math.atan2(dx,dz),off=Math.abs(angDiff(a.yaw,ang));a.faceT=ang;const ms=a.M.L;
    if(t.state==='charge'&&e<4.5)this.cd-=dt*.7;if(e>6)this.cd-=dt*.45;const heal=t.state==='heal'&&this.cd<.8&&e>2;
    if(this.cd<0||heal){const w=[0,0,0,0,0,0,0,0];if(off>1.5&&e<4.2)w[5]=5;else if(heal){w[4]=e>5?2:0;w[6]=2}
      else{if(e<3.8){w[0]=2.2;w[2]=1.3;w[5]=.5;w[3]=this.rg?.3:.12}else if(e<8){w[0]=.8;w[6]=1.2;w[4]=.9;w[3]=.5;w[7]=this.rg?1.2:0}else{w[4]=1.5;w[6]=1.6;w[3]=.5;w[7]=this.rg?1.6:0}}
      if(this.last>=0)w[this.last]*=.3;if(this.last===3||this.last===4)w[3]*=.1;if(this.n<2){w[3]=0;w[4]*=.4}
      let s=w.reduce((q,o)=>q+o,0)*Math.random();for(let i=0;i<8;i++){s-=w[i];if(w[i]&&s<=0){a.begin(ms[i],'L');this.last=i;this.n++;this.cd=(this.rg?.55:.95)+Math.random()*.75;return}}}
    if(e>2.2){a.mx=dx/d;a.mz=dz/d}else a.mx=a.mz=0}
};
}
