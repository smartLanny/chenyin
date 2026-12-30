// Keep the tip and bead of the combat warning clear of all six touch keys.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {b,p,ev,run}=await start();
 try{
  await ev(()=>G.startDrill('xun'));await run(.5);
  for(const [width,height,safe] of [[320,568],[360,640],[390,844],[568,320],[480,320],[568,210],[844,390,1],[844,320,1],[736,306,1],[1024,768],[1280,720],[320,480],[480,240]]){
   await p.setViewportSize({width,height});
   const stats=await ev(safe=>{
    ['sl','sr','st','sb'].forEach((k,i)=>document.documentElement.style.setProperty('--'+k,(safe?[34,32,12,22][i]:0)+'px'));
    const tc=G.touchControls;
    let least=1e3,step=0,hits=0,count=0;
    for(const left of [true,false])for(const size of [0,1,2]){
     Object.assign(tc,{left,size,layout:left?'lasudh':'adsuhl'});G.ui.fit();
     const keys=[...document.querySelectorAll('#pad .k,#kH b')].map(el=>{
      const b=el.getBoundingClientRect();if(!b.width)throw Error("missing key");return {x:(b.left+b.width/2-innerWidth/2)/G.ui.k,y:(b.top+b.height/2-innerHeight/2)/G.ui.k,r:b.width/(2*G.ui.k),}
     });
     const w=innerWidth/G.ui.k,h=innerHeight/G.ui.k,away=Math.min(w*.31,h*.39,208),rise=Math.min(h*.21,w*.31,141);
     for(const r of [1,1.085]){
      let px,py;
      for(let i=0;i<360;i++){
       const x=Math.sin(i*Math.PI/180)*away*r,y=Math.cos(i*Math.PI/180)*rise*r,q=G.ui.cuePoint(x,y);
       if(!Number.isFinite(q.x+q.y)||Math.abs(q.y)>h/2-20||Math.abs(q.x)>w/2-20)throw new Error('bad warning radius');
       count++;
       if(i)step=Math.max(step,Math.hypot(q.x-px,q.y-py));
       px=q.x;py=q.y;
       for(const k of keys){
        const d=Math.hypot(k.x-q.x,k.y-q.y)-k.r;
        if(d<16)hits++;
        least=Math.min(least,d)
       }
      }
     }
    }
    return {count,hits,least,step}
   },!!safe);
   assert.equal(stats.count,4320);
   assert.equal(stats.hits,0);
   assert.ok(stats.step<8,'warning jumps while turning');
   console.log(width,height,'closest',stats.least.toFixed(1),'largest step',stats.step.toFixed(1))
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
