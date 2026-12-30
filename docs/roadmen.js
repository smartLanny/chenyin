// The five who are still themselves: who they are, what they carry, and the things they keep round them
'use strict';
{
const T=THREE,{B,M,BR,W}=G.parts,{e,zs,horn,legs,arms,torso,coat,hY,head,strip,orb,orb2,feather}=G.sculpt,MO=G.MONSTERS,P=o=>Object.assign({},G.POSE0,o);
const HEMP=0xb5a27c,HEMP2=0x8f7e5e,INDI=0x46606f,INDI2=0x34495a,ROPE=0x8e7a52,WOODC=0x7a5a40,DARKW=0x4a3428,BAMB=0xa3935a,INK=0x1b181a,PAPER=0xd2c6a8,GREEN=0x4f7d64,OCH=0xa8883a,VERD=0x5f8a76,BZ=0x9a7a40,WHITE=0xc9c3b4;
const npc=o=>Object.assign({hp:100,po:100,sp:0,notes:0,noGrip:1,r:.42,npc:1,turn:4},o);
// a patch sewn over a worn place, its stitches showing. on the front or back of the chest
const patch=(K,x,y,z,w,h,c,s=1,tilt=0)=>{const C=Math.cos(tilt),S=Math.sin(tilt),q=(a,b,d=0)=>[x+(a*C-b*S),y+(a*S+b*C),z+s*d],o=w/2,u=h/2,cc=hex(c);const A=[q(-o,-u),q(o,-u*.9),q(o*.94,u),q(-o*.96,u*.94)];s>0?K.quad(...A,cc,M.cloth):K.quad(A[1],A[0],A[3],A[2],cc,M.cloth);for(let i=0;i<5;i++)for(const v of[-u,u])horn(K,[q(lerp(-o,o,(i+.3)/5),v*.92,.002),q(lerp(-o,o,(i+.6)/5),v*1.08,.003)],()=>.0016,0x2a2522,0,3,{j:0})};
// lines an old face has. kind: how far the corners of the eyes run, how deep the cheeks
const lines=(k=1,c=0x5a3a2c)=>(paint,stroke,cv)=>{for(const q of[-1,1]){for(let i=0;i<3;i++)stroke(cv(t=>[q*(.0485+t*.0125),.1295-.0045*i+(i-1)*-.0035*t],6),t=>.00042*k*(1-t*.6),c,.0012);stroke(cv(t=>[q*(.0165+.0135*Math.sin(t*1.6)),.083-.034*t],9),t=>.0006*k*Math.sin((.15+t*.8)*PI),c,.0010);stroke(cv(t=>[q*(.018+t*.024),.1205-.0035*Math.sin(t*PI)],8),t=>.0004*k,c,.0011)}for(let i=0;i<2;i++)stroke(cv(t=>[(t-.5)*.052,.176+i*.011+.0018*Math.sin(t*PI)],8),t=>.0004*k*Math.sin(t*PI),c,.0010)};
const beard=(K,y,r,n,l,c,c2,o={})=>{for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,a=u*(o.a||1.25),x=Math.sin(a)*.052*r*(o.w||1),z=.03+Math.cos(a)*.052*r,L=l*(1-.5*Math.abs(u)**1.6)*(.86+.24*hash2(i,7)),h=y+(.036+.034*u*u)*r;horn(K,[[x,h,z],[x*1.12,h-L*.34,z+.022*(1-Math.abs(u))+.006],[x*1.06+(hash2(i,3)-.5)*.014,h-L*.72,z+.014],[x*.9+(hash2(i,5)-.5)*.02,h-L,z-.004]],t=>(o.t||.0125)*(1-t*.9),i%3?c:c2,M.cloth,5,{flat:.55,j:.08})}};
const rope=(K,L,r,c=ROPE)=>horn(K,L,()=>r,c,M.cloth,6,{cap:0});
// the body of a sleeve that hangs from the wrist
const sleeve=(s,q,c,o={})=>{const d=s.d,sy=d.hip+d.wst+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl,x=q*d.shw,w=o.w||1;s.p(q>0?B.fL:B.fR,K=>{const b=K.single,n0=b.n;K.loft([e(wy-.085*w,.056*w,.125*w,-.075*w,x),e(wy-.01,.066*w,.104*w,-.045*w,x),e(wy+.09,.061,.078,-.02,x),e(wy+.17,.057,.064,-.008,x),e(ey-.04,.056,.060,0,x),e(ey+.03,.055,.058,0,x),e(ey+.10,.046,.048,0,x)],16,c,M.cloth,{jag:.05,fold:.06,g0:.62});if(o.trim!=null)K.loft([e(wy-.084*w,.059*w,.13*w,-.076*w,x),e(wy-.05*w,.062*w,.122*w,-.066*w,x)],16,o.trim,M.cloth,{jag:.04,fold:.06});
   /* the cuff is cut on a slant: it hangs behind the wrist and leaves the hand out in front */for(let i=n0;i<b.n;i++){const y0=b.p[i*3+1],k=smooth(wy+.09,wy-.08,y0);b.p[i*3+1]=y0+(b.p[i*3+2]+.02)*k*.62}},q>0?B.uL:B.uR,(a,yy)=>smooth(ey-.055,ey+.075,yy)*.92)};

// the shape of the trunk as torso() makes it: half width, half depth, centre at a height above the waist
const TP=[[-.1,.128,.1,0],[-.02,.122,.095,0],[.08,.138,.108,.004],[.2,.165,.128,.01],[.29,.176,.126,.006],[.36,.15,.104,0],[.42,.078,.07,0],[.47,.055,.056,0]];
const tor=(s,h,r)=>{const t=s.d.sh/.52,k=h>0?h/t:h;let i=0;while(i<TP.length-2&&k>TP[i+1][0])i++;const A=TP[i],C=TP[i+1],u=clamp((k-A[0])/(C[0]-A[0]));return[lerp(A[1],C[1],u)*r,lerp(A[2],C[2],u)*r,lerp(A[3],C[3],u)]};
const onT=(s,a,h,r,o=0)=>{const q=tor(s,h,r),Y=s.d.hip+s.d.wst;return[Math.cos(a)*(q[0]+o),Y+h,Math.sin(a)*(q[1]+o)+q[2]]};
const chW=(s)=>{const Y=s.d.hip+s.d.wst;return(x,yy)=>smooth(Y+.05,Y-.08,yy)*.6};
// a crossed collar that lies on the cloth, and whatever shows between its two sides
const collar=(s,r,c1,c2,o={})=>{const t=s.d.sh/.52,H=(o.hi||.435)*t,L=o.lo||.05,open=o.open||.5;s.p(B.ch,K=>{
   if(o.in!=null){const b=K.single,c=hex(o.in),n0=b.n,N=10,M2=8;for(let j=0;j<=N;j++)for(let i=0;i<=M2;i++){const v=j/N,h=lerp(L+.12,H+.03,v),g=lerp(.1,1.2,v*v)*open*1.7,a=PI/2+lerp(-g,g,i/M2),p=onT(s,a,h,r,.0035);b.v(...p,Math.cos(a),.2,Math.sin(a),...c.map(q=>q*lerp(.72,1,Math.abs(i/M2-.5)*2)),o.im??M.skin,0)}for(let j=0;j<N;j++)for(let i=0;i<M2;i++){const q=n0+j*(M2+1)+i;b.ix.push(q,q+M2+1,q+1,q+1,q+M2+1,q+M2+2)}}
   for(const q of[-1,1]){const P=[];for(let i=0;i<=12;i++){const u=i/12,h=lerp(H,L,Math.pow(u,.9)),a=PI/2-q*lerp(1.75,-(o.over??.62),Math.pow(u,.62));P.push(onT(s,a,h,r,.007+(q>0?.006:0)))}horn(K,P,u=>(o.w||.02)*lerp(.75,1,smooth(0,.3,u)),q>0?c1:c2,M.cloth,6,{flat:.3,up:[0,0,1]})}},B.hip,chW(s))};
