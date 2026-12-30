// 悬棺匠·楔: he hung up every box in this gorge. then he heard something knock in them, and went back and cut them down one by one.
// when that did not help he walled himself in, and since then he has been at work on the last one. there is nobody left to hang it for him
'use strict';
{
const T=THREE,MO=G.MONSTERS,MV=G.MOVES,P=o=>Object.assign({},G.POSE0,o),RD=Math.random,V1=V3(),V2=V3(),D=G.XDEN,C=D.cave,FY=C.y,LF=G.XPLAY.lift;
MO.xie={n:'悬棺匠·楔',boss:1,wp:'xiechui',turn:4.4,hp:2300,po:380,sp:2.9,notes:320,scale:1.3,r:.62,lean:.10,ap:55,dim:{hip:.97,wst:.2,sh:.57,shw:.24,ul:.33,fl:.32,tl:.46,sl:.45,hw:.1,nk:.52}};
G.GLOW.xie=[2.0,1.2,.45];
const mv=(k,wu,ac,rc,d,p,st,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st,re},o),A={armor:1};
const HEW=0,BACK=1,STAKE=2,RAM=3,PEG=4,CUT=5,RIDE=6,H1=7,H2=8,H3=9,TURN=10,PEGS=11,HAUL=12;
MV.xie={L:[
 mv('r',.84,.18,.62,27,48,0,2.15,{lun:1.8,...A}),mv('l',.5,.18,.95,27,48,0,2.15,{lun:1.6,...A}),
 mv('o',1.05,.15,1.25,37,84,0,2.0,{lun:1.4,...A,big:1,shock:{r:3.4,d:15,p:34,sp:12},hold:.4}),
 mv('t',.66,.16,.8,24,44,0,2.2,{lun:3.4,...A,far:8}),
 mv('e',.92,.22,.8,0,0,0,0,{...A,far:30}),
 mv('e',.95,.22,.75,0,0,0,0,{...A,far:30}),
 mv('e',1.0,.3,.9,31,60,0,0,{...A,far:30}),
 mv('r',.6,.17,.4,25,42,0,2.15,{lun:2.0,...A}),mv('l',.4,.17,.4,25,42,0,2.15,{lun:2.0,...A}),
 mv('o',.62,.15,1.3,35,76,0,2.0,{lun:1.6,...A,big:1,shock:{r:3.4,d:13,p:34,sp:13}}),
 mv('s',.72,.38,.9,26,50,0,2.1,{lun:.5,...A}),
 mv('e',.95,.5,.95,0,0,0,0,{...A,far:30}),
 mv('e',1.0,1.3,1.1,0,0,0,0,{...A,far:40})]};
[['抡锤','锤子长，后退躲不开。迎着锤头往前闪，或者弹开'],['回锤','抡过去还有一下回来的。两下都过去再还手'],['砸橛','砸下来震开一圈。插在地上的楔子也跟着震，别站在旁边'],['捣','锤头一沉就是直捣。往旁边躲'],['飞楔','三根楔子一起飞过来。楔子会留在地上，记住在哪里'],['放棺','他割断拉绳，棺材就荡下来，来回好几趟。看头顶，别站在它的线上'],['乘棺','他踩着棺材荡过来，两趟才下来。让开那条线。棺材低下来时打它，能把他震下来'],['连抡','三下连着来，最后一下是砸'],['连抡','第二下比第一下快'],['连抡','三连的最后一下。躲开就轮到你'],['转锤','别一直待在他背后'],['散楔','两把楔子，先后撒开。从缝里过去'],['收绳','他在把棺材拽回去。这时候他还不了手']].forEach(([n,t],i)=>{MV.xie.L[i].nm=n;MV.xie.L[i].tp=t});
// ------------------------------------------------------------------ pictures
const Q=(w,d,c,o={})=>P({w,d,c,...o});
G.IDLE.xiechui=Q([-.16,-.25,.25],[-.76,.44,-.42],[.12,.10,0],{hd:[-.10,-.04,0],h:[0,-.07,0],fw:.55});
G.RUN.xiechui=Q([-.16,-.22,.22],[-.74,.40,-.52],[.24,.06,0],{hd:[-.18,0,0],h:[0,-.09,0],fw:.6});
// at the bench: up, down, and a moment to look whether it sits
const TOK0=Q([-.10,.10,.22],[.02,.72,-.66],[-.02,-.10,0],{hd:[.42,.06,0],h:[0,-.02,-.04],fw:.5}),TOK1=Q([-.08,-.26,.52],[.02,.02,1],[.42,.06,0],{hd:[.22,0,0],h:[0,-.12,.08],fw:.7}),TOK2=Q([-.10,-.30,.44],[.02,.20,.96],[.36,.12,0],{hd:[.34,.10,.06],h:[0,-.10,.05],fw:.7}),
 HARK=Q([-.26,-.52,.18],[-.05,-.97,.22],[.12,.45,.10],{hd:[-.14,.55,.26],lh:[.17,.24,.10],h:[0,-.06,0],fw:.5}),
 TOSS=Q([-.36,-.28,-.02],[-.40,.70,-.60],[-.10,-.45,0],{hr:[0,-.2,0],hd:[-.28,.4,0],lh:[.16,.42,.34],h:[0,-.02,-.10],fw:1.0}),STRK=Q([-.02,-.10,.60],[.45,.10,.88],[.26,.55,.05],{hr:[.08,.3,0],hd:[-.2,-.5,0],h:[0,-.2,.18],fw:1.5}),
 GRAB=Q([-.30,-.46,.10],[-.20,-.92,.30],[-.24,.16,.10],{hd:[-.50,.10,0],lh:[.14,.72,.12],h:[0,.05,0],fw:.7}),YANK=Q([-.32,-.50,.12],[-.16,-.94,.28],[.52,-.22,0],{hr:[.10,-.1,0],hd:[-.34,0,0],lh:[.16,-.40,.36],h:[0,-.26,.04],fw:1.2}),
 RD0=s=>Q([-.30*s-.06,-.40,.10],[-.86*s,.34,-.30],[.34,.55*s,0],{hd:[.10,-.4*s,0],h:[0,-.30,-.02],fw:.9}),RD1=s=>Q([.12*s-.08,-.62,.34],[.80*s,-.56,.42],[.62,-.35*s,.10*s],{hd:[-.05,.2*s,0],h:[0,-.36,.04],fw:1.1}),
 HANG=Q([-.40,-.30,-.10],[-.40,.50,-.76],[-.10,.20,.20],{hd:[-.2,0,0],lh:[.10,.78,.06],h:[0,-.02,0],hr:[-.1,.1,0],fw:.2}),
 HL0=Q([-.14,.36,.30],[.10,.98,.10],[-.16,.10,0],{hd:[-.44,0,0],lh:[.12,.62,.26],h:[0,.02,-.06],fw:.9}),HL1=Q([-.14,-.30,.30],[.10,.98,.10],[.40,-.10,0],{hd:[-.30,0,0],lh:[.12,-.06,.30],h:[0,-.22,-.10],fw:1.3});
