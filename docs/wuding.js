// 五丁·末: five strong men were sent to open a road through the mountain. it began to fall and they caught it by a chain.
// four let go, long ago. the last one has not looked round since, and nobody has told him the mountain stopped falling the same night
'use strict';
{
const T=THREE,{B,M,W}=G.parts,{e,zs,horn,legs,arms,torso,coat,head,hY,strapX}=G.sculpt,MO=G.MONSTERS,MV=G.MOVES,P=o=>Object.assign({},G.POSE0,o),RD=Math.random,WD=G.WD,V=V3(),V2=V3();
const SK=0x7d6652,SK2=0x604c3c,HIDE=0x37302c,HIDE2=0x262220,HEMP=0xb9ab8a,HEMP2=0x9a8c6c,IRON=0x3c4149,IRON2=0x5b626c,STONE=0xa3adb0,STONE2=0x7c878d,HAIR=0xb4aa96,HAIR2=0x8d8472,OAK=0x4a3629;
const HOLE={x:0,y:37,z:-66.2},TETH=16.4;
// ---------------------------------------------------------------- the fifth pillar. it was cut for him, and he took it down to have something to lean on
W.wuzhu=s=>{s.p(B.w,K=>{const sq=(y,r)=>[0,y,0,r,0,0,0,0,r],a0=PI/4;
  K.loft([sq(.30,.12),sq(.36,.165),sq(.9,.175),sq(1.34,.185),sq(1.40,.20)],4,STONE,M.bone,{a0,a1:a0+TAU,flat:1,cap:3});K.loft([sq(1.40,.235),sq(1.47,.25),sq(1.52,.25),sq(1.58,.2)],4,STONE2,M.bone,{a0,a1:a0+TAU,flat:1,cap:3});
  for(const y of[.44,1.28])K.loft([sq(y,.188),sq(y+.045,.19)],4,IRON,M.metal,{a0,a1:a0+TAU,flat:1});
  // his name, cut by whoever was left, and not finished
  for(let i=0;i<4;i++){const y=1.14-i*.15;K.box(0,y,.128,.085-.02*(i%2),.018,.012,0x3a332b,0,{j:0});if(i<2)K.box(.018-.03*i,y-.06,.128,.016,.07,.012,0x3a332b,0,{j:0})}
  K.loft([e(-.62,.028,.028),e(-.58,.043,.043),e(.1,.040,.040),e(.34,.05,.05)],9,OAK,M.wood,{cap:3});
  for(let r=0;r<9;r++){const L=[];for(let i=0;i<=10;i++){const a=i/10*TAU;L.push([Math.cos(a)*.056,-.12+r*.038+a*.006,Math.sin(a)*.056])}horn(K,L,()=>.013,r%2?IRON:IRON2,M.metal,4,{cap:0})}});return{tip:1.5,mid:.8,g2:-.36}};
MO.ding={n:'五丁·末',boss:1,wp:'wuzhu',hp:2350,po:380,sp:2.35,turn:2.6,notes:420,scale:2.12,r:.95,lean:.12,peel:.5,ap:60,dim:{hip:.88,wst:.24,sh:.62,shw:.34,ul:.39,fl:.38,tl:.42,sl:.38,hw:.175,nk:.545,ank:.075},
mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18;
  legs(s,HIDE2,SK2,1.75,{cuff:HEMP,strap:HEMP2,boot:HIDE});
  // a body made by one single movement, repeated
  const S=[e(d.hip-.16,.2,.17,.0),e(d.hip-.02,.262,.225,.012),e(Y-.1,.282,.25,.03),e(Y+.04,.285,.245,.03),e(Y+.18,.32,.262,.02),e(Y+.32,.352,.268,.008),e(Y+.43,.30,.215,-.01),e(Y+.52,.17,.15,-.015),e(Y+.58,.12,.12,-.01)];
  s.p(B.ch,K=>{K.loft(S.slice(2),24,SK,M.skin,{cap:2,cf:(t,u)=>.86+.18*Math.sin(u*TAU)+(t<.25?-.08:0)});
    // the breast, the ribs under it, the cords of the back
    for(const q of[1,-1]){K.loft([[q*.13,Y+.27,.17,.165,0,0,0,.125,0],[q*.14,Y+.28,.252,.135,0,0,0,.09,0],[q*.145,Y+.29,.278,.09,0,0,0,.055,0],[q*.145,Y+.29,.286,.03,0,0,0,.02,0]],12,SK,M.skin,{cap:2});for(let i=0;i<4;i++)horn(K,[[q*.05,Y+.13-i*.055,.262-.004*i],[q*.16,Y+.15-i*.05,.236],[q*.262,Y+.2-i*.045,.13]],[.016,.004],SK2,M.skin,5,{flat:.5});
      horn(K,[[q*.05,Y-.02,-.2],[q*.075,Y+.2,-.235],[q*.13,Y+.42,-.2]],t=>.05*Math.sin(PI*clamp(t*.8+.2))+.006,SK2,M.skin,7,{flat:.5});horn(K,[[q*.05,Y+.5,-.06],[q*.17,Y+.5,-.05],[q*.31,Y+.42,-.02]],t=>.095*(1-t*.55),SK,M.skin,8)}});
  s.p(B.ch,K=>{for(const o of[0,.05]){const L=[];for(let i=0;i<=22;i++){const a=i/22*TAU;L.push([Math.cos(a)*(.325+.01*Math.sin(a*3)),Y+.2-o+Math.cos(a)*.19,Math.sin(a)*.272+.012])}horn(K,L,()=>.022,o?HEMP2:HEMP,M.cloth,5,{cap:0,j:.08})}
    // half a coffin lid, tied on where the links used to bite
    const X=d.shw+.02;for(let i=0;i<4;i++){const h=sy+.13-i*.075,w=.15+.018*i;K.box(X+.045+.03*i,h-.04,-.02,.075,.085,w*2.5,[0x4b3529,0x5a4133,0x463026,0x54392c][i],M.wood,{j:.08})}K.box(X+.03,sy+.11,-.02,.2,.04,.34,0x5a4133,M.wood,{j:.05});for(const z of[-.13,.1])horn(K,[[X-.1,sy+.16,z],[X+.08,sy+.14,z],[X+.16,sy-.02,z],[X+.2,sy-.17,z]],[.018,.018],IRON2,M.metal,4,{flat:.5})});
  s.p(B.hip,K=>{K.loft(S.slice(0,4),20,SK,M.skin,{cap:1});
    // the belt all five were given on the same day
    for(let r=0;r<4;r++){const C=[];for(let i=0;i<=22;i++){const a=i/22*TAU;C.push([Math.cos(a)*(.284-.004*r),Y-.17+r*.036,Math.sin(a)*(.25-.004*r)+.022])}horn(K,C,()=>.024,r%2?HEMP:HEMP2,M.cloth,5,{cap:0,j:.1})}K.loft([[0,Y-.115,.262,.085,0,0,0,.085,0],[0,Y-.115,.292,.075,0,0,0,.075,0],[0,Y-.115,.3,.03,0,0,0,.03,0]],14,0x7a5c30,M.metal,{cap:2});
    for(let i=0;i<3;i++)horn(K,[[.1+i*.03,Y-.14,.262],[.13+i*.035,Y-.36,.31],[.10+i*.05,Y-.6-i*.04,.30]],[.022,.014],HEMP,M.cloth,4,{flat:.5})},B.ch,(a,b)=>smooth(Y-.12,Y+.03,b)*.6);
  coat(s,HIDE,.3,{fw:.42,fd:.38,gap:.42,gapb:.12,r:1.9,jag:.14,fold:.08,fk:7,g0:.6,mat:M.skin});coat(s,HIDE2,.46,{fw:.40,fd:.36,gap:.7,gapb:.3,r:1.95,jag:.2,fold:.1,fk:5,g0:.7,mat:M.skin});
  arms(s,SK,SK,2.0,{mat:M.skin,cuff:HEMP,cm:M.cloth,trim:HEMP2});
  for(const q of[1,-1]){const x=q*d.shw,ey=sy-d.ul,wy=ey-d.fl;s.p(q>0?B.uL:B.uR,K=>{K.loft([e(sy-.17,.1,.11,0,x),e(sy-.05,.148,.155,0,x),e(sy+.06,.142,.15,0,x*.98),e(sy+.14,.07,.09,-.01,x*.86)],14,SK,M.skin,{cap:3});horn(K,[[x,sy-.12,.12],[x+q*.01,sy-.24,.115],[x,ey+.06,.07]],t=>.052*Math.sin(PI*clamp(t*.9+.05))+.008,SK,M.skin,8)});
    s.p(q>0?B.fL:B.fR,K=>{horn(K,[[x+q*.05,ey+.02,.02],[x+q*.075,ey-.1,.03],[x+q*.05,wy+.1,.015]],t=>.055*Math.sin(PI*clamp(t*.9+.08))+.006,SK,M.skin,8);if(q>0)for(let r=0;r<4;r++){const L=[];for(let i=0;i<=10;i++){const a=i/10*TAU;L.push([x+Math.cos(a)*.1,wy+.03+r*.045+a*.006,Math.sin(a)*.1])}horn(K,L,()=>.017,r%2?IRON:IRON2,M.metal,4,{cap:0})}})}
  // the head: a guardian's, with all the paint gone out of it
  head(s,SK,{r:1.24,jaw:1.22,frown:1.7,open:.7,white:0xa89a80,eye:0xffb45a,brow:HAIR,lip:[.86,.62,.55]});
  s.p(B.hd,K=>{const h=y;for(const q of[1,-1]){horn(K,[[q*.012,h+.196,.112],[q*.045,h+.213,.112],[q*.09,h+.198,.075],[q*.12,h+.225,.02]],t=>.021*(1-t*.75),HAIR,M.cloth,6,{flat:.8});horn(K,[[q*.095,h+.14,-.0],[q*.122,h+.15,-.02],[q*.112,h+.2,-.035]],[.026,.012],SK,M.skin,6)}
    // hair pulled up into a knot with a coffin nail through it
    K.loft([e(h+.2,.099,.117,-.018),e(h+.27,.092,.108,-.022),e(h+.33,.06,.07,-.028),e(h+.345,.036,.04,-.03)],16,HAIR2,M.cloth,{fold:.06,fk:11,g0:.8});K.loft([e(h+.335,.034,.034,-.03),e(h+.37,.06,.06,-.032),e(h+.42,.062,.06,-.034),e(h+.455,.03,.03,-.034)],12,HAIR,M.cloth,{cap:2,fold:.08,fk:7});horn(K,[[-.13,h+.40,-.03],[.13,h+.385,-.03]],[.013,.004],IRON2,M.metal,5);
    // a beard that has been let alone
    const Q=RNG(17);for(let r=0;r<3;r++)for(let i=0;i<9;i++){const u=(i/8*2-1),x=u*(.082-.012*r),z=.094-.045*u*u+.012*r,yy=h+.058-.012*r-.018*(1-u*u),l=.2+.12*(1-Math.abs(u))+Q()*.07-r*.02;horn(K,[[x,yy,z],[x*1.3,yy-l*.22,z+.10],[x*1.2+.02*Math.sin(i),yy-l*.7,z+.185],[x*.8,yy-l*1.15,z+.19]],t=>.021*(1-t*.82),r%2?HAIR2:HAIR,M.cloth,5,{flat:.7})}for(const q of[1,-1])horn(K,[[q*.008,h+.093,.128],[q*.05,h+.082,.118],[q*.085,h+.02,.095],[q*.095,h-.06,.09]],t=>.016*(1-t*.75),HAIR,M.cloth,5)})}};
