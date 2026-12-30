// 空冢: one night in your own grave. the walk out of it, what can be learnt on the way, and the beast at the end
'use strict';
{
const T=THREE,S=G.TOMB,ui=G.ui,RD=Math.random,$=i=>document.getElementById(i),P=o=>Object.assign({},G.POSE0,o),MO=G.MONSTERS;
const FIRE=[1.7,1.05,.42],LIME=[.8,.74,.6];
let I=null;                                     // what is going on down here; nothing of it exists once the city is reached
const inside=()=>I&&G.run===I.M&&I.R.intro===1?I:null;
// ---------------------------------------------------------------- the beast's ground
const BO=G.BOSSES,dang={id:'dang',ord:-1,k:'dang',dK:1.5,x:S.throne.x,y:10,z:S.throne.z,yaw:0,c:[0,144],in:[0,10,153.6,PI],back:[0,10,158.8],line:'坟里只进不出',word:'它的釉裂开了',down:'它让开了',rem:[0,10,144],open:1,sr:9.4,qr:40,view:'boss',cut:[0,144,17]};
// kept off every list of the city's keepers: no map pin, no place in the rush
Object.defineProperty(BO,'dang',{value:dang,enumerable:false});
G.winds.push({b:'dang',x:0,y:10,z:157,a:0,w:8.4,c:1,r:1},{b:'dang',x:13.4,y:10,z:144,a:PI/2,w:4.6,c:1});
const EAST=G.winds[G.winds.length-1],BACK=dang.back;
MO.dang.notes=70;
{const D=G.MINDS.dang.prototype,s0=D.start;D.start=function(){s0.call(this);for(const w of G.winds)if(w.b==='dang')G.windOn(w,true)}}
// ---------------------------------------------------------------- what he leaves
G.ITEMS.duanjiao={id:'duanjiao',slot:'ring',n:'断角',w:0,d:'当圹头上掰下来的。每次歇息以后，头一回倒下，你会自己再站起来'};
{const ic=G.icon,c={};G.icon=id=>{if(id!=='duanjiao')return ic(id);if(c.v)return c.v;const n=160,cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d'),im=new Image();im.onload=()=>{};x.scale(2.5,2.5);x.lineJoin=x.lineCap='round';
  x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,k=30.5+(vnoise(Math.cos(a)*3+5,Math.sin(a)*3+9)-.5)*5.5,q=1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),r=k*lerp(1,q,.42);x.lineTo(32+Math.cos(a)*r*.92,32+Math.sin(a)*r*.92)}x.closePath();x.fillStyle='#b6a88c';x.fill();
  const st=(d,w,col)=>{const p=new Path2D(d);x.strokeStyle='#1d1518';x.lineWidth=w+3.4;x.stroke(p);x.strokeStyle=col;x.lineWidth=w;x.stroke(p)};st('M22 53C24 42 29 36 31 27C32 20 30 14 33 8',6,'#8d765a');st('M29 35C36 32 42 28 45 19',4.6,'#a08a6a');st('M42 27C46 27 50 25 53 21',3.2,'#a08a6a');st('M31 22C27 20 23 17 21 12',3.6,'#8d765a');x.fillStyle='#b06c28';x.strokeStyle='#1d1518';x.lineWidth=1.8;const q=new Path2D('M15 50L30 54L28 60L13 57Z');x.fill(q);x.stroke(q);x.strokeStyle='rgba(255,240,210,.5)';x.lineWidth=1.3;x.stroke(new Path2D('M24 47C27 40 30 36 32.500 27'));
  return c.v=cv.toDataURL()}}
const worn=R=>R.eq.ring==='duanjiao'||R.eq.ring2==='duanjiao';
// ---------------------------------------------------------------- pictures without hands on them. shots as in end.js: [from, seconds, lens and target and angle, the same at the end, easing]
let C=null;const cap=document.querySelector('#cine p'),body=document.body,fu=()=>G.fin.uniforms;
const cap1=s=>{cap.classList.remove('on');if(s)setTimeout(()=>{cap.textContent=s.replace(/。(?=.)/g,'\n');cap.classList.add('on')},260)};
const film=o=>{C={t:0,ei:0,...o};cap.classList.remove('on');cap.textContent='';body.classList.add('cine');body.classList.toggle('skp',!!C.skip);G.setLock(null);const p=G.P;p.mx=p.mz=0;p.hold=false;if(C.fade)fu().fade.value=C.fade[0][2];fu().fadeC.value.set(0,0,0)};
const done=()=>{const c=C;C=null;if(!c)return;body.classList.remove('cine','skp','sk2');cap.classList.remove('on');fu().fade.value=0;if(I)I.hide=0;G.P.mesh.visible=true;G.snapCam();c.end&&c.end()};
{const c0=G.cine,t0=G.cineTick,m0=G.cineCam,o0=G.cineOff;G.cine=()=>C||c0();G.cineOff=()=>{if(C){C=null;body.classList.remove('cine','skp','sk2');cap.classList.remove('on');fu().fade.value=0}o0()};
 G.cineTick=dt=>{const c=C;if(!c)return t0(dt);const p=G.P;c.t+=dt;p.mx=p.mz=0;p.inv=1;while(C===c&&c.ei<c.ev.length&&c.ev[c.ei][0]<=c.t)c.ev[c.ei++][1]();if(C!==c)return;c.tk&&c.tk(c.t,dt);let f=0;for(const[a,b,x,y]of c.fade||[])if(c.t>=a)f=lerp(x,y,clamp((c.t-a)/(b-a)));fu().fade.value=f;if(c.t>=c.T)done()};
 G.cineCam=(dt,pos,tgt,land)=>{const c=C;if(!c)return m0(dt,pos,tgt,land);let s=c.shots[0];for(const q of c.shots)if(c.t>=q[0])s=q;const u=(s[4]||EASE.io)(clamp((c.t-s[0])/s[1]));const A=s[2],B=s[3]||A,f=i=>lerp(A[i],B[i],u);pos.set(f(0),f(1),f(2));tgt.set(f(3),f(4),f(5));return land?f(6)*(s[5]||.74):f(6)}}
