// 悬关, the part that moves: the coffin on the chain, the boat, the cable, who waits where, and three pieces of bad manners.
// every trap here can be read beforehand: ropes that go into the water, one box too many, a road already broken once
'use strict';
{
const T=THREE,W=G.WELL,PL=G.XPLAY={},RD=Math.random,hx=hex;
const dead=p=>!p||p.dead||p.gone;
// ---------------------------------------------------------------- things to carry
Object.assign(G.ITEMS,{
 chanma:{slot:'arm',n:'缠麻',w:2,po:14,dmg:-.03,d:'守桥人缠在篙上的麻，手汗浸得发黑。出手的时候不容易被打断'},
 suoyi:{slot:'body',n:'蓑衣',w:6,dr:.07,po:7,rg:.15,d:'纤夫下水前脱在岸上的。没有人回来穿。体力恢复快一成半'},
 niufen:{slot:'ring',n:'石牛粪',w:5,sl:.35,d:'都说这头石牛屙金子，有人为它修了一条进山的路。抬回去一看，是石头。遗声多得三成半，重也是真的重'},
 xuansheng:{slot:'ring',n:'半截悬绳',w:0,stk:.18,d:'吊棺材的绳，断口很齐，不是磨断的。体力多近两成'},
 duanlian:{slot:'ring',n:'断链环',w:4,ram:.14,po:8,d:'五个人拉过的铁链，最后只有一个人还握着。蓄满的重击更狠，挨打不容易晃'}});
for(const k of['chanma','suoyi','niufen','xuansheng','duanlian'])G.ITEMS[k].id=k;
Object.assign(G.ICOND||{},{
 chanma:[['s','#7f8a5c',8,'M14 55L50 9'],['s','#b9ab8a',9.5,'M22 45L38 25'],['k',1.3,'M19 41L28 46M22 37L31 42M25 33L34 38M28 29L37 34M31 25L40 30M34 21L43 26'],['s','#b9ab8a',3,'M23 45C30 50 28 56 35 57'],['f','#3f4651','M46 14L54 4L56 13Z']],
 suoyi:[['f','#9a7032','M24 12L40 12L52 30L48 55H16L12 30Z'],['f','#cf9f4a','M24 12L32 12L31 55H16L12 30Z'],['k',1.5,'M24 14L16 32M29 14L23 34M35 14L40 34M40 14L48 32M15 33L14 52M22 36L20 54M29 34L29 54M36 34L37 54M43 34L45 53'],['s','#b9ab8a',2.8,'M22 15C28 19 36 19 42 15'],['g',1.5,'M13 32C24 37 40 37 51 32']],
 niufen:[['f','#626a78','M10 49C10 41 18 39 20 38C18 30 26 28 28 26C27 19 34 14 38 15C36 20 42 21 41 27C49 28 48 35 45 38C54 40 55 48 53 51C44 56 18 56 10 49Z'],['f','#3f4651','M41 27C49 28 48 35 45 38C54 40 55 48 53 51C48 54 40 55 34 55C46 48 38 40 41 27Z'],['k',1.7,'M20 38C28 42 38 42 45 38M28 26C32 29 38 29 41 27'],['f','#cf9f4a','M17 46L22 43L25 48L19 50Z'],['f','#cf9f4a','M32 32L36 31L36 35Z']],
 xuansheng:[['s','#b9ab8a',7,'M20 7C20 19 31 21 31 31C31 40 20 41 20 48C20 55 31 57 36 52'],['k',1.3,'M17 13L24 14M21 20L28 19M27 27L35 27M27 35L34 38M18 43L25 45M20 51L27 50'],['s','#9a7032',2.4,'M36 52L46 47M36 52L47 53M36 52L44 58']],
 duanlian:[['s','#626a78',6.5,'M18 13C9 16 9 30 18 33C27 30 27 16 18 13Z'],['s','#3f4651',6.5,'M27 28L42 40'],['s','#626a78',6.5,'M47 33C57 37 57 51 47 54C41 53 37 47 38 42'],['g',1.6,'M14 18C12 22 12 25 14 29'],['f','#7c2718','M36 40L41 36L42 42Z']]});
// ---------------------------------------------------------------- who waits, and what lies about
const NP='纤夫',BP='背棺人';
G.CAST=G.CAST||{};G.CAST.xuan={foes:[
 // the shoal: three more come up behind whoever goes to look at the boxes
 ['husk',25.4,-.6,33.4,.5,{n:NP}],
 ['husk',22.2,-.6,39.6,PI,{n:NP,ph:'climb',from:[21.2,43.2],at:[25,35.6,3.3]}],['husk',26.4,-.6,39.4,PI,{n:NP,ph:'climb',from:[26.6,43.2],at:[25,35.6,3.3],wt:.5}],['husk',28.6,-.6,36.8,-PI/2,{n:NP,ph:'climb',from:[31.9,37],at:[25,35.6,3.3],wt:1.3}],
 ['drum',22.6,4,16.4,0,{n:'守龛的鼓甲',hpK:1.15}],['husk',26,4,20,.4,{n:NP}],
 ['husk',2,11,12.6,.5,{n:NP}],
 // the village above: they do not expect anybody from this side
 ['husk',-19.4,8,14,1.6,{n:NP}],['bearer',-23.6,8,17,.4,{n:BP}],['hound',-20.6,3,30.2,2.6],['piper',-25.6,3,33.8,2.2],['husk',-21,3,34.4,1.2,{n:NP}],
 // the hanging road
 ['bearer',12.4,13.6,9.9,PI/2,{n:BP,hpK:.8}],['piper',24.6,16,8.2,-.8],['husk',8.4,20,2.6,1.2,{n:NP}],['hound',-3.4,21.8,-.1,1.6],
 // four boxes against the back wall of the rest house. one of them has feet
 ['bearer',-18.98,24,-4.1,PI,{n:BP,ph:'stand',at:[-19.2,-2,2.35],wt:.25,first:0,once:'inn'}],
 ['guard',3.8,28,-7.4,.4],
 ['gao',0,28,5.4,0,{n:'守桥人',once:'gao',it:'chanma',hpK:1}],
 ['guard',4.4,30,-24.6,.3],['guard',-4.6,30,-21,.5],['piper',-21,30,-27.6,1.2]],
 // the little light in the rest house is what brings anybody within his reach
 loot:[{k:'x_suo',it:'suoyi',x:28.2,y:-.6,z:32.7,c:-PI/2},{k:'x_kan',it:'xuansheng',x:-24.8,y:8,z:13.7,c:PI/2},{k:'x_pai',n:60,x:-20.6,y:24,z:.2},{k:'x_niu',it:'niufen',x:6.4,y:30,z:-22.9},{k:'x_lian',it:'duanlian',x:-6.6,y:33,z:-58.4,c:.5,b:'ding'}]};
// ---------------------------------------------------------------- one mind for whoever is not where he seems to be
class Lurk extends G.MonBrain{
  constructor(a,o){super(a);this.o=o;this.set()}
  reset(){super.reset();if(this.o)this.set()}
  set(){const a=this.a,o=this.o;this.up=0;this.go=0;a.hid=1;a.trap=1;if(o.ph==='climb'){a.hide=1;a.x=o.from[0];a.z=o.from[1];a.y=-2.6}}
  notice(p){if(!this.a.hid)super.notice(p)}
  wake(by){const a=this.a,o=this.o,p=G.P;if(!a.hid)return;a.hid=a.trap=0;this.up=1;this.tg=p;this.cd=.2;G.sfx&&G.sfx.aggro(a);
    if(o.ph==='climb'){const h=a.home;a.hide=0;a.state='leap';a.t=0;a.walkThru=0;a.lp={x0:a.x,y0:-1.9,z0:a.z,x1:h.x,y1:h.y,z1:h.z,T:.62,hy:1.5};a.yaw=Math.atan2(h.x-a.x,h.z-a.z);for(let i=0;i<22;i++)G.spark(a.x+(RD()-.5)*.9,-.9,a.z+(RD()-.5)*.9,(RD()-.5)*2.4,2+RD()*3.4,(RD()-.5)*2.4,.7+RD()*.3,.12+RD()*.14,[.42,.52,.56],1,{g:10,a:.7});G.ringFx(a.x,-1.1,a.z,.3,2.6,.7,[.5,.65,.7],.3);this.react=.25}
    else{this.react=by==='hit'?.1:0;this.turn=1}}
  tick(dt){const a=this.a,o=this.o,p=G.P;
    if(a.hid){a.mx=a.mz=0;a.faceT=null;a.yaw=a.homeYaw;a.po=0;
      if(o.ph==='climb'){a.hide=1;if((this.bb=(this.bb??RD()*2)-dt)<0){this.bb=1.5+RD()*1.6;if(p&&hyp(p.x-a.x,p.z-a.z)<20){G.ringFx(a.x+(RD()-.5)*.6,-1.12,a.z-.4+(RD()-.5)*.5,.12,1.1,1.5,[.4,.5,.55],.1);for(let i=0;i<4;i++)G.spark(a.x+(RD()-.5)*.5,-1.1,a.z-.4+(RD()-.5)*.5,0,.35+RD()*.4,0,.7,.06,[.6,.7,.72],1,{a:.6,dr:.4})}}}
      if(dead(p))return;const d=hyp(p.x-o.at[0],p.z-o.at[1]);if(d<o.at[2]&&Math.abs(p.y-a.home.y)<1.6&&p.state!=='leap'){if((this.go+=dt)>(o.wt||0))this.wake()}else this.go=0;return}
    if(this.turn&&a.state==='free'&&p){a.faceT=Math.atan2(p.x-a.x,p.z-a.z);a.mx=a.mz=0;if(Math.abs(angDiff(a.yaw,a.faceT))<.5){this.turn=0;a.begin(a.M.L[o.first??0],'L');this.cd=1.2}return}
    super.tick(dt)}
}
const rig=M=>{if(M.rush)return;for(const f of M.foes){const a=f.a;if(a&&f.o.ph&&!(a.ai instanceof Lurk))a.ai=new Lurk(a,f.o)}};
G.hook('run',rig,'xuan');G.hook('tick',rig,'xuan');
// a passage of arms with a pole that long: he keeps you at the end of it, and turns it end for end when you get inside
G.MINDS.gao=class extends G.MonBrain{pickM(d,r){const L=this.a.M.L,e=d-r;if(e<1.5)return L[RD()<.6?3:4];if(e>3.4)return L[0];return L[[0,1,2,1][RD()*4|0]]}
  tick(dt){const a=this.a,p=G.P;if(a.leash==null)a.leash=17;super.tick(dt);
    // a pole on the planks before every fight, so that nobody can say they were not told
    if(this.tg&&!this.said){this.said=1;G.sfx&&G.sfx.knock&&G.sfx.knock(a);G.ringFx(a.x,a.y,a.z,.3,3,.5,[1.2,.9,.5],.3)}if(!this.tg)this.said=0;
    if(a.state==='free'&&this.q2){const i=this.q2;this.q2=0;if(p&&hyp(p.x-a.x,p.z-a.z)<5.4)a.begin(a.M.L[i],'L')}else if(a.state==='atk'&&a.mv===a.M.L[1]&&!this.ch){this.ch=1;this.q2=RD()<.55?2:0}if(a.state!=='atk')this.ch=0}};
// ---------------------------------------------------------------- the coffin on its chain
const LF=PL.lift={y:0,to:0,v:0,on:0},Yp=()=>W.Y;
const chainBox=(c,op)=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;G.xBox(k,2.4,c,op);for(const s of[-1,1])for(const e of[-1,1])k.tube([[s*.5,.6,e*.95],[s*.12,2.3,e*.1]],.028,4,0x4b515c,6);k.lathe(0,2.24,0,[[.02,0],[.12,.03],[.12,.12],[.02,.15]],8,0x353a44,6);if(op)for(const z of[-.7,.1])k.box(0,.05,z,.62,.05,.5,0xb8a98a,7,{j:.08});return k.single.geo()};
const FALL=PL.fall=[{x:16.4,y:0,z:3.72,a:.6,h:5.6},{x:-8.2,y:0,z:-.55,a:1.4,h:5.6}];
G.hook('props',sc=>{const add=(g,cast=1)=>{const m=new T.Mesh(g,G.fadeMat());m.castShadow=!!cast;m.receiveShadow=true;sc.add(m);return m};
  LF.a=add(chainBox(0x5a3f33,1));LF.b=add(chainBox(0x33251f,0));{const link=()=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;k.tube([[0,0,0],[0,.5,0],[0,1,0]],.035,5,0x4b515c,6);return k.single.geo()};LF.ca=add(link());LF.cb=add(link())}
  LF.ob=W.Y.map(y=>[-.7,0,.7].map(d=>{const o=G.addOb(W.x,y,W.z+d,.55,1.2);o.r=-9;return o}));
  // a box that is still up there, on what is left of its rope. and the one that is not
  for(const f of FALL){f.y=G.ground(f.x,f.z,f.gy??20,6,6);const k=new G.Kit();k.single=new G.Buf();k.vox=false;G.xBox(k,2.3,0x3b2c26,0);f.m=add(k.single.geo());f.m.position.set(f.x,f.y+f.h,f.z);f.m.rotation.y=f.a;
    const r=new G.Kit();r.single=new G.Buf();r.vox=false;r.tube([[0,.95,0],[.02,1.8,0],[0,2.9,0]],.035,5,0xa89a78,4);for(let i=0;i<5;i++){const a=i*1.3;r.tube([[0,1.7+i*.12,0],[Math.cos(a)*.16,1.62+i*.1,Math.sin(a)*.16]],.012,4,0xa89a78,4)}for(const s of[-1,1])r.tube([[0,.95,0],[s*.1,.5,s*.8],[s*.4,.1,s*.8]],.03,4,0xa89a78,4);f.r=add(r.single.geo());f.r.position.copy(f.m.position);f.r.rotation.y=f.a;
    const q=new G.Kit();q.single=new G.Buf();q.vox=false;const Q=RNG((f.x*7|0)+90);for(let i=0;i<9;i++)q.at((Q()-.5)*2,.03+.03*i,(Q()-.5)*2.2,Q()*6,()=>q.box(0,0,0,.24+Q()*.3,.06,.7+Q()*1.3,[0x3b2c26,0x4a3629,0x5a4638][i%3],4,{j:.1}));f.d=add(q.single.geo());f.d.position.set(f.x,f.y,f.z);f.d.visible=false;
    }
  // the seat under the cable, and the boat
  {const k=new G.Kit();k.single=new G.Buf();k.vox=false;k.box(0,-.1,0,1.5,.1,.9,0x7c6350,4);k.box(0,-.16,0,1.6,.08,.16,0x353a44,6);for(const s of[-1,1])k.tube([[s*.7,-.05,0],[s*.5,2.2,0],[0,3.9,0]],.03,5,0xa89a78,4);k.lathe(0,3.8,0,[[.03,0],[.2,.05],[.2,.2],[.03,.25]],8,0x353a44,6);PL.seat=add(k.single.geo());PL.seat.position.set(-38.1,30,-25)}
  PL.boat=add(skiff());PL.boat.position.set(-3.9,-1.88,58.6);PL.boat.rotation.y=.05;G.hulls=G.hulls.filter(h=>h.m.parent&&h.m!==PL.boat);G.hulls.push({m:PL.boat,l:2.75,w:.66});PL.boat.material.uniforms.uFogY={value:-4.6}},'xuan');
