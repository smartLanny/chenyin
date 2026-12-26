// 呼名者·皋, the body. when someone dies a man goes up on the roof and calls the name three times to the north. he went up, and nobody told him to stop.
// a robe the colour of high air, plucked feathers sewn on in the hope of being let up, eight drums on a hoop behind him, a hammer and a wedge
'use strict';
{
const T=THREE,{B,M,W}=G.parts,{e,zs,horn,legs,arms,torso,coat,head,hY,strip,orb2}=G.sculpt,MO=G.MONSTERS,plume=G.plume;
const AZ=0x2a3c50,AZ2=0x1c2a3a,AZ3=0x86a6b8,LIME=0xe6dfcc,LIME2=0xc6bca2,OX=0x6b3324,LAC=0x3a1f1a,GILT=0xb08a45,DGILT=0x7d602f,HAIR=0xe9e4d6,HAIR2=0xbdb6a6,SKIN=0xb39a7c,INK=0x14100f,HEMP=0xa9a08c,VER=0x4f7a6a;
const nv=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
// ---------- the hammer: a bronze drum's end to strike with, a bird's beak behind it to split
W.zhui=s=>{s.p(B.w,K=>{
    horn(K,[[0,-.72,0],[0,-.1,.004],[0,.5,.002],[0,1.18,0]],t=>.0225-.002*t,0x4a2f22,M.wood,8);K.lathe(0,-.80,0,[[.004,-.05],[.02,-.02],[.036,.0],[.036,.06],[.026,.10]],9,GILT,M.metal,{cap:false});
    for(const y0 of[-.50,-.06,.30])for(let i=0;i<9;i++)K.lathe(0,y0+i*.026,0,[[.0225,0],[.0285,.01],[.0225,.022]],8,i%5===4?GILT:HEMP,M.cloth,{cap:false});
    // the head lies across the haft, along z
    K.loft([zs(-.10,.075,.075,1.12),zs(-.07,.098,.098,1.12),zs(.02,.090,.090,1.12),zs(.15,.092,.092,1.12),zs(.24,.112,.112,1.12),zs(.27,.128,.128,1.12),zs(.315,.128,.128,1.12),zs(.325,.110,.110,1.12)],16,0x5d6a58,M.metal,{cap:3});
    for(const z of[-.055,.045,.13,.262,.318]){const L=[],r=z>.25?.131:z<0?.100:.095;for(let i=0;i<=18;i++){const a=i/18*TAU;L.push([Math.cos(a)*r,1.12+Math.sin(a)*r,z])}horn(K,L,()=>.0085,GILT,M.metal,5,{cap:0,j:0})}
    for(let i=0;i<14;i++){const a=i/14*TAU;orb2(K,Math.cos(a)*.121,1.12+Math.sin(a)*.121,.292,.0125,GILT)}
    // cloud and thunder: squared spirals round the barrel
    for(let i=0;i<6;i++){const a0=i/6*TAU,q=(u,v)=>[Math.cos(a0+u)*.0965,1.12+Math.sin(a0+u)*.0965,.088+v];horn(K,[q(-.30,-.030),q(.30,-.030),q(.30,.030),q(-.16,.030),q(-.16,-.008),q(.14,-.008)],()=>.0052,VER,M.metal,4)}
    // the beak
    K.loft([zs(-.08,.070,.082,1.12),zs(-.16,.048,.070,1.13),zs(-.26,.028,.048,1.125),zs(-.36,.014,.028,1.095),zs(-.43,.004,.010,1.045)],10,0x8a8f88,M.metal,{cap:3});for(const q of[-1,1]){orb2(K,q*.052,1.155,-.135,.016,GILT);horn(K,[[q*.05,1.10,-.10],[q*.036,1.10,-.2],[q*.016,1.075,-.33]],[.007,.002],GILT,M.metal,4)}
    for(let i=0;i<4;i++)plume(K,[0,1.215,.02-.04*i],[0,.55+.1*i,-1],[1,0,0],.20-.02*i,.030,i%2?AZ:LIME,{n:4,q:1,bend:.0});
    K.loft([e(1.20,.045,.055),e(1.245,.036,.046),e(1.27,.012,.016)],9,GILT,M.metal,{cap:3});
    for(let i=0;i<2;i++)strip(K,(i?-.02:.02),1.0,-.02,.42+.12*i,.036,i?LIME2:AZ3,{a:i?.4:2.7,bend:.10,n:5,ink:1})});
  return{tip:1.36,mid:.78,g2:-.44}};
const NB=27,RING=18,DR=19,R0=.50,CY=.40,CZ=-.275,da=i=>i/8*TAU+PI/8;
MO.feng={n:'呼名者·皋',boss:1,turn:5.5,bones:NB,rig:()=>G.FengRig,cls:'Feng',dim:{hip:1.10,wst:.21,sh:.57,shw:.232,ul:.345,fl:.335,tl:.53,sl:.51,hw:.10,nk:.55},wp:'zhui',hp:2250,po:320,sp:2.7,notes:460,scale:1.42,noGrip:1,r:.62,peel:.12,
 cape:[{w:.24,h:.98,cols:5,rows:10,flare:1.7,b:2,top:[0,.10,-.085],c:HAIR,c2:HAIR2,rag:.5,arc:.18,hang:.05},{w:.20,h:1.35,cols:4,rows:12,flare:1.7,top:[.14,.24,-.14],c:AZ,c2:AZ2,rag:.45,arc:.1},{w:.20,h:1.22,cols:4,rows:12,flare:1.7,top:[-.14,.24,-.14],c:AZ,c2:AZ2,rag:.45,arc:.1}],
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s);
  legs(s,0x8d8570,HEMP,1.0,{cuff:LIME2,strap:OX,boot:0x5c4636});torso(s,AZ2,1.10,{belt:LIME2,c2:AZ2});arms(s,AZ2,SKIN,1.02,{cuff:HEMP,cm:M.cloth,trim:OX,fore:SKIN});
  coat(s,AZ,.13,{fw:.40,fd:.38,gap:.34,gapb:.06,r:1.14,jag:.16,fold:.17,fk:11,lining:LIME2,trim:LIME,tm:M.cloth,bz:-.05,lw:.6,g0:.42,seg:26});
  s.p(B.hip,K=>{// a second, shorter skirt of feathers. he ran out of them halfway round
    for(let r=0;r<2;r++)for(let i=0;i<12;i++){const a=PI*(.02+i/11*1.62)-.9+(r?.12:0),c=Math.cos(a),n=Math.sin(a);plume(K,[c*.168,Y-.10-r*.03,n*.145],[c*.34,-1,n*.34],[c,.3,n],.36-.06*r+.05*hash2(i,r),.048,AZ,{n:5,q:1,tip:HEMP,bend:.10})}
    for(const q of[-1,1])strip(K,q*.05,Y-.09,.150,.62+q*.08,.05,LIME,{a:PI/2+q*.12,bend:.05,n:6,ink:1})});
  s.p(B.ch,K=>{// left over right: the way it is crossed on the living. he is not sure which he is
    for(const[q,c]of[[-1,LIME2],[1,LIME]]){const L=[[q*.120,Y+.445,-.02],[q*.112,Y+.40,.085],[q*.060,Y+.28,.150],[-q*.035,Y+.14,.145],[-q*.105,Y+.02,.112]];horn(K,L,()=>.036,c,M.cloth,5,{flat:.35,up:[0,0,1]})}
    // the mantle
    for(let r=0;r<4;r++)for(let i=0;i<19;i++){const u=(i+(r%2?.5:0))/18.5,a=PI+lerp(-1.02,PI+1.02,u),v=r/3,w=lerp(.325,.135,v),z=lerp(.205,.120,v),yy=lerp(.36,.475,v),c=Math.cos(a),n=Math.sin(a);plume(K,[c*w,Y+yy,n*z-.01],nv([c*.85,-1,n*.6-.1]),nv([c,.6,n]),lerp(.34,.20,v)*(.9+.25*hash2(i,r+3)),.050,r>2?LIME2:AZ,{n:5,q:1,tip:r===0?HEMP:null,bend:.12})}
    // two straps carry the hoop
    for(const q of[-1,1]){horn(K,[[q*.10,Y+.05,.128],[q*.135,Y+.25,.150],[q*.13,Y+.43,.04],[q*.09,Y+.40,-.14],[q*.05,Y+.40,-.255]],()=>.017,OX,M.skin,5,{flat:.5})}});
  for(const q of[1,-1]){const f=q>0?B.fL:B.fR,u=q>0?B.uL:B.uR,x=q*d.shw,sy=Y+d.sh-.18,ey=sy-d.ul,wy=ey-d.fl;
    // half sleeves, torn; and along the forearm, a wing that did not take
    s.p(u,K=>{const L=[[e(ey-.13,.130,.150,-.03,x),e(ey-.02,.115,.130,-.02,x),e(ey+.12,.092,.10,-.01,x),e(sy+.02,.082,.088,0,x),e(sy+.055,.052,.060,0,x-q*.012),e(sy+.066,.004,.005,0,x-q*.02)]][0];K.loft(L,14,AZ,M.cloth,{jag:.18,fold:.14,fk:7,g0:.5});K.loft(L.map(v=>{const w=[...v];w[3]*=.94;w[8]*=.94;return w}),14,LIME2,M.cloth,{jag:.18,fold:.14,fk:7,g0:.5})},f,(a,b)=>smooth(ey+.02,ey-.13,b)*.4);
    s.p(f,K=>{for(let i=0;i<6;i++){const t=i/5,yy=lerp(ey+.0,wy+.05,t);plume(K,[x+q*.03,yy,-.03],[q*.25,-.42+.3*t,-1],[q,0,.2],.46-.20*t,.046,AZ,{n:6,q:1,tip:HEMP,bend:.06})}K.loft([e(wy+.01,.046,.044,0,x),e(wy+.05,.050,.047,0,x)],10,GILT,M.metal,{cap:0})})}
  // ---------- the face: an old man's, blindfolded, the mouth wide open
  head(s,SKIN,{r:.94,shut:1,nobrow:1,jaw:.86,lip:[.7,.5,.45]});
  s.p(B.hd,K=>{const r=.94;
    for(let i=0;i<4;i++)K.loft([e(y+(.100+i*.017)*r,.0790*r,.0990*r,.002),e(y+(.104+i*.017)*r,.0835*r+.002*(i%2),.1040*r+.002*(i%2),.002),e(y+(.116+i*.017)*r,.0835*r+.002*(i%2),.1040*r+.002*(i%2),.002),e(y+(.121+i*.017)*r,.0795*r,.0995*r,.002)],20,i%2?0x2a3f58:0x22344a,M.cloth,{cap:0});for(const q of[-1,1])strip(K,q*.02,y+.125,-.098,.42+.1*q,.032,AZ2,{a:-PI/2+q*.3,bend:.10,n:6});
    // two shut eyes somebody drew on the cloth for him
    for(const q of[-1,1])horn(K,Array.from({length:7},(_,i)=>{const u=i/6*2-1;return[q*(.031+u*.018),y+.134-.006*(1-u*u),.1050-Math.abs(.031+u*.018)*.40]}),t=>.0034*Math.sin(t*PI)+.0008,LIME,0,4,{j:0});
    // the mouth
    {const Q=(a,k,z)=>[Math.cos(a)*.0215*k,y+.040+Math.sin(a)*.030*k,z-.30*Math.pow(Math.cos(a)*.0215*k,2)*10];const L=[];for(let i=0;i<=16;i++)L.push(Q(i/16*TAU,1,.092));horn(K,L,()=>.0052,0x7a4a3c,M.skin,5,{cap:0,j:0});K.loft([[0,y+.040,.0905,.0225,0,0,0,.031,0],[0,y+.040,.0915,.001,0,0,0,.001,0]],12,0x070405,0,{cap:0});for(let i=0;i<5;i++)K.box((i-2)*.0075,y+.0605-Math.abs(i-2)*.002,.0935,.0062,.007,.004,LIME2,M.bone,{j:.1})}
    // brows like cloud ends, moustache, a beard down to the belt
    for(const q of[-1,1]){for(let i=0;i<4;i++)horn(K,[[q*(.018+i*.010),y+.160,.088-i*.006],[q*(.036+i*.012),y+.176+i*.002,.088-i*.010],[q*(.064+i*.012),y+.160-i*.010,.070-i*.012]],[.0065,.001],HAIR,M.cloth,4,{flat:.6});
      for(let i=0;i<4;i++)horn(K,[[q*(.008+i*.006),y+.076,.098-i*.003],[q*(.032+i*.005),y+.052-i*.004,.090],[q*(.045+i*.004),y-.02-i*.02,.088],[q*(.038+i*.006),y-.13-i*.03,.105]],t=>.0085*(1-t*.9),i%2?HAIR2:HAIR,M.cloth,5,{flat:.6})
      for(let i=0;i<4;i++)horn(K,[[q*.068,y+.10-i*.014,.030],[q*.066,y+.02-i*.02,.050-i*.004],[q*.050,y-.12-i*.03,.085-i*.006]],[.014,.002],i%2?HAIR2:HAIR,M.cloth,5,{flat:.5})}
    for(let i=0;i<11;i++){const u=i/10*2-1,l=.40-.13*u*u+.05*(i%3);horn(K,[[u*.044,y+.012+.03*u*u,.080-.022*u*u],[u*.056,y-.06,.108-.03*u*u],[u*.046,y-.06-l*.5,.140-.02*u*u],[u*.020+.01*(i%2),y-.06-l,.120]],t=>.0165*(1-Math.pow(t,1.6)*.96),i%3===1?HAIR2:HAIR,M.cloth,5,{flat:.55})}
    // hair dragged back under a tall cap: narrow, higher behind, tied under the chin with red cord
    K.loft([e(y+.150,.080,.094,-.012),e(y+.21,.079,.092,-.016),e(y+.262,.050,.062,-.018)],16,HAIR2,M.cloth,{cap:3});for(let i=0;i<9;i++){const a=PI+i/8*PI,c=Math.cos(a),n=Math.sin(a);horn(K,[[c*.074,y+.20,n*.088-.012],[c*.088,y+.10,n*.10-.02],[c*.080,y-.04,n*.09-.035],[c*.070,y-.20-.05*(i%3),n*.08-.05]],[.022,.003],i%2?HAIR:HAIR2,M.cloth,5,{flat:.5})}
    K.loft([e(y+.196,.066,.070,-.012),e(y+.225,.068,.072,-.014)],14,GILT,M.metal,{cap:0});K.loft([e(y+.215,.060,.064,-.014),e(y+.30,.046,.062,-.026),e(y+.42,.044,.076,-.046),e(y+.50,.050,.094,-.062)],14,LAC,M.wood,{cap:3});for(const q of[-1,1]){horn(K,[[q*.052,y+.225,.040],[q*.044,y+.31,.030],[q*.046,y+.42,.020],[q*.050,y+.505,.022]],()=>.006,GILT,M.metal,4);horn(K,[[q*.066,y+.205,.0],[q*.078,y+.11,.028],[q*.060,y+.01,.055],[q*.02,y-.03,.078]],()=>.0055,OX,M.cloth,4)}
    for(let i=0;i<2;i++)for(const q of[-1,1])plume(K,[q*.044,y+.44+.02*i,-.03-.03*i],[q*(.45+.25*i),1,-.55],[0,.5,1],.30-.05*i,.030,i?AZ3:LIME,{n:6,q:1,tip:AZ2,bend:.18})});
  // the voice
  s.p(B.x1,K=>K.loft([[0,y+.034,.0918,.0115,0,0,0,.0150,0],[0,y+.034,.0924,.001,0,0,0,.001,0]],12,0x5f8fc0,M.glow,{cap:0}));
  // the wedge in the other hand
  s.p(B.x2,K=>wedge(K,0,0,0,1));
  // ---------- eight drums on a hoop
  const c0=[0,Y+CY,CZ];s.p(RING,K=>{for(const[r,w,c]of[[R0-.045,.011,DGILT],[R0+.045,.011,GILT]]){const L=[];for(let i=0;i<=48;i++){const a=i/48*TAU;L.push([Math.cos(a)*r,c0[1]+Math.sin(a)*r,CZ])}horn(K,L,()=>w,c,M.metal,6,{cap:0,j:0})}
    for(let i=0;i<8;i++){const a=da(i),x=Math.cos(a)*R0,yy=c0[1]+Math.sin(a)*R0,r=.118;K.loft([zs(CZ-.095,r*.86,r*.86,yy,x),zs(CZ-.05,r*1.10,r*1.10,yy,x),zs(CZ+.02,r*1.12,r*1.12,yy,x),zs(CZ+.085,r*.88,r*.88,yy,x)],16,i%2?0x3d2220:0x4a2a22,M.wood,{cap:0});for(const q of[-1,1]){K.loft([[x,yy,CZ+(q>0?.085:-.095),r*.88,0,0,0,r*.88,0],[x,yy,CZ+(q>0?.090:-.100),.001,0,0,0,.001,0]],16,0x8d7c5c,M.skin,{cap:0});for(let j=0;j<12;j++){const b=j/12*TAU;K.box(x+Math.cos(b)*r*.93,yy+Math.sin(b)*r*.93,CZ+(q>0?.066:-.076),.016,.016,.014,GILT,M.metal,{j:0})}
        // three whorls that never finish turning
        for(let j=0;j<3;j++){const L=[];for(let k=0;k<=7;k++){const t=k/7,b=j/3*TAU+t*2.7,rr=r*(.10+.60*t);L.push([x+Math.cos(b)*rr,yy+Math.sin(b)*rr,CZ+(q>0?.091:-.101)])}horn(K,L,t=>.012*Math.sin(PI*clamp(t*.8+.15)),q>0?AZ2:INK,0,4,{flat:.3,j:0})}}
      // flames of painted cloud between one drum and the next
      const b=a+PI/8,cx=Math.cos(b),sy=Math.sin(b);for(const k of[-.14,0,.14]){const p=a+PI/8+k;horn(K,[[Math.cos(p)*(R0+.04),c0[1]+Math.sin(p)*(R0+.04),CZ],[Math.cos(p+.05)*(R0+.12),c0[1]+Math.sin(p+.05)*(R0+.12),CZ-.01],[Math.cos(p+.16)*(R0+(k?.17:.24)),c0[1]+Math.sin(p+.16)*(R0+(k?.17:.24)),CZ-.02]],[.022,.002],k?0x3a5876:GILT,k?M.cloth:M.metal,5,{flat:.45})}}});
  // what lights up on them
  for(let i=0;i<8;i++){const a=da(i),x=Math.cos(a)*R0,yy=c0[1]+Math.sin(a)*R0,r=.100;s.p(DR+i,K=>{for(const z of[CZ+.094,CZ-.104]){K.loft([[x,yy,z,r,0,0,0,r,0],[x,yy,z+Math.sign(z-CZ)*.006,.001,0,0,0,.001,0]],14,0xdff0ff,M.glow,{cap:0});for(let j=0;j<3;j++){const L=[];for(let k=0;k<=6;k++){const t=k/6,b=j/3*TAU+t*2.7,rr=r*(.12+.66*t);L.push([x+Math.cos(b)*rr,yy+Math.sin(b)*rr,z+Math.sign(z-CZ)*.006])}horn(K,L,t=>.010*Math.sin(PI*clamp(t*.8+.15)),0x2f5f9a,M.glow,4,{flat:.3,j:0})}}})}
 }};
