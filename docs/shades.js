// 五影. five came before you. what is left of them is the drawing, and the last one is you
'use strict';
{
const F=G.FIGHTERS,MO=G.MONSTERS,MV=G.MOVES,R=()=>Math.random(),V=V3();
const mv=(k,wu,ac,rc,d,p,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st:0,re},o);
// ---------- bodies. the same bones as the living, one size up so that a hand can be read; the last keeps his own size
const LIMEC=0xb9aa8c,LIMED=0x7d7260,BLKC=0x16171d,capes=(c,a,b)=>typeof c==='function'?p=>capes(c(p),a,b):c&&(Array.isArray(c)?c:[c]).map(o=>({...o,c:a,c2:b}));
const ST={xun:{hp:600,po:250,sp:4.6,turn:9},shi:{hp:760,po:310,sp:2.5,turn:2.5,shield:1},du:{hp:640,po:260,sp:3.4,turn:6},zhu:{hp:470,po:130,sp:3.8,turn:9,soft:1},jiang:{hp:620,po:240,sp:4,turn:7}};
const WN={xun:'长短刃',shi:'钟舌锤',du:'缆锚',zhu:'囚灯杖',jiang:'大镰'};
for(const k in ST){const f=F[k];MO['sh_'+k]={...f,base:k,n:'五影',boss:1,shade:1,notes:60,scale:f.scale*1.2,r:.5,cape:capes(f.cape,LIMEC,LIMED),hd:0,...ST[k]};
  MO['me_'+k]={...f,base:k,n:'五影',boss:1,notes:360,scale:f.scale*1.04,r:.45,cape:capes(f.cape,BLKC,0x0a0b10),hp:1180,po:330,sp:4.8,turn:10,hk:.16,shield:k==='shi'?1:0};
  G.GLOW['sh_'+k]=G.GLOW['me_'+k]=G.GLOW[k]}
G.IDLE.anchor2=G.IDLE.anchor2;
// ---------- what each of them still remembers
MV.sh_xun={L:[
 mv('r',.56,.12,.34,17,22,2.7,{lun:2.4}),mv('l',.3,.12,.34,15,22,2.7,{lun:1.3}),mv('g',.34,.12,.4,17,24,2.6,{lun:1.2}),
 mv('t',.52,.13,.85,26,36,3.1,{lun:2.8}),mv('t',.78,.3,.95,28,40,2.7,{lun:7,thru:1,far:10}),mv('s',.46,.42,.85,16,24,2.9,{lun:1.4,tk:2,rev:1}),
 mv('z',.5,.17,.5,18,26,2.7,{lun:1.6}),mv('t',.46,.14,.95,28,38,3,{lun:2.2})]};
MV.sh_shi={L:[
 mv('r',.84,.18,.62,27,50,2.8,{lun:1.6}),mv('l',.6,.18,.95,27,50,2.8,{lun:1.4}),mv('o',1.02,.14,1.3,38,80,2.8,{lun:1.4,shock:{r:3.2,d:10,p:26}}),
 mv('t',.62,.16,.7,18,62,2.3,{lun:3,bash:1}),mv('o',1.12,.14,1.45,36,74,3,{lun:1,far:12,big:1,shock:{r:2.6,d:0},quake:{n:5,st:1.7,r:1.7,d:22,p:44,dt:.13}}),
 mv('s',.62,.4,1.0,24,50,2.7,{lun:.5}),mv('o',1.0,.16,1.4,40,86,2.8,{jump:9,far:11,hy:1.6,big:1,shock:{r:3.8,d:14,p:36}})]};
{const L=[
 mv('r',.95,.27,.5,25,46,4.4,{arc:1.5,in:1.35}),mv('l',.62,.27,.7,25,46,4.4,{arc:1.5,in:1.35}),mv('o',1.05,.2,1.1,36,66,4.8,{vl:.1,arc:.36,in:1.2,shock:{r:2.2,d:8,p:18}}),
 mv('s',1.05,.55,1.05,26,48,4.3,{vl:.01,in:1.35,rev:1}),mv('t',.58,.15,.8,14,48,2,{lun:1,bash:1}),mv('b',.62,.12,.8,0,0,0,{far:13,proj:{n:3,spread:.13,sp:21,d:8,r:.45,ttl:.75,p:14,kind:'dart'}})];MV.sh_du={L};MV.sh_du.alt=MV.sh_du}