$('cine').addEventListener('pointerdown',()=>{if(C&&C.skip&&C.t>.8){if(C.sk)done();else{C.sk=1;body.classList.add('sk2')}setTimeout(()=>{body.classList.remove('sk2');if(C)C.sk=0},2200)}});
const lin=u=>u,out=u=>1-(1-u)*(1-u);
// ---------------------------------------------------------------- things that move: the lid, the wall of brick, the coffin on the slope, the boat
let D=null;const kit=f=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;f(k);const m=new T.Mesh(k.single.geo(),G.fadeMat());m.castShadow=m.receiveShadow=true;m.visible=false;G.scene.add(m);return m};
// a coffin has a high head and a low foot, and sides that belly out. y is up, the head looks to -z
const LAC=0x2a1a18,LAC2=0x3b2420,GILT=0x8a6a3a;
const shell=(k,L=2.3,W=.86,H=.62,lid=1,c=LAC)=>{const sec=(z,w,h,y=0)=>[[-w*.40,y,z],[-w*.5,y+h*.5,z],[-w*.44,y+h,z],[w*.44,y+h,z],[w*.5,y+h*.5,z],[w*.40,y,z]];const a=sec(-L/2,W,H*1.1),b=sec(L/2,W*.84,H*.82);for(let i=0;i<5;i++)if(i!==2||lid)k.quad(a[i],b[i],b[i+1],a[i+1],k.col(i===2?LAC2:c,.05),4);if(lid)k.quad(b[0],a[0],a[5],b[5],hex(c),4);
  k.quad(a[0],a[1],a[4],a[5],hex(LAC2),4);k.quad(a[1],a[2],a[3],a[4],hex(LAC2),4);k.quad(b[5],b[4],b[1],b[0],hex(LAC2),4);k.quad(b[4],b[3],b[2],b[1],hex(LAC2),4);
  for(const z of[-L*.34,0,L*.34]){const t=(z+L/2)/L,w=lerp(W,W*.84,t)/2;for(const q of[1,-1])k.box(q*(w+.012),H*.28,z,.03,H*.2,.1,GILT,6,{j:.05})}};
const lidOn=(k,y,L=2.42,W=.94)=>{const R=[];for(let i=0;i<=8;i++){const a=PI*i/8;R.push([-Math.cos(a)*W*.5,Math.sin(a)*.17])}for(let i=0;i<8;i++){const[a,b]=[R[i],R[i+1]];k.quad([a[0]*.86,y+a[1]*.8,L/2],[b[0]*.86,y+b[1]*.8,L/2],[b[0],y+b[1]*1.25+.03,-L/2],[a[0],y+a[1]*1.25+.03,-L/2],k.col(i%2?LAC2:LAC,.06),4)}
  for(const[z,s,g]of[[-L/2,1,1.25],[L/2,.86,.8]])for(let i=0;i<8;i++){const a=R[i],b=R[i+1],e=z<0?.03:0,Y=y+e;z<0?k.quad([0,Y,z],[a[0]*s,Y+a[1]*g-e*0,z],[b[0]*s,Y+b[1]*g,z],[0,Y,z],hex(LAC2),4):k.quad([0,Y,z],[b[0]*s,Y+b[1]*g,z],[a[0]*s,Y+a[1]*g,z],[0,Y,z],hex(LAC2),4)}};
G.hook('props',()=>{D={};
  D.lid=kit(k=>{lidOn(k,0);k.box(0,-.07,0,.84,.08,2.36,LAC2,4);k.quad([-.47,-.075,-1.2],[.47,-.075,-1.2],[.47,-.075,1.2],[-.47,-.075,1.2],k.col(0x4a342a,.04),4);for(const z of[-.75,0,.75])k.quad([-.44,-.085,z-.05],[.44,-.085,z-.05],[.44,-.085,z+.05],[-.44,-.085,z+.05],hex(0x2e211c),4)});
  D.tub=kit(k=>{const L=2.3,W=.86,H=.6;shell(k,L,W,H,0);for(const q of[1,-1])k.at(q*(W*.92/2-.03),0,0,-q*.029,()=>k.box(0,.03,0,.06,H-.01,L-.04,LAC,4,{j:.03}));k.box(0,.03,-L/2+.05,W*.94,H*1.08,.07,LAC,4);k.box(0,.03,L/2-.05,W*.8,H*.8,.07,LAC,4);k.quad([-W*.42,.06,L/2-.06],[W*.42,.06,L/2-.06],[W*.42,.06,-L/2+.06],[-W*.42,.06,-L/2+.06],hex(0x2a2320),7)});D.tub.position.set(0,S.box.y+.35,S.box.z);{const r0=G.render;G.render=()=>{if(C)G.U.uCut.value=0;r0()}}
  D.sled=kit(k=>{shell(k,2.9,1.05,.78,1,0x33221d);lidOn(k,.8,3.02,1.14);for(const z of[-1,.95])for(let i=0;i<3;i++)k.box(0,-.02+i*.004,z+i*.07-.07,1.16,.94,.05,0x8d8064,7,{j:.08})});
  // brick by brick, so that it can come down brick by brick
  D.bk=[];const R=RNG(77),G1=[0,1,2].map(v=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;k.box(0,-.155,0,v===2?.5:1.02,.31,.46,[0x7d7468,0x877c6c,0x746b61][v],1,{j:.08});k.box(.03,.15,0,v===2?.46:.96,.03,.42,0xa79a82,0,{j:.08});return k.single.geo()}),mt=G.fadeMat();
  for(let r=0;r<10;r++){const odd=r%2;for(let i=0;i<(odd?5:4)+(odd?0:0);i++){const half=odd&&(i===0||i===4),x=odd?(i===0?-1.82:i===4?1.82:(i-2)*1.05):(i-1.5)*1.05;if(r===9&&(i===0||RD()<0))continue;const m=new T.Mesh(G1[half?2:(r*3+i)%2],mt);m.castShadow=m.receiveShadow=true;m.visible=false;G.scene.add(m);D.bk.push({m,x,y:5.5+.17+r*.335,z:S.seal.z+.12+(R()-.5)*.05,ry:(R()-.5)*.05,v:V3(),w:V3(),s:0,r})}}
  D.bo=[];for(let i=0;i<6;i++)D.bo.push(G.addOb((i-2.5)*.78,5.5,S.seal.z+.12,-9,4));
  D.boat=kit(k=>{const hull=k.plank(PI/2),deck=k.plank(),N=14,W=.98,L=7.4,sec=t=>{const u=t*2-1,w=W*Math.pow(1-Math.pow(Math.abs(u),2.6),.62)+.05,y=.16+.95*Math.pow(Math.abs(u),3.2);return[u*L/2,w,y]};const row=[];for(let i=0;i<=N;i++){const[z,w,y]=sec(i/N),r=[];for(let j=0;j<=6;j++){const a=(j/6*2-1);r.push([a*w,y+.62*Math.pow(Math.abs(a),2.4)-.16*(1-Math.abs(a)),z])}row.push(r)}
    for(let i=0;i<N;i++)for(let j=0;j<6;j++){const c=k.col(j%2?0x2b2422:0x342a26,.08);k.quad(row[i][j],row[i+1][j],row[i+1][j+1],row[i][j+1],c,hull);k.quad(row[i][j+1].map((v,q)=>q===1?v-.05:v*1.03),row[i+1][j+1].map((v,q)=>q===1?v-.05:v*1.03),row[i+1][j].map((v,q)=>q===1?v-.05:v*1.03),row[i][j].map((v,q)=>q===1?v-.05:v*1.03),c,hull)}
    for(const q of[0,6])k.tube(row.map(r=>[r[q][0],r[q][1]+.03,r[q][2]]),.045,6,0x4a3629,4);/* the boards lie from side to side and clear of the water at its highest: the sea is one flat sheet and would stand inside her */const fl=t=>{const[z,w,y]=sec(t);let a=0;while(a<1&&y+.62*Math.pow(a,2.4)-.16*(1-a)<.5)a+=.01;return[a*w,z]};for(let i=0;i<N;i++){const[a,z]=fl(i/N),[b,q]=fl((i+1)/N);if(a+b>0)k.quad([-a,.5,z],[-b,.5,q],[b,.5,q],[a,.5,z],k.col(0x4a3a2e,0),deck)}for(const z of[-2.5,2.4])k.box(0,.74,z,1.24,.06,.34,0x5a4636,deck);
    // the lamp at the bow is the only one aboard
    k.tube([[0,1.0,-3.35],[0,2.5,-3.5],[0,2.75,-3.75]],.035,6,0x2a2320,4);k.lathe(0,2.22,-3.78,[[.03,0],[.12,.05],[.13,.3],[.06,.38],[.02,.46]],10,0xe8c88a,8,{cap:false})});
  // the haze lies lower round the boat than it does over open water, or she would be a grey shape on grey
  D.cargo=kit(k=>{shell(k,2.3,.86,.62);lidOn(k,.64)});for(const m of[D.boat,D.cargo])m.material.uniforms.uFogY={value:-4.6};G.hulls.push({m:D.boat,l:2.9,w:.80});G.quayBoat=D.boat});
