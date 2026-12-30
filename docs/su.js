// 素: whoever sewed the robe. she waits for you to move first
'use strict';
{
const T=THREE,{B,M,BR,W}=G.parts,{e,zs,horn,legs,arms,torso,coat,hY,head,strip}=G.sculpt,MO=G.MONSTERS,MV=G.MOVES,A=G.poseAim,R=()=>Math.random(),P=o=>Object.assign({},G.POSE0,o),V=V3(),U=V3(),Y1=V3(0,1,0);
const WH=0xe3ddd0,WH2=0xcfc7b6,WH3=0xb3aa98,INK=0x0c0a0e,SKIN=0xcdbfae,RED=[1.75,.20,.09],HOTC=[2.4,.42,.15],PAL_=[.62,.58,.50];
// ---------- the woman herself: undyed cloth from head to foot, a rope round the waist, hair nobody has put up
W.zhen=s=>{s.p(B.w,K=>{for(let i=0;i<6;i++)K.lathe(0,-.085+i*.03,0,[[.024,0],[.031,.012],[.024,.026]],7,i%2?0x8e1f18:0xa3281e,M.cloth,{cap:false})});return{tip:1.70,mid:.8,g2:-.2}};
MO.su={n:'素',boss:1,duel:1,turn:7,cls:'Su',dim:{hip:1.05,wst:.19,sh:.50,shw:.168,ul:.30,fl:.30,tl:.52,sl:.49,hw:.074,nk:.515},wp:'zhen',hp:1500,po:270,sp:1.5,notes:460,scale:1.3,noGrip:1,r:.52,
 cape:[
  {b:2,w:.155,h:1.32,cols:7,rows:15,flare:2.0,top:[0,.200,-.098],c:0x0f0c12,c2:0x17131a,rag:.75,arc:.42,hang:.72,edge:.9},
  {b:2,w:.04,h:.66,cols:3,rows:10,flare:1.0,top:[.079,.085,.020],c:0x0f0c12,c2:0x17131a,rag:.6,arc:0,hang:.8,back:0,edge:.9},{b:2,w:.04,h:.60,cols:3,rows:10,flare:1.0,top:[-.079,.085,.020],c:0x0f0c12,c2:0x17131a,rag:.6,arc:0,hang:.8,back:0,edge:.9},
  {b:2,w:.05,h:.95,cols:3,rows:11,flare:1.05,top:[.03,.17,-.115],c:WH,c2:WH2,rag:.25,arc:0,hang:.4},{b:2,w:.05,h:.80,cols:3,rows:11,flare:1.05,top:[-.03,.17,-.115],c:WH,c2:WH2,rag:.25,arc:0,hang:.4},
  {b:0,w:.36,h:1.62,cols:8,rows:13,flare:2.1,top:[0,.02,-.115],c:WH,c2:WH3,rag:.3,arc:.4,hang:1},
  {b:4,w:.27,h:.62,cols:6,rows:8,flare:1.15,top:[0,-.165,-.01],c:WH,c2:WH2,rag:.18,arc:0,ax:1,back:0},{b:7,w:.27,h:.62,cols:6,rows:8,flare:1.15,top:[0,-.165,-.01],c:WH,c2:WH2,rag:.18,arc:0,ax:1,back:0}],
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s);legs(s,WH3,WH3,.8,{cuff:0,boot:WH2});torso(s,WH,.90,{belt:WH2,bk:WH2});arms(s,WH2,SKIN,.74,{cuff:0});
  // the sleeves open from the elbow; what hangs below them is cloth
  const sy=Y+d.sh-.18;for(const q of[1,-1]){const x=q*d.shw,ey=sy-d.ul,wy=ey-d.fl;s.p(q>0?B.fL:B.fR,K=>{K.loft([e(wy+.030,.056,.074,-.020,x),e(wy+.12,.055,.068,-.016,x),e(ey-.03,.056,.060,-.004,x),e(ey+.05,.05,.054,0,x)],12,WH,M.cloth,{fold:.06,fk:5});K.loft([e(wy+.026,.058,.076,-.020,x),e(wy+.044,.058,.076,-.020,x)],12,WH3,M.cloth)})}
  // a short cape of raw hemp over the shoulders, the edge never hemmed: that is how you know whom she mourns
  for(const q of[1,-1])s.p(B.ch,K=>{const a0=q>0?-PI/2:PI/2+.30,a1=q>0?PI/2-.30:PI*1.5;K.loft([e(Y+.045,.262,.186,-.010),e(Y+.12,.250,.176,-.008),e(Y+.22,.232,.160,-.004),e(Y+.31,.205,.138,.0),e(Y+.365,.160,.116,0),e(Y+.41,.098,.094,.0),e(Y+.445,.074,.078,.002)],20,WH,M.cloth,{a0,a1,jag:.10,fold:.07,fk:9,g0:.72,g1:1.05});K.loft([e(Y+.06,.254,.180,-.010),e(Y+.22,.224,.154,-.004),e(Y+.34,.180,.122,0)],20,WH3,M.cloth,{a0,a1,jag:.10,fold:.07,fk:9,g0:.5})},q>0?B.uL:B.uR,(x,yy)=>smooth(.09,.24,Math.abs(x))*.62*smooth(Y+.44,Y+.30,yy));
  coat(s,WH,.045,{fw:.30,fd:.29,gap:.035,gapb:.02,r:.93,jag:.05,fold:.13,fk:10,lining:WH3,bz:-.03,lw:.40,g0:.72,seg:26});coat(s,WH2,.44,{fw:.235,fd:.21,gap:.30,gapb:.05,r:.97,jag:.10,fold:.11,fk:8,g0:.7,seg:22,lw:.5,bz:-.02});
  s.p(B.hip,K=>{ // hemp rope, knotted at the side, both ends left long
   for(let r=0;r<3;r++){const L=[];for(let i=0;i<=22;i++){const a=i/22*TAU;L.push([Math.cos(a)*.128,Y-.045-r*.021+Math.sin(a*2)*.004,Math.sin(a)*.106])}horn(K,L,()=>.0125,r%2?0x8d7e60:0x9e8f70,M.cloth,5,{cap:0,j:.1})}
   for(const[a,l,b]of[[.9,.62,.10],[1.15,.50,.15]])horn(K,[[Math.cos(a)*.13,Y-.06,Math.sin(a)*.112],[Math.cos(a)*(.155+b*.3),Y-.06-l*.5,Math.sin(a)*.14+b],[Math.cos(a)*(.16+b*.3),Y-.06-l,Math.sin(a)*.15+b]],[.012,.011],0x9e8f70,M.cloth,5)},B.tL,(x,yy)=>smooth(Y-.1,.5,yy)*.4);
  s.p(B.ch,K=>{ // the collar crosses the wrong way round, as it does on the dead
   for(const q of[1,-1])horn(K,[[q*.066,Y+.425,.030],[q*.060,Y+.385,.078],[q*.032,Y+.27,.1285],[-q*.035,Y+.13,.132],[-q*.10,Y+.0,.100]],()=>.0235,q>0?0x17131a:0x231e24,M.cloth,6,{flat:.42,cap:0});for(const r of[0,1])K.loft([e(Y+.40+r*.02,.078-r*.010,.078-r*.008,.002),e(Y+.455+r*.018,.060-r*.004,.062-r*.004,.0)],14,r?WH2:WH3,M.cloth,{});
   // a square of hemp pinned over the heart
   K.at(.092,Y+.235,.168,.34,()=>{K.box(0,-.05,0,.078,.098,.006,0x9e8f70,M.cloth,{j:.05});K.box(0,.040,.004,.012,.012,.008,0x3a1210,0,{j:0})})});
  head(s,SKIN,{r:.90,jaw:.90,shut:1,lip:[.74,.36,.34],brow:0x2a2024,mark:(paint,stroke,cv)=>{for(const q of[-1,1]){// lids that have been sewn down, and the ends of the thread left hanging
    const E=t=>{const u=t*2-1;return[q*(.0310+u*.0165),.1250+u*.0026-.0036*(1-u*u)]};stroke(cv(E),t=>.0008+.0011*Math.sin(t*PI),INK,.0030);for(let i=0;i<6;i++){const p=E((i+.5)/6);stroke([[p[0]-.0007,p[1]+.0058],[p[0]+(i%2?.0007:-.0004),p[1]],[p[0]+.0006,p[1]-.0062]],()=>.00078,0x3a1210,.0034)}const z=E(.92);stroke(cv(t=>[z[0]+q*.002*Math.sin(t*3),z[1]-.004-t*.030],6),t=>.0007,0x6a1712,.0028)}}});
  s.p(B.hd,K=>{ // hair down to the knees, a band of hemp across the brow
   const r=.9;K.loft([e(y+.050*r,.074*r,.070*r,-.036*r),e(y+.12*r,.086*r,.090*r,-.024*r),e(y+.185*r,.089*r,.102*r,-.014*r),e(y+.235*r,.078*r,.092*r,-.012*r),e(y+.272*r,.050*r,.060*r,-.014*r),e(y+.285*r,.012*r,.016*r,-.014*r)],22,0x0f0c12,M.cloth,{cap:3,a0:PI*.90,a1:PI*2.10,g0:.8,fold:.03,fk:17});
   K.loft([e(y+.208*r,.0795*r,.0955*r,-.0085*r),e(y+.235*r,.074*r,.088*r,-.010*r),e(y+.262*r,.056*r,.069*r,-.012*r),e(y+.280*r,.032*r,.040*r,-.014*r),e(y+.287*r,.008*r,.010*r,-.014*r)],24,0x0f0c12,M.cloth,{cap:3,fold:.02,fk:21});
   // parted in the middle and drawn back over the ears
   for(const q of[-1,1])for(let i=0;i<6;i++){const t=i/5,A=lerp(.10,1.15,t);horn(K,[[q*.006,y+(.266-.03*t)*r,(.070-.03*t)*r],[q*(.030+.030*t)*r,y+(.236-.012*t)*r,(.086-.030*t)*r],[q*(.070+.008*t)*r,y+(.172-.02*t)*r,(.058-.045*t)*r],[q*.084*r,y+(.095+.02*t)*r,(.026-.05*t)*r]],u=>.0125*(1-.45*Math.abs(u*2-1)),i%2?0x17131a:0x0f0c12,M.cloth,5,{flat:.55,cap:3})}
   
   const L=[];for(let i=0;i<=26;i++){const a=i/26*TAU;L.push([Math.cos(a)*.0935*r,y+.190*r-.006*Math.sin(a),Math.sin(a)*.1035*r-.004*r])}for(const o of[-.008,.008])horn(K,L.map(v=>[v[0],v[1]+o,v[2]]),()=>.0092,WH,M.cloth,5,{cap:0})})}};
