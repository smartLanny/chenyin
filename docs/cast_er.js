// 守闸二郎, keeper of the lock. White robe, breast of scales, green scarf, after design/cast/cy-er
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.94,PI2=PI/2,f=MO.er,EYE=18;
// plain washes of colour: the drawn weave of M.cloth would fight with the folds
const CL=M.skin,SKIN=0xc59b7e,HAIR=0x413d3a,ROBE=0xc0ab93,SHADE=0x93836f,SCALE=0xc4ae93,GOLD=0xc79c5e,TEAL=0x566a62,TEAL2=0x52655d,SCARF=0x74867b,CLOUD=0xc8c3a8,LINE=0xb9ab7c,IRON=0x4d4b42,BOOT=0x5a594d;
const bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),gilt=()=>[.75,0,1],dim3=(c,k)=>hex(c).map(x=>x*k),sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const cat=(a,b,c,e,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-e)*t*t+(3*b-a-3*c+e)*t*t*t);
const spl=(L,t)=>{const n=L.length-1,k=clamp(t)*n,i=Math.min(n-1,Math.floor(k)),u=k-i,g=j=>L[clamp(j,0,n)];return g(0).map((_,q)=>cat(g(i-1)[q],g(i)[q],g(i+1)[q],g(i+2)[q],u))};
// ---- the heavenly scarf: one long ribbon, held behind both shoulder guards, over his head in an arch and out behind his arms in two tails.
// half of it, from the tip of a tail to the top of the arch. place in cm-like sheet pixels (across, height on the sheet, behind him), then the way its width runs
const PX=.001461,HALF=[[462,1066,215,.85,.45,-.2],[418,1000,205,.6,.75,-.25],[368,945,190,.45,.85,-.3],[326,902,175,.8,.55,-.3],[322,852,160,.95,.1,-.45],[346,802,150,.95,.1,-.45],[320,752,140,.6,.75,-.3],[268,712,126,.5,.8,-.2],[220,672,118,.6,.75,-.1],[204,612,112,.9,.3,-.1],[205,545,110,1,.05,-.1],[186,480,118,.95,-.2,-.1],[208,428,150,.75,-.6,-.25],[258,372,205,.72,-.5,-.45],[294,312,265,.75,-.2,-.6],[302,250,318,.75,0,-.66],[284,188,345,.7,.2,-.68],[238,132,335,.6,.35,-.72],[170,88,290,.4,.45,-.8],[88,58,230,.15,.5,-.85],[0,46,196,0,.5,-.86]];
const HN=HALF.length-1,RN=HN*2+1,ROWS=Array.from({length:RN},(_,j)=>{const q=j<=HN?-1:1,k=j<=HN?j:RN-1-j,[x,y,z,a,b,c]=HALF[k],l=hyp(a,b,c);return{p:[q*x*PX,(1489-y)*PX,-z*PX],w:[q*a/l,b/l,c/l],q,k,
  // how free this place is, half its width, how far down it hangs from the hips and not from the chest
  f:Math.min(1,Math.abs(k-11)/9),hw:.0525*(k<3?[.10,.62,.92][k]:1.08)*[1,1,1,1,1,1,1,1,.85,.6,.5,.66,.9][k<13?k:0],lo:smooth(11,5,k)}});