// ------------------------------------------------------------------ four boxes on two trees. each has two ropes, so it can only swing one way: along the hall, broadside on
const PV=FY+6.55,LEN=5.95,GR=12,A0=62*PI/180,HALF=1.24,CO=D.cof=[[-4.8,D.beams[0],1],[4.8,D.beams[0],1],[-2.2,D.beams[1],-1],[2.2,D.beams[1],-1]].map(([x,z,s],i)=>({x,z,s,s0:s,i,th:s*A0,w:0,st:0,k:1,hit:new Set()}));
const cz=c=>c.z+Math.sin(c.th)*LEN,cy=c=>PV-Math.cos(c.th)*LEN,free=c=>{if(c.ob)for(const o of c.ob)o.r=-9};
const putBack=()=>{for(const c of CO){c.s=c.s0;c.th=c.s*A0;c.w=0;c.st=0;c.sh=0;c.by=null;c.dl=0;c.rd=null;c.hit.clear();free(c)}for(const q of PG)q.t=0};
const letFall=(c,by)=>{if(c.st)return;c.st=1;c.w=0;c.by=by;c.dl=0;c.hit.clear();c.rp=1;const a={x:c.x,y:cy(c),z:cz(c),s:1};G.sfx&&G.sfx.chain&&G.sfx.chain(a,.5);G.sfx&&G.sfx.wood(a,.9);G.dust(c.x,cy(c)+.4,cz(c),6,1.2,.6)};
// how he tells you: the way it will come is drawn on the floor, one ring after the other
const lane=(c,T,s=c.s)=>{for(let i=0;i<4;i++){const u=lerp(.62,-.45,i/3)*s,z=c.z+Math.sin(u)*LEN;G.teleFx(c.x,FY,z,1.05,T+i*.14)}};
const shove=(c,w,by)=>{if(c.st===3||c.st===0)return;if(c.st===2)c.st=1;c.w+=w;c.by=by;c.hit.clear();free(c);G.sfx&&G.sfx.wood({x:c.x,y:cy(c),z:cz(c)},.8)};
// ------------------------------------------------------------------ pegs: one flies, one stays where it fell
const PG=Array.from({length:14},()=>({t:0,x:0,y:0,z:0,a:0}));
const stick=s=>{let q=PG[0];for(const o of PG)if(o.t<q.t)q=o;const y=G.ground(s.x,s.z,FY,1.4,1.4);if(y===null)return;q.t=11;q.x=s.x;q.z=s.z;q.y=y;q.a=s.a;q.l=.35+RD()*.25;q.n=G.time;q.b=0;G.sfx&&G.sfx.wood({x:s.x,y,z:s.z},.45);G.dust(s.x,y,s.z,3,1,.4)};
{const M4=m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m},kit=fn=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;fn(k);return k.single.geo()};
 G.hook('props',sc=>{const add=(g,on=1)=>{const m=M4(new T.Mesh(g,G.fadeMat()));m.visible=!!on;sc.add(m);return m};
  // the box hangs crosswise in two loops. its middle is where the ropes meet the tree
  const box=i=>kit(k=>{k.at(0,-LEN,0,PI/2,()=>G.xBox(k,2.35,[0x46332b,0x54402f,0x3f2e28,0x4d3a2e][i],0));for(const s of[-1,1]){k.tube([[s*.8,.3,0],[s*.8,-2.6,0],[s*.8,-LEN+1.35,0]],.034,4,0xa89a78,4);for(const e of[-1,1])k.tube([[s*.8,-LEN+1.35,0],[s*.8,-LEN+.62,e*.40],[s*.8,-LEN+.02,e*.42],[s*.8,-LEN-.06,0]],.030,4,0x9a8c6a,4);k.tube([[s*.8,.28,-.30],[s*.8,.34,0],[s*.8,.28,.30],[s*.8,-.02,.33],[s*.8,-.30,0],[s*.8,-.02,-.33],[s*.8,.28,-.30]],.030,4,0x9a8c6a,4)}});
  const peg=kit(k=>{k.box(0,0,0,.115,.62,.075,0xa07f58,4,{tp:.55});k.box(0,.60,0,.125,.05,.085,0x6d5038,4)});
  for(const c of CO){c.m=add(box(c.i));c.ob=[-.85,0,.85].map(d=>{const o=G.addOb(c.x+d,FY,c.z,3.4,1.5);o.r=-9;o.d=d;return o});c.l=add(kit(k=>k.tube([[0,0,0],[0,0,.5],[0,0,1]],.026,4,0xa89a78,4)))}
  for(const q of PG)q.m=add(peg,0);D.fly=Array.from({length:8},()=>add(peg,0));D.rope=add(kit(k=>k.tube([[0,0,0],[0,0,.5],[0,0,1]],.030,5,0xa89a78,4)),0);
  // while the walls are taken away for the lens: the rock they were cut from, dark. the hill, the well and the river are left out of the picture then (see below)
  {const g=kit(k=>{k.lathe(C.x,0,C.z,[[24,44],[24,FY+9],[22.6,FY+4],[19.4,FY+1.1],[15,FY-.05],[7.5,FY-.16]],40,0x0b0d12,4,{cap:false,j:0});k.lathe(C.x,0,C.z,[[34,FY+14],[.01,FY+14]],24,0x0b0d12,4,{cap:false,j:0})/* no moon through the roof */}),m=G.worldMat();m.defines={...m.defines,SOLID:1};m.alphaToCoverage=false;D.hull=new T.Mesh(g,m);D.hull.visible=false;D.hull.frustumCulled=false;D.hull.castShadow=true;sc.add(D.hull);
   // and at other times, when the lens is pressed into the wall behind somebody: more rock, a little further out
   const[Q0,F0]=D.crust(),s=kit(k=>{const q=k.col(0x0b0d12,0),v=i=>[Q0[i*3],Q0[i*3+1],Q0[i*3+2]];for(let i=0;i<F0.length;i+=4){const f=[0,1,2,3].map(e=>v(F0[i+e]));k.quad(...f,q,4);k.quad(...f.reverse(),q,4)/* the outside of it, for the moon */}
     // and round the hole, so that nobody sees the back of the pier
     const w=(a,b,y,h)=>k.quad([b,y,20.42],[a,y,20.42],[a,h,20.42],[b,h,20.42],q,4),X=D.hole.x,Y=D.hole.y;w(X-5,X-1.6,Y-3,Y+6);w(X+1.6,X+5,Y-3,Y+6);w(X-1.6,X+1.6,Y+3.2,Y+6);w(X-1.6,X+1.6,Y-3,Y-.3)});D.shell=new T.Mesh(s,m);D.shell.visible=false;D.shell.castShadow=true;sc.add(D.shell)}
  // his own. new wood, and long
  D.own=add(kit(k=>G.xBox(k,2.75,0x9a7a56,1)));D.lid=add(kit(k=>{k.box(0,0,0,.92,.09,2.72,0x8f7050,4,{tp:1});k.box(0,.09,0,.62,.05,2.5,0x9a7a56,4);k.box(0,.142,.95,.26,.012,.62,0xcdc4b0,7)}));D.ownR=add(kit(k=>{for(const s of[-1,1]){k.tube([[0,3.4,s*.8],[0,1.6,s*.8],[0,1.05,s*.8]],.034,4,0xa89a78,4);for(const e of[-1,1])k.tube([[0,1.05,s*.8],[e*.44,.62,s*.8],[e*.42,.02,s*.8],[0,-.06,s*.8]],.030,4,0x9a8c6a,4)}}),0);
 },'xuan')}
