// Those who agreed to carry one hardship for the whole city, and the new dead on the road
'use strict';
{
const{B,M,BR,W}=G.parts,{e,zs,horn,blade,legs,greave,arms,torso,coat,hY,head,strapX,pauldron,orb}=G.sculpt,MO=G.MONSTERS;
const HEMP=0xcfc8b6,HEMP2=0xa9a08c,INK=0x15131a,IRON=0x4b515b,IRON2=0x33373f,PAPER=0xe6dfcc,CORD=0x8a7a5c,GILT_=0xa88a48,JADE_=0x47605a;
// long strips of paper or cloth that hang from a point
const strip=(K,x,y,z,len,w,c,o={})=>{const a=o.a||0,ca=Math.cos(a),sa=Math.sin(a),n=o.n||5,L=[];for(let i=0;i<=n;i++){const t=i/n,b=(o.bend||0)*t*t;L.push([x+sa*b+(o.dx||0)*t,y-len*t,z+ca*b+(o.dz||0)*t,ca*w*.5,0,-sa*w*.5,sa*.003,0,ca*.003])}K.loft(L,4,c,o.mat??M.cloth,{cap:3,g0:1,g1:o.g1??.8,j:.05,flat:1});if(o.ink)for(let i=1;i<n*2;i++){const t=(i+.2)/(n*2+.6),b=(o.bend||0)*t*t;K.at(x+sa*b+(o.dx||0)*t,y-len*t,z+ca*b+(o.dz||0)*t,a,()=>{K.box(0,-.012,.004,w*(.32+.3*hash2(i,len*90|0)),.016,.005,INK,0,{j:0});if(i%2)K.box(0,-.03,.004,w*.1,.05,.005,INK,0,{j:0})})}};
// a rope of iron links laid along a line
const links=(K,pts,r,c)=>{const n=pts.length;for(let i=0;i<n-1;i++){const a=pts[i],b=pts[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d)||1,u=d.map(v=>v/l),s=i%2?[-u[2],0,u[0]]:[0,1,0],q=hyp(...s)||1,t=s.map(v=>v/q),L=[];for(let j=0;j<=8;j++){const A=j/8*TAU,p=Math.cos(A)*l*.72,w=Math.sin(A)*r*2.3;L.push([m[0]+u[0]*p+t[0]*w,m[1]+u[1]*p+t[1]*w,m[2]+u[2]*p+t[2]*w])}horn(K,L,()=>r,c,M.metal,4,{cap:0,j:.08})}};
// ---------- weapons
W.rite=(s,glow=0xdfe8ff)=>{ // the sword of the rites: straight, longer than a man is wide, a ring at the end with paper tied to it
  s.p(B.w,K=>{K.lathe(0,-.3,0,[[.014,0],[.021,.012],[.018,.04],[.019,.38]],8,0x1a181d,M.skin,{cap:false});for(let i=0;i<9;i++)K.lathe(0,-.26+i*.036,0,[[.0195,0],[.0225,.01],[.0195,.02]],8,HEMP2,M.cloth,{cap:false});
    const R=[];for(let i=0;i<=14;i++){const a=i/14*TAU;R.push([0,-.365+Math.sin(a)*.052,Math.cos(a)*.052])}horn(K,R,()=>.0095,BR,M.metal,5,{cap:0});
    horn(K,[[-.005,.1,-.13],[0,.085,-.05],[0,.085,.05],[.005,.1,.13]],t=>.013+.012*Math.sin(t*PI),IRON2,M.metal,6);K.lathe(0,.07,0,[[.026,0],[.034,.02],[.024,.05]],8,BR,M.metal,{cap:false});
    blade(K,t=>[.12+t*1.42,0],t=>t<.93?.066-.014*t:(1-t)/.07*.053+.002,.012,0x6d7480,0xe9eef2,14,{ey:.36});blade(K,t=>[.12+t*1.42,-.0],t=>t<.93?.03-.008*t:.002,.0135,0x3a3f49,0x565d69,10);blade(K,t=>[.16+t*1.05,0],()=>.0065,.0152,glow,glow,8);
    for(const[z,l,b]of[[-.03,.15,.03],[.02,.19,-.02],[.045,.12,.05]])strip(K,0,-.41,z,l,.03,PAPER,{a:PI/2,bend:b,n:6})});return{tip:1.54,mid:.55,g2:-.16}};
W.san=s=>{ // three points and two edges, on a pole a head taller than the man
  s.p(B.w,K=>{K.lathe(0,-.92,0,[[.004,-.05],[.026,0],[.03,.05],[.02,.08],[.0195,1.72]],9,0x5a3a2c,M.wood,{cap:false});for(const y of[-.62,-.1,.42])for(let i=0;i<6;i++)K.lathe(0,y+i*.03,0,[[.0215,0],[.026,.01],[.0215,.022]],8,i%2?JADE_:GILT_,M.cloth,{cap:false});
    // a gilded beast's mouth holds the blade
    K.loft([zz(.76,.026),zz(.8,.045),zz(.86,.05),zz(.91,.036)],10,GILT_,M.metal);for(const q of[-1,1]){horn(K,[[0,.84,q*.04],[0,.88,q*.1],[0,.97,q*.105]],[.016,.003],GILT_,M.metal,6);horn(K,[[q*.03,.82,.02],[q*.045,.88,.03],[q*.03,.92,.03]],[.012,.004],GILT_,M.metal,5)}
    blade(K,t=>[.88+t*.8,0],t=>t<.12?.07+.5*t:t<.72?.13-.03*Math.sin((t-.12)/.6*PI):t<.76?.13:Math.max(.003,.085*(1-(t-.76)/.24)),.017,0x7b7f82,0xeef1ee,20,{ey:.4});blade(K,t=>[.94+t*.62,0],t=>.035*(1-t*.7),.0195,0x4a4c50,0x64666a,8);
    for(const q of[-1,1]){horn(K,[[0,1.36,q*.09],[0,1.44,q*.2],[0,1.56,q*.235],[0,1.7,q*.205]],t=>.032*(1-t*.94),0xdfe3e0,M.metal,6,{flat:.35});horn(K,[[0,1.34,q*.07],[0,1.42,q*.17]],[.03,.03],0x7b7f82,M.metal,6,{flat:.45})}
    K.lathe(0,.72,0,[[.03,0],[.042,.02],[.03,.045]],9,GILT_,M.metal,{cap:false});for(let i=0;i<11;i++){const a=i/11*TAU,l=.2+.05*(i%3);horn(K,[[Math.cos(a)*.03,.74,Math.sin(a)*.03],[Math.cos(a)*.07,.74-l*.5,Math.sin(a)*.07],[Math.cos(a)*.06,.74-l,Math.sin(a)*.06]],[.014,.004],i%2?HEMP:HEMP2,M.cloth,4,{flat:.5})}});return{tip:1.7,mid:.95,g2:-.5}};
W.para=s=>{ // the shaft of an umbrella, sharpened
  s.p(B.w,K=>{K.lathe(0,-.42,0,[[.004,-.03],[.016,0],[.017,.1],[.0135,.2],[.0135,1.42]],8,0x3b2a22,M.wood,{cap:false});for(let i=0;i<5;i++)K.lathe(0,-.12+i*.034,0,[[.0165,0],[.02,.01],[.0165,.024]],8,HEMP2,M.cloth,{cap:false});K.lathe(0,.99,0,[[.018,0],[.026,.02],[.013,.06],[.009,.2],[.001,.34]],8,0xb8bec6,M.metal,{cap:false})});return{tip:1.3,mid:.5,g2:-.3}};
W.pole=s=>{ // a carrying pole with an iron shoe
  s.p(B.w,K=>{horn(K,[[0,-.7,0],[0,-.1,.012],[0,.6,.004],[0,1.12,-.02]],t=>.034+.012*t,0x4a3226,M.wood,8);K.loft([zz(1.02,.052),zz(1.05,.066),zz(1.2,.07),zz(1.26,.05),zz(1.3,.02)],9,IRON,M.metal,{cap:3});for(const y of[.62,.7,.78])K.lathe(0,y,.003,[[.046,0],[.053,.012],[.046,.028]],8,CORD,M.cloth,{cap:false});links(K,Array.from({length:7},(_,i)=>[.06*Math.sin(i),.66-i*.062,.05+.012*i]),.0075,IRON2)});return{tip:1.28,mid:.6,g2:-.45}};
const zz=(y,r)=>e(y,r,r);
// ---------- 执礼·衡. a master of ceremonies who has kept the wake for nine days too many
MO.heng={n:'执礼·衡',boss:1,duel:1,turn:9,dim:{hip:1.08,wst:.2,sh:.55,shw:.215,ul:.325,fl:.315,tl:.525,sl:.495,hw:.092,nk:.56},wp:'rite',hp:2050,po:310,sp:2.5,notes:340,scale:1.42,noGrip:1,r:.62,
 cape:[{w:.44,h:1.5,cols:8,rows:12,flare:1.5,top:[.06,.4,-.13],c:HEMP,c2:0x8f8774,rag:.45,arc:.35},{w:.07,h:.95,cols:3,rows:10,flare:1.05,b:2,top:[-.045,.34,-.13],c:PAPER,c2:HEMP2,rag:.2,arc:0,hang:.2},{w:.07,h:.8,cols:3,rows:10,flare:1.05,b:2,top:[.045,.34,-.13],c:PAPER,c2:HEMP2,rag:.2,arc:0,hang:.2}],
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),LQ=0x1d1b22,LQ2=0x2b2932;legs(s,0x201e25,0x17151a,.95,{cuff:HEMP2,strap:HEMP});for(const q of[1,-1])greave(s,q,LQ2,HEMP2,1);torso(s,LQ,1.0,{belt:HEMP});arms(s,LQ,0x9c9487,.92,{cuff:LQ2,cm:M.metal,trim:HEMP2,fore:0x201e25});
  coat(s,0x211f27,.1,{fw:.4,fd:.38,gap:.5,gapb:.05,r:1.02,jag:.09,fold:.1,fk:11,lining:HEMP,trim:HEMP,tm:M.cloth,bz:-.07,lw:.42,g0:.55,seg:24});
  s.p(B.hip,K=>{// lamellar skirts, rows of black slats laced in white
    for(let r=0;r<3;r++)for(let i=0;i<13;i++){const a=PI*(-.12+i*.103),w=PI*.047,yy=Y-.17-r*.105;K.loft([e(yy-.08,.205+r*.034,.185+r*.03),e(yy+.04,.182+r*.034,.16+r*.03)],2,(i+r)%2?LQ:LQ2,M.metal,{a0:a-w,a1:a+w,g0:.85});K.box(Math.cos(a)*(.207+r*.034),yy-.045,Math.sin(a)*(.187+r*.03),.014,.03,.014,HEMP,M.cloth,{j:0})}
    strip(K,.055,Y-.07,.135,.86,.12,HEMP,{bend:.2,n:7});strip(K,-.05,Y-.07,.138,.7,.1,HEMP2,{bend:.17,n:7})},B.tL,(x,yy)=>x>0?smooth(Y-.1,.4,yy)*.4:0);
  s.p(B.ch,K=>{for(let r=0;r<5;r++){const yy=Y+.0+r*.062,w=[.142,.152,.168,.184,.186][r],z=[.112,.12,.13,.138,.132][r];K.loft([e(yy-.012,w+.006,z+.008,.006),e(yy+.056,w+.012,z+.012,.006)],18,r%2?LQ:LQ2,M.metal,{g0:.8,g1:1.15});for(let i=0;i<9;i++){const a=PI*(.08+i*.105);K.box(Math.cos(a)*(w+.011),yy+.014,.006+Math.sin(a)*(z+.012),.011,.03,.011,HEMP2,M.cloth,{j:0})}}
    // the sash of mourning from the shoulder to the hip
    const L=[];for(let i=0;i<=12;i++){const t=i/12;L.push([lerp(.13,-.17,t),lerp(Y+.36,Y-.08,t),.108+.056*Math.sin(t*PI)])}horn(K,L,()=>.03,HEMP,M.cloth,5,{flat:.35,cap:0});horn(K,L.map(p=>[p[0]*-.0+p[0],p[1],-p[2]+.02]),()=>.03,HEMP,M.cloth,5,{flat:.35,cap:0});
    K.loft([e(Y+.36,.11,.1,-.002),e(Y+.42,.088,.086,.002),e(Y+.49,.074,.074,.004),e(Y+.5,.08,.08,.004)],14,HEMP,M.cloth,{g0:.8})});
  pauldron(s,1,5,.142,LQ2,HEMP2,{w:.35});pauldron(s,-1,5,.142,LQ,HEMP2,{w:.35});
  // the empty scabbard at his hip
  s.p(B.hip,K=>{const f=t=>[lerp(.15,.27,t),lerp(Y-.02,Y-.62,t),lerp(.24,-.86,t)];horn(K,[0,.25,.5,.75,1].map(f),t=>.036-.01*t,0x17151a,M.wood,8,{flat:.55});for(const t of[.02,.2,.98]){const p=f(t),q=f(Math.min(1.02,t+.035));horn(K,[p,q],()=>.041-.008*t,BR,M.metal,8,{flat:.6})}strip(K,...f(.2),.34,.035,PAPER,{a:1.2,bend:.05})});
  s.p(B.hd,K=>{K.loft([e(y-.12,.056,.058,-.008),e(y+.03,.05,.054,-.004)],10,INK,M.cloth);
   // the hood under the crown, then a face that is only a plate: no eyes painted, one seam down the middle
   K.loft([e(y-.03,.075,.08,-.018),e(y+.05,.092,.1,-.016),e(y+.14,.1,.112,-.014),e(y+.22,.094,.106,-.016),e(y+.27,.06,.07,-.018)],16,INK,M.cloth,{cap:3});
   K.loft([e(y-.035,.012,.018,.082),e(y-.008,.042,.036,.066),e(y+.05,.07,.06,.05),e(y+.12,.081,.076,.036),e(y+.19,.079,.074,.03),e(y+.225,.066,.06,.03)],16,0xd9d2c4,M.bone,{a0:0,a1:PI,cap:0,g0:.75,g1:1.1,j:.02});K.box(0,y+.0,.115,.005,.2,.012,0x0d0b0f,0,{j:0});for(const q of[-1,1]){K.box(q*.034,y+.107,.103,.034,.0075,.012,0x0a090c,0,{j:0});K.box(q*.034,y+.1085,.1075,.018,.0035,.006,0xeaf2ff,M.glow,{j:0});horn(K,[[q*.05,y+.095,.094],[q*.052,y+.04,.092],[q*.04,y+.0,.09]],[.0035,.002],0x7a1f1c,0,4,{j:0})}
   // the crown of the officiant: a tall black board, and paper hanging from both ends of the pin
   K.loft([e(y+.2,.108,.118,-.012),e(y+.235,.112,.122,-.012),e(y+.25,.1,.11,-.014)],16,LQ2,M.metal);K.loft([e(y+.235,.09,.085,-.02),e(y+.36,.078,.06,-.032),e(y+.54,.088,.044,-.055),e(y+.7,.108,.034,-.085),e(y+.725,.108,.03,-.09)],12,LQ,M.cloth,{cap:3,g0:.8,g1:1.2});K.loft([e(y+.69,.112,.038,-.082),e(y+.712,.114,.039,-.087)],12,BR,M.metal);K.loft([e(y+.27,.094,.084,-.02),e(y+.29,.095,.084,-.022)],14,BR,M.metal);
   strip(K,0,y+.66,-.036,.4,.05,PAPER,{ink:1,n:5,dz:.052});horn(K,[[-.24,y+.255,-.02],[0,y+.262,-.02],[.24,y+.255,-.02]],()=>.009,BR,M.metal,5);for(const q of[-1,1]){orb2(K,q*.245,y+.255,-.02,.015,BR);for(let i=0;i<3;i++)strip(K,q*(.232+i*.012),y+.25,-.03+i*.018,.5-i*.09,.026,PAPER,{a:q*.5,bend:.03+i*.02,ink:i===1})}})}};
