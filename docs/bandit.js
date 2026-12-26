// 掘冢客·伍: a grave robber who walks into your road the way another traveller would, and fights like one: he waits, he baits, he changes weapons halfway, he runs off to drink
// loaded after dang.js. everything he needs is in this file: body, two sets of steel, manners, the filth he throws, and what he does when he wins
'use strict';
{
const T=THREE,{B,M,W}=G.parts,{e,zs,horn,blade,legs,greave,arms,torso,coat,hY,head,strapX,pauldron}=G.sculpt,MO=G.MONSTERS,MV=G.MOVES,A=G.poseAim,P=o=>Object.assign({},G.POSE0,o),RD=Math.random,V=V3(),V2=V3();
const AZ=0x3f78b4,AZ2=0x274b78,OCH=0xa98a4e,IRN=0x7a8490,IRN2=0x515a66,BRZ=0x9a7a40,VER=0x5c8270,VER2=0x3f5e52,STR=0xb7a06a,LEA=0x47342a,HMP=0xb9a983,DUN=0xb48a3e,DUN2=0x7d5c28;
// ---------- bones past the usual eighteen. each hangs on another one and is shown or hidden: 18 blade on the back, 19 20 sickles in the hands, 21 sickles in the belt, 22 what he throws, 23 a hand with one finger out, 24 a gourd
const NB=25,OFF=[1e-4,1e-4,1e-4],ON=[1,1,1],q0=new T.Quaternion(),q1=new T.Quaternion(),eu=new T.Euler(),QX=new T.Quaternion().setFromAxisAngle(V3(1,0,0),PI/2);
class BanditRig extends G.Rig{
  constructor(m,d,s){super(m,d,s);for(let i=18;i<NB;i++){this.pos.push(V3());this.q.push(new T.Quaternion());this.bind.push([0,0,0]);this.sc.push([...ON])}this.show('great');this.kick=0;this.fing=0}
  // what is in his hands: great, sickle, none
  show(h){this.hold=h;const s=(i,o)=>{const S=this.sc[i],q=o?ON:OFF;S[0]=q[0];S[1]=q[1];S[2]=q[2]};s(15,h==='great');s(18,h!=='great');s(19,h==='sickle');s(20,h==='sickle');s(21,h!=='sickle');s(22,this.bun);s(23,this.fing);if(this.fing)for(let i=0;i<3;i++)this.sc[23][i]=1.42;s(8,!this.fing);s(24,this.gourd)}
  hang(i,b,x,y,z,q){this.pos[i].set(x,y,z).applyQuaternion(this.q[b]).add(this.pos[b]);this.q[i].copy(this.q[b]);if(q)this.q[i].multiply(q)}
  // while he gathers a blow he keeps gathering it, and drops a hair just before it goes
  setPose(P,dt,k){const c=this.coil||0;if(c>.01){const s=this.csd||0,z=n=>P[n]||G.POSE0[n],c0=z('c'),h=z('h'),hr=z('hr'),hd=z('hd');P=Object.assign({},P,{c:[c0[0]+.07*c,c0[1]+.24*c*s,c0[2]],hr:[hr[0],hr[1]+.12*c*s,hr[2]],h:[h[0],h[1]-.075*c,h[2]-.03*c],hd:[hd[0],hd[1]-.30*c*s,hd[2]]})}super.setPose(P,dt,k)}
  // the sole of his foot, sent forward at somebody's belt
  arm(b,sd,t){super.arm(b,sd,t);if(b===3&&this.kick>.01){const d=this.d,k=this.kick,h=this.pos[12],f=this.feet[1];h.set(-d.hw,-.03,0).applyQuaternion(this.q[0]).add(this.pos[0]);this.kT=[lerp(h.x,h.x*.35,k),lerp(d.ank,h.y-.02,k),lerp(h.z,h.z+(d.tl+d.sl)*.99,k*k)]}else if(b===3)this.kT=null}
  upload(){const p=this.pos;
    if(this.kT){const d=this.d,k=this.kT;V2.set(k[0],k[1],k[2]);this.two(12,p[12],V2,d.tl,d.sl,V.set(-.25,.4,1),1);this.q[14].setFromEuler(eu.set(-1.1*this.kick,0,0))}
    const fl=this.flip?-1:1;q0.setFromEuler(eu.set(.10,0,2.36*fl));this.hang(18,1,.24*fl,.60,-.262,q0);
    p[19].copy(p[15]);this.q[19].copy(this.q[15]);
    this.hang(20,5,0,-.05,0,QX);
    this.hang(21,0,0,.06,0);
    if(this.seat)this.hang(22,0,.0,-.30,-.42);else{p[22].copy(p[8]);p[22].y-=.02}this.q[22].identity();
    p[23].copy(p[8]);this.q[23].identity();this.hang(24,5,0,-.07,.02,QX);
    super.upload()}
}
// ---------- steel. half of a leaf, split along its rib and never ground straight: the rib is the back of the blade, the rim of the leaf is the edge
const LEAF=t=>.40*Math.pow(Math.sin(PI*Math.pow(clamp(t*.965+.035),.70)),.78)*(1-.18*t)+.012;
const leaf=(K,o={})=>{const n=26,y0=.16,L=1.36,c=[hex(0x4d5a55),hex(0x62716a),hex(0xdfe5da)],nr=(a,b,d)=>{};const row=i=>{const t=i/n,w=LEAF(t),y=y0+L*t,bz=-.012+.05*t*t,rag=(i%5===2?.012:0)*(1-t);return{y,t,z:[bz-.012+rag,bz+w*.34,bz+w*.80,bz+w],x:[.017*(1-t*.6),.013*(1-t*.6),.008*(1-t*.5),0]}};
  for(let i=0;i<n;i++){const a=row(i),b=row(i+1);for(const s of[1,-1])for(let j=0;j<3;j++){const p=[s*a.x[j],a.y,a.z[j]],q=[s*a.x[j+1],a.y,a.z[j+1]],r=[s*b.x[j+1],b.y,b.z[j+1]],u=[s*b.x[j],b.y,b.z[j]],k=j===2?c[2]:j===1?c[1]:c[0],g=k.map(v=>v*(j<2&&i%4===0?.9:1));s>0?K.quad(q,p,u,r,g,M.metal):K.quad(p,q,r,u,g,M.metal)}
    K.quad([-a.x[0],a.y,a.z[0]],[a.x[0],a.y,a.z[0]],[b.x[0],b.y,b.z[0]],[-b.x[0],b.y,b.z[0]],c[0].map(v=>v*.6),M.metal)}
  // the veins stand up from it, and green has settled along them
  for(let i=0;i<7;i++){const t=.07+i*.115,A0=row(t*n),w=LEAF(Math.min(.97,t+.15)),yb=y0+L*Math.min(.985,t+.15);for(const s of[1,-1])horn(K,[[s*.017,A0.y,A0.z[0]+.02],[s*.016,lerp(A0.y,yb,.45),A0.z[0]+w*.36],[s*.010,yb,A0.z[0]+w*.80]],[.0085,.003],VER,M.metal,4,{j:0})}
  horn(K,[[0,y0-.06,-.008],[0,y0+L*.4,-.004],[0,y0+L*.8,.022],[0,y0+L*1.0,.045]],t=>.026*(1-t*.8),VER2,M.metal,7)};
W.leaf=s=>{const grip=K=>{K.lathe(0,-.44,0,[[.001,0],[.034,.02],[.028,.055],[.017,.07],[.019,.62]],9,0x2b2320,M.wood,{cap:false});for(let i=0;i<13;i++)K.lathe(0,-.36+i*.034,0,[[.0205,0],[.0245,.012],[.0205,.026]],8,i%2?HMP:0x8f7f5c,M.cloth,{cap:false});horn(K,[[0,.13,-.06],[0,.10,0],[0,.14,.085]],[.024,.012],BRZ,M.metal,6);
    // a grave tag still tied to the ring
    K.lathe(0,-.47,0,[[.012,0],[.03,.012],[.012,.024]],8,BRZ,M.metal,{cap:false});K.box(.0,-.60,.012,.05,.11,.006,0xd8cfba,M.cloth,{j:0});K.box(0,-.585,.0165,.008,.075,.002,0x2a1f1c,0,{j:0})};
  s.p(B.w,K=>{grip(K);leaf(K)});s.p(18,K=>{grip(K);leaf(K)});
  // reaping hooks, the short kind, for hemp
  const hook=(K,f=1)=>{horn(K,[[0,-.13,0],[0,.02,.004],[0,.15,-.004],[0,.255,0]],t=>.017+.004*Math.sin(t*7),0x6b4a30,M.wood,7);for(let i=0;i<4;i++)K.lathe(0,-.07+i*.03,0,[[.019,0],[.0225,.01],[.019,.022]],7,HMP,M.cloth,{cap:false});K.lathe(0,.225,0,[[.02,0],[.026,.012],[.02,.036]],8,BRZ,M.metal,{cap:false});horn(K,[[0,.235,0],[0,.32,.002],[0,.405,.012]],[.0165,.0125],0x4c565c,M.metal,7,{flat:.7});K.lathe(0,.355,.004,[[.015,0],[.0205,.008],[.015,.018]],8,BRZ,M.metal,{cap:false});
    const p=t=>{const a=lerp(2.5,-.62,t);return[.30+Math.sin(a)*.175-.05*t,.155+Math.cos(a)*.185+.06*t]};blade(K,p,t=>.066*Math.pow(Math.sin(PI*clamp(t*.80+.18)),.7)+.003,.008,0x4c565c,0xe6ebe4,15,{ey:.34})};
  s.p(19,K=>hook(K));s.p(20,K=>hook(K));
  s.p(21,K=>{for(const q of[1,-1]){const b=K.single,n0=b.n;hook(K);for(let i=n0;i<b.n;i++){const x=b.p[i*3],y=b.p[i*3+1],z=b.p[i*3+2],f=(X,Y,Z)=>[X,-Y*.9-Z*.43,Y*-.43+Z*.9];const r=f(x*1,y,z);b.p[i*3]=q*.235+r[0];b.p[i*3+1]=r[1]+.05;b.p[i*3+2]=r[2]-.02;const n=f(b.nr[i*4],b.nr[i*4+1],b.nr[i*4+2]);for(let j=0;j<3;j++)b.nr[i*4+j]=clamp(n[j],-127,127)}}});
  s.p(22,K=>bundle(K,.13));
  // the finger
  s.p(23,K=>{const c=0xb98a68,c2=0xa87a5a;K.loft([e(-.088,.030,.040,.004),e(-.07,.040,.052,.004),e(-.03,.043,.054,.002),e(.015,.034,.042),e(.040,.030,.034),e(.060,.020,.023)],13,c,M.skin,{cap:3});
    // three fingers folded, the thumb laid over them, and the one that matters
    for(let i=0;i<3;i++)horn(K,[[.030,-.058,.012-i*.027],[.050,-.092,.013-i*.027],[.030,-.118,.013-i*.026],[-.002,-.108,.013-i*.026],[-.014,-.078,.012-i*.026]],t=>.0165-.002*t,i%2?c2:c,M.skin,8);
    horn(K,[[.004,-.055,.040],[.008,-.098,.044],[.007,-.136,.043],[.004,-.172,.040],[.001,-.196,.037]],t=>.0172-.0035*t+.0022*Math.exp(-Math.pow((t-.28)/.07,2))+.0018*Math.exp(-Math.pow((t-.68)/.06,2)),c,M.skin,9,{cap:3});K.loft([[.004,-.196,.049,.007,0,0,0,.003,.003],[.004,-.180,.0535,.008,0,0,0,.003,.003]],6,0xe3cdb4,M.bone,{cap:3});
    horn(K,[[-.030,-.012,.030],[-.046,-.050,.050],[-.026,-.082,.060],[.012,-.096,.056]],[.0175,.013],c2,M.skin,8);});
  s.p(24,K=>{K.lathe(0,-.10,0,[[.001,0],[.05,.012],[.068,.05],[.052,.095],[.026,.118],[.042,.145],[.034,.178],[.013,.195],[.014,.225]],12,0xa8803a,M.wood,{cap:true});K.lathe(0,.008,0,[[.028,0],[.033,.008],[.028,.018]],9,AZ,M.cloth,{cap:false})});
  return{tip:1.50,mid:.5,mz:.16,tz:.05,g2:-.30}};
// a coil, the way children draw it, tied with straw and sealed with a paper charm
function bundle(K,r){const L=[],n=44;for(let i=0;i<=n;i++){const t=i/n,a=t*TAU*3.1,q=r*(1-t)*.82;L.push([Math.cos(a)*q,-r*.55+t*r*1.75,Math.sin(a)*q])}horn(K,L,t=>r*.36*(1-t*.86)+.004,DUN,M.skin,9,{cap:3,j:.02});K.loft([e(-r*.8,r*.9,r*.9),e(-r*.45,r*.7,r*.7)],14,DUN2,M.skin,{cap:3});K.at(0,0,0,.35,()=>{K.box(0,-r*.55,r*.92,r*.62,r*1.0,.008,0xe3cf8a,M.cloth,{j:0});K.box(0,-r*.42,r*.92+.006,r*.12,r*.74,.004,0x2a1f1c,0,{j:0});K.box(0,-r*.05,r*.92+.006,r*.38,r*.1,.004,0x2a1f1c,0,{j:0})})}
// ---------- the man. nothing he wears was made for him, and nothing matches: he took it off five different people
MO.bandit={n:'掘冢客·伍',boss:1,wp:'leaf',rig:()=>BanditRig,bones:NB,hp:2100,po:340,sp:4.7,turn:9,notes:320,hk:.27,scale:1.16,r:.44,noGrip:0,lean:.18,peel:.55,dim:{hip:.985,wst:.2,sh:.54,shw:.225,ul:.31,fl:.295,tl:.475,sl:.45,hw:.1,nk:.53},
 cape:[{w:.17,h:.78,cols:4,rows:9,flare:1.5,b:2,top:[-.045,.05,-.125],c:AZ,c2:AZ2,rag:.5,arc:0,edge:.9,hang:.8},{w:.12,h:.58,cols:3,rows:8,flare:1.4,b:2,top:[.06,.05,-.12],c:AZ,c2:AZ2,rag:.5,arc:0,edge:.9,hang:.8}],
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),an=d.ank;
  // trousers of undyed hemp, one good greave, one leg only wrapped, and straw sandals
  legs(s,0x6f6550,HMP,1.02,{cuff:0,strap:0x7d6d49,boot:0x8a6a50});greave(s,1,IRN,BRZ,1.12,1);
  s.p(B.sR,K=>{for(let i=0;i<8;i++){const yy=an+.06+i*.043;K.loft([e(yy,.058+i*.0022,.066+i*.003,-.013,-d.hw),e(yy+.02,.063+i*.0022,.072+i*.003,-.013,-d.hw),e(yy+.036,.058+i*.0022,.066+i*.003,-.013,-d.hw)],10,i%2?HMP:0x9c8c67,M.cloth)}});
  for(const q of[1,-1])s.p(q>0?B.oL:B.oR,K=>{const x=q*d.hw;K.box(x,-.002,.06,.125,.03,.33,STR,M.cloth,{j:.05,tp:.96});for(let i=0;i<3;i++)horn(K,[[x-.056,.02,.02+i*.05],[x,.085-i*.012,.04+i*.05],[x+.056,.02,.02+i*.05]],()=>.0105,i%2?0x9a8450:STR,M.cloth,5);horn(K,[[x-.05,.03,-.07],[x,.075,-.1],[x+.05,.03,-.07]],()=>.011,STR,M.cloth,5)});
  torso(s,0x57503f,1.12,{belt:LEA,bk:VER});arms(s,0x6f6550,0x9c7558,1.04,{cuff:LEA,trim:BRZ});
  coat(s,0x6b5f45,.50,{fw:.29,fd:.26,gap:.34,gapb:.12,r:1.1,jag:.15,fold:.1,lining:0x3a3226});
  s.p(B.ch,K=>{// a general's breastplate, too big for him, dented where the coffin lid hit it
    K.loft([e(Y-.05,.172,.138,.006),e(Y+.05,.186,.156,.012),e(Y+.18,.22,.182,.018),e(Y+.29,.232,.176,.012),e(Y+.37,.20,.15,.004),e(Y+.42,.135,.115,0)],20,IRN,M.metal,{g0:.75,g1:1.1});horn(K,[[0,Y-.04,.146],[0,Y+.16,.204],[0,Y+.35,.166]],[.013,.02],IRN2,M.metal,5);for(const[h,k]of[[.0,1.0],[.31,1.0]])K.loft([e(Y+h,lerp(.178,.229,h*3.2),lerp(.149,.174,h*3.2),.012),e(Y+h+.012,lerp(.183,.234,h*3.2),lerp(.154,.179,h*3.2),.012),e(Y+h+.026,lerp(.178,.229,h*3.2),lerp(.149,.174,h*3.2),.012)],20,BRZ,M.metal);
    // the round mirror in the middle of it
    for(const x of[-.098,.098]){K.loft([zs(.176,.064,.064,Y+.185,x),zs(.196,.062,.062,Y+.185,x),zs(.199,.05,.05,Y+.185,x),zs(.192,.044,.044,Y+.185,x),zs(.203,.012,.012,Y+.185,x)],16,x<0?VER:BRZ,M.metal,{cap:2})}
    // gorget
    K.loft([e(Y+.37,.17,.14,.004),e(Y+.43,.125,.118,.006),e(Y+.485,.118,.118,.006)],16,IRN2,M.metal);
    strapX(K,Y,-1,LEA,1.22);
    // his takings, on a cord: rings, a jade cicada, a tooth
    {const L=[];for(let i=0;i<=12;i++){const u=i/12-.5;L.push([u*.30,Y+.385-.09*(1-4*u*u),.150+.052*(1-4*u*u)])}horn(K,L,()=>.0065,HMP,M.cloth,5,{cap:0})}
    for(let i=0;i<5;i++){const u=i/4-.5,x=u*.21,yy=Y+.352-.055*(1-4*u*u),z=.186+.018*(1-4*u*u);if(i===2){K.loft([[x,yy-.075,z,.006,0,0,0,.004,.006],[x,yy-.05,z+.004,.026,0,0,0,.004,.012],[x,yy-.015,z+.004,.022,0,0,0,.004,.012],[x,yy+.004,z,.008,0,0,0,.004,.006]],9,0x9db89a,M.bone,{cap:3})}else K.lathe(x,yy-.02,z,[[.017,0],[.023,.008],[.017,.016]],9,i%2?BRZ:VER,M.metal,{cap:false})}});
  // thighs: three lames a side, and they are the only pair he owns
  for(const q of[1,-1])s.p(q>0?B.tL:B.tR,K=>{const x=q*d.hw,ty=d.hip-.05;for(let i=0;i<3;i++){const yy=ty-.10-i*.095,g=.098-i*.007;K.loft([e(yy-.075,g*1.02+.010,g*1.1+.012,.004,x),e(yy-.066,g*1.02+.013,g*1.1+.016,.004,x),e(yy+.05,g*.98,g*1.06,.004,x)],12,q>0?(i%2?IRN2:IRN):(i%2?VER2:VER),M.metal,{a0:q>0?-1.2:PI*.5-.75,a1:q>0?PI*.5+.75:PI+1.2,g0:.78,g1:1.1})}});
  // a sash, wound four times and tucked, because the belt is for hanging things on
  s.p(B.hip,K=>{for(let r=0;r<4;r++){const L=[];for(let i=0;i<=20;i++){const a=i/20*TAU;L.push([Math.cos(a)*(.176+(r%2)*.006),Y-.115+r*.042+Math.sin(a*2+r*1.3)*.008,Math.sin(a)*(.146+(r%2)*.006)])}horn(K,L,()=>.030,r%2?AZ2:AZ,M.cloth,6,{cap:0,flat:.75})}horn(K,[[.10,Y-.05,.15],[.115,Y-.16,.185],[.10,Y-.30,.205],[.12,Y-.40,.20]],[.03,.036,.028],AZ,M.cloth,6,{flat:.35})});
  s.p(B.hip,K=>{// skirts of plate on one side, leather on the other
    for(let i=0;i<3;i++)K.loft([e(Y-.24-i*.085,.228+i*.026,.19+i*.02,0),e(Y-.13-i*.085,.196+i*.024,.162+i*.018,0)],10,i%2?IRN2:IRN,M.metal,{a0:-1.0,a1:.95,g0:.78,g1:1.1});
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const a=PI-1.0+i*.42,w=.2,yy=Y-.22-r*.105;K.loft([e(yy-.07,.225+r*.03,.19+r*.03),e(yy+.09,.18+r*.028,.152+r*.028)],2,(i+r)%2?0x6b4a30:0x7d5a3a,M.skin,{a0:a-w,a1:a+w,g0:.75});K.box(Math.cos(a)*(.227+r*.03),yy-.045,Math.sin(a)*(.192+r*.03),.018,.018,.018,BRZ,M.metal,{j:0})}
    // a sack behind, with something round in it, and a trowel
    K.loft([e(Y-.34,.06,.045,-.235,.06),e(Y-.27,.115,.085,-.24,.06),e(Y-.17,.10,.075,-.225,.06),e(Y-.105,.045,.035,-.2,.06),e(Y-.07,.06,.045,-.2,.06)],13,HMP,M.cloth,{cap:3,fold:.05});horn(K,[[.01,Y-.105,-.2],[.06,Y-.10,-.165],[.11,Y-.105,-.2],[.06,Y-.11,-.24],[.01,Y-.105,-.2]],()=>.009,STR,M.cloth,5)});
  // shoulders: a bell-iron one that is a size too large, and a clay tomb guard's on the other side
  pauldron(s,1,4,.158,IRN,BRZ,{w:.32});
  pauldron(s,-1,3,.146,VER,BRZ,{w:.35});
  // what is under the plates: a stuffed roll of hide, so nothing is hollow from behind. elbows and calves covered
  {const sy=Y+d.sh-.18,ey=sy-d.ul;for(const q of[1,-1]){const x=q*d.shw,k=q>0?1:.94;s.p(B.ch,K=>K.loft([e(sy-.13,.088*k,.105*k,0,x+q*.025),e(sy-.05,.108*k,.122*k,0,x+q*.022),e(sy+.03,.10*k,.112*k,0,x+q*.01),e(sy+.075,.05*k,.06*k,0,x-q*.012)],13,0x5a3d2c,M.skin,{cap:3}),q>0?B.uL:B.uR,()=>.35);
    s.p(q>0?B.fL:B.fR,K=>{K.loft([[x,ey-.05,-.048,.05,0,0,0,.012,.03],[x,ey,-.062,.058,0,0,0,.02,.036],[x,ey+.045,-.05,.046,0,0,0,.012,.03]],10,q>0?IRN:VER,M.metal,{cap:3});horn(K,[[x-.05,ey,.01],[x-.052,ey,-.04],[x,ey,-.088],[x+.052,ey,-.04],[x+.05,ey,.01]],()=>.0085,BRZ,M.metal,5)})}
   const ky=d.hip-.03-d.tl;s.p(B.sL,K=>{K.loft([e(an+.05,.060,.066,-.002,d.hw),e(an+.2,.074,.090,-.008,d.hw),e(ky-.07,.078,.086,-.004,d.hw)],10,IRN2,M.metal,{a0:PI*1.0,a1:PI*2.0});for(const h of[.10,.26])K.loft([e(an+h,.076,.086,-.002,d.hw),e(an+h+.022,.079,.09,-.002,d.hw)],14,LEA,M.skin)})}
  // the back of it: three lames and a rim, riveted
  s.p(B.ch,K=>{for(let i=2;i>=0;i--){const yy=Y+.02+i*.115;K.loft([e(yy-.035,.196+i*.014,.166+i*.010,.0),e(yy+.03,.200+i*.014,.172+i*.010,.0),e(yy+.115,.186+i*.013,.158+i*.008,.0)],14,i%2?IRN2:IRN,M.metal,{a0:PI*1.10,a1:PI*1.90,g0:.78,g1:1.12});const L=[];for(let j=0;j<=10;j++){const a=PI*(1.10+.08*j);L.push([Math.cos(a)*(.198+i*.014),yy-.033,Math.sin(a)*(.168+i*.010)])}horn(K,L,()=>.0075,BRZ,M.metal,4,{cap:0})}});
  // a bronze guard on the left forearm only
  {const sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl,x=d.shw;s.p(B.fL,K=>{K.loft([e(wy+.0,.054,.052,0,x),e(wy+.12,.061,.062,0,x),e(wy+.21,.076,.078,0,x)],12,VER,M.metal);for(const h of[.02,.17])K.loft([e(wy+h,.06+h*.09,.059+h*.09,0,x),e(wy+h+.02,.062+h*.09,.061+h*.09,0,x)],12,BRZ,M.metal)})}
  // ---- the head: a cloth wound round it so that only the eyes are left, the way thieves have always done
  head(s,0x9c7558,{r:.94,frown:1.3,open:1.2,white:0xe6dccb});
  s.p(B.hd,K=>{const r=.94,q0=[e(y-.03*r,.070*r,.075*r,.012*r),e(y+.03*r,.082*r,.101*r,.014*r),e(y+.075*r,.0865*r,.111*r,.013*r),e(y+.108*r,.0855*r,.113*r,.009*r)];
    // over nose and mouth
    K.loft(q0,24,AZ,M.cloth,{a0:PI*-.04,a1:PI*1.04,g0:.72,g1:1.05});horn(K,[[-.082*r,y+.112*r,.03*r],[-.05*r,y+.106*r,.096*r],[0,y+.114*r,.128*r],[.05*r,y+.106*r,.096*r],[.082*r,y+.112*r,.03*r]],()=>.008,AZ2,M.cloth,5,{cap:0});
    // over the skull
    K.loft([e(y+.02*r,.092*r,.07*r,-.045*r),e(y+.1*r,.101*r,.100*r,-.03*r),e(y+.16*r,.101*r,.115*r,-.016*r),e(y+.225*r,.090*r,.112*r,-.014*r),e(y+.272*r,.062*r,.084*r,-.018*r),e(y+.297*r,.016*r,.022*r,-.022*r)],22,AZ,M.cloth,{a0:PI*.86,a1:PI*2.14,g0:.8,g1:1.08});K.loft([e(y+.176*r,.0955*r,.112*r,.0),e(y+.215*r,.090*r,.109*r,-.006*r),e(y+.268*r,.062*r,.082*r,-.014*r),e(y+.296*r,.014*r,.018*r,-.02*r)],22,AZ,M.cloth,{g0:.94,g1:1.08});
    // the band that ties it, three folds, and the knot
    for(let i=0;i<3;i++){const L=[];for(let j=0;j<=22;j++){const a=j/22*TAU;L.push([Math.cos(a)*(.0985-i*.0025)*r,y+(.176+i*.0185)*r+Math.sin(a)*-.012+Math.sin(a*3+i)*.0025,Math.sin(a)*(.1165-i*.002)*r-.004])}horn(K,L,()=>.0125,i===1?OCH:AZ2,M.cloth,6,{cap:0})}
    K.loft([zs(-.155*r,.022,.018,y+.17*r),zs(-.138*r,.04,.032,y+.172*r),zs(-.115*r,.03,.026,y+.174*r)],9,AZ2,M.cloth,{cap:3});for(const q of[1,-1])horn(K,[[0,y+.172*r,-.13*r],[q*.05,y+.205*r,-.155*r],[q*.075,y+.165*r,-.165*r],[q*.02,y+.165*r,-.14*r]],()=>.013,AZ,M.cloth,6,{flat:.5});
    // stamped flowers on the cloth, worn half away
    for(const[a,h]of[[.25,.235],[.5,.245],[.75,.235],[1.15,.2],[-.15,.2],[1.4,.15],[-.4,.15]]){const c=Math.cos(a*PI),z=Math.sin(a*PI),R0=h>.22?.078:.094,R1=h>.22?.099:.110;K.lathe(c*R0*r,y+h*r,z*R1*r-.012,[[.001,-.004],[.011,.0],[.001,.004]],6,0xb9c4cc,M.cloth,{cap:false})}});
  // a wrap about the neck, so the tails have somewhere to come from
  s.p(B.ch,K=>{for(let r=0;r<2;r++){const L=[];for(let i=0;i<=18;i++){const a=i/18*TAU;L.push([Math.cos(a)*(.108-r*.014),Y+.475+r*.034+Math.sin(a*2+r)*.008,Math.sin(a)*(.108-r*.012)+.002])}horn(K,L,()=>.026,r?AZ:AZ2,M.cloth,7,{cap:0,flat:.8})}})}};