const bricks=(on,burst)=>{for(const b of D.bk){b.s=on?0:2;b.m.visible=!!on;b.m.position.set(b.x,b.y,b.z);b.m.rotation.set(0,b.ry,0)}for(const o of D.bo)o.r=on?.44:-9};
const pop=(b,k,dx)=>{b.s=1;b.v.set((RD()-.5)*2.2+dx,1+RD()*2.4,-(1.6+RD()*3.4)*k);b.w.set((RD()-.5)*9,(RD()-.5)*5,(RD()-.5)*9);b.n=0};
const brickTick=dt=>{for(const b of D.bk)if(b.s===1){const q=b.m.position;b.v.y-=13*dt;q.addScaledVector(b.v,dt);b.m.rotation.x+=b.w.x*dt;b.m.rotation.y+=b.w.y*dt;b.m.rotation.z+=b.w.z*dt;const g=(q.z<S.ramp[0]?S.rampY(q.z):5.5)+.17;if(Math.abs(q.x)>2.1){q.x=Math.sign(q.x)*2.1;b.v.x*=-.3}if(q.y<g&&b.v.y<0){q.y=g;b.n++;if(b.n===1&&RD()<.4)G.dust(q.x,g-.1,q.z,2,1,.5);b.v.multiplyScalar(.36);b.v.y=Math.abs(b.v.y)*.5;b.w.multiplyScalar(.35);if(b.n>4){b.s=3;b.m.rotation.x=Math.round(b.m.rotation.x/PI)*PI;b.m.rotation.z=Math.round(b.m.rotation.z/PI)*PI}}}};
// one blow on the wall. a full charge goes straight through, light ones take it down course by course
const strike=(I,d)=>{const q=I.q;q.seal=(q.seal||0)+d;const live=D.bk.filter(b=>b.s===0).sort((a,b)=>b.r-a.r+(RD()-.5)*3),end=q.seal>=6;const p=G.P;G.sfx&&(end?G.sfx.boom({x:0,y:7,z:S.seal.z},5):G.sfx.smash?G.sfx.smash({x:0,y:7,z:S.seal.z}):0);G.shake(end?.5:.2);G.dust(p.x,p.y+1,S.seal.z,end?22:7,end?4:2,end?1.6:.9,[.52,.47,.4]);
  if(end){q.seal=6;for(const b of live)pop(b,1.25,(b.x-p.x)*.6);for(const o of D.bo)o.r=-9;(q.les||(q.les={})).ch=1;I.M.save()}else for(const b of live.slice(0,Math.round(d*3.4)))pop(b,.7,0)};
// ---------------------------------------------------------------- who is down here with you
const foe=(k,x,y,z,yaw,o)=>({k,x,y,z,yaw,o,a:null,bad:false,tomb:1});
const crowd=()=>[foe('husk',0,3,210.9,PI,{n:'陪葬的',t:'back'}),foe('husk',1.7,3,201.4,.3,{n:'陪葬的',dK:.8,t:'well'}),foe('husk',.4,5.5,182.8,0,{n:'守夜的',hpK:2,dK:.8,t:'ward'}),foe('husk',-12.05,5.5,186.6,PI/2,{n:'没画脸的',dK:.9,t:'wall'}),foe('bearer',0,10,159.4,0,{hpK:.52,dK:.8,t:'bear'})];
// one of the people painted on the wall is not painted
class OnWall{constructor(a){this.a=a;this.b=new G.MonBrain(a);a.posK=()=>this.on?null:[STAND,60];this.reset()}
  get tg(){return this.b.tg}set tg(v){this.b.tg=v}notice(p){if(this.on)this.b.notice(p)}reset(){const a=this.a;this.on=0;this.w=0;this.b.reset();a.still=1;a.own.uInk.value=.96;a.own.uTone.value=1}
  tick(dt){const a=this.a,p=G.P;if(this.on){a.own.uInk.value=damp(a.own.uInk.value,0,3.4,dt);this.b.tick(dt);return}a.mx=a.mz=0;a.faceT=a.homeYaw;if(RD()<dt*.9)G.spark(a.x+.2,a.y+RD()*1.7,a.z+(RD()-.5)*.5,.1,-.3,0,1.6,.09,LIME,4,{g:3,fl:a.y});
    const d=hyp(p.x-a.x,p.z-a.z);if(p.x<-7.4&&Math.abs(p.y-a.y)<1.5&&(d<2.6||(this.w+=dt)>2.2&&Math.abs(angDiff(p.yaw,Math.atan2(a.x-p.x,a.z-p.z)))>1.2||this.w>5)){this.on=1;a.still=0;G.flakes(a.x+.2,a.y+1.1,a.z,34,.6,0,2.4,1,a.y+.03);G.sfx&&G.sfx.rip&&G.sfx.rip(a);a.kx=3;this.b.notice(p);this.b.cd=.35;this.b.react=.3}}}