function skiff(){const k=new G.Kit();k.single=new G.Buf();k.vox=false;const n=9,A=[];for(let i=0;i<=n;i++){const t=i/n*2-1,w=.82*Math.pow(1-Math.abs(t)**2.6,.6)+.04;A.push([t*3.1,w,.32*t*t])}const c=hx(0x4a3629),c2=hx(0x7c6350);for(let i=0;i<n;i++){const[a,b]=[A[i],A[i+1]];for(const s of[-1,1]){const P=[[s*a[1]*.7,a[2]-.1,a[0]],[s*b[1]*.7,b[2]-.1,b[0]],[s*b[1],b[2]+.42,b[0]],[s*a[1],a[2]+.42,a[0]]];s>0?k.quad(P[1],P[0],P[3],P[2],c,4):k.quad(...P,c,4);const I=P.map(p=>[p[0]*.93,p[1]+.02,p[2]]);s>0?k.quad(...I,c2,4):k.quad(I[1],I[0],I[3],I[2],c2,4)}/* the floor lies clear of the water, or the sea, one flat sheet, stands inside her */const f=q=>{const y=Math.max(q[2],.22),x=q[1]*(.7+(y-q[2])*.5);return[x,y,q[0]]},[x,y,z]=f(a),[u,v,w]=f(b);k.quad([-x,y,z],[x,y,z],[u,v,w],[-u,v,w],c2,4);k.quad([-u,v,w],[u,v,w],[x,y,z],[-x,y,z],c2,4)}
  for(const z of[-1.3,.2,1.6])k.box(0,.33,z,1.3,.07,.3,0x5e4636,4);k.tube([[.5,.1,2],[.9,2.4,1.4],[1.1,4.4,.9]],.035,5,0x7f8a5c,4);k.tube([[0,.6,2.9],[0,1.9,2.95]],.035,5,0x4a3629,4);k.lathe(0,1.5,2.7,[[.06,0],[.15,.05],[.17,.17],[.15,.3],[.06,.35]],8,0xd98a45,8,{cap:false});return k.single.geo()}