G.GLOW.bandit=[1.5,1.35,1.05];
// ---------- how he stands: the blade on his shoulder as if none of this were serious. with the hooks he is somebody else
G.IDLE.leaf=A({w:[-.27,-.16,.13],d:[-.12,.60,-.80],ro:0,lh:[.26,-.60,.10],c:[-.03,-.30,.03],hd:[.02,.26,-.05],h:[.02,-.035,0],hr:[0,-.12,.03],fw:.55});
G.RUN.leaf=P({w:[-.31,-.40,-.14],d:[-.34,.02,-.94],lh:[.34,-.36,.12]});
G.IDLE.leaf2=P({w:[-.30,-.24,.34],d:[-.10,.62,.78],lh:[.24,-.16,.42],c:[.26,.24,0],hd:[-.2,-.2,0],h:[0,-.14,.02],hr:[.04,.1,0],fw:1.15});
G.RUN.leaf2=P({w:[-.38,-.30,-.18],d:[-.42,.30,-.85],lh:[.40,-.30,-.16],c:[.2,0,0]});
const K0=G.KIND;
Object.assign(K0,{
 // hooks: right hand down across, left hand back up across, both together, both round, and out of the air
 bd1:{A:P({w:[-.36,.10,-.02],d:[-.5,.7,-.5],lh:[.26,-.20,.40],c:[.02,-.75,-.08],hr:[0,-.3,0],hd:[-.05,.68,0],h:[0,-.10,-.08],fw:1}),M:P({w:[-.06,-.12,.52],d:[-.25,.25,.95],lh:[.34,-.22,.12],c:[.22,.05,0],h:[0,-.14,.10],fw:1.1}),E:P({w:[.22,-.40,.30],d:[.72,-.35,.60],lh:[.38,-.14,-.12],c:[.34,.66,.1],hr:[.05,.3,0],hd:[-.2,-.55,0],h:[0,-.18,.18],fw:1.4}),ro:0,arc:1.15},
 bd2:{A:P({w:[-.24,-.24,.28],d:[-.3,.4,.85],lh:[.44,.08,-.06],c:[.02,.78,.08],hr:[0,.3,0],hd:[-.05,-.7,0],h:[0,-.10,-.06],fw:1}),M:P({w:[-.36,-.24,.10],d:[-.6,.3,.5],lh:[.04,-.12,.55],c:[.22,0,0],h:[0,-.14,.10],fw:1.1}),E:P({w:[-.40,-.12,-.14],d:[-.75,.35,-.3],lh:[-.26,-.36,.34],c:[.34,-.66,-.1],hr:[.05,-.3,0],hd:[-.2,.55,0],h:[0,-.18,.18],fw:1.4}),ro:0,arc:1.15},
 bd3:{A:P({w:[-.48,.02,.02],d:[-.85,.4,.1],lh:[.48,.02,.02],c:[-.18,0,0],hd:[-.12,0,0],h:[0,-.06,-.12],fw:.9}),M:P({w:[-.20,-.14,.50],d:[-.1,.2,1],lh:[.20,-.14,.50],c:[.2,0,0],h:[0,-.14,.10],fw:1.1}),E:P({w:[.18,-.22,.44],d:[.85,-.1,.4],lh:[-.18,-.20,.42],c:[.46,0,0],hd:[-.35,0,0],h:[0,-.2,.22],fw:1.5}),ro:0,arc:1.0},
 bd4:{A:P({w:[-.42,-.10,-.08],d:[-.9,.15,-.3],lh:[.10,-.12,.40],c:[.14,-.9,0],hr:[0,-.6,0],hd:[0,.7,0],h:[0,-.16,0],fw:1}),M:P({w:[-.50,-.16,.18],d:[-.95,.05,.3],lh:[.50,-.16,.18],c:[.16,0,0],hr:[0,2.8,0],h:[0,-.12,.05],fw:1}),E:P({w:[-.44,-.18,.24],d:[-.85,.05,.5],lh:[.46,-.18,.2],c:[.2,.2,0],hr:[0,TAU+.2,0],h:[0,-.14,.08],fw:1.2}),ro:0,arc:PI},
 bd5:{A:P({w:[-.24,.36,-.02],d:[-.1,.75,-.65],lh:[.24,.36,-.02],c:[-.34,0,0],hd:[.1,0,0],h:[0,.04,-.12],fw:.9}),M:P({w:[-.16,.14,.46],d:[0,.8,.6],lh:[.16,.14,.46],c:[.14,0,0],h:[0,-.02,.08],fw:1}),E:P({w:[-.10,-.46,.46],d:[.05,-.30,.95],lh:[.10,-.46,.46],c:[.66,0,0],hd:[-.42,0,0],h:[0,-.28,.24],fw:1.6}),ro:0,arc:.7},
 // his foot
 bk:{A:P({w:[-.36,-.18,.12],d:[-.5,.8,-.2],lh:[.38,-.14,.16],c:[-.16,-.2,0],hr:[0,-.2,0],hd:[.1,.3,0],h:[0,.0,-.08],fw:.5}),M:P({w:[-.42,-.14,.02],d:[-.6,.75,-.3],lh:[.46,-.08,.10],c:[-.36,.1,0],hr:[-.2,.1,0],hd:[.2,0,0],h:[0,.0,.10],fw:.3}),E:P({w:[-.44,-.12,-.02],d:[-.6,.75,-.3],lh:[.5,-.06,.06],c:[-.44,.15,0],hr:[-.26,.1,0],hd:[.26,0,0],h:[0,-.02,.16],fw:.3}),ro:0,arc:.55}});