const STAND=P({w:[-.24,-.6,.03],d:[.0,-1,.05],lh:[.24,-.6,.03],c:[0,0,0],hd:[0,0,0]});
// he only knows one blow, and takes his time over it
class Ward extends G.MonBrain{pickM(){return this.a.M.L[1]}
  tick(dt){const a=this.a;if(a.dK0==null)a.dK0=a.dK||1;a.dK=a.dK0*(I&&I.q.les&&!I.q.les.sk?.5:1);return super.tick(dt)}
  // the lesson he is there for comes first: until the skill has been tried (or eleven seconds of blows have gone by) he does not go down
  constructor(a){super(a);if(a.wardH)return;const h=a.wardH=a.hurt;a.hurt=function(...q){const L=I&&(I.q.les||{});this.wT=this.wT||G.time;if(!L||L.sk||G.time-this.wT>11)return h.apply(this,q);/* plain blows do not put him on his knees either: he has to go on striking, or there is nothing to answer */if(!(q[5]&&q[5].exec))q[1]=0;const n=this.hp;this.hp=n+9999;const r=h.apply(this,q);this.hp=Math.max(1,this.hp-9999);return r}}}
// waits at the top with his shoulder to a coffin
class Push{constructor(a){this.a=a;this.b=new G.MINDS.bearer(a);this.reset()}get tg(){return this.b.tg}set tg(v){this.b.tg=v}notice(p){if(this.on)this.b.notice&&this.b.notice(p)}reset(){this.on=0;this.b.reset&&this.b.reset();const a=this.a;a.posK=()=>this.on?null:[this.sh>0?SHOVE:LEAN,this.sh>0?16:9];this.sh=0}
  tick(dt){const a=this.a;if(this.sh>0&&(this.sh-=dt)<=0)this.on=1;if(this.on)return this.b.tick(dt);a.mx=a.mz=0;a.faceT=0}}
const LEAN=P({h:[0,-.3,.1],hr:[.2,0,0],c:[.5,0,0],hd:[-.3,0,0],w:[-.3,-.2,.5],d:[.2,.6,.6],lh:[.3,-.2,.5],fw:1.3}),SHOVE=P({h:[0,-.34,.34],hr:[.3,0,0],c:[.7,0,0],hd:[-.4,0,0],w:[-.26,-.1,.62],d:[.2,.5,.8],lh:[.26,-.1,.62],fw:1.9});
// ---------------------------------------------------------------- the lessons. each waits for its place, and leaves once it has been done
const KS={xun:['弹','快打到你时点“弹”，把那一下弹开。他会跪倒'],shi:['挡','按住“挡”举起钟盾。挡住以后马上按红键，是反击'],jiang:['钩','按“钩”，把他拽到跟前来，再按红键'],zhu:['吞','快打到你时按“吞”。再按红键，把它吐回去'],du:['铳','他兵器发红时按“铳”，把那一下打断']};
const n=(o={})=>Object.assign({mv:0,lk:0,d:0,s:0,u:0,lock:0,t:0},o);
const near=(t,r)=>{const f=I.foes[t];return f&&f.a&&!f.a.dead&&f.a.vis&&hyp(f.a.x-G.P.x,f.a.z-G.P.z)<r&&Math.abs(f.a.y-G.P.y)<2.4?f.a:null};
const ev=()=>G.P.load===0?'闪':'滚';
// [name, words, when it may appear, when it is learnt, which of the city's own lessons it stands for]
const LS=[
 ['ex',()=>'他跪倒了。靠近，按红键处决',p=>G.actors.some(a=>a.mon&&a.state==='broken'&&!a.dead&&hyp(a.x-p.x,a.z-p.z)<6),()=>I.c.x,'ex'],
 ['pull',()=>'现在按红键反击',p=>I.pullTo>G.time&&p.cnt>0,()=>false],
 ['hl',()=>'按“息”回血。别在敌人跟前喝',p=>p.hp<p.hpM*.62&&p.heals>0,()=>I.c.h],
 ['go',()=>'推左侧摇杆，往外走',()=>1,()=>I.c.mv>2.6,'go'],
 ['bs',()=>'他背对着你。轻推摇杆靠近，在他背后按红键',()=>{const a=near('back',9);return a&&!a.ai.tg},()=>I.c.b||(()=>{const f=I.foes.back;return !f.a||f.a.dead||f.a.ai.tg})(),'bs'],
 ['at',()=>'连点红键，一套打完',()=>G.inFight(),p=>p.dealt>46,'at'],
 ['sk',()=>KS[I.M.id][1],()=>near('ward',9),()=>I.c.ok||I.c.s>2,'sk'],
 ['ev',()=>`他抬手了再按“${ev()}”，从那一下里穿过去`,()=>near('well',8)||near('ward',8),()=>I.c.d>1,'ev'],
 ['lo',()=>'按准星键锁定，视角会一直跟着他',p=>near('well',12)||near('ward',12),p=>p.lock&&!p.autoL||I.tt.lo>7,'lk'],
 ['ch',()=>'按住红键蓄力，武器亮了再松手，砸开砖墙',p=>p.z<183.6&&p.z>179&&Math.abs(p.x)<3&&(I.q.seal||0)<6&&!G.inFight(),()=>(I.q.seal||0)>=6,'ch'],
 ['sl',()=>'棺材要滑下来了，躲进墙洞',p=>!I.sl.done&&p.z<178.6&&p.z>162,()=>I.sl.done],
 ['ul',()=>`“${G.KIT[I.M.id].u}”攒满了。按“绝”放出来`,p=>p.res>=100&&G.inFight()&&G.actors.some(a=>a.mon&&!a.dead&&a.act&&!a.still&&hyp(a.x-p.x,a.z-p.z)<8),()=>I.c.u>0,'ul'],
 ['br',()=>I.M.id==='du'?'打一下，再按住红键：短钩会甩成长链':'打一两下，再按住红键，会接一招重的',()=>near('bear',7),()=>I.c.k||I.tt.br>9,'br'],
 ['lk',()=>'拖右侧空处，转动视角',()=>!G.inFight(),()=>I.c.lk>.7||I.tt.lk>6]];
