// 守陵将·骁, what he does. first the horse and the man are one thing; then the lamp in the horse takes hold of the paper, and there is only the man, and four corners of a grave
'use strict';
{
const T=THREE,MO=G.MONSTERS,MV=G.MOVES,A=G.poseAim,P=o=>Object.assign({},G.POSE0,o),R=()=>Math.random(),V=V3(),W=V3(),A1={armor:1};
const mv=(k,wu,ac,rc,d,p,re,o={})=>Object.assign({k,wu,ac,rc,d,p,st:0,re,...A1},o);
const C=[-35.5,1,54.5],RIM=12,FIRE=[2.4,.62,.14];
// the ring is drawn well inside the ground he had for riding, and then it comes in: a step for every corner that burns, a step back for every corner put out. when he is nearly done it runs through the four stones themselves, and what is left is the size of a grave
const RS=[10.6,9.85,9.1,8.35,7.6],RMAD=7.1,STEP=.76,LAP=RS[0]-.45;
// ---------- poses. on the horse the frame is the way he looks, not the way it runs
const REST=P({w:[-.38,-.34,.10],d:[-.10,.97,.16],c:[.05,-.10,0],hd:[.04,.10,0]}),TROT=P({w:[-.40,-.36,.02],d:[-.26,.62,-.62],c:[.16,-.12,0],hd:[-.08,.12,0]}),RACE=P({w:[-.42,-.42,-.06],d:[-.34,.20,-.92],c:[.40,-.16,0],hd:[-.30,.16,0],h:[0,.12,0]}),SLUMP=P({w:[-.30,-.44,.22],d:[-.35,.80,.30],c:[.62,.08,.10],hd:[.35,0,.06]}),HAUL=P({w:[-.42,-.10,-.04],d:[-.45,.75,-.4],c:[-.34,-.1,.12],hd:[.22,0,.1]});
Object.assign(G.KIND,{
 // couched under the arm, leaning over the neck
 cg:{A:P({w:[-.34,-.24,-.16],d:[-.04,.05,1],c:[.34,-.30,0],hd:[-.26,.30,0]}),M:P({w:[-.30,-.26,.10],d:[-.02,-.13,1],c:[.52,-.14,0],hd:[-.42,.14,0]}),E:P({w:[-.28,-.26,.18],d:[-.01,-.14,1],c:[.56,-.10,0],hd:[-.46,.10,0]}),ro:1.57,arc:.3},
 // while the horse does the work
 n0:{A:P({w:[-.40,-.10,-.06],d:[-.30,.90,-.2],c:[.10,.35,0],hd:[0,-.5,0]}),M:P({w:[-.42,-.2,.02],d:[-.35,.85,.1],c:[.30,.10,0]}),E:P({w:[-.42,-.25,.05],d:[-.30,.90,.1],c:[.24,0,0]}),ro:0,arc:.75},
 // the foot of the shaft against the ground: that is how a grave is squared, one corner at a time
 kn:{A:A({w:[-.10,.20,.40],d:[-.04,.99,.06],c:[-.16,-.12,0],hr:[-.05,0,0],hd:[.12,.1,0],h:[0,.03,-.05],fw:.8}),M:A({w:[-.10,-.18,.42],d:[-.02,1,.02],c:[.06,0,0],h:[0,-.02,0],fw:.9}),E:A({w:[-.10,-.44,.42],d:[0,1,.0],c:[.20,.06,0],hd:[-.05,0,0],h:[0,-.07,.04],fw:1.1}),ro:0,arc:3.2},
 // reaching over a shoulder and pulling home
 hk:{A:A({w:[-.14,.06,.56],d:[.10,.16,1],c:[.26,.22,0],hr:[.06,.12,0],hd:[-.12,-.25,0],h:[0,-.12,.24],fw:1.6}),M:A({w:[-.22,-.16,.14],d:[.04,-.05,1],c:[.10,-.35,0],h:[0,-.16,.0],fw:1.5}),E:A({w:[-.32,-.30,-.30],d:[.06,-.04,1],c:[.02,-.90,0],hr:[0,-.30,0],hd:[0,.95,0],h:[0,-.20,-.20],fw:1.7}),ro:1.57,arc:.6},
 // the butt end, for whoever stands too close
 bt:{A:A({w:[-.36,-.10,-.16],d:[-.18,.80,-.55],c:[.04,-.65,0],hr:[0,-.2,0],hd:[0,.75,0],h:[0,-.08,-.14],fw:1.1}),M:A({w:[-.16,-.16,.24],d:[-.10,.60,-.75],c:[.12,-.05,0],h:[0,-.12,.08],fw:1.3}),E:A({w:[-.04,-.18,.52],d:[-.05,.42,-.90],c:[.20,.45,0],hr:[.04,.15,0],hd:[0,-.45,0],h:[0,-.14,.22],fw:1.6}),ro:0,arc:1}});
// ---------- moves. 0 to 5 in the saddle, the rest on his own feet
MV.ling={L:[
 mv('cg',.95,1,.8,33,62,2.0,{rd:'run',arc:.26,ao:-.10,far:30,big:1}),
 mv('r',.58,.24,.3,27,42,2.2,{rd:'pass',arc:1.15}),
 mv('o',1.05,.16,1.0,26,56,.95,{rd:'rear',big:1,shock:{r:3.8,d:14,p:36,sp:12}}),
 mv('n0',.44,.16,.6,24,50,1.8,{rd:'kick',arc:.72}),
 mv('t',.76,.16,1.0,30,50,2.8,{rd:'part',arc:.32}),
 mv('r',.82,.5,.95,26,46,2.45,{rd:'wheel',arc:.62}),
 mv('kn',.60,.10,.42,10,24,1.0,{knock:1,shock:{r:2.5,d:10,p:26,sp:12}}),
 mv('t',.62,.16,.72,27,48,2.9,{lun:4.6,far:9}),
 mv('r',.68,.20,.42,25,44,2.5,{lun:1.7,arc:1.4}),mv('l',.38,.20,.78,25,44,2.5,{lun:1.4,arc:1.4}),
 mv('hk',.62,.18,.30,11,20,2.75,{lun:.6,arc:.55,drag:6.5}),
 mv('o',.52,.15,1.1,33,72,2.4,{lun:1.4,big:1,shock:{r:2.8,d:10,p:26,sp:12}}),
 mv('s',.84,.62,.98,22,44,2.55,{lun:1.8,rev:2,tk:2}),
 mv('o',1.0,.16,1.2,35,76,2.3,{jump:10,hy:1.7,far:12,big:1,shock:{r:3.6,d:14,p:36,sp:13}}),
 mv('bt',.32,.12,.48,13,34,1.55,{lun:.7,arc:1}),
 mv('kn',.92,1.5,1.0,0,0,0,{rings:3,rg:[2.7,4.1,5.7],shock:{r:2.7,d:15,p:42,sp:9}}),
 mv('t',.36,.14,.92,25,44,2.9,{lun:3.4,far:8}),
 mv('z',.60,.18,.55,20,40,2.6,{lun:1.6})]};
[['冲阵','马头压低、前蹄刨地，就是要冲。它只走直线，往旁边滚。站在镇石后面，让它自己撞上去'],['掠过','他从你身边跑过的时候扫一下，往马头那边滚'],['立马','马立起来就快踩下来了，退出三步。绕到后面一样挨震'],['蹬后蹄','别站在马屁股后面'],['回马枪','他掉头就走，是等你追。看见戈尖一亮就往旁边躲'],['转马','马原地转一圈，戈也跟着扫一圈，退远一点'],
 ['顿地','戈尾敲四角，坟就方了。敲亮一块镇石，火圈就收一步。砍一下就能灭'],['直刺','他举着不出，是在等你先动。盯着戈尖，亮了才算'],['横扫','扫完一下还有回来的一下'],['回扫','扫完一下还有回来的一下'],['钩','戈是用来钩人的。往旁边躲，往后退会被钩回去'],['劈','被钩到面前就是这一下。往他身后滚'],['大转','转两圈，中间没有空，等他转完'],['跃劈','落点有圈，往前滚，从他底下过去'],['戈尾','贴得太近，他会先推开你再打'],['三步','一步比一步远。圈到脚边再翻，三下都这样'],['还刺','第一刺躲开，马上还有一刺'],['扫脚','戈压低就是扫脚，往后退一步']].forEach(([n,t],i)=>{MV.ling.L[i].nm=n;MV.ling.L[i].tp=t});
G.GLOW.ling=[1.9,1.15,.35];
// ---------- fire, painted: flat tongues, a dark edge, a yellow heart. one shader for walls of it and for a bowl of it
const FV='attribute float aB;varying vec2 v;varying float z,b;uniform vec3 uPl;void main(){v=uv;b=aB;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z+(viewMatrix*vec4(uPl,1.)).z;gl_Position=projectionMatrix*p;}';
const FF=`varying vec2 v;varying float z,b;uniform sampler2D uN;uniform float uT,k,a0,a1,sd;
float nz(vec2 q){float a=texture2D(uN,vec2(q.x*.1125+sd,q.y*.11-uT*.17)).r,c=texture2D(uN,vec2(q.x*.3055+.37+sd,q.y*.24-uT*.41)).r;return a*.55+c*.45;}
void main(){float y=v.y,h;
#ifdef BOWL
 float n=nz(vec2(v.x*1.9+b*3.,y*1.7));float w=(1.-smoothstep(.0,1.,y))*.62+.10+.16*sin(PI_*min(1.,y*1.5));h=(w-abs(v.x+(n-.5)*.75*y)*1.05)*1.25+(n-.5)*.62-.02;h-=(1.-k)*(.25+y*.9);
#else
 float n=nz(vec2(v.x+b*31.,y*2.2));float nr=smoothstep(-2.4,-.2,z);h=(n-.5)*2.1+.62-y*1.22;h-=(1.-nr)*(.34+y*.5);h-=(1.-k)*1.05;h-=1.6*(1.-smoothstep(a1,a1-.018,v.x))+1.6*(1.-smoothstep(a0-.001,a0+.01,v.x));
#endif
 float e=fwidth(h)+.012;float a=smoothstep(.0,e,h);if(a<.01)discard;float m=smoothstep(.13,.13+e,h),c=smoothstep(.36,.36+e*1.5,h);
 vec3 q=mix(vec3(.24,.028,.016),vec3(.86,.115,.030),m);q=mix(q,vec3(1.02,.36,.060),c);q=mix(q,vec3(1.12,.66,.20),smoothstep(.66,.66+e*2.,h));q*=.84+.3*smoothstep(.35,.7,n);
#ifndef BOWL
 a*=mix(.42,1.,nr);
#endif
 a*=.94*smoothstep(.0,.02,k);gl_FragColor=vec4(q*a,a);}`.replace('PI_','3.14159');
const fmat=(o={})=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,defines:o,uniforms:{uN:G.U.uN,uT:G.U.uT,uPl:G.U.uPl,k:{value:0},a0:{value:0},a1:{value:1},sd:{value:R()}},vertexShader:FV,fragmentShader:FF});
const fgeo=L=>{const g=new T.BufferGeometry(),p=[],u=[],b=[],ix=[];for(const s of L){const o=p.length/3,n=s.pts.length;s.pts.forEach((q,i)=>{p.push(q[0]-(s.lean?q[3]*s.lean*.5:0),0,q[1]-(s.lean?q[4]*s.lean*.5:0),q[0]+(s.lean?q[3]*s.lean*.5:0),s.h,q[1]+(s.lean?q[4]*s.lean*.5:0));u.push(q[2],0,q[2],1);b.push(s.b,s.b);if(i<n-1){const a=o+i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}})}g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(u),2));g.setAttribute('aB',new T.BufferAttribute(new Float32Array(b),1));g.setIndex(ix);return g};
let F=null;// ring, lines, bowls, threads on the floor
const SIDES=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];
const mkFire=()=>{if(F)return F;const add=(g,m,o=5)=>{const q=new T.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.visible=false;G.scene.add(q);return q};F={};
  const N=96,LN=TAU*RIM,arc=(r,b,h)=>({b,h,pts:Array.from({length:N+1},(_,i)=>{const a=i/N*TAU;return[Math.sin(a)*r,Math.cos(a)*r,i/N*LN]})});F.ring=add(fgeo([arc(RIM+.42,1,1.9),arc(RIM,0,1.35)]),fmat());F.ring.position.set(C[0],C[1]+.02,C[2]);F.LN=LN;
  F.floor=add(new T.RingGeometry(6.6,13.6,96,1).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{k:{value:0},r:{value:12},go:{value:12},w:{value:0},a0:{value:0},dr:{value:1},sw:{value:0},uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    // outside the fire: burnt ground, with what still glows in the cracks. between the fire and where it is going next: the warning, filling from the fire inwards
    fragmentShader:'varying vec2 v;uniform float k,r,go,w,a0,dr,sw,uT;uniform sampler2D uN;void main(){float d=length(v),q=mod(dr*(atan(v.x,v.y)-a0),6.28319);if(q>sw||d<go-.12)discard;float n=texture2D(uN,v*.11).r,n2=texture2D(uN,v*.37+.3).r;if(d>r){float e=smoothstep(13.5,12.4,d);float a=(.55+.3*n)*e*smoothstep(0.,.5,d-r+.2)*k;float g=smoothstep(.10,.0,abs(n2-.5+(n-.5)*.5))*smoothstep(.45,.75,texture2D(uN,v*.06+uT*.02).r)*smoothstep(3.4,.0,d-r);gl_FragColor=vec4(vec3(.020,.012,.010)*a+vec3(1.5,.30,.06)*g*e*k,a);}else{float u=(r-d)/max(r-go,.05),b=smoothstep(.09,.02,abs(d-go-.02)),f=step(u,w)*(.16+.20*n2+.25*smoothstep(w-.25,w,u));float h=(b*(.75+.25*sin(uT*22.))+f)*k;gl_FragColor=vec4(vec3(2.5,.42,.15)*h,h*.3);}if(gl_FragColor.a<.004)discard;}'}),3);F.floor.position.set(C[0],C[1]+.05,C[2]);
  F.lines=SIDES.map(([i,j])=>{const a=ST[i],b=ST[j],L=hyp(b.x-a.x,b.z-a.z)-1.1,dx=(b.x-a.x)/(L+1.1),dz=(b.z-a.z)/(L+1.1),n=10,mk=(o,le,B,h)=>({b:B,h,lean:le,pts:Array.from({length:n+1},(_,i)=>{const t=i/n*L+.55;return[a.x+dx*t-dz*o,a.z+dz*t+dx*o,i/n*L,-dz,dx]})});const m=add(fgeo([mk(-.16,-.34,.13,1.45),mk(.16,.34,.61,1.3),mk(0,.02,.37,1.75)]),fmat());m.position.y=C[1]+.03;
    const w=add(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{k:{value:0},uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k,uT;uniform sampler2D uN;void main(){float w=abs(v.x-.5)*2.,n=texture2D(uN,vec2(v.x*.2,v.y*2.-uT*.3)).r;float on=smoothstep(k*1.6,k*1.6-.06,abs(v.y-.5)*2.*.0+min(v.y,1.-v.y)*2.);float c=exp(-w*w*38.),h=exp(-w*w*5.)*(.35+.65*n);gl_FragColor=vec4((vec3(2.6,.85,.2)*c+vec3(1.5,.2,.05)*h)*on*smoothstep(0.,.15,k),1.);}'}),4);
    w.position.set((a.x+b.x)/2,C[1]+.07,(a.z+b.z)/2);w.rotation.y=Math.atan2(dx,dz);w.scale.set(.9,1,L);return{m,w,a,b,i,j,dx,dz,L,t:-1,T:0,h:0}});
  const bg=()=>{const L=[];for(const q of[0,PI/2])L.push({b:q?.7:0,h:1.25,pts:[[-Math.cos(q)*.62,-Math.sin(q)*.62,-1],[Math.cos(q)*.62,Math.sin(q)*.62,1]]});return fgeo(L)};F.bowl=ST.map(s=>{const m=add(bg(),fmat({BOWL:1}));m.position.set(s.x,C[1]+1.22,s.z);return m});return F};
G.hook('warm',w=>{const F=mkFire();w.show(F.ring);w.show(F.floor);w.show(F.bowl[0]);w.show(F.lines[0].w);w.body('ma',null,1)},'*');
// ---------- four stones set down before there was anything to bury
const ST=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b])=>({x:C[0]+a*5.1,y:C[1],z:C[2]+b*5.1,on:1,lit:0,k:0,out:0}));
const stones=()=>{const S0=0x8b8474,S1=0x6f695c,BZ=0x5e6a58,M=G.MAT;const base=K=>{K.box(0,-.02,0,1.02,.16,1.02,S1,M.rock,{j:.05});K.box(0,.13,0,.84,.12,.84,S0,M.rock,{j:.05})};
  const whole=new G.Kit();whole.single=new G.Buf();whole.vox=false;base(whole);{const K=whole;K.box(0,.24,0,.66,.66,.66,S0,M.rock,{tp:.84,j:.05});K.box(0,.88,0,.72,.10,.72,S1,M.rock,{j:.04});K.lathe(0,.97,0,[[.12,0],[.16,.02],[.30,.10],[.36,.20],[.375,.23],[.34,.225],[.26,.13],[.02,.09]],16,BZ,M.metal,{cap:false});
    // the same face on every side: it has to see whichever way they come
    for(let f=0;f<4;f++){const a=f*PI/2,c=Math.cos(a),s=Math.sin(a),q=(x,y,z)=>[x*c+z*s,y,-x*s+z*c],t=(L,r,col,m=M.rock)=>K.tube(L.map(p=>q(...p)),r,5,col,m,{});for(const e of[-1,1]){t([[e*.05,.70,.300],[e*.15,.745,.298],[e*.25,.70,.285]],.028,S0);const E=[];for(let i=0;i<=10;i++){const b=i/10*TAU;E.push([e*.145+Math.cos(b)*.066,.615+Math.sin(b)*.055,.312-Math.abs(Math.cos(b))*.006])}t(E,.016,S1);t([[e*.145,.615,.300],[e*.145,.615,.322]],.03,0x2b2622);t([[e*.20,.80,.29],[e*.29,.86,.25],[e*.33,.95,.2]],.03,S0)}t([[0,.66,.31],[0,.56,.335],[0,.49,.325]],.042,S0);t([[-.20,.40,.300],[-.10,.45,.325],[0,.43,.33],[.10,.45,.325],[.20,.40,.300]],.024,S1);for(let i=-2;i<=2;i++)t([[i*.065,.425,.325],[i*.065,.36,.325]],.017,0xb5ac96)}}
  const stump=new G.Kit();stump.single=new G.Buf();stump.vox=false;base(stump);{const K=stump;K.box(-.04,.24,.02,.62,.20,.60,S0,M.rock,{j:.10,tp:.9});K.box(.06,.42,-.10,.30,.14,.34,S0,M.rock,{j:.10,tp:.6});for(let i=0;i<11;i++){const a=i*2.4,r=.62+.42*((i*37%10)/10),w=.10+.14*((i*53%10)/10);K.box(Math.cos(a)*r,0,Math.sin(a)*r,w,w*.7,w*1.2,i%2?S0:S1,M.rock,{j:.10,tp:.7})}K.lathe(.72,.02,-.42,[[.16,0],[.30,.06],[.36,.14],[.34,.15],[.2,.06]],12,BZ,M.metal,{cap:false})}
  const g=whole.single.geo(),h=stump.single.geo();for(const s of ST){const m=s.m=new T.Mesh(g,G.fadeMat()),n=s.n=new T.Mesh(h,G.fadeMat());for(const q of[m,n]){q.position.set(s.x,C[1]+.03,s.z);q.castShadow=q.receiveShadow=true;G.scene.add(q)}n.rotation.y=s.x*3+s.z;n.visible=false;s.ob=G.addOb(s.x,C[1],s.z,.52,1.3)}};
{const b0=G.buildProps;G.buildProps=()=>{b0();if(G.city==='que')stones()/* his yard is only in this city: in the gorge they stood on nothing above the river */}}
const setSt=(s,on)=>{s.on=on;s.ob.r=on?.52:-9;s.m.visible=!!on;s.n.visible=!on;s.lit=0;s.out=0};
const shatter=(s,yaw)=>{setSt(s,0);const dx=Math.sin(yaw),dz=Math.cos(yaw);G.burst(s.x,C[1]+.7,s.z,34,6,[.52,.49,.42],{life:.9,size:.24,kind:1,a:.95,g:11,dx:dx*4,dz:dz*4});G.dust(s.x,C[1],s.z,16,3.4,1.1);G.crack(s.x,C[1],s.z,2.6,[.5,.4,.3]);G.shakeAt(s,.7);G.sfx&&G.sfx.smash&&G.sfx.smash(s)};
const light=(s,by)=>{if(!s.on||s.lit)return;s.lit=1;s.out=0;s.at=G.time;G.burst(s.x,C[1]+1.3,s.z,20,3,FIRE,{life:.7,size:.16,up:2.4});G.light(s.x,C[1]+1.8,s.z,FIRE,8,.6,1.6);G.sfx&&G.sfx.flare&&G.sfx.flare(s,.7)};
// ---------- what burns, and whom
const fire={ring:0,a0:0,sw:0,dir:1,rh:0,on:0,r:RS[0],go:null,w:0,ps:0,mad:0,said:0};G.lingFire=fire;fire.steps=RS;G.lingStones=ST;
const flare=(i,wait=.92,burn=1.05)=>{const q=F.lines[i];if(q.t>=0||!q.a.lit||!q.b.lit)return 0;q.t=0;q.wu=wait;q.T=burn;q.h=0;return 1};
const wipe=()=>{Object.assign(fire,{ring:0,sw:0,on:0,r:RS[0],go:null,w:0,ps:0,mad:0,said:0});if(!F)return;F.ring.visible=F.floor.visible=false;for(const q of F.lines){q.t=-1;q.m.visible=q.w.visible=false}for(const s of ST){setSt(s,1);s.k=0}for(const b of F.bowl)b.visible=false};
{const c0=G.clearHaz;G.clearHaz=()=>{c0();if(ST[0].m)wipe();embers.length=0}}
// whoever dies of it is told what it was, and not what he happened to be doing
const BURN={nm:'火圈',tp:'四角的石头亮一块，火就近一步。砍灭石头，火会退'};
const singe=(p,d,po,dx,dz)=>{const a=G.run&&G.run.boss;let r=0;if(a){const l=a.lm;a.lm=BURN;r=a.land(p,d,po,dx,dz,null,{shock:1});a.lm=l}if(r===1){G.burst(p.x,p.y+.9,p.z,12,3,FIRE,{life:.5,size:.14,up:1.8})}return r};
// how far in it ought to be, and how it gets there: the floor lights up first, then the fire walks over it. never faster than a man
const WARN=1.15,closeIn=dt=>{const f=fire,n=ST.filter(s=>s.on&&s.lit).length,want=RS[n]-(f.mad&&n===ST.filter(s=>s.on).length?RS[4]-RMAD:0);/* the last step comes whatever the horse has broken */if(f.go!=null&&want>f.go+.02)f.go=null;if(want>f.r+.01){f.r=Math.min(want,f.r+dt*2.6);return}if(f.go==null){if((f.ps-=dt)<0&&want<f.r-.01){f.go=Math.max(want,f.r-STEP);f.w=WARN;if(!f.said){f.said=1;G.ui.toast('四角的石头亮一块，火就近一步。砍灭石头，火会退')}G.sfx&&G.sfx.flare&&G.sfx.flare({x:C[0],y:C[1],z:C[2]},.6)}return}if((f.w-=dt)>0)return;f.r=Math.max(f.go,f.r-dt*.95);if(f.r<=f.go){f.go=null;f.ps=.35}};
const reach=p=>Math.max(p.mv.re||0,1.35)*p.s+.55,douse=(s,p)=>{s.lit=0;G.burst(s.x,C[1]+1.3,s.z,24,4,[.30,.28,.27],{life:1,size:.24,kind:1,a:.8});G.sfx&&G.sfx.block(p);G.ui.word('灭了一角');p.res=Math.min(100,p.res+6);for(const q of F.lines)if((q.a===s||q.b===s)&&q.t>=0&&q.t<q.wu)q.t=-1};
const fireTick=dt=>{if(!F)return;const M=G.run,p=G.P,f=fire,live=M&&M.fight&&M.B&&M.B.id==='xiao';
  // the ring
  f.ring=live&&f.on?Math.min(1,f.ring+dt*2.2):Math.max(0,f.ring-dt*(live?.5:.45));const u=F.ring.material.uniforms;F.ring.visible=F.floor.visible=f.ring>.01;u.k.value=f.ring;if(live&&f.on&&f.sw>=TAU)closeIn(dt);const Rf=f.r;
  if(F.ring.visible){const s=clamp(f.sw/TAU),w=F.floor.material.uniforms,go=f.go!=null;F.ring.rotation.y=f.a0;F.ring.scale.set(f.dir*Rf/RIM,1+(RS[0]-Rf)*.09,Rf/RIM);w.k.value=f.ring;w.r.value=Rf;w.go.value=go?f.go:Rf;w.w.value=go?clamp(1-f.w/WARN*.9):0;w.a0.value=f.a0;w.dr.value=f.dir;w.sw.value=s>=1?7:f.sw;u.a0.value=-1;u.a1.value=s>=1?F.LN+2:s*F.LN;
    if(R()<dt*26*s){const q=f.a0+f.dir*R()*f.sw;G.spark(C[0]+Math.sin(q)*Rf,C[1]+.5+R(),C[2]+Math.cos(q)*Rf,(R()-.5)*.8,1.4+R()*1.6,(R()-.5)*.8,1.4,.10+R()*.08,FIRE,0,{dr:.3})}
    if(p&&!p.dead){const a=Math.atan2(p.x-C[0],p.z-C[2]);for(const o of[-.32,.32]){let q=a+o,rel=((q-f.a0)*f.dir%TAU+TAU)%TAU;if(rel<f.sw)G.light(C[0]+Math.sin(q)*(Rf-.2),C[1]+1.1,C[2]+Math.cos(q)*(Rf-.2),FIRE,8*f.ring,0,.75*f.ring)}
      const d=hyp(p.x-C[0],p.z-C[2]),rel=((a-f.a0)*f.dir%TAU+TAU)%TAU;f.rh-=dt;if(live&&f.ring>.6&&rel<f.sw&&d+p.r>Rf-.18&&Math.abs(p.y-C[1])<1.4&&p.state!=='leap'){if(f.rh<0&&!(p.inv>0)){f.rh=.7;singe(p,15,34,-Math.sin(a),-Math.cos(a))}G.walk(p,-Math.sin(a)*dt*5,-Math.cos(a)*dt*5,p.r)}}}
  // a blow begun with the stick towards a corner that burns is meant for the corner, whoever else stands near
  if(live&&p&&!p.dead&&p.state==='atk'&&p.atkN!==f.an){f.an=p.atkN;if(hyp(p.mx,p.mz)>.3){const w=Math.atan2(p.mx,p.mz);for(const s of ST){if(!s.lit)continue;const q=Math.atan2(s.x-p.x,s.z-p.z);if(hyp(s.x-p.x,s.z-p.z)<reach(p)+1.1&&Math.abs(angDiff(w,q))<.65){p.tg=null;p.aim=q;/* and he stops in front of it, not in the fire behind */p.lun=Math.min(p.lun||0,Math.max(0,hyp(s.x-p.x,s.z-p.z)-1.2));break}}}}
  // the corners
  ST.forEach((s,i)=>{if(!live&&s.lit)s.lit=0;if(s.lit&&s.out>0&&(s.out-=dt)<=0)s.out=0;s.k=damp(s.k,s.lit?1:0,s.lit?5:7,dt);const b=F.bowl[i];b.visible=s.k>.03;b.material.uniforms.k.value=s.k;if(b.visible){if(p)b.rotation.y=Math.atan2(G.cam.position.x-s.x,G.cam.position.z-s.z)+.5;G.light(s.x,C[1]+1.7,s.z,FIRE,6.5*s.k*(.92+.08*Math.sin(G.time*17+i*2)),0,.8*s.k);if(R()<dt*9*s.k)G.spark(s.x+(R()-.5)*.4,C[1]+1.5,s.z+(R()-.5)*.4,(R()-.5)*.4,1.4+R(),(R()-.5)*.4,1.3,.09,FIRE,0,{dr:.3})}
    // a blade across the bowl puts it out, and so does anything thrown at it
    if(live&&s.lit&&p&&!p.dead&&p.state==='atk'&&p.t>p.wt&&p.t<p.wt+p.mv.ac/p.sp+.03&&s.hN!==p.atkN){const d=hyp(s.x-p.x,s.z-p.z);if(d<reach(p)&&Math.abs(angDiff(p.aim,Math.atan2(s.x-p.x,s.z-p.z)))<(p.mv.arc||G.KIND[p.mv.k]&&G.KIND[p.mv.k].arc||.8)+.35){s.hN=p.atkN;douse(s,p)}}
    if(live&&s.lit&&p)for(const q of G.shots)if(q.by===p&&q.d>0&&hyp(q.x-s.x,q.z-s.z)<.62+(q.r||0)*.5&&q.y<C[1]+2.6){douse(s,p);break}});
  // and what runs between them
  for(const q of F.lines){if(q.t<0){q.m.visible=q.w.visible=false;continue}q.t+=dt;const x=q.t-q.wu;q.w.visible=x<.25;q.w.material.uniforms.k.value=x<0?clamp(q.t/.45)*(.75+.25*Math.sin(G.time*26)*smooth(.4,.9,q.t/q.wu)):Math.max(0,1-x/.25);const k=x<0?0:Math.min(smooth(0,.13,x),smooth(q.T+.3,q.T,x));q.m.visible=k>.02;q.m.material.uniforms.k.value=k;q.m.material.uniforms.a0.value=-1;q.m.material.uniforms.a1.value=q.L+1;
    if(x>=0&&x-dt<0){G.sfx&&G.sfx.flare&&G.sfx.flare({x:(q.a.x+q.b.x)/2,y:C[1],z:(q.a.z+q.b.z)/2},1);G.shake(.12);for(let i=0;i<16;i++){const t=i/15*q.L+.55;G.spark(q.a.x+q.dx*t,C[1]+.2,q.a.z+q.dz*t,(R()-.5)*1.5,2+R()*3,(R()-.5)*1.5,.7,.14,FIRE,0,{dr:.4})}}
    if(k>.3){for(const t of[.25,.75])G.light(q.a.x+q.dx*q.L*t,C[1]+1,q.a.z+q.dz*q.L*t,FIRE,6*k,0,.7*k);if(live&&p&&!p.dead&&!q.h&&x<q.T){const rx=p.x-q.a.x,rz=p.z-q.a.z,al=rx*q.dx+rz*q.dz,la=rx*-q.dz+rz*q.dx;if(al>.4&&al<q.L+.7&&Math.abs(la)<.30+p.r&&p.state!=='leap'){const s=Math.sign(la)||1;const r=singe(p,21,40,-q.dz*s,q.dx*s);if(r===1||r===4||r===5||r===3)q.h=1}}}
    if(x>q.T+.3)q.t=-1}};