const mv=(k,wu,ac,rc,d,p,st,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st,re},o),A={armor:1};
MV.ding={L:[
 mv('r',1.0,.2,.62,26,48,0,2.35,{lun:1.4,...A}),mv('l',.56,.2,1.0,26,48,0,2.35,{lun:1.4,...A}),
 mv('o',1.18,.16,1.4,38,90,0,2.2,{lun:1,...A,big:1,shock:{r:4.4,d:14,p:36,sp:12},hold:.42}),
 mv('t',.92,.18,1.05,28,56,0,2.5,{lun:3.4,...A,far:8}),
 mv('e',1.1,.3,.95,0,0,0,0,{...A,far:30,tk:0,pull:0}),
 mv('p',1.15,.2,1.2,12,40,0,1.5,{...A,shock:{r:12.5,d:20,p:46,sp:11},big:1}),
 mv('s',.78,.42,1.0,25,56,0,2.3,{lun:.5,...A}),
 mv('o',1.15,.16,1.35,40,90,0,2.2,{jump:14,hy:3.2,...A,big:1,shock:{r:5,d:16,p:42,sp:12},far:16}),
 mv('r',.66,.18,.42,24,44,0,2.4,{lun:1.8,...A}),mv('l',.4,.18,.42,24,44,0,2.4,{lun:1.8,...A}),
 mv('o',.6,.15,1.3,34,80,0,2.2,{lun:1.4,...A,big:1,shock:{r:3.6,d:14,p:34,sp:13}}),
 mv('t',1.1,.72,1.25,32,90,0,1.35,{lun:14,...A,far:18,big:1}),
 mv('o',1.05,.16,1.3,34,80,0,2.0,{lun:.6,...A,big:1,far:14,quake:{n:6,st:1.75,dt:.085,r:1.65,d:20,p:44}})]};
