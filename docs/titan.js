// 抱钟人: the one who holds the bell that holds every name. too big to stand on his own hilltop, so he sits behind it
'use strict';
{
const T=THREE,B=G.B,M=G.MAT,MO=G.MONSTERS,V=V3(),V2=V3(),R=Math.random;
const SEAT=[0,44,-142.4],SX=3.7,SY=5.0,UL=6.3,FL=6.5; // where he sits; shoulder half width, shoulder above the waist, arm bones
const RED=0x5d2f27,RED2=0x47231e,GOLD=0xb08a45,SKIN=0x9a7745,SKIN2=0x6b5030,WAX=0xcdbf9a,BLACK=0x2a2228,BRZ=0x9a7840;
const WY=3.4,NY=6.1; // waist, and neck above it
const S1=(x,y,z,a,b)=>[x,y,z,a,0,0,0,0,b];
// ---------- the body. every part is built in the pose it hangs in, arms straight down
// a sheet over any shape: f(u,v) gives the point, col(u,v) the colour, out(p) which way is outside
const surf=(K,nu,nv,f,col,mat,out,wrap)=>{const b=K.single,s=b.n,n=nu+1,G0=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)G0.push(f(i/nu,j/nv));const at=(i,j)=>G0[j*n+i];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=at(i,j),a=at(i>0?i-1:wrap?nu-1:0,j),e=at(i<nu?i+1:wrap?1:nu,j),d=at(i,Math.max(0,j-1)),u=at(i,Math.min(nv,j+1));const x=[e[0]-a[0],e[1]-a[1],e[2]-a[2]],y=[u[0]-d[0],u[1]-d[1],u[2]-d[2]];let N=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const o=out(p),l=hyp(...N);if(l<1e-7)N=o;else N=N.map(q=>q/l);const m=hyp(...N)||1,g=N[0]*o[0]+N[1]*o[1]+N[2]*o[2]<0?-1:1;const c=col(i/nu,j/nv);b.v(...p,N[0]*g/m,N[1]*g/m,N[2]*g/m,c[0],c[1],c[2],mat,0)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=s+j*n+i;b.ix.push(q,q+1,q+n+1,q,q+n+1,q+n)}};
const mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const cat=(L,t)=>{const n=L.length-1,x=clamp(t)*n,i=Math.min(n-1,x|0),f=x-i,A=L[Math.max(0,i-1)],B=L[i],C=L[i+1],D=L[Math.min(n,i+2)];return B.map((b,k)=>.5*(2*b+(C[k]-A[k])*f+(2*A[k]-5*b+4*C[k]-D[k])*f*f+(3*b-A[k]-3*C[k]+D[k])*f*f*f))};
const H3=hex(RED),HD=hex(0x300a0c),HB=hex(BLACK),HG=hex(GOLD),HW=hex(WAX),HW2=hex(0xa58f66),HS=hex(SKIN),HS2=hex(0x4a3420);
// cloth: sections [x,y,z,half width,half depth] from the hem up. crest is round, the valley between two folds is narrow and dark
const robe=(K,sec,nu,nv,{k=11,amp=.1,top=.25,seed=0,band=0,a0=0,a1=TAU,drift=.5}={})=>{const crest=(a,t)=>{const q=a*k*.5+.7*Math.sin(a*2+seed)+.45*Math.sin(a*5+seed*2.1)+t*drift*Math.sin(a*3+seed);return Math.pow(Math.abs(Math.cos(q)),.62)};
  surf(K,nu,nv,(u,v)=>{const a=lerp(a0,a1,u),s=cat(sec,v),A=amp*lerp(1,top,v),f=1+A*(crest(a,v)-.72);return[s[0]+Math.cos(a)*s[3]*f,s[1],s[2]+Math.sin(a)*s[4]*f]},(u,v)=>{const a=lerp(a0,a1,u),h=crest(a,v),w=lerp(1,.45,v)*Math.min(1,amp*9);let c=mix3(HD,H3,clamp(1-w*(1-smooth(.12,.8,h))));if(band&&v<band){const q=v/band;c=q<.12||q>.86?HG:q<.8?mix3(HB,c,.12):HB}return c},band?M.cloth:M.cloth,p=>{const t=clamp((p[1]-sec[0][1])/((sec[sec.length-1][1]-sec[0][1])||1)),s=cat(sec,t);return[(p[0]-s[0])/s[3],.0,(p[2]-s[2])/s[4]]},a1-a0>6.2)};
