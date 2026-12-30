// GPU=1 node test/boot_turn.js   Turn toward a nearby enemy on either side while standing still.
const {start}=require('./n'),assert=require('node:assert/strict');
function pivot(){
  const p=G.P,r=p.rig,M=G.run,R=G.render;
  for(const a of [...G.actors])if(a!==p)a.remove();
  G.setLock(null);G.sv.auto=false;M.foes=[];M.tick=()=>{};
  const x=-35.5,y=1,z=58.5,a=new G.Actor('husk',{x,y,z:z+3.4,yaw:Math.PI});
  a.ai={tg:null,tick(){},hitBy(){},notice(){},next(){}};
  const facing=j=>{
    const d=r.world(j,0,0,.2,V3()).sub(r.world(j,0,0,0,V3()));
    return Math.atan2(d.x,d.z)
  };
  const boots=()=>[facing(11),facing(14)],err=(a,b)=>Math.abs(angDiff(a,b)),out=[];
  G.render=()=>{};
  try{
    for(const hz of [20,24,30,60,90])for(const dir of [-1,1]){
      const angle=dir*(Math.PI-.03),ex=x+3.4*Math.sin(angle),ez=z+3.4*Math.cos(angle);
      G.setLock(null);p.reset(x,y,z,0);G.snapCam();
      a.reset(ex,G.ground(ex,ez,y,1,1)??y,ez,angle+Math.PI);a.act=true;
      for(let i=0;i<.85*hz;i++)G.frame(1/hz);
      const yaw=p.yaw,start=boots(),plant=(f,i)=>f.on&&f.t===1&&Math.abs(f.ly-r.d.ank)<.014;
      G.toggleLock();G.frame(1/hz);
      if(p.lock!==a)throw Error('lock missed');
      const turn=err(p.yaw,yaw),sweep=boots().map((b,i)=>err(b,start[i])).filter((_,i)=>plant(r.feet[i]));
      let twist=0;
      for(let j=0;j<hz;j++){
        for(const [i,b] of boots().entries())twist=Math.max(twist,err(b-p.yaw,start[i]-yaw));
        G.frame(1/hz)
      }
      const rest=Math.max(...boots().map((b,i)=>err(b-p.yaw,start[i]-yaw)));
      out.push({hz,dir,turn,sweep,twist,rest,aim:err(p.yaw,angle)})
    }
  }finally{G.render=R}
  return out
}
(async()=>{
  const r=await start();
  try{
    for(const id of ['xun','shi','jiang','du','zhu']){
      await r.go(id,{tut:99,gate:true,bells:{quay:1,hub:1}});
      const rows=await r.ev(pivot);
      for(const q of rows){
        const tag=id+' '+JSON.stringify(q);
        assert.ok(q.turn>.2&&q.aim<.001&&q.sweep.length,tag);
        assert.ok(q.sweep.every(a=>a<q.turn-.05),tag);
        assert.ok(q.twist<.42&&q.rest<.001,tag)
      }
      console.log(id,rows.length,'turns')
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