const shoulder=(s,q,r,c,o={})=>{const d=s.d,sy=d.hip+d.wst+d.sh-.18,x=q*d.shw;s.p(q>0?B.uL:B.uR,K=>K.loft([e(sy-.1,.066*r,.07*r,0,x),e(sy-.03,.0735*r,.079*r,0,x),e(sy+.02,.071*r,.078*r,0,x-q*.004),e(sy+.052,.058*r,.068*r,0,x-q*.014),e(sy+.074,.034*r,.045*r,0,x-q*.026),e(sy+.082,.008,.01,0,x-q*.03)],14,c,o.mat??M.cloth,{fold:.03,fk:5}),B.ch,(a,yy)=>smooth(sy-.02,sy+.08,yy)*.55)};
const ear=(K,y,r,q,c,x=.074)=>K.loft([[q*x*r,y+.104*r,-.006,0,.012*r,0,0,0,.009*r],[q*(x+.007)*r,y+.106*r,-.009,0,.027*r,0,0,0,.0165*r],[q*(x+.0125)*r,y+.109*r,-.0135,0,.026*r,0,0,0,.0155*r],[q*(x+.0115)*r,y+.109*r,-.0135,0,.015*r,0,0,0,.008*r]],10,c,M.skin,{cap:3});
// hair drawn back from the brow: each lock thin at the root
const swept=(K,y,r,H,H2,o={})=>{const b=K.single,ch=hex(H),cl=hex(H2),NU=44,NV=12,n0=b.n,top=o.top||.29,tz=o.tz??-.026,q0=o.lo||.186;
  // hairline: a height for each angle, lower at the temples, a soft point in the middle
  const base=a=>{const f=Math.abs(angDiff(PI/2,a));return f<1.05?q0+.004*Math.cos(f*7)-.012*smooth(.55,1.05,f):f<1.5?lerp(q0-.014,.07,smooth(1.05,1.5,f)):lerp(.07,o.nape??.035,smooth(1.5,2.4,f))};
  const pt=(a,v)=>{const h0=base(a),e2=Math.sin(v*PI/2),h=h0+(top-h0)*(1-Math.pow(1-v,1.55)),c=Math.cos(a),q=Math.sin(a),cap=Math.sqrt(Math.max(0,1-Math.pow(clamp((h-.15)/(top-.15+.012)),2.1)));const g=.0032*Math.sin(a*23+v*2)*Math.sin(v*PI*.9+.12);const lft=.004+.007*Math.sin(Math.min(1,v*4)*PI/2);const w=(h<.15?lerp(.078,.0775,h/.15):.0775*Math.max(.12,cap))+lft+g,d=(h<.15?lerp(.066,.0965,smooth(.02,.15,h)):.0965*Math.max(.12,cap))+lft+g;return[c*w*r,y+h*r,q*d*r+lerp(-.006,tz,v*v)*1.0-(h<.12?.012*(1-h/.12):0)*(q<0?1:.2)]};
  for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++){const a=i/NU*TAU-PI/2,v=j/NV,p=pt(a,v),A=pt(a+.02,v),C=pt(a,Math.min(1,v+.02)),D=pt(a,Math.max(0,v-.02)),n=G.sculpt.nz(G.sculpt.cr([C[0]-D[0],C[1]-D[1],C[2]-D[2]],[A[0]-p[0],A[1]-p[1],A[2]-p[2]])),k=.5+.5*Math.sin(a*23+v*2),m=clamp(.25+.75*k)*lerp(.8,1,smooth(0,.25,v));b.v(...p,-n[0],-n[1],-n[2],lerp(cl[0],ch[0],m),lerp(cl[1],ch[1],m),lerp(cl[2],ch[2],m),M.cloth,0)}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const k=n0+j*(NU+1)+i;b.ix.push(k,k+NU+1,k+1,k+1,k+NU+1,k+NU+2)}};
const LOCK=w=>t=>w*(.12+.88*Math.sin(Math.min(1,t*1.7)*PI/2));

// ---------- 晌. strikes the watches of a night that does not end. a cock's tail in his hair, a gong on his back that is too big for him
W.stick=s=>{s.p(B.w,K=>{K.lathe(0,-.12,0,[[.011,0],[.014,.04],[.012,.34]],7,0x8c6a44,M.wood);K.lathe(0,.2,0,[[.012,0],[.026,.012],[.029,.045],[.024,.082],[.008,.094]],9,0x5b3b28,M.wood)});return{tip:.3,mid:.15,g2:-.1}};
const GR=.35;
const gong=(K,cy,z,r=GR,back=1)=>K.at(0,cy,z,0,()=>{const n0=K.single.n;K.lathe(0,0,0,[[.001,.034],[.055,.032],[.075,.012],[.2,.004],[r*.9,.0],[r,-.012],[r*1.015,-.05],[r*.97,-.052]],30,BZ,M.metal,{cap:false,j:.02});K.lathe(0,-.004,0,[[r*.96,-.048],[r*.88,-.012],[.001,-.006]],30,0x5c4a2a,M.metal,{cap:false});
  for(const[a,b]of[[.105,.111],[.235,.242],[.29,.294]])K.lathe(0,.006,0,[[a,0],[(a+b)/2,.004],[b,0]],30,0x54401f,M.metal,{cap:false,j:0});const b=K.single;for(let i=n0;i<b.n;i++){const y=b.p[i*3+1]-cy,zz=b.p[i*3+2]-z,ny=b.nr[i*4+1],nz=b.nr[i*4+2];b.p[i*3+1]=cy-zz*back;b.p[i*3+2]=z-y*back;b.nr[i*4+1]=-nz*back;b.nr[i*4+2]=-ny*back}if(back<0){}});