Object.assign(G.VLM,{bd1:.035,bd2:.035,bd3:.04,bd4:.03,bd5:.05,bk:.05});
// ---------- what he can do. h: what it is done with. c: what it costs him; he gets tired like anybody
const mv=(k,h,c,wu,ac,rc,d,p,re,o={})=>Object.assign({k,h,c,wu,ac,rc,d,p,st:0,re},o);
MV.bandit={L:[
 mv('r','great',24,.68,.17,.42,31,46,3.3,{lun:2.0,hold:.32,nm:'半叶横扫',tp:'刀重，收得慢。等刀过去，再上去砍两下'}),
 mv('l','great',22,.54,.17,.78,31,46,3.3,{lun:1.6,nm:'半叶回扫',tp:'横扫后面常常还有一刀，别急着还手'}),
 mv('o','great',30,.98,.15,1.05,46,70,3.2,{lun:1.6,armor:1,hold:.3,shock:{r:2.0,d:0},nm:'劈坟',tp:'他举刀不落，是在等你先躲。看见刀上冒红光再躲'}),
 mv('l','great',26,.46,.2,.82,30,46,3.4,{lun:5.4,far:10,nm:'拖刀',tp:'你喝息、打空的时候，他就这样冲过来。离远一点再喝'}),
 mv('bd1','sickle',11,.34,.10,.18,12,15,2.05,{lun:2.2,nm:'割麻',tp:'小镰刀快，但是短。退两步他就够不着'}),
 mv('bd2','sickle',11,.17,.10,.18,12,15,2.05,{lun:2.0,nm:'割麻',tp:'他一口气割完会喘。等他弯腰再上'}),
 mv('bd3','sickle',15,.30,.11,.62,21,30,2.15,{lun:2.2,nm:'剪麻',tp:'两把镰刀张开，就是最后一下'}),
 mv('bd4','sickle',18,.40,.40,.74,14,22,2.25,{lun:1.8,tk:2,rev:1,nm:'转镰',tp:'连转两圈。退开，或者弹开第一下'}),
 mv('bd5','sickle',18,.52,.15,.72,24,34,2.2,{lun:4.6,far:8,nm:'扑镰',tp:'他跳起来就停不住。往旁边让'}),
 mv('bk','great',14,.44,.14,.66,8,70,1.95,{lun:1.0,nm:'踹一脚',tp:'挡着不动，他就踹。看见他抬脚就让开'})]};
{const L=MV.bandit.L;MV.bandit.alt=MV.bandit;L.forEach((m,i)=>{m.i=i;m.d=Math.round(m.d*1.4)})}
const FILTH={nm:'臭包',tp:'他背过身去就是要扔。这时候冲上去砍他，会糊他自己一身'},ROT={nm:'秽气',tp:'别站在那摊东西里。喝一口息，秽气就清了'};
// ---------- 秽: fills while you stand in it, and once it is full it eats you slowly. one breath of 息 washes it off
const FUL=100,foulP=[];let fEl=null,fI=null;
const bar=()=>{if(fEl)return;const st=document.createElement('style');st.textContent=`#foul{position:relative;height:17px;margin-top:6px;width:78%;display:none;align-items:center;gap:6px}#foul.on{display:flex}#foul b{font:400 15px/1 CY,CYT,serif;color:#d9d487;flex:none}#foul .bar{flex:1;height:7px;box-shadow:0 0 0 1px #c8c26a80}#foul i{background:repeating-linear-gradient(115deg,#a7a441 0 5px,#7f8a35 5px 10px)}#foul.full b{color:#f3efa0;animation:fo .5s infinite alternate}#foul.full .bar{box-shadow:0 0 0 1px #e8e48a,0 0 10px #a7a44190}@keyframes fo{to{opacity:.45}}
#dead.wu{justify-content:flex-start;padding-top:calc(var(--st) + 7vh);background:linear-gradient(#0c1014f4 0%,#0c1014d8 20%,#0c101458 28%,#0c101400 36%,#0c101400 66%,#0c1014b0 100%)}body.wu #bossb{opacity:0!important}#dead.wu small{position:absolute;left:0;right:0;bottom:calc(var(--sb) + 5vh);margin:0}#dead.wu h2{font-size:52px}#dead.wu p{text-wrap:balance}
@media(orientation:landscape){#dead.wu{align-items:flex-start;text-align:left;padding:0 0 0 calc(var(--sl) + 5vw);justify-content:center;background:linear-gradient(90deg,#0c1014f2 0%,#0c1014c0 32%,#0c101420 52%,#0c101400)}#dead.wu>*{max-width:36vw}#dead.wu small{right:auto;left:calc(var(--sl) + 5vw)}}`;document.head.appendChild(st);
  fEl=document.createElement('div');fEl.id='foul';fEl.innerHTML='<b>秽</b><div class="bar"><i></i></div>';const at=document.querySelector('#tl .pz1');at.after(fEl);fI=fEl.querySelector('i')};
