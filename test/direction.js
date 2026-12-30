// Short real presses and stick changes before the same game frame. BASE=1 reports previous behavior.
// GPU=1 [WIDE=1 | DESK=1] [PIC=1] [FPS=30,60,90,120] node test/direction.js
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {WIDE,DESK,PIC,BASE}=process.env;
 const [w,h]=DESK?[1280,720]:WIDE?[844,390]:[390,844],r=await start({w,h,desk:!!DESK});
 const {p,ev,go,run}=r,K=p.keyboard,cdp=await p.context().newCDPSession(p);
 const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
 const at=async sel=>{const b=await p.locator(sel).boundingBox();return[b.x+b.width/2,b.y+b.height/2,2]};
 const fail=[];
 try{
  await go('xun',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.3,60);
  await ev(()=>{
   for(const a of [...G.actors])if(a.mon)a.remove();
   G.run.foes=[];G.run.tick=()=>{};G.sv.auto=false;
   const q=G.P;window.enemy=new G.Actor('piper',{x:0,y:2,z:38});
   enemy.ai={tg:null,tick(){},hitBy(){},notice(){},next(){}};
   const dodge=q.dodge,begin=q.begin;
   q.dodge=function(){
    const t=this.t,s=this.stam,state=this.state,ok=dodge.call(this);
    if(ok)events.push({ev:this.ev,at:t,state,x:this.x,z:this.z,dir:this.da,inv:this.inv,cost:s-this.stam});
    return ok
   };
   q.begin=function(...args){moves.push(args[1]);return begin.apply(this,args)}
  });
  const A=await at('#kA'),D=await at('#kD'),N=[86,h-96,1],up=[86,h-150,1],east=[140,h-96,1];
  const rates=(process.env.FPS||'30,60,90,120').split(',').map(Number);
  for(const battle of [false,true])for(const device of DESK?['key']:['touch','key'])for(const fps of rates)
   for(const name of battle?['tap','turn','stop','queue','charge','live','light']:['run','sweep','quick','release'])
   for(const gap of [0,1]){
    const touch=device==='touch',hold=name==='run'||name==='sweep',charge=name==='charge';
    const initial=['turn','stop','release'].includes(name),center=['stop','release'].includes(name);
    const right=['turn','queue','charge','live'].includes(name),key=right?'KeyD':'KeyW',stick=center?N:right?east:up;
    await ev(battle=>{
     G.keyIn.clear();G.clearActions();G.setLock(null);G.P.reset(0,2,47,PI);G.snapCam();
     enemy.still=!battle;enemy.ai.tg=battle?G.P:null;window.events=[];window.moves=[]
    },battle);await run(.38,fps);
    assert.equal(await ev(()=>G.inFight()||G.threat()),battle);
    if(touch)await T('touchStart',[N]);
    if(initial){if(touch)await T('touchMove',[up]);else await K.down('KeyW');await run(.2,fps)}
    if(name==='queue'||name==='live'||charge){
     if(touch){await T('touchStart',[N,A]);if(!charge){await T('touchEnd',[]);await T('touchStart',[N])}}
     else if(DESK){await p.mouse.move(w/2,h/2);await p.mouse.down();if(!charge)await p.mouse.up()}
     else if(charge)await K.down('KeyJ');else await K.press('KeyJ');
     await run(charge?.4:.2,fps);assert.equal(await ev(()=>G.P.state),charge?'charge':'atk')
    }
    if(touch)await T('touchMove',charge?[stick,A]:[stick]);
    else{if(initial)await K.up('KeyW');if(!center)await K.down(key)}
    if(gap)await run(1/fps,fps);
    const dir=await ev(({right,center})=>center?G.P.yaw+PI:(right?PI*.5:PI)+(G.camYaw||0),{right,center});
    if(touch){
     if(charge)await T('touchMove',[stick,D]);else await T('touchStart',[stick,name==='light'?A:D]);
     if(!hold)await T('touchEnd',[]);
    }else{
     if(hold)await K.down('Space');else await K.press(name==='light'?'KeyJ':'Space',{delay:4});
     if(!hold&&!center)await K.up(key);
     if(charge){if(DESK)await p.mouse.up();else await K.up('KeyJ')}
    }
    if(name==='live'){
     if(touch){await T('touchStart',[N]);await T('touchMove',[up])}else await K.down('KeyW')
    }
    await run(hold?.33:.27,fps);
    const sprint=await ev(()=>G.P.sprint);
    if(PIC&&device==='touch'&&fps===30&&!gap&&['turn','queue','sweep'].includes(name))
     await r.shot([BASE?'old':'new',w,name].join('-'));
    if(hold){
     if(touch){if(name==='sweep')await T('touchMove',[up,A]);await T('touchEnd',[])}
     else{if(name==='sweep')await K.press('KeyJ');await K.up('Space');await K.up('KeyW')}
    }
    if(name==='live'){if(touch)await T('touchEnd',[]);else await K.up('KeyW')}
    await run(.12,fps);
    const out=await ev(({dir,live})=>{
     const q=G.P,f=events[0];
     return {ev:f?.ev||'-',angle:f?Math.abs(angDiff(live?PI:dir,f.dir))*180/PI:0,at:f?.at||0,
      dx:f?q.x-f.x:0,dz:f?q.z-f.z:0,n:events.length,m:moves.join('/')||'-',cost:f?.cost||0,inv:f?.inv||0,st:q.stam}
    },{dir,live:name==='live'});
    const valid=hold?!out.n&&sprint&&(name==='run'?out.m==='-':out.m==='R'):
      name==='light'?!out.n&&out.m==='L':out.n===1&&out.angle<6&&out.ev===(center?'hop':'step')&&
      Math.abs(out.cost-(center?12:15))<.001&&Math.abs(out.inv-(center?.2:.3))<.001;
    const row=[w,device,fps,name,gap,+!!sprint,out.n,out.ev,out.angle.toFixed(2),out.at.toFixed(4),out.dx.toFixed(2),out.dz.toFixed(2),out.m,out.cost,out.inv,out.st.toFixed(2),valid?'ok':'FAIL'].join(' ');
    console.log(row);if(!valid)fail.push(row)
   }
  console.log('failed',fail.length);if(!BASE)assert.deepEqual(fail,[])
 }finally{await r.b.close()}
})();