MV.sh_zhu={L:[
 mv('c',.5,.1,.3,4,6,0,{far:16,proj:{n:1,sp:12.5,d:15,r:.5,ttl:1.5,p:20,kind:'soul',h:1.9}}),mv('c',.42,.1,.3,4,6,0,{far:16,proj:{n:1,sp:12.5,d:15,r:.5,ttl:1.5,p:20,kind:'soul',h:1.9}}),
 mv('v',.72,.12,.9,4,6,0,{far:16,proj:{n:5,spread:.62,sp:11.5,d:14,r:.5,ttl:1.5,p:20,kind:'soul',h:1.1}}),
 mv('v',1.65,.14,1.35,6,20,0,{far:20,big:1,proj:{n:1,sp:27,d:46,r:.8,ttl:.9,p:70,kind:'lance'}}),
 mv('p',.8,.14,.95,0,0,0,{far:15,erupt:{n:4,dt:.3,st:1.9,r:1.5,d:22,p:40}}),mv('p',.56,.14,1.0,12,34,2.2,{shock:{r:3.3,d:18,p:46,sp:13}}),mv('z',.52,.16,.8,20,36,2.8,{lun:1.6})]};
MV.sh_jiang={L:[
 mv('l',.68,.17,.4,24,34,3.8,{lun:1.5}),mv('r',.44,.17,.5,24,34,3.8,{lun:1.3}),mv('s',.7,.35,.95,27,42,3.8,{lun:1.4}),
 mv('u',.8,.14,.8,18,26,3.3,{lun:.6,far:13,proj:{n:1,sp:14,d:22,r:1.05,ttl:.95,p:34,kind:'wave'}}),mv('o',.84,.15,1.05,35,64,3.7,{jump:6,far:8,hy:1,shock:{r:2.2,d:0}}),
 mv('t',.74,.12,.75,6,10,0,{far:12,proj:{n:1,sp:24,d:6,r:.75,ttl:.42,p:0,kind:'hook'}}),mv('l',.4,.17,.75,25,36,3.7,{lun:-2.6})]};
