// 守桥人: the one who keeps the chain bridge. a boatman's rain cloak, a hat too wide for a coffin, and four metres of bamboo with an iron hook
'use strict';
{
const{B,M,W}=G.parts,{e,horn,legs,torso,arms,hY}=G.sculpt,P=o=>Object.assign({},G.POSE0,o);
const BAM=0x7f8455,BAM2=0x5b6140,STRAW=0x7d6b40,STRAW2=0x5c4c2e,HEMP=0xb9ab8a,IRON=0x4b515c,DK=0x2c2925;
W.gao=s=>{s.p(B.w,K=>{const R=t=>.036-.010*t;horn(K,[[0,-1.35,0],[.012,-.2,.0],[.0,1.0,.012],[-.012,2.25,.0]],R,BAM,M.wood,8);for(let i=0;i<9;i++){const y=-1.2+i*.42;K.lathe(0,y,.004,[[.034,0],[.043,.012],[.034,.026]],8,BAM2,M.wood,{cap:false})}
  for(let i=0;i<9;i++)K.lathe(0,-.62+i*.034,0,[[.040,0],[.045,.012],[.040,.028]],8,HEMP,M.cloth,{cap:false});for(let i=0;i<5;i++)K.lathe(0,.16+i*.034,0,[[.040,0],[.045,.012],[.040,.028]],8,HEMP,M.cloth,{cap:false});
  // a boathook: a spike to push with, and a beak to pull with
  K.loft([e(2.14,.034,.034),e(2.18,.046,.046),e(2.34,.042,.042),e(2.4,.03,.03)],8,IRON,M.metal);horn(K,[[0,2.36,0],[0,2.6,0],[0,2.84,.0]],[.03,.002],0xaab0b4,M.metal,6,{flat:.6});horn(K,[[0,2.34,.02],[0,2.42,.13],[0,2.36,.23],[0,2.24,.235]],[.026,.003],0xaab0b4,M.metal,6,{flat:.6});
  for(let i=0;i<3;i++)horn(K,[[.02*i,2.12,.03],[.05-.04*i,1.9,.07],[.02+.03*i,1.62+.07*i,.05]],[.03,.018],0xd8cfba,M.cloth,4,{flat:.25})});return{tip:2.72,mid:1.3,g2:-.62}};
G.MONSTERS.gao={n:'守桥人',elite:1,peel:.35,wp:'gao',hp:330,po:150,sp:2.7,turn:6,notes:70,scale:1.26,r:.52,ap:26,lean:.1,dim:{hip:1.0,wst:.19,sh:.53,shw:.215,ul:.31,fl:.3,tl:.485,sl:.455,hw:.1,nk:.53},
 mk(s){const d=s.d,Y=d.hip+d.wst,y=hY(s),sy=Y+d.sh-.18;legs(s,DK,0x7d6d5c,1.02,{cuff:HEMP,strap:STRAW2});torso(s,DK,1.05,{belt:HEMP});arms(s,DK,0x7d6d5c,1.06,{fore:0x7d6d5c,cuff:HEMP,cm:M.cloth,trim:STRAW2});
  // three tiers of straw, every stalk its own length
  const tier=(b,y1,y0,w1,z1,w0,z0,n,c,b1,wf)=>s.p(b,K=>{K.loft([e(y0,w0,z0,-.02),e((y0+y1)/2,(w0+w1)/2*1.04,(z0+z1)/2*1.04,-.015),e(y1,w1,z1,-.01)],22,c,M.cloth,{jag:.07,fold:.08,fk:11,g0:.6});for(let i=0;i<n;i++){const a=i/n*TAU+(i%3)*.05,ca=Math.cos(a),sa=Math.sin(a),k=1.03,l=(i*7%5)*.022;horn(K,[[ca*w1*k,y1-.02,sa*z1*k-.01],[ca*(w0+w1)/2*1.1,(y0+y1)/2,sa*(z0+z1)/2*1.1-.015],[ca*w0*1.07,y0-.05-l,sa*z0*1.07-.02]],[.013,.007],i%2?STRAW:STRAW2,M.cloth,3,{flat:.6})}},b1,wf);
  tier(B.hip,Y+.0,d.hip-.36,.17,.15,.33,.29,26,STRAW2,B.ch,(a,b)=>smooth(Y-.12,Y+.02,b)*.6);
  tier(B.ch,Y+.30,Y-.10,.225,.18,.31,.26,26,STRAW2);tier(B.ch,Y+.44,Y+.12,.09,.09,.335,.245,28,STRAW);
  // under the hat there is only a strip of white, tied on by somebody else
  s.p(B.hd,K=>{K.loft([e(y-.08,.05,.052,-.01),e(y+.02,.07,.08,.0),e(y+.1,.078,.092,.004),e(y+.18,.074,.088,.0),e(y+.23,.04,.05,-.005)],12,0x4a4038,M.skin,{cap:3});K.box(0,y-.10,.1,.12,.25,.012,0xd8cfba,M.cloth,{j:.03});for(const q of[-1,1])horn(K,[[q*.07,y+.16,.03],[q*.075,y+.04,.05],[0,y-.05,.055]],[.008,.008],HEMP,M.cloth,4);
   const R=[[.40,.0],[.385,.018],[.25,.10],[.10,.185],[.035,.215],[.004,.225]];K.loft(R.map(([r,h])=>e(y+.15+h,r,r)),22,STRAW,M.cloth,{cap:2,g0:.75,g1:1.1});K.loft([e(y+.150,.395,.395),e(y+.185,.2,.2),e(y+.2,.05,.05)],18,0x3a3222,M.cloth,{cap:2,g0:.8});for(let i=0;i<14;i++){const a=i/14*TAU;horn(K,[[Math.cos(a)*.398,y+.157,Math.sin(a)*.398],[Math.cos(a)*.25,y+.256,Math.sin(a)*.25],[Math.cos(a)*.03,y+.372,Math.sin(a)*.03]],[.007,.004],STRAW2,M.cloth,3)}for(const r of[.39,.27,.15]){const L=[];for(let i=0;i<=24;i++){const a=i/24*TAU,h=r>.38?.158:r>.2?.246:.312;L.push([Math.cos(a)*r,y+h,Math.sin(a)*r])}horn(K,L,()=>.008,STRAW2,M.cloth,4,{cap:0})}})}};
const mv=(k,wu,ac,rc,d,p,st,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st,re},o);
G.MOVES.gao={L:[mv('t',.8,.17,1.0,26,44,0,3.0,{lun:1.8,armor:1,far:6.6}),mv('r',.86,.2,.62,22,40,0,2.9,{lun:.8,armor:1,arc:1.15}),mv('l',.44,.2,1.05,22,40,0,2.9,{lun:.8,armor:1,arc:1.15}),mv('b',.4,.14,.7,14,34,0,1.7,{lun:.4,armor:1}),mv('o',1.05,.16,1.25,32,58,0,2.8,{lun:.6,armor:1,shock:{r:2.4,d:9,p:20,sp:13},hold:.4})]};
[['直篙','篙尖一沉就是直刺，够得很远。桥上没地方横着躲，往里滚，或者弹开'],['扫篙','桥窄，往后退不开。迎着他滚进去，或者弹开'],['回篙','扫过去还会扫回来'],['篙尾','贴得太近，他用另一头顶你'],['拍桥','举得越高落得越晚。落下来以后他要歇很久']].forEach(([n,t],i)=>{G.MOVES.gao.L[i].nm=n;G.MOVES.gao.L[i].tp=t});
G.IDLE.gao=P({w:[-.22,-.30,.24],d:[-.10,.97,.18],lh:0,c:[.10,.10,0],hd:[.10,-.05,0],h:[0,-.05,0],fw:.7});
G.RUN.gao=P({w:[-.28,-.30,.16],d:[.25,.45,.85],c:[.2,-.1,0],h:[0,-.08,0],fw:.8});
G.GLOW.gao=[1.5,1.2,.7];
// the hawkers' name for a bearer changes on this side of the river, his blows do not
}