MO.shang=npc({n:'打更的晌',scale:1.09,wp:'stick',dim:{hip:.95,wst:.175,sh:.495,shw:.158,ul:.295,fl:.285,tl:.46,sl:.43,hw:.08,nk:.5},peel:.2,
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl,SK=0xa77e60;
  legs(s,0x57544a,0xa79a7a,.84,{cuff:0x57544a,strap:0x6e6246,boot:0x8a7448});
  torso(s,INDI,.84,{belt:0x7c6b46,bk:0x7c6b46});arms(s,INDI,SK,.8,{fore:SK,cuff:0});
  coat(s,INDI,.62,{fw:.225,fd:.205,gap:.16,gapb:.06,r:.9,jag:.13,fold:.10,fk:9,lining:INDI2,trim:HEMP2,tm:M.cloth,lw:.5});
  // the sleeves end where the cloth gave out
  for(const q of[1,-1])s.p(q>0?B.uL:B.uR,K=>K.loft([e(ey-.05,.062,.064,0,q*d.shw),e(ey+.03,.057,.062,0,q*d.shw),e(ey+.16,.056,.062,0,q*d.shw)],12,INDI,M.cloth,{jag:.12,fold:.08,g0:.6}),q>0?B.fL:B.fR,(a,yy)=>smooth(ey+.04,ey-.04,yy)*.5);
  // patches, crossed collar, a towel round the neck
  s.p(B.ch,K=>{patch(K,.078,Y+.1,.0905,.075,.07,OCH,1,.1);patch(K,-.075,Y+.17,.102,.06,.08,0x6f8276,1,-.14);patch(K,.06,Y+.2,-.115,.09,.08,HEMP2,-1,.1);
    for(const h of[0,1]){const L=[];for(let i=0;i<=16;i++){const a=i/16*TAU+.5;L.push([Math.cos(a)*(.079-.006*h),Y+.372+h*.026+.012*Math.sin(a*2+h),Math.sin(a)*(.075-.005*h)-.002])}horn(K,L,()=>.0235,h?0xb0a282:0x9c8f70,M.cloth,7,{flat:.8,cap:0})}strip(K,.045,Y+.375,.075,.2,.055,0xa89a7a,{a:.2,bend:.075,n:6});
    // the rope that carries the gong
    for(const q of[1,-1])rope(K,[onT(s,-PI/2+q*.6,.3,.84,.01),onT(s,q>0?.1:PI-.1,.355,.84,.012),onT(s,PI/2-q*.86,.32,.84,.012),onT(s,PI/2-q*.80,.2,.84,.012),onT(s,PI/2-q*.95,.08,.84,.012),onT(s,q>0?-.2:PI+.2,.02,.84,.012),onT(s,-PI/2+q*.7,.03,.84,.02)],.0115)},B.hip,(x,yy)=>smooth(Y+.05,Y-.08,yy)*.5);
  collar(s,.84,HEMP,0x9c8b68,{in:SK,w:.017});for(const q of[1,-1])shoulder(s,q,.84,INDI);
  // the short leg, tied between two canes
  s.p(B.sR,K=>{const x=-d.hw,k0=d.ank+.05,k1=d.ank+d.sl-.05;for(const[dx,dz]of[[-.066,.0],[.052,.03],[-.01,-.082]])horn(K,[[x+dx,k0-.06,dz],[x+dx*1.12,(k0+k1)/2,dz*1.12-.012],[x+dx*1.2,k1+.03,dz*1.2-.01]],()=>.0095,BAMB,M.wood,6);for(const h of[.1,.19,.28])K.loft([e(d.ank+h,.074,.086,-.016,x),e(d.ank+h+.03,.076,.088,-.016,x)],12,h===.19?0x8a7a54:HEMP,M.cloth,{fold:.03})});
  // the clapper: a block of old wood hollowed from one side, on a stub of a handle
  s.p(B.hL,K=>{const x=d.shw-.012,cy=wy-.088,W1=0x9a6c40;K.box(x,cy-.013,.03,.026,.026,.17,0x6e4a2c,M.wood,{j:0});
   const z0=.095,L=.20,w=.082,h=.092;K.box(x,cy-h/2,z0+L/2,w,h,L,W1,M.wood,{j:.03,tp:.94});K.box(x,cy-h/2-.004,z0+.012,w+.008,h+.008,.018,0x7a5230,M.wood,{j:0});K.box(x,cy-h/2-.004,z0+L-.012,w+.008,h+.008,.018,0x7a5230,M.wood,{j:0});/* the mouth it speaks from */K.box(x-w/2-.0005,cy-.010,z0+L/2,.004,.022,L*.72,0x140e0b,0,{j:0});K.box(x+w/2+.0005,cy-.010,z0+L/2,.004,.022,L*.72,0x140e0b,0,{j:0});K.lathe(x,cy+h/2-.003,z0+L*.55,[[.001,.0015],[.019,.0015],[.022,0]],10,0xc49a62,M.wood,{j:0});rope(K,[[x,cy,-.05],[x+.012,cy-.05,-.075],[x+.004,cy-.10,-.07]],.0045)});
  // a lamp at the hip: half the paper is gone
  s.p(B.hip,K=>{const x=.17,h=Y-.27;rope(K,[[.12,Y-.05,.06],[x,h+.13,.05]],.005);K.lathe(x,h-.06,.05,[[.026,0],[.046,.014],[.054,.055],[.046,.1],[.026,.114]],10,0xc98a48,M.glow,{cap:false,j:0});for(const v of[-.07,.05])K.lathe(x,h+v,.05,[[.03,0],[.034,.01],[.03,.02]],10,0x2c221c,M.wood,{j:0});for(let i=0;i<5;i++){const a=i/5*TAU;horn(K,[[x+Math.cos(a)*.032,h-.05,.05+Math.sin(a)*.032],[x+Math.cos(a)*.057,h-.004,.05+Math.sin(a)*.057],[x+Math.cos(a)*.032,h+.054,.05+Math.sin(a)*.032]],()=>.003,0x4a3828,M.wood,4)}},B.tL,()=>.3);
  head(s,SK,{lip:[.80,.62,.57],stub:.30,r:.9,jaw:.9,brow:0x2a221e,smile:.0062,wide:1.25,open:1.05,frown:-.7,mark(p,st,cv){lines(.9)(p,st,cv);}});
  s.p(B.hd,K=>{const r=.9,H=0x26211f;
    // hair scraped up and tied with a rag; it has not been washed for a while
    swept(K,y,r,H,0x3a3230,{top:.264,lo:.186});for(const q of[-1,1])ear(K,y,r,q,SK);
    for(const q of[-1,1])horn(K,[[q*.07*r,y+.19*r,.045],[q*.083*r,y+.13*r,.05],[q*.08*r,y+.06*r,.047]],[.007,.001],H,M.cloth,4,{flat:.5});
    K.lathe(0,y+.240*r,-.024,[[.026,0],[.033,.018],[.03,.05],[.012,.075]],9,H,M.cloth,{cap:true});K.lathe(0,y+.240*r,-.024,[[.029,0],[.036,.008],[.03,.02]],10,OCH,M.cloth,{cap:false});strip(K,.02,y+.246*r,-.049,.12,.022,OCH,{a:PI-.5,bend:.05,n:5});
    // the plume: long sickles from a cock's tail, dark with green in them
    const sick=(dx,l,w,c,k)=>{const L=[];for(let i=0;i<=9;i++){const t=i/9,a=lerp(1.35,-1.0,t);L.push([dx*(t*1.4+.1)*1.0+.012*Math.sin(t*4),y+.268*r+l*(.62*Math.sin(t*2.35)-.05*t),-.035-l*(.15*t+.72*t*t)])}horn(K,L,t=>w*(.18+1.05*Math.sin(Math.min(1,t*1.12)*PI*.86)),c,M.cloth,6,{flat:.16,up:[1,0,0],j:.1});horn(K,L,()=>.0022,k,M.bone,4)};
    sick(-.05,.44,.026,0x1d2b2a,0x6f6a58);sick(.0,.52,.03,0x1f4a44,0x7d765f);sick(.06,.38,.025,0x20302a,0x6f6a58);sick(.03,.27,.021,0x8f5a24,0x5a3a1c);sick(-.03,.24,.02,0xa87a30,0x5a3a1c)});
  s.p(B.x2,K=>{gong(K,Y+.1,-.2);for(const q of[-1,1])rope(K,[[q*.1,Y+.1+GR*.93,-.19],[q*.09,Y+.36,-.12]],.009)})},
 rig:()=>ShangRig});
