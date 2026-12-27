// ---------- picture: lines and grade at render size, then gathered over time into a sharper full-size frame ----------
// every frame the camera is nudged by a fraction of a pixel; what the last frames saw is moved to where it belongs now and kept.
// the world is moved by its depth, the figures by where they stood, so a runner keeps smooth edges and a blade leaves no ghost
'use strict';
{
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
G.taa={on:true,ok:true,n:0,sharp:.72,min:.05};
G.initTaa=function(r,rt,pass,pm){
  const gl=r.getContext(),A=G.taa,V2=(x=0,y=0)=>new T.Vector2(x,y),NA=6,NS=4;
  const mk=()=>{const t=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,type:'UNSIGNED_INT_2_10_10_10_REV',internalFormat:'RGB10_A2'});t.texture.generateMipmaps=false;return t};
  rt.ink=mk();rt.h=[mk(),mk()];
  {// some browsers cannot draw into ten bits a channel; eight will do there
    r.setRenderTarget(rt.ink);const bad=gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE;while(gl.getError());r.setRenderTarget(null);if(bad){rt.ink.dispose();const m8=()=>new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false});rt.ink=m8();rt.h=[m8(),m8()]}}
  rt.vel=G.hdr?new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,type:T.HalfFloatType,format:gl.getExtension('EXT_color_buffer_float')?T.RGFormat:T.RGBAFormat}):null;
  // how far each bone of the nearest figures has moved since the last frame, drawn small and plain
  const vsc=new T.Scene(),slot=[],prev=new WeakMap(),maxU=gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS),vu={tD:{value:null},cN:{value:new T.Matrix4()},cP:{value:new T.Matrix4()},nr:{value:.5},tm:{value:V2()}};
  const mats0=`uniform highp sampler2D tD;uniform float nr;varying vec4 n,o;
    #ifdef RAG
    uniform sampler2D uN;uniform vec3 uTa;varying vec3 vT;varying float vM;
    float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    #endif
    void main(){
    #ifdef RAG
    // Match the separate trim at the tips of hanging hair in gfx.js.
    if(vM>14.5){
      float wv=texture(uN,vec2(vT.x*.17+.13,vT.y*.13+.3),uTa.x).g-.5,x=(vT.x+wv*.10)*26.,c0=floor(x),f0=x-c0,id=h1(vec2(c0,5.7));
      if(vT.y>1.-vT.z*(.10+.62*id)-.10*vT.z*abs(f0-.5)) discard;
    }else ${G.ragCut||''}
    #endif
    float z=1./gl_FragCoord.w;if(gl_FragCoord.z>texelFetch(tD,ivec2(gl_FragCoord.xy),0).r+.14*nr/(z*z))discard;gl_FragColor=vec4(o.w>0.?(n.xy/n.w-o.xy/o.w)*.5:vec2(0.),0.,1.);}`;
  const vmat=NB=>new T.ShaderMaterial({side:T.DoubleSide,defines:{NB},uniforms:{...vu,uB:{value:null},uA:{value:new Float32Array(NB*12)}},vertexShader:`attribute vec3 aB;attribute vec4 aL;uniform vec2 tm;uniform vec4 uB[NB*3],uA[NB*3];uniform mat4 cN,cP;varying vec4 n,o;
    void main(){int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z;vec4 q=vec4(position,1.);vec3 a=mix(vec3(dot(uB[i],q),dot(uB[i+1],q),dot(uB[i+2],q)),vec3(dot(uB[j],q),dot(uB[j+1],q),dot(uB[j+2],q)),w),b=mix(vec3(dot(uA[i],q),dot(uA[i+1],q),dot(uA[i+2],q)),vec3(dot(uA[j],q),dot(uA[j+1],q),dot(uA[j+2],q)),w);
    if(aL.a>0.){a.xz+=vec2(sin(tm.x*2.1+a.y*3.),cos(tm.x*1.7+a.y*2.))*aL.a*.07;b.xz+=vec2(sin(tm.y*2.1+b.y*3.),cos(tm.y*1.7+b.y*2.))*aL.a*.07;}
    n=cN*vec4(a,1.);o=cP*vec4(b,1.);gl_Position=projectionMatrix*viewMatrix*vec4(a,1.);}`,
    fragmentShader:mats0});
  const mats={},matOf=(i,NB)=>mats[i+'_'+NB]||(mats[i+'_'+NB]=vmat(NB));for(let i=0;i<NS;i++){const m=new T.Mesh(new T.BufferGeometry(),matOf(i,18));m.frustumCulled=false;m.matrixAutoUpdate=false;m.visible=false;vsc.add(m);slot.push(m)}vsc.matrixWorldAutoUpdate=false;
  // capes, scarves and long hair: their points are worked out one by one, so each also carries where it was
  const cmat=new T.ShaderMaterial({side:T.DoubleSide,defines:{RAG:1},uniforms:{...vu,uN:G.U.uN,uTa:G.U.uTa},vertexShader:'attribute vec3 pp,aT;attribute vec4 aC;uniform mat4 cN,cP;varying vec4 n,o;varying vec3 vT;varying float vM;void main(){vT=aT;vM=floor(aC.a*255./16.+.1);n=cN*vec4(position,1.);o=cP*vec4(pp,1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:mats0}),cl=[],cw=new WeakMap();cmat.defaultAttributeValues.aT=[0,0,0];cmat.defaultAttributeValues.aC=[0,0,0,0];
  // every way of drawing movement, with the shape it wants. warm: once with an empty shape, into the real target
  A.ways=(body,cloth)=>rt.vel?[...G.NBS.map(n=>[matOf(0,n),body]),[cmat,cloth],[tmat,cloth],[rmat(),body],[smat(),cloth]]:[];
  A.warm=(m,g)=>{const s=new T.Scene(),q=new T.Mesh(g,m),n=m.defines.NB;q.frustumCulled=false;s.add(q);if(n)m.uniforms.uB.value=Array.from({length:n*3},()=>new T.Vector4());vu.tD.value=rt.main.depthTexture;const a=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.setRenderTarget(rt.vel);r.render(s,G.cam);r.setRenderTarget(null);r.shadowMap.autoUpdate=a};
  function clothSlot(){const m=new T.Mesh(blank,cmat);m.frustumCulled=false;m.matrixAutoUpdate=false;vsc.add(m);cl.push(m);return m}
  // A lining can be a child of the cloth itself.
  function clothOf(a,f){
    const visit=m=>{if(m.isMesh&&m.material.defines?.CLOTH)f(m)};
    a.cape?.mesh.traverseVisible(visit);
    if(a.robe?.all){for(const t of a.robe.all)t.mesh.traverseVisible(visit);a.robe.pall?.mesh.traverseVisible(visit)}
  }
  // Only the previous positions belong to this mesh. The cloth owns the rest.
  const blank=new T.BufferGeometry();
  function clothMotion(m,p,t){
    const src=m.geometry,g=new T.BufferGeometry(),b=new T.BufferAttribute(new Float32Array(p.array.length),3);
    b.setUsage(T.DynamicDrawUsage);g.setAttribute('position',p);g.setAttribute('pp',b);if(t){g.setAttribute('aT',t);if(src.attributes.aC)g.setAttribute('aC',src.attributes.aC)}g.setIndex(src.index);
    function drop(){
      src.removeEventListener('dispose',drop);m.removeEventListener('removed',drop);cw.delete(m);
      for(const q of cl)if(q.geometry===g){q.visible=false;q.geometry=blank}
      g.deleteAttribute('position');g.deleteAttribute('aT');g.deleteAttribute('aC');g.setIndex(null);g.dispose();
    }
    src.addEventListener('dispose',drop);m.addEventListener('removed',drop);
    const c={src,g,b,l:new Float32Array(p.array.length),f:-1,drop};cw.set(m,c);return c;
  }
  // the stroke a blade leaves is gone in a moment: where it is, only this frame counts
  const tmat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:vu,vertexShader:'varying vec2 y;void main(){y=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform highp sampler2D tD;uniform float nr;varying vec2 y;void main(){float z=1./gl_FragCoord.w;if(y.y<.24||y.x>.96||gl_FragCoord.z>texelFetch(tD,ivec2(gl_FragCoord.xy),0).r+.02*nr/(z*z))discard;gl_FragColor=vec4(24.,0.,0.,1.);}'}),tr=[];
  // stiff things that move by themselves: whoever makes one puts {m: mesh} into G.movers. where it was in the last frame is kept there too
  const rmat=()=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...vu,mN:{value:new T.Matrix4()},mP:{value:new T.Matrix4()}},vertexShader:'uniform mat4 cN,cP,mN,mP;varying vec4 n,o;void main(){vec4 a=mN*vec4(position,1.);n=cN*a;o=cP*mP*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*a;}',fragmentShader:mats0}),mv=[];
  // and a picture that moves on a thing that stands ({m, now, e}): while now() says so, only this frame counts from e.x to e.y across it
  const smat=()=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...vu,mN:{value:new T.Matrix4()},mP:{value:new T.Matrix4()},e:{value:V2()}},vertexShader:'uniform mat4 mN;varying vec2 y;void main(){y=uv;gl_Position=projectionMatrix*viewMatrix*mN*vec4(position,1.);}',fragmentShader:'uniform highp sampler2D tD;uniform float nr;uniform vec2 e;varying vec2 y;void main(){float z=1./gl_FragCoord.w;if(y.x<e.x||y.x>e.y||gl_FragCoord.z>texelFetch(tD,ivec2(gl_FragCoord.xy),0).r+.14*nr/(z*z))discard;gl_FragColor=vec4(24.,0.,0.,1.);}'});
  for(let i=0;i<3;i++){const m=new T.Mesh(new T.BufferGeometry(),tmat);m.frustumCulled=false;m.matrixAutoUpdate=false;m.visible=false;vsc.add(m);tr.push(m)}
  const u={tV:{value:null},hV:{value:0},tC:{value:null},tD:{value:null},tH:{value:null},inS:{value:V2()},outS:{value:V2()},jit:{value:V2()},iVP:{value:new T.Matrix4()},pVP:{value:new T.Matrix4()},al:{value:1},dbg:{value:0},dbv:{value:0},dbk:{value:.65},ga:{value:new T.Vector4(1.9,.78,.05,.25)},aP:{value:Array.from({length:NA},()=>new T.Vector4())},aQ:{value:Array.from({length:NA},()=>new T.Vector4())},nA:{value:0}};
  const mat=pm(`varying vec2 v;uniform sampler2D tC,tH;uniform highp sampler2D tD,tV;uniform float hV;uniform vec2 inS,outS,jit;uniform mat4 iVP,pVP;uniform float al;uniform vec4 ga;uniform float dbg,dbv,dbk;uniform vec4 aP[${NA}],aQ[${NA}];uniform int nA;
  vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}
  vec3 R(vec3 y){float t=y.x-y.z;return vec3(t+y.y,y.x+y.z,t-y.y);}
  vec3 hist(vec2 u){vec2 s=u*outS,c=floor(s-.5)+.5,f=s-c,w0=f*(-.58+f*(1.16-.58*f)),w1=1.+f*f*(-2.42+1.42*f),w2=f*(.58+f*(1.84-1.42*f)),w3=f*f*(-.58+.58*f),w=w1+w2;vec2 a=(c-1.)/outS,b=(c+w2/w)/outS,d=(c+2.)/outS;
    vec4 o=vec4(texture2D(tH,b).rgb,1.)*w.x*w.y+vec4(texture2D(tH,vec2(b.x,a.y)).rgb,1.)*w.x*w0.y+vec4(texture2D(tH,vec2(a.x,b.y)).rgb,1.)*w0.x*w.y+vec4(texture2D(tH,vec2(d.x,b.y)).rgb,1.)*w3.x*w.y+vec4(texture2D(tH,vec2(b.x,d.y)).rgb,1.)*w.x*w3.y;return max(o.rgb/o.a,0.);}
  void main(){
    vec2 q=v*inS+jit;ivec2 c=ivec2(floor(q)),mx=ivec2(inS)-1;vec2 f=q-vec2(c)-.5;float sc=outS.x/inS.x;
    vec3 m2=vec3(0.),lo=vec3(9.),hi=vec3(-9.),cu=vec3(0.),cw=vec3(0.);float ws=0.,ww=0.,se=0.;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 k=clamp(c+ivec2(i,j),ivec2(0),mx);vec4 s4=texelFetch(tC,k,0);vec3 s=Y(s4.rgb);se+=1.-s4.a;vec2 d=vec2(i,j)-f;float w=max(0.,1.-.5*dot(d,d));w*=w;float n=w*w*w;cu+=s*n;ws+=n;cw+=s*w;ww+=w;m2+=s*s*w;lo=min(lo,s);hi=max(hi,s);}
    // Borrow motion just across a silhouette, never along the slope of the ground.
    ivec2 mid=clamp(c,ivec2(0),mx),id=mid;float near=texelFetch(tD,mid,0).r,z0=near,dz=0.;
    // Distant rails need wider coverage than nearby silhouettes.
    bool wide=iVP[2].w*(near*2.-1.)+iVP[3].w<.042;
    for(int i=0;i<4;i++){ivec2 d=i==0?ivec2(-1,0):i==1?ivec2(0,-1):i==2?ivec2(1,0):ivec2(0,1);if(wide)d=ivec2(2*d.x-d.y,2*d.y+d.x);ivec2 k=clamp(c+d,ivec2(0),mx);float z=texelFetch(tD,k,0).r;dz=max(dz,abs(z-z0));if(z<near){near=z;id=k;}}
    // Thin blades can share the centre depth but miss the single motion sample.
    vec2 m=vec2(9.),mc=m;if(hV>0.){m=texelFetch(tV,id,0).xy;mc=texelFetch(tV,mid,0).xy;}
    if(m.x>=4.&&z0-near<=.022*(1.-z0)){id=mid;near=z0;m=mc;}vec2 no=vec2(id)+.5;
    cu/=ws;cw/=ww;/* the range the past may keep is weighed too, so it changes smoothly from spot to spot and leaves no grid */ vec3 sd=sqrt(max(m2/ww-cw*cw,0.));
    if(al>=1.){gl_FragColor=vec4(R(mix(cu,cw,.55)),1./3.);return;}
    vec4 h=iVP*vec4(no/inS*2.-1.,near*2.-1.,1.);vec3 p=h.xyz/h.w,pp=p;float cp=0.;
    for(int i=0;i<${NA};i++){if(i>=nA)break;vec3 l=p-aP[i].xyz;float r=aP[i].w;if(l.y>.05&&l.y<r*2.3&&dot(l.xz,l.xz)<r*r){float s=sin(aQ[i].w),k=cos(aQ[i].w);pp=aQ[i].xyz+vec3(l.x*k+l.z*s,l.y,l.z*k-l.x*s);cp=1.;break;}}
    vec4 b=pVP*vec4(pp,1.);vec2 vel=(no-jit)/inS-(b.xy/b.w*.5+.5);float re=0.,fg=0.;if(m.x<4.){vel=m;fg=1.;}re=step(20.,max(mc.x,m.x));vec2 hu=v-vel*(1.+dbv);float mv=length(vel*inS);
    // A moving hem can uncover a floor whose own motion is zero.
    float hk=floor(texelFetch(tH,clamp(ivec2(hu*outS),ivec2(0),ivec2(outS)-1),0).a*3.+.5);float lost=step(1.5,hk)*(1.-fg)*(1.-cp);
    // Next to a slow figure it is only the nudge that uncovers the edge, again and again. Its past is still good.
    if(lost>.5&&hV>0.)for(int i=0;i<8;i++){float n=float(i)*.785398;vec2 s=texelFetch(tV,clamp(mid+ivec2(round(vec2(cos(n),sin(n))*(i%2==0?2.:1.414))),ivec2(0),mx),0).xy;if(s.x<4.&&length(s*inS)<.3)lost=0.;}re=max(re,lost);
    // Keep slow distant edges steady without softening a receding floor.
    dz/=max(1e-5,1.-z0);float slow=(1.-smoothstep(.0011,.0018,dz)+smoothstep(.012,.04,dz))*(1.-max(fg,cp))*(1.-smoothstep(.067,.085,h.w))*(1.-smoothstep(1.,3.,mv));
    // During a fast pan, fine lines on receding surfaces blink between samples.
    vec2 speed=abs(vel*inS);float pan=(1.-max(max(fg,cp),min(1.,se)))*smoothstep(5.,10.,speed.x-speed.y)*smoothstep(.023,.04,h.w)*(1.-smoothstep(.055,.075,h.w))*smoothstep(.002,.0045,dz)*(1.-smoothstep(.010,.018,dz));
    // A narrow highlight may fall between samples. Allow its luma to survive.
    float line=fg*smoothstep(.028,.085,sd.x);
    float g=ga.y-.17*(fg-line)+.32*slow+1.1*pan,mo=clamp(mv*2.,0.,1.);vec3 l=mix(min(lo,cw-ga.x*sd),cw-g*sd,mo),t=mix(max(hi,cw+ga.x*sd),cw+(g+vec3(.8*line,0.,0.))*sd,mo);
    vec3 h0=mv<.02?texture2D(tH,hu).rgb:hist(hu),H=Y(h0);vec3 ce=(l+t)*.5,ex=(t-l)*.5+1e-4,dl=H-ce,e=abs(dl/ex);float cl=max(e.x,max(e.y,e.z)),rj=0.;if(cl>1.){vec3 h1=ce+dl/cl;rj=smoothstep(ga.z,ga.w,length((H-h1)*vec3(1.,.6,.6)));/* a hair-thin line is missed by some nudges and hit by others: on things that stand still let the past go slowly */ float kp=dbk*(1.-.65*max(smoothstep(.02,.35,mv)*(1.-.70*slow),smoothstep(.05,.22,al)))*(1.-smoothstep(.2,3.,mv))*(1.-max(fg,cp))*(1.-re)*(1.-mod(hk,2.));H=mix(h1,H,kp);rj*=1.-kp;}
    // Trust the new sample most when its centre lands on this output pixel.
    vec2 od=f*sc;float be=exp(-1.1*dot(od,od));float a=max(al*(1.-.75*pan)*mix(mix(.10,.35,mo),1.,be),(.36-.24*slow)*be*smoothstep(0.,2.,mv));
    // Keep the original motion floor on high-contrast foreground edges.
    float a0=al*mix(.35,1.,be);a=mix(a,mix(a0,max(a0,.12),clamp(mv*.25,0.,1.)),line);/* behind a wall made see-through two things move apart; standing still they do not */ re=max(re,min(1.,se*.34)*.7*smoothstep(.02,.5,mv)*(1.-max(cp,fg)));/* a blade in full swing turns too fast for its past to line up: this frame alone is cleaner */ float fa=fg*smoothstep(3.5,11.5,mv);rj=max(rj,max(re,fa));a=max(a,max(rj*.6,max(re*.85,fa)));cu=mix(cu,cw,max(.15*pan,rj*mix(.59,.88,fa)));
    if(lost>.5||any(lessThan(hu,vec2(0.)))||any(greaterThan(hu,vec2(1.)))||b.w<=0.)a=1.;
    vec3 o=R(mix(H,cu,a));if(dbg>0.){o=dbg<1.5?vec3(rj):dbg<2.5?abs(R(cu)-h0):dbg<3.5?vec3(vel*outS*.05+.5,.5):vec3(fg,cp,se/9.);}gl_FragColor=vec4(o+(fract(52.9829189*fract(dot(gl_FragCoord.xy+jit*37.,vec2(.06711056,.00583715))))-.5)/1023.,(fg*2.*step(.01,mv)+step(.5,max(re,fa)))/3.);}`,u);
  let cur=0,W=0,H=0,oW=0,oH=0;const fr=new T.Frustum(),col=new T.Sphere(),J=V2(),pv=new T.Matrix4(),VP=new T.Matrix4(),tmpM=new T.Matrix4(),vr=new T.Matrix4(),pc=new T.Vector3(),pf=new T.Vector3(),fw=new T.Vector3(),sv=[0,0],PJ=new T.Matrix4(),FT=new T.Matrix4(),cc=new T.Color(),NONE=new T.Color(9,9,9);let pfov=0,was=new Map();
  const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
  // draw one square at a known depth and read it back: a browser that cannot hand over the depth of a smoothed picture gets the plain way
  A.check=()=>{if(!rt.vel){A.ok=A.on=false}else try{const t=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(8,8,T.UnsignedIntType)}),o=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),sc=new T.Scene(),cm=new T.OrthographicCamera(-1,1,1,-1,0,1),m=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial());m.position.z=-.25;sc.add(m);r.setRenderTarget(t);r.render(sc,cm);const q=pm('uniform highp sampler2D tD;void main(){gl_FragColor=vec4(texelFetch(tD,ivec2(3,3),0).rrr,1.);}',{tD:{value:t.depthTexture}});pass(q,o);const b=new Uint8Array(4);r.readRenderTargetPixels(o,1,1,1,1,b);r.setRenderTarget(null);A.probe=b[0];A.ok=Math.abs(b[0]-64)<4;t.dispose();o.dispose();q.dispose();m.geometry.dispose();m.material.dispose()}catch(e){A.ok=false}if(!A.ok){A.on=false;rt.main.depthTexture=null}};
  A.check();const depth=[gl.DEPTH_ATTACHMENT];
  A.size=(w,h,a,b)=>{const Q=G.U.uTa.value;if(!!Q.z!==A.on||w!==W||h!==H||a!==oW||b!==oH)A.n=0;if(!A.on&&Q.z){rt.vel.dispose();for(const t of rt.h)t.dispose()}rt.main.resolveDepthBuffer=A.on;Q.x=A.on?Math.max(-1.2,Math.log2(w/a)-.3):0;Q.z=A.on?Math.min(1,w/a):0;W=w;H=h;rt.ink.setSize(w,h);if(rt.vel&&A.on)rt.vel.setSize(w,h);oW=a;oH=b;if(A.on)for(const t of rt.h)t.setSize(a,b);u.inS.value.set(W,H);u.outS.value.set(oW,oH)};
  // a spark lights the ground for a few frames: let the light come and go at once instead of soaking in
  let e0=0;const flash=()=>{const p=G.P,P=G.U.uLP.value,C=G.U.uLC.value;let e=0;if(p)for(let i=0;i<P.length;i++){const l=P[i],c=C[i],d=(l.x-p.x)**2+(l.y-p.y-.6)**2+(l.z-p.z)**2,a=Math.max(0,1-d/(l.w*l.w));e+=a*a*(c.x+c.y+c.z)/3}const k=Math.max(0,Math.min(1,(Math.abs(e-e0)-.012)/.05));e0=e;A.fl=Math.max(k*.5,(A.fl||0)*.6)};
  // before the scene is drawn
  A.begin=cam=>{if(!A.on)return;flash();cam.getWorldDirection(fw);if(cam.position.distanceToSquared(pc)>2.2||fw.dot(pf)<.86||Math.abs(cam.fov-pfov)>9)A.n=0;
    const ph=Math.max(8,Math.min(24,Math.ceil(8*(oW/W)**2)));const i=(A.f=(A.f||0)+1)%ph+1;G.U.uTa.value.y=A.f%32;/* and now and then a whole pixel: slopes are worked out in blocks of two by two, and a block that always lies on the same spot would show */ J.set(hal(i,2)-.5+(i>>1&1),hal(i,3)-.5+(i>>2&1));u.jit.value.copy(J);
    vr.copy(cam.matrixWorld).setPosition(0,0,0).invert();VP.multiplyMatrices(cam.projectionMatrix,vr);
    const e=cam.projectionMatrix.elements;sv[0]=e[8];sv[1]=e[9];e[8]-=2*J.x/W;e[9]-=2*J.y/H;PJ.multiplyMatrices(cam.projectionMatrix,vr);u.iVP.value.copy(PJ).invert();cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    // last frame's view of a point given from this frame's camera
    tmpM.makeTranslation(cam.position.x-pc.x,cam.position.y-pc.y,cam.position.z-pc.z);u.pVP.value.multiplyMatrices(pv,tmpM);
    // Prefer figures in view when several compete for a motion slot.
    const L=[],add=a=>{if(!a?.mesh||!a.mesh.visible&&!a.robe)return;const s=a.s||1,d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);if(d>=45)return;
      const near=d<=16*s&&G.seen(a.x,(a.ly??a.y)+s,a.z,2.5*s);if(near||!a.npc)L.push([d/s,a,near])};
    for(const a of G.actors)add(a);
    // Speakers are kept out of the combat list.
    if(G.folks)for(const o of G.folks)add(G.folkAt(o.id));
    L.sort((x,y)=>y[2]-x[2]||x[0]-y[0]);let n=0,k=0;const now=new Map(),done=new Set();
    // Keep the cut pose for the next frame without drawing any old motion.
    u.hV.value=0;for(const m of slot)m.visible=false;for(const m of cl)m.visible=false;if(rt.vel)for(const[d,a]of L){if(d>16)break;let all=false;for(const h of[a,a.ho]){const B=h&&h.own&&h.own.uB,g=h&&h.mesh.geometry;if(!B||!h.mesh.isMesh||!h.mesh.visible||!g.attributes.aB)continue;const N=B.value.length;if(N*2+20>=maxU)continue;let P=prev.get(h);if(!P||P.m.length!==N*4)prev.set(h,P={m:new Float32Array(N*4),f:-1});
        // rig.js picks the same index for both passes by geometry and uB identity.
        if(n<NS&&A.n&&P.f===A.f-1){const m=slot[n++],q=matOf(n-1,N/3);m.geometry=g;m.skin=h.mesh;m.material=q;q.uniforms.uB.value=B.value;const tmp=q.uniforms.uA.value;q.uniforms.uA.value=P.m;P.m=tmp;m.visible=true;if(h===a)all=true}
        // Keep the pose even when another figure took the last slot.
        const buf=P.m;for(let i=0;i<N;i++){const v=B.value[i];buf[i*4]=v.x;buf[i*4+1]=v.y;buf[i*4+2]=v.z;buf[i*4+3]=v.w}P.f=A.f}
      clothOf(a,m=>{const h=m.geometry,p=h.attributes.position,t=m.material.defines?.RAG?h.attributes.aT:undefined;let c=cw.get(m);
        if(!c||c.src!==h||c.g.attributes.position!==p||c.g.attributes.aT!==t||c.g.attributes.aC!==(t&&h.attributes.aC)||c.g.index!==h.index){if(c)c.drop();c=clothMotion(m,p,t)}
        if(A.n&&c.f===A.f-1){c.b.array.set(c.l);c.b.needsUpdate=true;const q=cl[k++]||clothSlot();q.geometry=c.g;q.visible=true}else all=false;c.l.set(p.array);c.f=A.f});
      if(all)done.add(a)}
    // Keep the same candidates. A sphere covers each column up to 2.3 radii tall.
    fr.setFromProjectionMatrix(PJ);let na=0,total=0;for(const[,a]of L){const o=was.get(a),y=a.ly??a.y;now.set(a,[a.x,y,a.z,a.yaw]);if(!o||total>=NA||done.has(a)||Math.abs(a.x-o[0])+Math.abs(a.z-o[2])>2)continue;let dy=a.yaw-o[3];dy=Math.atan2(Math.sin(dy),Math.cos(dy));if(Math.abs(dy)<1e-4&&Math.abs(a.x-o[0])+Math.abs(a.z-o[2])+Math.abs(y-o[1])<1e-4)continue;
      total++;const x=a.x-cam.position.x,h=y-cam.position.y,z=a.z-cam.position.z,r=1.15*(a.s||1);col.center.set(x,h+1.15*r,z);col.radius=1.53*r+.01;if(!fr.intersectsSphere(col))continue;
      u.aP.value[na].set(x,h,z,r);u.aQ.value[na].set(o[0]-cam.position.x,o[1]-cam.position.y,o[2]-cam.position.z,-dy);na++}u.nA.value=na;was=now;
    let nt=0;for(const m of tr)m.visible=false;if(rt.vel&&A.n)for(const a of G.actors){const q=a.trail&&a.trail.m;if(q&&q.visible&&nt<3){tr[nt].geometry=q.geometry;tr[nt++].visible=true}}
    let nm=0;if(rt.vel)for(const q of G.movers||[]){const c=q.c||(q.c=new T.Matrix4()),g=q.m;if(!g.parent||!g.visible||Math.hypot(g.position.x-cam.position.x,g.position.z-cam.position.z)>45)continue;g.updateMatrixWorld();if(A.n&&q.f===A.f-1&&(q.now?q.now():!c.equals(g.matrixWorld))){let m=mv[nm];if(!m){m=mv[nm]=new T.Mesh(blank,null);m.frustumCulled=false;m.matrixAutoUpdate=false;vsc.add(m)}nm++;m.geometry=g.geometry;m.visible=true;m.material=q.w||(q.w=q.now?smat():rmat());if(q.now)m.material.uniforms.e.value.copy(q.e);m.material.uniforms.mN.value.copy(g.matrixWorld);m.material.uniforms.mP.value.copy(c)}c.copy(g.matrixWorld);q.f=A.f}for(let i=nm;i<mv.length;i++)mv[i].visible=false;
    if(n||nt||k||nm){u.hV.value=1;FT.makeTranslation(-cam.position.x,-cam.position.y,-cam.position.z);vu.cN.value.multiplyMatrices(VP,FT);FT.makeTranslation(-pc.x,-pc.y,-pc.z);vu.cP.value.multiplyMatrices(pv,FT);vu.nr.value=cam.near}
    vu.tm.value.set(G.U.uT.value,vu.tm.value.x);pv.copy(VP);pc.copy(cam.position);pf.copy(fw);pfov=cam.fov};
  A.end=cam=>{if(!A.on)return;if(u.hV.value){
      // The main pass has now fitted the bounds to this pose.
      for(const m of slot)if(m.visible){const s=m.skin;m.boundingSphere=s.boundingSphere;m.frustumCulled=!!(s.frustumCulled&&m.boundingSphere);m.skin=null}
      const sa=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.getClearColor(cc);const ca=r.getClearAlpha();r.setClearColor(NONE,1);vu.tD.value=rt.main.depthTexture;r.setRenderTarget(rt.vel);r.render(vsc,cam);gl.invalidateFramebuffer(gl.FRAMEBUFFER,depth);r.setClearColor(cc,ca);r.shadowMap.autoUpdate=sa}const e=cam.projectionMatrix.elements;e[8]=sv[0];e[9]=sv[1];cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()};
  // after the lines are in: gather
  A.go=()=>{if(!A.on)return rt.ink.texture;u.tC.value=rt.ink.texture;u.tD.value=rt.main.depthTexture;u.tV.value=rt.vel&&rt.vel.texture;u.tH.value=rt.h[cur].texture;u.al.value=A.n?Math.max(A.min,1/(A.n+1),A.fl):1;cur^=1;pass(mat,rt.h[cur]);A.n++;return rt.h[cur].texture};
  A.mat=mat;A.u=u};
}