G.GLOW.su=[1.7,1.55,1.25];
// ---------- poses
const IDL=P({w:[-.30,-.50,-.02],d:[-.26,-.24,-1],lh:[.13,-.10,.33],c:[.10,.22,0],hd:[.20,-.12,.05],h:[0,0,0],fw:.32}),WLK=P({w:[-.30,-.50,-.04],d:[-.26,-.22,-1],lh:[.13,-.12,.34],c:[.16,.18,0],hd:[.16,-.10,.04],fw:.4});
const STILL=P({w:[-.075,-.12,.36],d:[.03,1,.02],lh:[.045,.12,.375],c:[.02,-.10,0],hd:[.14,.06,0],h:[0,-.02,0],fw:.3}),PULL=P({w:[-.32,-.40,-.10],d:[-.3,-.1,-1],lh:[.10,.26,.40],c:[-.16,.42,0],hd:[-.05,-.35,0],h:[0,-.06,-.08],fw:.9}),YANK=P({w:[-.34,-.30,-.16],d:[-.4,.1,-1],lh:[.34,.02,-.22],c:[-.05,1.0,0],hr:[0,.3,0],hd:[0,-.9,0],h:[0,-.14,-.20],fw:1.5}),HOP=P({w:[-.10,.10,.30],d:[.25,.55,.8],lh:[.40,.10,.05],c:[.30,.2,0],hd:[-.2,-.2,0],hr:[.4,.3,0],h:[0,.05,0]}),RISE0=P({w:[-.06,.06,.30],d:[.02,1,.02],lh:[.05,.18,.30],h:[0,-.62,0],c:[.62,0,0],hd:[.60,0,0],fw:.5}),RISE1=P({w:[-.08,-.12,.34],d:[.02,1,.02],lh:[.045,.10,.35],h:[0,-.02,0],c:[.10,0,0],hd:[.36,0,0],fw:.3});
G.IDLE.zhen=IDL;G.RUN.zhen=WLK;
Object.assign(G.KIND,{
 // straight stitch: the free hand shows where it will go
 z1:{A:A({w:[-.30,-.05,-.34],d:[.10,-.03,1],lh:[.05,.02,.50],c:[.02,-1.0,0],hr:[0,-.35,0],hd:[.02,.95,0],h:[0,-.12,-.18],fw:1.2}),M:A({w:[-.16,-.10,.24],d:[.03,-.02,1],lh:[.30,-.06,.12],c:[.14,-.1,0],h:[0,-.16,.12],fw:1.5}),E:A({w:[-.02,-.08,.64],d:[0,-.02,1],lh:[.42,-.05,-.28],c:[.20,.75,0],hr:[.05,.25,0],hd:[-.06,-.7,0],h:[0,-.22,.32],fw:2.0}),ro:0,arc:.28},
 // the seven: short, from the wrist, first one side then the other
 z2:{A:A({w:[-.26,-.02,.04],d:[.10,-.04,1],lh:[.10,.0,.40],c:[.05,-.55,0],hd:[.04,.5,0],h:[0,-.08,-.06],fw:.9}),M:A({w:[-.14,-.06,.34],d:[.02,-.02,1],lh:[.16,-.06,.26],c:[.12,-.05,0],h:[0,-.10,.06],fw:1.1}),E:A({w:[-.03,-.06,.60],d:[-.02,-.03,1],lh:[.30,-.14,.02],c:[.16,.50,0],hd:[0,-.45,0],h:[0,-.13,.18],fw:1.4}),ro:0,arc:.32},
 // nailed down: point below, both hands above
 z3:{A:A({w:[-.05,.44,.20],d:[.02,-1,.10],lh:[.05,.50,.20],c:[-.36,0,0],hr:[-.1,0,0],hd:[.45,0,0],h:[0,.05,-.10],fw:.6}),M:A({w:[-.05,.10,.42],d:[0,-1,.06],lh:[.05,.18,.42],c:[.2,0,0],h:[0,-.12,.05],fw:1}),E:A({w:[-.04,-.16,.50],d:[0,-1,.04],lh:[.05,-.06,.50],c:[.66,0,0],hd:[-.1,0,0],h:[0,-.42,.12],fw:1.4}),ro:0,arc:3.2},
 // let go of it
 z4:{A:A({w:[-.34,.24,-.30],d:[.06,.10,1],lh:[.06,.12,.50],c:[-.14,-1.05,0],hr:[0,-.3,0],hd:[0,1,0],h:[0,-.06,-.20],fw:1.1}),M:A({w:[-.14,.12,.34],d:[0,0,1],c:[.16,.1,0],h:[0,-.12,.1],fw:1.4}),E:A({w:[-.02,-.02,.60],d:[.0,-.05,1],lh:[.20,-.05,.30],c:[.24,.60,0],hd:[-.06,-.55,0],h:[0,-.16,.22],fw:1.6}),ro:0,arc:.3}});
// ---------- moves. 0 to 6 belong to the robe, su to her
const mv=(k,wu,ac,rc,d,p,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st:0,re,armor:1},o);
MV.su={L:[
 mv('z1',.66,.15,.78,25,40,2.55,{lun:3.4,far:9}),
 mv('u',.40,.16,.66,21,36,2.35,{lun:1.1}),
 mv('z1',.42,.14,.86,24,40,2.55,{lun:5.2,far:9}),
 mv('r',.70,.20,.46,24,42,2.65,{lun:1.5,arc:1.45}),mv('l',.40,.20,.80,24,42,2.65,{lun:1.2,arc:1.45}),
 mv('z2',.54,.09,.44,11,16,2.5,{lun:1.2,far:7}),mv('z2',.17,.09,.44,11,16,2.5,{lun:.9,far:7}),
 mv('z4',.64,.12,1.25,0,0,0,{fly:1,far:13}),
 mv('z3',.92,.13,1.0,31,60,1.5,{lun:.8,arc:3.2,big:1,shock:{r:3.4,d:14,p:32,sp:12}}),
 mv('z1',.15,.13,.8,28,46,2.7,{lun:4.2,far:8})]};
