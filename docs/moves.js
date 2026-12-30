// What every weapon can do: chains, branches, charged blows, answers, finishers
'use strict';
{
const mv=(k,wu,ac,rc,d,p,st,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st,re},o);
// L light chain. K what a held press turns into after one light, and after two or more. H and H2 the two stages of a charge, cf seconds to reach the second.
// D out of a step or roll, R out of a sprint, C answer after a block or a deflection, B behind an enemy, S thrown skill, U ultimate, X finishing blow (damage)
G.MOVES={
 // the quickest hands on the road: five taps and out. charged, a draw that goes through whoever is there
 xun:{L:[mv('r',.15,.11,.24,14,10,9,2.7,{lun:1}),mv('l',.12,.11,.24,14,10,9,2.7,{lun:1}),mv('g',.13,.11,.25,14,11,9,2.6,{lun:.9}),mv('l',.12,.11,.25,15,11,9,2.7,{lun:.9}),mv('t',.2,.13,.42,30,30,15,3.1,{lun:1.9})],
  K:[mv('x',.14,.13,.32,30,38,14,2.7,{lun:1.5}),mv('s',.14,.48,.36,16,19,21,2.9,{lun:1.5,tk:3,rev:2})],
  H:mv('t',.3,.15,.44,34,36,24,3.2,{lun:4.2}),H2:mv('t',.14,.32,.48,28,31,36,2.7,{lun:6.6,tk:3,thru:1,big:1}),cf:.78,
  D:mv('s',.1,.25,.3,24,20,11,2.8,{lun:1.6}),R:mv('t',.11,.17,.36,23,20,12,3,{lun:3.6}),C:mv('t',.1,.14,.36,36,48,11,3.2,{lun:1.8,armor:1}),X:118},
 // everything he does is late and nothing stops it
 shi:{L:[mv('r',.42,.17,.46,22,34,19,2.8,{lun:1.1}),mv('l',.38,.17,.46,22,34,19,2.8,{lun:1}),mv('o',.54,.14,.66,36,58,25,2.8,{lun:1.2,shock:{r:3.2,d:8,p:18}})],
  K:[mv('t',.2,.14,.42,22,68,18,2.2,{lun:1.3,bash:1}),mv('g',.38,.18,.58,52,110,28,2.9,{lun:1.1,lift:1})],
  H:mv('o',.58,.14,.72,40,78,36,3,{lun:1.6,shock:{r:4.6,d:10,p:20},big:1}),H2:mv('o',.22,.14,.9,96,190,48,3.2,{lun:1.4,big:1,shock:{r:3,d:0},quake:{n:4,st:2.05,r:2.5,d:26,p:46,dt:.12}}),cf:1.2,
  D:mv('u',.26,.16,.46,29,36,19,2.8,{lun:1.8}),R:mv('t',.22,.24,.52,26,48,22,2.4,{lun:3.7,bash:1}),C:mv('t',.14,.15,.44,36,62,16,2.6,{lun:2,armor:1,bash:1}),U:mv('o',.6,.14,.55,66,135,0,3.4,{jump:8,armor:1,shock:{r:6.2,d:32,p:62},big:1,then:'iron'}),X:136},
 jiang:{L:[mv('l',.25,.16,.32,18,14,13,3.8,{lun:1}),mv('r',.23,.16,.32,18,14,13,3.8,{lun:.9}),mv('s',.3,.33,.42,27,27,18,3.8,{lun:1.1})],
  K:[mv('l',.18,.17,.34,29,32,16,3.9,{lun:-2.3}),mv('o',.34,.15,.44,48,64,24,3.7,{jump:3.6,hy:.5,shock:{r:2,d:0}})],
  H:mv('u',.42,.14,.5,26,32,30,3.5,{lun:.8,proj:{n:1,sp:19,d:19,r:1.1,ttl:.62,kind:'wave'}}),H2:mv('s',.22,.4,.62,44,50,44,4,{lun:.4,big:1,proj:{n:3,spread:.42,sp:20,d:24,r:1.2,ttl:.72,kind:'wave'}}),cf:.95,
  D:mv('z',.15,.17,.36,22,20,13,3.9,{lun:1.8}),R:mv('l',.15,.18,.38,23,19,15,4,{lun:3.5}),C:mv('t',.12,.15,.34,35,34,12,4.1,{lun:2.4}),S:mv('t',.2,.12,.34,8,16,18,0,{proj:{n:1,sp:32,d:8,r:.9,ttl:.34,kind:'hook'},far:11}),X:122},
 // a bolt from far off, the butt of the staff from close by. what he swallows he gives back with the next great spell
 zhu:{L:[mv('c',.26,.1,.26,4,6,10,0,{far:15,proj:{n:1,sp:17,d:13,r:.55,ttl:1.05,kind:'soul',h:3.6}}),mv('c',.22,.1,.26,4,6,10,0,{far:15,proj:{n:1,sp:17,d:13,r:.55,ttl:1.05,kind:'soul',h:3.6}}),mv('v',.34,.12,.42,4,6,16,0,{far:15,proj:{n:3,spread:.5,sp:15,d:11,r:.55,ttl:1.2,kind:'soul',h:5}})],
  N:[mv('r',.24,.14,.32,16,22,12,2.7,{lun:.7}),mv('l',.21,.14,.32,16,22,12,2.7,{lun:.7}),mv('p',.32,.14,.44,12,30,18,2,{shock:{r:3,d:16,p:34,sp:14}})],
  K:[mv('p',.34,.14,.42,0,0,22,0,{far:13,erupt:{n:3,dt:.17,st:1.9,r:1.75,d:16,p:22}}),mv('pour',.3,.52,.44,11,14,24,4.6,{vl:0,arc:.55,tk:4,flame:1})],
  H:mv('v',.34,.12,.5,6,20,26,0,{far:19,proj:{n:1,sp:27,d:40,r:.8,ttl:.8,kind:'lance',p:52}}),H2:mv('v',.2,.14,.72,6,20,44,0,{far:22,big:1,proj:{n:1,sp:31,d:84,r:1.25,ttl:.8,kind:'lance',p:120}}),cf:1.15,
  D:mv('c',.13,.1,.3,4,6,11,0,{far:15,proj:{n:1,sp:20,d:17,r:.55,ttl:.95,kind:'soul',h:3}}),R:mv('z',.18,.16,.4,22,30,15,2.8,{lun:2.6}),C:mv('b',.1,.16,.44,30,92,14,3.7,{arc:.95,flame:2,spit:1}),U:mv('v',.7,.2,.7,0,0,0,0,{far:16,armor:1,sun:1,big:1}),X:120},
 // two weapons in one: seated on the pole it is a hook, let out it is four metres of chain. every branch changes it from one to the other
 du:{L:[mv('r',.2,.13,.3,15,15,12,2.4,{lun:1}),mv('l',.17,.13,.3,15,15,12,2.4,{lun:1}),mv('g',.24,.15,.34,18,21,13,2.5,{lun:.9}),mv('o',.28,.14,.44,26,31,16,2.5,{lun:1.3})],
  K:[mv('r',.26,.26,.42,31,48,20,4.5,{morph:1,arc:1.5}),mv('o',.34,.2,.5,46,72,26,4.8,{vl:.1,morph:1,arc:.42,shock:{r:2.3,d:8,p:16}})],
  H:mv('o',.42,.14,.5,37,46,28,2.6,{lun:1.6,armor:1}),H2:mv('o',.24,.15,.66,60,88,42,2.8,{jump:6.4,hy:1,big:1,armor:1,shock:{r:3.6,d:16,p:32}}),cf:.9,
  D:mv('t',.12,.14,.34,19,18,12,2.7,{lun:2.2}),R:mv('g',.14,.16,.38,23,28,14,2.6,{lun:3.2}),C:mv('o',.12,.14,.42,34,46,14,2.6,{lun:2.4,armor:1}),U:mv('p',.55,.16,.7,0,0,0,0,{armor:1,ship:1,big:1}),X:112,
  alt:{L:[mv('r',.3,.25,.34,21,22,16,4.4,{arc:1.5}),mv('l',.26,.25,.34,21,22,16,4.4,{arc:1.5}),mv('o',.38,.19,.5,33,46,21,4.8,{vl:.1,arc:.42,shock:{r:2.4,d:6,p:12}})],
   K:[mv('l',.2,.24,.32,29,44,18,4.3,{vl:.075,morph:-1,arc:1.4,drag:9}),mv('t',.2,.2,.4,43,66,24,3.2,{morph:-1,lun:4.6})],
   H:mv('s',.4,.56,.56,16,25,30,4.3,{vl:.01,tk:2,rev:2}),H2:mv('o',.24,.2,.9,70,108,46,5.1,{vl:.12,arc:.46,big:1,armor:1,shock:{r:4.6,d:18,p:40,sp:15}}),cf:1.05,
   D:mv('z',.16,.23,.42,22,27,14,4.2,{arc:1.4}),R:mv('o',.26,.18,.5,30,40,18,4.7,{vl:.1,lun:1.8,arc:.42}),C:mv('t',.14,.18,.42,34,46,16,4.9,{arc:.3})}},
 husk:{L:[mv('r',.72,.17,.85,17,20,0,2.3,{lun:1}),mv('o',.92,.15,1.05,26,30,0,2.4,{lun:1.3}),mv('l',.5,.17,.9,15,20,0,2.3,{lun:.9})]},
 piper:{L:[mv('b',.85,.1,.9,4,6,0,1.4,{proj:{n:1,sp:14,d:11,r:.45,ttl:1.5,kind:'reed'},far:12}),mv('r',.6,.16,.8,14,14,0,2.3,{lun:.6})]},
 drum:{L:[mv('o',1.05,.15,1.2,34,45,0,2.4,{lun:.9,armor:1,shock:{r:4.2,d:14,p:24}}),mv('l',.75,.2,.95,25,45,0,2.2,{lun:2.2,armor:1})]},
 hound:{L:[mv('q',.55,.28,.8,15,16,0,1.7,{lun:4.4,far:5})]},
 mu:{L:[
  mv('r',.95,.22,.55,26,56,0,2.1,{lun:2.2,armor:1,nx:1}),mv('l',.6,.22,1.15,27,56,0,2.1,{lun:2.2,armor:1}),
  mv('o',1.05,.16,1.35,37,90,0,2.1,{vl:.09,lun:1.5,armor:1,shock:{r:4.3,d:14,p:30,sp:13},big:1,hold:.45}),
  mv('i',2.2,.2,1.6,14,50,0,2.6,{armor:1,pull:1,shock:{r:11,d:25,p:70,sp:17},big:1,far:14}),
  mv('o',1.15,.16,1.45,36,90,0,2.1,{vl:.1,jump:13,armor:1,shock:{r:5,d:16,p:40,sp:13},big:1,far:15}),
  mv('s',.8,.42,1.0,25,56,0,2.3,{lun:.6,armor:1}),
  mv('t',1.1,.34,1.3,32,70,0,2.0,{lun:9,armor:1,far:13,big:1}),
  mv('b',.9,.6,1.1,0,30,0,0,{armor:1,far:14,p2:1,proj:{n:3,vol:3,spread:.42,sp:11,d:15,r:.7,ttl:1.8,kind:'gust'}})]}};
