// Real adjustment code, deterministic frame-time sequences. Do not let one long frame hide the next fifty.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({dpr:2}),{ev}=r;
 try{
  await r.go('xun',{tut:99});await r.run(.2);
  const cases=await ev(()=>{
   const size=G.setSize,A=G.adaptS,hot=G.inFight;
   G.setSize=()=>{};
   const out={};
   const test=(name,initial,ms,n=360,quality=0,fight=false)=>{
     Object.assign(A,{w:[],skip:90,md:'',good:0,since:99,hold:0,from:0,n:0,far:0,slow:0,cap:0,back:0});
     G.inFight=()=>fight;G.sv.ql=initial;G.sv.q=quality;G.applyQ();
     const trace=[[0,G.level()]];let t=0;
     for(let i=1;i<=n;i++){
       const d=ms(i,G.level());t+=d;G.adapt(Math.min(d,100));
       if(trace.at(-1)[1]!==G.level())trace.push([+(t/1000).toFixed(2),G.level()])
     }
     out[name]=trace
   };
   try{
     test('slow bursty',1,i=>[50,100,67,50,83,50,100,67][i%8]);
     test('persistent 25 fps with a long frame',1,i=>i%17?40:132);
     test('real 20 fps',0,()=>50);
     test('isolated loads',1,i=>i%41?16.666:220,1500);
     test('startup',1,i=>i<21?110:i%9===0?60:16.66,1400);
     test('steady 30 Hz',1,()=>33.333,1500);
     test('steady 50 Hz',2,()=>20,1500);
     test('combat',2,()=>16.667,1500,0,true);
     test('heat',0,(i,l)=>i<601?16.667:l<3?i%30?35:100:16.667,1020);
     test('high',1,()=>90,210,1);test('low',1,()=>16,1600,2);
   }finally{G.inFight=hot;G.setSize=size}
   return out
  });
  for(const [k,v]of Object.entries(cases))console.log(k,JSON.stringify(v));
  const end=k=>cases[k].at(-1)[1];
  for(const k of ['slow bursty','persistent 25 fps with a long frame','real 20 fps'])assert.equal(end(k),4,k);
  assert(cases['slow bursty'][1][0]<2.3);
  for(const k of ['isolated loads','startup','steady 50 Hz'])assert.equal(end(k),0,k);
  assert(cases.startup.every(([,q])=>q<=1));assert.equal(end('combat'),2);
  assert.equal(end('steady 30 Hz'),1);assert(end('heat')>=3);
  assert.deepEqual(cases.high,[[0,0]]);assert.deepEqual(cases.low,[[0,4]])
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