let cur=null;
const lesson=(dt,p)=>{const h=$('hint'),c=I.c,q=I.q.les||(I.q.les={});
  if(p.state==='exec')p.E&&p.E.back?c.b=1:c.x=1;if(p.state==='heal')c.h=1;if(p.state==='atk'&&p.tag==='K')c.k=1;
  c.mv+=(p.mvd||0)*dt;const y=G.camYaw||0;if(I.yw!=null&&!p.lock)c.lk+=Math.abs(angDiff(I.yw,y))*(p.mvd>.3?.35:1);I.yw=y;
  if(I.say&&(I.sayT-=dt)>0&&!p.dead&&!C){h.textContent=G.words(I.say);h.classList.add('on');return}I.say=null;
  const no=p.dead||C||G.paused||I.M.fight||$('banner').classList.contains('on')&&I.t<4;const l=no?null:LS.find(l=>!q[l[0]]&&l[2](p));
  if(!l){h.classList.remove('on');if(cur&&no)cur=null;return}
  if(cur!==l){cur=l;Object.assign(c,{t:0,d:0,s:0,u:0,ok:0,x:0,b:0,h:0,k:0})}c.t+=dt;I.tt[l[0]]=(I.tt[l[0]]||0)+dt;const s=G.words(l[1]());if(h.textContent!==s)h.textContent=s;h.classList.add('on');if(c.t>.5&&l[3](p)){q[l[0]]=1;I.say=null}};
const tell=(s,t=4.5)=>{if(I){I.say=s;I.sayT=t}};
{const o=G.onAct;G.onAct=a=>{o(a);if(I){if(a==='dodge')I.c.d++;if(a==='skill')I.c.s++;if(a==='ult')I.c.u++}}}
{const t0=ui.tick;ui.tick=dt=>{t0(dt);if(inside()&&G.P)lesson(dt,G.P)}}
// the first time a new answer is asked for, the world holds its breath long enough to give it
const breath=p=>{for(const[t,l,at]of[['well','ev',.36],['ward','sk',.34]]){if(I.once[t]||I.q.les&&I.q.les[l])continue;const a=near(t,4);if(a&&a.state==='atk'&&a.t<a.wt&&a.wt-a.t<at&&cur&&cur[0]===l){I.once[t]=1;G.slow(.2,1.15);G.vib(20)}}};
// ---------------------------------------------------------------- going in
const seen=id=>{for(const k in G.sv.road)if(k!==id&&G.introDone(G.sv.road[k]))return true;return!!G.sv.tomb};
const LP=[{x:0,y:3,z:219.7,yaw:PI},{x:2.5,y:5.5,z:189,yaw:PI},{x:-2.6,y:10,z:159.6,yaw:PI}];
G.hook('place',M=>{const R=M.R;if(M.rush||R.intro===2||R.intro!==1&&!(R.intro===undefined&&!G.introDone(R)))return null;R.intro=1;if(!R.inq)R.inq={l:0};return LP[R.inq.l||0]});
G.hook('run',M=>{const R=M.R;if(I){I=null}for(const k in D)if(D[k].isMesh)D[k].visible=false;bricks(0);V=null;EAST.r=R.intro===1?0:1;dang.back=BACK;if(M.rush||R.intro!==1){S.paint(0);return}S.paint(1);
  const fresh=!R.at;I={M,R,q:R.inq,c:n(),tt:{},t:0,once:{},foes:{},sl:{},lit:[1,0,0],hide:0};
  R.les=Object.fromEntries(['go','ev','bs','at','lk','sk','ex','br','ch','ul'].map(k=>[k,1]));
  for(const f of crowd()){M.foes.push(f);I.foes[f.o.t]=f}M.spawnAll(1);minds();if(!R.boss.dang)M.mkBoss('dang');M.layWinds();
  bricks((I.q.seal||0)<6);I.lit=[1,(I.q.l||0)>0?1:0,(I.q.l||0)>1?1:0];armSled();M.seen.add('shen');
  if(fresh&&!(I.q.l>0)&&!R.time){M.seen.add('tomb');I.wake=1}});
const minds=()=>{for(const[t,K]of[['wall',OnWall],['ward',Ward],['bear',Push]]){const a=I.foes[t].a;if(a&&!(a.ai instanceof K))a.ai=new K(a);else if(a)a.ai.reset()}};
const armSled=()=>{const s=I.sl,b=I.foes.bear;Object.assign(s,{on:0,z:S.ramp[1]-.4,v:0,hit:0,gone:0});s.done=I.q.l>1?1:0;D.sled.visible=!s.done;D.sled.rotation.set(0,PI/2,0);D.sled.position.set(0,10,s.z);if(s.done){D.sled.visible=false;if(b.a)b.a.ai.on=1}};
// the banner of the quay belongs to those who really land there
{const s0=ui.start;ui.start=id=>{s0(id);if(!inside())return;ui.hud(true);if(!I.wake)return;I.wake=0;if(seen(id)){G.paused=true;ui.x.open(`<div class="pg box see"><div class="wrap"><h2>空冢</h2><p>送葬的人，要先在自己的坟里躺一夜。</p><div class="acts"><button class="btn m" data-y>躺下<small>从头学一遍，几分钟</small></button><button class="btn" data-n>直接进城</button></div></div></div>`);ui.x.on('[data-y]',()=>{ui.close();wake()});ui.x.on('[data-n]',()=>{ui.close();leave({})})}else wake()}}
{const p0=ui.pause;ui.pause=()=>{p0();if(!inside()||C)return;const s=$('scr'),q=s.querySelector('[data-q]');if(!q||s.querySelector('[data-skip]'))return;const b=document.createElement('button');b.className='btn';b.dataset.skip=1;b.textContent='跳过这一段，直接进城';let sure=0;b.addEventListener('click',()=>{if(!sure){sure=1;b.textContent='再点一次，就不回来了';return}ui.close();leave({})});q.before(b)}}
const RISE=P({h:[0,-.5,0],hr:[.08,0,0],c:[.3,0,0],hd:[.4,0,0],w:[-.2,-.5,.3],d:[-.2,-.5,.8],lh:[.3,-.5,.34],fw:1.5});
const wake=()=>{const p=G.P,B=S.box,ty=B.y+.34;I.hide=1;p.reset(0,3,220,PI);D.lid.visible=true;const L=D.lid;L.position.set(0,ty+.66,B.z);L.rotation.set(0,0,0);let sl=0;
  film({T:13.2,skip:1,end:()=>{const p=G.P;p.reset(0,3,219.7,PI);I.hide=0;lidDown();I.c.mv=0;ui.place(G.AREAS.tomb.n)},fade:[[0,.1,1,1],[1.5,3.4,1,0],[6.9,7.4,0,1],[7.5,8.4,1,0]],
   shots:[[0,7.4,[0,ty-.46,B.z+.28,0,8.6,B.z-.9,86],[0,ty-.3,B.z+.28,0,8.4,B.z-1.7,80],EASE.io,.86],[7.4,6,[2.9,4.0,217.2,0,3.75,219.9,46],[1.6,4.75,215.9,0,4.15,219.7,50],EASE.io]],
   ev:[[.3,()=>cap1('送葬的人。要先在自己的坟里躺一夜')],[1.2,()=>{sl=.01;G.sfx&&G.sfx.gate&&G.sfx.gate()}],[4.2,()=>cap1('')],[4.6,()=>cap1('躺过的人，死人才肯让他碰')],[7.4,()=>{I.hide=0;lidDown();p.reset(0,3,219.7,PI);p.state='act';p.t=0;p.aT=3.6;p.aP=RISE;p.aF=null;cap1('')}],[8.6,()=>cap1('天快亮了，该出去了')],[12.2,()=>cap1('')]],
   tk:(t,dt)=>{if(sl&&t<7.4){sl=Math.min(1,sl+dt/3.6);const u=EASE.io(sl);L.position.set(-u*1.35,ty+.66-smooth(.8,1,u)*.1,B.z-.1*u);L.rotation.set(0,u*.22,smooth(.6,1,u)*.32);if(RD()<dt*34)G.spark((RD()-.6)*.9-u*.5,ty+.62,B.z+(RD()-.5)*1.6,0,-.25,0,.9,.05+RD()*.05,LIME,1,{a:.5,g:1.4})}}})};