const foul=(p,n)=>{if(!p||p.dead||p.fouT>0)return;p.fou=Math.min(FUL,(p.fou||0)+n);p.fouH=1.4;if(p.fou>=FUL){p.fou=0;p.fouT=p.fouM=14;G.ui.word('染秽');G.sfx&&G.sfx.hush&&0;G.vib&&G.vib(40);splash(p.x,p.y+1,p.z,14,1.6);const R=G.run&&G.run.R;if(R&&!R.wuT){R.wuT=1;G.ui.toast('秽气入身，血会慢慢往下掉。喝一口息就能清掉')}}};
const clean=(p,q)=>{if(!(p.fou>0||p.fouT>0))return;p.fou=p.fouT=0;if(!q){G.burst(p.x,p.y+1,p.z,18,2.2,[.7,1.3,1.1],{life:.8,size:.12,up:1.4});G.ui.word('秽气清了')}};
G.FOUL={add:foul,clean};
const splash=(x,y,z,n,sp)=>{for(let i=0;i<n;i++){const a=RD()*TAU,r=sp*(.3+RD()*.9);G.spark(x,y,z,Math.cos(a)*r,1+RD()*sp*1.3,Math.sin(a)*r,.4+RD()*.4,.10+RD()*.16,i%3?[.15,.105,.035]:[.10,.10,.03],1,{g:9,a:.95,dr:.8})}};
// ---------- the lump in the air and the mess on the floor
const lumps=[],messes=[];let scn=null;
const messMat=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{k:{value:1},g:{value:0},s:{value:0},uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 // a splat, painted: flat ochre, a dark ink edge, a lighter inner stroke, a few bubbles, and a thin vermilion line because it hurts
 fragmentShader:'varying vec2 v;uniform float k,g,s,uT;uniform sampler2D uN;void main(){float a=atan(v.y,v.x),d=length(v);float e=.60+.075*sin(a*5.+s)+.055*sin(a*8.-s*2.)+.05*sin(a*3.+s*3.);e*=g;float n=texture2D(uN,v*.32+s).r-.5;d+=n*.07;float w=fwidth(d)+.004;float f=smoothstep(e+w,e-w,d);float ink=smoothstep(.045,.0,abs(d-e+.02)-.012);float hi=smoothstep(.02,.0,abs(d-e*.74+n*.12)-.004)*step(.15,sin(a*2.+s));vec3 c=mix(vec3(.125,.085,.026),vec3(.20,.145,.045),smoothstep(.0,.8,d/e+n));c=mix(c,vec3(.30,.27,.09),hi*.8);for(int i=0;i<5;i++){float j=float(i);vec2 q=.36*vec2(sin(j*2.4+s),cos(j*1.7+s*2.));float u=fract(uT*.55+j*.37),r=.07*u;float l=length(v-q);c=mix(c,vec3(.34,.31,.12),smoothstep(.014,.0,abs(l-r))*(1.-u)*step(.1,g));}c=mix(c,vec3(.012,.009,.008),ink);float h=smoothstep(.028+w,.0,abs(d-e-.045));float A=max(f,ink*.95)*k;vec3 o=c*A+vec3(2.3,.38,.13)*h*k*(.55+.25*sin(uT*6.))*g;if(A+h*k<.01)discard;gl_FragColor=vec4(o,max(A,h*k*.6));}'});
// three wavy lines over it, the oldest joke in ink
const fumeMat=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{k:{value:1},uT:G.U.uT},vertexShader:'varying vec2 v;void main(){v=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;vec3 q=c.xyz+vec3(1.,0.,0.)*(position.x)+up*position.y;gl_Position=projectionMatrix*vec4(q,1.);}',fragmentShader:'varying vec2 v;uniform float k,uT;void main(){float a=0.,b=0.;for(int i=0;i<3;i++){float j=float(i),x=.24+.26*j,t=v.y*11.-uT*4.2+j*1.9;float o=x+.052*sin(t),w=(.014+.007*mod(j*2.,3.))*sin(3.1416*v.y)*(.75+.25*sin(t*1.7));float y0=.12*mod(j,2.);float m=smoothstep(y0,y0+.12,v.y)*smoothstep(1.-.22*mod(j+1.,2.),.62,v.y);float d=abs(v.x-o);a=max(a,smoothstep(w,w*.55,d)*m);b=max(b,smoothstep(w+.022,w+.008,d)*m);}vec3 c=mix(vec3(.02,.02,.012),vec3(.52,.55,.16),a);float A=b*k*.92;if(A<.01)discard;gl_FragColor=vec4(c*A,A);}'});
// where you fell: the shape of you left in lime, the paint gone from it. he needs something to point at
const outMat=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{k:{value:0},uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;uniform float k;uniform sampler2D uN;float S(vec2 p,vec2 a,vec2 b,float r,float q){vec2 d=b-a;float h=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-d*h)-mix(r,q,h);}void main(){vec2 p=v;p+=(texture2D(uN,v*.5).rg-.5)*.07;float d=length((p-vec2(.03,-1.02))*vec2(1.,.66))-.145;d=min(d,S(p,vec2(.02,-.90),vec2(.0,-.6),.055,.06));d=min(d,S(p,vec2(.0,-.58),vec2(.0,-.02),.19,.165));d=min(d,S(p,vec2(-.17,-.55),vec2(-.52,-.62),.075,.065));d=min(d,S(p,vec2(-.52,-.62),vec2(-.66,-.93),.062,.05));d=min(d,S(p,vec2(.17,-.55),vec2(.46,-.26),.075,.062));d=min(d,S(p,vec2(.46,-.26),vec2(.74,-.34),.06,.05));d=min(d,S(p,vec2(-.09,.02),vec2(-.20,.46),.11,.085));d=min(d,S(p,vec2(-.20,.46),vec2(-.13,.88),.082,.06));d=min(d,S(p,vec2(.09,.02),vec2(.40,.36),.11,.085));d=min(d,S(p,vec2(.40,.36),vec2(.30,.78),.082,.06));float n=texture2D(uN,v*.9+.3).r,w=fwidth(d)+.003;float g=smoothstep(w,-w,d+(1.-k)*.32);float e=smoothstep(.020+w,.020-w,abs(d+(1.-k)*.32));vec3 c=mix(vec3(.62,.57,.47),vec3(.86,.82,.72),smoothstep(.3,.7,n));c=mix(c,vec3(.34,.20,.13),smoothstep(.70,.74,texture2D(uN,v*.42+.7).r)*.8);c=mix(c,vec3(.015,.012,.014),e);float A=max(g,e)*smoothstep(0.,.25,k);if(A<.01)discard;gl_FragColor=vec4(c*A,A);}'});
let mark=null;const lay=(p,c)=>{for(const q of messes)q.t=Math.min(q.t,.9);mark.position.set(p.x,p.y+.055,p.z);mark.rotation.y=c+.32;mark.visible=true;mark.t=0};
G.hook('props',sc=>{scn=sc;bar();mark=new T.Mesh(new T.PlaneGeometry(2.3,2.8).rotateX(-PI/2),outMat());mark.renderOrder=1;mark.visible=false;mark.scale.setScalar(.98);sc.add(mark);const k=new G.Kit();k.single=new G.Buf();k.vox=false;bundle(k,.2);const g=k.single.geo();for(let i=0;i<3;i++){const m=new T.Mesh(g,G.fadeMat());m.visible=false;m.castShadow=true;m.frustumCulled=false;sc.add(m);lumps.push({m,on:0})}
  const fl=new T.PlaneGeometry(2,2).rotateX(-PI/2),up=new T.PlaneGeometry(1.15,1.3).translate(0,.8,0);for(let i=0;i<5;i++){const m=new T.Mesh(fl,messMat()),f=new T.Mesh(up,fumeMat());m.renderOrder=2;f.renderOrder=5;m.visible=f.visible=false;f.frustumCulled=false;sc.add(m,f);messes.push({m,f,on:0,t:0})}});