const line=(m,a,b)=>{const x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,l=hyp(x,y,z)||.01;m.position.set(a.x,a.y,a.z);m.scale.set(1,1,l);m.lookAt(b.x,b.y,b.z)};
// ------------------------------------------------------------------ they swing, and it is all the same to them who stands there
const swing=(dt,a,p)=>{const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(const c of CO){if(!c.m)continue;c.sh=Math.max(0,(c.sh||0)-dt);if(c.dl>0){const d0=c.dl;c.dl-=dt;if(d0>.95&&c.dl<=.95){c.sh=1.2;lane(c,1.5)}if(c.dl<=0)letFall(c,a)}
  if(c.st===3){c.u=Math.min(1,c.u+dt/1.7);c.th=lerp(c.t0,c.s*A0,EASE.io(c.u));if(c.u>=1){c.st=0;c.w=0;G.sfx&&G.sfx.wood({x:c.x,y:cy(c),z:cz(c)},.6)}continue}
  if(c.st!==1)continue;const w0=c.w;for(let i=0;i<n;i++){const am=Math.abs(c.th)+Math.abs(c.w)*.7;c.w+=(-GR/LEN*Math.sin(c.th)-(am<.34?.95:.13)*c.w)*h;c.th=clamp(c.th+c.w*h,-1.25,1.25)}
  const v=c.w*LEN,av=Math.abs(v),z=cz(c),y=cy(c);if(w0*c.w<0){c.hit.clear();if(Math.abs(c.th)>.3&&p&&hyp(p.x-c.x,p.z-z)<16)G.sfx&&G.sfx.chain&&G.sfx.chain({x:c.x,y:PV,z:c.z},.25)}
  if(av<.16&&Math.abs(c.th)<.025){c.st=2;c.w=0;c.th=0;c.by=null}
  // it sweeps the air in front of it. the dust on the floor feels that
  if(av>4&&y<FY+1.5&&RD()<dt*60)G.spark(c.x+(RD()-.5)*2.4,FY+.1+RD()*.5,z,0,.3,v*.3,.6,.16,[.40,.34,.27],1,{a:.5,dr:2});
  if(av>2.2)for(const o of G.actors){if(o.dead||o.gone||c.hit.has(o)||o.state==='leap'||o.sj&&o.air>.2)continue;if(c.rd&&o===a||Math.abs(o.x-c.x)>HALF+o.r*.7+(c.rd?.35:0)||Math.abs(o.z-z)>.52+o.r||y>o.y+1.62*(o.s||1)||y+.75<o.y)continue;c.hit.add(o);const s=Math.sign(v);
    if(o===a){if(o.hitT0>G.time||o.state==='broken'||o.state==='ride')continue;/* what he has hung up, he can be hit with */o.hitT0=G.time+5;if(p)o.hurt(26+av*3,0,p,0,s,{shock:1,quiet:1});if(o.dead)continue;o.po+=o.poM*(c.by===p?.46:.34);o.poT=5;o.kz=s*4.5;o.ai.q.length=0;o.sj=null;o.air=0;o.trail.on=false;G.sfx&&G.sfx.boom(o,3);G.shakeAt(o,.5);G.dust(o.x,FY,o.z,12,3,1);G.ui.word('撞上了自己挂的棺材');if(o.po>=o.poM)o.crack(0,s);else{o.state='reel';o.t=0;o.mv=null;o.ai.cd=.9}c.w*=.45}
    else if(o.isP&&a&&!a.dead){/* once he is down they only swing */a.lm=MV.xie.L[c.rd?RIDE:CUT];if(a.land(o,(c.rd?17:13)+av*2.1,av>5?58:34,0,s,null,{shock:1,gd:c.rd?2:undefined})===1)c.w*=.7}}
 }};
