// 呼名者·皋, what he does. first the wind carries him; then it lets go, and he comes down and does it with his own two hands.
// one rule runs through both halves: the wedge goes in first, the hammer after. where a wedge stands, thunder will fall
'use strict';
{
const T=THREE,MO=G.MONSTERS,MV=G.MOVES,A=G.poseAim,P=o=>Object.assign({},G.POSE0,o),R=()=>Math.random(),V=V3(),U=V3(),A1={armor:1};
const mv=(k,wu,ac,rc,d,p,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st:0,re,...A1},o);
const C=G.ZHAO,Y0=C[1],RIM=15.1,BLUE=[1.1,1.65,2.5],PALE=[.55,.85,1.35],RED=[2.6,.42,.16];
const inside=(x,z,r=RIM)=>{const dx=x-C[0],dz=z-C[2],d=hyp(dx,dz);return d>r?[C[0]+dx/d*r,C[2]+dz/d*r]:[x,z]};
const live=()=>G.run&&G.run.fight&&G.run.B&&G.run.B.id==='feng';
G.GLOW.feng=BLUE;
// ---------- poses
const REST=P({w:[-.40,-.30,.10],d:[-.16,.96,.12],c:[.03,-.10,0],hd:[-.06,.10,0],lh:[.30,-.34,.24]}),SLUMP=P({w:[-.34,-.44,.16],d:[-.30,.85,.35],c:[.46,.04,.06],hd:[.30,0,.05]}),CRY=P({w:[-.46,-.06,.06],d:[-.62,.78,.0],c:[-.34,0,0],hd:[-.42,0,0],lh:[.50,.06,.10]});
G.IDLE.zhui=P({w:[-.36,-.36,.16],d:[-.22,.93,.24],lh:[.30,-.34,.26],c:[.08,-.22,0],hd:[-.04,.22,0],h:[0,-.04,0],fw:.75});G.RUN.zhui=P({w:[-.36,-.36,-.02],d:[-.34,.52,-.78],lh:[.36,-.30,.06],c:[.20,-.12,0],hd:[-.12,.1,0],h:[0,-.03,0]});
Object.assign(G.KIND,{
 // a wedge flung underarm off the left hand, the whole arm following it out
 th:{A:P({w:[-.42,-.26,.02],d:[-.35,.90,-.1],lh:[.42,.36,-.34],c:[-.16,.75,.08],hd:[0,-.6,0],h:[0,-.06,-.1],fw:1}),M:P({w:[-.42,-.28,-.04],d:[-.40,.86,-.2],lh:[.30,.18,.52],c:[.14,.0,0],h:[0,-.06,.06],fw:1.1}),E:P({w:[-.44,-.26,-.18],d:[-.50,.78,-.3],lh:[-.06,-.08,.58],c:[.30,-.62,-.06],hd:[-.1,.5,0],h:[0,-.12,.16],fw:1.3}),ro:0,arc:3.2},
 // the hammer to the sky, and down onto nothing
 cl:{A:A({w:[-.26,.34,.04],d:[-.12,.99,-.1],lh:[.44,.16,.12],c:[-.36,-.1,0],hd:[-.46,0,0],h:[0,.02,-.05],fw:.8}),M:A({w:[-.20,.10,.34],d:[-.06,.80,.6],lh:[.46,.08,.06],c:[-.04,0,0],hd:[-.3,0,0]}),E:A({w:[-.20,-.18,.44],d:[-.04,.35,.94],lh:[.44,-.06,-.02],c:[.22,.06,0],hd:[-.3,0,0],h:[0,-.06,.06],fw:1}),ro:0,arc:3.2},
 // calling a name
 cr:{A:A({w:[-.44,-.30,.12],d:[-.45,.86,.2],lh:[.34,-.28,.20],c:[.34,0,0],hd:[.24,0,0],h:[0,-.12,0],fw:.8}),M:A({w:[-.52,.02,.0],d:[-.70,.70,.05],lh:[.54,.06,.02],c:[-.34,0,0],hd:[-.50,0,0],h:[0,.02,0],fw:.9}),E:A({w:[-.54,.04,.0],d:[-.72,.68,.05],lh:[.55,.08,.02],c:[-.38,0,0],hd:[-.56,0,0],h:[0,.03,0],fw:.9}),ro:0,arc:3.2},
 // the wedge set by hand, one knee nearly down
 dz:{A:A({w:[-.40,-.10,-.10],d:[-.35,.90,-.25],lh:[.16,.44,.10],c:[-.14,.30,0],hd:[.1,-.2,0],h:[0,.02,-.1],fw:.9}),M:A({w:[-.38,-.02,-.12],d:[-.38,.86,-.36],lh:[.08,-.04,.52],c:[.34,.05,0],h:[0,-.16,.12],fw:1.4}),E:A({w:[-.36,.10,-.16],d:[-.30,.80,-.52],lh:[.05,-.60,.50],c:[.74,-.14,0],hr:[.16,0,0],hd:[-.42,.05,0],h:[0,-.36,.22],fw:1.8}),ro:0,arc:.6},
 // and what the other hand does to it
 hz:{A:A({w:[-.12,.40,-.12],d:[.06,.62,-.78],lh:[.30,-.40,.30],c:[-.30,-.35,0],hr:[-.05,-.2,0],hd:[.22,.3,0],h:[0,-.16,.0],fw:1.6}),M:A({w:[-.06,.20,.44],d:[0,.84,.55],lh:[.34,-.36,.10],c:[.16,0,0],h:[0,-.18,.12],fw:1.7}),E:A({w:[-.04,-.42,.50],d:[0,-.30,.95],lh:[.40,-.30,-.10],c:[.72,.12,0],hr:[.2,.1,0],hd:[-.42,0,0],h:[0,-.34,.24],fw:1.9}),ro:0,arc:.7},
 // the short wedge jabbed at whoever stands under the hammer
 zj:{A:A({w:[-.42,-.26,-.10],d:[-.40,.88,-.1],lh:[.36,-.10,-.26],c:[.02,.85,0],hr:[0,.3,0],hd:[0,-.8,0],h:[0,-.10,-.10],fw:1}),M:A({w:[-.42,-.24,-.16],d:[-.45,.84,-.2],lh:[.14,-.10,.48],c:[.14,.05,0],h:[0,-.12,.10],fw:1.4}),E:A({w:[-.42,-.20,-.24],d:[-.5,.80,-.3],lh:[.02,-.12,.60],c:[.20,-.55,0],hr:[0,-.2,0],hd:[0,.55,0],h:[0,-.14,.24],fw:1.7}),ro:0,arc:.55}});
const WTH={r:.0,l:.0};
// ---------- moves. 0 to 6 with the wind's four feet on the ground, 7 to 10 above it, the rest after it has let go
MV.feng={L:[
 mv('r',.74,.20,.34,26,46,2.45,{rd:'st',arc:1.25}),
 mv('l',.44,.20,.85,26,46,2.45,{rd:'st',arc:1.25}),
 mv('o',1.02,.16,1.05,31,62,2.35,{rd:'st',big:1,shock:{r:3.1,d:12,p:30,sp:13}}),
 mv('n0',.50,.62,.70,20,34,2.35,{rd:'peck',arc:.42,tk:2}),
 mv('n0',1.05,.16,.95,27,56,1.3,{rd:'rear',big:1,shock:{r:3.7,d:15,p:36,sp:12}}),
 mv('n0',.82,.20,.30,10,40,0,{rd:'lift',shock:{r:4.6,d:9,p:46,sp:17}}),
 mv('n0',.52,.34,.62,22,44,2.5,{rd:'tail',ao:PI,arc:1.15}),
 mv('th',.72,.42,.35,0,0,0,{rd:'cast'}),
 mv('cl',.62,1.5,.45,0,0,0,{rd:'call'}),
 mv('n0',1.20,1.0,.55,33,58,0,{rd:'dive',big:1,far:30}),
 mv('o',1.45,.16,1.25,35,74,2.1,{rd:'slam',big:1,far:30,shock:{r:4.0,d:16,p:40,sp:13}}),
 mv('t',.60,.16,.74,27,48,2.95,{lun:4.4,far:9}),
 mv('r',.70,.20,.36,25,44,2.45,{lun:1.6,arc:1.35}),mv('l',.46,.20,.80,26,46,2.45,{lun:1.4,arc:1.35}),
 mv('o',1.05,.16,1.10,34,72,2.4,{lun:1.4,big:1,shock:{r:3.0,d:12,p:30,sp:12}}),
 mv('dz',.58,.14,.10,16,24,1.5,{lun:1.5,arc:.7}),
 mv('hz',.70,.14,1.0,31,66,2.1,{big:1,arc:.75,shock:{r:2.6,d:12,p:30,sp:12}}),
 mv('th',.50,.30,.50,0,0,0,{hop:1}),
 mv('o',1.0,.16,1.15,34,74,2.3,{jump:11,hy:1.9,far:13,big:1,shock:{r:3.5,d:14,p:36,sp:13}}),
 mv('cr',.85,2.3,.75,0,0,0,{cry3:1}),
 mv('s',.86,.60,.95,23,44,2.5,{lun:1.6,rev:2,tk:2}),
 mv('bt',.40,.12,.60,12,42,1.5,{shock:{r:2.9,d:12,p:44,sp:16},arc:3.2}),
 mv('zj',.34,.12,.34,15,26,1.7,{lun:1.1})]};
[['坐骑横扫','椎从右边甩过来，紧跟着还有左边一下。往后滚开，别贴着飞廉绕'],['坐骑回扫','第一下躲开别急着砍，还有回来的一下'],['坐骑下劈','椎举过头顶就往后退，地上的圈是震开的范围'],['啄','飞廉连啄两下，站到它肚子旁边就啄不到'],['踏','前爪抬起来就快踩了，退出圈子。绕到后腿一样挨震'],['振翅','翅膀往后收，是要起飞。退开，或者趁它蹲着多砍两刀'],['扫尾','别站在它尾巴后面'],
 ['掷楔','楔子插在哪，雷就落在哪。插稳以后可以砍断，雷会找他'],['唤雷','雷按楔子落地的先后一道一道下来，看准哪一根先亮'],['俯冲','地上一道长线就是它的路，往旁边滚。迎着它弹开，它会摔下来'],['坠','他停在你头顶上，圈定住再滚。早滚他会跟着你'],
 ['点名','椎杆平平地举着，有时快有时慢。盯住椎头，亮了才算'],['横椎','扫完还有回来的一下，中间停多久不一定'],['回椎','扫完还有回来的一下，中间停多久不一定'],['举椎','举着不落，是等你先滚'],['下楔','他先把楔子插在你脚前，椎马上就到。往他左手边绕'],['落椎','椎砸在楔子上，雷要晚一拍才到，躲开椎还得再退一步'],['退步掷楔','他往后跳就是要扔楔子，追上去别停'],['跃劈','落点有圈，往前滚，从他底下过去'],['三呼','喊一声，落一道雷，落在你刚才站的地方。别站住'],['大转','转两圈，中间没有空，等他转完'],['连鼓','贴得太久，背后的鼓会一起响，把你震开'],['短楔','左手短楔出得快，后面多半跟着一椎']].forEach(([n,t],i)=>{MV.feng.L[i].nm=n;MV.feng.L[i].tp=t});