const S0=V3(),S1=V3(),S2=V3(),S3=V3(),S4=V3(),S5=V3(),SQ=new THREE.Quaternion();let scarfMat=null;
// the pattern is woven in the shader: a pale border and curls of cloud, mirrored about the top of the arch. rows of the ribbon are its measure
const mkScarf=()=>{if(!scarfMat){const m=scarfMat=G.wornMat();m.fragmentShader=m.fragmentShader.replace(/vec2 uv=a\.y>\.6[^;]*;/,'vec2 uv=vT.xy*vec2(.1,3.9);').replace('void main(){',`float curlS(vec2 p,float R,float s){p.x*=s;float r=length(p)/R;if(r>1.)return 0.;float a=atan(p.y,p.x)/6.2831853,f=abs(fract(a-r*1.55+.30)-.5);return smoothstep(.20,.26,f)*smoothstep(1.,.93,r)+smoothstep(.20,.14,r);}
float horn(vec2 p,vec2 a,vec2 b,float w,float bend){vec2 d=b-a;float l=dot(d,d),t=clamp(dot(p-a,d)/l,0.,1.);vec2 n=vec2(-d.y,d.x)/sqrt(l);float e=length(p-a-d*t-n*bend*sin(t*3.1416)),k=w*sin(3.1416*pow(1.-t,.6)*.55+.05);return smoothstep(k,k*.75,e);}
float cloudS(vec2 p,float s,float z){p/=z;p.x*=s;return max(max(curlS(p,.030,1.),curlS(p-vec2(.024,.046),.019,-1.)),max(horn(p,vec2(-.022,-.016),vec2(.026,-.085),.010,-.012),horn(p,vec2(.004,-.028),vec2(.036,-.062),.007,-.007)));}
void main(){`).replace('float ao=vL.a;',`float ao=vL.a;{float row=vT.y*${RN-1}.;float side=row>${HN}.?-1.:1.;row=min(row,${RN-1}.-row);vec2 q=vec2((vT.x-.5)*.105*side,0.);float c=0.;
#define CL(R,S,Z) q.y=(row-R)*.098;c=max(c,cloudS(q,S,Z));
CL(2.4,1.,1.25) CL(12.8,1.,1.15) CL(15.2,-1.,1.3) CL(17.2,1.,1.2)
float e=abs(vT.x-.5);c*=smoothstep(.46,.43,e);alb=mix(alb,vec3(.56,.50,.36),c*.86);alb=mix(alb,vec3(.42,.31,.14),smoothstep(.435,.455,e));}`)}return scarfMat};
G.hook('warm',w=>w.cloth(mkScarf()),'*');
class Scarf extends G.cloth.Drape{
  constructor(r,o){const U=[],V=[],C=3,A=hex(0x7b9c8b),nr=100;for(let i=0;i<=8;i++)U.push(i/8);for(let j=0;j<=nr;j++)V.push(j/nr);
    super(r,o,{C,R:RN,U,V,th:.003,x0:0,xw:1,soft:.35,ao:[.95,3],fold(u,v){return[Math.sin(u*PI),.010*Math.sin(v*31)]},col:(i,j,u,v,f,L)=>A.map(x=>x*(L?.74:1))});
    this.mesh.material=this.mesh.children[0].material=mkScarf();this.cp=new Float32Array(RN*3);this.cv=new Float32Array(RN*3);this.tg=new Float32Array(RN*3)}
  step(dt){const r=this.r,p=this.p,cp=this.cp,cv=this.cv,S=r.s,D=Math.min(dt,.04),c1=r.hm.c[1],fresh=!this.init||hyp(cp[33]-r.wx,cp[35]-r.wz)>3*S;this.init=true;this.t+=dt;const t=this.t;
    // the frame of the chest, and one that only turns with it and stays upright
    S0.set(0,0,1).applyQuaternion(r.q[1]);SQ.setFromAxisAngle(S1.set(0,1,0),Math.atan2(S0.x,S0.z));S0.set(0,1,0).applyQuaternion(r.q[1]);const up=smooth(.2,.75,S0.y);
    const cy=Math.cos(r.yaw),sy=Math.sin(r.yaw),q1=r.pos[1],turn=v=>v.set(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);
    for(let j=0;j<RN;j++){const o=ROWS[j],k=j*3,m=o.lo*up;
      r.world(1,o.p[0],o.p[1]-c1[1],o.p[2]-c1[2],S1);if(m>0){S2.set(o.p[0],o.p[1]-c1[1],o.p[2]-c1[2]).applyQuaternion(SQ).add(q1).multiplyScalar(S);turn(S2).add(S3.set(r.wx,r.wy,r.wz));S1.lerp(S2,m)}
      // it breathes: a slow wave that runs from the shoulders to its ends and to the top
      const a=t*1.35-Math.abs(o.k-11)*.42+(o.q>0?.9:0),w=o.f*S;S1.x+=Math.sin(a*.9+1)*.022*w;S1.y+=Math.sin(a)*.030*w;S1.z+=Math.cos(a*1.15)*.026*w;
      // a spring to its place, slacker the farther from the shoulder
      const K=lerp(420,62,o.f),B0=lerp(38,8.5,o.f),mx=(.004+.24*o.f)*S;
      for(let n=0;n<3;n++){const g=S1.getComponent(n);if(fresh||o.f<.05){cp[k+n]=g;cv[k+n]=0;continue}cv[k+n]=(cv[k+n]+(g-cp[k+n])*K*D)/(1+B0*D);cp[k+n]+=cv[k+n]*D}
      this.tg[k]=S1.x;this.tg[k+1]=S1.y;this.tg[k+2]=S1.z;const dx=cp[k]-S1.x,dy=cp[k+1]-S1.y,dz=cp[k+2]-S1.z,l=hyp(dx,dy,dz);if(l>mx){const g=mx/l;cp[k]=S1.x+dx*g;cp[k+1]=S1.y+dy*g;cp[k+2]=S1.z+dz*g;for(let n=0;n<3;n++)cv[k+n]*=.8}}
    // off the head, the trunk, the arms and the shaft of the weapon
    const off=(a,b,R1,j0,j1)=>{S4.copy(b).sub(a);const l2=S4.lengthSq();for(let j=j0;j<j1;j++){const k=j*3;if(ROWS[j].f<.05)continue;S5.set(cp[k]-a.x,cp[k+1]-a.y,cp[k+2]-a.z);S5.addScaledVector(S4,-clamp(S5.dot(S4)/l2));const l=S5.length();if(l<R1&&l>1e-4){const g=(R1/l-1);cp[k]+=S5.x*g;cp[k+1]+=S5.y*g;cp[k+2]+=S5.z*g}}};
    r.world(2,0,-.02,0,S2);r.world(2,0,.24,0,S3);off(S2,S3,.205*S,12,RN-12);
    r.world(0,0,-.25,0,S2);r.world(1,0,.02,0,S3);off(S2,S3,.235*S,0,10);off(S2,S3,.235*S,RN-10,RN);
    for(const[a,b]of[[3,4],[4,5],[6,7],[7,8]]){r.world(a,0,0,0,S2);r.world(b,0,0,0,S3);if(a%3)S3.lerp(S2,-.45);off(S2,S3,.115*S,0,10);off(S2,S3,.115*S,RN-10,RN)}
    r.world(15,0,-.95,0,S2);r.world(15,0,1.65,0,S3);off(S2,S3,.10*S,0,RN);
    const y0=r.wy+.05*S;for(let j=0;j<RN;j++)if(cp[j*3+1]<y0)cp[j*3+1]=y0;
    // a place that was pushed takes its neighbours along, so that no corner stands up
    const tg=this.tg;for(let g=0;g<2;g++)for(let j=1;j<RN-1;j++){if(ROWS[j].f<.05)continue;for(let n=0;n<3;n++){const k=j*3+n,d=cp[k]-tg[k];cp[k]+=((cp[k-3]-tg[k-3]+cp[k+3]-tg[k+3])/2-d)*.45}}
    // the width lies across its run
    for(let j=0;j<RN;j++){const o=ROWS[j],k=j*3,a=Math.max(0,j-1)*3,b=Math.min(RN-1,j+1)*3;S1.set(cp[b]-cp[a],cp[b+1]-cp[a+1],cp[b+2]-cp[a+2]).normalize();
      S2.set(...o.w);S2.applyQuaternion(SQ);turn(S2);const e=Math.sin(t*1.1-o.k*.5+(o.q>0?1:0))*.16*o.f;S3.copy(S1).cross(S2);S2.addScaledVector(S3,e);S2.addScaledVector(S1,-S2.dot(S1)).normalize().multiplyScalar(o.hw*S);
      for(let i=0;i<3;i++){const g=(i-1);p[(j*3+i)*3]=cp[k]+S2.x*g;p[(j*3+i)*3+1]=cp[k+1]+S2.y*g;p[(j*3+i)*3+2]=cp[k+2]+S2.z*g}}
    this.draw()}
}
// eight bones more carry the skirts
const FR=19,BK=20,TL=21,TR=22,SL=23,SR=24,WL=25,WR=26,NB=29;
f.dim=G.bodyDim('er',H);f.peel=0;f.cape=[{cls:Scarf,w:.1,h:3.9}];f.bones=NB;f.idle=G.calm(G.IDLE.san,{fw:-.12,y:0});
const i2=u=>u===.5?1.12:.86;
f.mk=function(s){const h=G.hum(s),P=h.o,c=P.c,L=h.L,U=h.U,d=P.dim,ey=c[4][1],hy=c[5][1];
  // ---- helpers
  // skirts follow the thigh, and below the knee the shin, so that no calf comes through; the middle stays with the hips
  const w0=p=>{const y=p[1],l=p[0]>0,x=smooth(0,.125,Math.abs(p[0])),k=x*smooth(d.hip+.09,d.hip-.17,y);return p[2]<-.012*H?[BK,l?WL:WR,k*.86]:y>.30*H?[FR,l?TL:TR,k*.94]:[FR,l?SL:SR,x*lerp(.94,.86,smooth(.30*H,.16*H,y))]};
  // angles that share the way round evenly
  const share=(at,a0,a1,n)=>{const A=[a0],D=[0];let p=at(a0);for(let i=1;i<=120;i++){const a=lerp(a0,a1,i/120),q=at(a);D.push(D[i-1]+hyp(q[0]-p[0],q[2]-p[2]));A.push(a);p=q}const r=[];for(let k=0,i=0;k<=n;k++){const t=D[120]*k/n;while(i<119&&D[i+1]<t)i++;r.push(lerp(A[i],A[i+1],clamp((t-D[i])/(D[i+1]-D[i]||1))))}return r};
  // a point lifted off a surface at(u,v); s: which side is out
  const lift=(at,s)=>(u,v,e)=>{const g=.012,p=at(u,v),a=sub3(at(Math.min(1,u+g),v),at(Math.max(0,u-g),v)),b=sub3(at(u,Math.min(1,v+g)),at(u,Math.max(0,v-g))),n=nz(cross(a,b));return[p[0]+n[0]*e*s,p[1]+n[1]*e*s,p[2]+n[2]*e*s]};
  const wire=(P,w,o={})=>h.lock(P,typeof w==='function'?w:()=>w,{c:GOLD,mat:M.metal,uv:gilt,d:1,m:4,n:P.length-1,...o});
  // a row of scales, each with a gilt edge. at(a,y,e): the surface they lie on; A: the angles between them
  const TIP=[[-1,.50],[-.70,.87],[0,1],[.70,.87],[1,.50]],EDGE=[[-1,.18],...TIP.slice(1,4),[1,.18]];
  const scales=(at,A,y0,y1,o={})=>{const w=(y0-y1),g=o.g??.13;for(let i=0;i<A.length-1;i++){const m=(A[i]+A[i+1])/2,r=(A[i+1]-A[i])/2,k=.93+.12*hash2(i*3+1,y0*97|0),e=t=>lerp(.0005,o.e??.0075,t),fl=o.flip!==false;
      h.grid(4,1,(u,v,x)=>{const[q,t]=TIP[x],T=v?t*.97:0;return at(m+q*r*.98,y0-w*T,e(T))},{flip:fl,c:(u,v)=>dim3(SCALE,k*(v?1.03:.80)),mat:M.skin,bone:o.bone});
      h.grid(4,1,(u,v,x)=>{const[q,t]=EDGE[x],T=v?t:Math.max(0,t-(t>.99?.17:.10)),Q=v?q:q*(1-g*(Math.abs(q)>.5?1:0));return at(m+Q*r,y0-w*T,e(T)+(v?.0012:.0024))},{flip:fl,c:dim3(0xa8813f,k),mat:M.skin,bone:o.bone})}};
  // half axes of the skirts at a height: across, forward, back
  const K=[[.665,.079,.060,.058],[.613,.0835,.064,.062],[.56,.096,.070,.067],[.50,.106,.0745,.071],[.455,.114,.079,.0755],[.384,.126,.087,.083],[.313,.139,.094,.0905],[.25,.147,.0975,.096],[.16,.155,.100,.1005]];
  const ax=(y,k)=>{const t=y/H;let i=0;while(i<K.length-2&&t<K[i+1][0])i++;return lerp(K[i][k],K[i+1][k],(K[i][0]-t)/(K[i][0]-K[i+1][0]))*H},S=(a,y,e)=>{const x=Math.cos(a),z=Math.sin(a);return[x*(ax(y,1)+e),y,z*(ax(y,z>0?2:3)+e)-.002]};
  // lines drawn on the body seen from in front: shares of the height across and up
  const on=(x,y,e)=>{let a=0;while(a<1.45&&(h.R(1,y*H,PI2-Math.sign(x)*a)+.006)*Math.sin(a)<Math.abs(x)*H)a+=.01;return[PI2-Math.sign(x)*a,y*H,e]};
  const turn=Z=>{for(let i=1;i<Z.length;i++)while(Z[i][0]<Z[i-1][0]-.2)Z[i][0]+=TAU;return Z};
  const bt=h.wt(1,{});
  // ---- skin that shows, and the head
  const ln=h.hairline({K:[[-.2,-.060],[-.045,-.062],[-.030,-.050],[-.0165,-.036],[-.0135,-.010],[-.008,.0075],[0,.0125],[.010,.009],[.0155,-.002],[.0195,-.019],[.0235,-.023],[.0265,-.004],[.032,.008],[.038,.018],[.043,.029],[.047,.040],[.055,.0455],[.09,.0435]],peak:.0035}),bun=[0,L.eye[1]+.071*U,L.ear[2]-.0135*U];
  const ear=v=>Math.abs(v.r[0])<L.skull*.9?-U:(1-hyp((v.r[2]-L.ear[2]+.000*U)/(.0125*U),(v.r[1]-L.eye[1]+.007*U)/(.0195*U)))*.012*U;
  h.cut('rest',{keep:v=>v.arm>.35?1.02-v.y:-1,c:SKIN,mat:M.skin,ao:.92});
  h.head(SKIN,{face:'er',neck:.829*H,tint:h.shade(ln),keep:v=>Math.max(.010*U-ln(v),ear(v))});h.hands(SKIN,{L:'r',R:'g'});
  // ---- boots: dark leather with gilt seams
  const lz=c[11][2],bt0=.1245*H,toe=v=>smooth(lz+.10,lz+.20,v.z);
  const bootE=(y,a)=>.007+.0025*Math.sin(y*66+Math.sin(a+1)*2.4)*smooth(.05,.09,y)*smooth(bt0,bt0-.05,y);
  h.cut('shell',{keep:v=>v.arm>.4?-1:bt0-v.y,c:v=>dim3(BOOT,1.02-.14*bump(v.y,.082,.012)),off:v=>bootE(v.y,v.a)+.006*toe(v)*smooth(0,.02,v.y),mat:M.skin});
  h.cut('shell',{keep:v=>v.arm>.4?-1:.0185-v.y,c:v=>v.y>.011&&v.ny<.5?hex(0xa8813f):hex(0x3f3932),off:v=>.0145+.003*toe(v),mat:M.skin});
  // how high the boot reaches over a place on the foot
  const sv=P.sv,[va,ve]=h.d.J.vr.shell,topAt=(x,z)=>{let m=0;for(let i=va;i<ve;i++){const y=sv[i*3+1];if(y<.16&&y>m&&hyp(sv[i*3]-x,sv[i*3+2]-z)<.013)m=y}return m};
  for(const q of[1,-1]){const X=c[9][0],b=q>0?[B.sL,B.oL,0]:[B.sR,B.oR,0],lg=q>0?9:12,ft=p=>[b[0],b[1],smooth(.12,.07,p[1])];
    h.wrap(lg,[[bt0+.006,.004],[bt0+.004,.0125],[bt0-.010,.0125],[bt0-.012,.004]],{seg:18,c:GOLD,mat:M.metal,uv:gilt});
    const F=[];for(let i=0;i<=5;i++){const y=lerp(bt0-.01,.115,i/5);const p=h.P(lg,y,PI2,bootE(y,PI2)+.002);F.push(p)}
    const z0=lz+.045,z1=lz+.125;for(let i=0;i<=5;i++){const z=lerp(z0,z1,i/5);F.push([q*(X+.006*i/5),topAt(X+.006*i/5,z)+.010,z])}for(let g=0;g<2;g++)for(let i=4;i<F.length-1;i++)F[i]=F[i].map((x,k)=>(F[i-1][k]+2*x+F[i+1][k])/4);
    wire(F,.0036,{d:.5,mat:M.skin,uv:null,up:(v,p)=>nz([0,.5,1]),bone:ft});
    // the welt: a gilt line round the sole
    {const cz=lz+.055,rd=[];for(let k=0;k<26;k++){const a=k/26*TAU;let m=0;for(let i=va;i<ve;i++){if(sv[i*3+1]>.045)continue;const x=sv[i*3]-X,z=sv[i*3+2]-cz,l=hyp(x,z);if(l<.3&&Math.abs(angDiff(a,Math.atan2(z,x)))<.14)m=Math.max(m,l)}rd.push(m)}
      wire(Array.from({length:27},(_,k)=>{const a=k/26*TAU,r=Math.max(rd[k%26],(rd[(k+25)%26]+rd[(k+1)%26])/2)+.0145;return[q*(X+Math.cos(a)*r),.021,cz+Math.sin(a)*r]}),.0036,{mat:M.skin,uv:null,m:3,up:[0,1,0],bone:q>0?B.oL:B.oR})}
    const G1=[];for(let i=0;i<=10;i++){const t=i/5-1,x=X+.006+t*.046,z=z1+.004-.030*t*t;G1.push([q*x,Math.max(.022,topAt(x,z)+.011),z])}wire(G1,.0036,{d:.5,mat:M.skin,uv:null,up:[0,1,.4],bone:ft})}
  // ---- trousers, bloused over the boots
  h.cut('shell',{mat:CL,keep:v=>v.arm>.4?-1:Math.min(.215*H-v.y,v.y-.121*H),c:v=>dim3(ROBE,.98-.16*smooth(.2,-.9,Math.sin(v.y*58+Math.sin(v.a*1.5+1)*3))),off:v=>{const y=v.y/H,k=smooth(.121,.137,y)*smooth(.26,.175,y);return .006+.034*k*(.85+.15*Math.sin(v.a*2+.5))+k*.007*Math.sin(v.y*58+Math.sin(v.a*1.5+1)*3)}});
  // ---- the robe: what is seen of it over and under the armour, and the wide sleeves
  h.cut('shell',{mat:CL,keep:v=>v.arm>.5?1.235-v.s:Math.max(Math.min(v.y-.742*H,(v.z>.01?Math.min(.866*H,.811*H+Math.abs(v.x)*1.3):.866*H)-v.y),Math.min(v.y-.640*H,.700*H-v.y)),sub:1,where:v=>v.arm>.4&&v.s>.72,c:v=>dim3(ROBE,1-.30*(v.arm>.5?.8*smooth(1.10,1.23,v.s)+1.0*smooth(.3,-.9,Math.sin(v.s*17+Math.sin(v.a+.4)*2.2))*smooth(.5,.9,v.s):0)),
    off:v=>{if(v.arm<.5)return .006-.011*smooth(.812*H,.796*H,v.y);const s=v.s,a=v.a,k=smooth(.35,.95,s)*smooth(1.25,1.12,s);return -.003+.012*smooth(.15,.40,s)+.013*k+.007*bump(s,1.12,.07)+.009*Math.sin(s*17+Math.sin(a+.4)*2.2)*k*(.65+.35*Math.cos(a-1.2))+.005*Math.sin(a*3+s*8)*k}});
  // ---- bracers: dark leather, gilt rims, a line of cloud
  for(const q of[3,6]){const y0=.6165*H,y1=.5150*H,E=v=>lerp(.0115,.0065,smooth(0,.8,v));
    h.wrap(q,[[y0,.004],[y0-.002,.0125],[lerp(y0,y1,.35),.010],[lerp(y0,y1,.8),.0068],[y1,.0065]],{seg:18,fine:1,c:IRON,mat:M.skin,ao:(u,v)=>.88+.12*v});
    for(const[y,w,e]of[[y0-.003,.0062,.0165],[y1+.027,.0042,.0110],[y1+.004,.0070,.0120]])h.wrap(q,[[y+w,e-.006],[y+w*.5,e],[y-w*.5,e],[y-w,e-.006]],{seg:18,c:GOLD,mat:M.metal,uv:gilt});
    // the figure, on the outer and the front side
    const sd=q>4?-1:1,at=(a,t)=>h.P(q,lerp(y0,y1,t),a,E(t)+.0025),Z=[[[-.95,.62],[-.78,.52],[-.80,.36],[-.52,.26],[-.30,.30],[-.12,.20],[.18,.16],[.40,.27],[.42,.42],[.66,.50],[.74,.66],[.62,.76]],[[-.45,.84],[-.50,.68],[-.24,.58],[.02,.64],[.08,.78],[-.06,.84]]];
    for(const L0 of Z)for(const m of[.9,3.3]){const L1=L0.map(([a,t])=>at(sd>0?m-1.0+a*.95:PI-(m-1.0+a*.95),t));wire(L1,.0030,{d:.5,m:3,n:Math.round(L1.length*1.4),mat:M.skin,uv:null,up:(v,p)=>nz([p[0]-sd*c[3][0],0,p[2]-c[3][2]]),bone:h.wt(q,{})})}}
  // ---- breast and back of scales
  const T=(a,y,e)=>h.P(1,y,a,.013+e),wS=.0174*H,yb=y=>y*H,HW=[[.8094,.067],[.79,.068],[.765,.076],[.742,.086],[.66,.088]],hwAt=y=>{let i=0;const t=y/H;while(i<HW.length-2&&t<HW[i+1][0])i++;return lerp(HW[i][1],HW[i+1][1],clamp((HW[i][0]-t)/(HW[i][0]-HW[i+1][0])))*H};
  const lim=(m,y,w)=>{let a=0;while(a<1.5&&Math.abs(T(m-a,y,0)[0])<w)a+=.012;return a};
  {const Y=[];for(let y=.8000;y>.669;y-=.0150)Y.push(y);Y.forEach((y,r)=>{const y0=yb(y),y1=yb(y-.0240),ym=(y0+y1)/2;for(const m of[PI2,PI*1.5]){if(m>3&&y>.79)continue;const w=lim(m,ym,hwAt(ym)),l=2*hwAt(ym)*1.10,n=Math.round(l/wS/2)*2+(r&1),A=share(a=>T(a,ym,0),m-w,m+w,n);scales(T,A,y0,y1,{bone:bt})}});
    h.grid(28,5,(u,v)=>{const a=u*TAU,y=lerp((.800-.064*smooth(.064*H,.080*H,Math.abs(T(a,.77*H,0)[0])))*H,.660*H,v);return T(a,y,-.0005)},{close:true,flip:true,c:dim3(SCALE,.80),mat:M.skin,bone:bt});
    // the edge at the top
    for(const m of[PI2,PI*1.5]){const y0=yb(.8094),y1=yb(.7962),w=lim(m,yb(.80),hwAt(yb(.80)));h.grid(16,1,(u,v)=>T(m-w+u*2*w,lerp(y0,y1,v),.0130),{flip:true,c:SCALE,mat:M.skin,bone:bt});for(const y of[y0,y1])wire(Array.from({length:13},(_,i)=>T(m-w+i/12*2*w,y,.0140)),.0042,{m:3,c:0xb0853f,mat:M.skin,uv:null,up:(v,p)=>nz([p[0],0,p[2]*1.8]),bone:bt});
    }}
  // ---- collars: linen, then the green one, his left over his right
  const col=(x0,y0,xs,ys,yk,w,cc,e,up=0)=>{const Z=[on(x0,y0,up-.013)],n=5;for(let i=1;i<=n;i++){const t=i/n;Z.push(on(lerp(x0,-xs,t),lerp(y0,ys,Math.pow(t,1.15)),up))}Z.push([PI*1.22,lerp(ys,yk,.6)*H,0],[PI*1.5,yk*H,0],[PI*1.78,lerp(ys,yk,.6)*H,0]);for(let i=n;i>=0;i--){const t=i/n;Z.push(on(lerp(-x0,xs,t),lerp(y0,ys,Math.pow(t,1.15)),up+.004))}Z[Z.length-1][2]-=.026;Z[Z.length-2][2]-=.006;h.strap(1,turn(Z),w,{e,c:cc,mat:CL,th:.005,n:40,m:2,bone:B.ch})};
  col(.018,.8120,.032,.877,.884,.0185,ROBE,.0095);col(.0185,.8135,.043,.873,.876,.0195,TEAL,.0125,.001);
  // ---- the pleated robe below the belt, slit behind
  const PH=[-1,-.15,.45,.85,1],PC=[.60,.90,1,1.03,1.02];
  {const n=18,nu=n*5,gap=y=>0,hem=a=>(.186+.007*Math.sin(a*2+2.2))*H;
    h.grid(nu,7,(u,v,i)=>{const w=u+(.10*Math.sin(u*TAU*3)+.06*Math.sin(u*TAU*7+1))/n*2*Math.sin(u*PI),y=lerp(.628*H,hem(w*TAU)-.004*PH[i%5]*H,Math.pow(v,.92)),g=gap(y)/ax(y,1),a=lerp(-PI2+g,PI*1.5-g,w);return S(a,y,-.012*smooth(.5,.1,v)+(.001+.0125*smooth(.05,.75,v))*PH[i%5])},{flip:true,th:.004,mat:CL,c:(u,v)=>dim3(ROBE,lerp(1,PC[Math.round(u*nu)%5],smooth(0,.25,v))),cb:SHADE,bone:w0});
  }
  // ---- the short robe over it, its front drawn across to a point
  {const a0=-PI2,a1=PI*1.5,n=14,hem=a=>(.524+.007*Math.sin(a*5+1)+.005*Math.sin(a*11))*H;
    h.grid(n*4,5,(u,v,i)=>{const a=lerp(a0,a1,u+.12*Math.sin(u*9)/n),y=lerp(.622*H,hem(a)-.004*PH[i%4]*H,v);return S(a,y,-.004*smooth(.2,0,v)+.010+.009*v*v+(.0015+.0095*smooth(.1,1,v))*PH[i%4])},{flip:true,th:.004,mat:CL,c:(u,v)=>dim3(ROBE,(v>.99?.72:1.04)*lerp(1,PC[Math.round(u*n*4)%4],.35+.65*v)),cb:SHADE,bone:w0});
    // the cloth drawn across: folds run from his left hip to its lower edge
    const OL=[[-.060,.622],[-.058,.565],[-.052,.512],[-.030,.485],[-.008,.452],[.013,.4275],[.034,.4435],[.056,.4605],[.0735,.4760],[.0795,.530],[.0815,.590]],m=6;
    h.grid(m*4,6,(u,v,i)=>{const o=spl(OL,u+.22*Math.sin(u*9+.5)/m),t=.06+.94*v,x=lerp(.078,o[0],t)*H,y=lerp(.620,o[1]-(v>.9?.003*PH[i%4]:0),t)*H,cx=clamp(x/ax(y,1),-.98,.98),z=S(Math.atan2(Math.sqrt(1-cx*cx),cx),y,.028)[2];return[x,y,z+(.001+.0075*smooth(0,.6,v))*PH[i%4]]},
      {flip:true,mat:CL,c:(u,v)=>dim3(ROBE,(v>.99?.80:1.06)*lerp(1,PC[Math.round(u*m*4)%4],.25+.6*v)),bone:p=>w0([p[0]*.45,p[1],p[2]])})}
  // ---- the sash: three turns, a flap, two long ends
  {const fold=(u,v)=>Math.abs(Math.sin(v*PI*3+Math.sin(u*TAU*2+.6)*.75));
    const SR=[[.668,.006],[.666,.013],[.657,.0175],[.647,.0165],[.636,.019],[.625,.0185],[.614,.0215],[.606,.020],[.604,.008]];
    h.grid(32,13,(u,v)=>{const a=u*TAU,r=spl(SR,v),y=r[0]*H,e=r[1]+.0085*(fold(u,v)-.3),p=h.P(1,y,a,e),q=S(a,y,e-.004);return hyp(p[0],p[2])>hyp(q[0],q[2])?p:q},{close:true,flip:true,mat:CL,c:(u,v)=>dim3(TEAL,.60+.52*fold(u,v)),bone:bt});
    const zs=y=>S(PI2,Math.min(y,.62*H),0)[2],flap=(Q,o)=>h.grid(o.nu||6,o.nv||6,(u,v)=>{const a=spl(Q[0],v),b=spl(Q[1],v),x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u),z=lerp(a[2],b[2],u);return[x*H,y*H,zs(y*H)+(z+(o.f||.005)*Math.sin(u*PI*(o.w||2)+(o.p||0)+v*1.2)*smooth(0,.3,v))*1]},{flip:false,th:.0045,mat:CL,c:(u,v)=>dim3(TEAL2,(o.k||1)*(1.08-.10*v)*(.86+.18*Math.sin(u*PI*(o.w||2)+(o.p||0)+v*1.2))),cb:0x3c5148,bone:p=>w0([-.02,p[1],p[2]])});
    // the ends first, the flap over them
    flap([[[-.040,.632,.024],[-.057,.56,.032],[-.063,.49,.037],[-.0625,.4175,.040]],[[-.010,.632,.024],[-.016,.56,.034],[-.020,.49,.038],[-.021,.4125,.042]]],{nv:9,w:2.4,p:.6,f:.007,k:.93});
    flap([[[-.034,.632,.034],[-.046,.55,.042],[-.044,.46,.046],[-.0425,.357,.050]],[[-.006,.632,.034],[-.012,.55,.044],[-.010,.46,.048],[-.0045,.374,.052]]],{nv:11,w:2.0,p:2.4,f:.008});
    flap([[[-.0425,.357,.050],[-.034,.345,.056],[-.0125,.3275,.060]],[[-.0045,.374,.052],[-.0065,.350,.060],[-.0100,.3265,.062]]],{nv:3,w:1,f:.002,k:.8});
    flap([[[-.036,.664,.012],[-.046,.638,.030],[-.056,.615,.042],[-.0625,.5975,.044]],[[-.004,.663,.014],[-.008,.635,.040],[-.014,.605,.050],[-.021,.5735,.050]]],{nv:7,w:1.7,p:.2,f:.006,k:1.12});
    h.grid(12,6,(u,v)=>{const a=u*TAU,e=(v-.5)*PI;return[(-.018+Math.cos(a)*Math.cos(e)*.019)*H,(.661+Math.sin(e)*.0085)*H,zs(.62*H)+.022+Math.sin(a)*Math.cos(e)*.012]},{close:true,flip:true,c:dim3(TEAL,.95),mat:CL,bone:B.hip})}
  // ---- shoulder guards: three tiers of scales from the neck over the shoulder, each with a gilt edge
  for(const q of[1,-1]){const u0=q>0?B.uL:B.uR,ac=c[3][0]/H,az=c[3][2]/H,LN=1.95,m=8,A=[];for(let i=0;i<=m;i++)A.push(lerp(-LN,LN,i/m));
    const tier=(at,k,V,nv,A)=>{const b=[B.ch,u0,k],E=A[A.length-1];h.grid(16,nv,(u,v)=>at(lerp(-E,E,u),v*.97,-.003),{flip:q>0,th:.003,c:(u,v)=>dim3(SCALE,.72+.25*v),mat:M.skin,bone:b});
      const st=(a,y,e)=>at(a,-y,e);V.forEach(([v0,v1],r)=>{const A1=r&1?[-E,...A.slice(0,-1).map((a,i)=>(a+A[i+1])/2),E]:A;scales(st,A1,-v0,-v1,{bone:b,flip:q>0,e:.0085,g:.11})});
      const R=[];for(let i=0;i<=18;i++)R.push(at(lerp(-E,E,i/18),1,.004));wire(R,.0068,{m:4,bone:b});for(const e of[-E,E])wire(Array.from({length:6},(_,i)=>at(e,i/5,.006)),.0050,{bone:b})};
    [[.7925,.7130,.0310,.0510,.0400,.0520,1],[.8600,.7800,0,.0430,0,.0490,.66]].forEach(([y0,y1,r0,r1,d0,d1,k],n)=>{
      // t: angle round the arm, 0 outside; v: down
      const at=(t,v,e)=>{const w=clamp(v),g=n?Math.sin(.16+w*1.40):Math.pow(w,.7),x=Math.cos(t),rx=lerp(r0,r1,g)+e/H,rz=lerp(d0,d1,g)+e/H,y=(n?lerp(y1,y0,Math.cos(.10+w*1.47)):lerp(y0,y1,w))-.006*Math.pow(Math.abs(t)/2,2)*v+(x<0?.004*x:0);return[q*(ac-.002+x*rx)*H,y*H,(az+Math.sin(t)*rz)*H]};
      tier(at,k,n?[[0,.42],[.24,.68],[.50,.985]]:[[0,.42],[.26,.70],[.54,.985]],n?5:3,A)});
    // the uppermost lies on the shoulder from the collar outward. t: from behind to the front
    const x0=.0610,x1=.1330,top=x=>h.top(x*H)/H,at=(t,v,e)=>{const w=clamp(v),x=lerp(x0,x1,w),r=.0370+.0100*w,a=t*(.70+.02*w);return[q*(x-.010*(1-Math.cos(a))*w)*H,(lerp(top(x0)+.008,.8520,Math.pow(w,1.35))-.030*(1-Math.cos(a)))*H+e*Math.cos(a),(az-.004+Math.sin(a)*r)*H+e*Math.sin(a)]};
    tier(at,.25,[[0,.55],[.45,.985]],3,A.filter((_,i)=>i%2===0||0).length>5?[-1.95,-1.3,-.65,0,.65,1.3,1.95]:A)}
  // ---- hair: full at the sides, drawn up into the crown
  const lk=v=>Math.min(ln(v),-ear(v)),vol=(y,x,z=0)=>.0060+.0100*smooth(.018,.040,x)*bump(y,.014,.026)+.0065*bump(hyp(x,z+.0135),0,.034)*smooth(.045,.06,y);
  h.cap(lk,{to:bun,edge:.008*U,sub:0,c:dim3(HAIR,.92),off:v=>vol((v.r[1]-L.eye[1])/U,Math.abs(v.r[0])/U,(v.r[2]-L.ear[2])/U)*U,n:23,rough:.25});
  const back=[0,L.eye[1]+.044*U,L.ear[2]-.060*U];
  for(const q of[-1,1]){[[.0035,.0440,.063,.0080,0],[.0105,.0465,.061,.0086,0],[.0180,.0470,.058,.0088,0],[.0255,.0465,.054,.0088,0],[.0325,.0440,.049,.0088,0],[.0375,.0380,.045,.0086,-.02],[.0405,.0300,.040,.0086,-.04],[.0420,.0210,.036,.0086,-.08],[.0425,.0120,.030,.0086,-.14],[.0430,.0080,.020,.0084,-.22],[.0430,.0150,.004,.0088,-.14],[.0420,.0060,-.012,.0088,-.04],[.0410,-.012,-.018,.0088,0],[.0380,-.032,-.024,.0088,0],[.0300,-.045,-.036,.0088,0],[.0200,-.050,-.044,.0088,0],[.0080,-.052,-.048,.0088,0]].forEach(([x,y,z,w,sg],i)=>{const low=i>11&&i<17,top=i>16,V0=.004*(i<3?1:0);
      h.comb(h.at(q*x,y,z),low?[q*x*.45,back[1],back[2]]:[q*(top?x*.7:.020-.0011*i)*U,bun[1]-.003*U,bun[2]+(i<9?.012-.003*i:-.020)*U],t=>w*U*(.45+.55*smooth(0,.22,t))*(1-.40*t),{c:dim3(HAIR,i%3===1?1.10:i%3?1:.93),sag:sg,n:low||top?4:5,m:5,d:.20,lift:t=>{const e=smooth(0,.30,t);return top?.006+.0085*Math.sin(Math.min(1,t*1.3)*PI*.85):lerp(.0012,.0064+(i>4&&i<14?.0085:i>2?.004:.0006)*(1-smooth(.12,.50,t))+(low?0:.0050*smooth(.55,1,t)),e)+.0006*Math.sin(t*7+i*2)}})})}
  // the knot: rolls that start in its middle
  {const by=L.eye[1]+.1180*U,bz=L.ear[2]-.0140*U,tl=.28;h.grid(30,7,(u,v)=>{const a=u*TAU,e=v*2.5,lb=1+.15*Math.abs(Math.cos(a*2.5))-.09,rr=(.0045+.0255*Math.sin(Math.min(PI2,e))*(e>PI2?Math.sin(e):1))*lb*(1+.03*Math.sin(a*18+v*3)),y=(.0200*Math.cos(e)-.003*bump(e,0,.30))*(1+.10*Math.cos(a*5)*bump(e,1,.6)),x=Math.cos(a)*rr*1.06,z=Math.sin(a)*rr*.98;return[x*U*2.0,by+(y*1.7*Math.cos(tl)+z*1.8*Math.sin(tl))*U,bz+(z*1.9*Math.cos(tl)-y*1.7*Math.sin(tl))*U]},{close:true,flip:false,c:(u,v)=>dim3(HAIR,1.02+.12*Math.sin(u*TAU*9)),mat:M.hair,uv:(u,v)=>[u*3%1,v],ao:(u,v)=>.72+.28*Math.abs(Math.cos(u*TAU*2.5)),bone:B.hd})}
  // loops that stand off the head, short hair before and behind the ears, at the nape
  for(const q of[-1,1]){const S1=(P,w,cc=HAIR)=>h.wisp(P.map(([x,y,z])=>[q*x,y,z]),w,cc,{n:7});
    [[.050,.050,.036,.056,.012],[.056,.040,.024,.061,.010],[.0585,.026,.014,.0640,.011],[.0585,.012,.006,.0635,.010],[.055,.034,-.010,.0610,.012],[.056,.016,-.022,.0620,.012]].forEach(([x,y,z,X,l])=>wire([[q*x*.97,L.eye[1]+(y+l)*U,L.ear[2]+z*U],[q*X,L.eye[1]+(y+l*.35)*U,L.ear[2]+(z-.002)*U],[q*X*1.004,L.eye[1]+(y-l*.4)*U,L.ear[2]+(z-.003)*U],[q*x*.98,L.eye[1]+(y-l)*U,L.ear[2]+(z-.002)*U]],.0010*U,{c:HAIR,mat:M.hair,uv:()=>[.5,.5],m:3,n:7}));
    S1([[.0425,.008,.026],[.0455,-.002,.0245],[.0452,-.016,.0225],[.0435,-.030,.0205]],.0050);S1([[.0400,.020,.036],[.0440,.008,.032],[.0450,-.004,.0280],[.0440,-.016,.0255]],.0040);
    S1([[.0385,-.022,-.014],[.0405,-.038,-.0160],[.0380,-.052,-.0170],[.0385,-.066,-.0150]],.0042);S1([[.0365,-.028,-.022],[.0370,-.044,-.0240],[.0340,-.058,-.0250],[.0345,-.070,-.0240]],.0048);S1([[.0310,-.034,-.030],[.0310,-.050,-.0350],[.0290,-.062,-.0360],[.0270,-.073,-.0345]],.0052);S1([[.0240,-.038,-.038],[.0235,-.052,-.0420],[.0225,-.064,-.0430],[.0205,-.074,-.0415]],.0054);S1([[.0160,-.040,-.044],[.0155,-.054,-.0470],[.0145,-.066,-.0470],[.0125,-.076,-.0455]],.0054);S1([[.0070,-.040,-.047],[.0070,-.054,-.0500],[.0060,-.066,-.0490],[.0040,-.075,-.0475]],.0054);S1([[.0340,-.030,-.026],[.0405,-.050,-.0290],[.0430,-.060,-.0300],[.0450,-.071,-.0290]],.0018);
    h.bang(q*.026,q*.0305,.028,.0011,{c:HAIR,s:.004,l:.004})}
  // ---- the crown: a gilt band, over it an open work of cloud curls, tongues of fire round its rim. a green stone and a small sword in front, a pin across
  {const px=.001461,Y0=y=>L.eye[1]+(240-y)*px,cz=L.ear[2]-.008,GL=0xd9ab5c,GD=0xa87a38,O={bone:B.hd,mat:M.metal,uv:gilt};
    // a: angle, front PI/2; t: up the wall, 1 at the rim
    const on=(a,t,e=0)=>{const x=Math.cos(a),z=Math.sin(a),k=Math.pow(Math.max(0,t),1.25),rx=lerp(69,106,k)*px+e,rz=lerp(82,101,k)*px+e;return[x*rx,Y0(163-13*z+9*x*x-t*86),cz+z*rz]};
    const upv=(v,p)=>nz([p[0],.1,p[2]-cz]);
    h.grid(40,5,(u,v,i,j)=>{const[t,e]=[[-.13,-.004],[-.12,.004],[-.03,.0065],[.05,.0035],[.055,-.003],[.055,-.004]][j];return on(u*TAU,t,e)},{close:true,c:(u,v)=>dim3(GL,.9+.1*v),...O});
    for(const t of[-.12,.04])h.lock(Array.from({length:41},(_,i)=>on(i/40*TAU,t,.0045)),()=>.0046,{c:0xe6bf78,d:.8,m:4,n:40,up:upv,...O});
    // A low scalloped band joins the lower cloud scrolls.
    h.grid(48,2,(u,v)=>{const a=u*TAU,t=lerp(.018,.41-.068*Math.cos(a*12),v);return on(a,t,-.001+.004*Math.sin(v*PI))},{close:true,c:(u,v)=>dim3(0xcd9a51,.82+.25*v),...O});
    // curls: they roll in from a stalk that stands on the band. s: which way
    const curl=(a,t,r,s,cc=GL)=>{const P=[];for(let i=0;i<=10;i++){const g=i/10,w=PI*(-.55+2.75*g),q=r*(1-.80*Math.pow(g,.8));P.push(on(a+s*Math.cos(w)*q/(82*px),t+Math.sin(w)*q/(92*px),.004+.007*g))}h.lock(P,g=>.0105*(1-.27*g)*r/.021,{c:cc,d:.75,m:4,n:10,up:upv,...O})};
    const n=6;for(let i=0;i<n*2;i++){const a=PI2+(i+.5)/(n*2)*TAU,s=i<n?1:-1;curl(a,.21,.026,s);curl(a+s*.13,.53,.024,-s,0xe2b86c)}
    // tongues of fire: an S that runs out to a point, tall ones between short ones
    const fire=(a,t0,l,b,w,out=.012)=>{const P=[];for(let i=0;i<=8;i++){const g=i/8;P.push(on(a+b*(.20*g-.15*Math.sin(g*TAU*.92)),t0+l*g,.002+out*g*g))}h.lock(P,g=>w*(.81+.65*Math.sin(Math.min(1,g*1.5)*PI))*Math.pow(1-g,.50)+.0011,{c:(u,v)=>dim3(GL,.99+.18*(v??0)),d:.58,m:4,n:8,up:upv,...O})};
    // all of them lean away from the sword
    for(const s of[1,-1])[[.28,.34,.98,.0135],[.50,.40,.70,.0110],[.76,.30,.84,.0135],[1.02,.36,.62,.0110],[1.28,.24,.86,.0135],[1.58,.34,.62,.0110],[1.86,.26,.84,.0135],[2.16,.36,.60,.0110],[2.46,.28,.80,.0135],[2.80,.34,.62,.0110]].forEach(([d,t0,l,w])=>fire(PI2-s*d,t0,l,-s,w));
    // the sword: a rib down the middle, on a base of three curls
    const z0=cz+84*px,sw=(y,x,d)=>[x,Y0(y),lerp(z0+.004,z0-.046,clamp((140-y)/111))+d],SW=[[118,.0125],[104,.0150],[50,.0180],[38,.0165],[14,.0004]];
    for(const f of[1,-1])h.grid(2,4,(u,v,i,j)=>{const[y,w]=SW[j];return sw(y,(i-1)*w*f,i===1?f*.0065*(j<4?1:0):0)},{flip:false,c:(u,v)=>dim3(0xd9ac60,i2(u)),...O});
    for(const s of[1,-1]){curl(PI2-s*.19,.34,.0190,s,0xe2b86c);curl(PI2-s*.15,.10,.0140,-s,0xe2b86c)}
    const dome=(c0,r,cc,o)=>h.grid(12,4,(u,v)=>{const a=u*TAU,e=v*PI2;return[c0[0]+Math.cos(a)*Math.cos(e)*r[0],c0[1]+Math.sin(a)*Math.cos(e)*r[1],c0[2]+Math.sin(e)*r[2]]},{close:true,flip:true,c:cc,bone:B.hd,...o});
    const g0=[0,Y0(121),z0+.021];dome([0,g0[1],g0[2]-.004],[.0185,.0195,.008],0xc99a4e,{mat:M.metal,uv:gilt});dome(g0,[.0128,.0138,.011],0x5f8a78,{mat:M.metal,uv:()=>[.3,.6,1]});
    // the pin, a lotus bud at each end
    const yp=Y0(176),zp=cz-.004;h.lock([[-.190,yp,zp],[0,yp,zp],[.190,yp,zp]],()=>.0056,{c:GL,d:1,m:6,n:2,up:[0,1,0],...O});
    for(const s of[1,-1]){const BD=[[.172,.0060],[.176,.0100],[.182,.0085],[.190,.0150],[.200,.0178],[.212,.0165],[.224,.0095],[.234,.0004]];h.grid(12,7,(u,v,i,j)=>{const a=u*TAU,r=BD[j][1]*(1+(j>2&&j<7?.10*Math.cos(a*6):0));return[s*BD[j][0],yp+Math.sin(a)*r,zp+Math.cos(a)*r]},{close:true,flip:s>0,c:(u,v)=>dim3(0xd0a356,.85+.2*Math.cos(u*TAU*6)),...O})}}
  // ---- the third eye. shut, it is only a painted line; open, it lies over the line: rim, white, iris, pupil, a few lashes
  {const y=L.eye[1]+.0430,at=(hw,hh,e,dy=0,p=.60)=>(u,v)=>{const a=u*TAU,s=Math.sin(a),X=Math.cos(a)*v*hw*Math.pow(1-Math.min(1,Math.abs(s*v)),p)*1.25,Y=y+dy+s*v*hh;return[X,Y,h.face(X,Y)+e]},rd=(r,ry,e)=>(u,v)=>{const a=u*TAU,X=Math.cos(a)*v*r,Y=y+Math.sin(a)*v*ry;return[X,Y,h.face(X,Y)+e]},O={close:true,flip:true,bone:EYE};
    h.grid(20,2,at(.0125,.0335,.0012),{...O,c:0x2e1d18,mat:M.skin});h.grid(20,2,at(.0098,.0275,.0022),{...O,c:0xe9d6c2,mat:M.skin});h.grid(14,1,rd(.0082,.0090,.0032),{...O,c:0x4a2a10,mat:M.skin});h.grid(14,1,rd(.0070,.0078,.0040),{...O,c:0xb06a18,mat:M.glow});h.grid(10,1,rd(.0036,.0042,.0050),{...O,c:0x120a08,mat:M.skin});
    for(const s of[1,-1])for(const[t,l,r]of[[.62,.008,.55],[.30,.010,.25],[-.04,.010,0],[-.36,.010,-.25],[-.66,.008,-.55]]){const x=.0118*Math.pow(1-Math.abs(t),.60)*1.15,Y=y+t*.0335,p=[s*x,Y],e=[s*(x+l*Math.cos(r)),Y+l*Math.sin(r)];h.lock([p,e].map(([a,b])=>[a,b,h.face(a,b)+.0012]),t=>.0008*(1-t*.7),{c:0x2e1d18,mat:M.skin,uv:null,d:.6,m:3,n:1,up:[0,0,1],bone:EYE})}}
};
// the skirts follow the legs; the third eye opens when he has been hurt enough
const DN=V3(0,-1,0),V=V3(),Q1=new THREE.Quaternion();
const W=V3(),X2=V3(),X3=V3(),Q2=new THREE.Quaternion();
const skirts=(r,dt)=>{const b0=r.hm.b,p=r.pos,q=r.q;
  // legs for the skirts: they point where his own do, without their twist; cloth is pushed and never pulled, so the front does not follow a leg that goes back, nor the back one that comes forward, nor a side one that closes
  const D=Math.min(dt||0,.04),sm=r.sk||(r.sk=[V3(0,-1,0),V3(0,-1,0)]),k=D>0?1-Math.exp(-14*D):1,dir=(i,j)=>V.copy(p[j]).sub(p[i]).applyQuaternion(Q1).normalize(),wide=(i,t)=>{W.set(...b0[i+1]);if(t)W.lerp(X2.set(...b0[i+2]),t);W.sub(X2.set(...b0[i])).normalize();V.x=i<12?Math.max(V.x,W.x):Math.min(V.x,W.x)},set=(n,i,j,t)=>{r.bind[n]=b0[i];W.set(...b0[j]);if(t)W.lerp(X2.set(...b0[j+1]),t);W.sub(X2.set(...b0[i])).normalize();q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(W,V.normalize()))};
  Q1.copy(q[0]).conjugate();let zf=-1,zb=1,zm=0,xm=0;for(const[t,s,w,i]of[[TL,SL,WL,9],[TR,SR,WR,12]]){const l=p[i].distanceTo(p[i+1]);p[t].copy(p[i]);dir(i,i+1);V.z=Math.max(V.z,-.12);wide(i);set(t,i,i+1);p[s].copy(V).multiplyScalar(l).applyQuaternion(q[0]).add(p[i]);dir(i+1,i+2);V.z=Math.max(V.z,-.30);wide(i+1);set(s,i+1,i+2);
    X3.copy(p[i+1]).lerp(p[i+2],.6);p[w].copy(p[i]);V.copy(X3).sub(p[i]).applyQuaternion(Q1).normalize();zf=Math.max(zf,V.z);zb=Math.min(zb,V.z);zm+=V.z/2;xm+=V.x/2;V.z=Math.min(V.z,.12);wide(i,.6);set(w,i,i+1,.6)}
  // the middle hangs between them
  const c0=[0,(b0[9][1]+b0[12][1])/2,b0[9][2]];X3.copy(p[9]).add(p[12]).multiplyScalar(.5);for(const[n,o,z]of[[FR,sm[0],Math.max(0,lerp(zm,zf,.6))],[BK,sm[1],Math.min(0,lerp(zm,zb,.6))]]){V.set(xm*.8,-1,z);o.lerp(V.normalize(),k).normalize();r.bind[n]=c0;p[n].copy(X3);q[n].copy(q[0]).multiply(Q2.setFromUnitVectors(DN,o))}};
f.extra=(r,dt)=>{while(r.pos.length<NB){r.pos.push(V3());r.q.push(new THREE.Quaternion());r.sc.push(r.pos.length-1===EYE?[0,0,0]:[1,1,1]);r.bind.push([...r.hm.b[2]])}
  r.pos[EYE].copy(r.pos[2]);r.q[EYE].copy(r.q[2]);r.bind[EYE]=r.hm.b[2];
  const on=r.eyeO?1:0;r.eyeK=(r.eyeK||0)+(on-(r.eyeK||0))*Math.min(1,(dt||0)*9);const k=r.eyeK<.01?0:r.eyeK,S=r.sc[EYE];S[0]=S[1]=S[2]=k;skirts(r,dt)};
}