// the gong is hung, not fixed: it knocks against him when he moves. g=1 brings it round to the front
const gQ=new T.Quaternion(),gE=new T.Euler(),gV=V3(),gW=V3();
class ShangRig extends G.Rig{extra(r,dt){const k=r.gf=damp(r.gf||0,r.gT||0,7,Math.max(dt,1e-4)),b=r.breath,sw=(r.gs||0);r.gs=damp(sw,0,1.6,dt);const w=Math.sin(b*1.7)*.012+Math.sin(b*9)*.10*sw;
  r.pos[17].set(0,.2,0).applyQuaternion(r.q[1]).add(r.pos[1]);r.q[17].copy(r.q[1]).multiply(gQ.setFromEuler(gE.set(w-.08,0,w*.6)));
  if(k>.002){/* held out to the left by its rope, face to the front */const d=r.d;gV.set(d.shw*.2,-.02,.44+Math.sin(b*9)*.05*sw).applyQuaternion(r.q[0]).add(r.pos[1]);gV.y=Math.max(gV.y,.55);r.pos[17].lerp(gV,k);gQ.setFromEuler(gE.set(w*1.2-.12,PI+.1,0));r.q[17].slerp(gQ,k)}}}

// ---------- 贾. three hundred years without a sale and never a spot on his robe
W.rule=s=>{s.p(B.w,K=>{const n=8;for(let i=0;i<n;i++)K.box(0,-.12+i*.06,0,.034,.06,.012,i%2?0xb08a52:0x9a7440,M.wood,{j:.03});for(let i=0;i<=n;i++)K.box(0,-.121+i*.06,.0062,.034,.004,.002,INK,0,{j:0});for(let i=0;i<n*4;i++)K.box(-.011,-.12+i*.015,.0062,.01,.0022,.002,INK,0,{j:0});K.box(0,-.135,0,.038,.018,.016,BR,M.metal,{j:0});K.box(0,.36,0,.038,.014,.016,BR,M.metal,{j:0})});return{tip:.4,mid:.2,g2:-.1}};
MO.jia=npc({n:'卖棺材的贾',scale:1.06,wp:'rule',dim:{hip:.9,wst:.195,sh:.5,shw:.185,ul:.285,fl:.265,tl:.43,sl:.41,hw:.1,nk:.485},peel:.1,
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl,SK=0xc39a78,C=0xa98634,C2=0x86682a,V=0x2b3a3a,TR=GREEN;
  legs(s,0x3a3430,0x2a2422,1.02,{cuff:0,strap:0x2a2422,boot:0x211d1e});torso(s,C,1.18,{belt:0x33302c,bk:0x6f9a80});arms(s,C,SK,1.02,{fore:C2,cuff:0});for(const q of[1,-1])sleeve(s,q,C,{w:1.22,trim:TR});
  // the belly comes first
  s.p(B.hip,K=>{K.loft([e(Y-.27,.16,.14,.0),e(Y-.18,.205,.2,.028),e(Y-.08,.212,.218,.04),e(Y+.02,.2,.198,.03),e(Y+.1,.178,.16,.012)],20,C,M.cloth,{fold:.012,fk:11});K.loft([e(Y-.115,.216,.222,.04),e(Y-.078,.219,.225,.041),e(Y-.065,.215,.22,.041)],20,0x33302c,M.skin);K.lathe(0,Y-.095,.262,[[.001,-.004],[.024,-.004],[.024,.006],[.001,.006]],10,0x6f9a80,M.bone,{j:0})},B.ch,(x,yy)=>smooth(Y-.02,Y+.1,yy)*.5);
  coat(s,C,.045,{fw:.345,fd:.34,gap:.045,gapb:.0,r:1.42,jag:.02,fold:.09,fk:9,lining:C2,trim:TR,tm:M.cloth,lw:.42,g0:.72,seg:26});
  // coins with square holes, woven round the hem
  s.p(B.hip,K=>{for(let i=0;i<13;i++){const a=i/13*TAU+.25;if(Math.abs(Math.sin(a)-1)<.04)continue;const h=.2+.0*i,t=(h-.045)/(Y-.095),k=Math.pow(1-t,.85),rx=lerp(.196,.345,k)*1.035,rz=lerp(.162,.34,k)*1.035,x=Math.cos(a)*rx,z=Math.sin(a)*rz-.02*k,L=[],ux=-Math.sin(a),uz=Math.cos(a);for(let j=0;j<=12;j++){const b=j/12*TAU;L.push([x+ux*Math.cos(b)*.042,h+Math.sin(b)*.042,z+uz*Math.cos(b)*.042])}horn(K,L,()=>.0042,TR,M.cloth,4,{cap:0});const S=[];for(let j=0;j<=4;j++){const b=j/4*TAU+PI/4;S.push([x+ux*Math.cos(b)*.019,h+Math.sin(b)*.019,z+uz*Math.cos(b)*.019])}horn(K,S,()=>.0032,TR,M.cloth,4,{cap:0})}},B.tL,(x,yy)=>x>0?.36*smooth(.9,.1,yy):0);
  // a dark waistcoat over it that no longer meets
  {const VS=[[-.14,.224,.226,.037],[-.08,.224,.229,.041],[.0,.214,.212,.034]];for(const h of[.1,.17,.24,.3,.35,.385]){const q=tor(s,h,1.18);VS.push([h,q[0]+.009,q[1]+.009,q[2]])}const gp=h=>lerp(.62,.95,smooth(.05,.38,h));for(const q of[1,-1])s.p(B.ch,K=>{const N=14,b=K.single,c=hex(V),n0=b.n;VS.forEach(([h,w,z,cz],j)=>{for(let i=0;i<=N;i++){const a=PI/2-q*lerp(gp(h),PI,i/N),k=.8+.2*Math.sin(i*1.7);b.v(Math.cos(a)*w,Y+h,Math.sin(a)*z+cz,Math.cos(a),0,Math.sin(a),c[0]*k,c[1]*k,c[2]*k,M.cloth,0)}});for(let j=0;j<VS.length-1;j++)for(let i=0;i<N;i++){const k=n0+j*(N+1)+i;q>0?b.ix.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2):b.ix.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}const L=VS.map(([h,w,z,cz])=>{const a=PI/2-q*gp(h);return[Math.cos(a)*(w+.002),Y+h,Math.sin(a)*(z+.002)+cz]});horn(K,L,()=>.0085,BR,M.cloth,5);const D=[];for(let i=0;i<=N;i++){const a=PI/2-q*lerp(gp(-.14),PI,i/N);D.push([Math.cos(a)*.226,Y-.14,Math.sin(a)*.228+.037])}horn(K,D,()=>.0075,BR,M.cloth,5)},B.hip,(x,yy)=>smooth(Y+.02,Y-.1,yy)*.7)}
  collar(s,1.18,TR,WHITE,{in:WHITE,im:M.cloth,w:.021,lo:.1,over:.4});for(const q of[1,-1])shoulder(s,q,1.05,C);
  // the abacus at his hip, and a string of money nobody took
  s.p(B.hip,K=>{K.at(.245,Y-.22,.07,PI/2-.35,()=>{K.box(0,-.11,0,.2,.018,.03,DARKW,M.wood,{j:0});K.box(0,.05,0,.2,.018,.03,DARKW,M.wood,{j:0});for(const q of[-1,1])K.box(q*.095,-.11,0,.016,.178,.03,DARKW,M.wood,{j:0});K.box(0,.0,0,.19,.01,.022,DARKW,M.wood,{j:0});for(let i=0;i<5;i++){const x=(i-2)*.036;K.box(x,-.1,0,.004,.16,.004,BR,M.metal,{j:0});for(let j=0;j<3;j++)K.lathe(x,-.094+j*.023+(i%3===j%2?.026:0),0,[[.004,0],[.0165,.0105],[.004,.021]],9,0x6a3a26,M.wood,{j:.05});K.lathe(x,.012+(i%2)*.016,0,[[.004,0],[.0165,.0105],[.004,.021]],9,0x6a3a26,M.wood,{j:.05})}});rope(K,[[.2,Y-.08,.1],[.245,Y-.15,.08]],.006);
    for(let i=0;i<11;i++)K.lathe(-.19+.004*Math.sin(i),Y-.17-i*.014,.13,[[.005,0],[.019,.001],[.019,.007],[.005,.008]],10,i%4?0x7d6a3c:VERD,M.metal,{cap:false,j:.1});rope(K,[[-.17,Y-.08,.14],[-.19,Y-.33,.13]],.0045,0x7a3a2a)},B.tL,(x,yy)=>x>0?.25:0);
  // round, shaved, and always pleased to see you. the eyes do not open for it
  head(s,SK,{lip:[.80,.60,.55],r:.98,jaw:1.16,brow:0x1a1615,smile:.0092,wide:1.35,shut:1,mark(p,st,cv){for(const q of[-1,1]){st(cv(t=>[q*(.0135+t*.036),.1262+.0068*Math.sin(t*PI)-.002*t]),t=>.0007+.0011*Math.sin(t*PI),0x140e0d,.0032);for(let i=0;i<2;i++)st(cv(t=>[q*(.050+t*.011),.127-.004*i-.003*t*i],5),t=>.0004,0x6a4330,.0012);st(cv(t=>[q*(.0185+.016*Math.sin(t*1.7)),.081-.030*t],9),t=>.0006*Math.sin((.15+t*.8)*PI),0x6a4330,.001)}}});
  s.p(B.hd,K=>{const r=.98,H=0x181517,h=hY(s);for(const q of[-1,1]){horn(K,[[q*.004,h+.0665*r,.1005],[q*.022,h+.063*r,.1005],[q*.04,h+.054*r,.094],[q*.056,h+.034*r,.088],[q*.062,h+.012*r,.092]],t=>.0042*(1-t*.86),0x1a1615,M.cloth,5,{flat:.6});ear(K,h,r,q,SK,.078)}
    horn(K,[[0,h+.016*r,.088],[.001,h-.012,.098],[.004,h-.05,.094]],[.0085,.0008],0x1a1615,M.cloth,5,{flat:.7});
    // the official's cap: soft gauze over a frame, two wings that hang. he was never an official
    K.loft([e(h+.166*r,.0855*r,.104*r,-.004),e(h+.2*r,.0885*r,.107*r,-.007),e(h+.236*r,.083*r,.1*r,-.012),e(h+.262*r,.066*r,.077*r,-.022)],18,H,M.cloth);K.loft([e(h+.245*r,.05,.04,-.052),e(h+.29*r,.058,.046,-.056),e(h+.345*r,.05,.044,-.05),e(h+.372*r,.026,.026,-.046),e(h+.378*r,.004,.004,-.046)],16,H,M.cloth,{cap:3});K.loft([e(h+.164*r,.0872*r,.106*r,-.004),e(h+.182*r,.0905*r,.109*r,-.005)],18,0x2b2626,M.cloth);K.lathe(0,h+.178*r,.105,[[.001,-.012],[.011,-.012],[.011,.004],[.001,.008]],10,0x7fae92,M.bone,{j:0});
    for(const q of[-1,1]){const L=[[q*.03,h+.25*r,-.1],[q*.075,h+.245*r,-.125],[q*.115,h+.17*r,-.13],[q*.125,h+.06*r,-.115]];horn(K,L,t=>.013+.012*Math.sin(t*PI*.8),H,M.cloth,6,{flat:.14,up:[0,0,1]})}});
  // rings on a hand that has never held a plane for long
  s.p(B.hL,K=>{for(const q of[0,1])K.lathe(d.shw-.012,wy-.088,-.018+q*.024,[[.0125,0],[.0155,.004],[.0125,.008]],8,q?0x7fae92:BR,M.metal,{cap:false,j:0})})}});