function orb2(K,x,y,z,r,c,m=M.metal){K.lathe(x,y-r,z,[[.001,0],[r*.75,r*.35],[r,r],[r*.75,r*1.65],[.001,r*2]],8,c,m,{cap:false})}
// ---------- 守闸二郎. a temple's painted clay god who got down from his seat when nobody came to light the lamps
const CLAY=0xc7b49b,CLAY2=0x8d7a66,GOWN=0xc2b694,GOWN2=0xa89a76,JADE=0x6f8f84,JADE2=0x4a6460,STRAW=0xa88f58,GILT=0x8f7746,OCHRE=0x7a4a3a,AZUR=0x4d6480;
// where the paint has come off: patches of white ground, and bare clay inside them
const nz3=(x,y,z)=>{const f=(a,b,c)=>hash2(a*31+c*17,b*13+c*7);const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=x-X,v=y-Y,w=z-Z;let r=0;for(let i=0;i<8;i++){const a=i&1,b=i>>1&1,c=i>>2&1;r+=f(X+a,Y+b,Z+c)*(a?u:1-u)*(b?v:1-v)*(c?w:1-w)}return r};
const peel=(s,n0,k=1)=>{const b=s.k.single,g=hex(0xd2c8b6),cl=hex(CLAY2);for(let i=n0;i<b.n;i++){const x=b.p[i*3],y=b.p[i*3+1],z=b.p[i*3+2],q=nz3(x*7+3,y*6+9,z*7+5)*.7+nz3(x*17,y*15,z*17)*.3,t=clamp((q-.55)*9)*k,u=clamp((q-.66)*12)*k,o=b.c;for(let j=0;j<3;j++){let v=o[i*4+j]/255;v=lerp(v,g[j],t*.8);v=lerp(v,cl[j],u);o[i*4+j]=v*255}}};
// straw that shows wherever the clay has come away
const straw=(K,x,y,z,n,l,dx=0,dy=1,dz=0,s=1)=>{for(let i=0;i<n;i++){const a=hash2(i,n+x*31|0)*TAU,b=.25+hash2(i+7,n)*.6,q=[dx+Math.cos(a)*b*.7,dy+(hash2(i,3)-.4)*.5,dz+Math.sin(a)*b*.7],h=l*(.55+.6*hash2(i,9));horn(K,[[x+Math.cos(a)*.03*s,y,z+Math.sin(a)*.03*s],[x+q[0]*h*.5,y+q[1]*h*.5,z+q[2]*h*.5],[x+q[0]*h,y+q[1]*h*.86,z+q[2]*h]],()=>.0055,i%3?STRAW:0x8f7236,M.cloth,3,{cap:0,j:.1})}};
const crackL=(K,pts,w=.006)=>horn(K,pts,t=>w*(1-t*.6),0x2a211c,0,4,{j:0,flat:.4});
Object.assign(G.sculpt,{strip,links,crackL,orb2,straw});
MO.er={n:'守闸二郎',boss:1,eye:1,turn:4.6,dim:{hip:1.02,wst:.2,sh:.58,shw:.25,ul:.345,fl:.33,tl:.49,sl:.47,hw:.11,nk:.53},wp:'san',hp:1750,po:300,sp:2.9,notes:220,scale:1.5,noGrip:1,r:.72,
 cape:[{w:.5,h:1.1,cols:7,rows:10,flare:1.5,top:[0,.38,-.18],c:HEMP,c2:0x8f8774,rag:.5,arc:.35}],
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),n0=s.k.single.n;legs(s,0x6f6248,0x4a4236,1.18,{cuff:GILT,strap:CLAY2});torso(s,GOWN,1.28,{belt:JADE2});arms(s,GOWN,CLAY,1.16,{cuff:JADE2,trim:GILT,fore:GOWN2,cm:M.cloth});
  coat(s,GOWN,.13,{fw:.44,fd:.4,gap:.24,gapb:.05,r:1.28,jag:.07,fold:.14,fk:9,lining:JADE,trim:GILT,tm:M.cloth,bz:-.08,lw:.46,g0:.5,seg:26});coat(s,OCHRE,.5,{fw:.34,fd:.3,gap:.9,gapb:.6,r:1.36,jag:.1,fold:.12,fk:8,trim:GILT,tm:M.cloth,g0:.6});
  s.p(B.hip,K=>{// the front panel of a god's robe, waves at the hem worn down to the clay
    K.loft([e(.24,.15,.05,.27),e(.5,.145,.05,.24),e(.8,.135,.06,.2),e(Y-.02,.12,.07,.15)],10,GOWN2,M.cloth,{a0:.2,a1:PI-.2,fold:.04,fk:5,g0:.55});for(let i=0;i<5;i++)for(let q=0;q<2;q++)horn(K,[[-.11+i*.05,.3+q*.07,.325-Math.abs(i-2)*.012],[-.085+i*.05,.335+q*.07,.33-Math.abs(i-2)*.012],[-.06+i*.05,.3+q*.07,.325-Math.abs(i-2)*.012]],()=>.007,q?JADE:GILT,M.cloth,4,{flat:.5});
    K.lathe(0,Y-.115,0,[[.215,0],[.235,.025],[.235,.075],[.215,.1]],20,JADE2,M.cloth,{cap:false});K.lathe(0,Y-.07,.0,[[.001,0]],3,GILT,M.metal);for(let i=0;i<9;i++){const a=PI*(.1+i*.1);K.box(Math.cos(a)*.236,Y-.095,Math.sin(a)*.2,.045,.05,.02,GILT,M.metal,{j:.1})}
    // his pellet bow, and the bag that goes with it
    const bw=[];for(let i=0;i<=12;i++){const t=i/12*2-1;bw.push([.26+.035*(1-t*t)+.02*t,Y-.24-t*.34,.02+.1*(1-t*t)-.06])}horn(K,bw,t=>.017-.009*Math.abs(t*2-1),0x4a2f24,M.wood,6);horn(K,[bw[0],bw[12]],()=>.003,HEMP,M.cloth,3);K.lathe(.27,Y-.42,.12,[[.001,0],[.05,.02],[.062,.07],[.036,.13],[.045,.15]],10,0x6b4a34,M.skin)},B.tL,(x,yy)=>x>.15?.12:0);
  s.p(B.ch,K=>{ // the breast of the robe crosses over; the collar was once malachite
    for(const q of[1,-1])horn(K,[[q*.1,Y+.47,.05],[q*.075,Y+.36,.155],[-q*.03,Y+.18,.19],[-q*.13,Y+.02,.165]],()=>.032,q>0?JADE:JADE2,M.cloth,5,{flat:.5,cap:0});
    K.lathe(0,Y+.41,0,[[.1,0],[.105,.02],[.086,.05],[.076,.06]],14,JADE2,M.cloth,{cap:false});
    // where the paint has let go: clay, a crack, straw
    K.loft([e(Y+.2,.03,.02,.166,-.11),e(Y+.27,.06,.026,.17,-.11),e(Y+.34,.035,.02,.158,-.12)],8,CLAY2,M.stone??0,{cap:3});crackL(K,[[-.1,Y+.36,.176],[-.13,Y+.28,.19],[-.09,Y+.2,.196],[-.12,Y+.1,.186],[-.07,Y+.02,.18]]);straw(K,-.13,Y+.27,.185,7,.13,-.3,.3,1);
    // mourning hemp over the left shoulder, tied under the other arm
    const L=[];for(let i=0;i<=14;i++){const t=i/14;L.push([lerp(.24,-.22,t),lerp(Y+.45,Y-.02,t),.1+.105*Math.sin(t*PI)])}horn(K,L,()=>.042,HEMP,M.cloth,6,{flat:.4,cap:0});horn(K,L.map(p=>[p[0],p[1],-p[2]+.03]),()=>.042,HEMP,M.cloth,6,{flat:.4,cap:0});strip(K,-.21,Y+.03,.14,.36,.07,HEMP,{a:-.5,bend:.05});strip(K,-.24,Y+.03,.1,.27,.06,HEMP2,{a:-.9,bend:.05})});
  // the ribbon a god's shoulders carry, modelled in clay: it stands up behind the head by itself, and one end has snapped
  s.p(B.ch,K=>{const L=[];for(let i=0;i<=26;i++){const t=i/26,a=lerp(-.5,PI+.12,t);L.push([Math.cos(a)*(.5+.05*Math.sin(t*9)),Y+.42+Math.sin(a)*(.66+.03*Math.sin(t*12)),-.2-.1*Math.sin(t*PI)])}const n=L.length;for(let q=0;q<2;q++)horn(K,L.map(p=>[p[0]*(1-q*.012),p[1]-q*.004,p[2]+(q?.012:0)]),t=>(q?.052:.066)*(1-.25*Math.abs(t-.5)),q?JADE:JADE2,M.cloth,6,{flat:.22,cap:3});
    const E0=L[n-1];straw(K,E0[0],E0[1]-.03,E0[2],7,.12,-.1,-1,0,.6);horn(K,Array.from({length:14},(_,i)=>{const t=i/13;return[L[0][0]+.075*Math.sin(t*7.5)+.03*t,L[0][1]-t*.86,L[0][2]+.05*Math.sin(t*6+1)-.04]}),t=>.062*(1-.6*t*t),JADE,M.cloth,6,{flat:.22,cap:3});
    // a sun disc once hung there: only the ring is left
    const D=[];for(let i=0;i<=26;i++){const a=i/26*TAU*.86+.9;D.push([Math.cos(a)*.27,Y+.74+Math.sin(a)*.27,-.17])}horn(K,D,()=>.0135,GILT,M.metal,6,{cap:3});for(let i=0;i<9;i++){const a=i/9*TAU*.84+1;horn(K,[[Math.cos(a)*.28,Y+.74+Math.sin(a)*.28,-.17],[Math.cos(a+.06)*.335,Y+.74+Math.sin(a+.06)*.335,-.17],[Math.cos(a+.02)*.385,Y+.74+Math.sin(a+.02)*.385,-.17]],[.018,.003],GILT,M.metal,4)}});
  // round shoulder pieces with cloud curls, gilding mostly gone, the left one broken off to straw
  pauldron(s,-1,3,.17,GOWN2,GILT,{w:.36});s.p(B.uL,K=>{const x=d.shw+.02,yy=Y+d.sh-.18;K.loft([e(yy-.05,.1,.1,0,x),e(yy+.03,.115,.115,0,x),e(yy+.085,.085,.09,0,x),e(yy+.1,.04,.05,0,x)],12,CLAY2,0,{cap:3,jag:.16});straw(K,x+.02,yy+.08,.0,16,.2,.5,.9,0,1.6);crackL(K,[[x+.05,yy+.06,.1],[x+.08,yy-.02,.105],[x+.05,yy-.1,.1]])});
  // big sleeves hang off the forearms
  const sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl;for(const q of[1,-1])s.p(q>0?B.fL:B.fR,K=>{K.loft([e(wy-.13,.085,.16,-.11,q*d.shw),e(wy-.02,.085,.13,-.075,q*d.shw),e(wy+.14,.075,.085,-.03,q*d.shw),e(wy+.26,.065,.07,-.01,q*d.shw)],13,GOWN,M.cloth,{jag:.07,fold:.07,g0:.5});K.loft([e(wy-.135,.09,.166,-.112,q*d.shw),e(wy-.095,.09,.155,-.1,q*d.shw)],13,GILT,M.cloth,{jag:.05})});
  peel(s,n0);
  // he took a piece of the pedestal with him
  s.p(B.tL+2,K=>{const x=d.hw;K.loft([[x,0,.02,.2,0,0,0,0,.24],[x,.05,.02,.21,0,0,0,0,.25],[x,.07,.02,.17,0,0,0,0,.2],[x,.12,.02,.16,0,0,0,0,.19]],11,CLAY2,0,{jag:.12,cap:3,flat:1});for(let i=0;i<6;i++){const a=i/6*TAU*.7;K.loft([[x+Math.cos(a)*.19,.06,.02+Math.sin(a)*.23,.05,0,0,0,0,.03],[x+Math.cos(a)*.22,.1,.02+Math.sin(a)*.26,.045,0,0,0,0,.03],[x+Math.cos(a)*.2,.15,.02+Math.sin(a)*.24,.012,0,0,0,0,.012]],7,i%2?GILT:JADE2,0,{cap:3})}});
  s.p(B.hd,K=>{K.loft([e(y-.12,.064,.066,-.006),e(y+.04,.06,.062,-.004)],11,CLAY,M.skin);
   // a god's face: smooth, long ears, painted once and never again
   K.loft([e(y-.035,.03,.036,.04),e(y-.005,.058,.064,.018),e(y+.05,.079,.088,.0),e(y+.11,.09,.1,-.006),e(y+.17,.093,.104,-.01),e(y+.23,.086,.096,-.014),e(y+.27,.06,.066,-.016)],18,CLAY,M.skin,{cap:3,g0:.85,g1:1.05,j:.02});
   K.loft([e(y+.045,.012,.016,.09),e(y+.075,.016,.02,.092),e(y+.12,.009,.014,.09)],7,CLAY,M.skin,{cap:3});horn(K,[[-.024,y+.022,.083],[0,y+.018,.091],[.024,y+.022,.083]],()=>.0065,0x6a2f28,0,5);
   for(const q of[-1,1]){horn(K,[[q*.018,y+.128,.093],[q*.05,y+.138,.083],[q*.08,y+.15,.056]],t=>.0065-.003*t,0x2a1f1c,0,4,{j:0});horn(K,[[q*.02,y+.103,.092],[q*.042,y+.1,.086],[q*.066,y+.108,.07]],()=>.0055,0x1a1412,0,4,{j:0});K.box(q*.042,y+.0985,.0905,.012,.0045,.006,0xffd9a0,M.glow,{j:0});
    K.loft([e(y+.0,.012,.018,-.0,q*.092),e(y+.02,.018,.022,-.0,q*.096),e(y+.09,.016,.026,-.004,q*.098),e(y+.13,.008,.02,-.004,q*.092)],7,CLAY,M.skin,{cap:3});K.lathe(q*.104,y-.012,.0,[[.001,0],[.012,.01],[.001,.022]],6,GILT,M.metal);K.loft([e(y+.045,.014,.016,.066,q*.045),e(y+.07,.018,.016,.072,q*.046),e(y+.085,.008,.01,.068,q*.046)],7,0xb98f7a,M.skin,{cap:3})}
   // the paint has run, and one side of the jaw is gone
   crackL(K,[[.03,y+.23,.09],[.05,y+.17,.09],[.034,y+.13,.099],[.058,y+.07,.084],[.046,y+.02,.075]],.005);K.loft([e(y-.03,.014,.018,.036,-.044),e(y+.0,.026,.026,.03,-.05),e(y+.03,.014,.02,.03,-.062)],7,0x4a3a30,0,{cap:3});straw(K,-.058,y-.0,.04,6,.075,-.8,-.4,.5,.6);
   // the third eye, upright
   K.loft([e(y+.15,.002,.004,.094),e(y+.165,.011,.01,.0955),e(y+.19,.015,.012,.094),e(y+.215,.01,.01,.0905),e(y+.232,.002,.004,.086)],9,0x2a1f1c,0,{cap:3,j:0});K.box(0,y+.166,.1055,.0065,.048,.006,0xfff0c0,M.glow,{j:0});
   // the crown with three hills on it. one of them is straw
   K.loft([e(y+.2,.098,.11,-.012),e(y+.24,.106,.117,-.013),e(y+.262,.1,.11,-.014)],18,GILT,M.metal);K.loft([e(y+.25,.096,.105,-.016),e(y+.31,.086,.096,-.024),e(y+.37,.06,.066,-.034),e(y+.395,.02,.024,-.036)],14,AZUR,M.cloth,{cap:3});
   const hill=(x,h,w,z=0,col=GILT)=>{K.loft([[x,y+.235,.09+z,w,0,0,0,0,.014],[x,y+.24+h*.3,.098+z,w*.96,0,0,0,0,.016],[x,y+.24+h*.55,.102+z,w*.66,0,0,0,0,.014],[x,y+.24+h*.8,.1+z,w*.3,0,0,0,0,.011],[x,y+.24+h,.094+z,.005,0,0,0,0,.005]],9,col,M.metal,{cap:3});for(const[u,v]of[[.4,.018],[.68,.012]]){horn(K,[[x-w*(1-u)*.95,y+.24+h*(u-.22),.116+z],[x,y+.24+h*u,.121+z],[x+w*(1-u)*.95,y+.24+h*(u-.22),.116+z]],()=>.0055,JADE2,M.metal,4)}orb2(K,x,y+.24+h*.24,.118+z,.012,AZUR)};hill(0,.2,.066,.004);hill(-.088,.145,.056,-.012);
   K.loft([[.09,y+.235,.076,.05,0,0,0,0,.016],[.09,y+.262,.08,.046,0,0,0,0,.016],[.086,y+.276,.08,.03,0,0,0,0,.014]],8,CLAY2,0,{cap:3,jag:.15});straw(K,.09,y+.265,.08,11,.1,.15,1,.1,.9);
   for(const q of[-1,1]){strip(K,q*.115,y+.25,-.02,.46,.032,GOWN2,{a:q*1.2,bend:.05});strip(K,q*.118,y+.25,-.045,.38,.028,JADE,{a:q*1.4,bend:.06})}});
  // the yellow slip that keeps it shut
  s.p(B.x2,K=>{strip(K,0,y+.262,.1,.165,.054,0xc9a53c,{n:4,bend:.012});strip(K,0,y+.245,.108,.12,.03,0xc9a53c,{n:4,bend:.012});for(const[yy,w]of[[.235,.03],[.21,.018],[.19,.034],[.165,.014],[.14,.026]])K.box(0,y+yy-.004,.116,w,.007,.004,0x7a1f18,0,{j:0});K.box(0,y+.13,.116,.005,.1,.004,0x7a1f18,0,{j:0})})},
 extra(r){const op=r.eyeO,d=r.d;r.q[17].copy(r.q[2]);r.pos[17].set(0,.2-(d.nk-.06),0).applyQuaternion(r.q[2]).add(r.pos[2]);const k=op?0:1;r.sc[17][0]=r.sc[17][1]=r.sc[17][2]=k;}};