const TR=[[2.7,4.3,3.2,.1],[3.7,3.8,2.9,.1],[5,3.7,2.75,.2],[6.4,3.95,2.7,.35],[7.6,4.15,2.5,.5],[8.6,3.6,2.15,.65],[9.2,2.2,1.6,.8],[9.7,1.25,1.15,.9]];
const trunk=y=>{let i=0;while(i<TR.length-2&&y>TR[i+1][0])i++;const a=TR[i],b=TR[i+1],t=clamp((y-a[0])/(b[0]-a[0]));return[lerp(a[1],b[1],t),lerp(a[2],b[2],t),lerp(a[3],b[3],t)]};
const chestZ=(x,y)=>{const t=trunk(y);return t[2]+t[1]*Math.sqrt(Math.max(.02,1-(x/t[0])**2))};
const g2=(x,y,sx,sy)=>Math.exp(-(x*x)/(sx*sx)-(y*y)/(sy*sy));
// The same open hand as the fighters. In that frame x is the back of the hand, y here is distance from the wrist, z points to the thumb.
// Each row: two hinges, fingertip, and the metacarpal line across the back. The thumb has one interphalangeal joint.
const firstJoint=20,perHand=9,reach=.895;
const digits=[[3.28,3.88,4.45,.67],[3.48,4.13,4.69,-.04],[3.18,3.84,4.40,-.61],[2.68,3.05,3.49,-1.04],[1.96,1.96,2.59,1.58]];
const grip=(s,q,wy,H,f,th)=>{
  // Give Human a view of the buffer. Its own bind pose must not be applied to the rest of the giant.
  const h=G.hum({k:s.k,b:s.b},'shi',1.95),wrist=h.o.c[5],base=firstJoint+(q>0?0:perHand);
  const ash=hex(0x463729),ochre=hex(0xa7906b);
  const hand=(x,y,z)=>[q*(SX-.90*z-.11*smooth(.1,2,y)+.16*(z+.45)*smooth(2.45,3.8,y)),wy-reach*y,.91*x+.165*y+.66*smooth(.82,1.44,z)*smooth(.55,1.2,-x)];
  h.cut('hand',{sides:[q],sub:1,mat:M.bone,c:v=>v.col,move:v=>{
    const x=(q*v.x-wrist[0])*20,y=(wrist[1]-v.y)*20,z=(v.z-wrist[2])*20;
    const p=hand(x,y,z),back=smooth(-.15,.8,v.nx*q),heel=smooth(.52,-.04,y);
    // Close the open wrist inside the forearm, behind the beads.
    p[0]=lerp(p[0],q*(SX-.59*z),heel);p[1]+=heel*.16;p[2]=lerp(p[2],x*.78,heel);
    let relief=0,shade=0;
    for(let j=0;j<4;j++){
      const u=digits[j][3],k=2.16-.13*Math.abs(j-1),a=z-u*lerp(.33,1,clamp(y/k));
      const cord=g2(a,y-1.32,.092,.73),knuckle=g2(z-u,y-k,.215,.24);
      relief+=.056*cord+.087*knuckle;shade+=.13*cord+.23*knuckle-.14*g2(a+.136,y-1.5,.08,.65)
    }
    p[2]+=back*relief;
    if(p[2]<-.26)p[2]=-.26+(p[2]+.26)*.54;
    const isThumb=y<2.68&&z>.78&&x<-.44,j=isThumb?4:z>.29?0:z>-.45?1:z>-.91-.32*smooth(2.5,3.6,y)?2:3;
    const [a,b]=digits[j],id=base+j*2;
    let u=H,t=f,k=smooth(1.57,2.45,y);
    if(isThumb){t=th;k=smooth(.46,1.38,y)*smooth(.79,1.11,z);if(y>1.72){u=th;t=id;k=smooth(1.72,2.15,y)}}
    else if(y>a-.25){u=f;t=id+(y>b?1:0);k=smooth(a-.25,a+.20,y)}
    // The first index also selects which hand lights during the wind-up.
    v.w=[[u,1-k],[t,k]];
    const joint=Math.exp(-(((y-a)/.13)**2))+(isThumb?0:Math.exp(-(((y-b)/.091)**2)));
    const pad=smooth(2.07,2.67,y)*(.027+.064*joint)*smooth(4.68,4.47,y);
    p[0]-=q*pad*v.nz;p[2]+=pad*v.nx*q;
    const wear=.05*Math.sin(z*16+x*8)*Math.sin(y*10-z*5);
    v.col=mix3(ash,ochre,clamp(.68+shade*back+.10*back+wear-.32*joint-.16*heel));
    return p.map((a,i)=>a-v.r[i])
  }});
  // Curved plates of dark lacquer, bedded under the cuticle and curling over the ends of the fingers.
  const root=hex(0x47372d),tip=hex(0x221b1c);
  const beds=[[-.49,-.81,.84,.87],[-.45,-.80,-.13,-.19],[-.39,-.69,-.95,-1.04],[-.45,-.66,-1.41,-1.46],[-.99,-1.26,1.63,1.85]];
  for(let j=0;j<5;j++){
    const thumb=j===4,L=digits[j][2],n=base+j*2+(thumb?0:1);
    const [x0,x1,z0,z1]=beds[j];
    const length=thumb?.43:j===3?.34:.48,span=j===1?1.115:1.24;
    s.p(thumb?th:f,K=>surf(K,10,7,(u,v)=>{
      const a=Math.cos(TAU*u),b=Math.sin(TAU*u),t=v*span,end=smooth(.58,1,v);
      const edge=a*(thumb?.172:j===3?.115:.155)*(.7+.3*smooth(0,.3,v)-.96*end);
      const d=(thumb?.032:-.048)-.055*(1-smooth(0,.17,v))-.051*end+b*(.106-.096*end);
      const x=lerp(x0,x1,t),z=lerp(z0,z1,t),y=L-length*(1-t);
      return thumb?hand(x+.54*d-.84*edge,y,z+.84*d+.54*edge):hand(x+d,y,z+edge)
    },(u,v)=>mix3(root,tip,clamp(.28+v*.72-.22*Math.sin(TAU*u))),M.bone,p=>{
      const y=(wy-p[1])/reach,t=1-(L-y)/length,mid=hand(lerp(x0,x1,t),y,lerp(z0,z1,t));
      return [p[0]-mid[0],0,p[2]-mid[2]+.04]
    },1),n,()=>1)
  }
};
MO.bao={n:'抱钟人',boss:1,titan:1,nostab:1,dim:{},wp:null,hp:2750,po:230,sp:0,notes:900,scale:1,noGrip:1,r:3.1,bones:firstJoint+2*perHand,mk(s){const wy=WY+SY-UL-FL,ey=WY+SY-UL;
  // lap: the robe runs off his knees on to the stone
  s.p(0,K=>{robe(K,[[0,-1.2,1.2,8.9,5.9],[0,-.05,1.1,8.5,5.6],[0,.35,.9,7.5,5.0],[0,1.2,.6,6.3,4.4],[0,2.3,.3,5.0,3.6],[0,3.5,0,3.9,3.0]],150,16,{k:27,amp:.17,top:.3,seed:1.3});
    for(const q of[1,-1])robe(K,[[q*5.0,-.3,2.0,3.7,3.8],[q*4.9,.5,2.1,3.5,3.6],[q*4.7,1.5,2.1,2.9,3.1],[q*4.4,2.3,1.9,2.0,2.3],[q*4.2,2.85,1.7,.9,1.1],[q*4.1,2.95,1.6,.05,.05]],72,14,{k:15,amp:.13,top:.5,seed:q*2.2,drift:1.2});
    // the hem lies in a long wave, black between two gold cords
    const hem=(o,y,r,c,m)=>{const h=[];for(let i=0;i<=90;i++){const a=lerp(-.3,PI+.3,i/90),f=1+.035*Math.sin(a*13)+.022*Math.sin(a*29+1.3);h.push([Math.cos(a)*(8.6+o)*f,y+.05*Math.sin(a*13+o),1.1+Math.sin(a)*(5.65+o)*f])}K.tube(h,r,6,c,m)};hem(-.1,.12,.27,BLACK,M.cloth);hem(.16,.05,.1,GOLD,M.metal);hem(-.36,.3,.085,GOLD,M.metal)});
  // trunk
  s.p(1,K=>{robe(K,TR.map(t=>[0,t[0],t[3],t[1],t[2]]),88,20,{k:15,amp:.07,top:1,seed:.4});
    // collar laid right over left, as the dead wear it: a flat band, black, with a gold edge each side
    const cr=(q,o,W)=>surf(K,8,26,(u,v)=>{const x=lerp(q*1.25,-q*3.0,v),y=lerp(9.75,3.9,v),w=(u-.5)*W;const X=x+w*.8,Y=y+q*w*.62*(q>0?1:1)*1;const Yc=clamp(Y,2.8,9.72);return[X,Yc,chestZ(clamp(X,-3.6,3.6),Yc)+o+.1*Math.sin(u*PI)]},(u)=>u<.14||u>.86?HG:u<.2||u>.8?hex(0x16110f):HB,M.cloth,()=>[0,.2,1]);cr(-1,.1,1.25);cr(1,.24,1.35);
    robe(K,[[0,3.25,.1,4.06,3.16],[0,3.5,.1,4.2,3.28],[0,4.15,.12,4.14,3.2],[0,4.45,.12,3.9,3.0]],70,5,{k:3,amp:.02});for(const y of[3.42,4.3])K.loft([S1(0,y-.07,.1,4.16,3.26),S1(0,y,.1,4.28,3.36),S1(0,y+.07,.1,4.16,3.24)],48,GOLD,M.metal,{});
    // a rope of a hundred and eight, worn dark
    for(let i=0;i<40;i++){const a=lerp(-.72,PI+.72,i/39),x=Math.cos(a)*(2.55+.25*Math.sin(a)),y=8.5-2.7*Math.max(-.42,Math.sin(a)),e=i%10===4;K.lathe(x,y-.27,chestZ(x,Math.min(y,9.1))+.46,[[.02,0],[.2,.08],[.28,.27],[.2,.46],[.02,.54]],9,e?GOLD:0x4a2a1c,e?M.metal:M.wood,{cap:false})}},0,(x,y)=>smooth(4.2,2.9,y)*.8);
  // the ring of small bells behind him, one for each year nobody was buried
  s.p(1,K=>{const cy=9.2,cz=-1.05,R0=6.6;surf(K,60,5,(u,v)=>{const a=u*TAU,r=lerp(R0-.5,.1,v);return[Math.cos(a)*r,cy+Math.sin(a)*r,cz-.3]},(u,v)=>mix3(hex(0x1c1318),hex(0x33161a),v),M.wood,()=>[0,0,1],1);
    for(const[r,w,c]of[[R0,.24,0x5b4524],[R0-.75,.13,0x4a3820],[R0+.62,.1,0x5b4524]]){const P=[];for(let i=0;i<=72;i++){const a=i/72*TAU;P.push([Math.cos(a)*r,cy+Math.sin(a)*r,cz])}K.tube(P,w,7,c,M.metal)}
    for(let i=0;i<30;i++){const a=(i+.5)/30*TAU,x=Math.cos(a),y=Math.sin(a);if(y<-.72)continue;K.tube([[x*(R0-.75),cy+y*(R0-.75),cz],[x*(R0+.62),cy+y*(R0+.62),cz]],.06,5,0x5b4524,M.metal);const h=.62,bx=x*(R0+.62),by=cy+y*(R0+.62);K.tube([[bx,by,cz],[bx,by-.22,cz]],.03,4,0x2a2228,M.metal);K.lathe(bx,by-.22-h,cz,[[.27,0],[.29,.04],[.24,.16],[.21,.4],[.15,.55],[.03,h]],11,i%4===1?0xb08a45:0x6f6a48,M.metal,{cap:false})}});
  // shoulders: a cloud collar that covers where the arms go in
  for(const q of[1,-1])s.p(1,K=>{surf(K,40,16,(u,v)=>{const a=lerp(-PI*.5,PI*.5,u),lob=.5+.5*Math.cos(a*8);const L=lerp(5.0,5.75,Math.pow(lob,.5))*(1-.1*Math.abs(Math.sin(a))),r=lerp(.95,L,v),x=q*Math.cos(a)*r,z=.85+Math.sin(a)*r*.62;const drop=Math.pow(Math.max(0,(r-1.0)/4.6),1.9);return[x,9.62-drop*3.1-.55*Math.pow(Math.abs(Math.sin(a)),2)*drop+.05*Math.sin(a*8)*v,z]},(u,v)=>{const a=lerp(-PI*.5,PI*.5,u),e=Math.sin(v*19+Math.cos(a*8)*1.6);return v>.8?HB:mix3(hex(0x4a100f),H3,.2+.5*v)},M.cloth,()=>[q*.3,1,.2]);const P=(a,v,o)=>{const lob=.5+.5*Math.cos(a*8),L=lerp(5.0,5.75,Math.pow(lob,.5))*(1-.1*Math.abs(Math.sin(a))),r=lerp(.95,L,v),drop=Math.pow(Math.max(0,(r-1.0)/4.6),1.9);return[q*Math.cos(a)*r,9.62-drop*3.1-.55*Math.pow(Math.abs(Math.sin(a)),2)*drop+.05*Math.sin(a*8)*v+o,.85+Math.sin(a)*r*.62]};for(const[v,w]of[[1,.1],[.8,.06],[.42,.045]]){const L=[];for(let i=0;i<=56;i++)L.push(P(lerp(-PI*.5,PI*.5,i/56),v,.02));K.tube(L,w,6,GOLD,M.metal)}for(let i=-2;i<=2;i++){const a=i*PI/4;if(Math.abs(i)===2)continue;const c=P(a,.62,.0),r=.34;for(let j=0;j<8;j++){const b=j/8*TAU;const e=P(a+Math.cos(b)*.12,.62+Math.sin(b)*.1,.05);K.lathe(e[0],e[1]-.06,e[2],[[.1,0],[.09,.07],[.02,.12]],7,GOLD,M.metal,{cap:false})}K.lathe(c[0],c[1]-.05,c[2],[[.2,0],[.18,.12],[.03,.2]],10,GOLD,M.metal,{cap:false})}},q>0?3:6,(x,y)=>smooth(2.4,5.2,Math.abs(x))*.62);
  // arms: bare inside huge sleeves
  for(const q of[1,-1]){const U=q>0?3:6,F=U+1,H=U+2,f=q>0?9:10,th=q>0?11:12,x=q*SX,top=WY+SY;
    s.p(U,K=>robe(K,[[x,ey-.5,-.1,1.5,1.55],[x,ey+.7,0,1.6,1.65],[x,ey+2.6,0,1.62,1.68],[x,ey+4.6,0,1.7,1.75],[x,top+.1,0,1.45,1.5],[x,top+.6,0,.7,.7],[x,top+.7,0,.05,.05]],36,18,{k:11,amp:.2,top:.75,seed:q,drift:3.2}),F,(px,py)=>smooth(ey+1.1,ey-.7,py)*.75);
    // the opening of the sleeve hangs on the palm side
    s.p(F,K=>{robe(K,[[x,wy+.55,-1.35,2.5,3.1],[x,wy+1.0,-1.2,2.4,2.95],[x,wy+2.2,-.75,2.1,2.4],[x,wy+4.2,-.3,1.8,1.9],[x,ey+.4,0,1.5,1.5]],64,22,{k:13,amp:.16,top:.4,seed:q*1.7,band:.2,drift:1.6});
      K.loft([S1(x,wy+.6,-1.32,2.3,2.85),S1(x,wy+1.7,-.95,1.55,1.8),S1(x,wy+2.8,-.45,.9,.95)],24,0x1c0e12,M.cloth,{});
      K.lathe(x,wy-.05,0,[[.5,0],[.56,.5],[.7,2.0],[.86,3.6],[.8,5.2]],16,0x8c7759,M.bone,{cap:false})});
    s.p(F,K=>{for(let i=0;i<13;i++){const a=i/13*TAU;K.lathe(x+Math.cos(a)*.78,wy+.1,Math.sin(a)*.72,[[.02,0],[.15,.05],[.21,.19],[.15,.33],[.02,.38]],7,i?0x4a2a1c:GOLD,i?M.wood:M.metal,{cap:false})}});
    grip(s,q,wy,H,f,th)}
  // the head: a dead monk, lacquered and once gilded. chin at 0, crown at 4
  const HY=WY+NY,z=1.35,HP=[[0,.34,.42],[.3,.74,.86],[.8,1.08,1.16],[1.5,1.32,1.34],[2.2,1.46,1.46],[2.9,1.5,1.5],[3.5,1.34,1.38],[3.9,.9,.95],[4.05,.2,.2]];
  const hr=y=>{let i=0;while(i<HP.length-2&&y>HP[i+1][0])i++;const n=HP.length-1,A=HP[Math.max(0,i-1)],B=HP[i],C=HP[i+1],D=HP[Math.min(n,i+2)],f=clamp((y-B[0])/(C[0]-B[0]));const g=k=>.5*(2*B[k]+(C[k]-A[k])*f+(2*A[k]-5*B[k]+4*C[k]-D[k])*f*f+(3*B[k]-A[k]-3*C[k]+D[k])*f*f*f);return[g(1),g(2)]};
  const feat=(x,y)=>{const X=Math.abs(x);let d=0;d+=.44*Math.exp(-((x/(.13+.13*smooth(2.2,1.45,y)))**2))*smooth(2.62,1.55,y)*smooth(1.27,1.42,y)+.13*Math.exp(-((x/.13)**2))*smooth(1.5,2.4,y)*smooth(2.75,2.4,y);d+=.12*g2(X-.24,y-1.42,.12,.12);d-=.3*g2(X-.62,y-2.08,.42,.3);d+=.17*g2(X-.62,y-2.03,.32,.17);d+=.15*g2(X-.62,y-(2.52-.12*Math.abs(X-.6)),.6,.13);d+=.15*g2(X-.86,y-1.62,.32,.26);d-=.17*g2(X-.8,y-1.02,.3,.36);
    d+=.15*g2(x,y-1.0,.42,.085)+.17*g2(x,y-.8,.34,.09)-.1*g2(x,y-.9,.5,.035);d+=.16*g2(x,y-.36,.36,.24);d-=.035*Math.exp(-((x/.07)**2))*smooth(1.32,1.24,y)*smooth(1.05,1.12,y);return d};
  const face0=(a,y,o=0)=>{const r=hr(y),x=Math.sin(a)*r[0],c=Math.cos(a);return[x+Math.sin(a)*o,HY+y,z+c*(r[1]+o)+(c>0?feat(x,y)*Math.min(1,c*2.5):0)]};
  const WK=[];s.p(2,K=>{K.lathe(0,HY-.7,.75,[[1.0,0],[.86,.5],[.84,1.5]],18,SKIN,M.bone,{cap:false});
    const U2=u=>{const t=u*2-1;return PI*t*(.42+.58*t*t)},cr=(x,y)=>{const X=Math.abs(x);let k=0;for(const[yy,am]of[[2.92,1],[3.14,.8],[3.34,.55]])k+=am*Math.exp(-(((y-yy-.05*Math.cos(x*3.2)-.012*Math.sin(x*17+yy*9))/.022)**2))*smooth(1.0,.5,X);for(let i=0;i<4;i++){const an=-.55+i*.34,dx=X-1.0,dy=y-2.03,l=dx*Math.cos(an)+dy*Math.sin(an),w=-dx*Math.sin(an)+dy*Math.cos(an);k+=.8*Math.exp(-((w/.02)**2))*smooth(0,.06,l)*smooth(.42,.2,l)}{const t=clamp((1.75-y)/.95),xx=.27+.36*t+.06*Math.sin(t*3);k+=1.1*Math.exp(-(((X-xx)/.03)**2))*smooth(1.82,1.66,y)*smooth(.72,.92,y)}k+=.7*Math.exp(-(((y-1.76+.16*Math.exp(-(((X-.6)/.3)**2)))/.024)**2))*smooth(.3,.42,X)*smooth(1.0,.86,X);k+=.8*Math.exp(-(((X-.12-(y-2.5)*.1)/.02)**2))*smooth(2.42,2.5,y)*smooth(2.82,2.7,y);return k};
    surf(K,132,116,(u,v)=>{const a=U2(u),y=v*4.05,x=Math.sin(a)*hr(y)[0];return face0(a,y,Math.cos(a)>0?-.028*cr(x,y):0)},(u,v)=>{const a=U2(u),y=v*4.05,r=hr(y),x=Math.sin(a)*r[0],X=Math.abs(x);if(Math.cos(a)<0)return HS2;let k=.8+.6*clamp(feat(x,y)*1.6,-.8,.45);k-=.75*g2(X-.62,y-(1.95-.18*(X-.62)**2*4),.42,.035)+.7*g2(x,y-.9,.42,.03)+.4*g2(X-.62,y-2.24,.4,.07)+.5*Math.min(1,cr(x,y));{const f=Math.sin(x*5.1+Math.sin(y*3.7)*2.1)*Math.sin(y*4.3+Math.sin(x*4.1)*1.7),g=Math.abs(Math.sin(x*9+y*4+Math.sin(y*11)*.8)*Math.sin(y*8-x*5+Math.sin(x*13)*.7));k+=.13*f-.22*smooth(.07,.0,g)}k-=.3*smooth(.6,-.1,Math.cos(a));return mix3(HS2,HS,clamp(k))},M.bone,p=>[p[0],0,p[2]-z],1);
    for(const q of[1,-1]){K.loft([S1(q*1.36,HY+.1,z-.08,.05,.08),S1(q*1.4,HY+.3,z-.1,.13,.26),S1(q*1.42,HY+.65,z-.1,.13,.27),S1(q*1.42,HY+1.1,z-.12,.08,.2),S1(q*1.46,HY+1.6,z-.16,.07,.34),S1(q*1.5,HY+2.2,z-.2,.07,.46),S1(q*1.5,HY+2.6,z-.24,.05,.36),S1(q*1.48,HY+2.8,z-.26,.02,.1)],16,SKIN2,M.bone,{cap:3});K.tube([[q*1.46,HY+1.05,z-.0],[q*1.5,HY+1.5,z+.16],[q*1.5,HY+1.75,z+.05]],.07,6,SKIN,M.bone,{rf:t=>1-.5*t});K.tube([[q*1.42,HY+.75,z-.32],[q*1.5,HY+1.35,z-.44],[q*1.56,HY+2.0,z-.62],[q*1.56,HY+2.5,z-.52],[q*1.54,HY+2.78,z-.24],[q*1.52,HY+2.6,z+.08],[q*1.5,HY+2.2,z+.2]],.085,7,SKIN,M.bone,{rf:t=>.7+.5*Math.sin(t*PI)});K.lathe(q*1.42,HY-.02,z-.08,[[.02,0],[.17,.1],[.17,.24],[.02,.36]],9,GOLD,M.metal,{cap:false})}
    // what is under the wax
    for(const q of[1,-1]){const at=(x,y,o)=>{const p=face0(Math.asin(clamp(x/hr(y)[0],-.95,.95)),y);p[2]+=o;return p},lid=(t,s)=>{const c=Math.cos(t);return[q*.62+c*.34,2.03-.035*c*q*q+(s>0?.125*Math.sin(t)+.02*Math.sin(t)*c*-q:.095*Math.sin(t))]};
      // an old man's eyes: heavy lids, a pale ball, an amber ring with the morning in it
      surf(K,40,12,(u,v)=>{const a=u*TAU,r=Math.sqrt(v),s=Math.sin(a),e=lid(a,s),x=q*.62+(e[0]-q*.62)*r,y=2.03+(e[1]-2.03)*r;return at(x,y,.05+.055*(1-v))},(u,v)=>mix3(hex(0xe6d8b4),hex(0x8a6a4c),smooth(.35,1,v)),M.bone,p=>[p[0]*.6-q*.36,.1,1],1);
      surf(K,28,10,(u,v)=>{const a=u*TAU,r=v*.122,x=q*.62-q*.02+Math.cos(a)*r,y=2.028+Math.sin(a)*r;return at(x,Math.min(y,2.142),.112-.02*v*v)},(u,v)=>v<.4?hex(0x100805):v<.5?hex(0x6a3514):v<.86?mix3(hex(0xf0a840),hex(0xb8681e),.5+.5*Math.sin(u*TAU*13+v*9)):hex(0x3a1c0c),M.bone,p=>[p[0]*.6-q*.36,.1,1],1);
      surf(K,10,4,(u,v)=>{const a=u*TAU,r=v*.02;return at(q*.62-q*.02-.04+Math.cos(a)*r,2.075+Math.sin(a)*r,.122)},()=>hex(0xffe6b0),M.glow,()=>[0,0,1],1);
      for(const[s,w,o]of[[1,.055,.1],[-1,.038,.075]])K.tube(Array.from({length:9},(_,i)=>{const t=lerp(.02,PI-.02,i/8)*s,e=lid(t,s);return at(e[0],e[1]+(s>0?.02:-.012),o-.03+.03*Math.sin(Math.abs(t)))}),w,6,s>0?SKIN2:SKIN,M.bone,{rf:t=>.55+.5*Math.sin(t*PI)});
      K.tube(Array.from({length:8},(_,i)=>{const t=i/7,x=q*(.2+.86*t);return at(x,2.44+.17*Math.sin(t*2.5)-.1*t,.075)}),.045,5,0x2c1c12,M.bone,{rf:t=>.5+.9*Math.sin(Math.min(1,t*1.25)*PI*.8)})}
    // hair, tied and white
    robe(K,[[0,HY-.5,z-1.25,1.05,.5],[0,HY+.2,z-1.2,1.3,.75],[0,HY+1.2,z-1.1,1.45,.95],[0,HY+2.6,z-.75,1.56,1.05],[0,HY+3.4,z-.5,1.3,1.1]],40,8,{k:15,amp:.05});
    // the tray, and thirty candles
    K.lathe(0,HY+3.35,z-.12,[[1.35,0],[1.78,.12],[1.9,.35],[1.8,.44],[1.72,.36]],36,BRZ,M.metal,{});K.lathe(0,HY+3.6,z-.12,[[1.72,0],[1.93,.1],[1.86,.21],[1.5,.24]],40,WAX,M.bone,{cap:true});
    for(let i=0;i<31;i++){const a=i*2.39996,r=1.6*Math.sqrt((i+.15)/31),h=lerp(2.9,.75,Math.pow(r/1.6,1.3))*(.72+((i*37)%17)/34),w=.12+((i*13)%7)*.012,cx=Math.cos(a)*r,cz=z-.12+Math.sin(a)*r,y=HY+3.62;K.lathe(cx,y,cz,[[w*2.1,0],[w*1.35,.1],[w*1.05,.3],[w,h*.55],[w*.96,h-.05],[w*.8,h]],8,WAX,M.bone,{j:.07});for(let d=0;d<2;d++){const b=a+d*2.4+i,L=.25+((i*7+d*5)%9)*.07;K.tube([[cx+Math.cos(b)*w*.95,y+h-.02,cz+Math.sin(b)*w*.95],[cx+Math.cos(b)*w*1.08,y+h-L*.6,cz+Math.sin(b)*w*1.08],[cx+Math.cos(b)*w*1.05,y+h-L,cz+Math.sin(b)*w*1.05]],.035,5,WAX,M.bone,{rf:t=>.6+.8*t*t})}WK.push([cx,y+h+.06,cz])}
    // it has run over the edge and hangs there
    const edge=a=>{let L=.22;for(let i=0;i<19;i++){const c=i/19*TAU+.13*((i*7)%5),w=.075+((i*5)%4)*.018,d=angDiff(c,a);const front=Math.abs(angDiff(c,PI/2))<.75?.45:1;L=Math.max(L,.22+front*(.35+((i*11)%9)*.17)*Math.exp(-((d/w)**4)))}return L};
    surf(K,152,12,(u,v)=>{const a=u*TAU,L=edge(a),r=1.86+.05*Math.sin(v*PI)+.09*Math.exp(-(((v-.86)/.12)**2))*(L>.5?1:.4)-(v>.97?.12:0);return[Math.cos(a)*r,HY+3.8-(v<.1?v*.4:.04+L*v)*1,z-.12+Math.sin(a)*r]},(u,v)=>mix3(HW,HW2,.5*v),M.bone,p=>[p[0],0,p[2]-z+.12],1)});
  s.p(19,K=>{for(const[x,y,z]of WK)K.lathe(x,y,z,[[.03,0],[.1,.12],[.07,.28],[.005,.52]],7,0xffa030,M.glow,{cap:false,j:0})});
  // a man's face, and what it sits on
  {const nk=(b0,b1,y0)=>s.p(b0,K=>surf(K,26,30,(u,v)=>{const a=u*TAU,r=.93+.05*Math.cos(v*30*TAU/2);return[Math.cos(a)*r,y0+v*.15,.9+Math.sin(a)*r]},(u,v)=>{const j=Math.round(v*30),q=Math.sin(u*TAU)>.55;if(j%10===5)return HG;const s=(Math.round(u*26)+j)%2;return q?(j%2?hex(0x8c6a3a):hex(0x4a2e1c)):s?hex(0x8f2318):hex(0x3d0d0c)},M.plate,p=>[p[0],0,p[2]-.9],1),b1,(x,y)=>smooth(0,1,(y-y0)/.15));nk(1,18,HY-.15);nk(18,2,HY)}
  // wax over the eyes and down the cheeks. it goes in one piece
  const DR=[[-1.12,1.55,.12],[-.86,.62,.13],[-.6,1.42,.1],[-.36,.98,.1],[-.13,2.05,.08],[.1,1.78,.09],[.3,1.35,.1],[.5,.42,.12],[.76,1.2,.11],[1.0,.85,.13],[1.24,1.9,.12]];
  s.p(17,K=>{const low=a=>{let y=2.38-.5*Math.exp(-(((Math.abs(a)-.45)/.36)**4));for(const[c,b,w]of DR)y=Math.min(y,lerp(2.45,b,Math.exp(-(((a-c)/w)**4))));return y};
    surf(K,110,30,(u,v)=>{const a=lerp(-1.42,1.42,u),y0=low(a),y=lerp(3.72,y0,v),ed=smooth(0,.05,u)*smooth(1,.95,u);let o=.075+.06*smooth(2.4,1.2,y)*1+.05*Math.sin(a*23)*Math.sin(a*9)*smooth(3.6,2.4,y);o+=.1*Math.exp(-(((v-.93)/.06)**2))*smooth(2.4,1.7,y0);if(v>.985)o=-.04;const p=face0(a,y,o*ed);p[2]+=.2*g2(Math.abs(p[0])-.62,y-2.03,.42,.3)*ed+.03;return p},(u,v)=>mix3(HW,HW2,clamp(.15+.75*Math.pow(v,3)+.2*Math.sin(u*70)*v)),M.bone,p=>[p[0],0,p[2]-z+.4])});
  // a beard of the same wax: one sheet that ran off the chin and never reached the floor
  s.p(14,K=>{const D=[[-1.05,1.0,.12],[-.82,1.9,.13],[-.55,1.45,.1],[-.36,2.9,.13],[-.1,3.9,.15],[.16,2.5,.11],[.36,3.3,.13],[.6,1.6,.11],[.84,2.1,.12],[1.08,1.1,.12]];const len=a=>{let L=.62-.25*Math.abs(a);for(const[c,l,w]of D)L=Math.max(L,l*Math.exp(-(Math.abs((a-c)/w)**3)));return L};
    surf(K,130,30,(u,v)=>{const a=lerp(-1.3,1.3,u),L=len(a),l=L*v,k=1-.3*smooth(0,3.4,l),ed=smooth(.9,.99,v),rr=.99+.05*Math.sin(a*14+.6)*smooth(.05,.4,l)+.03*Math.sin(l*7+a*5)+.13*Math.exp(-(((l-L+.22)/.17)**2))-ed*.2;return[Math.sin(a)*rr*k,HY+.62-l,z-.02+Math.cos(a)*rr*1.12+.5*smooth(.2,1.1,l)+1.25*smooth(.7,2.6,l)*(.4+.6*Math.cos(a))+.5*smooth(2.2,4,l)]},(u,v)=>mix3(HW,HW2,clamp(.12+.22*Math.sin(u*57)+.5*v*v)),M.bone,p=>[p[0],0,p[2]-z+.1])});
  // the bell, and everyone's name on it
  const BZ=3.55,by=.12,prof=[[2.62,0],[2.86,.05],[2.88,.32],[2.62,.72],[2.42,1.5],[2.3,2.6],[2.2,3.7],[2.02,4.5],[1.66,5.1],[1.05,5.48],[.4,5.62]],rad=y=>{for(let i=1;i<prof.length;i++)if(y<=prof[i][1])return lerp(prof[i-1][0],prof[i][0],(y-prof[i-1][1])/(prof[i][1]-prof[i-1][1]));return .4};
  s.p(13,K=>{surf(K,72,34,(u,v)=>{const a=u*TAU,y=v*5.6,lip=smooth(.9,0,y),r=rad(y)+lip*.1*Math.cos(a*8);return[Math.cos(a)*r,by+y+(y<.05?-.16*Math.cos(a*8)*1:-.16*Math.cos(a*8)*lip),BZ+Math.sin(a)*r]},(u,v)=>{const q=.5+.5*Math.sin(u*TAU*3+v*9)*Math.sin(u*TAU*7-v*4);return mix3(hex(0x4a4630),hex(0x4d6655),clamp(q*q*1.3-.1))},M.metal,p=>[p[0],.2,p[2]-BZ],1);
    for(const[y,h]of[[1.02,.16],[3.42,.13],[3.62,.07],[4.3,.12]])K.lathe(0,by+y,BZ,[[rad(y)-.04,0],[rad(y+h*.3)+.11,h*.3],[rad(y+h*.7)+.11,h*.7],[rad(y+h)-.04,h]],52,0x8a6c36,M.metal,{cap:false});
    // nine rows of teats, as on the old bells
    for(let c=0;c<24;c++)for(let j=0;j<2;j++){const a=(c+.5*j)/24*TAU,y=3.86+j*.26,r=rad(y);K.at(Math.cos(a)*r,by+y,BZ+Math.sin(a)*r,PI/2-a,()=>K.lathe(0,-.07,.03,[[.02,0],[.085,.05],[.085,.1],[.02,.15]],7,0x9a7b40,M.metal,{cap:false}))}
    K.tube([[-.75,by+5.35,BZ],[-.7,by+6.1,BZ],[-.3,by+6.6,BZ],[.3,by+6.6,BZ],[.7,by+6.1,BZ],[.75,by+5.35,BZ]],.24,9,0x6e5228,M.metal);
    for(let c=0;c<24;c++){const a=c/24*TAU+.08;for(let j=0;j<11;j++){const y=1.34+j*.185;if((c*7+j*3)%13===0)continue;const r=rad(y)+.015,h=(c*31+j*17)%5,lit=h===0||h===3&&j<4;const C=lit?0xff9430:0x1c1712,m=lit?M.glow:M.metal;K.at(Math.cos(a)*r,by+y,BZ+Math.sin(a)*r,PI/2-a,()=>{const q=(c*5+j*11)%4,b=(x,y,w,h)=>K.quad([x-w/2,y,.02],[x+w/2,y,.02],[x+w/2,y+h,.02],[x-w/2,y+h,.02],hex(C),m);b(0,.03,.22,.03);if(q!==1)b(0,-.05,.17,.028);b(q>1?-.05:.03,-.07,.032,.15);if(q!==2)b(-.08,-.07,.028,.09);if(q!==0)b(.085,-.06,.028,.11)})}}
    // a paper slip for each time it was rung
    for(let i=0;i<9;i++){const a=i/9*TAU+.3;K.at(Math.cos(a)*2.4,by+3.42,BZ+Math.sin(a)*2.4,PI/2-a,()=>{K.box(0,-1.25,.05,.34,1.25,.02,0xe3d6ae,M.cloth,{j:.08});K.box(0,-1.0,.066,.05,.8,.01,0x7a2018,M.cloth,{j:0})})}});
  // the train of his robe, wound right round the hilltop
  s.p(16,K=>{for(const q of[1,-1]){const wd=t=>(1-.75*smooth(.7,1,t))*1.55;const mid=t=>{const a=PI-lerp(.36,2.68,t),r=lerp(14.2,14.75,Math.sin(t*PI))+.25*Math.sin(t*17+q);return[q*Math.sin(a)*r,-.75+.28*Math.sin(t*13+q*2)-.35*t,13.6+Math.cos(a)*r,q*Math.sin(a),Math.cos(a)]};
      const tw=(t,a)=>{const e=a*5+t*70*(1+.1*Math.sin(t*9))+1.2*Math.sin(t*23+a);return Math.pow(Math.abs(Math.cos(e*.5)),.6)};
      surf(K,40,170,(u,v)=>{const m=mid(v),a=u*TAU,r=wd(v)*(1+.16*(tw(v,a)-.7));return[m[0]+m[3]*Math.cos(a)*r,m[1]+Math.sin(a)*r,m[2]+m[4]*Math.cos(a)*r]},(u,v)=>{const h=tw(v,u*TAU),e=(u*TAU+v*24)%TAU;return e<.14?HG:e<.75?HB:e<.86?HG:mix3(HD,H3,smooth(.1,.75,h))},M.cloth,p=>{const l=hyp(p[0],p[2]-13.6),k=l-14.4;return[p[0]/l*k,p[1]+.8,(p[2]-13.6)/l*k]},1)}});
}};
// ---------- the skeleton. nothing here walks; two hands, a back, a neck, and a bell
const eq=(q,p,y,r)=>q.setFromEuler(EU.set(p,y,r,'YXZ')),EU=new T.Euler(),QA=new T.Quaternion(),QB=new T.Quaternion(),ID=new T.Quaternion(),tA=V3(),tB=V3(),tC=V3(),mm=new T.Matrix4(),X1=V3(),Y1=V3(),Z1=V3();
const face=(q,dir,front)=>{Y1.copy(dir).negate().normalize();Z1.copy(front).addScaledVector(Y1,-front.dot(Y1)).normalize();X1.crossVectors(Y1,Z1);mm.makeBasis(X1,Y1,Z1);return q.setFromRotationMatrix(mm)};
G.TitanRig=class extends G.Rig{
  constructor(mesh,dim,scale){super(mesh,dim,1);const wy=WY+SY-UL-FL,ey=WY+SY-UL,HY=WY+NY;
    this.bind=[[0,0,0],[0,WY,0],[0,HY,.9],[SX,WY+SY,0],[SX,ey,0],[SX,wy,0],[-SX,WY+SY,0],[-SX,ey,0],[-SX,wy,0],[SX,wy-1.9,.05],[-SX,wy-1.9,.05],[SX-.6,wy-.6,-.1],[-SX+.6,wy-.6,-.1],[0,6.1,3.55],[0,HY+.6,2.4],[0,0,0],[0,0,13.6],[0,HY+2,2.5],[0,HY,.9],[0,HY,.9]];
    // Two more joints per long finger, and the end of the thumb. Still fits the 39-bone material.
    for(const q of[1,-1])for(let j=0;j<5;j++)for(let m=0;m<(j===4?1:2);m++){
      const d=digits[j];this.bind.push([q*(SX-.9*d[3]-.11),wy-reach*d[m],j===4?-.29:m?-.044:.070])
    }
    while(this.pos.length<this.bind.length){this.pos.push(V3());this.q.push(new T.Quaternion());this.sc.push([1,1,1])}
    this.no=V3();this.nw=null;this.nb=V3();this.fl=0;this.flT=0;this.side=0;
    this.H=[1,-1].map(q=>({q,p:V3(q*3.3,3.4,5.2),to:V3(q*3.3,3.4,5.2),d:V3(-q*.8,-.2,.6),dt:V3(-q*.8,-.2,.6),f:V3(q*.6,.1,.75),ft:V3(q*.6,.1,.75),c:.5,ct:.5,k:5}));
    this.lean=[.1,0,0];this.leanT=[.1,0,0];this.lk=3;this.hd=[.32,0,0];this.hdT=[.32,0,0];this.hk=4;this.bell=[0,0,0,0];this.bellT=[0,0,0,0];this.bk=4;this.coil=-.5;this.coilT=-.5;this.wax=1;this.act=0;this.sw=V3();this.j=0}
  setPose(){}
  // send a hand somewhere: where the wrist ends, how long it takes, where the fingers point, where the knuckles look
  go(i,x,y,z,T0,{d,f,c,e=EASE.io,up=0}={}){const H=this.H[i];H.w={a:H.p.clone(),t:0,T:T0,e,up};H.to.set(x,y,z);if(d)H.dt.set(...d).normalize();if(f)H.ft.set(...f).normalize();if(c!=null)H.ct=c}
  head(x,y,z,T0,e=EASE.io){this.nw={a:this.no.clone(),b:V3(x,y,z),t:0,T:T0,e}}
  solve(x,y,z,yaw,vf,vs,dt){const P=this.pos,Q=this.q,h=Math.min(dt,.05);this.breath+=h;const br=Math.sin(this.breath*.9),b2=Math.sin(this.breath*.9-.7);
    for(let i=0;i<3;i++){this.lean[i]=damp(this.lean[i],this.leanT[i],this.lk,h);this.hd[i]=damp(this.hd[i],this.hdT[i],this.hk,h)}for(let i=0;i<4;i++)this.bell[i]=damp(this.bell[i],this.bellT[i],this.bk,h);this.coil=damp(this.coil,this.coilT,1.2,h);this.j=damp(this.j,0,9,h);const J=this.j*Math.sin(G.time*70);
    P[0].set(0,br*.03,0);Q[0].identity();eq(Q[1],this.lean[0]+br*.012,this.lean[1]+J*.02,this.lean[2]+J*.02);P[1].set(this.lean[1]*1.2,WY+br*.06,this.lean[0]*1.4);
    eq(Q[2],this.hd[0]-b2*.02+J*.05,this.hd[1]+J*.05,this.hd[2]);Q[2].premultiply(QA.copy(Q[1]).slerp(ID,.4));this.nb.set(0,NY,.9).applyQuaternion(Q[1]).add(P[1]);if(this.nw){const w=this.nw;w.t+=h;const u=clamp(w.t/w.T);this.no.lerpVectors(w.a,w.b,w.e(u));if(u>=1)this.nw=null}P[2].copy(this.nb).add(this.no);
    // the neck: a loose S between the shoulders and wherever the head has gone
    {const l=this.no.length();P[18].copy(this.nb).lerp(P[2],.5);P[18].y+=l*.16;P[18].z-=l*.12;P[18].x+=Math.sin(this.breath*.8)*l*.05+this.side*l*.12;Q[18].copy(Q[1]).slerp(Q[2],.5);this.fl=damp(this.fl,this.flT,3,h);P[19].set(0,-this.fl*.75,0).applyQuaternion(Q[2]).add(P[2]);Q[19].copy(Q[2])}
    // the beard hangs, whatever the head does
    P[14].set(0,.6,1.5).applyQuaternion(Q[2]).add(P[2]);QA.copy(Q[2]).slerp(ID,.72);Q[14].slerp(QA,1-Math.exp(-5*h));P[17].set(0,2,1.6).applyQuaternion(Q[2]).add(P[2]);Q[17].copy(Q[2]);this.sc[17][0]=this.sc[17][1]=this.sc[17][2]=this.wax;
    P[13].set(this.bell[0],6.1+this.bell[1]+br*.03,3.55+this.bell[2]);eq(Q[13],this.bell[3],0,0);P[16].set(0,this.coil+.1*Math.sin(this.breath*.6),13.6);eq(Q[16],0,Math.sin(this.breath*.23)*.02,0);
    for(let i=0;i<2;i++){const H=this.H[i],b=i?6:3,q=H.q;if(H.w){const w=H.w;w.t+=h;const u=clamp(w.t/w.T);H.p.lerpVectors(w.a,H.to,w.e(u));H.p.y+=w.up*Math.sin(u*PI);if(u>=1)H.w=null}else{H.p.x=damp(H.p.x,H.to.x,H.k,h);H.p.y=damp(H.p.y,H.to.y,H.k,h);H.p.z=damp(H.p.z,H.to.z,H.k,h)}const a=1-Math.exp(-Math.max(6,H.k)*h);H.d.lerp(H.dt,a);H.f.lerp(H.ft,a);H.c=damp(H.c,H.ct,Math.max(7,H.k),h);
      const S=P[b].set(q*SX,SY,.25).applyQuaternion(Q[1]).add(P[1]);tA.copy(H.p);const L=tA.distanceTo(S),st=clamp(L/((UL+FL)*.975),1,1.6);this.sc[b][1]=this.sc[b+1][1]=st;tB.set(q*.9,.55,-.35);this.two(b,S,tA,UL*st,FL*st,tB,-1);
      // the sleeve hangs down from the arm, so its open side looks at the ground
      {tB.copy(P[b+2]).sub(P[b+1]).normalize();tC.set(q*.35,1,.12);face(Q[b+1],tB,tC);tB.copy(P[b+1]).sub(P[b]).normalize();tC.set(q*.4,1,.1);face(Q[b],tB,tC)}
      face(Q[b+2],H.d,H.f);const f=9+i,t=11+i;P[f].set(0,-1.9,.05).applyQuaternion(Q[b+2]).add(P[b+2]);
      // On the bell the two hands overlap, the left fingertips reaching behind the right.
      const hold=smooth(.1,.5,H.c)*smooth(9,7,H.p.z);
      Q[f].copy(Q[b+2]).multiply(eq(QB,H.c+hold*(i?-.315:.125),0,.064*hold));P[t].set(-q*.6,-.6,-.1).applyQuaternion(Q[b+2]).add(P[b+2]);Q[t].copy(Q[b+2]).multiply(eq(QB,H.c*.5,0,-q*H.c*.35))
      for(let j=0;j<perHand;j++){
        const k=firstJoint+i*perHand+j,prev=j===8?t:j%2?k-1:f,l=this.bind[k],o=this.bind[prev];
        P[k].set(l[0]-o[0],l[1]-o[1],l[2]-o[2]).applyQuaternion(Q[prev]).add(P[prev]);
        Q[k].copy(Q[prev]).multiply(QB.setFromAxisAngle(XA,H.c*(j===8?.5:j%2?.27:.48)))
      }}
    P[15].copy(P[this.act===2?2:this.act===3?13:this.act?8:5]);Q[15].identity();this.wx=SEAT[0];this.wy=SEAT[1];this.wz=SEAT[2];this.yaw=0;this.upload()}
};
const XA=V3(1,0,0);
G.TITAN={SEAT};
}