[['抡柱','慢，但是够得远。迎着柱子往前滚，或者弹开'],['回抡','抡过去还有一下回来的。两下都过去再还手'],['夯','他一举起来就往外退。举得越久，落得越晚，落地还有一圈'],['推柱','柱头一沉就是直推。往旁边躲'],['扯链','他一拽链子，柱顶的棺材就往你头上掉。地上有圈，走出去'],['抖链','链子一抖，一圈浪贴着地过来。到脚边时闪过去'],['转身','别一直待在他背后'],['搬山','落点有圈。往前滚，从他底下过去'],['双手抡','松了手以后，他快了一截'],['再抡','三下连着来，最后一下是砸'],['砸','三连的最后一下。躲开就轮到你'],['撞山','引他撞在石柱或者棺材上，他会自己撞晕'],['裂地','地上一条线直着裂过来，往旁边躲']].forEach(([n,t],i)=>{MV.ding.L[i].nm=n;MV.ding.L[i].tp=t});
G.GLOW.ding=[2.0,1.25,.5];
// ---------------------------------------------------------------- pictures. in the first half his left hand is somewhere else
const Q=(w,d,c,o={})=>P({w,d,c,...o});
G.IDLE.wuzhu=Q([-.36,-.10,.10],[-.12,.86,-.50],[.10,.12,0],{hd:[-.12,0,0],h:[0,-.10,0],fw:1});
G.RUN.wuzhu=Q([-.38,-.12,.08],[-.15,.8,-.58],[.22,.1,0],{hd:[-.16,0,0],h:[0,-.12,0],fw:.9});
const FREE=Q([-.24,-.42,.36],[-.52,.62,.42],[.30,.10,0],{lh:[.33,-.42,.30],hd:[-.22,0,0],h:[0,-.18,0],fw:1.3}),
 PULL=Q([-.44,-.52,-.02],[-.10,-.98,.12],[-.30,.10,.04],{hr:[-.16,.1,0],hd:[.20,0,0],lh:[.10,.06,.60],h:[0,-.24,-.14],fw:1.7}),
 LOOK=Q([-.42,-.56,.10],[-.08,-.98,.16],[.34,.10,0],{hd:[.50,.28,0],lh:[.16,-.20,.50],h:[0,-.10,0],fw:.9}),
 OPEN=Q([-.42,-.56,.10],[-.08,-.98,.16],[.10,.05,0],{hd:[.30,.20,0],lh:[.34,-.16,.46],h:[0,-.08,0],fw:.9}),
 UPL=Q([-.40,-.40,.0],[-.12,.7,-.6],[-.34,.35,.1],{hr:[-.08,.2,0],hd:[-.3,0,0],lh:[.30,.60,.22],h:[0,.04,-.12],fw:1.2}),
 DNL=Q([-.40,-.46,-.1],[-.12,.6,-.7],[.72,-.35,0],{hr:[.18,-.15,0],hd:[-.4,0,0],lh:[.22,-.60,.50],h:[0,-.34,.16],fw:1.7});
