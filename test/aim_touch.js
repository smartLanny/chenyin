// Real two-finger input. The piper is stationary on the market stairs or on the flat in front of them.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({engine:'chromium'}),{p,ev,go,run}=r,cdp=await p.context().newCDPSession(p);
 const T=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps.map(([x,y,id])=>({x,y,id}))});
 const at=async sel=>{const b=await p.locator('#'+sel).boundingBox();return[b.x+b.width/2,b.y+b.height/2]};
 const fail=[];
 try{
  for(const [id,btn,far] of [['zhu','kA',15],['jiang','kS',11]]){
   await go(id,{tut:99,gate:true,bells:{quay:1},bell:'quay'});await run(.4);
   await ev(()=>{
    for(const a of [...G.actors])if(a.mon)a.remove();
    G.sv.auto=false;G.run.foes=[];G.run.tick=()=>{};
    const dummy=()=>{const a=new G.Actor('piper',{x:0,y:2,z:42});a.act=true;
     a.ai={tg:G.P,tick(){},hitBy(){},notice(){},next(){}};return a};
    window.focused=dummy();window.flank=dummy();window.which=t=>t===focused?'A':t===flank?'B':'-'
   });
   for(const [w,h]of[[390,844],[844,390]]){
    await p.setViewportSize({width:w,height:h});await ev(()=>{G.ui.fit();G.resize()});await run(.1,60);
    for(const name of ['level','up','down','cycle']){
     const cycle=name==='cycle',d=far+(cycle?.2:.7),z=32.6,rev=name==='down';
     const pos=name==='up'?[z+d,z]:rev?[z,z+d]:[51.2,51.2-d];
     const hp=await ev(({pos:[z,a],rev,cycle})=>{
      G.keyIn.clear();G.clearActions();G.setLock(null);const y=z=>G.ground(0,z,2,4,4);
      G.P.reset(0,y(z),z,rev?0:PI);focused.reset(0,y(a),a,rev?PI:0);
      flank.reset(2.6,2,cycle?43.2:52,0);flank.still=!cycle;G.snapCam();return [focused.hp,flank.hp]
     },{pos,rev,cycle});await run(.25,60);
     await p.touchscreen.tap(...await at('kL'));await run(.32,60);
     const from=await ev(()=>which(G.P.lock));
     if(cycle){
      await T('touchStart',[[w*.74,h*.4,3]]);await T('touchMove',[[w*.74-105,h*.4,3]]);
      await T('touchEnd',[]);await run(.4,60)
     }
     const x=75,y=h-90,walk=[x+(rev?-52:57),y,1];
     await T('touchStart',[[x,y,1]]);await T('touchMove',[walk]);await run(.15,60);
     const pre=await ev(()=>{const q=G.P,a=focused;return {to:which(q.lock),show:document.getElementById('lock').style.opacity==='1',
      dy:a.y-q.y,d:hyp(a.x-q.x,a.z-q.z),move:hyp(q.mx,q.mz),covered:G.covered(q,a)}});
     await T('touchStart',[walk,[...await at(btn),2]]);await run(.05,60);await T('touchEnd',[]);await run(.27,60);
     const out=await ev(()=>{const q=G.P,a=focused,s=G.shots.find(s=>s.by===q);
      return {line:Math.abs(angDiff(Math.atan2(a.x-q.x,a.z-q.z),s?.a??q.yaw))*180/PI,tg:which(q.tg),home:which(s?.tg)}});
     if(process.env.PIC&&['level','cycle'].includes(name))await r.shot([process.env.BASE?'old':'new',w,'touch',id,name].join('-'));
     await run(1.3,60);
     const dmg=await ev(hp=>[hp[0]-focused.hp,hp[1]-flank.hp],hp);
     const ok=pre.to==='A'&&from===(cycle?'B':'A')&&pre.show&&!pre.covered&&pre.move>.2&&out.line<3&&dmg[0]>0&&!dmg[1]&&
       (cycle||out.tg==='-'&&out.home==='-');
     const line=[w,id,name,from+'>'+pre.to,pre.d.toFixed(2),pre.dy.toFixed(2),pre.move.toFixed(2),+pre.covered,+pre.show,out.line.toFixed(2),out.tg,out.home,...dmg,ok?'ok':'FAIL'].join(' ');
     console.log(line);if(!ok)fail.push(line)
    }
   }
  }
  console.log('failed',fail.length);if(!process.env.BASE)assert.deepEqual(fail,[])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