// ---------- 哮天: long, white, and he never makes a sound. 纸犬: bamboo and paste, made to be burnt at a grave
const hound4=(s,o)=>{const d=s.d,hy=d.hip,z0=-d.len/2,z1=d.len/2,wB=(x,y,z)=>smooth(z0+.1,z1-.05,z),{c,c2,dk,mt,w=1}=o;
  const LF=(b0,b1,x,y0,y1,rr,col)=>{const n=rr.length;s.p(b0,K=>K.loft(rr.map((r,i)=>e(lerp(y1,y0,i/(n-1)),r*.78*w,r*1.15*w,0,x)),o.seg||9,col,mt,{cap:2,flat:o.flat}),b1,(px,py)=>smooth(y1+.08,y1-.01,py)*.5)};
  s.p(B.hip,K=>K.loft([zs(z0-.11,.02,.03,hy+.02),zs(z0-.03,.085*w,.105*w,hy+.0),zs(z0+.13,.098*w,.125*w,hy+.01),zs(-.08,.07*w,.082*w,hy+.075),zs(z1-.3,.1*w,.15*w,hy+.0),zs(z1-.1,.118*w,.205*w,hy-.045),zs(z1+.05,.1*w,.15*w,hy+.02),zs(z1+.13,.055*w,.075*w,hy+.06)],o.seg||13,c,mt,{cap:3,flat:o.flat}),B.ch,wB);
  for(const q of[1,-1]){const f=q>0?B.uL:B.uR,h=q>0?B.tL:B.tR;LF(f,f+1,q*d.shw,hy+.05,hy-.02-d.ul,[.03,.036,.055,.08,.07,.03],c);LF(f+1,f+2,q*d.shw,hy-.01-d.ul,d.ank,[.025,.022,.025,.031],o.sock||c);LF(h,h+1,q*d.hw,hy+.06,hy-.02-d.tl,[.032,.042,.075,.108,.09,.035],c);LF(h+1,h+2,q*d.hw,hy-.01-d.tl,d.ank,[.025,.021,.026,.034],o.sock||c);
   for(const[b,z,x]of[[f+2,z1,d.shw],[h+2,z0,d.hw]])s.p(b,K=>{K.loft([zs(z-.045,.026,.034,0,q*x),zs(z+.03,.035,.05,0,q*x),zs(z+.1,.034,.034,0,q*x),zs(z+.125,.018,.018,0,q*x)],8,dk,mt,{a0:0,a1:PI,cap:3});for(let i=-1;i<2;i++)horn(K,[[q*x+i*.017,.024,z+.105],[q*x+i*.019,.004,z+.14]],[.007,.001],0x4a4440,M.bone,4)})}
  s.fin4=()=>{const P=s.k.single.p;for(let i=0;i<s.k.single.n;i++){const b=s.b[i*3];if(b===3||b===4||b===6||b===7)P[i*3+2]+=z1;if(b===9||b===10||b===12||b===13)P[i*3+2]+=z0}};return{hy,z0,z1,wB}};
