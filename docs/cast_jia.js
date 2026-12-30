// 贾, who has a coffin in your size. Cut on his body after design/cast/cy-jia. The helpers of G.sew are in cast_shang.js
'use strict';
{
const M=G.MAT,B=G.B,MO=G.MONSTERS,H=1.765,f=MO.jia;f.dim=G.bodyDim('jia',H);f.peel=0;f.rig=()=>LAP;
const GOLD=0x8c7352,GOLD2=0x776244,PIPE=0xa38657,VEST=0x45423e,GRN=0x67705c,WHT=0xd2c0aa,BELT=0x6c5a4b,CAP=0x4b4844,BOOT=0x4e4a45,SOLE=0x94714c,BRASS=0xa9854c,WOOD=0x73503a,BEAD=0x94694a,HAIR=0x3a3530,HAIR2=0x47413b;
const LAP=G.lapRig(B.tL);
f.mk=function(s){const BRO=()=>[0,0,.5]/* half way between plain cloth and full brocade */,h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,Z=G.sew(h),{bump,mul,mix,tube,box,lat,nz}=Z,sk=G.FACES.jia.s.map(x=>x/255),ey=c[4][1],hy=c[5][1],PI2=PI/2,wy=.589*H;
  // ---- skin
  const ln=h.hairline({K:[[-.2,-.036],[-.030,-.033],[-.018,-.020],[-.011,.004],[-.004,.0115],[.002,.0105],[.0065,-.012],[.0125,-.016],[.0165,-.002],[.0225,.006],[.029,.016],[.034,.040],[.043,.055],[.09,.055]]});
  // the fat of the face: cheeks and jowls out to the sides, a second chin under the first, a thick neck
  const fat0=v=>{const x=Math.abs(v.r[0])/H,y=v.r[1]/H,z=v.r[2]/H,C=y>.902?bump(y,.902,.030):y<.882?bump(y,.882,.052):1,dx=.0112*C*smooth(.010,.036,x)*smooth(-.050,.005,z),k=bump(y,.857,.019)*smooth(.052,.012,x)*smooth(.0,.040,z);return[Math.sign(v.r[0])*dx*H,-(.0085*k+.0065*bump(x,.033,.015)*bump(y,.873,.012))*H,(.0140*k+.0035*C*smooth(.012,.028,x)*smooth(.02,.05,z))*H]};
  const fat=v=>{const d=fat0(v),x=Math.abs(v.r[0])/H,y=v.r[1]/H,z=v.r[2]/H,n=L.nose[1]/H,f=smooth(.02,.05,z),ck=bump(x,.0245,.0095)*bump(y,n+.0010,.0100),fo=bump(x-.0165-(n-y)*.32,0,.0030)*bump(y,n-.0080,.0100),br=bump(x,0,.0050)*bump(y,n+.0140,.0100),wg=bump(x,.0085,.0040)*bump(y,n+.0010,.0045),bg=bump(x,.0170,.0080)*bump(y,.9270,.0032);d[2]+=(.0046*ck-.0024*fo+.0022*br+.0020*wg+.0014*bg)*f*H;d[0]+=Math.sign(v.r[0])*(.0016*ck+.0016*wg)*f*H;return d};
  Z.head(sk,{face:'jia',age:{bag:.30,fold:.42,mouth:.30,socket:.18},move:fat,seam:.834,tint:h.shade(ln),keep:v=>v.r[0]*v.sd>.0425*H&&v.r[1]<L.eye[1]+.022*U?1:Math.min(.006*U-ln(v),(1.0*H-v.r[1]))});h.hands(sk,{L:'r',R:'g'});
  const sd=h.shade(ln);Z.moved('rest',{move:fat,keep:v=>v.arm>.25?-1:v.y-(v.z>.02*H&&Math.abs(v.x)<.03*H?.802:.818)*H,c:v=>sd(Z.neck(sk,v),v),mat:M.skin,ao:v=>.35+.65*v.ao},.834);
  // ---- his shape in the robe: the belly goes first
  const S=Z.shape([[.872,.054,.050,.034],[.848,.076,.066,.046],[.82,.098,.074,.060],[.78,.104,.092,.072],[.74,.106,.103,.076],[.70,.108,.113,.073],[.675,.111,.126,.070],[.645,.117,.1375,.068],[.615,.1175,.138,.067],[.589,.115,.134,.066]],{g:.008});
  // ---- the upper robe with its wide sleeves
  const top=v=>.845*H-v.y,VN=v=>(.026*H*clamp((v.y-.778*H)/(.033*H),0,1)+.026*H*clamp((v.y-.811*H)/(.05*H),0,1))-Math.abs(v.x);
  h.cut('shell',{keep:v=>v.arm>.5?1.90-v.s:Math.min(v.y-(wy-.02),v.z<0?.858*H-v.y:9,v.z>0&&v.arm<.15?-VN(v):9),sub:1,where:v=>v.arm>.8&&v.s>.80&&v.s<1.62,uv:BRO,c:v=>mul(GOLD,v.arm>.5?1-.08*Math.sin(v.s*17+v.a):1),
    move:v=>{if(v.arm>.6)return null;const a=Math.atan2(v.z-S.cz,v.x),r=hyp(v.x,v.z-S.cz),k=(1-smooth(.05,.6,v.arm))*smooth(.85*H,.80*H,v.y),t=S.R(a,v.y)-r-.006;return[Math.cos(a)*t*k,0,Math.sin(a)*t*k]},
    off:v=>{if(v.arm<.5)return .006+.006*smooth(.1,.5,v.arm);const t=v.s,a=v.a;return .012+.014*smooth(.05,.5,t)+.010*bump(t,1.05,.30)+.008*bump(t,1.62,.14)+.008*Math.sin(t*15+Math.sin(a+.6)*2.2)*smooth(.35,.7,t)*(.6+.4*Math.cos(a-1.2))*smooth(1.85,1.65,t)}});
  // where the sleeve is set in, and the cuff
  for(const q of[3,6]){h.wrap(q,[[c[3][1]-.004*H,.016],[c[3][1]-.018*H,.0215],[c[3][1]-.025*H,.022],[c[3][1]-.026*H,.014]],{seg:12,a0:-PI2-.9,a1:PI2+.9,uv:BRO,c:GOLD,dy:a=>-.012*Math.cos(a)});
    const y=hy+.030*H,z=hy-.006*H;h.wrap(q,[[y+.014,.012],[y+.012,.027],[lerp(y,z,.4),.027],[z+.003,.031],[z,.028],[z+.012,.014]],{seg:14,uv:BRO,c:(u,v)=>v>.9?mul(GOLD2,.6):v<.2?mul(GOLD,.86):GOLD})}
  // ---- skirts of the robe, one cloth, open down the middle from the thigh, worn pale along the hem
  const fold=(a,t)=>{const q=a*4.6+Math.sin(a*2.3+.4)*.8,w=Math.sin(q*2+Math.sin(q*2)*.55)*.65+Math.sin(q*3.7+1.7+t*.8)*.35;return w};
  const K=Z.shape([[.600,.115,.134,.066],[.53,.120,.132,.077],[.45,.133,.132,.089],[.35,.148,.135,.106],[.20,.161,.138,.122],[.05,.170,.139,.130]],{limb:'legs',g:.010,lo:.40,bone:G.lapBone((w=>p=>{const q=w(p);return[q[0],q[1],q[2]*lerp(.62,1,smooth(-.12,.12,p[2]))]})(h.wt('legs',{lw:.46}))),disp:(a,y)=>{const t=clamp((wy-y)/(wy-.05*H));return(.0065*smooth(0,.05,t)+.0125*Math.pow(t,.8))*fold(a,t)*(1-.55*bump(Math.sin(a),1,.12))}}),dn=.056*H;
  const hem=a=>dn+.004*Math.sin(a*13)+.003*Math.sin(a*29),kk=(u,v)=>{const a=PI2+.012+u*(TAU-.024);return[a,lerp(wy+.004,hem(a),v)]};
  Z.part(K,34,7,kk,0,{th:.004,uv:BRO,cb:0x7a5726,c:(u,v)=>{const a=kk(u,v)[0],t=v;let q=mul(GOLD,lerp(1,Z.low(lerp(wy,dn,t)),.8)-.20*smooth(.2,-.8,fold(a,t))*smooth(.02,.3,t));if(v>.99)q=mix(q,0xd9bd92,.35+.4*Math.max(0,Math.sin(a*11)));return q},ao:(u,v)=>1-.5*smooth(.1,-.8,fold(kk(u,v)[0],v))*smooth(.03,.4,v)});
  for(const q of[1,-1])Z.part(K,1,8,(u,v)=>[PI2+q*(.006+.040*u),lerp(.512*H,dn-.001,v)],.0045,{flip:q>0,c:GRN,th:.004,cb:GRN});
  // ---- the dark waistcoat shows at both sides, edged in gold; on the right it hangs out below the belt
  const xf=y=>y>.69?lerp(.0835,.067,Math.pow(clamp((.808-y)/.075),.6)):lerp(.079,.098,smooth(.685,.60,y)),xb=y=>lerp(.0835,.064,Math.pow(clamp((.808-y)/.10),.7));
  for(const q of[1,-1]){const A=(x,y,b)=>S.ax(q*x*H,y*H,b);for(const[y0,y1,n]of[[.808,.688,5],[.688,.590,4]]){const ed=(u,v)=>{const y=lerp(y0,y1,v),a=A(xf(y),y),b=q>0?A(xb(y),y,1):-PI2-(PI2+A(xb(y),y,1))-0;const e=q>0?b:TAU+A(xb(y),y,1);return[lerp(a,e,u),y*H]};Z.part(S,9,n,ed,.0045,{flip:q<0?true:false,c:VEST});for(const u of[0,1])Z.tape(S,Array.from({length:4},(_,i)=>ed(u,i/3)),.0045,.0065,{n:7,m:1,flip:q<0,c:PIPE,th:.004})}}
  for(const g of[1,-1]){const an=a=>g>0?a:PI-a,a0=PI-.42,a1=PI+.62,q=(u,v)=>[an(lerp(a0-.02*v,a1,u)),lerp(wy,.492*H,v)],fl=g<0;Z.part(K,7,4,q,.017,{c:VEST,th:.004,flip:!fl});for(const T of[[[a0,wy-.01],[a0-.01,.54*H],[a0-.02,.493*H]],[[a0-.02,.494*H],[PI+.1,.494*H],[a1,.494*H]],[[a1,wy-.01],[a1,.54*H],[a1,.493*H]]])Z.tape(K,T.map(([a,y])=>[an(a),y]),.0045,.0205,{n:T[0][1]===T[2][1]?7:5,m:1,flip:fl,c:PIPE})}
  // the roll of cloth that lies on the belly
  Z.tape(S,[[-.30,.676*H],[.15,.680*H],[.7,.686*H],[1.2,.688*H],[PI-1.2,.688*H],[PI-.7,.686*H],[PI-.15,.680*H],[PI+.30,.676*H]],.0105,.009,{n:22,m:2,uv:BRO,c:PIPE,th:.008});
  // ---- a sash of brown cloth wound twice, knotted left of the middle, one end long
  h.grid(34,5,(u,v)=>{const a=u*TAU,y=wy-.004*H*Math.sin(a)+(.5-v)*.038,p=S(a,Math.max(y,wy-.012),[.006,.015,.0165,.0135,.0165,.007][Math.round(v*5)]+.0012*Math.sin(a*9+v*3));p[1]=y+.0012*Math.sin(a*7+v*2);return p},{close:true,flip:true,c:(u,v)=>mul(BELT,[.8,1.04,1,.72,1,.8][Math.round(v*5)]),bone:p=>[B.hip,B.ch,.12]});
  {const a=S.ax(.034*H,wy),o=S(a,wy-.003*H,.018),n=S.n(a,wy),X=nz([n[2],0,-n[0]]),at=(x,y,z)=>[o[0]+X[0]*x+n[0]*z,o[1]+y,o[2]+X[2]*x+n[2]*z],lk=(P,w,cc,d=.55,b=B.hip,nn=8)=>h.lock(P.map(p=>at(...p)),w,{c:mul(BELT,cc),mat:M.cloth,uv:null,d,up:n,m:6,n:nn,bone:b});
   lk([[-.040,.006,-.006],[-.022,.012,.008],[.000,.010,.020],[.022,.002,.014],[.034,-.006,-.004]],t=>.0200*(.8+.2*Math.sin(t*PI)),1.12);lk([[.012,.024,.000],[.004,.014,.018],[-.006,-.006,.024],[-.004,-.024,.012]],t=>.0165*(.85+.15*Math.sin(t*PI)),1.0);
   const fall=(P,wd,e,q0)=>Z.out(4,7,(u,v)=>{const k=v*(P.length-1),i=Math.min(P.length-2,Math.floor(k)),f=k-i,c=P[i].map((x,j)=>lerp(x,P[i+1][j],f)),x=c[0]*H+(u*2-1)*wd(v),y=c[1]*H-(v>.99?.014*(u*2-1)+.004*Math.sin(u*11):0),b=K.ax(x,y);return K(b,y,e+.007*Math.sin(u*7.5+q0+v*1.4)*(.4+.6*v)+.006*bump(v,0,.12))},[0,0,1],{th:.004,c:(u,v)=>mul(BELT,1.02+.20*Math.sin(u*7.5+q0+v*1.4)),bone:K.bone});
   fall([[.034,.583],[.038,.545],[.045,.490],[.050,.440],[.053,.405]],v=>.0125+.0200*v,.012,0);fall([[.030,.583],[.030,.560],[.029,.530],[.030,.505]],v=>.0110+.0130*v,.020,2)}
  // ---- collars: white next to the skin, gold over it, left over right
  {const col=(x,w,e,cc,o={})=>{for(const q of[-1,1]){const p=[[-PI2-.10*q,.8705],[-PI2+.35,.8705],[-.80,.872],[-.10,.868]].map(([a,y])=>[q>0?a:PI-a,(y-x*.75)*H,0]),fr=S.on([[q*(.045+x),.848-x*.4,0],[q*(.031+x),.823],[q*(.015+x),.799],[(x?-q*.006:q*.003)+x*q*.7,x?.776:.784]]);Z.tape(S,[...p,...fr],w,e+(q>0?.004:0),{n:18,m:2,flip:q<0,c:cc,...o})}};
   Z.part(S,6,5,(u,v)=>{const y=lerp(.812,.776,v),w=.020*(1-v*.80);return[S.ax((.5-u)*2*w*H,y*H),y*H]},(a,y,u,v)=>lerp(.013,.005,v),{flip:true,c:WHT});
   col(.000,.0140,.004,WHT);col(.0135,.0150,.008,GOLD,{uv:BRO,c:mul(GOLD,.92),th:.006})}
  // ---- two sashes crossed on the breast. the white one ends at a knot, the green one goes over his left shoulder and down the back
  Z.tape(S,S.on([[-.070,.812],[-.045,.785],[-.012,.748],[.022,.712],[.046,.685]]),.0160,.0095,{n:14,c:WHT});
  Z.tape(S,S.on([[.074,.826],[.052,.797],[.018,.757],[-.020,.720],[-.055,.686]]),.0165,.0145,{n:14,c:GRN});
  Z.tape(S,S.on([[.060,.846,0,1],[.030,.806,0,1],[-.018,.750,0,1],[-.060,.698,0,1],[-.092,.652,0,1]]),.0165,.0125,{n:14,flip:true,c:GRN});
  Z.over(.066*H,.62,PI-.70,.0165,.020,{c:GRN,th:.004,n:11,dx:u=>(.008-.017*u*u)*H});
  for(const[x,y,cc]of[[-.074,.818,PIPE],[.076,.828,GRN]]){const a=S.ax(x*H,y*H),p=S(a,y*H,.020),n=S.n(a,y*H),X=nz([n[2],0,-n[0]]),at=(x,y,z)=>[p[0]+X[0]*x+n[0]*z,p[1]+y,p[2]+X[2]*x+n[2]*z];lat(at(0,0,-.004),n,[[.0085,0],[.0095,.004],[.006,.0085],[.001,.0095]],8,mul(cc,.92),M.cloth,S.bone);for(const g of[-1,1])tube([at(0,0,.001),at(g*.013,.008,.004),at(g*.022,.002,.001),at(g*.013,-.006,.003),at(0,-.001,.002)],.0036,cc,M.cloth,S.bone,{m:4,n:7});tube([[p[0],p[1]+.004,p[2]+.004],[p[0]+x*.02,p[1]-.012,p[2]+.004],[p[0]+x*.05,p[1]-.032,p[2]+.001]],.0045,cc,M.cloth,S.bone,{m:4,n:4})}
  // ---- the abacus at his left hip, a ribbon under it
  {const a=.80,y=.512*H,p=K(a,y,.022),n=nz([Math.cos(a)*.95,0,Math.sin(a)*1.05]),X=nz([n[2],0,-n[0]]),Y=[0,1,0],bone=K.bone(p),at=(x,yy,z)=>[p[0]+X[0]*x+n[0]*z,p[1]+yy,p[2]+X[2]*x+n[2]*z],w=.098,t=.170,b=(x,yy,z,ww,tt,d,cc,m=M.skin)=>box(at(x,yy,z),X,Y,n,ww,tt,d,cc,m,bone);
    b(0,0,-.008,w*.9,t*.94,.004,mul(WOOD,.55));for(const q of[-1,1]){b(q*(w/2-.006),0,0,.012,t,.026,WOOD);b(0,q*(t/2-.006),0,w,.012,.0262,WOOD)}b(0,.034,.001,w*.9,.006,.018,PIPE);b(0,-.018,.001,w*.9,.006,.018,PIPE);
    for(let i=0;i<4;i++){const x=(i-1.5)*.0205;for(const[yy]of[[.056],[.008+(i%3===1?.008:0)],[-.034],[-.050],[-.066]])lat(at(x,yy-.0072,.003),Y,[[.002,0],[.0098,.0052],[.0098,.0092],[.002,.0144]],6,mul(BEAD,.85+.25*hash2(i,Math.round(yy*500))),M.skin,bone);tube([at(x,.075,.003),at(x,-.075,.003)],.0016,BRASS,M.metal,bone,{m:3,n:1})}
    const g=at(0,t/2+.016,-.002),R=[];for(let i=0;i<=8;i++){const q=i/8*TAU;R.push([g[0]+X[0]*Math.cos(q)*.013,g[1]+Math.sin(q)*.013,g[2]+X[2]*Math.cos(q)*.013])}tube(R,.0038,BRASS,M.metal,bone,{m:5,n:9});
    const q=S(a,wy,.026);tube([[g[0],g[1]+.010,g[2]+.004],[q[0]+.002,wy-.020,q[2]+.002],[q[0]+.003,wy+.006,q[2]+.003],[q[0]-.012,wy+.024,q[2]-.012]],.0072,BRASS,M.metal,bone,{m:5,n:7,d:.6,up:X});
    const k=at(0,-t/2-.012,0);lat([k[0],k[1]-.010,k[2]],Y,[[.001,0],[.010,.004],[.011,.012],[.001,.020]],8,GRN,M.cloth,bone);tube([at(0,-t/2,0),k],.003,GRN,M.cloth,bone,{m:4,n:2});h.lock([k,...[[.012,.405],[-.010,.385],[-.016,.362],[.012,.338]].map(([q,yy])=>K(a+q,yy*H,.014))],u=>.0085+.006*u,{c:GRN,mat:M.cloth,uv:null,d:.22,m:5,n:7,up:n,bone:K.bone})}
  // ---- trousers, seen only when he kicks
  for(const q of[9,12])h.wrap(q,[.50,.40,.29,.20,.115].map((y,i)=>[y*H,i<3?-.008:.006]),{seg:9,c:VEST});
  // ---- black boots, pale soles
  h.cut('shell',{keep:v=>v.arm>.4?-1:.13*H-v.y,mat:M.skin,c:v=>mul(BOOT,Z.low(v.y)),off:v=>(.007+.004*smooth(c[11][2]+.08,c[11][2]+.18,v.z))*smooth(-.9,-.2,v.ny)});h.cut('shell',{keep:v=>v.arm>.4?-1:Math.min(.022-v.y,.4-v.ny),mat:M.skin,c:mul(SOLE,1.3),off:v=>.015*smooth(-.9,-.2,v.ny)});
  // ---- hair under the cap: the temples and the nape
  Z.hood(ln,{to:[0,1.0*H,-.012*H],c:HAIR,t0:.62,nv:4,nu:36,off:.0055,rough:.0012,n:29});
  for(let i=0;i<13;i++){const u=i/6-1,a=PI+u*1.18,x=Math.sin(a),z=-Math.abs(Math.cos(a)),e=.0030*hash2(i,5),y0=-.0335+.0150*Math.pow(Math.abs(u),2.2)-e;h.lock([[0,-.004],[.007,.0008],[.020,.0022],[.036,.0030]].map(([d,o2])=>{const Y=L.eye[1]+(y0+d)*U,r=(h.sph([x*.92,-.38+d*9,z*.92]),h.near(x*.044*H,Y,-.012*H+z*.040*H)),p=r.p;return[p[0]+r.n[0]*(o2*U-.001),Y,p[2]+r.n[2]*(o2*U-.001)]}),t=>U*.0062*Math.pow(Math.max(0,Math.sin(PI*(.10+.62*t))),.6),{c:i%2?HAIR2:HAIR,d:.22,m:4,n:5,up:[x,.1,z]})}
  // a tuft on the chin and the two ends of the moustache, so that he has them from the side too
  {const z=L.chin[2],y=L.chin[1];for(const[x,l,w]of[[0,.0115,.0036],[-.0034,.0095,.0030],[.0034,.0095,.0030],[-.0016,.0125,.0022],[.0018,.0120,.0022]])h.lock([[x*U*.7,y+.0045*U,z-.0010*U],[x*U*1.1,y-.002*U,z+.0030*U],[x*U*.8,y-l*U,z+.0022*U]],t=>w*U*Math.pow(Math.max(0,Math.sin(PI*(.18+.82*t))),.7)+.0002,{c:0x4a433c,d:.6,up:[0,.2,1],m:4,n:5});
}
  // ---- the cap of an office he never held: a dome on a stiff band, two lobes behind, two flaps that hang
  {const X=.0525*H,ZF=.0730*H,ZB=.0650*H,cz=.0065*H,yb=a=>(.9615+.0030*Math.sin(a))*H,E=(a,r,y)=>{const s=Math.sin(a);return[Math.cos(a)*X*r,y,cz+(s>0?Math.pow(s,.83)*ZF:s*ZB)*r]},bone=B.hd;
    h.grid(26,4,(u,v,i,j)=>{const a=u*TAU,y=yb(a)+[-.001,.0000,.0195,.0205,.0200][j]*H;return E(a,[.964,1.045,1.045,1.025,.98][j],y)},{close:true,flip:false,c:(u,v)=>mul(CAP,1.08),bone});
    h.grid(26,7,(u,v,i,j)=>{const a=u*TAU,t=j/7*PI2,y0=yb(a)+.018*H;return E(a,Math.pow(Math.cos(t),.72)*1.0+.0001,lerp(y0,1.0415*H,Math.pow(Math.sin(t),.92)))},{close:true,flip:false,c:CAP,bone});
    const rib=(P,r=.0024)=>tube(P,r,mul(CAP,.72),M.cloth,bone,{m:4,n:8});rib([0,1,2,3,4].map(i=>{const t=i/4.6*PI2,p=E(PI2,Math.pow(Math.cos(t),.72),lerp(yb(PI2)+.020*H,1.0415*H,Math.pow(Math.sin(t),.92)));p[2]+=.001;return p}));for(const q of[-1,1])rib([0,1,2,3,4].map(i=>{const t=i/4.3*PI2,p=E(PI2-q*1.62,Math.pow(Math.cos(t),.72),lerp(yb(0)+.018*H,1.0415*H,Math.pow(Math.sin(t),.92)));p[0]+=q*.001;return p}));
    h.grid(20,9,(u,v)=>{const a=u*TAU,e=(v-.5)*PI,pw=(x,k)=>Math.sign(x)*Math.pow(Math.abs(x),k),ce=pw(Math.cos(e),.85),x=pw(Math.cos(a),.80)*ce,z=pw(Math.sin(a),.9)*ce,y=pw(Math.sin(e),.9),cr0=Math.exp(-((x/.13)**2));return[x*.0365*H*(1-.10*Math.max(0,y)),(1.0390+y*.0360*(1-.10*cr0))*H,(-.0295+z*.0310*(1-.12*cr0))*H]},{close:true,flip:false,c:CAP,bone});
for(const q of[-1,1])h.grid(3,7,(u,v)=>{const x=lerp(lerp(.041,.064,smooth(0,.55,v)),.0705,smooth(.4,1,v)),y=lerp(.9705,.885,Math.pow(v,1.3))+.005*Math.sin(v*PI),w=lerp(.009,.0185,smooth(0,.65,v)),k=(u-.5)*2;return[q*(x-k*w*.62)*H,(y-(v>.99&&(u<.1||u>.9)?-.003:0)-k*.002)*H,(-.030-k*w*.80)*H]},{flip:q>0,th:.007,c:(u,v)=>mul(CAP,1.05),bone})}
};
// how he stands: heels together, belly first, the rule before it, a little to one side like a man with a price in mind
Object.assign(G.IDLE.rule,G.calm(G.IDLE.rule,{fw:-.22,y:.026,p:{c:[-.03,-.10,.02],hr:[-.02,-.05,-.02],hd:[.03,.14,.07],w:[-.13,-.27,.34],lh:[.11,-.32,.34]}}));f.idle=G.IDLE.rule;
for(const k of['BOW','HUSH'])if(G.ROADP.pose[k])Object.assign(G.ROADP.pose[k],{fw:-.20,h:[0,.022,k==='BOW'?-.04:0]});
}
