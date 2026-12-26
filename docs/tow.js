// 悬关's two road people each have one thing nobody across the river does: the hauler throws his rope and draws you in, the carrier turns his back and comes at you with the lid
'use strict';
{
const T=THREE,MO=G.MOVES,mv=(k,wu,ac,rc,d,p,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st:0,re},o),P=o=>Object.assign({},G.POSE0,o),V=new T.Vector3(),ease=EASE;
// ---------- the rope: a tube through points that are laid anew every frame. a run of slack and a noose at the end of it
const N=20,LN=12,K=N+LN,S=6,RAD=.041;
class Tow{
  constructor(a){this.a=a;this.st='';this.t=0;const n=K*S,g=this.g=new T.BufferGeometry(),dyn=(q,c)=>{const b=new T.BufferAttribute(new Float32Array(n*c),c);b.setUsage(T.DynamicDrawUsage);g.setAttribute(q,b);return b};this.pa=dyn('position',3);this.na=dyn('aN',4);
    const tt=new Float32Array(n*3),col=new Uint8Array(n*4),l=new Uint8Array(n*4),c=hex(0xd8c194);for(let i=0;i<K;i++)for(let j=0;j<S;j++){const k=i*S+j,q=(i+j)&1?1.12:.62;tt.set([j/S*.4,i/K*.5,0],k*3);for(let e=0;e<3;e++)col[k*4+e]=Math.min(255,c[e]*255*q);col[k*4+3]=11*16+4}
    g.setAttribute('aT',new T.BufferAttribute(tt,3));g.setAttribute('aC',new T.BufferAttribute(col,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));const ix=[];for(let i=0;i<K-1;i++)for(let j=0;j<S;j++){const p=i*S+j,q=i*S+(j+1)%S;ix.push(p,q,p+S,q,q+S,p+S)}g.setIndex(ix);
    this.m=new T.Mesh(g,G.capeMat||(G.capeMat=G.wornMat()));this.m.castShadow=true;this.m.frustumCulled=false;this.m.visible=false;G.scene.add(this.m);this.pt=new Float32Array(K*3);this.c=new T.Vector3()}
  go(s){this.st=s;this.t=0}
  hide(){this.st='';this.m.visible=false}
  drop(){G.scene.remove(this.m);this.g.dispose()}
  // from the hand to a noose of radius r round c. w: how far the slack lags behind when it is swung
  lay(h,c,r,sag,w,fl){const p=this.pt,dx=c.x-h.x,dz=c.z-h.z,d=hyp(dx,dz)||.01,ux=dx/d,uz=dz/d,ex=c.x-ux*r,ez=c.z-uz*r;
    for(let i=0;i<N;i++){const u=i/(N-1);let x,z;if(w){const an=w*(1-u),cs=Math.cos(an),sn=Math.sin(an),qx=(ex-h.x)*u,qz=(ez-h.z)*u;x=h.x+qx*cs-qz*sn;z=h.z+qx*sn+qz*cs}else{x=lerp(h.x,ex,u);z=lerp(h.z,ez,u);const q=Math.sin(u*9+G.time*14)*.05*sag*u*(1-u)*4;x+=uz*q;z-=ux*q}p[i*3]=x;p[i*3+1]=Math.max(fl,lerp(h.y,c.y,u)-sag*4*u*(1-u));p[i*3+2]=z}
    for(let i=0;i<LN;i++){const an=PI+(i+1)/LN*TAU,cs=Math.cos(an)*r,sn=Math.sin(an)*r,k=(N+i)*3;p[k]=c.x+ux*cs-uz*sn;p[k+1]=Math.max(fl,c.y+Math.sin(an*2+1)*.02);p[k+2]=c.z+uz*cs+ux*sn}
    const A=this.pa.array,B=this.na.array;let nx=0,ny=1,nz=0;for(let i=0;i<K;i++){const a=Math.max(0,i-1)*3,b=Math.min(K-1,i+1)*3;let tx=p[b]-p[a],ty=p[b+1]-p[a+1],tz=p[b+2]-p[a+2];const l=hyp(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;const q=nx*tx+ny*ty+nz*tz;nx-=tx*q;ny-=ty*q;nz-=tz*q;const m=hyp(nx,ny,nz)||1;nx/=m;ny/=m;nz/=m;const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;
      for(let j=0;j<S;j++){const an=j/S*TAU+i*.35,cs=Math.cos(an),sn=Math.sin(an),X=nx*cs+bx*sn,Y=ny*cs+by*sn,Z=nz*cs+bz*sn,k=i*S+j;A[k*3]=p[i*3]+X*RAD;A[k*3+1]=p[i*3+1]+Y*RAD;A[k*3+2]=p[i*3+2]+Z*RAD;B[k*4]=X;B[k*4+1]=Y;B[k*4+2]=Z;B[k*4+3]=.9}}
    this.pa.needsUpdate=this.na.needsUpdate=true;this.m.visible=true}
  tick(dt){const a=this.a;if(!this.st)return;this.t+=dt;if(a.gone||!a.vis){this.hide();return}
    const h=V;a.rig.world(5,0,-.06,.02,h);const fl=a.y+.035,c=this.c;
    if(this.st==='swing'){if(a.state!=='atk'||!a.mv.rope){this.go('back');return}
      const u=clamp(a.t/a.wt),r=lerp(.16,.72,ease.io(clamp(u*1.5)))*a.s,an=this.an=(this.an||0)-dt*lerp(5,12.5,u);c.set(h.x+Math.cos(an)*r,lerp(h.y-.2,h.y+.34,clamp(u*2.4)),h.z+Math.sin(an)*r);this.lay(h,c,lerp(.10,.24,u),.05,-.9,fl)}
    else if(this.st==='fly'){const s=this.s;c.set(s.x,s.y+.05,s.z);const d=hyp(c.x-h.x,c.z-h.z);this.lay(h,c,lerp(.24,.42,clamp(this.t*3)),.10+.05*d,0,fl)}
    else if(this.st==='hold'){const o=this.o;c.set(o.x,o.ly+1.06,o.z);this.lay(h,c,.30,.02,0,fl);if(this.t>.34||o.dead)this.go('back')}
    else{const u=clamp(this.t/1.0);if(this.t<=dt){this.x0=c.x;this.y0=c.y;this.z0=c.z}const e=ease.io(clamp((u-.12)/.88)),sn=Math.sin(a.yaw),cs=Math.cos(a.yaw);c.set(lerp(this.x0,a.x+cs*.30+sn*.12,e),Math.max(fl,this.y0-7*this.t*this.t*1.3),lerp(this.z0,a.z-sn*.30+cs*.12,e));this.lay(h,c,lerp(.36,.14,u),lerp(.5,.9,u),0,fl);if(u>=1||a.dead&&this.t>.5)this.hide()}}
}
const all=new Set(),tick0=G.combatTick;G.combatTick=dt=>{tick0(dt);for(const r of all){if(r.a.gone&&!r.a.rig||!G.actors.includes(r.a)){r.drop();all.delete(r);continue}r.tick(dt)}};
// what burns before the blow: the hand with the rope, the board on the back
const lit=m=>{const t='vTl=uTelM>7.?';if(m.vertexShader.includes(t)&&!m.vertexShader.includes('>12.5')){m.vertexShader=m.vertexShader.replace(t,'vTl=uTelM>12.5?(i0==1?.17:0.):uTelM>11.5?(i0==5?.8:i0==4?.4:0.):uTelM>7.?');m.needsUpdate=true}};
G.hook('warm',w=>w.skin('qian',lit),'*');
// ---------- 纤夫
MO.qian={...MO.husk,L:[...MO.husk.L,mv('c',1.0,.5,.85,0,0,0,{far:8.6,rope:1,nm:'甩纤',tp:'绳圈在头顶越转越快就是要甩出来。往旁边躲，它拐不了弯'}),mv('o',.62,.15,1.25,26,36,2.3,{lun:.5,nm:'拖回来',tp:'被拖到他面前就是这一下。落地马上往旁边滚'})]};
G.MINDS.qian=class extends G.MonBrain{
  constructor(a){super(a);lit(a.mesh.material);a.posK=S=>this.pose(S)}
  reset(){super.reset();this.rT=.5+Math.random()*1.8;this.got=0;if(this.R)this.R.hide()}
  rope(){if(!this.R){this.R=new Tow(this.a);all.add(this.R)}return this.R}
  pose(S){const a=this.a,m=a.mv;if(S!=='atk'||!m||!m.rope)return null;const an=this.R&&this.R.an||0,u=a.t/a.wt;if(a.t<a.wt)return[P({...a.def.idle,lh:[.17+.07*Math.cos(an),lerp(.05,.36,clamp(u*3)),.10+.07*Math.sin(an)],c:[-.06,.22,.05],hd:[.02,-.18,0],h:[0,-.05,0],fw:-.3}),12];
    if(this.pull>0)return[P({...a.def.idle,lh:[.10,-.36,-.02],c:[-.34,.62,0],hd:[.20,-.5,0],h:[0,-.14,-.10],fw:-.6}),22];return[P({...a.def.idle,lh:[-.02,.02,.60],c:[.30,-.42,0],hd:[-.12,.34,0],h:[0,-.10,.06],fw:.5}),26]}
  pickM(d,r){const L=this.a.M.L;if(this.rT<0&&d>2.6+r&&d<8.4&&!G.hidden(this.a,this.tg.x,this.tg.y,this.tg.z))return L[3];return d<3&&Math.random()<.3?L[2]:Math.random()<.42?L[1]:L[0]}
  tick(dt){const a=this.a;a.own.uTelM.value=a.state==='atk'&&a.mv.rope?12:0;this.rT-=dt;if(this.pull>0)this.pull-=dt;
    if(a.state==='atk'&&a.mv.rope){const R=this.rope();if(this.n!==a.atkN){this.n=a.atkN;this.th=0;this.rT=5+Math.random()*4;R.go('swing')}
      if(!this.th&&a.t>=a.wt){this.th=1;const h=V;a.rig.world(5,0,-.06,.02,h);const t=a.tg,d=t?hyp(t.x-h.x,t.z-h.z):6,sp=15.5,s={x:h.x,y:a.y+1.5*a.s,z:h.z,vx:Math.sin(a.aim)*sp,vy:t?clamp((t.y+1.05-a.y-1.5*a.s)/Math.max(d,1)*sp,-8,8):0,vz:Math.cos(a.aim)*sp,t:8.4/sp,d:8,r:.42,p:20,by:a,kind:'rope',hit:new Set(),a:a.aim,mute:1};
        s.on=(o,r)=>{if(r===3){this.pull=0;R.go('back');G.burst(s.x,s.y,s.z,12,4,[1.1,.85,.5],{life:.4,size:.1,kind:3});a.opened?a.opened(o,.7):a.recoil(60);return}if(r!==1){R.go('back');return}
          R.o=o;R.go('hold');this.pull=.5;this.got=1;a.t=Math.max(a.t,a.wt+a.mv.ac/a.sp);a.mv={...a.mv,rc:.30};G.sfx&&G.sfx.block&&G.sfx.block(a);if(o.isP){G.shake(.3);G.vib(40)}
          const an=Math.atan2(o.x-a.x,o.z-a.z),D=hyp(o.x-a.x,o.z-a.z);for(let q=1.45;q<D-.6;q+=.4){const x=a.x+Math.sin(an)*q,z=a.z+Math.cos(an)*q,g=G.ground(x,z,a.y,1.2,1.2);if(g!==null&&!G.blocked(x,z,g)&&!o.dead){o.jump({x,y:g,z,T:.24+D*.012,hy:.10,drag:1});break}}};
        s.end=()=>{if(R.st==='fly')R.go('back')};G.shots.push(s);R.s=s;R.go('fly');G.sfx&&G.sfx.whoosh?G.sfx.whoosh(a):G.sfx&&G.sfx.shot&&G.sfx.shot(a,'wave')}}
    if(this.got&&a.state==='free'){this.got=0;const t=this.tg||G.P;if(t&&!t.dead&&hyp(t.x-a.x,t.z-a.z)<3.4){a.begin(a.M.L[4],'L');G.tokens++;this.cd=1.2;return}}
    super.tick(dt)}
};
// ---------- 背棺人
MO.bei={...MO.bearer,L:[...MO.bearer.L,mv('t',1.02,.26,1.45,30,64,1.5,{lun:3.5,armor:1,bash:1,back:1,far:3.5,arc:.85,nm:'背撞',tp:'他一转身，棺材板就对着你，砍不动。往旁边躲，再绕到他正面去打'})]};
const base=G.MINDS.bearer;
G.MINDS.bei=class extends base{
  constructor(a){super(a);lit(a.mesh.material);a.posK=S=>this.pose(S)}
  reset(){super.reset();this.bT=2+Math.random()*2;this.hN=0;this.hT=0}
  hitBy(o){super.hitBy(o);if(!o.exec&&!o.shock){this.hN=G.time-this.hT<2.6?this.hN+1:1;this.hT=G.time;if(this.hN>1){this.bT=Math.min(this.bT,0);this.cd=Math.min(this.cd,.1)}}}
  pickM(d,r){if(this.bT<0&&d<3.6+r&&(this.hN>1||Math.random()<.45))return this.a.M.L[3];return super.pickM(d,r)}
  pose(S){const a=this.a,m=a.mv;if(S!=='atk'||!m||!m.back)return null;const t=a.t-a.wt,I=a.def.idle;if(t<-.16)return[P({...I,w:[-.17,-.20,.24],lh:[.17,-.20,.24],c:[.92,0,0],hd:[-.30,0,0],h:[0,-.17,.02],fw:.2}),8];if(t<.34)return[P({...I,w:[-.17,-.16,.22],lh:[.17,-.16,.22],c:[.16,0,0],hd:[.25,0,0],h:[0,-.10,-.10],fw:-.5}),20];return[P({...I,w:[-.20,-.34,.26],lh:[.20,-.34,.26],c:[.86,0,.06],hd:[.10,0,0],h:[0,-.24,0],fw:.3}),6]}
  tick(dt){const a=this.a;a.own.uTelM.value=a.state==='atk'&&a.mv.back?13:0;this.bT-=dt;if(a.state==='atk'&&a.mv.back&&this.n!==a.atkN){this.n=a.atkN;this.bT=5+Math.random()*4;this.hN=0;G.sfx&&G.sfx.creak&&G.sfx.creak(a)}super.tick(dt)}
};
}