// where they are drawn, and where one that hangs still is in the way
const show=dt=>{for(const c of CO){if(!c.m)continue;const j=c.st===0&&c.sh>0?Math.sin(G.time*46)*.006:c.k2>0?Math.sin(G.time*60)*.009*Math.min(1,c.k2*3):0;if(c.k2>0)c.k2-=dt;c.m.position.set(c.x+j*2,PV,c.z);c.m.rotation.x=-(c.th+j);const low=(c.st===2||c.st===1&&Math.abs(c.w*LEN)<1.1)&&Math.abs(c.th)<.34,z=cz(c);if(c.ob)for(const o of c.ob){o.x=c.x+o.d;o.z=z;o.r=low?.46:-9}
  // the line that holds it back, let into the wall behind. cut, it falls
  c.l.visible=c.st===0||c.st===3||c.rp>0;if(c.st===0||c.st===3){V1.set(c.x,cy(c)+.35,cz(c)+c.s*.4);V2.set(c.x*1.02,FY+7.4-Math.abs(c.x)*.12,C.z+c.s*(Math.sqrt(Math.max(1,95-c.x*c.x))-1.0));line(c.l,V1,V2)}else if(c.rp>0){c.rp-=dt*1.6;const e=1-c.rp;V2.set(c.x*1.02,FY+7.4-Math.abs(c.x)*.12,C.z+c.s*(Math.sqrt(Math.max(1,95-c.x*c.x))-1.0));V1.set(lerp(c.x,V2.x,e),lerp(FY+7.2,V2.y-4,e*e),lerp(V2.z-c.s*3,V2.z-c.s*.2,e));line(c.l,V1,V2)}}
 for(const q of PG){if(!q.m)continue;const on=q.t>0;q.m.visible=on;if(!on)continue;q.t-=dt;const j=q.b>0?Math.sin(G.time*70)*.03:0;if(q.b>0)q.b-=dt;q.m.position.set(q.x+j,q.y-.16-Math.max(0,.6-q.t)*1.2,q.z);q.m.rotation.set(Math.cos(q.a)*q.l,q.a,-Math.sin(q.a)*q.l*.4)}
 if(D.fly){let i=0;for(const s of G.shots)if(s.xw&&i<D.fly.length){const m=D.fly[i++];m.visible=true;m.position.set(s.x,s.y,s.z);m.rotation.set(PI/2+Math.atan2(s.vy,hyp(s.vx,s.vz))*-1+(s.by&&s.by.isP?G.time*20:0),Math.atan2(s.vx,s.vz),G.time*14,'YXZ')}for(;i<D.fly.length;i++)D.fly[i].visible=false}};
