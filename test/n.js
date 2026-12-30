// shared start: open the page, stop its own clock, step frames by hand. pictures go to tmp/
const{open,url}=require('./lib');const path=require('path');const TMP=path.join(__dirname,'../tmp');require('fs').mkdirSync(TMP,{recursive:true});
exports.start=async(o={})=>{const w=o.w||390,h=o.h||844,engine=o.engine||process.env.ENGINE||'chromium';const r=await open(process.env.PORT&&url(process.env.PORT),{viewport:{width:w,height:h},deviceScaleFactor:+process.env.DPR||o.dpr||1,engine,hasTouch:!o.desk,isMobile:!o.desk&&engine!=='firefox'});const p=r.p;
 try{
  await p.waitForFunction(()=>typeof G==='object'&&(G.ready===true||G.dead),null,{timeout:60000});
  await p.evaluate(d=>{if(!G.ready||G.dead)throw Error('game failed to start');G.manual=true;G.sv.diff=d},+(process.env.DIFF??2))
 }catch(e){await r.b.close();throw e}
 // Hold one finger down and optionally tap with a second. Only Chromium exposes real
 // multi-touch through Playwright. Elsewhere the stick uses pointer events and the tap is native.
 r.fingers=async()=>{
  const cdp=engine==='chromium'?await p.context().newCDPSession(p):null;
  let at;
  return (type,pts=[])=>{
   if(cdp)return cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
   if(pts.length===2)return p.touchscreen.tap(pts[1].x,pts[1].y);
   if(pts.length)at=pts[0];
   const event={touchStart:'pointerdown',touchMove:'pointermove',touchEnd:'pointerup'}[type];
   return p.locator('#touch').dispatchEvent(event,{pointerType:'touch',pointerId:at.id,clientX:at.x,clientY:at.y,buttons:pts.length})
  }
 };
 r.ev=(f,a)=>p.evaluate(f,a);r.shot=async f=>{await p.evaluate(n=>{for(let i=0;i<(G.taa&&G.taa.on?n:1);i++)G.render()},+process.env.AAN||4);await p.screenshot({path:path.join(TMP,f+'.jpg'),type:'jpeg',quality:88})};
 r.run=(sec,fps=30)=>p.evaluate(([n,dt])=>{const R=G.render;G.render=()=>{};try{for(let i=0;i<n;i++)G.frame(dt)}finally{G.render=R}for(const a of document.getAnimations())try{a.currentTime=(a.currentTime||0)+n*dt*1000}catch(e){}},[Math.round(sec*fps),1/fps]);
 r.go=async(id='xun',road={})=>{await p.evaluate(([id,road])=>{const R=G.newRoad(id);Object.assign(R,{intro:2},road);return G.ui.start(id)},[id,road])};
 r.grid=(names,cols,out)=>{const W=names.length;require('child_process').execSync(`cd '${TMP}' && ffmpeg -y -loglevel error ${names.map(x=>`-i ${x}.jpg`).join(' ')} ${W>1?`-filter_complex "${names.map((x,i)=>`[${i}]`).join('')}xstack=inputs=${W}:layout=${names.map((x,i)=>`${Array.from({length:i%cols},(_,q)=>'w0').join('+')||0}_${Array.from({length:Math.floor(i/cols)},()=>'h0').join('+')||0}`).join('|')}:fill=black"`:''} -q:v 3 ${out}.jpg`)};return r};
