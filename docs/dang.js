// 当圹: the glazed beast set at the mouth of a grave. it keeps thieves out, and it keeps the dead in
// loaded after su.js: needs the sculpting helpers, the minds and the actor
'use strict';
{
const T=THREE,{B,M,W}=G.parts,{e,zs,horn,legs,arms,hY}=G.sculpt,MO=G.MONSTERS,MV=G.MOVES,A=G.poseAim,P=o=>Object.assign({},G.POSE0,o),RD=Math.random;
const CR=0xd2c39d,AM=0x9c7434,AM2=0x705026,GR=0x40704f,GR2=0x294a3a,CO=0x33507c,CLAY=0xc9b696,CLAY2=0xa38b6b,INK=0x1c1517,HORN=0x8d765a,HORN2=0x5c4836,TON=0x9c2a1c,GL=M.bone;
// talons: three long hooks that lie along the way the hand points, so a swing leaves a mark in the air
W.talon=s=>{s.p(B.w,K=>{for(let i=0;i<4;i++){const u=i-1.5;horn(K,[[.0,.02,u*.05],[.02,.17,u*.078],[-.01,.3,u*.09],[-.075,.42-.02*Math.abs(u),u*.088]],t=>.037*(1-t*.94),i%2?0xe0d3b4:0xd4c5a2,M.bone,7,{flat:.8})}});return{tip:.62,mid:.12}};
// glaze that ran before it set: an upper coat with a torn lower edge laid over the one below
const run=(K,sec,seg,c,jag,o={})=>K.loft(sec.map((v,i)=>{const w=[...v],q=1.018+(o.up||0);w[3]*=q;w[8]*=q;if(w[7])w[7]*=q;return w}),seg,c,GL,{jag,g0:1.15,g1:.92,...o});
MO.dang={n:'当圹',boss:1,wp:'talon',hp:2100,po:400,sp:2.5,turn:2.7,notes:0,scale:2.24,r:.98,xr:.35,noGrip:1,lean:.1,peel:.35,ap:60,dim:{hip:.76,wst:.27,sh:.6,shw:.355,ul:.41,fl:.43,tl:.355,sl:.305,hw:.235,nk:.5,ank:.08},
mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18;
  // ---- haunches: a beast's, folded, each with the whorl the potter always cut there
  for(const q of[1,-1]){const h=q>0?B.tL:B.tR,k=h+1,f=h+2,x=q*d.hw,hy=d.hip-.03,ky=hy-d.tl,an=d.ank;
    const th=[e(ky-.03,.098,.112,.014,x),e(ky+.08,.135,.165,.014,x),e(ky+.2,.178,.218,-.006,x*1.02),e(ky+.31,.182,.21,-.022,x),e(hy+.06,.14,.15,-.01,x*.88)];
    s.p(h,K=>{K.loft(th,14,CR,GL,{cap:2});run(K,th.slice(1),14,AM,.12);const L=[];for(let i=0;i<=16;i++){const t=i/16,a=t*TAU*1.35+.6,r=.105*(1-t*.86);L.push([x+q*(.18+.012*(1-t)),ky+.2+Math.sin(a)*r,-.0+Math.cos(a)*r])}horn(K,L,t=>.013*(1-t*.5),GR2,GL,5,{flat:.7})},k,(a,b)=>smooth(ky+.08,ky-.02,b)*.5);
    const sh=[e(an+.03,.066,.07,.006,x),e(an+.13,.06,.07,-.012,x),e(an+.25,.085,.1,-.012,x),e(ky+.03,.09,.1,.01,x)];
    s.p(k,K=>{K.loft(sh,12,CR,GL,{cap:2});run(K,sh.slice(1),12,GR,.09);horn(K,[[x,ky-.09,.1],[x,ky-.0,.125],[x,ky+.075,.1]],[.05,.03],AM,GL,7);for(let i=0;i<4;i++){const a=-PI/2+(i-1.5)*.28;horn(K,[[x+Math.cos(a)*.07,an+.2-i%2*.05,Math.sin(a)*.085],[x+Math.cos(a)*.1,an+.1-i%2*.05,Math.sin(a)*.15]],[.026,.002],AM2,GL,5)}},f,(a,b)=>smooth(an+.12,an,b)*.4);
    // foot: a broad paw, four toes, claws that have worn the plinth
    s.p(f,K=>{K.loft([zs(-.1,.07,.055,-.005,x),zs(-.03,.095,.085,.005,x),zs(.08,.112,.078,.0,x),zs(.16,.1,.056,-.02,x)],12,CR,GL,{cap:3});for(let i=0;i<4;i++){const u=(i-1.5)*.052;horn(K,[[x+u,-.005,.12],[x+u*1.25,.012,.19],[x+u*1.35,-.03,.235]],[.036,.028],CR,GL,7);horn(K,[[x+u*1.35,-.01,.235],[x+u*1.42,-.016,.285],[x+u*1.44,-.062,.318]],[.02,.002],0xe0d3b4,M.bone,5)}})}
  // ---- the body: chest thrown out, ribs drawn round the belly like hoops
  const S=[e(d.hip-.14,.19,.17,-.02),e(d.hip,.25,.22,-.02),e(Y-.1,.27,.235,.0),e(Y+.06,.285,.255,.03),e(Y+.22,.325,.285,.045),e(Y+.36,.335,.27,.03),e(Y+.47,.25,.21,.0),e(Y+.55,.15,.15,-.0)];
  s.p(B.ch,K=>{K.loft(S.slice(2),22,CR,GL,{cap:2});run(K,S.slice(4),22,GR,.17);run(K,S.slice(5),22,AM,.13,{up:.012});
    // chest and belly left pale, with ink ribs
    for(let i=0;i<5;i++){const yy=Y-.03+i*.075,L=[];const w=lerp(.72,.95,i/4);for(let j=0;j<=12;j++){const a=PI/2+(j/12*2-1)*w,t=clamp((yy-(Y+.06))/.3),rx=lerp(.287,.337,t),rz=lerp(.258,.272,t);L.push([Math.cos(a)*rx*1.02,yy-.035*Math.pow(Math.abs(j/6-1),2),Math.sin(a)*rz*1.035+lerp(.03,.036,t)])}horn(K,L,t=>.014*Math.sin(PI*clamp(t*.9+.05))+.003,i%2?AM2:CR,GL,5,{flat:.8})}
    // back: a crest of flames
    for(let i=0;i<5;i++){const yy=Y+.02+i*.115,z=-.2-.03*Math.sin(i);horn(K,[[0,yy,z],[0,yy+.07,z-.14-.02*i],[0,yy+.2+.02*i,z-.2-.035*i]],[.062,.002],i%2?GR:AM,GL,6,{flat:.38,up:[1,0,0]})}
    // shoulders heaped up, whorls on them, and the fire that stands off them like wings
    for(const q of[1,-1]){const x=q*d.shw;K.loft([e(sy-.12,.12,.13,.0,x*.9),e(sy-.02,.165,.175,.0,x*.94),e(sy+.08,.15,.16,-.01,x*.88),e(sy+.15,.07,.09,-.02,x*.74)],14,AM,GL,{cap:3});
      const F=[[.30,.62,-.05,.074,AM],[.50,.52,-.07,.068,GR],[.63,.33,-.1,.06,CR],[.66,.12,-.12,.052,AM],[.56,-.06,-.12,.042,GR],[.12,.60,-.12,.06,CR]];
      F.forEach(([dx,dy,dz,r,c],i)=>{const bx=x*.92+q*.06*(i<5?1:.2),by=sy+.06-i*.022,L=[[bx,by,-.06],[bx+q*dx*.42,by+dy*.30+.03,-.08+dz*.4],[bx+q*dx*.60,by+dy*.62+.02,-.09+dz],[bx+q*dx*.50,by+dy*.88+.03,-.09+dz*1.3],[bx+q*dx*.72,by+dy*1.12+.05,-.1+dz*1.8]];const Q=[];for(let j=0;j<L.length-1;j++)for(let m=0;m<4;m++){const t=m/4,p0=L[Math.max(0,j-1)],p1=L[j],p2=L[j+1],p3=L[Math.min(L.length-1,j+2)];Q.push([0,1,2].map(n=>.5*(2*p1[n]+(p2[n]-p0[n])*t+(2*p0[n]-5*p1[n]+4*p2[n]-p3[n])*t*t+(3*p1[n]-p0[n]-3*p2[n]+p3[n])*t*t*t)))}Q.push(L[4]);horn(K,Q,t=>r*(1.05-t)*(1+.35*Math.sin(t*9))+.002,c,GL,8,{flat:.42,up:[0,.3,1],g0:.8,g1:1.25});if(i<5)horn(K,Q.slice(0,12).map(p=>[p[0],p[1],p[2]+.03]),t=>.014*(1-t)+.002,i%2?CR:GR2,GL,4,{flat:.5})});}
  },B.hip,(a,b)=>smooth(Y+.02,Y-.12,b)*.6);
  s.p(B.hip,K=>{K.loft(S.slice(0,4),20,CR,GL,{cap:1});run(K,S.slice(1,4),20,AM,.1);
    // tail, laid up against the back
    const L=[[0,d.hip-.03,-.2],[.05,d.hip-.09,-.36],[.02,d.hip+.05,-.48],[-.05,d.hip+.22,-.46],[.0,d.hip+.4,-.52]];horn(K,L,t=>.05*(1-t)+.012,AM,GL,8);for(let i=0;i<4;i++)horn(K,[[0,d.hip+.33,-.5],[(i-1.5)*.06,d.hip+.48,-.55],[(i-1.5)*.05,d.hip+.62,-.6-.02*i]],[.03,.002],i%2?GR:CR,GL,5,{flat:.5});
    // the mane goes on round the hips and hangs there in wet-looking locks
    for(let r=0;r<3;r++)for(let i=0;i<15;i++){const a=i/15*TAU+r*.2,sx=Math.cos(a),sz=Math.sin(a),yy=d.hip+.07-r*.085,l=.17+.05*((i*7+r*3)%4)/3,g=.262+r*.012;horn(K,[[sx*g,yy,sz*g*.88-.01],[sx*(g+.05),yy-l*.45,sz*(g+.05)*.9],[sx*(g+.022),yy-l,sz*(g+.02)*.9],[sx*(g+.06),yy-l*1.28,sz*(g+.06)*.9]],t=>.058*(1-t*.86),[AM2,GR,CR,AM,GR2][(i+r*2)%5],GL,6,{flat:.6,up:[sx,0,sz]})}
    // the plinth's own cord, so he could be lowered in
    for(let r=0;r<2;r++){const C=[];for(let i=0;i<=22;i++){const a=i/22*TAU;C.push([Math.cos(a)*.283,Y-.13+r*.035+Math.sin(a*2)*.008,Math.sin(a)*.246-.005])}horn(K,C,()=>.019,0x8d8064,M.cloth,5,{cap:0,j:.1})}},B.ch,(a,b)=>smooth(Y-.16,Y-.02,b)*.6);
  // ---- arms, too long, with a mane at the elbow
  arms(s,CR,CR,1.62,{mat:GL,cuff:0});
  for(const q of[1,-1]){const x=q*d.shw,ey=sy-d.ul,wy=ey-d.fl;s.p(q>0?B.uL:B.uR,K=>{run(K,[e(ey+.08,.088,.094,0,x),e(ey+.24,.104,.11,0,x),e(sy-.03,.12,.128,0,x),e(sy+.05,.1,.106,0,x)],12,AM,.1)});
    s.p(q>0?B.fL:B.fR,K=>{run(K,[e(wy+.1,.072,.072,.0,x),e(wy+.22,.08,.082,0,x),e(ey-.03,.092,.096,0,x),e(ey+.04,.085,.09,0,x)],12,GR,.1);for(let i=0;i<5;i++){const yy=ey-.02-i*.055;horn(K,[[x+q*.02,yy,-.07],[x+q*.05,yy+.05,-.17],[x+q*.03,yy+.13,-.24+.012*i]],[.032,.002],i%2?AM:GR2,GL,5,{flat:.55})}K.loft([e(wy-.0,.066,.062,0,x),e(wy+.035,.078,.074,0,x),e(wy+.07,.066,.064,0,x)],12,AM2,GL)});
    // left hand carries its own claws; the right one's are the weapon
    s.p(q>0?B.hL:B.hR,K=>{K.loft([e(wy-.13,.05,.085,.005,x),e(wy-.07,.066,.1,.005,x),e(wy-.0,.056,.07,0,x)],11,CR,GL,{cap:1});if(q>0)for(let i=0;i<4;i++){const u=i-1.5;horn(K,[[x-.01,wy-.09,u*.045],[x+.01,wy-.22,u*.066],[x-.03,wy-.33,u*.074],[x-.09,wy-.41,u*.07]],t=>.032*(1-t*.94),0xdacba8,M.bone,6)}})}
  // ---- the head. fired without glaze and painted cold, the way the best ones were
  s.p(B.hd,K=>{const h=y+.02;K.loft([e(h-.1,.15,.15,-.02),e(h+.02,.15,.16,-.01)],12,CR,GL);
    const sk=[e(h-.02,.10,.12,.03),e(h+.05,.155,.17,.035),e(h+.13,.18,.185,.02),e(h+.22,.19,.185,.0),e(h+.31,.17,.165,-.02),e(h+.385,.1,.105,-.03),e(h+.405,.03,.03,-.03)];K.loft(sk,18,CLAY,M.skin,{cap:3});
    // a cap of glaze that ran down over the brow and stopped above the eyes, with curls stamped along its edge
    run(K,sk.slice(3),18,AM2,.05,{up:.03});for(let i=0;i<7;i++){const a=(i-3)*.36,x=Math.sin(a)*.17,z=Math.cos(a)*.165-.01,yy=h+.335-Math.abs(i-3)*.012;horn(K,[[x*.7,h+.4,z*.5],[x,yy+.035,z],[x*1.12,yy-.02,z*1.12],[x*1.02,yy-.05,z*1.16]],t=>.034*(1-t*.7),i%2?GR2:AM,GL,6)}
    // brush marks that pull the face back into a snarl
    for(const q of[1,-1])for(let i=0;i<4;i++)horn(K,[[q*(.135-.006*i),h+.175-i*.032,.16-.012*i],[q*(.176-.004*i),h+.182-i*.04,.09],[q*(.186-.006*i),h+.2-i*.046,.02]],[.011,.003],INK,M.skin,4);
    // upper jaw and nose
    K.loft([zs(.13,.135,.07,h+.145),zs(.2,.128,.066,h+.145),zs(.262,.1,.05,h+.15),zs(.288,.05,.028,h+.155)],14,CLAY,M.skin,{cap:2});K.loft([zs(.2,.05,.04,h+.205),zs(.265,.062,.042,h+.2),zs(.298,.045,.028,h+.195)],10,CLAY2,M.skin,{cap:2});for(const q of[1,-1])horn(K,[[q*.028,h+.188,.292],[q*.038,h+.186,.303]],[.016,.004],INK,0,5);
    // the mouth: dark, wide open, and everything that is in it
    K.loft([zs(.06,.12,.075,h+.045),zs(.17,.118,.068,h+.05),zs(.225,.098,.05,h+.06)],12,0x1a0a0a,0,{cap:3});
    K.loft([zs(.04,.115,.04,h-.028),zs(.14,.112,.036,h-.036),zs(.21,.092,.03,h-.03),zs(.24,.05,.02,h-.022)],12,CLAY,M.skin,{cap:3});
    for(const q of[1,-1]){horn(K,[[q*.088,h+.1,.215],[q*.096,h+.03,.245],[q*.088,h-.035,.24]],[.02,.002],0xe8dcc0,M.bone,6);horn(K,[[q*.07,h-.02,.21],[q*.078,h+.05,.236],[q*.074,h+.1,.226]],[.017,.002],0xe8dcc0,M.bone,6);for(let i=0;i<3;i++)horn(K,[[q*(.012+i*.024),h+.1,.262-i*.008],[q*(.012+i*.024),h+.062,.268-i*.01]],[.011,.004],0xe8dcc0,M.bone,4)}
    horn(K,[[0,h-.005,.13],[0,h+.008,.23],[.004,h-.05,.3],[.01,h-.17,.315],[.0,h-.3,.295],[-.012,h-.42,.31]],t=>.046*(1-t*.55),TON,M.skin,8,{flat:.36,up:[1,0,0]});
    // eyes on stalks of clay, rolled out at you
    for(const q of[1,-1]){const x=q*.088,yy=h+.225,z=.158;K.loft([zs(z-.05,.066,.062,yy,x),zs(z,.062,.058,yy,x),zs(z+.028,.045,.042,yy,x)],12,INK,M.skin,{cap:2});K.loft([zs(z+.022,.042,.038,yy-.003,x),zs(z+.036,.03,.028,yy-.003,x),zs(z+.041,.004,.004,yy-.003,x)],12,0xffa23c,M.glow,{cap:2,j:0});K.loft([zs(z+.036,.012,.024,yy-.003,x),zs(z+.047,.002,.003,yy-.003,x)],8,INK,0,{cap:2,j:0});
      horn(K,[[q*.012,h+.232,.225],[q*.06,h+.272,.225],[q*.125,h+.318,.175],[q*.2,h+.41,.09]],t=>.044*(1-t*.8),GR2,GL,7,{flat:.8});horn(K,[[q*.03,h+.17,.215],[q*.09,h+.155,.21],[q*.15,h+.19,.15]],[.014,.006],INK,M.skin,4);
      // ears like leaves
      horn(K,[[q*.165,h+.2,-.0],[q*.26,h+.27,-.03],[q*.34,h+.4,-.07]],t=>.066*Math.sin(PI*clamp(t*.86+.18))+.002,CLAY,M.skin,8,{flat:.35,up:[0,.2,1]});horn(K,[[q*.18,h+.215,.02],[q*.255,h+.28,-.0],[q*.315,h+.37,-.04]],t=>.034*Math.sin(PI*clamp(t*.86+.18)),TON,M.skin,5,{flat:.3,up:[0,.2,1]})
      // antlers: an old stag's, tied on with wire
      const base=[q*.085,h+.35,-.03],mn=[base,[q*.17,h+.52,-.1],[q*.33,h+.68,-.14],[q*.42,h+.88,-.1],[q*.40,h+1.1,-.02]];const at=t=>{const u=t*(mn.length-1),i=Math.min(mn.length-2,u|0),f=u-i;return mn[i].map((v,j)=>lerp(v,mn[i+1][j],f))};horn(K,Array.from({length:17},(_,i)=>at(i/16)),t=>.042*(1-t*.86),HORN,M.wood,8);K.loft([e(h+.335,.055,.055,-.03,q*.085),e(h+.36,.062,.062,-.03,q*.088),e(h+.385,.048,.048,-.035,q*.095)],9,HORN2,M.wood);
      for(const[t,dx,dy,dz,r]of[[.14,.03,.17,.21,.026],[.42,.2,.16,.02,.026],[.56,-.09,.24,.06,.024],[.76,.17,.17,-.04,.02],[.84,-.13,.15,.05,.016]]){const b=at(t);horn(K,[b,[b[0]+q*dx*.6,b[1]+dy*.42,b[2]+dz*.7],[b[0]+q*dx,b[1]+dy,b[2]+dz]],[r,.002],HORN,M.wood,6)}}
    // mane: curls, stamped one by one
    const R=RNG(31);for(let r=0;r<4;r++)for(let i=0;i<11;i++){const a=PI+(i/10*2-1)*(1.95-r*.08),rr=.17+r*.045,yy=h+.3-r*.12;const px=Math.sin(a)*-1*rr*1.08,pz=Math.cos(a)*rr-.02;if(pz>.1&&r<1)continue;const c=[AM2,GR2,AM,GR][(i+r)%4];const o=[px,yy,pz],ux=px/rr,uz=pz/rr;horn(K,[o,[o[0]+ux*.06,o[1]-.02,o[2]+uz*.06],[o[0]+ux*.085,o[1]-.09,o[2]+uz*.085],[o[0]+ux*.05,o[1]-.135-R()*.03,o[2]+uz*.05],[o[0]+ux*.09,o[1]-.17,o[2]+uz*.09]],t=>.036*(1-t*.75),c,GL,6)}});
}};
const mv=(k,wu,ac,rc,d,p,st,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st,re},o);
MV.dang={L:[
  mv('r',.9,.2,.5,24,40,0,1.75,{lun:1.6,armor:1}),            // 0 swipe
  mv('l',.52,.2,.55,24,40,0,1.75,{lun:1.6,armor:1}),          // 1 and back
  mv('o',1.05,.16,1.3,36,90,0,1.7,{lun:1.2,armor:1,shock:{r:4.2,d:15,p:34,sp:13},big:1,hold:.42}),  // 2 both fists
  mv('o',1.2,.16,1.35,38,90,0,1.8,{jump:12,armor:1,shock:{r:4.8,d:16,p:40,sp:13},big:1,far:14}),    // 3 off the plinth, onto you
  mv('t',1.0,.4,1.2,30,70,0,1.5,{lun:10,armor:1,far:14,big:1}),     // 4 antlers
  mv('x',.8,.2,1.1,30,60,0,1.8,{lun:1.4,armor:1}),            // 5 closing both arms
  mv('s',.75,.42,1.0,24,56,0,1.9,{lun:.5,armor:1}),           // 6 round, for whoever hides behind
  mv('p',1.35,.18,1.4,12,40,0,1.7,{armor:1,shock:{r:9,d:22,p:60,sp:11},big:1})]};     // 7 stamps the lid down