// ---------- 补名册的人. silver hair full of brushes, sleeves tied back, ink to the elbow that has stopped coming off
W.brush=s=>{s.p(B.w,K=>{K.lathe(0,-.11,0,[[.006,0],[.0085,.01],[.0082,.27],[.0095,.28]],8,0xb59d62,M.wood);K.lathe(0,-.212,0,[[.0005,0],[.0075,.035],[.0115,.072],[.0095,.104]],9,0x171315,M.cloth,{cap:false});K.lathe(0,-.112,0,[[.0105,0],[.0105,.016]],8,0x3a5a78,M.wood,{cap:false});K.lathe(0,.17,0,[[.0095,0],[.0115,.012],[.004,.02]],8,0x3a2a22,M.wood)});return{tip:.06,mid:.03,g2:-.1}};
MO.shan=npc({n:'补名册的人',scale:1.05,wp:'brush',dim:{hip:.93,wst:.18,sh:.485,shw:.152,ul:.275,fl:.26,tl:.45,sl:.42,hw:.078,nk:.475},peel:.14,
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl,SK=0xc7a78c,C=0x6b7d82,C2=0x4d5d64,IN=0xb8ad94;
  legs(s,C2,0x9c917a,.8,{cuff:0,strap:0x9c917a,boot:0x2a2628});torso(s,IN,.82,{belt:0x3a4348,bk:0x8a7a4a});arms(s,C,0x54443b,.76,{fore:SK,cuff:0});
  coat(s,IN,.02,{fw:.29,fd:.3,gap:.02,gapb:.0,r:.84,jag:.03,fold:.10,fk:11,lw:.62,g0:.7,seg:26});coat(s,C,.09,{fw:.31,fd:.33,gap:.36,gapb:.02,r:.9,jag:.05,fold:.11,fk:9,lining:C2,trim:0x39454a,tm:M.cloth,lw:.58,g0:.66,seg:26});
  // outer robe: closed left over right, broad dark band
  s.p(B.ch,K=>{K.loft([e(Y-.1,.118,.1,.0),e(Y,.111,.092,.002),e(Y+.1,.12,.1,.006),e(Y+.2,.141,.113,.008),e(Y+.29,.147,.106,.002),e(Y+.35,.118,.084,-.004),e(Y+.385,.07,.06,-.008)],18,C,M.cloth,{a0:PI*.63,a1:PI*2.37,g0:.75});
    // the cord that keeps the sleeves out of the ink, crossed behind
    for(const q of[-1,1])rope(K,[[q*.02,Y+.24,-.118],[q*.13,Y+.34,-.05],[q*.155,Y+.28,.05],[q*.142,Y+.13,.03],[q*.09,Y+.12,-.1],[-q*.02,Y+.24,-.12]],.0085,0x9a7a44);
    // slips pinned where she can find them: names still to be done
    for(const[x,h,a,l]of[[.086,Y+.2,.16,.11],[.1,Y+.12,.26,.08],[-.093,Y+.175,-.2,.1]])K.at(x,h,.112,a,()=>{K.box(0,-l,0,.03,l,.003,PAPER,M.cloth,{j:.05});for(let i=0;i<3;i++)K.box(0,-l*.25-i*l*.24,.0022,.014,.012,.002,INK,0,{j:0})})},B.hip,(x,yy)=>smooth(Y+.05,Y-.09,yy)*.6);
  collar(s,.875,0x39454a,0x39454a,{in:0xcdc3ad,w:.021,lo:-.02,over:.9,open:.42});collar(s,.85,WHITE,WHITE,{w:.014,lo:.17,over:.25,hi:.445});for(const q of[1,-1])shoulder(s,q,.82,C);
  // tied-up sleeves: a bundle above each elbow
  for(const q of[1,-1]){const x=q*d.shw;s.p(q>0?B.uL:B.uR,K=>K.loft([e(ey-.02,.058,.075,-.02,x),e(ey+.03,.074,.094,-.026,x),e(ey+.1,.071,.086,-.018,x),e(ey+.19,.06,.066,-.004,x),e(sy+.02,.057,.062,0,x)],14,C,M.cloth,{fold:.09,fk:6,jag:.1,g0:.62}),q>0?B.fL:B.fR,(a,yy)=>smooth(ey+.03,ey-.04,yy)*.4);
   // what the ink has done: solid at the fingers, broken higher up
   s.p(q>0?B.fL:B.fR,K=>{for(let i=0;i<11;i++){const a=i/11*TAU,h=.06+.14*hash2(i,q+4);horn(K,[[x+Math.cos(a)*.0265,wy-.005,Math.sin(a)*.0235],[x+Math.cos(a)*.0312,wy+h*.5,Math.sin(a)*.0295+.001],[x+Math.cos(a+.2)*.0338,wy+h,Math.sin(a+.2)*.034+.002]],t=>.0092*(1-t*.9),INK,M.skin,5,{flat:.3})}})}
  // a round of clear stone on a ribbon, for the small characters
  s.p(B.ch,K=>{rope(K,[[-.05,Y+.36,.045],[-.03,Y+.2,.125],[.01,Y+.09,.13],[.04,Y+.2,.125],[.052,Y+.36,.045]],.003,0x2a2628);const L=[];for(let i=0;i<=16;i++){const a=i/16*TAU;L.push([.01+Math.cos(a)*.026,Y+.062+Math.sin(a)*.026,.134])}horn(K,L,()=>.0038,BR,M.metal,5,{cap:0});K.lathe(.01,Y+.062,.134,[[.001,-.0],[.001,.0]],4,WHITE,M.bone,{cap:false});K.quad([-.012,Y+.044,.1335],[.032,Y+.044,.1335],[.032,Y+.08,.1335],[-.012,Y+.08,.1335],hex(0xb9c7c4),M.metal)});
  head(s,SK,{r:.88,jaw:.92,brow:0x8d8a86,open:.8,smile:.0006,lip:[.78,.60,.57],mark:lines(.65,0x7a5a48)});
  s.p(B.hd,K=>{const r=.88,H=0xaaa7a4,H2=0x8b8987;swept(K,y,r,H,0x7f7c7b,{top:.268,lo:.184,tz:-.036,nape:.02});for(const q of[-1,1])ear(K,y,r,q,SK);
    for(const q of[-1,1]){horn(K,[[q*.066*r,y+.19*r,.058],[q*.083*r,y+.13*r,.05],[q*.086*r,y+.06*r,.028],[q*.08*r,y+.02*r,.012]],[.0085,.0016],H,M.cloth,5,{flat:.5});horn(K,[[q*.05*r,y+.205*r,.068],[q*.078*r,y+.12*r,.066],[q*.074*r,y+.0*r,.062],[q*.068*r,y-.07*r,.058]],[.0045,.0006],H,M.cloth,4)}
    // the knot, and everything she has stuck in it
    const kx=-.0,ky=y+.272*r,kz=-.045;K.loft([e(ky-.03,.036,.034,kz),e(ky+.0,.052,.048,kz-.004),e(ky+.035,.05,.046,kz-.008),e(ky+.062,.03,.028,kz-.008),e(ky+.07,.006,.006,kz-.008)],14,H,M.cloth,{cap:3,fold:.06,fk:7});for(let i=0;i<3;i++){const L=[];for(let j=0;j<=10;j++){const a=j/10*TAU;L.push([Math.cos(a)*.05,ky+.006+.016*i+Math.sin(a+i*2)*.013,kz-.005+Math.sin(a)*.046])}horn(K,L,()=>.0085,i%2?H2:H,M.cloth,5,{cap:0,flat:.7})}
    const pin=(a,t,l,c,tip)=>{const dx=Math.cos(a)*Math.cos(t),dz=Math.sin(a)*Math.cos(t),dy=Math.sin(t),o=[kx,ky+.012,kz-.004],p=u=>[o[0]+dx*u,o[1]+dy*u,o[2]+dz*u];horn(K,[p(-l*.45),p(l*.62)],()=>.0046,c,M.wood,6);if(tip){horn(K,[p(l*.6),p(l*.68),p(l*.76),p(l*.92)],t=>[.0055,.0082,.007,.0006][Math.round(t*3)],0x1a1618,M.cloth,6)}else horn(K,[p(l*.6),p(l*.66)],()=>.007,0x3a2a22,M.wood,6)};pin(.35,.32,.21,0x9a8a5a,1);pin(2.75,.5,.2,0x7a4a34,1);pin(-1.2,.75,.17,0x3d5a50,0)})}});