const ch=(M,i)=>M.R.doors['lift'+i];
const lvl=()=>W.Y.findIndex(y=>Math.abs(y-LF.y)<.05);
const send=i=>{LF.to=W.Y[i];LF.on=1;LF.sn=0;G.sfx&&G.sfx.gate()};
G.hook('leave',()=>{PL.cable=PL.dn=LF.on=LF.ph=0;if(G.XDEN)G.XDEN.hop=0;document.body.classList.remove('ride','hop')},'xuan');
G.hook('run',M=>{LF.y=LF.to=ch(M,1)||ch(M,2)?0:19.5;LF.v=0;LF.ph=0;for(const f of FALL)f.t=f.done=0},'xuan');
const lay=M=>{if(LF.ph)LF.ph=0;for(const f of FALL)f.t=f.done=0;if(ch(M,1)||ch(M,2)){LF.y=LF.to=0;LF.v=0}};G.hook('rest',lay,'xuan');G.hook('respawn',lay,'xuan');
// ---------------------------------------------------------------- what the round button offers
const leap=(p,x,y,z,o={})=>{p.state='leap';p.lp={x0:p.x,y0:p.y,z0:p.z,x1:x,y1:y,z1:z,T:o.T||.5,hy:o.hy??.7,ease:o.ease||0,sag:o.sag||0};p.t=0;p.walkThru=o.w?1:0;if(o.yaw!=null)p.yaw=o.yaw};
PL.road=(M,p,act,nr)=>{if(M.rush)return null;const R=M.R;
  if(G.city==='que'){
    if(nr({x:-6.7,y:.4,z:109},1.5)){if(!R.boss.mu)return{k:'boat',n:'风太大，船撑不出去',f:null};return{k:'boat',n:'撑船去悬关',f:act(()=>{G.sfx&&G.sfx.draft(p);G.travel('xuan',[0,0,57.4,PI])},G.REACH,.7,{x:-9.4,z:106.6})}}
    if(nr({x:16.8,y:22,z:-18.6},2.2)){if(!R.doors.cable)return{k:'bask',n:'索道那头没有放下来',f:null};return{k:'bask',n:'坐索道去悬关',f:act(()=>G.travel('xuan',[-23.6,30,-25,PI/2]),G.REACH,.7,{x:20,z:-19.4})}}
    return null}
  if(G.city!=='xuan')return null;
  if(nr({x:-2,y:0,z:58},1.9))return{k:'boat',n:'撑船回义庄',f:act(()=>G.travel('que',[-5.2,.4,108.2,PI]),G.REACH,.7,{x:-4,z:58.6})};
  if(nr({x:-35,y:30,z:-25},2))return{k:'bask',n:R.doors.cable?'坐索道去阕城':'放下索道',f:act(()=>{if(!R.doors.cable){R.doors.cable=1;G.sfx&&G.sfx.gate();G.ui.toast('索道通了，那头是百衣堂的屋顶');M.save();return}
    PL.cable=1;M.riding=1;G.setLock(null);G.sfx&&G.sfx.gate();p.x=-37.6;p.y=30;p.z=-25;p.yaw=-PI/2;p.vx=p.vz=0;leap(p,-57,29.2,-23.2,{T:4.6,ease:1,w:1,yaw:-PI/2})},G.REACH,.7,{x:-39,z:-25})};
  const L=lvl(),i=Math.abs(p.y)<1?0:Math.abs(p.y-11)<1?1:Math.abs(p.y-28)<1?2:-1;if(i<0||LF.ph)return null;
  const bd=W.off[i],wn=i===0?{x:2.3,y:0,z:27}:i===1?{x:3,y:11,z:18.2}:{x:2.35,y:28,z:19.4};
  if(nr({x:bd[0],y:W.Y[i],z:bd[1]},1.6)&&L===i){const up=i===0?ch(M,2)?2:1:0;return{k:'lift',n:up>i?'坐进棺材，上去':'坐进棺材，下去',f:()=>{if(p.state!=='free')return;LF.ph=1;LF.dst=up;G.setLock(null);leap(p,W.x,LF.y+.1,W.z,{T:.46,yaw:i?0:PI})}}}
  if(nr(wn,1.9)){if(i===0){if(!ch(M,1)&&!ch(M,2))return{k:'lift',n:'敲木架',f:act(()=>{G.sfx&&G.sfx.knock&&G.sfx.knock(p);G.ui.toast('上面没人应。绞盘还锁着')},G.REACH,.5,{x:2.6,z:27})};if(L===0||LF.on)return null;return{k:'lift',n:'敲木架，叫棺材下来',f:act(()=>{G.sfx&&G.sfx.knock&&G.sfx.knock(p);G.after(.35,()=>send(0))},G.REACH,.5,{x:2.6,z:27})}}
    if(!ch(M,i))return{k:'lift',n:'松开绞盘',f:act(()=>{R.doors['lift'+i]=1;G.ui.toast(i===1?'棺井通了归渡':'棺井一直通到崖顶了');send(i);M.save()},G.REACH,.8,wn)};
    if(L!==i&&!LF.on)return{k:'lift',n:'摇绞盘，叫棺材过来',f:act(()=>send(i),G.REACH,.6,wn)}}
  return null};