[['直缝','她左手指着的地方，就是针要去的地方。往旁边让半步'],['挑','从下往上的一针，接在别的招后面。别急着上'],['回针','她往后退一步，不是怕你，是要扎回来'],['平缝','针有一人长，往后退躲不开。往前滚，或者弹开'],['回缝','平着扫过去，还要扫回来'],['七针','先两下，再两下，最后三下。中间会停一停'],['七针','先两下，再两下，最后三下。中间会停一停'],['收线','针飞出去还要收回来，两次都会扎到人'],['钉','针举过头顶就退开，扎下去会震开一圈'],['停针','她把针立在眼前不动的时候，别碰她']].forEach(([n,t],i)=>{MV.su.L[i].nm=n;MV.su.L[i].tp=t});
// gd: what can be done about it, see blow.js. a sleeve is an arm. all of it turning is more than an arm, and the whole weight of it coming down or shaken out is nothing to put a blade against
const RM=[
 {id:0,re:4.4,at:.24,wu:1.0,ac:.46,rc:1.0,d:26,p:46,nm:'拂袖',tp:'哪边的袖口发红，就从哪边扫过来。贴近衣摆，或者迎着袖子滚过去'},
 {id:0,re:4.4,at:.13,ret:1,wu:.44,ac:.44,rc:1.15,d:26,p:46,nm:'返袖',tp:'扫过去还会扫回来'},
 {id:2,re:4.2,at:.15,wu:1.1,ac:2.3,rc:1.7,d:22,p:44,gd:1,nm:'走马灯',tp:'它转起来的时候，贴着衣摆反而打不到。转完要晕一会儿'},
 {id:3,re:2,at:.09,wu:1.55,ac:.12,rc:2.2,d:36,p:70,gd:2,nm:'罩',tp:'它一升上去就看地上的圈，圈不动了再滚开。落下来以后随便打'},
 {id:4,re:4.2,at:.03,wu:.80,ac:.26,rc:.8,d:24,p:42,nm:'穿针',tp:'衣襟上先鼓起一点红，针就从那里出来。往旁边躲'},
 {id:5,re:12,at:.5,wu:.70,ac:3.0,rc:.8,d:18,p:30,nm:'落针',tp:'天上落七根针，两下，两下，三下。绕着小圈跑，别走直线'},
 {id:6,re:3,at:.1,wu:.72,ac:.16,rc:.9,d:22,p:44,gd:2,nm:'抖',tp:'衣摆往里一收，就要抖开了，退出三步'}];