// ---------- 铸钟匠. the metal has begun to climb his arms. he talks low, because of the child
W.palmbell=s=>{s.p(B.w,K=>{K.lathe(0,-.115,0,[[.052,0],[.054,.006],[.045,.022],[.038,.05],[.034,.078],[.022,.096],[.004,.102]],16,BZ,M.metal,{cap:false});K.lathe(0,-.112,0,[[.048,0],[.036,.03],[.001,.09]],14,0x2a2118,M.metal,{cap:false});for(const h of[-.1,-.062])K.lathe(0,h,0,[[h<-.08?.05:.041,0],[h<-.08?.054:.044,.003],[h<-.08?.049:.04,.007]],16,0x5a4524,M.metal,{cap:false,j:0});const L=[];for(let i=0;i<=8;i++){const a=i/8*PI;L.push([Math.cos(a)*.014,-.014+Math.sin(a)*.022,0])}horn(K,L,()=>.0045,0x5a4524,M.metal,5)});return{tip:.02,mid:.0,g2:-.1}};
MO.zhuz=npc({n:'铸钟匠',scale:1.2,wp:'palmbell',dim:{hip:.94,wst:.2,sh:.56,shw:.25,ul:.32,fl:.31,tl:.45,sl:.43,hw:.12,nk:.5},peel:.16,
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl,SK=0x9a7055,AP=0x54382a;
  legs(s,0x4a4640,0x3a322c,1.24,{cuff:0x54483a,strap:0x2f2620,boot:0x2f2622});torso(s,0x8d7d62,1.32,{belt:0x33261e});arms(s,SK,0x7c7a62,1.28,{mat:M.skin,cuff:0x4a3426,trim:0x6b5636});coat(s,0x8d7d62,.6,{fw:.34,fd:.31,gap:.7,gapb:.05,r:1.3,jag:.12,fold:.09,g0:.6});
  // sleeves torn off at the shoulder
  for(const q of[1,-1])s.p(q>0?B.uL:B.uR,K=>K.loft([e(sy-.09,.096,.104,0,q*d.shw),e(sy-.02,.1,.108,0,q*d.shw*.99),e(sy+.05,.082,.094,0,q*d.shw*.93)],13,0x8d7d62,M.cloth,{jag:.2,fold:.07,g0:.6}),B.ch,()=>.3);
  collar(s,1.32,0x6f6049,0x7d6d52,{in:SK,w:.024,lo:.16,over:.2,open:.62});for(const q of[1,-1])shoulder(s,q,1.3,0x8d7d62);
  // the apron, scorched, with a pocket for the small tools
  s.p(B.ch,K=>{K.loft([[0,Y-.1,.158,.15,0,0,0,.0,.012],[0,Y+.05,.166,.152,0,0,0,0,.012],[0,Y+.2,.182,.135,0,0,0,0,.012],[0,Y+.3,.17,.1,0,0,0,0,.012]],14,AP,M.skin,{a0:0,a1:PI});for(const q of[-1,1])horn(K,[[q*.095,Y+.29,.176],[q*.125,Y+.4,.07],[q*.09,Y+.43,-.06],[-q*.03,Y+.27,-.18]],()=>.014,0x33261e,M.skin,5,{flat:.4})},B.hip,(x,yy)=>smooth(Y+.05,Y-.08,yy)*.6);
  s.p(B.hip,K=>{const sec=[];for(let i=0;i<=6;i++){const t=i/6;sec.push([0,Y-.06-t*.56,.165+.075*t,.15+.045*t,0,0,0,0,.02+.02*t])}K.loft(sec,16,AP,M.skin,{a0:0,a1:PI,jag:.05,g1:.75});K.box(.07,Y-.26,.212,.11,.1,.02,0x3e2a20,M.skin,{j:0});for(const[x,h,c]of[[.04,.09,0x6d747c],[.07,.12,WOODC],[.1,.08,0x6d747c]])K.box(x,Y-.2,.212,.014,h,.012,c,M.metal,{j:0})},B.tL,(x,yy)=>smooth(Y-.12,.5,yy)*.45*smooth(-.1,.12,x));s.p(B.hip,K=>{K.lathe(-.2,Y-.36,.1,[[.016,0],[.018,.04],[.016,.3]],8,WOODC,M.wood);K.box(-.2,Y-.1,.1,.06,.07,.14,0x5a616a,M.metal,{j:0})},B.tR,()=>.35);
  // green metal creeping up from the hands
  for(const q of[1,-1]){const x=q*d.shw;s.p(q>0?B.fL:B.fR,K=>{for(let i=0;i<13;i++){const a=i/13*TAU,h=.1+.2*hash2(i,q+9);horn(K,[[x+Math.cos(a)*.044,wy-.01,Math.sin(a)*.038],[x+Math.cos(a)*.0505,wy+h*.5,Math.sin(a)*.052+.002],[x+Math.cos(a+.15)*.0555,wy+h,Math.sin(a+.15)*.0585+.002]],t=>.0175*(1-t*.88),i%3?VERD:0x7fa28a,M.metal,5,{flat:.22})}});}
  head(s,SK,{lip:[.8,.62,.57],r:1.02,jaw:1.08,brow:0x8a857c,frown:1.6,open:.72,mark:lines(1.25,0x4a2e22)});
  s.p(B.hd,K=>{const r=1.02,H=0x8f8a80,H2=0x6b675f;beard(K,y,r,17,.23,H,H2,{t:.0155,a:1.4,w:1.12});for(const q of[-1,1]){horn(K,[[q*.004,y+.069*r,.103],[q*.026,y+.063*r,.1],[q*.046,y+.04*r,.086],[q*.05,y+.0,.08]],[.0095,.003],H,M.cloth,5,{flat:.6});for(let i=0;i<4;i++)horn(K,[[q*.076*r,y+(.165-.02*i)*r,.022-.012*i],[q*.086*r,y+(.1-.02*i)*r,.03-.012*i],[q*.072*r,y+(.035-.01*i)*r,.045-.012*i]],[.012,.004],i%2?H:H2,M.cloth,5,{flat:.5})}
    // a hemp cloth tied over a bare skull
    K.loft([e(y+.165*r,.0855*r,.105*r,-.004),e(y+.205*r,.085*r,.103*r,-.008),e(y+.25*r,.065*r,.08*r,-.012),e(y+.28*r,.02*r,.026*r,-.014)],16,0xa39880,M.cloth,{cap:3,fold:.03,fk:6});const L=[];for(let i=0;i<=16;i++){const a=i/16*TAU;L.push([Math.cos(a)*.087*r,y+.172*r+.007*Math.sin(a*2),Math.sin(a)*.107*r-.004])}horn(K,L,()=>.0145,0x8d8169,M.cloth,6,{cap:0,flat:.7});for(const q of[-1,1])strip(K,q*.02,y+.175*r,-.108,.15,.04,0x8d8169,{a:PI+q*.35,bend:.06,n:5})})}});