// ---------------------------------------------------------------- every frame
G.hook('tick',(M,dt)=>{const p=M.p;if(M.rush)return;
  if(PL.cable){PL.seat.position.set(p.x,p.y-.02,p.z);PL.seat.rotation.y=PI/2;if(p.state!=='leap'||p.t>4.1){PL.cable=0;M.riding=0;p.walkThru=0;G.travel('que',[17,22,-18.4,-PI/2]);return}}
  // at the end of the plank the eyes go down by themselves, once each time. the thumb can lift them again
  {const on=!PL.cable&&p.x<-31.6&&Math.abs(p.z+25)<1.6&&Math.abs(p.y-30)<1;if(!on)PL.dn=0;else if((PL.dn=PL.dn||0)<1&&!p.lock){const a=PL.dn;PL.dn=Math.min(1,a+dt/1.3);G.look(0,(smooth(0,1,PL.dn)-smooth(0,1,a))*110)}}
  // the coffin
  const d=LF.to-LF.y;if(LF.on){const vm=6.2,a=Math.abs(d);LF.v=Math.min(vm,LF.v+dt*4,Math.sqrt(2*3.4*a)+.25);if(a<.03||LF.v*dt>=a){LF.y=LF.to;LF.v=0;LF.on=0;G.shakeAt({x:W.x,y:LF.y,z:W.z},.2);G.sfx&&G.sfx.thump({x:W.x,y:LF.y,z:W.z,s:1.3},1);for(let i=0;i<8;i++)G.spark(W.x+(RD()-.5),LF.y,W.z+(RD()-.5)*2,(RD()-.5),-.4-RD(),(RD()-.5),.7,.12,[.4,.36,.3],1,{a:.6})}else LF.y+=Math.sign(d)*LF.v*dt;if((LF.sn-=dt)<0){LF.sn=.42;if(p&&hyp(p.x-W.x,p.z-W.z)<26)G.sfx&&G.sfx.thump({x:W.x,y:LF.y,z:W.z,s:.7})}}
  const on=lvl();for(let i=0;i<3;i++)for(const o of LF.ob[i])o.r=on===i&&!LF.ph?.55:-9;
  if(LF.ph===1&&p.state!=='leap'){LF.ph=2;send(LF.dst)}
  if(LF.ph===2){const y=LF.y+.1;M.riding=1;if(!LF.on){LF.ph=3;M.riding=0;const o=W.off[LF.dst];leap(p,o[0],G.ground(o[0],o[1],W.Y[LF.dst],1,1)??W.Y[LF.dst],o[1],{T:.5,yaw:LF.dst?PI:0})}else{p.state='leap';p.walkThru=1;p.lp={x0:W.x,y0:y,z0:W.z,x1:W.x,y1:y,z1:W.z-.001,T:9,sag:0};p.t=.01;p.x=W.x;p.z=W.z;p.y=y;p.air=0}}
  if(LF.ph===3&&p.state!=='leap'){LF.ph=0;p.walkThru=0}
  if(p.dead&&LF.ph)LF.ph=0;
  // the box over the road
  for(const f of FALL){if(f.done)continue;if(!f.t){if(dead(p)||p.state==='leap')continue;const l=hyp(p.x-f.x,p.z-f.z);if(l<9&&RD()<dt*2.2)G.spark(f.x+(RD()-.5)*.8,f.y+f.h,f.z+(RD()-.5)*.8,0,-.6,0,2.2,.08,[.5,.45,.38],1,{a:.7,g:1.6});if(l<3.3&&Math.abs(p.y-f.y)<2.6){f.t=.001;G.sfx&&G.sfx.crack&&G.sfx.crack({x:f.x,y:f.y+3,z:f.z,s:1})}continue}
    f.t+=dt;const q=f.t-.16;f.dy=q>0?.5*30*q*q:0;if(f.dy>=f.h){f.done=1;G.shakeAt(f,.5);G.sfx&&G.sfx.smash&&G.sfx.smash({x:f.x,y:f.y,z:f.z,s:1.2});G.dust(f.x,f.y,f.z,14,3,.9);G.ringFx(f.x,f.y,f.z,.3,2.4,.4,[1.3,1,.6],.5);for(let i=0;i<26;i++)G.spark(f.x+(RD()-.5)*.8,f.y+.3,f.z+(RD()-.5)*1.4,(RD()-.5)*6,1.5+RD()*4,(RD()-.5)*6,.8,.1+RD()*.16,[.3,.22,.17],1,{g:12,a:.95,fl:f.y+.03});
      for(const o of G.actors){if(o.dead||o.gone||o.hid||Math.abs(o.y-f.y)>1.8)continue;const dx=o.x-f.x,dz=o.z-f.z,l=hyp(dx,dz);if(l>1.45+o.r)continue;if(o.isP&&o.inv>0)continue;o.hurt(o.isP?40:110,o.isP?60:200,o.isP?null:p,dx/(l||1),dz/(l||1),{shock:1})}}}
},'xuan');
G.hook('prop',(M,dt)=>{if(!LF.a)return;const a=LF.a,b=LF.b,T0=34.4,y=LF.y,yb=28-Math.min(28,y)+.0,sw=Math.sin(G.time*1.3)*.02;a.position.set(W.x,y,W.z);a.rotation.z=sw;b.position.set(W.x2,yb,W.z);b.rotation.z=-sw;for(const[c,x,q]of[[LF.ca,W.x,y],[LF.cb,W.x2,yb]]){c.position.set(x,q+2.3,W.z);c.scale.y=Math.max(.1,T0-q-2.3)}
  for(const f of FALL){f.m.visible=!f.done;f.d.visible=!!f.done;if(!f.done){f.m.position.y=f.y+f.h-(f.t?f.dy||0:0);const w=f.t?.12*Math.sin(f.t*40):.035*Math.sin(G.time*.9+f.x);f.m.rotation.z=f.r.rotation.z=w;
    // while it still hangs it thins out when it is between the lens and you, or it blacks the whole picture out
    const c=G.cam.position,p=M&&M.p,A=p?[p.x-c.x,p.y+1-c.y,p.z-c.z]:[0,0,0],B=[f.x-c.x,f.m.position.y+.5-c.y,f.z-c.z],t=clamp((A[0]*B[0]+A[1]*B[1]+A[2]*B[2])/(A[0]**2+A[1]**2+A[2]**2+.01)),hide=p&&!f.t&&hyp(B[0]-A[0]*t,B[1]-A[1]*t,B[2]-A[2]*t)<1.7;for(const q of[f.m,f.r]){const u=q.material.uniforms.uFade;u.value=damp(u.value,hide?.2:1,7,dt)}}}
  if(PL.boat){PL.boat.position.y=-1.88+Math.sin(G.time*1.1)*.05;PL.boat.rotation.z=Math.sin(G.time*.63)*.03}
  if(PL.seat&&!PL.cable){PL.seat.position.set(-38.1,30,-25);PL.seat.rotation.y=PI/2}},'xuan');