const wipe=()=>{if(mark)mark.visible=false;for(const l of lumps){l.on=0;l.m.visible=false}for(const q of messes){q.on=0;q.m.visible=q.f.visible=false}};
const mess=(x,y,z,r=1.55,T0=6.5)=>{const q=messes.find(o=>!o.on)||messes.reduce((a,b)=>a.t<b.t?a:b);Object.assign(q,{on:1,t:T0,T:T0,x,y,z,r});q.m.position.set(x,y+.05,z);q.m.scale.set(r*1.5,1,r*1.5);q.f.position.set(x,y+.08,z);q.m.material.uniforms.s.value=RD()*9;q.m.visible=q.f.visible=true};
const lob=(by,x0,y0,z0,x1,y1,z1,T1,at)=>{const l=lumps.find(o=>!o.on)||lumps[0];Object.assign(l,{on:1,t:0,T:T1,x0,y0,z0,x1,y1,z1,by,at,h:1.7+T1*.9,bk:0});l.m.visible=true;if(at.isP)G.teleFx(x1,y1,z1,1.45,T1)};
const fly=(x,y,z,n,r)=>{for(let i=0;i<n;i++){const t=G.time*(5.2+i*1.3)+i*2.4;G.spark(x+Math.cos(t)*r*(.7+.3*Math.sin(t*.7)),y+Math.sin(t*1.7+i)*.18,z+Math.sin(t)*r*(.7+.3*Math.cos(t*.6)),0,0,0,.05,.085,[.01,.01,.008],1,{a:1,dr:0})}};
function burst(l){const p=G.P;l.on=0;l.m.visible=false;const x=l.x1,y=l.y1,z=l.z1;splash(x,y+.25,z,30,3.2);G.dust(x,y,z,6,1.8,.6,[.13,.11,.04]);G.sfx&&(G.sfx.thump&&G.sfx.thump({x,y,z,s:1,id:'bandit'},1));G.shakeAt({x,y,z},.25);
  const t=l.at;if(!t||t.dead)return void mess(x,y,z);
  const dx=t.x-x,dz=t.z-z,d=hyp(dx,dz);if(d<1.45+t.r*.6&&Math.abs(t.y-y)<1.4){
    if(t.isP){const bx=t.x-l.by.x,bz=t.z-l.by.z,bl=hyp(bx,bz)||1;l.by.lm=FILTH;const r=l.by.land(t,9,16,bx/bl,bz/bl,null,{proj:1});
      if(r===3){lob(l.by,t.x,t.y+1.3,t.z,l.by.x,l.by.y,l.by.z,.42,l.by);G.ui.word('奉还');return}
      if(r===5)return;if(r===1){foul(t,55);splash(t.x,t.y+1.2,t.z,16,2)}}
    else if(t.ai&&t.ai.mishap)t.ai.mishap(1)}
  mess(x,y,z)}
const kids=dt=>{const p=G.P;if(mark&&mark.visible){mark.t+=dt;mark.material.uniforms.k.value=smooth(.55,1.35,mark.t)}
  for(const l of lumps)if(l.on){l.t+=dt;const u=Math.min(1,l.t/l.T);const x=lerp(l.x0,l.x1,u),z=lerp(l.z0,l.z1,u),y=lerp(l.y0,l.y1+.2,u)+Math.sin(u*PI)*l.h*(l.bk?.4:1);l.m.position.set(x,y,z);l.m.rotation.set(l.t*7,l.t*3,l.t*4);if(RD()<dt*40)G.spark(x,y,z,(RD()-.5)*.4,.2,(RD()-.5)*.4,.5,.16,[.2,.19,.06],1,{a:.6,g:1});fly(x,y+.1,z,2,.3);if(u>=1)burst(l)}
  for(const q of messes)if(q.on){q.t-=dt;if(q.t<=0){q.on=0;q.m.visible=q.f.visible=false;continue}const g=smooth(0,.22,q.T-q.t),k=Math.min(1,q.t/.9);q.m.material.uniforms.g.value=EASE.b?Math.min(1.08,g*1.08):g;q.m.material.uniforms.k.value=k;q.f.material.uniforms.k.value=k*g;fly(q.x,q.y+.75,q.z,3,.55);
    if(p&&!p.dead&&q.t>.7&&p.state!=='leap'&&!(p.inv>0)&&Math.abs(p.y-q.y)<.9&&hyp(p.x-q.x,p.z-q.z)<q.r*.92)foul(p,38*dt)}
  if(!p)return;
  if(p.dead){p.fou=p.fouT=0}
  else{if(p.state==='heal'&&p.did)clean(p);if(p.fouT>0){p.fouT-=dt;const h=p.hpM*.017*dt;if(p.hp>1)p.hp=Math.max(1,p.hp-h);if(p.fouT<=0)p.fouT=0}else if(p.fou>0&&(p.fouH-=dt)<0)p.fou=Math.max(0,p.fou-16*dt)}
  const on=p.fouT>0?p.fouT/p.fouM:(p.fou||0)/FUL,f=p.fouT>0;if(fEl){if(on>0!==fEl._o){fEl._o=on>0;fEl.classList.toggle('on',on>0)}if(f!==fEl._f){fEl._f=f;fEl.classList.toggle('full',f)}if(on>0)fI.style.transform=`scaleX(${on.toFixed(3)})`}
  if(f&&!p.dead){p.own.uRim.value.set(.42,.44,.08);fly(p.x,p.y+1.75,p.z,3,.42);if(RD()<dt*9)G.spark(p.x+(RD()-.5)*.6,p.y+.6+RD()*.9,p.z+(RD()-.5)*.6,0,.45,0,.9,.22,[.17,.18,.05],1,{a:.55,dr:.3,gs:.8})}};
// ---------- poses that are not blows
const TURN=A({h:[0,-.06,0],c:[.10,.0,0],hd:[-.05,.85,.05],w:[-.22,-.52,.10],d:[-.1,-.95,.2],lh:[.24,-.50,.12],fw:.5}),
 SQ=j=>P({h:[Math.sin(j*17)*.035,-.36,-.05],hr:[.12,Math.sin(j*17)*.12,0],c:[.52,0,0],hd:[-.30,.75,.1],w:[-.13,-.58,-.18],d:[0,-.9,-.4],lh:[.30,-.50,.34],fw:.35}),
 TOSS0=P({h:[0,-.22,-.02],c:[.42,.0,0],hd:[-.2,.4,0],w:[-.12,-.56,.24],d:[0,-1,0],lh:[.3,-.5,.3],fw:.5}),TOSS1=P({h:[0,.02,.04],c:[-.34,.0,0],hd:[-.45,.1,0],w:[-.14,.42,-.22],d:[0,.9,-.4],lh:[.40,-.2,.1],fw:.6}),
 PANT=j=>P({h:[0,-.16+Math.sin(j*9)*.02,-.04],hr:[.08,0,0],c:[.70+Math.sin(j*9)*.07,0,0],hd:[-.12+Math.sin(j*9)*.06,0,0],w:[-.20,-.62,.30],d:[.2,-.5,.85],lh:[.20,-.62,.30],fw:.9}),
 GAG=j=>P({h:[0,-.10,-.08],hr:[-.05,Math.sin(j*13)*.18,0],c:[.30,Math.sin(j*13)*.35,0],hd:[.30,Math.sin(j*21)*.4,0],w:[-.06,-.02,.30],d:[0,1,0],lh:[.06,.02,.30],fw:.9}),
 DRINK=P({h:[0,-.03,0],c:[-.26,.10,0],hd:[-.50,-.05,0],w:[-.32,-.46,.05],d:[-.35,-.5,.8],lh:[.05,.16,.24],fw:.5}),
 BOW1=P({h:[0,-.02,-.06],hr:[.12,0,0],c:[.92,0,0],hd:[.18,0,0],w:[-.10,-.30,.42],d:[-.75,.15,.35],lh:[.02,-.30,.40],fw:.1}),
 // the arm straight out from the shoulder, the wrist broken, one finger at the floor
 DOWN=(j,q)=>P({h:[.02,-.03-q*.43,-.06*q],hr:[.10*q,.12,.03],c:[-.06+.05*j+.34*q,.16,-.04],hd:[.28-.2*q,.10,-.10],w:[-.50,.02-.15*j+.30*q,.34],d:[0,-1,.05],lh:[.27,-.42,.08],fw:.35+q*.9}),
 CROW=P({h:[0,-.02,0],c:[-.16,.1,0],hd:[-.18,.1,.06],w:[-.27,-.16,.13],d:[-.12,.6,-.8],lh:[.27,-.42,.08],fw:.4});
