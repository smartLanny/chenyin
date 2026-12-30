// node test/sound.js. Real Web Audio in Chrome, with a silent two-channel meter before the speakers.
const assert=require('node:assert/strict'),{start}=require('./n');
function probe(){
  const z=window.sound={sources:0,osc:0,takes:0,pans:[],decodes:0,failed:0,busy:0,high:0,active:0,max:0};
  const connect=AudioNode.prototype.connect,decode=AudioContext.prototype.decodeAudioData,clips=new WeakSet(),panners=new WeakSet();
  AudioNode.prototype.connect=function(out,...rest){
    const c=this.context;
    if(this instanceof StereoPannerNode&&!panners.has(this)){panners.add(this);z.pans.push(this.pan.value)}
    if(out===c.destination){
      if(z.split?.context!==c){
        const mute=c.createGain();mute.gain.value=0;connect.call(mute,out);
        // Match a stereo destination's speaker mixing before inspecting each channel separately.
        z.input=c.createGain();z.input.channelCountMode='explicit';z.input.channelCount=2;
        z.split=c.createChannelSplitter(2);connect.call(z.input,z.split);
        z.meters=[0,1].map(i=>{const a=c.createAnalyser();a.fftSize=4096;connect.call(z.split,a,i);connect.call(a,mute);return a});
      }
      return connect.call(this,z.input,...rest)
    }
    return connect.call(this,out,...rest)
  };
  AudioContext.prototype.decodeAudioData=function(data,...rest){
    z.decodes++;z.high=Math.max(++z.busy,z.high);
    const result=decode.call(this,data,...rest);
    result.then(b=>{z.busy--;clips.add(b)},()=>{z.busy--;z.failed++});
    return result
  };
  for(const T of [AudioBufferSourceNode,OscillatorNode]){
    const raw=T.prototype.start;
    T.prototype.start=function(...args){
      z.sources++;if(this instanceof OscillatorNode)z.osc++;
      if(clips.has(this.buffer)){
        z.takes++;z.max=Math.max(++z.active,z.max);this.addEventListener('ended',()=>z.active--);
        z.last={buffer:this.buffer,delay:args[0]-this.context.currentTime}
      }
      return raw.apply(this,args)
    };
  }
  z.signal=()=>{
    let sum=0,peak=0,n=0;
    for(const a of z.meters){const v=new Float32Array(a.fftSize);a.getFloatTimeDomainData(v);
      for(const x of v){sum+=x*x;n++;peak=Math.max(peak,Math.abs(x))}}
    return {rms:Math.sqrt(sum/n),peak}
  };
  z.count=f=>{const a=z.sources,b=z.takes;f();return [z.sources-a,z.takes-b]};
  z.enemy=(x=0)=>({x:G.focus.x+x,y:G.focus.y,z:G.focus.z,id:'husk',s:1,mon:1,def:{}});
  z.hit=()=>G.sfx.hit(z.enemy(),38,50);
  z.swing=a=>G.sfx.wind(a,{wu:.25,d:38,p:50,ac:.12});
  // Headless tabs stay visible when another tab is opened. Dispatch the real page handlers explicitly.
  z.hidden=on=>{if(on)Object.defineProperty(document,'hidden',{value:true,configurable:true});else delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'))};
}
(async()=>{
  const r=await start(),{p,ev}=r;
  const knob=(id,n)=>p.locator('#v'+id).fill(String(n)),state=s=>p.waitForFunction(s=>G.audio.ac?.state===s,s,{timeout:5000});
  const after=async(sec=.17)=>{const end=await ev(d=>G.audio.ac.currentTime+d,sec);await p.waitForFunction(t=>G.audio.ac.currentTime>=t,end,{timeout:5000});return ev(()=>sound.signal())};
  const quiet=async label=>{const {peak}=await after();assert.equal(peak,0,label+' peak '+peak)};
  const ready=()=>p.waitForFunction(()=>G.ready&&!!G.SFXB,null,{timeout:60000});
  const play=async()=>{await p.locator('[data-a=set]').click();await state('running')};
  try{
    await p.addInitScript(probe);await ev(probe);await ready();
    // Open the real controls before the first user gesture and simulate a delayed recording pack.
    await ev(()=>{sound.pack=G.SFXB;G.SFXB=null;G.ui.settings(G.ui.title)});
    await knob('M',0);await knob('S',0);assert.equal(await ev(()=>G.audio.on),false);
    await p.locator('[data-b]').click();await state('running');await quiet('both sliders at zero on first start');
    await play();await knob('S',90);
    const pre=await ev(()=>sound.count(sound.hit));assert.ok(pre[0]>0&&!pre[1]);
    await ev(async()=>{
      // Two broken entries in memory only. The light variants still decode successfully.
      G.SFXB={...sound.pack,hit_heavy:['AA=='],swing_heavy:['AA==']};sound.pack=null;
      const a=G.audio.bank();G.audio.start();await a
    });
    const partial=await ev(()=>({failed:sound.failed,hit:sound.count(sound.hit),swing:sound.count(()=>sound.swing(sound.enemy()))}));
    assert.equal(partial.failed,2);
    for(const [started,recorded] of [partial.hit,partial.swing])assert.ok(started>0&&!recorded,'missing heavy takes need the original fallback');
    await knob('M',61);await knob('S',37);
    await ev(()=>addEventListener('pagehide',e=>{sessionStorage.soundHidden=JSON.stringify([e.isTrusted,G.audio.audible()])}));
    await p.reload();await ready();
    assert.deepEqual(await ev(()=>JSON.parse(sessionStorage.soundHidden)),[true,false]);
    assert.deepEqual(await ev(()=>{G.manual=true;return [G.audio.vm,G.audio.vs,G.audio.on]}),[.61,.37,false]);
    const pack=await ev(()=>[Object.keys(G.SFXB).length,Object.values(G.SFXB).flat().length]);
    await play();await ev(()=>G.audio.bank());
    const stats=await ev(()=>[G.audio.nBank,sound.decodes,sound.high,sound.failed]);
    assert.deepEqual(stats.slice(0,2),pack);assert.ok(stats[2]<=3);assert.equal(stats[3],0);
    await knob('M',0);await knob('S',100);await after(.05);
    const decoded=await ev(()=>{const a=sound.enemy(7),left=sound.enemy(-7);sound.pans=[];
      const hit=sound.count(sound.hit),right=sound.count(()=>G.sfx.gun(a)),l=sound.count(()=>G.sfx.gun(left)),far=sound.count(()=>G.sfx.gun(sound.enemy(34)));
      const swing=sound.count(()=>sound.swing(a)),delay=sound.last.delay;G.sfx.cut(a);
      sound.natural=sound.enemy();sound.swing(sound.natural);
      return {hit,right,l,far,swing,delay,pan:sound.pans}
    });
    for(const k of ['hit','right','l','swing'])assert.deepEqual(decoded[k],[1,1],k);
    assert.deepEqual(decoded.far,[0,0]);assert.deepEqual(decoded.pan,[.5,-.5,.5]);assert.ok(Math.abs(decoded.delay-.18)<.012);
    await ev(()=>G.sfx.bell());assert.ok((await after(.08)).rms>.001);
    await knob('S',0);await quiet('mid-bell mute including reverb');
    assert.deepEqual(await ev(()=>sound.count(()=>{G.sfx.die({id:'xun',isP:true});G.sfx.die({boss:true,def:{}});G.fengSnd.thunder(G.focus)})),[0,0]);
    await quiet('muted deaths');
    await knob('S',100);await ev(()=>G.fengSnd.thunder(G.focus));assert.ok((await after(.09)).rms>.001);
    await knob('S',0);await quiet('mid-thunder mute');
    // Keep the two sliders independent, including a tail already playing on the other bus.
    await knob('M',80);await ev(()=>G.audio.tick());assert.ok((await after(.19)).rms>.00001);
    await knob('M',0);await quiet('music and its reverb');
    await p.waitForFunction(()=>!sound.natural._sw,null,{timeout:3000});
    console.log('fallback, complete pack, parallel decodes, stereo',partial,stats,decoded.pan);
    // Chrome permits closing the context. The next gesture should reuse the decoded takes.
    await ev(async()=>{await G.audio.ac.close();await G.audio.suspend();await G.audio.resume()});
    await p.locator('[data-b]').click();await state('running');await quiet('replacement context');
    await play();await knob('S',100);await after(.04);
    assert.ok(await ev(()=>sound.count(()=>G.fengSnd.thunder(G.focus))[0]>0),'thunder after context restart');
    const stress=[];
    for(const what of ['gun','die','mixed']){
      const burst=await ev(async k=>{
        const a=sound.enemy(),kinds=['gun','parry','die','block','hit'];if(k==='gun')a.isP=true;
        const t=G.audio.ac.currentTime,n=sound.count(()=>{for(let i=0;i<65;i++)G.sfx[k==='mixed'?kinds[i%5]:k](a,24,13)});
        const elapsed=G.audio.ac.currentTime-t;
        let peak=0;const end=G.audio.ac.currentTime+.45;
        while(G.audio.ac.currentTime<end){peak=Math.max(peak,sound.signal().peak);await new Promise(r=>setTimeout(r,24))}
        return {k,n,peak,elapsed}
      },what);
      // A slow CI process can span more than one 12 ms interval.
      const bound=4*(1+Math.floor((burst.elapsed+1e-6)/.012));
      assert.ok(burst.n[1]>=4&&burst.n[1]<=bound*(what==='mixed'?5:1)&&burst.n[1]<65);
      assert.ok(burst.peak>.02&&burst.peak<.991,JSON.stringify(burst));stress.push(burst)
    }
    assert.equal(await ev(()=>sound.decodes),pack[1]);console.log('simultaneous copies, two-channel peak',stress);
    await knob('S',37);await r.go('xun',{tut:99,gate:true,bells:{quay:1}});await r.run(.15);
    const pauses=await ev(()=>{const a=G.P;G.sfx.gather(a);const first=G.sfx._g;G.sfx.hush(a);
      const cleared=!G.sfx._g;G.sfx.gather(a);return [!!first?.s,cleared,!!G.sfx._g?.s]});
    assert.deepEqual(pauses,[true,true,true]);
    await p.waitForFunction(()=>!G.sfx._g,null,{timeout:3000});
    assert.ok(await ev(()=>G.P.heavy()&&G.P.state==='charge'&&!!G.sfx._g));
    await p.locator('#bPause').click();await r.run(.06);
    assert.ok(await ev(()=>G.paused&&G.audio.audible()&&!G.sfx._g));
    await p.locator('#scr [data-c]').click();assert.ok(await ev(()=>!G.paused));
    await ev(()=>sound.hidden(true));await state('suspended');
    const saved=await ev(()=>[G.paused,G.audio.ac.currentTime]);
    assert.equal(saved[0],true);
    assert.deepEqual(await ev(()=>sound.count(()=>{G.audio.start();G.sfx.die(G.P);G.fengSnd.thunder(G.P)})),[0,0]);
    await p.waitForTimeout(110);assert.equal(await ev(()=>G.audio.ac.currentTime),saved[1]);
    await ev(()=>sound.hidden(false));await state('running');
    assert.deepEqual(await ev(()=>[G.paused,G.audio.vm,G.audio.vs]),[true,0,.37]);
    await ev(()=>{for(let i=0;i<4;i++){sound.hidden(true);sound.hidden(false)}});
    await after(.17);assert.ok(await ev(()=>G.audio.audible()));
    await ev(()=>{dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));G.audio.start()});await state('suspended');
    await ev(()=>{dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))});await state('running');
    await p.locator('#scr [data-c]').click();await r.run(.12);
    assert.deepEqual(await ev(()=>[G.paused,G.audio.vs,sound.count(()=>G.sfx.gun(G.P))]),[false,.37,[1,1]]);
    await ev(()=>{document.querySelector('#c').dispatchEvent(new Event('webglcontextlost',{cancelable:true}));G.audio.start()});
    await state('suspended');await ev(()=>G.audio.resume());assert.ok(await ev(()=>G.dead&&!G.audio.audible()));
    console.log('PASS settings, delayed and partial decode, mute, pause, visibility, page restore, reload and context restart')
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