// what the long form does not change, it shares
{const d=G.MOVES.du;d.alt={...d,...d.alt,alt:null}}
// ---------- poses. A() takes hands and blade in the frame of the target and turns them back into the chest's own frame
const P=o=>Object.assign({},G.POSE0,o);
const A=G.poseAim=o=>{const t=(o.c?o.c[1]:0)+(o.hr?o.hr[1]:0),c=Math.cos(t),s=Math.sin(t),f=v=>[v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c],r=P(o);for(const n of['w','d','lh'])if(o[n])r[n]=f(o[n]);return r};
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),mixP=(a,b,t)=>{const o={};for(const n of['h','hr','c','hd','w','d'])o[n]=mix(a[n],b[n],t);if(a.lh&&b.lh)o.lh=mix(a.lh,b.lh,t);o.fw=lerp(a.fw,b.fw,t);return o};
Object.assign(G.KIND,{
 // low sweep, right to left, at the shins
 z:{A:P({w:[-.34,-.4,-.1],d:[-.85,-.2,-.5],c:[.35,-1.1,-.1],hr:[.05,-.6,0],hd:[-.15,.95,0],h:[0,-.32,-.12],fw:1.5}),M:P({w:[-.06,-.5,.45],d:[-.2,-.42,.9],c:[.5,0,0],h:[0,-.4,.05],fw:1.6}),E:P({w:[.22,-.44,.3],d:[.94,-.26,.22],c:[.5,1.0,.1],hr:[.1,.6,0],hd:[-.2,-.85,0],h:[.03,-.36,.16],fw:1.9}),ro:1.57,arc:1.5},
 // from the floor behind to high in front
 g:{A:P({w:[-.36,-.5,-.12],d:[-.5,-.7,-.5],c:[.42,-1.05,.1],hr:[.1,-.5,0],hd:[-.1,.85,0],h:[0,-.3,-.14],fw:1.5}),M:P({w:[-.08,-.42,.5],d:[-.08,-.3,.95],c:[.25,0,0],h:[0,-.2,.1],fw:1.4}),E:P({w:[.12,.32,.3],d:[.3,.92,.1],c:[-.32,.7,-.1],hr:[-.05,.4,0],hd:[.1,-.6,0],h:[0,.06,.2],fw:1.2}),ro:0,arc:.95},
 // both blades open from the crossed arms
 x:{A:P({w:[.16,-.02,.24],d:[.75,.62,.2],lh:[-.16,-.1,.28],c:[.06,-.1,0],hd:[-.05,.1,0],h:[0,-.16,-.12],fw:1.1}),M:P({w:[-.06,-.14,.52],d:[.1,.05,1],lh:[.08,-.18,.5],c:[.16,0,0],h:[0,-.14,.12],fw:1.2}),E:P({w:[-.5,-.26,.16],d:[-.9,-.12,.42],lh:[.5,-.28,.16],c:[.34,0,0],hd:[-.25,0,0],h:[0,-.24,.26],fw:1.8}),ro:-1.57,arc:1.35}});