// ---------- 老船工. brought five over and none back. straw cape, bare feet, one long pole
W.pole2=s=>{s.p(B.w,K=>{const n=9;for(let i=0;i<n;i++){const y0=-1.05+i*.27;K.lathe(0,y0,0,[[.0175,0],[.0158,.02],[.0155,.24],[.0175,.265]],8,i%2?BAMB:0x958650,M.wood,{cap:false});K.lathe(0,y0-.006,0,[[.0178,0],[.0205,.006],[.0178,.012]],8,0x6e6238,M.wood,{cap:false})}K.lathe(0,1.37,0,[[.02,0],[.022,.05],[.004,.17]],8,0x5a616a,M.metal);const L=[];for(let i=0;i<=8;i++){const a=-.5+i/8*3.6;L.push([Math.sin(a)*.05+.02,1.36+.05-Math.cos(a)*.05,0])}horn(K,L,[.011,.004],0x5a616a,M.metal,5)});return{tip:1.5,mid:.6,g2:-.5}};
MO.lao=npc({n:'老船工',scale:1.05,wp:'pole2',dim:{hip:.92,wst:.175,sh:.5,shw:.168,ul:.29,fl:.28,tl:.445,sl:.415,hw:.085,nk:.49},peel:.2,
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18,SK=0x8a674e;
  legs(s,0x4c5450,SK,.8,{cuff:0,strap:SK,boot:SK});torso(s,0x59655f,.86,{belt:0x7c6b46,bk:0x7c6b46});arms(s,0x59655f,SK,.78,{fore:SK,cuff:0});coat(s,0x4c5450,.56,{fw:.23,fd:.2,gap:.2,gapb:.06,r:.88,jag:.2,fold:.1,g0:.6});
  for(const q of[1,-1])s.p(q>0?B.tL:B.tR,K=>{const x=q*d.hw,k=d.hip-.03-d.tl;K.loft([e(k+.02,.085,.092,0,x),e(k+.08,.082,.092,0,x),e(k+.22,.084,.092,0,x)],12,0x4c5450,M.cloth,{jag:.16,fold:.08,g0:.6})});
  collar(s,.86,0x3f4a45,0x3f4a45,{in:SK,w:.016,lo:.05,open:.6});for(const q of[1,-1])shoulder(s,q,.84,0x59655f);
  // three tiers of straw, open in front
  s.p(B.ch,K=>{const rn=RNG(9);[[Y+.17,.17,Y-.24,.32,44],[Y+.3,.155,Y-.03,.31,42],[Y+.39,.08,Y+.15,.255,34]].forEach(([y0,r0,y1,r1,n],t)=>{for(let i=0;i<n;i++){const a=PI/2+(i+.5)/n*TAU,f=Math.abs(angDiff(PI/2,a));if(f<[.7,.55,.3][t])continue;const j=rn()*.1-.02,k=.8+.2*Math.abs(Math.cos(a)),l=.62+rn()*.5,h=(rn()<.35?hex(0x6f6238):hex(0x968250)).map(v=>v*l),c=Math.cos(a),q=Math.sin(a)*k;horn(K,[[c*r0,y0,q*r0],[c*lerp(r0,r1,.62),lerp(y0,y1,.4),q*lerp(r0,r1,.62)],[c*(r1+j*.2),y1-j,q*(r1+j*.2)]],t=>.021*(1-.62*t),(h[0]*255<<16)|(h[1]*255<<8)|(h[2]*255),M.cloth,4,{flat:.45,cap:0,j:.06})}});K.lathe(0,Y+.355,0,[[.088,0],[.106,.028],[.09,.06]],12,0x6f6146,M.cloth,{cap:false})});
  // the hat hangs on his back; there is no rain left to keep off
  s.p(B.ch,K=>{K.at(0,Y+.14,-.27,0,()=>{const n0=K.single.n;K.lathe(0,0,0,[[.3,0],[.302,.008],[.2,.075],[.09,.145],[.012,.18]],26,0x9a8450,M.cloth,{cap:false,j:.12});for(const[r,h]of[[.297,.004],[.2,.077],[.1,.139]]){const L=[];for(let i=0;i<=22;i++){const a=i/22*TAU;L.push([Math.cos(a)*r,h+.004,Math.sin(a)*r])}horn(K,L,()=>.0055,0x5e4f2e,M.wood,4,{cap:0})}for(let i=0;i<14;i++){const a=i/14*TAU;horn(K,[[Math.cos(a)*.3,.006,Math.sin(a)*.3],[Math.cos(a)*.2,.081,Math.sin(a)*.2],[Math.cos(a)*.02,.182,Math.sin(a)*.02]],()=>.003,0x6e5e38,M.wood,3)}
     const b=K.single,cy=Y+.14,cz=-.27;for(let i=n0;i<b.n;i++){const Yy=b.p[i*3+1]-cy,Z=b.p[i*3+2]-cz,ny=b.nr[i*4+1],nz=b.nr[i*4+2],t=1.38,c=Math.cos(t),q=Math.sin(t);b.p[i*3+1]=cy+Yy*c+Z*q;b.p[i*3+2]=cz-Yy*q+Z*c;b.nr[i*4+1]=ny*c+nz*q;b.nr[i*4+2]=-ny*q+nz*c}});for(const q of[-1,1])rope(K,[[q*.1,Y+.3,-.22],[q*.075,Y+.36,-.05],[q*.05,Y+.33,.07],[0,Y+.27,.11]],.005,0x4a3a2a)});
  // a rope at the belt with a knot for each one he brought
  s.p(B.hip,K=>{const L=[[-.1,Y-.04,.1],[-.13,Y-.16,.125],[-.135,Y-.32,.13],[-.12,Y-.46,.125]];rope(K,L,.0085,0x9a8558);for(let i=0;i<5;i++){const h=Y-.13-i*.066,x=-.128-.006*Math.sin(i),z=.122+.003*i;for(let j=0;j<2;j++){const Q=[];for(let k=0;k<=8;k++){const a=k/8*TAU;Q.push([x+Math.cos(a)*.0165,h+(j-.5)*.013+Math.sin(a+j*2)*.008,z+Math.sin(a)*.0165])}rope(K,Q,.0085,j?0x8a764a:0xa08c5e)}}},B.tR,()=>.4);
  head(s,SK,{lip:[.8,.62,.57],r:.9,jaw:.86,brow:0xa8a49a,frown:.4,open:.62,smile:.002,mark:lines(1.5,0x40281c)});
  s.p(B.hd,K=>{const r=.9,H=0xb9b5aa,H2=0x98948a;beard(K,y,r,13,.34,H,H2,{t:.0115,a:1.05,w:.85});for(const q of[-1,1]){horn(K,[[q*.004,y+.068*r,.1],[q*.024,y+.062*r,.099],[q*.044,y+.036*r,.09],[q*.05,y-.05*r,.088]],[.006,.0008],H,M.cloth,5,{flat:.6});horn(K,[[q*.02*r,y+.1485*r,.0985],[q*.04*r,y+.1535*r,.0885],[q*.06*r,y+.146*r,.074],[q*.074*r,y+.125*r,.066]],[.0052,.0008],H,M.cloth,4)}
    swept(K,y,r,H,0x8d897f,{top:.264,lo:.198,tz:-.02,nape:.06});for(const q of[-1,1])ear(K,y,r,q,SK);K.lathe(0,y+.248*r,-.02,[[.02,0],[.029,.014],[.026,.036],[.008,.05]],9,H,M.cloth,{cap:true});horn(K,[[-.07,y+.272*r,-.022],[.07,y+.278*r,-.018]],[.0045,.003],0x5a4430,M.wood,5)})}});

