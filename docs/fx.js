// Particles, shock rings, light pool, updrafts, pickups
'use strict';
{
const T=THREE,SPARKS=640,NOTES=250;
G.initFx=function(){
  const sc=G.scene;
  // particles: premultiplied so one system does both glow and smoke
  const N=SPARKS+NOTES,pos=new Float32Array(N*3),col=new Float32Array(N*4),sz=new Float32Array(N*2),g=new T.BufferGeometry();
  const attr=(n,a,k)=>{const b=new T.BufferAttribute(a,k);b.setUsage(T.DynamicDrawUsage);g.setAttribute(n,b);return b};
  const pa=attr('position',pos,3),ca=attr('col',col,4),sa=attr('sz',sz,2);
  let count=0,first=true;
  const point=(x,y,z,r,g,b,a,s,k)=>{if(s<=0)return;const i=count++;
    pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;col[i*4]=r;col[i*4+1]=g;col[i*4+2]=b;col[i*4+3]=a;sz[i*2]=s;sz[i*2+1]=k};
  const upload=b=>{b.clearUpdateRanges();b.addUpdateRange(0,count*b.itemSize);b.needsUpdate=true};
  const pm=G.pMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{H:{value:800},uN:G.U.uN},vertexShader:'attribute vec4 col;attribute vec2 sz;varying vec4 c;varying float k;uniform float H;void main(){c=col;k=sz.y;vec4 p=viewMatrix*vec4(position,1.);c*=(k>3.5||k>1.1&&k<1.4)?smoothstep(.9,2.2,-p.z):smoothstep(3.5,8.,-p.z);gl_Position=projectionMatrix*p;gl_PointSize=min(220.,sz.x*H*projectionMatrix[1][1]/-p.z);}',
    fragmentShader:'varying vec4 c;varying float k;uniform sampler2D uN;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;float a;if(k<.5){a=exp(-r*r*5.)-.0067;}else if(k<1.5){bool lo=k>1.02&&k<1.1;vec2 o=gl_PointCoord*.8+fract(k*1000.)*3.1+c.a*.12;float n=texture2D(uN,o).r*.6+texture2D(uN,o*2.6+.3).r*.4;if(lo)r=length(vec2(q.x,q.y>0.?q.y*4.:q.y*1.35))*2.;float m=(1.-r)*.95+(n-.5)*1.7;float w=.16+.30*(1.-smoothstep(.0,.36,c.a));a=smoothstep(w,w+.07,m)*(.62+.38*smoothstep(w,w+.45,m));a*=smoothstep(1.,.86,r);float rim=1.-smoothstep(w+.03,w+.16,m);gl_FragColor=vec4(c.rgb*a*(1.-.35*rim),c.a*a);if(a<.01)discard;return;}else if(k>3.5){float g=fract(k)*6.2832;q=mat2(cos(g),-sin(g),sin(g),cos(g))*q;q.y/=max(.22,abs(cos(g*2.+c.r*9.)));float n=texture2D(uN,q*.35+c.rg*3.).r;float d=max(abs(q.x)*1.15+abs(q.y)*.5,abs(q.y)*1.35-q.x*.4)+(n-.5)*.34;a=smoothstep(.40,.36,d)*step(.5,c.a);if(a<.02)discard;gl_FragColor=vec4(c.rgb*(1.-.75*smoothstep(.24,.36,d))*a,a);return;}else if(k<2.5){a=smoothstep(.13,.0,abs(r-.62))*.6+exp(-r*r*14.);}else{a=max(0.,1.-abs(q.x)*9.)*max(0.,1.-abs(q.y)*2.);a*=a*2.;}if(a<=.003)discard;gl_FragColor=vec4(c.rgb*a*(k>.5&&k<1.5?1.:1.),(k>.5&&k<1.5?c.a*a:0.));}'});
  const pts=new T.Points(g,pm);pts.frustumCulled=false;pts.renderOrder=5;sc.add(pts);
  const P=[];for(let i=0;i<SPARKS;i++)P.push({t:0});let cur=0,lo=SPARKS,hi=0;
  const spawn=G.spark=(x,y,z,vx,vy,vz,life,size,c,kind=0,o)=>{
    const p=P[cur];lo=Math.min(lo,cur);hi=Math.max(hi,cur+1);cur=(cur+1)%SPARKS;
    p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.t=p.l=life;p.s=size;p.c=c;p.k=kind;p.g=o?.g??0;p.dr=o?.dr??1.5;p.gs=o?.gs??0;p.fl=o?.fl;p.a=o?.a??1;
    // A plain chip gets no spin from the previous occupant. flakes sets its own below.
    p.rt=p.sp=0;return p};
  G.burst=(x,y,z,n,sp,c,o={})=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,e=(Math.random()*2-1)*(o.flat??1),r=sp*(.35+Math.random()*.65),h=Math.sqrt(1-e*e);spawn(x,y,z,Math.cos(a)*h*r+(o.dx||0),e*r+(o.up||0),Math.sin(a)*h*r+(o.dz||0),(o.life||.5)*(.5+Math.random()*.7),(o.size||.12)*(.6+Math.random()*.8),c,o.kind||0,o)}};
  G.dust=(x,y,z,n,sp,s=.7,c)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,r=sp*(.4+Math.random()*.6);spawn(x,y+.12,z,Math.cos(a)*r,.25+Math.random()*.5,Math.sin(a)*r,.6+Math.random()*.6,s*(.6+Math.random()*.7),c||DUST,1.04+Math.floor(Math.random()*8)*.0001+.00005,{dr:3.4,gs:1,a:.46})}};
  const DUST=[.27,.225,.165];
  // chips of plaster and pigment knocked off whatever was struck
  const LIME=[.27,.235,.18],BRK=[.15,.085,.055],SLT=[.085,.08,.075],PIG=[[.17,.05,.035],[.055,.08,.14],[.06,.125,.095]];
  G.flakes=(x,y,z,n,dx,dz,sp=3,s=1,fl)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,r=sp*(.25+Math.random()*.75),q=Math.random(),c=q<.46?LIME:q<.70?BRK:q<.93?SLT:PIG[Math.random()*3|0],k=.55+Math.random()*.55,big=Math.random();const p=spawn(x+Math.cos(a)*.18*s,y+(Math.random()-.5)*.7*s,z+Math.sin(a)*.18*s,Math.cos(a)*r*.55+dx*r,(.4+Math.random())*sp*.55,Math.sin(a)*r*.55+dz*r,.55+Math.random()*.8,(.035+.05*big+.15*big**5)*s,[c[0]*k,c[1]*k,c[2]*k],4,{dr:1.1,g:12.5,fl});p.rt=Math.random();p.sp=.8+Math.random()*2.6}};
  // Pickups and their trails keep their own budget, even after a full burst.
  G.notes=[];G.dropNote=(x,y,z,v=1,o={})=>{if(G.notes.length>230)return;const a=Math.random()*TAU,s=o.still?0:1.5+Math.random()*2.2;G.notes.push({x,y:y+.6,z,gy:y,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:o.still?0:4+Math.random()*2,v,t:0,ph:Math.random()*9,own:o.own,still:o.still,paid:o.paid})};
  // rings
  const rg=new T.PlaneGeometry(2,2).rotateX(-PI/2);const R=[];for(let i=0;i<18;i++){const m=new T.Mesh(rg,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{c:{value:V3()},r:{value:0},w:{value:.1},k:{value:1},f:{value:0},md:{value:0},uT:G.U.uT},vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;uniform vec3 c;uniform float r,w,k,f,md,uT;void main(){float d=length(v);float a;if(md<.5){a=smoothstep(r-w,r,d)*smoothstep(r+w*.18,r,d)*(.8+.2*sin(atan(v.y,v.x)*40.));a+=smoothstep(r-w*3.,r,d)*step(d,r)*.22;}else{float e=smoothstep(.965,.975,d)*step(d,.995);float s0=.5+.5*sin(atan(v.y,v.x)*54.+d*9.);a=e*.8+((d<f?.085:.02)+.1*smoothstep(f-.34,f,d)*step(d,f)*s0)*step(d,.97)*smoothstep(.1,.9,d);a+=smoothstep(.022,.0,abs(d-f))*.42*step(d,.97);if(md>1.5){float A=(atan(v.y,v.x)/6.2832+.5)*9.+w;float id=floor(A),h=fract(sin(id*57.3+w)*437.5);float q=abs(fract(A)-.5+(sin(d*15.+id*3.)*.16+sin(d*41.+id)*.05)*smoothstep(0.,.25,d))*d;a=smoothstep(.034*(1.-d)+.006,.0,q)*smoothstep(.45+h*.5,.3+h*.3,d)+smoothstep(.13,.02,d)*.6;gl_FragColor=vec4(c*a*f,a*k);if(a<.01)discard;return;}}if(a<.004)discard;gl_FragColor=vec4(c*a*k,a*k*(md<.5?.0:.35));}'}));m.visible=false;m.renderOrder=3;sc.add(m);R.push({m,u:m.material.uniforms,t:0})}
  const ring=()=>{const r=R.find(r=>!r.on)||R[0];r.by=null;return r};
  // visual expanding ring
  G.ringFx=(x,y,z,r0,r1,life,c,w=.6)=>{
    // one ring at a time in one place: the last to be asked for is the one that is seen
    for(const o of R)if(o.on&&!o.md&&!o.hold&&o.t<.2&&o.l-o.t>.09&&hyp(o.m.position.x-x,o.m.position.z-z)<2.6){o.l=o.t+.09;o.q*=.5}
    const r=ring();r.q=c[0]>1.9&&c[0]>c[2]*4?1:.6;r.on=1;r.md=0;r.t=0;r.l=life;r.r0=r0;r.r1=r1;r.w=w;r.m.position.set(x,y+.09,z);r.m.scale.set(r1*1.1,1,r1*1.1);r.u.c.value.set(...c);r.u.md.value=0;r.m.visible=true;return r};
  G.crack=(x,y,z,rad,c)=>{const r=ring();r.on=1;r.md=2;r.t=0;r.l=2.6;r.m.position.set(x,y+.05,z);r.m.scale.set(rad,1,rad);r.u.c.value.set(...c);r.u.md.value=2;r.u.w.value=Math.random()*9;r.m.visible=true;return r};
  G.teleFx=(x,y,z,rad,life,c=[2.6,.42,.16])=>{const r=ring();r.on=1;r.md=1;r.t=0;r.l=life;r.m.position.set(x,y+.08,z);r.m.scale.set(rad,1,rad);r.u.c.value.set(...c);r.u.md.value=1;r.u.f.value=0;r.m.visible=true;return r};
  // lights
  const L=[];G.light=(x,y,z,c,r=6,life=0,k=1)=>{L.push({x,y,z,c,r,t:life,l:life||1,k,tr:life>0})};
  // updraft columns
  const cg=new T.CylinderGeometry(1,1,1,18,1,true).translate(0,.5,0);const dm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uT:G.U.uT,uN:G.U.uN},vertexShader:'varying vec2 v;varying float e;uniform float uT;void main(){v=uv;vec3 q=position;float w=.62+.75*uv.y;q.xz*=w;q.x+=sin(uv.y*5.-uT*1.3)*.22*uv.y;q.z+=cos(uv.y*4.3-uT*1.1)*.22*uv.y;vec4 p=modelMatrix*vec4(q,1.);vec3 n=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z));e=abs(dot(n,normalize(cameraPosition-p.xyz)));gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 v;varying float e;uniform float uT;uniform sampler2D uN;void main(){float tw=v.x+v.y*1.35-uT*.16;float n=texture2D(uN,vec2(tw*1.,v.y*.22-uT*.2)).r;float m=texture2D(uN,vec2(tw*2.-.3,v.y*.5-uT*.34)).r;float a=smoothstep(.5,.95,n*.62+m*.55)*pow(1.-v.y,1.3)*smoothstep(0.,.1,v.y)*smoothstep(.05,.85,e);gl_FragColor=vec4(vec3(.5,.72,.68)*a*.42,1.);}'});
  const sg=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uT:G.U.uT},vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float uT;void main(){float d=length(v),t=atan(v.y,v.x);float s=abs(fract((t/6.2832*3.)+d*1.6+uT*.35)-.5);float a=smoothstep(.12,.0,s)*smoothstep(1.,.75,d)*smoothstep(.12,.3,d)+smoothstep(.03,.0,abs(d-.94))*.8;gl_FragColor=vec4(vec3(.32,.62,.58)*a,1.);}'});
  for(const d of G.drafts){const m=new T.Mesh(cg,dm);const h=Math.max(6,d.ty-d.y+2);m.position.set(d.x,d.y,d.z);m.scale.set(1.15,h,1.15);sc.add(m);d.m=m;d.h=h;const s=new T.Mesh(rg,sg);s.position.set(d.x,d.y+.07,d.z);s.scale.set(1.7,1,1.7);s.renderOrder=2;sc.add(s);d.s=s}
  G.fxTick=function(dt){
    // Pack the draw buffer only. Keep the pool in slot order for overlapping smoke, even after wrapping.
    count=0;
    const start=lo,stop=hi;lo=SPARKS;hi=0;
    for(let i=start;i<stop;i++){
      const p=P[i];if(!(p.t>0))continue;
      p.t-=dt;const k=Math.exp(-p.dr*dt);p.vx*=k;p.vy=p.vy*k-p.g*dt;p.vz*=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
      if(p.fl!=null&&p.y<p.fl){p.y=p.fl;p.vy*=-.3;p.vx*=.6;p.vz*=.6;if(p.sp){p.rt+=p.t*p.sp*.65;p.sp*=.35}}
      if(!(p.t>0))continue;
      if(!hi)lo=i;hi=i+1;
      const u=clamp(p.t/p.l),a=p.k===4?1:(p.k>=1&&p.k<1.3)?(p.k>1.02&&p.k<1.1?Math.min(1,(1-u)*7,u*1.7):Math.sin(u*PI))*p.a:u*u;
      point(p.x,p.y,p.z,p.c[0]*a,p.c[1]*a,p.c[2]*a,a,p.k===4?p.s*Math.min(1,u*5):p.s*(1+p.gs*(1-u)),p.k===4?4.01+.97*((p.rt+p.t*p.sp)%1):p.k)
    }
    const end=count+NOTES,f=G.focus;
    for(const n of G.notes){
      if(count>=end)break;if(f&&Math.abs(n.x-f.x)+Math.abs(n.z-f.z)>60)continue;
      const pl=1+.25*Math.sin(G.U.uT.value*4+n.ph),b=n.v>1,q=(b?1.25:.85)*pl;
      point(n.x,n.y+(n.still||n.t>1?Math.sin(G.U.uT.value*2+n.ph)*.1:0),n.z,.95*q,1.5*q,1.42*q,0,b?.58:.4,0);
      if(count<end&&n.x0!=null){const vx=n.x-n.x0,vy=n.y-n.y0,vz=n.z-n.z0,l=hyp(vx,vy,vz);
        if(l>.02){const k=Math.min(.5,l*2.2)/l;for(let s=1;s<=2&&count<end;s++){
          const w=q*(.5-.17*s);point(n.x-vx*k*s,n.y-vy*k*s,n.z-vz*k*s,.95*w,1.5*w,1.42*w,0,(b?.5:.34)*(1-.22*s),0)}}}
      n.x0=n.x;n.y0=n.y;n.z0=n.z
    }
    // One transparent point on the loading frame prepares the actual vertex layout.
    if(first){if(!count)count=1;first=false}
    pts.visible=count>0;g.setDrawRange(0,count);
    if(count){upload(pa);upload(ca);upload(sa)}
    pm.uniforms.H.value=G.H*.5;
    for(const r of R)if(r.on){r.t+=dt;const u=r.t/r.l;if(u>=1&&!r.hold){r.on=0;r.m.visible=false;continue}if(r.md===2){r.u.f.value=Math.max(0,1-u*4)*.5;r.u.k.value=.8*(1-u*u)}else if(r.md){r.u.f.value=clamp(u);r.u.k.value=r.k??.9}else{const q=1-(1-u)*(1-u);r.u.r.value=lerp(r.r0,r.r1,q)/(r.r1*1.1);r.u.w.value=r.w/(r.r1*1.1);r.u.k.value=(1-u)*1.6*r.q}}
    // choose the brightest lights near the focus
    const LP=G.U.uLP.value,LC=G.U.uLC.value;for(let q=L.length-1;q>=0;q--){const l=L[q];l.w=l.k*(l.l>0&&l.t>0?l.t/l.l:1);if(f){const d=hyp(l.x-f.x,l.z-f.z);l.pr=l.w*l.r/(4+d)}}
    L.sort((a,b)=>b.pr-a.pr);
    // lights that sit on top of each other fold into one, so crowded fights do not stack to white
    let nl=0;const pk=[];for(const l of L){let m=null;if(l.tr)for(const o of pk)if(o.tr&&hyp(l.x-o.x,l.z-o.z)<2.6&&Math.abs(l.y-o.y)<2.6){m=o;break}if(m){m.w=Math.max(m.w,Math.min(m.w+l.w*.18,1.5));continue}pk.push(l);if(++nl>=LP.length)break}
    for(let q=0;q<LP.length;q++){const l=pk[q];if(l){LP[q].set(l.x,l.y,l.z,l.r);LC[q].set(l.c[0]*l.w,l.c[1]*l.w,l.c[2]*l.w)}else{LP[q].set(0,-999,0,1);LC[q].set(0,0,0)}}
    for(let q=L.length-1;q>=0;q--){const l=L[q];l.t-=dt;if(l.t<=0)L.splice(q,1)}
    // ambient motes over the Hush and draft streaks
    if(f&&Math.random()<dt*9){const a=Math.random()*TAU,r=4+Math.random()*13;spawn(f.x+Math.cos(a)*r,f.y+Math.random()*5,f.z+Math.sin(a)*r,.4,.12,.2,4,.07,[.5,.55,.45],0,{dr:.1})}
    if(f)for(const d of G.drafts){const on=d.y>G.U.uFogY.value&&G.mode==='game';d.m.visible=d.s.visible=on;if(on&&hyp(d.x-f.x,d.z-f.z)<26&&Math.random()<dt*14){const a=Math.random()*TAU;spawn(d.x+Math.cos(a)*.9,d.y+.1,d.z+Math.sin(a)*.9,-Math.sin(a)*1.4,5+Math.random()*4,Math.cos(a)*1.4,1,.09,[.32,.55,.5],3,{dr:.2})}}
  };
  G.clearFx=()=>{
    for(const p of P)p.t=0;lo=SPARKS;hi=0;pts.visible=false;g.setDrawRange(0,0);
    for(const r of R){r.on=0;r.hold=0;r.by=null;r.m.visible=false}
    G.notes.length=0;L.length=0;
    for(const c of G.U.uLC.value)c.set(0,0,0);for(const p of G.U.uLP.value)p.set(0,-999,0,1)
  };
};
}
