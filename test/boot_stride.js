// GPU=1 node test/boot_stride.js   A foot in midair should not slap flat when the stride wraps.
const {start}=require('./n'),assert=require('node:assert/strict');
function stride(){
  const p=G.P,r=p.rig,M=G.run,R=G.render,read=G.readInput;
  for(const a of [...G.actors])if(a!==p)a.remove();
  M.foes=[];M.tick=()=>{};G.setLock(null);G.sv.auto=false;
  const rows=[];
  let run=false;
  G.render=()=>{};G.readInput=()=>{p.mx=0;p.mz=+run;p.faceT=0;p.sprint=run};
  try{
    for(const hz of [20,24,30,60,90])for(const phase of [.14,.32,.61,.82]){
      run=false;p.reset(-35.5,1,58.5,0);r.breath=0;G.snapCam();
      for(let i=0;i<hz*.8;i++)G.frame(1/hz);
      r.ph=phase;run=true;
      const prev=[];
      for(let i=1;i<=hz*.9;i++){
        G.frame(1/hz);
        for(let h=0;h<2;h++){
          const j=11+3*h,f=r.feet[h],a=r.world(j,0,0,0,V3()),lead=r.world(j,0,0,.2,V3()).y-a.y;
          const b=prev[h];
          // Follow the front of the shoe relative to its own ankle. Exclude ground contact.
          if(i>hz*.24&&f.dn&&!b.dn&&b.high>.2&&b.lead>0)rows.push({hz,phase,i,h,drop:b.lead-lead});
          prev[h]={dn:f.dn,lead,high:r.pos[j].y-r.d.ank}
        }
      }
    }
  }finally{G.render=R;G.readInput=read}
  return rows
}
(async()=>{
  const r=await start();
  try{
    for(const id of ['xun','shi','jiang','du','zhu']){
      await r.go(id,{tut:99,gate:true,bells:{quay:1,hub:1}});
      const rows=await r.ev(stride);
      assert.ok(rows.some(t=>t.hz<=30)&&rows.some(t=>t.hz>=60),id+' missing extended stride');
      for(const q of rows)assert.ok(q.drop<.03,id+' '+JSON.stringify(q));
      console.log(id,rows.length,'extended strides, max toe drop (cm)',(100*Math.max(...rows.map(q=>q.drop))).toFixed(2))
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