// spells: c pushes the open hand out, v raises the staff and levels it
Object.assign(G.KIND,{
 // Keep the long butt outside the right elbow, with the head of the staff still aimed forward.
 pour:{...G.KIND.b,A:{...G.KIND.b.A,w:[-.34,-.025,.20],d:[.19,.15,1]},M:{...G.KIND.b.M,w:[-.35,.015,.26],d:[.20,.06,1]},E:{...G.KIND.b.E,w:[-.35,.015,.26],d:[.20,.06,1]}},
 c:{A:P({w:[-.36,-.24,.02],d:[-.3,.86,-.35],lh:[.16,-.06,.02],c:[-.04,.55,0],hr:[0,.2,0],hd:[0,-.5,0],h:[0,-.06,-.12],fw:1}),M:P({w:[-.36,-.24,.06],d:[-.3,.9,-.2],lh:[.1,-.02,.5],c:[.1,-.1,0],hd:[0,.1,0],h:[0,-.1,.06],fw:1.2}),E:P({w:[-.38,-.26,.0],d:[-.35,.88,-.3],lh:[-.02,.0,.64],c:[.14,-.45,0],hr:[0,-.12,0],hd:[-.05,.5,0],h:[0,-.12,.14],fw:1.4}),ro:0,arc:.4},
 v:{A:P({w:[-.23,.34,.04],d:[0,.95,-.3],lh:[.3,-.1,.1],c:[-.28,-.3,0],hr:[-.08,-.1,0],hd:[.1,.3,0],h:[0,.02,-.12],fw:.9}),M:P({w:[-.28,.1,.42],d:[.06,.7,.72],lh:[.24,-.02,.3],c:[.04,0,0],h:[0,-.08,.05],fw:1.1}),E:P({w:[-.28,-.08,.52],d:[.1,.16,1],lh:[.3,-.2,-.05],c:[.24,.18,0],hr:[.05,.1,0],hd:[-.12,-.2,0],h:[0,-.18,.18],fw:1.5}),ro:0,arc:.4}});