// ---------- the curse: what he leaves behind in you
const embers=[];G.emberAt=(o,by)=>{const e=embers.find(e=>hyp(e.x-o.x,e.z-o.z)<1);if(e){e.t=5;return}embers.push({x:o.x,y:o.y,z:o.z,t:5,n:.35,by})};
const emberTick=dt=>{for(let i=embers.length-1;i>=0;i--){const e=embers[i];e.t-=dt;if(e.t<=0){embers.splice(i,1);continue}const k=Math.min(1,e.t/1.1,(5-e.t)*4);if(R()<dt*52*k){const a=R()*TAU,r=1.25*Math.sqrt(R());G.spark(e.x+Math.cos(a)*r,e.y+.1,e.z+Math.sin(a)*r,0,1.3+R()*1.5,0,.55,.18+R()*.22,[2.2,1.0,.25],0,{dr:.4})}G.light(e.x,e.y+.8,e.z,[2,1,.3],4.6*k,0,.7*k);if((e.n-=dt)<0){e.n=.5;for(const o of G.actors)if(o.mon&&!o.dead&&!o.gone&&!(o.emerge>0)&&!o.still&&hyp(o.x-e.x,o.z-e.z)<1.3+o.r&&Math.abs(o.y-e.y)<1.3){o.hurt(7*(e.by.b.dmg||1),4,e.by,0,0,{shock:1,quiet:1});G.spark(o.x,o.y+1.1,o.z,0,.4,0,.2,.8,[2.2,1,.3],0)}}}};
{const c0=G.combatTick;G.combatTick=dt=>{c0(dt);fireTick(dt);emberTick(dt)}}
// ---------- man and horse
const REAR={p:-.86,y:.02,z:.12,n1:.35,n2:.2,hd:.25,fw:1,fy:-.34,fz:.36,fs:1,j:1},LOW={y:-.03,n1:.78,n2:.38,hd:.12,p:.06},KNEEL={y:-.40,p:.30,n1:.35,n2:.1,hd:.3,fw:.0,j:.4},SHY={p:-.30,y:.02,z:-.05,n1:-.2,hd:-.3,fw:.75,fy:-.42,fz:.34,fs:.6,j:1},BUCK={p:.32,y:.10,n1:-.1,hw:1,hy:.06,hz:-.95},FOLD={y:-.80,p:.42,n1:.9,n2:.4,hd:.5,r:.35};
// which of the horse's bones do the striking, first and last, and where the light goes
const BT={run:[2,5],rear:[6,11],kick:[12,19]},BS={run:4,rear:8,kick:15};
G.Ling=class extends G.Actor{
  reset(x,y,z,yaw){if(!this.ho){const h=G.makeChar('ma',null,1);this.ho={rig:h.rig,mesh:h.mesh,own:h.mesh.userData};G.scene.add(h.mesh);h.rig.step=(hind,sd)=>{const h=this.ho;if(!h.vis)return;const k=clamp(Math.abs(h.v)/9);G.sfx&&G.sfx.hoof&&G.sfx.hoof({x:h.x,y:h.y,z:h.z},.45+.6*k);if(k>.3){h.rig.world(hind?(sd>0?15:19):(sd>0?8:11),0,0,0,V);G.dust(V.x,h.y,V.z,2+k*3|0,1.4,.5)}}}
    super.reset(x,y,z,yaw);Object.assign(this.ho,{mode:'ride',x,y,z,yaw,ty:yaw,v:0,tv:0,tr:3,acc:7,dec:12,w:0,lit:.05,rip:0,t:0,vis:1,jam:0,bx:0});this.ho.own.uDis.value=0;this.ho.own.uLit.value=.05;this.ho.own.uRip.value=0;this.ho.mesh.visible=true;this.ho.rig.to({...LOW},30);this.mount(1);this.rig.eyes=[0,0];this.flyP=null;return this}
  mount(on){this.mtd=on;this.r=on?.78:.66;this.rig.noGrip=on;this.floor=on?this.hpM*.42:0;if(!on){this.rig.ride=null;for(const f of this.rig.feet){f.on=0;f.t=1}}else this.rig.ride={sad:V3(0,1.47,0),rein:V3(.05,1.7,.2),pit:0,rol:0,tw:0,both:0,back:(lx,lz)=>{if(Math.abs(lx)>.27||lz>-.03||lz<-.60)return null;const q=this.ho.rig.pos[0],z=this.rig.pos[0].z+lz-q.z;return q.y+.02+.25*Math.sqrt(1-(lx/.29)**2)-z*Math.sin(this.ho.rig.pit)-Math.max(0,-z-.22)*.35}}}
  remove(){super.remove();if(this.ho){G.scene.remove(this.ho.mesh);this.ho.rm=1}}
  // where his side is, for whoever strikes at it: the horse is long
  hull(x,z){if(!this.mtd)return this;const h=this.ho,s=Math.sin(h.yaw),c=Math.cos(h.yaw),t=clamp((x-this.x)*s+(z-this.z)*c,-1.15,1.25);return this.hu={x:this.x+s*t,z:this.z+c*t}}
  steer(yaw,v,tr=2.6){const h=this.ho;h.ty=yaw;h.tv=v;h.tr=tr}
  drive(dt){const h=this.ho,p=G.P,x0=this.x,z0=this.z;const dv=h.tv-h.v;h.v+=clamp(dv,-h.dec*dt,h.acc*dt);const y0=h.yaw,mt=h.tr*dt;h.yaw+=clamp(angDiff(h.yaw,h.ty),-mt,mt);h.w=damp(h.w,angDiff(y0,h.yaw)/Math.max(dt,.001),9,dt);
    if(Math.abs(h.v)>.02)G.walk(this,Math.sin(h.yaw)*h.v*dt,Math.cos(h.yaw)*h.v*dt,this.r);const mvd=hyp(this.x-x0,this.z-z0);h.jam=Math.abs(h.v)>2&&mvd<Math.abs(h.v)*dt*.45?h.jam+dt:0;
    // nobody stands inside a horse
    if(p&&!p.dead&&p.state!=='evade'&&p.state!=='leap'&&p.state!=='exec'&&p.state!=='blink'&&h.v<9)for(const o of[1.25,-1.05]){const x=this.x+Math.sin(h.yaw)*o,z=this.z+Math.cos(h.yaw)*o,dx=p.x-x,dz=p.z-z,d=hyp(dx,dz)||1,m=.62+p.r;if(d<m&&Math.abs(p.y-this.y)<1.4)G.walk(p,dx/d*(m-d),dz/d*(m-d),p.r)}}
  opened(by,k,gun){super.opened(by,k,gun);if(this.mtd){this.kx=this.kz=0;const h=this.ho;h.tv=0;h.dec=30;this.shy=.7}}
  crack(dx,dz){super.crack(dx,dz);if(this.mtd){this.kx=this.kz=0;this.ho.tv=0;this.ho.dec=26}}
  // head down and gone: what a galloping horse does to whatever is in front of it, and what a stone does to a horse
  gallop(dt){const h=this.ho,m=this.mv,s=Math.sin(h.yaw),c=Math.cos(h.yaw);for(const q of ST)if(q.on){const dx=q.x-this.x,dz=q.z-this.z,f=dx*s+dz*c,l=Math.abs(dx*c-dz*s);if(f>-.2&&f<2.15&&l<1.12&&h.v>5){shatter(q,h.yaw);h.v=h.tv=0;this.state='reel';this.t=-1.25;this.mv=null;this.trail.on=false;this.shy=1.1;this.po+=165;this.poT=6;G.slow(.25,.3);G.ui.word('撞石');G.sfx&&(G.sfx.neigh&&G.sfx.neigh(this),G.sfx.opened(this));if(this.ai.hitStone)this.ai.hitStone(q);if(this.po>=this.poM)this.crack();return}}
    const p=G.P;if(p&&!this.hit.has(p)&&G.hostile(this,p)&&Math.abs(p.y-this.y)<1.6){const dx=p.x-this.x,dz=p.z-this.z,f=dx*s+dz*c,l=dx*c-dz*s;if(f>-.9&&f<2.05&&Math.abs(l)<.66+p.r){this.hit.add(p);const q=l>=0?1:-1;this.land(p,m.d,m.p,s*.75+c*q*.65,c*.75-s*q*.65,null,{shock:0})}}
    if(R()<dt*40)G.dust(this.x-s*1.2,this.y,this.z-c*1.2,2,2.4,.7)}
  // inside his own fire
  within(o,q){if(!fire.on)return;const x=o.x-C[0],z=o.z-C[2],d=hyp(x,z),R=(fire.go==null?fire.r:lerp(fire.r,fire.go,q>1?1:clamp(1-fire.w/WARN)))-q;if(d>R){o.x=C[0]+x/d*R;o.z=C[2]+z/d*R}}
  begin(m,tag){super.begin(m,tag);if(this.sj&&!this.mtd)this.within(this.sj,1.3)}
  tick(dt){const h=this.ho;if(!this.mtd){super.tick(dt);if(!this.dead&&this.state!=='leap'&&!(this.sj&&this.air>0))this.within(this,.95);if(!(this.hs>0))this.loose(dt);return}
    if(!(this.hs>0)&&!this.dead&&!(this.emerge>0)){this.drive(dt);this.shy=Math.max(0,(this.shy||0)-dt)}
    super.tick(dt);if(!this.mtd)return;this.mvd=h.jam>0?0:Math.abs(h.v);const m=this.mv;if(this.state==='atk'&&!(this.hs>0)&&m.rd==='run'&&this.t>this.wt&&this.t<this.wt+m.ac)this.gallop(dt);
    if(this.state==='atk'&&m.rd==='wheel'&&this.t>this.wt&&this.t<this.wt+m.ac)this.aim+=this.whl*dt*5.4/m.ac}
  // what the man does while the horse decides
  posK(S,dt){if(!this.mtd)return this.vault?[this.vault,16]:this.state==='atk'&&this.mv.rings&&this.t>this.wt?[G.poseAt('kn',1,clamp(((this.t-this.wt)/this.mv.ac*3)%1*3.2)),40]:null;const h=this.ho,v=Math.abs(h.v);if(S==='free')return v>6?[RACE,8]:v>1.6?[TROT,8]:[this.asleep?SLUMP:REST,7];if(S==='act')return[this.aP||HAUL,10];if(S==='reel')return this.t<0||this.t<.35?[HAUL,16]:[TROT,8];if(S==='broken'&&!this.ex)return[SLUMP,9];return null}
  // the horse's own mind for what its rider asks
  gait(dt){const h=this.ho,g=h.rig,S=this.state,m=this.mv;let o={},k=8;
    if(S==='atk'){const u=this.t/this.wt,x=this.t-this.wt;if(m.rd==='run'){if(u<1){o={...LOW,p:.10,fw:0};o.fw=.8*Math.max(0,Math.sin(this.t*11))*(u<.85?1:0);o.fy=-.60;o.fz=.10+.16*Math.sin(this.t*11+1);k=12}else if(x<m.ac)o={n1:.42,n2:.18,hd:-.10,p:.02};else o={p:-.13,y:-.08,n1:-.15,hd:.25,hz:.0}}
      else if(m.rd==='rear'){if(u<1){const q=smooth(.12,.62,u);o={...REAR,p:REAR.p*q,fw:q};k=9}else{o=x<m.ac+.12?{p:.14,y:-.08,n1:.35,hd:.2}:{y:-.02,n1:.2};k=x<m.ac+.12?26:8}}
      else if(m.rd==='kick'){o=u<.8?{p:.10,y:-.05,n1:.45,hw:.5,hy:-.46,hz:.10}:x<m.ac+.10?BUCK:{};k=u<.8?14:26}
      else if(m.rd==='part')o={ny:0,n1:-.05};else if(m.rd==='wheel')o={p:-.12,y:-.05,n1:-.05,b:this.whl*.5,ny:this.whl*.5}}
    else if(S==='broken'){o=KNEEL;k=7}else if(S==='act'){o=REAR;k=6}else if(this.shy>0){o=SHY;k=14}else if(this.asleep)o=LOW;
    if(!o.b)o={...o,b:clamp(h.w*.22,-.5,.5),ny:(o.ny||0)+clamp(h.w*.18,-.4,.4),r:(o.r||0)-clamp(h.w*h.v*.018,-.20,.20)};g.to(o,k)}
  pose(dt){const h=this.ho;if(this.mtd){h.x=this.x;h.y=this.y;h.z=this.z;this.ly=Math.abs(this.ly-this.y)>1.2?this.y:damp(this.ly,this.y,20,Math.max(dt,.0001));if(dt>.001)this.gait(dt);h.rig.solve(this.x,this.ly,this.z,h.yaw,h.v,h.w,dt);
      const g=this.rig.ride,q=h.rig,S=this.state,m=this.mv;g.sad.copy(q.saddle);g.pit=q.pit;g.rol=q.A.r;g.rein.set(.055,.50,-.20).applyQuaternion(q.q[1]).add(q.pos[1]);const aim=S==='atk'?this.aim:G.P&&(S==='free'||S==='reel')&&!this.asleep&&G.run&&G.run.fight?Math.atan2(G.P.x-this.x,G.P.z-this.z):h.yaw,lim=S==='atk'?2.5:h.v>6?.5:1.1;let tw=clamp(angDiff(h.yaw,aim),-lim,lim);if(m&&m.rd==='run')tw=0;g.tw=damp(g.tw,tw,S==='atk'?11:5,dt);g.up=damp(g.up||0,S==='free'&&h.v>6||m&&m.rd==='run'&&this.t>this.wt?.07:0,8,dt);g.both=S==='atk'&&(m.k==='o'||m.k==='r')?1:0;this.yaw=h.yaw;const lk=this.rig.noGrip;this.rig.noGrip=!g.both;super.pose(dt);this.rig.noGrip=lk;this.yaw=h.yaw}
    else super.pose(dt);this.paper(dt);G.beastTel(this,h,BT)}
  spotOf(m,o){const b=this.mtd&&BS[m.rd];if(b)this.ho.rig.world(b,0,0,0,o)}
  // the lamp shows through the more there is torn away
  paper(dt){const h=this.ho,u=h.own;h.vis=!this.gone&&!this.hide&&h.mode!=='gone'&&(!G.focus||hyp(h.x-G.focus.x,h.z-G.focus.z)<52);h.mesh.visible=h.vis;if(!h.vis)return;const los=1-clamp(this.hp/this.hpM);if(h.mode==='ride'){h.rip=damp(h.rip,.08+.44*clamp(los/.6),3,dt);const l=this.asleep?.04:(.34+.5*los)*(.94+.06*Math.sin(G.time*9));h.lit=damp(h.lit,l,this.asleep?6:2.2,dt)}u.uRip.value=h.rip;u.uLit.value=h.lit;u.uFlash.value.copy(this.own.uFlash.value);u.uFlash.value.w*=.45;u.uRim.value.copy(this.own.uRim.value).multiplyScalar(.45);u.uPeel.value=.10;if(this.emerge>0)u.uDis.value=clamp(this.emerge);
    const s=Math.sin(h.yaw),c=Math.cos(h.yaw);if(h.lit>.1)G.light(h.x,h.y+1.5,h.z,[2.1,1.1,.4],5.5*Math.min(1.6,h.lit),0,.5*Math.min(2,h.lit));if(this.vis&&h.mode==='ride'&&h.lit>.3&&R()<dt*(2+26*h.rip))G.spark(h.x+(R()-.5)*.8,h.y+1.4+R()*.6,h.z+(R()-.5)*1.2,-s*h.v*.2,.8+R(),-c*h.v*.2,1,.08+R()*.05,FIRE,0,{dr:.4})}
  // ---- the lamp takes hold. it throws him, and goes round once more on its own
  kindle(){const h=this.ho,p=G.P;this.state='act';this.t=0;this.aT=9;this.aP=HAUL;this.inv=9;this.mv=null;this.trail.on=false;this.po=0;h.tv=0;h.dec=20;h.mode='ride';this.kd=0;G.sfx&&G.sfx.neigh&&G.sfx.neigh(this);if(G.setLock)G.setLock(this,1)}
  flash0(){const h=this.ho,x=this.x,z=this.z;h.lit=1.4;G.run.enrage(this);G.burst(x,this.y+1.9,z,46,6,FIRE,{life:.9,size:.2,up:2});G.burst(x,this.y+1.9,z,26,4,[.82,.78,.68],{life:1.6,size:.22,kind:1,a:.95});G.light(x,this.y+2,z,FIRE,16,.9,2.6);G.shakeAt(this,.6);G.slow(.35,.35);G.sfx&&(G.sfx.flare&&G.sfx.flare(this,1.4),G.sfx.boom(this,5))}
  leave(){const h=this.ho,p=G.P;Object.assign(h,{x:this.x,y:this.y,z:this.z,mode:'burn',t:0});h.a=Math.atan2(this.x-C[0],this.z-C[2]);h.rr=hyp(this.x-C[0],this.z-C[2]);h.dir=Math.cos(angDiff(h.yaw,h.a+PI/2))>0?1:-1;h.sw=0;Object.assign(fire,{on:0,a0:0,sw:0,dir:h.dir,r:RS[0],go:null,ps:.5,mad:0});this.mount(0);
    // he lands in the middle, or on the far side of it if you are standing there
    let tx=C[0],tz=C[2];const dx=p.x-tx,dz=p.z-tz,d=hyp(dx,dz);if(d<3){tx-=dx/(d||1)*3;tz-=dz/(d||1)*3}this.vault=P({w:[-.36,.02,.10],d:[-.45,.85,.2],lh:[.42,.1,.12],c:[.12,.2,0],hr:[.25,0,0],hd:[.1,0,0],h:[0,-.12,0]});this.flyP=this.vault;this.jump({x:tx,y:C[1],z:tz,T:.72});this.lp.y0=this.y+1.05;this.yaw=Math.atan2(tx-this.x,tz-this.z)}
  loose(dt){const h=this.ho;if(this.vault&&this.state!=='leap'){this.vault=null;this.flyP=null;this.state='free';this.t=0;this.inv=.25;this.yaw=Math.atan2(G.P.x-this.x,G.P.z-this.z);G.shakeAt(this,.35);G.dust(this.x,this.y,this.z,14,3,.9);G.sfx&&G.sfx.land&&G.sfx.land(this)}
    if(h.mode==='gone'||h.mode==='ride')return;h.t+=dt;const sp=12.4,v0=h.v;
    if(h.mode==='burn'){h.v=damp(h.v,sp,5,dt);h.rr=damp(h.rr,LAP,3.2,dt);const w=h.v/LAP;const a0=h.a;h.a+=h.dir*w*dt;if(!fire.on&&Math.abs(h.rr-LAP)<.7&&h.t>.35){fire.on=1;fire.a0=h.a-h.dir*.12;h.s0=h.a}if(fire.on)fire.sw=Math.min(TAU,Math.abs(h.a-h.s0)+.05);const x=C[0]+Math.sin(h.a)*h.rr,z=C[2]+Math.cos(h.a)*h.rr,yw=Math.atan2(x-h.x,z-h.z);h.x=x;h.z=z;h.yaw=dampAng(h.yaw,yw,12,dt);h.rip=Math.min(.66,.42+h.t*.05);h.lit=1.45+.25*Math.sin(G.time*23);h.rig.to({n1:-.15,n2:.05,hd:-.15,j:1,b:h.dir*.25},9);
      if(R()<dt*110)G.spark(h.x+(R()-.5)*.9,h.y+1.2+R()*1.3,h.z+(R()-.5)*.9,(R()-.5)*.6,1.6+R()*2,(R()-.5)*.6,.55+R()*.4,.24+R()*.3,FIRE,0,{dr:.4});if(R()<dt*24)G.spark(h.x,h.y+2.2,h.z,(R()-.5),1.6,(R()-.5),1.7,.6,[.09,.08,.08],1,{a:.45,dr:.5});G.light(h.x,h.y+1.8,h.z,FIRE,12,0,1.5);
      const p=G.P;if(!h.hit&&p&&!p.dead&&G.hostile(this,p)){const s=Math.sin(h.yaw),c=Math.cos(h.yaw),dx=p.x-h.x,dz=p.z-h.z,f=dx*s+dz*c,l=dx*c-dz*s;if(f>-1&&f<1.9&&Math.abs(l)<.7+p.r){h.hit=1;const q=-Math.sign((p.x-C[0])*c-(p.z-C[2])*s)||1;this.land(p,24,50,c*q*.9,-s*q*.9,null,{shock:0,gd:2})}}
      if(fire.on&&Math.abs(h.a-h.s0)>=TAU-.10){h.mode='fall';h.t=0;h.hit=0;fire.sw=TAU;G.sfx&&G.sfx.neigh&&G.sfx.neigh(h,.7)}}
    else if(h.mode==='fall'){h.v=damp(h.v,0,3.4,dt);h.x+=Math.sin(h.yaw)*h.v*dt*.5;h.z+=Math.cos(h.yaw)*h.v*dt*.5;h.rig.to(FOLD,7);h.rip=Math.min(1.02,.66+h.t*.30);h.lit=Math.max(1,1.6-h.t*.4);if(R()<dt*80)G.spark(h.x+(R()-.5)*1.3,h.y+.4+R()*1,h.z+(R()-.5)*1.3,(R()-.5)*.8,1.4+R()*2,(R()-.5)*.8,.9,.16+R()*.2,R()<.6?FIRE:[.10,.09,.09],R()<.6?0:1,{dr:.4});h.own.uDis.value=smooth(1.0,1.9,h.t);if(h.t>2){h.mode='gone';h.mesh.visible=false}}
    if(h.mode!=='gone')h.rig.solve(h.x,h.y,h.z,h.yaw,h.v,h.dir*h.v/LAP,dt)}
};
MO.ling.cls='Ling';
// ---------- how he thinks
const see=a=>{const t=G.P,o=a.hull?a.hull(t.x,t.z):a,dx=t.x-a.x,dz=t.z-a.z,d=hyp(dx,dz)||1,ang=Math.atan2(dx,dz);return{t,dx,dz,d,e:hyp(t.x-o.x,t.z-o.z)-a.r-t.r,ang,off:Math.abs(angDiff(a.yaw,ang)),ux:dx/d,uz:dz/d}},still=a=>{a.mx=a.mz=0};
const wild=L=>{let s=L.reduce((q,o)=>q+o[0],0)*R();for(const o of L){s-=o[0];if(o[0]&&s<=0)return o[1]}return L[0][1]};
G.MINDS.ling=class{
  constructor(a){this.a=a;this.q=[];this.reset()}
  reset(){this.cd=.4;this.q.length=0;this.pl=null;this.dir=1;this.n=0;this.last=null;this.on=0;this.T=0;this.kn=0;this.lit0=0;this.lc=9;this.st=1;this.mad=0;this.wk=0;const a=this.a;a.asleep=1;mkFire();wipe()}
  // nothing in him is awake until you are inside and the way out has closed
  start(){const a=this.a,rush=G.run.rush;this.T=rush?.9:0;this.on=1;this.wk=0;for(const w of G.winds)if(w.b==='xiao')G.windOn(w,true);G.setLock(null);if(G.faceCam)G.faceCam(Math.atan2(a.x-G.P.x,a.z-G.P.z)+PI,2.6);const p=G.P;this.dir=((p.x-C[0])*(a.z-C[2])-(p.z-C[2])*(a.x-C[0]))>0?1:-1}
  intro(){}
  wake(dt){const a=this.a,T=this.T+=dt,E=a.rig.eyes,h=a.ho;still(a);h.tv=0;
    if(T>.55&&!this.w1){this.w1=1;G.introCam(a);a.asleep=0;h.lit=.5;G.light(a.x,a.y+1.6,a.z,[2.2,1.2,.45],10,.7,1.8);G.sfx&&G.sfx.flare&&G.sfx.flare(a,.5)}
    if(T>1.05&&!E[0]){E[0]=1;a.rig.world(2,0,.09,.16,V);G.spark(V.x,V.y,V.z,0,0,0,.3,1.7,[2,1.3,.4],0);G.sfx&&G.sfx.tele(a)}
    if(T>1.65&&!E[1]){E[1]=1;a.rig.world(2,0,.24,.11,V);G.spark(V.x,V.y,V.z,0,0,0,.3,2.1,[2.2,1.4,.4],0);G.sfx&&G.sfx.tele(a);G.setLock(a,1)}
    if(T>1.9&&!this.w2){this.w2=1;h.rig.to(SHY,9);a.shy=.5;G.sfx&&G.sfx.neigh&&G.sfx.neigh(a)}
    if(T>2.35||a.hp<a.hpM){E[0]=E[1]=1;a.asleep=0;this.wk=1;this.w1=this.w2=0;G.setLock(a,1);this.pl={k:'charge',n:1};this.cd=0}}
  hitStone(){this.pl=null;this.cd=1.2}
  next(){const i=this.q.shift();if(i!=null)this.go(i)}
  go(i,m){const a=this.a;a.begin(m||a.M.L[i],'L');this.li=i;this.n++;if(i===7){const t=wild([[2,.62],[1.3,.98],[1,1.45]]);a.wt=t}}
  run(s){this.q.length=0;this.q.push(...s);this.last=s;this.next()}
  kinDown(){}
  tick(dt){const a=this.a,h=a.ho;if(a.dead){const E=a.rig.eyes;if(a.t>.5)E[1]=0;if(a.t>1.3)E[0]=0;if(E[0]&&a.t>1.1)E[0]=.3+.7*(Math.sin(G.time*40)>0);return}
    if(!G.run||!G.run.fight||G.run.boss!==a){still(a);h.tv=0;return}
    if(!this.wk){this.wake(dt);return}
    // on foot the pause starts when the last blow is over, not when the first one begins
    if(a.mtd||a.state==='free')this.cd-=dt;const s=see(a);if(s.t.dead){still(a);h.tv=a.mtd?2:0;this.orbit(2.2);return}
    a.mtd?this.ride(dt,s):this.foot(dt,s)}
  // ---- mounted. the rim is his road; everything he does starts from it and goes back to it
  orbit(v){const a=this.a,an=Math.atan2(a.x-C[0],a.z-C[2]),d=hyp(a.x-C[0],a.z-C[2]);a.steer(an+this.dir*(PI/2+clamp((d-10.2)*.5,-.95,.95)),v,2.7)}
  ride(dt,s){const a=this.a,h=a.ho,S=a.state,m=a.mv,p=s.t;still(a);h.acc=8;h.dec=12;
    if(S==='act'){if(a.t>.62&&!a.kd){a.kd=1;a.flash0()}if(a.t>1.12){a.leave();this.lit0=0;this.cd=.35}return}
    if(S==='atk'){const x=a.t-a.wt;
      if(m.rd==='run'){if(x<0){h.tv=0;h.dec=22;a.steer(a.aim,0,a.t<a.wt*.72?5:.6)}else if(x<m.ac){h.acc=46;h.tv=13.6;h.ty=h.yaw}else{h.tv=x<m.ac+.45?2.4:3;h.dec=26;if(x<m.ac+.1)h.ty=h.yaw;else{h.dec=26;this.turnIn()}}if(h.jam>.12&&x>0&&x<m.ac)a.t=a.wt+m.ac}
      else if(m.rd==='pass'){if(x<.1)a.steer(h.pt,8.2,1.2);else this.turnIn(6)}
      else if(m.rd==='rear'){h.tv=x<0&&a.t<.2?1:0;h.dec=16;if(a.t<a.wt*.6)a.steer(s.ang,h.tv,2.6);else h.ty=h.yaw}
      else if(m.rd==='kick'){h.tv=0;h.dec=20;h.ty=h.yaw;a.aim=h.yaw+PI;if(Math.abs(angDiff(h.yaw+PI,s.ang))<1&&x<-.12)h.ty=h.yaw+clamp(angDiff(h.yaw+PI,s.ang),-.4,.4)}
      else if(m.rd==='part'){h.tv=x<0?3.4:.6;h.dec=8;if(x>.3)this.turnIn(1.2)}
      else if(m.rd==='wheel'){h.tv=0;h.dec=18;if(x<0){h.ty=h.yaw}else if(x<m.ac)a.steer(h.yaw+a.whl*1.2,0,5.8);else h.ty=h.yaw}
      return}
    if(S!=='free'){if(S==='reel'||S==='broken'){h.tv=0;h.ty=h.yaw;h.dec=26}return}
    if(a.hp<=a.hpM*.58){a.kindle();return}
    const d=hyp(a.x-C[0],a.z-C[2]),beh=Math.abs(angDiff(h.yaw,s.ang));
    // whoever runs after a horse learns the same two things
    if(this.cd<.6&&beh>2.35&&s.e<1.15&&h.v<5&&this.li!==3){this.go(3);this.pl=null;this.cd=.6;return}
    if(!this.pl){this.orbit(h.v<3&&this.cd>.5?3:6.6);if(beh>2.2&&s.e>1.4&&s.e<3.6&&h.v>2&&this.cd<.8&&this.li!==4){this.go(4);this.cd=.9;return}if(this.cd<0)this.plan(s);return}
    const L=this.pl;L.t=(L.t||0)+dt;
    if(L.k==='charge'){const far=s.d>3.4;if(!far){L.k='press';L.t=0;return}
      // straight at him, and on until the edge
      const an=s.ang,bx=a.x-C[0],bz=a.z-C[2],b=bx*Math.sin(an)+bz*Math.cos(an),len=-b+Math.sqrt(Math.max(1,b*b-(bx*bx+bz*bz)+10.7*10.7)),M=a.M.L[0];if(len<6){this.pl=null;this.orbit(6);this.cd=.3;return}this.go(0,{...M,wu:L.n0?.74:M.wu,ac:clamp((len-3)/13.6+.12,.4,1.4)});L.n--;L.n0=1;if(L.n<=0)this.pl=null;this.cd=.25+R()*.3;return}
    if(L.k==='press'){if(L.t>3.2){this.pl=null;this.cd=.3;return}a.steer(s.ang,s.e>4?6:4.2,3.4);if(s.e<1.25||s.e<2.2&&beh<.5){const w=beh>2.1?3:beh>1?5:R()<.72?2:5;if(w===5)a.whl=angDiff(h.yaw,s.ang)>=0?1:-1;this.go(w);L.c=(L.c||0)+1;if(L.c>=(a.hp<a.hpM*.8?3:2)||R()<.25)this.pl=null;else L.t=0;this.cd=.35+R()*.4}return}
    if(L.k==='pass'){// alongside, on whichever side leaves him room
      const c=L.s||(L.s=((C[0]-p.x)*s.uz-(C[2]-p.z)*s.ux)>0?1:-1),tx=p.x+s.uz*c*1.75,tz=p.z-s.ux*c*1.75,an=Math.atan2(tx-a.x,tz-a.z);a.steer(an,8.4,3.6);h.acc=12;if(s.d<8.2*(.58+.10)+.6&&h.v>5&&Math.abs(angDiff(h.yaw,an))<.4){h.pt=h.yaw;this.go(1);this.pl=null;this.cd=.3+R()*.35;return}if(s.d<3||L.t>3)this.pl={k:'press'}}}
  // back towards the rim, the short way
  turnIn(v){const a=this.a,h=a.ho,an=Math.atan2(a.x-C[0],a.z-C[2]);this.dir=Math.cos(angDiff(h.yaw,an+PI/2))>=0?1:-1;this.orbit(v??h.tv)}
  plan(s){const a=this.a,l=a.hp/a.hpM,k=wild([[this.pk==='charge'?.6:1.7,'charge'],[this.pk==='press'?1:2.3,'press'],[this.pk==='pass'?.4:1.3,'pass']]);this.pk=k;this.pl={k,n:k==='charge'?(l<.78?(R()<.55?2:1):R()<.25?2:1):0}}
  // ---- on his own feet
  foot(dt,s){const a=this.a,l=a.hp/a.hpM;a.faceT=s.ang;if(a.state!=='free'){still(a);return}
    // first of all the grave is squared: one blow for each corner that is left
    if(this.lit0<9){const w=ST.filter(q=>q.on&&!q.lit);if(w.length&&this.lit0<4){still(a);if(this.cd<0){this.lit0++;this.go(6,{...a.M.L[6],wu:.46,rc:.24});this.cd=.05}return}this.lit0=9;this.lc=7;this.cd=.5}
    this.lc-=dt;const hurry=l<.26;if(hurry&&!this.mad){this.mad=fire.mad=1;a.b.atk=1.08;this.lc=0;G.ui.toast('他越敲越快')}
    if(this.lc<0&&this.cd<.4&&ST.filter(q=>q.on).length>1){this.lc=(this.mad?8.5:12)+R()*3;this.go(6);this.cd=.35;return}
    if(s.t.state==='heal'&&s.e>1.8&&this.cd<.9){this.run(s.e>6?[13]:[7]);a.wt=Math.min(a.wt,.62);this.cd=.8;return}
    if(this.cd<0){let L;const m=this.mad;
      if(s.off>1.8&&s.e<2.4)L=[[2,[14,12]],[1.5,[9]],[1,[14]]];
      else if(s.e<1.1)L=[[2,[14,8,9]],[1.4,[14,11]],[1,[12]],[1,[8,9]],[.8,[15]]];
      else if(s.e<3.3)L=[[1.7,[8,9]],[1.5,[8,9,11]],[1.7,[10,11]],[1.3,[7]],[1.1,[7,16]],[.9,[12]],[.9,[17,11]],[m?1.4:.3,[8,9,12]],[this.n>8?.9:.2,[15]]];
      else if(s.e<7)L=[[2,[7]],[1.6,[7,16]],[1.3,[13]],[1,[10,11]],[.6,[15]]];else L=[[2,[13]],[1.4,[7]]];
      let t=wild(L);if(t===this.last||this.last&&t[0]===this.last[0]&&R()<.6)t=wild(L);this.run(t);this.cd=(m?.45:.75)+R()*.7;return}
    const near=this.cd<.35?2.0:3.4;if(s.e>near+.5){a.mx=s.ux;a.mz=s.uz}else{const b=s.e<near-1?-.6:0;a.mx=s.uz*this.st*.5+s.ux*b;a.mz=-s.ux*this.st*.5+s.uz*b;if(R()<dt*.35)this.st*=-1}
    // he keeps off his own fire
    const d=hyp(a.x-C[0],a.z-C[2]);if(d>fire.r-2.4){a.mx-=(a.x-C[0])/d*.8;a.mz-=(a.z-C[2])/d*.8}}
  landed(m){const a=this.a;if(m.shock&&m.rd==='rear')G.sfx&&G.sfx.hoof&&G.sfx.hoof(a,1.4);if(!m.knock)return;G.sfx&&G.sfx.knock&&G.sfx.knock(a);const L=ST.filter(q=>q.on&&!q.lit);
    const send=q=>{const n=9;for(let i=0;i<=n;i++)G.after(i*.022,()=>G.spark(lerp(a.x,q.x,i/n),C[1]+.12,lerp(a.z,q.z,i/n),0,.6,0,.4,.36,FIRE,0));G.after(n*.022,()=>{if(G.run&&G.run.fight)light(q,a)})};
    if(this.lit0<9){if(L.length){const p=G.P;L.sort((u,v)=>hyp(u.x-p.x,u.z-p.z)-hyp(v.x-p.x,v.z-p.z));send(L[L.length-1])}return}
    L.forEach(send);G.after(L.length?.34:.02,()=>{if(!G.run||!G.run.fight||a.dead)return;const ok=SIDES.map((q,i)=>i).filter(i=>ST[SIDES[i][0]].lit&&ST[SIDES[i][1]].lit);if(!ok.length)return;const sq=ok.filter(i=>i<4),x=ok.filter(i=>i>3);
      const set=!x.length?sq:!sq.length?x:R()<.5?x:R()<.5&&sq.length>2?[sq[0],sq[2]]:sq;set.forEach(i=>flare(i));if(this.mad){const o=ok.filter(i=>!set.includes(i));G.after(1.5,()=>{if(G.run&&G.run.fight&&!a.dead)o.slice(0,3).forEach(i=>flare(i))})}})}
};
// ---------- where he waits, and what he leaves
G.BOSSES.xiao={id:'xiao',ord:4,k:'ling',x:-35.5,y:1,z:63.4,yaw:PI,c:[C[0],C[2]],sr:10.2,qr:16,in:[-34.2,1,44.8,0],back:[-34,1,39.2],curse:'ember',line:'坟还没挖，他先把鬼赶干净了',word:'灯烧起来了',down:'坟可以挖了',rem:[-35.5,1,54.5],open:1,lazy:1,view:'ride',cut:[C[0],C[2],13.2],
  due:(M,p)=>M.R.boss.mu&&hyp(p.x-C[0],p.z-C[2])<46};
G.CURSES.ember={n:'余火',c:[2.2,.8,.2],from:'守陵将·骁',up:'蓄满的重击打中以后，地上留一摊火，烧五秒，只烧敌人',down:'体力恢复慢两成五',line:'火是给死人照路的。他照了一路，自己没有走成。'};
G.winds.push({b:'xiao',x:-34,y:1,z:42.2,a:0,w:5.2,c:1,r:1},{b:'xiao',x:-31.3,y:.45,z:67.2,a:-2.275,w:4,c:1,r:1});
}
