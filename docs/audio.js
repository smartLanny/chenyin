// All sound is synthesised here: organ stops, fork tones, drums, wind, and a score that follows the match
'use strict';
{
let ac=null,master,mus,sfx,mix,fxMix,mRev,sRev,noiseB,wOrg,wPrin,wReed,windG,windF;const S=G.sfx={};const A=G.audio={on:false,vm:.8,vs:.9};
const mtof=m=>440*Math.pow(2,(m-69)/12);
let away=false;
const hidden=()=>away||document.hidden||G.dead;
// Always queue the matching resume. A quick tab switch can return before suspend() settles.
A.suspend=async()=>{if(ac&&ac.state!=='closed')try{await ac.suspend()}catch(e){}};
A.resume=async()=>{if(ac&&!hidden()&&ac.state!=='closed')try{await ac.resume()}catch(e){}};
addEventListener('pagehide',()=>{away=true;A.suspend()});
addEventListener('pageshow',()=>{away=false;A.resume()});
A.audible=()=>A.on&&A.vs>0&&ac.state==='running'&&!hidden();
A.start=function(){if(hidden())return;if(ac&&ac.state!=='closed'){if(ac.state!=='running')A.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;A.on=false;try{ac=A.ac=new C({latencyHint:'interactive'})}catch(e){return}
  for(const k in last)delete last[k];for(const k in bursts)delete bursts[k];S._g=null;
  master=ac.createGain();const cp=ac.createDynamicsCompressor();cp.threshold.value=-9;cp.knee.value=8;cp.ratio.value=6;cp.attack.value=.002;cp.release.value=.16;master.connect(cp);
  // A compressor can overshoot. Leave signals below .90 alone, then round peaks towards .99.
  const headroom=ac.createGain(),limit=ac.createWaveShaper(),curve=new Float32Array(2049);
  headroom.gain.value=.5;
  for(let i=0;i<curve.length;i++){const x=i/512-2,u=Math.abs(x);curve[i]=u<.9?x:Math.sign(x)*(.9+.09*Math.tanh((u-.9)/.09))}
  limit.curve=curve;cp.connect(headroom);headroom.connect(limit);limit.connect(ac.destination);
  const sr=ac.sampleRate,n=sr*3.1|0,ir=ac.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const t=i/n;const k=.55-.5*t;lp+=((Math.random()*2-1)-lp)*k;d[i]=lp*Math.pow(1-t,2.6)*(i<sr*.012?i/(sr*.012):1)*.55}}
  // Separate returns let either slider silence the whole tail. Share the room and preserve the default balance.
  const gain=(v,out)=>{const g=ac.createGain();g.gain.value=v;g.connect(out);return g};
  const room=(out,base)=>{const rev=ac.createConvolver();rev.buffer=ir;rev.connect(gain(.9/base,out));return rev};
  mix=gain(A.vm,master);fxMix=gain(A.vs,master);
  mus=gain(.62,mix);sfx=gain(.95,fxMix);mRev=room(mix,.8);sRev=room(fxMix,.9);
  // Feng already has its own compressor at the original .9 input level. Only share the final peak control.
  A.effects=gain(A.vs/.9,headroom);
  noiseB=ac.createBuffer(1,sr*2,sr);const nd=noiseB.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const pw=a=>ac.createPeriodicWave(new Float32Array(a.length+1),new Float32Array([0,...a]));wOrg=pw([1,.55,.12,.3,.02,.08,.01,.16]);wPrin=pw([1,.7,.45,.38,.2,.16,.1,.12,.06,.05,.03,.04]);wReed=pw([.7,.8,.9,.75,.6,.5,.42,.3,.25,.2,.15,.12,.1,.07,.05]);
  // wind bed
  const w=ac.createBufferSource();w.buffer=noiseB;w.loop=true;windF=ac.createBiquadFilter();windF.type='bandpass';windF.frequency.value=340;windF.Q.value=1.4;windG=gain(.05/.9,fxMix);w.connect(windF);windF.connect(windG);w.start();
  A.on=true;A.next=ac.currentTime+.1;A.step=0;if(ac.state!=='running')A.resume();A.bank()};
A.vol=()=>{if(!A.on)return;const t=ac.currentTime;
  const slide=(p,v)=>{if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{const a=p.value;p.cancelScheduledValues(t);p.setValueAtTime(a,t)}p.linearRampToValueAtTime(v,t+.01)};
  slide(mix.gain,A.vm);slide(fxMix.gain,A.vs);slide(A.effects.gain,A.vs/.9)};
const env=(g,t,a,p,d,s=0,r=0)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);if(s){g.gain.setTargetAtTime(p*s,t+a,d/3);g.gain.setTargetAtTime(.0001,t+a+r,.09)}else g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
const osc=(type,f,t,dur,out)=>{const o=ac.createOscillator();if(typeof type==='string')o.type=type;else o.setPeriodicWave(type);o.frequency.setValueAtTime(Math.min(f,16000),t);if(f<16000)o.connect(out);o.start(t);o.stop(t+dur);return o};
const send=(node,bus,wet,pan=0)=>{let n=node;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=clamp(pan,-1,1);node.connect(p);n=p}n.connect(bus);if(wet){const w=ac.createGain();w.gain.value=wet;n.connect(w);w.connect(bus===mus?mRev:sRev)}};
// ---- instruments
const organ=(m,t,dur,v=.06,w=wOrg,o={})=>{const g=ac.createGain();const a=o.a??.07;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,dur-.06));g.gain.linearRampToValueAtTime(.0001,t+dur+.16);const f=mtof(m);const x=osc(w,f*(1+.0011),t,dur+.2,g),y=osc(w,f*(1-.0013),t,dur+.2,g);if(o.gl){for(const q of[x,y]){q.frequency.setValueAtTime(f*o.gl,t);q.frequency.exponentialRampToValueAtTime(f,t+.5)}}send(g,o.bus||mus,o.wet??.5,o.pan||0);
  if(o.chiff!==0){const n=ac.createBufferSource();n.buffer=noiseB;const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=Math.min(6000,f*3.2);b.Q.value=2;const ng=ac.createGain();env(ng,t,.004,v*.5,.06);n.connect(b);b.connect(ng);ng.connect(o.bus||mus);n.start(t,Math.random());n.stop(t+.09)}};
