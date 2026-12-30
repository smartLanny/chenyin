// 守桥人: he waits at the bridge under a hat as wide as a door, and has hung a strip of paper before his own face. After design/cast/cy-gao
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.91,PI2=PI/2,FLAT={mat:M.face,uv:()=>[0,0,0]};/* paint that neither shines nor flakes, for things that must stay readable */
const f=MO.gao;f.dim=G.bodyDim('thin',H);f.peel=0/* his robe is dark: a little wear would show as white patches */;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const skirt=(h,nu,V,o)=>{let F,O;h.grid=(a,b,f,q)=>{F=f;O=q};h.skirt(o);delete h.grid;const n=V.length-1,r=v=>V[Math.round(v*n)];h.grid(nu,n,(u,v,i,j)=>F(u,r(v),i,j),{...O,ao:(u,v)=>O.ao(u,r(v)),c:(u,v)=>o.c(u,r(v),Math.round(v*n))})};
// a boot from outlines: [height, heel z, toe z, half width] from the ground up
const shoe=(h,q,T,o)=>{const c=h.o.c[q+2],n=o.n||14;h.grid(n,T.length-1,(u,v,i,j)=>{const[y,z0,z1,w]=T[j],a=u*TAU,sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2,k=lerp(.80,1.06,smooth(.05,.62,t))*(1-.10*smooth(.8,1,t));return[c[0]+Math.sign(cs)*Math.pow(Math.abs(cs),.78)*w*(j<o.flat?k:1)+(q===9?1:-1)*.012*smooth(.3,1,t)*(j<o.flat?1:0),y+(j>o.flat?.006*Math.sin(a*2+j*2):0),c[2]+lerp(z0,z1,t)]},{close:true,c:(u,v)=>o.c(Math.round(v*(T.length-1))),mat:M.skin,bone:p=>[q+1,q+2,smooth(.16,.09,p[1])]})};
f.bones=24;f.extra=G.hemRig;f.idle=G.calm(G.IDLE.gao,{fw:-.10,p:{w:[-.36,-.32,.21],d:[.02,.99,.05],c:[.03,.05,0],hd:[.08,-.03,0]}});
// the straw cape as one surface. T: [height, half width, front, back] every so far down; phi 0 is his left side, PI/2 the front
const T=[[1.622,.112,.088,-.088],[1.590,.186,.122,-.134],[1.522,.252,.150,-.172],[1.42,.290,.172,-.196],[1.30,.320,.190,-.212],[1.18,.340,.200,-.222],[1.06,.362,.203,-.230],[.94,.368,.212,-.234],[.82,.362,.216,-.236],[.70,.344,.214,-.232],[.58,.320,.205,-.222],[.46,.300,.19,-.21]],TL=T.length-1;
let t0_=-1,r0_;const tab=t=>{t=clamp(t,0,TL);if(t===t0_)return r0_;t0_=t;const i=Math.min(TL-1,t|0),f=t-i,g=k=>T[clamp(k,0,TL)];return r0_=T[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return b+.5*f*(c-a+f*(2*a-5*b+4*c-e+f*(3*(b-c)+e-a)))})};
// the open front widens on its way down
const gap=y=>y>1.2?lerp(.17,.13,(y-1.2)/.35):y>1.09?lerp(.25,.17,(y-1.09)/.11):y>.78?lerp(.36,.25,(y-.78)/.31):lerp(.50,.36,(y-.58)/.2);
const S=(u,t,e,low)=>{const[y,W,zf,zb]=tab(t),g=gap(y),a=PI2+g+u*(TAU-2*g),c=Math.cos(a),s=Math.sin(a),top=smooth(2.6,0,t),ex=s>0?.84:lerp(.84,.70,smooth(0,2.5,t));let x=Math.sign(c)*Math.pow(Math.abs(c),ex)*W,z=(s>0?zf:-zb)*Math.sign(s)*Math.pow(Math.abs(s),ex)+.004;
  // from the elbow down the straw passes behind the arms and before them, not over them
  const k=(low?1:smooth(1.22,1.10,y))*smooth(-.085,-.03,z),X=.196+.02*smooth(.02,.12,z);if(k>0&&Math.abs(x)>X)x=lerp(x,Math.sign(x)*X,k);
  const l=Math.hypot(x,z)||1,n=[x/l*(1-.7*top),.7*top+.06,z/l*(1-.7*top)];return[x+n[0]*e,y+top*(s>0?-.044*Math.pow(s,1.4):.028*-s)+n[1]*e,z+n[2]*e]};