const throwPegs=(a,n,sp,off=0)=>{const t=a.tg||G.P;if(!t)return;const grp=new Set(),s=Math.sin(a.aim),k=Math.cos(a.aim),x=a.x+s*1.1,z=a.z+k*1.1,y=a.y+1.9;for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,an=a.aim+u*sp+off,l=Math.max(3,hyp(t.x-x,t.z-z)+1.4+Math.abs(u)*.8),v=15;G.shots.push({x,y,z,vx:Math.sin(an)*v,vy:-(y-FY-.05)/(l/v),vz:Math.cos(an)*v,t:2,d:17,r:.32,p:30,by:a,kind:'dart',hit:new Set(),a:an,g:grp,xw:1,end(){if(G.solid(this.x,this.y,this.z)||this.y<FY+.5)stick(this)}})}G.sfx&&G.sfx.wood(a,1);G.sfx&&G.sfx.shot&&G.sfx.shot(a,'dart')};
// the blow goes on through the stone, and comes up wherever something is stuck in it
const ringPegs=a=>{for(const q of PG)if(q.t>.7&&!(q.b>0)&&G.time-q.n>.4){q.b=.62;q.t=Math.max(q.t,.8);G.teleFx(q.x,q.y,q.z,1.75,.6);G.after(.6,()=>{if(q.t<=0||!a||a.dead||a.ai.gen!==gen)return;q.t=.6;a.lm=MV.xie.L[STAKE];G.ringFx(q.x,q.y,q.z,.3,1.9,.25,[2,1.1,.4],.4);G.dust(q.x,q.y,q.z,7,2,.7);G.shocks.push({x:q.x,y:q.y,z:q.z,r:.2,R:1.75,sp:14,d:16,p:40,by:a,hit:new Set()});G.sfx&&G.sfx.thump({x:q.x,y:q.y,z:q.z},1)})}};let gen=0;
// ------------------------------------------------------------------ how he thinks
class Xie{
  constructor(a){this.a=a;a.posK=()=>this.pose();this.reset()}
  reset(){this.cd=1.2;this.last=-1;this.n=0;this.nc=0;this.nr=-9;this.rg=0;this.lt=0;this.wk=0;this.wt=0;this.q=[];this.tk=0;this.hk=0;this.gen=++gen;this.pn=0;this.rd=null;this.a.hitT0=0;putBack()}
  start(){this.wk=1;this.wt=2.1}
  intro(){G.introCam(this.a)}
  next(){const i=this.q.shift();if(i!=null){this.last=i;this.a.begin(this.a.M.L[i],'L')}}
  pose(){const a=this.a;if(a.dead)return null;if(a.state==='atk')return this.blow();if(a.state==='ride')return this.sit();if(a.state!=='free')return null;
    if(!this.wk){if(this.hk>0)return[HARK,4];const u=this.tk;return u<.34?[TOK0,7]:u<.46?[TOK1,42]:[TOK2,5]}if(this.wt>1.0)return[HARK,5];if(this.lt>0)return this.lt>3.1?[G.HURT,6]:this.lt>.9?[HARK,5]:[G.IDLE.xiechui,6];return null}
  blow(){const a=this.a,m=a.mv;if(!m)return null;const i=a.M.L.indexOf(m),[f,u]=a.phase(a.vl||0);
    if(i===PEG||i===PEGS)return f===0?(u<.62?[TOSS,8]:[G.KIND.r.A,13]):f===1?[STRK,44]:u<.6?[STRK,9]:[G.IDLE.xiechui,6];
    if(i===CUT)return f===0?[GRAB,7]:f===1?[YANK,32]:u<.5?[YANK,9]:[G.IDLE.xiechui,6];
    if(i===HAUL){if(f===0)return[HL0,6];if(f===1)return(u*3%1)<.42?[HL0,9]:[HL1,11];return u<.6?[HL1,8]:[G.IDLE.xiechui,5]}
    return null}
  hoist(){let n=0;for(const c of CO)if(c.st===2||c.st===1){c.st=3;c.u=0;c.t0=c.th;free(c);const p=G.P;c.s=Math.abs(c.th)>.2?Math.sign(c.th):p&&p.z<c.z?1:-1;n++}return n}
  landed(m){const a=this.a,i=a.M.L.indexOf(m);
    if(i===PEG)throwPegs(a,3,.20);if(i===PEGS){throwPegs(a,4,.40);const g=this.gen;G.after(.32,()=>{if(!a.dead&&a.ai.gen===g&&a.state==='atk')throwPegs(a,3,.27)})}
    if(i===CUT){const c=this.pk;this.pk=null;if(c&&c.st===0)letFall(c,a)}
    if(i===HAUL){this.hoist();G.sfx&&G.sfx.chain&&G.sfx.chain(a,1)}
    if(i===STAKE||i===H3)ringPegs(a);
    // a box in the way of the mallet goes where the mallet was going
    if([HEW,BACK,STAKE,RAM,H1,H2,H3,TURN].includes(i))for(const c of CO)if(c.st===2||c.st===1&&Math.abs(c.w*LEN)<2){const dx=c.x-a.x,dz=cz(c)-a.z;if(Math.abs(dx)<HALF+2.1&&Math.abs(dz)<2.9&&(i===TURN||Math.abs(angDiff(a.yaw,Math.atan2(dx,dz)))<1.4)){shove(c,(Math.cos(a.aim)>=0?1:-1)*1.35,a);G.dust(c.x,cy(c)+.5,cz(c),8,2,.8)}}}
  // ---- he steps on one of his own boxes and lets go. there and back, and he is down again
  mount(c){const a=this.a;this.rd={c,ph:0,n:0,x:a.x,y:a.y,z:a.z,un:0,w:0};c.sh=1.1;c.rd=this;a.state='ride';a.t=0;a.mv=null;a.sj=null;a.lm=a.M.L[RIDE];a.trail.on=false;a.vx=a.vz=0;lane(c,1.5);G.sfx&&G.sfx.wind&&G.sfx.wind(a,a.M.L[RIDE]);a.rig.world(1,0,.2,.1,V1);a.glint(V1,a.M.L[RIDE],1.4);G.sfx&&G.sfx.tele(a,2)}
  sit(){const a=this.a,q=this.rd;if(!q)return null;if(q.ph===0)return a.t<.42?[GRAB,8]:[HANG,13];if(q.ph===2)return[HANG,12];const c=q.c,v=c.w*Math.cos(a.yaw),p=G.P,s=p&&(p.x-a.x)*Math.cos(a.yaw)<0?-1:1;return Math.abs(c.th)<.52&&Math.abs(c.w)>.5?(c.th*Math.sign(c.w)<-.12?[RD0(s),13]:[RD1(s),30]):[RD0(s),6]}
  ride(dt){const a=this.a,q=this.rd;if(!q){a.state='free';return}const c=q.c,p=G.P,top=cy(c)+.60;const put=(x,y,z)=>{const dx=x-a.x,dz=z-a.z;a.x=x;a.y=y;a.z=z;for(const f of a.rig.f||[]){if(f.x!=null){f.x+=dx;f.z+=dz}if(f.wx!=null){f.wx+=dx;f.wz+=dz}}};
    a.mx=a.mz=0;a.vx=a.vz=0;
    if(q.ph===0){a.faceT=null;a.yaw=dampAng(a.yaw,Math.atan2(c.x-q.x,cz(c)-q.z),9,dt);const u=clamp((a.t-.42)/.62);if(u>0){if(!q.j){q.j=1;G.sfx&&G.sfx.leap&&G.sfx.leap(a);G.dust(a.x,a.y,a.z,8,2,.8)}put(lerp(q.x,c.x,u),lerp(q.y,top,u)+Math.sin(u*PI)*1.3,lerp(q.z,cz(c),u))}
      if(u>=1){q.ph=1;q.w=Math.sign(-c.th);letFall(c,a);G.shakeAt(a,.25)}return}
    if(q.ph===1){put(c.x,top,cz(c));const v=c.w;a.yaw=dampAng(a.yaw,q.w>0?0:PI,7,dt);
      // at the end of the way he turns round, and the floor says so once more
      if(Math.sign(v)&&Math.sign(v)!==q.w&&Math.abs(c.th)>.2){q.w=Math.sign(v);q.n++;if(q.n===1)lane(c,.9,Math.sign(c.th))}
      if(q.n>=2||a.t>8){const s=Math.sign(-c.th)||1,l=p?clamp(p.x-c.x,-2.4,2.4):0;/* down beside it and not in front of it */const h=Math.abs(c.x)>3?-Math.sign(c.x):Math.sign(l)||1;this.off(c.x+h*2.35,clamp(cz(c)+s*.9,C.z-6.4,C.z+6.6))}return}
    const u=clamp(a.t/.55);put(lerp(q.x,q.tx,u),lerp(q.y,FY,u)+Math.sin(u*PI)*.7,lerp(q.z,q.tz,u));if(p)a.yaw=dampAng(a.yaw,Math.atan2(p.x-a.x,p.z-a.z),8,dt);if(u>=1){this.rd=null;a.state='free';a.hitT0=Math.max(a.hitT0,G.time+1.2);this.cd=.85;G.dust(a.x,FY,a.z,12,2.6,1);G.shakeAt(a,.25);G.sfx&&G.sfx.land&&G.sfx.land(a)}}
  off(x,z){const a=this.a,q=this.rd;q.c.rd=null;q.ph=2;q.x=a.x;q.y=a.y;q.z=a.z;q.tx=x;q.tz=z;a.t=0}
  // somebody has struck the box from under his feet
  thrown(big){const a=this.a,q=this.rd;if(a.dead||!q||q.ph!==1)return;q.un+=big;if(q.un<1)return;q.c.rd=null;this.rd=null;a.state='reel';a.t=0;a.lunT=0;a.po+=a.poM*.6;a.poT=5;a.hitT0=G.time+1.6;this.cd=.9;G.sfx&&G.sfx.boom(a,3);G.shakeAt(a,.5);G.ui.word('把他从棺材上震下来了');if(a.po>=a.poM)a.crack(0,0)}
  // the last thing he heard before he picked up the axe
  hear(){this.rg=1;this.lt=4.2;this.q=[];const a=this.a;a.po=0;this.pn=0}
  best(p){let b=null,bs=1e9;for(const c of CO)if(c.st===0&&!(c.dl>0)){const s=Math.abs(p.x+(p.vx||0)*.5-c.x)+(Math.abs(p.z-c.z)>5.4?3:0)+RD()*1.4;if(s<bs){bs=s;b=c}}return b}
  tick(dt){const a=this.a,t=G.P,L=a.M.L;if(a.dead){/* from here on the hook below swings them */if(this.rd){this.rd.c.rd=null;this.rd=null}return}swing(dt,a,t);if(a.state==='ride'){this.ride(dt);return}if(this.rd){/* he was brought down up there */this.rd.c.rd=null;this.rd=null}
    if(!this.wk){a.mx=a.mz=0;const d=t?hyp(t.x-a.x,t.z-a.z):99;a.faceT=PI;if(t&&d<11.5&&t.y<FY+.9){this.hk+=dt;return}this.hk=0;const u0=this.tk;this.tk+=dt/1.5;if(u0<.40&&this.tk>=.40){G.sfx&&G.sfx.wood({x:a.x,y:a.y+1,z:a.z-1},.9);for(let i=0;i<5;i++)G.spark(a.x+(RD()-.5)*.2,a.y+1.15,a.z-1.35,(RD()-.5)*1.6,1+RD()*1.4,(RD()-.5)*1.6,.5,.07,[.72,.56,.36],1,{g:8,a:.9})}if(this.tk>=1){this.tk=0;if(++this.bt%4===0)this.tk=-1.2}return}
    /* he stands still because he wants to, not because he cannot get at you (run.js, siege) */if(this.wt>0||this.lt>0)G.run.sg=0;
    if(this.wt>0){this.wt-=dt;a.mx=a.mz=0;a.faceT=this.wt>1.0?PI-.5:Math.atan2(t.x-a.x,t.z-a.z);if(this.wt<=0)this.cd=.25;return}
    if(a.state!=='free')return;if(!G.run.fight||G.run.boss!==a){a.mx=a.mz=0;return}if(!t||t.dead){a.mx=a.mz=0;return}
    const dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ed=d-a.r-t.r,ang=Math.atan2(dx,dz),off=Math.abs(angDiff(a.yaw,ang)),go=i=>{this.last=i;this.n++;if(i===CUT){this.nc=this.n;const c=this.pk=this.best(t);if(!c)i=PEG;else{c.sh=1.2;lane(c,L[CUT].wu+.55)}}if(i===RIDE){const c=this.best(t);if(c){this.nr=this.n;this.mount(c);return}i=RAM}a.begin(L[i],'L')};
    if(!this.rg&&a.hp<a.hpM*.5)this.hear();
    if(this.lt>0){const l0=this.lt;this.lt-=dt;a.mx=a.mz=0;a.faceT=this.lt>1?a.yaw+dt*.4:ang;const at=x=>l0>x&&this.lt<=x;
      // three knocks. from the box on the left, from the one behind, from all of them
      for(const[x,L1]of[[3.4,[0]],[3.15,[0]],[2.55,[3]],[2.3,[3]],[1.7,[0,1,2,3]],[1.45,[0,1,2,3]],[1.2,[0,1,2,3]]])if(at(x))for(const i of L1){const c=CO[i];c.k2=.2;G.sfx&&G.sfx.wood({x:c.x,y:cy(c),z:cz(c)},L1.length>1?.7:1);G.spark(c.x,cy(c)+.1,cz(c),0,-.8,0,.8,.12,[.5,.42,.34],1,{g:6,a:.7})}
      if(at(1.2))G.run.enrage(a);
      if(at(.7)){this.hoist();for(const c of CO)c.dl=2.1+c.i*.55}
      if(this.lt<=0){a.b.atk=1.1;a.b.sp=1.22;this.q=[];go(ed>4?PEGS:H1);if(this.last===H1)this.q=[H2,H3];this.cd=.8}return}
    a.faceT=ang;this.cd-=dt;if(this.q.length){go(this.q.shift());return}
    const up=CO.filter(c=>c.st===0&&!(c.dl>0)).length,low=CO.filter(c=>c.st===2).length,heal=t.state==='heal'&&this.cd<.7;if(ed>6)this.cd-=dt*.4;
    if(this.cd<0||heal){const w=Array(13).fill(0),g=this.rg,ago=this.n-Math.max(this.nc,this.nr);
      if(off>1.7&&ed<2.8)w[TURN]=4;else if(ed<2.8){w[g?H1:HEW]=2.3;w[STAKE]=1.2;w[RAM]=.8;w[TURN]=.35;/* he does not forget what hangs over your head, however close you stand */w[CUT]=up?ago>2?2.6:.35:0;w[RIDE]=up&&ago>2&&this.n>3?2.4:0}else if(ed<6.2){w[RAM]=1.2;w[RIDE]=up?g?1.2:.9:0;w[g?PEGS:PEG]=.95;w[CUT]=up?1.1:0;w[HEW]=.5}else{w[g?PEGS:PEG]=1.3;w[CUT]=up?1.3:0;w[RIDE]=up?1.4:0;w[RAM]=up?.3:1}
      if(!up&&low>1)w[HAUL]=ed<2.6?low>2?.5:0:low>3?1.6:.9;if(this.n-this.nr<4)w[RIDE]*=.12;if(heal)w[PEG]+=2;if(this.n<1){w.fill(0);w[CUT]=1/* the first thing he does with a guest */}
      if(this.last>=0)w[this.last]*=.25;let s=w.reduce((q,o)=>q+o,0)*RD();for(let i=0;i<13;i++){s-=w[i];if(w[i]&&s<=0){go(i);if(i===HEW)this.q=RD()<.6?[BACK]:RD()<.5?[STAKE]:[];else if(i===H1)this.q=RD()<.7?[H2,H3]:[H2];else if(i===TURN&&RD()<.3)this.q=[STAKE];this.cd=(g?.34:.62)+RD()*.5;return}}}
    if(ed>1.5){a.mx=dx/d;a.mz=dz/d;
      // one of them hangs between him and you. he puts the mallet to it
      for(const c of CO)if(c.st===2){const x=c.x-a.x,z=cz(c)-a.z;if(Math.abs(x)<HALF+.5&&Math.abs(z)<a.r+1.1&&z*dz>0){go(RAM);this.cd=Math.max(this.cd,.5);return}}}else a.mx=a.mz=0}
}
Xie.prototype.bt=0;
G.MINDS.xie=Xie;
// ------------------------------------------------------------------ yours count too: a heavy blow sends one flying, two light ones will do
const push=p=>{if(!p||p.dead)return;const m=p.mv;if(p.state==='atk'&&m&&m.re>0&&p.t<p.wt+m.ac/p.sp+.06)for(const c of CO){if(p.t<p.wt-(c.rd?.05:0))continue;if(c.st!==2&&c.st!==1||c.pa===p.atkN||cy(c)>p.y+1.9)continue;const z=cz(c),dx=c.x-p.x,dz=z-p.z;if(Math.abs(dx)>HALF+m.re*.55||Math.abs(dz)>m.re+.7)continue;if(Math.abs(angDiff(p.yaw,Math.atan2(clamp(p.x,c.x-HALF,c.x+HALF)-p.x,dz)))>1.25)continue;c.pa=p.atkN;const big=p.tag==='H2'?1.45:m.p>=30||p.tag==='H'?1.05:.52;shove(c,Math.sign(dz)*big,p);if(c.rd)c.rd.thrown(big);p.hs=.05;G.shake(.12+.1*big);G.dust(c.x,cy(c)+.4,z,5,1.4,.6);G.burst(clamp(p.x,c.x-1,c.x+1),cy(c)+.4,z-Math.sign(dz)*.5,8,4,[.62,.48,.33],{life:.5,size:.1,kind:1,a:.9,g:9})}
  for(const s of G.shots)if(s.by&&s.by.isP&&!s.xc&&!s.xw)for(const c of CO)if((c.st===1||c.st===2)&&Math.abs(s.x-c.x)<HALF&&Math.abs(s.z-cz(c))<.6&&s.y>cy(c)-.1&&s.y<cy(c)+.95){s.xc=1;shove(c,Math.sign(s.vz)*(s.d>40?.9:.4),s.by);if(c.rd)c.rd.thrown(s.d>40?1:.5);break}};