// ---------------------------------------------------------------- the first time the boat comes in: from the water, up the face, to the gate
{let C=null;const body=document.body,L=[[0,4.6,[7.5,1.2,61,-1,7,20,58],[4.5,7,53,-2,17,4,56]],[4.6,5.4,[-19,17,33,-1,20,4,52],[-9,33,18,0,33,-26,46]],[10,3.4,[2.6,4.2,64.5,0,9,30,58],[.2,2.6,62.2,0,1.6,50,58]]],T=13.4;
 const c0=G.cine,t0=G.cineTick,m0=G.cineCam,o0=G.cineOff,off=()=>{C=null;body.classList.remove('cine','skp','sk2');G.fin.uniforms.fade.value=0;G.arrive=0},end=()=>{off();G.snapCam()};
 G.cine=()=>C||c0();G.cineOff=()=>{if(C)off();o0()};
 G.cineTick=dt=>{if(!C)return t0(dt);C.t+=dt;const p=G.P,t=C.t;p.mx=p.mz=0;p.inv=1;const e=(a,b)=>clamp((t-a)/(b-a));G.fin.uniforms.fade.value=Math.max(1-e(.1,1.2),t<4.6?e(4.25,4.6):1-e(4.6,5),t<10?e(9.6,10):1-e(10,10.4));if(t>=T)end()};
 G.cineCam=(dt,pos,tgt,land)=>{if(!C)return m0(dt,pos,tgt,land);let s=L[0];for(const q of L)if(C.t>=q[0])s=q;const u=smooth(-.15,1.1,clamp((C.t-s[0])/s[1])),f=i=>lerp(s[2][i],s[3][i],u);pos.set(f(0),f(1),f(2));tgt.set(f(3),f(4),f(5));return land?f(6)*.74:f(6)};
 document.getElementById('cine').addEventListener('pointerdown',()=>{if(C&&C.t>.8)end()});
 G.arrival=()=>{C={t:0};body.classList.add('cine');const c=document.querySelector('#cine p');c.classList.remove('on');c.textContent='';G.setLock(null);G.fin.uniforms.fadeC.value.set(0,0,0);G.fin.uniforms.fade.value=1};
 G.hook('run',M=>{const R=M.R;if(M.rush||R.xseen||hyp(M.p.x,M.p.z-57.4)>4)return;R.xseen=1;G.arrival()},'xuan')}