// your own hands, a little slower than you are: the chain, a draw out of a step, a run, a held blow
const own=k=>{const M=MV[k],near=k==='zhu'?M.N:null,sl=(m,w,o={})=>{const{cf,morph,...q}=m;return{...q,wu:w,rc:Math.max(.42,m.rc*1.25),d:(m.d||0)*1.1,p:Math.max(24,m.p),lun:(m.lun||0)+.7,armor:0,...o}},L=[];const ch=near||M.L;ch.forEach((m,i)=>L.push(sl(m,i?Math.max(.3,m.wu*1.75):Math.max(.46,m.wu*2.2),i===ch.length-1?{rc:Math.max(.8,m.rc*1.6)}:{})));const n=L.length;L.push(sl(M.D,Math.max(.36,M.D.wu*2.4),{rc:.75}),sl(M.R,.56,{far:9,lun:5.6,rc:.85}),sl(M.H,.98,{rc:1.0,far:M.H.proj?14:6,big:1,...(M.H.proj?{proj:{...M.H.proj,sp:Math.min(17,M.H.proj.sp),d:Math.min(32,M.H.proj.d),p:40}}:{})}));if(near)M.L.forEach(m=>L.push(sl(m,Math.max(.46,m.wu*1.6),{proj:{...m.proj,sp:12.5,h:1.9,d:13,p:20}})));const o={L,n};if(M.alt)o.alt=o;return o};
const NM={r:'横斩',l:'反斩',g:'上撩',t:'直刺',o:'下劈',s:'转身斩',z:'贴地斩',p:'杖底',c:'追魂火',v:'散火',u:'血月',x:'叉斩'};
for(const k in ST){MV['me_'+k]=own(k);MV['me_'+k].L.forEach((m,i)=>{const n=MV['me_'+k].n;m.nm=i===n+1?'冲刺':i===n+2?'蓄力重击':i===n?'闪身反击':NM[m.k]||'一击';m.tp=i===n+2?'他憋着一口气的时候最好打。往旁边躲，再还手':'这是你自己的招。你知道它什么时候收'})}
const say=(id,L)=>L.forEach(([n,t],i)=>{const m=MV[id].L[i];if(m){m.nm=n;m.tp=t}});
say('sh_xun',[['快斩','他一串有三四下，最后那一刺最慢，弹开它'],['反斩','一串里的第二下'],['上撩','后面还有一刺'],['收尾刺','刺之前停半拍，别急着躲'],['穿身','他矮下身就是要穿过来，往旁边躲'],['旋斩','转一圈，砍两下。走着退太慢，往后滚'],['割踝','贴地的一刀，后面还跟着两下'],['背后一刺','他化成烟，下一刻就在你背后。烟散的时候往前滚']]);
say('sh_shi',[['横锤','正面有盾，等他抡完，绕到背后打'],['回锤','第二锤打完有空当'],['砸地','会震开一圈，退开再上'],['盾撞','盾往前一送就是要撞，往旁边躲'],['裂地','震波只走一条线，往旁边让一步'],['转身锤','别一直贴在他背后'],['跃砸','落点有圈，往前滚过去']]);
say('sh_du',[['链扫','链子只有远处打得到人。往里滚，贴近他'],['回链','扫过去还会扫回来，贴近他就没事'],['抛锚','举过头顶就往旁边让'],['满圈','转一整圈，贴近他，或者退到五步外'],['杆撞','贴得太久他会用杆子撞你'],['盐铳','别在他面前喝息']]);
say('sh_zhu',[['追魂火','会拐弯，等它近了再躲'],['追魂火','连着好几颗，一边躲一边靠近'],['散火','五颗一起来，从中间穿过去'],['大魂枪','念得很久。跑过去打断他，或者最后一刻往旁边躲'],['地火','脚下亮圈就走开，别停'],['杖底','贴得太近，他会把你震开'],['扫杖','退一步']]);
say('sh_jiang',[['长镰','够得很远，往里滚'],['回镰','后面常常还有一圈'],['满月','转一整圈，贴近或者退远'],['血月','刃风只走直线，往旁边让'],['跃斩','落点有圈，往前滚'],['牵丝','线一亮就往旁边躲，被缠住就会被拽过去'],['退身斩','她一边退一边砍，追的时候小心']]);
// ---------- the way each of them fights
const see=a=>{const t=G.P,dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ang=Math.atan2(dx,dz);return{t,dx,dz,d,e:d-a.r-t.r,ang,off:Math.abs(angDiff(a.yaw,ang)),ux:dx/d,uz:dz/d}},still=a=>{a.mx=a.mz=0};
const C=[17.5,-6.5,70.5],wild=L=>{let s=L.reduce((q,o)=>q+o[0],0)*R();for(const o of L){s-=o[0];if(s<=0)return o[1]}return L[0][1]};
const smoke=(a,n=16)=>{for(let i=0;i<n;i++)G.spark(a.x+(R()-.5)*.7,a.y+.2+R()*1.9,a.z+(R()-.5)*.7,(R()-.5)*1.4,.5+R(),(R()-.5)*1.4,.7,.3+R()*.2,[.42,.38,.3],1,{a:.75,dr:1})};
// away from where he stood, to a place on the floor
const slip=(a,x,z,t)=>{const y=G.ground(x,z,a.y,1.2,1.2);if(y===null||G.blocked(x,z,y,a.r))return false;a.bk={x0:a.x,y0:a.y,z0:a.z,x,y,z,t};a.state='blink';a.t=0;a.inv=.24;smoke(a);G.sfx&&G.sfx.dodge(a);return true};
const rim=(x,z,r=8.4)=>{const dx=x-C[0],dz=z-C[2],d=hyp(dx,dz);return d>r?[C[0]+dx/d*r,C[2]+dz/d*r]:[x,z]};
class Shade{
  constructor(a,lord){this.a=a;this.L=lord;this.k=a.def.base;this.q=[];a.still=1;a.thin=1;a.hide=1;a.own.uInk.value=1;a.own.uTelC.value.set(2.3,.42,.13);if(a.tie)a.morph(1);this.reset()}
  reset(){this.cd=.7;this.q.length=0;this.st=R()<.5?1:-1;this.n=0;this.last=null;this.af=0;this.bT=3;this.out=0;this.fl=null}
  run(s){this.q.length=0;this.q.push(...s);const i=this.q.shift();this.a.begin(this.a.M.L[i],'L');this.last=s;this.n++;this.cd=this.cdN()*(this.a.hp<this.a.hpM*.5?.6:1)}
  cdN(){return{xun:.35,shi:.5,du:.55,zhu:.45,jiang:.45}[this.k]+R()*.5}
  next(){const i=this.q.shift();if(i!=null)this.a.begin(this.a.M.L[i],'L')}
  // he comes off the wall and is there
  come(){const a=this.a;a.hide=0;a.still=0;this.out=1;this.t=0;a.thin0=a.thin}
  tick(dt){const a=this.a;if(a.dead)return;
    if(a.still){still(a);a.brace=0;a.faceT=a.homeYaw;if(!a.hide&&hyp(a.x-a.home.x,a.z-a.home.z)>.05){a.x=a.home.x;a.z=a.home.z}return}
    const s=see(a),t=s.t;
    if(this.out){this.t+=dt;a.thin=Math.max(0,(a.thin0||0)*(1-this.t/.5));const u=this.t;a.faceT=s.ang;const cx=C[0]-a.x,cz=C[2]-a.z,l=hyp(cx,cz)||1;if(u>.25&&l>3.4){a.mx=cx/l*.55;a.mz=cz/l*.55}else still(a);if(u>1.25||s.e<2.2&&u>.6||a.hp<a.hpM){this.out=0;a.thin=0}return}
    if(a.state!=='free'){still(a);a.brace=0;return}
    if(this.af){const f=this.af;this.af=0;f(s);if(a.state!=='free')return}
    if(!G.run||!G.run.fight||G.run.boss!==a||t.dead){still(a);a.faceT=s.ang;return}
    a.faceT=s.ang;this.cd-=dt;this.bT-=dt;this[this.k](s,dt)}
  go(s,near,k=1,side=.45){const a=this.a;if(s.e>near+.4){a.mx=s.ux*k;a.mz=s.uz*k}else{const b=s.e<near-.7?-.6:0;a.mx=s.uz*this.st*side+s.ux*b;a.mz=-s.ux*this.st*side+s.uz*b;if(R()<.012)this.st*=-1}}
  back(s,w=1){const a=this.a,q=this.st*w;a.mx=-s.ux+s.uz*q;a.mz=-s.uz-s.ux*q;a.load=0;a.stam=100;return a.dodge()}
  // 长短刃: never far, never long in one place
  xun(s,dt){const a=this.a;
    if(this.bT<0&&s.e>1.4&&s.e<7&&this.cd<.25){this.bT=5.5+R()*3;const y=s.t.yaw,x=s.t.x-Math.sin(y)*1.9,z=s.t.z-Math.cos(y)*1.9;if(slip(a,x,z,s.t)){this.af=()=>{this.run([7]);this.cd=1.1};return}}
    if(this.cd<0){if(s.off>1.7&&s.e<2.4)return this.run([5]);
      if(s.e>4.6)return this.run([4]);
      if(s.e<3.4){const L=[[2,[0,1,3]],[1.3,[6,2,3]],[1,[5]]];if(this.n>2)L.push([1.6,[0,1,2,3]],[.8,[0,2,1,3]]);this.run(wild(L));if(R()<.45)this.af=q=>{q.e<2.6&&this.back(q,.5)};return}}
    this.go(s,this.cd<.3?1.9:3.1,1,.7)}
  // 钟舌锤: a wall in front, nothing behind
  shi(s,dt){const a=this.a;a.brace=1;
    if(this.cd<0){if(s.off>1.35&&s.e<2.4)return this.run([5]);
      if(s.e<2.7)return this.run(wild([[2,[0,1]],[1.2,[3,0]],[1.2,[2]],[this.n>2?1.4:0,[0,1,2]]]));
      if(s.e<5.5)return this.run(wild([[1.6,[3,0]],[1.6,[4]],[1,[6]]]));return this.run(wild([[1.6,[6]],[1.4,[4]]]))}
    this.go(s,1.9,s.e>4?1:.7,.25)}
  // 缆锚: five steps of iron, and a hole in the middle of it
  du(s,dt){const a=this.a;if(!a.form)a.morph(1);
    if(s.t.state==='heal'&&s.e>2.4&&this.cd<.9){this.cd=1.2;return this.run([5])}
    if(s.e<1.7){this.inn=(this.inn||0)+dt;if(this.inn>1.5&&this.cd<.7){this.inn=0;if(R()<.6){this.run([4]);this.af=q=>this.back(q);return}if(this.back(s))return}}else this.inn=Math.max(0,(this.inn||0)-dt);
    if(this.cd<0){if(s.e<1.6){this.cd=.5;return}
      if(s.e<5)return this.run(wild([[2,[0,1]],[1.1,[2]],[1.1,[3]],[this.n>1?1.4:0,[0,1,2]]]));
      if(s.e<8)return this.run(R()<.5?[5]:[2])}
    this.go(s,3.4,1,.5)}
  // 囚灯杖: always somewhere else. one long word that must not be finished
  zhu(s,dt){const a=this.a;
    if(s.e<2.3&&this.bT<0){this.bT=3.4+R()*1.5;const w=Math.atan2(C[0]-s.t.x,C[2]-s.t.z);for(const q of[0,.7,-.7,1.3,-1.3,2,-2]){const[x,z]=rim(s.t.x+Math.sin(w+q)*7.5,s.t.z+Math.cos(w+q)*7.5,8);if(hyp(x-s.t.x,z-s.t.z)>4.4&&slip(a,x,z)){this.cd=Math.min(this.cd,.35);return}}}
    if(this.cd<0){if(s.e<2.5)return this.run([R()<.6?5:6]);
      const L=[[2,[0,1]],[1.6,[0,1,2]],[1.1,[4]],[this.last&&this.last[0]===3?.2:1.7,[3]]];return this.run(wild(L))}
    const b=s.e<4.5?-1:s.e>8.5?1:0;a.mx=s.ux*b+s.uz*this.st*.5;a.mz=s.uz*b-s.ux*this.st*.5;if(R()<.01||a.mvd<.3)this.st*=-1}
  // 大镰: she likes you at arm's length
  jiang(s,dt){const a=this.a;
    if(this.cd<0){if(s.e<1.5&&R()<.6)return this.run([6]);
      if(s.e<4)return this.run(wild([[2,[0,1]],[1.5,[0,1,2]],[1.1,[2]],[.6,[6]]]));
      if(s.e<9.5&&R()<.5){this.run([5]);this.af=q=>{if(q.e<2.4){this.run([2]);a.wt=.52}};return}
      return this.run(wild([[1.3,[3]],[1,[4]]]))}
    this.go(s,this.cd<.3?2.5:3.4,1,.55)}
}
// ---------- the last of the five. he stands where you stood, moves when you move, and gets tired like you
class Five extends Shade{
  constructor(a){super(a,null);a.own.uInk.value=-1;a.own.uTone.value=1.1;if(a.tie)a.morph(0);a.name='五影';a.healM=2;a.heals=2}
  reset(){super.reset();this.i=-1;this.T=0;this.on=0;this.wait=0;this.ev=0}
  part(){const n=4-this.i,b=G.run.boss;return clamp((n+(b&&!b.dead?b.hp/b.hpM:0))/5)}
  intro(){}
  // whatever else lies down here lies still while they stand
  hush(){const M=G.run;for(const w of G.winds)if(w.b==='shades')G.windOn(w,true);for(const f of M.foes){const b=f.a;if(b&&!b.dead&&b.y<-4){b.dead=true;b.state='dead';b.t=0;b.mv=null;b.trail.on=false;b.vx=b.vz=0;if(G.P.lock===b)G.setLock(null)}}}
  start(){const a=this.a;this.hush();if(G.faceCam)G.faceCam(Math.atan2(C[0]+2.2-G.P.x,C[2]+2-G.P.z)+PI,2.8);this.T=0;this.on=1;this.i=-1;this.line=[...a.kin,a];G.setLock(null);G.introCam({x:C[0]+3.4,y:C[1],z:C[2],ly:C[1],s:1,def:{hd:2.3}},4,1);G.audio.section('off');a.name='五影';G.sfx&&G.sfx.draft&&G.sfx.draft(a)}
  // the next one steps down off the wall
  step(){const b=this.line[++this.i];G.run.boss=b;b.act=true;b.name=this.i<4?`五影 ${'一二三四'[this.i]}  ${WN[b.def.base]}`:'五影  你';if(this.i===0)G.audio.section('boss');if(this.i<4){b.ai.come();smoke(b,24)}else this.rise0();if(this.i===0)G.introCam(b,1.9);else G.setLock(b,1);G.sfx&&G.sfx.pillar&&G.sfx.pillar(b)}
  rise0(){const a=this.a,p=G.P;G.audio.section('off');a.hide=0;a.still=0;a.thin=1;this.rise=0;a.x=C[0];a.z=C[2];const d=hyp(p.x-C[0],p.z-C[2]);if(d<2.4){const[x,z]=rim(p.x+(p.x-C[0]||.1)/d*-3.6,p.z+(p.z-C[2]||.1)/d*-3.6,8.4);a.x=x;a.z=z}a.y=a.ly=G.ground(a.x,a.z,a.y,1.5,1.5)??a.y;a.yaw=Math.atan2(p.x-a.x,p.z-a.z);if(a.cape)a.cape.init=false;G.ringFx(a.x,a.y,a.z,.2,5,1.4,[1.2,.85,.35],.5)}
  kinDown(v){if(!this.line||v!==this.line[this.i])return;this.wait=1.15;G.setLock(null);const n=this.line[this.i+1];G.shots.length=0;G.sfx&&G.sfx.bell&&G.sfx.bell(v);
    // what he was made of goes over to the next
    for(let i=0;i<46;i++){const x=v.x+(R()-.5)*.8,y=v.y+.3+R()*1.7,z=v.z+(R()-.5)*.8,T=.7+R()*.5;const tx=this.i<3?n.x:C[0],tz=this.i<3?n.z:C[2];G.after(R()*.4,()=>G.spark(x,y,z,(tx-x)/T,(n.y+1-y)/T+.6,(tz-z)/T,T,.09+R()*.1,i%4?[.62,.56,.45]:[1.3,.95,.4],i%4?1:0,{a:.9,dr:0}))}
    if(this.i===2)G.ui.toast('还剩一个');if(this.i===3)G.audio.section('off')}
  tick(dt){const a=this.a;if(a.dead)return;
    if(!this.on||!G.run||!G.run.fight){super.tick(dt);return}
    if(this.i<0){this.T+=dt;const T=this.T;this.line.forEach((b,i)=>{if(i>3)return;const t0=(G.run.rush?.1:.9)+i*.28;if(T>t0&&b.hide){b.hide=0;b.act=true;b.thin=1}if(!b.hide)b.thin=lerp(1,.40,smooth(t0,t0+.8,T))});if(T>(G.run.rush?1.5:2.6))this.step();still(a);return}
    // the ones still waiting thin out when they stand between you and the lens
    for(let i=this.i+1;i<4;i++){const b=this.line[i],c=G.cam.position,p=G.P,lx=p.x-c.x,lz=p.z-c.z,u=((b.x-c.x)*lx+(b.z-c.z)*lz)/(lx*lx+lz*lz),in_=u>0&&u<.98&&hyp(c.x+lx*u-b.x,c.z+lz*u-b.z)<1.5;b.thin=damp(b.thin,in_?.86:.40,4,dt)}
    if(this.wait>0){this.wait-=dt;if(this.wait<=0)this.step();if(this.i<4)return}
    if(this.i<4){still(a);return}
    // he rises, he looks at you, he bows
    if(this.rise>=0){this.rise+=dt;const u=this.rise,p=G.P;a.thin=Math.max(0,1-u/1.1);a.faceT=Math.atan2(p.x-a.x,p.z-a.z);still(a);if(u<1.3&&R()<dt*50)G.spark(a.x+(R()-.5)*1.1,a.y+.05,a.z+(R()-.5)*1.1,0,1.2+R()*1.4,0,1,.1,[1.5,1.05,.4],0,{dr:.3});if(u>1.2&&!this.bw){this.bw=1;a.state='bow';a.t=0;a.aT=1.5;G.ui.toast('最后一个，是你自己')}if(u>1.2&&a.state!=='bow'||a.hp<a.hpM){this.rise=-1;this.bw=0;a.thin=0;if(a.state==='bow')a.state='free';this.cd=.35;G.audio.section('solo')}return}
    if(a.state==='heal'){a.mx=a.mz=0;return}
    if(a.state!=='free'){still(a);a.brace=0;return}
    if(this.af){const f=this.af;this.af=0;f(see(a));if(a.state!=='free')return}
    const s=see(a),t=s.t,n=a.M0.n;a.faceT=s.ang;if(t.dead){still(a);return}this.cd-=dt;this.ev-=dt;a.brace=this.k==='shi'&&s.e<5;
    // he sees it coming, the way you do. not every time
    if(this.ev<0&&s.e<3.2&&t.state==='atk'&&t.t<t.wt*.8&&t.atkN!==this.seen){this.seen=t.atkN;if(R()<(t.mv.d>28?.6:.32)){this.ev=1.7;a.load=this.k==='shi'?1:0;a.stam=100;const q=R()<.5?1:-1;a.mx=s.uz*q-s.ux*.25;a.mz=-s.ux*q-s.uz*.25;if(a.dodge()){if(R()<.6)this.af=()=>{this.run([n]);this.cd=.7};return}}}
    if(a.heals>0&&a.hp<a.hpM*.5&&s.e>3&&this.cd<.6&&t.state!=='atk'){if(a.heal()){this.cd=.5;return}}
    if(a.heals>0&&a.hp<a.hpM*.4&&s.e<=3&&this.ev<0){this.ev=1.2;if(this.back(s))return}
    if(t.state==='heal'&&s.e>2.2&&s.e<8){this.cd=.6;this.run([n+1]);return}
    if(this.cd<0){const far=a.M.L.length>n+3;
      if(s.e<2.5||a.M.L[0].re>3.5&&s.e<3.4){const c=[];for(let i=0;i<n;i++)c.push(i);const m=1+Math.ceil(R()*(n-1));return this.run(R()<.2?[n+2]:c.slice(0,m))}
      if(far&&s.e>3.2)return this.run(wild([[2,[n+3,n+4]],[1.5,[n+3,n+4,n+5]],[1.2,[n+2]]]));
      if(s.e<7)return this.run(R()<.68?[n+1]:[n+2])}
    this.go(s,this.cd<.3?1.9:3.2,1,.55)}
}
for(const k in ST){G.MINDS['sh_'+k]=Shade;G.MINDS['me_'+k]=Five}
// ---------- where they are, and what the water does
const SP=[[111,'xun'],[71,'shi'],[31,'du'],[351,'zhu']],pid=()=>G.run&&G.run.id||G.P&&G.P.id||'xun';
G.BOSSES.shades={id:'shades',ord:3,n:'五影',get k(){return'me_'+pid()},x:C[0],y:C[1],z:C[2],yaw:-PI/2,c:[C[0],C[2]],in:[9.6,-6.5,68,PI/2],back:[4.2,-6.3,67],curse:'shade',line:'你来之前，已经来过五个人',word:'',down:'影子散了',rem:[17.5,-6.5,70.5],sr:7.6,qr:13.5,open:1,lazy:1,view:'five',cut:[C[0],C[2],11,1,1],
  get kin(){const me=pid();return SP.map(([d,k])=>{const a=d*PI/180,x=C[0]+Math.cos(a)*8,z=C[2]+Math.sin(a)*8;return['sh_'+(k===me?'jiang':k),x,z,Math.atan2(C[0]-x,C[2]-z)]})}};
