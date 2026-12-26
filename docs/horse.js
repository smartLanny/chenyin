// The horse they burn for the dead: bamboo hoops, pasted paper, a lamp in its belly. Its own skeleton, because no dog walks like this
'use strict';
{
const T=THREE,{B,S,M,BR,W}=G.parts,{e,zs,horn,strip,links,orb,orb2}=G.sculpt,MO=G.MONSTERS;
const PAP=0xe9e1cd,PAP2=0xd3c8ac,PASTE=0xb9ab88,BAM=0x8f7a42,INK=0x17130f,JADE=0x5d8a7c,JADE2=0x365650,AZUR=0x3d5a80,AZUR2=0x26385a,GILT=0xa8853f,OCH=0x7a4a34,HEMP=0xcfc8b6;
// bones: pelvis chest neck neck2 head jaw, two forelegs of three, two hind legs of four, two for the tail
const P=0,C=1,N1=2,N2=3,HD=4,JW=5,FL=6,FR=9,HL=12,HR=16,T1=20,T2=21,NB=22;
const FX=.15,HX=.155,BIND=[[0,1.24,-.46],[0,1.16,.36],[0,1.27,.55],[0,1.585,.80],[0,1.915,.955],[0,1.79,1.04],
 [FX,1.02,.46],[FX,.50,.47],[FX,.135,.455],[-FX,1.02,.46],[-FX,.50,.47],[-FX,.135,.455],
 [HX,1.14,-.56],[HX+.015,.80,-.36],[HX,.515,-.70],[HX,.14,-.655],[-HX,1.14,-.56],[-HX-.015,.80,-.36],[-HX,.515,-.70],[-HX,.14,-.655],[0,1.36,-.84],[0,1.04,-.97]];
// ---------- what it is made of
// hoops along the barrel, rump to breast: z, half width, half height, centre
const HOOP=[[-.885,.05,.075,1.225],[-.85,.145,.175,1.205],[-.72,.238,.278,1.185],[-.52,.284,.312,1.175],[-.28,.288,.322,1.135],[-.02,.290,.328,1.105],[.22,.276,.336,1.105],[.42,.252,.342,1.135],[.58,.208,.312,1.15],[.71,.14,.23,1.13],[.785,.05,.085,1.115]];
const hoop=z=>{let i=0;while(i<HOOP.length-2&&z>HOOP[i+1][0])i++;const a=HOOP[i],b=HOOP[i+1],t=clamp((z-a[0])/(b[0]-a[0]));return[1,2,3].map(k=>lerp(a[k],b[k],t))};
// a point on the barrel: angle from its right side over the back, place along it, lift off the paper
const on=(a,z,l=.004)=>{const h=hoop(z);return[Math.cos(a)*(h[0]+l),h[2]+Math.sin(a)*(h[1]+l),z]};
const wB=(x,y,z)=>smooth(-.36,.24,z);
// a section across a leaning axis: angle from upright towards the front
const sx=(y,z,a,w,h,x=0)=>[x,y,z,w,0,0,0,-Math.sin(a)*h,Math.cos(a)*h];
// a line painted on the barrel
const draw=(K,L,r,c,m=M.cloth,l=.004)=>horn(K,L.map(([a,z])=>on(a,z,l)),r,c,m,4,{flat:.5,cap:0,j:.03});
const curl=(K,a,z,s,c,q=1)=>{const L=[];for(let i=0;i<=16;i++){const t=i/16,b=t*TAU*1.35,r=s*(1-t*.72);L.push([a+q*Math.sin(b)*r/.27,z-Math.cos(b)*r])}draw(K,L,t=>.0085*(1-t*.5),c)};
MO.ma={n:'纸马',quad:1,paper:1,bones:NB,dim:{},wp:null,hp:1,po:1,sp:1,scale:1.42,rig:()=>G.HorseRig,mk(s){
  // the barrel: paper stretched straight from hoop to hoop, a paste strip over every seam
  s.p(P,K=>{K.loft(HOOP.map(h=>zs(h[0],h[1],h[2],h[3])),16,PAP,M.cloth,{cap:3,flat:1,j:.05,cf:(t,u)=>1-.16*Math.max(0,-Math.sin(u*TAU))})},C,wB);
  s.p(P,K=>{for(let i=1;i<HOOP.length-1;i++){const z=HOOP[i][0],L=[];for(let j=0;j<=24;j++){const a=j/24*TAU;L.push([a,z])}draw(K,L,()=>.0075,PASTE,M.cloth,.0015)}
    for(const a of[.32,.95,PI-.95,PI-.32,-.45,-1.1,PI+.45,PI+1.1]){const L=[];for(let j=0;j<=12;j++)L.push([a,lerp(-.80,.66,j/12)]);draw(K,L,()=>.005,PASTE,M.cloth,.001)}
    // the same frame a finger's breadth inside. it does not tear
    for(let i=1;i<HOOP.length-1;i++){const h=HOOP[i],L=[];for(let j=0;j<=16;j++){const a=j/16*TAU;L.push([Math.cos(a)*(h[1]-.012),h[3]+Math.sin(a)*(h[2]-.012),h[0]])}horn(K,L,()=>.0095,BAM,M.wood,5,{cap:0})}
    for(let k=0;k<8;k++){const a=k/8*TAU+.39,L=[];for(let j=0;j<=10;j++){const p=on(a,lerp(-.82,.68,j/10),-.014);L.push(p)}horn(K,L,()=>.0075,BAM,M.wood,4,{cap:0})}
    // the lamp somebody forgot to take out
    K.lathe(0,.93,-.06,[[.075,0],[.082,.02],[.05,.05],[.02,.06]],10,0x6b5028,M.metal);K.lathe(0,.985,-.06,[[.001,0],[.028,.03],[.034,.07],[.018,.14],[.001,.2]],8,0xffb050,M.glow,{cap:false,j:0})},C,wB);
  // paint: cloud curls on rump and shoulder, a few spots, a line down the back
  s.p(P,K=>{for(const q of[0,1]){const A=a=>q?PI-a:a,g=q?-1:1;curl(K,A(.55),-.58,.105,JADE,g);curl(K,A(.12),-.72,.07,AZUR,-g);curl(K,A(.98),-.42,.06,AZUR,g);curl(K,A(.42),.50,.085,JADE,-g);curl(K,A(.05),.40,.055,AZUR,g);
      for(const[a,z,r]of[[.75,-.70,.02],[.28,-.42,.024],[.9,-.6,.015],[-.1,-.55,.018],[-.25,-.36,.013],[.7,.56,.016],[-.15,.55,.02]]){const p=on(A(a),z,.003),n=[Math.cos(A(a)),Math.sin(A(a))];K.loft([[...p,-n[1]*r,n[0]*r,0,0,0,r*1.25],[p[0]+n[0]*.003,p[1]+n[1]*.003,p[2],-n[1]*r*.1,n[0]*r*.1,0,0,0,r*.12]],10,0x4a4a4c,M.cloth);}}},C,wB);
  // the haunch and the thick of the shoulder stand out from the barrel
  for(const q of[1,-1]){const h=q>0?HL:HR,f=q>0?FL:FR,x=q*HX,xf=q*FX;
    s.p(h,K=>K.loft([sx(.755,-.385,-.35,.062,.082,x+q*.012),sx(.83,-.40,-.3,.085,.125,x+q*.018),sx(.95,-.46,-.22,.108,.185,x+q*.012),sx(1.09,-.52,-.1,.112,.215,x),sx(1.24,-.55,0,.085,.19,x-q*.02),sx(1.35,-.55,0,.03,.10,x-q*.05)],11,PAP,M.cloth,{cap:3,flat:1,j:.05}),h+1,(a,y)=>smooth(.86,.76,y)*.5);
    s.p(h+1,K=>{K.loft([sx(.50,-.70,.75,.032,.045,x),sx(.58,-.635,.75,.04,.055,x),sx(.68,-.52,.75,.058,.088,x+q*.006),sx(.80,-.41,.5,.066,.10,x+q*.012),sx(.87,-.38,.2,.05,.08,x+q*.014)],10,PAP,M.cloth,{cap:3,flat:1,j:.05});horn(K,[[x,.52,-.755],[x,.60,-.70],[x,.70,-.62]],[.014,.02],PAP2,M.cloth,5)},h+2,(a,y)=>smooth(.60,.50,y)*.5);
    s.p(h+2,K=>{K.loft([sx(.155,-.655,0,.031,.036,x),sx(.21,-.66,0,.026,.032,x),sx(.36,-.682,0,.027,.037,x),sx(.47,-.70,0,.034,.055,x),sx(.525,-.715,.1,.036,.06,x),sx(.565,-.735,.2,.022,.035,x)],9,PAP,M.cloth,{cap:3,flat:1,j:.05});for(const y of[.225,.26])K.loft([e(y,.033,.039,-.662,x),e(y+.014,.033,.039,-.664,x)],9,JADE2,M.cloth)},h+3,(a,y)=>smooth(.21,.14,y)*.5);
    s.p(f,K=>{K.loft([sx(.485,.472,0,.036,.044,xf),sx(.56,.468,0,.041,.052,xf),sx(.70,.462,0,.052,.07,xf),sx(.86,.455,-.05,.068,.098,xf),sx(1.0,.45,-.1,.082,.135,xf),sx(1.14,.47,-.2,.078,.15,xf-q*.006),sx(1.28,.44,-.3,.04,.09,xf-q*.03)],11,PAP,M.cloth,{cap:3,flat:1,j:.05})},f+1,(a,y)=>smooth(.58,.48,y)*.5);
    s.p(f+1,K=>{K.loft([sx(.15,.455,0,.031,.036,xf),sx(.21,.458,0,.025,.03,xf),sx(.36,.465,0,.026,.032,xf),sx(.45,.474,0,.036,.044,xf),sx(.505,.478,0,.04,.046,xf),sx(.545,.472,0,.03,.036,xf)],9,PAP,M.cloth,{cap:3,flat:1,j:.05});for(const y of[.225,.26])K.loft([e(y,.032,.037,.459,xf),e(y+.014,.032,.037,.459,xf)],9,JADE2,M.cloth)},f+2,(a,y)=>smooth(.21,.14,y)*.5);
    // pastern, a skirt of cut paper over the hoof, and the hoof itself: a plug of wood
    for(const[b,z,X]of[[f+2,.455,xf],[h+3,-.655,x]])s.p(b,K=>{K.loft([sx(.045,z+.052,.45,.04,.045,X),sx(.10,z+.025,.4,.032,.036,X),sx(.16,z+.004,.1,.031,.036,X)],9,PAP,M.cloth,{cap:3,flat:1});K.loft([[X,.0,z+.058,.071,0,0,0,0,.086],[X,.02,z+.056,.069,0,0,0,0,.083],[X,.075,z+.042,.052,0,0,0,0,.062],[X,.095,z+.036,.044,0,0,0,0,.052]],12,0x231b18,M.wood,{cap:3});K.loft([[X,.082,z+.038,.055,0,0,0,0,.064],[X,.10,z+.034,.052,0,0,0,0,.06]],12,GILT,M.metal);for(let i=0;i<7;i++){const a=-PI/2+(i/6-.5)*3.2;strip(K,X+Math.cos(a)*.034,.15,z+.004+Math.sin(a)*.04,.075,.034,i%2?PAP:PAP2,{a:PI/2-a,bend:.028,n:3})}});
    // bamboo splints down the bones, under the paper
    const sp=(b,L)=>s.p(b,K=>horn(K,L,()=>.009,BAM,M.wood,4,{cap:0}));sp(h,[[x,1.2,-.55],[x+q*.012,.80,-.38]]);sp(h+1,[[x+q*.012,.80,-.38],[x,.53,-.70]]);sp(h+2,[[x,.53,-.70],[x,.14,-.655]]);sp(f,[[xf,1.15,.46],[xf,.5,.47]]);sp(f+1,[[xf,.5,.47],[xf,.14,.455]])}
  // the neck, arched and heavy as a stallion's; three tufts of mane cut square, as for the horses of a palace
  const NK=[[1.17,.47,.66,.155,.345],[1.30,.60,.66,.138,.312],[1.44,.71,.58,.120,.272],[1.58,.80,.46,.104,.232],[1.72,.865,.36,.092,.198],[1.85,.91,.38,.083,.165],[1.955,.955,.60,.074,.122]];
  const wn=(a,y,z)=>{const t=(y-1.27)*.78+(z-.55)*.62;return smooth(.10,.34,t)};
  s.p(C,K=>K.loft(NK.slice(0,3).map(n=>sx(...n)),13,PAP,M.cloth,{flat:1,j:.05}),N1,(a,y,z)=>smooth(1.18,1.42,y+(z-.6)*.3));s.p(N1,K=>K.loft(NK.slice(2).map(n=>sx(...n)),13,PAP,M.cloth,{flat:1,j:.05,cap:2}),N2,wn);
  s.p(N1,K=>{for(const n of NK.slice(1,6)){const L=[],I=[];for(let j=0;j<=18;j++){const a=j/18*TAU,c=Math.cos(a),d=Math.sin(a),f=(w,h)=>[c*w,n[0]-Math.sin(n[2])*h*d,n[1]+Math.cos(n[2])*h*d];L.push(f(n[3]+.002,n[4]+.002));I.push(f(n[3]-.012,n[4]-.012))}horn(K,L,()=>.0065,PASTE,M.cloth,4,{cap:0,flat:.5});horn(K,I,()=>.008,BAM,M.wood,4,{cap:0})}},N2,wn);
  s.p(N1,K=>{const crest=t=>{const n=pick(NK,lerp(1.36,1.93,t));return[n[0]+Math.sin(n[2])*n[4],n[1]-Math.cos(n[2])*n[4],n[2]]};
    for(let i=0;i<=26;i++){const t=i/26,c=crest(t),u=[Math.sin(c[2]),-Math.cos(c[2])],tuft=[.2,.52,.84].some(q=>Math.abs(t-q)<.085),l=tuft?.175:.075;for(const q of[-1,1]){const tq=[.2,.52,.84].reduce((p,q)=>Math.abs(t-q)<Math.abs(t-p)?q:p,9),fn=tuft?(t-tq)*.55:0,a=[q*.012,c[0]-u[0]*.02,c[1]-u[1]*.02],b=[q*(.016+.014*(i%2)),c[0]+u[0]*l+Math.cos(c[2])*fn,c[1]+u[1]*l+Math.sin(c[2])*fn],w=.0165,tz=[0,Math.cos(c[2])*w,Math.sin(c[2])*w];const Q=(p,s,dx=0)=>[p[0]+dx,p[1]+tz[1]*s,p[2]+tz[2]*s];for(const d of[0,.004])K.quad(Q(a,-1,d),Q(a,1,d),Q(b,1,d),Q(b,-1,d),hex(tuft?i%2?0x2f4d49:0x24363a:0x2a2622),M.cloth)}}},N2,wn);
  // the head: a long dry wedge, a gilded plate down the brow, eyes that were painted open
  const ha=2.24,hs=(t,w,h,o=0)=>{const y=1.945-Math.sin(ha-PI/2)*t*.62,z=.975+Math.cos(ha-PI/2)*t*.62;return sx(y+Math.sin(ha)*-o,z+Math.cos(ha)*o,ha,w,h)},hp=(t,x,o)=>{const q=hs(t,1,1,0);return[x,q[1]-Math.sin(ha)*o,q[2]+Math.cos(ha)*o]};
  s.p(HD,K=>{K.loft([hs(-.10,.045,.055,.02),hs(-.03,.072,.095,.02),hs(.10,.088,.118,.018),hs(.24,.094,.118,.012),hs(.38,.075,.098,.0),hs(.56,.063,.084,-.010),hs(.74,.057,.072,-.014),hs(.88,.063,.074,-.010),hs(.97,.052,.060,-.006),hs(1.01,.028,.033,-.004)],12,PAP,M.cloth,{cap:3,flat:1,j:.05});
    for(const t of[.1,.38,.74]){const q=t<.2?[.09,.12,.018]:t<.5?[.077,.1,0]:[.052,.064,-.016],L=[];for(let j=0;j<=16;j++){const a=j/16*TAU,p=hs(t,1,1,q[2]);L.push([Math.cos(a)*q[0],p[1]-Math.sin(ha)*Math.sin(a)*q[1],p[2]+Math.cos(ha)*Math.sin(a)*q[1]])}horn(K,L,()=>.0055,PASTE,M.cloth,4,{cap:0,flat:.5})}
    for(const q of[-1,1]){ // eye: ink almond, gold inside; nostril; the long cheek
      const E=(u,v,l)=>{const p=hp(.215+u*.055,q*(.0905+l-.10*u*u*.12),-.052+v*.03);return p};const rim=[];for(let j=0;j<=14;j++){const a=j/14*TAU;rim.push(E(Math.cos(a)*1.05,Math.sin(a)*(1-.35*Math.abs(Math.cos(a))),.004))}horn(K,rim,()=>.0085,INK,0,5,{cap:0,j:0});orb(K,...E(0,0,-.004),.0145,0xffb84a);horn(K,[E(-1.2,-.7,.004),E(-.2,-1.55,.004),E(1.1,-1.1,.002)],[.008,.004],INK,0,4,{j:0});
      horn(K,[hp(.90,q*.05,-.012),hp(.945,q*.052,-.022),hp(.965,q*.044,-.002)],[.013,.007],INK,0,5,{j:0});horn(K,[hp(.99,q*.022,.022),hp(.90,q*.052,.030),hp(.80,q*.052,.036)],()=>.0045,INK,0,4,{j:0});
      // a curl of cloud on the cheek
      const L=[];for(let i=0;i<=12;i++){const t=i/12*TAU*1.2,r=.05*(1-i/12*.65);L.push(hp(.33+Math.cos(t)*r*1.4,q*(.0835-.02*Math.cos(t)*.4),.045+Math.sin(t)*r))}horn(K,L,[.006,.003],JADE,M.cloth,4,{j:0});
      // ears: a rolled leaf of paper
      const r=hp(-.03,q*.054,-.07);K.loft([[...r,.028,0,0,0,0,.022],[r[0]+q*.012,r[1]+.045,r[2]+.008,.036,0,0,0,0,.022],[r[0]+q*.018,r[1]+.085,r[2]+.018,.022,0,0,0,0,.014],[r[0]+q*.012,r[1]+.125,r[2]+.032,.003,0,0,0,0,.003]],7,PAP,M.cloth,{cap:3,flat:1});horn(K,[[r[0]+q*.012,r[1]+.03,r[2]+.024],[r[0]+q*.018,r[1]+.085,r[2]+.032]],[.013,.005],OCH,M.cloth,4,{flat:.4})}
    // headstall, brow plate, and the tassel that hangs under the jaw
    const ring=(t,w,h,o,r,c,m)=>{const L=[];for(let j=0;j<=18;j++){const a=j/18*TAU,p=hs(t,1,1,o);L.push([Math.cos(a)*w,p[1]-Math.sin(ha)*Math.sin(a)*h,p[2]+Math.cos(ha)*Math.sin(a)*h])}horn(K,L,()=>r,c,m,5,{cap:0})};ring(.66,.059,.073,-.014,.0085,JADE2,M.cloth);ring(.02,.085,.112,.02,.0085,JADE2,M.cloth);for(const q of[-1,1]){horn(K,[hp(.02,q*.083,.03),hp(.36,q*.081,.06),hp(.66,q*.058,.02)],()=>.008,JADE2,M.cloth,5);orb2(K,...hp(.66,q*.064,.0),.016,GILT);orb2(K,...hp(.02,q*.088,-.03),.014,GILT)}
    K.loft([hs(.02,.006,.01,-.105),hs(.10,.03,.012,-.118),hs(.24,.036,.012,-.122),hs(.40,.026,.012,-.108),hs(.55,.016,.01,-.094),hs(.64,.004,.006,-.088)],8,GILT,M.metal,{cap:3});for(const[t,r]of[[.2,.017],[.38,.011]])orb2(K,...hp(t,0,t<.3?-.137:-.121),r,AZUR,0);
    for(let i=0;i<7;i++){const a=i/7*TAU,p=hp(-.055,0,-.085);strip(K,p[0]+Math.cos(a)*.012,p[1]+.01,p[2]+Math.sin(a)*.012+.02,.17+.03*(i%3),.026,i%2?JADE2:0x2a2622,{a:a*.35,bend:.09,n:4})}
    });
  s.p(JW,K=>{K.loft([hs(.30,.05,.022,.088),hs(.46,.046,.026,.07),hs(.64,.038,.022,.056),hs(.82,.036,.020,.046),hs(.93,.026,.014,.04)],9,PAP2,M.cloth,{cap:3,flat:1});for(let i=0;i<4;i++)for(const q of[-1,1])horn(K,[hp(.76+i*.05,q*(.03-i*.003),.032),hp(.765+i*.05,q*(.031-i*.003),.012)],[.007,.004],0xe8dcb8,M.bone,4)});
  // bridle to saddle: stretched between head and hand
  s.p(C,K=>{for(const q of[-1,1])horn(K,Array.from({length:9},(_,i)=>{const t=i/8,a=hp(.70,q*.062,.02),b=[q*.075,1.50,.30];return[lerp(a[0],b[0],t)+q*.09*Math.sin(t*PI),lerp(a[1],b[1],t)-.10*Math.sin(t*PI),lerp(a[2],b[2],t)]}),()=>.0085,JADE2,M.cloth,5,{flat:.5})},HD,(x,y,z)=>smooth(.40,1.24,z));
  // breast collar and crupper, hung with gilded leaves
  s.p(P,K=>{const leaf=(p,s)=>{horn(K,[[p[0],p[1],p[2]],[p[0],p[1]-.03,p[2]]],()=>.004,GILT,M.metal,4);K.loft([[p[0],p[1]-.03,p[2],.004,0,0,0,0,.006],[p[0]*1.01,p[1]-.055,p[2],.008,0,0,0,0,.03*s],[p[0]*1.015,p[1]-.09,p[2],.008,0,0,0,0,.034*s],[p[0]*1.02,p[1]-.13,p[2],.004,0,0,0,0,.006]],6,0xc99c4a,M.cloth,{cap:3})};
    const L=[],Rr=[],wide=(y,z)=>{const h=hoop(z);return h[0]*Math.sqrt(Math.max(.02,1-((y-h[2])/h[1])**2))};for(let i=0;i<=30;i++){const t=i/30,q=Math.cos(PI*t),z=.20+.575*Math.pow(Math.sin(t*PI),.55),y=1.33-.20*Math.pow(Math.sin(t*PI),.8);const x=Math.max(wide(y,Math.min(.78,z)),z<.62?.236:0)+.014;L.push([Math.sign(q)*Math.min(1,Math.abs(q)*5)*x,y,z+.014])}horn(K,L,()=>.017,JADE2,M.cloth,5,{flat:.45,cap:0});for(const i of[5,8,11,13,15,17,19,22,25])leaf([L[i][0]*1.05,L[i][1],L[i][2]+(i>9&&i<21?.012:0)],.8);
    for(let i=0;i<=30;i++){const t=i/30,q=Math.cos(PI*t),z=-.20-.675*Math.pow(Math.sin(t*PI),.6),y=1.30+.01*Math.sin(t*PI);const x=Math.max(wide(y,Math.max(-.88,z)),z>-.74?.262:0)+.016;Rr.push([Math.sign(q)*Math.min(1,Math.abs(q)*5)*x,y,z-.014])}horn(K,Rr,()=>.016,JADE2,M.cloth,5,{flat:.45,cap:0});for(const i of[5,8,11,19,22,25])leaf([Rr[i][0]*1.04,Rr[i][1],Rr[i][2]],.8);
    for(const q of[-1,1])horn(K,[on(PI/2-q*.18,-.32,.012),on(PI/2-q*.42,-.50,.012),on(PI/2-q*.72,-.66,.014)],()=>.014,JADE2,M.cloth,5,{flat:.45})},C,wB);
  // the saddle cloth and the long mud flaps: a pair of beasts' eyes on each
  s.p(C,K=>{for(const q of[-1,1]){const f=(u,v,l)=>{const a=lerp(1.42,-.50,v),z=lerp(-.255,.255,u)*(1-.16*smooth(.6,1,v))-.02,h=hoop(z),vv=clamp((v-.45)/.55),x=Math.cos(a)*(h[0]+.018+l);return[q*lerp(x,Math.max(x,h[0]+.03+l),vv),h[2]+Math.sin(a)*(h[1]+.018+l)-vv*.06,z]},n=9,m=12;
      for(let j=0;j<m;j++)for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,v0=j/m,v1=(j+1)/m,ed=i===0||i===n-1||j===m-1;const c=hex(ed?0xb98f45:j<3?OCH:0x3a689c).map(v=>v*(1-.1*((i+j)%2)));for(const l of[0,.006])K.quad(f(u0,v1,l),f(u1,v1,l),f(u1,v0,l),f(u0,v0,l),c,M.skin)}
      for(const c of[.33,.67]){const R=[],r2=[];for(let i=0;i<=12;i++){const a=i/12*TAU;R.push(f(c+Math.cos(a)*.115,.62+Math.sin(a)*.09,.012));r2.push(f(c+Math.cos(a)*.05,.62+Math.sin(a)*.04,.013))}horn(K,R,()=>.011,GILT,M.metal,5,{cap:0});horn(K,r2,()=>.013,HEMP,M.cloth,5,{cap:0})}
      for(let i=0;i<8;i++){const p=f((i+.5)/8,1,.004);strip(K,p[0],p[1]+.01,p[2],.10,.045,i%2?GILT:JADE2,{a:PI/2,n:2})}}
    // the seat, high before and behind
    K.loft([[0,1.437,-.23,.10,0,0,0,.02,.0],[0,1.452,-.16,.16,0,0,0,.03,0],[0,1.442,.02,.155,0,0,0,.03,0],[0,1.455,.17,.13,0,0,0,.03,0],[0,1.47,.24,.07,0,0,0,.02,0]],12,0x3a2620,M.skin,{cap:3});
    for(const[z,h,w,t]of[[.23,.15,.115,.12],[-.235,.115,.15,-.16]]){K.loft([[0,1.44,z,w,0,0,0,0,.022],[0,1.44+h*.55,z+t*.35,w*.86,0,0,0,0,.02],[0,1.44+h,z+t*.7,w*.42,0,0,0,0,.016],[0,1.44+h*1.08,z+t*.75,w*.1,0,0,0,0,.008]],12,OCH,M.wood,{cap:3});horn(K,Array.from({length:11},(_,i)=>{const a=PI*i/10;return[Math.cos(a)*w*.9,1.45+Math.sin(a)*h*1.02,z+Math.sin(a)*t*.72]}),()=>.012,GILT,M.metal,5)}},P,(x,y,z)=>1-wB(x,y,z));
  // the tail tied up in a knot, with paper let down from it
  s.p(T1,K=>{K.loft([[0,1.40,-.80,.03,0,0,0,.03,.02],[0,1.36,-.88,.045,0,0,0,.035,.03],[0,1.24,-.95,.055,0,0,0,.02,.045],[0,1.10,-.98,.038,0,0,0,.01,.035]],9,PAP2,M.cloth,{cap:3,flat:1});for(const y of[1.10,1.125,1.15])K.loft([e(y,.044,.042,-.975),e(y+.014,.047,.045,-.975)],9,JADE2,M.cloth)},T2,(x,y)=>smooth(1.2,1.06,y));
  s.p(T2,K=>{for(let i=0;i<13;i++){const a=i/13*TAU,r=.024+.012*(i%2);strip(K,Math.cos(a)*r,1.10,-.975+Math.sin(a)*r,.52+.16*(i*7%5)/5,.036,[PAP,PAP2,JADE2,PAP][i%4],{a:PI/2-a,bend:.10+.05*(i%3),n:6,ink:i%5===1})}})}};