const ACT=[
 [Q([-.62,.06,-.34],[-.62,.42,-.66],[-.05,-.85,.08],{hr:[0,-.35,0],hd:[-.1,.5,0],h:[-.05,-.12,-.10],fw:1.3}),Q([-.12,-.24,.62],[-.12,-.04,1],[.30,.10,0],{hr:[.05,.1,0],hd:[-.2,0,0],h:[0,-.24,.14],fw:1.6}),Q([.22,-.24,.46],[.92,-.05,.25],[.34,.75,-.1],{hr:[.05,.45,0],hd:[-.2,-.5,0],h:[.05,-.24,.14],fw:1.6})],
 [Q([.20,.02,.42],[.88,.42,-.05],[.05,.85,-.08],{hr:[0,.4,0],hd:[-.1,-.5,0],h:[.05,-.14,-.06],fw:1.3}),Q([-.18,-.24,.62],[-.05,-.05,1],[.32,-.05,0],{hr:[.05,-.1,0],hd:[-.2,0,0],h:[0,-.24,.14],fw:1.6}),Q([-.60,-.18,.12],[-.95,-.05,-.12],[.34,-.8,.1],{hr:[.05,-.45,0],hd:[-.2,.5,0],h:[-.05,-.24,.14],fw:1.6})],
 [Q([-.26,.50,.02],[-.05,.72,-.68],[-.38,-.05,0],{hr:[-.1,0,0],hd:[-.1,0,0],h:[0,.05,-.12],fw:1.1}),Q([-.16,-.36,.62],[.02,-.34,.94],[.84,0,0],{hr:[.22,0,0],hd:[-.55,0,0],h:[0,-.38,.20],fw:1.9}),Q([-.18,-.44,.56],[.02,-.48,.88],[.90,0,0],{hr:[.22,0,0],hd:[-.5,0,0],h:[0,-.42,.20],fw:1.9})],
 [Q([-.44,-.22,-.40],[-.02,.10,1],[.18,-.55,0],{hr:[.05,-.3,0],hd:[-.15,.5,0],h:[0,-.2,-.2],fw:1.7}),Q([-.16,-.14,.72],[.02,.02,1],[.46,.25,0],{hr:[.12,.2,0],hd:[-.35,-.1,0],h:[0,-.24,.28],fw:1.9}),Q([-.2,-.22,.6],[.02,-.06,1],[.44,.2,0],{hr:[.1,.2,0],hd:[-.3,-.1,0],h:[0,-.26,.22],fw:1.8})],
 [UPL,DNL,DNL],[UPL,DNL,DNL],
 [Q([-.62,-.12,-.30],[-.75,.05,-.62],[.12,-.95,0],{hr:[0,-.5,0],hd:[-.1,.6,0],h:[0,-.22,0],fw:1.4}),Q([-.60,-.16,.24],[-.92,-.08,.35],[.22,-.2,0],{hd:[-.2,.2,0],h:[0,-.24,0],fw:1.6}),Q([-.1,-.3,.56],[.5,-.1,.85],[.34,.3,0],{hd:[-.2,0,0],h:[0,-.24,0],fw:1.6})]];
// one hand on the shaft; the other keeps the balance, clear of the belly
const two=(L,o)=>L.map((p,i)=>({...p,lh:[[.36,-.30,.20],[.34,-.34,.42],[.38,-.36,.24]][i],...o}));
ACT[7]=two(ACT[2]);ACT[8]=two(ACT[0]);ACT[9]=two(ACT[1]);ACT[10]=two(ACT[2]);ACT[12]=two(ACT[2]);
ACT[11]=[Q([-.42,-.40,-.30],[-.25,-.1,-.96],[.52,.62,0],{hr:[.2,.4,0],hd:[-.1,-.5,0],lh:[.30,-.28,.42],h:[0,-.34,-.26],fw:1.9}),Q([-.44,-.34,-.40],[-.25,.1,-.96],[.92,.85,0],{hr:[.28,.5,0],hd:[-.35,-.7,0],lh:[.24,-.20,.44],h:[0,-.32,.32],fw:1.9}),Q([-.4,-.4,.0],[-.25,.3,-.9],[.5,.3,0],{hr:[.1,.2,0],hd:[-.3,-.2,0],lh:[.4,-.4,.2],h:[0,-.28,.1],fw:1.7})];
const SPIN=P(ACT[6][1]),DUCK=Q([-.3,-.5,.2],[-.3,.7,-.6],[.62,0,0],{hr:[.2,0,0],hd:[-.4,0,0],h:[0,-.5,0],fw:1.5});
// ---------------------------------------------------------------- the chain. forty links, laid along a curve again in every frame
const CH={n:44,t:0},LK=.30;
{const build=()=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;for(let l=0;l<CH.n;l++){const L=[];for(let i=0;i<=10;i++){const a=i/10*TAU;L.push([Math.cos(a)*.10,0,Math.sin(a)*.20])}k.tube(L,.036,5,l%2?0x4d545e:0x3c4149,6)}return k.single.geo()};
 G.hook('props',sc=>{const g=build(),m=CH.m=new T.Mesh(g,G.fadeMat());m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m);CH.p0=g.attributes.position.array.slice();CH.n0=g.attributes.aN.array.slice();CH.vn=CH.p0.length/3/CH.n;for(const q of['position','aN'])g.attributes[q].setUsage(T.DynamicDrawUsage);CH.wait=1},'xuan')}