f.mk=function(s,R){const h=G.hum(s),P=h.o,c=P.c,L=h.L,wy=1.196;P.face='qiao';
  const v1=R(),v2=R(),v3=R(),ST=hex([0x877250,0x816f53,0x8b744f,0x7b694d][v1*4|0]),SD=ST.map(x=>x*.46),ROBE=hex([0x7d6c5f,0x766d64,0x826d58,0x6d6661][v2*4|0]),COL=hex(0x41372d),SASH=hex([0x563c30,0x4e3a31,0x543f31][v3*3|0]),LIN=hex(0xbcab97),SK=0x93806f,BT=0x665243,SOLE=0x8f6d49,HAIR=0x413a35;
  // ---- skin: jaw, ears and neck round the cloth; forearms; hands
  
  h.head(SK,{face:'qiao',eyes:0,neck:1.525,keep:v=>Math.min(1.850-v.r[1],Math.max(v.r[2]+.010,1.712-v.r[1]),Math.max(.070-Math.abs(v.r[0]),Math.abs(v.r[2]-.035)-.020,Math.abs(v.r[1]-1.780)-.033),Math.max(Math.abs(v.r[0])-.030,1.735-v.r[1]))});
  h.cut('rest',{keep:v=>v.arm>.35?1.075-v.y:-1,c:v=>hex(SK).map(x=>x*.90),ao:v=>.35+.65*v.ao});h.hands(SK,{L:'r',R:'g'});
  // ears, simple ones: hat and hair leave little of them
  for(const g of[-1,1])h.grid(9,3,(u,v,i,j)=>{const a=u*TAU,[k,o]=[[1.34,-.012],[1.04,.012],[.74,.013],[.06,.000]][j],y=Math.sin(a),z=Math.cos(a);return[g*(.0785+o+.004*y),1.7805+y*.031*k*(1+.1*y),.034-z*(.0165+.003*y)*k-.006*y]},{close:true,flip:g>0,c:(u,v)=>hex(SK).map(x=>x*[.72,1.0,.82,.5][Math.round(v*3)]),mat:M.skin,bone:B.hd});
  // ---- boots with a pale sole, linen wound over the calves
  for(const q of[9,12]){shoe(h,q,[[.001,-.064,.172,.045],[.020,-.066,.178,.049],[.021,-.061,.171,.0440],[.045,-.060,.164,.0440],[.070,-.058,.124,.041],[.092,-.055,.076,.041],[.105,-.062,.064,.050],[.130,-.060,.060,.050],[.148,-.053,.050,.045],[.185,-.060,.056,.050],[.250,-.060,.056,.0525],[.251,-.048,.044,.040]],{flat:5,n:12,c:j=>hex(j<2?SOLE:BT).map(x=>x*(j===5||j===8?.72:j===11?.4:1))});
    const g=q===9?1:-1,rw=[];for(let i=0;i<6;i++){const y=.462-i*.0385;rw.push([y,.004+.003*smooth(5,1,i)],[y-.036,.010+.003*smooth(5,1,i)])}h.wrap(q,rw,{seg:12,dy:(a,v)=>.012*Math.sin(a+g*.6+v*7),c:(u,v)=>LIN.map(x=>x*(Math.round(v*11)&1?1:.70)),...FLAT});
    for(const[y0,p1]of[[.395,.3],[.315,PI-.4]])h.wrap(q,[[y0+.016,.016],[y0-.016,.018]],{seg:12,dy:a=>.030*Math.sin(a+(g>0?p1:PI-p1)),c:(u,v)=>LIN.map(x=>x*(v?.84:1.06)),...FLAT})}
  // ---- the robe: an under skirt, over it one side drawn across and falling in a long slant
  const ph=v2*3,sh=(a,k,p)=>smooth(0,.35,Math.min(a+PI2,PI2+PI-a))*smooth(-.1,-.75,Math.sin((a*k/2+p+Math.sin(a*2.3+p)*.7)*2)),A0=-PI2,A1=A0+TAU;
  skirt(h,40,[0,.25,.5,.78,1],{y0:wy-.03,y1:a=>.383+.018*Math.sin(a*5+ph)+.03*Math.pow(Math.abs(Math.cos(a)),2)+.010*Math.sin(a*13),a0:A0,a1:A1,fx:.052,fz:.006,fb:.012,fp:.9,th:0,folds:13,dk:0,ph,amp:.012,bone:G.hemBone(h),ease:.004,c:(u,v)=>{const a=lerp(A0,A1,u);return ROBE.map(x=>x*(.88+.06*Math.sin(a*7))*(1-.46*sh(a,13,ph)*smooth(0,.2,v))*(v>.99?.80:v<.6?.70:1))},...FLAT});
  const HM=[[-PI2,.53],[-.95,.60],[-.2,.70],[.55,.80],[.95,.815],[1.35,.755],[1.62,.700],[1.80,.655],[2.05,.585],[2.4,.575],[PI,.52],[3.9,.475],[3*PI2,.53]],hm=a=>{let i=0;while(i<HM.length-2&&a>HM[i+1][0])i++;return lerp(HM[i][1],HM[i+1][1],clamp((a-HM[i][0])/(HM[i+1][0]-HM[i][0])))+.012*Math.sin(a*11+ph)};
  skirt(h,38,[0,.3,.65,1],{y0:wy-.03,y1:hm,yr:.39,a0:A0,a1:A1,fx:.052,fz:.006,fb:.012,fp:.9,folds:11,dk:0,ph:ph+1,th:0,amp:.011,lay:.016,bone:G.hemBone(h),ease:.008,c:(u,v)=>{const a=lerp(A0,A1,u);return ROBE.map(x=>x*(1-.42*sh(a,11,ph+1)*smooth(0,.2,v))*(v>.99?.70:1))},...FLAT});
  // body of the robe, crossed left over right, with the dark one under it
  h.wrap(1,[[1.562,.003],[1.50,.012],[1.42,.018],[1.32,.022],[1.22,.030],[1.16,.022]],{seg:20,c:(u,v)=>{const a=u*TAU;return v<.42&&Math.sin(a)>.3?COL:ROBE},disp:(a,v)=>.004*Math.sin(a*7+v*9)*smooth(.2,.5,v)});
  h.strap(1,[[PI*1.5,1.632,.0],[PI+.6,1.630,.0],[PI-.05,1.622,-.004],[2.45,1.590,.0],[2.02,1.51,.004],[1.72,1.425,.006],[1.52,1.375,.006]],.024,{e:.016,c:ROBE.map(x=>x*.72),th:.004,n:10,m:2,...FLAT});
  h.strap(1,[[-PI2,1.632,-.001],[-.6,1.630,-.001],[.05,1.622,-.005],[.69,1.590,-.001],[1.12,1.51,.004],[PI2,1.385,.008],[PI2+.40,1.29,.010],[PI2+.62,1.205,.012]],.026,{e:.021,c:(u,v)=>ROBE.map(x=>x*lerp(.74,1.02,smooth(.35,.6,v))),th:.004,n:14,m:2,...FLAT});
  // the sash, wound and tucked, one end hanging at his right
  h.wrap(1,[[wy+.052,.020],[wy+.050,.040],[wy+.020,.037],[wy+.018,.043],[wy-.014,.039],[wy-.016,.044],[wy-.046,.040],[wy-.048,.020]],{seg:20,dy:a=>.004*Math.sin(a*2),c:(u,v)=>{const j=Math.round(v*7);return SASH.map(x=>x*(j===2||j===4||j===6?.62:1))},...FLAT,bone:[B.hip,B.ch,.3]});
  h.strap(1,[[PI2-1.0,wy+.034,0],[PI2,wy+.004,.004],[PI2+1.0,wy-.022,0]],.015,{e:.045,c:SASH.map(x=>x*1.12),th:.003,n:7,m:1,...FLAT,bone:[B.hip,B.ch,.3]});
  {const F=h.P(1,wy-.04,PI2+.42,.046);h.grid(4,3,(u,v,i,j)=>{const w=lerp(.030,.050,v);return[F[0]-.006+(u*2-1)*w-.022*v,F[1]-v*(.262-.045*(1-u)*0+.05*(1-u))*1,F[2]+.034*Math.sqrt(v)+(i&1?.009:0)-.012*(1-u)+.004]},{c:(u,v,p)=>SASH.map(x=>x*(Math.round(u*4)&1?1.1:.70)),...FLAT,bone:G.hemBone(h)})}
  // ---- sleeves to the elbow, linen turned back over them
  for(const q of[3,6]){const g=q===3?1:-1;h.wrap(q,[[1.50,.004],[1.40,.008],[1.26,.013],[1.17,.023],[1.10,.028],[1.075,.014]],{seg:12,dy:a=>.018*Math.sin(a*1)*0,disp:(a,v)=>.007*Math.sin(a*2+v*8+q)*smooth(.3,.7,v),c:(u,v)=>ROBE.map(x=>x*(v>.99?.4:.86-.12*Math.sin(u*TAU*2+v*8)))});
    h.grid(12,5,(u,v,i,j)=>{const a=u*TAU,[y,e,t]=[[1.100,.010,0],[1.096,.021,0],[1.044,.018,1],[1.046,.024,1],[1.000,.022,0],[1.000,.008,0]][j];return h.P(q,y+t*.016*Math.sin(a+g*.7),a,e)},{close:true,flip:true,c:(u,v)=>LIN.map(x=>x*(.95-.3*(Math.round(v*5)===2)-.45*(v>.99))),...FLAT,bone:[q===3?B.uL:B.uR,q===3?B.fL:B.fR,.86]})}
  // ---- the straw cape: a dark layer below, stalks laid over it from the hem up to the neck
  {const arm=(p,k)=>{const x=Math.abs(p[0]);return smooth(.10,.27,x)*k*smooth(1.585,1.47,p[1])*lerp(.35,1,smooth(-.17,-.04,p[2]))},hem=u=>{const d=Math.abs(u-.5)*2;return lerp(8.55,lerp(10.0,8.3,smooth(.62,1,d)),smooth(.0,.55,d))};
    const down=G.hemBone(h),bn=p=>p[1]>1.0?[B.ch,B.hip,smooth(1.34,1.06,p[1])]:down(p),up=k=>p=>[B.ch,p[0]>0?B.uL:B.uR,arm(p,k)];
    const BT=[0,1,2.1,3.3,4.6,5.6,7,99],NB=BT.length-1;h.grid(22,NB,(u,v,i,j)=>S(u,Math.min(BT[j],hem(u)-1.0+(j===NB?.25*Math.sin(i*5.1):0)-(NB-j)*.02),0),{hole:(u,v)=>{const a=PI2+.2+u*(TAU-.4);return v*NB>2&&Math.abs(Math.cos(a))>(Math.sin(a)>0?.55:.80)&&Math.sin(a)>-.45},/* room for the elbows */c:(u,v)=>SD.map(x=>x*(.8+.4*hash2(Math.round(u*22),Math.round(v*NB)))),...FLAT,bone:p=>p[1]>1.24?[B.ch,p[0]>0?B.uL:B.uR,arm(p,.80*smooth(1.2,1.36,p[1]))]:bn(p)});
    // start, end, spread of the ends, how many, rows, lies over the arm
    for(const[t0,t1,dv,n,m,k]of[[7.0,9.8,.7,80,2,0],[5.8,8.2,.55,78,2,0],[4.5,6.8,.5,78,2,0],[3.3,5.45,.5,78,2,.74],[1.9,4.2,.5,80,2,.74],[.12,2.95,.45,74,2,.74]]){
      const Q=[],D=[0];let o=S(0,lerp(t0,t1,.6),0,!k);for(let i=1;i<=60;i++){const p=S(i/60,lerp(t0,t1,.6),0,!k);D.push(D[i-1]+Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2]));o=p}const even=q=>{q*=D[60];let i=0;while(i<59&&D[i+1]<q)i++;return(i+(q-D[i])/(D[i+1]-D[i]))/60};
      for(let i=0;i<n;i++){const u=even((i+.5+(hash2(i,t0*10+v3*9)-.5)*.7)/n),h0=hem(u),e=Math.min(t1+(hash2(i,t0*7+3)-.5)*2*dv,h0+(hash2(i,t0*3+8)-.5)*1.1);Q.push({u,a:Math.min(t0,e-.4),e,w:.0070+.0028*hash2(i,5+t0),j:(hash2(i,t0+20)-.5)*.010,c:.74+.42*hash2(i,t0+31),no:t0>h0-.7||e<t0+.5,r:hash2(i,t0+44)})}
      let p,d;h.grid(n*2-1,m,(U,v,i,j)=>{const q=Q[i>>1],w=(i&1?1:-1)*q.w;if(q.no)return[0,1.2,0];if(!(i&1)){const u=q.u+q.j*v,t=lerp(q.a,q.e,v),e=.005+.016*v+.005*q.r;p=S(u,t,e,!k);const C=S(u+.006,t,e,!k);d=nz([C[0]-p[0],C[1]-p[1],C[2]-p[2]])}return[p[0]+d[0]*w,p[1]+d[1]*w,p[2]+d[2]*w]},
        {hole:U=>{const i=Math.floor(U*(n*2-1));return(i&1)===1||Q[i>>1].no},c:(U,v)=>{const i=Math.round(U*(n*2-1)),q=Q[i>>1];return ST.map(x=>x*q.c*lerp(.60,1.12,v)*((i&1)===(q.r>.5?1:0)?1.12:.66))},...FLAT,bone:k?up(k):bn})}
    // the plaited rope it all hangs from, tied in front
    const RP=[];for(let i=0;i<=24;i++){const a=PI2+i/24*TAU,cs=Math.cos(a),sn=Math.sin(a);RP.push([Math.sign(cs)*Math.pow(Math.abs(cs),.9)*.112,1.630+(sn>0?-.052*Math.pow(sn,1.4):.030*-sn),.004+.092*sn])}
    h.lock(RP,v=>.0170+.0030*Math.sin(v*TAU*18),{n:36,m:4,d:.9,c:(u,v)=>ST.map(x=>x*(((v*18+u*2)%1)<.5?1.14:.62)),...FLAT,bone:B.ch});
    h.lock([[0,1.594,.100],[0,1.570,.114],[0,1.540,.118]],v=>.013+.005*Math.sin(v*PI),{n:4,m:5,d:.7,c:ST.map(x=>x*1.02),...FLAT,bone:B.ch})}
  // ---- hair: short, uncombed, hanging out from under the hat behind the ears
  h.sph([0,1,0]);{const c0=h.sc,N=48,hair=hex(HAIR);
    // Keep a continuous underlayer under the brim. Only the thin outer strands reach the neck.
    const root=(u,v,extra=0)=>{
      const k=Math.min(u,1-u),a=lerp(1.02,-PI-1.02,u)+.025*Math.sin(u*61)*v;
      const yb=1.825-.125*smooth(.14,.36,k)-.026*Math.sin(k*PI*5)*smooth(.04,.12,k)*(1-smooth(.13,.22,k))+.004*Math.sin(u*67);
      const y=lerp(1.866,yb,v),q=nz([Math.cos(a),clamp((y-c0[1])/.095,-.75,1.2),Math.sin(a)]),r=h.sph(q)+lerp(.010,.020,smooth(.09,.24,k))+extra;
      const t=smooth(1.76,1.65,y);return[(c0[0]+q[0]*r)*(1-.08*t),y,c0[2]+q[2]*r+.009*t]
    };
    h.grid(N,5,(u,v)=>root(u,v),{flip:true,c:(u,v)=>hair.map(x=>x*(.77+.25*hash2(Math.round(u*N),3))*(1-.16*v)),mat:M.hair,uv:(u,v)=>[(u*4)%1,v]});
    for(let i=0;i<52;i++){
      const j=hash2(i,6),k=hash2(i,7),a=(i+.5+.34*j)/52;
      h.grid(2,5,(u,t)=>{
        const q=a+.013*(u*2-1)*Math.sin(.47+t*2.64)+.024*(k-.5)*t;
        return root(q,lerp(.14,1.06+.20*j,t),.0035+.004*Math.sin(t*PI)*(u===.5?1:.45))
      },{flip:true,c:hair.map(x=>x*(.76+.47*k)),mat:M.hair,uv:(u,v)=>[j*.77+.22*u,v*.84,1]})
    }
    for(const g of[-1,1])for(let i=0;i<6;i++){
      const t=i/5,z=.065-.083*t,y=1.732-.039*t+.023*(hash2(i,g)-.5);
      h.lock([[g*.083,1.856,z-.005],[g*(.099+.005*t),1.79,z],[g*(.099+.005*t+.005*Math.cos(i)),y,z+.005*Math.sin(i)]],v=>(.006+.002*t)*(1-v*.98),{n:4,m:3,c:HAIR,d:.24,up:[g,.2,0]})
    }}
  // ---- a stiff strip of white paper before his face, from the hat to the mouth
  h.grid(4,4,(u,v,i,j)=>{const x=(u*2-1);return[x*.0600,lerp(1.875,1.712,v)+(j===4?[.003,-.003,.002,-.002,-.003][i]:0),.186-.012*x*x-.010*(1-v)]},{flip:true,c:(u,v)=>hex(0xc2bcb2).map(x=>x*(.95+.05*Math.sin(u*9+v*13))*(1-.30*(v<.2))),mat:M.glow/* a little light of its own, or the hat's shadow swallows it */,uv:()=>[0,0,0],bone:B.hd});
  // ---- the hat: bamboo skin over a frame of sixteen ribs
  {const Z0=.012,CY=[[.0,2.054],[.020,2.054],[.10,2.014],[.197,1.968],[.270,1.920],[.340,1.870],[.360,1.853]],cy=r=>{let i=0;while(i<CY.length-2&&r>CY[i+1][0])i++;return lerp(CY[i][1],CY[i+1][1],(r-CY[i][0])/(CY[i+1][0]-CY[i][0]))},HT=hex([0x937452,0x8c7356,0x98774c][v1*3|0]),RB=HT.map(x=>x*.62),at=(a,r,d)=>[Math.cos(a)*r,cy(r)+d,Z0+Math.sin(a)*r];
    const rr=[.0,.020,.10,.197,.270,.340,.360];h.grid(32,6,(u,v,i,j)=>at(u*TAU,rr[j],0),{close:true,flip:true,c:(u,v)=>HT.map(x=>x*(.88+.20*hash2(Math.round(u*32)%32,Math.round(v*6)))),...FLAT,bone:B.hd});
    h.grid(32,2,(u,v)=>at(u*TAU,lerp(.358,.05,v),-.012-.02*v),{close:true,flip:true,c:(u,v)=>HT.map(x=>x*lerp(.40,.16,v)),...FLAT,bone:B.hd});
    const hoop=(r,w,d,m,k)=>h.grid(m,32,(u,v)=>{const a=PI2+v*TAU,q=u*TAU,W=w*(Math.round(v*32)&1?1:1.55);/* thicker where it is lashed to a rib */return at(a,r,d+Math.sin(q)*W).map((x,i)=>i===1?x:x+(i?Math.sin(a):Math.cos(a))*Math.cos(q)*W)},{close:true,c:(u,v)=>RB.map(x=>x*k*(.9+.2*hash2(Math.round(v*32)%32,r*90))),...FLAT,bone:B.hd});
    hoop(.361,.0085,.0,4,1.35);hoop(.340,.0055,.004,3,1.1);for(const r of[.10,.197,.270])hoop(r,.0052,.004,3,1);
    for(let i=0;i<16;i++){const a=PI2+i/16*TAU,ca=Math.cos(a),sa=Math.sin(a);h.grid(3,3,(u,v,x,j)=>{const r=[.018,.12,.23,.362][j],q=u*TAU,w=.0062,p=at(a,r,.006+Math.sin(q)*w);return[p[0]-sa*Math.cos(q)*w,p[1],p[2]+ca*Math.cos(q)*w]},{close:true,c:RB,...FLAT,bone:B.hd});}
    h.lock([[0,2.048,Z0],[0,2.058,Z0],[0,2.066,Z0]],v=>.026-.012*v,{n:2,m:8,d:1,up:[0,0,1],c:HT,...FLAT})}
};
}
// ================ 纤夫: he hauled boats past the coffins. the boat is gone and the rope is cut, he still leans into the yoke. A kind of its own on 寂民's numbers and blows
{
const{B,M}=G.parts,MO=G.MONSTERS,H=1.76,PI2=PI/2,FLAT={mat:M.face,uv:()=>[0,0,0]},K9=H/1.90;
const f=MO.qian={...MO.husk,n:'纤夫',dim:G.bodyDim('thin',H),peel:0,bones:24,lean:.20};
G.MOVES.qian=G.MOVES.husk;G.GLOW.qian=G.GLOW.husk;
// everything that asks for a 寂民 by name still finds one
f.extra=(r,dt)=>{G.hemRig(r,dt);if(!r.own1&&G.actors){const a=G.actors.find(x=>x.rig===r);if(a){r.own1=1;a.id='husk'}}};
f.idle=G.calm(G.IDLE.club,{fw:-.20,p:{w:[-.25,-.60,.16],d:[-.08,-.62,.78],lh:[.22,-.58,.14],c:[.50,.05,0],hd:[-.26,-.04,.06]}});
f.mk=function(s,R){const h=G.hum(s),P=h.o,c=P.c,L=h.L,wy=1.045;
  const v1=R(),v2=R(),v3=R(),SK=[0x82725f,0x7c6f62,0x867460][v3*3|0],CLO=hex([0x4a5054,0x51504a,0x474a4c,0x55504a][v1*4|0]),VST=hex([0x5a5146,0x50493f,0x625747][v2*3|0]),HEMP=hex([0xa89a83,0x9f937f,0xada089][v1*3|0]),ROPE=hex(0x8a7450),WD=[0x6f5c49,0x65564a][v2*2|0],MUDC=hex(0x54483c),ph=v3*5;
  const mud=y=>smooth(.44,.06,y)*.75,mx=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),tw=n=>(u,v)=>ROPE.map(x=>x*((Math.round(v*n)+Math.round(u*4))&1?1.16:.60));
  // how far inside the armhole of the waistcoat a point lies
  const arm=v=>{const d=.160+.36*Math.max(0,v.y-1.30)-Math.abs(v.x),t=(.5-v.arm)*.3;return Math.max(Math.min(d,Math.max(t,v.y-1.315)),Math.min(t,1.335-v.y))},V=v=>v.z>0?1.17+Math.abs(v.x)*2.5-v.y:1.50-v.y;
  // ---- skin: arms, breast, shins and feet are bare, and wet to the knee
  // Use one surface for the open shirt and neck. The shadow below the jaw
  // fades into the collarbones without a second edge across the chest.
  const sk=hex(SK),Z=G.sew(h),skin=v=>{
    const x=Math.abs(v.x),y=v.y;
    if(v.arm>.35||y<.7){
      const wet=.30*Math.exp(-(((v.z+.01)/.02)**2))*smooth(.44,.38,y)*smooth(.12,.2,y);
      return mx(sk.map(c=>c*(.80+.20*v.ao)*(1-wet)),MUDC,mud(y))
    }
    const ribs=.14*smooth(.3,.9,Math.sin(y*115+x*30))*smooth(.02,.05,x)*smooth(1.38,1.32,y);
    const sternum=.16*smooth(.010,0,x)*smooth(1.42,1.36,y),chest=sk.map(c=>c*(.80+.20*v.ao)*(1-ribs-sternum));
    return mx(chest,Z.neck(sk,v),smooth(1.38,1.51,y))
  };
  h.cut('rest',{keep:v=>v.arm>.35?.03-arm(v):v.y<.7?.53-v.y:Math.max(v.y-1.447,v.z>0?.03-V(v):-1),c:skin,ao:v=>.35+.65*v.ao});
  h.cut('foot',{c:v=>mx(hex(SK),MUDC,.62),mat:M.skin});h.hands(SK,{L:'r',R:'g'});
  // straw soles, tied over the foot
  for(const q of[9,12]){const[x,,z]=c[q+2],g=q===9?1:-1,at=(a,k,y)=>{const sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2;return[x+cs*.050*lerp(.80,1.06,smooth(.05,.62,t))*k+g*.012*smooth(.3,1,t),y,z+lerp(-.066,.182,.5+(t-.5)*k)]};
    h.grid(12,3,(u,v,i,j)=>at(u*TAU,[0,1.02,1.06,.90][j],[.001,.001,.016,.018][j]),{close:true,c:(u,v)=>ROPE.map(x=>x*(v>.5?1.1:.7)),...FLAT,bone:q+2});
    for(const[z1,yt,w]of[[.100,.058,.048],[.045,.088,.043]])h.lock([[x-w-.004,.012,z+z1-.01],[x-w*.72+g*.006,yt*.78,z+z1],[x+g*.008,yt+.008,z+z1+.006],[x+w*.72+g*.006,yt*.78,z+z1],[x+w+.004+g*.004,.012,z+z1-.01]],()=>.0075,{n:8,m:4,d:.7,c:tw(8),...FLAT,bone:q+2});
    // Keep the top tucked under the belt while the rolled cuffs turn with the knees.
    const leg=h.wt(q,{}),trouser=p=>{
      if(p[1]<.65)return leg(p);
      const a=Math.max(smooth(.008,.068,p[2]),smooth(.11,.04,Math.abs(p[0])));
      return[B.hip,q,smooth(.93-.03*a,.78-.145*a,p[1])]
    };
    h.wrap(q,[[.89,-.018],[.76,-.010],[.64,.010],[.555,.038],[.500,.042],[.495,.052],[.462,.052],[.458,.030]],{seg:16,bone:trouser,c:(u,v)=>CLO.map(x=>x*(v>.99?.4:v>.7?1.12:.92+.10*Math.sin(u*TAU*2+v*9))),disp:(a,v)=>(.007*Math.sin(a*3+v*10+q)+.005*Math.sin(a*2-v*15))*smooth(.15,.5,v)})}
  // The dark waistband behind the opening joins the two trouser legs.
  h.grid(18,3,(u,v)=>[.132*Math.cos(u*TAU),lerp(.995,.815,v),.092*Math.sin(u*TAU)],{
    close:true,flip:true,c:(u,v)=>CLO.map(x=>x*(.58+.20*v)),bone:B.hip
  });
  // Split the front of the short waist cloth between the thighs. Each flap
  // turns with one leg, leaving the back edge to fold at the hip.
  const apron=([x,y,z],u)=>{
    const front=z>.035,left=front?u>.5:x>0;
    return[B.hip,left?B.tL:B.tR,smooth(.975,.785,y)*(front?1:smooth(.012,.067,Math.abs(x)))]
  };
  const slit=v=>.17*smooth(0,.64,v),a0=PI2,sm=a=>smooth(0,.35,Math.min(a-a0,a0+TAU-a)),fo=a=>{const q=a*5.5+ph+Math.sin(a*2.3+ph)*.7;return sm(a)*smooth(.1,-.8,Math.sin(q*2+Math.sin(q*2)*.55))};
  h.skirt({y0:wy+.004,y1:a=>.735-.060*Math.max(0,1-Math.abs(angDiff(a,2.2))/.5)+.05*Math.max(0,1-Math.abs(angDiff(a,.6))/.3)+.012*Math.sin(a*17+ph)+.010*Math.sin(a*29),a0:v=>a0+slit(v),a1:v=>a0+TAU-slit(v),seg:38,rows:5,th:0,fx:.043,fz:.034,fb:.022,fp:.9,folds:11,dk:0,ph,amp:.011,bone:apron,ease:.012,c:(u,v)=>{const a=a0+u*TAU;return HEMP.map((x,i)=>x*(1-.40*fo(a)*smooth(0,.25,v))*(v>.95?.72:1)*(1-.18*v))}});
  // ---- a waistcoat of old hemp, open down the breast
  h.cut('shell',{keep:v=>Math.min(arm(v),v.y-(wy-.01),V(v)),c:v=>VST.map(x=>x*(1-.42*smooth(.020,.0,arm(v))-.35*smooth(.016,.0,V(v)))),off:v=>.007+.012*Math.exp(-(((v.y-wy-.05)/.04)**2))+.004*Math.sin(v.x*26-v.y*23)*smooth(wy,wy+.1,v.y)*(v.arm>.4?0:1)+.006*smooth(.03,0,arm(v))});
  const ring=(y,e,r,n,dy)=>{const Q=[];for(let i=0;i<=20;i++){const a=i/20*TAU,p=h.P(1,y+dy*Math.sin(a+1),a,e);Q.push(p)}h.lock(Q,()=>r,{n,m:4,d:1,c:tw(n),...FLAT,bone:[B.hip,B.ch,.3]})};
  ring(wy+.026,.026,.0120,30,.004);ring(wy+.004,.029,.0120,30,-.006);
  // ---- the yoke: a bent board across the breast, a rope from either end over the shoulders, one behind
  {const wood=hex(WD),yk=x=>[x,1.245+.10*x,.172-.75*x*x];
    h.grid(8,10,(u,v)=>{const x=lerp(-.232,.232,v),[X,Y,Z]=yk(x),a=u*TAU,e=.5-.5*Math.pow(Math.abs(v*2-1),7),hh=(.030+.024*e),cs=Math.cos(a),sn=Math.sin(a),q=k=>Math.sign(k)*Math.pow(Math.abs(k),.45);return[X+q(cs)*.013*x*3,Y+q(sn)*hh,Z+q(cs)*.0135]},{close:true,mat:M.wood,uv:null,bone:B.ch,c:(u,v)=>wood.map(x=>x*(v<.12||v>.88?.62:1.05))});
    for(const g of[-1,1]){const[x,y,z]=yk(g*.232);h.grid(6,1,(u,v)=>{const a=u*TAU,q=k=>Math.sign(k)*Math.pow(Math.abs(k),.45);return[x+g*.001,y+q(Math.sin(a))*.030*v,z+q(Math.cos(a))*.0135*v]},{close:true,flip:g<0,mat:M.wood,uv:null,bone:B.ch,c:wood.map(q=>q*.6)});
      for(const e of[0,1]){const o=e*.019;h.lock([[g*.196,y-.040,z+.026],[g*.200,y+.010,z+.034],[g*(.188-o),1.350,.128],[g*(.160-o),1.440,.082],[g*(.150-o),1.496+.002*e,.018],[g*(.148-o),1.494,-.046],[g*(.130-o),1.420,-.112],[g*(.085-o*.6),1.300,-.142],[g*.020,1.165,-.158]],()=>.0118,{n:20,m:4,d:1,c:tw(20),...FLAT,bone:p=>p[1]>1.40?[B.ch,g>0?B.uL:B.uR,.12*smooth(1.42,1.50,p[1])]:B.ch})}
      h.lock([[g*.200,y+.052,z-.004],[g*.200,y+.030,z+.024],[g*.200,y-.030,z+.024],[g*.200,y-.054,z-.002]],()=>.0135,{n:5,m:4,d:.8,c:tw(5),...FLAT,bone:B.ch})}
    // the knot behind and the hauling rope, cut through at the calf
    h.sph&&h.lock([[-.030,1.185,-.160],[.0,1.160,-.176],[.026,1.130,-.166]],v=>.022+.008*Math.sin(v*PI),{n:4,m:6,d:.9,c:tw(4),...FLAT,bone:B.ch});
    h.lock([[.0,1.150,-.172],[-.010,1.02,-.200],[-.028,.80,-.235],[-.020,.56,-.262],[.012,.36,-.285],[.030,.205,-.330]],()=>.0215,{n:24,m:6,d:1,c:(u,v)=>ROPE.map(x=>x*((Math.round(v*24)+Math.round(u*6))&1?1.14:.58)),...FLAT,bone:p=>p[1]>.95?[B.ch,B.hip,smooth(1.14,.98,p[1])]:[B.hip,21,.75*smooth(.95,.5,p[1])]});
    for(let i=0;i<6;i++){const a=i/6*TAU;h.lock([[.030+Math.cos(a)*.010,.215,-.328+Math.sin(a)*.010],[.032+Math.cos(a)*.022,.170-.02*(i&1),-.340+Math.sin(a)*.022],[.034+Math.cos(a)*.030,.118+.022*(i%3),-.350+Math.sin(a)*.028]],v=>.0065*(1-.8*v),{n:3,m:3,c:ROPE.map(x=>x*(i&1?1.25:.9)),...FLAT,d:.6,bone:[B.hip,21,.75]})}
    // what was left of it, coiled at his left hip
    for(let k=0;k<3;k++){const Q=[],p=h.P(1,wy-.02,-.10,.060+k*.010);for(let i=0;i<=12;i++){const a=i/12*TAU;Q.push([p[0]+.006*Math.sin(a*2+k),p[1]-.110+Math.cos(a+.3*k)*(.112+.006*k),p[2]+Math.sin(a+.3*k)*(.082+.007*k)])}h.lock(Q,()=>.0112,{n:16,m:4,d:1,c:tw(16),...FLAT,bone:[B.hip,18,.25]})}}
  // ---- a white head cloth pulled down over the eyes, the lower half of a weathered face under it
  {const C0=[0,1.782,.040],yb=a=>{const q=Math.sin(a);return q>0?lerp(1.704,1.7500,Math.pow(q,1.3)):lerp(1.704,1.690,-q)},pol=(a,fi,e)=>{const sn=Math.sin(a),cs=Math.cos(a),k=Math.pow(Math.pow(Math.abs(sn),2.25)+Math.pow(Math.abs(cs),2.25),-1/2.25),up=fi>0,cf=up?Math.pow(Math.max(0,Math.cos(fi)),.62):Math.cos(fi);return[(C0[0]+cs*k*cf*(.1080+e))*K9,(C0[1]+Math.sin(fi)*((up?.108:.155)+(up?e*.6:0)))*K9,(C0[2]+sn*k*cf*((sn>0?.1220:.106)+e))*K9]},fiY=(y,e=0)=>{const d=y-C0[1];return Math.asin(clamp(d/(d>0?.108+e*.6:.155),-.99,.99))};
    // Keep his own painted features, mixing in more of his sunburnt colour at the jaw.
    const b=s.k.single,first=b.n;
    h.head(SK,{face:'husk',eyes:0,keep:v=>(yb(Math.atan2(v.r[2]-.04,v.r[0]))+.012)*K9-v.r[1],tint:(c,v)=>mx(c,Z.neck(sk,v),smooth(L.menton,L.menton-.018*H,v.r[1]))});
    for(let i=first;i<b.n;i++)if((b.c[i*4+3]>>4)===M.face){
      const x=Math.abs(b.p[i*3]),y=b.p[i*3+1];
      b.l[i*4+2]*=.15+.29*smooth(.058,.012,x)*smooth(L.menton+.01,L.lip[1],y)
    }
    h.grid(18,6,(u,v)=>{const a=u*TAU;return pol(a,lerp(fiY(yb(a)),PI2,v),-.004)},{close:true,c:(u,v)=>HEMP.map(x=>x*(v<.02?.40:.60)),ao:.7});
    const n=18;[[1.858,.026,PI-.5,.030,.004,.92],[1.830,.040,.5,.030,.010,1.05],[1.800,.036,PI-.3,.030,.014,.94],[1.768,.026,.2,.029,.014,1.06],[1.742,.016,PI+.2,.026,.012,.95]].forEach(([yc,am,p0,w,e,k],q)=>h.grid(n,3,(u,v)=>{const a=u*TAU,x=v*2-1,sg=(q>1?.012*(q-1)/3*2:0)*Math.sin(a),y=yc+sg+am*Math.cos(a-p0)-x*w,E=e+(1-x*x)*.008+(x>0?.0015:-.003),yy=Math.max(y,yb(a)-.004*(v>.9));return pol(a,fiY(yy,E),E)},{close:true,flip:true,c:(u,v)=>HEMP.map(x=>x*k*1.06*(v>.9?.50:v<.1?.72:1)),ao:(u,v)=>v>.1&&v<.9?1:.5}));
    // its end hangs to the shoulder on his right
    h.grid(3,6,(u,v)=>{const q=[[-.050,1.640,-.078],[-.080,1.600,-.084],[-.094,1.548,-.088],[-.098,1.500,-.094],[-.100,1.450,-.112],[-.102,1.400,-.122],[-.106,1.345,-.130]][Math.round(v*6)],x=u*2-1,w=lerp(.018,.030,v);return[q[0]+x*w*.75,q[1]+(v>.99?x*.016:0),q[2]-x*w*.65+(Math.round(u*3)&1?.007:0)*v]},{c:(u,v)=>HEMP.map(x=>x*(Math.round(u*3)&1?1.05:.80)),...FLAT,bone:p=>[B.hd,B.ch,smooth(1.60,1.42,p[1])]})}
};
// the ones on the river road are these
if(G.CAST&&G.CAST.xuan)for(const e of G.CAST.xuan.foes)if(e[0]==='husk'&&e[5]&&e[5].n==='纤夫')e[0]='qian';
}