[['右抓','他抓完一把还有第二把，等两把都过去再还手'],['回抓','跟着上一把来的。别急着还手'],['合掌','举得越久，落得越晚。看见手往下掉再躲'],['扑棺','地上有圈。往他身后躲，别往后退'],['抵角','往旁边躲。他直着来，拐不了弯'],['合抱','离开他胸前。绕到他身侧，他抱不着'],['回身','别一直待在他背后'],['封土','跺脚以后，那一圈到脚边时再闪，能穿过去']].forEach(([n,t],i)=>{MV.dang.L[i].nm=n;MV.dang.L[i].tp=t});
G.IDLE.talon=P({w:[-.42,-.52,.26],d:[-.05,-.55,.8],lh:[.44,-.5,.28],c:[.34,0,0],hd:[-.22,0,0],h:[0,-.14,0],fw:.7});
G.RUN.talon=P({w:[-.42,-.5,.3],d:[-.1,-.3,.95],lh:[.44,-.52,.2],c:[.44,0,0],hd:[-.34,0,0],h:[0,-.16,0]});
// as the potter left him: on his haunches, hands down between his feet, looking straight out
const SIT=G.SITB=P({h:[0,-.44,-.05],hr:[-.05,0,0],c:[.12,0,0],hd:[-.05,0,0],w:[-.17,-.66,.4],d:[.0,-.92,.38],lh:[.17,-.7,.4],fw:.0});
const RISE=G.poseAim({h:[0,.02,.0],hr:[-.06,0,0],c:[-.42,0,0],hd:[-.28,0,0],w:[-.62,.02,.1],d:[-.7,.45,.5],lh:[.62,.02,.1],fw:1.0});
// every blow has three pictures: drawn back, landed, carried through. both hands are his weapon
const Q=(w,d,lh,c,o={})=>P({w,d,lh,c,...o}),ACT=[
  [Q([-.92,.2,-.3],[-.6,.6,-.5],[.4,-.4,.45],[-.08,-.85,.1],{hr:[0,-.4,0],hd:[-.1,.5,0],h:[-.05,-.12,-.12],fw:1.2}),Q([-.05,-.1,.84],[.1,-.1,1],[.5,-.3,.0],[.34,.15,0],{hr:[.05,.1,0],hd:[-.2,0,0],h:[0,-.2,.14],fw:1.4}),Q([.62,-.42,.42],[.8,-.5,.2],[.6,-.25,-.4],[.42,.85,-.1],{hr:[.05,.45,0],hd:[-.2,-.5,0],h:[.05,-.24,.16],fw:1.5})],
  [Q([.5,-.1,.4],[.8,.3,.1],[.92,.2,-.25],[.05,.9,-.1],{hr:[0,.45,0],hd:[-.1,-.5,0],h:[.05,-.14,-.08],fw:1.2}),Q([-.3,-.1,.8],[-.3,-.1,1],[.05,-.12,.8],[.34,-.05,0],{hr:[.05,-.1,0],hd:[-.2,0,0],h:[0,-.2,.14],fw:1.4}),Q([-.85,-.25,.05],[-.9,-.2,-.2],[-.5,-.42,.45],[.42,-.85,.1],{hr:[.05,-.45,0],hd:[-.2,.5,0],h:[-.05,-.24,.16],fw:1.5})],
  [Q([-.22,.78,-.02],[-.05,.9,-.4],[.22,.78,-.02],[-.42,0,0],{hr:[-.1,0,0],hd:[-.05,0,0],h:[0,.05,-.1],fw:.9}),Q([-.2,-.62,.6],[0,-.75,.65],[.2,-.62,.6],[.92,0,0],{hr:[.25,0,0],hd:[-.6,0,0],h:[0,-.36,.2],fw:1.7}),Q([-.24,-.7,.5],[0,-.85,.5],[.24,-.7,.5],[.98,0,0],{hr:[.25,0,0],hd:[-.5,0,0],h:[0,-.42,.2],fw:1.8})],0,
  [Q([-.62,-.42,-.42],[-.3,-.2,-.9],[.62,-.42,-.42],[.5,0,0],{hr:[.15,0,0],hd:[.42,0,0],h:[0,-.36,-.3],fw:1.8}),Q([-.6,-.3,-.55],[-.3,.1,-.95],[.6,-.3,-.55],[.95,0,0],{hr:[.3,0,0],hd:[.3,0,0],h:[0,-.32,.36],fw:1.9}),Q([-.7,-.1,-.1],[-.6,.1,.6],[.7,-.1,-.1],[-.28,0,0],{hr:[-.05,0,0],hd:[-.5,0,0],h:[0,-.06,.1],fw:1.3})],
  [Q([-.95,.1,.12],[-.75,.3,.55],[.95,.1,.12],[-.3,0,0],{hr:[-.05,0,0],hd:[-.15,0,0],h:[0,-.02,-.12],fw:1.1}),Q([.02,-.18,.7],[.75,-.05,.6],[-.04,-.05,.66],[.44,0,0],{hr:[.1,0,0],hd:[-.25,0,0],h:[0,-.24,.22],fw:1.5}),Q([.12,-.25,.6],[.85,-.1,.4],[-.14,-.1,.56],[.5,0,0],{hr:[.1,0,0],hd:[-.2,0,0],h:[0,-.26,.2],fw:1.5})],
  [Q([-.7,-.1,-.45],[-.7,.1,-.7],[.3,-.3,.5],[.1,-.95,0],{hr:[0,-.55,0],hd:[-.1,.6,0],h:[0,-.2,0],fw:1.3}),Q([-.98,-.1,.1],[-.95,-.05,.25],[.9,-.05,-.1],[.2,-.25,0],{hd:[-.2,.2,0],h:[0,-.22,0],fw:1.4}),Q([-.6,-.45,.45],[-.4,-.5,.75],[.7,-.35,.1],[.36,.2,0],{hd:[-.2,0,0],h:[0,-.24,0],fw:1.5})],
  [Q([-.72,.55,.1],[-.4,.85,.2],[.72,.55,.1],[-.42,0,0],{hr:[-.1,0,0],hd:[-.35,0,0],h:[0,.07,-.05],fw:.5}),Q([-.5,-.72,.32],[-.2,-.9,.4],[.5,-.72,.32],[.7,0,0],{hr:[.2,0,0],hd:[-.55,0,0],h:[0,-.5,.05],fw:1.6}),Q([-.52,-.74,.3],[-.2,-.9,.4],[.52,-.74,.3],[.76,0,0],{hr:[.2,0,0],hd:[-.5,0,0],h:[0,-.5,.05],fw:1.6})]];