// ---------- how each of them stands
const I=G.IDLE;
I.stick=P({w:[-.05,-.27,.36],d:[.55,.62,.35],lh:[.15,-.33,.36],c:[.15,-.06,.05],hd:[-.12,.05,-.07],h:[.035,-.035,0],hr:[0,-.04,-.055],fw:.3});
I.rule=P({w:[-.17,-.27,.3],d:[.42,.82,.2],lh:[.13,-.35,.31],c:[.06,-.12,0],hd:[.02,.12,.05],h:[0,-.02,0],hr:[-.05,-.05,0],fw:.3});
I.brush=P({w:[-.05,-.31,.40],d:[-.16,.92,-.32],lh:[.17,-.38,.38],c:[.24,-.04,0],hd:[.2,0,0],h:[0,-.44,-.02],hr:[.06,0,0],sz:.36,fw:.12});
I.palmbell=P({w:[-.05,-.30,.42],d:[.10,.98,.05],lh:[.25,-.47,.36],c:[.30,.10,0],hd:[.12,.1,0],h:[0,-.45,-.03],hr:[.08,0,0],sz:.33,fw:.25});
I.pole2=P({w:[-.27,-.2,.27],d:[.07,.98,.06],lh:[.02,-.44,.32],c:[.24,-.16,0],hd:[-.2,.1,0],h:[0,-.05,0],hr:[.04,-.08,0],fw:.45});
G.ROADP={npc,P,pose:{}};
}