const fork=(m,t,v=.1,d=2.4,o={})=>{const f=mtof(m);for(const[r,k,q]of[[1,1,1],[2.01,.22,.5],[5.4,.13,.16]]){const g=ac.createGain();env(g,t,.003,v*k,d*q);osc('sine',f*r,t,d*q+.05,g);send(g,o.bus||mus,(o.wet??.5),o.pan||0)}};
const pluck=(m,t,v=.08,d=.5,o={})=>{const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(mtof(m)*9,t);f.frequency.exponentialRampToValueAtTime(mtof(m)*1.4,t+d*.6);const g=ac.createGain();env(g,t,.003,v,d);osc('sawtooth',mtof(m),t,d+.05,f);osc('triangle',mtof(m)*1.004,t,d+.05,f);f.connect(g);send(g,o.bus||mus,o.wet??.3,o.pan||0)};
const drum=(t,v=.5,f=70,d=.32,o={})=>{const g=ac.createGain();env(g,t,.002,v,d);const q=osc('sine',f*2.3,t,d+.05,g);q.frequency.exponentialRampToValueAtTime(f,t+.05);send(g,o.bus||mus,o.wet??.22,o.pan||0);noise(t,v*.3,.05,o.nf||900,1,{bus:o.bus||mus,wet:.1,pan:o.pan})};
const noise=(t,v,d,f,q=1,o={})=>{const n=ac.createBufferSource();n.buffer=noiseB;const b=ac.createBiquadFilter();b.type=o.type||'bandpass';b.frequency.setValueAtTime(f,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+d);b.Q.value=q;const g=ac.createGain();env(g,t,o.a||.003,v,d);n.connect(b);b.connect(g);send(g,o.bus||sfx,o.wet||0,o.pan||0);n.start(t,Math.random()*1.5);n.stop(t+d+(o.a||0)+.05)};
// ---- score. D minor colour, one theme that every section reuses
const TH=[[69,2],[74,1],[72,1],[69,2],[67,1],[65,1],[67,4],[65,2],[69,1],[67,1],[64,2],[62,2],[62,4],[69,2],[74,1],[77,1],[76,2],[74,1],[72,1],[74,4],[70,1],[69,1],[67,1],[65,1],[64,2],[61,2],[62,4]];
const CH=[[50,57,62,65],[46,58,62,65],[43,55,58,62],[45,57,61,64],[50,57,62,65],[53,57,60,65],[48,55,60,64],[50,57,62,65]];
const MEL=[];{let b=0;for(const[m,l]of TH){MEL.push([b,m,l]);b+=l}MEL.len=b}
let sec='title',bar=0;A.section=s=>{if(sec!==s){if(sec==='boss'&&s!=='su'&&A.hush)A.hush(0);sec=s;A.step=Math.ceil(A.step/16)*16;A.t0=G.time}};
const TEMPO={title:58,hunt:62,ev:84,boss:116,tide:100,su:76,result:66,off:60,solo:52};
function seqStep(i,t,sp){ // i counts sixteenths, sp = seconds per sixteenth
  const beat=i/4,b4=Math.floor(i/16),c=CH[b4%8],on=i%16,mb=beat%MEL.len;const mel=(off=0)=>i%4===0||i%2===0?MEL.find(n=>n[0]===mb):null;const n=i%4===0?mel():null;const bt=sp*4;const hot=G.run&&G.P&&!G.P.dead&&G.inFight();
  if(sec==='title'){if(on===0){organ(c[0]-12,t,bt*4,.075,wOrg,{a:.4});for(const m of c.slice(1))organ(m,t,bt*4,.028,wOrg,{a:.5,wet:.7,chiff:0})}if(n)organ(n[1],t,n[2]*bt*.98,.05,wPrin,{a:.05,wet:.8});if(on===8)fork(c[2]+24,t,.03,3)}
  else if(sec==='hunt'){if(on===0&&b4%2===0)organ(c[0]-12,t,bt*7.6,.05,wOrg,{a:1.2,chiff:0});if(n&&(b4%4<2||hot))fork(n[1]+12,t,.05,2.6,{wet:.8,pan:Math.sin(i)*.4});if(hot){if(i%4===0)drum(t,.16,58,.24);if(i%8===6)drum(t,.1,86,.14)}else if(on===0)drum(t,.12,48,.6)}
  else if(sec==='ev'){if(on===0)organ(c[0]-12,t,bt*3.9,.05,wOrg,{a:.2});if(i%2===0){const a=[0,2,1,3,2,1,3,2][(i/2)%8];pluck(c[a%4]+12,t,.035,.4,{pan:((i/2)%3-1)*.35})}if(n&&b4%8>3)organ(n[1],t,n[2]*bt*.95,.03,wPrin,{wet:.7});else if(n)fork(n[1]+12,t,.03,2,{wet:.8});if(i%8===0)drum(t,hot?.3:.18,60,.28);if(i%8===5&&hot)drum(t,.16,92,.15);if(i%16===12)noise(t,.05,.12,5200,1,{bus:mus,wet:.3})}
  else if(sec==='boss'){const low=G.run&&G.run.boss&&G.run.boss.hp<G.run.boss.hpM*.5;if(i%2===0){const r=c[0]-12+[0,0,12,0,0,7,12,7][(i/2)%8];pluck(r,t,.09,.2,{wet:.12})}if(on===0||on===6||on===12)for(const m of c.slice(1))organ(m,t,sp*(on===12?3.4:4.6),.032,wReed,{a:.02,wet:.45});if(on===0)organ(c[0]-24,t,bt*3.8,.075,wOrg);if(n)organ(n[1]+(low?12:0),t,n[2]*bt*.94,.055,wPrin,{a:.02,wet:.6});if(i%4===0)drum(t,.4,56,.26);if(on===6||on===14||on===11)drum(t,.24,94,.16);if(i%8===4)noise(t,.11,.13,1900,.8,{bus:mus,wet:.35});if(low&&i%2===1)noise(t,.03,.04,7000,1,{bus:mus})}
  // the last one: nothing left but one drum and the feet
  else if(sec==='solo'){if(on===0)drum(t,.55,46,.6,{wet:.5});if(on===10)drum(t,.2,46,.35,{wet:.5});if(on===0&&b4%4===3)organ(38,t,bt*3.6,.03,wOrg,{a:1.2,chiff:0,wet:.8})}
  // hers: a plucked string that never quite lands on the bar, a coffin drum, and now and then the reed that walks in front of a burial
  else if(sec==='su'){const low=G.run&&G.run.boss&&G.run.boss.hp<G.run.boss.hpM*.5,k=[0,3,6,9,12,14].indexOf(on);if(k>=0){const r=c[0]+[0,12,7,15,12,19][k]-(k===3&&b4%2?1:0);pluck(r,t,k?.06:.085,k?.5:.9,{wet:.35,pan:(k%3-1)*.25});if(low)pluck(r+12,t+sp*1.5,.03,.3,{wet:.4})}
    if(on===0){drum(t,.34,50,.42,{wet:.4});organ(c[0]-12,t,bt*3.8,.04,wOrg,{a:.6,chiff:0})}if(on===10)drum(t,.16,64,.2);if(low&&on===6)drum(t,.2,50,.25);
    if(n&&b4%4>1){organ(n[1]+(b4%8>5?12:0),t,n[2]*bt*.96,.030,wReed,{a:.03,wet:.75,gl:n[2]>1?.945:0,chiff:0})}if(on===8&&b4%4===1)fork(c[3]+24,t,.035,3,{wet:.9})}
  else if(sec==='tide'){const u=.5;if(on===0){organ(c[0]-24,t,bt*3.9,.05+.05*u,wOrg,{a:.1});organ(c[0]-12,t,bt*3.9,.03,wOrg,{a:.1})}if(i%2===0)pluck(c[[0,1,2,3,2,1,2,3][(i/2)%8]]+12,t,.04,.3,{pan:((i/2)%3-1)*.4});if(u>.25&&(on===0||on===8))for(const m of c.slice(1))organ(m,t,bt*1.9,.022+.014*u,wPrin,{a:.04,wet:.6});if(n&&u>.12)organ(n[1]+(u>.6?12:0),t,n[2]*bt*.95,.045+.02*u,u>.6?wReed:wPrin,{a:.03,wet:.7});if(i%4===0)drum(t,.24+.18*u,56,.26);if(on===10||on===14)drum(t,.16+.1*u,90,.16);if(u>.45&&i%8===4)noise(t,.1,.14,2100,.8,{bus:mus,wet:.35})}
  else if(sec==='result'){if(on===0){organ(c[0]-24,t,bt*4,.07,wOrg,{a:.1});for(const m of c)organ(m,t,bt*4,.034,wPrin,{a:.15,wet:.8})}if(n){organ(n[1]+12,t,n[2]*bt*.98,.045,wPrin,{wet:.8});organ(n[1],t,n[2]*bt*.98,.03,wOrg,{wet:.8})}}}