// ------------------------------------------------------------------ brought down: on one knee, and the mallet is all that holds him. at the last blow he looks up, to see whether it holds
const D0=Q([-.10,-.18,.46],[-.02,-.98,.10],[.46,.10,0],{hr:[.10,0,0],hd:[.38,0,0],lh:[.10,-.10,.46],h:[0,-.42,0],fw:1.4}),D1=Q([-.46,-.42,.06],[-.6,-.5,.6],[-.36,.15,.10],{hr:[-.1,.1,0],hd:[-.62,.1,.1],lh:[.52,.02,.24],h:[0,-.44,-.12],fw:1.5});
const mix=(j,o)=>{const r={...D0};for(const n in o)r[n]=D0[n].map((v,i)=>v+o[n][i]*j);return r};
if(G.VIC)G.VIC.xie={open:t=>[mix(Math.sin(t*3.2)*.5+.5,{c:[.05,0,0],h:[0,-.02,0]}),8],
 ex(t,H){let i=-1;for(let q=0;q<H.length;q++)if(t>=H[q][0])i=q;if(i<0)return[D0,12];const E=t-H[i][0],L=i===H.length-1,j=Math.max(0,1-E/(L?.9:.24));if(L)return j>.2?[D1,j>.85?50:11]:[D0,6];const s=i%2?1:-1;return[mix(j,{c:[-.18,.18*s,.08*s],hd:[-.2,.3*s,.1*s],h:[0,.03,-.08]}),j>.6?55:15]},
 rise:u=>u<.5?[D0,8]:[G.IDLE.xiechui,6],
 on(x,a,i,fin){x.rig.world(1,0,.2,.2,V1);const n=fin?34:9;for(let q=0;q<n;q++){const h=RD()*TAU,v=1.4+RD()*(fin?4.2:2.2);G.spark(V1.x+(RD()-.5)*.5,V1.y+(RD()-.5)*.8,V1.z+(RD()-.5)*.5,Math.sin(h)*v,1.2+RD()*3,Math.cos(h)*v,.8+RD()*.6,.08+RD()*(fin?.18:.1),q%4?[.62,.48,.32]:[.80,.76,.66],1,{g:11,a:.95,dr:.8,fl:x.y+.03})}G.dust(x.x,x.y,x.z,fin?14:4,2.4,1);if(fin)G.shakeAt(x,.35)}};