// a: his hand. b: the ring in the rock. slack hangs, and lies on the paving where it reaches it
CH.lay=(ax,ay,az,bx,by,bz,sag,k0=0)=>{const g=CH.m.geometry,P=g.attributes.position.array,N=g.attributes.aN.array,vn=CH.vn,n=CH.n,pt=t=>{t=k0+(1-k0)*t;const x=lerp(ax,bx,t)+Math.sin(t*9+ax)*.10*Math.min(1,sag)*Math.sin(t*PI),z=lerp(az,bz,t);let y=lerp(ay,by,t)-4*sag*t*(1-t);return[x,Math.max(WD.y+.09,y),z]};
 let q=pt(0);for(let l=0;l<n;l++){const r=pt((l+1)/n),mx=(q[0]+r[0])/2,my=(q[1]+r[1])/2,mz=(q[2]+r[2])/2;let fx=r[0]-q[0],fy=r[1]-q[1],fz=r[2]-q[2];const L=hyp(fx,fy,fz)||1e-4;fx/=L;fy/=L;fz/=L;let rx=fz,ry=0,rz=-fx;const h=hyp(rx,rz)||1;rx/=h;rz/=h;let ux=fy*rz-fz*ry,uy=fz*rx-fx*rz,uz=fx*ry-fy*rx;if(l%2){const a=rx,b=ry,c=rz;rx=ux;ry=uy;rz=uz;ux=-a;uy=-b;uz=-c}const st=Math.max(.6,L/LK);
  for(let i=l*vn,e=i+vn;i<e;i++){const a=CH.p0[i*3],b=CH.p0[i*3+1],c=CH.p0[i*3+2]*st;P[i*3]=mx+rx*a+ux*b+fx*c;P[i*3+1]=my+ry*a+uy*b+fy*c;P[i*3+2]=mz+rz*a+uz*b+fz*c;const u=CH.n0[i*4],v=CH.n0[i*4+1],w=CH.n0[i*4+2];N[i*4]=rx*u+ux*v+fx*w;N[i*4+1]=ry*u+uy*v+fy*w;N[i*4+2]=rz*u+uz*v+fz*w}q=r}
 g.attributes.position.needsUpdate=g.attributes.aN.needsUpdate=true};
// ---------------------------------------------------------------- four boxes on four pillars. what is left of them stays on the paving until somebody walks through it
const CO=G.XCO=WD.pil.map((p,i)=>({px:p.x,pz:p.z,i,st:0}));const TOP=WD.y+5.46;
{const box=()=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;G.xBox(k,2.7,0x4a3530,0);for(const s of[-1,1]){k.tube([[s*.3,-.1,-1.1],[s*.62,.35,-1.1],[s*.3,.98,-1.1]],.03,4,0x5b626c,6);k.tube([[s*.3,-.1,.9],[s*.62,.35,.9],[s*.3,.98,.9]],.03,4,0x5b626c,6)}return k.single.geo()},
 bits=i=>{const k=new G.Kit();k.single=new G.Buf();k.vox=false;const q=RNG(i*7+3);for(let j=0;j<13;j++)k.at((q()-.5)*3,.03+.02*(j%4),(q()-.5)*3.2,q()*6,()=>k.box(0,0,0,.2+q()*.34,.06,.6+q()*1.3,[0x4a3530,0x5a4133,0x33251f][j%3],4,{j:.1}));for(let j=0;j<3;j++)k.at((q()-.5)*2,.1,(q()-.5)*2,q()*6,()=>k.box(0,0,0,.18,.012,.8,0xd8cfba,7,{j:.04}));return k.single.geo()};
 G.hook('props',sc=>{const g=box();for(const c of CO){c.m=new T.Mesh(g,G.fadeMat());c.d=new T.Mesh(bits(c.i),G.fadeMat());for(const m of[c.m,c.d]){m.castShadow=m.receiveShadow=true;sc.add(m)}c.d.visible=false;c.a0=Math.atan2(-c.px,WD.z-c.pz)+.5*(c.i%2?1:-1);c.ob=[-.8,0,.8].map(d=>{const o=G.addOb(c.px,WD.y,c.pz,3.2,1.4);o.r=-9;o.d=d;return o})}},'xuan')}
const putBack=()=>{for(const c of CO){c.st=0;c.t=0;if(c.ob)for(const o of c.ob)o.r=-9}};
const free=c=>{for(const o of c.ob)o.r=-9};
const wreck=(c,by)=>{if(c.st!==2)return;c.st=3;free(c);G.sfx&&G.sfx.smash&&G.sfx.smash({x:c.x,y:WD.y,z:c.z,s:1.4});G.dust(c.x,WD.y,c.z,14,3.2,1);for(let i=0;i<30;i++)G.spark(c.x+(RD()-.5)*1.4,WD.y+.4+RD()*.5,c.z+(RD()-.5)*1.4,(RD()-.5)*7,2+RD()*4.4,(RD()-.5)*7,.9,.1+RD()*.2,i%5?[.3,.22,.18]:[.85,.82,.74],1,{g:12,a:.95,fl:WD.y+.03});G.shakeAt(c,.35)};
// a point the box can be thrown to: near him who is meant, not further from its pillar than it would really go, and on the floor
const aimAt=(c,p,q=0)=>{let x=p.x+(p.vx||0)*q,z=p.z+(p.vz||0)*q,dx=x-c.px,dz=z-c.pz,l=hyp(dx,dz)||1;const L=clamp(l,2.7,8.5);x=c.px+dx/l*L;z=c.pz+dz/l*L;dx=x-WD.x;dz=z-WD.z;l=hyp(dx,dz);if(l>12.4){x=WD.x+dx/l*12.4;z=WD.z+dz/l*12.4}return[x,z]};
const boxTick=(dt,a)=>{for(const c of CO){if(!c.m)continue;if(c.st===1){c.t+=dt;const u=clamp(c.t/c.T),w=u*u;c.m.position.set(lerp(c.px,c.x,u),lerp(TOP,WD.y+.12,w)+Math.sin(u*PI)*.9,lerp(c.pz,c.z,u));c.m.rotation.set(u*TAU*.0+Math.sin(u*PI)*.7,c.a0+u*1.4,Math.sin(u*PI)*.5);
   if(u>=1){c.st=2;c.a1=c.a0+1.4;c.m.rotation.set(0,c.a1,0);c.m.position.y=WD.y+.12;const s=Math.sin(c.a1),k=Math.cos(c.a1);for(const o of c.ob){o.x=c.x+s*o.d;o.z=c.z+k*o.d;o.r=.62}
    G.shakeAt(c,.6);G.sfx&&G.sfx.boom({x:c.x,y:WD.y,z:c.z,s:2},4);G.dust(c.x,WD.y,c.z,16,3.6,1.1);G.crack(c.x,WD.y,c.z,2.4,[1.2,.9,.5]);if(a){a.lm=MV.ding.L[4];G.shocks.push({x:c.x,y:WD.y,z:c.z,r:.3,R:2.9,sp:15,d:32,p:62,by:a,hit:new Set()})}G.ringFx(c.x,WD.y,c.z,.4,3,.3,[1.8,1.1,.5],.7)}}
  else if(c.st===0){c.m.position.set(c.px,TOP,c.pz);c.m.rotation.set(0,c.a0,0)}c.m.visible=c.st<3;c.d.visible=c.st===3;if(c.st===3)c.d.position.set(c.x,WD.y+.02,c.z)}};