// ---------- the way he thinks
const still=a=>{a.mx=a.mz=0};
const lit=m=>{const t='vTl=uTelM>7.?';if(m.vertexShader.includes(t)&&!m.vertexShader.includes('>9.')){m.vertexShader=m.vertexShader.replace(t,'vTl=uTelM>10.5?((i0==14||i0==13)?.8:0.):uTelM>9.5?((i0==19||i0==20)?1.:(i0==8||i0==5)?.4:0.):uTelM>7.?');m.needsUpdate=true}};
G.hook('warm',w=>w.skin('bandit',lit),'*');
class Bandit{
  constructor(a){lit(a.mesh.material);this.a=a;a.healM=a.heals=2;a.posK=(S,dt)=>this.pose(S,dt);a.kin=[];const h0=a.hurt;a.hurt=(d,p,by,dx,dz,o={})=>{const S=a.state,t=a.t,m=a.mv,u=a.wt?t/a.wt:0;const r=h0.call(a,d,p,by,dx,dz,o);if(r===1&&!a.dead&&!o.exec)this.struck(p,S,m,u,o);return r};this.reset()}
  reset(){const a=this.a;a.rig.flip=a.rig.seat=0;this.q=[];this.cd=.8;this.st=RD()<.5?1:-1;this.ev=0;this.dT=2.4;this.kT=0;this.wT=0;this.md='hover';this.mT=1;this.pan=0;this.run_=0;this.fT=6;this.n=0;this.fl=0;this.flT=0;this.go=0;this.win=0;this.fe=0;a.heals=a.healM;a.rig.bun=a.rig.fing=a.rig.gourd=0;this.form('great',1)}
  // ---- which steel is out
  form(h,q){const a=this.a,r=a.rig;if(this.h===h&&!q)return;this.h=h;a.morph(h==='sickle'?1:0);r.wi=h==='sickle'?{tip:.46,mid:.12,mz:.1,tz:.16}:this.wi0||(this.wi0=r.wi);r.grip2=h==='sickle'?-.1:this.wi0.g2;r.noGrip=h!=='great';r.show(h);if(!q&&a.vis){a.rig.world(8,0,-.05,0,V);G.burst(V.x,V.y,V.z,7,3,[1.5,1.35,1.0],{life:.22,size:.07,kind:3});G.sfx&&G.sfx.morph&&G.sfx.morph(a,h!=='sickle')}}
  // ---- coming in: he walks up, bows, and does not always wait for yours
  start(){const a=this.a,p=G.P;this.c0=G.run.B&&G.run.B.D.c||[a.x,a.z];this.go=1;this.gt=0;a.state='enter';a.t=0;a.yaw=Math.atan2(p.x-a.x,p.z-a.z);this.form('great',1);smokeAt(a);this.first=G.run&&G.run.R.wuN?.62:0}
  intro(){G.introCam(this.a,1.9)}
  seq(L){const Q=this.a.M0.L;this.q.length=0;for(const i of L)this.q.push(Q[i]);this.next();this.deep=0;this.n++;this.md='hover';this.mT=.5+RD()*.8}
  next(){const m=this.q.shift();if(m){this.deep=1;this.cast(m)}}
  cast(m){const a=this.a;const sw=m.h!==this.h;if(m.k!=='bk')this.form(m.h);a.own.uTelM.value=m.k==='bk'?11:m.h==='sickle'?10:0;a.begin(m,'L');if(sw&&m.k!=='bk')a.wt+=.10;a.stam-=m.c;a.stD=.75;this.cd=(m.h==='great'?.28:.24)+RD()*.45;if(a.hp<a.hpM*.5)this.cd*=.4}
  // a blow that never comes. the light on the edge is missing: that is how you know
  feint(){this.fe=1;this.q.length=0;this.cast(this.a.M0.L[2]);this.a.late=0;this.a.wt=.98/this.a.sp}
  // he knows how big the yard is, and never rolls himself into a corner or out of the fight
  room(x,z,far=3.6){const a=this.a,c=this.c0||[a.x,a.z],l=hyp(x,z)||1;let b=null,bs=-9;for(let i=0;i<12;i++){const t=i/12*TAU,X=Math.sin(t),Z=Math.cos(t),nx=a.x+X*far,nz=a.z+Z*far,o=Math.max(0,hyp(nx-c[0],nz-c[1])-6.9);let k=(X*x+Z*z)/l-o*1.1;const y=G.ground(nx,nz,a.y,.7,.7);if(y===null||G.blocked(nx,nz,y))k-=1.5;if(k>bs){bs=k;b=[X,Z]}}return(hyp(a.x+x/l*far-c[0],a.z+z/l*far-c[1])<6.9&&bs<1.01&&!G.blocked(a.x+x/l*far,a.z+z/l*far,a.y))?[x/l,z/l]:b}
  dash(x,z,af){const a=this.a;[x,z]=this.room(x,z);a.mx=x;a.mz=z;a.load=0;a.stam=Math.max(a.stam,20);if(!a.dodge())return false;this.af=af||null;return true}
  back(s,w=1){const q=this.st*w;return this.dash(-s.ux+s.uz*q,-s.uz-s.ux*q)}
  // ---- being hit. steel in his hands holds him up, bare hands do not
  struck(p,S,m,u,o){const a=this.a;if(a.state==='broken')return;
    if(S==='dung'&&!this.thrown&&a.t<1.02){this.mishap();return}
    if(S==='heal'&&!a.did){a.state='hurt';a.t=0;a.hT=.6;a.rig.gourd=0;a.rig.show(this.h);G.ui.word('打断');return}
    if(a.state!==S)return;const big=p>=30;if(this.flT>0&&!big)return;
    if(S==='atk'){if(m&&m.armor||m&&m.h==='great'&&u>.40&&!big||m&&m.h==='sickle'&&p<20&&(u>.35||a.atkN&&this.deep))return;if(u>=1&&!big)return;this.q.length=0;a.mv=null;a.trail.on=false}
    else if(S!=='free'&&S!=='hurt'&&S!=='pant')return;
    if(S==='pant')return;
    a.state='hurt';a.t=0;a.hT=big?.46:.28;this.pan=1;this.fl=this.fl>0&&G.time-this.flA<1.6?this.fl+1:1;this.flA=G.time;if(this.fl>=2){this.fl=0;this.flT=2.4}}
  mishap(far){const a=this.a;a.rig.bun=0;a.rig.show('none');a.state='gag';a.t=0;a.mv=null;this.q.length=0;a.po+=far?35:50;a.poT=5;splash(a.x,a.y+1.2,a.z,34,2.8);mess(a.x-Math.sin(a.yaw)*.4,a.y,a.z-Math.cos(a.yaw)*.4,1.2,4);this.own=5;G.ui.word('糊了自己一身',1);G.sfx&&G.sfx.opened&&G.sfx.opened(a);if(a.po>=a.poM)a.crack()}
  answered(r){if(r===1&&this.a.mv&&this.a.mv.k==='bk')this.kO=1}
  guarded(){}
  pose(S,dt){const a=this.a,t=a.t,r=a.rig;let k=0;{const m=a.mv,u=S==='atk'&&m&&t<a.wt?t/a.wt:0;r.coil=u?smooth(.15,.8,u)+.7*smooth(.80,.95,u):0;r.csd=m?({r:-1,l:1,bd1:-1,bd2:1,bd4:-1}[m.k]||0):0}
    if(S==='atk'&&a.mv&&a.mv.k==='bk'){const[ph,u]=a.phase(.05);k=ph===0?smooth(.35,1,u)*.42:ph===1?1:1-smooth(.1,.5,u)}r.kick=damp(r.kick,k,ph0(k),Math.max(dt,.001));
    if(S==='dung'){if(t<.30)return[TURN,13];if(t<.86)return[SQ(t),16];if(t<.93)return[TOSS0,30];if(t<1.25)return[TOSS1,34];return[G.IDLE.leaf,8]}
    if(S==='pant')return[PANT(t),10];if(S==='gag')return[GAG(t),14];if(S==='heal')return[t<.9?DRINK:G.IDLE.leaf,11];
    if(S==='enter')return t<1.0?null:t<1.75?[BOW1,8]:[G.IDLE.leaf,9];
    if(S==='win'){const w=this.win;if(w<.45)return[CROW,9];const u=w-.45,c=u%.62,j=c<.17?c/.17:c<.4?1:1-(c-.4)/.22,sq=w>1.75?.5-.5*Math.cos((w-1.75)*TAU*2.3):0;return[DOWN(clamp(j),w>1.75&&w<3.05||w>4.1?sq:0),24]}
    return null}
  tick(dt){const a=this.a,p=G.P;if(a.dead||!p)return;const M1=G.run,dx=p.x-a.x,dz=p.z-a.z,d=hyp(dx,dz)||1,ang=Math.atan2(dx,dz),e=d-a.r-p.r,ux=dx/d,uz=dz/d,s={e,ux,uz,ang,d};
    for(const k of['ev','dT','kT','flT','fT','mT','bT'])this[k]-=dt;
    if(this.own>0){this.own-=dt;a.hp=Math.max(1,a.hp-a.hpM*.009*dt);fly(a.x,a.y+1.9,a.z,4,.42);if(RD()<dt*10)G.spark(a.x+(RD()-.5)*.6,a.y+.6+RD(),a.z+(RD()-.5)*.6,0,.5,0,.9,.22,[.17,.18,.05],1,{a:.55})}
    if(!M1||!M1.fight||M1.boss!==a){if(this.win||p.dead&&this.go){this.gloat(dt,s);return}still(a);if(a.state==='free')a.faceT=ang;return}
    if(p.dead){this.gloat(dt,s);return}
    const S=a.state;
    if(S==='enter'){still(a);if(!this.bw&&e>5.6&&a.t>.7&&this.gt<2.4)a.t=.7;this.gt+=dt;const t=a.t;if(t<1.0){a.yaw=dampAng(a.yaw,ang,8,dt);const v=4.3*smooth(0,.3,this.gt)*(1-smooth(.75,1,t));a.vx=ux*v;a.vz=uz*v;a.mvd=v;G.walk(a,ux*v*dt,uz*v*dt,a.r)}else{a.vx=a.vz=0;a.mvd=0;a.yaw=dampAng(a.yaw,ang,6,dt)}
      if(t>1.0)this.bw=1;
      if(t>1.95||a.hp<a.hpM){a.state='free';this.bw=0;this.cd=0;G.audio.section('boss');if(RD()<.45)this.throw_(s);else if(e<8)this.seq([3])}return}
    if(S==='dung'){this.dung(dt,s);return}
    if(S==='pant'){still(a);a.stam=Math.min(100,a.stam+60*dt);if(a.t>1.25){a.state='free';this.cd=.25;this.back(s,.6)}return}
    if(S==='gag'){still(a);if(a.t>1.45){a.state='free';this.form(this.h,1);this.cd=.3}return}
    if(S==='heal'){a.rig.gourd=a.t<.95?1:0;a.rig.show('none');still(a);const h=this.room(-ux,-uz,1.6);a.mx=h[0]*.8;a.mz=h[1]*.8;a.faceT=ang;return}
    if(a.rig.gourd||a.rig.hold==='none'){a.rig.gourd=0;a.rig.bun=0;a.rig.show(this.h)}
    // a swing that was a lie
    if(S==='atk'){if(a.mv&&a.mv.k==='bk')a.trail.on=false;if(this.fe&&a.t>a.wt*.52){this.fe=0;a.state='free';a.mv=null;a.trail.on=false;if(e<3.4&&RD()<.72)this.seq(RD()<.5?[4,5,6]:[4,5,4,7]);else this.dash(uz*this.st-ux*.3,-ux*this.st-uz*.3)}still(a);return}
    this.fe=0;if(S!=='free'){still(a);return}
    // ---- on his feet
    a.faceT=ang;a.sprint=false;this.cd-=dt;
    if(this.af){const f=this.af;this.af=null;f(s);if(a.state!=='free')return}
    // hit, so he rolls. every time. somebody who waits for it can be there first
    if(this.pan){this.pan=0;if(e<2.6&&a.stam>45&&RD()<.38){this.seq(RD()<.5?[4,5,6]:[4,5,4,5,6]);return}if(e<3.6&&this.ev<.4&&RD()<.85){this.ev=1.1;const low=a.hp<a.hpM*.5&&a.heals>0;this.dash(-ux+uz*this.st*.7,-uz-ux*this.st*.7,low?q=>{if(q.e<4)this.back(q,.4)}:null);return}}
    // out of breath: the hooks cost him more than he thinks
    if(a.stam<14){if(e<2.4&&this.ev<0&&RD()<.4){this.ev=1.6;this.back(s,.4);return}a.state='pant';a.t=0;still(a);return}
    const T0=p.state,hungry=a.heals>0&&a.hp<a.hpM*.48;
    if(hungry&&e>4.6&&T0!=='atk'||hungry&&e>7){if(a.heal()){this.cd=.6;return}}
    if(hungry&&e<=4.6&&this.ev<0&&(this.run_||0)<4){this.run_++;this.ev=.42;if(this.back(s,.35))return}
    if(!hungry)this.run_=0;
    // your breath is his opening
    if(T0==='heal'&&e>1.6&&this.hp_!==p.heals&&this.kT<0){this.hp_=p.heals;this.kT=.4;if(e<6.5){this.seq([3]);return}if(this.dT<0){this.throw_(s);return}}
    // you swung and hit nothing
    if(T0==='atk'&&p.mv&&p.t>p.wt+p.mv.ac/p.sp&&p.atkN!==this.sw&&e>.9&&e<5.4){this.sw=p.atkN;if(RD()<.62){this.seq(e<2.2?[4,5]:RD()<.5?[3]:[8]);return}}
    // you are about to hit something
    if(this.ev<0&&e<3.3&&T0==='atk'&&p.t<p.wt*.85&&p.atkN!==this.seen){this.seen=p.atkN;if(RD()<(p.mv.d>28?.78:.52)){this.ev=1.5;const q=RD()<.5?1:-1;this.dash(uz*q-ux*.35,-ux*q-uz*.35,z=>{if(RD()<.55&&z.e<3.4)this.seq(this.h==='sickle'||RD()<.4?[4,5,6]:[0])});return}}
    // a shield held up, or somebody gathering a great blow under his nose
    if((T0==='guard'&&p.t>.5||T0==='charge')&&e<1.7&&this.cd<.5&&RD()<dt*7){this.seq([9]);return}
    if(this.kO){this.kO=0;if(e>1.2&&RD()<.7){this.throw_(s,1);return}}
    if(this.cd<0){const L=this.pick(s);if(L){L==='dung'?this.throw_(s):L==='feint'?this.feint():this.seq(L);return}}
    this.move(s,dt)}
  pick({e}){const a=this.a,lo=a.hp<a.hpM*.5,w=[],o=(k,v)=>w.push([k,v]),D=this.dT<0?1:0;
    if(e>6.2){o('dung',4*D);o([3],1);o(null,1)}
    else if(e>2.9){o([3],1.2);o([8,5,6],1.1);o('dung',2.6*D);o(null,.9);o([3,4,5],lo?.9:.25)}
    else if(D&&e>1.4&&RD()<.4)return'dung';else if(this.h==='great'){o([0],.6);o([0,1],1.5);o([2],.9);o('feint',1.25);o([0,4,5,6],1.4);o([9],.55);o([4,5,4,6],this.fT<0?1.6:.4);if(lo)o([0,1,4,5,7],1)}
    else{o([4,5,6],1.5);o([4,5,4,5,6],1.3);o([4,5,7],1);o([4,5,0],1.3);o([7],.6);o([0,1],this.fT<0?1.6:.4);o([9],.5);if(lo)o([4,5,4,5,7,2],.9)}
    let r=RD()*w.reduce((q,x)=>q+x[1],0);for(const[k,v]of w)if((r-=v)<=0){if(k===null){this.cd=.25+RD()*.35;this.md='bait';this.mT=1.1}if(this.fT<0)this.fT=5+RD()*4;return k}return null}
  // in and out of the edge of your reach, never quite still, never quite there
  move(s,dt){const a=this.a,p=G.P,{e,ux,uz}=s,rch=p.id==='zhu'?3.4:p.id==='du'&&p.form?3.6:2.5;
    if(this.mT<0){this.mT=.45+RD()*.8;const r=RD();this.md=r<.40?'hover':r<.68?'bait':r<.86?'in':'jit';if(RD()<.45)this.st*=-1}
    let f=0,l=.55*this.st;const want=this.cd<.25?1.7:this.md==='in'?1.9:this.md==='bait'?(this.mT>.55?rch-.4:rch+1.5):rch+.9;
    if(e>want+.35)f=e>want+2?1:.75;else if(e<want-.3)f=-.85;if(this.md==='jit'){l=Math.sin(G.time*11)>0?1:-1;f*=.4}
    if(e>7){l*=.3;if(this.cd<0||e>9)a.sprint=true}
    let mx=ux*f+uz*l,mz=uz*f-ux*l;{const c=this.c0,ox=a.x-c[0],oz=a.z-c[1],o=hyp(ox,oz);if(o>6.6){const k=smooth(6.6,8,o)*1.6;mx-=ox/o*k;mz-=oz/o*k}}const n=hyp(mx,mz);if(n>1){mx/=n;mz/=n}a.mx=mx;a.mz=mz;
    if(a.mvd<.3&&n>.5){if((this.sk=(this.sk||0)+dt)>.4){this.sk=0;this.st*=-1;if(e>2.5)this.dash(uz*this.st,-ux*this.st)}}else this.sk=0}
  // ---- turning his back on you
  throw_(s,q){const a=this.a;if(!q&&s.e<3.2&&a.state==='free'&&RD()<.8&&this.back(s,.3)){this.af=z=>this.throw_(z,1);return}a.state='dung';a.t=0;a.sprint=false;still(a);this.thrown=0;this.dT=6+RD()*4;a.rig.show('none');a.lm=FILTH;this.q.length=0;this.bA=s.ang+PI}
  dung(dt,s){const a=this.a,p=G.P,t=a.t,r=a.rig;still(a);if(t<1.2)a.yaw=dampAng(a.yaw,s.ang+PI,t<.3?15:6,dt);else a.yaw=dampAng(a.yaw,s.ang,11,dt);
    if(t>.5&&!r.bun&&!this.thrown){r.bun=1;r.show('none')}r.seat=r.bun&&t<.86;if(r.bun){r.world(22,0,0,0,V);fly(V.x,V.y+.1,V.z,2,.24)}
    if(t>1.02&&!this.thrown){this.thrown=1;r.bun=0;r.show('none');r.world(8,0,0,0,V);const T1=.62+Math.min(.5,s.d*.035),lead=.62;let x=p.x+clamp(p.vx||0,-6,6)*T1*lead,z=p.z+clamp(p.vz||0,-6,6)*T1*lead,y=G.ground(x,z,p.y,1.2,1.2);if(y===null||G.blocked(x,z,y)){x=p.x;z=p.z;y=p.y}lob(a,V.x,V.y,V.z,x,y,z,T1,p);G.sfx&&G.sfx.whoosh&&G.sfx.whoosh(a)}
    if(t>1.55){a.state='free';this.form(this.h,1);this.cd=RD()<.5?.05:.5;if(RD()<.5&&s.e<8&&s.e>2.4)this.seq(RD()<.5?[3]:[8,5,6])}}
  // ---- you are on the ground. he comes round to where you can see him, puts everything away, and lets you know
  gloat(dt,s){const a=this.a,p=G.P,M1=G.run;this.q.length=0;this.fe=0;if(a.state==='atk'||a.state==='evade'||a.state==='hurt'){still(a);return}
    if(!this.win){this.win=1e-3;this.wx=null;M1&&(M1.hold=1);const el=document.getElementById('dead');el.classList.add('wu');document.body.classList.add('wu');G.zoomTo(.39,9)}
    if(this.wx===null){const c=G.camYaw;lay(p,c);const px=p.x+Math.cos(c)*.62,pz=p.z-Math.sin(c)*.62;for(const q of[0,.35,-.35,.7,-.7,1.1,-1.1,2]){const x=px-Math.sin(c+q)*1.45,z=pz-Math.cos(c+q)*1.45,y=G.ground(x,z,p.y,1,1);if(y!==null&&!G.blocked(x,z,y)){this.wx=x;this.wz=z;break}}if(this.wx===null){this.wx=a.x;this.wz=a.z}this.wt=0}
    const dx=this.wx-a.x,dz=this.wz-a.z,d=hyp(dx,dz);a.sprint=false;
    if(a.state!=='win'){this.wt+=dt;if(d>.3&&this.wt<2.6){let x=dx/d,z=dz/d;const bx=a.x-p.x,bz=a.z-p.z,bl=hyp(bx,bz)||1;if(bl<1.1){x+=bx/bl*.9;z+=bz/bl*.9}const l=hyp(x,z)||1;a.mx=x/l;a.mz=z/l;a.faceT=d>1?null:G.camYaw;if(a.state!=='free')a.state='free';return}
      a.state='win';a.t=0;still(a);a.vx=a.vz=a.mvd=0;this.win=1e-3;const r=a.rig;r.bun=r.gourd=0;r.noGrip=true;r.flip=1}
    if(this.win<.02){this.lx=a.x+Math.sin(G.camYaw)*1.5+Math.cos(G.camYaw)*.8;this.lz=a.z+Math.cos(G.camYaw)*1.5-Math.sin(G.camYaw)*.8}G.light(this.lx,a.y+2.5,this.lz,[1.15,.9,.58],6);a.own.uTone.value=1.25;a.own.uRim.value.set(1.1,.86,.42);
    this.win+=dt;a.yaw=dampAng(a.yaw,G.camYaw-.32,9,dt);if(this.win>.4&&!a.rig.fing){a.rig.fing=1;a.rig.show('none')}
    if(M1&&this.win>4.4)M1.hold=0}
  cry(){}
  landed(m){const a=this.a;if(a.vis&&m.k==='bk'){a.rig.world(14,0,0,.1,V);G.dust(V.x,V.y-.2,V.z,5,1.5,.5)}}
}
const ph0=k=>k>.9?40:k>0?12:10;
const smokeAt=(a,n=22)=>{for(let i=0;i<n;i++)G.spark(a.x+(RD()-.5)*.9,a.y+.1+RD()*1.8,a.z+(RD()-.5)*.9,(RD()-.5)*1.2,.4+RD(),(RD()-.5)*1.2,.8,.34+RD()*.2,[.30,.27,.22],1,{a:.7,dr:1})};
G.MINDS.bandit=Bandit;
// left hook: the ribbon follows the right hand, so the other one leaves a stroke of its own
{const h=(M1,dt)=>{const B0=M1&&M1.bs&&(M1.bs.bandit||M1.bs.bandit2);if(!B0)return;const a=B0.a,m=a.mv;if(a.state==='atk'&&m&&m.h==='sickle'&&m.k!=='bd1'&&a.vis&&a.t>a.wt-.04&&a.t<a.wt+m.ac){a.rig.world(20,0,.40,.20,V);if(a.lhx!=null&&a.lhN===a.atkN){const n=5;for(let i=0;i<n;i++){const u=i/n;G.spark(lerp(a.lhx,V.x,u),lerp(a.lhy,V.y,u),lerp(a.lhz,V.z,u),0,0,0,.17,.17,[1.9,.36,.14],0)}}a.lhx=V.x;a.lhy=V.y;a.lhz=V.z;a.lhN=a.atkN}else a.lhN=-1};G.hook('tick',h)}
// ---------- where he turns up. the burying ground off the washers' road, once 穆 is down; and there again later, because he does not count the first time
const[GX,GY,GZ]=G.FAR.luan,PIT=[GX,GZ],near=(p,c,r,y)=>hyp(p.x-c[0],p.z-c[1])<r&&Math.abs(p.y-y)<.9&&p.state!=='leap';
const BO=G.BOSSES;
BO.bandit={id:'bandit',ord:2.5,k:'bandit',x:GX+6.6,y:GY,z:GZ,yaw:-PI/2,c:PIT,in:[GX-6.8,GY,GZ,PI/2],back:[37.5,2.8,58.6],line:'他也是来挖坟的。他挖到了你',word:'',down:'他跑了，鞋都没穿',rem:[GX,GY,GZ],open:1,lazy:1,sr:7.2,qr:17,view:'duel',cut:[GX,GZ,11.5],
 due(M1,p){if(M1.rush||!M1.R.boss.mu||this.off>G.time||!near(p,PIT,6.2,GY))return false;const n=p.x<GX;this.x=GX+(n?6.6:-6.6);this.yaw=n?-PI/2:PI/2;return true}};