MO.xiao={n:'哮天',quad:1,turn:10,mute:1,dim:{quad:1,hip:.86,len:.92,nk:.22,ul:.37,fl:.41,tl:.42,sl:.38,ank:.05,hw:.1,shw:.115},wp:null,hp:330,po:80,sp:7.6,notes:0,scale:1.24,r:.55,ap:22,
 mk(s){const W=0xd9d3c6,W2=0xb9b0a0,{hy,z0,z1,wB}=hound4(s,{c:W,c2:W2,dk:0x8f867a,mt:M.skin,sock:0xcac3b5});
  // the ribs of a dog that has not eaten since the lamps went out
  s.p(B.hip,K=>{for(let i=0;i<6;i++)for(const q of[-1,1]){const z=lerp(-.04,z1-.12,i/5);horn(K,[[q*.045,hy+.14,z],[q*.108,hy+.03,z-.02],[q*.07,hy-.1-.02*i,z-.045]],[.009,.005],0xb3aa9a,M.skin,5)}horn(K,Array.from({length:8},(_,i)=>[0,hy+.11+.045*Math.sin(i/7*PI),lerp(z0,z1,i/7)]),()=>.017,W2,M.skin,5);
   for(let i=0;i<9;i++){const t=i/8;horn(K,[[.02*(i%2?1:-1),hy-.12-.05*t,lerp(-.05,z1,t)],[.03*(i%2?1:-1),hy-.19-.07*t,lerp(-.05,z1,t)-.05]],[.014,.002],W,M.cloth,4,{flat:.5})}},B.ch,wB);
  s.p(B.hd,K=>{K.loft([[0,hy+.02,z1+.03,.082,0,0,0,.12,.03],[0,hy+.14,z1+.12,.062,0,0,0,.085,.03],[0,hy+.26,z1+.2,.056,0,0,0,.072,.02],[0,hy+.32,z1+.27,.055,0,0,0,.06,0]],12,W,M.skin);
   // one long line from the brow to the nose
   K.loft([zs(z1+.2,.045,.05,hy+.335),zs(z1+.27,.062,.064,hy+.35),zs(z1+.35,.058,.058,hy+.345),zs(z1+.44,.04,.043,hy+.325),zs(z1+.58,.028,.031,hy+.3),zs(z1+.7,.023,.025,hy+.282),zs(z1+.735,.012,.014,hy+.278)],13,W,M.skin,{cap:3,j:.02});orb2(K,0,hy+.285,z1+.735,.018,0x1a1514,M.skin);horn(K,[[0,hy+.41,z1+.3],[0,hy+.375,z1+.42],[0,hy+.34,z1+.55]],()=>.007,W2,M.skin,4);
   for(const q of[-1,1]){horn(K,[[q*.05,hy+.362,z1+.355],[q*.052,hy+.358,z1+.4]],()=>.013,0x15110f,0,5,{j:0});orb(K,q*.057,hy+.362,z1+.378,.0085,0xeaf6ff);
    // ears laid back, thin as leaves
    horn(K,[[q*.044,hy+.392,z1+.285],[q*.078,hy+.4,z1+.215],[q*.092,hy+.36,z1+.14],[q*.09,hy+.31,z1+.1]],t=>.036*(1-t*.75),W2,M.skin,6,{flat:.28});horn(K,[[q*.021,hy+.283,z1+.65],[q*.022,hy+.248,z1+.655]],[.0065,.001],0xf4ecdc,M.bone,5);horn(K,[[q*.026,hy+.29,z1+.5],[q*.022,hy+.272,z1+.62],[q*.014,hy+.268,z1+.72]],()=>.004,0x3a302c,0,4,{j:0})}
   // the white cord of a mourner instead of a collar
   for(const h of[0,.022]){const L=[];for(let i=0;i<=14;i++){const a=i/14*TAU;L.push([Math.cos(a)*.078,hy+.15+h+Math.sin(a)*.07,z1+.13+h*.6-Math.sin(a)*.045])}horn(K,L,()=>.014,HEMP,M.cloth,5,{cap:0})}strip(K,.05,hy+.13,z1+.19,.24,.035,HEMP,{a:.6,bend:.05});strip(K,.02,hy+.12,z1+.205,.18,.03,HEMP2,{a:.3,bend:.05});orb2(K,.036,hy+.1,z1+.2,.024,BR)});
  s.p(B.x1,K=>{K.loft([zs(z1+.27,.036,.02,hy+.295),zs(z1+.42,.028,.016,hy+.283),zs(z1+.6,.019,.013,hy+.262),zs(z1+.67,.009,.009,hy+.26)],9,W2,M.skin,{cap:3});for(let i=0;i<3;i++)for(const q of[-1,1])horn(K,[[q*(.02-i*.002),hy+.272-i*.005,z1+.52+i*.045],[q*(.021-i*.002),hy+.302-i*.005,z1+.524+i*.045]],[.005,.001],0xf4ecdc,M.bone,5)});
  s.p(B.x2,K=>{const L=[[0,hy+.03,z0-.06],[0,hy-.1,z0-.2],[0,hy-.26,z0-.33],[0,hy-.33,z0-.5],[0,hy-.27,z0-.66]];horn(K,L,t=>.024*(1-t*.7),W2,M.skin,7);for(let i=0;i<12;i++){const t=(i+1)/12,k=t*4,j=Math.min(3,k|0),f=k-j,a=L[j],b=L[j+1],p=[0,1,2].map(q=>lerp(a[q],b[q],f));horn(K,[p,[(i%2?.012:-.012),p[1]-.06-.05*Math.sin(t*PI),p[2]-.03]],[.02,.002],W,M.cloth,4,{flat:.4})}});s.fin4()}};