// ---------------------------------------------------------------- how he thinks
class Ding{
  constructor(a){this.a=a;a.posK=()=>this.pose();this.reset()}
  reset(){this.cd=1.4;this.last=-1;this.n=0;this.rg=0;this.lt=0;this.wk=0;this.q=[];this.hold=1;this.sl=0;this.yk=0;this.crash=0;putBack();CH.loose=0}
  start(){this.wk=1;this.wt=2.5}
  intro(){G.introCam(this.a)}
  next(){const i=this.q.shift();if(i!=null){this.last=i;this.a.begin(this.a.M.L[i],'L')}}
  // where the left hand is drawn to, seen from inside him
  hand(p){if(!this.hold)return p;const a=this.a,r=Math.atan2(HOLE.x-a.x,HOLE.z-a.z)-a.yaw,s=Math.sin(r),c=Math.cos(r);return{...p,lh:[clamp(s*.55+.16,-.05,.66),.02,clamp(c*.52,-.36,.6)]}}
  pose(){const a=this.a;if(a.dead)return null;if(a.state==='atk')return this.blow();if(a.state!=='free')return null;
    if(!this.wk||this.wt>1.6)return[PULL,5];if(this.lt>0)return this.lt>2.5?[PULL,6]:this.lt>1.3?[LOOK,3.2]:[OPEN,4];
    if(this.hold)return[this.hand(a.gait0>.2?G.RUN.wuzhu:G.IDLE.wuzhu),7];return[FREE,8]}
  blow(){const a=this.a,m=a.mv;if(!m)return null;const i=a.M.L.indexOf(m),A=ACT[i];if(!A)return null;const[f,u]=a.phase(a.vl||0),H=p=>i===4||i===5||!this.hold?p:this.hand(p);
    if(f===0)return i===7&&u<.4?[DUCK,8]:[H(A[0]),u>.86?14:6.5];if(i===6&&f===1){Object.assign(SPIN,H(ACT[6][1]));SPIN.hr=[0,-.5+(TAU+.5)*Math.min(1,u),0];return[SPIN,60]}
    if(f===1)return u<.55||i===2||i===3||i>=10||i===4||i===5||i===7?[H(A[1]),34]:[H(A[2]),26];return u<.62?[H(A[2]),9]:[this.hold?this.hand(G.IDLE.wuzhu):FREE,5]}
  landed(m){const a=this.a,i=a.M.L.indexOf(m),p=G.P;
    if(i===4){this.yk=1;G.sfx&&G.sfx.crack&&G.sfx.crack(a);const L=CO.filter(c=>c.st===0&&c.m);if(!L.length||!p)return;L.sort((s,t)=>hyp(s.px-p.x,s.pz-p.z)-hyp(t.px-p.x,t.pz-p.z));const c=L[0];[c.x,c.z]=aimAt(c,p,.35);c.st=1;c.t=0;c.T=1.12;G.teleFx(c.x,WD.y,c.z,2.9,1.12);G.dust(c.px,TOP,c.pz,8,1.6,.7)}
    if(i===5)this.yk=1;
    // his own blows go through what stands in the way
    if([2,7,10,12].includes(i)){const x=a.x+Math.sin(a.yaw)*2.6,z=a.z+Math.cos(a.yaw)*2.6;for(const c of CO)if(c.st===2&&hyp(c.x-x,c.z-z)<3)wreck(c)}if(i<2||i===8||i===9||i===6)for(const c of CO)if(c.st===2&&hyp(c.x-a.x,c.z-a.z)<4.6&&(i===6||Math.abs(angDiff(a.yaw,Math.atan2(c.x-a.x,c.z-a.z)))<1.3))wreck(c)}
  letGo(){this.rg=1;this.lt=4;this.q=[];const a=this.a;a.po=0}
  tick(dt){const a=this.a,t=G.P,L=a.M.L;boxTick(dt,a);a.gait0=a.mvd||0;this.yk=Math.max(0,this.yk-dt*1.8);if(a.dead)return;
    if(!this.wk){a.mx=a.mz=0;a.faceT=PI;if((this.br=(this.br||0)-dt)<0){this.br=2.6;this.yk=.5;if(t&&hyp(t.x-a.x,t.z-a.z)<30)G.sfx&&G.sfx.thump(a)}return}
    if(this.wt>0){const w0=this.wt;this.wt-=dt;a.mx=a.mz=0;a.faceT=this.wt>1.7?PI:Math.atan2(t.x-a.x,t.z-a.z);if(w0>1.7&&this.wt<=1.7){G.sfx&&G.sfx.rage(a);G.shakeAt(a,.4)}if(this.wt<=0)this.cd=.3;return}
    // as far as the chain goes, and no further
    if(this.hold){const dx=a.x-HOLE.x,dz=a.z-HOLE.z,l=hyp(dx,dz);if(l>TETH){a.x=HOLE.x+dx/l*TETH;a.z=HOLE.z+dz/l*TETH;a.kx=a.kz=0;this.yk=Math.max(this.yk,.3)}}
    // a charge that meets stone, or a box
    if(a.state==='atk'&&a.mv===L[11]&&a.phase()[0]===1){let hit=null;for(const c of CO){if(hyp(c.px-a.x,c.pz-a.z)<a.r+1.75)hit=[c.px,c.pz,1];if(c.st===2&&hyp(c.x-a.x,c.z-a.z)<a.r+1.35){wreck(c);hit=hit||[c.x,c.z,0]}}
      if(hit){a.state='reel';a.t=0;a.mv=null;a.trail.on=false;const dx=a.x-hit[0],dz=a.z-hit[1],l=hyp(dx,dz)||1;a.kx=dx/l*5;a.kz=dz/l*5;G.shakeAt(a,.7);G.dust(a.x,a.y,a.z,18,4,1.2);G.sfx&&G.sfx.boom(a,5);if(hit[2]){for(let i=0;i<24;i++)G.spark(hit[0]+dx/l,WD.y+1+RD()*2.6,hit[1]+dz/l,dx/l*(2+RD()*4)+(RD()-.5)*3,1+RD()*4,dz/l*(2+RD()*4)+(RD()-.5)*3,.9,.1+RD()*.18,[.55,.5,.42],1,{g:12,a:.95,fl:WD.y+.03})}const k=hit[2]?.5:.3;a.po+=a.poM*k;a.poT=5;if(a.po>=a.poM)a.crack(dx/l,dz/l);else this.cd=hit[2]?1.5:1;this.q=[];G.ui.word(hit[2]?'撞在石柱上':'撞散了棺材');return}}
    if(a.state!=='free')return;if(!G.run.fight||G.run.boss!==a){a.mx=a.mz=0;a.faceT=PI;return}
    if(!t||t.dead){a.mx=a.mz=0;return}const dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ed=d-a.r-t.r,ang=Math.atan2(dx,dz),off=Math.abs(angDiff(a.yaw,ang)),go=i=>{this.last=i;this.n++;a.begin(L[i],'L')};
    const left=CO.filter(c=>c.st===0).length;
    // there is nothing left to pull down. he looks at his hand
    if(!this.rg&&(a.hp<a.hpM*.5||!left&&this.cd<.2))this.letGo();
    if(this.lt>0){const l0=this.lt;this.lt-=dt;a.mx=a.mz=0;a.faceT=this.lt>1.3?PI:ang;const at=x=>l0>x&&this.lt<=x;
      if(at(3.7)){this.yk=1;G.sfx&&G.sfx.crack&&G.sfx.crack(a)}if(at(2.5)){this.hold=0;CH.loose=.001;G.sfx&&G.sfx.gate();G.shake(.12)}
      // he waits for it. dust, a few stones, and then nothing at all
      if(this.lt<2.4&&this.lt>1.5&&RD()<dt*50){const x=(RD()-.5)*5;G.spark(x,WD.y+6+RD()*9,HOLE.z+1.4,0,-1,.3,1.6,.2+RD()*.2,[.4,.36,.3],1,{g:7,a:.6})}if(at(2.3))G.shake(.35);
      if(at(1.2))G.run.enrage(a);if(this.lt<=0){a.b.atk=1.1;a.b.sp=1.45;this.q=[];go(ed>5?7:8);if(this.last===8)this.q=[9,10];this.cd=.7}return}
    a.faceT=ang;this.cd-=dt;if(this.q.length){go(this.q.shift());return}
    if(ed>6)this.cd-=dt*.4;const heal=t.state==='heal'&&this.cd<.8;
    // from far off he sends one thing, and then he comes himself
    this.fr=ed>8&&!this.rg?Math.max(0,(this.fr||0)-dt):0;
    if((this.cd<0&&!(this.fr>0))||heal){if(ed>8)this.fr=3.4;const w=Array(13).fill(0);
      if(!this.rg){if(off>1.6&&ed<3.4)w[6]=4;else if(ed<3.4){w[0]=2.2;w[2]=1.5;w[3]=.7;w[6]=.4;w[4]=left?.5:0;w[5]=.25}else if(ed<6.4){w[3]=1.5;w[0]=.8;w[4]=left?1:0;w[5]=.9}else{w[4]=left?1.5:0;w[5]=1.4}if(heal)w[4]+=left?2:0;if(this.n<1){w.fill(0);w[ed<4?0:4]=1}}
      else{if(off>1.6&&ed<3.2)w[6]=3.4;else if(ed<3.6){w[8]=2.4;w[2]=1;w[3]=.8;w[12]=.5;w[11]=.3}else if(ed<7){w[8]=.7;w[7]=1.3;w[11]=1.2;w[12]=1.1;w[3]=.9}else{w[7]=1.3;w[11]=1.7;w[12]=1.1}if(heal){w[7]+=1;w[11]+=1}}
      if(this.last>=0)w[this.last]*=.25;let s=w.reduce((q,o)=>q+o,0)*RD();for(let i=0;i<13;i++){s-=w[i];if(w[i]&&s<=0){go(i);if(i===0)this.q=RD()<.62?[1]:RD()<.5?[2]:[];else if(i===8)this.q=RD()<.7?[9,10]:[9];this.cd=(this.rg?.32:.62)+RD()*.5;return}}}
    // the coffins are not walls to him
    if(ed>1.6){a.mx=dx/d;a.mz=dz/d;for(const c of CO)if(c.st===2&&hyp(c.x-a.x,c.z-a.z)<a.r+1.25&&Math.abs(angDiff(ang,Math.atan2(c.x-a.x,c.z-a.z)))<1.1)wreck(c)}else a.mx=a.mz=0}
}
G.MINDS.ding=Ding;
// ---------------------------------------------------------------- brought down: both knees, both hands on the stone. at the last one the left hand opens
const D0=Q([-.20,-.14,.50],[-.04,.99,.05],[.52,0,0],{hr:[.12,0,0],hd:[.30,0,0],lh:[.06,.02,.52],h:[0,-.44,.0],fw:1.4}),D1=Q([-.50,-.40,.10],[-.6,-.5,.6],[-.34,.20,.12],{hr:[-.1,.1,0],hd:[-.45,.2,.1],lh:[.62,.06,.22],h:[0,-.44,-.14],fw:1.5});
const mix=(j,o)=>{const r={...D0};for(const n in o)r[n]=D0[n].map((v,i)=>v+o[n][i]*j);return r};
if(G.VIC)G.VIC.ding={open:t=>[mix(Math.sin(t*3.4)*.5+.5,{c:[.05,0,0],h:[0,-.02,0]}),8],
 ex(t,H){let i=-1;for(let q=0;q<H.length;q++)if(t>=H[q][0])i=q;if(i<0)return[D0,12];const E=t-H[i][0],L=i===H.length-1,j=Math.max(0,1-E/(L?.9:.24));if(L)return j>.2?[D1,j>.85?50:11]:[D0,6];const s=i%2?1:-1;return[mix(j,{c:[-.18,.18*s,.08*s],hd:[-.2,.3*s,.1*s],h:[0,.03,-.08]}),j>.6?55:15]},
 rise:u=>u<.5?[D0,8]:[DUCK,6],
 on(x,a,i,fin){x.rig.world(1,0,.2,.2,V);const n=fin?40:10;for(let q=0;q<n;q++){const h=RD()*TAU,v=1.4+RD()*(fin?4.4:2.2);G.spark(V.x+(RD()-.5)*.5,V.y+(RD()-.5)*.8,V.z+(RD()-.5)*.5,Math.sin(h)*v,1.2+RD()*3,Math.cos(h)*v,.8+RD()*.6,.09+RD()*(fin?.2:.1),q%4?[.5,.44,.36]:[.85,.82,.74],1,{g:11,a:.95,dr:.8,fl:x.y+.03})}G.dust(x.x,x.y,x.z,fin?18:5,2.6,1.1);if(fin)G.shakeAt(x,.35)}};
