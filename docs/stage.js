// The ground and the fighter are real. Leave the actor on the same spot while the page around the stage changes size.
'use strict';
{
const ui=G.ui,S=document.getElementById('scr');
let observer;
ui.stagePage=()=>{
  observer?.disconnect();observer=ui.fitStage=G.stageView=null;
  const root=S.querySelector('.pg.sel'),id=root?.querySelector('[data-f].on')?.dataset.f;
  if(!id||!G.FIGHTERS[id])return;
  const hero=G.FIGHTERS[id],kit=G.KIT[id],weapon=G.BASE[id].wn;
  const fig=document.createElement('figure');fig.className='showcase';
  fig.innerHTML=`<div class="turn"></div><figcaption><b>${hero.n}</b><i></i>${weapon}</figcaption>
    <button class="inspect" aria-label="看装束"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 12h10m-5-5v10"/></svg><span>看装束</span></button>
    <button data-leave>‹ 返回</button>
    <div class="reel"><p>左右拖动转身，点招式看演示</p><div>${[['a',weapon],['s',kit.s],['u',kit.u]].map(([k,t])=>`<button data-demo="${k}">${t}</button>`).join('')}</div></div>`;
  root.append(fig);
  const main=root.querySelector('.in'),back=root.querySelector('header button'),turn=fig.querySelector('.turn'),enter=fig.querySelector('.inspect'),leave=fig.querySelector('[data-leave]');
  const fit=()=>{
    if(!fig.isConnected)return;
    const full=root.classList.contains('inspecting'),box=S.getBoundingClientRect(),sheet=main.getBoundingClientRect();
    const land=box.width>box.height,k=box.width/S.offsetWidth;
    const w=land&&!full?Math.max(115,sheet.left-box.left-5):box.width,h=full?box.height:land?box.height:Math.max(52,sheet.top-box.top);
    // Leave room below the first button for the two-character name and weapon.
    const compact=h/k<188||w/k<282||!land&&!full&&!!back&&sheet.top-back.getBoundingClientRect().bottom<125*k;
    fig.style.width=w/k+'px';fig.style.height=h/k+'px';
    fig.classList.toggle('compact',compact);
    // A narrow strip above a long list gets a bust. The full-length view always leaves room for the shoes.
    const ratio=h/box.height,width=w/box.height;
    const size=full?Math.min(land&&box.height/k<470?.57:.66,width*1.21):land?Math.min(.66,width*1.02):Math.min(.56,Math.max(.28,ratio*.835));
    const y=full?(land&&box.height/k<470?.398:.45):land?.49:Math.min(.49,ratio*.535+Math.max(0,size-ratio)*.5);
    G.stageView={x:w/box.width*(land&&!compact&&!full?.53:.5),y,size,full};
  };
  const show=b=>{
    root.classList.toggle('inspecting',b);fit();
    if(!b)enter.focus({preventScroll:true});else leave.focus({preventScroll:true})
  };
  enter.addEventListener('click',()=>show(true));leave.addEventListener('click',()=>show(false));
  const reel=fig.querySelector('.reel');
  for(const b of reel.querySelectorAll('button'))b.addEventListener('click',()=>{
    for(const q of reel.querySelectorAll('button'))q.classList.toggle('on',q===b);
    G.demo(b.dataset.demo)
  });
  let drag=null;
  turn.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,width:turn.getBoundingClientRect().width};
    turn.setPointerCapture(e.pointerId)
  });
  turn.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;if(Math.abs(dx)<2)return;
    G.turnStage(dx*6.3/Math.max(160,Math.min(drag.width,660)));drag.x=e.clientX;
    reel.querySelector('.on')?.classList.remove('on')
  });
  turn.addEventListener('lostpointercapture',()=>{drag=null});
  if('ResizeObserver' in window){observer=new ResizeObserver(fit);observer.observe(S);observer.observe(main)}
  ui.fitStage=fit;fit()
};
addEventListener('keydown',e=>{
  if(G.mode!=='select'||!G.stageView||e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();G.turnStage(e.code==='ArrowLeft'?-.22:.22)}
})
}