A.tick=function(){if(!ac||!A.on||ac.state!=='running')return;const now=ac.currentTime;if(A.next<now-.4)A.next=now+.05;const sp=60/TEMPO[sec]/4;while(A.next<now+.22){if(A.vm>0&&sec!=='off')seqStep(A.step,A.next,sp);A.step++;A.next+=sp}
  if(G.paused&&S._g)S.hush(S._g.a);
  if(G.P){const h=clamp((G.P.y+2)/34);windG.gain.setTargetAtTime((.035+.05*h)*(1+.4*Math.sin(now*.23)),now,.5);windF.frequency.setTargetAtTime(260+h*340+90*Math.sin(now*.31),now,.6)}};
// ---- effects, attenuated from the camera focus
// Hear distance from the fighter, left and right from the camera. The
// first column of its world matrix points to the right, even while locked.
const panAt=(x,z)=>{
  const m=G.mode==='game'&&G.cam?.matrixWorld.elements;
  const side=m?x*m[0]+z*m[2]:x;
  return Math.abs(side)<.001?0:clamp(side/14,-.8,.8)
};
const at=(a,max=24)=>{
  if(!A.audible())return null;
  const f=G.focus;if(!f||!a)return{t:ac.currentTime,v:1,p:0};
  const x=a.x-f.x,z=a.z-f.z,d=hyp(x,z)+Math.abs((a.y??f.y)-f.y);
  if(!(d<max))return null;
  return{t:ac.currentTime,v:Math.pow(1-d/max,1.4)*(a.isP?1:.75),p:panAt(x,z)}
};
const last={};const lim=(k,g)=>{const n=ac?ac.currentTime:0;if(n-(last[k]??-9)<g)return true;last[k]=n;return false};
const TONE=new Proxy({xun:74,shi:50,jiang:81,zhu:67,du:71,husk:62,piper:69,drum:45,hound:57,mu:38,yan:69,guard:64,heng:48,er:40,xiao:60,zhi:66,bearer:50,duel:45,titan:33,bao:33},{get:(t,k)=>t[k]??52});
S.step=(a,k)=>{const q=at(a,12);if(!q||lim('st',.1))return;noise(q.t,.05+.05*k,.05,500+Math.random()*300,1.2,{pan:q.p});noise(q.t,.02,.03,2600,1)};
S.wind=(a,m)=>{const q=at(a);if(!q)return;const h=a.s*(m.d>25?1.4:1);noise(q.t+m.wu*(a.mon?.86:.6),q.v*(a.mon?.16:.14)*Math.min(1.6,h),.16+.06*h,900/h,1.1,{f2:2600/h,a:.05,pan:q.p,wet:.12})};
// three kinds of blow, three notes: one, two together, and a low one that is out of tune with itself
S.tele=(a,g=0)=>{const q=at(a);if(!q||lim('te',.07))return;const n=TONE[a.id]+24;if(g>1){fork(n-13,q.t,.085*q.v,.6,{bus:sfx,pan:q.p,wet:.35});fork(n-19,q.t,.085*q.v,.6,{bus:sfx,pan:q.p,wet:.35});return}fork(n,q.t,.055*q.v,.5,{bus:sfx,pan:q.p,wet:.3});if(g)fork(n-5,q.t+.05,.07*q.v,.6,{bus:sfx,pan:q.p,wet:.3})};
S.hit=(a,d,p)=>{const q=at(a);if(!q||lim('hi',.03))return;const v=q.v*clamp(.35+d*.014,.35,.9);noise(q.t,v*.55,.07,1500,.7,{pan:q.p,wet:.1});noise(q.t,v*.35,.12,360,.8,{pan:q.p});drum(q.t,v*.5,p>28?52:74,.16,{bus:sfx,pan:q.p,wet:.1});const b=a.lastBy;if(b&&!b.mon)fork(TONE[b.id]+[0,3,5,7,10][Math.random()*5|0],q.t,v*.1,.7,{bus:sfx,pan:q.p,wet:.45})};
S.block=a=>{const q=at(a);if(!q||lim('bl',.05))return;drum(q.t,.4*q.v,120,.2,{bus:sfx,pan:q.p});fork(88,q.t,.1*q.v,.3,{bus:sfx,pan:q.p})};
S.roll=(a,h)=>{const q=at(a,16);if(!q)return;noise(q.t,.17*q.v,.26,h?420:620,.8,{f2:h?900:1500,a:.05,pan:q.p});if(h)for(let i=0;i<4;i++)noise(q.t+.06+i*.07+Math.random()*.03,.07*q.v,.05,2600+Math.random()*1400,4,{pan:q.p,wet:.1})};
// paper on bamboo, but the hoof is a plug of wood
S.hoof=(a,v=1)=>{const q=at(a,28);if(!q||lim('hf',.04))return;const r=Math.random();noise(q.t,.17*v*q.v,.05,380+r*200,1.5,{pan:q.p});drum(q.t,.34*v*q.v,88+r*24,.07,{bus:sfx,pan:q.p});noise(q.t+.004,.06*v*q.v,.02,2100+r*600,3,{pan:q.p})};
// no throat in it: air through a paper pipe, and it shakes
S.neigh=(a,v=1)=>{const q=at(a,40);if(!q||lim('ne',.4))return;const g=ac.createGain();env(g,q.t,.05,.10*v*q.v,1.05);send(g,sfx,.55,q.p);for(const[k,d]of[[1,0],[1.503,6]]){const o=osc(wReed,620*k,q.t,1.2,g);o.detune.value=d;const f=o.frequency;f.setValueAtTime(560*k,q.t);f.linearRampToValueAtTime(1180*k,q.t+.18);f.linearRampToValueAtTime(860*k,q.t+.55);f.exponentialRampToValueAtTime(330*k,q.t+1.1);const m=ac.createGain();m.gain.value=70*k;osc('sine',15,q.t,1.2,m);m.connect(f)}noise(q.t,.16*v*q.v,.9,1500,1.1,{f2:500,a:.06,pan:q.p,wet:.4});for(let i=0;i<7;i++)noise(q.t+.1+i*.09+Math.random()*.03,.06*v*q.v,.05,3200+Math.random()*2400,3,{pan:q.p})};
S.flare=(a,v=1)=>{const q=at(a,34);if(!q||lim('fr',.07))return;noise(q.t,.42*v*q.v,.55,260,.7,{f2:1500,a:.05,pan:q.p,wet:.25});noise(q.t+.12,.16*v*q.v,.9,900,.6,{f2:300,a:.1,pan:q.p,wet:.3});for(let i=0;i<9;i++)noise(q.t+.1+Math.random()*.8,.09*v*q.v,.018,2600+Math.random()*3800,4,{pan:q.p});drum(q.t,.35*v*q.v,58,.3,{bus:sfx,pan:q.p,wet:.3})};
// the foot of a shaft on stone, and the bells on his belt after it
// what the people of the road carry: bamboo, a gong, a small bell. and what a box does on its way down
S.clap=(a,n=3)=>{const q=at(a,30);if(!q)return;for(const[i,t]of[0,.34,.5].slice(0,n).entries()){noise(q.t+t,.34*q.v,.045,1250,7,{pan:q.p,wet:.35});noise(q.t+t,.2*q.v,.03,2500,5,{pan:q.p,wet:.2});drum(q.t+t,.2*q.v*(i?.8:1),310,.05,{bus:sfx,pan:q.p,wet:.3,nf:1400})}};
S.gong=a=>{const q=at(a,70);if(!q)return;for(const[f,v,d,at0]of[[1,.2,4.2,.01],[1.52,.12,3.6,.03],[2.13,.1,3.2,.07],[2.74,.08,2.6,.1],[3.91,.05,2,.14],[5.3,.035,1.4,.16]]){const g=ac.createGain();env(g,q.t,at0,v*q.v,d);const o=osc('sine',118*f*1.025,q.t,d+.2,g);o.frequency.exponentialRampToValueAtTime(118*f,q.t+.5);send(g,sfx,.6,q.p)}noise(q.t,.24*q.v,.5,1900,.6,{f2:500,a:.02,pan:q.p,wet:.5});drum(q.t,.5*q.v,84,.3,{bus:sfx,pan:q.p,wet:.3})};
S.splash=a=>{const q=at(a,40);if(!q)return;drum(q.t,.8*q.v,44,.4,{bus:sfx,pan:q.p,wet:.4});noise(q.t,.7*q.v,.7,900,.5,{f2:240,a:.02,pan:q.p,wet:.4});for(let i=0;i<8;i++)noise(q.t+.15+i*.07+Math.random()*.05,.12*q.v,.08,1400+Math.random()*1800,3,{pan:q.p,wet:.3})};
S.wood=(a,k=1)=>{const q=at(a,30);if(!q)return;drum(q.t,.7*q.v*k,92,.16,{bus:sfx,pan:q.p,wet:.3,nf:420});noise(q.t,.34*q.v*k,.07,360,1.4,{pan:q.p,wet:.2});noise(q.t+.03,.12*q.v*k,.16,1500,1,{pan:q.p,f2:500})};
S.clay=a=>{const q=at(a,16);if(!q||lim('clay',.085))return;
  const {t,v,p:pan}=q;
  noise(t,.29*v,.055,620,1.5,{pan,wet:.18});noise(t+.012,.24*v,.12,2580,2.3,{pan,f2:1330,wet:.23});
  for(const [k,g] of [[.08,3200],[.145,1840],[.205,2570]])noise(t+k,.07*v,.045,g,9,{pan,wet:.14})
};
S.slide=(a,d=1.6)=>{const q=at(a,40);if(!q)return;noise(q.t,.42*q.v,d,220,.8,{f2:760,a:d*.5,pan:q.p,wet:.2});for(let i=0;i<14;i++){const u=1-Math.pow(1-i/14,1.7);drum(q.t+d*u,.24*q.v,120+i*3,.06,{bus:sfx,pan:q.p,nf:700})}};
S.tinkle=(a,k=1)=>{const q=at(a,40);if(!q)return;for(const[t,v]of[[0,1],[.46,.55],[.86,.3]])for(const[m,w]of[[98,.075],[105,.03],[110,.018]])fork(m,q.t+t,w*v*k*q.v,2.6,{bus:sfx,pan:q.p,wet:.8})};
S.knock=a=>{const q=at(a,36);if(!q)return;drum(q.t,.9*q.v,64,.34,{bus:sfx,pan:q.p,wet:.45});noise(q.t,.4*q.v,.05,900,1.1,{pan:q.p,wet:.3});for(let i=0;i<5;i++)fork(86+[0,3,5,10,7][i],q.t+.05+i*.035+Math.random()*.02,.035*q.v,.6,{bus:sfx,pan:q.p,wet:.4})};
S.smash=a=>{const q=at(a,36);if(!q)return;drum(q.t,1*q.v,46,.5,{bus:sfx,pan:q.p,wet:.35});noise(q.t,.7*q.v,.3,700,.6,{f2:180,pan:q.p,wet:.25});for(let i=0;i<10;i++)noise(q.t+.08+i*.05+Math.random()*.05,.16*q.v*(1-i*.07),.05,500+Math.random()*1400,2.5,{pan:q.p,wet:.2})};
S.thump=(a,h)=>{const q=at(a,16);if(!q)return;drum(q.t,(h?.42:.16)*q.v,h?52:78,h?.2:.1,{bus:sfx,pan:q.p});noise(q.t,(h?.2:.1)*q.v,.1,h?300:520,1,{pan:q.p})};
S.raise=a=>{const q=at(a,16);if(!q)return;drum(q.t,.18*q.v,110,.1,{bus:sfx});noise(q.t,.08*q.v,.08,900,1.2,{pan:q.p})};
S.parry=a=>{const q=at(a);if(!q)return;for(const[i,m]of[91,98,103].entries())fork(m,q.t+i*.012,.15*q.v,1.1,{bus:sfx,wet:.5});noise(q.t,.45*q.v,.05,4200,1.2,{wet:.2});drum(q.t,.4*q.v,130,.14,{bus:sfx})};
S.hold=a=>{const q=at(a);if(!q||lim('ho',.08))return;fork(74,q.t,.12*q.v,.35,{bus:sfx,wet:.15});drum(q.t,.35*q.v,96,.12,{bus:sfx})};
// a charge: strings tightening, then one clear stroke when it is full
S.gather=a=>{const q=at(a,14);if(!q)return;const b=TONE[a.id]-12,g=ac.createGain(),d=a.M.cf*.98;g.gain.setValueAtTime(.0001,q.t);g.gain.linearRampToValueAtTime(.075*q.v,q.t+d);g.gain.linearRampToValueAtTime(.0001,q.t+d+.05);const o=osc(wReed,mtof(b),q.t,d+.1,g);o.frequency.exponentialRampToValueAtTime(mtof(b+12),q.t+d);const m=ac.createGain();m.gain.value=0;const l=osc('sine',7,q.t,d+.1,m);l.frequency.linearRampToValueAtTime(26,q.t+d);m.gain.linearRampToValueAtTime(mtof(b)*.05,q.t+d);m.connect(o.frequency);send(g,sfx,.25);S._g={g,a};o.onended=()=>{if(S._g?.g===g)S._g=null}};
S.hush=a=>{const h=S._g;if(h&&h.a===a&&ac){const t=ac.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setTargetAtTime(.0001,t,.02);S._g=null}};
S.full=a=>{const q=at(a,18);if(!q)return;const b=TONE[a.id];for(const[i,m]of[b,b+7,b+12].entries())fork(m+12,q.t+i*.018,.13*q.v,1,{bus:sfx,wet:.45});drum(q.t,.45*q.v,84,.16,{bus:sfx});noise(q.t,.12*q.v,.08,5200,1.5,{wet:.2})};
S.loose=a=>{const q=at(a,20);if(!q)return;noise(q.t,.34*q.v,.34,500,.8,{f2:2400,a:.05,wet:.25,pan:q.p});drum(q.t+.02,.4*q.v,62,.24,{bus:sfx,wet:.2})};
S.stab=(a,x)=>{const q=at(a,18);if(!q)return;noise(q.t,.5*q.v,.09,1900,.8,{f2:600,wet:.1,pan:q.p});drum(q.t,.45*q.v,88,.12,{bus:sfx,pan:q.p});fork(TONE[a.id]+5,q.t,.07*q.v,.6,{bus:sfx,wet:.4})};
S.gun=a=>{const q=at(a,34);if(!q)return;noise(q.t,.95*q.v,.05,2600,.5,{pan:q.p,wet:.3});noise(q.t+.01,.6*q.v,.26,900,.6,{pan:q.p,f2:180,wet:.45});drum(q.t,.8*q.v,66,.2,{bus:sfx,pan:q.p,wet:.3});for(let i=0;i<5;i++)noise(q.t+.05+i*.03+Math.random()*.02,.07*q.v,.04,6200+Math.random()*2400,3,{pan:q.p,wet:.2})};
S.dry=a=>{const q=at(a,14);if(q){noise(q.t,.1*q.v,.03,3200,4);noise(q.t+.07,.08*q.v,.03,2400,4)}};
S.load=a=>{const q=at(a,14);if(!q)return;q.t+=.78;noise(q.t,.09*q.v,.05,3000,5);noise(q.t+.12,.12*q.v,.04,1900,5);fork(98,q.t+.13,.03*q.v,.25,{bus:sfx,wet:.2})};
S.chain=(a,h=1)=>{const q=at(a,20);if(!q||lim('cn',.05))return;const n=3+h*5|0;for(let i=0;i<n;i++)noise(q.t+i*.028+Math.random()*.016,(.05+.05*h)*q.v,.035,3400+Math.random()*2600,7,{pan:q.p,wet:.12});noise(q.t,.13*h*q.v,.22,760,.9,{f2:2100,a:.04,pan:q.p})};
S.morph=(a,out)=>{const q=at(a,20);if(!q)return;fork(out?79:86,q.t,.09*q.v,.4,{bus:sfx,wet:.3});drum(q.t,.35*q.v,out?120:150,.1,{bus:sfx});for(let i=0;i<9;i++)noise(q.t+.03+i*(out?.02+i*.002:.034-i*.002),.1*q.v,.03,2600+(out?-i*90:i*160),7,{wet:.12})};
S.exec=a=>{const q=at(a);if(!q)return;drum(q.t,1*q.v,42,.5,{bus:sfx,wet:.35});noise(q.t,.6*q.v,.16,900,.7,{f2:220,wet:.2});for(const m of[50,57,62])organ(m,q.t+.05,.9,.05*q.v,wReed,{bus:sfx,wet:.7})};
S.ult=a=>{const q=at(a);if(!q)return;const b=TONE[a.id];for(const[i,m]of[b-24,b-12,b-5,b,b+7].entries())organ(m,q.t+i*.05,1.1,.055*q.v,wPrin,{bus:sfx,wet:.7})};
// cloth taking a blade: threads go in a rush, then the weight of it flaps
S.rip=(a,k=1)=>{const q=at(a,26);if(!q||lim('rp',.05))return;const v=q.v*clamp(k,.5,1.6);for(let i=0;i<7;i++)noise(q.t+i*.011+Math.random()*.006,.15*v*(1-i*.09),.018,2300+i*260+Math.random()*700,2.2,{pan:q.p});noise(q.t+.03,.30*v,.20,520,.8,{f2:190,a:.02,pan:q.p,wet:.12});drum(q.t+.05,.22*v,72,.12,{bus:sfx,pan:q.p})};
// one thread under load: h is how tight it was
S.twang=(a,h=1)=>{const q=at(a,34);if(!q||lim('tw',.04))return;const m=50+Math.round(12*Math.log2(Math.max(.4,h)));noise(q.t,.26*q.v,.022,3600,2,{pan:q.p,wet:.2});pluck(m,q.t,.20*q.v,1.1,{bus:sfx,pan:q.p,wet:.55});pluck(m+.18,q.t+.012,.12*q.v,.8,{bus:sfx,pan:q.p,wet:.5});pluck(m+12.1,q.t,.08*q.v,.4,{bus:sfx,pan:q.p,wet:.4})};
// the music stops to look
A.hush=k=>{if(!mus)return;const t=ac.currentTime;mus.gain.cancelScheduledValues(t);mus.gain.setTargetAtTime(k?.0001:.62,t,k?.18:.5)};
S.lock=()=>{const q=at(null);if(q)fork(93,q.t,.035,.2,{bus:sfx,wet:.1})};
S.bell=b=>{const q=at(null);if(!q)return;for(const[f,v,d]of[[1,.2,5],[2.01,.12,4],[2.42,.1,3.2],[3.02,.07,2.4],[4.2,.05,1.6],[.5,.14,5.5]]){const g=ac.createGain();env(g,q.t,.004,v,d);osc('sine',196*f,q.t,d+.1,g);send(g,sfx,.6)}noise(q.t,.12,.05,1800,1)};
S.gate=()=>{const q=at(null);if(!q)return;for(let i=0;i<9;i++){noise(q.t+i*.13,.16,.09,700+Math.random()*500,3,{wet:.3});drum(q.t+i*.13,.12,140,.06,{bus:sfx})}drum(q.t+1.25,.6,48,.4,{bus:sfx,wet:.4})};
S.dodge=a=>{const q=at(a,14);if(q)noise(q.t,.16*q.v,.2,700,.8,{f2:1700,a:.04,pan:q.p})};
S.leap=a=>{const q=at(a,18);if(!q)return;noise(q.t,.2*q.v,.34,420,.9,{f2:1900,a:.05,pan:q.p,wet:.2});drum(q.t,.2*q.v,80,.12,{bus:sfx})};
S.land=a=>{const q=at(a,18);if(!q)return;drum(q.t,.32*q.v,62,.16,{bus:sfx,pan:q.p});noise(q.t,.12*q.v,.12,420,1,{pan:q.p})};
S.draft=a=>{const q=at(a,20);if(!q)return;noise(q.t,.3*q.v,1.2,300,1.6,{f2:1500,a:.3,pan:q.p,wet:.4});for(const[i,m]of[62,65,69,74].entries())fork(m,q.t+i*.11,.05*q.v,1.6,{bus:sfx,wet:.7})};
S.breath=a=>{const q=at(a,14);if(!q)return;noise(q.t,.14*q.v,.55,900,2,{f2:1500,a:.25});fork(81,q.t+.6,.07*q.v,1.4,{bus:sfx,wet:.6});fork(86,q.t+.68,.05*q.v,1.4,{bus:sfx,wet:.6})};
S.perfect=a=>{const q=at(a);if(!q)return;for(const[i,m]of[86,93,98].entries())fork(m,q.t+i*.045,.09*q.v,1.6,{bus:sfx,wet:.8})};
S.boom=(a,r)=>{const q=at(a,34);if(!q||lim('bo',.06))return;const v=q.v*clamp(r/8,.35,1);drum(q.t,v*.85,40,.6,{bus:sfx,pan:q.p,wet:.4});noise(q.t,v*.35,.4,260,.6,{pan:q.p,wet:.3});if(!a.mon)fork(TONE[a.id]-12,q.t,v*.18,1.8,{bus:sfx,wet:.7})};
S.shot=(a,k)=>{const q=at(a);if(!q||lim('sh',.04))return;if(k==='wave'||k==='hook'){pluck(k==='hook'?57:62,q.t,.2*q.v,.5,{bus:sfx,pan:q.p});return}organ(TONE[a.id]+12+(Math.random()*3|0)*2,q.t,.09,.07*q.v,wOrg,{bus:sfx,a:.01,wet:.3,pan:q.p})};
S.brk=a=>{const q=at(a,30);if(!q)return;drum(q.t,.6*q.v,46,.5,{bus:sfx,wet:.4});for(const m of[74,75,81])fork(m,q.t,.09*q.v,1.5,{bus:sfx,wet:.6,pan:q.p})};
S.die=a=>{const q=at(a,26);if(!q)return;const h=a.s>1.2?1.5:1;noise(q.t,.3*q.v,.34,900,.8,{f2:220,a:.02,pan:q.p,wet:.15});drum(q.t+.2,.5*q.v*h,54/h,.2,{bus:sfx,pan:q.p,wet:.15});noise(q.t+.2,.3*q.v,.12,340,.9,{pan:q.p});for(let i=0;i<5;i++)noise(q.t+.26+i*.06+Math.random()*.03,.07*q.v,.04,1600+Math.random()*1800,3,{pan:q.p,wet:.1})};
S.aggro=a=>{const q=at(a,20);if(!q||lim('ag',.6))return;organ(TONE[a.id]+7,q.t,.22,.035*q.v,wReed,{bus:sfx,gl:.7,wet:.5,pan:q.p})};
S.rage=a=>{const q=at(a,50);if(!q)return;for(const m of[38,39,45,51])organ(m,q.t,1.5,.09,wReed,{bus:sfx,gl:.8,wet:.7})};
S.bossDie=()=>{const q=at(null);if(!q)return;for(const[i,m]of[38,50,57,62,66,69,74].entries())organ(m,q.t+.3+i*.06,3.2,.05,wPrin,{bus:sfx,wet:.9,a:.12})};
let ch=0,chT=0;S.note=()=>{const q=at(null);if(!q)return;const old=q.t-chT<1.1;chT=q.t;if(!old)noise(q.t,.030,.42,820,.6,{f2:380,wet:.55})/* one breath for all of them, without a tone */};
S.pillar=p=>{const q=at(p,60);if(!q)return;for(const[i,m]of[50,57,62,66,69].entries())organ(m,q.t+i*.05,1.5,.05*Math.max(.35,q.v),wPrin,{bus:sfx,wet:.8})};
S.phase=k=>{A.section(k);const q=at(null);if(!q)return;const C={hunt:[50,57,62],ev:[50,57,62,65],boss:[38,45,50,51],tide:[38,50,57,58,62]}[k]||[50];for(const[i,m]of C.entries())organ(m,q.t+i*.07,1.6,.05,wPrin,{bus:sfx,wet:.9})};
S.ui=(m=81)=>{const q=at(null);if(q)fork(m,q.t,.05,.5,{bus:sfx,wet:.25})};
S.pick=()=>{const q=at(null);if(q)for(const[i,m]of[69,74,81].entries())fork(m,q.t+i*.06,.07,1.4,{bus:sfx,wet:.6})};
S.win=()=>{const q=at(null);if(q)for(const[i,m]of[38,50,57,62,66,69,74,78,81].entries())organ(m,q.t+i*.09,4.5,.045,wPrin,{bus:sfx,wet:.9,a:.1})};
// ---- recorded sounds: a few takes of each kind, never the same take twice running. Until they are decoded, or if they cannot be, the synth above plays instead
const bank={},prev={},syn={...S};let loading;
A.bank=()=>{if(loading||!ac||!G.SFXB)return loading;const B=G.SFXB,queue=[];
  // Bound work by individual takes. A single kind can contain many recordings.
  for(const k in B)for(const b of B[k])queue.push([k,b]);
  const one=async b=>{try{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return await new Promise((y,n)=>{const p=ac.decodeAudioData(u.buffer,y,n);if(p&&p.catch)p.catch(n)})}catch(e){return null}};
  const run=async()=>{while(queue.length){const [k,b]=queue.shift(),take=await one(b);if(take)(bank[k]??=[]).push(take);await new Promise(r=>setTimeout(r,0))}};
  return loading=Promise.all([run(),run(),run()]).then(()=>{G.SFXB=null;A.nBank=Object.keys(bank).length})};