// ------------------------------------------------------------------ the fight. it is on no map, and nobody counts it
const won=M=>!!M.R.boss.xie;
// Only the night of fights closes the passage to the lift. The story still lets you walk out.
const veil={b:'xie',x:-.5,y:FY,z:5.8,a:0,w:2.8,r:1};
G.CITIES.xuan.winds.push(veil);
// The shared path graph is built before the next fight is known.
G.hook('props',()=>{G.windOn(veil,false);veil.k=0;veil.m.visible=false},'xuan');
G.BOSSES.xie={id:'xie',city:'xuan',ord:-.5,k:'xie',dK:1,x:.3,y:FY,z:-10.9,yaw:PI,c:[0,C.z],in:[0,FY,3.2,PI],back:[-.6,FY,7.6],line:'他挂上去的，他又一根一根割断了',word:'棺材里有人在敲',down:'轮到他挂上去了',rem:[0,FY,C.z],open:1,lazy:1,hide:1,sr:7.1,qr:15,view:'den',cut:[0,C.z,8.7,0,1],due:(M,p)=>!M.rush&&(D.in(p)||LF.ph===2/* from the coffin one sees him at it, small, at the end of the way in */)};
Object.assign(G.ITEMS,{wuzixie:{id:'wuzixie',slot:'ring',n:'无字楔',w:1,wg:.5,d:'一口棺材一根楔，楔上写名字。这根他留给自己，没写。敌人被打跪以后，要多跪一半的时间'}});
Object.assign(G.ICOND||{},{wuzixie:[['f','#a07f58','M19 13H45L35 58H30Z'],['f','#7c6350','M34 13H45L35 58H33Z'],['f','#5a4030','M16 7H48V15H16Z'],['f','#cfc7b4','M26 20H37L35.500 35H28.500Z'],['s','#a89a78',3.4,'M22 41C28 45 37 45 42 41M23 46C29 50 36 50 40 46'],['k',1.3,'M24 20L28 38M41 20L36 40'],['g',1.4,'M19 10H40']]});
{const s0=G.sheet,a0=G.applySheet,c0=G.Actor.prototype.crack;G.sheet=(id,eq,...o)=>{const r=s0(id,eq,...o);r.wg=0;for(const s in eq){const q=G.ITEMS[eq[s]];if(q&&q.wg)r.wg+=q.wg}return r};G.applySheet=(a,s)=>{a0(a,s);a.b.wg=s.wg||0};
 G.Actor.prototype.crack=function(...o){const r=c0.apply(this,o),p=G.P;if(this.mon&&this.state==='broken'&&this.t===0&&p&&p.b.wg)this.brk*=1+p.b.wg;return r}}
G.CAST.xuan.loot.push({k:'x_xie',it:'wuzixie',x:3.1,y:FY,z:-10.2,b:'xie'});
// ------------------------------------------------------------------ what is drawn at all. the room is under the hill: from out there nobody sees it, but for the hole. and while the lens looks in through the rock, nobody sees what is out there
// Disposed meshes still hold the hillside's vertex buffers. Release the list when the other city goes up.
let ch=[];
G.hook('props',sc=>{ch=G.city==='xuan'?sc.children.filter(m=>m.isMesh&&!m.matrixAutoUpdate&&(m.material===G.wMat||m.material===G.cMat)):[]},'*');
const seen=M=>{const p=M&&M.p,c=G.cam.position;
  const inn=!!p&&D.in(p),lin=c.z<21&&c.y<10.5&&D.air(c.x,c.y,c.z,1)<1/* somebody has just left, and the lens has not */,off=inn||lin,cut=inn&&(G.U.uAr.value.w>.01||!!M.fight&&!!M.boss&&M.boss.id==='xie'),on=inn||!p||c.z>20.5&&c.z<76&&Math.abs(c.x)<24&&c.y<24||lin,mv=inn||on&&LF.ph>0/* from the ground one sees the hole, and not what hangs behind it */;D.hull.visible=cut;D.shell.visible=off&&!cut;for(const m of ch){const y=m.userData.layered;m.visible=y==='den'?on:y==='hill'?!off:!cut;if(y==='den')m.castShadow=inn}if(!mv){for(const c of CO){c.m.visible=c.l.visible=false}for(const m of[D.own,D.lid,D.ownR,D.rope,...D.fly])m.visible=false;for(const q of PG)q.m.visible=false}else{for(const c of CO)c.m.visible=true;D.own.visible=D.lid.visible=true}};
