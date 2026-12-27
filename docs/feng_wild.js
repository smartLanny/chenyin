// what the wind does of its own accord. nobody on its back gives the word for any of this: it blows, it lets go of the small winds it was made of, it takes a man up off the floor, it drops its feathers and calls them back.
// four moves at the end of G.MOVES.feng.L. the marks on the paving are the truth: what is painted is what is hit, and nothing outside it is
'use strict';
{
const T=THREE,C=G.ZHAO,Y0=C[1],RIM=15.1,V=V3(),U=V3(),R=()=>Math.random(),RED=[2.6,.42,.16],VIO=[1.6,.34,2.5],DUST=[.17,.15,.13],F=G.Feng.prototype,S=G.fengSnd;
const live=()=>G.run&&G.run.fight&&G.run.B&&G.run.B.id==='feng',inside=(x,z,r)=>{const dx=x-C[0],dz=z-C[2],d=hyp(dx,dz);return d>r?[C[0]+dx/d*r,C[2]+dz/d*r]:[x,z]};
const mv=(wu,ac,rc,d,p,o)=>({k:'n0',wu,ac,rc,d,p,st:0,re:0,armor:1,...o});
const L=G.MOVES.feng.L,add=(n,tp,m)=>{m.nm=n;m.tp=tp;return L.push(m)-1};
const GUST=add('吐风','它往后仰头吸气，就是要吐风。迎着风滚过去，或者绕到它肚子旁边',mv(1.12,1.2,.85,22,46,{rd:'gust',far:12})),
 WHIRL=add('羊角','旋风贴着地走，会拐弯，看准空当从中间过去。楔子被它卷走，雷就跟着它走',mv(.95,.30,.75,0,0,{rd:'whirl',far:14})),
 GRAB=add('攫','爪子往前张开就是要抓人。往旁边滚，或者重重打它一下，它会掉下来',mv(1.15,.30,1.5,10,0,{rd:'grab',grab:1,far:12})),
 PLUME=add('飞翎','翎毛钉在地上，过一会儿原路飞回去。离远一点，站在两根中间就碰不到',mv(.95,.20,1.25,15,24,{rd:'plume',far:14}));
// once it has you: up, and down
G.MOVES.feng.T={...mv(1.12,.16,1.0,38,60,{rd:'drop',big:1,thr:1}),nm:'摔',tp:'被它抓住就挣不脱了。看见爪子张开就滚'};
// ---------- paint and air. everything here is drawn once and moved about
const PRE={transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor},FLAT='varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',OFF={polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8};
const mesh=(g,o,ro=4)=>{const m=new T.Mesh(g,new T.ShaderMaterial({...PRE,...o}));m.frustumCulled=false;m.visible=false;m.renderOrder=ro;G.scene.add(m);return m};
const GL=10.5,GA=.86,GW=.15;let fan=null,jet=null,ray=null,WH=null,FE=null;
// where the breath will go: a slice of floor, filling from the side it starts on
const mkFan=()=>fan||(fan=mesh(new T.PlaneGeometry(24,24).rotateX(-PI/2),{...OFF,uniforms:{k:{value:0},f:{value:0},dr:{value:1},b:{value:-9},uN:G.U.uN,uT:G.U.uT},vertexShader:FLAT,fragmentShader:`varying vec2 v;uniform float k,f,dr,b,uT;uniform sampler2D uN;void main(){float d=length(v),a=atan(v.x,v.y)*dr;if(d>${GL.toFixed(1)}||abs(a)>${(GA+GW).toFixed(2)})discard;float n=texture2D(uN,v*.055).r,n2=texture2D(uN,v*.21+.4).r,A=${(GA+GW).toFixed(2)},t=(a+A)/(2.*A);
 float dry=smoothstep(.30,.55,n2+.1),sd=smoothstep(.13,.05,(A-abs(a))*d)*smoothstep(.0,.03,(A-abs(a))*d)*dry,rim=smoothstep(${GL.toFixed(1)}-.20,${GL.toFixed(1)}-.09,d)*smoothstep(${GL.toFixed(1)},${GL.toFixed(1)}-.05,d)*dry*step(t,f+.02);
 float on=smoothstep(f+.015,f-.03,t+(n-.5)*.05)*smoothstep(b-.10,b+.02,t),u=t*17.+(n-.5)*1.3,id=floor(u),q=abs(fract(u)-.5),ln=fract(sin(id*41.7)*91.3),st=smoothstep(.20+.12*n2,.06,q)*smoothstep(.30,.52,n2+.12)*smoothstep(.12,.0,abs(fract(d*.16-uT*.55+ln)-.5)-.30);float fr=smoothstep(.10,.0,abs(t-f))*step(f,.995);
 float ed=smoothstep(.5,1.6,d)*k;float h=(sd*.8*step(b,t+.02)+rim*.75*step(b,t+.02)+(st*.42+.045)*on+fr*.30*(.5+n2))*ed*(.6+.7*n);if(h<.004)discard;gl_FragColor=vec4(vec3(2.4,.40,.15)*h,h*.35);}`}));
// the breath: a horn of torn strokes, thin at the beak and wide where it ends
const mkJet=()=>jet||(jet=mesh(new T.CylinderGeometry(1,1,1,20,14,true).rotateX(PI/2).translate(0,0,.5),{uniforms:{k:{value:0},g:{value:0},uN:G.U.uN,uT:G.U.uT},vertexShader:'varying vec2 v;varying float e;uniform float uT,g;void main(){v=vec2(uv.x,position.z);vec3 q=position;float z=q.z,r=mix(.10,1.05,pow(z,.75))*(1.+.10*sin(z*19.-uT*34.+uv.x*6.28));q.xy*=r;q.y=max(q.y,-.55*z);q.x+=sin(z*7.-uT*21.)*.10*z;vec4 p=modelMatrix*vec4(q,1.);vec3 n=normalize(mat3(modelMatrix)*vec3(position.xy,0.));e=abs(dot(n,normalize(cameraPosition-p.xyz)));gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 v;varying float e;uniform float k,g,uT;uniform sampler2D uN;void main(){if(v.y>g)discard;float tw=v.x*2.+v.y*.5;float n=texture2D(uN,vec2(tw*1.5,v.y*.42-uT*1.7)).r,n2=texture2D(uN,vec2(tw*3.,v.y*.8-uT*2.6+.3)).r;float a=smoothstep(.50,.66,n*.6+n2*.42)*smoothstep(.0,.06,v.y)*smoothstep(min(1.,g),min(1.,g)-.45,v.y+(n2-.5)*.25)*smoothstep(.04,.45,e),ink=smoothstep(.44,.50,n*.6+n2*.42)*(1.-smoothstep(.52,.62,n*.6+n2*.42))*smoothstep(1.,.6,v.y)*smoothstep(.02,.05,v.y);vec3 c=mix(vec3(.62,.86,.98),vec3(1.15,1.25,1.25),n2);float al=a*.72*k,ik=ink*.62*k;gl_FragColor=vec4(c*al*.85+vec3(.03,.05,.09)*ik*(1.-al),al+ik*(1.-al));if(gl_FragColor.a<.004)discard;}'},6));
// a small wind walking by itself
const mkWh=()=>{if(WH)return WH;WH=[];const g=new T.CylinderGeometry(1,1,1,26,16,true).translate(0,.5,0),fl=new T.PlaneGeometry(2.6,2.6).rotateX(-PI/2);for(let i=0;i<4;i++){const uk={value:0},s={value:i*2.7};
  const m=mesh(g,{uniforms:{k:uk,s,uN:G.U.uN,uT:G.U.uT},vertexShader:'varying vec2 v;varying float e;uniform float uT,s,k;void main(){v=uv;vec3 q=position;float y=uv.y;q.xz*=(.26+1.05*pow(y,1.35))*(.6+.4*k);q.y*=4.1*(.35+.65*k);float t=uT*2.6+s;q.x+=sin(y*4.2-t)*.34*y;q.z+=cos(y*3.7-t*.9)*.34*y;vec4 p=modelMatrix*vec4(q,1.);vec3 n=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z));e=abs(dot(n,normalize(cameraPosition-p.xyz)));gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:'varying vec2 v;varying float e;uniform float k,s,uT;uniform sampler2D uN;void main(){float x=v.x-uT*1.15,n=texture2D(uN,vec2(x*1.,v.y*.35+s)).r,n2=texture2D(uN,vec2(x*1.+.4,v.y*.9+s*1.7)).r,n3=texture2D(uN,vec2(x*4.,v.y*6.)).r,w=v.y*6.5-v.x*2.-uT*.5+(n-.5)*.55,q=abs(fract(w)-.5),ln=smoothstep(.40,.58,n2+(n3-.5)*.25);float b=smoothstep(.0,.04,v.y)*smoothstep(1.,.70,v.y+(n-.5)*.3),a=smoothstep(.17*ln+.02,.04*ln,q)*ln*b*smoothstep(.0,.35,e),ink=smoothstep(.30*ln+.04,.17*ln,q)*ln*b;vec3 c=mix(vec3(.34,.52,.60),vec3(.86,.96,.94),n2);float al=a*.8*k,ik=(ink*.66+.13*b*(1.-e))*k;gl_FragColor=vec4(c*al+vec3(.04,.05,.07)*ik*(1.-al),al+ik*(1.-al));if(gl_FragColor.a<.004)discard;}'},5);
  const f=mesh(fl,{...OFF,uniforms:{k:uk,uN:G.U.uN,uT:G.U.uT,s},vertexShader:FLAT,fragmentShader:'varying vec2 v;uniform float k,uT,s;uniform sampler2D uN;void main(){float d=length(v),a=atan(v.y,v.x);float n=texture2D(uN,v*.3+uT*.4).r;float r=smoothstep(.80,.86,d)*smoothstep(1.,.93,d)*smoothstep(.25,.5,fract(a/6.2832*3.+uT*1.6+s)+n*.3);float w=smoothstep(.10,.0,abs(fract(a/6.2832*2.+d*.9+uT*2.2)-.5))*smoothstep(.9,.3,d)*.5;float h=(r+w*.6)*k;if(h<.004)discard;gl_FragColor=vec4(vec3(2.4,.40,.15)*h,h*.3);}'});
  WH.push({m,f,uk,on:0})}return WH};
// the lines the feathers keep to, out and home
const FN=7,FS=.26,mkRay=()=>{if(ray)return ray;const g=new T.BufferGeometry(),p=new Float32Array(FN*12),u=new Float32Array(FN*8),ix=[];for(let i=0;i<FN;i++){const s=i*4;ix.push(s,s+1,s+2,s+2,s+1,s+3);u.set([0,0,1,0,0,1,1,1],i*8)}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setIndex(ix);
  return ray=mesh(g,{...OFF,uniforms:{k:{value:0},f:{value:0},bk:{value:0},uN:G.U.uN},vertexShader:'varying vec2 v;varying vec2 w;void main(){v=uv;w=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;varying vec2 w;uniform float k,f,bk;uniform sampler2D uN;void main(){float x=abs(v.x-.5)*2.,n=texture2D(uN,w*.31).r,y=mix(v.y,1.-v.y,bk);float a=smoothstep(1.,.35,x+(n-.5)*.7)*smoothstep(f+.02,f-.06,y)*smoothstep(0.,.07,v.y)*(.45+.55*smoothstep(f-.4,f,y))*k*(.55+.6*n);if(a<.004)discard;gl_FragColor=vec4(vec3(2.4,.40,.15)*a,a*.3);}'})};
const mkFe=()=>{if(FE)return FE;const K=new G.Kit();K.single=new G.Buf();K.vox=false;K.sub=3;for(const n of[[0,1,0],[1,0,0]])G.plume(K,[0,0,.72],[0,0,-1],n,1.62,.155,0xd9d2a8,{n:7,tip:0x2f7f86,bar:0x1c2026,bend:.03,edge:0xe0b050});const g=K.single.geo();FE=[];for(let i=0;i<FN;i++){const m=new T.Mesh(g,G.fadeMat());m.visible=false;m.frustumCulled=false;m.rotation.order='YXZ';G.scene.add(m);FE.push({m,st:0,hit:new Set()})}return FE};
G.hook('warm',w=>{w.show(mkFan());w.show(mkJet());w.show(mkWh()[0].m);w.show(WH[0].f);w.show(mkRay());w.show(mkFe()[0].m)},'*');
const hide=()=>{if(fan)fan.visible=false;if(jet)jet.visible=false;if(ray)ray.visible=false};
const clear=()=>{hide();if(WH)for(const w of WH)w.on=0,w.m.visible=w.f.visible=false;if(FE)for(const f of FE)f.st=0,f.m.visible=false};
{const c0=G.clearHaz;G.clearHaz=()=>{c0();clear()}}
// ---------- sounds: all of them only air
const say=(o,f)=>{const q=S.au(o);if(q)f(q,q.t)},draw=o=>say(o,(q,t)=>{S.nois(q,t,.34,.95,'bandpass',420,1900,1.4,.55)}),roar=o=>say(o,(q,t)=>{S.nois(q,t,.62,1.35,'bandpass',900,380,.7,.10);S.nois(q,t,.40,1.3,'lowpass',260,90,.8,.12);S.nois(q,t+.05,.16,1.1,'highpass',2600,1400,.6,.2)}),spin=o=>say(o,(q,t)=>{for(let i=0;i<3;i++)S.nois(q,t+i*.42,.22,.55,'bandpass',520+90*i,1150,2.2,.22)}),flick=o=>say(o,(q,t)=>{for(let i=0;i<6;i++)S.nois(q,t+i*.018,.18,.12,'highpass',3200,1500,1,.004)}),stick=o=>say(o,(q,t)=>S.nois(q,t,.20,.05,'bandpass',1500,700,1.5,.002));
// ---------- one: the breath
const spots={peck:4,rear:8,tail:33,lift:22,gust:5,grab:8,plume:22,whirl:22,drop:8},glow={peck:[3,5],rear:[6,11],tail:[30,34],lift:[20,29],gust:[2,5],grab:[6,11],plume:[20,29],whirl:[20,29],drop:[6,11]};
const W=G.fengWild={GUST,WHIRL,GRAB,PLUME,clear,hide,GL,GA,GW,FS,now:()=>({WH,FE,FV,RA,marks:[fan,jet,ray].filter(m=>m&&m.visible).length}),
 gust(a,m,x,u,ang,d,dt){const h=a.ho,p=G.P;h.tv=0;h.dec=20;h.tr=3.2;if(a.aloft){h.ta=2.1;h.ak=2.6;h.sx=damp(h.sx||0,0,5,dt);h.sz=damp(h.sz||0,0,5,dt)}
  if(x<0){if(u<.52){a.gB=ang;a.steer(ang,d<3.4&&!a.aloft?-1.8:0,3.6)}else{if(!a.lk0){a.lk0=1;a.gB=h.yaw+clamp(angDiff(h.yaw,ang),-.6,.6);a.gs=a.whl>0?-1:1;if(R()<.4)a.gs*=-1;draw(a)}h.ty=a.gB-a.gs*GA*.4}
    if(!a.lk0||!a.gO||x<-.02&&a.aloft)a.gO=[a.x+Math.sin(a.gB)*.7,a.z+Math.cos(a.gB)*.7];a.gD=-a.gs*GA;a.gH=0;
    if(a.lk0){const f=mkFan(),q=f.material.uniforms;f.visible=true;f.position.set(a.gO[0],Y0+.06,a.gO[1]);f.rotation.y=a.gB;q.dr.value=a.gs;q.b.value=-9;q.k.value=smooth(.52,.64,u);q.f.value=smooth(.55,.97,u)}
    if(u>.45&&R()<dt*70){h.rig.world(5,0,0,.2,V);const r=2.2+R()*2.6,b=h.yaw+(R()-.5)*1.7;U.set(V.x+Math.sin(b)*r,V.y-.6+R()*1.2-r*.22,V.z+Math.cos(b)*r);const k=3.1;G.spark(U.x,U.y,U.z,(V.x-U.x)*k,(V.y-U.y)*k,(V.z-U.z)*k,.34,.13,[.62,.85,.95],3,{dr:.1})}}
  else{const q=clamp(x/m.ac),g0=a.gD;a.gD=lerp(-a.gs*GA,a.gs*GA,q);h.ty=a.gB+a.gD*.45;h.tr=5;if(!a.w8){a.w8=1;roar(a);G.shakeAt(a,.3)}
    const w=a.gB+a.gD,s=Math.sin(w),c=Math.cos(w),on=x<m.ac;a.gH=smooth(0,.16,x);
    if(fan){const o=fan.material.uniforms;o.k.value=smooth(m.ac+.1,m.ac-.1,x);o.b.value=q-.06}
    if(jet||mkJet()){jet.visible=x<m.ac+.18;h.rig.world(5,0,-.03,.26,V);U.set(a.gO[0]+s*GL,Y0+.75,a.gO[1]+c*GL);jet.position.copy(V);jet.lookAt(U);const l=V.distanceTo(U);jet.scale.set(1.35,1.35,l);const o=jet.material.uniforms;o.k.value=smooth(m.ac+.18,m.ac-.06,x);o.g.value=a.gH}
    if(on){for(let i=0;i<3;i++)if(R()<dt*90){const r=1.6+R()*(GL-2),j=(R()-.5)*2*GW*r;G.spark(a.gO[0]+s*r+c*j,Y0+.15+R()*.5,a.gO[1]+c*r-s*j,s*13,1.2+R()*1.6,c*13,.75,.42+R()*.45,DUST,1,{a:.34,gs:1.3,dr:1.8})}if(R()<dt*22)G.flakes(a.gO[0]+s*4,Y0+.4,a.gO[1]+c*4,2,s*4,c*4,4,.8,Y0+.03);
     if(p&&!p.dead&&!a.hit.has(p)&&Math.abs(p.y-Y0)<1.8){const px=p.x-a.gO[0],pz=p.z-a.gO[1],r=hyp(px,pz),q0=angDiff(a.gB,Math.atan2(px,pz)),e=GW+Math.asin(Math.min(.9,p.r*.7/Math.max(r,.4)));if(r<GL*a.gH&&r>.35&&q0>Math.min(g0,a.gD)-e&&q0<Math.max(g0,a.gD)+e){a.hit.add(p);const k=a.land(p,m.d,m.p,s,c);if(k===1||k===4){p.kx+=s*4;p.kz+=c*4}}}}}},
// ---------- two: the small winds
 whirl(a,m,x,u,ang,d,dt){const h=a.ho;a.steer(ang,0,3);if(a.aloft){a.back8(ang,d,dt);h.ta=2.9;h.ak=2.4}if(x>=0&&!a.w8){a.w8=1;S.wing(a,1.3);spin(a);const n=a.hp<a.hpM*.75?3:2;for(let i=0;i<n;i++){const o=n===2?[-.42,.42][i]:[-.95,0,.95][i],w=mkWh().find(q=>!q.on);if(!w)break;const b=ang+o;Object.assign(w,{on:1,t:0,T:4.9,x:a.x+Math.sin(b)*2.2,z:a.z+Math.cos(b)*2.2,a:b,v:1.4,by:a,cd:0,hd:null});G.dust(w.x,Y0,w.z,8,3,.9)}G.shakeAt(a,.35)}},
// ---------- three: the claws
 grab(a,m,x,u,ang,d,dt){const h=a.ho,p=G.P;h.tv=0;h.sx=damp(h.sx||0,0,6,dt);h.sz=damp(h.sz||0,0,6,dt);
  if(x<0){h.ta=lerp(2.6,1.55,smooth(.1,.5,u));h.ak=5;if(u<.70){a.steer(ang,d>6.4?4:d<4.4?-3.4:0,4);a.aim=ang}
    else{if(!a.lk0){a.lk0=1;const[tx,tz]=inside(p.x+(p.vx||0)*.32,p.z+(p.vz||0)*.32,15);a.gO=[tx,tz];a.gB=Math.atan2(tx-a.x,tz-a.z);G.teleFx(tx,Y0,tz,1.6,a.wt-a.t+m.ac,VIO);S.shriek(a,.9)}h.ty=a.gB;a.aim=a.gB;a.g0=[a.x,a.z,h.al]}}
  else if(!a.w8){const q=clamp(x/m.ac),k=q*q*(3-2*q),s=Math.sin(a.gB),c=Math.cos(a.gB);h.v=0;h.ty=a.gB;const X=a.gO[0]-s*.95,Z=a.gO[1]-c*.95;a.x=lerp(a.g0[0],X,k);a.z=lerp(a.g0[1],Z,k);h.al=h.ta=lerp(a.g0[2],.22,q*q);h.ak=60;
    if(q>.55&&p&&!p.dead&&!a.hit.has(p)&&hyp(p.x-a.gO[0],p.z-a.gO[1])<1.25+p.r*.6&&Math.abs(p.y-Y0)<1.7){a.hit.add(p);if(a.land(p,m.d,0,s,c,null,{grab:1})===1&&p.state==='held'){a.w8=2;return}}
    if(q>=1){a.w8=1;a.settle();if(p&&!p.dead&&p.state!=='held'){/* whoever is under it when it comes down is put out at the side */const dx=p.x-a.x,dz=p.z-a.z,l=dx*c-dz*s;if(Math.abs(l)<1&&Math.abs(dx*s+dz*c)<1.7){const e=(l>=0?1:-1)*7;p.kx+=c*e;p.kz-=s*e}}G.shakeAt(a,.6);G.dust(a.gO[0],Y0,a.gO[1],18,4,1);G.crack(a.gO[0],Y0,a.gO[1],1.9,[.6,.5,.7]);G.sfx&&(G.sfx.smash?G.sfx.smash(a):G.sfx.boom(a,3))}}
  else h.ty=h.yaw},
 drop(a,m,x,u,ang,d,dt){const h=a.ho,p=G.P;h.tv=0;h.v=0;h.ty=h.yaw;h.tr=2;if(x<0){if(!a.aloft)a.liftOff();const up=.72;h.ak=u<up?4.2:26;h.ta=u<up?2.75:.35;if(!a.lk0){a.lk0=1;S.wing(a,1.4)}if(u>=up&&a.lk0===1){a.lk0=2;S.shriek(a,1)}if(R()<dt*30)G.dust(a.x,Y0,a.z,2,4,.8)}
  else if(a.aloft){a.settle();const s=Math.sin(h.yaw),c=Math.cos(h.yaw);G.shakeAt(a,.9);G.dust(a.x+s,Y0,a.z+c,24,5,1.2);G.crack(a.x+s,Y0,a.z+c,2.6,[.6,.5,.45]);G.sfx&&(G.sfx.smash?G.sfx.smash(a):G.sfx.boom(a,5))}},
// ---------- four: the feathers
 plume(a,m,x,u,ang,d,dt){const h=a.ho,p=G.P;h.tv=0;h.dec=20;if(a.aloft){h.ta=1.9;h.ak=2.6;h.sx=damp(h.sx||0,0,5,dt);h.sz=damp(h.sz||0,0,5,dt)}
  if(x<0){if(u<.55)a.steer(ang,0,4);else{if(!a.lk0){a.lk0=1;const w=Math.atan2(p.x+(p.vx||0)*.1-a.x,p.z+(p.vz||0)*.1-a.z);a.gB=h.yaw+clamp(angDiff(h.yaw,w),-.9,.9);a.gO=[a.x,a.z];a.gR=clamp(d+2.4,6.5,12.5);lines(a)}h.ty=a.gB;const o=ray.material.uniforms;o.bk.value=0;o.k.value=smooth(.55,.7,u);o.f.value=smooth(.55,.98,u)*1.05}}
  else if(!a.w8){a.w8=1;flick(a);S.wing(a,1);const y=a.y+1.75;mkFe();for(let i=0;i<FN;i++){const f=FE[i],r=RA[i],b=a.gB+(i-(FN-1)/2)*FS;f.hit.clear();Object.assign(f,{st:1,t:0,by:a,b,s:Math.sin(b),c:Math.cos(b),r0:.9,r,y0:y,ox:a.gO[0],oz:a.gO[1],w:.80,tl:(R()-.5)*.3});f.m.visible=true}FV.t=0;FV.on=1}}};
const RA=new Float32Array(FN),FV={t:0,on:0,o:null};
// every line ends where the paving does
const lines=a=>{const r=mkRay(),P=r.geometry.attributes.position,hw=.19;for(let i=0;i<FN;i++){const b=a.gB+(i-(FN-1)/2)*FS,s=Math.sin(b),c=Math.cos(b),bx=a.gO[0]-C[0],bz=a.gO[1]-C[2],k=bx*s+bz*c,rim=-k+Math.sqrt(Math.max(1,k*k-(bx*bx+bz*bz)+(RIM+.5)**2));RA[i]=Math.max(2,Math.min(a.gR+(i%2?.7:0),rim));for(const[j,l,q]of[[0,.9,-1],[1,.9,1],[2,RA[i],-1],[3,RA[i],1]])P.setXYZ(i*4+j,s*l+c*hw*q,0,c*l-s*hw*q)}P.needsUpdate=true;r.position.set(a.gO[0],Y0+.06,a.gO[1]);r.visible=true};
// these come home long after he has gone on to something else. whoever falls to one is told its name, and not the name of what he is doing now
const named=(a,i,f)=>{const l=a.lm;a.lm=L[i];const k=f();a.lm=l;return k};
// a feather that finds somebody, on the way out or on the way home
const prick=(f,x,y,z,s,c)=>{const p=G.P;if(!p||p.dead||f.hit.has(p)||Math.abs(p.y+.95-y)>1.15||hyp(p.x-x,p.z-z)>.20+p.r)return;f.hit.add(p);const k=named(f.by,PLUME,()=>f.by.land(p,L[PLUME].d,L[PLUME].p,s,c,null,{proj:1}));if(k===2||!k)return;if(k===3){f.st=4;f.x=x;f.y=y;f.z=z;f.t=0;return}G.flakes(x,y,z,5,s,c,2.4,.8,Y0+.03);f.st=0;f.m.visible=false};
const tailOf=(x,y,z,s,c)=>{for(let i=0;i<2;i++)G.spark(x-s*(.6+i*.34),y,z-c*(.6+i*.34),0,0,0,.16,.20-.05*i,[1.7,.95,.35],0)};
const wild=dt=>{const p=G.P,ok=live();
 if(WH)for(const w of WH){if(!w.on)continue;w.t+=dt;if(!ok||!w.by||w.by.dead)w.T=Math.min(w.T,w.t+.45);if(w.t>=w.T){w.on=0;w.m.visible=w.f.visible=false;continue}
   const k=smooth(0,.45,w.t)*smooth(w.T,w.T-.5,w.t);w.uk.value=k;w.v=damp(w.v,4.25,1.5,dt);if(p&&!p.dead&&w.t>.35&&w.t<3.0){const q=angDiff(w.a,Math.atan2(p.x-w.x,p.z-w.z));if(Math.abs(q)<2)w.a+=clamp(q,-.80*dt,.80*dt)}w.x+=Math.sin(w.a)*w.v*dt;w.z+=Math.cos(w.a)*w.v*dt;if(hyp(w.x-C[0],w.z-C[2])>RIM-.4)w.T=Math.min(w.T,w.t+.4);
   for(const m of[w.m,w.f]){m.visible=true;m.position.set(w.x,m===w.f?Y0+.07:Y0,w.z)}
   if(R()<dt*26){const a=R()*TAU;G.spark(w.x+Math.cos(a)*.5,Y0+.1,w.z+Math.sin(a)*.5,-Math.sin(a)*3.4+Math.sin(w.a)*3,1.6+R()*2.4,Math.cos(a)*3.4+Math.cos(w.a)*3,.8,.24+R()*.22,DUST,1,{a:.32,gs:1.2,dr:.8})}if(R()<dt*10)G.spark(w.x,Y0+.6+R()*2.6,w.z,(R()-.5)*3,1.5,(R()-.5)*3,1,.12,R()<.5?[.34,.32,.27]:[.08,.16,.26],4,{g:.2,dr:.6});
   // it takes along whatever is standing in its way. a wedge goes with it until the thunder has made up its mind
   for(const q of G.fengHaz.WG)if(q.st===2&&!q.done&&!q.wh&&k>.6&&hyp(q.x-w.x,q.z-w.z)<1.05&&!w.hd){w.hd=q;q.wh=w}
   const q=w.hd;if(q){if(q.st!==2||q.done||w.t>w.T-.3){q.wh=null;w.hd=null}else{const a=G.time*7;[q.x,q.z]=inside(w.x+Math.cos(a)*.5,w.z+Math.sin(a)*.5,RIM-.2)}}
   if((w.cd-=dt)<0&&k>.7&&p&&!p.dead&&Math.abs(p.y-Y0)<2&&hyp(p.x-w.x,p.z-w.z)<.88+p.r*.5){w.cd=1.3;const dx=p.x-w.x,dz=p.z-w.z,l=hyp(dx,dz)||1,c=Math.sin(w.a),e=Math.cos(w.a);named(w.by,WHIRL,()=>w.by.land(p,14,30,c*.7+dx/l*.5,e*.7+dz/l*.5,null,{shock:1,gd:2}))}}
 for(const q of G.fengHaz.WG){const u=q.st===2&&q.wh?1:0;q.up=damp(q.up||0,u*1.1,u?5:16,dt);if(!q.st){q.up=0;q.wh=null}}
 if(FE&&FV.on){FV.t+=dt;let n=0;const o=ray&&ray.material.uniforms;for(const f of FE){if(!f.st)continue;if(!ok&&f.st!==4){f.st=0;f.m.visible=false;continue}n++;f.t+=dt;const m=f.m;
   if(f.st===1){const l=f.r0+f.t*17,q=clamp(l/f.r),x=f.ox+f.s*l,z=f.oz+f.c*l,y=lerp(f.y0,Y0+.12,q);m.position.set(x,y,z);m.rotation.set(Math.atan2(f.y0-Y0,f.r),f.b,f.t*9);tailOf(x,y,z,f.s,f.c);prick(f,x,y,z,f.s,f.c);if(f.st===1&&q>=1){f.st=2;f.t=0;f.x=f.ox+f.s*f.r;f.z=f.oz+f.c*f.r;stick(f);G.dust(f.x,Y0,f.z,3,1.2,.4)}}
   else if(f.st===2){const j=Math.exp(-f.t*7)*Math.sin(f.t*60)*.16,w=smooth(f.w-.4,f.w,f.t);m.position.set(f.x,Y0+.42+.3*w,f.z);m.rotation.set(1.18+j-w*1.1,f.b+PI*w,f.tl*(1-w));if(w>.1&&R()<dt*20)G.spark(f.x,Y0+.5,f.z,0,1+R(),0,.3,.10,RED,0);if(f.t>=f.w){f.st=3;f.t=0;f.hit.clear()}}
   else if(f.st===3){const l=f.r-f.t*19,x=f.ox+f.s*l,z=f.oz+f.c*l,y=Y0+.72+.35*smooth(0,.15,f.t);m.position.set(x,y,z);m.rotation.set(-.05,f.b+PI,f.t*9);tailOf(x,y,z,-f.s,-f.c);prick(f,x,y,z,-f.s,-f.c);if(f.st===3&&l<=f.r0){f.st=0;m.visible=false}}
   else{const b=f.by,dx=b.x-f.x,dy=b.y+1.6-f.y,dz=b.z-f.z,l=hyp(dx,dy,dz)||1,v=Math.min(l,24*dt);f.x+=dx/l*v;f.y+=dy/l*v;f.z+=dz/l*v;m.position.set(f.x,f.y,f.z);m.rotation.set(-Math.asin(dy/l),Math.atan2(dx,dz),f.t*12);if(l<1.1||b.dead){f.st=0;m.visible=false;if(!b.dead&&!b.gone)b.hurt(34*(p&&p.b.dmg||1),22,p,dx/l,dz/l,{proj:1})}}}
  if(ray&&(FV.on)){const f=FE.find(q=>q.st>0&&q.st<4);if(!f){ray.visible=false}else if(f.st===1)o.k.value=Math.max(0,1-f.t*2.2);else if(f.st===2){o.bk.value=1;o.k.value=smooth(f.w-.62,f.w-.3,f.t);o.f.value=smooth(f.w-.62,f.w,f.t)*1.05}else o.k.value=Math.max(0,1-f.t*2)}
  if(!n){FV.on=0;if(ray)ray.visible=false}}};
{const c0=G.combatTick;G.combatTick=dt=>{c0(dt);if(G.P)wild(dt)}}
// ---------- into the beast
const MINE=new Set(['gust','whirl','grab','plume','drop']),own=m=>!!m&&MINE.has(m.rd);
{const f0=F.sad;F.sad=function(dt){const m=this.mv;if(!own(m))return f0.call(this,dt);const p=G.P;W[m.rd](this,m,this.t-this.wt,this.t/this.wt,Math.atan2(p.x-this.x,p.z-this.z),hyp(p.x-this.x,p.z-this.z),dt)}}
// how it holds itself. legs, neck, wings: the pose says which of the four it is, long before the paint does
const HV={wo:1,wu:.12,wf:.78,wr:1.25,fly:1,p:-.40,n1:.5,n2:.2,wt:-.46,cl:.15},GD={wo:.10,wu:.02,n1:.26,n2:.10,hd:-.05};
const hold=(a,m)=>{const h=a.ho,x=a.t-a.wt,u=a.t/a.wt,A=a.aloft,B=A?HV:GD;
 if(m.rd==='gust'){const ny=angDiff(h.yaw,a.gB+(x<0?(a.lk0?-a.gs*GA:0):a.gD))*.95;if(x<0){const q=smooth(.12,.6,u);return[{...B,p:(B.p||0)-.22*q,n1:lerp(.3,-.62,q),n2:lerp(.1,-.30,q),hd:.62*q,j:.35*q,wo:A?1:.75*q,wu:.12+.42*q,ny:ny*q,y:-.06*q},8]}
   return x<m.ac?[{...B,p:(B.p||0)+(A?.10:.10),n1:A?.80:.62,n2:A?.42:.30,hd:A?-.12:-.30,j:1,wo:A?1:.85,wu:.34,ny,b:0},x<.12?26:10]:[{...B,n1:.45,j:.3,wo:A?1:.4},5]}
 if(m.rd==='whirl')return x<0?[{...B,fly:A?1:0,p:A?-.6:-.22,wo:1,wu:.75*smooth(.1,.7,u)+.1,wf:0,wt:-.5,n1:.1,n2:.4,hd:.3,j:.4},7]:[{...B,fly:A?1:0,p:A?-.3:.05,wo:1,wu:-.55,wf:0,wt:-.2,n1:.6,j:1},x<.3?24:6];
 if(m.rd==='grab'){if(x<0){const q=smooth(.15,.6,u);return[{...HV,p:-.46-.34*q,cl:.15+.85*q,wf:.62,wr:1.7,wu:.30,n1:.5,n2:.35,hd:-.2,j:.8*q,tl:.3},8]}if(a.aloft)return[{...HV,p:.05,cl:1,wf:0,wo:.75,wu:.85,wt:-.2,n1:.6,hd:-.3,j:1,tl:.5},22];return[x<1.25?{y:-.42,p:.20,n1:.75+.12*Math.sin(x*17),n2:.2,hd:.1,wo:.9,wu:.05+.12*Math.sin(x*13),j:.6,fw:.55,fy:-.62,fz:.42,r:.06*Math.sin(x*11)}:GD,x<.3?24:9]}
 if(m.rd==='drop')return x<0?[u<.72?{...HV,p:-.30,cl:.75,wf:1.0,wr:1.9,n1:.75,n2:.5,hd:-.3,j:.5}:{...HV,p:.20,cl:1,wf:0,wo:.7,wu:.8,n1:.7,hd:-.3,j:1},u<.72?7:20]:[{y:-.36,p:.22,n1:.5,wo:.95,wu:-.05,fw:.4,fy:-.5,fz:.4},x<.3?24:6];
 return x<0?[{...B,fly:A?1:0,p:A?-.5:-.16,wo:1.04,wu:.55*smooth(.1,.6,u)+.05*Math.sin(a.t*46)*smooth(.3,.9,u),wf:0,wt:-.62*smooth(.1,.6,u),n1:.1,n2:.3,hd:.2,j:.5},8]:[{...B,fly:A?1:0,p:A?-.2:.06,wo:1,wu:-.30,wf:0,wt:.25,n1:.55,j:1},x<.3?26:6]};
{const f0=F.gait;F.gait=function(dt){const m=this.mv;if(this.state!=='atk'||!own(m)||!this.mtd)return f0.call(this,dt);const h=this.ho;let[o,k]=hold(this,m);if(m.rd!=='gust'&&G.P){const a=clamp(angDiff(h.yaw,Math.atan2(G.P.x-this.x,G.P.z-this.z)),-1,1);o={...o,ny:(o.ny||0)+a*.7}}h.rig.to(o,k)}}
{const f0=F.pose;F.pose=function(dt){f0.call(this,dt);if(this.mtd)G.beastTel(this,this.ho,glow);else if(this.ho.own.uTel)this.ho.own.uTel.value=0}}
F.spotOf=function(m,o){const b=this.mtd&&spots[m.rd];if(b)this.ho.rig.world(b,0,0,.1,o)};
// where a man hangs when it has him
F.gripAt=function(o){const h=this.ho,r=h.rig;r.world(8,0,0,0,V);r.world(11,0,0,0,U);o.set((V.x+U.x)/2,(V.y+U.y)/2-1.42,(V.z+U.z)/2);o.y=Math.max(Y0,o.y);return o};
// struck hard while the claws are open and it comes down; and whatever stops it wipes its marks off the floor
{const h0=F.hurt;F.hurt=function(...q){const g=this.state==='atk'&&this.mv&&this.mv.rd==='grab'&&this.aloft,r=h0.apply(this,q);if(g&&this.state==='reel'&&this.aloft)this.crash();return r}}
// what it had already let go of goes with them: nothing may come home over a floor that no longer says so
const drop=()=>{hide();if(FE)for(const f of FE)if(f.st>0&&f.st<4){const q=f.m.position;G.flakes(q.x,q.y,q.z,5,0,0,1.6,.8,Y0+.03);f.st=0;f.m.visible=false}if(WH)for(const w of WH)if(w.on)w.T=Math.min(w.T,w.t+.45)};
for(const n of['crash','crack','die','shed']){const f0=F[n];F[n]=function(...q){drop();return f0.apply(this,q)}}
{const b0=F.begin;F.begin=function(m,t){if(this.mtd)hide();b0.call(this,m,t);if(own(m)){this.gB=this.aim;this.gO=null;this.gD=0}}}
}