// ---------- what he sounds like. the voice is a voice: two reeds and a mouth that opens
let nz=null;const au=o=>{const S=G.audio;if(!S?.audible())return null;const ac=S.ac,f=G.focus,d=f&&o?hyp(o.x-f.x,o.z-f.z):0;if(d>=60)return null;
  if(zt>ac.currentTime)zt=-1;
  if(!nz||nz.sampleRate!==ac.sampleRate){nz=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}
  const g=ac.createGain();g.gain.value=.9*Math.pow(1-d/60,1.3);const c=ac.createDynamicsCompressor();g.connect(c);c.connect(S.effects);setTimeout(()=>{try{g.disconnect();c.disconnect()}catch(e){}},6000);return{ac,t:ac.currentTime,o:g}};
const nois=(q,t,v,d,type,f,f2,Q=.8,a=.004)=>{const n=q.ac.createBufferSource();n.buffer=nz;const b=q.ac.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=Q;const g=q.ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);n.connect(b);b.connect(g);g.connect(q.o);n.start(t,R()*.9);n.stop(t+a+d+.05)};
let zt=0;const thunder=(o,v=1)=>{const q=au(o);if(!q||q.t-zt<.07)return;zt=q.t;const t=q.t;nois(q,t,.75*v,.09,'highpass',2600,1200,.5,.001);for(let i=0;i<4;i++)nois(q,t+.02+i*.035+R()*.02,.45*v*(1-i*.18),.10,'bandpass',1500+R()*1600,420,.7,.002);nois(q,t+.03,.95*v,1.5,'lowpass',420,60,.6,.02);nois(q,t+.30,.42*v,2.1,'lowpass',170,48,.7,.30);
  const s=q.ac.createOscillator(),g=q.ac.createGain();s.frequency.setValueAtTime(92,t);s.frequency.exponentialRampToValueAtTime(30,t+.5);g.gain.setValueAtTime(.8*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.7);s.connect(g);g.connect(q.o);s.start(t);s.stop(t+.75)};
const voice=(o,f0,d,v,bend=.86,form=[620,1080])=>{const q=au(o);if(!q)return;const t=q.t,m=q.ac.createGain();m.gain.setValueAtTime(.0001,t);m.gain.linearRampToValueAtTime(v,t+.07);m.gain.setValueAtTime(v,t+d*.62);m.gain.exponentialRampToValueAtTime(.0001,t+d);m.connect(q.o);for(const[F,Q,k]of[[form[0],5,1],[form[1],7,.7],[2500,6,.22]]){const b=q.ac.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(F*.55,t);b.frequency.linearRampToValueAtTime(F,t+.16);b.frequency.linearRampToValueAtTime(F*.72,t+d);b.Q.value=Q;const g=q.ac.createGain();g.gain.value=k*2.4;b.connect(g);g.connect(m);for(const c of[.995,1.007]){const s=q.ac.createOscillator();s.type='sawtooth';s.frequency.setValueAtTime(f0*.84*c,t);s.frequency.linearRampToValueAtTime(f0*c,t+.12);s.frequency.linearRampToValueAtTime(f0*bend*c,t+d);const l=q.ac.createOscillator(),lg=q.ac.createGain();l.frequency.value=5.6;lg.gain.value=f0*.014;l.connect(lg);lg.connect(s.frequency);s.connect(b);s.start(t);l.start(t);s.stop(t+d+.05);l.stop(t+d+.05)}}nois(q,t,v*.25,d*.8,'bandpass',1500,800,1,.05)};
const gao=(o,v=1)=>voice(o,147,1.05,.34*v),shriek=(o,v=1)=>{voice(o,560,.62,.16*v,1.32,[1500,2700]);const q=au(o);if(q)nois(q,q.t,.18*v,.5,'bandpass',2600,4200,2.4,.04)},wingS=(o,v=1)=>{const q=au(o);if(q)nois(q,q.t,.5*v,.34,'lowpass',520,110,.8,.05)},drumS=(o,v=1,f=74)=>{const q=au(o);if(!q)return;const s=q.ac.createOscillator(),g=q.ac.createGain();s.frequency.setValueAtTime(f*2,q.t);s.frequency.exponentialRampToValueAtTime(f,q.t+.05);g.gain.setValueAtTime(.55*v,q.t);g.gain.exponentialRampToValueAtTime(.0001,q.t+.34);s.connect(g);g.connect(q.o);s.start(q.t);s.stop(q.t+.36);nois(q,q.t,.16*v,.05,'bandpass',900,700,1)};
G.fengSnd={au,nois,thunder,gao,shriek,wing:wingS,drum:drumS};
// ---------- lightning as a painter would leave it: a hard pale stroke with a dark edge, and light only round the outside
const BV='varying vec2 v;attribute float aK;varying float k0;void main(){v=uv;k0=aK;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}';
const BF=`varying vec2 v;varying float k0;uniform sampler2D uN;uniform float k,sd;void main(){float w=abs(v.x);float n=texture2D(uN,vec2(v.x*.06+sd,v.y*.21+sd)).r,n2=texture2D(uN,vec2(v.x*.21+sd*1.7,v.y*.9)).r;float W=(.30+.10*n2)*smoothstep(-.05,.5,k)*mix(.55,1.,k0);float e=fwidth(w)+.02;
 float br=smoothstep(k*1.5+.02,k*1.5-.10,n*.75+n2*.35);float core=smoothstep(W+e,W-e,w)*br,edge=smoothstep(W+.17+e,W+.17-e,w)*br;float gl=exp(-w*w*5.5)*(1.-smoothstep(.72,1.,w))*k*k0;
 vec3 c=mix(vec3(.030,.050,.130),mix(vec3(.62,.95,1.7),vec3(1.35,1.6,2.0),smoothstep(W,W*.35,w)),core);float a=max(core,edge*.92);gl_FragColor=vec4(c*a+vec3(.16,.34,.85)*gl*(1.-a),a);if(gl_FragColor.a+gl<.004)discard;}`;
const BN=7,PTS=33,PATHS=5;let BP=null;const cq=V3(),sg=V3(),pr=V3();
const pool=()=>{if(BP)return BP;BP=[];for(let i=0;i<BN;i++){const g=new T.BufferGeometry(),n=PTS*PATHS*2;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));g.setAttribute('aK',new T.BufferAttribute(new Float32Array(n),1));g.setIndex(new T.BufferAttribute(new Uint16Array(PTS*PATHS*6),1));
    const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uN:G.U.uN,k:{value:0},sd:{value:0}},vertexShader:BV,fragmentShader:BF}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;G.scene.add(m);BP.push({m,t:0,l:0})}return BP};
// a crooked line from a to b. it is only ever as crooked as it is long
const crook=(a,b,n,am)=>{const l=hyp(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1;let L=[a.slice(),b.slice()],q=am*l;while(L.length<=n/2+1){const M=[L[0]];for(let i=1;i<L.length;i++){const u=L[i-1],v=L[i],t=.36+R()*.28;M.push([lerp(u[0],v[0],t)+(R()-.5)*q,lerp(u[1],v[1],t)+(R()-.5)*q*.3,lerp(u[2],v[2],t)+(R()-.5)*q],v)}L=M;q*=.56}return L};
const lay=(paths,life)=>{const B=pool();let b=B.find(q=>!q.m.visible)||B.reduce((q,o)=>o.t/o.l>q.t/q.l?o:q);const g=b.m.geometry,p=g.attributes.position.array,u=g.attributes.uv.array,K=g.attributes.aK.array,ix=g.index.array;let n=0,q=0;cq.copy(G.cam.position);
  for(const[L,w0,w1,k]of paths.slice(0,PATHS)){const s0=n,N=Math.min(L.length,PTS);let len=0;for(let i=0;i<N;i++){const a=L[Math.max(0,i-1)],c=L[Math.min(N-1,i+1)],o=L[i];sg.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]).normalize();pr.set(o[0]-cq.x,o[1]-cq.y,o[2]-cq.z).cross(sg).normalize();const w=lerp(w0,w1,i/(N-1))*(.72+.55*R())*smooth(-.12,.35,i/(N-1)+(k<1?.3:0))*clamp(hyp(o[0]-cq.x,o[1]-cq.y,o[2]-cq.z)/13,.22,1.5);if(i)len+=hyp(o[0]-L[i-1][0],o[1]-L[i-1][1],o[2]-L[i-1][2]);for(const s of[-1,1]){p[n*3]=o[0]+pr.x*w*s;p[n*3+1]=o[1]+pr.y*w*s;p[n*3+2]=o[2]+pr.z*w*s;u[n*2]=s;u[n*2+1]=len*.35;K[n]=k;n++}if(i<N-1){const z=s0+i*2;ix[q++]=z;ix[q++]=z+2;ix[q++]=z+1;ix[q++]=z+1;ix[q++]=z+2;ix[q++]=z+3}}}
  g.setDrawRange(0,q);for(const a of['position','uv','aK'])g.attributes[a].needsUpdate=true;g.index.needsUpdate=true;b.t=0;b.l=life;b.m.material.uniforms.sd.value=R();b.m.material.uniforms.k.value=1;b.m.visible=true;return b};
const skyBolt=(x,z,s=1,y=Y0)=>{const cp=G.cam.position,a=Math.atan2(z-cp.z,x-cp.x)+(R()-.5)*2.5,top=[x+Math.cos(a)*7,y+27,z+Math.sin(a)*7],main=crook(top,[x,y+.05,z],33,.26),L=[[main,.50*s,.30*s,1]];for(let i=0;i<3;i++){const j=8+i*7+(R()*4|0),o=main[j],h=R()*TAU,l=2.2+R()*2.6;L.push([crook(o,[o[0]+Math.cos(h)*l,o[1]-l*(.7+R()*.8),o[2]+Math.sin(h)*l],9,.24),.20*s,.04,.7])}return lay(L,.42)};
const arcBolt=(a,b,s=1,life=.3)=>lay([[crook(a,b,16,.20),.40*s,.32*s,1],[crook(a,b,16,.34),.26*s,.2*s,.6]],life);
// what is about to be struck, and what is struck. by: who sent it; foe: whom it looks for when it is not the player
const zaps=[];
const strike=(x,z,o={})=>{const y=o.y??Y0,r=o.r||2.3;skyBolt(x,z,o.s||1,y);thunder({x,y,z},o.v||1);G.light(x,y+2.2,z,BLUE,13,.42,2.1);G.crack(x,y,z,r*.92,PALE);G.dust(x,y,z,9,3.4,.8);G.burst(x,y+.25,z,16,6.5,BLUE,{life:.42,size:.13,up:3.4,kind:3});for(let i=0;i<7;i++){const a=R()*TAU;G.spark(x+Math.cos(a)*r*.3,y+.1,z+Math.sin(a)*r*.3,Math.cos(a)*3.4,2+R()*4,Math.sin(a)*3.4,.7,.12+R()*.1,[.16,.15,.14],1,{g:11,a:.9})}G.shakeAt({x,y,z},.42);
  if(o.foe){const f=o.foe;if(!f.dead&&!f.gone&&hyp(f.x-x,f.z-z)<r+f.r)f.hurt(o.d,o.p,o.by,0,0,{shock:1,quiet:1});return}
  const p=G.P;if(!p||p.dead||p.state==='exec')return;const dx=p.x-x,dz=p.z-z,d=hyp(dx,dz)||.01;if(d<r+p.r*.6&&Math.abs(p.y-y)<1.8){if(o.self){const k=Math.min(o.d,p.hp-1);if(k>0)p.hurt(k,o.p,null,dx/d,dz/d,{shock:1})}else if(o.by&&!o.by.dead&&live())o.by.land(p,o.d,o.p,dx/d,dz/d,null,{shock:1})}};
