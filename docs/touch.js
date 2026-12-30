// The six circles have fixed places. Swap their actions, never their event handlers:
// a held attack can still slide onto dodge wherever those two buttons are placed.
'use strict';
{
const ui=G.ui,{open,on}=ui.x,$=id=>document.getElementById(id);
const order='adsuhl',keys=[...order],names=['出招','闪避','用技','绝技','喝息','锁定'];
const pad=$('pad'),buttons=keys.map(k=>pad.querySelector('[data-k='+k+']'));
// Read the authored sizes before desk.js switches to the keyboard row. No per-frame layout reads.
const width=parseFloat(getComputedStyle(pad).width);
const slots=buttons.map(el=>{
  const css=getComputedStyle(el),d=parseFloat(css.width);
  return {x:parseFloat(css.right)+d/2,y:parseFloat(css.bottom)+d/2,d}
});
// Keep the six diameters. Use two rows when browser bars leave no room for three.
const short=[[60,47],[154,40],[195,110],[119,112],[229,37],[25,119]].map(([x,y],i)=>({x,y,d:slots[i].d}));
let row=slots;
const defaults=()=>({left:false,layout:order,size:1,alpha:2,look:100});
const read=()=>{
  const v=G.sv.touch||{},p=defaults();
  if(v.left===true)p.left=true;
  if(typeof v.layout==='string'&&v.layout.length===keys.length&&keys.every(k=>v.layout.includes(k)))p.layout=v.layout;
  for(const k of ['size','alpha'])if([0,1,2].includes(v[k]))p[k]=v[k];
  if(Number.isInteger(v.look)&&v.look>=50&&v.look<=175)p.look=v.look;
  return p
};
const alpha=[.55,.77,1],size=[.89,1,1.13];
const active=G.touchControls=read();
G.touchWords=s=>active.left?s.replace(/推左侧摇杆/g,'推右侧摇杆').replace(/拖右侧空处/g,'拖左侧空处'):s;
function scale(v,h){
  // Leave the pause button and the other thumb free even on a short or narrow phone.
  return Math.min(size[v.size],Math.max(.89,(innerWidth-138)/186),Math.max(.89,Math.min(innerHeight-76,h-60)/254))
}
// Six button circles in HUD coordinates, measured from the middle of the view.
// Shorten a warning along its own bearing without reading layout mid-fight.
const keysAt=[],cue={x:0,y:0};
let cueX=0,cueY=0;
ui.cuePoint=(x,y)=>{
  let f=1;
  if(!G.kb()&&!G.padActive?.()){
    for(const k of keysAt)f=Math.max(f,k.x*x+k.y*y);
    x=cueX+x/f;y=cueY+y/f
  }
  cue.x=x;cue.y=y;return cue
};
function fit(){
  const v=active,root=document.documentElement,wide=innerWidth>innerHeight;
  const css=getComputedStyle(root),inset=k=>parseFloat(css.getPropertyValue('--s'+k))||0;
  const w=wide?innerWidth-inset('l')-inset('r'):innerWidth;
  const h=wide?innerHeight-inset('t')-inset('b'):innerHeight,s=scale(v,h);
  // The menus need 54px, the gap 2 and the bottom margin at least 4. The smallest pad needs 254 * .89.
  row=wide&&h<287?short:slots;
  // With 16 below the pad the mirrored keys can cover the 70.5px status area.
  document.body.classList.toggle('tightBar',row===short||wide&&v.left&&h-254*s<86.5);
  // The 112px action button sits 50px past the pad. Leave 132px at its height for the stick.
  document.body.classList.toggle('topAction',row===short||wide&&w<294+186*s);
  document.body.classList.toggle('shortTouch',row===short);
  document.querySelector('.tune .mock')?.refresh?.();
  document.body.classList.toggle('south',v.left);
  root.style.setProperty('--t-scale',s);
  root.style.setProperty('--t-alpha',alpha[v.alpha]);
  const side=innerWidth/(2*ui.k)-inset(v.left?'l':'r')-(row===short?6:10);
  const gap=row===short?clamp(h-198,3,16):wide&&innerHeight<=560?clamp(h-254*s-56,4,16):16;
  const floor=innerHeight/(2*ui.k)-inset('b')-gap;
  keysAt.length=0;
  // In a very short view the buttons can reach the centre. Leave the arrow
  // a little travel, including clear space around the flask counter.
  let shift=0;
  for(const b of row){
    const x=side-b.x*s,y=floor-b.y*s,r=b.d*s*(b===row[v.layout.indexOf('h')]?.70:.50)+19;
    keysAt.push({x:v.left?-x:x,y,r});
    const d=(r+34)**2-(wide?y:x)**2;
    if(d>0)shift=Math.min(shift,(wide?x:y)-Math.sqrt(d))
  }
  cueX=wide?(v.left?-shift:shift):0;cueY=wide?0:shift;
  // Clip to the tangent facing the centre. A moving cue then slides along
  // the line instead of jumping out as the bearing clears the circle.
  for(const k of keysAt){
    k.x-=cueX;k.y-=cueY;
    const d=Math.hypot(k.x,k.y),a=d*(d-k.r);k.x/=a;k.y/=a
  }
  buttons.forEach((el,i)=>{
    const a=slots[i],b=row[v.layout.indexOf(keys[i])];
    const x=a.x-(v.left?width-b.x:b.x),y=a.y-b.y;
    el.style.setProperty('--t-move',x||y?'translate('+x+'px,'+y+'px) scale('+(b.d/a.d)+')':'none')
  })
}
// Both the global HUD scale and the thumb reach must use the same viewport.
ui.fitTouch=fit;
ui.touchSettings=back=>{
  let v=read(),chosen='',status='';
  const opts=(k,values)=>'<div class="opts">'+values.map((s,i)=>'<button data-t="'+k+'" data-i="'+i+'">'+s+'</button>').join('')+'</div>';
  open(`<div class="pg box tune"><div class="wrap"><h2>触屏布局</h2><div class="adjust">
   <div class="reach"><div class="mock">
    <i>走动</i>${keys.map((k,i)=>`<button data-swap="${k}" aria-label="${names[i]}">${buttons[i].firstElementChild.outerHTML}<span>${names[i]}</span></button>`).join('')}
   </div><p role="status"></p></div>
   <div class="choices">
    <p class="lab">出招用哪只手</p>${opts('left',['右手','左手'])}
    <p class="lab">按键大小</p>${opts('size',['小','中','大'])}
    <p class="lab">按键深浅</p>${opts('alpha',['淡','较淡','正常'])}
    <label class="line">转视角 <small></small><input id="touchLook" type="range" min="50" max="175" step="5" value="${v.look}"></label>
   </div>
  </div><div class="acts stk"><button class="btn" data-b>取消</button><button class="btn" data-reset>还原</button><button class="btn m" data-apply>用这套</button></div>
  </div></div>`);
  const page=document.querySelector('#scr .tune'),look=$('touchLook'),preview=page.querySelector('.mock');
  const update=()=>{
    for(const b of page.querySelectorAll('[data-t]')){
      const set=+v[b.dataset.t]===+b.dataset.i;
      b.classList.toggle('on',set);b.setAttribute('aria-pressed',set)
    }
    look.value=v.look;page.querySelector('label small').textContent=v.look+'%';
    preview.classList.toggle('swap',v.left);
    const w=row===short?416:376,h=row===short?184:298;
    for(const b of preview.querySelectorAll('button')){
      const k=b.dataset.swap,a=row[v.layout.indexOf(k)],s=size[v.size],x=a.x*s+9;
      b.style.left=(v.left?x:w-x)*100/w+'%';b.style.bottom=(a.y*s+8)*100/h+'%';
      b.classList.toggle('short',a.d*s<67);b.style.width=a.d*s*100/w+'%';b.style.opacity=chosen===k?1:alpha[v.alpha];
      b.setAttribute('aria-pressed',chosen===k)
    }
    page.querySelector('.reach p').textContent=chosen?'再点一个键，和「'+names[order.indexOf(chosen)]+'」换位置':status||'点两个圆键，互换位置'
  };
  on('[data-swap]',b=>{
    const k=b.dataset.swap;
    if(!chosen){chosen=k;status=''}
    else{
      if(k!==chosen){
        const a=[...v.layout],i=a.indexOf(k),j=a.indexOf(chosen);
        [a[i],a[j]]=[a[j],a[i]];v.layout=a.join('');
        status='已交换「'+names[order.indexOf(k)]+'」和「'+names[order.indexOf(chosen)]+'」'
      }
      chosen=''
    }
    update()
  });
  on('[data-t]',b=>{const k=b.dataset.t;v[k]=k==='left'?!!+b.dataset.i:+b.dataset.i;status='';update()});
  look.oninput=()=>{v.look=+look.value;update()};
  on('[data-reset]',()=>{chosen='';status='已还原，点「用这套」保存';v=defaults();update()});
  on('[data-b]',back);
  on('[data-apply]',()=>{Object.assign(active,v);G.sv.touch=v;fit();G.save();back()});
  preview.refresh=update;update()
};
}