const VOL={checkpoint:1.5,step:1.5,step_heavy:1.2,chain_rattle:1.3,charge_gather:.8,quake:.7,mallet_slam:.75,boss_slam:.85,execute:.5,swing_light:.8,swing_heavy:.75,salt_reload:1.1,tide:.7,curse:.8,boss_fall:.9,death:.8};
// Avoid stacking dozens of copies on the same attack. Delayed blows count at their own onset.
const bursts={};
const crowded=(k,t)=>{const h=bursts[k];if(h&&Math.abs(t-h.t)<.012)return ++h.n>4;bursts[k]={t,n:1};return false};
// o: v volume, d delay, r rate, w reverb, p pan, off where in the take to begin
const play=(k,q,o={})=>{const b=bank[k];if(!b)return null;const t=q.t+Math.max(0,o.d||0);if(crowded(k,t))return true;let i=Math.random()*b.length|0;if(b.length>1&&i===prev[k])i=(i+1+(Math.random()*(b.length-1)|0))%b.length;prev[k]=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b[i];s.playbackRate.value=(o.r||1)*(1+(Math.random()-.5)*(o.j??.07));g.gain.value=q.v*(o.v??1)*(VOL[k]||1)*.62;s.connect(g);send(g,sfx,o.w||0,o.p??q.p);s.start(t,o.off||0);return{s,g,t}};
const fade=(n,k=.03)=>{if(!n?.s||n.s.context!==ac)return;const t=ac.currentTime;if(n.t>t){try{n.s.stop()}catch(e){}}else{n.g.gain.setTargetAtTime(.0001,t,k);try{n.s.stop(t+k*6)}catch(e){}}};
// a take answers when it can: true means the synth stays quiet
const use=(n,f)=>{S[n]=(...a)=>{if(!f(...a)&&syn[n]&&A.audible()&&!crowded('syn_'+n,ac.currentTime))syn[n](...a)}};
const has=k=>!!bank[k];
use('step',(a,k)=>{const B=a.boss&&!a.def.base,h=B||a.load===2;if(!has(h?'step_heavy':'step'))return a.boss;const q=at(a,a.boss?26:12);if(!q||lim(B?'sb':a.boss?'sm':'st',.1))return 1;if(a.fid==='du'&&Math.random()<.4)play('chain_rattle',q,{v:.7});return play(h?'step_heavy':'step',q,{v:B?1.5:.55+.45*clamp(k),r:B?.72:1,w:.08})});
use('wind',(a,m)=>{const q=at(a);if(!q)return 1;const L=[],w=a.wt||m.wu;
  const swing=(k,o)=>{const n=play(k,q,o);if(!n)return 0;if(!n.s)return 1;
    L.push(n);a._sw=L;n.s.onended=()=>{L.splice(L.indexOf(n),1);if(!L.length&&a._sw===L)a._sw=null};return 1};
  if(m.ship)return swing('tide',{d:w-.34});
  if(a.boss&&!a.def.base&&m.shock&&w>.8){const T=1.27;return swing('boss_windup',{d:w+m.ac*.5-T,off:Math.max(0,T-w-m.ac*.5),j:0,w:.15})}
  const far=a.fid==='du'&&(m.morph>0||a.form&&!m.morph),h=m.d>25||m.p>44||a.s>1.3,k=far&&has('chain_swing')?'chain_swing':h?'swing_heavy':'swing_light',ld=k==='swing_light'?.035:.07;
  const n=m.tk||1;if(!has(k))return 0;if(m.d||m.proj)for(let i=0;i<n;i++)swing(k,{d:w-ld+i*(m.ac||0)/n/(a.sp||1),v:(a.mon?.85:1)*(a.tag==='H2'?.6:1),r:h&&a.boss?.78:1,w:.08});return 1});