const doom=(x,z,wait,o={})=>{const r=o.r||2.3;if(!o.free)[x,z]=inside(x,z);zaps.push({x,z,t:wait,T:wait,o});G.teleFx(x,o.y??Y0,z,r,wait,o.c||RED);return zaps[zaps.length-1]};
// ---------- wedges
const WG=[];let wgeo=null;
const wedges=()=>{if(WG.length)return WG;const K=new G.Kit();K.single=new G.Buf();K.vox=false;K.sub=9;G.fengWedge(K,0,.86,0,2.9);wgeo=K.single.geo();for(let i=0;i<9;i++){const m=new T.Mesh(wgeo,G.fadeMat());m.castShadow=true;m.visible=false;m.rotation.order='YXZ';G.scene.add(m);WG.push({m,st:0,x:0,y:0,z:0,t:0,at:-1,T:0,a:[0,0,0],i,out:0})}return WG};
const plant=(from,x,z,T,at,by,o={})=>{const w=wedges().find(q=>!q.st);if(!w)return null;[x,z]=inside(x,z,RIM-.2);Object.assign(w,{st:1,x,z,y:Y0,t:0,T,at,T0:at,a:[...from],by,out:0,o,hN:0,done:0});w.m.rotation.set(0,R()*TAU,0);w.tl=(R()-.5)*.36;w.tk=(R()-.5)*.36;w.m.scale.setScalar(1);w.m.visible=true;G.teleFx(x,Y0,z,1.05,T,PALE);return w};
const offW=w=>{w.st=0;w.m.visible=false};
const clearAll=()=>{for(const w of WG)offW(w);zaps.length=0;if(BP)for(const b of BP)b.m.visible=false;if(lane)lane.visible=false;if(blob)blob.visible=false};
{const c0=G.clearHaz;G.clearHaz=()=>{c0();clearAll()}}
// knocked out of the floor: whatever was on its way down goes looking for whoever drove it in
const snap=w=>{const a=w.by,p=G.P;offW(w);G.burst(w.x,Y0+.5,w.z,20,5,[1.2,1.1,.9],{life:.5,size:.11,kind:3});G.flakes(w.x,Y0+.6,w.z,9,0,0,3,1,Y0+.03);G.sfx&&G.sfx.block(p);if(!a||a.dead||!live())return;G.after(.10,()=>{if(a.dead||a.gone||!live())return;const h=a.y+1.9*a.s;arcBolt([w.x,Y0+.4,w.z],[a.x,h,a.z],1.15,.36);thunder(a,.9);G.light(a.x,h,a.z,BLUE,11,.35,2);G.burst(a.x,h,a.z,18,6,BLUE,{life:.4,size:.14,kind:3});G.slow(.35,.12);G.shake(.3);G.ui.word('还给他');p.res=Math.min(100,p.res+8);if(a.state!=='broken'&&!(a.inv>1))a.hurt(24*(p.b.dmg||1),a.aloft?150:95,p,0,0,{shock:1,quiet:1});if(a.ai&&a.ai.lost)a.ai.lost(w)})};
const hazTick=dt=>{
  if(BP)for(const b of BP)if(b.m.visible){b.t+=dt;const u=b.t/b.l;if(u>=1)b.m.visible=false;else b.m.material.uniforms.k.value=1-u*u}
  for(let i=zaps.length-1;i>=0;i--){const z=zaps[i];if(z.o.foe){const f=z.o.foe;z.x=f.x;z.z=f.z;z.o.y=f.y}z.t-=dt;if(z.t<=.22&&!z.l){z.l=1;for(let q=0;q<6;q++)G.spark(z.x+(R()-.5)*.5,(z.o.y??Y0)+.1+R()*.4,z.z+(R()-.5)*.5,0,5+R()*5,0,.24,.10,BLUE,3)}if(z.t<=0){zaps.splice(i,1);if(z.o.by&&!z.o.foe&&!live())continue;strike(z.x,z.z,z.o)}}
  const p=G.P;for(const w of WG){if(!w.st)continue;w.t+=dt;const m=w.m;
    if(!live()){offW(w);continue}
    if(w.st===1){const u=clamp(w.t/w.T),h=Math.sin(u*PI)*(1.2+.12*hyp(w.x-w.a[0],w.z-w.a[2]));m.position.set(lerp(w.a[0],w.x,u),lerp(w.a[1],Y0,u)+h,lerp(w.a[2],w.z,u));m.rotation.x=lerp(-2.6,w.tl,u*u);m.rotation.z=w.tk*u;if(R()<dt*50)G.spark(m.position.x,m.position.y+.5,m.position.z,0,0,0,.3,.10,PALE,0);
      if(u>=1){w.st=2;w.t=0;G.sfx&&G.sfx.knock&&!(G.time-w0t<.09)&&G.sfx.knock(w);w0t=G.time;G.dust(w.x,Y0,w.z,5,1.8,.5);G.burst(w.x,Y0+.2,w.z,8,4,[1.4,1.2,.9],{life:.35,size:.08,kind:3,up:2});G.shakeAt(w,.12);if(p&&!p.dead&&w.by&&!w.by.dead){const d=hyp(p.x-w.x,p.z-w.z);if(d<.95+p.r&&Math.abs(p.y-Y0)<1.4){w.by.land(p,8,16,(p.x-w.x)/(d||1),(p.z-w.z)/(d||1),null,{shock:1});}}}}
    else{m.position.set(w.x,Y0-.14,w.z);const wait=w.at>=0?w.at-w.t:9;const hum=w.at>=0?smooth(1.1,.1,wait):.15;m.rotation.x=w.tl+Math.sin(G.time*70)*.02*hum;m.rotation.z=w.tk+Math.cos(G.time*61)*.02*hum;if(R()<dt*16)G.spark(w.x+(R()-.5)*.34,Y0+.5+R()*1.1,w.z+(R()-.5)*.34,(R()-.5)*.3,.5+R()*.6,(R()-.5)*.3,.7,.10,[1.9,1.35,.5],0,{dr:.6});if(R()<dt*(5+46*hum))G.spark(w.x+(R()-.5)*.24,Y0+.9+R()*.4,w.z+(R()-.5)*.24,(R()-.5)*.5,2.2+R()*(2+5*hum),(R()-.5)*.5,.5,.09+.05*hum,BLUE,0,{dr:.4});G.light(w.x,Y0+1.1,w.z,BLUE,3.4+3*hum,0,.55+.9*hum);
      if(w.at>=0&&wait<=(w.o.warn||.62)&&!w.done){w.done=1;if(w.by&&!w.by.dead&&w.by.rig.drumAt){w.by.rig.drumAt(w.i%8,V);arcBolt([V.x,V.y,V.z],[w.x,Y0+1.2,w.z],.34,.26)}G.burst(w.x,Y0+1.2,w.z,8,3,[2.2,1.6,.6],{life:.3,size:.11,kind:3});G.teleFx(w.x,Y0,w.z,w.o.r||2.35,Math.max(.12,wait),RED)}
      if(w.at>=0&&wait<=0){offW(w);strike(w.x,w.z,{by:w.by,d:w.o.d||24,p:w.o.p||48,r:w.o.r||2.35});continue}
      // a blade across it, or anything thrown at it
      if(p&&!p.dead&&w.t>.10&&p.state==='atk'&&p.mv&&p.t>p.wt&&p.t<p.wt+p.mv.ac/p.sp+.03&&w.hN!==p.atkN){const d=hyp(w.x-p.x,w.z-p.z),R0=(p.mv.re||0)*p.s+.5;if(d<R0+.15&&(d<.85||Math.abs(angDiff(p.aim,Math.atan2(w.x-p.x,w.z-p.z)))<(p.mv.arc||G.KIND[p.mv.k]&&G.KIND[p.mv.k].arc||.8)+.4)){w.hN=p.atkN;snap(w);continue}}
      for(const s of G.shots)if(s.by&&s.by.isP&&hyp(s.x-w.x,s.z-w.z)<.75&&Math.abs(s.y-Y0-.8)<1.3){s.t=0;snap(w);break}}}};let w0t=0;
