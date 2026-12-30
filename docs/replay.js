// 拆招 always records. A traveller can opt in to a replay of the last boss fight. Store the finished pictures, never a second simulation.
// One small texture, no depth buffer, no readback, no captured audio or persistent data.
'use strict';
{
const {open,on}=G.ui.x,slots=60,interval=1/20;
const moves={L:'连击',H:'重击',H2:'蓄力重击',K:'接重击',D:'闪后出招',R:'跑动出招',C:'还手',S:'用技',U:'绝技'};
const states={evade:'闪避',heal:'喝息',exec:'处决',charge:'蓄力',guard:'举盾',gun:'开铳',blink:'绕影',
  parry:'弹开',ward:'吞招',hurt:'受击',broken:'失衡',down:'倒地',held:'被抓住',dead:'倒下'};
const doing=p=>p.state==='atk'?moves[p.tag]||'出招':states[p.state]||(p.sprint?'疾跑':p.mvd>.2?'走动':'站定');
const text=(el,value)=>{if(el.textContent!==value)el.textContent=value};
const marks={hurt:'受击',dodge:'险避',block:'化解',guard:'格挡',break:'破防',win:'放倒了'};
// A duel can have several attackers. Stay with the lock while it winds up, otherwise show
// the nearest attack. Do not let a distant attack hide one about to land right here.
G.attackThreat=p=>{
  let pick=null,score=Infinity;
  for(const a of G.actors){
    if(!a.mon||a.dead||a.gone||a.state!=='atk'||!(a.mv?.nm&&a.wt>0)||a.tg&&a.tg!==p)continue;
    const d=hyp(p.x-a.x,p.z-a.z),over=a.t>a.wt+a.mv.ac/a.sp;
    const q=d+(over?40:0)-(a===p.lock?2:0);
    if(q<score){pick=a;score=q}
  }
  return pick
};
// Keep the last fight through the return to a bell. A fresh attempt starts
// a new roll even against the same boss. No pictures go into the road.
G.trackFight=(M,fresh=false)=>{
  if(!M||M.rush)return;
  if(!fresh&&G.sv.recap===1&&M.reel)return;
  M.reel?.dispose();
  M.reel=G.sv.recap===1&&M.fight&&!M.p.dead?new G.Reel(M.B.id):null
};
G.hook('down',(M,id)=>{if(M.reel&&M.reel.boss===id)M.reel.mark('win')},'*');
G.hook('leave',M=>{M?.rush?.study?.film.dispose();M?.reel?.dispose()},'*');
G.Reel=class{
  constructor(boss){
    this.boss=boss;
    this.frames=[];this.stills=[];this.markIndex=0;this.write=0;this.next=0;this.stopped=false
  }
  dispose(){
    if(G.replay?.film===this)G.replay=null;
    this.target?.dispose();this.target=null;this.frames.length=this.stills.length=0;
    this.stopped=true;this.pending=null
  }
  init(r,g,W,H){
    // Each square holds a pair of frames, side by side or stacked. Turning the
    // device keeps the older frames and costs at most one frame of fine detail.
    const limit=r.capabilities.maxTextureSize;
    const low=G.level()>=3,edge=this.boss?(low?136:164):(low?164:195);
    const d=this.unit=Math.floor(Math.min(edge,limit/12,Math.sqrt(W*H/2)));
    if(d<72){this.dispose();return}
    const t=this.target=new THREE.WebGLRenderTarget(12*d,12*d,{depthBuffer:false,stencilBuffer:false});
    let ready=false;
    try{
      r.setRenderTarget(t);
      ready=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;
      if(ready)r.clear(true,false,false)
    }finally{r.setRenderTarget(null)}
    if(!ready)this.dispose()
  }
  action(){return doing(G.P)}
  mark(kind,m,who){
    if(this.stopped||this.pending?.kind==='hurt')return;
    const tip=m?.tp&&(kind==='hurt'||kind==='break')?G.blowSay(m)+m.tp:'';
    this.pending={kind,move:m?.nm,who:who||doing(G.P),tip}
  }
  // The default framebuffer still holds this frame. Use its real dimensions after any quality change.
  record(S){
    if(this.stopped)return;
    const M=G.run,p=G.P,t=G.time;
    const take=this.pending||M.fight&&!p.dead&&t>=this.next-1e-5;
    if(!take&&this.target)return;
    const r=G.r,g=r.getContext(),W=g.drawingBufferWidth,H=g.drawingBufferHeight;
    if(!W||!H)return;
    try{
      if(!this.target)this.init(r,g,W,H);
      if(this.stopped||!take)return;
      // Six columns of paired frames. Skip the lower right four cells:
      // they hold two sharper stills for inspecting the last two contacts.
      const i=this.write,d=this.unit,pair=i>>1,cell=pair<28?pair:pair+2;
      const wide=(i&1)?this.frames[i-1].w>d:W>H;
      const w=wide?2*d:d,h=wide?d:2*d;
      const x=cell%6*2*d+(wide?0:(i&1)*d),y=Math.floor(cell/6)*2*d+(wide?(i&1)*d:0);
      const m=this.pending,a=S?S.active:!m&&G.attackThreat(p);
      const move=m?.move||a?.mv?.nm,phase=a?.state==='atk'&&a.mv?['起手','出手','收招'][a.phase()[0]]:'';
      // Drop the metadata when its ordinary frame leaves the rolling window.
      if(this.frames[i]?.kind)for(const o of this.stills)if(o.frame===this.frames[i])o.frame=null;
      const f=this.frames[i]={t,x,y,w,h,aspect:W/H,kind:m?.kind,tip:m?.tip,hero:m?.who||doing(p),move,
        phase:m?'':phase,hp:clamp(p.hp/p.hpM)};
      try{
        r.setRenderTarget(this.target);g.bindFramebuffer(g.READ_FRAMEBUFFER,null);
        g.blitFramebuffer(0,0,W,H,x,y,x+w,y+h,g.COLOR_BUFFER_BIT,g.LINEAR);
        if(m){
          const land=W>H;
          if(land!==this.land){this.stills.length=0;this.land=land;this.markIndex=0}
          const slot=this.markIndex;this.markIndex^=1;
          const u=(8+(land?0:slot*2))*d,v=(8+(land?slot*2:0))*d;
          const sw=Math.min(W,d*(land?4:2)),sh=Math.min(H,d*(land?2:4));
          this.stills[slot]={frame:f,aspect:f.aspect,x:u,y:v,w:sw,h:sh};
          g.blitFramebuffer(0,0,W,H,u,v,u+sw,v+sh,g.COLOR_BUFFER_BIT,g.LINEAR)
        }
      }finally{r.setRenderTarget(null)}
      this.pending=null;this.write=(i+1)%slots;
      this.next=this.next<=t&&this.next>t-interval?this.next+interval:t+interval
    }catch{this.dispose()}
  }
  draw(f){
    const r=G.r,g=r.getContext(),W=g.drawingBufferWidth,H=g.drawingBufferHeight;
    const w=Math.min(W,Math.round(H*f.aspect)),h=Math.min(H,Math.round(W/f.aspect));
    const x=(W-w)>>1,y=(H-h)>>1;
    // Begin a fresh canvas image even if there will be no letterboxing. A
    // compositor may have discarded the previous drawing buffer between frames.
    r.clear(true,false,false);
    try{
      r.setRenderTarget(this.target);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null);
      g.blitFramebuffer(f.x,f.y,f.x+f.w,f.y+f.h,x,y,x+w,y+h,g.COLOR_BUFFER_BIT,g.LINEAR)
    }finally{r.setRenderTarget(null)}
  }
  get ready(){return this.frames.length>=3}
  page(back){
    if(!this.ready)return;
    const frames=this.frames.slice(this.write).concat(this.frames.slice(0,this.write));
    const last=frames.length-1,start=frames[0].t,total=frames[last].t-start;
    const events=frames.map((f,i)=>f.kind?i:-1).filter(i=>i>=0);
    const recent=events.at(-1);
    let at=recent??0,play=false,clock=0,slow=true,first=true;
    open(`<div class="replay">
      <header><button class="btn" data-b>‹ 返回</button><div><small>${this.boss?G.bossName(this.boss):'拆招'} · 回看</small><b></b></div><button class="btn" data-speed>半速</button></header>
      <div class="filmDrag"></div>
      <footer>
        <p class="lesson" hidden></p>
        <div class="moment"><span></span><b></b><small></small></div>
        <label><span>${events.map(i=>`<i class="${frames[i].kind}" style="left:${100*i/last}%"></i>`).join('')}</span>
          <input type="range" min="0" max="${last}" step="1" aria-label="回看进度">
        </label>
        <div class="controls"><button class="btn" data-step="-1">上一帧</button><button class="btn m" data-play>播放</button>
          <button class="btn" data-step="1">下一帧</button>${events.length?'<button class="btn" data-mark>看标记</button>':''}</div>
      </footer>
    </div>`);
    const el=document.querySelector('#scr .replay'),seek=el.querySelector('input'),toggle=el.querySelector('[data-play]');
    const name=el.querySelector('header b'),lesson=el.querySelector('.lesson'),[state,event,stamp]=el.querySelector('.moment').children;
    const snap=i=>{
      at=Math.max(0,Math.min(last,i));const f=frames[at];
      seek.value=at;
      text(name,(f.move||'对阵')+(f.phase?' · '+f.phase:''));
      text(state,f.hero+'　生命 '+Math.ceil(f.hp*100)+'%');
      event.dataset.kind=f.kind||'';text(event,marks[f.kind]||'');
      lesson.hidden=play||!f.tip;text(lesson,f.tip||'');
      text(stamp,(f.t-start).toFixed(2)+' / '+total.toFixed(2)+' 秒')
    };
    const pause=()=>{play=false;lesson.hidden=!frames[at].tip;text(toggle,'播放')};
    const show=i=>{first=false;pause();snap(i)};
    on('[data-b]',back);on('[data-step]',b=>show(at+Number(b.dataset.step)));
    on('[data-mark]',()=>{
      let i=events.length-1;while(i>=0&&events[i]>=at)i--;
      show(events[i]??recent)
    });
    on('[data-speed]',b=>{slow=!slow;text(b,slow?'半速':'原速')});
    on('[data-play]',()=>{
      if(play){pause();return}
      if(first||at===last)snap(0);
      first=false;play=true;lesson.hidden=true;clock=frames[at].t;text(toggle,'暂停')
    });
    seek.oninput=()=>show(+seek.value);
    const drag=el.querySelector('.filmDrag');
    let id,x0,from;
    drag.onpointerdown=e=>{
      if(id!=null)return;drag.setPointerCapture(e.pointerId);
      id=e.pointerId;from=at;x0=e.clientX;pause()
    };
    drag.onpointermove=e=>{if(e.pointerId===id)show(from+Math.round((e.clientX-x0)*last/(innerWidth*.72)))};
    drag.onlostpointercapture=()=>{id=null};
    snap(at);
    let shown,w,h;
    G.replay={film:this,frame:dt=>{
      if(play){
        clock+=dt*(slow?.5:1);
        let i=at;while(i<last&&frames[i+1].t<=clock)i++;
        if(at!==i)snap(i);if(i===last)pause()
      }
      const c=G.r.domElement,f=frames[at];
      // Keep resolution steady during playback. Restore the finer picture on pause.
      const src=!play&&f.kind&&this.stills.find(o=>o.frame===f)||f;
      if(src!==shown||w!==c.width||h!==c.height){
        shown=src;w=c.width;h=c.height;this.draw(src)
      }
    }}
  }
};
}