const lidDown=()=>{const L=D.lid;L.visible=true;L.position.set(-1.62,3.62,S.box.z-.1);L.rotation.set(0,.22,1.12)};
// ---------------------------------------------------------------- coming out, one way or another
const leave=o=>{const{M,R,tt}=I,q=I.q;I=null;cur=null;S.paint(0);if(C){C=null;body.classList.remove('cine','skp','sk2');cap.classList.remove('on');fu().fade.value=0}
  const L=q.les||{};R.les={};for(const l of LS)if(l[4]&&(L[l[0]]||tt[l[0]]>1.5))R.les[l[4]]=1;$('hint').classList.remove('on');for(const f of M.foes)if(f.tomb&&f.a)f.a.remove();M.foes=M.foes.filter(f=>!f.tomb);const b=M.bs.dang;if(b){b.a.remove();delete M.bs.dang}M.after=0;M.fell=null;R.inq={h:0,k:1};EAST.r=1;G.sv.tomb=1;for(const k in D)if(D[k].isMesh)D[k].visible=false;bricks(0);R.drop=null;
  G.shots.length=G.shocks.length=0;G.P.dead=false;G.P.gone=false;G.toHub(M,{intro:1});if(o.lost)G.after(7,()=>{if(G.run===M&&!M.fight)ui.toast('回空冢的船上了锁。总有人收着钥匙')})};
G.introLeave=()=>{if(inside())leave({})};
// the crossing. what lies in the boat depends on how the night went
const SEA=-2.12,boatAt=(u,rev)=>{if(rev)u=1-u;const x=lerp(34,-3,EASE.io(u)),z=lerp(136.5,114.4,Math.pow(u,1.25)),t=G.time,y=SEA+Math.sin(t*1.1)*.05;const B=D.boat;B.visible=true;B.position.set(x,y,z);const a=Math.atan2(-(x-lerp(34,-3,EASE.io(Math.min(1,u+.02)))),-(z-lerp(136.5,114.4,Math.pow(Math.min(1,u+.02),1.25))));B.yaw=B.yaw==null?a+PI:B.yaw+angDiff(B.yaw,a+PI)*.04;const fy=rev?PI:0;B.rotation.set(Math.sin(t*.8)*.018,B.yaw+fy,Math.sin(t*.63)*.03,'YXZ');
  G.light(x+Math.sin(B.yaw+PI+fy)*3.7,y+2.45,z+Math.cos(B.yaw+PI+fy)*3.7,FIRE,8,0,1.3);if(RD()<.5)G.spark(x+Math.sin(B.yaw)*3.4+(RD()-.5),SEA+.12,z+Math.cos(B.yaw)*3.4+(RD()-.5),Math.sin(B.yaw)*.5,.05,Math.cos(B.yaw)*.5,2.2,.5,[.3,.34,.4],1,{a:.25,gs:1});return B};
const ship=(how,after)=>{const p=G.P,dead=how==='dead',rev=how==='go',quick=rev||how==='back',TT=quick?6.8:dead?10.4:11.4;if(I)I.hide=dead?1:0;D.boat.yaw=null;D.boat.visible=true;D.cargo.visible=!!dead;p.dead=false;p.gone=false;p.state='free';p.reset(rev?-3:34,1,rev?114:142,PI);p.posK=dead?null:()=>[ABOARD,9];
  const put=u=>{const B=boatAt(u,rev),yw=B.yaw+(rev?PI:0),s=Math.sin(yw),c=Math.cos(yw);if(dead){D.cargo.position.set(B.position.x,B.position.y+.5,B.position.z);D.cargo.rotation.copy(B.rotation)}p.state='leap';p.walkThru=1;p.t=0;const x=B.position.x-s*1.0,z=B.position.z-c*1.0,y=B.position.y+.5;p.lp={x0:x,y0:y,z0:z,x1:x,y1:y,z1:z,T:9};p.x=x;p.y=p.ly=y;p.z=z;p.yaw=p.faceT=yw+PI};put(0);
  film({T:TT,skip:1,fade:[[0,quick?.7:1.1,1,0],[TT-1.1,TT-.1,0,1]],end:()=>{p.posK=null;p.walkThru=0;p.state='free';D.boat.visible=D.cargo.visible=false;if(I)I.hide=0;after()},
   shots:quick?(rev?[[0,6.8,[-9,3.4,108,2,.8,118,52],[-7.5,4.4,110,14,3,132,48],lin]]:[[0,6.8,[40.5,2.6,140.5,31,.6,134,52],[35.5,3.4,141.5,25,1.4,127,50],lin]]):[[0,5.2,[40.5,2.6,140.5,31,.6,134,52],[37.5,3.4,140.5,19,.9,127,46],lin],[5.2,6.2,[-13,.8,118.5,12,.3,125,50],[-10.6,1.2,121.4,-2.6,1.1,113.4,46],EASE.io]],
   ev:quick?[]:dead?[[.8,()=>cap1('它当你已经死了。死人，它不拦')],[4.6,()=>cap1('')],[5.6,()=>cap1('棺材上了船，去等一场葬礼')],[9.2,()=>cap1('')]]:[[.8,()=>cap1('它让你出来了。从坟里走出来的人，不多')],[4.8,()=>cap1('')],[5.8,()=>cap1('对岸那座城，三百年没葬过一个人')],[10,()=>cap1('')]],
   tk:t=>put(quick?clamp(t/TT)*.62+(rev?0:.02):clamp(t/TT))})};