function pick(L,y){let i=0;while(i<L.length-2&&y>L[i+1][0])i++;const a=L[i],b=L[i+1],t=clamp((y-a[0])/(b[0]-a[0]));return a.map((v,k)=>lerp(v,b[k],t))}
// ---------- the skeleton
const EU=new T.Euler(),eq=(q,p,y,r)=>q.setFromEuler(EU.set(p,y,r,'YXZ')),QA=new T.Quaternion(),QB=new T.Quaternion(),tA=V3(),tB=V3(),tC=V3(),X1=V3(),Y1=V3(),Z1=V3(),mm=new T.Matrix4();
const face=(q,dir,fr)=>{Y1.copy(dir).negate().normalize();Z1.copy(fr).addScaledVector(Y1,-fr.dot(Y1));if(Z1.lengthSq()<1e-6)Z1.set(0,.1,1);Z1.normalize();X1.crossVectors(Y1,Z1);mm.makeBasis(X1,Y1,Z1);return q.setFromRotationMatrix(mm)};
// every number the horse is posed with. eased towards its target, each at its own rate
const PZ={y:0,z:0,p:0,r:0,b:0,n1:0,n2:0,hd:0,ny:0,j:0,tl:0,fw:0,fy:0,fz:0,fs:0,hw:0,hy:0,hz:0,hs:0,ear:0};
G.HorseRig=class extends G.Rig{
  constructor(mesh,dim,scale){super(mesh,{},scale);this.bind=BIND;while(this.pos.length<NB){this.pos.push(V3());this.q.push(new T.Quaternion());this.sc.push([1,1,1])}
    // legs do not hang straight in the pose they were built in: remember by how much
    this.off={};for(const b of[6,7,9,10,12,13,14,16,17,18]){const a=BIND[b],c=BIND[b+1];face(QA,tA.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]),tB.set(0,0,1));this.off[b]=QA.clone().invert()}
    this.A={...PZ};this.T={...PZ};this.k=9;this.ph=0;this.gait=0;this.dn=[1,1,1,1];this.pit=0;this.saddle=V3();this.sp=0;this.tq=new T.Quaternion()}
  setPose(){}
  to(o,k=9){this.T={...PZ,...o};this.k=k}
  // v: how fast it goes, tr: how fast it turns, both in its own measure
  solve(wx,wy,wz,yaw,v,tr,dt){const A=this.A,Tt=this.T,s=this.s,h=Math.min(dt,.05),P0=this.pos,q=this.q;for(const n in PZ)A[n]=damp(A[n],Tt[n],this.k,h);this.breath+=h;const br=Math.sin(this.breath*1.5);
    v/=s;this.sp=damp(this.sp,Math.abs(v)+Math.min(.9,Math.abs(tr)*.5),10,h);const sp=this.sp,g=this.gait=damp(this.gait,sp>.25?1:0,10,h);
    // walk, trot, gallop: how long a stride takes, how long a foot stays down, who follows whom
    const w1=smooth(1.7,2.6,sp),w2=smooth(4.2,5.6,sp),Tm=lerp(lerp(1.02,.66,w1),lerp(.56,.44,smooth(5,9.5,sp)),w2),du=lerp(lerp(.62,.44,w1),lerp(.34,.25,smooth(5,9,sp)),w2);
    const off=[0,lerp(lerp(.25,.5,w1),.36,w2),lerp(.5,.13,w2),lerp(lerp(.75,1,w1),.5,w2)];// near hind, near fore, off hind, off fore
    this.ph=(this.ph+h/Tm)%1;const ph=this.ph,gl=w2*g,tt=w1*(1-w2)*g;
    const bob=(-.02*w1+.045*tt*Math.cos(ph*TAU*2+.6)+.055*gl*Math.sin(ph*TAU-1.3))+br*.006,pit=A.p+gl*.105*Math.sin(ph*TAU+2.5)+(1-w1)*g*.012*Math.sin(ph*TAU*2);this.pit=pit;
    const rol=A.r+(1-w1)*g*.035*Math.sin(ph*TAU);
    P0[P].set(0,1.24+A.y+bob,-.46+A.z);eq(q[P],pit+gl*.12*Math.sin(ph*TAU+.6),-A.b*.45,rol);eq(q[C],pit,A.b*.45,rol);P0[C].set(0,-.08,.82).applyQuaternion(eq(QA,pit,A.b*.1,rol)).add(P0[P]);
    // the neck pays out as the forelegs reach and comes back as they push
    const nk=gl*.17*Math.sin(ph*TAU+.9)+tt*.02*Math.sin(ph*TAU*2)+(1-w1)*g*.07*Math.sin(ph*TAU*2+1);
    q[N1].copy(q[C]).multiply(eq(QA,A.n1+nk+br*.012+gl*.16,A.ny*.4,0));P0[N1].set(0,.11,.19).applyQuaternion(q[C]).add(P0[C]);
    q[N2].copy(q[N1]).multiply(eq(QA,A.n2+nk*.5,A.ny*.35,0));P0[N2].set(0,.315,.25).applyQuaternion(q[N1]).add(P0[N1]);
    q[HD].copy(q[N2]).multiply(eq(QA,A.hd-nk*1.1-gl*.12,A.ny*.25,0));P0[HD].set(0,.33,.155).applyQuaternion(q[N2]).add(P0[N2]);
    q[JW].copy(q[HD]).multiply(eq(QA,.03+A.j*.5,0,0));P0[JW].set(0,-.125,.085).applyQuaternion(q[HD]).add(P0[HD]);
    // tail
    {const L=A.tl+gl*.95+tt*.35+(1-g)*.05*br;q[T1].copy(q[P]).multiply(eq(QA,L*.75,Math.sin(this.breath*1.9)*.10*(1-gl*.6)-A.b*.4,0));P0[T1].set(0,.12,-.38).applyQuaternion(q[P]).add(P0[P]);QB.copy(q[T1]).multiply(eq(QA,L*.35+gl*.18*Math.sin(ph*TAU+4),Math.sin(this.breath*1.9-.9)*.16,0));this.tq.slerp(QB,1-Math.exp(-7*h));q[T2].copy(this.tq);P0[T2].set(0,-.32,-.13).applyQuaternion(q[T1]).add(P0[T1])}
    // legs
    for(let i=0;i<4;i++){const hind=i===0||i===2,sd=i<2?1:-1,b=hind?(sd>0?HL:HR):(sd>0?FL:FR),z0=hind?-.655:.455,u=(ph+1-off[i]%1)%1,S=Math.min(sp*Tm*du,1.25);let fz,fy=.137,pt=0;
      if(u<du){const k=u/du;fz=z0+S*(.5-k)+(hind?.06:.04)*gl;pt=.75*smooth(.72,1,k)*(.35+.65*Math.max(w1,.2));fy+=.06*smooth(.8,1,k)*w1;if(this.dn[i]===0&&this.step&&g>.5)this.step(hind,sd,i);this.dn[i]=1}
      else{const k=(u-du)/(1-du),kk=k*k*(3-2*k);fz=z0+S*(-.5+kk)+(hind?.06:.04)*gl+(hind?0:.10*gl*Math.sin(k*PI));const up=hind?lerp(.10,.30,Math.max(w1*.6,w2)):lerp(.13,.44,Math.max(w1*.6,w2));fy+=up*Math.sin(Math.pow(k,.8)*PI);pt=lerp(1.35,.0,smooth(.25,.95,k))*lerp(.6,1,w1);this.dn[i]=0}
      fz=lerp(z0,fz,g);fy=lerp(.137,fy,g);pt*=g;let fx=sd*(hind?HX:FX)*lerp(1,.8,gl);
      // a leg the pose has asked for: measured from the joint it hangs from
      const J=P0[b];hind?J.set(sd*HX,-.10,-.10).applyQuaternion(q[P]).add(P0[P]):J.set(sd*FX,-.14,.10).applyQuaternion(q[C]).add(P0[C]);
      const W0=hind?A.hw:A.fw;if(W0>.002){const ln=hind?A.hs:A.fs,pw=ln*Math.sin(this.breath*9+(sd>0?0:PI));tA.set(sd*.01,(hind?A.hy:A.fy)+pw*.16,(hind?A.hz:A.fz)+pw*.12);if(!hind||A.hz<-.3)tA.applyQuaternion(hind?q[P]:q[C]);tA.add(J);fz=lerp(fz,tA.z,W0);fy=lerp(fy,tA.y,W0);fx=lerp(fx,tA.x,W0);pt=lerp(pt,hind?1.5:1.1,W0*(hind&&A.hz>-.3?0:1))}
      fy=Math.max(fy,.10);tC.set(fx,fy,fz);
      if(hind){ // the cannon follows the line of the whole leg, and folds back when the leg shortens
        const dy=J.y-fy,dz=J.z-fz,L=hyp(dy,dz),a=Math.atan2(dz,dy),fl=clamp((1.005-L)/.5,-.1,1),ca=-.12+(a-.095)*.72-fl*1.25;tA.set(fx,fy+Math.cos(ca)*.378,fz+Math.sin(ca)*.378);tB.set(sd*.10,.15,1);this.two(b,J,tA,.3945,.4437,tB,1);const H=P0[b+2];tB.copy(tC).sub(H).normalize();face(q[b+2],tB,X2.set(0,.25,1));P0[b+3].copy(H).addScaledVector(tB,.3777)}
      else{tB.set(sd*.04,0,1);this.two(b,J,tC,.5201,.3654,tB,1);}
      const last=hind?b+3:b+2;eq(q[last],pt,0,0);for(let c=b;c<last;c++)q[c].multiply(this.off[c])}
    // where somebody would sit
    this.saddle.set(0,.31,-.36).applyQuaternion(q[C]).add(P0[C]);
    if(A.r&&Math.abs(A.r)>.6){let lo=9;for(let i=0;i<NB;i++)lo=Math.min(lo,P0[i].y-(i<5?.16:.05));for(let i=0;i<NB;i++)P0[i].y-=Math.min(0,lo)}
    this.wx=wx;this.wy=wy;this.wz=wz;this.yaw=yaw;this.upload()}
};
const X2=V3();
}