G.RMOVES=RM;
// ---------- needles that are not in anybody's hand
let NP=null;const npool=()=>{if(!NP){NP=Array.from({length:8},()=>{const m=new T.Mesh(G.needleGeo(),G.fadeMat());m.castShadow=true;m.frustumCulled=false;m.visible=false;G.scene.add(m);return{m,on:0,t:0,x:0,y:0,z:0}})}return NP};
const Q=new T.Quaternion(),DN=V3(0,-1,0),X1=V3(1,0,0),FLIP=new T.Quaternion().setFromAxisAngle(X1,PI);
const segHit=(p,x0,z0,x1,z1,w)=>{const dx=x1-x0,dz=z1-z0,l=hyp(dx,dz)||1e-3,t=clamp(((p.x-x0)*dx+(p.z-z0)*dz)/(l*l));return hyp(p.x-x0-dx*t,p.z-z0-dz*t)<w+p.r};
// ---------- both of them
const HB=5.4,YAW=(a,t,r,dt)=>a+clamp(angDiff(a,t),-r*dt,r*dt);
G.Su=class extends G.Actor{
  get poM(){return this.wr?230:this.def.po}
  reset(x,y,z,yaw){const f=!this.robe;if(f){this.robe=new G.Robe();const mk=()=>{const m=new T.Mesh(G.needleGeo(),G.fadeMat());m.castShadow=true;m.frustumCulled=false;m.visible=false;G.scene.add(m);return m};this.nd=mk();this.sn=mk();npool()}
    super.reset(x,y,z,yaw);this.hpS=this.hpM;this.wr=1;this.hpM=Math.round(1050*(this.hpK||1));this.hp=this.hpM;this.duel=false;this.floor=1;this.r=1.05;this.name='百衣';this.flyP=null;this.th=0;this.thF=0;this.nf=null;this.sh=0;this.shN=0;this.stb=null;this.lkY=2.9;this.hide=1;this.mk=null;
    const R=this.robe;R.set(x,y,z,yaw);R.cols=[];for(const n of NP)n.on=0,n.m.visible=false;if(!f)for(let i=0;i<60;i++)R.step(1/60);/* the cloth settles where it is put, not when it is made */this.mesh.visible=false;return this}
  remove(){super.remove();if(this.robe){this.robe.remove();for(const m of[this.nd,this.sn]){G.scene.remove(m);m.material.dispose()}this.robe=null}for(const n of NP)n.on=0,n.m.visible=false}
  begin(m,tag){if(!this.wr){super.begin(m,tag);return}this.mv=this.lm=m;this.state='atk';this.t=0;this.did=0;this.vol=0;this.tele=0;this.sp=1;this.wt=m.wu*(this.ai.pace||1);this.atkN=(this.atkN||0)+1;this.hit=new Set();this.tg=G.P;this.sw=0;this.aim=Math.atan2(G.P.x-this.x,G.P.z-this.z);G.sfx&&G.sfx.wind(this,m)}
  strike(o,d,p,x,z,q={}){const dx=o.x-x,dz=o.z-z,l=hyp(dx,dz)||1;return this.land(o,d,p,dx/l,dz/l,null,{dir:[dx/l,0,dz/l],...q})}
  hurt(d,p,by,dx,dz,o={}){if(!this.wr){const r=super.hurt(d,p,by,dx,dz,o);if(r===1&&by&&by.isP&&!o.shock&&!o.quiet&&(by.tag==='H'||by.tag==='H2'||by.tag==='U')&&by.state==='atk')this.snip(1);return r}
    if(this.state==='shed'||this.up_)return 0;const r=super.hurt(d,p,by,dx,dz,o);if(r===1&&by){const R=this.robe,k=clamp(d/24,.5,2.2),x=o.proj||o.shock?this.x-dx*1.5:by.x+dx*1.1,z=o.proj||o.shock?this.z-dz*1.5:by.z+dz*1.1;R.kick(x,by.y+1.2,z,dx*7*k,2.4*k,dz*7*k,1.8);R.body.u.uFl.value=Math.min(1,.55*k);G.sfx&&G.sfx.rip&&G.sfx.rip(this,k)}return r}
  // a sleeve turned aside goes back the way it came
  opened(by,k=1,gun){if(!this.wr){super.opened(by,k,gun);return}if(this.dead||this.state!=='atk')return;const more=this.ai.q.length>0;G.sfx&&G.sfx.opened(this);this.po+=(more?44:72)*k;this.poT=5;const B=this.robe;B.rv+=(this.sd||1)*3.2;B.svx-=Math.sin(this.yaw)*5;B.svz-=Math.cos(this.yaw)*5;this.sw=9;if(this.po>=this.poM){this.crack();return}if(more&&!gun){this.t=Math.max(this.t,this.wt+this.mv.ac);return}this.ai.q.length=0;this.state='reel';this.t=0;this.mv=null}
  crack(dx,dz){super.crack(dx,dz);this.nf=null;if(!this.wr){this.snip(9);return}this.brk=4.9;this.kx=this.kz=0;this.up_=0;this.stb=null;if(this.mk){this.mk.hold=0;this.mk.l=.01;this.mk=null}const R=this.robe,s=this.sd||1;this.fs=s;R.held[s<0?0:1]=0;R.held[s<0?2:3]=0;R.end(s,V);G.burst(V.x,V.y,V.z,18,5,PAL_,{life:.5,size:.1,kind:3});G.sfx&&G.sfx.twang&&G.sfx.twang(this,1)}
  recoil(n){if(this.wr){this.po+=n;this.poT=4;if(this.po>=this.poM&&this.state!=='broken'&&this.state!=='shed')this.crack();return}super.recoil(n)}
  die(by,dx,dz){super.die(by,dx,dz);this.nf=null;this.snip(9);for(const n of NP)if(n.on)n.on=3,n.t=0}
  // ---- threads between her fingers and you
  sew(n=1){const p=G.P;if(!p||p.dead||this.wr||this.dead)return;const k=this.th;this.th=Math.min(3,this.th+n);if(this.th>k){this.thF=1;G.sfx&&G.sfx.twang&&G.sfx.twang(p,.5+.2*this.th);G.burst(p.x,p.ly+1.2,p.z,8,3,RED,{life:.4,size:.08,kind:3});if(this.th===1&&!G.sewN){G.sewN=1;G.ui.toast('线缝到你身上了。三根就会被她拽过去')}else G.ui.word(['','一根线','两根线','三根线'][this.th])}}
  snip(n=1){if(!this.th)return;const p=G.P;this.th=Math.max(0,this.th-n);this.rig.world(5,0,-.08,.04,V);for(let i=0;i<9;i++){const t=i/9;G.spark(lerp(V.x,p.x,t),lerp(V.y,p.ly+1.2,t),lerp(V.z,p.z,t),(R()-.5)*1.4,.6,(R()-.5)*1.4,.5,.09,RED,3,{g:3})}G.sfx&&G.sfx.twang&&G.sfx.twang(p,1.4);if(n<9)G.ui.word('断线')}
  // ---- frames
  tick(dt){this.thF=Math.max(0,this.thF-dt*2);npTick(this,dt);if(!this.wr){if(this.state==='yank'){this.yank(dt);this.pose(dt);return}super.tick(dt);if(!(this.hs>0))this.throwTick(dt);return}
    const h=this.hs>0;this.tickR(dt);this.pose(h?.0001:dt)}
  tickR(dt){if(this.dead)return;if(this.hs>0){this.hs-=dt;return}const R=this.robe,S=this.state,m=this.mv,ai=this.ai;this.t+=dt;this.inv-=dt;this.hurtT-=dt;this.barT-=dt;this.poT=(this.poT||0)-dt;if(this.poT<0)this.po=Math.max(0,this.po-14*dt);if(this.emerge>0)this.emerge-=dt;
    this.r=this.up_?.01:1.05;{const dx=this.x-25,dz=this.z+52,d=hyp(dx,dz);if(d>8&&!this.free_){this.x=25+dx/d*8;this.z=-52+dz/d*8}}
    const kd=Math.exp(-6*dt);if(Math.abs(this.kx)+Math.abs(this.kz)>.05){G.walk(this,this.kx*dt,this.kz*dt,this.r);this.kx*=kd;this.kz*=kd}
    if(S==='shed'){this.shed(dt);return}
    if(this.hp<=1.001&&!this.ex&&(S!=='broken'||this.t>.5)){this.shed0();return}
    R.wind=1;R.grav=12.5;R.bell=1;let H=HB,rl=0,pf=26,kH=60,cH=13;this.h0=damp(this.h0||0,0,9,dt);R.hot(0,S==='atk'&&G.grade(m)===2?-this.h0:this.h0);for(const i of[1,2])R.hot(i,this['g'+i]=damp(this['g'+i]||0,0,9,dt));
    const c=[H,rl,pf,kH,cH];if(S==='free'){this.sd=0;ai&&this.drift(dt)}else if(S==='atk')this.play(m,this.t,dt,c);else if(S==='reel'){c[1]=.22*Math.sin(this.t*7)*Math.exp(-this.t*2);c[0]=HB+.2;if(this.t>1.15)this.state='free'}
    else if(S==='broken'){const s=this.fs;c[0]=2.95;c[1]=-s*.74;c[2]=5;c[3]=95;c[4]=9;R.wind=.5;if(this.t>.28&&this.t-dt<=.28){R.end(s,V);G.dust(V.x,this.y,V.z,10,2.4,.8);G.shakeAt(this,.4);G.sfx&&G.sfx.thump(this,1)}if(this.t>this.brk){this.state='free';this.ex=false;this.xb=null;R.held.fill(1);this.po=0;this.ai.cd=.5;G.sfx&&G.sfx.twang&&G.sfx.twang(this,1)}}
    [R.HT,R.rT,R.pf,R.kH,R.cH]=c;R.x=this.x;R.z=this.z;R.fy=this.y;R.yaw=this.yaw}
  drift(dt){const v=hyp(this.mx,this.mz);this.vx=damp(this.vx||0,this.mx*1.7,3,dt);this.vz=damp(this.vz||0,this.mz*1.7,3,dt);if(hyp(this.vx,this.vz)>.03)G.walk(this,this.vx*dt,this.vz*dt,this.r);if(this.faceT!=null)this.yaw=YAW(this.yaw,this.faceT,1.7,dt)}
  play(m,t,dt,c){const p=G.P,a=this,B=this.robe,w=this.wt,x=t-w,on=q=>t>=q&&t-dt<q,near=q=>q>0&&!p.dead&&p.state!=='leap',th=Math.atan2(p.x-this.x,p.z-this.z);
    if(!this.tele&&t>w-.34&&m.id!==5){this.tele=1;const s=m.id===0?this.sd:0;B.end(s*1.0,V);if(m.id===4)V.set(this.x+Math.sin(this.aim)*2,this.y+1.4,this.z+Math.cos(this.aim)*2);if(m.id===0)V.y-=1.4;if(m.id===3)V.set(this.x,this.y+.3,this.z);this.glint(V,m,1.8);G.sfx&&G.sfx.tele(this,G.grade(m))}
    if(m.id===0){ // one end of the pole goes down, and the whole of it comes round
      if(!this.sw){this.sw=1;if(!m.ret||!this.sd)this.sd=angDiff(this.yaw,th)>=0?1:-1;if(!m.ret&&R()<.5)this.sd*=-1;this.y0=th;const s=this.sd;this.sa=m.ret?this.yaw:th+s*.62;this.sb=m.ret?this.yaw+s*3.0:th-s*2.35;this.pa=null}
      const s=this.sd,u=clamp(x/m.ac),g=s>0?1:2;this['g'+g]=x<m.ac?Math.max(this['g'+g],smooth(.15,.8,t/w)):this['g'+g];
      if(x<0){if(this.sw<9&&t<w*.7&&!m.ret){this.sa=th+s*.62;this.sb=th-s*2.35}this.yaw=dampAng(this.yaw,this.sa+s*.22*smooth(.5,1,t/w),m.ret?9:5,dt);c[0]=lerp(HB,4.2,smooth(.2,1,t/w));c[1]=-s*.36*smooth(.1,.8,t/w)}
      else if(this.sw<9&&x<m.ac+.02){const ya=this.yaw;this.yaw=lerp(this.sa,this.sb,EASE.io(u));if(on(w))this.yaw0=ya;c[0]=4.0;c[1]=-s*.42;c[3]=120;B.grav=9;if(on(w)){G.sfx&&G.sfx.loose&&G.sfx.loose(this)}
        const A1=this.yaw+s*PI/2,A0=this.pa??A1;this.pa=A1;const d=hyp(p.x-this.x,p.z-this.z),q=angDiff(A0,th),e=angDiff(A0,A1);if(near(1)&&Math.abs(e)>1e-3&&!this.hit.has(p)&&d>1.5&&d<6.6+p.r&&Math.abs(p.y-this.y)<1.8&&Math.sign(e)*q>-.26&&Math.sign(e)*q<Math.abs(e)+.10){this.hit.add(p);const k=Math.sign(e);this.land(p,m.d,m.p,Math.cos(A1)*k*.9+Math.sin(A1)*.4,-Math.sin(A1)*k*.9+Math.cos(A1)*.4,null,{})}
        if(R()<dt*70){const r=3+R()*3;G.dust(this.x+Math.sin(A1)*r,this.y,this.z+Math.cos(A1)*r,1,1.6,.6)}}
      else{c[0]=lerp(4.4,HB,clamp((x-m.ac)*1.6));c[1]=-s*.2*Math.max(0,1-(x-m.ac)*2)}}
    else if(m.id===2){const T1=m.ac,om=x<0?0:6.0*smooth(0,.35,x)*smooth(T1,T1-.25,x);if(x<0){if(!this.sw){this.sw=1;this.sd=R()<.5?1:-1}this.yaw-=this.sd*.55*dt*smooth(.3,1,t/w);c[0]=lerp(HB,6.1,smooth(0,.6,t/w));c[2]=-14;this.g1=this.g2=smooth(.2,.9,t/w)}
      else if(x<T1){this.g1=this.g2=1;this.yaw+=this.sd*om*dt;c[0]=3.55;c[1]=.10*Math.sin(x*3);c[2]=44;c[3]=60;B.grav=24;B.bell=1.15;
        const d=hyp(p.x-this.x,p.z-this.z);if(d>.3&&x<T1-.3){const l=1.5*dt;G.walk(this,Math.sin(th)*l,Math.cos(th)*l,this.r)}
        for(const s of[1,-1]){const A=this.yaw+s*PI/2,q=angDiff(A,th)*this.sd;if(near(1)&&om>2.5&&d>2.45&&d<6.2+p.r&&q<.12&&q>-.30&&!(this['ht'+s]>x-.4&&this['ht'+s]<=x)){this['ht'+s]=x;this.land(p,m.d,m.p,Math.cos(A)*this.sd,-Math.sin(A)*this.sd,null,{});break}}
        if(R()<dt*90){const a=R()*TAU,r=4+R()*2;G.dust(this.x+Math.sin(a)*r,this.y,this.z+Math.cos(a)*r,1,1.8,.6)}}
      else{const k=x-T1;c[0]=lerp(3.6,HB,smooth(.3,1.5,k));c[1]=.30*Math.sin(k*6.5)*Math.exp(-k*1.3);this.yaw+=this.sd*2.2*Math.exp(-k*3)*dt;this['ht1']=this['ht-1']=-9}}
    else if(m.id===3){ // pulled up out of sight; what is left of it is a ring on the floor
      const lk=w-.36;if(on(.01)||!this.sw){this.sw=1;this.mk=null;G.sfx&&G.sfx.leap(this);for(const q of B.all)q.puff(-9)}
      if(x<0){c[0]=t<.22?4.9:13.5;c[3]=t<.22?90:26;c[4]=t<.22?16:9;c[2]=-10;this.up_=B.H>7.4?1:0;if(t>.42&&t<lk){const k=1-Math.exp(-(t-.42)*9*dt*4);const nx=lerp(this.x,p.x,k),nz=lerp(this.z,p.z,k);G.walk(this,nx-this.x,nz-this.z,.6)}
        if(t>.5&&!this.mk){this.mk=G.teleFx(this.x,this.y,this.z,2.7,w-.5+.05,[1.6,.34,2.5])}if(this.mk&&t<lk+dt)this.mk.m.position.set(this.x,this.y+.08,this.z)}
      else{this.up_=0;c[0]=1.55;c[3]=x<.6?520:60;c[4]=x<.6?34:14;c[2]=x<.35?60:14;B.wind=.4;if(on(w)){this.mk=null;B.H=Math.min(B.H,7.5);B.Hv=-40}
        if(on(w+.09)){for(const q of B.all)q.puff(7);G.dust(this.x,this.y,this.z,22,5,1);G.ringFx(this.x,this.y,this.z,.5,3.4,.5,HOTC,.5);G.shakeAt(this,.65);G.sfx&&G.sfx.boom(this,5);if(near(1)&&hyp(p.x-this.x,p.z-this.z)<2.55+p.r&&Math.abs(p.y-this.y)<1.6)this.strike(p,m.d,m.p,this.x,this.z,{shock:0})}
        if(x>m.rc-.55){c[0]=HB;c[3]=40;c[4]=11}}}
    else if(m.id===4){ // from the inside, through the cloth
      const s=Math.sin(this.aim),k=Math.cos(this.aim);if(x<0){if(t<w-.24)this.aim=dampAng(this.aim,th,9,dt);this.yaw=dampAng(this.yaw,this.aim,6,dt);const q=smooth(w-.5,w,t);this.h0=q*.7;if(q>0)B.body.kick(this.x+s*1.5,this.y+1.35,this.z+k*1.5,s*.8*q,0,k*.8*q,.8);c[0]=HB-.35*q;this.stb={a:this.aim,l:lerp(.2,1.75,q),k:q}}
      else{const L=x<.07?lerp(1.75,6,x/.07):x<.24?6:lerp(6,.2,smooth(.24,.55,x));this.stb=x<.55?{a:this.aim,l:L,k:1}:null;c[0]=HB-.3;if(on(w)){for(let i=0;i<10;i++){const l=1.6+i*.46;G.spark(this.x+s*l,this.y+1.36,this.z+k*l,s*9,0,k*9,.16+i*.008,.34-i*.018,HOTC,0,{dr:3})}G.spark(this.x+s*5.4,this.y+1.36,this.z+k*5.4,0,0,0,.16,1.5,HOTC,0);B.body.kick(this.x+s*1.6,this.y+1.35,this.z+k*1.6,s*9,.5,k*9,.8);B.svx+=s*3;B.svz+=k*3;G.sfx&&G.sfx.stab(this,p)}
        if(x<.17&&near(1)&&!this.hit.has(p)&&Math.abs(p.y-this.y)<1.6&&segHit(p,this.x+s*.6,this.z+k*.6,this.x+s*L,this.z+k*L,.22)){this.hit.add(p);this.land(p,m.d,m.p,s,k,null,{})}}}
    else if(m.id===5){const SQ=[0,.30,1.0,1.30,2.0,2.24,2.48];c[0]=HB+.5;c[1]=.16*Math.sin(t*2.2);this.yaw=YAW(this.yaw,th,1.2,dt);this.h0=Math.max(this.h0,x<0?smooth(0,1,t/w)*.5:.2);SQ.forEach((q,i)=>{if(on(w+q))fall(this,m,i);if(i&&on(w+q+.50))this.vol++});if(on(w+m.ac+.1))for(const n of NP)if(n.on===2)n.on=3,n.t=0}
    else if(m.id===6){if(x<0){c[0]=HB+.75*smooth(0,.8,t/w);c[2]=-46;this.h0=smooth(.1,.8,t/w)}else{c[0]=x<.5?5.55:HB;c[2]=x<.35?74:26;B.bell=1.35;if(on(w)){for(const q of B.all)q.puff(12);G.sfx&&G.sfx.loose&&G.sfx.loose(this);this.shock({r:3.9,d:m.d,p:m.p,sp:15});G.shakeAt(this,.45)}}}
    if(x>m.ac+(this.linked()?Math.min(m.rc,m.lk??.16):m.rc)){const lk=this.ai.q.length;this.state='free';this.t=0;this.mv=null;this.stb=null;this.up_=0;if(lk)this.ai.next()}}
  linked(){return this.wr?this.ai.q.length>0:super.linked()}
  // ---- the threads let go one after another, and somebody stands up out of it
  shed0(){this.state='shed';this.t=0;this.inv=99;this.mv=null;this.up_=0;this.stb=null;this.hp=1;this.po=0;this.ex=false;this.xb=null;this.shN=0;this.ai.q.length=0;G.shocks.length=0;for(const n of NP)if(n.on)n.on=3,n.t=0;if(this.mk){this.mk.hold=0;this.mk.l=.01;this.mk=null}this.robe.held.fill(1);G.slow(.3,.5);G.sfx&&G.sfx.brk(this);if(G.setLock)G.setLock(this,1);G.audio.hush&&G.audio.hush(1);G.zoomTo(.78,6.6)}
  shed(dt){const B=this.robe,t=this.t,on=q=>t>=q&&t-dt<q,p=G.P,N=[[.15,0],[.42,3],[.66,4],[.88,1],[1.05,2],[1.18,5]];let H=HB,rl=0,kH=60,cH=9,pf=16;B.hot(0,0);B.hot(1,0);B.hot(2,0);
    N.forEach(([q,i],k)=>{if(on(q)){B.held[i]=0;B.end([-1,1,-.7,.7,-.24,.24][i],V);G.burst(V.x,V.y,V.z,14,4,PAL_,{life:.5,size:.1,kind:3});for(let j=0;j<16;j++)G.spark(V.x,V.y+j*.35,V.z,(R()-.5)*2,2+R()*3,(R()-.5)*2,.7,.08,PAL_,3);G.sfx&&G.sfx.twang&&G.sfx.twang(this,.7+k*.16);G.shakeAt(this,.18);B.rv+=(k%2?1:-1)*1.5}});
    if(t<.42){rl=.30;H=5}else if(t<.88){rl=-.16;H=4.7}else if(t<1.18){rl=.5;H=4}else{rl=0;H=.13;kH=t<1.7?120:200;cH=t<1.7?9:26;pf=6;B.wind=.15;if(on(1.42)){G.dust(this.x,this.y,this.z,26,4.6,1);G.shakeAt(this,.7);G.sfx&&(G.sfx.boom(this,4),G.sfx.thump(this,1));B.drop();G.zoomTo(.60,4.9)}}
    B.HT=H;B.rT=rl;B.kH=kH;B.cH=cH;B.pf=pf;B.x=this.x;B.z=this.z;B.fy=this.y;B.yaw=this.yaw;
    const f=this.f||(this.f={x:0,z:0});if(on(2.0)){const a=Math.atan2(p.x-this.x,p.z-this.z);this.ya=a;f.x=this.x+0;f.z=this.z}
    // first the needle, then the shape of somebody under a sheet
    if(t>2.35){B.lay=1;B.fric=.4;const u=smooth(2.95,4.35,t);this.riseK=u;B.cols=[{x:f.x,y:this.y,z:f.z,r:lerp(.26,.33,u),h:lerp(.55,1.56*this.s,u),up:1}];this.nUp=smooth(2.35,3.1,t);if(on(2.4))G.sfx&&G.sfx.twang&&G.sfx.twang(this,1.7);if(on(2.95))G.sfx&&G.sfx.draft&&G.sfx.draft(this)}
    if(t>4.45){B.bare=clamp((t-4.45)/1.25);if(R()<dt*80){const a=R()*TAU,h=R()*2.1,c=[[.6,.55,.45],[.4,.36,.29],[.13,.27,.21],[.09,.16,.33],[.27,.09,.08]][R()*5|0];G.spark(f.x+Math.cos(a)*.5,this.y+h,f.z+Math.sin(a)*.5,Math.cos(a)*.8,.3,Math.sin(a)*.8,1.3,.30+R()*.2,c,1,{g:1.6,a:.95,dr:1.2})}}
    if(t>2.35){this.hide=0;if(on(2.4)||!this.shN){this.shN=1;const a=this.ya??this.yaw;this.x=f.x;this.z=f.z;this.yaw=a;B.sx=B.x=f.x;B.sz=B.z=f.z;for(const q of this.rig.feet){q.on=0;q.wx=this.x;q.wz=this.z}if(this.cape)this.cape.init=false}}
    if(t>5.75)this.bare()}
  bare(){const B=this.robe;this.wr=0;B.vis=false;B.free=0;B.bare=0;for(const q of[...B.all,B.pall])q.mesh.visible=false;B.sheet=0;B.mesh.visible=false;B.cols=[];B.lay=0;this.hpM=this.hpS;this.hp=this.hpM;this.po=0;this.duel=true;this.floor=0;this.r=this.def.r;this.lkY=0;this.name='素';this.inv=.4;this.nUp=0;this.state='free';this.t=0;this.hide=0;this.thF=0;this.ai.bare();G.audio.section('su');G.audio.hush(0);G.ui.banner('','素','等你先动')}
  // ---- the needle leaves her hand, and comes back
  throwTick(dt){const m=this.mv,p=G.P;if(this.state==='atk'&&m&&m.fly&&this.t>=this.wt&&!this.nf&&!this.did2){this.did2=1;this.rig.world(15,0,1.2,0,V);const s=Math.sin(this.aim),c=Math.cos(this.aim);let L=10.5;for(let d=1;d<L;d+=.4)if(G.solid(this.x+s*d,this.y+1.1,this.z+c*d)){L=d;break}this.nf={t:0,x:this.x+s*.9,z:this.z+c*.9,y:this.y+1.25,s,c,L,l:0,h:0};G.sfx&&G.sfx.loose&&G.sfx.loose(this)}
    if(this.state!=='atk')this.did2=0;const n=this.nf;if(!n)return;n.t+=dt;const T0=.30,T1=.62,T2=.92;const l0=n.l;
    if(n.t<T0)n.l=n.L*(1-(1-n.t/T0)**2);else if(n.t<T1){n.l=n.L;if(n.t-dt<T0){n.h=0;G.burst(n.x+n.s*n.L,n.y,n.z+n.c*n.L,10,4,PAL_,{life:.35,size:.1,kind:3});G.sfx&&G.sfx.twang&&G.sfx.twang(this,1.2)}}else{const u=clamp((n.t-T1)/(T2-T1));
      // the line it comes back along is wherever she stands now
      n.l=n.L*(1-u*u);if(n.t-dt<T1){G.sfx&&G.sfx.loose&&G.sfx.loose(this);G.spark(n.x+n.s*n.L,n.y,n.z+n.c*n.L,0,0,0,.25,2,HOTC,0)}if(u>=1){this.nf=null;return}}
    if((n.t<T0||n.t>=T1)&&!n.h&&!p.dead&&Math.abs(p.y-this.y)<1.6&&p.state!=='leap'&&segHit(p,n.x+n.s*Math.min(l0,n.l),n.z+n.c*Math.min(l0,n.l),n.x+n.s*Math.max(l0,n.l),n.z+n.c*Math.max(l0,n.l),.30)){n.h=1;const b=n.t>=T1?-1:1,r=this.land(p,b>0?21:19,b>0?34:36,n.s*b,n.c*b,null,{proj:1});if(r===1&&b<0){p.kx=-n.s*6;p.kz=-n.c*6}if(r===3||r===5){this.nf.t=Math.max(n.t,T1);this.nf.h=1}}}
  // three threads: she takes up the slack
  yank(dt){const p=G.P;this.t+=dt;this.hs=0;this.po=Math.max(0,this.po-8*dt);this.yaw=dampAng(this.yaw,Math.atan2(p.x-this.x,p.z-this.z),9,dt);if(!this.tele){this.tele=1;G.sfx&&G.sfx.tele(this);this.pv=p.state==='evade'}
    const ev=p.state==='evade';if(this.t<.86&&(ev&&!this.pv||p.state==='blink'||p.dead)){this.snip(9);G.ui.word('挣断');this.state='reel';this.t=.2;this.po+=62;this.poT=5;if(this.po>=this.poM)this.crack();G.slow(.3,.12);return}this.pv=ev;
    if(this.t>=.86&&!this.did){this.did=1;const dx=this.x-p.x,dz=this.z-p.z,d=hyp(dx,dz)||1;const r=p.state==='held'||p.dead?0:p.hurt(16,70,this,dx/d,dz/d,{thrown:1,pull:1});this.th=0;if(r===1){p.kx=dx/d*Math.min(9,2+d*1.5);p.kz=dz/d*Math.min(9,2+d*1.5);this.po=Math.max(0,this.po-this.poM*.45);G.sfx&&G.sfx.twang&&G.sfx.twang(this,.6);G.shake(.4)}}
    if(this.t>1.35){this.state='free';this.ai.cd=.25}}
  posK(S,dt){if(S==='stance')return[STILL,8];if(S==='yank')return this.t<.86?[PULL,9]:[YANK,26];if(this.wr)return[this.riseK>0?mix(RISE0,RISE1,this.riseK):RISE0,14];return null}
  pose(dt){const B=this.robe,f=G.focus;if(!B)return;const far=f?hyp(this.x-f.x,this.z-f.z):0;
    if(this.wr){this.vis=!this.gone&&far<52;B.vis=this.vis;this.trail.on=false;this.trail.m.visible=false;
      if(!this.hide){super.pose(dt);if(B.bare<.03){this.mesh.visible=false;if(this.cape)this.cape.mesh.visible=false}}else{this.mesh.visible=false;if(this.cape)this.cape.mesh.visible=false;this.ly=this.y;const h=G.dt||dt;this.flash=Math.max(0,this.flash-h*8);this.rig.wx=this.x;this.rig.wz=this.z}
      const p=G.P;if(this.state!=='shed')B.cols=p&&hyp(p.x-this.x,p.z-this.z)<6?[{x:p.x,y:p.y,z:p.z,r:.42,h:1.75}]:[];
      if(this.vis&&far<44&&dt>.0005){const los=1-this.hp/this.hpM;if(this.state!=='shed')B.bare=clamp(los*.30-.05,0,.24);B.step(dt)}else B.mesh.visible=this.vis;
      this.lkY=this.state==='shed'?1.2:Math.max(1.3,B.H-2.5);const s=this.stb;this.sn.visible=!!s&&this.vis;this.sn.scale.set(2.1,1,2.1);if(s){const sx=Math.sin(s.a),cz=Math.cos(s.a);this.sn.position.set(this.x+sx*s.l,this.y+1.35,this.z+cz*s.l);this.sn.quaternion.setFromUnitVectors(Y1,U.set(-sx,.02,-cz).normalize());V.set(this.x+sx*(s.l-2.65),this.y+1.38,this.z+cz*(s.l-2.65));G.thr(V.x,V.y,V.z,this.x,this.y+B.H-1.2,this.z,1,.2,PAL_,.014);if(s.k>.2)G.light(this.x+sx*s.l,this.y+1.4,this.z+cz*s.l,HOTC,4*s.k,0,.5*s.k)}
      if(this.vis)G.light(this.x,this.y+3.2,this.z+2.6,[.95,.90,.8],9,0,.30);
      if(this.nUp>0&&this.state==='shed'){const g=this.f;this.nd.visible=true;this.rig.world(15,0,1.70,0,V);const k=this.riseK;this.nd.position.set(lerp(g.x+Math.sin(this.yaw)*.34,V.x,k),lerp(this.y+lerp(-2.6,1.75,this.nUp),V.y,k),lerp(g.z+Math.cos(this.yaw)*.34,V.z,k));this.nd.quaternion.copy(FLIP);if(this.nUp>=1&&k>.98){this.rig.q[15]&&this.nd.quaternion.copy(this.rig.q[15]).multiply(FLIP)}}else this.nd.visible=false;return}
    super.pose(dt);this.sn.visible=false;const v=this.vis&&!this.gone&&this.own.uDis.value<.6;this.nd.visible=v;if(!v)return;const p=G.P;
    if(this.nf){const n=this.nf;this.nd.position.set(n.x+n.s*n.l,n.y,n.z+n.c*n.l);this.nd.quaternion.setFromUnitVectors(Y1,U.set(-n.s,0,-n.c))}
    else{this.rig.world(15,0,1.70,0,this.nd.position);this.nd.quaternion.copy(this.rig.q[15]).multiply(FLIP)}
    // the thread that is always in the eye of it, and the ones she has already put through you
    U.set(0,G.NEEDLE-.22,0).applyQuaternion(this.nd.quaternion).add(this.nd.position);this.rig.world(5,0,-.09,.03,V);const l=hyp(U.x-V.x,U.z-V.z);G.thr(U.x,U.y,U.z,V.x,V.y,V.z,.95,this.nf?.05:.12+l*.06,RED,.009);
    if(this.th&&p&&!p.dead){const D=hyp(V.x-p.x,V.z-p.z),y=this.state==='yank',tk=y?1:0;for(let i=0;i<this.th;i++){const o=(i-1)*.16;G.thr(V.x,V.y,V.z,p.x+Math.cos(p.yaw)*o,p.ly+1.18+(i%2)*.14,p.z-Math.sin(p.yaw)*o,Math.min(1,.75+this.thF),y?0:clamp(.55-D*.05,.06,.5)*(1+i*.35),y?[3,.4,.15]:RED,y?.016:.011)}}}
};
const mix=(a,b,k)=>{const o={...a};for(const n of['w','d','lh','c','hd','h','hr'])if(a[n]&&b[n])o[n]=a[n].map((v,i)=>lerp(v,b[n][i],k));o.fw=lerp(a.fw||.5,b.fw||.5,k);return o};
// ---------- needles from above. on: 1 marked, 2 standing, 3 going back up
const fall=(a,m,i)=>{const n=NP[i],p=G.P,k=i%2?.30:.62;let x=p.x+(p.vx||0)*k,z=p.z+(p.vz||0)*k;const g=G.ground(x,z,p.y,1,1);if(g===null||G.blocked(x,z,g)){x=p.x;z=p.z}Object.assign(n,{on:1,t:0,x,y:g??p.y,z,a,q:m,r:R()*TAU,tl:.05+R()*.06});G.teleFx(x,n.y,z,.95,.66)};
const npTick=(a,dt)=>{for(const n of NP){if(!n.on||n.a!==a)continue;n.t+=dt;const F=.66;let y=0;
    if(n.on===1){y=n.t<F-.14?18:18*(1-(n.t-F+.14)/.14);n.m.visible=n.t>F-.14;if(n.t>=F){n.on=2;n.t=0;y=0;const p=G.P;G.burst(n.x,n.y+.2,n.z,12,5,PAL_,{life:.4,size:.09,kind:3});G.dust(n.x,n.y,n.z,5,2,.6);G.shakeAt(n,.2);G.sfx&&G.sfx.twang&&G.sfx.twang(n,1.3);if(!p.dead&&p.state!=='leap'&&hyp(p.x-n.x,p.z-n.z)<.86+p.r&&Math.abs(p.y-n.y)<1.5&&!a.dead)a.strike(p,n.q.d,30,n.x-.01,n.z,{proj:1})}}
    if(n.on===2)y=Math.sin(n.t*46)*Math.exp(-n.t*7)*.02;if(n.on===3){y=20*n.t*n.t*1.6;if(n.t>.8){n.on=0;n.m.visible=false;continue}}
    n.m.position.set(n.x,n.y-.30+y,n.z);n.m.scale.set(1.7,1,1.7);n.m.quaternion.setFromAxisAngle(U.set(Math.cos(n.r),0,Math.sin(n.r)),n.tl+(n.on===2?Math.sin(n.t*40)*Math.exp(-n.t*6)*.09:0));if(n.m.visible){U.set(0,G.NEEDLE-.1,0).applyQuaternion(n.m.quaternion).add(n.m.position);G.thr(U.x,U.y,U.z,n.x,n.y+26,n.z,.8,0,PAL_,.014)}}};