// a thrust goes where the body goes, whatever the shoulders do
G.KIND.t={A:A({w:[-.3,-.16,-.3],d:[.08,.04,1],c:[.05,-.85,0],hr:[0,-.3,0],hd:[0,.9,0],h:[0,-.1,-.18],fw:1.1}),M:A({w:[-.14,-.16,.3],d:[.02,.02,1],c:[.12,-.3,0],hr:[0,-.1,0],hd:[0,.3,0],h:[0,-.14,.1],fw:1.3}),E:A({w:[-.05,-.12,.66],d:[0,0,1],c:[.18,.35,0],hr:[0,.1,0],hd:[0,-.35,0],h:[0,-.18,.28],fw:1.8}),ro:0,arc:.4};
// the shield arm leads and the shoulder is behind it
G.BASHA=A({h:[0,-.16,-.2],hr:[0,.25,0],c:[.08,.55,0],hd:[0,-.7,0],w:[-.32,-.36,.02],d:[-.55,.6,-.5],lh:[.34,-.16,.1],fw:1.3});
G.BASH=A({h:[0,-.2,.28],hr:[.14,-.3,0],c:[.26,-.55,0],hd:[-.1,.75,0],w:[-.34,-.34,-.34],d:[-.45,.6,-.7],lh:[.1,-.06,.64],fw:1.9});
// thrown open by a deflection
G.OPEN=P({h:[0,-.03,-.2],hr:[-.26,.12,0],c:[-.5,-.45,-.1],hd:[.3,.3,.1],w:[-.5,.2,-.12],d:[-.55,.72,-.45],lh:[.56,.04,.06],fw:1.3});
G.KNEELH=P({h:[0,-.4,-.1],hr:[-.05,0,0],c:[-.22,.25,.14],hd:[.45,-.2,.1],w:[-.42,-.36,.2],d:[-.5,.8,.2],lh:[.46,-.4,.1],fw:1.3});
G.LIEJ=P({h:[0,-.02,0],hr:[.2,0,0],c:[.5,.1,.05],hd:[.55,.1,0],w:[-.42,-.2,.4],d:[-.5,.4,.7],lh:[.44,-.26,.4]});
// the charge: the blow's own wind-up, pulled further back the longer it is held
G.chargePose=(k,e,j)=>{const o=G.windPose(k,e,j);if(k==='b')o.h=[0,-.16-.08*e,-.1];return o};
// ---------- finishing blows. T length, dist gap to the body, hits [time, share of the damage, height], key what the body does, vic what theirs does
const jolt=(t,H,d=.2)=>H.some(h=>t>h[0]&&t<h[0]+d);
const kneel=(t,H)=>jolt(t,H)?[G.KNEELH,44,0]:[G.KNEEL,12,0];
const st=(o,k)=>[A(o),k],HA=V3(),HB=V3();
// a cut drawn in the air: centre, facing, tilt, length
G.slash=(x,y,z,yaw,tilt,len,c,s=.26,life=.3)=>{const cx=Math.cos(yaw)*Math.cos(tilt),cz=-Math.sin(yaw)*Math.cos(tilt),cy=Math.sin(tilt),n=Math.ceil(len*19);for(let i=0;i<=n;i++){const u=i/n*2-1,w=1-u*u;G.spark(x+cx*u*len/2,y+cy*u*len/2,z+cz*u*len/2,0,0,0,life*(.55+.45*w),s*(.25+.75*w),c,0)}};
const thrustA=(q,h=0)=>({w:[-.24,-.12,-.3],d:[.04,q.dy*.5,q.ds],c:[-.05,-.95,0],hr:[0,-.35,0],hd:[0,.95,0],h:[0,-.08+h,-.24],fw:1.4});
const thrustE=(q)=>({w:[-.06,-.16+clamp(q.dy*.35,-.3,.25),.6],d:[0,q.dy,q.ds],c:[.26-Math.min(.3,q.dy*.3),.3,0],hr:[.06,.12,0],hd:[-.05,-.35,0],h:[0,-.24,.32],fw:1.9});
// Spread the exponential pose blend across the approach to contact. span keeps
// the reach at impact when the blade starts moving earlier. Backstabs use k as before.
const impactRate=(t,dt,k,start,end,span=end-start)=>{
  if(!(dt>.001&&t>=start&&t-dt<end))return k;
  const a=1-Math.exp(-k*span);
  return Math.log((1-a*smooth(start,end,t-dt))/(1-a*smooth(start,end,t)))/dt
};
G.EXEC={
 // the drum in the face, then the mallet
 shi:{T:1.5,dist:.5,kb:1,lay:1,hits:[[.24,.25,1.25],[.88,.75,.5]],
  key(t,q,dt){if(t<.17)return[G.BASHA,22];if(t<.42)return[G.BASH,impactRate(t,dt,56,.17,this.hits[0][0])];if(t<.78)return[P({w:[-.1,.42,-.04],d:[.05,.45,-.9],c:[-.48,-.35,0],hr:[-.16,-.2,0],hd:[.25,.25,0],h:[0,.06,-.16],fw:1}),15];
   return t<1.16?st({w:[-.04,-.42,.5],d:[0,q.big?q.dy-.1:-.62,q.big?q.ds:.8],c:[.82,.1,0],hr:[.26,.1,0],hd:[-.4,0,0],h:[0,-.36,.28],fw:1.8},impactRate(t,dt,56,.78,this.hits[1][0])):st({w:[-.24,-.32,.1],d:[-.3,.7,.5],c:[.12,-.4,0],h:[0,-.1,-.08],fw:1.3},9)},
  vic(t,q){if(q.big)return kneel(t,this.hits);return t<.24?[G.KNEEL,12,0]:t<.88?[G.OPEN,t<.42?46:7,0]:[G.LIE,40,smooth(.88,1,t)]},
  on(a,x,i){if(i===0){x.kx=Math.sin(a.yaw)*(x.boss?0:2.4);x.kz=Math.cos(a.yaw)*(x.boss?0:2.4)}else a.shock({r:3.4,d:10,p:32,sp:15,not:x},x.r+1)}},
 // the blade goes through, its strings are drawn like a bow, and let go
 jiang:{T:1.62,dist:.86,kb:6.5,hits:[[.26,.3,1.1],[1.02,.7,1.1]],
  key(t,q,dt){if(t<.18)return st(thrustA(q),20);if(t<.42)return st(thrustE(q),impactRate(t,dt,56,.18,this.hits[0][0]));if(t<1.02){const u=EASE.io(clamp((t-.42)/.46)),y=-.1+clamp(q.dy*.35,-.25,.2),s=u>.96?Math.sin(t*80)*.006:0;return st({w:[-.1,y,.56],d:[0,q.dy,q.ds],lh:mix([.02,y,.46],[.16,.04,-.2+s],u),c:[lerp(.16,-.14,u),lerp(.3,.95,u),0],hr:[0,lerp(.1,.35,u),0],hd:[0,lerp(-.3,-1.1,u),0],h:[0,lerp(-.22,-.16,u),lerp(.28,.02,u)],fw:2},16)}
   return t<1.2?st({w:[-.34,.1,.34],d:[-.1,.95,.2],lh:[.5,.1,-.42],c:[-.2,.9,0],hr:[-.05,.35,0],hd:[0,-1.1,0],h:[0,-.1,-.1],fw:1.9},50):st({w:[-.2,-.36,.18],d:[-.35,-.2,-.8],c:[.05,-.2,0],h:[0,-.06,0],fw:1},8)},
  vic(t,q){if(t<.26)return[G.KNEEL,12,0];if(q.big)return kneel(t,this.hits);return t<1.02?[G.OPEN,t<.45?46:6,0]:[G.HURT,40,smooth(1.02,1.2,t)]},
  tick(a,x,t,dt){if(t>.46&&t<1.02){const h=a.rig.world(5,0,-.06,0,HA);for(const e of[.62,1.62]){const b=a.rig.world(15,0,e,0,HB);for(let q=0;q<15;q++){const u=q/14;G.spark(lerp(h.x,b.x,u),lerp(h.y,b.y,u),lerp(h.z,b.z,u),0,0,0,.05,.075,a.glow.map(v=>v*(.7+t)),0)}}if(t>.9)G.spark(h.x,h.y,h.z,0,0,0,.05,.5,a.glow,0)}},
  on(a,x,i,hx,hy,hz){if(i===1){const s=Math.sin(a.yaw),c=Math.cos(a.yaw);for(let q=0;q<22;q++)G.spark(hx+s*q*.26,hy,hz+c*q*.26,0,0,0,.36-q*.01,.34-q*.01,a.glow,0);G.shots.push({x:hx+s*.6,y:hy,z:hz+c*.6,vx:s*22,vy:0,vz:c*22,t:.28,d:18,r:1,by:a,kind:'wave',hit:new Set([x]),a:a.yaw})}}},
 // two short stabs, then both blades open sideways and the thief is already leaving
 xun:{T:1.34,dist:.4,kb:4,hits:[[.16,.17,1.1],[.33,.17,1.2],[.70,.66,1.15]],
  key(t,q,dt){if(t<.07)return st({w:[-.3,-.14,-.12],d:[0,q.dy*.5,q.ds],lh:[.2,-.12,.3],c:[.1,-.7,0],hd:[0,.65,0],h:[0,-.12,-.08],fw:1.2},30);
   if(t<.24)return st({w:[-.08,-.08,.56],d:[0,q.dy*.8,q.ds],lh:[.3,-.12,-.1],c:[.2,.5,0],hd:[-.05,-.4,0],h:[0,-.16,.2],fw:1.5},impactRate(t,dt,60,.07,this.hits[0][0],.046));
   if(t<.42)return st({w:[-.36,-.12,-.1],d:[-.2,.1,.95],lh:[.08,-.02,.56],c:[.2,-.55,0],hd:[-.05,.45,0],h:[0,-.14,.24],fw:1.5},impactRate(t,dt,60,.24,this.hits[1][0]));
   if(t<.6)return[P({...G.KIND.x.A,h:[0,-.02,-.02],c:[-.12,-.1,0]}),26];if(t<.84)return[G.poseAt('x',1,clamp((t-.6)/.1)),54];return[G.DG2,14]},
  hop:t=>t>.84&&t<1.24?(t-.84)/.4:null,
  vic(t,q){if(q.big)return kneel(t,this.hits);return t<.16?[G.KNEEL,12,0]:t<.70?[jolt(t,this.hits,.09)?G.HURT:G.OPEN,40,0]:[G.HURT,40,smooth(.70,.9,t)]},
  on(a,x,i,hx,hy,hz){const c=a.glow.map(v=>v+.3);if(i<2)G.slash(hx,hy,hz,a.yaw,i?-.25:.25,1.1,c,.16,.2);else for(const q of[.75,-.75])G.slash(hx,hy,hz,a.yaw,q,2.4*Math.min(1.7,x.s),c,.24,.36)},
  tick(a,x,t,dt){if(t>.84&&t<1.2)G.walk(a,-Math.sin(a.yaw)*dt*5.4,-Math.cos(a.yaw)*dt*5.4,a.r)}},
 // hooked by the collar, hauled off the ground, brought down. the big ones are held by the hook and shown the gun
 du:{T:1.6,dist:1.15,kb:0,lay:1,hits:[[.24,.25,1.2],[1.0,.75,.25]],
  key(t,q){if(t<.15)return[G.KIND.r.A,24];if(t<.36)return[G.poseAt('r',1,clamp((t-.15)/.14)),52];
   if(q.big)return t<.62?st({w:[-.36,-.3,.02],d:[.1,q.dy*.5+.35,q.ds],lh:[.24,-.3,.24],c:[-.06,-.6,0],hr:[0,-.2,0],hd:[0,.6,0],h:[0,-.16,-.18],fw:1.7},16):t<1.2?st({w:[-.4,-.26,-.06],d:[.2,q.dy*.5+.35,q.ds],lh:t<1?[.04,.02+clamp(q.dy*.34,-.3,.24),.56]:[.1,.22,.42],c:[t<1?.02:-.2,-.55,0],hr:[0,-.2,0],hd:[0,.7,0],h:[0,-.16,t<1?.16:-.1],fw:1.8},t<1?22:60):[G.IDLE.anchor,9];
   if(t<.86)return st({w:[-.12,.14,.3],d:[.02,.8,.6],c:[-.3,.15,0],hr:[-.1,0,0],hd:[.12,-.1,0],h:[0,-.1,-.16],fw:1.5},t<.5?15:12);
   return t<1.24?st({w:[-.06,-.44,.46],d:[0,-.2,1],c:[.78,.1,0],hr:[.24,.1,0],hd:[-.4,0,0],h:[0,-.34,.24],fw:1.8},48):[G.IDLE.anchor,8]},
  gun:(t,q)=>q&&q.big&&t>.6&&t<1.24,
  tie(a,x,t){const B=(a.xq||{}).big;if(t<.2||t>(B?.98:1.1))return null;if(B){const dx=a.x-x.x,dz=a.z-x.z,l=hyp(dx,dz)||1,r=x.r*(x.boss?.7:.55);return HA.set(x.x+dx/l*r,x.ly+(x.boss?2.35:x.def.quad?.8:1.45*x.s),x.z+dz/l*r)}
   return HA.set(x.x+(x.pox||0),x.ly+(x.pop2||0)+(t>.96?.5:1.62*x.s),x.z+(x.poz||0))},
  vic(t,q){if(q.big)return kneel(t,this.hits);if(t<.24)return[G.KNEEL,12,0];if(t<.88)return[t<.38?G.HURT:G.HANG,t<.38?44:16,0];return[t>1&&t<1.16?G.LIEJ:G.LIE,40,smooth(.86,.98,t)]},
  on(a,x,i,hx,hy,hz){const c=[2,2.1,2.2];if(i===0){G.sfx&&G.sfx.chain(a,1);return}if(a.xq.big){const m=a.rig.world(17,0,.036,.4,V3()),s=Math.sin(a.yaw),k=Math.cos(a.yaw);G.spark(m.x,m.y,m.z,0,0,0,.12,2.4,c,0);for(let q=0;q<26;q++)G.spark(m.x,m.y,m.z,s*9+(Math.random()-.5)*8,(Math.random()-.3)*7,k*9+(Math.random()-.5)*8,.3,.14,c,3);for(let q=0;q<6;q++)G.spark(m.x+s*q*.12,m.y+.05,m.z+k*q*.12,s*1.4+(Math.random()-.5),.9,k*1.4+(Math.random()-.5),.4+Math.random()*.2,.5,[.3,.33,.36],1,{a:.3,gs:1.2});G.sfx&&G.sfx.gun(a);a.kx=-s*5;a.kz=-k*5;return}
   G.crack(x.x,x.y,x.z,1.9,a.glow);a.shock({r:3,d:9,p:30,sp:15,not:x},hyp(x.x-a.x,x.z-a.z))},
  // up by the collar, a swing at the end of the iron, a breath, and down
  tick(a,x,t){if(a.xq.big){a.rig.gunP=Math.atan2(a.xq.dy-.28,a.xq.ds-.4);return}const u=EASE.o(clamp((t-.34)/.28)),v=clamp((t-.86)/.12),sw=t<.4?0:Math.sin((t-.4)*10.5)*Math.exp(-(t-.4)*2.4)*(1-v),f=-.55*u*(1-v)+.2*sw,s=Math.sin(a.yaw),c=Math.cos(a.yaw);x.pop2=t<.34||t>=.98?0:.72*u*(1-v*v)+Math.abs(sw)*.1;x.swg=sw;x.pox=s*f;x.poz=c*f}}};