const ABOARD=P({w:[-.2,-.62,.12],d:[.08,-.9,.3],lh:[.2,-.62,.1],c:[.04,0,0],hd:[-.06,0,0],fw:.4});
// he has beaten you. he bends down, hears nothing, and lets the lid fall
const lost=()=>{const p=G.P,M=I.M,b=M.bs.dang.a,B=S.box,ty=B.y+.34;I.hide=1;M.fight=false;ui.alive();G.audio.section('off');const L=D.lid;L.visible=true;p.dead=false;p.reset(0,3,219.7,PI);p.state='act';p.aT=99;p.aP=G.PRAY;b.act=true;b.reset(0,3.34,B.z-2.6,0);b.home={x:0,z:B.z-2.6};b.ai.tick=()=>{b.mx=b.mz=0;b.faceT=0};b.still=1;b.posK=()=>[STOOP,5];G.shocks.length=0;G.snapCam();
  L.position.set(1.5,ty+.68,B.z);L.rotation.set(0,0,0);film({T:6.6,skip:1,fade:[[0,1,1,0],[5.5,5.7,0,1],[6.5,6.6,1,1]],end:()=>ship('dead',()=>leave({lost:1})),shots:[[0,6.6,[.05,ty-.5,B.z+.3,.02,7.4,B.z-.86,84],[.02,ty-.5,B.z+.3,-.03,7.0,B.z-.95,80],EASE.io,.9]],
   ev:[[.9,()=>cap1('它低头听了一会儿')],[2.7,()=>{G.sfx&&G.sfx.gate&&G.sfx.gate();cap1('')}],[5.55,()=>{G.sfx&&G.sfx.boom&&G.sfx.boom(p,2);G.shake(.2)}]],
   tk:t=>{const u=EASE.io(clamp((t-2.6)/2.9));L.position.x=1.5*(1-u);b.own.uInk.value=.0+.9*smooth(3,5.4,t)}})};
const STOOP=P({h:[0,-.3,.3],hr:[.3,0,0],c:[.62,0,0],hd:[.35,0,0],w:[-.5,-.5,.5],d:[0,-.6,.8],lh:[.5,-.5,.5],fw:1});
// ---------------------------------------------------------------- the way back. the boat at the coffin-house still knows this island, and so does the beast
let V=null;const HP=()=>G.HUB.pier||[-4,.4,109,PI],moor=(x,z)=>{D.boat.position.set(x,SEA+Math.sin(G.time*1.1)*.05,z);D.boat.rotation.set(0,PI/2+.06,Math.sin(G.time*.63)*.03);G.light(x-3.6,SEA+2.5,z,FIRE,7,0,1);D.cargo.visible=false};
const land=M=>{V={M};S.paint(1);lidDown();dang.back=[34,1,145];EAST.r=1;if(!M.R.boss.dang&&!M.bs.dang)M.mkBoss('dang');M.layWinds();M.seen.add('tomb')};
const away=M=>{V=null;S.paint(0);D.lid.visible=false;const b=M.bs.dang;if(b&&M.B!==b){b.a.remove();delete M.bs.dang}};
// ---------------------------------------------------------------- the rules down here
G.hook('fall',(M,v,by)=>{if(v===M.p&&inside()){M.deadT=0;M.ctx=null;G.setLock(null);if(M.fight){M.hold=1;G.audio.section('off');I.lose=1.7;return true}
    const m=by&&by.lm;G.audio.section('off');ui.dead(by,0,m);$('dead').querySelector('small').textContent=G.words('点一下，长明灯会把你照醒');return true}
  return null});
// The horn travels with the wearer. Only the tutorial's fall is local to the tomb.
G.hook('fall',(M,v)=>{
  if(v===M.p&&!M.rush&&worn(M.R)&&!(M.R.inq&&M.R.inq.h)){const p=v;M.R.inq=Object.assign(M.R.inq||{},{h:1});G.after(.01,()=>{});p.dead=false;p.state='down';p.prn=0;p.dT=1.5;p.t=0;p.inv=2.6;p.hp=Math.max(1,Math.round(p.hpM*.35));G.slow(.25,1);G.shake(.4);G.ringFx(p.x,p.y,p.z,.3,6,1.1,[1.9,1.2,.45],1.2);G.light(p.x,p.y+1,p.z,[2.2,1.4,.5],10,1.4,2);G.flakes(p.x,p.y+.6,p.z,26,0,0,2.6,1,p.y+.03);ui.word('断角碎了');for(const b of Object.values(M.bs))if(b.a.state==='free'&&b.a.ai.cd!=null)b.a.ai.cd=Math.max(b.a.ai.cd,1.6);M.save();return true}
  return null},'*');