// ---------- how the two of them think
const wild=L=>{let s=L.reduce((q,o)=>q+o[0],0)*R();for(const o of L){s-=o[0];if(o[0]&&s<=0)return o[1]}return L[0][1]},still=a=>{a.mx=a.mz=0};
const see=a=>{const t=G.P,dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ang=Math.atan2(dx,dz);return{t,dx,dz,d,e:d-a.r-t.r,ang,off:Math.abs(angDiff(a.yaw,ang)),ux:dx/d,uz:dz/d}};
G.MINDS.su=class{
  constructor(a){this.a=a;this.q=[];this.reset()}
  reset(){this.cd=1.6;this.q.length=0;this.n=0;this.last=null;this.pace=1;this.gd=0;this.gT=0;this.st=1;this.w=0;this.half=0;this.stT=0;this.sv=0;this.pS='';this.lp=0}
  start(){this.cd=1.7}
  run(L){const a=this.a;this.q.length=0;this.q.push(...L);this.next()}
  next(){const a=this.a,i=this.q.shift();if(i==null)return;if(a.wr){a.begin(RM[i]);return}
    if(i==='b'){this.back(1);return}if(i==='o'){this.over();return}a.begin(a.M.L[i],'L');
    // the seven are two, two and three: the breath between them is the way in
    if(i===5&&this.sv===1)a.wt=.60;if(i===5&&this.sv===2)a.wt=.68;if(i===5)this.sv++}
  bare(){this.q.length=0;this.cd=2.4;this.n=0;this.last=null;this.pace=1}
  // A clear landing can still be on the other side of a wind curtain.
  landing(x,z,h){const a=this.a,y=G.ground(x,z,a.y,h,h);return y!==null&&!G.blocked(x,z,y,a.r)&&!G.barred(a,x,z,y)?{x,y,z}:null}
  // one step away, which is not a retreat
  back(k){const a=this.a,s=see(a),to=this.landing(a.x-s.ux*2.7,a.z-s.uz*2.7,.7);
    const{x,y,z}=to||this.landing(a.x+s.uz*1.4,a.z-s.ux*1.4,.7)||this.landing(a.x-s.uz*1.4,a.z+s.ux*1.4,.7)||a;
    a.flyP=HOP;a.jump({x,y,z,T:to?.30:.28});a.lp.hy=.32;a.yaw=s.ang;G.sfx&&G.sfx.dodge(a);this.fl=1}
  over(){const a=this.a,s=see(a);let to=null;for(const k of[2.3,1.6]){to=this.landing(s.t.x+s.ux*k,s.t.z+s.uz*k,.8);if(to)break}if(!to){this.next();return}a.flyP=HOP;a.jump({...to,T:.56});a.lp.hy=2.5;this.fl=1;G.sfx&&G.sfx.leap(a)}
  guarded(by){if(G.time-this.gT>3.2)this.gd=0;this.gT=G.time;if(++this.gd>=(this.half?2:3)){this.gd=0;const a=this.a;this.q.length=0;this.q.push(...(R()<.5?['b',2]:[1]));this.next();this.cd=.9;G.ui.word('回针')}}
  counter(by){const a=this.a;if(this.stT<=0)return;this.stT=0;a.begin(a.M.L[9],'L');this.cd=1.1;G.sfx&&G.sfx.tele(a);G.slow(.3,.1)}
  answered(r){const a=this.a;if(a.wr)return;if(r===1)a.sew(1);else if(r===3||r===5||r===2)a.snip(1)}
  tick(dt){const a=this.a;if(a.dead)return;if(!(G.run&&G.run.fight&&G.run.boss===a)){still(a);a.faceT=a.homeYaw;return}a.wr?this.robe(dt):this.maker(dt)}
  // ---- 百衣
  robe(dt){const a=this.a;if(a.state!=='free'){still(a);return}const s=see(a);a.faceT=s.ang;this.cd-=dt;if(s.t.dead){still(a);return}const l=a.hp/a.hpM,m=l<.5;if(m&&!this.half){this.half=1;this.pace=.9}
    if(this.cd<0){let L;const d=s.d;
      if(d<2.7)L=[[2,[6]],[1.3,[3]],[1.2,[6,0]],[m?1:.3,[2]]];else if(d<6.2)L=[[2,[0]],[1.7,[0,1]],[1.6,[4,4]],[1.2,[2]],[1,[3]],[m?1.4:0,[0,1,4]],[m?1:0,[4,4,4]],[m?.9:.2,[5]]];else L=[[1.8,[5]],[1.8,[3]],[.8,[2]]];
      let t=wild(L);for(let i=0;i<4&&(t===this.last||this.last&&t[0]===this.last[0]);i++)t=wild(L);if(this.n===0)t=[0];if(this.n===1&&t[0]===0)t=d<2.7?[6]:[4,4];this.last=t;this.n++;this.run(t);this.cd=(m?.55:.85)+R()*.7;return}
    const w=s.d>4.6?1:s.d<2.4?-.5:0;a.mx=s.ux*w+s.uz*.35*this.st;a.mz=s.uz*w-s.ux*.35*this.st;if(R()<dt*.3)this.st*=-1}
  // ---- 素. she walks up to you slowly and stops there, and the first one to move is wrong
  maker(dt){const a=this.a,s=see(a),p=s.t,S=a.state;a.faceT=s.ang;if(S==='stance'){this.stT-=dt;if(this.stT<=0){a.state='free';this.run([0]);this.cd=1}return}
    if(S!=='free'){still(a);return}if(this.cut){this.cut=0;if(this.q.length&&!p.dead){this.next();return}}
    if(this.fl){this.fl=0;a.flyP=null;a.yaw=s.ang;if(this.q.length){this.next();return}}
    this.cd-=dt;if(p.dead){still(a);return}const l=a.hp/a.hpM;
    if(!this.half2&&l<.48){this.half2=this.half=1;a.b.atk=1.07;a.po=0;G.run.enrage(a);this.sv=0;this.run([5,6,5,6,5,6,6]);this.cd=1.2;return}
    if(a.th>=3){a.state='yank';a.t=0;a.did=0;a.tele=0;a.mv=null;still(a);return}
    const act=p.state==='atk'||p.state==='charge',ne=act&&this.pS!==p.state;this.pS=p.state;const m=this.half2;
    if(p.state==='heal'&&s.e>1.8&&this.cd<1.1){this.run(s.e>4.5?[7]:[2]);this.cd=1.2;return}
    // he moved
    if(ne&&s.e<3.4&&this.cd<.95&&R()<(m?.55:.42)){const t=wild([[1.4,['b',2]],[1,[1]],[.8,[4]],[m?.8:.3,['o',1]]]);this.run(t);this.cd=.8+R()*.6;return}
    if(this.cd<0){let L;const e=s.e;
      if(s.off>1.8&&e<2.4)L=[[1,[4]],[1,['b',2]]];
      else if(e<1.0)L=[[1.6,[1]],[1.6,['b',2]],[1,[4,3]],[1,[8]],[.6,['o',3]]];
      else if(e<3.6)L=[[1.6,[0]],[1.2,[0,1]],[1.5,[3,1]],[1.2,[3,4]],[1.5,m?[5,6,5,6,5,6,6]:[5,6,5,6]],[.9,['b',2]],[.9,[8]],[m?1:.4,['o',4]],[m?1:0,[3,4,2]],[m?1:.5,['o',1,8]]];
      else if(e<7.5)L=[[1.6,[7]],[1.3,[0]],[1.2,[2]],[.8,['o',3]],[m?1:.4,[7,2]]];else L=[[1.5,[7]],[1,[2]],[2,['w']]];
      if(this.n===0)L=[[1,[0]]];if(this.n===2)L=[[1,[5,6,5,6]]];
      let t=wild(L);if(t===this.last||this.last&&t[0]===this.last[0]&&R()<.7)t=wild(L);if(t[0]==='w'){this.cd=.6;return}
      if(e<4.4&&this.n>2&&R()<(m?.20:.24)&&!this.stood){this.stood=1;a.state='stance';a.t=0;this.stT=1.5+R()*.9;G.sfx&&G.sfx.twang&&G.sfx.twang(a,1.8);still(a);return}this.stood=0;this.last=t;this.n++;this.sv=0;this.run(t);this.cd=(m?.7:1.15)+R()*(m?.8:1.2);return}
    const near=this.cd<.5?1.9:3.0;if(s.e>near+.4){a.mx=s.ux;a.mz=s.uz}else{const b=s.e<near-1.1?-.5:0;a.mx=s.uz*this.st*.38+s.ux*b;a.mz=-s.ux*this.st*.38+s.uz*b;if(R()<dt*.28)this.st*=-1}}
  landed(m){}
};
// ---------- where they are
G.BOSSES.robe={id:'robe',ord:5,k:'su',x:25,y:18,z:-55.7,yaw:0,c:[25,-54.5],in:[25,18,-46.4,PI],curse:'thread',line:'一百个人的衣裳，缝成了一件',n:'百衣',nd:'百衣和素',word:'她把线咬断了',down:'线断了',rem:[25,18,-54.5],lazy:1,view:'robe',cut:[25,-54.5,12.9,1,1], // the west gallery is already cut out along the line of sight
  due:(M,p)=>hyp(p.x-25,p.z+53)<46&&p.y>9};