// lifted by nothing at all, wrung, and dropped
G.EXEC.zhu={T:1.62,dist:1.5,kb:0,lay:1,hits:[[.3,.2,1.2],[1.04,.8,1.3]],
  key(t,q){if(t<.24)return[G.KIND.c.A,22];if(t<.34)return[G.KIND.c.E,50];if(t<1.0){const u=clamp((t-.34)/.4),j=Math.sin(t*70)*.008*u;return st({w:[-.38,-.2,.02],d:[-.3,.92,-.2],lh:[.06+j,lerp(-.02,.3,u),lerp(.6,.44,u)],c:[lerp(.1,-.16,u),-.3,0],hd:[-.2*u,.3,0],h:[0,-.06,.02],fw:1.2},14)}return t<1.26?st({w:[-.36,-.24,.04],d:[-.3,.9,-.2],lh:[.2,-.46,.3],c:[.42,.1,0],hd:[-.1,-.1,0],h:[0,-.2,.1],fw:1.5},54):[G.IDLE.lamp,9]},
  vic(t,q){if(q.big)return kneel(t,this.hits);return t<.3?[G.KNEEL,12,0]:t<1.04?[G.WRUNG,t<.4?40:10,0]:[G.LIE,34,smooth(1.02,1.16,t)]},
  on(a,x,i,hx,hy,hz){const g=a.glow;if(i===1){G.burst(hx,hy+.4,hz,40,8,g.map(v=>v*1.3),{life:.7,size:.16,kind:3});G.burst(hx,hy+.4,hz,16,3,[.09,.06,.16],{life:.9,size:.8,kind:1,a:.6});G.crack(x.x,x.y,x.z,1.7,g);a.shock({r:3,d:9,p:30,sp:15,not:x},x.r)}},
  tick(a,x,t,dt){const g=a.glow;if(t>.3&&t<1.04){const u=EASE.o(clamp((t-.3)/.34)),h=x.boss?1.4*x.s:1.1*x.s;if(!a.xq.big)x.pop2=.95*u+Math.sin(t*17)*.03;for(let i=0;i<5;i++){const A=t*9+i*TAU/5,r=(x.boss?1.5:.62)*(1-.45*clamp((t-.7)/.34)),y=x.ly+(x.pop2||0)+h*(.35+.3*Math.sin(t*6+i*2));G.spark(x.x+Math.sin(A)*r,y,x.z+Math.cos(A)*r,0,0,0,.22,.34,g,0);G.spark(x.x+Math.sin(A)*r*1.5,y+.2,x.z+Math.cos(A)*r*1.5,-Math.sin(A)*2,0,-Math.cos(A)*2,.3,.1,g,3)}}else if(t>=1.04)x.pop2=(x.pop2||0)*Math.exp(-dt*22)}};