MO.zhi={n:'纸犬',quad:1,turn:9,paper:1,dim:{quad:1,hip:.76,len:.8,nk:.2,ul:.33,fl:.36,tl:.36,sl:.35,ank:.05,hw:.12,shw:.13},wp:null,hp:120,po:34,sp:6.8,notes:0,scale:1.22,r:.55,
 mk(s){const W=0xe3dac6,BAM=0x9a8448,{hy,z0,z1,wB}=hound4(s,{c:W,c2:W,dk:0x4a6a5a,mt:M.cloth,flat:1,seg:7,w:1.12,sock:0xd2c7ae});
  // the frame shows through where the paper has torn
  s.p(B.hip,K=>{for(let i=0;i<5;i++){const z=lerp(z0+.05,z1-.02,i/4),L=[],r=[.12,.115,.1,.14,.13][i],h=[.13,.12,.1,.2,.2][i],yy=[hy+.01,hy+.03,hy+.07,hy-.01,hy-.03][i];for(let j=0;j<=10;j++){const a=j/10*TAU;L.push([Math.cos(a)*r,yy+Math.sin(a)*h,z])}horn(K,L,()=>.008,BAM,M.wood,4,{cap:0})}for(const[x,y]of[[.09,.09],[-.09,.09],[.12,-.03],[-.12,-.03]])horn(K,[[x*.9,hy+y,z0-.02],[x*.95,hy+y+.03,0],[x*1.12,hy+y-.02,z1+.02]],()=>.0075,BAM,M.wood,4);
   // a hole in its side with a lamp still lit in there
   K.loft([[.118,hy-.05,.05,.012,0,0,0,.0,.05],[.122,hy+.01,.06,.012,0,0,0,0,.075],[.112,hy+.06,.05,.01,0,0,0,0,.04]],7,0x2a211a,0,{cap:3,flat:1});orb(K,.122,hy+.0,.06,.02,0xffa04a);
   // painted harness, a saddle of coloured paper squares, characters
   for(const z of[z0+.16,z1-.16]){const L=[];for(let j=0;j<=12;j++){const a=j/12*TAU;L.push([Math.cos(a)*(z>0?.158:.135),hy+(z>0?-.02:.02)+Math.sin(a)*(z>0?.215:.148),z])}horn(K,L,()=>.016,JADE,M.cloth,5,{cap:0,flat:.5})}
   for(const q of[-1,1])for(let i=0;i<4;i++){K.box(q*.125,hy+.045-(i%2)*.075,-.2+i*.11,.012,.05,.06,[GILT,JADE,0x8a6a9a,GILT][i],M.cloth,{j:.1})}for(let i=0;i<7;i++){const z=lerp(z0+.02,z1,i/6);strip(K,0,hy+.17+.02*(i%2),z,.09,.07,i%2?GILT:JADE,{a:PI/2,bend:-.06,n:3})}},B.ch,wB);
  s.p(B.hd,K=>{K.loft([[0,hy+.02,z1+.03,.095,0,0,0,.125,.03],[0,hy+.13,z1+.13,.075,0,0,0,.1,.03],[0,hy+.22,z1+.22,.068,0,0,0,.08,.02],[0,hy+.25,z1+.28,.064,0,0,0,.07,0]],8,W,M.cloth,{flat:1});
   K.loft([zs(z1+.2,.06,.066,hy+.27),zs(z1+.28,.088,.09,hy+.28),zs(z1+.38,.08,.078,hy+.275),zs(z1+.45,.056,.056,hy+.255),zs(z1+.6,.046,.044,hy+.24),zs(z1+.655,.036,.034,hy+.24)],8,W,M.cloth,{cap:3,flat:1});K.box(0,hy+.255,z1+.655,.04,.028,.02,0x1a1514,0,{j:0});
   for(const q of[-1,1]){ // a child's idea of a dog: round cheeks, wide eyes
    K.lathe(q*.0,hy,0,[[.0,0]],3,W);const D=(x,y,z,r,c,g)=>{const L=[];for(let j=0;j<=10;j++){const a=j/10*TAU;L.push([q*x,y+Math.sin(a)*r*.5,z+Math.cos(a)*r*.5])}horn(K,L,()=>r*.55,c,g?M.glow:0,5,{j:0,flat:.35,cap:0})};D(.074,hy+.3,z1+.405,.024,0x17120f);D(.079,hy+.302,z1+.408,.01,0xffb060,1);D(.066,hy+.232,z1+.47,.026,0xb06a78);horn(K,[[q*.05,hy+.345,z1+.38],[q*.066,hy+.352,z1+.42],[q*.062,hy+.335,z1+.45]],()=>.006,0x17120f,0,4,{j:0});
    K.loft([[q*.055,hy+.33,z1+.27,.035,0,0,0,0,.01],[q*.075,hy+.42,z1+.25,.026,0,0,0,0,.008],[q*.085,hy+.5,z1+.24,.004,0,0,0,0,.004]],5,JADE,M.cloth,{cap:3,flat:1});for(let i=0;i<4;i++)horn(K,[[q*(.044-i*.003),hy+.222,z1+.49+i*.04],[q*(.045-i*.003),hy+.185,z1+.495+i*.04]],[.008,.002],BAM,M.wood,4)}
   K.box(0,hy+.31,z1+.47,.018,.05,.02,GILT,M.cloth,{j:0})});
  s.p(B.x1,K=>{K.loft([zs(z1+.26,.045,.022,hy+.2),zs(z1+.42,.036,.02,hy+.19),zs(z1+.58,.03,.016,hy+.19)],7,0x9a4a4a,M.cloth,{cap:3,flat:1});for(let i=0;i<3;i++)for(const q of[-1,1])horn(K,[[q*(.034-i*.003),hy+.205,z1+.46+i*.045],[q*(.034-i*.003),hy+.24,z1+.465+i*.045]],[.007,.002],BAM,M.wood,4)});
  s.p(B.x2,K=>{horn(K,[[0,hy+.06,z0-.06],[0,hy+.2,z0-.16],[0,hy+.38,z0-.16]],()=>.014,BAM,M.wood,5);for(let i=0;i<9;i++){const a=i/9*TAU;strip(K,Math.cos(a)*.02,hy+.42,z0-.16+Math.sin(a)*.02,.3+.05*(i%3),.034,i%3?W:JADE,{a,bend:.12,n:4})}});s.fin4()}};