// ------------------------------------------------------------------ afterwards. R.xie: 1 the lid is on, 2 he hangs with the others, and the weight that was wanting is there
const BX=D.bench,TOP=FY+.67,HY=FY+5.0;let hoist=0,lidT=0;
const state=M=>M&&M.R&&!M.rush?won(M)?M.R.xie||0:0:0;
G.hook('run',M=>{putBack();if(won(M))for(const c of CO){c.st=2;c.th=0}hoist=0;lidT=0;if(!M.rush&&!won(M)){delete M.R.xie;/* another round: he is back at his bench, whatever became of him in the last one */G.charGeo('xie',undefined,0)}},'xuan');
G.hook('run',()=>{if(G.city!=='xuan')ch=[]},'*');
G.hook('down',(M,id)=>{if(id!=='xie')return;for(const q of PG)q.t=Math.min(q.t,.6);for(const c of CO)c.by=null;G.after(3.4,()=>{if(M.R.boss.xie&&!M.R.xie){M.R.xie=1;lidT=1e-3;G.sfx&&G.sfx.slide&&G.sfx.slide({x:BX[0],y:TOP,z:BX[2]},1.3);M.save()}})},'xuan');
G.hook('look',(M,p,act,nr)=>{if(M.rush||!won(M)||M.R.xie===2||hoist||lidT&&lidT<1.6||!nr({x:BX[0],y:FY,z:BX[2]+1.3},1.7))return null;if(!M.R.xie)M.R.xie=1;
  return{k:'box',n:'替他挂上去',f:act(()=>{M.R.xie=2;M.R.doors.lift3=1;hoist=1e-3;G.sfx&&G.sfx.chain&&G.sfx.chain(p,1);M.save()},G.REACH,.9,{x:BX[0],z:BX[2]})}},'xuan');
// ------------------------------------------------------------------ what gives him away before anybody has seen the hole
let tk=2.4,tn=0;const hears=(M,k)=>{G.sfx&&G.sfx.wood({x:D.hole.x,y:D.hole.y+1,z:20},k)};
{const t0=G.ui.toast;G.ui.toast=function(s,...o){const r=t0.call(this,s,...o),M=G.run;if(G.city==='xuan'&&M&&!M.rush&&!won(M)&&typeof s==='string'&&s.startsWith('上面没人应'))for(const x of[1.9,2.45,3.0])G.after(x,()=>{if(G.run!==M)return;hears(M,.9);if(x===3)G.ui.toast('半中腰，有人敲了三下')});return r}}
G.hook('tick',(M,dt)=>{const p=M.p,B=M.bs.xie;if(M.rush&&!B)return;if(!(B&&!B.a.dead))swing(dt,null,p);push(p);
  // struck off his box, he comes down like anything else
  {const a=B&&B.a,g=a&&a.state!=='ride'&&!a.sj?G.ground(a.x,a.z,a.y,.5,9)??FY:0;if(g&&(a.fv>0||a.y>g+.6)&&a.y>g){a.fv=(a.fv||0)+22*dt;a.y=Math.max(g,a.y-a.fv*dt);if(a.y<=g){a.fv=0;G.dust(a.x,g,a.z,14,3,1);G.shakeAt(a,.4);G.sfx&&G.sfx.thump(a,1)}}else if(a)a.fv=0}
  if(!M.rush&&!won(M)&&!M.fight&&!D.known()&&p.y<13&&hyp(p.x-D.hole.x,p.z-24)<11&&!(p.x*p.x>60&&p.z<20)){if((tk-=dt)<0){hears(M,.42);tk=++tn%3?.62:7.5}}},'xuan');
G.hook('prop',(M,dt)=>{if(!D.own||!CO[0].m)return;show(dt);const s=state(M),up=hoist?EASE.io(clamp((hoist-.5)/5)):s===2?1:0;if(hoist&&(hoist+=dt)){const h=hoist;if(h>.5&&h<5.6&&(D.cr=(D.cr||0)-dt)<0){D.cr=.5;G.sfx&&G.sfx.wood({x:0,y:FY+4,z:BX[2]},.35);G.sfx&&G.sfx.chain&&G.sfx.chain({x:0,y:FY+6,z:BX[2]},.35)}if(h>6){hoist=0;G.sfx&&G.sfx.gate();G.ui.toast('绞盘松开了。棺材能停在半中腰了')}}
  const y=lerp(TOP,HY,up),x=lerp(BX[0],0,up),z=lerp(BX[2],D.beams[1]-1.7,up),yw=BX[3],w=up>0?Math.sin(G.time*1.1)*.025*up:0;D.own.position.set(x,y,z);D.own.rotation.set(0,yw,w);D.ownR.visible=up>0;D.ownR.position.set(x,y,z);D.ownR.rotation.set(0,yw,w);
  if(lidT&&lidT<9)lidT+=dt;const l=s?lidT?EASE.io(clamp((lidT-.05)/1.3)):1:0;if(lidT>1.35&&lidT-dt<=1.35){G.sfx&&G.sfx.knock&&G.sfx.knock({x,y:TOP,z});G.dust(x,TOP+.7,z,8,1.6,.6)}
  // the lid: it leans against the trestle, until it is wanted
  const c=Math.cos(yw),n=Math.sin(yw),lx=lerp(.80,0,l),ly=lerp(-.02,.64,l),a1=lerp(-1.22,0,l);D.lid.position.set(x+c*lx,y+ly,z-n*lx);D.lid.rotation.set(0,yw,w+a1,'YXZ');
  // the rope he goes up on
  const B=M&&M.bs&&M.bs.xie,a=B&&B.a,r=D.rope,q=a&&!a.dead&&a.state==='ride'&&a.ai.rd,on=!!q&&q.ph!==1&&a.y>FY+.05;if(on){a.rig.world(5,0,-.08,0,V1);V2.set(q.c.x,PV,q.c.z);line(r,V2,V1)}r.visible=on;seen(M)},'xuan');
}