G.WRUNG=P({h:[0,.02,0],hr:[-.12,.2,.08],c:[-.55,.2,.14],hd:[-.6,.3,.2],w:[-.5,-.3,-.2],d:[-.4,-.8,.1],lh:[.5,-.26,-.22],fw:.1});
// ---------- from behind. shorter, meaner, and the same rules for everybody
G.BSV=P({h:[0,.0,.12],hr:[-.2,.05,0],c:[-.5,.08,.05],hd:[-.55,.1,.1],w:[-.46,-.02,-.12],d:[-.7,.5,.2],lh:[.48,.02,-.1],fw:.9});G.BSF=P({h:[0,-.3,.1],hr:[.35,0,0],c:[.6,0,.05],hd:[.4,0,.1],w:[-.3,-.5,.4],d:[-.5,-.1,.8],lh:[.3,-.55,.4],fw:1.2});G.PRONE=P({h:[0,-.1,0],c:[-.05,.1,.05],hd:[-.15,.5,0],w:[-.42,.1,.12],d:[-.5,.8,.05],lh:[.44,.05,.1]});
const back=(t,H,q,e=.24)=>{const l=H[H.length-1][0];if(q&&q.big)return t<H[0][0]?[q.idle,8,0]:t<l+.12?[jolt(t,H)?G.BSV:G.KNEELH,30,0]:[G.KNEEL,12,0];return t<H[0][0]?[q&&q.idle||G.IDLE.club,8,0]:t<l?[G.BSV,jolt(t,H)?46:14,0]:t<l+.1?[G.BSV,60,0]:t<l+e+.1?[G.BSF,22,-smooth(l+.1,l+e+.22,t)]:[G.PRONE,20,-1]};
G.BSTAB={
 // the short one in, the long one after it
 xun:{T:1.12,dist:.02,kb:1.5,hits:[[.17,.3,1.25],[.56,.7,1.15]],key(t,q){if(t<.13)return st({w:[-.38,-.2,-.24],d:[-.1,.05,1],lh:[.3,.02,-.02],c:[-.02,.55,0],hd:[0,-.5,0],h:[0,-.1,-.08],fw:1.2},34);if(t<.42)return st({w:[-.36,-.12,-.36],d:[0,.02,1],lh:[.06,.02,.56],c:[.12,-.55,0],hd:[0,.55,0],h:[0,-.12,.16],fw:1.5},t<.28?60:14);if(t<.8)return st(thrustE({dy:.06,ds:1}),62);return st({w:[-.42,-.3,-.06],d:[-.8,-.1,.5],lh:[.3,-.3,.1],c:[.1,-.6,0],hd:[0,.6,0],h:[0,-.12,-.1],fw:1.5},16)},
  on(a,x,i,hx,hy,hz){if(i)for(let q=0;q<14;q++){const s=Math.sin(a.yaw),c=Math.cos(a.yaw);G.spark(hx+s*(.6+q*.07),hy,hz+c*(.6+q*.07),s*3,0,c*3,.3-q*.012,.22-q*.008,a.glow,0)}}},
 shi:{T:1.36,dist:.45,kb:0,hits:[[.24,.25,1.2],[.84,.75,.9]],key(t,q){return G.EXEC.shi.key(t<.42?t:t+.04,q)},vic(t,q){const H=this.hits;if(q&&q.big)return back(t,H,q);return t<H[0][0]?[q&&q.idle||G.IDLE.club,8,0]:t<H[1][0]?[G.BSV,46,0]:[G.PRONE,44,-smooth(H[1][0]-.03,H[1][0]+.07,t)]},on(a,x,i){if(i)a.shock({r:3,d:8,p:28,sp:15,not:x},x.r+.6)}},
 // the hook goes round him and comes home
 jiang:{T:1.3,dist:.62,kb:0,hits:[[.2,.25,1.3],[.7,.75,1.2]],key(t,q){if(t<.14)return st({w:[-.4,.2,-.1],d:[-.7,.5,.2],c:[-.05,-.7,0],hd:[0,.6,0],h:[0,-.06,-.1],fw:1.1,ro:1.57},26);if(t<.52)return st({w:[-.3,t<.24?.16:.06,.46],d:[.02,t<.24?.16:.1,1],c:[.16,.1,0],hd:[0,-.1,0],h:[0,-.12,.18],fw:1.5,ro:1.57},t<.28?44:14);if(t<.98)return st({w:[-.42,-.12,-.3],d:[-.08,.04,1],c:[-.14,-1.0,0],hr:[0,-.35,0],hd:[0,.9,0],h:[0,-.16,-.28],fw:1.8,ro:1.57},40);return[G.IDLE.scythe,9]},on(a,x,i,hx,hy,hz){if(i)G.slash(hx,hy,hz,a.yaw,.2,2.8,a.glow.map(v=>v+.2),.3,.4)}},
 // the anchor in his back, the gun after it
 du:{T:1.26,dist:.75,kb:5,hits:[[.24,.3,1.2],[.78,.7,1.4]],key(t,q){if(t<.17)return[G.KIND.o.A,28];if(t<.4)return[G.poseAt('o',1,clamp((t-.17)/.12)),54];return t<1.02?st({w:[-.34,-.3,.06],d:[-.1,.1,1],lh:t<.84?[.05,.06,.54]:[.1,.24,.4],c:[t<.78?.05:-.16,-.6,0],hr:[0,-.2,0],hd:[0,.7,0],h:[0,-.12,t<.78?.1:-.08],fw:1.6},t<.78?20:60):[G.IDLE.anchor,9]},gun:t=>t>.44&&t<1.06,on(a,x,i,hx,hy,hz){if(!i)return;const q=a.xq;a.xq={...q,big:1};G.EXEC.du.on(a,x,1,hx,hy,hz);a.xq=q}},
 // out through the front of him, and it takes something along
 zhu:{T:1.2,dist:.95,kb:3,hits:[[.2,.25,1.2],[.72,.75,1.25]],key(t,q){if(t<.15)return st(thrustA({dy:.1,ds:1}),30);if(t<.94)return st({...thrustE({dy:.08,ds:1}),lh:[.1,.04,t<.68?lerp(.2,.5,clamp((t-.3)/.38)):.6]},t<.3?56:18);return[G.IDLE.lamp,9]},tick(a,x,t){if(t>.24&&t<.72){const g=a.glow,h=x.ly+1.25*x.s;for(let i=0;i<3;i++){const A=Math.random()*TAU,r=.5+Math.random()*.5;G.spark(x.x+Math.cos(A)*r,h+(Math.random()-.5)*.9,x.z+Math.sin(A)*r,-Math.cos(A)*3,0,-Math.sin(A)*3,.22,.16,g,3)}}},
  on(a,x,i,hx,hy,hz){if(!i)return;const s=Math.sin(a.yaw),c=Math.cos(a.yaw);for(let q=0;q<34;q++)G.spark(hx+s*.8,hy,hz+c*.8,s*(4+Math.random()*9)+(Math.random()-.5)*3.4,(Math.random()-.3)*3.4,c*(4+Math.random()*9)+(Math.random()-.5)*3.4,.55,.24,a.glow,q%3?0:3);G.spark(hx+s*1.2,hy,hz+c*1.2,s*2,.6,c*2,.8,1.6,a.glow,2)}}};
for(const k in G.BSTAB){const b=G.BSTAB[k];b.back=1;b.X=.92;if(!b.vic)b.vic=function(t,q){return back(t,this.hits,q)}}
// hung from a hook by the scruff
G.HANG=P({h:[0,-.02,0],hr:[.12,.25,.06],c:[.3,.2,.12],hd:[.75,.2,.2],w:[-.24,-.62,.12],d:[.25,-.9,.25],lh:[.24,-.66,.14],fw:.1});
}