BO.bandit2={id:'bandit2',ord:4.5,k:'bandit',nd:'掘冢客·伍，又来了',x:GX+7.4,y:GY,z:GZ,yaw:-PI/2,c:PIT,in:[GX-6.8,GY,GZ,PI/2],back:[37.5,2.8,58.6],line:'上回不算，他说他没热身',word:'',down:'他这回真的跑了',rem:[GX,GY,GZ],open:1,lazy:1,sr:7.4,qr:18,view:'duel',cut:[GX,GZ,11.5],dK:1.1,
 due(M1,p){const b=M1.R.boss;if(M1.rush||!this.far/* not in the breath he was beaten in: whoever comes back has been away */||!b.bandit||!(b.heng||b.xiao||b.shades||b.robe||b.feng)||this.off>G.time||!near(p,PIT,6.4,GY))return false;const n=p.x<GX;this.x=GX+(n?7.4:-7.4);this.yaw=n?-PI/2:PI/2;return true}};
const mine=['bandit','bandit2'];
// the map keeps quiet about him (ui.js skips whoever has hide)
for(const k of mine){BO[k].hide=1;BO[k].at0=[BO[k].x,BO[k].yaw]/* where he waits when it is a night of fights (rush.js) */}
// the nights he is about: his lantern burns over the graves (roadset.js), and it is seen from the washers' road long before he is
BO.bandit.about=M1=>{const b=M1.R.boss;return!M1.rush&&!!b.mu&&(!b.bandit||!!BO.bandit2.far&&!b.bandit2&&!!(b.heng||b.xiao||b.shades||b.robe||b.feng))};
// whoever lives there has already heard him and gone in
const hush=(M1,c,r)=>{for(const f of M1.foes){const a=f.a;if(!a||a.dead||hyp(f.x-c[0],f.z-c[1])>r)continue;a.still=1;a.ai={tick(){a.mx=a.mz=0},reset(){},notice(){},hitBy(){},next(){}};if(G.P.lock===a)G.setLock(null);smokeAt(a,12);f.away=a;a.aw=0}};
const leave=M1=>{for(const f of M1.foes)if(f.away){const a=f.away;a.aw+=G.dt||.016;a.thin=clamp(a.aw/.8);if(a.aw>.85){a.remove();if(f.a===a)f.a=null;f.away=null}}};
const drop=(M1,k)=>{const Q=M1.bs[k];if(!Q||Q.a.dead)return;Q.a.remove();delete M1.bs[k];if(M1.B===Q){M1.B=null;M1.boss=null}wipe()};
for(const k of mine){const D=BO[k],d0=D.due;D.due=function(M1,p){if(!d0.call(this,M1,p))return false;hush(M1,this.c,15);return true}}
// wuHere: he has just been beaten and you are still about. kept in the save, or a reload on the road would put his lantern out
G.hook('run',M1=>{BO.bandit2.far=M1.R.wuHere?0:1;wipe();for(const k of mine)BO[k].off=0;const el=document.getElementById('dead');el&&el.classList.remove('wu');document.body.classList.remove('wu')});
G.hook('tick',(M1,dt)=>{kids(dt);leave(M1);if(M1.rush)return;const p=M1.p;if(hyp(p.x-GX,p.z-GZ)>40){BO.bandit2.far=1;M1.R.wuHere=0}
  // he does not wait about. walk away and he is gone too, until the next time
  for(const k of mine){const Q=M1.bs[k];if(Q&&!Q.a.dead&&Q.a.ai.go!==1&&M1.wuF===k&&!M1.fight&&!p.dead){smokeAt(Q.a);drop(M1,k);BO[k].off=G.time+8;M1.wuF=0;G.ui.toast('他拍拍土，不见了')}}
  if(M1.fight&&M1.B&&mine.includes(M1.B.id)){if(M1.wuF!==M1.B.id){M1.wuF=M1.B.id;M1.R.wuN=M1.R.wuN||0}}});
