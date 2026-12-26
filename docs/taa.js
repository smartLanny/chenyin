// ---------- picture: lines and grade at render size, then gathered over time into a sharper full-size frame ----------
// every frame the camera is nudged by a fraction of a pixel; what the last frames saw is moved to where it belongs now and kept.
// the world is moved by its depth, the figures by where they stood, so a runner keeps smooth edges and a blade leaves no ghost
'use strict';
{
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
G.taa={on:true,ok:true,n:0,sharp:.72,min:.05};
G.initTaa=function(r,rt,pass,pm){
  const A=G.taa,V2=(x=0,y=0)=>new T.Vector2(x,y),NA=6,NS=4;
  const mk=()=>{const t=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,type:'UNSIGNED_INT_2_10_10_10_REV',internalFormat:'RGB10_A2'});t.texture.generateMipmaps=false;return t};
  rt.ink=mk();rt.h=[mk(),mk()];
  {// some browsers cannot draw into ten bits a channel; eight will do there
    const gl=r.getContext();r.setRenderTarget(rt.ink);const bad=gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE;while(gl.getError());r.setRenderTarget(null);if(bad){const m8=()=>new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false});rt.ink=m8();rt.h=[m8(),m8()]}}
  rt.vel=G.hdr?new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,type:T.HalfFloatType,format:T.RGFormat}):null;
  // how far each bone of the nearest figures has moved since the last frame, drawn small and plain
  const vsc=new T.Scene(),slot=[],prev=new WeakMap(),maxU=r.getContext().getParameter(r.getContext().MAX_VERTEX_UNIFORM_VECTORS),vu={tD:{value:null},cN:{value:new T.Matrix4()},cP:{value:new T.Matrix4()},nr:{value:.5}};
  const mats0='uniform highp sampler2D tD;uniform float nr;varying vec4 n,o;void main(){float z=1./gl_FragCoord.w;if(gl_FragCoord.z>texelFetch(tD,ivec2(gl_FragCoord.xy),0).r+.14*nr/(z*z))discard;gl_FragColor=vec4(o.w>0.?(n.xy/n.w-o.xy/o.w)*.5:vec2(0.),0.,1.);}';
  const vmat=NB=>new T.ShaderMaterial({side:T.DoubleSide,defines:{NB},uniforms:{...vu,uB:{value:null},uA:{value:null}},vertexShader:`attribute vec3 aB;uniform vec4 uB[NB*3],uA[NB*3];uniform mat4 cN,cP;varying vec4 n,o;
    void main(){int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z;vec4 q=vec4(position,1.);vec3 a=mix(vec3(dot(uB[i],q),dot(uB[i+1],q),dot(uB[i+2],q)),vec3(dot(uB[j],q),dot(uB[j+1],q),dot(uB[j+2],q)),w),b=mix(vec3(dot(uA[i],q),dot(uA[i+1],q),dot(uA[i+2],q)),vec3(dot(uA[j],q),dot(uA[j+1],q),dot(uA[j+2],q)),w);
    n=cN*vec4(a,1.);o=cP*vec4(b,1.);gl_Position=projectionMatrix*viewMatrix*vec4(a,1.);}`,
    fragmentShader:mats0});
  const mats={},matOf=(i,NB)=>mats[i+'_'+NB]||(mats[i+'_'+NB]=vmat(NB));for(let i=0;i<NS;i++){const m=new T.Mesh(new T.BufferGeometry(),matOf(i,18));m.frustumCulled=false;m.matrixAutoUpdate=false;m.visible=false;vsc.add(m);slot.push(m)}vsc.matrixWorldAutoUpdate=false;
  // capes, scarves and long hair: their points are worked out one by one, so each also carries where it was
  const cmat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:vu,vertexShader:'attribute vec3 pp;uniform mat4 cN,cP;varying vec4 n,o;void main(){n=cN*vec4(position,1.);o=cP*vec4(pp,1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:mats0}),cl=[],cw=new WeakMap();for(let i=0;i<8;i++){const m=new T.Mesh(new T.BufferGeometry(),cmat);m.frustumCulled=false;m.matrixAutoUpdate=false;m.visible=false;vsc.add(m);cl.push(m)}
  const clothOf=(a,f)=>{if(a.robe&&a.robe.all)for(const t of a.robe.all)if(t.mesh&&t.mesh.visible)f(t.mesh);for(const c of[a.cape]){const m=c&&c.mesh;if(!m||!m.visible)continue;if(m.isMesh)f(m);else for(const k of m.children)if(k.isMesh&&k.visible)f(k)}};
  // the stroke a blade leaves is gone in a moment: where it is, only this frame counts
  const tmat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:vu,vertexShader:'varying vec2 y;void main(){y=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform highp sampler2D tD;uniform float nr;varying vec2 y;void main(){float z=1./gl_FragCoord.w;if(y.y<.24||y.x>.96||gl_FragCoord.z>texelFetch(tD,ivec2(gl_FragCoord.xy),0).r+.02*nr/(z*z))discard;gl_FragColor=vec4(24.,0.,0.,1.);}'}),tr=[];for(let i=0;i<3;i++){const m=new T.Mesh(new T.BufferGeometry(),tmat);m.frustumCulled=false;m.matrixAutoUpdate=false;m.visible=false;vsc.add(m);tr.push(m)}
  const u={tV:{value:null},hV:{value:0},tC:{value:null},tD:{value:null},tH:{value:null},inS:{value:V2()},outS:{value:V2()},jit:{value:V2()},iVP:{value:new T.Matrix4()},pVP:{value:new T.Matrix4()},al:{value:1},dbg:{value:0},dbv:{value:0},dbk:{value:.65},ga:{value:new T.Vector4(1.9,1.3,.05,.25)},aP:{value:Array.from({length:NA},()=>new T.Vector4())},aQ:{value:Array.from({length:NA},()=>new T.Vector4())},nA:{value:0}};
  const mat=pm(`varying vec2 v;uniform sampler2D tC,tH;uniform highp sampler2D tD,tV;uniform float hV;uniform vec2 inS,outS,jit;uniform mat4 iVP,pVP;uniform float al;uniform vec4 ga;uniform float dbg,dbv,dbk;uniform vec4 aP[${NA}],aQ[${NA}];uniform int nA;
  vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}
  vec3 R(vec3 y){float t=y.x-y.z;return vec3(t+y.y,y.x+y.z,t-y.y);}
  vec3 hist(vec2 u){vec2 s=u*outS,c=floor(s-.5)+.5,f=s-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2;vec2 a=(c-1.)/outS,b=(c+w2/w)/outS,d=(c+2.)/outS;
    vec4 o=vec4(texture2D(tH,b).rgb,1.)*w.x*w.y+vec4(texture2D(tH,vec2(b.x,a.y)).rgb,1.)*w.x*w0.y+vec4(texture2D(tH,vec2(a.x,b.y)).rgb,1.)*w0.x*w.y+vec4(texture2D(tH,vec2(d.x,b.y)).rgb,1.)*w3.x*w.y+vec4(texture2D(tH,vec2(b.x,d.y)).rgb,1.)*w.x*w3.y;return max(o.rgb/o.a,0.);}
  void main(){
    vec2 q=v*inS+jit;ivec2 c=ivec2(floor(q)),mx=ivec2(inS)-1;vec2 f=q-vec2(c)-.5;float sc=outS.x/inS.x;
    vec3 m2=vec3(0.),lo=vec3(9.),hi=vec3(-9.),cu=vec3(0.),cw=vec3(0.);float ws=0.,ww=0.,near=2.,se=0.;vec2 no=vec2(0.);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 k=clamp(c+ivec2(i,j),ivec2(0),mx);vec4 s4=texelFetch(tC,k,0);vec3 s=Y(s4.rgb);se+=1.-s4.a;vec2 d=vec2(i,j)-f;float w=max(0.,1.-.5*dot(d,d));w*=w;float n=w*w*w;cu+=s*n;ws+=n;cw+=s*w;ww+=w;m2+=s*s*w;lo=min(lo,s);hi=max(hi,s);}
    // whatever is nearest within two pixels says how this spot has moved: a contour lies a little outside the thing it belongs to
    for(int i=0;i<5;i++){ivec2 k=clamp(c+(i==0?ivec2(0):i==1?ivec2(-2,-1):i==2?ivec2(1,-2):i==3?ivec2(2,1):ivec2(-1,2)),ivec2(0),mx);float z=texelFetch(tD,k,0).r;if(z<near){near=z;no=vec2(k)+.5;}}
    cu/=ws;cw/=ww;/* the range the past may keep is weighed too, so it changes smoothly from spot to spot and leaves no grid */ vec3 sd=sqrt(max(m2/ww-cw*cw,0.));
    vec4 h=iVP*vec4(no/inS*2.-1.,near*2.-1.,1.);vec3 p=h.xyz/h.w,pp=p;float cp=0.;
    for(int i=0;i<${NA};i++){if(i>=nA)break;vec3 l=p-aP[i].xyz;float r=aP[i].w;if(l.y>.05&&l.y<r*2.3&&dot(l.xz,l.xz)<r*r){float s=sin(aQ[i].w),k=cos(aQ[i].w);pp=aQ[i].xyz+vec3(l.x*k+l.z*s,l.y,l.z*k-l.x*s);cp=1.;break;}}
    vec4 b=pVP*vec4(pp,1.);vec2 vel=(no-jit)/inS-(b.xy/b.w*.5+.5);float re=0.,fg=0.;if(hV>0.){vec2 m=texelFetch(tV,ivec2(no),0).xy;if(m.x<4.){vel=m;fg=1.;}re=step(20.,max(texelFetch(tV,c,0).x,texelFetch(tV,ivec2(no),0).x));}vec2 hu=v-vel*(1.+dbv);float mv=length(vel*inS);
    /* ground that a figure stood on a moment ago has no past worth keeping, nor has a figure over fresh ground */ float hk=floor(texelFetch(tH,ivec2(hu*outS),0).a*3.+.5);if(hV>0.&&mv>.05&&cp<.5)re=max(re,step(1.5,hk)*(1.-fg));
    /* standing still: anything seen in the nine around it may stay */ float g=ga.y,mo=clamp(mv*2.,0.,1.);vec3 l=mix(min(lo,cw-ga.x*sd),cw-g*sd,mo),t=mix(max(hi,cw+ga.x*sd),cw+g*sd,mo);
    vec3 h0=mv<.02?texture2D(tH,hu).rgb:hist(hu),H=Y(h0);vec3 ce=(l+t)*.5,ex=(t-l)*.5+1e-4,dl=H-ce,e=abs(dl/ex);float cl=max(e.x,max(e.y,e.z)),rj=0.;if(cl>1.){vec3 h1=ce+dl/cl;rj=smoothstep(ga.z,ga.w,length((H-h1)*vec3(1.,.6,.6)));/* a hair-thin line is missed by some nudges and hit by others: on things that stand still let the past go slowly */ float kp=dbk*(1.-smoothstep(.2,3.,mv))*(1.-max(fg,cp))*(1.-re)*(1.-mod(hk,2.));H=mix(h1,H,kp);rj*=1.-kp;}
    vec2 od=f*sc;float be=exp(-1.1*dot(od,od));float a=al*mix(.35,1.,be);a=mix(a,max(a,.12),clamp(mv*.25,0.,1.));/* behind a wall made see-through two things move apart; standing still they do not */ re=max(re,min(1.,se*.34)*.7*smoothstep(.02,.5,mv)*(1.-max(cp,fg)));/* a blade in full swing turns too fast for its past to line up: this frame alone is cleaner */ float fa=fg*smoothstep(5.,14.,mv);rj=max(rj,max(re,fa));a=max(a,max(rj*.6,max(re*.85,fa)));cu=mix(cu,cw,rj);
    if(any(lessThan(hu,vec2(0.)))||any(greaterThan(hu,vec2(1.)))||b.w<=0.||al>=1.)a=1.;
    vec3 o=R(mix(H,cu,a));if(dbg>0.){o=dbg<1.5?vec3(rj):dbg<2.5?abs(R(cu)-h0):dbg<3.5?vec3(vel*outS*.05+.5,.5):vec3(fg,cp,se/9.);}gl_FragColor=vec4(o+(fract(52.9829189*fract(dot(gl_FragCoord.xy+jit*37.,vec2(.06711056,.00583715))))-.5)/1023.,(fg*2.+step(.5,re))/3.);}`,u);
  let cur=0,W=0,H=0,oW=0,oH=0;const J=V2(),pv=new T.Matrix4(),VP=new T.Matrix4(),tmpM=new T.Matrix4(),vr=new T.Matrix4(),pc=new T.Vector3(),pf=new T.Vector3(),fw=new T.Vector3(),sv=[0,0],PJ=new T.Matrix4(),FT=new T.Matrix4(),cc=new T.Color(),NONE=new T.Color(9,9,9);let pfov=0,was=new Map();
  const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
  // draw one square at a known depth and read it back: a browser that cannot hand over the depth of a smoothed picture gets the plain way
  A.check=()=>{if(!rt.vel){A.ok=A.on=false}else try{const gl=r.getContext(),t=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(8,8,T.UnsignedIntType)}),o=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),sc=new T.Scene(),cm=new T.OrthographicCamera(-1,1,1,-1,0,1),m=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial());m.position.z=-.25;sc.add(m);r.setRenderTarget(t);r.render(sc,cm);const q=pm('uniform highp sampler2D tD;void main(){gl_FragColor=vec4(texelFetch(tD,ivec2(3,3),0).rrr,1.);}',{tD:{value:t.depthTexture}});pass(q,o);const b=new Uint8Array(4);r.readRenderTargetPixels(o,1,1,1,1,b);r.setRenderTarget(null);A.probe=b[0];A.ok=Math.abs(b[0]-64)<4;t.dispose();o.dispose();q.dispose();m.geometry.dispose();m.material.dispose()}catch(e){A.ok=false}if(!A.ok){A.on=false;rt.main.depthTexture=null}};
  A.check();
  A.size=(w,h,a,b)=>{const Q=G.U.uTa.value;Q.x=A.on?Math.max(-1.2,Math.log2(w/a)-.3):0;Q.z=A.on?1:0;W=w;H=h;rt.ink.setSize(w,h);if(rt.vel&&A.on)rt.vel.setSize(w,h);if(a!==oW||b!==oH){oW=a;oH=b;if(A.on)for(const t of rt.h)t.setSize(a,b);A.n=0}u.inS.value.set(W,H);u.outS.value.set(oW,oH)};
  // a spark lights the ground for a few frames: let the light come and go at once instead of soaking in
  let e0=0;const flash=()=>{const p=G.P,P=G.U.uLP.value,C=G.U.uLC.value;let e=0;if(p)for(let i=0;i<P.length;i++){const l=P[i],c=C[i],d=(l.x-p.x)**2+(l.y-p.y-.6)**2+(l.z-p.z)**2,a=Math.max(0,1-d/(l.w*l.w));e+=a*a*(c.x+c.y+c.z)/3}const k=Math.max(0,Math.min(1,(Math.abs(e-e0)-.012)/.05));e0=e;A.fl=Math.max(k*.5,(A.fl||0)*.6)};
  // before the scene is drawn
  A.begin=cam=>{if(!A.on)return;flash();cam.getWorldDirection(fw);if(cam.position.distanceToSquared(pc)>2.2||fw.dot(pf)<.86||Math.abs(cam.fov-pfov)>9)A.n=0;
    const ph=Math.max(8,Math.min(24,Math.ceil(8*(oW/W)**2)));const i=(A.f=(A.f||0)+1)%ph+1;G.U.uTa.value.y=A.f%32;/* and now and then a whole pixel: slopes are worked out in blocks of two by two, and a block that always lies on the same spot would show */ J.set(hal(i,2)-.5+(i>>1&1),hal(i,3)-.5+(i>>2&1));u.jit.value.copy(J);
    vr.copy(cam.matrixWorld).setPosition(0,0,0).invert();VP.multiplyMatrices(cam.projectionMatrix,vr);
    const e=cam.projectionMatrix.elements;sv[0]=e[8];sv[1]=e[9];e[8]-=2*J.x/W;e[9]-=2*J.y/H;PJ.multiplyMatrices(cam.projectionMatrix,vr);u.iVP.value.copy(PJ).invert();cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    // last frame's view of a point given from this frame's camera
    tmpM.makeTranslation(cam.position.x-pc.x,cam.position.y-pc.y,cam.position.z-pc.z);u.pVP.value.multiplyMatrices(pv,tmpM);
    const L=[];for(const a of G.actors)if(a.mesh&&(a.mesh.visible!==false||a.robe)){const d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);if(d<45)L.push([d/(a.s||1),a])}L.sort((x,y)=>x[0]-y[0]);let n=0,k=0;const now=new Map(),done=new Set();
    // the nearest figures, bone by bone, with whatever hangs from them
    u.hV.value=0;for(const m of slot)m.visible=false;for(const m of cl)m.visible=false;if(rt.vel&&A.n)for(const[d,a]of L){if(n>=NS||d>16)break;let all=false;for(const h of[a,a.ho]){const B=h&&h.own&&h.own.uB,g=h&&h.mesh.geometry;if(!B||!h.mesh.isMesh||!h.mesh.visible||!g.attributes.aB||n>=NS)continue;const N=B.value.length;let P=prev.get(h);if(!P||P.length!==N*4+1){prev.set(h,P=new Float32Array(N*4+1));P[N*4]=-1}
        if(P[N*4]===A.f-1&&N*2+20<maxU){const m=slot[n++],q=matOf(n-1,N/3);m.geometry=g;m.material=q;q.uniforms.uB.value=B.value;q.uniforms.uA.value=P.slice(0,N*4);m.visible=true;if(h===a)all=true}
        for(let i=0;i<N;i++){const v=B.value[i];P[i*4]=v.x;P[i*4+1]=v.y;P[i*4+2]=v.z;P[i*4+3]=v.w}P[N*4]=A.f}
      clothOf(a,m=>{const p=m.geometry.attributes.position;let c=cw.get(m);if(!c||c.p!==p){const g=new T.BufferGeometry(),b=new T.BufferAttribute(new Float32Array(p.array.length),3);b.setUsage(T.DynamicDrawUsage);g.setAttribute('position',p);g.setAttribute('pp',b);g.setIndex(m.geometry.index);cw.set(m,c={p,g,b,l:new Float32Array(p.array.length),f:-1})}
        if(c.f===A.f-1&&k<cl.length){c.b.array.set(c.l);c.b.needsUpdate=true;const q=cl[k++];q.geometry=c.g;q.visible=true}else all=false;c.l.set(p.array);c.f=A.f});
      if(all)done.add(a)}
    // the others as upright columns that move and turn whole
    let na=0;for(const[,a]of L){const o=was.get(a),y=a.ly??a.y;now.set(a,[a.x,y,a.z,a.yaw]);if(!o||na>=NA||done.has(a)||Math.abs(a.x-o[0])+Math.abs(a.z-o[2])>2)continue;let dy=a.yaw-o[3];dy=Math.atan2(Math.sin(dy),Math.cos(dy));if(Math.abs(dy)<1e-4&&Math.abs(a.x-o[0])+Math.abs(a.z-o[2])+Math.abs(y-o[1])<1e-4)continue;
      u.aP.value[na].set(a.x-cam.position.x,y-cam.position.y,a.z-cam.position.z,1.15*(a.s||1));u.aQ.value[na].set(o[0]-cam.position.x,o[1]-cam.position.y,o[2]-cam.position.z,-dy);na++}u.nA.value=na;was=now;
    let nt=0;for(const m of tr)m.visible=false;if(rt.vel)for(const a of G.actors){const q=a.trail&&a.trail.m;if(q&&q.visible&&nt<3){tr[nt].geometry=q.geometry;tr[nt++].visible=true}}
    if(n||nt||k){u.hV.value=1;FT.makeTranslation(-cam.position.x,-cam.position.y,-cam.position.z);vu.cN.value.multiplyMatrices(VP,FT);FT.makeTranslation(-pc.x,-pc.y,-pc.z);vu.cP.value.multiplyMatrices(pv,FT);vu.nr.value=cam.near}
    pv.copy(VP);pc.copy(cam.position);pf.copy(fw);pfov=cam.fov};
  A.end=cam=>{if(!A.on)return;if(u.hV.value){const sa=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.getClearColor(cc);const ca=r.getClearAlpha();r.setClearColor(NONE,1);vu.tD.value=rt.main.depthTexture;r.setRenderTarget(rt.vel);r.render(vsc,cam);r.setClearColor(cc,ca);r.shadowMap.autoUpdate=sa}const e=cam.projectionMatrix.elements;e[8]=sv[0];e[9]=sv[1];cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()};
  // after the lines are in: gather
  A.go=()=>{if(!A.on)return rt.ink.texture;u.tC.value=rt.ink.texture;u.tD.value=rt.main.depthTexture;u.tV.value=rt.vel&&rt.vel.texture;u.tH.value=rt.h[cur].texture;u.al.value=A.n?Math.max(A.min,1/(A.n+1),A.fl):1;cur^=1;pass(mat,rt.h[cur]);A.n++;return rt.h[cur].texture};
  A.mat=mat;A.u=u};
}