G.CURSES.thread={n:'牵线',c:[1.9,.3,.14],from:'素',up:'同一个敌人连打三下，第三下把他拽到你面前，黄条多掉一截',down:'闪避和翻滚以后，体力晚半秒才恢复',line:'线头还在你手上。另一头是谁，她没有说。'};
// three blows on one enemy: the thread is through, and it comes to you
const TUG=[];
G.tugAt=(o,by)=>{TUG.push({o,by,t:0});G.ui.word('牵线');G.sfx&&G.sfx.twang(o,1.3);const n=Math.min(42,14+o.poM*.12);if(!o.dead){if(o.boss){if(o.state!=='broken'){o.po+=n;o.poT=4;if(o.po>=o.poM)o.crack?o.crack():0;else o.hs=Math.max(o.hs,.12)}}else{if(o.state!=='broken')o.recoil(n);const dx=by.x-o.x,dz=by.z-o.z,l=hyp(dx,dz)||1,v=Math.max(0,l-1.35-o.r)*9;if(o.id!=='drum'&&o.id!=='bearer'){o.kx=dx/l*v;o.kz=dz/l*v}}}};
{const c0=G.combatTick;G.combatTick=dt=>{c0(dt);G.thrTick();for(let i=TUG.length;i--;){const q=TUG[i];q.t+=dt;if(q.t>.42||q.by.dead){TUG.splice(i,1);continue}if(!q.by.rig||!q.by.rig.world)continue;q.by.rig.world(5,0,-.08,.04,V);const k=smooth(.42,.2,q.t);G.thr(V.x,V.y,V.z,q.o.x,q.o.y+1.15*Math.min(q.o.s,1.8),q.o.z,k,q.t<.2?0:.35*(1-k),[2.6*k+.3,.36,.14],.014)}}}
}
