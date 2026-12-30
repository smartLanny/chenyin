// All 47 entries. Use game control presses. The instructor sets up the duel in the same way as for a human.
const assert=require('node:assert/strict'),{start}=require('./n'),old=require('./saves/2026-12-twelve.json');
const fps=+(process.env.FPS||60),pics=!!process.env.PIC;
function attempt({fps,touch}){
  const {rush:S}=G.run,p=G.P,a=S.foe,k=G.keyIn,l=S.lesson;
  const w=1/fps,record=[],draw=G.render;
  const strike=key=>{k.press(key);k.rel(key)};
  let n=0,held=false,pressed=false,reply=false,last='',ti=-1,armed=false;
  const state=()=>[p.state,p.tag,p.ci,p.ln,p.form,a.state,G.paused,l.ready].join(' ');
  G.render=()=>{};
  try{
    for(let frame=0;frame<fps*8&&!G.paused;frame++){
      const t=frame*w;
      if(last!==state()){last=state();record.push([+t.toFixed(2),last,+p.t.toFixed(2),Math.round(p.z*10)/10])}
      if(!l.ready){
        if(l.back||l.reply&&p.id==='du'){
          const tip=document.querySelector('#drill p').textContent;
          if(p.finish===a&&document.querySelector('#kA.kill')&&!G.kb()&&!G.padActive?.()&&!tip.includes('亮起的键'))throw Error(p.id+' '+tip);
          if(l.back&&p.state==='exec'&&p.E.back&&!tip.includes('正在背刺'))throw Error(p.id+' '+tip)
        }
        if(l.back){if(!n++||frame%12===0)strike('a')}
        else if(l.formKey){if(!pressed){k.press('s');pressed=true}}
        else if(l.reply){
          if(!reply&&a.state==='atk'&&a.wt-a.t<(p.id==='du'?.32:.16)){
            if(p.id==='shi')k.press('s');else strike('s');reply=true
          }
          if(p.cnt>0||p.id==='du'&&a.state==='broken'&&reply){
            k.rel('s');if(t-ti>.1){strike('a');ti=t}
          }
        }else if(l.step){
          if(!pressed){if(touch)k.inp.mz=-1;else k.keys.KeyW=1;if(frame>2){strike('d');pressed=true}}
          if(p.state==='evade'){k.keys.KeyW=k.inp.mz=0;if(t-ti>.08){strike('a');ti=t}}
        }else if(l.run){
          if(touch){k.inp.mz=-1;if(frame===3)k.press('d')}
          else k.keys.KeyW=k.keys.ShiftLeft=1;
          if(p.sprint&&p.spT>0&&t>.55&&!pressed){if(touch)k.rel('d');strike('a');pressed=true}
        }else if(l.heavy||l.combo==='f'){
          if(!held){k.press('a');held=true}
          if(p.state==='charge'&&(p.cgL||l.heavy&&p.cg>.05))k.rel('a')
        }else if(l.branch){
          if(n<l.n&&!armed&&p.state==='free'||n<l.n&&p.tag==='L'&&p.ln>=n&&t-ti>.13){
            strike('a');n++;ti=t;armed=true
          }
          if(!held&&p.ln===l.n&&p.tag==='L'){k.press('a');held=true}
          if(held&&p.tag==='K')k.rel('a')
        }else if(t-ti>.21){strike('a');ti=t}
      }
      G.frame(w)
    }
    return {ok:!!(G.paused&&l.ready&&S.learned.has(l.i)),name:l.name,hits:S.hits,detail:record.slice(0,18)}
  }finally{k.clear();G.render=draw}
}
(async()=>{
  const r=await start({engine:process.env.ENGINE,...(process.env.WIDE?{w:844,h:390}:{})}),{ev,p,run}=r,faults=[],miss=[];
  p.on('pageerror',e=>faults.push(e.message));
  const click=s=>ev(s=>{const b=document.querySelector('#scr '+s);if(!b)throw Error('no '+s+' on '+document.querySelector('#scr').innerText);b.click()},s);
  const shot=async name=>{if(pics){await run(.2);await r.shot('form-'+(process.env.WIDE?'wide-':'')+name)}};
  const save=()=>ev(()=>{const {road,rush,cur}=JSON.parse(localStorage.getItem('chenyin.save.v2'));return {road,rush,cur}});
  try{
    await ev(v=>{Object.assign(G.sv,v);G.save();G.ui.title()},old);
    const pre=await save();await click('[data-a=sel]');
    let total=0;
    for(const id of process.argv.length>2?process.argv.slice(2):['xun','shi','jiang','zhu','du']){
      await click('[data-f='+id+']');await click('[data-v]');await shot(id+'-list');
      const n=await ev('document.querySelectorAll("[data-learn]").length');
      assert.equal(n,await ev(id=>G.MLIST[id].length,id));assert.ok(n>=9);
      for(let i=0;i<n;i++){
        await click('[data-learn="'+i+'"]');await p.waitForFunction('!G.lost && G.mode==="game" && G.run?.rush?.lesson',null,{timeout:60000});
        await run(.18,fps);
        assert.deepEqual(await ev(()=>[G.P.id,G.run.rush.lesson.i,G.run.rush.lesson.ready]),[id,i,false]);
        if(id==='du'&&[1,4,7].includes(i))await shot(id+'-'+i);
        const result=await ev(attempt,{fps,touch:!!process.env.TOUCH});total++;
        if(!result.ok){
          miss.push(id+'-'+i);console.log('miss',id,i,JSON.stringify(result));await shot('bad-'+id+'-'+i);
          await ev(()=>G.ui.pause());await click('[data-v]')
        }else{
          if(id==='du'&&i===4)await shot('done');
          await click('[data-book]');
          assert.equal(await ev(i=>document.querySelectorAll('[data-learn]')[i].classList.contains('done'),i),true)
        }
      }
      if(id==='du')await shot('marked');
      const count=await ev("G.run.rush.learned.size");console.log(id,count,'/',n);
      await click('[data-b]');if(await ev('!!document.querySelector("[data-repeat]")'))await click('[data-b]');else await click('[data-q]');
      await run(.16);assert.deepEqual(await save(),pre)
    }
    assert.deepEqual(miss,[]);assert.deepEqual(faults,[]);console.log('ok',total,'moves at',fps,'Hz')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