// ---------------------------------------------------------------- the sheet of paper it is drawn on
G.CITIES.xuan.map={sheet:[82,122,1,76],title:['hall',0,-43,33],names:{ferry:[8.6,48,0],stilt:[-31,24,3],shoal:[31,42,-.6],niche:[31,17,4],well:[-9.4,9,11],plank:[28,5,16],inn:[-27,1,24],gate:[13.4,-19,30],look:[-28,-29,30]},
 back(x,X,Y,s){for(const[c,L]of[['#26313c',[[-34,58,9],[-23,70,8],[-11,64,7],[1,78,10],[13,66,7],[24,72,9],[35,60,8]]],['#2c3a42',[[-39,44,8],[-29,50,7],[28,48,7],[39,46,9]]]]){x.fillStyle=c;for(const[a,h,w]of L){x.beginPath();x.moveTo(X(a-w),Y(-30,-6));x.bezierCurveTo(X(a-w*.9),Y(-30,h*.75),X(a-w*.6),Y(-30,h),X(a),Y(-30,h));x.bezierCurveTo(X(a+w*.6),Y(-30,h),X(a+w*.9),Y(-30,h*.75),X(a+w),Y(-30,-6));x.fill()}}},
 // the coffin, the boat and the cable, in the one colour kept for ways out
 over(x,X,Y,s,R){x.strokeStyle='#ffe2a0aa';x.lineWidth=1.2;x.setLineDash([4,4]);const top=R.doors.lift2?28:R.doors.lift1?11:0;if(top){x.beginPath();x.moveTo(X(0),Y(22,0));x.lineTo(X(0),Y(22,top));x.stroke()}if(R.doors.cable){x.beginPath();x.moveTo(X(-26),Y(-25,32));x.lineTo(X(-40),Y(-24,31));x.stroke()}x.setLineDash([])}};
// from here to 义庄 there is a boat, for whoever asks to go home
{const h=G.toHub;G.toHub=(M,o)=>G.city==='xuan'?G.travel('que',G.TRAP.quay,G.HUB.bell):h(M,o)}
}
