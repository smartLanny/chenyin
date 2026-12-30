// 执伞人: he holds the umbrella over whoever is carried past, and nobody has been carried past for years. After design/cast/cy-guard (v2)
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.97,PI2=PI/2,APX=.98,FLAT={mat:M.face,uv:()=>[0,0,0]};/* paint that neither shines nor flakes, for small dark things that must stay readable */
const f=MO.guard;f.dim=G.bodyDim('thin',H);f.peel=.25;f.cape=null;f.bones=24;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2));
const line=(T,t)=>{const n=T.length-1,k=clamp(t,0,1)*n,i=Math.min(n-1,Math.floor(k)),f=k-i,g=j=>T[clamp(j,0,n)];return T[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})};
// a skirt whose rows stand where they are told. gives back its surface, so that things can be laid on it
const skirt=(h,nu,V,o)=>{let F,O;h.grid=(a,b,f,q)=>{F=f;O=q};h.skirt(o);delete h.grid;const n=V.length-1,r=v=>V[Math.round(v*n)];h.grid(nu,n,(u,v,i,j)=>F(u,r(v),i,j),{...O,ao:(u,v)=>O.ao(u,r(v)),c:(u,v)=>o.c(u,r(v),Math.round(v*n))});return(u,v)=>F(u,v,1,1)};
// a wooden bead, as few corners as still look round
const bead=(s,p,r,c,b0)=>{const b=s.k.single,t=b.n,m=5,k=Array.isArray(b0)?b0:[b0,b0,0],V=(x,y,z,q)=>{b.v(p[0]+x*r,p[1]+y*r,p[2]+z*r,x,y,z,c[0]*q,c[1]*q,c[2]*q,M.skin,0);s.b.push(...k)};V(0,1,0,1.25);for(const y of[.48,-.48])for(let i=0;i<m;i++){const a=(i+.3)/m*TAU;V(Math.cos(a)*.9,y,Math.sin(a)*.9,y>0?1.1:.8)}V(0,-1,0,.6);for(let i=0;i<m;i++){const j=(i+1)%m,q=t+1+i,w=t+1+j;b.ix.push(t,w,q,q,w,q+m,w,w+m,q+m,t+2*m+1,q+m,w+m)}};
// a shoe or boot from outlines: [height, heel z, toe z, half width] from the ground up, measured from the ankle
const shoe=(h,q,T,o)=>{const c=h.o.c[q+2],n=o.n||14;h.grid(n,T.length-1,(u,v,i,j)=>{const[y,z0,z1,w]=T[j],a=u*TAU,sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2,k=lerp(.80,1.06,smooth(.05,.62,t))*(1-.10*smooth(.8,1,t));return[c[0]+Math.sign(cs)*Math.pow(Math.abs(cs),.78)*w*(j<o.flat?k:1)+(q===9?1:-1)*.010*smooth(.3,1,t)*(j<o.flat?1:0),y,c[2]+lerp(z0,z1,t)]},{close:true,c:(u,v)=>o.c(Math.round(v*(T.length-1))),mat:M.skin,bone:p=>[q+1,q+2,smooth(.16,.09,p[1])]})};
// he waits with the closed umbrella resting before him like a stick
f.idle=G.calm(G.IDLE.para,{fw:-.20,p:{w:[-.20,-.50,.32],d:[.06,-.80,.52],lh:[.20,-.55,.10],c:[.04,-.06,0],hd:[.10,.06,.03]}});
// the umbrella in his hand is rolled up until somebody swings at him while he guards; then it snaps open, and closes again behind the blow
const oV=V3(),busy={atk:1,charge:1,gun:1,exec:1};
f.extra=(r,dt)=>{G.hemRig(r,dt);const a=r.whose||(r.whose=G.actors&&G.actors.find(x=>x.rig===r)),t=a&&(a.ai&&a.ai.tg||G.P),on=a&&a.up>.5&&!(a.umb>0)&&(a.barT>4.45||t&&busy[t.state]&&Math.hypot(t.x-a.x,t.z-a.z)<6.5)?1:0,u=r.umb=damp(r.umb??0,on,on?26:11,Math.max(dt,.0001)),sr=lerp(.046,1,u),sy=lerp(2.3,1,u);r.q[17].copy(r.q[15]);oV.set(0,APX*(1-sy),0).applyQuaternion(r.q[15]);r.pos[17].copy(r.pos[15]).add(oV);r.sc[17][0]=r.sc[17][2]=sr;r.sc[17][1]=sy};
f.mk=function(s,R){const h=G.hum(s),P=h.o,c=P.c,L=h.L,wy=1.2735;
  const v1=R(),v2=R(),v3=R(),tone=.96+.08*v2,GREY=hex([0x9c9e98,0x959894,0x9f9e96,0x939999][v1*4|0]).map(x=>x*tone),MUD=hex([0x786a5f,0x746963,0x7c6a5a,0x6f665f][v3*4|0]),BRN=hex(0x46413d),HAIR=0x37322f,SK=0x978e86,GOLD=0xa78c62,BD=hex(0x57483c),PAP=hex(0x9d9384),PIPE=0x574c45,YEL=hex(0xab9070);
  // where the hair ends, as [turn round the head from the left ear, height from the eyes]: a narrow point at the nape, over the ear, sideburn, temple, brow
  const E=[[-90,-.095],[-74,-.091],[-58,-.080],[-43,-.061],[-28,-.030],[-16,-.001],[-8,.012],[2,.020],[9,.021],[16,.016],[20,.008],[23,-.003],[26,-.011],[29,-.013],[33,-.009],[38,.002],[45,.019],[52,.034],[61,.047],[71,.057],[90,.062]],lo=a=>{const d=Math.asin(Math.sin(a))*180/PI;let i=0;while(i<E.length-2&&d>E[i+1][0])i++;return L.eye[1]+lerp(E[i][1],E[i+1][1],clamp((d-E[i][0])/(E[i+1][0]-E[i][0])))};
  h.sph([0,1,0]);const c0=h.sc;
  // ---- skin: the face behind the paper, seen from the side; ears, neck, hands
  h.head(SK,{face:'husk',eyes:0,neck:.845*H,keep:v=>Math.min(Math.max(Math.abs(v.r[0])-.0535,L.menton+.016-v.r[1],.10-v.r[2]),v.r[1]-1.688,1.925-v.r[1],lo(Math.atan2(v.r[2]-c0[2],v.r[0]))+lerp(.010,.050,smooth(c0[2]+.020,c0[2]-.010,v.r[2]))-v.r[1])});
  h.grid(10,15,(u,v)=>{const x=(u*2-1)*.056,y=lerp(1.915,L.menton+.013,v);return[x,y,(h.face(x,y)??.10)+.0004]},{flip:true,c:(u,v,p,n)=>hex(SK).map(x=>x*lerp(.72,1,smooth(.2,.75,n[2]))),mat:M.face,uv:(u,v)=>[.35*smooth(.55,1,Math.abs(u*2-1)),0,smooth(1,.95,v)],ao:.95});/* the paper hides the middle of the face from in front, so a light net is enough there */
  h.hands(SK,{L:'r',R:'g'});
  // ---- cloth shoes on a pale sole
  for(const q of[9,12])shoe(h,q,[[.001,-.070,.200,.047],[.020,-.071,.203,.048],[.021,-.066,.197,.0445],[.042,-.064,.188,.0445],[.064,-.061,.152,.041],[.082,-.060,.100,.038],[.100,-.060,.060,.038],[.16,-.056,.052,.038]],{flat:5,n:12,c:j=>hex(j<2?0x9d8f7c:0x554b44)});
  // ---- robe: plain, close at the arm, a few long folds from the belt up to the shoulder
  h.cut('shell',{keep:v=>v.arm>.5?1.86-v.s:Math.min(v.y-(wy-.04),v.y>.80*H?Math.hypot(v.x*.8,v.z)-(v.z<0?.045:.074):1),c:v=>v.arm>.5?GREY.map(x=>x*(1-.16*smooth(1.0,1.8,v.s)*.6)):GREY.map(x=>x*(1-.20*smooth(.25,.95,Math.sin(v.a*7+v.y*9))*smooth(wy+.20,wy+.05,v.y))),off:v=>{if(v.arm<.5)return .006+.012*bump(v.y,wy+.050,.028)+.006*Math.sin(v.a*7+v.y*9)*smooth(wy+.26,wy+.05,v.y);const q=v.s,a=v.a;return .008+.012*bump(q,.92,.16)+.009*Math.sin(q*21+Math.sin(a+.6)*1.7)*bump(q,.98,.22)*(.55+.45*Math.cos(a-1.2))+.006*bump(q,1.45,.25)}});
  for(const q of[3,6])h.wrap(q,[[1.040,.006],[1.039,.015],[1.003,.017],[1.002,.003]],{seg:12,c:GREY.map(x=>x*.92)});
  // ---- skirt to the ground, pleated close at the belt, no slit. it has stood in river mud, and dried, and stood in it again
  const hem=a=>lerp(.050,.090,Math.pow(Math.abs(Math.cos(a)),1.6)),ph=v2*3,a0=-PI2,sag=u=>.030*Math.sin(u*TAU*3+1+ph)+.022*Math.sin(u*TAU*7+2)+.012*Math.sin(u*TAU*13),sm=a=>smooth(0,.35,Math.min(a-a0,a0+TAU-a));
  const fo=(u,t)=>{const a=a0+u*TAU,q=a*15/TAU*PI+ph+Math.sin(a*2.3+ph)*.7;return sm(a)*(Math.sin(q*2+Math.sin(q*2)*.55)*.7+Math.sin(q*3.1+1.7+t*.8)*.3)};
  const S=skirt(h,40,[0,.08,.24,.42,.58,.72,.86,1],{y0:wy-.012,y1:hem,a0,a1:a0+TAU,th:0,fx:.040,fz:.012,fb:.040,fp:1.0,folds:15,ph,amp:.016,fm:(a,t)=>(1+.5*smooth(.25,0,t))*sm(a),bone:G.hemBone(h),ease:.009,dk:0,ao:(u,v)=>1-.5*smooth(.15,-.75,fo(u,v))*smooth(.02,.3,v),c:(u,v)=>{const g=smooth(.10,-.80,fo(u,v))*smooth(0,.2,v),w=v+sag(u);return mix(mix(GREY,MUD,smooth(.54,.96,w)),MUD.map(x=>x*.84),.8*smooth(.88,1.0,w)).map(x=>x*(1-.30*g))}});
  // ---- sash wound three times, its ends falling to the knee
  h.wrap(1,[[wy+.031,.004],[wy+.029,.016],[wy+.011,.018],[wy+.009,.013],[wy+.007,.018],[wy-.011,.018],[wy-.013,.013],[wy-.015,.018],[wy-.031,.016],[wy-.033,.004]],{seg:20,c:(u,v)=>{const j=Math.round(v*9);return BRN.map(x=>x*(j===3||j===6?.55:1))},dy:a=>.003*Math.sin(a*2+1),...FLAT,bone:[B.hip,B.ch,.45]});
  {const kp=h.P(1,wy,.93,.021),so=(u,v,e)=>{const p=S(u,v),q=S(u+.012,v),r=nz([-(q[2]-p[2]),0,q[0]-p[0]]),g=r[0]*p[0]+r[2]*p[2]<0?-1:1;return[p[0]+r[0]*e*g,p[1],p[2]+r[2]*e*g]};
    h.grid(8,5,(u,v)=>{const a=u*TAU,b=(v-.5)*PI;return[kp[0]+Math.cos(a)*Math.cos(b)*.021,kp[1]+Math.sin(b)*.034,kp[2]+Math.sin(a)*Math.cos(b)*.018]},{close:true,c:BRN,...FLAT,bone:[B.hip,B.ch,.45]});
    for(const[u0,w,l,e,k]of[[.4030,.030,.440,.016,.78],[.3930,.036,.515,.027,1]])h.grid(4,7,(u,v)=>so(u0+(u-.5)*w*(1-.12*v)+.004*v,.012+l*v+(v>.99?.014*Math.sin(u*9+e*90):0),e+.016*smooth(0,.35,v)+.006*Math.sin(u*PI*2+v*2)),{c:(u,v)=>BRN.map(x=>x*k*(u>.4&&u<.6?.80:1)),th:.004,flip:true,...FLAT,bone:G.hemBone(h)})}
  // ---- crossed collar, left over right, one dark cord along its edge, and that edge plain and smooth behind the neck
  {const NK=[[PI*1.5,1.697,-.003],[PI+.75,1.704,-.003],[PI+.05,1.700,-.004]],NL=NK.map(([a,y,e])=>[a>PI*1.4?-PI2:PI-a,y,e]),A=[...NL,[.66,1.676,-.003],[1.14,1.612,.002],[1.54,1.548,.004],[1.86,1.480,.005],[2.16,1.405,.005],[2.42,1.330,.005]],C=[...NK,[2.48,1.676,-.003],[2.00,1.618,.002],[1.62,1.568,.003]];
    h.strap(1,C,.022,{e:.009,c:0xb3b3ab,th:.005,n:12,m:2});h.strap(1,C,.0055,{e:.0155,c:PIPE,th:.004,n:12,m:1,...FLAT});
    h.strap(1,A,.024,{e:.012,c:GREY.map(x=>x*.95),th:.005,n:18,m:2});h.strap(1,A,.0055,{e:.0190,c:PIPE,th:.004,n:20,m:1,...FLAT})}
  // ---- one string of beads round the neck, a big bead and a tassel at either end
  {const zAt=(x,y,e)=>{let lo=.05,hi=PI-.05;for(let i=0;i<12;i++){const m=(lo+hi)/2;h.P(1,y,m,e)[0]>x?lo=m:hi=m}return h.P(1,y,(lo+hi)/2,e)[2]};
    for(const sg of[-1,1]){const T=[[0,1.668,-.098],[.052,1.676,-.084],[.092,1.696,-.040],[.098,1.694,.016]];for(const y of[1.645,1.58,1.50,1.42,1.345,1.285])T.push([lerp(.076,.094,smooth(1.45,1.66,y)),y,zAt(.080,y,.029)]);
      let last=null;for(let i=0;i<=220;i++){const p=line(T,i/220);if(!last||Math.hypot(p[0]-last[0],p[1]-last[1],p[2]-last[2])>=.0245){last=p;if(p[0]>.004||sg>0)bead(s,[p[0]*sg,p[1],p[2]],.0125,BD,p[1]<1.36?[B.ch,B.hip,.55*smooth(1.36,1.27,p[1])]:B.ch)}}
      const X=.074,z=zAt(X,wy,.032),bn=[B.hip,B.ch,.45];bead(s,[X*sg,1.262,z],.0215,BD.map(x=>x*1.35),bn);bead(s,[X*sg,1.234,z],.0105,BD,bn);h.lock([[X*sg,1.230,z],[X*sg,1.18,z+.006],[X*sg*1.01,1.103,z+.010]],t=>.0075+.0085*smooth(0,.35,t),{c:(u,v)=>hex(0x4d4139).map(x=>x*(v>.15&&v<.3?1.5:Math.round(u*6)&1?1.12:.75)),mat:M.face,uv:()=>[0,0,0],d:.8,m:6,n:5,up:[0,0,1],bone:p=>[B.hip,sg>0?B.tL:B.tR,.35*smooth(1.2,1.09,p[1])]})}}
  // ---- the rolled umbrella slung from the right hip to over the left shoulder. straight, bound once below its shoulder
  {const A=[-.304,1.012,-.108],Z=[.352,1.920,-.153],pt=t=>[0,1,2].map(i=>lerp(A[i],Z[i],t)),up=[0,0,-1],W=[[.022,.016],[.045,.0235],[.10,.0270],[.35,.0310],[.60,.0345],[.715,.0350],[.735,.0310],[.775,.0445],[.83,.0465],[.89,.0370],[.955,.0190]],wd=t=>{let i=0;while(i<W.length-2&&t>W[i+1][0])i++;return lerp(W[i][1],W[i+1][1],clamp((t-W[i][0])/(W[i+1][0]-W[i][0])))};
    const seg=(t0,t1,w,cc,o={})=>h.lock([pt(t0),pt((t0+t1)/2),pt(t1)],w,{c:cc,d:1,m:8,n:1,up,mat:M.face,uv:()=>[0,0,0],bone:B.ch,...o});
    seg(.022,.955,t=>wd(lerp(.022,.955,t)),(u,v)=>PAP.map(x=>x*(Math.round(u*16)%2?.50:1.03)),{m:16,n:9,mat:M.cloth,uv:null,f:(u,t)=>1+(Math.round(u*16)%2?-.26:.10)});
    for(const[a,b,w,cc,mt]of[[0,.022,.0165,GOLD,M.metal],[.022,.045,.0190,0x5a4736,M.wood],[.150,.185,.0315,0x4b4038,M.skin],[.315,.342,.035,0x443b36,M.skin],[.555,.580,.038,0x443b36,M.skin],[.722,.735,.0390,0x4b4038,M.skin],[.735,.748,.0405,0x5a4c42,M.skin],[.748,.762,.0415,0x4b4038,M.skin],[.945,.976,.0205,0x5a4736,M.wood],[.976,1,.0190,GOLD,M.metal]])seg(a,b,()=>w,cc,{m:8,mat:mt,uv:mt===M.metal?()=>[1,0,1]:()=>[0,0,0]});
    for(const[a,b,cc]of[[-.001,.001,GOLD],[.999,1.001,GOLD]])seg(a,b,t=>(a<0?t<.5:t>.5)?.0004:.0170,cc,{n:2,mat:M.metal,uv:()=>[1,0,1]});
    // the black band that carries it lies between it and his back: over the shoulder, across the breast, round the right hip
    const BL=0x443b36;h.strap(1,[[-.10,.846*H,.0],[-.55,.842*H,.0],[-.95,1.600,.004],[-1.30,1.520,.004],[-1.62,1.430,.004],[-2.02,1.335,.004],[-2.52,1.262,.012],[-2.95,1.236,.016]],.0195,{e:.010,c:BL,th:.005,n:18,m:2,flip:true,...FLAT,bone:p=>[B.ch,B.hip,.5*smooth(1.30,1.20,p[1])]});
    h.strap(1,[[-.10,.846*H,.0],[.35,.838*H,.001],[.80,1.592,.004],[1.22,1.510,.006],[1.70,1.425,.006],[2.20,1.345,.006],[2.72,1.275,.012],[3.33,1.236,.016]],.0195,{e:.0165,c:BL,th:.005,n:18,m:2,...FLAT,bone:p=>[B.ch,B.hip,.5*smooth(1.30,1.20,p[1])]})}
  // ---- hair: drawn up hard, nape and temples too, into one knot
  const kn=[0,1.996,-.030];
  {const dg=[-90,-82,-74,-66,-58,-50,-43,-36,-28,-22,-16,-13,-8,-3,2,9,16,20,23,26,29,33,38,45,52,61,71,80,90],N=(dg.length-1)*2/* close together round the ears */,AZ=[...Array(N+1)].map((_,i)=>(i<dg.length?dg[i]:180-dg[N-i])*PI/180),top=nz([0,1.966-c0[1],-.026-c0[2]]);
    h.grid(N,7,(u,v,i)=>{const a=AZ[i];let el=.3;for(let k=0;k<4;k++){const d=[Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)];el=Math.asin(clamp((lo(a)-c0[1])/h.sph(d),-.95,.95))}
      const d1=[Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)],t=Math.pow(1-v,.85),d=nz([0,1,2].map(k=>lerp(d1[k],top[k],t))),r=h.sph(d)+.0015-.006*smooth(.6,1,Math.sin(a))*smooth(.5,1,v)+.0075*smooth(0,.16,1-v)+.006*smooth(.5,1,1-v)+.0012*Math.sin(a*23)*smooth(.02,.2,1-v);const p=[0,1,2].map(k=>c0[k]+d[k]*r);if(Math.sin(a)<.1&&p[1]<L.eye[1]+.03){const q=h.P(2,p[1],a,lerp(.004,.0085,smooth(1,.8,v))),w=smooth(L.eye[1]+.03,L.eye[1]-.01,p[1]);p[0]=lerp(p[0],q[0],w);p[2]=lerp(p[2],q[2],w)}return p},{close:true,flip:true,c:HAIR,mat:M.hair,uv:(u,v)=>[Math.abs(u*2-1)*.96+.02,1-v]});}
  h.grid(14,7,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,q=.053*(1+.05*Math.cos(a*2+v*2*TAU)*Math.cos(e)),y=Math.sin(e)*.037-.010*Math.max(0,Math.sin(e))**6,z=Math.sin(a)*Math.cos(e)*q*.94;return[kn[0]+Math.cos(a)*Math.cos(e)*q*1.06,kn[1]+y*.92+z*.36,kn[2]+z*.92-y*.40]},{close:true,c:(u,v)=>hex(HAIR).map(x=>x*(v>.9?.6:1)),mat:M.hair,uv:(u,v)=>[(Math.abs(u*2-1)*.35+v*1.5)%1,u]});
  // ---- a yellow cord round the brow, a small bow behind
  const cy=a=>1.9035+.003*Math.sin(a),cp=(a,e)=>{const d=nz([Math.cos(a),(cy(a)-c0[1])/.10,Math.sin(a)]),r=h.sph(d)+e;return[d[0]*r,cy(a),c0[2]+d[2]*r]};
  {const Q=[];for(let i=0;i<=20;i++){const a=PI2+i/20*TAU;Q.push(cp(a,.013))}for(const o of[-.0042,.0042])h.lock(Q.map(([x,y,z])=>[x,y+o,z]),()=>.0040,{c:GOLD,...FLAT,d:1,m:4,n:22,up:(v,p)=>nz([p[0],0,p[2]-c0[2]])});
    const b=cp(-PI2,.017),o={c:GOLD,...FLAT,d:.5,m:4,n:5,up:[0,.1,-1]};for(const g of[-1,1]){h.lock([b,[b[0]+g*.016,b[1]+.009,b[2]],[b[0]+g*.027,b[1]-.001,b[2]],[b[0]+g*.014,b[1]-.007,b[2]],b],()=>.0035,o);h.lock([b,[b[0]+g*.007,b[1]-.020,b[2]-.003],[b[0]+g*.009,b[1]-.056,b[2]-.004]],t=>.0032+.0026*smooth(.55,.7,t),{...o,n:4})}
    for(const g of[-1,1]){const k=cp(PI2-g*.66,.016);h.lock([[k[0]-.006,k[1]-.007,k[2]],[k[0]+.006,k[1]+.007,k[2]]],()=>.008,{...o,d:.8,up:[g*.5,0,.85],n:1,m:5})}}
  // ---- the paper before his face. one thin sheet that was folded in three, its lower edge torn off
  {const J=[0,.010,.016,.004,.011,-.002,.013,.020,.008,.002],zc=y=>lerp(.1965,.1850,smooth(1.80,1.92,y))+.0045*Math.sin((1.927-y)/.098*PI*2-.3)*smooth(1.91,1.86,y)-.010*smooth(1.76,1.64,y),YV=[1.927,1.906,1.890,1.858,1.825,1.8215,1.818,1.775,1.7245,1.721,1.7175,1.680,1.656,1.641];
    h.grid(9,13,(u,v,i,j)=>{const q=u*2-1,y=YV[Math.round(v*13)]+(Math.round(v*13)===13?J[i]:0),k=Math.round(v*13),f=k===5||k===9?.0022:0;return[q*lerp(.0715,.0725,v),y,zc(y)-.020*q*q*lerp(1,.35,smooth(1.88,1.78,y))-f+.0022*Math.sin(q*4+v*5)]},{...FLAT,c:(u,v)=>{const k=Math.round(v*13);return YEL.map((x,i)=>x*(1-(k===5||k===9?.30:0)-(k===6||k===10?.08:0)-.10*smooth(.65,1,Math.abs(u*2-1))-.06*Math.sin(u*7+v*9)-(k===13?.12:0))*(i===2?1-.10*Math.max(0,Math.sin(u*5+v*13)):1))}})}
  // ---- the open canopy: paper on twelve ribs, characters gone round it like a road
  {const Y2=P.dim.hip+P.dim.wst+.2,Q=[[.03,APX+.012],[.38,APX-.09],[.68,APX-.22],[.88,.62]],pt=(a,r,e=0)=>{let i=0;while(i<2&&r>Q[i+1][0])i++;const t=(r-Q[i][0])/(Q[i+1][0]-Q[i][0]),m=Math.abs(Math.sin(a*6));return[Math.cos(a)*r*(1-.022*m*t*(i===2?1:.4)),Y2+lerp(Q[i][1],Q[i+1][1],t)-.016*m*smooth(0,.8,r)+e,Math.sin(a)*r*(1-.022*m*t*(i===2?1:.4))]};
    h.grid(24,3,(u,v,i,j)=>pt(u*TAU,Q[j][0]),{close:true,th:.010,flip:false,c:(u,v)=>PAP.map(x=>x*(v>.9?.72:1.02-.08*v)*(Math.round(u*24)%2?1.05:.88)),cb:(u,v)=>PAP.map(x=>x*.72),bone:B.x2});
    for(let i=0;i<12;i++){const a=i/12*TAU;h.lock([pt(a,.05,-.012),pt(a,.38,-.014),pt(a,.68,-.014),pt(a,.89,-.004)],()=>.007,{c:0x4a3a2e,mat:M.wood,uv:null,d:1,m:3,n:3,bone:B.x2});
      for(let k=0;k<2;k++)if((i+k*2)%4!==3){const r=.50+k*.16,g=a+.17+k*.05;for(const[da,dr,la,lr]of[[0,-.045,.055,.009],[0,.005,.040,.009],[.0,0,.008,.058]])h.grid(1,1,(u,v)=>pt(g+da/r+(u*2-1)*la/r,r+dr+(v*2-1)*lr,.004),{c:0x2b2522,mat:0,ao:1,bone:B.x2})}}
    s.p(B.x2,K=>K.lathe(0,Y2+APX-.01,0,[[.055,0],[.034,.03],[.014,.055],[.001,.058]],8,0x4a3a2e,M.wood,{cap:false}))}
};
}
