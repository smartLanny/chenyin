// PIC=1 node test/captions.js   A greeting, a late place name and a pickup share one sight line.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {p,b,ev,go,run,shot}=await start();
 const read=()=>ev(()=>['place','toast'].map(k=>document.querySelector('#'+k+'.on')?.textContent||''));
 try{
  for(const [width,height] of [[390,844],[844,390],[568,320],[320,568],[1280,720]]){
   await p.setViewportSize({width,height});await ev(()=>{G.ui.fit();G.resize();Math.random=RNG(7)});
   await go('xun',{bell:'quay',bells:{quay:1},tut:99,at:{x:-2.9,y:1,z:93.3,a:Math.PI+.12,h:112,b:3,r:83}});
   await run(.55);const first=await read();
   await run(.8);const hello=await read();
   console.log(width,height,first,hello);
   if(process.env.PIC)await shot('greeting-'+width);
   assert.deepEqual(first,['义庄','']);assert.deepEqual(hello,['','灯下有人答了一声：「在。」']);
   // Visit while another line is still visible. Exploration and presentation have different clocks.
   await ev(()=>{
    const m=G.run,k=m.placeArea;m.seen.delete(k);delete m.R.sa[k];m.placeArea=null;G.ui.toast('走吧')
   });
   await run(.65);
   assert.deepEqual(await read(),['','走吧']);
   assert.deepEqual(await ev(()=>{const m=G.run;return [m.R.sa[m.placeArea],m.seen.has(m.placeArea)]}),[1,false]);
   await run(3);await p.waitForSelector('#toast.on',{state:'detached',timeout:2500});await run(.6);
   assert.deepEqual(await read(),['义庄','']);
   assert.ok(await ev(()=>G.run.seen.has(G.run.placeArea)));
   await ev(()=>G.ui.item({id:'test',n:'拾取',d:'回礼'}));assert.equal((await read())[0],'');
   await run(4.2);assert.deepEqual(await read(),['','']);
   await ev(()=>{G.ui.place('风箱坊');G.ui.hud(true)});assert.deepEqual(await read(),['',''])
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