// ---------- 执伞人. stands under a white umbrella and waits to be struck first
const APX=.98;
MO.guard={n:'执伞人',turn:2.6,dim:{hip:1.04,wst:.2,sh:.51,shw:.175,ul:.3,fl:.295,tl:.505,sl:.475,hw:.082,nk:.54},wp:'para',hp:140,po:82,sp:2.6,notes:18,scale:1.12,noGrip:1,r:.42,ap:24,cape:{w:.3,h:1.0,cols:5,rows:9,flare:1.7,top:[0,.34,-.11],c:0xb5ad9b,c2:0x6f6858,rag:.6,arc:.3},
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s);legs(s,0x2a2729,0x1c1a1c,.82);torso(s,0x8d8677,.86,{belt:0x2c2523});arms(s,0x8d8677,0x7f776c,.8,{cuff:0x3a3432,trim:0x57504a});coat(s,0xb4ab97,.08,{fw:.32,fd:.31,gap:.1,gapb:.03,r:.9,jag:.14,fold:.13,fk:11,lw:.4,g0:.6,seg:24});coat(s,0x6f675b,.55,{fw:.24,fd:.22,gap:.8,gapb:.5,r:.94,jag:.2,fold:.1,g0:.7});
  const sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl;for(const q of[1,-1])s.p(q>0?B.fL:B.fR,K=>K.loft([e(wy-.12,.07,.13,-.07,q*d.shw),e(wy+.02,.066,.1,-.04,q*d.shw),e(wy+.16,.052,.06,-.01,q*d.shw)],12,0x9a9282,M.cloth,{jag:.1,fold:.06,g0:.55}));
  s.p(B.ch,K=>{K.loft([e(Y+.24,.17,.13,0),e(Y+.33,.15,.12,0),e(Y+.42,.085,.08,0),e(Y+.47,.066,.064,0)],16,0x575148,M.cloth,{jag:.08,g0:.7,g1:1.1});for(let i=0;i<3;i++)strip(K,-.06+i*.06,Y+.28,.14,.3+i%2*.1,.035,PAPER,{ink:1,bend:.03})});
  s.p(B.hd,K=>{K.loft([e(y-.1,.05,.05,-.008),e(y+.04,.046,.05,-.004)],9,0x5a544c,M.skin);K.loft([e(y-.02,.06,.07,-.012),e(y+.08,.082,.096,-.008),e(y+.17,.083,.1,-.01),e(y+.24,.06,.074,-.012),e(y+.265,.014,.02,-.012)],14,0x1d1a1c,M.cloth,{cap:3});
   // a veil from the brow to the chest, with a mouth-high stain
   K.loft([e(y-.2,.088,.02,.1),e(y-.08,.09,.028,.092),e(y+.06,.088,.04,.074),e(y+.17,.084,.05,.056),e(y+.2,.08,.05,.05)],12,PAPER,M.cloth,{a0:0,a1:PI,jag:.12,fold:.06,fk:7,g0:.7});K.loft([e(y+.165,.09,.107,-.006),e(y+.2,.092,.108,-.008)],14,HEMP2,M.cloth);K.lathe(0,y+.02,.118,[[.001,0],[.018,.006],[.001,.05]],7,0x3a1613,0,{cap:false,j:0});for(const q of[-1,1])K.box(q*.032,y+.112,.116,.02,.006,.008,0xff7a3a,M.glow,{j:0})});
  // the canopy: paper on twelve ribs, characters gone round it like a road
  s.p(B.x2,K=>{const n=12,Y2=d.hip+d.wst+.2,P=(a,r,h)=>[Math.cos(a)*r,Y2+h,Math.sin(a)*r],R2=.98,E=.6,cc=hex(PAPER),ci=hex(0xb7ad97);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,q=[[.03,APX+.012],[.42,APX-.1],[.76,APX-.24],[R2,E]];for(let k=0;k<3;k++){const[r0,h0]=q[k],[r1,h1]=q[k+1],s1=k===2?.96:.985,s0=k?.985:1;for(const[u,v,w0,w1]of[[a,m,1,s0],[m,b,s0,1]]){const t0=w0===1?1:s0,t1=w1===1?1:s0,u0=w0===1?1:s1,u1=w1===1?1:s1;const c=cc.map(x=>x*(.9+.12*hash2(i,k))*(k===2?.92:1));K.quad(P(v,r0*t1,h0-(t1<1?.008:0)),P(u,r0*t0,h0-(t0<1?.008:0)),P(u,r1*u0,h1-(u0<1?.02:0)),P(v,r1*u1,h1-(u1<1?.02:0)),c,M.cloth);K.quad(P(u,r0*t0,h0-.012-(t0<1?.008:0)),P(v,r0*t1,h0-.012-(t1<1?.008:0)),P(v,r1*u1,h1-.012-(u1<1?.02:0)),P(u,r1*u0,h1-.012-(u0<1?.02:0)),ci,M.cloth)}}
     horn(K,q.map(([r,h])=>P(a,r*1.004,h+.004)),[.009,.006],0x3b2a22,M.wood,4);horn(K,[P(a,.02,APX-.36),P(a,.55,APX-.17)],()=>.006,0x3b2a22,M.wood,4);
     for(let k=0;k<2;k++){const r=.56+k*.2,h=lerp(APX-.1,APX-.24,(r-.42)/.34)+.012;const t=a+.13+k*.12;if((i+k)%4!==3)for(let z=0;z<3;z++){const g=t+(z-1)*.045;horn(K,[P(g,r-.05,h+.022),P(g+(z===1?.05:.01),r+.05,h-.016)],()=>.006,INK,0,3,{j:0,flat:.4})}}}
     K.lathe(0,Y2+APX-.01,0,[[.05,0],[.03,.03],[.014,.05]],10,0x3b2a22,M.wood,{cap:false})})},
 extra(r,dt){const u=r.umb=damp(r.umb??1,r.umT??1,r.umT>.5?12:20,Math.max(dt,.0001)),sr=lerp(.13,1,u),sy=lerp(1.75,1,u);r.q[17].copy(r.q[15]);oV.set(0,APX*(1-sy),0).applyQuaternion(r.q[15]);r.pos[17].copy(r.pos[15]).add(oV);r.sc[17][0]=r.sc[17][2]=sr;r.sc[17][1]=sy}};
