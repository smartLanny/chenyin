// Real touch, a full reload, both orientations, compact screens and scaled tablets.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{p,ev,run}=r,cdp=await p.context().newCDPSession(p);
 const tap=s=>p.locator('#scr ['+s+']').first().tap({timeout:4800});
 const pic=f=>process.env.PIC?r.shot('thumb-'+f):null;
 const at=async s=>{const a=await p.locator(s).boundingBox();return[a.x+a.width/2,a.y+a.height/2]};
 const T=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps.map(([x,y,id])=>({id,x,y}))});
 const sizes=[[390,844],[320,568],[360,740],[568,320],[740,360],[844,390],[768,1024],[1024,768],[1440,900]];
 const size=async(w,h)=>{await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize()});await run(.1)};
 try{
   await tap('data-a=set');await pic('settings');await tap('data-touch');
   await tap('data-swap=a');await tap('data-swap=d');await tap('data-t=left][data-i="1"');await tap('data-t=size][data-i="2"');
   await tap('data-t=alpha][data-i="1"');
   await ev(()=>{const el=document.querySelector('#touchLook');el.value=130;el.dispatchEvent(new Event('input'))});
   for(const [w,h]of sizes){
     await size(w,h);
     const errors=await ev(()=>{
       const page=document.querySelector('.tune'),S=document.getElementById('scr'),bad=[];
       for(const b of page.querySelectorAll('button,input')){
         const r=b.getBoundingClientRect();
         if(r.width<28||r.height<20||r.left<0||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+3)bad.push([b.outerHTML.slice(0,58),r.width,r.height])
       }
       if(S.scrollWidth>S.clientWidth+1)bad.push('horizontal overflow');
       return bad
     });
     assert.deepEqual(errors,[],w+'x'+h+' '+JSON.stringify(errors));await pic(w+'-layout')
   }
   await size(390,844);await tap('data-b');assert.equal(await ev(()=>G.sv.touch),undefined);
   await tap('data-touch');await tap('data-swap=a');await tap('data-swap=d');
   await tap('data-t=left][data-i="1"');await tap('data-t=size][data-i="2"');await tap('data-t=alpha][data-i="1"');
   await ev(()=>{const el=document.querySelector('#touchLook');el.value=130;el.dispatchEvent(new Event('input'))});
   await tap('data-apply');
   const settings={layout:'dasuhl',left:true,size:2,look:130,alpha:1};
   assert.deepEqual(await ev(()=>G.sv.touch),settings);
   await p.reload();await p.waitForFunction(()=>G.ready===true);await ev(()=>{G.manual=true});
   assert.deepEqual(await ev(()=>G.touchControls),settings);
   assert.equal(await ev(()=>G.words('推左侧摇杆走动，拖右侧空处转视角')),'推右侧摇杆走动，拖左侧空处转视角');
   await r.go('xun',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(1.5);
   await ev(()=>{for(const a of [...G.actors])if(a.mon)a.remove();G.threat=()=>0});
   for(const [w,h]of sizes){
     await size(w,h);
     const boxes=await ev(()=>{
       const bad=[],q=[];
       for(const el of document.querySelectorAll('#pad .k,#stick,#ctx.on,#bPack,#bPause')){
         const {left:x,top:y,width:w,height:h}=el.getBoundingClientRect();
         if(!w||!h)continue;
         const a={id:el.id,x:x+w/2,y:y+h/2,r:Math.min(w,h)/2};
         if(w<41||h<39||x<-.5||y<-.5||x+w>innerWidth+.5||y+h>innerHeight+.5)bad.push(['edge',el.id,x,y,w,h]);
         for(const b of q)if(Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r-1)bad.push(['collision',a.id,b.id]);
         if(el.id!=='stick'&&!el.contains(document.elementFromPoint(a.x,a.y)))bad.push(['blocked',el.id]);
         q.push(a)
       }
       return {bad,n:q.length}
     });
     assert(boxes.n>=9);assert.deepEqual(boxes.bad,[],w+'x'+h+' '+JSON.stringify(boxes.bad));await pic(w+'-play')
   }
   await size(390,844);
   const a=await at('#kA'),d=await at('#kD'),[x,y]=await at('#stick');
   assert(d[0]<a[0]&&a[0]<210&&x>250);
   const pos=()=>ev(()=>[G.P.x,G.P.z]),before=await pos();
   await T('touchStart',[[x,y,1]]);await T('touchMove',[[x,y-60,1]]);await run(.6);
   const after=await pos();assert(Math.hypot(after[0]-before[0],after[1]-before[1])>1);
   await T('touchStart',[[x,y-60,1],[...a,2]]);await run(.5,60);
   assert.equal(await ev(()=>G.P.state),'charge');
   await T('touchMove',[[x,y-60,1],[...d,2]]);await run(.07,60);
   assert.equal(await ev(()=>G.P.state),'evade');await T('touchEnd',[]);await run(1.6);
   assert.deepEqual(await ev(()=>[G.inp.mx,G.inp.mz,G.inp.hold,G.inp.run]),[0,0,0,0]);
   // Interrupted touches may never keep walking or spend an evade on the first frame back.
   await T('touchStart',[[x,y,1]]);await T('touchMove',[[x,y-50,1]]);await run(.32,60);
   await T('touchStart',[[x,y-50,1],[...d,2]]);await run(.05,60);
   assert(await ev(()=>G.inp.pd));await T('touchCancel',[]);await run(.08,60);
   assert(await ev(()=>G.P.state!=='evade'&&!G.inp.pd&&!G.inp.mz&&!G.inp.run));
   await T('touchStart',[[x,y,1]]);await T('touchMove',[[x,y-60,1]]);await run(.3);
   await T('touchStart',[[x,y-60,1],[...a,2]]);await run(.45,60);
   assert(await ev(()=>G.P.state==='charge'&&G.inp.hold));
   await ev(()=>window.dispatchEvent(new Event('blur')));await run(.08,60);
   assert(await ev(()=>G.P.state==='free'&&!G.inp.mz&&!G.inp.hold&&!document.querySelector('#pad .on')));
   await T('touchEnd',[]);
   await ev(()=>{window.logs=[];const f=G.look;G.look=(x,y)=>{logs.push([x,y]);return f(x,y)}});
   await T('touchStart',[[45,435,1]]);await T('touchMove',[[145,475,1]]);await run(.14);
   await T('touchEnd',[]);
   assert(await ev(()=>Math.abs(logs.reduce((x,v)=>x+v[0],0)-130)<1));
   await ev(()=>G.ui.pause());await tap('data-s');await tap('data-touch');await tap('data-reset');await tap('data-apply');
   assert.deepEqual(await ev(()=>G.sv.touch),{layout:'adsuhl',left:false,size:1,look:100,alpha:2});
   await tap('data-b');await tap('data-c');assert((await at('#kA'))[0]>290);assert((await at('#stick'))[0]<100);
   console.log('ok 9 viewports, hit boxes, mirrored swap, reload, charge slide, simultaneous stick, gesture sensitivity, reset')
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
