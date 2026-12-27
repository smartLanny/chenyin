// What tells the two ways out of the market apart, and what waits at the end of the eastern one: the bellows that breathe by themselves, the fire they feed, and a shadow on a sheet.
// None of it is pointed out. It can be seen and heard from the square, and that is all
'use strict';
{
const T=THREE,o={vox:false},WOOD=0x74594a,FIRE=[-38.9,2.0,29],TOP=[-41.4,12.1,29],RD=Math.random,S=G.SIGNS={};
// ------------------------------------------------------------------ west: two bellows by turns, so that the fire never waits for air. it is his breath that moves them: when 穆 is dead they lie where they sank
const BL=[[-40,36.2,1,0],[-28.4,24,.95,.5]],BEAT=5.2;let D={},ph=0,air=1,said=-1,heat=0;
// how far a pair of them is open: filled slowly, pressed out in less time
const open=t=>{t=((t%1)+1)%1;return t<.58?EASE.io(t/.58):1-EASE.io((t-.58)/.42)};
G.hook('props',()=>{const kit=G.SET.kit;D={};
  D.bl=BL.map(([x,z,s])=>{const H=5*.62*s,g=kit(k=>{k.rnd=RNG(31);for(let i=0;i<5;i++){const w=3.4*s,y=i*.62*s;k.box(0,y,0,w*(i%2?.86:1),.3*s,2.3*s*(i%2?.84:1),0x6a4438,0,o);k.box(0,y+.3*s,0,w*(i%2?1:.86),.32*s,2.3*s*(i%2?1:.84),0x54352d,0,o)}},x,1.35,z),t=kit(k=>{k.rnd=RNG(32);k.box(0,0,0,3.8*s,.3,2.7*s,WOOD,4,{bot:true});k.box(0,.28,0,.5*s,.16,2.2*s,0x4a3629,4)},x,1.35+H,z);g.visible=t.visible=true;return{g,t,H}});for(const b of D.bl)G.movers.push({m:b.g},{m:b.t});
  // ---------------------------------------------------------------- east: the sheet, once more, with the light that comes through it and whatever walks between
  const q=G.FAR.sheet,m=D.sh=new T.Mesh(new T.PlaneGeometry(q.w-.06,q.h-.08),shade());m.position.set(q.x+Math.sin(q.a)*.03,q.y+q.h/2+.01,q.z+Math.cos(q.a)*.03);m.rotation.y=q.a;m.renderOrder=3;m.visible=false;G.scene.add(m);const e=new T.Vector2(),w=q.w-.06;G.movers.push({m,e,now(){e.set(.5+(W.x-1.25)/w,.5+(W.x+1.35)/w);return W.st!=='off'&&(W.v>.02||W.t<2)}})});
// a lean dog seen from the side, put together from a few strokes. x,y in metres, the ground at nought, it faces +x
const shade=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
  uniforms:{uN:G.U.uN,uT:G.U.uT,sz:{value:new T.Vector2(3,2.2)},p:{value:new T.Vector4(-9,0,0,0)}/* where, step, head up, how much it trots */,k:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform sampler2D uN;uniform float uT,k;uniform vec2 sz;uniform vec4 p;
    float cap(vec2 q,vec2 a,vec2 b,float r,float s){vec2 e=b-a,d=q-a;float h=clamp(dot(d,e)/dot(e,e),0.,1.);return length(d-e*h)-mix(r,s,h);}
    float uni(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}
    // a leg in two pieces: hip, how far it swings, which way the joint bends
    float leg(vec2 q,vec2 h,float f,float bend){float s=sin(f),l=max(0.,cos(f));vec2 t=vec2(h.x+s*.20*p.w+bend*.02,.02+l*.10*p.w),n=mix(h,t,.52)+vec2(bend*(.045+.05*l*p.w),.02);return min(cap(q,h,n,.062,.034),cap(q,n,t,.034,.020));}
    void main(){vec2 q=vec2((v.x-.5)*sz.x-p.x,v.y*sz.y-.10)/1.42;/* the lamp is set close: larger than life */float bob=sin(p.y*2.)*.012*p.w;vec2 b=q-vec2(0.,bob);
      // chest, belly drawn up, haunch
      float d=cap(b,vec2(.24,.70),vec2(.02,.72),.150,.105);d=uni(d,cap(b,vec2(.02,.72),vec2(-.30,.75),.100,.115),.06);
      // neck and head: down on the trail, or up and listening
      vec2 n=mix(vec2(.50,.60),vec2(.44,1.00),p.z),h=mix(vec2(.66,.44),vec2(.56,1.06),p.z),t=mix(vec2(.80,.29),vec2(.78,1.00),p.z);
      d=uni(d,cap(b,vec2(.28,.80),n,.095,.066),.07);d=min(d,uni(cap(b,n,h,.066,.072),cap(b,h,t,.066,.030),.04));
      vec2 u=normalize(t-h),w=vec2(-u.y,u.x);float ear=cap(b,h-u*.03+w*.04,h-u*mix(.12,.07,p.z)+w*mix(.10,.19,p.z),.036,.006);d=min(d,ear);
      // the jaw hangs open a little: it breathes
      d=min(d,cap(b,h-w*.03,h+u*.17-w*(.075+.018*sin(uT*17.)),.032,.014));
      // tail
      d=min(d,cap(b,vec2(-.40,.80),vec2(-.58,mix(.66,.86,p.z)),.030,.020));d=min(d,cap(b,vec2(-.58,mix(.66,.86,p.z)),vec2(-.72,mix(.62,1.02,p.z)),.020,.006));
      float g=p.y;d=min(d,min(leg(q,vec2(.25,.62),g,-.6),leg(q,vec2(.21,.62),g+3.14,-.6)));d=min(d,min(leg(q,vec2(-.32,.68),g+3.5,1.),leg(q,vec2(-.36,.68),g+.36,1.)));
      // the further from the cloth, the softer
      float wv=texture2D(uN,v*vec2(1.3,1.)+.2).r-.5;d+=wv*.018;float s=1.-smoothstep(-.012,.030,d);
      // the lamp behind: a warm round, brighter low down, uneasy
      vec2 e=(v-vec2(.52,.40))*vec2(1.25,1.);float l=exp(-dot(e,e)*4.6)*(1.+.05*sin(uT*7.3)+.04*sin(uT*11.9+1.));float fold=1.+.16*sin(v.x*21.+wv*5.)*smoothstep(.0,.5,v.y)+wv*.28;
      vec3 c=vec3(.88,.50,.19)*l*fold;float a=s*.80;gl_FragColor=vec4(c*(1.-s*.93)*k,a*k);}`});
G.hook('warm',w=>w.show(D.sh||new T.Mesh(new T.PlaneGeometry(1,1),shade())),'*');
// what the shadow is about: it comes in from the west, stops, looks up, and goes on to where the temple is
const W={x:-9,g:0,h:0,t:0,st:'off',w:2.5,v:0,br:0};S.dog=W;
const PANT=(a,v)=>G.sfx&&G.sfx.pant&&G.sfx.pant(a,v);
const dog=(M,p,dt)=>{const q=G.FAR.sheet,d=hyp(p.x-q.x,p.z-q.z),E=q.w/2+1.3;W.t+=dt;
  if(M.R.boss.hounds||M.rush){W.st='off';W.w=1;W.x=-9;return d}
  if(W.st==='off'){W.x=-9;if((W.w-=dt)<0&&d<26&&d>5){W.st='in';W.x=-E;W.t=0}return d}
  let v=0,up=0;if(d<4.6&&W.st!=='go'){W.st='go';W.t=0;W.near=1}
  if(W.st==='in'){v=.78;up=0;if(W.x>.18){W.st='look';W.t=0}}else if(W.st==='look'){up=W.t>1.1?1:0;if(W.t>3.4){W.st='go';W.t=0}}else{v=W.near?2.1:1.15;up=W.near?.75:.25;if(W.x>E){W.st='off';W.w=W.near?9:3.5+RD()*3;W.near=0}}
  W.v=damp(W.v,v,6,dt);W.x+=W.v*dt;W.g+=W.v*dt*5.4;W.h=damp(W.h,up,5,dt);
  if((W.br-=dt)<0){W.br=.30+RD()*.05;if(!M.fight&&d<17)PANT({x:q.x,y:q.y+1,z:q.z,s:1},.5+.5*W.h)}return d};
let run,puff=0,seen=1;
G.hook('prop',(M,dt)=>{if(!D.bl)return;const p=G.P,on=M&&!M.rush,dead=!!(on&&M.R.boss.mu&&!M.again);
  // ---- the bellows. they stop where they are let down
  if(M!==run){/* another road: what has stopped has stopped long ago */run=M;air=dead?0:1;heat=0;said=Math.floor((ph-.58)*2)}
  air=damp(air,dead?0:1,dead?.8:2,dt);ph+=dt/BEAT;let blow=0;D.bl.forEach((b,i)=>{const u=ph+BL[i][3],a=lerp(.30,lerp(.42,1,open(u)),air),t=((u%1)+1)%1;b.g.scale.y=a;b.t.position.y=1.35+b.H*a;const q=t>.58?Math.sin((t-.58)/.42*PI):0;blow=Math.max(blow,q)});
  // a steady glow is one spark that lives for this frame only, always at the same point of its life, so that it is as bright at twenty frames a second as at a hundred and twenty
  const glow=(at,x,y,z,s,k,c)=>G.spark(x,y,z,0,0,0,1.5*dt,s,c.map(v=>v*5*k),0,{at});
  blow*=air;heat=damp(heat,blow,blow>heat?7:2.6,dt);S.heat=heat;S.air=air;
  if(!p||!M||G.city!=='que')return;const fx=FIRE[0]-p.x,fz=FIRE[2]-p.z,d=hyp(fx,fz);for(const b of D.bl)b.g.visible=b.t.visible=d<95;
  if(d<74&&!G.paused){const f=1+.06*Math.sin(G.time*9.1)+.05*Math.sin(G.time*14.3+1),h=heat*air,far=1-smooth(62,74,d);
    // the mouth of the furnace
    glow(0,FIRE[0]+.1,FIRE[1]-.05,FIRE[2],2.6*(.7+.5*h)*f,far,[1.25*(.35+.9*h),.46*(.35+.9*h),.11]);if(d<60)G.light(FIRE[0]+1.5,FIRE[1]+.3,FIRE[2],[2.2,.92,.30],13,0,(.25+1.0*h)*f);
    // and of the chimney, which stands above every roof on that side
    if(air>.05){glow(1,TOP[0],TOP[1]+.25,TOP[2],4.6*(.5+.7*h)*f,far,[1.5*(.2+h),.56*(.2+h),.12]);if(RD()<dt*(3+40*h)*far){const a=RD()*TAU,r=RD()*.4;G.spark(TOP[0]+Math.cos(a)*r,TOP[1]+.1,TOP[2]+Math.sin(a)*r,.5+RD()*.7,2.2+RD()*2.4*(.5+h),-.2+RD()*.5,1.6+RD()*1.3,.13+RD()*.10,[2.0,.85,.25],0,{dr:.5})}
      if(RD()<dt*2*far){puff=(puff+1)%7;G.spark(TOP[0],TOP[1]+.5,TOP[2],.7+RD()*.4,1.5+RD()*.6,.1,3.4,1.5+RD()*.9,[.10+.10*h,.075+.04*h,.075],1,{a:.42,dr:.35,gs:.8,at:3+puff})}}
    if(d<40&&RD()<dt*18*h)G.spark(FIRE[0]+.2,FIRE[1]+(RD()-.5)*.7,FIRE[2]+(RD()-.5)*1.0,1.2+RD()*2.2,.4+RD()*1.4,(RD()-.5)*.9,.6+RD()*.6,.07,[2.1,.95,.3],0,{dr:1.6})}
  // the barrow at the mouth of the lane feels the same wind
  {const[x,y,z]=G.FAR.slag,e=hyp(p.x-x,p.z-z);if(e<46&&!G.paused){const f=1+.07*Math.sin(G.time*8.3),h=heat*air;glow(2,x,y+.82,z,1.5*(.6+.6*h)*f,1-smooth(36,46,e),[1.2*(.14+h),.42*(.14+h),.10]);G.light(x,y+1.3,z,[2.1,.88,.30],6.5,0,(.12+.95*h)*f);if(RD()<dt*15*h)G.spark(x+(RD()-.5)*.5,y+.8,z+(RD()-.5)*.7,.2+RD()*.6,.9+RD()*1.5,(RD()-.5)*.5,.7+RD()*.8,.07,[2.0,.9,.3],0,{dr:1})}}
  // one long breath to every stroke. it carries over the square, thinner the further off
  const n=Math.floor((ph-.58)*2);if(n!==said){said=n;if(air>.5&&!M.fight&&!G.paused&&!G.cine()&&d<56&&G.sfx&&G.sfx.bellows){const q=Math.min(1,8/(d||1));G.sfx.bellows({x:p.x+fx*q,y:p.y,z:p.z+fz*q,s:1},clamp(1.15-d/56,.12,1))}}
  // ---- the sheet
  const q=G.FAR.sheet,e=hyp(p.x-q.x,p.z-q.z);D.sh.visible=e<60;if(e<60){dog(M,p,dt);const u=D.sh.material.uniforms;u.sz.value.set(q.w-.06,q.h-.08);u.p.value.set(W.x,W.g,W.h,clamp(W.v/.78));{/* the lens behind it: the light on the cloth goes, as the winds and doors do */const n=v=>(v.x-q.x)*Math.sin(q.a)+(v.z-q.z)*Math.cos(q.a),c=G.cam.position;seen=damp(seen,n(c)*n(p)<0&&hyp(c.x-q.x,c.z-q.z)<12?0:1,8,dt)}u.k.value=seen*(1-smooth(44,60,e))}else W.st='off'});
}
