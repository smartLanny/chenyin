// 守陵将·骁. he goes before the coffin with four golden eyes and a bearskin over his head, and strikes the four corners of the grave
'use strict';
{
const T=THREE,{B,S,M,BR,W}=G.parts,{e,zs,horn,blade,legs,greave,arms,torso,coat,hY,strapX,pauldron,orb,strip,links,crackL,orb2}=G.sculpt,MO=G.MONSTERS,R=Math.random;
const BLK=0x3a3a46,BLK2=0x4b4a55,CIN=0x9a3a28,CIN2=0x5e261c,FUR=0x6a4a34,FUR2=0x4a3226,FUR3=0x8a6646,GILT=0xb08a45,DGILT=0x7d602f,LAC=0x4a211a,HEMP=0xcfc8b6,HEMP2=0xa9a08c,BONE=0xd9ccb0,PAPER=0xe6dfcc,VER=0x4f7a6a;
// ---------- 戈, with a point on top: it hooks one way, bites the other, and the foot of the shaft is for knocking
W.ge=s=>{s.p(B.w,K=>{K.lathe(0,-1.12,0,[[.004,-.07],[.022,-.02],[.034,0],[.034,.10],[.026,.14],[.0205,.17]],9,GILT,M.metal,{cap:false});horn(K,[[0,-.95,0],[0,-.2,.004],[0,.6,.002],[0,1.22,0]],()=>.0205,0x33201a,M.wood,8);
    for(const y0 of[-.58,-.08])for(let i=0;i<8;i++)K.lathe(0,y0+i*.03,0,[[.0215,0],[.0265,.01],[.0215,.022]],8,i%4===3?GILT:HEMP2,M.cloth,{cap:false});for(const y of[.45,.75])K.lathe(0,y,0,[[.021,0],[.03,.012],[.021,.03]],9,GILT,M.metal,{cap:false});
    // the socket: a beast that holds shaft, blade and point together
    K.loft([e(1.0,.026,.03),e(1.05,.04,.055,.004),e(1.14,.044,.07,.006),e(1.22,.04,.05,.004),e(1.28,.024,.03)],10,DGILT,M.metal,{cap:3});for(const q of[-1,1]){orb2(K,q*.04,1.15,.045,.014,GILT);horn(K,[[q*.03,1.2,.03],[q*.052,1.25,.0],[q*.04,1.3,-.04]],[.012,.003],GILT,M.metal,5)}
    // the cross blade, its beard running down the shaft, the tang behind
    blade(K,t=>[1.135+.02*t-.05*t*t,.05+t*.40],t=>t<.75?.088-.022*t:Math.max(.003,.0715*(1-t)*4),.015,0x596068,0xe6e8e2,14,{ey:.34});blade(K,t=>[1.10-t*.24,.055+.02*(1-t)],t=>.05*(1-t*.8),.012,0x596068,0xdfe2dc,8);K.loft([zs(-.05,.012,.035,1.14),zs(-.12,.014,.045,1.142),zs(-.21,.012,.042,1.142),zs(-.23,.006,.02,1.142)],8,DGILT,M.metal,{cap:3});for(const q of[-1,1])horn(K,[[q*.014,1.155,-.09],[q*.017,1.135,-.13],[q*.014,1.15,-.18]],()=>.007,VER,M.metal,4);
    // the point
    blade(K,t=>[1.27+t*.47,0],t=>t<.16?.03+.25*t:t<.3?.07:Math.max(.003,.07*(1-(t-.3)/.7)),.016,0x596068,0xf0f1ea,14,{ey:.4});blade(K,t=>[1.30+t*.34,0],t=>.016*(1-t),.0185,0x3a3e44,0x4c5057,7);
    // a tassel of hemp gone brown, two bells
    for(let i=0;i<13;i++){const a=i/13*TAU,l=.22+.06*(i%3);horn(K,[[Math.cos(a)*.026,1.02,Math.sin(a)*.026],[Math.cos(a)*.075,1.02-l*.5,Math.sin(a)*.075],[Math.cos(a)*.055,1.02-l,Math.sin(a)*.055]],[.015,.004],i%3?CIN:0x5c4a36,M.cloth,4,{flat:.5})}for(const q of[-1,1]){horn(K,[[q*.03,.94,0],[q*.07,.88,.01]],()=>.004,HEMP2,M.cloth,4);K.lathe(q*.075,.80,.01,[[.03,0],[.032,.01],[.026,.04],[.012,.07],[.003,.08]],9,GILT,M.metal,{cap:false})}})
  return{tip:1.70,mid:.95,g2:-.52}};
// a pelt is laid like roof tiles: broad locks in rows, each row over the root of the next. few and large, so that the ink has something to hold on to
const lock=(K,p,d,o,L,w,c)=>{const n=[d[0],d[1],d[2]],at=(t,l)=>[p[0]+n[0]*L*t+o[0]*l,p[1]+n[1]*L*t+o[1]*l,p[2]+n[2]*L*t+o[2]*l];horn(K,[at(-.12,-.012),at(.28,.034*L/.16),at(.68,.026*L/.16),at(1,-.004)],t=>w*(t<.4?.72+.7*t:Math.max(.02,1-(t-.4)*1.62)),c,M.cloth,6,{flat:.36,up:o,cap:3,j:.10})};
const rows=(K,R,f,c=[FUR,FUR2,FUR3])=>R.forEach(([n,v,L,w],r)=>{for(let i=0;i<n;i++){const u=(i+(r%2?.5:0)+.18*(hash2(i,r+3)-.5))/n;const[p,d,o]=f(u,v);const g=.86+.3*hash2(i*5+1,r+7);lock(K,p,d,o,L*g,w,c[(i*7+r*3)%5===0?2:(i+r)%2])}});
const nv=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
MO.ling={n:'守陵将·骁',boss:1,turn:5,dim:{hip:1.04,wst:.2,sh:.58,shw:.245,ul:.335,fl:.325,tl:.5,sl:.48,hw:.105,nk:.53},wp:'ge',hp:2100,po:320,sp:2.7,notes:420,scale:1.42,noGrip:1,r:.66,peel:.5,
 cape:[{w:.58,h:1.30,cols:9,rows:12,flare:1.5,top:[0,.33,-.235],c:FUR,c2:FUR2,rag:.42,arc:.3},{w:.09,h:.74,cols:3,rows:8,flare:1.1,b:2,top:[-.13,.02,-.10],c:PAPER,c2:HEMP2,rag:.3,arc:0,hang:.3},{w:.09,h:.62,cols:3,rows:8,flare:1.1,b:2,top:[.13,.02,-.10],c:PAPER,c2:HEMP2,rag:.3,arc:0,hang:.3}],
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s);legs(s,0x2a2026,0x1b1619,1.12,{cuff:FUR2,strap:DGILT});for(const q of[1,-1])greave(s,q,BLK2,GILT,1.12);torso(s,BLK,1.2,{belt:LAC});arms(s,BLK,0x5b4a3e,1.12,{cuff:BLK2,cm:M.metal,trim:GILT,fore:BLK});
  // black above, cinnabar below
  coat(s,CIN,.16,{fw:.45,fd:.42,gap:.62,gapb:.42,r:1.22,jag:.1,fold:.15,fk:11,lining:CIN2,trim:GILT,tm:M.cloth,bz:-.07,lw:.6,g0:.45,seg:26});
  s.p(B.hip,K=>{for(let r=0;r<3;r++)for(let i=0;i<11;i++){const a=PI*(-.16+i*.132),w=PI*.06,yy=Y-.16-r*.10;K.loft([e(yy-.085,.232+r*.03,.21+r*.028),e(yy+.04,.21+r*.03,.186+r*.028)],2,(i+r)%2?BLK:BLK2,M.metal,{a0:a-w,a1:a+w,g0:.8});K.box(Math.cos(a)*(.232+r*.03),yy-.05,Math.sin(a)*(.21+r*.028),.016,.022,.016,GILT,M.metal,{j:0})}
    // a sorcerer's belt: nine bells, no two cast alike
    K.lathe(0,Y-.115,0,[[.205,0],[.222,.02],[.222,.07],[.205,.09]],20,LAC,M.skin,{cap:false});for(let i=0;i<9;i++){const a=PI*(-.14+i*.16),x=Math.cos(a)*.232,z=Math.sin(a)*.208,h=.085+.02*(i%3);horn(K,[[x,Y-.08,z],[x*1.05,Y-.13,z*1.05]],()=>.004,HEMP2,M.cloth,4);K.lathe(x*1.06,Y-.13-h,z*1.06,[[.036,0],[.038,.012],[.03,h*.5],[.018,h*.85],[.004,h]],9,i%3===1?VER:GILT,M.metal,{cap:false})}
    // and one square of painted hemp in front, with a corner struck off it
    K.loft([e(Y-.62,.10,.02,.235),e(Y-.4,.105,.022,.215),e(Y-.14,.095,.02,.195)],6,HEMP2,M.cloth,{a0:.0,a1:PI,jag:.08});for(const[a,b]of[[-.045,-.045],[.045,-.045],[-.045,.045],[.045,.045]])K.box(a,Y-.36+b*1.2,.245-Math.abs(a)*.1,.045,.05,.006,0x2b1a16,M.cloth,{j:0})});
  s.p(B.ch,K=>{for(let r=0;r<5;r++){const yy=Y-.01+r*.066,w=[.158,.170,.188,.206,.206][r],z=[.13,.138,.15,.156,.148][r];K.loft([e(yy-.014,w+.008,z+.01,.006),e(yy+.06,w+.012,z+.014,.006)],18,r%2?BLK:BLK2,M.metal,{g0:.72,g1:1.18});for(let i=0;i<8;i++){const a=PI*(.08+i*.12);K.box(Math.cos(a)*(w+.013),yy+.012,.006+Math.sin(a)*(z+.015),.013,.024,.013,GILT,M.metal,{j:0})}}
    // two round plates on the chest, polished once so that whatever hides there would see itself
    for(const q of[-1,1]){K.at(q*.085,Y+.235,.158,q*.30,()=>{const D=(r,z,c,m)=>{const L=[];for(let i=0;i<=16;i++){const a=i/16*TAU;L.push([Math.cos(a)*r,Math.sin(a)*r,z])}horn(K,L,()=>.0095,c,m,5,{cap:0})};for(let i=0;i<5;i++)K.loft([[0,0,.002+i*.003,.068-i*.013,0,0,0,.068-i*.013,0],[0,0,.005+i*.003,.055-i*.013,0,0,0,.055-i*.013,0]],14,i%2?0x8d8a80:0x6b6b66,M.metal);D(.07,.008,GILT,M.metal);D(.034,.016,DGILT,M.metal)})}
    // the paws are knotted under his chin
    for(const q of[-1,1]){const L=[[q*.20,Y+.40,.06],[q*.13,Y+.37,.16],[q*.045,Y+.29,.20],[-q*.005,Y+.22-.03*q,.215]];horn(K,L,t=>.05-.012*t,FUR,M.cloth,7,{flat:.55});const p=L[3];K.loft([[p[0],p[1]+.02,p[2],.034,0,0,0,0,.022],[p[0]-q*.008,p[1]-.05,p[2]+.004,.046,0,0,0,0,.026],[p[0]-q*.01,p[1]-.10,p[2]+.004,.036,0,0,0,0,.022]],8,FUR2,M.cloth,{cap:3});for(let i=0;i<4;i++)horn(K,[[p[0]-q*.01+(i-1.5)*.02,p[1]-.095,p[2]+.012],[p[0]-q*.01+(i-1.5)*.023,p[1]-.125,p[2]+.026],[p[0]-q*.01+(i-1.5)*.022,p[1]-.155,p[2]+.014]],[.008,.001],BONE,M.bone,5)}
    K.loft([e(Y+.36,.13,.115,-.002),e(Y+.44,.108,.10,.0),e(Y+.5,.088,.088,.004)],14,FUR2,M.cloth,{g0:.8});
    // the pelt over the shoulders
    rows(K,[[13,1,.20,.052],[13,.66,.20,.054],[12,.34,.18,.050],[10,.04,.15,.044]],(u,v)=>{const a=PI+lerp(-.42,PI+.42,u),w=lerp(.13,.315,Math.pow(v,.8)),z=lerp(.115,.215,v),y0=lerp(.475,.27,v*v),c=Math.cos(a),n=Math.sin(a);return[[c*w,Y+y0,n*z-.012],nv([c*(.75-.45*v),-1,n*(.55-.3*v)]),nv([c,.55,n])]})});
  pauldron(s,1,4,.158,BLK2,GILT,{w:.35});pauldron(s,-1,4,.158,BLK,GILT,{w:.35});for(const q of[1,-1])s.p(q>0?B.uL:B.uR,K=>rows(K,[[7,1,.15,.046],[6,.35,.15,.046]],(u,v)=>{const a=q>0?lerp(-1.5,1.5,u):PI+lerp(-1.5,1.5,u),c=Math.cos(a),n=Math.sin(a),w=.055+.095*v,yy=Y+d.sh-.045-.055*v;return[[q*(d.shw+.02)+c*w,yy,n*w*.95],nv([c*.7,-.9,n*.6]),nv([c,.8,n])]}),B.ch,()=>.3);
  // ---------- the face
  s.p(B.hd,K=>{K.loft([e(y-.12,.062,.064,-.008),e(y+.04,.06,.062,-.006)],11,0x1a1416,M.skin);K.loft([e(y-.03,.08,.085,-.02),e(y+.06,.10,.11,-.018),e(y+.16,.106,.12,-.016),e(y+.25,.09,.10,-.018),e(y+.29,.05,.06,-.02)],14,0x15110f,M.cloth,{cap:3});
   // carved from one block of camphor wood, wider than the head behind it, lacquer worn through at every edge
   K.loft([e(y-.115,.022,.022,.07),e(y-.09,.056,.05,.055),e(y-.045,.092,.078,.04),e(y+.02,.118,.092,.028),e(y+.085,.128,.098,.02),e(y+.15,.128,.10,.014),e(y+.21,.118,.094,.008),e(y+.25,.10,.082,.004)],22,LAC,M.wood,{a0:-.12,a1:PI+.12,g0:.7,g1:1.12,j:.02});
   // brows like flames, cheeks like fists, a nose with the bridge broken twice
   for(const q of[-1,1]){horn(K,[[q*.016,y+.142,.128],[q*.055,y+.150,.126],[q*.095,y+.172,.103],[q*.128,y+.215,.066]],t=>.017*(1-t*.55),GILT,M.metal,6,{flat:.7});horn(K,[[q*.016,y+.222,.106],[q*.05,y+.232,.101],[q*.088,y+.25,.078],[q*.11,y+.285,.05]],t=>.015*(1-t*.55),GILT,M.metal,6,{flat:.7});
     K.loft([e(y-.02,.028,.026,.088,q*.068),e(y+.018,.042,.036,.092,q*.072),e(y+.05,.032,.028,.092,q*.074),e(y+.066,.01,.01,.094,q*.074)],10,CIN,M.wood,{cap:3});
     // four eyes: a ring of gold round each, the wood hollow behind
     for(const[ex,ey,ez,er]of[[.058,.095,.112,.030],[.056,.190,.104,.027]]){const Lr=[];for(let i=0;i<=14;i++){const a=i/14*TAU;Lr.push([q*ex+Math.cos(a)*er,y+ey+Math.sin(a)*er*.92,ez-Math.abs(Math.cos(a))*.004])}horn(K,Lr,()=>.0088,GILT,M.metal,6,{cap:0,j:0});K.lathe(q*ex,y+ey,ez-.02,[[.001,0]],3,0);K.loft([[q*ex,y+ey,ez-.022,er,0,0,0,er*.92,0],[q*ex,y+ey,ez-.018,er*.1,0,0,0,er*.1,0]],10,0x0a0808,0,{cap:0})}
     horn(K,[[q*.026,y+.0,.122],[q*.034,y+.012,.128],[q*.022,y+.026,.13]],()=>.012,CIN,M.wood,6);
     // ears that stand out like wings, tusks up and down
     K.loft([[q*.125,y+.10,.02,.012,0,0,0,.05,0],[q*.158,y+.115,.0,.010,0,0,0,.062,0],[q*.19,y+.15,-.02,.006,0,0,0,.03,0]],8,LAC,M.wood,{cap:3});horn(K,[[q*.135,y+.06,.022],[q*.165,y+.08,.002],[q*.195,y+.16,-.022],[q*.18,y+.19,-.02]],[.009,.004],GILT,M.metal,5);
     horn(K,[[q*.046,y-.05,.108],[q*.056,y-.015,.128],[q*.05,y+.026,.132]],[.0105,.001],BONE,M.bone,6);horn(K,[[q*.028,y-.018,.118],[q*.03,y-.05,.126],[q*.026,y-.075,.12]],[.009,.001],BONE,M.bone,6)}
   K.loft([e(y+.0,.03,.022,.118),e(y+.02,.034,.03,.12),e(y+.055,.022,.03,.112),e(y+.085,.015,.024,.104),e(y+.105,.024,.024,.10),e(y+.135,.014,.018,.10)],10,LAC,M.wood,{cap:3,g1:1.2});
   // the open mouth: dark, a row of teeth above and below, a lip of gold
   {const f=(a,r,yy)=>[Math.cos(a)*.062*r,y-.043+Math.sin(a)*.028*r+(yy||0),.099+.022*Math.sqrt(Math.max(0,1-(Math.cos(a)*r)**2))];const L=[];for(let i=0;i<=16;i++)L.push(f(i/16*TAU,1));horn(K,L,()=>.0085,GILT,M.metal,5,{cap:0});const q=K.quad;for(let i=0;i<8;i++){const a=-1+i/8*2,b=-1+(i+1)/8*2,h=u=>.024*Math.sqrt(Math.max(0,1-u*u));K.quad([a*.058,y-.043-h(a),.114],[b*.058,y-.043-h(b),.114],[b*.058,y-.043+h(b),.114],[a*.058,y-.043+h(a),.114],hex(0x080606),0)}for(let i=0;i<7;i++){const x=(i-3)*.0145;K.box(x,y-.036+.002,.117-Math.abs(x)*.12,.011,.014,.006,BONE,M.bone,{j:.1});K.box(x,y-.067,.116-Math.abs(x)*.12,.011,.012,.006,BONE,M.bone,{j:.1})}}
   for(let i=0;i<9;i++){const a=PI*(.22+i*.07);horn(K,[[Math.cos(a)*.07,y-.09,.045+Math.sin(a)*.055],[Math.cos(a)*.085,y-.16,.06+Math.sin(a)*.07],[Math.cos(a)*.06,y-.235-.02*(i%3),.05+Math.sin(a)*.06]],[.014,.002],i%3?FUR2:0x4a2a20,M.cloth,4,{flat:.5})}
   for(const L of[[[.03,y+.24,.093],[.022,y+.20,.108],[.034,y+.16,.118]],[[-.1,y+.02,.10],[-.085,y-.02,.108],[-.095,y-.05,.095]]])crackL(K,L,.004);
   // the bear: what is left of its head sits on his, the upper jaw closed over his brow
   K.loft([zs(-.20,.06,.07,y+.235),zs(-.16,.115,.12,y+.25),zs(-.07,.140,.128,y+.27),zs(.02,.138,.105,y+.30),zs(.09,.108,.076,y+.315),zs(.15,.07,.054,y+.312),zs(.205,.056,.044,y+.302),zs(.235,.038,.03,y+.298)],15,FUR,M.cloth,{a0:-.35,a1:PI+.35,cap:2});K.loft([zs(.215,.024,.018,y+.322),zs(.245,.024,.02,y+.318),zs(.255,.012,.012,y+.316)],8,0x120d0c,M.skin,{cap:3});
   for(const q of[-1,1]){K.loft([[q*.098,y+.365,-.035,.03,0,0,0,0,.018],[q*.112,y+.405,-.035,.036,0,0,0,0,.017],[q*.118,y+.435,-.038,.022,0,0,0,0,.012],[q*.118,y+.448,-.04,.004,0,0,0,0,.004]],9,FUR2,M.cloth,{cap:3});orb2(K,q*.072,y+.352,.085,.012,0x0c0908,0);horn(K,[[q*.095,y+.335,.07],[q*.075,y+.37,.09],[q*.045,y+.36,.115]],()=>.010,FUR2,M.cloth,5);
     for(let i=0;i<5;i++)horn(K,[[q*(.058-.002*i*i*.3),y+.268,.205-i*.028],[q*(.06-.002*i*i*.3),y+.268-(i===1?.055:.026),.212-i*.028]],[i===1?.0105:.007,.001],BONE,M.bone,5)}
   // down the back of the head to the neck, so that from behind there is only bear
   K.loft([e(y-.16,.085,.075,-.055),e(y-.04,.118,.105,-.05),e(y+.10,.138,.128,-.045),e(y+.22,.140,.135,-.045)],14,FUR2,M.cloth,{a0:PI-.12,a1:TAU+.12,cap:0});
   rows(K,[[9,1,.17,.050],[9,.74,.17,.050],[9,.48,.17,.050],[9,.22,.16,.046]],(u,v)=>{const a=PI+lerp(-.10,PI+.10,u),c=Math.cos(a),n=Math.sin(a),w=lerp(.142,.105,v*v),z=lerp(.135,.095,v*v);return[[c*w,y+lerp(.27,-.08,v),n*z-.045],nv([c*.35,-1,n*.45]),nv([c,.1,n])]});
   // a ruff where the jaw was, framing the mask
   for(const q of[-1,1])for(let i=0;i<6;i++){const t=i/5,p=[q*lerp(.128,.142,Math.sin(t*PI)),y+lerp(.29,-.04,t),lerp(.035,-.012,t)];lock(K,p,nv([q*.75,-.75,-.12-.1*t]),nv([q*.6,.4,.6]),.125-.02*t,.036,i%2?FUR3:FUR2)}
   for(let i=0;i<7;i++){const t=i/6;for(const q of[-1,1])lock(K,[q*.048,y+.385-.01*t*t,.05-t*.19],nv([q*.55,.12-.25*t,-.9]),nv([q*.45,1,0]),.10,.034,(i+(q>0))%2?FUR:FUR3)}});
  // the light in the eyes: the lower pair, and the pair above it
  for(const[b,ex,ey,ez,er]of[[B.x1,.058,.095,.112,.030],[B.x2,.056,.190,.104,.027]])s.p(b,K=>{for(const q of[-1,1]){K.loft([[q*ex,y+ey,ez-.014,er*.93,0,0,0,er*.86,0],[q*ex,y+ey,ez-.002,er*.6,0,0,0,er*.56,0],[q*ex,y+ey,ez+.003,er*.1,0,0,0,er*.1,0]],12,0xffc050,M.glow);K.loft([[q*ex,y+ey,ez+.002,er*.30,0,0,0,er*.30,0],[q*ex,y+ey,ez+.005,er*.05,0,0,0,er*.05,0]],8,0x1a0c06,0)}})},
 extra(r){const hd=r.q[2],E=r.eyes||[1,1];for(const[b,i]of[[16,0],[17,1]]){r.q[b].copy(hd);r.pos[b].set(0,.2-(r.d.nk-.06),0).applyQuaternion(hd).add(r.pos[2]);const k=E[i];r.sc[b][0]=r.sc[b][1]=r.sc[b][2]=k<.02?0:1;if(k<.99&&k>.02)r.sc[b][1]=1}}};
const P=o=>Object.assign({},G.POSE0,o);
G.IDLE.ge=P({w:[-.34,-.30,.22],d:[-.14,.97,.16],c:[.06,-.24,0],hd:[0,.22,0],h:[0,-.04,0],fw:.7});G.RUN.ge=P({w:[-.32,-.38,.02],d:[-.30,.46,-.84],c:[.10,-.1,0],lh:0});
}