const mend=M=>{if(M.R.inq)M.R.inq.h=0};G.hook('rest',mend,'*');G.hook('respawn',mend,'*');
G.hook('respawn',M=>{if(!inside())return;minds();armSled();I.once={};M.p.res=Math.max(M.p.res,I.q.l>1?100:0)});
G.hook('down',(M,id)=>{if(id!=='dang')return;const a=M.bs.dang.a;if(I)(I.q.les||(I.q.les={})).ul=1;G.after(2.9,()=>{if(G.run!==M)return;M.take({k:'tomb_horn',it:'duanjiao',x:a.x,y:a.y,z:a.z});M.p.heals=M.p.healM});if(I)G.after(7.4,()=>tell('右边石阶下面停着一条船',7))});
G.hook('look',(M,p,act,nr)=>{if(M.rush)return null;if(!inside()){if(!G.introDone(M.R))return null;const h=HP();if(p.z>121)return nr({x:34,y:1,z:142.4},2.6)?{k:'boat',n:'坐船回去',f:act(()=>ship('back',()=>{const q=HP();if(G.ground(q[0],q[2],q[1],1,1)==null){G.toHub(M);return}p.reset(...q);p.safe={x:p.x,y:p.y,z:p.z};G.snapCam();ui.black()}),G.REACH,.6,{x:34,z:137})}:null;if(!nr({x:h[0],y:h[1],z:h[2]-.4},2.6))return null;return G.boatLock.look(M,act)||{k:'boat',n:M.R.boss.dang?'坐船去空冢':'回空冢找它',f:act(()=>ship('go',()=>{p.reset(34,1,143.4,-PI/2);p.safe={x:p.x,y:p.y,z:p.z};G.snapCam();ui.black();land(M)}),G.REACH,.6,{x:h[0],z:h[2]+6})}}if(!M.R.boss.dang)return null;const b={x:34,y:1,z:142.4};return nr(b,2.6)?{k:'boat',n:'上船',f:act(()=>ship('win',()=>leave({})),G.REACH,.6,{x:34,z:137})}:null});
G.hook('tick',(M,dt)=>{if(inside()&&M===I.M&&M.fight&&!I.shut){I.shut=1;/* nobody else follows him out onto the round. whoever tried goes back to where he stood */for(const t in I.foes){const a=I.foes[t].a;if(!a||a.dead)continue;const h=a.home;a.reset(h.x,a.y0??G.ground(h.x,h.z,h.y??a.y,9,9)??a.y,h.z,a.homeYaw);a.ai.reset();if(t==='bear')a.ai.on=0;a.still=1;a.act=false}}
  if(!inside()&&!M.rush&&!C&&!(G.cine()&&G.cine().boat)&&M.R.intro!==1){const on=M.p.z>121;if(on&&!V)land(M);else if(!on&&V&&!M.p.dead)away(M)}if(!inside()||M!==I.M)return;const p=M.p,q=I.q;I.t+=dt;brickTick(dt);if(C)return;
  if(I.lose>0&&(I.lose-=dt)<=0){lost();return}if(p.dead)return;breath(p);
  if(p.state!=='evade'&&p.state!=='free'){/* what the skill was answered with */const s=p.state;if(s==='exec')I.c.ok=1}if(p.cnt>1||p.orb>0||p.gT>0)I.c.ok=1;
  // Jiang's lesson asks for a pull. A hook may hit someone else or find no landing.
  const ward=I.foes.ward.a;
  if(p.id==='jiang'&&!q.les?.sk&&p.cnt>0&&ward?.state==='leap'&&ward.lastBy===p){
    (q.les||(q.les={})).sk=1;I.pullTo=G.time+p.cnt
  }
  // lamps, each with somebody's oil in it
  for(let i=1;i<3;i++)if(!I.lit[i]){const l=S.lamps[i];if(p.z<l.z+1.4&&Math.abs(p.y-l.y)<1.2){I.lit[i]=1;q.l=i;p.hp=p.hpM;p.heals=p.healM;G.sfx&&G.sfx.flare&&G.sfx.flare(p,.5);G.ringFx(l.x,l.y,l.z,.3,4,1.1,FIRE,.4);G.light(l.x,l.y+1.5,l.z,FIRE,9,1.2,2.4);ui.toast(i===1?'长明灯亮了。倒下会在灯下醒来':'长明灯亮了');M.save()}}
  // the wall across the way out
  if((q.seal||0)<6&&Math.abs(p.y-5.5)<4){if(I.wz>S.seal.z&&p.z<S.seal.z+.86)p.z=S.seal.z+.86;/* a leap or a dash is stopped by it as well */I.wz=p.z}
  if((q.seal||0)<6&&p.state==='atk'&&I.sw!==p.atkN){const[f]=p.phase(),far=p.id==='zhu'?9:p.M.L[0].re+1.1;if(f===1&&p.z-S.seal.z<far&&p.z>S.seal.z&&Math.abs(p.x)<2.6&&Math.cos(p.yaw-PI)>.4&&Math.abs(p.y-5.5)<1){I.sw=p.atkN;strike(I,p.tag==='H2'||p.tag==='U'?6:p.tag==='H'?3:p.tag==='K'?2:1)}}
  // the coffin on the slope
  const s=I.sl,b=I.foes.bear.a;if(!s.done){if(!s.on&&!s.gone&&p.z<174.6&&p.z>163&&b){s.on=1;b.ai.sh=.8;G.sfx&&G.sfx.rage&&G.sfx.tele&&G.sfx.tele(b);G.slow(.45,.5)}
    if(s.on){s.v=Math.min(10.5,s.v+dt*(s.z<S.ramp[1]?5:6.4));s.z+=s.v*dt;const y=s.z<S.ramp[1]?10:s.z>S.ramp[0]?5.5:S.rampY(s.z),m=D.sled;m.position.set(Math.sin(s.z*.9)*.08,y+.04,s.z);m.rotation.set(0,PI/2+Math.sin(s.z*.7)*.05,s.z<S.ramp[1]?0:s.z>S.ramp[0]?0:Math.atan2(4.5,18));
      if(RD()<dt*50)G.dust(m.position.x+(RD()-.5)*2.6,y,s.z-.6,1,1.2,.8);if(RD()<dt*30)G.spark((RD()-.5)*2.6,y+.1,s.z,(RD()-.5)*2,1.5,-1,.4,.07,[2.2,1.3,.5],0,{g:8});G.shakeAt({x:0,z:s.z},.1);
      if(!s.hit&&Math.abs(p.x)<2.05&&Math.abs(p.z-s.z)<.95&&Math.abs(p.y-y)<1.4){const r=p.hurt(26,60,null,0,1,{kd:1});if(r===1)s.hit=1;else if(r===2&&!s.k){s.k=1;ui.word('险避')}}
      if(s.z>S.ramp[0]+1.1||s.z>179&&(q.seal||0)<6){s.on=0;s.gone=1;s.done=1;m.visible=false;G.burst(0,6.2,s.z,40,6,[.32,.22,.18],{life:1.2,size:.3,kind:1,a:1,g:11,up:2});G.dust(0,5.6,s.z,18,4,1.6);G.shake(.45);G.sfx&&G.sfx.smash&&G.sfx.smash(m.position)}}}
  if(s.done&&!I.once.res&&b&&!b.dead&&b.ai.on&&hyp(p.x-b.x,p.z-b.z)<11){I.once.res=1;if(!(q.les&&q.les.ul))p.res=100}
  if(M.fight&&!I.once.boss){I.once.boss=1}});
G.hook('prop',(M,dt)=>{if(!M||M.rush||!D)return;const p=M.p;if(!inside()){if(C||G.cine()&&G.cine().boat)return;const h=HP(),sea=G.introDone(M.R),far=p.z<121;D.boat.visible=sea&&(far?p.z>78:1);if(D.boat.visible){moor(far?h[0]:34,far?h[2]+5.1:137.6)}if(!V)return}
  D.tub.visible=inside()||!!V;
  if(I&&I.hide){p.mesh.visible=false;if(p.ghost)p.ghost.visible=false;if(p.cape)p.cape.mesh.visible=false}
  for(let i=0;i<3;i++)if(V||I.lit[i]){const l=S.lamps[i];if(hyp(l.x-p.x,l.z-p.z)>34)continue;const f=1+.08*Math.sin(G.time*9+i)+.05*Math.sin(G.time*23);G.light(l.x*.92,l.y+1.65,l.z,FIRE,10,0,1.45*f);G.spark(l.x,l.y+1.42,l.z,0,0,0,.05,.5*f,[2.2,1.1,.35],2);G.spark(l.x,l.y+1.42,l.z,0,0,0,.05,.22,[2.4,1.9,1],0);if(RD()<dt*6)G.spark(l.x+(RD()-.5)*.1,l.y+1.5,l.z+(RD()-.5)*.1,0,.8,0,.9,.06,[2,1,.35],0)}
  if(I&&M.R.boss.dang&&!C){D.boat.visible=true;moor(34,137.6)}});
}