// ---------------------------------------------------------------- the fight, and what he leaves
G.BOSSES.ding={id:'ding',city:'xuan',ord:0,k:'ding',dK:1,x:0,y:33,z:-53.4,yaw:PI,c:[0,-48],in:[0,33,-36,PI],curse:'grip',line:'五个人拉住的山，只剩他还没撒手',word:'手松开了。山没有塌',down:'他撒手了',rem:[0,33,-47],view:'boss',cut:[0,-48,17]};
G.CURSES.grip={n:'不撒手',c:[1.7,1.1,.45],from:'五丁·末',up:'蓄力的时候，怎么打都打不断',down:'闪避的距离短两成',line:'他攥了三百年，手指早就伸不直了。现在你的也是。'};
{const h0=G.Actor.prototype.hurt,t0=G.Actor.prototype.tick;
 G.Actor.prototype.hurt=function(d,p,by,dx,dz,o){if(this.isP&&this.curse==='grip'&&this.state==='charge'&&!(o&&(o.grab||o.thrown))){const c=this.poC;this.poC=9999;const r=h0.call(this,d,p,by,dx,dz,o);if(this.poC>5000)this.poC=c;return r}return h0.call(this,d,p,by,dx,dz,o)};
 G.Actor.prototype.tick=function(dt){if(this.isP&&this.curse==='grip'&&this.state==='evade'){const x=this.x,z=this.z;t0.call(this,dt);if(this.state==='evade'){const nx=x+(this.x-x)*.8,nz=z+(this.z-z)*.8,g=G.ground(nx,nz,this.y,1,1);if(g!==null){this.x=nx;this.z=nz;this.y=g}}return}return t0.call(this,dt)}}
