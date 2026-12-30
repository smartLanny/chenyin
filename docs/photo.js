// 留影. The camera borrows a paused frame. It never advances an actor, a timer or the random stream.
'use strict';
{
const S=document.getElementById('scr'),ui=G.ui,{open,on}=ui.x;
const looks=[['原色'],['石青',[.58,.96,1.16],[.96,1.09,1.04],.27],['赭金',[1.12,.87,.67],[1.15,1.02,.85],.36],['淡墨',[.91,.94,.96],[1.04,1.03,.99],1]];
// Photograph only. Resolve the lens in the final display pass without a second
// full-size target. All points up to the far edge of the subject stay sharp.
const glass=`
uniform highp sampler2D filmDepth;
uniform vec3 plane;
uniform vec2 jitter;
float softness(vec2 xy){
  float z=textureLod(filmDepth,xy,0.).r;
  return clamp(plane.x-plane.y*(1.-z),0.,1.);
}
vec3 background(vec3 sharp){
  vec2 cell=1./vec2(textureSize(filmDepth,0));
  vec2 p=v+jitter*cell;
  float m=softness(p);
  if(m*plane.z<.44)return sharp;
  // Protect thin, antialiased silhouettes against the current subpixel sample.
  vec2 u=vec2(.78*cell.x,0.),w=vec2(0.,.78*cell.y);
  float edge=min(min(softness(p+u),softness(p-u)),min(softness(p+w),softness(p-w)));
  float r=plane.z*min(m,.13*m+.87*edge);
  if(r<.44)return sharp;
  // A sunflower disk, in linear light. Never mix the focused figure into the background.
  float phi=6.2831853*fract(dot(gl_FragCoord.xy,vec2(.75487766,.56984029)));
  vec2 ray=vec2(cos(phi),sin(phi));
  vec3 sum=sharp*sharp;float weight=1.;
  for(int j=0;j<28;j++){
    vec2 off=ray*sqrt((float(j)+.5)/28.)*r*ip;
    float gate=smoothstep(.005,max(.01,.50*m),softness(p+off));
    vec3 c=textureLod(i,v+off,0.).rgb;
    sum+=gate*c*c;weight+=gate;
    ray=mat2(-.73736888,.67549029,-.67549029,-.73736888)*ray;
  }
  return mix(sharp,sqrt(sum/weight),smoothstep(.44,1.45,r));
}
`;
// Frame a moving body from its actual joints. During a lunge the head is well away from the actor origin.
function portrait(a){
  const r=a.rig,s=a.s||1,points=[];
  if(r?.hm&&r.world){
    for(const b of [0,1,2,3,5,6,8,10,11,13,14]){
      const point=V3();r.world(b,0,0,0,point);
      if(b===2)point.y+=.16*s;
      if(b===11||b===14)point.y-=.09*s;
      points.push({point,pad:(b===2?.25:.16)*s})
    }
  }else{
    const h=a.def.hd||1.95*s;
    for(const y of [.12,h-.12])points.push({point:V3(a.x,a.ly+y,a.z),pad:a.r||.45*s})
  }
  return points
}
function centerOf(points){
  const box=new THREE.Box3();for(const v of points)box.expandByPoint(v.point);return box.getCenter(V3())
}
function distance(points,center,yaw,pitch,fov,aspect){
  const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch),extent=Math.tan(fov*Math.PI/360);
  let d=1.5;
  for(const {point:p,pad} of points){
    const x=p.x-center.x,y=p.y-center.y,z=p.z-center.z,w=x*s+z*c,t=w*a+y*b;
    d=Math.max(d,t+(Math.abs(x*c-z*s)+pad)/(extent*aspect*.88),t+(Math.abs(y*a-w*b)+pad)/(extent*.77))
  }
  return Math.min(32,d)
}
function enter(quick){
  const p=G.P;if(G.photo||G.mode!=='game'||!p||p.dead||G.talking||G.cine()||G.dead||G.lost)return;
  const c=G.cam,f=G.fin.uniforms,u=G.U,enemy=p.lock||G.run.boss;
  const adj=enemy&&!enemy.dead&&!enemy.gone&&enemy.mesh?.visible?enemy:null;
  const before={pos:c.position.clone(),q:c.quaternion.clone(),near:c.near,fov:c.fov,desat:f.desat.value,hurt:f.hurt.value,ab:f.ab.value,
    low:u.uLow.value,ghost:p.ghost?.visible,tintS:f.tintS.value.clone(),tintH:f.tintH.value.clone()};
  const lens=G.taa.on&&G.rt.main.depthTexture?{plane:V3(),shader:glass}:null;
  const stops=['无虚化','轻虚化','强虚化'];
  const own=portrait(p),other=adj?portrait(adj):[],both=own.concat(other);
  const base=centerOf(own),forward=c.getWorldDirection(V3()),center=V3();
  const far=clamp(V3().copy(base).sub(before.pos).dot(forward),1.55,34);
  const start=V3().copy(before.pos).addScaledVector(forward,far);
  G.paused=true;G.keyIn.clear();
  open(`<div class="camera">
    <div class="sweep"></div>
    <div class="filmTop">
      <button data-b>‹ 返回</button><span>留 影</span><button data-clean>藏起界面</button>
    </div>
    <div class="lens">
      <button data-range="-1" aria-label="拉近">＋</button><button data-range="1" aria-label="拉远">−</button>
      <button data-lift="1" aria-label="向上取景">↑</button><button data-lift="-1" aria-label="向下取景">↓</button>
    </div>
    <div class="filmBar">
      <p class="instruction"><t-w>拖动转镜头，双指缩放</t-w><k-w>拖动转镜头，滚轮缩放，H 藏起界面</k-w><g-w>右摇杆转镜头，扳机缩放，Y 藏起界面</g-w></p>
      <div><button data-center>对准人物</button><button data-tone>原色</button>${lens?'<button data-depth></button>':''}<button data-reset>复位</button><button data-shot class="btn m">留影</button></div>
    </div>
    <div class="proof" hidden><img alt="留影"><p>长按图片保存，或下载原图。</p><div><button data-again>继续取景</button><button data-download class="btn m">下载原图</button></div></div>
  </div>`);
  const panel=S.querySelector('.camera'),sweep=panel.querySelector('.sweep'),hint=panel.querySelector('.instruction'),proof=panel.querySelector('.proof'),img=proof.querySelector('img');
  const btn=k=>panel.querySelector('[data-'+k+']');
  const fingers=new Map(),keys=new Set();
  let depth=0,radius,yaw,pitch,rise,framed,zoom=1,focus=0,tint=0,left=0,still=true,working=false,developing=false,photoURL='',dragged=false;
  const refresh=()=>{left=G.taa.on?10:1};
  const repaint=()=>{still=false;refresh()};
  const tone=()=>{
    const [n,s,h,g]=looks[tint];
    if(s){f.tintS.value.fromArray(s);f.tintH.value.fromArray(h)}else{f.tintS.value.copy(before.tintS);f.tintH.value.copy(before.tintH)}
    f.desat.value=g??.05;f.ab.value=f.hurt.value=0;
    btn('tone').textContent=n;G.taa.n=0;refresh()
  };
  const setDepth=i=>{
    depth=i;
    if(lens){
      btn('depth').textContent=stops[i];
      btn('depth').setAttribute('aria-label','背景虚化，当前'+stops[i]);
      refresh()
    }
  };
  const reset=()=>{
    setDepth(0);
    center.copy(start);framed=null;zoom=1;focus=tint=rise=0;radius=far;yaw=Math.atan2(-forward.x,-forward.z);pitch=Math.asin(-forward.y);
    c.position.copy(before.pos);c.quaternion.copy(before.q);c.near=before.near;c.fov=before.fov;
    u.uLow.value=before.low;still=true;btn('center').textContent='对准人物';tone()
  };
  const frame=()=>{
    if(!still){
      c.fov=clamp(before.fov,40,64);
      if(framed)radius=clamp(distance(framed,center,yaw,pitch,c.fov,c.aspect)*zoom,1.3,34);
      const d=radius*Math.cos(pitch),y=center.y+rise;
      c.position.set(center.x+Math.sin(yaw)*d,y+radius*Math.sin(pitch),center.z+Math.cos(yaw)*d);
      const floor=G.ground(c.position.x,c.position.z,p.ly,2,6);
      c.position.y=Math.max(c.position.y,(floor??p.ly-2)+.24);
      c.lookAt(center.x,y,center.z);c.near=.17;u.uLow.value=.1
    }
    c.updateProjectionMatrix();c.updateMatrixWorld();
    if(depth){
      // Eye-space distance is affine along the direction of view. Track the
      // entire current pose, including both silhouettes in a two-person shot.
      const e=c.matrixWorldInverse.elements;
      let d=c.near;
      for(const {point:q,pad} of framed||own)d=Math.max(d,pad-e[2]*q.x-e[6]*q.y-e[10]*q.z-e[14]);
      const cv=G.r.domElement;
      lens.plane.set(1-d/c.far,d*(1/c.near-1/c.far),Math.min(24,Math.min(cv.width,cv.height)*(depth===1?.009:.019)))
    }
    G.render()
  };
  const focusOn=()=>{
    focus=adj?(focus+1)%3:1;
    framed=focus===1?own:focus===2?other:both;
    center.copy(centerOf(framed));pitch=focus===0?.22:.08;zoom=1;
    btn('center').textContent=adj&&focus===1?'对准对手':focus===2?'两人同框':'对准人物';
    rise=0;repaint();G.taa.n=0
  };
  const move=(dx,dy,dz,lift=0)=>{
    if(working||photoURL||!(dx||dy||dz||lift))return;
    yaw-=dx;pitch=clamp(pitch+dy,-.45,1.39);if(framed)zoom=clamp(zoom*Math.exp(dz),.08,18);else radius=clamp(radius*Math.exp(dz),1.3,34);rise=clamp(rise+lift,-1.3,4.4);
    repaint()
  };
  const forget=()=>{
    if(photoURL)URL.revokeObjectURL(photoURL);photoURL='';proof.hidden=true;
    img.removeAttribute('src');panel.classList.remove('proofing');keys.clear();fingers.clear()
  };
  const dispose=()=>{
    if(!G.photo)return;
    forget();document.body.classList.remove('photograph');
    c.position.copy(before.pos);c.quaternion.copy(before.q);c.near=before.near;c.fov=before.fov;
    c.updateProjectionMatrix();c.updateMatrixWorld();u.uLow.value=before.low;
    f.desat.value=before.desat;f.hurt.value=before.hurt;f.ab.value=before.ab;f.tintS.value.copy(before.tintS);f.tintH.value.copy(before.tintH);
    if(p.ghost)p.ghost.visible=before.ghost;
    lens?.material?.dispose();G.taa.n=0;G.photo=null
  };
  const back=()=>{
    if(photoURL){forget();return}
    if(panel.classList.contains('clean')){hide();return}
    dispose();S.classList.remove('on');if(quick)ui.close();else ui.pause()
  };
  function hide(){if(!photoURL&&!working)panel.classList.toggle('clean')}
  function capture(){
    if(working||photoURL)return;
    const w=innerWidth,h=innerHeight,cv=G.r.domElement,small=G.sv.q===2;
    const scale=Math.min((small?1680:2256)/Math.max(w,h),Math.sqrt((small?1.45e6:2.8e6)/(w*h)),3);
    const redraw=scale>cv.width/w+.05;
    working=true;keys.clear();fingers.clear();btn('shot').textContent='留影中';
    const done=blob=>{
      if(G.photo!==api)return;
      working=false;btn('shot').textContent='留影';
      panel.classList.remove('clean');
      if(!blob){hint.textContent='未能留影，请再试一次';return}
      img.src=photoURL=URL.createObjectURL(blob);
      proof.hidden=false;panel.classList.add('proofing');btn('download').focus({preventScroll:true})
    };
    try{
      if(redraw){G.setSize(w,h,scale,scale);G.taa.n=0}
      // The lens is downstream of the history buffer. Keep the five TAA
      // accumulation frames cheap, especially when printing at 2256 px.
      if(G.taa.on){
        developing=true;
        try{for(let i=0;i<5;i++)frame()}finally{developing=false}
      }
      frame();
      cv.toBlob(done,'image/png')
    }catch{done(null)}finally{if(redraw)G.resize();refresh()}
  }
  function download(){
    if(!photoURL)return;
    const a=document.createElement('a');a.href=photoURL;a.download='沉音-'+G.FIGHTERS[p.id].n+'-'+G.CITIES[G.city].n+'.png';
    document.body.append(a);a.click();a.remove()
  }
  const api=G.photo={dispose,hide,capture,refresh,keys,
    get lens(){return depth&&!developing?lens:null},get clean(){return panel.classList.contains('clean')},get preview(){return !!photoURL},
    stick(dt,x,y,d){if(!working&&!photoURL)move(Math.abs(x)>.18?x*dt*2:0,Math.abs(y)>.18?y*dt*1.1:0,d*dt)},
    frame(dt){
      if(keys.size){const key=(a,b)=>+keys.has(a)-keys.has(b);move(key('ArrowRight','ArrowLeft')*dt*2,key('ArrowDown','ArrowUp')*dt*1.1,key('Minus','Equal')*dt,key('KeyE','KeyQ')*dt*1.75)}
      if(left>0){frame();left--}
    }
  };
  if(p.ghost)p.ghost.visible=false;
  document.body.classList.add('photograph');
  on('[data-b]',back);on('[data-center]',focusOn);on('[data-clean]',hide);on('[data-reset]',reset);
  on('[data-depth]',()=>setDepth((depth+1)%stops.length));
  on('[data-tone]',()=>{tint=(tint+1)%looks.length;tone()});
  on('[data-range]',b=>move(0,0,Number(b.dataset.range)*.18));on('[data-lift]',b=>move(0,0,0,Number(b.dataset.lift)*.28));
  on('[data-shot]',capture);on('[data-again]',forget);on('[data-download]',download);
  sweep.onpointerdown=e=>{
    if(e.button!==0||fingers.size>1)return;
    if(!fingers.size)dragged=false;else dragged=true;
    fingers.set(e.pointerId,[e.clientX,e.clientY]);sweep.setPointerCapture(e.pointerId)
  };
  sweep.onpointermove=e=>{
    const pt=fingers.get(e.pointerId);if(!pt)return;
    const x=e.clientX,y=e.clientY,dx=x-pt[0],dy=y-pt[1],size=Math.min(innerWidth,innerHeight);
    if(!dragged&&hyp(dx,dy)<3)return;
    dragged=true;
    if(fingers.size===1)move(dx*4.7/size,dy*2.4/size,0);
    else{
      const [a,b]=[...fingers.values()].find(q=>q!==pt),from=Math.max(12,hyp(pt[0]-a,pt[1]-b)),to=Math.max(12,hyp(x-a,y-b));
      move(0,0,Math.log(from/to),dy*radius/size*.48)
    }
    pt[0]=x;pt[1]=y
  };
  sweep.onpointerup=e=>{if(fingers.has(e.pointerId)&&!dragged&&api.clean)hide()};
  sweep.onlostpointercapture=e=>fingers.delete(e.pointerId);
  panel.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();move(0,0,clamp(e.deltaY*(e.deltaMode?18:1),-200,200)*.0015)},{passive:false});
  reset()
}
S.addEventListener('click',e=>{if(e.target.closest('[data-photo]'))enter(false)});
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const q=G.photo,k=e.code;
  if(!q){if(k==='KeyP'&&!e.repeat&&!G.paused&&!S.classList.contains('on'))enter(true);return}
  if(k==='KeyH'||k==='KeyP'){e.preventDefault();if(!e.repeat){if(k==='KeyH')q.hide();else G.pageBack()}return}
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Minus','Equal','KeyQ','KeyE'].includes(k)){
    e.preventDefault();e.stopImmediatePropagation();q.keys.add(k)
  }
},true);
addEventListener('keyup',e=>G.photo?.keys.delete(e.code));
addEventListener('blur',()=>G.photo?.keys.clear());
}