S.cut=a=>{if(a._sw){for(const n of a._sw)if(n&&n.t>ac.currentTime)fade(n);else if(n&&a.boss)fade(n,.05);a._sw=null}};
use('hit',(a,d,p)=>{const k=p>28||d>26?'hit_heavy':'hit_light';if(!has(k))return 0;const q=at(a);if(!q||lim('hi',.03))return 1;play(k,q,{v:clamp(.6+d*.012,.6,1.1),w:.08});const b=a.lastBy;if(b&&b.isP&&!a.isP){const w=G.BASE[b.id].hs||1;if(w>1.05||d>24){drum(q.t,clamp(.16+d*.006,.2,.6)*w*q.v,w>1.4?44:58,.13+.05*w,{bus:sfx,pan:q.p,wet:.12});if(w>1.4&&d>20)play('poise_break',q,{v:.35,r:.7})}if(d>14&&w<1.4)play('stab',q,{v:.34,r:1.15,d:.012})}if(a.isP)play('hurt',q,{v:.8});return 1});
use('block',a=>{if(!has('block'))return 0;const q=at(a);if(!q||lim('bl',.05))return 1;return play('block',q,{w:.1})});
use('parry',a=>{const q=at(a);return has('parry')&&(!q||play('parry',q,{v:1.15,w:.25,j:.04}))});
use('brk',a=>{S.cut(a);const q=at(a,30);if(!q)return 1;const o=G.time-(a.opT??-9)<.25;return play(o?'opened':'poise_break',q,{d:o?.07:0,v:o?.9:1.1,w:.25})});
S.opened=a=>{a.opT=G.time;S.cut(a);const q=at(a,30);if(q&&a.boss)play('opened',q,{d:.07,v:.9,w:.25})};
use('gather',a=>{if(!has('charge_gather'))return 0;S.cut(a);const q=at(a,14);if(!q)return 1;const h=play('charge_gather',q,{r:.985/a.M.cf,j:0,w:.2});if(h.s){h.a=a;S._g=h;h.s.onended=()=>{if(S._g===h)S._g=null}}return 1});
{const h0=S.hush;S.hush=a=>{const h=S._g;if(h&&h.a===a&&h.s){fade(h,.035);S._g=null}else h0(a)}}
use('full',a=>{const q=at(a,18);return has('charge_full')&&(!q||play('charge_full',q,{w:.3}))});
use('loose',a=>{const q=at(a,20);return has('charge_release')&&(!q||play('charge_release',q,{d:(a.wt||.2)-.12,v:.85,w:.15}))});
// finishers, blow by blow
const FIN={xun:['stab','stab','cross_cut'],shi:['drum_bash','mallet_slam'],jiang:['stab','string_snap'],du:['hit_light','anchor_slam'],zhu:['stab','boss_slam']},BSF={xun:['stab','stab'],shi:['drum_bash','mallet_slam'],jiang:['hit_light','cross_cut'],du:['anchor_slam','hit_heavy'],zhu:['stab','quake']};
S.fin=(a,x,i,last)=>{const bk=a.E&&a.E.back,L=(bk?BSF:FIN)[a.id],big=a.id==='du'&&(x.boss||x.r>.5)&&!bk,k=big?'hit_heavy':L&&L[i];if(!k||!has(k))return last?syn.exec(a):syn.stab(a,x);const q=at(a);if(!q)return;if(big){play(k,q,{v:.8});return}play(k,q,{v:1.05,w:.18,j:.03});if(a.id==='jiang'&&!i&&!bk)play('string_draw',q,{d:.15,j:0,w:.15});if(last)play('execute',q,{v:x.boss?1:.6,w:.1})};
use('gun',a=>{const q=at(a,34);return has('salt_gun')&&(!q||play('salt_gun',q,{v:1.1,w:.3}))});
use('load',a=>{const q=at(a,14);return has('salt_reload')&&(!q||play('salt_reload',q,{j:.03}))});
use('chain',a=>{const q=at(a,20);return has('chain_swing')&&(!q||play('chain_swing',q,{off:.05,v:.9}))});
use('morph',(a,out)=>{const q=at(a,20),k=out?'chain_out':'chain_in';return has(k)&&(!q||play(k,q,{w:.08}))});
use('dodge',a=>{const q=at(a,14);S.cut(a);if(a.state==='blink'&&has('blink'))return!q||play('blink',q,{w:.2});if(a.state==='parry')return 0;return has('dash')&&(!q||play('dash',q,{v:.75}))});
use('roll',(a,h)=>{S.cut(a);const q=at(a,16),k=h?'roll_heavy':'roll';return has(k)&&(!q||play(k,q,{v:h?.8:.75}))});
use('thump',()=>has('roll'));
use('shot',(a,k)=>{const q=at(a);if(k==='hook'&&has('string_throw'))return!q||play('string_throw',q);if((k==='soul'||k==='lance')&&has(k==='lance'?'salt_gun':'string_snap')){if(q&&!lim('sh',.04)){play(k==='lance'?'salt_gun':'string_snap',q,{v:k==='lance'?.5:.4,r:k==='lance'?.72:.8,w:.3});fork(k==='lance'?55:67+(Math.random()*3|0)*3,q.t,.05*q.v,.9,{bus:sfx,pan:q.p,wet:.7})}return 1}if(k==='wave'&&has('string_snap'))return!q||lim('sh',.04)||play('string_snap',q,{v:.42,r:1.25});return 0});
// what the ground says depends on who struck it
S.quake=a=>{const q=at(a,34);if(q)play('quake',q,{w:.2})};
use('boom',(a,r,mute)=>{if(mute&&has('quake'))return 1;const k=a.boss&&!a.def.base?'boss_slam':a.fid==='du'?'anchor_slam':a.fid==='zhu'?'fork_plunge':r>3||a.fid==='shi'?'mallet_slam':'hit_heavy';if(!has(k))return 0;const q=at(a,34);if(!q||lim('bo'+(a.boss?1:0),.09))return 1;return play(k,q,{v:clamp(r/5,.4,1)*(a.boss?1.15:.85),r:a.id==='zhu'?.86:1,w:.22})});
use('breath',a=>{const q=at(a,14);return has('drink')&&(!q||play('drink',q))});
// the ordinary dead go down as bodies do: breath, weight, what they were wearing
const DIEK={guard:'die_drum',jiguan:'die_drum',sh_xun:'die_husk',sh_shi:'die_drum',sh_du:'die_husk',sh_zhu:'die_piper',sh_jiang:'die_husk'};
use('die',a=>{S.cut(a);if(a.isP||a.boss&&!a.def.shade){const k=a.isP?'death':'boss_fall',q=at(null);return!q||play(k,q,{w:.15,j:0})}const k=DIEK[a.id]||'die_'+a.id;if(!has(k))return 0;const q=at(a,26);if(!q)return 1;return play(k,q,{v:.95,w:.12})});
use('bell',()=>{const q=at(null);return has('checkpoint')&&(!q||play('checkpoint',q,{j:0,w:.2}))});
// 烛
S.ward=a=>{const q=at(a,16);if(!q)return;noise(q.t,.24*q.v,.42,1500,1.2,{f2:260,a:.12,pan:q.p,wet:.3});noise(q.t,.1*q.v,.4,5200,2,{f2:900,a:.1,pan:q.p})};
S.swallow=a=>{const q=at(a,20);if(!q)return;drum(q.t,.7*q.v,48,.3,{bus:sfx,wet:.3});noise(q.t,.4*q.v,.2,1200,.8,{f2:160,wet:.3});if(has('charge_full'))play('charge_full',q,{r:.62,v:.8,w:.4});else fork(55,q.t,.12*q.v,1.4,{bus:sfx,wet:.6})};
S.burst=a=>{const q=at(a,30);if(!q||lim('bu',.05))return;drum(q.t,.55*q.v,50,.26,{bus:sfx,pan:q.p,wet:.3});noise(q.t,.42*q.v,.36,420,.6,{f2:1900,wet:.3,pan:q.p});if(has('quake'))play('quake',q,{v:.4,r:1.3,w:.2})};
S.sun=a=>{const q=at(a,40);if(!q)return;noise(q.t,.3*q.v,2.2,180,1.2,{f2:900,a:1.4,wet:.5});drum(q.t,.7*q.v,36,1,{bus:sfx,wet:.5});if(has('boss_windup'))play('boss_windup',q,{r:.62,v:.7,w:.4,j:0})};
S.sunBurst=a=>{const q=at({...a,isP:1},50);if(!q)return;if(has('boss_slam'))play('boss_slam',q,{v:1.2,r:.8,w:.4});drum(q.t,1*q.v,34,.9,{bus:sfx,wet:.5});noise(q.t,.6*q.v,.7,700,.5,{f2:120,wet:.5})};
// a lid: the paper gives, the hinge complains, the wood comes to rest. the other kind does it all at once
S.chest=a=>{const q=at(a,20);if(!q)return;for(let i=0;i<4;i++)noise(q.t+i*.03,.16*q.v,.06,3600+Math.random()*2200,1.4,{pan:q.p});for(let i=0;i<11;i++){const t=q.t+.12+i*.052+Math.random()*.012;noise(t,(.07+.05*Math.sin(i))*q.v,.05,420+i*38+Math.random()*70,9,{pan:q.p,wet:.12})}drum(q.t+.8,.42*q.v,74,.16,{bus:sfx,pan:q.p,wet:.2});noise(q.t+.8,.16*q.v,.1,640,1,{pan:q.p,wet:.2});if(has('drum_bash'))play('drum_bash',q,{d:.78,v:.3,r:.8,w:.15})};
S.mimic=a=>{const q=at(a,30);if(!q)return;if(has('poise_break'))play('poise_break',q,{v:.8,r:.62,w:.25});if(has('drum_bash'))play('drum_bash',q,{v:.95,r:.7,w:.2});for(let i=0;i<14;i++)noise(q.t+.05+i*.024,.13*q.v,.03,900+Math.random()*2600,6,{pan:q.p,wet:.1});drum(q.t,.8*q.v,46,.4,{bus:sfx,pan:q.p,wet:.3})};
S.curse=p=>{const q=at(null);if(!(has('curse')&&q&&play('curse',q,{j:0})))S.rage(p)};
}
