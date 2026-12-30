// 寂民: washed, wrapped in raw hemp and given a face, and then never carried out. After design/cast/cy-husk (v2)
'use strict';
{
const{B,M}=G.parts,MO=G.MONSTERS,{nz}=G.sculpt,H=1.83,PI2=PI/2,Qn=()=>new THREE.Quaternion();
// ---- six bones for a closed skirt (18 19 left front and back, 20 21 right, 22 23 left and right over the knee), also used by the four foes after this one.
// tied to the thighs a long hem swings out as soon as a knee bends, so the hem points from the hip to the foot and is drawn up as the leg folds; only the cloth over the knee goes with the thigh.
// cloth is pushed and never pulled: the front does not follow a leg that goes back, nor the back one that comes forward
{const V=V3(),A=V3(),T=V3(),W=V3(),qi=new THREE.Quaternion(),q2=new THREE.Quaternion(),D0=V3(0,-1,0),N=24;
G.hemRig=(r,dt)=>{const h=r.hm;if(!h)return;if(r.pos.length<N){while(r.pos.length<N){r.pos.push(V3());r.q.push(new THREE.Quaternion());r.sc.push([1,1,1]);r.bind.push([0,0,0])}
    // the rig turns only its own bones when a body falls
    r.tumble=function(a,tz,drop,side){const R=q2.setFromAxisAngle(side?A.set(0,0,1):A.set(1,tz*.5,tz).normalize(),a).clone(),C=V3().copy(this.pos[0]);C.y+=drop?0:.08;C.z+=drop?0:.1;for(let i=18;i<N;i++){const p=this.pos[i];p.sub(C).applyQuaternion(R).add(C);p.y-=drop;this.q[i].premultiply(R)}return G.Rig.prototype.tumble.call(this,a,tz,drop,side)}}
  const S=r.hem||(r.hem=[]),k=dt>0?1-Math.exp(-16*Math.min(dt,.05)):1,C=h.c,gy=Math.min(r.pos[11].y-C[11][1],r.pos[14].y-C[14][1]);qi.copy(r.q[0]).conjugate();
  const put=(n,j,x,z,l)=>{V.set(x,-Math.sqrt(Math.max(.04,1-x*x-z*z)),z).normalize();const o=S[n-18]||(S[n-18]={v:V.clone(),l});o.v.lerp(V,k).normalize();
    // the hem neither drags along the ground nor goes through it
    if(n<22){const dn=-W.copy(o.v).applyQuaternion(r.q[0]).y;l=Math.min(l,(r.pos[j].y-gy-.17)/(Math.max(.2,dn)*(C[j][1]-.20)))}o.l=lerp(o.l,l,k);r.bind[n]=C[j];r.pos[n].copy(r.pos[j]);r.q[n].copy(r.q[0]).multiply(q2.setFromUnitVectors(D0,o.v));r.sc[n][1]=clamp(o.l,.35,1)};
  for(let i=0;i<2;i++){const j=i?12:9,sg=i?-1:1;A.copy(r.pos[j+2]).sub(r.pos[j]).applyQuaternion(qi);const D=Math.min(1,A.length()/(C[j][1]-C[j+2][1]));A.normalize();T.copy(r.pos[j+1]).sub(r.pos[j]).applyQuaternion(qi).normalize();
    const d=Math.max(0,T.z-A.z),m=smooth(.10,.45,d),b=Math.min(A.z,T.z,.08);
    put(18+i*2,j,sg*clamp(Math.max(sg*A.x,sg*T.x)+.05*m,-.03,.6),Math.max(A.z+.05*m,-.10),lerp(1,D,smooth(-.12,.06,A.z)));
    put(19+i*2,j,sg*clamp(sg*A.x+.03*smooth(-.05,-.3,b),-.03,.6),b-.06*smooth(.05,-.25,b),lerp(1,D,smooth(0,-.2,A.z)));
    put(22+i,j,sg*clamp(sg*T.x+.03*m,-.03,.6),Math.max(T.z+.03*m,-.10),1)}};
// fb: 1 a front panel, -1 one behind, each going its own way below the height fy
G.hemBone=(h,fb,fy)=>{const k0=h.o.dim.hip,kn=h.o.c[10][1];return p=>{const x=p[0],y=p[1],b=fb&&y<fy?(fb>0?0:1):p[2]>-.01?0:1,q=x>0?0:1,mid=y<k0-.32&&Math.abs(x)<.10;
  if(mid)return b?[21,19,smooth(-.10,.10,x)]:y>kn-.11?[23,22,smooth(-.10,.10,x)]:[20,18,smooth(-.10,.10,x)];
  if(!b&&y<kn+.03)return[22+q,18+q*2,smooth(kn+.03,kn-.24,y)];
  return[B.hip,b?19+q*2:22+q,smooth(k0+.07,k0-.24,y)*(y<k0-.32?1:smooth(0,.10,Math.abs(x)))]}}}
const f=MO.husk;f.dim=G.bodyDim('thin',H);f.peel=.25;f.bones=24;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),ga2=(x,y,a,b,r)=>Math.exp(-((x-a)**2+(y-b)**2)/(r*r));
const line=(T,t)=>{const n=T.length-1,k=clamp(t,0,1)*n,i=Math.min(n-1,Math.floor(k)),f=k-i,g=j=>T[clamp(j,0,n)];return T[0].map((_,q)=>{const a=g(i-1)[q],b=g(i)[q],c=g(i+1)[q],e=g(i+2)[q];return.5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)})};
// a skirt that also gives back its surface, so that things can be laid on it
const skirt=(h,o)=>{let F;const g=h.grid;h.grid=(a,b,fn,q)=>{F=fn;return g.call(h,a,b,fn,q)};h.skirt(o);delete h.grid;return(u,v)=>F(u,v,1,1)};
// a boot from outlines: [height, heel z, toe z, half width] from the ground up, measured from the ankle. o.flat: how many rows belong to the foot
const shoe=(h,q,T,o)=>{const c=h.o.c[q+2],n=o.n||13;h.grid(n,T.length-1,(u,v,i,j)=>{const[y,z0,z1,w]=T[j],a=u*TAU,sn=Math.sin(a),cs=Math.cos(a),t=(sn+1)/2,k=lerp(.80,1.06,smooth(.05,.62,t))*(1-.10*smooth(.8,1,t));return[c[0]+Math.sign(cs)*Math.pow(Math.abs(cs),.78)*w*(j<o.flat?k:1)+(q===9?1:-1)*.012*smooth(.3,1,t)*(j<o.flat?1:0),y+(j>o.flat?.006*Math.sin(a*2+j*2):0),c[2]+lerp(z0,z1,t)]},{close:true,c:(u,v)=>o.c(Math.round(v*(T.length-1))),mat:M.skin,bone:p=>p[1]>.16?[q+1,q===9?18:20,smooth(.16,.36,p[1])]:[q+1,q+2,smooth(.15,.085,p[1])]})};
// the free end of a sleeve hangs on a bone of its own (16 left, 17 right). such points belong to the forearm at rest: carry them over here, the shared code only knows arms and legs
const tail=(h,n0)=>{const s=h.s,b=s.k.single,o=h.o,A=V3();for(let i=n0;i<b.n;i++){if(s.b[i*3]<16)continue;const j=s.b[i*3+1],c=o.c[j],r=o.b[j];A.set(b.p[i*3]-c[0],b.p[i*3+1]-c[1],b.p[i*3+2]-c[2]).applyQuaternion(o.bq[j]);b.p[i*3]=A.x+r[0];b.p[i*3+1]=A.y+r[1];b.p[i*3+2]=A.z+r[2];A.set(b.nr[i*4],b.nr[i*4+1],b.nr[i*4+2]).applyQuaternion(o.bq[j]);b.nr[i*4]=A.x;b.nr[i*4+1]=A.y;b.nr[i*4+2]=A.z;s.raw.push([i,i+1])}};
const F=V3(),AX=V3(),DN=V3(0,-1,0),T1=V3(),q1=Qn();
// cloth past the wrist falls, whatever the arm does
f.extra=(r,dt)=>{const h=r.hm;if(!h)return;G.hemRig(r,dt);for(const[n,q]of[[16,4],[17,7]]){r.bind[n]=h.b[q+1];r.bq[n]=h.iq[q];F.set(0,-1,0).applyQuaternion(r.q[q]);const g=Math.acos(clamp(F.dot(DN),-1,1)),w=Math.min(g*.86,1.35);AX.crossVectors(F,DN);if(AX.lengthSq()<1e-6)AX.set(1,0,0);T1.copy(F).applyQuaternion(q1.setFromAxisAngle(AX.normalize(),w));
  const S=r['sl'+n]||(r['sl'+n]=T1.clone());S.lerp(T1,1-Math.exp(-11*Math.max(dt,.001))).normalize();q1.setFromUnitVectors(F,S);r.q[n].copy(q1).multiply(r.q[q]);r.pos[n].copy(r.pos[q+1])}};