// ---------------------------------------------------------------- the chain follows his hand, or goes home without him
G.hook('run',()=>{putBack();CH.loose=0},'xuan');
G.hook('prop',(M,dt)=>{if(!CH.m)return;const B=M&&M.bs&&M.bs.ding,a=B&&B.a,on=a&&!(M.R.boss.ding);if(!a&&!CH.loose||M&&M.R.boss.ding&&!CH.loose){boxTick(dt,null);CH.m.visible=false;return}CH.m.visible=true;
  if(CH.loose>0){CH.loose+=dt;const u=CH.loose/1.25;if(u>=1){CH.m.visible=false;return}const k=u*u;CH.lay(CH.hx,lerp(CH.hy,WD.y+.1,Math.min(1,u*5)),CH.hz,HOLE.x,HOLE.y,HOLE.z,1.9,k*.985);return}
  if(!a||!a.vis&&hyp(M.p.x-a.x,M.p.z-a.z)>60)return;a.rig.world(5,-.025,-.076,-.006,V2);const d=hyp(V2.x-HOLE.x,V2.z-HOLE.z),y=a.ai&&a.ai.yk||0;CH.hx=V2.x;CH.hy=V2.y;CH.hz=V2.z;const sag=clamp((TETH+1-d)*.24,.12,2.6)*(1-.8*Math.min(1,y))+(y>0?Math.sin(G.time*44)*.10*y:0);CH.lay(V2.x,V2.y,V2.z,HOLE.x,HOLE.y,HOLE.z,sag)},'xuan');
}