// A painted screen and a pair of oil lamps in the final court. Built once with the city's props.
// One ordinary world mesh, no collision or shadow pass. The same screen stands in the gorge.
{
let screen,embers=0;
const GOLD=0xc89c57,PATINA=0x386564,METAL=0x775331,INK=0x192524,Z=-2.55;
G.hook('props',scene=>{
  const k=new G.Kit();k.single=new G.Buf();k.vox=false;k.sub=1.1;
  const paint=(c,j=.025)=>k.col(c,j);
  k.at(0,0,0,.3,()=>{
    k.face([-3.12,.02,Z],[6.24,0,0],[0,5.1,0],paint(0x1d343b),9,{c2:paint(0x58716b)});
    // Roundel in two layers of worn brass. Both lines thin out near the bottom.
    const y=1.95,point=(a,r,z=0)=>[Math.cos(a)*r,y+Math.sin(a)*r,Z+.016+z];
    const band=(r,w,c,z,seg=80)=>{
      for(let i=0;i<seg;i++){
        const a=i*TAU/seg,b=(i+1)*TAU/seg;
        const h=t=>r+w*(r<.1?1:.74+.26*Math.sin(t));
        k.quad(point(a,r,z),point(a,h(a),z),point(b,h(b),z),point(b,r,z),paint(c,.13),9)
      }
    };
    band(.003,1.378,0x476560,0);band(1.39,.061,0xb89961,.014);band(1.50,.018,0xd5b877,.018);
    for(let i=0;i<24;i++){
      const a=i*TAU/24;
      k.quad(point(a,1.54,.016),point(a-.063,1.615,.016),point(a,1.82,.016),point(a+.063,1.615,.016),paint(i%2?0x957246:0xbe9252,.15),6);
      k.quad(point(a,1.59,.021),point(a-.032,1.62,.021),point(a,1.73,.021),point(a+.032,1.62,.021),paint(PATINA),9)
    }
    // Narrow timber leaves on either side. The lower edge of each is washed in blue-green.
    for(const d of[-1,1]){
      for(let j=0;j<3;j++)k.at(d*(3.1+.87*j),0,Z+.38*j,d*.4,()=>{
        k.face([d<0?-.98:0,.05,0],[.98,0,0],[0,5,0],paint(0x17272d),9,{c2:paint(0x495e58)});
        k.box(d*.05,.03,.02,.07,5.15,.09,METAL,6);k.box(d*.14,.05,.04,.018,4.94,.02,GOLD,6)
      });
      for(const x of[2.1,2.16,2.94])k.box(d*x,.01,Z+.024,x===2.1?.031:.016,5,.02,0x95724a,6);
      for(const [x,h] of[[1.54,.67],[1.87,.39],[2.17,.92]]){
        const z=Z+.93-Math.abs(x-1.82)*.5;
        k.lathe(d*x,0,z,[[.165,0],[.17,.05],[.1,.10],[.04,.14],[.029,h-.12],[.115,h-.1],[.169,h-.018],[.167,h]],10,METAL,6);
        k.lathe(d*x,0,z,[[.156,h-.056],[.18,h-.014],[.174,h],[.163,h+.009]],10,GOLD,6,{cap:false});
        k.lathe(d*x,0,z,[[.023,h],[.038,h+.054],[.011,h+.115],[.001,h+.145]],7,0xfcb849,8)
      }
    }
    k.box(0,0,Z+.02,6.24,.20,.15,INK,4);k.box(0,.19,Z+.08,6.2,.016,.05,GOLD,6);
    for(const r of[1.09,1.125])k.lathe(0,0,0,[[r,.014],[r-.016,.014]],64,0x957342,6,{cap:false})
  });
  screen=new THREE.Mesh(k.single.geo(),G.wMat);screen.name='painted-screen';screen.position.copy(G.stg);screen.visible=false;scene.add(screen)
},'*');
G.hook('prop',(M,dt)=>{
  screen.visible=G.mode==='select';if(!screen.visible)return;
  const s=G.stg,t=G.time,lit=(embers-=dt)<=0;if(lit)embers=.085;
  for(const d of[-1,1]){
    const x=s.x+d*1.77-.51,z=s.z-d*.55-1.59;
    G.light(x,s.y+.93,z,[1.78,.79,.24],3.15,0,1.1+.085*Math.cos(7*t+d));
    if(lit)G.spark(x+.3*Math.sin(8*t),s.y+.76,z,.16*Math.sin(t),.6+.13*d,.08,2.25,.031,[1.42,.74,.31],3)
  }
},'*')
}