// he stands as he was laid out: straight, arms down, the head a little to one side
f.idle=G.calm(G.IDLE.club,{fw:-.22,p:{w:[-.27,-.63,.10],d:[-.10,-.62,.78],lh:[.25,-.56,.08],c:[.10,.04,.02],hd:[.13,-.06,.17]}});
f.mk=function(s,R){const h=G.hum(s),P=h.o,c=P.c,L=h.L,wy=1.073;
  const v1=R(),v2=R(),v3=R(),tn=.94+.11*R(),HEMP=hex([0xb8a487,0xb1a088,0xbaa583,0xaf9d82][v1*4|0]).map(x=>x*tn),DIRT=hex(0x72563a),ROPE=hex(0x9c8058),SK=0x8f8c88,DARK=hex(0x5c5147),ph=v2*6;
  // damp has come up in it in places. x across, y up; most of it low
  const ST=[[-.07,.31,.055],[-.12,.25,.05],[-.21,.27,.05],[.11,.44,.05],[.15,.37,.04],[-.04,1.17,.035],[.09,.28,.045],[-.22,.84,.03],[.23,.70,.045],[-.24,.67,.045],[.20,.92,.03]].map(([x,y,r],i)=>[x+.03*Math.sin(ph+i*2.1),y+.03*Math.sin(ph*1.7+i),r*1.15]);
  const dirt=(x,y,z)=>{let q=0;const X=z<0?-x*.9+.03:x;for(const[a,b,r]of ST)q+=ga2(X,y,a,b,r);return Math.min(1,q)*.62},hc=(x,y,z,k=1)=>mix(HEMP,DIRT,dirt(x,y,z)).map(q=>q*k);
  // ---- skin: the grey throat under the mask, the hands
  h.cut('head',{keep:v=>Math.min(1.705-v.r[1],(v.r[1]>1.632?.088:.135)-v.r[2]),c:v=>hex(SK).map(x=>x*(.60+.18*smooth(1.635,1.585,v.r[1]))),ao:v=>.3+.6*v.ao});h.cut('rest',{keep:v=>v.arm>.35?-1:v.y-.795*H,c:v=>hex(SK).map(x=>x*(v.z<0?.61:.48+.20*smooth(1.56,1.46,v.y))),ao:v=>.35+.65*v.ao});h.hands(0x857e77,{L:'r',R:'g'});
  // ---- soft boots, the shaft gives way under the front fold, one flat sole
  for(const q of[9,12])shoe(h,q,[[.001,-.064,.172,.043],[.018,-.066,.178,.047],[.0185,-.061,.171,.0425],[.045,-.060,.164,.0425],[.068,-.058,.126,.040],[.090,-.055,.078,.042],[.103,-.063,.068,.054],[.128,-.064,.066,.057],[.142,-.054,.056,.050],[.172,-.064,.066,.058],[.215,-.058,.060,.055],[.300,-.050,.053,.050],[.425,-.047,.050,.046]],{flat:5,c:j=>j<2?hex(0x937a5e):hex(0x6a5e52).map(x=>x*(j===5||j===8?.66:j===3?1.08:1))});
  // ---- the shroud: shoulders dropped, full over the belt, long folds pulled towards the ties at his left
  const ny=v=>.820*H-.035*smooth(.2,1,Math.sin(v.a));
  h.cut('shell',{keep:v=>v.arm>.5?v.y-1.315:Math.min(v.y-(wy-.03),v.y>.78*H?Math.hypot(v.x*.8,v.z)-(v.z<0?.040:.066):1,v.z>.02?1.463+Math.abs(v.x)-v.y:1),c:v=>hc(v.x,v.y,v.z),off:v=>{const a=v.a;if(v.arm<.5)return .008+.020*bump(v.y,wy+.048,.030)+.007*Math.sin((v.x*.8+v.y)*30+1)*smooth(wy,wy+.09,v.y)*smooth(1.42,1.25,v.y)*(v.z>0?1:.6)+.004*Math.sin(v.a*9)*bump(v.y,wy+.04,.05);return .010+.008*smooth(1.47,1.38,v.y)-.006*smooth(1.36,1.32,v.y)}});
  // sleeves sewn on below the shoulder, wide enough to lose a hand in
  {const n0=s.k.single.n,T=[[1.352,.0555,.066],[1.27,.060,.072],[1.178,.066,.080],[1.09,.073,.087],[1.0,.079,.093],[.915,.084,.098],[.83,.095,.108],[.745,.098,.110],[.665,.098,.110],[.600,.096,.107]],nv=T.length-1;
    for(const g of[1,-1]){const q=g>0?3:6,C=c[q],rag=i=>[0,.030,.006,.038,.014,.044,.004,.026,.016,.040,.002,.034,.012,.036][(i+(g>0?0:5))%14];
      h.grid(14,nv,(u,v,i,j)=>{const[y,rx,rz]=T[j],a=u*TAU,t=j/nv,k=1+.13*Math.sin(a*3+1.2+g*.6+t*1.4)*smooth(.1,.7,t)+.07*Math.sin(a*2-y*26)*bump(y,1.16,.12),ca=Math.cos(a),sa=Math.sin(a);return[C[0]+g*(ca*rx*k+.006*t),y+(j===nv?rag(i%14):0)-(j===0?.014*ca:0),C[2]+sa*rz*k+.004-.014*bump(y,1.16,.1)]},{close:true,flip:g>0,th:.006,cb:0x544433,c:(u,v,p)=>hc(p[0]*.9,p[1],p[2],(1-.24*smooth(.25,-.8,Math.sin(u*TAU*3+1.2+g*.6+v*1.4))*smooth(.1,.5,v))*(v<.02?.80:v>.99?1.10:1)),bone:p=>p[1]>1.10?[q,q+1,smooth(1.25,1.11,p[1])]:[g>0?16:17,q+1,smooth(.86,.99,p[1])]/* hanging bone first: a forearm named first would light up with the weapon */})}
    tail(h,n0)}
  // ---- skirt gathered under the rope, its edge torn into tongues
  const N=48,TR=[.0,.03,.012,.045,.02,.10,.015,.035,.0,.05,.01,.075,.025,.0,.04,.13,.02,.005,.045,.015,.06,.0,.03,.09],a0=-PI2,hem=a=>{const i=Math.round((a-a0)/TAU*N)%N,k=TR[(i*5+(v3*24|0))%24]*(i%7<5?1:.4);return lerp(.196,.226,Math.abs(Math.cos(a)))+k*.86-.020*(i&1)};
  const sm=a=>smooth(0,.35,Math.min(a-a0,a0+TAU-a)),fo=(u,t)=>{const a=a0+u*TAU,q=a*11/TAU*PI+ph+Math.sin(a*2.3+ph)*.7;return sm(a)*(Math.sin(q*2+Math.sin(q*2)*.55)*.7+Math.sin(q*3.1+1.7+t*.8)*.3)};
  const S=skirt(h,{y0:wy-.004,y1:hem,yr:.20,a0,a1:a0+TAU,seg:N,rows:9,th:.006,cb:HEMP.map(x=>x*.56),fx:.084,fz:.044,fb:.074,fp:1.0,folds:11,amp:.022,fm:(a,t)=>(1+.7*smooth(.25,0,t))*sm(a),bone:G.hemBone(h),ease:.011,ph,dk:0,ao:(u,v)=>1-.55*smooth(.15,-.75,fo(u,v))*smooth(.05,.45,v),c:(u,v,p)=>hc(p[0],p[1],p[2],v>.99?1.10:1-.30*smooth(.10,-.80,fo(u,v))*smooth(.02,.30,v)),hole:(u,v)=>v>.88&&((u*N|0)*7+(v3*9|0))%23===3});
  // ---- a rope of straw instead of a belt. three strands, tied once, the ends left long
  const rope=(Q,w,n,o={})=>{const od=v=>Math.round(v*n)&1;h.lock(Q,v=>w*(od(v)?.84:1.10),{d:1,m:4,n,mat:M.face,uv:()=>[0,0,0],c:(u,v)=>ROPE.map(x=>x*((od(v)?.60:1.08)+(u<.5?.14:-.10))),...o})};
  {const Q=[],e=a=>.020+.003*Math.sin(a*3);for(let i=0;i<=20;i++){const a=PI2+.2+i/20*TAU;Q.push(h.P(1,wy+.004*Math.sin(a*2),a,e(a)))}rope(Q,.0115,44,{up:(v,p)=>nz([p[0],0,p[2]]),bone:[B.hip,B.ch,.4]});
    const k0=h.P(1,wy,PI2+.27,.030);rope([[k0[0]-.017,k0[1]-.012,k0[2]-.004],[k0[0]-.012,k0[1]+.014,k0[2]+.002],[k0[0]+.012,k0[1]+.013,k0[2]+.004],[k0[0]+.016,k0[1]-.012,k0[2]]],.0115,7,{bone:[B.hip,B.ch,.3]});
    const bn=G.hemBone(h);for(const[ua,l,sw,z]of[[.548,.250,-.012,.004],[.536,.330,.022,.013]]){const Q=[[k0[0],k0[1]-.004,k0[2]]];for(let i=1;i<=6;i++){const t=i/6,p=S(ua+sw*t*.5,.02+.38*l/.33*t);Q.push([p[0],p[1],p[2]+.013+z])}rope(Q,.0088,17,{bone:bn});const e=Q[6];for(const x of[-.010,0,.011])h.lock([e,[e[0]+x*.8,e[1]-.022,e[2]+.002],[e[0]+x*1.4,e[1]-.045,e[2]]],t=>.004*(1-t*.8),{n:2,m:3,d:.8,mat:M.face,uv:()=>[0,0,0],c:ROPE,bone:bn})}}
  // ---- collar. right over left: the dead are closed the other way round. its edge was never sewn and has begun to fray
  const col=HEMP.map(x=>x*.93),bc=(u,v)=>v>.8||v<.2?HEMP.map(x=>x*1.18):col;
  h.strap(1,[[-PI2-.35,1.568,-.002],[-PI2,1.566,-.001],[-.75,1.572,-.002],[-.05,1.574,-.004],[.62,1.556,-.003],[1.12,1.500,.003],[1.50,1.450,.004],[1.80,1.405,.004]],t=>lerp(.018,.023,smooth(.4,.7,t)),{e:.011,c:(u,v)=>v<.2?HEMP.map(x=>x*1.14):col,th:.006,n:15});
  const OV=[[PI*1.5+.35,1.568,-.002],[PI*1.5,1.566,-.001],[PI+.75,1.572,-.002],[PI+.05,1.574,-.004],[2.52,1.556,-.002],[2.05,1.498,.004],[1.66,1.440,.006],[1.24,1.362,.007],[.86,1.290,.007],[.56,1.232,.007],[.40,1.180,.007],[.36,1.110,.014]];
  h.strap(1,OV,t=>lerp(.018,.023,smooth(.2,.4,t))*(1-.25*smooth(.8,1,t))+(Math.round(t*36)&1?.0034:0)*hash2(Math.round(t*36),2),{e:.015,c:bc,th:.006,n:36,m:2});
  // two bows hold it shut
  for(const y of[1.205,1.103]){const p=h.P(1,y,.44,.032),t=[.36,0,-.93],at=(x,v,o)=>[p[0]+t[0]*x+.40*o,p[1]+v,p[2]+t[2]*x+.9*o],o={n:4,m:4,d:.32,mat:M.cloth,uv:null,c:HEMP.map(x=>x*1.10),up:[.5,.2,.85],bone:[B.ch,B.hip,y<1.15?.35:.1]};
    for(const g of[-1,1]){h.lock([at(0,0,.006),at(g*.024,.014,.012),at(g*.042,-.002,.008),at(g*.022,-.004,.004),at(0,0,.004)],()=>.0055,{...o,n:6});h.lock([at(0,0,.006),at(g*.010,-.035,.008),at(g*(.013+.004*g),-.078-.010*g,.006)],()=>.0065,o)}h.lock([at(-.007,0,.012),at(.007,0,.012)],()=>.009,{...o,n:1,m:5,d:.8})}
  // ---- the cloth round the head, wound from the brow to the nape, and the slanted rope that keeps it there
  {const yE=a=>{const q=Math.sin(a);return q>0?lerp(1.636,1.772,Math.pow(q,1.7)):lerp(1.636,1.602,Math.sqrt(-q))},C0=[0,1.735,.028],pol=(a,fi,e)=>{const s=Math.sin(a),c=Math.cos(a),k=Math.pow(Math.pow(Math.abs(s),2.2)+Math.pow(Math.abs(c),2.2),-1/2.2),up=fi>0;return[C0[0]+c*k*Math.cos(fi)*(.0985+e),C0[1]+Math.sin(fi)*((up?.108:.160)+(up?e:0)),C0[2]+s*k*Math.cos(fi)*((s>0?.119:.108)+e)]},f0=a=>{const d=yE(a)-C0[1];return Math.asin(clamp(d/(d>0?.108:.160),-.95,.95))};
    const roll=(a,v)=>Math.pow(Math.abs(Math.sin(PI*(v*4.6+.45*Math.sin(a)+.30*Math.cos(a+ph)))),.55),pt=(a,v,e)=>pol(a,lerp(f0(a),PI2,Math.pow(v,.92)),e);
    h.grid(24,12,(u,v,i,j)=>{const a=u*TAU,w=Math.max(0,(j-1)/11);return pt(a,w,j?-.003+.0075*roll(a,w)*smooth(1,.8,w):-.014)},{close:true,c:(u,v)=>{const j=Math.round(v*12),w=Math.max(0,(j-1)/11);return HEMP.map(x=>x*(j?1.05*lerp(.70,1.03,roll(u*TAU,w)):.45))},ao:(u,v)=>v<.05?.4:.55+.45*roll(u*TAU,Math.max(0,v*12/11-.09))});
    const on=(a,y,e)=>{const d=y-C0[1];return pol(a,Math.asin(clamp(d/(d>0?.108:.160),-1,1)),e)},Q=[];for(let i=0;i<=20;i++){const a=PI+.62+i/20*TAU;Q.push(on(a,1.7635+.0275*Math.sin(a),.0095))}
    rope(Q,.0068,48,{up:(v,p)=>nz([p[0],0,p[2]])});
    const K=on(PI+.62,1.748,.018);rope([[K[0]-.002,K[1]+.017,K[2]+.004],[K[0]-.012,K[1]+.004,K[2]-.006],[K[0]-.006,K[1]-.016,K[2]-.004],[K[0]+.006,K[1]-.004,K[2]-.012]],.0100,6);
    const bn=p=>[B.hd,B.ch,.35*smooth(1.70,1.54,p[1])];for(const[x,z,l]of[[-.004,.010,.215],[-.010,-.010,.180]]){const e=[K[0]-.018+x,K[1]-l,K[2]-.012+z];rope([[K[0]-.004,K[1]-.006,K[2]],[K[0]-.012+x*.5,K[1]-l*.35,K[2]-.006+z*.7],e],.0078,11,{bone:bn});for(const w of[-.009,0,.008])h.lock([e,[e[0]+w,e[1]-.038,e[2]+w*.6]],t=>.0045*(1-t*.8),{n:1,m:3,d:.8,mat:M.face,uv:()=>[0,0,0],c:ROPE,bone:bn})}}
  // ---- the face they were given: a white board, eyes shut, a slit to breathe and look through
  {const T=[[.050,1.782,.133],[.066,1.758,.147],[.077,1.728,.160],[.0825,1.695,.1665],[.0810,1.660,.1690],[.0735,1.628,.1665],[.0585,1.601,.1610],[.0395,1.579,.150],[.021,1.566,.139],[.006,1.5625,.130]];
    const sock=(x,y)=>bump(x,.040,.022)*bump(y,1.689,.014),at=(u,v,g=0)=>{const r=line(T,v),q=u*2-1,x=q*r[0],k=Math.abs(x)/.0825,y=r[1],X=Math.abs(x),re=.010*bump(x,0,.013)*smooth(1.715,1.655,y)*smooth(1.632,1.650,y)-.012*sock(X,y)+.008*bump(X,.040,.025)*bump(y,1.715,.012)+.008*bump(X,.048,.020)*bump(y,1.655,.017)-.007*bump(X,.046,.019)*bump(y,1.623,.019)+.003*bump(x,0,.022)*bump(y,1.590,.012);return[x,y,r[2]+re-.066*Math.pow(k,2.1)-.026*Math.pow(k,6)+g]};
    const Fc=hex(0xada295);h.grid(20,20,(u,v)=>at(u,v),{th:.0045,cb:0x4a3e34,mat:M.skin,c:(u,v)=>{const p=at(u,v),x=Math.abs(p[0]),y=p[1],k=.40*sock(x,y)+.25*bump(x,.021,.009)*bump(y,1.672,.025)+.27*bump(x,.042,.020)*bump(y,1.622,.022)+.22*smooth(.051,.082,x+.24*(1.66-y))*smooth(1.71,1.66,y)+.10*smooth(.70,1,x/.0825)+.20*bump(x,.018,.010)*bump(y,1.640,.009);return Fc.map((q,i)=>q*(1-k*[.85,1,1.1][i]))}});
    const zat=(x,y)=>{let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;line(T,m)[1]>y?a=m:b=m}const v=(a+b)/2;return at(.5+x/Math.max(.001,line(T,v)[0])/2,v)[2]},ln=(Q,w,cc)=>h.grid(Q.length-1,1,(u,v)=>{const i=Math.round(u*(Q.length-1)),[x,y]=Q[i],k=w*Math.sin((.14+.72*u)*PI),yy=y+(.5-v)*k*2;return[x,yy,zat(x,yy)+.0024]},{c:cc,mat:0,ao:1});
    // brow, crease and closed lid
    for(const q of[-1,1])for(const[x0,x1,y,sag,ri,w,cc]of[[.021,.060,1.6865,-.0062,.0015,.0010,0x887c70],[.025,.061,1.6930,.0040,.001,.0008,0x9a8e81],[.020,.066,1.7090,.0060,.003,.0014,0xa3978a]]){const E=[];for(let i=0;i<=7;i++){const t=i/7;E.push([q*lerp(x0,x1,t),y+sag*Math.sin(t*PI)+ri*t])}if(q<0)E.reverse();ln(E,w,cc)}
    h.grid(4,12,(u,v)=>{const a=u*PI,x=-.0073*Math.cos(a),y=lerp(1.737+.0073*Math.sin(a),1.600,v);return[x,y,zat(x,y)+.0024]},{th:.004,c:0x161210,cb:0x161210,mat:0,ao:1})}
};
}