// a wedge: point down, a struck head, a rag so that he can find it again. used in the hand and in the floor
const wedge=G.fengWedge=(K,x,y,z,r=1)=>{K.loft([[x,y-.36*r,z,.004,0,0,0,0,.016*r],[x,y-.22*r,z,.018*r,0,0,0,0,.036*r],[x,y+.0,z,.032*r,0,0,0,0,.044*r],[x,y+.17*r,z,.038*r,0,0,0,0,.046*r]],8,0x6b7a68,M.metal,{cap:3});K.lathe(x,y+.165*r,z,[[.040*r,0],[.062*r,.012*r],[.066*r,.045*r],[.050*r,.062*r],[.002,.066*r]],11,GILT,M.metal,{cap:false});
  for(const q of[-1,1])horn(K,[[x+q*.034*r,y+.10*r,z+.02*r],[x+q*.030*r,y+.02*r,z-.012*r],[x+q*.022*r,y-.10*r,z+.012*r],[x+q*.012*r,y-.22*r,z]],()=>.0058*r,GILT,M.metal,4);strip(K,x,y+.13*r,z-.04*r,.30*r,.030*r,LIME,{a:-PI/2,bend:.12,n:4,ink:1})};
const Q=new T.Quaternion(),Q2=new T.Quaternion(),E=new T.Euler(),o=V3();
G.FengRig=class extends G.Rig{
  constructor(m,d,s){super(m,d,s);const D=this.d,Y=D.hip+D.wst,hy=Y+D.nk-.06;this.bind[16]=[0,hy,0];this.bind[17]=[0,0,0];while(this.pos.length<NB){this.pos.push(V3());this.q.push(new T.Quaternion());this.sc.push([1,1,1])}
    this.bind[RING]=[0,Y+CY,CZ];for(let i=0;i<8;i++){const a=da(i);this.bind[DR+i]=[Math.cos(a)*R0,Y+CY+Math.sin(a)*R0,CZ]}
    this.dr=new Float32Array(8);this.call=0;this.wedge=1;this.spin=0;this.sway=0;this.hoop=1;this.hoopUp=.55}
  drumAt(i,out){const s=this.s,p=this.pos[DR+i],c=Math.cos(this.yaw),n=Math.sin(this.yaw);return out.set(this.wx+(p.x*c+p.z*n)*s,this.wy+p.y*s,this.wz+(-p.x*n+p.z*c)*s)}
  upload(){if(!this.dr){super.upload();return}const q=this.q,p=this.pos;q[16].copy(q[2]);p[16].copy(p[2]);const k=this.call;this.sc[16][0]=k*1.0+.001;this.sc[16][1]=k+.001;this.sc[16][2]=1;p[16].copy(p[2]);if(k<1){/* scale about the mouth, not the neck */o.set(0,.038*(1-k),0).applyQuaternion(q[2]);p[16].add(o)}
    q[17].copy(q[5]);p[17].set(-.02,-.075,.0).applyQuaternion(q[5]).add(p[5]);Q.setFromEuler(E.set(-1.25,0,0));q[17].multiply(Q);const w=this.wedge;this.sc[17][0]=this.sc[17][1]=this.sc[17][2]=w;
    Q.setFromEuler(E.set(this.sway*.5,0,this.spin));q[RING].copy(q[1]).slerp(q[0],this.hoopUp).multiply(Q);p[RING].set(0,CY,CZ).applyQuaternion(q[1]).add(p[1]);const h=this.hoop;this.sc[RING][0]=this.sc[RING][1]=this.sc[RING][2]=h;
    for(let i=0;i<8;i++){const a=da(i),b=DR+i;q[b].copy(q[RING]);p[b].set(Math.cos(a)*R0*h,Math.sin(a)*R0*h,0).applyQuaternion(q[RING]).add(p[RING]);const g=this.dr[i];this.sc[b][0]=this.sc[b][1]=g<.02?0:h*(.35+.65*g);this.sc[b][2]=g<.02?0:h}super.upload()}
};
}