const oV=V3();
// ---------- 抬棺人. two of them used to carry one box. now each carries his own
MO.bearer={n:'抬棺人',coffin:1,nostab:1,dim:{hip:.93,wst:.18,sh:.55,shw:.26,ul:.33,fl:.32,tl:.44,sl:.43,hw:.125,nk:.5},wp:'pole',hp:235,po:125,sp:2.5,notes:20,scale:1.24,noGrip:1,r:.55,ap:30,
 mk(s,R){const d=s.d,Y=d.hip+d.wst,y=hY(s),c=0x4c443d;legs(s,0x36302b,0x27221f,1.3,{cuff:0x4c4034,strap:CORD});torso(s,c,1.4,{belt:CORD});arms(s,0x6f625a,0x6f625a,1.3,{mat:M.skin,cuff:0x3c332b,trim:CORD});coat(s,c,.42,{fw:.36,fd:.32,gap:.5,gapb:.14,r:1.36,jag:.2,fold:.1,g0:.5});
  s.p(B.ch,K=>{strapX(K,Y,1,CORD,1.45);strapX(K,Y,-1,CORD,1.45);K.loft([e(Y+.24,.27,.2,0),e(Y+.35,.23,.17,0),e(Y+.44,.13,.12,0)],16,0x7d7362,M.cloth,{jag:.12,fold:.06,g0:.65});
   // the box
   const n0=K.single.n,L=[[-.72,.17,.13],[-.68,.2,.15],[.3,.275,.2],[.62,.24,.18],[.66,.2,.15]];K.loft(L.map(([h,w,z])=>[0,Y+.16+h,-.42,w,0,0,0,0,z]),4,0x3a2620,M.wood,{cap:3,a0:PI/4,a1:PI/4+TAU,flat:1});K.loft(L.map(([h,w,z])=>[0,Y+.16+h,-.58,w*1.06,0,0,0,0,.05]),4,0x4d3329,M.wood,{cap:3,a0:PI/4,a1:PI/4+TAU,flat:1});for(const h of[-.4,.0,.34])horn(K,[[-.23,Y+.16+h,-.22],[-.24,Y+.16+h,-.63],[.24,Y+.16+h,-.63],[.23,Y+.16+h,-.22]],()=>.018,CORD,M.cloth,5);for(let i=0;i<6;i++)orb2(K,(i%2?1:-1)*.13,Y+.16-.5+(i>>1)*.45,-.62,.017,IRON);K.box(0,Y+.2,-.628,.13,.3,.01,PAPER,M.cloth,{j:.05});for(let i=0;i<4;i++)K.box(0,Y+.24+i*.06,-.635,.07,.018,.01,INK,0,{j:0})});
  s.p(B.hd,K=>{K.loft([e(y-.1,.066,.066,.0),e(y+.04,.062,.064,.0)],9,0x6f625a,M.skin);K.loft([e(y-.03,.05,.056,.03),e(y+.03,.088,.098,.016),e(y+.12,.105,.118,.01),e(y+.2,.1,.112,.004),e(y+.25,.07,.08,.0),e(y+.275,.02,.02,.0)],14,HEMP2,M.cloth,{cap:3});for(let i=0;i<4;i++){const L=[];for(let j=0;j<=12;j++){const a=j/12*TAU;L.push([Math.cos(a)*(.108-(i===3?.012:0)),y+.03+i*.055+Math.sin(a*1+i*1.7)*.02,.012+Math.sin(a)*(.122-(i===3?.014:0))])}horn(K,L,()=>.02,i%2?0x9a907c:HEMP,M.cloth,5,{cap:0,flat:.6})}K.box(.03,y+.118,.125,.05,.022,.03,0x0c090a,0,{j:0});orb(K,.036,y+.129,.138,.01,0xff7a3a);horn(K,[[-.07,y+.25,-.06],[-.12,y+.2,-.16],[-.11,y+.04,-.2]],[.024,.005],HEMP,M.cloth,5,{flat:.5})})}};
// ---------- moves
const mv=(k,wu,ac,rc,d,p,st,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st,re},o),A1={armor:1};
Object.assign(G.MOVES,{
 heng:{L:[
  mv('r',.66,.15,.62,20,28,0,2.15,{lun:1.8,...A1}),mv('l',.4,.15,.62,20,28,0,2.15,{lun:1.5,...A1}),
  mv('o',.95,.14,1.05,34,56,0,2.15,{lun:1.8,...A1,big:1}),mv('t',.52,.15,.72,24,32,0,2.4,{lun:3,...A1}),
  mv('z',.5,.17,.66,19,36,0,2.25,{lun:1.4,...A1}),mv('g',.4,.15,.7,23,34,0,2.05,{lun:1.2,...A1}),
  mv('h',.86,.2,1.15,0,0,0,1.15,{lun:3,...A1,grab:1,arc:.5}),mv('y',.17,.16,.85,30,52,0,2.6,{lun:5,...A1}),
  mv('t',.74,.24,.85,27,48,0,2.4,{lun:9,...A1,far:13}),mv('s',.46,.4,.85,25,40,0,2.3,{lun:.9,...A1}),
  mv('y',.8,.17,1.1,32,56,0,2.6,{lun:7,...A1,far:11}),mv('o',.9,.14,1.2,34,58,0,2.15,{lun:1.8,...A1,big:1,shock:{r:3.6,d:14,p:30,sp:12}})],T:mv('j',.72,.14,.8,46,0,0,0,{thr:1,...A1})},
 er:{L:[
  mv('o',.9,.15,1.15,38,80,0,2.35,{lun:1.8,...A1,big:1,shock:{r:2.5,d:10,p:22,sp:12}}),
  mv('r',.84,.2,.72,27,48,0,2.75,{lun:1.1,...A1,arc:1.35,ao:-.75}),mv('l',.56,.2,1.0,27,48,0,2.75,{lun:1,...A1,arc:1.35,ao:-.3}),
  mv('t',.8,.16,.95,30,52,0,3.1,{lun:4.2,...A1,far:9}),
  mv('o',.98,.16,1.3,42,90,0,2.35,{jump:10,hy:1.4,far:11,...A1,big:1,shock:{r:3.1,d:12,p:30,sp:13}}),
  mv('o',.66,.15,1.5,66,99,0,2.35,{jump:12,hy:1.1,far:12,...A1,big:1,shock:{r:2.3,d:14,p:34,sp:14}}),
  mv('d',.72,.12,.6,0,0,0,0,{...A1,proj:{n:1,sp:19,d:7,p:6,r:.34,ttl:1.2,kind:'ash'},far:14}),
  mv('e',1.15,.42,.9,0,0,0,0,{...A1,eye:1,far:16,tk:0}),
  mv('e',.95,.3,.5,0,0,0,0,{...A1,cry:1}),
  mv('s',.86,.55,1.15,30,56,0,2.7,{lun:1.6,...A1,rev:1}),
  mv('b',.4,.14,.75,16,40,0,1.55,{...A1,arc:3.2}),
  mv('t',.42,.14,.5,24,36,0,2.9,{lun:2.2,...A1})]},
 xiao:{L:[mv('q',.46,.26,.62,19,22,0,1.6,{lun:5.6,far:7.5,armor:1}),mv('q',.32,.18,.5,12,12,0,1.55,{lun:2.6,far:3.6}),mv('q',.3,.26,.9,30,34,0,1.7,{lun:7,far:10,armor:1})]},
 zhi:{L:[mv('q',.6,.28,.95,15,16,0,1.6,{lun:4.6,far:6}),mv('q',.42,.2,.7,10,10,0,1.5,{lun:2.2,far:3.2})]},
 guard:{L:[mv('t',.82,.15,1.05,24,34,0,2.6,{lun:2.4}),mv('r',.7,.17,.95,18,26,0,2.4,{lun:1.2}),mv('t',.34,.13,1.1,27,46,0,2.7,{lun:2.2}),mv('s',.55,.34,.9,16,30,0,2.3,{lun:.6})]},
 bearer:{L:[mv('o',1.05,.16,1.15,33,50,0,2.35,{lun:1.2,armor:1,shock:{r:2.4,d:8,p:14}}),mv('r',.86,.2,.95,24,44,0,2.4,{lun:1.4,armor:1}),mv('t',.7,.26,1.05,26,48,0,1.9,{lun:4.6,armor:1,far:6})]}});