G.hook('respawn',M1=>{M1.hold=0;M1.wuF=0;const p=M1.p;p.fou=p.fouT=0;for(const k of mine)drop(M1,k);document.getElementById('dead').classList.remove('wu');document.body.classList.remove('wu');G.zoomTo(1,.01)});
G.hook('rest',M1=>{clean(M1.p,1);for(const k of mine)drop(M1,k)});
G.hook('down',(M1,id)=>{if(!mine.includes(id))return;M1.wuF=0;if(id==='bandit'){BO.bandit2.far=0;M1.R.wuHere=1}const p=M1.p;p.fou=Math.min(p.fou||0,0);wipe();if(!M1.rush){const q=M1.bs[id].a,it=id==='bandit'?'wunail':'wuhood';G.after(2.6,()=>{if(!M1.R.got[id]){M1.take({k:id,it,x:q.x,y:q.y,z:q.z})}})}});
// ---------- beaten is not dead. he lies there until he thinks nobody is looking, is up, and gone; the straw shoes stay where he lay
{let shoes=null;const T=THREE,mkShoes=()=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;const ST=0xb79a5e,DK=0x6f5a38;
    const oval=(cx,cz,yw,r,y)=>Array.from({length:17},(_,i)=>{const a=i/16*TAU,x=Math.cos(a)*.052*r,z=Math.sin(a)*.128*r,c=Math.cos(yw),s=Math.sin(yw);return[cx+x*c+z*s,y,cz-x*s+z*c]});
    for(const[cx,cz,yw,up]of[[-.16,.05,.5,0],[.20,-.12,-1.1,1]]){for(const r of[.16,.36,.56,.76,.95])k.tube(oval(cx,cz,yw,r,.014),.0125,5,r>.9?ST:r>.5?DK:ST,4);
      const c=Math.cos(yw),s=Math.sin(yw),at=(x,y,z)=>[cx+x*c+z*s,y,cz-x*s+z*c];/* the cap over the toes, pressed flat on the one he trod on */for(let i=0;i<7;i++){const x=lerp(-.046,.046,i/6),h=(up?.028:.058)*Math.sqrt(Math.max(0,1-(x/.056)**2))+.012;k.tube([at(x*1.02,.018,.05+.06*Math.sqrt(1-(x/.056)**2)),at(x*.86,h,.062),at(x*.6,h*.94,.018)],.0062,4,i&1?ST:DK,4)}
      k.tube([at(-.048,.018,-.02),at(-.02,.046,.01),at(.02,.044,.014),at(.05,.018,-.03)],.005,4,ST,4);k.tube([at(.05,.018,-.03),at(.085,.010,-.075),at(.075,.008,-.14),at(.11,.008,-.17)],.0045,4,ST,4)}
    const m=new T.Mesh(k.single.geo(),G.fadeMat());m.castShadow=m.receiveShadow=true;m.frustumCulled=false;G.scene.add(m);return m};
  const bare=a=>{const g=a.mesh.geometry;if(!g.straw||!g.index)return;const c=new T.BufferGeometry();for(const n in g.attributes)c.setAttribute(n,g.attributes[n]);Object.assign(c,{hum:g.hum,hbk:g.hbk});const I=g.index.array,o=[],sh=v=>g.straw.some(q=>v>=q[0]&&v<q[1]);for(let i=0;i<I.length;i+=3)if(!sh(I[i])&&!sh(I[i+1])&&!sh(I[i+2]))o.push(I[i],I[i+1],I[i+2]);c.setIndex(o);c.boundingSphere=g.boundingSphere;a.mesh.geometry=c};
  class Off{constructor(a){this.a=a;this.t=0;this.go=2}reset(){}notice(){}hitBy(){}
    way(){const a=this.a,p=G.P;let b=-9,w=a.yaw;for(let i=0;i<16;i++){const q=i/16*TAU,s=Math.sin(q),c=Math.cos(q);let d=0,y=a.y;for(;d<11;d+=.7){const h=G.ground(a.x+s*d,a.z+c*d,y,.7,.9);if(h==null||G.blocked(a.x+s*d,a.z+c*d,h))break;y=h}const v=d-3.2*Math.cos(angDiff(q,Math.atan2(p.x-a.x,p.z-a.z)));if(v>b){b=v;w=q}}return w}
    tick(dt){const a=this.a;if(a.gone)return;this.t+=dt;const t=this.t;a.mx=a.mz=0;
      if(t<1.15){a.t=Math.min(a.t,1.2);return}
      if(this.go===2){this.go=3;this.w=this.way();a.state='free';a.lay=0;a.trail.on=false;a.kx=a.kz=0;a.faceT=null;if(!shoes)shoes=mkShoes();shoes.visible=true;const y=G.ground(a.x,a.z,a.y,1,1)??a.y;shoes.position.set(a.x,y+.012,a.z);shoes.rotation.y=a.yaw;bare(a);G.dust&&G.dust(a.x,a.y,a.z);G.sfx&&G.sfx.step&&G.sfx.step(a,1)}
      if((this.wT=(this.wT||0)-dt)<0){this.wT=.5;if(t>1.7)this.w=this.way()}a.stam=a.stM;a.tired=false;a.sprint=t>1.5;a.mx=Math.sin(this.w);a.mz=Math.cos(this.w);
      if(t>3.5){smokeAt(a,26);a.gone=true;a.mesh.visible=false;a.vis=false;a.trail.m.visible=false}}}
  G.hook('down',(M1,id)=>{if(!mine.includes(id)||M1.rush)return;const q=M1.bs[id].a;q.ai=new Off(q);q.still=1});
  G.hook('run',()=>{if(shoes)shoes.visible=false});G.hook('rest',()=>{if(shoes)shoes.visible=false})}
// ---------- what he leaves: things that fell out of his sack while he ran
Object.assign(G.ITEMS,{
 wunail:{id:'wunail',slot:'ring',n:'撬棺钩',w:1,xd:.18,sl:.12,d:'他吃饭的家伙，钩头磨得发亮。处决和背刺重近两成，遗声多得一成二'},
 wuhood:{id:'wuhood',slot:'head',n:'青布头巾',w:1,dr:.02,po:4,dodge:.12,hush:.3,d:'一个大盗的头巾，洗过很多次，还是有味。躲闪少费一成二体力，敌人发现你的距离近三成'}});
}