// ---------- where the dive will pass
let lane=null,blob=null;const mkLane=()=>{if(lane)return lane;lane=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{k:{value:0},f:{value:0},L:{value:1},uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k,f,L;uniform sampler2D uN;void main(){float x=abs(v.x-.5)*2.,y=1.-v.y,m=y*L;vec2 q=vec2(v.x*.9,m*.055);float n=texture2D(uN,q).r,n2=texture2D(uN,vec2(v.x*3.1,m*.09+.37)).r,n3=texture2D(uN,vec2(m*.13,.71)).r;float wob=(n3-.5)*.10,ex=x+wob;float dry=smoothstep(.34,.60,n2+.16*(1.-smoothstep(0.,.5,abs(ex-.88)/.10)));float ed=smoothstep(.76,.83,ex)*smoothstep(1.,.95,ex)*dry;float run=smoothstep(f+.03,f-.03,y+(n-.5)*.10);float u=m*.62-x*.95*(.8+.5*n3),fq=fract(u),id=floor(u);float vane=smoothstep(.0,.10,fq)*smoothstep(.62+.2*n,.40,fq)*smoothstep(.70,.52,x+.10*sin(id*7.)+wob)*smoothstep(.02,.05,x)*smoothstep(.36,.52,n2+.08);float a=(ed*.95+vane*.50*run+run*.09*smoothstep(1.,.7,x))*(.62+.7*n)*smoothstep(0.,.06,y)*smoothstep(1.,.88,y)*k;gl_FragColor=vec4(vec3(2.4,.40,.15)*a,a*.35);if(a<.004)discard;}'}));lane.renderOrder=4;lane.visible=false;lane.frustumCulled=false;G.scene.add(lane);return lane};
// where he is over the floor. the moon throws his shadow a long way off
const mkBlob=()=>{if(!blob){blob=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0},uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k;uniform sampler2D uN;void main(){float n=texture2D(uN,v*.16+.3).r;float r=length(v*vec2(1.,1.+.9*abs(v.x)));float a=smoothstep(1.,.25,r+(n-.5)*.35)*k;gl_FragColor=vec4(.012,.016,.03,a);if(a<.004)discard;}'}));blob.renderOrder=2;blob.visible=false;G.scene.add(blob)}return blob};
G.hook('warm',w=>{w.show(pool()[0].m);w.show(mkLane());w.show(mkBlob());w.body('lian',null,1)},'*');
const under=(a)=>{mkBlob();const on=a&&a.mtd&&!a.dead&&a.y>Y0+.6&&hyp(a.x-C[0],a.z-C[2])<15.2;blob.visible=!!on;if(on){const h=a.y-Y0;blob.position.set(a.x,Y0+.05,a.z);blob.rotation.y=a.ho.yaw;blob.scale.set(6.2,1,3.6);blob.material.uniforms.k.value=smooth(.6,1.6,h)*.62}};
// ---------- the curse he leaves: thunder that comes half a beat late, for whoever it was meant for
G.CURSES.thunder={n:'迟雷',c:BLUE,from:'呼名者·皋',up:'弹开、格住或擦着闪开一下，半拍以后雷落在出手的人头上',down:'每次喝息，雷也会找到你刚才站的地方',line:'他喊的是别人的名字。应他的，一直是同一个。'};
{const h0=G.Actor.prototype.hurt;G.Actor.prototype.hurt=function(d,p,by,dx,dz,o){const pf=this.perf,res0=this.res,r=h0.call(this,d,p,by,dx,dz,o);if(this.isP&&this.curse==='thunder'&&by&&by!==this&&!by.dead&&by.mon&&(r===3||r===5||r===4&&this.gOk&&this.t<.4||r===2&&this.perf&&!pf)&&!(G.time-(this.thT??-9)<2.4)){this.thT=G.time;const me=this;doom(by.x,by.z,.46,{foe:by,by:me,y:by.y,r:1.5,s:.8,v:.7,d:17*(me.b.dmg||1),p:26,c:PALE,free:1})}return r}}
let heal0=0;const curseTick=()=>{const p=G.P;if(!p||p.curse!=='thunder'){heal0=0;return}const on=p.state==='heal'&&p.did?1:0;if(on&&!heal0&&!p.dead)doom(p.x,p.z,1.05,{self:1,y:p.y,r:1.7,s:.8,v:.7,d:20,p:30,free:1});heal0=on};
{const c0=G.combatTick;G.combatTick=dt=>{c0(dt);if(!G.P)return;hazTick(dt);curseTick();const fa=G.run&&G.run.bs&&G.run.bs.feng;under(fa&&fa.a)}}
// ---------- man and wind
const NEST={y:-.66,p:.05,n1:.55,n2:.75,hd:1.0,wo:.0,wu:.02,tl:.2,ny:.5},STAND={wo:.10,wu:.02,n1:.26,n2:.10,hd:-.05},WALK={wo:.12,wu:.06,n1:.34,n2:.1},HOV={wo:1,wu:.12,wf:.78,wr:1.25,fly:1,p:-.46,n1:.66,n2:.34,hd:-.10,wt:-.46,cl:.15},CRZ={wo:1,wu:.16,wf:.42,wr:1.0,fly:1,p:-.20,n1:.34,n2:.1,hd:-.05,tl:.3,wt:-.46},WIND={wo:.92,wu:.62,wf:.12,wr:1.4,fly:1,p:-.72,n1:.10,n2:.5,hd:.55,wt:-.5,cl:.7},DIVE={wo:.60,wu:.42,wf:0,fly:1,p:.46,n1:.42,n2:.12,hd:-.46,cl:.9,tl:.5},SKIM={wo:1.02,wu:.10,wf:0,fly:1,p:-.16,n1:.58,n2:.22,hd:-.24,cl:1,tl:.6,wt:-.36},DROP={wo:.70,wu:.85,wf:0,fly:1,p:-.26,cl:1,n1:.55,hd:.1},CRASH={y:-.60,p:.16,r:.26,n1:.95,n2:.35,hd:.25,wo:.95,wu:-.10,wL:-.15,j:.7},KNEEL={y:-.58,p:.20,n1:.85,n2:.30,hd:.35,wo:.80,wu:-.06,wR:-.35,j:.5},SHY={p:-.22,n1:-.25,hd:-.2,wo:.55,wu:.5,fw:.7,fy:-.42,fz:.34,j:1},REAR={p:-.62,y:.04,z:.10,n1:.20,n2:.10,hd:.30,fw:1,fy:-.34,fz:.38,wo:.75,wu:.62,j:.8},FOLD={y:-.86,p:.30,n1:1.0,n2:.5,hd:.5,wo:.9,wu:-.2,r:.2};
// run in under him while he is busy and he has to sink to see you: that is when a sword reaches
// ropes and poles stand at the rim: he keeps within them, and a pass ends where the paving does
const FAR=14.2,toRim=(x,z,w)=>{const bx=x-C[0],bz=z-C[2],s=Math.sin(w),c=Math.cos(w),b=bx*s+bz*c;return-b+Math.sqrt(Math.max(1,b*b-(bx*bx+bz*bz)+FAR*FAR))};
const low8=(d,top)=>lerp(1.7,top,smooth(3.6,7.4,d));
G.Feng=class extends G.Actor{
  reset(x,y,z,yaw){if(!this.ho){const h=G.makeChar('lian',null,1);this.ho={rig:h.rig,mesh:h.mesh,own:h.mesh.userData};G.scene.add(h.mesh);h.rig.step=(hind,sd)=>{const h=this.ho;if(!h.vis||this.aloft)return;G.sfx&&G.sfx.hoof&&G.sfx.hoof(h,.4);h.rig.world(hind?(sd>0?15:19):(sd>0?8:11),0,0,0,V);G.dust(V.x,h.y,V.z,3,1.4,.5)};h.rig.flap=k=>{const h=this.ho;if(!h.vis||this.dead)return;wingS(h,.35+.5*k);if(this.y<Y0+5)G.dust(h.x,Y0,h.z,5+6*k|0,5.4,1.0)}}
    super.reset(x,y,z,yaw);Object.assign(this.ho,{mode:'ride',x,y,z,yaw,ty:yaw,v:0,tv:0,tr:3,acc:9,dec:12,w:0,t:0,vis:1,al:0,ta:0,ak:3,vy:0});this.ho.own.uDis.value=0;this.ho.mesh.visible=true;this.ho.rig.to(NEST,60);this.aloft=0;this.shy=0;this.lit=0;this.flash8=0;this.rig.dr&&this.rig.dr.fill(0);this.rig.call=0;this.rig.wedge=1;this.rig.hoop=1;this.mount(1);this.camAt={x,z};this.cA=null;clearAll();return this}
  mount(on){this.mtd=on;this.r=on?.80:.62;this.rig.noGrip=1;this.floor=on?this.hpM*.5:0;if(!on){this.rig.ride=null;this.camAt=null;for(const f of this.rig.feet){f.on=0;f.t=1}}else this.rig.ride={sad:V3(0,1.5,0),rein:V3(.05,1.8,.2),pit:0,rol:0,tw:0,both:0,back:(lx,lz)=>{if(Math.abs(lx)>.27||lz>-.03||lz<-.60)return null;const q=this.ho.rig.pos[0],z=this.rig.pos[0].z+lz-q.z;return q.y+.02+.25*Math.sqrt(1-(lx/.29)**2)-z*Math.sin(this.ho.rig.pit)}}}
  remove(){super.remove();if(this.ho)G.scene.remove(this.ho.mesh);clearAll()}
  hull(x,z){if(!this.mtd)return this;const h=this.ho,s=Math.sin(h.yaw),c=Math.cos(h.yaw),t=clamp((x-this.x)*s+(z-this.z)*c,-1.1,1.15);return this.hu={x:this.x+s*t,z:this.z+c*t}}
  steer(yaw,v,tr=2.6){const h=this.ho;h.ty=yaw;h.tv=v;h.tr=tr}
  drive(dt){const h=this.ho,p=G.P,dv=h.tv-h.v;h.v+=clamp(dv,-h.dec*dt,h.acc*dt);const y0=h.yaw,mt=h.tr*dt;h.yaw+=clamp(angDiff(h.yaw,h.ty),-mt,mt);h.w=damp(h.w,angDiff(y0,h.yaw)/Math.max(dt,.001),9,dt);const dx=Math.sin(h.yaw)*h.v*dt,dz=Math.cos(h.yaw)*h.v*dt;
    if(this.aloft){this.kx=this.kz=0;let x=this.x+dx+(h.sx||0)*dt,z=this.z+dz+(h.sz||0)*dt;[x,z]=inside(x,z,FAR);h.al=damp(h.al,h.ta,h.ak,dt);this.x=x;this.z=z;this.y=Y0+Math.max(0,h.al)}
    else if(h.al>0){// nothing under him any more
      h.vy-=26*dt;h.al+=h.vy*dt;let[x,z]=inside(this.x+dx,this.z+dz,Math.max(12.5,hyp(this.x-C[0],this.z-C[2])-dt*16));this.x=x;this.z=z;if(h.al<=0){h.al=0;h.vy=0;this.y=Y0;G.shakeAt(this,.75);G.dust(x,Y0,z,26,5.5,1.3);G.crack(x,Y0,z,3,[.5,.45,.35]);G.sfx&&(G.sfx.smash?G.sfx.smash(this):G.sfx.boom(this,5));if(this.state==='broken')this.t=Math.min(this.t,.25)}else this.y=Y0+h.al}
    else if(Math.abs(h.v)>.02)G.walk(this,dx,dz,this.r);
    // nobody stands inside it
    if(!this.aloft&&p&&!p.dead&&p.state!=='evade'&&p.state!=='leap'&&p.state!=='exec'&&p.state!=='blink'&&h.v<9)for(const o of[1.15,-1.0]){const x=this.x+Math.sin(h.yaw)*o,z=this.z+Math.cos(h.yaw)*o,dx=p.x-x,dz=p.z-z,d=hyp(dx,dz)||1,m=.62+p.r;if(d<m&&Math.abs(p.y-this.y)<1.4)G.walk(p,dx/d*(m-d),dz/d*(m-d),p.r)}}
  liftOff(){const h=this.ho;this.aloft=1;h.al=Math.max(.05,h.al);h.vy=0;h.sx=h.sz=0}
  settle(){this.aloft=0;const h=this.ho;h.al=0;h.vy=0;h.sx=h.sz=0;this.y=Y0;[this.x,this.z]=inside(this.x,this.z,14.4)}
  // out of the air and along the paving on one shoulder
  crash(){if(!this.aloft)return;const h=this.ho;this.aloft=0;h.vy=-3;h.sx=h.sz=0;h.tv=0;h.dec=11;h.v=Math.min(h.v,11);this.state='reel';this.t=-1.7;this.mv=null;this.trail.on=false;this.crs=1.9;this.po+=70;this.poT=6;if(lane)lane.visible=false;if(this.ai&&this.ai.fell)this.ai.fell();G.slow(.25,.35);G.ui.word('坠');shriek(this,1.1);G.flakes(this.x,this.y+1.4,this.z,22,0,0,4,1.4,Y0+.03);if(this.po>=this.poM&&this.state!=='broken')this.crack()}
  opened(by,k,gun){const dv=this.mtd&&this.aloft;super.opened(by,k,gun);if(!this.mtd)return;this.kx=this.kz=0;this.ho.tv=0;this.ho.dec=30;if(dv)this.crash();else this.shy=.7}
  pry(by){const dv=this.mtd&&this.aloft&&this.state==='atk'&&this.mv&&this.mv.rd==='dive';super.pry(by);if(dv&&this.aloft&&this.state!=='broken')this.crash()}
  crack(dx,dz){super.crack(dx,dz);if(lane)lane.visible=false;if(this.mtd){const h=this.ho;this.kx=this.kz=0;h.tv=0;h.dec=20;if(this.aloft){this.aloft=0;h.vy=-2;h.sx=h.sz=0;this.brk+=.5;if(this.ai&&this.ai.fell)this.ai.fell()}}}
  die(by,dx,dz){super.die(by,dx,dz);zaps.length=0;for(const w of WG)if(w.st)offW(w);if(lane)lane.visible=false}
  begin(m,tag){this.bnd=0;const tf=G.teleFx;if(m.rd==='slam')G.teleFx=()=>null;/* the ring is laid on the paving later, not in the air under him */super.begin(m,tag);G.teleFx=tf;const h=this.ho,p=G.P;this.w8=0;this.lk0=0;this.bs=0;if(m.rd==='slam'||m.rd==='dive')this.sj=null;if(m.hop){const s=Math.sin(this.aim),c=Math.cos(this.aim);this.kx=-s*15;this.kz=-c*15;this.hopT=.36}if(m.rd==='dive'){shriek(this)}}
  // the ring starts under the hammer, not under his feet
  shockAt(m){return m.k==='hz'?2.05:super.shockAt(m)}
  // two of them on you at once is already a good deal: from the saddle he hits a little lighter
  land(t,d,...r){return super.land(t,this.mtd?d*.88:d*.96,...r)}
  // ---- what each saddle move asks of the wind. runs before the common clock so that the two agree
  sad(dt){const m=this.mv,h=this.ho,p=G.P,x=this.t-this.wt,u=this.t/this.wt,ang=Math.atan2(p.x-this.x,p.z-this.z),d=hyp(p.x-this.x,p.z-this.z);
    if(m.rd==='st'){h.tv=x<0&&d>2.6?2.4:0;h.dec=14;if(x<-.15&&Math.abs(angDiff(h.yaw,ang))>.7)this.steer(ang,h.tv,1.5);else h.ty=h.yaw}
    else if(m.rd==='peck'){h.dec=24;if(x<-.10)this.steer(ang,d>3.4?2.6:0,2.6);else{h.ty=h.yaw;const q=x/m.ac;h.tv=x>0&&x<m.ac&&(q<.28||q>.5&&q<.78)?4.6:0;h.acc=40}if(x<0)this.aim=h.yaw}
    else if(m.rd==='rear'){h.tv=x<0&&this.t<.25?1.4:0;h.dec=16;if(u<.6)this.steer(ang,h.tv,2.8);else h.ty=h.yaw}
    else if(m.rd==='tail'){h.tv=0;h.dec=20;if(x<0)h.ty=h.yaw;else if(x<m.ac)this.steer(h.yaw+(this.whl||1)*1.2,0,3.4);this.aim=h.yaw}
    else if(m.rd==='lift'){h.tv=0;h.dec=20;h.ty=h.yaw;if(x>=0&&!this.aloft){this.liftOff();h.ak=2.6;h.ta=3.3;for(let i=0;i<34;i++){const a=R()*TAU;G.spark(this.x+Math.cos(a),Y0+.2,this.z+Math.sin(a),Math.cos(a)*9,.6+R(),Math.sin(a)*9,.8,.5+R()*.4,[.17,.15,.13],1,{a:.3,gs:1.2,dr:1.6})}wingS(this,1.3);if(!p.dead&&p.state!=='evade'&&d<6.5&&Math.abs(p.y-Y0)<1.5){p.kx+=(p.x-this.x)/d*9;p.kz+=(p.z-this.z)/d*9}}}
    else if(m.rd==='cast'){this.back8(ang,d,dt);this.steer(ang,0,3);h.ta=low8(d,3.2);h.ak=2.4;if(x>=0&&this.w8<3&&x>=this.w8*m.ac/3){const i=this.w8++;this.throw3(i)}}
    else if(m.rd==='call'){this.back8(ang,d,dt);this.steer(ang,0,2.4);h.ta=low8(d,3.5);h.ak=2}
    else if(m.rd==='dive'){h.ak=x<0?3:15;
      if(x<0){if(u>.52&&!this.lk0){this.lk0=1;this.aimF=Math.atan2(p.x+(p.vx||0)*.12-this.x,p.z+(p.vz||0)*.12-this.z);const L=clamp(Math.min(d+8.5,toRim(this.x,this.z,this.aimF)+.6),8,27);this.dL=L;this.mv={...m,ac:L/18.5+.05};const l=mkLane();l.position.set(this.x+Math.sin(this.aimF)*L*.5,Y0+.06,this.z+Math.cos(this.aimF)*L*.5);l.rotation.y=this.aimF;l.scale.set(2.7,1,L);l.material.uniforms.L.value=L;l.visible=true;l.position.y=Y0+.06}
        if(this.lk0)this.aim=this.aimF;this.steer(this.lk0?this.aimF:ang,u>.6?-2.4:0,4.4);h.dec=9;h.ta=u<.6?3.9:3.2;if(this.lk0&&lane){lane.material.uniforms.k.value=smooth(.52,.66,u)*(.8+.2*Math.sin(G.time*30)*smooth(.8,.95,u));lane.material.uniforms.f.value=smooth(.52,.98,u)}}
      else{this.aim=this.aimF;const T1=this.dL/18.5;if(x<m.ac){h.acc=150;h.tv=18.5;h.ty=this.aimF;const by=(this.dL-8.2)/18.5+.10;if(!this.bnd&&x>by){const f=Math.atan2(C[0]-this.x,C[2]-this.z),q=angDiff(this.aimF,f);this.bnd=Math.abs(q)>.15&&Math.abs(q)<2.6?Math.sign(q):R()<.5?1:-1}if(this.bnd){h.ty=this.aimF+this.bnd*1.35;h.tr=3.4;h.tv=15}h.ta=x<T1*.80?.42:3.0;if(x>T1*.80)h.ak=2.4;this.graze(dt);if(lane)lane.material.uniforms.k.value=Math.max(0,1-x/.35)}else{h.tv=7;h.dec=13;h.ta=3.6;h.ak=2.6;if(lane)lane.visible=false}}}
    else if(m.rd==='slam'){const tx=p.x,tz=p.z;if(x<0){h.ta=4.2;h.ak=3.2;if(u<.66){const k=1-Math.exp(-5.2*dt);h.tv=0;h.ty=ang;h.tr=3;this.x+=(tx-this.x)*k;this.z+=(tz-this.z)*k;if(d<1)h.ty=h.yaw}else{if(!this.lk0){this.lk0=1;h.tv=0;h.v=0;[this.x,this.z]=inside(this.x,this.z,13.2);this.ringOn(m,this.wt-this.t,Y0)}h.ty=h.yaw;const f=(this.wt-this.t);if(f<.24){h.ak=30;h.ta=4.2*smooth(0,.24,f)}else h.ta=4.7}}
      else if(this.aloft){this.settle();G.dust(this.x,Y0,this.z,24,5,1.2);G.shakeAt(this,.8);G.sfx&&G.sfx.smash&&G.sfx.smash(this)}else{h.tv=0;h.ty=h.yaw}}}
  // wings and claws at the height of a man's chest
  graze(dt){const h=this.ho,m=this.mv,s=Math.sin(h.yaw),c=Math.cos(h.yaw),p=G.P;if(R()<dt*60)G.dust(this.x-s*1.5,Y0,this.z-c*1.5,3,3.4,.8);
    if(p&&!this.hit.has(p)&&G.hostile(this,p)&&h.al<1.5&&Math.abs(p.y-Y0)<1.6){const dx=p.x-this.x,dz=p.z-this.z,f=dx*s+dz*c,l=dx*c-dz*s;if(f>-.9&&f<1.9&&Math.abs(l)<1.02+p.r){this.hit.add(p);const q=l>=0?1:-1;this.land(p,m.d,m.p,s*.75+c*q*.65,c*.75-s*q*.65,null,{shock:0})}}}
  // he does not let you stand under him while he works
  back8(w,d,dt){const h=this.ho,v=d<7.2?clamp((7.2-d)*1.4,0,2.6):0,c=hyp(this.x-C[0],this.z-C[2])>13?.3:1;h.sx=damp(h.sx||0,-Math.sin(w)*v*c,4,dt);h.sz=damp(h.sz||0,-Math.cos(w)*v*c,4,dt)}
  hand(out){this.rig.world(5,-.02,-.08,0,out);return[out.x,out.y,out.z]}
  // the first where you are, then where you would like to go
  throw3(i){const p=G.P,a=Math.atan2(p.x-this.x,p.z-this.z),q=[[0,0],[1,.6],[-1,.6]][i],sd=(this.sd0||1),k=i===0?0:3.0+R()*.6,b=a+sd*q[0]*PI/2;const x=p.x+Math.sin(b)*k+(i?0:(p.vx||0)*.35),z=p.z+Math.cos(b)*k+(i?0:(p.vz||0)*.35);if(!i)this.nx=[];const w=plant(this.hand(V),x,z,.46,-1,this,{});this.rig.wedge=0;this.wgT=.16;G.sfx&&G.sfx.dodge(this);if(w)this.nx.push(w)}
  // the lens lies lower while he is up there, so that all of him is under the bar with his name; and comes in once he is only a man
  lens(){const D=G.BOSSES.feng;D.view=!this.mtd?'five':this.aloft?'robe':'ride'}
  tick(dt){const h=this.ho,hs=this.hs>0;this.mvd=1;this.lens();
    if(this.wgT>0&&!hs&&(this.wgT-=dt)<=0)this.rig.wedge=1;if(this.crs>0&&!hs)this.crs-=dt;if(this.hopT>0&&!hs)this.hopT-=dt;
    if(!this.mtd){if(!hs&&this.state==='atk')this.foot(dt);super.tick(dt);if(!hs)this.loose(dt);return}
    if(!hs&&!this.dead&&!(this.emerge>0)){if(this.state==='atk'&&this.mv.rd)this.sad(dt+0);this.drive(dt);this.shy=Math.max(0,this.shy-dt)}
    const X=this.x,Y=this.y,Z=this.z,air=this.aloft||h.al>0;this.aX=air?[X,Y,Z]:null;super.tick(dt);this.aX=null;if(air&&this.mtd){this.x=X;this.y=Y;this.z=Z;this.kx=this.kz=0}this.mvd=1;if(this.mtd)this.eye(dt)}
  // the lens is told of a point that never runs round you faster than you could follow
  eye(dt){const p=G.P,c=this.camAt;if(!p||!c)return;const dx=this.x-p.x,dz=this.z-p.z,d=hyp(dx,dz),w=Math.atan2(dx,dz);if(this.cA==null){this.cA=w;this.cV=0;this.cD=d}const m=this.mv,dive=this.state==='atk'&&m&&m.rd==='dive'&&this.t>this.wt*.55&&this.t<this.wt+m.ac*.8,df=angDiff(this.cA,w),lim=this.aloft?(dive?.35:1.7+1.2*smooth(.7,1.8,Math.abs(df))):.6+2.4*smooth(.6,2.2,d);const tv=clamp(df*3.4,-lim,lim);this.cV=damp(this.cV||0,tv,8,dt);this.cA+=this.cV*dt;this.cD=damp(this.cD,clamp(d,2.4,9),4,dt);c.x=p.x+Math.sin(this.cA)*this.cD;c.z=p.z+Math.cos(this.cA)*this.cD}
  // ---- on his own feet, the parts the common clock knows nothing about
  foot(dt){const m=this.mv,x=this.t-this.wt,p=G.P;
    if(m.k==='dz'&&x>=.08&&!this.w8){this.w8=1;const q=1.55*this.s;this.rig.wedge=0;this.wgT=1.1;const X=this.x+Math.sin(this.aim)*q,Z=this.z+Math.cos(this.aim)*q;this.pin=plant(this.hand(V),X,Z,.06,-1,this,{})}
    if(m.hop){if(x>=0&&this.w8<3&&x>=this.w8*m.ac/3){const i=this.w8++,a=Math.atan2(p.x-this.x,p.z-this.z)+[0,.0,.0][i],q=[[0,0],[1,2.7],[-1,2.7]][i],X=p.x+Math.cos(a)*q[0]*q[1]+(p.vx||0)*.25,Z=p.z-Math.sin(a)*q[0]*q[1]+(p.vz||0)*.25;if(!i)this.pat=R()<.5?[.75,1.15,1.95]:[.75,1.55,1.85];plant(this.hand(V),X,Z,.38,this.pat[i],this,{d:24,p:44});this.rig.wedge=0;this.wgT=.12;G.sfx&&G.sfx.dodge(this)}}
    if(m.cry3&&x>=0){if(!this.pat3)this.pat3=[[0,.85,1.25],[0,.45,1.45],[0,.62,1.24]][R()*3|0];if(this.w8<3&&x>=this.pat3[this.w8]){const l=this.w8===2;this.w8++;this.shout(l?1.25:1);doom(p.x+(p.vx||0)*.22,p.z+(p.vz||0)*.22,l?.86:.74,{by:this,d:22,p:38,r:l?2.7:2.3})}if(this.w8>=3&&x>m.ac-.05)this.pat3=null}}
  shout(k=1){this.cl=1;gao(this,k);G.ui.word('皋');this.rig.world(2,0,.02,.2,V);G.ringFx(V.x,Y0+(this.y-Y0),V.z,.5,5.5*k,.55,PALE,.25)}
  // what the man does while the wind decides
  posK(S,dt){if(!this.mtd){if(this.vault)return[this.vault,14];if(this.state==='atk'&&this.mv.hop&&this.hopT>0)return[G.KIND.th.A,22];if(S==='act'&&this.aP)return[this.aP,9];return null}
    if(S==='free')return[this.asleep?SLUMP:REST,7];if(S==='act')return[this.aP||CRY,8];if(S==='reel')return[SLUMP,14];if(S==='broken'&&!this.ex)return[SLUMP,9];if(S==='atk'){const m=this.mv,x=this.t-this.wt;if(m.rd==='dive')return[x<0?CRY:P({...REST,c:[.55,0,0],hd:[-.5,0,0],w:[-.42,-.20,-.16],d:[-.4,.35,-.85]}),10];if(m.rd==='slam'&&x<-.30)return[G.KIND.o.A,8];if(m.k==='n0')return[REST,8]}return null}
  gait(dt){const h=this.ho,g=h.rig,S=this.state,m=this.mv;let o=STAND,k=8;
    if(this.aloft){o=HOV;k=5;const v=Math.abs(h.v);if(v>4)o=CRZ;if(S==='atk'){const x=this.t-this.wt,u=this.t/this.wt;if(m.rd==='dive'){if(x<0){o=u<.85?WIND:DIVE;k=u<.85?5:16}else{const T1=this.dL/18.5;o=x<.12?DIVE:x<T1*.80?SKIM:{...CRZ,p:-.30,wf:.6};k=x<.12?16:x<T1*.8?12:5}}else if(m.rd==='slam'){o=x<-.26?{...HOV,wf:.6,wr:1.5}:DROP;k=x<-.26?6:18}else if(m.rd==='call'||m.rd==='cast')o={...HOV,p:-.44}}}
    else if(h.al>0){o=CRASH;k=9}
    else if(S==='atk'){const u=this.t/this.wt,x=this.t-this.wt;
      if(m.rd==='peck'){const q=x/m.ac;if(x<0){o={...STAND,p:-.10,n1:-.42,n2:-.10,hd:.55,wo:.3,wu:.3};k=11}else if(q<1){const a=q<.5?q*2:q*2-1;o=a<.5?{...STAND,p:.12,n1:.92,n2:.62,hd:-.62,j:.7,wo:.3,wu:.3}:{...STAND,p:-.06,n1:-.2,n2:0,hd:.4,wo:.3,wu:.3};k=a<.5?30:14}else o={...STAND,n1:.3}}
      else if(m.rd==='rear'){if(u<1){const q=smooth(.1,.6,u);o={...REAR,p:REAR.p*q,fw:q};k=9}else{o={p:.16,y:-.12,n1:.4,hd:.1,wo:.6,wu:-.05};k=x<m.ac+.2?28:6}}
      else if(m.rd==='lift'){o=u<.80?{y:-.30,p:-.06,n1:.25,wo:.95,wu:.85,wt:-.1}:{y:-.16,p:-.2,wo:1,wu:-.55,wt:-.3};k=u<.80?8:22}
      else if(m.rd==='tail'){o=x<0?{...STAND,b:-(this.whl||1)*.55,ny:-(this.whl||1)*.6,p:.10}:{...STAND,b:(this.whl||1)*.6,p:.14,y:-.05,tl:.55};k=x<0?9:20}
      else if(m.rd==='slam'){o={y:-.34,p:.10,n1:.3,wo:.95,wu:-.05};k=x<.3?24:6}
      else{const q=smooth(.05,.4,u),sd=m.k==='h2'||this.lm===this.M.L[1]?-1:1;o=x<0?{...STAND,wo:.02,wu:-.16*q,p:m.k==='o'?-.20:-.04,r:.13*sd*q*(m.k==='o'?0:1),n1:.42,n2:.2,b:.0001,ny:-.35*sd*q}:{...STAND,wo:.02,wu:-.16,p:.10,y:-.12,r:-.10*sd*(m.k==='o'?0:1),n1:.5,n2:.2};k=x<0?8:16}}
    else if(S==='broken'){o=this.ex&&this.t>0?KNEEL:KNEEL;k=7}else if(this.crs>0){o=CRASH;k=9}else if(S==='act'){o=this.aO||SHY;k=6}else if(this.shy>0){o=SHY;k=13}else if(this.asleep)o=NEST;else if(Math.abs(h.v)>.6)o=WALK;
    if(!o.b)o={...o,b:clamp(h.w*.20,-.45,.45),ny:(o.ny||0)+clamp(h.w*.18,-.4,.4),r:(o.r||0)-(this.aloft?clamp(h.w*.24,-.5,.5):0)};
    // it looks at you with one eye, as birds do
    if(!this.asleep&&(S==='free'||S==='atk'&&m.rd!=='dive')&&G.P){const a=clamp(angDiff(h.yaw,Math.atan2(G.P.x-this.x,G.P.z-this.z)),-1,1);o={...o,ny:(o.ny||0)+a*.8};if(this.aloft)o.hd=(o.hd||0)+.18}
    g.to(o,k)}
  pose(dt){if(this.aX){[this.x,this.y,this.z]=this.aX}const h=this.ho,g=this.rig;
    if(this.mtd){h.x=this.x;h.y=this.y;h.z=this.z;this.ly=this.y;if(dt>.001)this.gait(dt);h.rig.solve(this.x,this.y,this.z,h.yaw,h.v,h.w,dt);
      const r=g.ride,q=h.rig,S=this.state,m=this.mv;r.sad.copy(q.saddle);r.pit=q.pit*.55;r.rol=q.A.r;r.rein.set(.07,.34,-.10).applyQuaternion(q.q[2]).add(q.pos[2]);const aim=S==='atk'?this.aim:G.P&&(S==='free'||S==='reel')&&!this.asleep&&live()?Math.atan2(G.P.x-this.x,G.P.z-this.z):h.yaw,lim=S==='atk'?2.4:1.1;let tw=clamp(angDiff(h.yaw,aim),-lim,lim);if(m&&(m.rd==='dive'||m.rd==='tail'))tw=0;r.tw=damp(r.tw,tw,S==='atk'?11:5,dt);r.up=damp(r.up||0,S==='atk'&&(m.k==='o'||m.k==='cl'||m.k==='th')?.10:0,8,dt);
      const K=G.KIND[m&&m.k];r.both=S==='act'||S==='atk'&&(m.k!=='n0'||m.rd==='dive')?1:0;this.yaw=h.yaw;super.pose(dt);this.yaw=h.yaw}
    else super.pose(dt);if(dt>.001)this.wear(dt)}
  // the drums, the mouth, and what the two of them look like by now
  wear(dt){const h=this.ho,g=this.rig,u=h.own,S=this.state,m=this.mv;h.vis=!this.gone&&!this.hide&&h.mode!=='gone'&&(!G.focus||hyp(h.x-G.focus.x,h.z-G.focus.z)<60);h.mesh.visible=h.vis;
    let want=this.asleep||this.dead?0:this.base8||0,call=this.cl||0;if(this.cl>0)this.cl=Math.max(0,this.cl-dt*1.15);
    if(S==='atk'){const x=this.t/this.wt;if(m.k==='cl'||m.cry3)want=8*smooth(.05,.95,x);else if(m.k==='bt')want=8*smooth(.1,.9,x);else if(m.big)want=Math.max(want,4*smooth(.2,1,x));if(m.k==='cl'&&x<1)call=Math.max(call,smooth(.2,.8,x))}if(S==='act'&&this.w8a!=null)want=this.w8a;
    this.lit=damp(this.lit,want,want>this.lit?14:5,dt);for(let i=0;i<8;i++)g.dr[i]=damp(g.dr[i],clamp(this.lit-i),16,dt);g.call=damp(g.call,Math.min(1,call*1.4),20,dt);g.spin+=dt*(.06+.10*this.lit)*(this.dead?.2:1);g.sway=damp(g.sway,clamp((this.vs||0)*.1,-.3,.3),6,dt);
    if(this.vis&&this.lit>.4){const n=Math.min(8,Math.ceil(this.lit));g.drumAt((G.time*9|0)%n,V);if(R()<dt*(4+this.lit*4))G.spark(V.x+(R()-.5)*.2,V.y+(R()-.5)*.2,V.z+(R()-.5)*.2,(R()-.5)*2,(R()-.5)*2,(R()-.5)*2,.22,.09,BLUE,3);G.light(this.x,this.y+2.6,this.z,BLUE,7,0,.09*this.lit)}
    if(h.mode==='ride'){u.uFlash.value.copy(this.own.uFlash.value);u.uFlash.value.w*=.4;u.uRim.value.copy(this.own.uRim.value).multiplyScalar(.45);if(this.aloft&&!this.dead){const q=.55+.2*Math.sin(G.time*2.1);u.uRim.value.x+=1.0*q;u.uRim.value.y+=1.35*q;u.uRim.value.z+=1.9*q}u.uPeel.value=.02+.20*(1-clamp((this.hp/this.hpM-.5)*2));if(this.emerge>0)u.uDis.value=clamp(this.emerge)}
    if(this.aloft&&this.vis&&R()<dt*5){const a=R()*TAU;G.spark(this.x+Math.cos(a)*2,this.y+1.6+R(),this.z+Math.sin(a)*2,(R()-.5)*1.2,-.2,(R()-.5)*1.2,2,.10+R()*.08,R()<.5?[.34,.32,.27]:[.08,.16,.26],4,{g:.8,dr:.9})}}
  // ---- half of him is spent. he calls, thunder comes, and the wind puts itself in the way
  shed(){const h=this.ho,p=G.P;this.state='act';this.t=0;this.aT=9;this.inv=9;this.mv=null;this.trail.on=false;this.po=0;this.pz=0;this.aP=CRY;this.aO=null;h.tv=0;h.dec=14;h.sx=h.sz=0;this.sh=0;this.dwn=0;this.w8a=0;for(const w of WG)if(w.st)offW(w);zaps.length=0;if(lane)lane.visible=false;if(this.aloft){h.ta=2.6;h.ak=2}G.setLock&&G.setLock(this,1);this.shout(1.2)}
  shedTick(dt){const h=this.ho,p=G.P,t=this.t;this.inv=9;
    if(this.mtd){this.w8a=8*smooth(.1,.75,t);this.aO=t<.55?{...HOV,fly:this.aloft?1:0,p:this.aloft?-.5:-.12,wf:this.aloft?.7:.0,wu:.2}:{wo:1,wu:.95,wf:0,p:-.24,n1:-.35,n2:-.25,hd:-.3,j:1,fly:this.aloft?1:0,wt:.1};
      if(t>.86&&this.sh===0){this.sh=1;skyBolt(this.x,this.z,1.7,this.y+2.4);thunder(this,1.3);G.light(this.x,this.y+4,this.z,BLUE,18,.8,3);G.shake(.6);G.slow(.22,.5);shriek(this,1.3);G.burst(this.x,this.y+3,this.z,40,9,BLUE,{life:.6,size:.16,kind:3});this.crs=9;if(this.aloft){h.ta=0;h.ak=4.6}h.tv=0}
      if(this.sh===1){this.aO=CRASH;if(t>1.42&&!this.dwn){this.dwn=1;G.shakeAt(this,.8);G.dust(this.x,Y0,this.z,30,6,1.4);G.crack(this.x,Y0,this.z,3.4,[.5,.45,.35]);G.sfx&&(G.sfx.smash?G.sfx.smash(this):G.sfx.boom(this,5))}}
      if(t>2.15)this.leave();return}
    // three calls, and the third one is not answered either
    if(this.sh===1&&t>.95&&this.state==='act'){this.sh=2;this.aP=CRY;this.shout(1)}if(this.sh===2&&t>2.0){this.sh=3;this.shout(1.1)}if(this.sh===3){this.w8a=8*smooth(2.4,3.0,t);if(t>3.0){this.sh=4;this.cl=1.3;gao(this,1.4);this.inv=.3;this.aT=0;this.w8a=null;this.base8=2;G.run.enrage(this);thunder(this,1);for(let i=0;i<5;i++){const a=i/5*TAU+.4;G.after(.07*i,()=>skyBolt(C[0]+Math.sin(a)*21,C[2]+Math.cos(a)*21,1.1,Y0-1))}}}}
  leave(){const h=this.ho,p=G.P;Object.assign(h,{x:this.x,y:this.y,z:this.z,mode:'fade',t:0,fv:h.v});this.mount(0);this.aloft=0;h.al=0;h.rig.to(FOLD,2.6);this.base8=0;this.w8a=0;
    const n=46;for(let i=0;i<n;i++){const a=R()*TAU,r=R()*1.6;G.spark(this.x+Math.cos(a)*r,this.y+1.4+R()*2,this.z+Math.sin(a)*r,Math.cos(a)*(2+R()*5),1+R()*5,Math.sin(a)*(2+R()*5),2.2+R(),.16+R()*.16,[[.40,.37,.30],[.07,.13,.24],[.07,.18,.13]][i%3],4,{g:2.2,dr:1.1})}
    let tx=C[0],tz=C[2];const dx=p.x-tx,dz=p.z-tz,d=hyp(dx,dz);if(d<4.4){tx-=dx/(d||1)*(4.6-d*.4);tz-=dz/(d||1)*(4.6-d*.4)}this.vault=P({w:[-.42,.10,.05],d:[-.55,.80,.1],lh:[.48,.16,.08],c:[.10,.1,0],hr:[.22,0,0],hd:[.1,0,0],h:[0,-.10,0]});this.flyP=this.vault;const y0=this.y+1.1;this.jump({x:tx,y:Y0,z:tz,T:.62+.10*Math.min(4,this.y-Y0)});this.lp.y0=y0;this.ho.x=h.x;this.yaw=Math.atan2(p.x-this.x,p.z-this.z);this.sh=1}
  loose(dt){const h=this.ho;if(this.vault&&this.state!=='leap'){this.vault=null;this.flyP=null;this.state='act';this.t=0;this.aT=9;this.aP=G.KIND.kn?G.KIND.kn.E:SLUMP;this.inv=9;this.yaw=Math.atan2(G.P.x-this.x,G.P.z-this.z);G.shakeAt(this,.4);G.dust(this.x,this.y,this.z,16,3.4,1);G.sfx&&G.sfx.land&&G.sfx.land(this)}
    if(h.mode!=='fade')return;h.t+=dt;h.vy-=12*dt;h.y=Math.max(Y0,h.y+h.vy*dt);h.rig.solve(h.x,h.y,h.z,h.yaw,0,0,dt);h.own.uDis.value=smooth(.35,2.3,h.t);h.own.uPeel.value=.6;if(R()<dt*46){const a=R()*TAU;G.spark(h.x+Math.cos(a)*R()*2.2,h.y+.4+R()*1.8,h.z+Math.sin(a)*R()*2.2,(R()-.5)*2+Math.cos(a+1.6)*2,1.5+R()*2.4,(R()-.5)*2+Math.sin(a+1.6)*2,2,.12+R()*.16,R()<.6?[.40,.37,.30]:[.07,.13,.24],4,{g:.5,dr:.6})}if(h.t>2.4){h.mode='gone';h.mesh.visible=false}}
};
G.KIND.n0=G.KIND.n0||{A:REST,M:REST,E:REST,ro:0,arc:.75};
// ---------- how he thinks
const see=a=>{const t=G.P,o=a.hull(t.x,t.z),dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ang=Math.atan2(dx,dz);return{t,d,e:hyp(t.x-o.x,t.z-o.z)-a.r-t.r,ang,off:Math.abs(angDiff(a.yaw,ang)),ux:dx/d,uz:dz/d}},still=a=>{a.mx=a.mz=0};
const wild=L=>{let s=L.reduce((q,o)=>q+o[0],0)*R();for(const o of L){s-=o[0];if(o[0]&&s<=0)return o[1]}return L[0][1]},pick=(...a)=>a[R()*a.length|0];
// the beast's own: which move, from how far, how high
const BEAST={gust:[23,6.4,2.6],whirl:[24,7.8,3.0],grab:[25,5.6,2.4],plume:[26,7.2,2.5]};
G.MINDS.feng=class{
  constructor(a){this.a=a;this.q=[];this.reset()}
  reset(){this.cd=.4;this.q.length=0;this.last=null;this.on=0;this.T=0;this.wk=0;this.w1=this.w2=this.w3=0;this.g=0;this.gt=0;this.sc=null;this.ai=0;this.nS=0;this.st=1;this.mad=0;this.cry=0;this.n=0;this.fr=4;this.up=.8;this.dk=[];this.d0=-1;this.gs1=0;this.gl=0;const a=this.a;a.asleep=1;a.base8=0;a.sh=null;pool();wedges();mkLane();clearAll()}
  start(){const a=this.a;this.T=G.run.rush?.7:0;this.on=1;this.wk=0;for(const w of G.winds)if(w.b==='feng')G.windOn(w,true);G.setLock(null);if(G.faceCam)G.faceCam(Math.atan2(a.x-G.P.x,a.z-G.P.z)+PI,2.4)}
  intro(){}
  wake(dt){const a=this.a,T=this.T+=dt,h=a.ho;still(a);
    if(T>.45&&!this.w1){this.w1=1;G.introCam(a);a.shout(1)}
    if(T>1.35&&!this.w2){this.w2=1;a.asleep=0;a.base8=0;a.shy=.9;shriek(a);thunder(a,.8);skyBolt(C[0]+4,C[2]-23,1.2,Y0-2);G.light(C[0]+4,Y0+4,C[2]-20,BLUE,18,.5,2);G.setLock(a,1)}
    if(T>2.05||a.hp<a.hpM){a.asleep=0;this.wk=1;G.setLock(a,1);this.go(5,{...a.M.L[5],wu:.5});this.sc=['cast','call','grab'];this.cd=0}}
  next(){const i=this.q.shift();if(i!=null)this.go(i)}
  go(i,m){const a=this.a;a.whl=angDiff(a.ho.yaw,Math.atan2(G.P.x-a.x,G.P.z-a.z))>=0?1:-1;a.begin(m||a.M.L[i],'L');this.li=i;this.n++;const w=t=>{a.wt=t;a.vl=Math.min(a.vl,t*.6)};
    // the same blow is never held for the same length of time twice running
    if(!m){const alt=(k,...t)=>{let q;do q=R()*t.length|0;while(q===this['h'+k]&&R()<.75);this['h'+k]=q;w(t[q])};if(i===11)alt('t',.58,.95,1.42);else if(i===13)alt('l',.36,.86);else if(i===14)alt('o',1.0,1.55);else if(i===16)alt('z',.36,.78,1.28);else if(i===1)alt('s',.40,.72);else if(i===2)alt('d',.98,1.36);
      if(a.mv.shock&&!a.mv.jump&&(i===14||i===2||i===16)){for(let q=0;q<1;q++);}}}
  run(s){this.q.length=0;this.q.push(...s);this.last=s;this.next()}
  kinDown(){}lost(){}
  fell(){this.sc=null;this.q.length=0;this.g=3;this.gt=0;this.cd=.5}
  tick(dt){const a=this.a,h=a.ho;if(a.dead){if(lane)lane.visible=false;return}
    if(!G.run||!G.run.fight||G.run.boss!==a){still(a);h.tv=0;return}
    if(!this.wk){this.wake(dt);return}
    if(a.mtd||a.state==='free')this.cd-=dt;const s=see(a);if(a.state==='act'&&a.sh!=null&&a.sh<4){a.shedTick(dt);return}
    if(s.t.dead){still(a);h.tv=0;this.q.length=0;if(a.aloft&&a.state==='free'){h.ta=3.4;a.steer(s.ang,0,2)}return}
    a.mtd?(a.aloft?this.air(dt,s):this.ground(dt,s)):this.foot(dt,s)}
  // ---- in the saddle, on the floor. this is when he can be reached, so it is at least half of it
  ground(dt,s){const a=this.a,h=a.ho,S=a.state;still(a);this.gl+=dt;this.fr-=dt;if(S==='atk')return;h.acc=9;h.dec=12;if(S!=='free'){h.ty=h.yaw;h.tv=0;return}if(a.crs>0||h.al>0){h.tv=0;h.ty=h.yaw;return}
    if(a.hp<=a.floor+1){a.shed();return}
    this.gt+=dt;const beh=Math.abs(angDiff(h.yaw,s.ang));
    const l=a.hp/a.hpM;/* however fast he is being cut down, it goes up again at these two points: nobody should get him out of the saddle without having met the bird */if(this.g<=0||this.gt>13||this.gl>5&&l<this.up){this.up=l<.80?.64:.80;if(l<.64)this.up=0;this.go(5);this.nS++;this.sc=this.hand8();return}
    // from out of the hammer's reach it is the beast that answers
    if(this.cd<0&&this.fr<0&&beh<.8&&s.e>.3&&s.e<8.5){this.fr=8+R()*4;this.g--;this.lg=0;this.run([this.gs1&&s.e>3&&R()<.55?26:23]);this.gs1=1;this.cd=.6+R()*.5;return}
    if(this.cd<0&&s.e<3.7){let L;
      if(beh>2.2)L=[[2.4,[6]],[1,[0]]];else if(beh>1.05)L=[[1.6,[0,1]],[1,[4]],[.8,[2]],[.6,[6]]];
      else if(s.e<1.5)L=[[1.6,[0,1]],[1.5,[3]],[1.3,[4]],[1,[2]]];else L=[[1.4,[0,1]],[1.6,[2]],[1.5,[3]]];
      let t=wild(L);if(t[0]===this.lg)t=wild(L);this.lg=t[0];this.g--;this.run(t);this.cd=.55+R()*.5;return}
    const f=s.e>1.3;a.steer(s.ang,f?(s.e>5?6.2:s.e>2.4?3.8:1.6):0,s.e>4?2.9:2.0)}
  // what the two of them have in mind for up there: thunder is the man's, the rest is the beast's. the first two times between them show everything the beast can do, after that never the same twice running
  hand8(){if(this.nS===1)return R()<.5?['whirl','plume','slam']:['plume','whirl','slam'];const D=[['cast','call','slam'],['gust','slam'],['plume','grab'],['whirl','grab'],['cast','call','grab'],['dive','slam'],['whirl','dive','slam']];if(!this.dk.length){this.dk=D.map((o,i)=>i).sort(()=>R()-.5);if(this.dk[0]===this.d0)this.dk.push(this.dk.shift())}return D[this.d0=this.dk.shift()].slice()}
  // ---- off the floor. never for long, and it always ends with him back on it
  air(dt,s){const a=this.a,h=a.ho,S=a.state;still(a);this.gl=0;h.acc=11;h.dec=13;this.at=(this.at||0)+dt;if(S==='atk'){this.at0=0;return}if(S!=='free')return;
    if(a.hp<=a.floor+1){a.shed();return}
    if(!this.sc||!this.sc.length)this.sc=['slam'];const k=this.sc[0];this.at0=(this.at0||0)+dt;const late=this.at0>2.6;
    const face=Math.abs(angDiff(h.yaw,s.ang));
    if(k==='cast'){h.ta=3.2;h.ak=1.8;this.keep(s,7.6);if(this.at0>.5&&s.d<10.5&&s.d>5.4&&face<.5&&seen8(a)||late){this.sc.shift();a.sd0=R()<.5?1:-1;this.go(7)}}
    else if(k==='call'){this.sc.shift();const n=(a.nx||[]).filter(w=>w.st);if(!n.length)return;const m={...a.M.L[8]},T=pick([0,.55,1.1],[0,.42,1.30],[0,.85,1.27]);m.ac=T[n.length-1]+.25;this.go(8,m);n.forEach((w,i)=>{w.at=w.t+m.wu+.05+T[i];w.o={d:22,p:38,r:2.4,warn:.66}})}
    else if(k==='dive'){h.ta=3.8;h.ak=2;// out, and round, and back
      if(s.d<8.2&&!late){const out=Math.atan2(a.x-s.t.x,a.z-s.t.z),cd=hyp(a.x-C[0],a.z-C[2])>12?Math.atan2(C[0]-a.x,C[2]-a.z):out;a.steer(lerpA(out,cd,.35),8.4,3.2)}else{a.steer(s.ang,0,4.4);if((face<.32||late&&face<.9)&&seen8(a)){this.sc.shift();const m=a.M.L[9],L=Math.min(27,s.d+8.5);this.go(9,{...m,wu:this.nS>2&&R()<.4?1.5:m.wu,ac:L/18.5+.05})}}}
    else if(BEAST[k]){const[i,D,H]=BEAST[k];h.ta=H;h.ak=2;this.keep(s,D);if(this.at0>.45&&s.d<D+2.6&&s.d>D-2.6&&face<.5&&seen8(a)||late){this.sc.shift();this.go(i);if(k==='grab'){this.g=4+(R()*2|0);this.gt=0;this.cd=.5}}}
    else{h.ta=4.0;h.ak=2.4;a.steer(s.ang,s.d>5?9:s.d*1.6,4);if(s.d<5.5&&seen8(a)||late&&this.at0>3.4){this.sc.shift();this.go(10,R()<.4?{...a.M.L[10],wu:1.95}:undefined);this.g=4+(R()*2|0);this.gt=0;this.cd=.3}}}
  keep(s,D){const a=this.a,h=a.ho,cx=hyp(a.x-C[0],a.z-C[2]);if(s.d<D-1.6){const w=Math.atan2(a.x-s.t.x,a.z-s.t.z),sp=5.2;h.sx=damp(h.sx||0,Math.sin(w)*sp,3,.03);h.sz=damp(h.sz||0,Math.cos(w)*sp,3,.03);a.steer(s.ang,0,3)}else{h.sx=damp(h.sx||0,0,4,.03);h.sz=damp(h.sz||0,0,4,.03);a.steer(s.ang,s.d>D+1.4?6:0,3)}}
  // ---- on his own feet
  foot(dt,s){const a=this.a,l=a.hp/a.hpM;a.faceT=s.ang;if(a.state!=='free'){still(a);return}
    if(l<.24&&!this.mad){this.mad=1;a.base8=5;a.b.atk=1.05;this.cry=0;G.ui.toast('雷慢了半拍')}
    this.cry-=dt;
    if(s.t.state==='heal'&&s.e>2&&this.cd<.9){this.run(s.e>6?[18]:[11]);a.wt=Math.min(a.wt,.6);this.cd=.8;return}
    if(this.cd<0){let L;const m=this.mad;
      if(this.cry<0&&s.e>2.2&&l<.92){this.cry=15+R()*6;this.run([19]);this.cd=.5;return}
      if(s.off>1.8&&s.e<2.4)L=[[2,[21,14]],[1.4,[20]],[1,[21]]];
      else if(s.e<1.1)L=[[1.7,[22,12,13]],[1.5,[15,16]],[1.3,[21,14]],[1,[20]],[1,[22,14]],[.8,[12,13]]];
      else if(s.e<3.4)L=[[1.6,[12,13]],[1.4,[12,13,14]],[1.7,[15,16]],[1.5,[11]],[.9,[20]],[1.0,[17]],[m?1.4:.5,[12,15,16]],[m?1:.3,[11,12,13]]];
      else if(s.e<7.5)L=[[1.9,[11]],[1.3,[18]],[1.3,[17]],[1,[11,12,13]]];else L=[[2,[18]],[1.4,[17]],[1,[11]]];
      let t=wild(L);if(t===this.last||this.last&&t[0]===this.last[0]&&R()<.65)t=wild(L);this.run(t);this.cd=(m?.42:.72)+R()*.65;return}
    const near=this.cd<.35?1.9:3.4;if(s.e>near+.5){a.mx=s.ux;a.mz=s.uz}else{const b=s.e<near-1?-.6:0;a.mx=s.uz*this.st*.5+s.ux*b;a.mz=-s.ux*this.st*.5+s.uz*b;if(R()<dt*.35)this.st*=-1}
    const d=hyp(a.x-C[0],a.z-C[2]);if(d>12){a.mx-=(a.x-C[0])/d*.8;a.mz-=(a.z-C[2])/d*.8}}
  landed(m){const a=this.a,p=G.P;
    if(m.k==='hz'){const w=a.pin&&a.pin.st===2?a.pin:null,x=w?w.x:a.x+Math.sin(a.aim)*2.2,z=w?w.z:a.z+Math.cos(a.aim)*2.2;if(w)offW(w);a.pin=null;drumS(a,1.3,60);G.burst(x,Y0+.5,z,26,8,[2,1.6,.9],{life:.4,size:.12,kind:3});doom(x,z,.40,{by:a,d:26,p:52,r:3.1,s:1.2});if(this.mad||R()<.5){const s=Math.sin(a.aim),c=Math.cos(a.aim);[2.6,5.0,7.2].forEach((q,i)=>doom(x+s*q,z+c*q,.62+i*.16,{by:a,d:20,p:36,r:1.5,s:.7,v:.6}))}return}
    if(m.k==='bt'){drumS(a,1.4,52);for(let i=0;i<8;i++){a.rig.drumAt(i,V);G.spark(V.x,V.y,V.z,0,0,0,.18,.7,BLUE,0)}}
    // when there is almost nothing left of him, everything heavy is said twice
    if(!a.mtd&&this.mad&&m.d>=30&&!this.q.length)doom(p.x+(p.vx||0)*.2,p.z+(p.vz||0)*.2,.82,{by:a,d:22,p:42,r:2.1})}
};
G.fengHaz={plant,doom,WG,zaps};
// has the lens come round to him yet
const seen8=a=>{const c=G.cam.position,p=G.P,u=Math.atan2(p.x-c.x,p.z-c.z),w=Math.atan2(a.x-c.x,a.z-c.z);return Math.abs(angDiff(u,w))<.42};
const lerpA=(a,b,t)=>a+angDiff(a,b)*t;
// ---------- what a finishing blow does to him. each one bursts a drum; the last one is answered from above
const F0=P({h:[0,-.46,.02],hr:[.10,0,0],c:[.34,.06,.05],hd:[.20,0,.05],w:[-.16,-.30,.46],d:[-.20,.96,.2],lh:[.18,-.62,.36],fw:1.6}),F1=P({h:[0,-.38,-.14],hr:[-.20,.05,0],c:[-.62,.08,.05],hd:[-.70,0,0],w:[-.60,.02,-.06],d:[-.75,.60,-.2],lh:[.58,.06,-.06],fw:1.8}),F2=P({h:[0,-.48,.0],hr:[.22,0,0],c:[.80,.10,.12],hd:[.55,.1,.15],w:[-.34,-.60,.24],d:[-.6,-.35,.7],lh:[.24,-.62,.26],fw:1.6}),M0=P({c:[.50,.05,.08],hd:[.42,0,.1],w:[-.40,-.44,.14],d:[-.35,.70,.6],lh:[.10,-.34,.42]}),M1=P({c:[-.86,.10,.08],hd:[-.72,0,0],w:[-.60,.10,-.20],d:[-.8,.5,-.4],lh:[.56,.14,-.12]});
const addP=(p,o)=>{const r={...p};for(const n in o)r[n]=p[n].map((v,i)=>v+o[n][i]);return r};
if(G.VIC)G.VIC.feng={open:(t,x)=>[x.mtd?M0:F0,9],
 ex(t,H,x){let i=-1;for(let q=0;q<H.length;q++)if(t>=H[q][0])i=q;const L=H.length-1,B=x.mtd?M0:F0;if(i<0)return[B,13];const e=t-H[i][0],j=Math.max(0,1-e/(i===L?.6:.24));if(i<L)return[addP(B,{c:[-.40*j,.22*j*(i%2?1:-1),0],hd:[-.5*j,0,0]}),j>.6?60:15];return j>.3?[x.mtd?M1:F1,j>.8?60:9]:[x.mtd?M0:F2,8]},
 rise:(u,x)=>[x.mtd?M0:u<.45?F2:F0,8],
 on(x,a,i,fin){const n=fin?8:1;for(let q=0;q<n;q++){const k=fin?q:(i*3+1)%8;x.rig.drumAt(k,V);x.rig.dr[k]=1;G.burst(V.x,V.y,V.z,fin?6:14,5,BLUE,{life:.45,size:.12,kind:3})}drumS(x,fin?1.4:.9,fin?48:88+i*14);x.cl=fin?1.2:.5;if(x.mtd){x.shy=.4;if(fin)shriek(x)}
  if(fin){const y=x.y+(x.mtd?3.2:2.1);G.after(.09,()=>{skyBolt(x.x,x.z,1.05,y-.25);thunder(x,1.2);G.light(x.x,y+1.5,x.z,BLUE,15,.6,2.6);G.shake(.5);G.burst(x.x,y,x.z,30,8,BLUE,{life:.6,size:.15,kind:3});G.crack(x.x,x.y,x.z,3,PALE)})}},
 tick(x,t,H,dt){if(t>H[H.length-1][0]&&R()<dt*60){x.rig.world(1,(R()-.5)*.5,R()*.6,(R()-.5)*.4,V);G.spark(V.x,V.y,V.z,(R()-.5)*3,(R()-.2)*3,(R()-.5)*3,.25,.10,BLUE,3)}}};
// ---------- where he stands, and what he leaves
G.BOSSES.feng={id:'feng',ord:3.5,k:'feng',x:-44,y:30,z:-92,yaw:0,c:[-44,-86],sr:12.6,qr:18.4,in:[-38.7,30,-74.3,-2.72],back:[-28.5,25.5,-52.5],curse:'thunder',line:'他喊了太久，回应他的只有雷',word:'三声喊完，没有应',down:'风停了，名字落回地上',rem:[-44,30,-86],lazy:1,view:'ride',cut:[-44,-86,16.3],
  due:(M,p)=>M.R.boss.mu&&hyp(p.x-C[0],p.z-C[2])<57};
if(!G.winds.some(w=>w.b==='feng')){const{head:H,a}=G.ZHAO_WAY;G.winds.push({b:'feng',x:H[0]-Math.cos(a)*.4,y:H[1],z:H[2]-Math.sin(a)*.4,a:PI/2-a,w:4.4,go:1,c:1})}
}