// the names they are remembered by, and what would have helped
const say=(id,L)=>L.forEach(([n,t],i)=>{const m=G.MOVES[id].L[i];if(m){m.nm=n;m.tp=t}});
say('mu',[['右抡','他抡完一下还有第二下，等第二下过去再还手'],['回抡','连着的第二下。躲开第一下以后别急着上'],['捶地','他一举起来就往外退。举得越久，砸得越晚，落地还有一圈'],['长吸','他吸气的时候很难打断，他站在正中间，你就跑不出那一圈。快要吼的时候，迎着他滚过去'],['扑落','落点有圈。往他身后滚，别往后退'],['扫背','别一直待在他背后，他会转身'],['顶撞','往旁边躲，别往后跑，他比你快'],['三口风','左右走就能躲开，走着靠近他']]);
say('heng',[['开礼','他每一剑都能弹。别抢，等他一整套行完'],['还礼','跟在上一剑后面，节奏几乎一样'],['举剑不落','他举着不动，就是等你先躲。盯着剑尖，落下来再动'],['点','剑尖一亮就是直刺。往旁边躲，或者那一刻弹开'],['扫阶','剑压低就是扫腿，往后退一步，或者翻过去'],['起','扫腿之后常接这一下，别急着上'],['请','他伸出空手的时候挡不住也弹不开。躲开，或者用重击打断他'],['还剑','他收剑不动的时候，别碰他'],['远刺','隔着远也刺得到，喝息之前先看他的剑尖'],['回身','他背后也不安全，打两下就走'],['拔剑','收剑站一会儿，他会自己拔出来。那一下可以弹'],['落幡','砸地会震开一圈。弹开它，或者退出三步']]);G.MOVES.heng.T.nm='请';G.MOVES.heng.T.tp='他伸出空手的时候挡不住也弹不开。躲开，或者用重击打断他';
say('er',[['劈闸','慢，但是重。往他左手那边滚，或者站到灯柱后面，让刀卡进去'],['横扫','从他右手扫半圈，躲到他左手边就够不着'],['回扫','扫过一下还有一下'],['直刺','刀尖一亮就是直刺，刺得很远。往旁边躲，别往后退'],['跃劈','落点有圈。往前滚，从他底下过去'],['开门见刀','一进门他就劈下来。往前侧滚，别后退'],['弹丸','沾了香灰，狗会先咬你。翻滚一次就能抖掉'],['天眼','额上先亮一道竖线，再落直光。站到灯柱后面，或者横着滚开'],['揭符',''],['转刀','扫一整圈，退远一点再上'],['刀尾','别一直贴在他背后'],['连刺','第一刺躲开以后，马上还有一刺']]);
say('xiao',[['扑','他不叫。看见白影压低身子，就往旁边躲'],['咬','别让两条狗站在你两边，背靠栏杆打'],['迎门','一进门就从正面扑过来。往前侧滚']]);
say('zhi',[['扑','听见纸响就躲。它最脆，先打掉它'],['咬','它最脆，先打掉它']]);
say('guard',[['收伞刺','伞收起来就是要刺，往旁边躲开再打'],['伞骨扫','退一步，等他收手'],['还刺','对着伞乱砍，他会还手。用重击砸开伞，或者绕到背后'],['转伞','他转一圈赶你走，退开再上']]);
say('bearer',[['砸杠','砸完有很长的空当'],['横杠','退一步，或者弹开'],['顶棺','他肩膀往前一送就是要顶，往旁边躲。背后有棺材挡着，躲开再从正面打']]);
say('husk',[['抡棍','等他抡空再上'],['下劈','举过头顶就往旁边躲'],['回身棍','别急，他会回一棍']]);say('piper',[['吹箭','往左右走，箭只会直飞'],['管打','离他近一点反而好打']]);say('drum',[['砸地','会震开一圈，退远一点'],['横扫','正面有鼓挡着，绕到背后打']]);say('hound',[['扑咬','往旁边躲，它落地以后会愣一下']]);
// ---------- poses
const P=o=>Object.assign({},G.POSE0,o),A=G.poseAim,K0=G.KIND,I=G.IDLE,R=G.RUN;
Object.assign(K0,{
 // the open hand goes out, the sword is kept back
 h:{A:P({w:[-.44,-.4,-.22],d:[-.5,-.1,-.85],lh:[.3,.16,.18],c:[-.08,.62,0],hr:[0,.3,0],hd:[0,-.8,0],h:[0,-.03,-.2],fw:1.1}),M:P({w:[-.46,-.4,-.2],d:[-.55,-.1,-.8],lh:[.12,.06,.5],c:[.12,.0,0],hd:[0,-.1,0],h:[0,-.1,.08],fw:1.3}),E:P({w:[-.46,-.36,-.26],d:[-.6,.0,-.8],lh:[.02,.02,.68],c:[.24,-.62,0],hr:[.05,-.25,0],hd:[-.1,.8,0],h:[0,-.16,.3],fw:1.7}),ro:0,arc:.5},
 // drawn from the hip: the whole body turns with it
 y:{A:P({w:[.2,-.36,.1],d:[.5,-.34,-.82],lh:[.22,-.42,.16],c:[.2,.92,.1],hr:[.05,.45,0],hd:[-.1,-1.2,0],h:[0,-.24,-.12],fw:1.7}),M:P({w:[-.02,-.2,.52],d:[.12,.08,1],lh:[.3,-.44,-.1],c:[.2,.1,0],h:[0,-.26,.1],fw:1.8}),E:P({w:[-.46,-.02,.2],d:[-.96,.3,.05],lh:[.32,-.46,-.24],c:[.14,-.9,-.1],hr:[.05,-.5,0],hd:[0,1.1,0],h:[0,-.28,.3],fw:2}),ro:-1.57,arc:1.4},
 // someone held up in the left hand, and the sword put through
 j:{A:P({w:[-.42,-.12,-.3],d:[.04,.06,1],lh:[.05,.2,.6],c:[-.04,-.4,0],hr:[0,-.1,0],hd:[.12,.4,0],h:[0,.02,.0],fw:.9}),M:P({w:[-.24,-.04,.2],d:[.02,.06,1],lh:[.05,.18,.6],c:[.04,-.1,0],hd:[.05,.1,0],h:[0,0,.05],fw:1}),E:P({w:[-.1,.0,.6],d:[.02,.04,1],lh:[.42,-.1,.42],c:[.14,.34,0],hd:[.05,-.3,0],h:[0,-.05,.14],fw:1.2}),ro:0,arc:.4},
 // a pellet bow: the left arm out, the right hand back to the ear
 d:{A:P({w:[-.34,-.02,-.12],d:[-.1,.98,-.1],lh:[.16,.04,.62],c:[-.04,-.55,0],hr:[0,-.15,0],hd:[0,.6,0],h:[0,-.02,-.08],fw:.9}),M:P({w:[-.4,.0,-.2],d:[-.15,.98,-.1],lh:[.16,.04,.64],c:[-.02,-.62,0],hd:[0,.65,0],h:[0,-.02,-.1],fw:1}),E:P({w:[-.46,-.06,-.28],d:[-.25,.95,-.1],lh:[.18,.02,.62],c:[.0,-.66,0],hd:[0,.68,0],h:[0,-.02,-.08],fw:1}),ro:0,arc:.4},
 // two fingers to the brow
 e:{A:P({w:[-.4,-.34,.08],d:[-.12,.98,.05],lh:[.04,.3,.24],c:[-.06,.18,0],hr:[0,.05,0],hd:[.2,-.16,0],h:[0,-.02,-.05],fw:.8}),M:P({w:[-.46,-.3,.02],d:[-.2,.97,.02],lh:[.3,.22,.34],c:[-.16,.3,0],hd:[-.12,-.2,0],h:[0,0,.02],fw:1}),E:P({w:[-.46,-.3,.02],d:[-.2,.97,.02],lh:[.42,.14,.34],c:[-.18,.4,0],hd:[-.06,-.3,0],h:[0,-.02,.05],fw:1}),ro:0,arc:.4}});

G.STANCE=P({w:[.17,-.4,.2],d:[.42,-.3,-.86],lh:[.23,-.42,.12],c:[.16,.5,.05],hr:[.03,.25,0],hd:[-.06,-.72,0],h:[0,-.15,-.06],fw:1.3});
G.BOW=P({w:[-.05,-.28,.4],d:[.05,.97,.1],lh:[.05,-.3,.42],c:[.62,0,0],hr:[.2,0,0],hd:[.3,0,0],h:[0,-.04,-.12],fw:.2});
G.SWGUARD=P({w:[-.12,-.22,.42],d:[.62,.76,.12],lh:[.18,.02,.42],c:[.02,.2,0],hd:[0,-.2,0],h:[0,-.1,-.12],fw:1.3});
G.CHOKE=P({h:[0,.02,-.06],hr:[-.1,0,0],c:[-.2,.05,.05],hd:[-.4,.1,.05],w:[-.4,-.5,-.12],d:[-.2,-.9,.1],lh:[.08,.02,.2],fw:.1});
I.rite=P({w:[-.27,-.52,.06],d:[-.3,-.72,.62],lh:[.1,-.44,-.17],c:[-.06,-.18,0],hd:[.06,.2,0],h:[0,.0,0],fw:.25});R.rite=P({w:[-.3,-.5,.0],d:[-.45,-.6,.5],lh:[.12,-.42,-.16],c:[.02,-.2,0],hd:[0,.2,0]});
I.san=P({w:[-.34,-.3,.12],d:[-.05,.99,.12],lh:[.12,-.46,.2],c:[.02,-.12,0],hd:[-.02,.14,0],h:[0,0,0],fw:.4});R.san=P({w:[-.4,-.36,.02],d:[-.42,.5,-.76],lh:[.4,-.34,.24],c:[.2,-.1,0],hd:[-.12,.1,0]});
I.para=P({w:[-.13,-.26,.26],d:[.03,1,.04],lh:[.1,-.46,.16],c:[.05,-.1,0],hd:[.12,.1,0],h:[0,0,0],fw:.15});R.para=P({w:[-.13,-.26,.28],d:[.02,.98,.16],lh:[.1,-.44,.16],c:[.1,-.1,0],hd:[.05,.1,0]});
G.UMBG=P({w:[-.05,-.24,.34],d:[.03,.2,1],lh:[.05,-.2,.4],c:[.1,-.12,0],hd:[-.04,.12,0],h:[0,-.1,-.08],fw:.9});
I.pole=P({w:[-.36,-.44,.14],d:[-.22,.78,.3],lh:[.3,-.3,.3],c:[.5,.05,0],hd:[-.28,0,0],h:[0,-.08,0],fw:.7});R.pole=P({w:[-.36,-.4,.08],d:[-.25,.7,-.4],lh:[.34,-.34,.24],c:[.56,0,0],hd:[-.3,0,0]});
Object.assign(G.POISE_REF,{});G.POISE_REF.push(['执伞人还刺',46],['衡的剑',30],['二郎劈闸',80]);
}