const DUCK=Q([-.5,-.6,-.25],[-.2,-.5,-.8],[.5,-.6,-.25],[.62,0,0],{hr:[.2,0,0],hd:[-.4,0,0],h:[0,-.55,0],fw:1.4});ACT[3]=ACT[2];
const SPIN=P(ACT[6][1]);
class Dang{
  constructor(a){this.a=a;a.posK=()=>this.pose();this.reset()}
  reset(){const a=this.a;this.cd=1.2;this.last=-1;this.n=0;this.rg=0;this.wake=0;this.q=[];this.wt=0;if(a.own){a.own.uInk.value=.93;a.own.uTone.value=1}}
  pose(){const a=this.a;if(a.dead)return null;if(a.state==='atk')return this.blow();if(a.state!=='free')return null;if(!this.wake)return[SIT,a.t<.2?60:9];if(this.wt>0){const t=this.wt;return t>1.15?[SIT,6]:t>.35?[RISE,7]:[G.IDLE.talon,6]}return null}
  // the arm gets there a hair before the blow counts
  blow(){const a=this.a,m=a.mv;if(!m)return null;const i=a.M.L.indexOf(m),A=ACT[i];if(!A)return null;const[f,u]=a.phase(a.vl||0);if(f===0)return i===3&&u<.42?[DUCK,8]:[A[0],u>.86?14:6.5];if(i===6&&f===1){SPIN.hr=[0,-.55+(TAU+.55)*Math.min(1,u),0];return[SPIN,60]}if(f===1)return u<.55||i===2||i===3||i===4||i===7?[A[1],34]:[A[2],26];return u<.62?[A[2],9]:[G.IDLE.talon,5]}
  start(){this.wake=1;this.wt=2.6}
  intro(){G.introCam(this.a)}
  next(){const i=this.q.shift();if(i!=null){this.last=i;this.a.begin(this.a.M.L[i],'L')}}
  // colour comes back into the clay from the feet up while he stands
  tick(dt){const a=this.a,t=G.P,I=a.own.uInk;if(a.dead){return}
    if(!this.wake){a.mx=a.mz=0;a.faceT=a.homeYaw;I.value=.93;return}
    if(this.wt>0){const w0=this.wt;this.wt-=dt;I.value=damp(I.value,0,1.25,dt);a.mx=a.mz=0;a.faceT=Math.atan2(t.x-a.x,t.z-a.z);
      if(RD()<dt*60)G.spark(a.x+(RD()-.5)*2,a.y+RD()*4,a.z+(RD()-.5)*1.6,(RD()-.5)*.5,-.6,(RD()-.5)*.5,1.2,.16,[.4,.36,.28],4,{g:5,fl:a.y});
      if(w0>1.15&&this.wt<=1.15){G.sfx&&G.sfx.rage(a);G.shakeAt(a,.5);for(let i=0;i<44;i++){const h=i/44*TAU;G.dust(a.x+Math.sin(h)*2.4,a.y,a.z+Math.cos(h)*2.4,1,3.2,1.1)}G.flakes(a.x,a.y+2.4,a.z,60,0,0,4,2,a.y+.03);G.dust(a.x,a.y,a.z,16,4,1.2)}if(this.wt<=0)this.cd=.35;return}
    I.value=damp(I.value,0,3,dt);if(a.state!=='free')return;if(!G.run.fight||G.run.boss!==a){a.mx=a.mz=0;a.faceT=a.homeYaw;return}
    this.cd-=dt;if(!t||t.dead){a.mx=a.mz=0;return}
    const dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ed=d-a.r-t.r,ang=Math.atan2(dx,dz),off=Math.abs(angDiff(a.yaw,ang)),L=a.M.L;a.faceT=ang;const go=i=>{this.last=i;this.n++;a.begin(L[i],'L')};
    if(this.q.length){const i=this.q.shift();go(i);return}
    if(!this.rg&&a.hp<a.hpM*.5){this.rg=1;a.b.atk=1.09;a.po=0;G.run.enrage(a);this.q=[3];go(7);this.cd=.8;return}
    if(ed>6)this.cd-=dt*.5;const heal=t.state==='heal'&&this.cd<.8;
    if(this.cd<0||heal){const w=[0,0,0,0,0,0,0,0];
      if(off>1.5&&ed<3.6)w[6]=4;else if(heal){w[4]=ed>4.5?2:0;w[3]=ed>4.5?1.4:0;w[0]=ed<=4.5?2:0}
      else if(ed<3.4){w[0]=2.2;w[2]=1.5;w[5]=1.2;w[6]=.4;w[7]=this.rg?.6:.3}else if(ed<7.5){w[0]=.7;w[3]=1.3;w[4]=1.2;w[7]=this.rg?.7:.2}else{w[3]=1.2;w[4]=1.8}
      if(this.last>=0)w[this.last]*=.25;if(this.n<1){w.fill(0);w[ed>5?4:0]=1}
      let s=w.reduce((q,o)=>q+o,0)*RD();for(let i=0;i<8;i++){s-=w[i];if(w[i]&&s<=0){go(i);
        // what follows depends on how it started; the last of a string is the one with the opening after it
        if(i===0)this.q=this.rg&&RD()<.55?[1,5]:RD()<.75?[1]:[1,2];else if(i===5&&this.rg&&RD()<.4)this.q=[2];this.cd=(this.rg?.25:.5)+RD()*.45;return}}}
    if(ed>1.7){a.mx=dx/d;a.mz=dz/d}else a.mx=a.mz=0}
};
// ---- brought to his knees: down on his hands like the thing he was made as. the last blow takes a tine off him
const D0=Q([-.34,-.86,.52],[-.1,-.8,.6],[.34,-.86,.52],[.86,0,0],{hr:[.24,0,0],hd:[-.34,.12,.1],h:[0,-.5,-.04],fw:1.5}),D1=Q([-.62,-.5,-.1],[-.4,-.7,.3],[.4,-.86,.42],[-.24,.3,.16],{hr:[-.1,.1,0],hd:[-.5,-.5,.3],h:[0,-.44,-.2],fw:1.6}),VT=V3();
const mixd=(j,o)=>{const r={...D0};for(const n in o)r[n]=D0[n].map((v,i)=>v+o[n][i]*j);return r};
if(G.VIC)G.VIC.dang={open:t=>[mixd(Math.sin(t*5)*.5+.5,{c:[-.05,0,0],h:[0,.02,0]}),8],
 ex(t,H){let i=-1;for(let q=0;q<H.length;q++)if(t>=H[q][0])i=q;if(i<0)return[D0,12];const e=t-H[i][0],L=i===H.length-1,j=Math.max(0,1-e/(L?.7:.24));if(L)return j>.25?[D1,j>.85?55:14]:[D0,7];const s=i%2?1:-1;return[mixd(j,{c:[-.2,.22*s,.1*s],hd:[-.2,.5*s,.16*s],h:[0,.05,-.12]}),j>.6?55:15]},
 rise:u=>u<.45?[D0,9]:[DUCK,7],
 on(x,a,i,fin){x.rig.world(2,.2,.75,-.05,VT);const n=fin?46:10;for(let q=0;q<n;q++){const b=q%3?[.52,.45,.35]:[.8,.7,.52],h=RD()*TAU,v=1.4+RD()*(fin?4.6:2.2);G.spark(VT.x+(RD()-.5)*.5,VT.y+(RD()-.5)*.7,VT.z+(RD()-.5)*.5,Math.sin(h)*v,1.4+RD()*3.4,Math.cos(h)*v,.8+RD()*.6,.09+RD()*(fin?.2:.1),b,1,{g:11,a:.95,dr:.8,fl:x.y+.03})}G.dust(x.x,x.y,x.z,fin?16:5,2.4,1);if(fin){G.flakes(x.x,x.y+1.6,x.z,46,.5,.4,4,1.8,x.y+.03);G.shakeAt(x,.35)}}};
G.MINDS.dang=Dang;G.GLOW.dang=[2.1,1.35,.5];
}