G.CURSES.shade={n:'影从',c:[1.5,1.1,.45],from:'五影',up:'你打中的每一下，影子跟着再打一下，伤害是两成五',down:'每次喝息，影子分走三分之一',line:'他们也以为自己是最后一个来的。'};
// the Hush goes down for them and comes back when nobody is looking
G.winds.push({b:'shades',x:7.4,y:-6.5,z:67.95,a:PI/2,w:5.6,c:1,r:1},{b:'shades',x:15,y:-6.4,z:60.4,a:0,w:4.6,c:1,r:1});
// Only two events normally open the canal. While the lid closes or the fog falls,
// let a short-lived worker sew the four costumes which are not on the player's back.
const bodies=G.shadeBodies=G.costumes('forms');
const forget=()=>bodies.clear();
G.hook('leave',forget,'*');
G.prepareShades=M=>{
  if(bodies.busy||G.city!=='que'||M.rush||M.bs.shades||M.R.boss.shades)return;
  bodies.prepare(G.BOSSES.shades.kin.map(([k])=>[MO[k].base]))
};
G.sinkTick=(M,dt)=>{const U=G.U.uFogY,p=M.p;
  if(!M.rush&&!M.bs.shades&&!M.R.boss.shades&&p.y<-3.4&&p.z>58&&!M.fight){M.mkBoss('shades');forget()}
  if((bodies.busy||bodies.size)&&!(M.ebb>0)&&!M.sunk&&!G.cine())forget();
  const inn=p.y<-4.6&&hyp(p.x-C[0],p.z-C[2])<15,B=M.fight&&M.B&&M.B.id==='shades',w=M.rush?M.at==='shades':B||M.ebb>0||(M.sunk||M.R.boss.shades)&&inn;if(M.rush){if(w){U.value=-9.4;M.sunk=1}else if(M.sunk){U.value=-1.4;M.sunk=0}return}
  if(M.ebb>0){const e=M.ebb;M.ebb-=dt;if(e>14&&M.ebb<=14&&p.y<1.5&&!M.fight)G.ui.toast('雾要回来了')}
  if(w){M.sunk=1;if(U.value>-9.4){U.value=Math.max(-9.4,U.value-dt*(1.2+Math.min(3.4,(-1.4-U.value)*1.5)));if(inn&&R()<dt*40){const a=R()*TAU,r=2+R()*8;G.spark(C[0]+Math.cos(a)*r,U.value+.2,C[2]+Math.sin(a)*r,-Math.cos(a)*r*.6,-.4,-Math.sin(a)*r*.6,1.1,.7,[.16,.23,.24],1,{a:.4,gs:.6,dr:.5})}}}
  else if(M.sunk){U.value=Math.min(-1.4,U.value+dt*1.6);if(U.value>=-1.4)M.sunk=0}};
}
