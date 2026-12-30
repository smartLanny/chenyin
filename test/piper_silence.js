// GPU=1 PIC=1 node test/piper_silence.js — a fall should still name its cause and the lost voices.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start(),{go,ev,run}=r;
 try{
  for(const [id,i] of [['piper',0],['piper',1],['husk',0]]){
   await go('xun',{souls:321});await run(.7);
   const got=await ev(([id,i])=>{
    const p=G.P,a=new G.Actor(id,{x:p.x,y:p.y,z:p.z+2}),m=a.M.L[i];
    p.hp=1;p.inv=0;a.lm=m;p.hurt(300,20,a,0,-1,{source:m});
    const q=document.querySelector('#dead');
    return {dead:p.dead&&q.classList.contains('on'),cause:q.children[1].textContent,tip:q.querySelector('.tip').textContent,
     loss:q.querySelector('.ls').textContent,n:G.run.R.drop?.n,move:m.nm,name:a.name,logged:G.run.R.blows?.some(v=>v.n===a.name&&v.move===m.nm)||false,book:!!G.journal}
   },[id,i]);
   console.log(id,i,got);
   if(process.env.PIC){await run(.55);await r.shot(id+'-fall-'+i)}
   assert(got.dead&&got.cause.includes(got.name)&&got.cause.includes(got.move));
   assert(got.loss.includes('321'));assert.equal(got.n,321);
   assert.equal(!!got.tip,id!=='piper');
   if(got.book)assert.equal(got.logged,id!=='piper')
  }
  if(await ev(()=>!!G.journal)){
   for(const [id,i] of [['piper',0],['piper',1],['husk',0]]){
    await go('xun',{tut:99});await run(.5);
    const old=await ev(([id,i])=>{
     const R=G.run.R,move=G.MOVES[id].L[i].nm;
     R.blows=[{n:G.MONSTERS[id].n,move,tip:'old note',times:2,falls:1}];
     G.ui.journal(()=>{});
     return [document.querySelector('#jText').textContent,move,R.blows[0].tip,document.querySelector('#jInfo').textContent]
    },[id,i]);
    assert(old[0].includes(old[1]));
    assert.equal(old[0].includes('old note'),id!=='piper');
    assert.equal(old[2],'old note','keep the original record')
    assert.match(old[3],/2.*1/);
   }
   console.log('old journal entries keep their names and counts without advice for the piper')
  }
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
