// First light. how the night ends, and the three ways to leave him
'use strict';
{
const T=THREE,U=G.U,ui=G.ui,R=Math.random,{open,on,panel}=ui.x,GOLD=[2.3,1.45,.55],WARM=[2.6,1.05,.32];
// ---------- the sky, from the only night this city has to the only morning
const DAWN={sun:[1.75,1.08,.64],sky:[.2,.27,.42],gnd:[.16,.13,.12],fc:[.6,.375,.26],fd:[.17,.215,.36],ts:[.98,.99,1.04],th:[1.04,1,.95],dir:[-.42,.46,.78]},SD0=V3(-.74,.42,.3).normalize(),SD1=V3(-.2,.115,.97).normalize();
const D={k:0,to:0,sp:.2},set=G.applyNight,mixN=k=>{const a=G.NIGHTS[0],n={};for(const q in DAWN)n[q]=a[q].map((v,i)=>lerp(v,DAWN[q][i],k));set(n);U.uFogK.value=lerp(.0065,.0036,k);U.uSunK.value=k;U.uSunD.value.lerpVectors(SD0,SD1,k).normalize()};
G.applyNight=n=>{D.k=D.to=0;set(n);U.uFogK.value=.0065;U.uSunK.value=0;U.uSunD.value.copy(SD0)};
G.setDawn=(to,now,T0=6)=>{D.to=to;D.sp=1/T0;if(now){D.k=to;mixN(to)}};
G.dawnTick=dt=>{if(D.k===D.to)return;D.k=D.k<D.to?Math.min(D.to,D.k+dt*D.sp):Math.max(D.to,D.k-dt*D.sp);mixN(EASE.io(D.k))};
// ---------- a scene without hands on it: shots, words, things that happen at a given second
let C=null;const cap=document.querySelector('#cine p'),body=document.body,fu=()=>G.fin.uniforms;
let capT=0;const say=s=>{clearTimeout(capT);cap.classList.remove('on');if(s)capT=setTimeout(()=>{cap.textContent=s.replace(/。(?=.)/g,'\n');cap.classList.add('on')},260)};
// A quick skip can arrive while the previous line is still fading out.
// No caption or half-armed skip may survive into the next shot sequence.
let skipT=0;
const reset=()=>{clearTimeout(skipT);say();cap.textContent='';body.classList.remove('cine','skp','sk2')};
const play=o=>{reset();C={t:0,ei:0,fd:0,...o};C.ev=(C.ev||[]).sort((a,b)=>a[0]-b[0]);body.classList.add('cine');body.classList.toggle('skp',!!C.skip);G.setLock(null);const p=G.P;p.mx=p.mz=0;p.hold=false};
const fin=()=>{const c=C;C=null;if(!c)return;reset();fu().fade.value=0;G.snapCam();c.end&&c.end()};
G.film=play;G.filmEnd=()=>fin();G.cap=say;
G.cine=()=>C;G.cineOff=()=>{const c=C;C=null;reset();if(c&&c.end)fu().fade.value=0};
G.cineTick=dt=>{const c=C,p=G.P;c.t+=dt;p.mx=p.mz=0;p.inv=1;while(C===c&&c.ei<c.ev.length&&c.ev[c.ei][0]<=c.t)c.ev[c.ei++][1]();if(C!==c)return;c.tk&&c.tk(c.t,dt);if(c.fade){let f=0;for(const[a,b,x,y]of c.fade)if(c.t>=a)f=lerp(x,y,clamp((c.t-a)/(b-a)));fu().fade.value=f;fu().fadeC.value.set(...(c.fc||[0,0,0]))}if(c.t>=c.T)fin()};
// shots: [from second, seconds, where the lens starts, where it ends], each place = lens xyz, target xyz, angle
G.cineCam=(dt,pos,tgt,land)=>{const c=C;if(c.hold)c.t+=dt;let s=c.shots[0];for(const q of c.shots)if(c.t>=q[0])s=q;const u=(s[4]||EASE.io)(clamp((c.t-s[0])/s[1])),A=s[2],B=s[3]||A,f=i=>lerp(A[i],B[i],u);pos.set(f(0),f(1),f(2));tgt.set(f(3),f(4),f(5));const v=f(6);return land?v*(s[5]||.72):v};
document.getElementById('cine').addEventListener('pointerdown',()=>{if(C&&C.skip&&C.t>1.2){if(C.sk)return fin();C.sk=1;body.classList.add('sk2');skipT=setTimeout(()=>{body.classList.remove('sk2');if(C)C.sk=0},2200)}});
const KEEP=Object.assign({},G.PRAY,{h:[0,-.5,0],hr:[.08,0,0],c:[.22,0,0],hd:[.34,0,0],w:[-.06,-.46,.5],d:[1,.02,.05],lh:[.34,-.46,.44],fw:1.5});
const lin=u=>u,out=u=>1-(1-u)*(1-u);
// ---------- he is down
let bellOnly=null;const calm=a=>{bellOnly(a,0);const r=a.rig;r.wax=0;r.fl=r.flT=1;r.nw=null;r.no.set(0,0,0);r.leanT=[.12,0,0];r.hdT=[.12,0,0];r.lk=r.hk=1.4;r.bellT=[0,0,0,0];r.bell=[0,0,0,0];r.coilT=r.coil=-3.2;for(let i=0;i<20;i++)r.sc[i]=[1,1,1];for(const H of r.H){H.w=null;H.to.set(H.q*3.35,3.4,5.2);H.p.copy(H.to);H.dt.set(-H.q*.8,-.2,.6).normalize();H.ft.set(H.q*.6,.1,.75).normalize();H.ct=.5}};
G.restBao=a=>{a.dead=true;a.state='dead';a.hp=0;a.t=99;a.ai.act=null;calm(a)};
const A0=V3(),X0=G.TITAN.SEAT[0],Y0=G.TITAN.SEAT[1],Z0=G.TITAN.SEAT[2];
G.endFall=(M,B)=>{const a=B.a,r=a.rig,p=G.P,rush=M.rush;const end=()=>{calm(a);G.setDawn(1,1);if(rush){rush.next();return}M.layWinds();M.seen.add('peak');G.audio.section('hunt');ui.toast('他怀里的钟还在响')};
  if(p.dead){calm(a);G.setDawn(1,1);return}
  p.reset(-1.7,Y0,-127.6,PI);G.dropLater();r.leanT=[.1,0,0];
  play({T:15,skip:1,end,shots:[
    [0,3.4,[3.6,45.5,-119.5,-.2,49.2,-138,60],[2.6,45.3,-121.5,0,51.6,-138,58]],
    [3.4,4.6,[-3.4,53.8,-127.5,0,54.6,-139.5,42],[-1.6,54.2,-130.2,0,54.9,-139.5,38]],
    [8,7,[-4.6,45.3,-116.6,-.1,50.2,-139,62],[-5.4,46.6,-112.6,0,51.4,-139,62],out]],
   ev:[[3.9,()=>{r.world(2,0,2,1.7,A0);r.wax=0;G.burst(A0.x,A0.y,A0.z,50,4,[.8,.74,.6],{life:1.4,size:.22,kind:1,a:1,g:9});G.burst(A0.x,A0.y,A0.z,26,3,[2.2,1.4,.5],{life:1.2,size:.12});G.light(A0.x,A0.y,A0.z+2,[2.6,1.8,.8],14,1.4,2);G.sfx&&G.sfx.brk(a);G.shake(.16);r.hk=1.4;r.hdT=[.02,0,0]}],
     [4.9,()=>say('蜡掉了。他睁开眼')],[5.2,()=>G.setDawn(1,0,7)],[6.1,()=>{r.flT=1;for(let i=0;i<26;i++){r.world(2,(R()-.5)*2.4,4.4+R(),(R()-.5)*2.2,A0);G.spark(A0.x,A0.y,A0.z,(R()-.5)*.5,.9+R()*.6,.3,2.4,.5,[.28,.26,.26],1,{a:.35,dr:.4,gs:.4})}G.sfx&&G.sfx.draft&&G.sfx.draft(a)}],
     [8.6,()=>{say('');ui.banner('','天亮了',rush?'这一夜过去了':'抱钟人 倒下了')}],[8.8,()=>G.sfx&&G.sfx.bell(a)]]})};
// ---------- the choice
const WAY={xia:['下葬','敲碎它。全城安息，你的名字也刻在上面'],jie:['接钟','替他抱住。城还在，等下一个人上山'],chen:['沉钟','推进海里。活人得救，没有人会记得谁来过'],chu:['出殡','人手齐了。一个一个送下山，钟只扣下你的名字']};
const LS=()=>innerWidth>innerHeight;
ui.ending=()=>{const M=G.run,R0=M.R,no=R0.curses.length>0,done=G.sv.ends||{};play({hold:1,T:1e9,shots:[[0,14,LS()?[-5.2,47.4,-119.5,4.6,50.4,-139,58]:[-3.4,48.4,-120.4,0,45.6,-139,60],LS()?[-3.8,47,-121.5,4.8,50.9,-139,56]:[-2.2,48,-121.6,0,46,-139,58],EASE.io,1]]});G.paused=true;
  open(panel('他把钟递给你','<p class="ln">那封信是他写的。他抱不动了，又不敢松手。</p><div class="lv one en">'+Object.keys(WAY).map(k=>{const lock=k==='chen'?no&&'推不动。你背过诅咒，钟已经认得你了':k==='chu'&&!G.seven.full(R0)&&G.seven.why(R0);return`<button data-e="${k}" class="${lock?'no':''}"><b>${WAY[k][0]}</b>${done[k]?'<i>走过</i>':''}<span>${lock||WAY[k][1]}</span></button>`}).join('')+'</div>','<button class="btn" data-x>再想一想</button>','cz ed'));
  on('[data-x]',()=>{ui.close();fin()});on('[data-e]',b=>{const k=b.dataset.e;if(b.className){if(k==='chu'){const s=G.seven.many(R0,'shut'),l=G.seven.many(R0,'left');// the page is part of a film, where toasts are hidden: the line itself says it, one after another
    const T=[G.seven.why(R0),s&&'封着的，歇息时可以在归钟前拆开',l&&'留在原地的，回去碰它就行'].filter(Boolean),e=b.querySelector('span');e.textContent=T[(T.indexOf(e.textContent)+1)%T.length]}return}ui.close();C=null;G.closing(k)})};
// ---------- pieces of the bell
let shards=null;const PF=[[2.62,0],[2.86,.05],[2.88,.32],[2.62,.72],[2.42,1.5],[2.3,2.6],[2.2,3.7],[2.02,4.5],[1.66,5.1],[1.05,5.48],[.4,5.62]],rad=y=>{for(let i=1;i<PF.length;i++)if(y<=PF[i][1])return lerp(PF[i-1][0],PF[i][0],(y-PF[i-1][1])/(PF[i][1]-PF[i-1][1]));return .4};
const mkShards=()=>{if(shards)return;shards=[];const col=q=>{const a=hex(0x4a4630),b=hex(0x4d6655);return a.map((v,i)=>lerp(v,b[i],q))};
  for(let k=0;k<20;k++){const row=k<9?0:k<16?1:2,n=[9,7,4][row],i=k-[0,9,16][row],a0=(i+(row*.37))/n*TAU,a1=a0+TAU/n,y0=[0,2.1,4.0][row],y1=[2.1,4.0,5.6][row],cx=(a0+a1)/2,cy=(y0+y1)/2,rc=rad(cy),ox=Math.cos(cx)*rc,oz=Math.sin(cx)*rc,b=new G.Buf(),w=(u,v)=>.16*Math.sin(u*17+v*11+k)*(1),N=7;
    for(const s of[1,-1]){const o=b.n;for(let j=0;j<=N;j++)for(let q=0;q<=N;q++){const u=q/N,v=j/N,ej=(j===0||j===N?w(u,k):0),eq=(q===0||q===N?w(v,k+3)*.5:0),a=lerp(a0,a1,u)+eq*.4,y=clamp(lerp(y0,y1,v)+ej,0,5.6),r=rad(y)-(s<0?.2:0),c=s>0?col(.5+.5*Math.sin(a*3+y*2)):hex(0x2c2a22);b.v(Math.cos(a)*r-ox,y-cy,Math.sin(a)*r-oz,Math.cos(a)*s,.1,Math.sin(a)*s,...c,6)}
      for(let j=0;j<N;j++)for(let q=0;q<N;q++){const A=o+j*(N+1)+q,B=A+1,E=A+N+1,F=E+1;s>0?b.ix.push(A,E,B,B,E,F):b.ix.push(A,B,E,B,F,E)}}
    // the broken edge
    const st=(N+1)*(N+1),edge=(g)=>{const o=b.n;for(let e=0;e<=N;e++){const i0=g(e);for(const base of[0,st]){const z=(i0+base)*3;b.v(b.p[z],b.p[z+1],b.p[z+2],0,1,0,...hex(0x9a7b40),6)}}for(let e=0;e<N;e++){const A=o+e*2;b.ix.push(A,A+1,A+2,A+1,A+3,A+2,A,A+2,A+1,A+1,A+2,A+3)}};edge(e=>e);edge(e=>N*(N+1)+e);edge(e=>e*(N+1));edge(e=>e*(N+1)+N);
    const m=new T.Mesh(b.geo(),G.fadeMat());m.castShadow=true;m.visible=false;m.frustumCulled=false;G.scene.add(m);shards.push({m,h:[ox,cy+.12,oz],v:V3(),w:V3(),k})}};
const breakBell=()=>{mkShards();for(const s of shards){s.m.visible=true;s.m.material.uniforms.uFade.value=1;s.m.position.set(X0+s.h[0],Y0+s.h[1],Z0+3.55+s.h[2]);s.m.rotation.set(0,0,0);const l=hyp(s.h[0],s.h[2]);s.v.set(s.h[0]/l*(1.6+R()*2.6),R()*2.4+s.h[1]*.3,s.h[2]/l*(1.6+R()*2.6)+.8);s.w.set((R()-.5)*3,(R()-.5)*2,(R()-.5)*3);s.r=0}};
const shardTick=dt=>{if(shards)for(const s of shards)if(s.m.visible&&s.r<2){s.v.y-=11*dt;{const q=s.m.position,w=q.x-.3,l=Math.abs(w);if(l<2.6&&q.z>-136.5)s.v.x+=(w<0?-1:1)*9*dt}s.m.position.addScaledVector(s.v,dt);s.m.rotation.x+=s.w.x*dt;s.m.rotation.y+=s.w.y*dt;s.m.rotation.z+=s.w.z*dt;const q=s.m.position;if(q.y<Y0+.32&&s.v.y<0){q.y=Y0+.32;if(s.r++===0){G.dust(q.x,Y0,q.z,3,1.4,.6);if(s.k%4===0)G.sfx&&G.sfx.block&&G.sfx.block({x:q.x,y:q.y,z:q.z});G.shake(.12)}s.v.multiplyScalar(.32);s.v.y=Math.abs(s.v.y)*.5;s.w.multiplyScalar(.3)}}};
const noShards=()=>{if(shards)for(const s of shards)s.m.visible=false};
// everything of him but the bell taken away
bellOnly=(a,yes)=>{const g=a.mesh.geometry;if(!g.ix0){g.ix0=g.index;const s=g.index.array,b=g.attributes.aB,o=[];for(let i=0;i<s.length;i+=3)if(b.getX(s[i])===13&&b.getX(s[i+1])===13&&b.getX(s[i+2])===13)o.push(s[i],s[i+1],s[i+2]);g.ix1=new T.BufferAttribute(new Uint32Array(o),1)}g.setIndex(yes?g.ix1:g.ix0)};
// one candle, lit by nobody
let cndl=null;const candle=()=>{if(cndl)return cndl;const b=new G.Kit();b.single=new G.Buf();b.vox=false;b.lathe(0,0,0,[[.13,0],[.12,.03],[.075,.05],[.07,.26],[.055,.3],[.02,.3]],12,0xd9cba6,9,{cap:false});for(let i=0;i<5;i++){const a=i*1.3;b.tube([[Math.cos(a)*.07,.27,Math.sin(a)*.07],[Math.cos(a)*.085,.18,Math.sin(a)*.085],[Math.cos(a)*.08,.08-.02*i,Math.sin(a)*.08]],.018,5,0xd9cba6,9)}b.lathe(0,.31,0,[[.004,0],[.034,.045],[.028,.1],[.004,.19]],8,0xffb050,8,{cap:false});cndl=new T.Mesh(b.single.geo(),G.fadeMat());cndl.frustumCulled=false;G.scene.add(cndl);return cndl};
// names on their way up, from every place where somebody was kept
const homes=()=>{const L=[];for(const b of G.bells)L.push([b.x,b.y+1,b.z]);for(const f of G.floors)if(f.t!=='s'&&!f.roof){const b=f.bb;if(b)L.push([(b[0]+b[1])/2,f.y+.6,(b[2]+b[3])/2,(b[1]-b[0])*.4,(b[3]-b[2])*.4])}return L};
const rise=(L,n)=>{for(let i=0;i<n;i++){const h=L[R()*L.length|0];G.spark(h[0]+(R()-.5)*2*(h[3]||1),h[1],h[2]+(R()-.5)*2*(h[4]||1),(R()-.5)*.3,2.2+R()*2.6,(R()-.5)*.3,6+R()*4,1.1+R()*.8,R()<.3?[2.4,1.0,.3]:GOLD,0,{dr:.08})}};
// ---------- the three
G.closing=k=>{const M=G.run,p=G.P,a=M.bs.bell.a,r=a.rig,b=[],over=()=>{const s=G.sv;s.ends=s.ends||{};s.ends[k]=(s.ends[k]||0)+1;M.R.ended=k;M.save();ui.endPage(k)};
  G.audio.section('off');calm(a);G.setDawn(1,1);
  if(k==='xia'){const L=homes();let hit=0,up=0;p.reset(.3,Y0,-132.4,PI);p.tg=null;const Q=p.M.C||p.M.K[0];
    play({T:29,skip:1,fc:[.93,.86,.74],fade:[[0,.8,1,0],[27,28.8,0,1]],end:over,shots:[
      [0,4.6,[8.8,45.5,-122.4,-.2,46.9,-135.4,54],[7.8,45.7,-123.6,-.1,47.2,-135.6,52],lin],
      [4.6,7.2,[-3.2,45.3,-118.4,0,50.4,-139,62],[-3.8,47,-114.5,0,53.6,-139,64]],
      [11.8,8.6,[-2,11,116,-2,23,-20,56],[-2,14,110,-2,27,-20,56],lin],
      [20.4,8.6,[-1.9,45.7,-127.2,.5,45.3,-114,50],[-2.4,46.6,-129.4,.7,46.6,-114,54]]],
     tk:(t,dt)=>{shardTick(dt);if(hit===0&&p.state==='atk'&&p.t>=(p.wt||.6)){hit=1;G.sfx&&(G.sfx.bell(a),G.sfx.boom(a,8));G.slow(.12,.35);G.shake(.6);G.light(0,Y0+3,-133,WARM,18,1.2,3);G.burst(.2,Y0+1.6,-133.6,46,8,GOLD,{life:.7,size:.13,kind:3,up:2});r.j=.12}
       if(up){up+=dt;if(R()<dt*(up<5?46:12))G.spark((R()-.5)*5,Y0+.5+R()*3.6,-135.6+(R()-.5)*4,(R()-.5)*.8,1.8+R()*2.6,(R()-.5)*.8,4+R()*2,.2+R()*.16,R()<.35?WARM:GOLD,0,{dr:.1})}
       if(t>11&&t<21)rise(L,R()<dt*60?2:0);if(t>24&&t<27){p.own.uDis.value=clamp((t-24)/2.6);if(R()<dt*60)G.spark(p.x+(R()-.5)*.7,p.y+R()*1.5,p.z+(R()-.5)*.7,0,1.2+R(),0,2.6,.13,GOLD,0,{dr:.2})}},
     ev:[[.5,()=>{p.begin(Q,p.M.C?'C':'K');p.tg=null}],[2.9,()=>{r.sc[13]=[0,0,0];breakBell();up=.01;G.sfx&&(G.sfx.brk(a),G.sfx.boom(a,5));G.shake(.5);G.burst(0,Y0+3,-135.4,60,7,WARM,{life:1.1,size:.15,up:2});for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*4.6,1.9,6.6,3.4,{d:[q*.12,-.1,1],f:[0,-1,.1],c:.35})}}],
       [5.4,()=>say('钟碎了。每一个名字都从里面出来了')],[7,()=>{r.lk=r.hk=.7;r.leanT=[.2,0,0];r.hdT=[.62,0,0]}],[11.9,()=>{say('山下的人一个接一个躺下。像早就约好了');p.reset(0,Y0,-122.2,0);p.state='act';p.t=0;p.aT=99;p.aP=G.PRAY}],[16.6,()=>say('没有谁再应声')],[20.4,()=>say('你的名字也在上面')],[24.6,()=>say('这一次，不用醒了')],[27.2,()=>say('')]]})}
  else if(k==='jie'){let who=null;const Q=G.bells[0],fz=['xun','shi','jiang','zhu','du'],nx=fz[(fz.indexOf(M.id)+1+(R()*4|0))%5]===M.id?fz[(fz.indexOf(M.id)+1)%5]:fz[(fz.indexOf(M.id)+1+(R()*3|0))%5];const cd=candle();cd.visible=false;const clean=()=>{if(who){who.remove();who=null}cd.visible=false;G.focus=G.P};b.clean=clean;
    play({T:30,skip:1,fade:[[0,.6,0,1],[1.6,3.4,1,0],[17.6,18.4,0,1],[18.8,20.4,1,0],[28,29.6,0,1]],end:()=>{clean();over()},shots:[
      [0,1.2,[-2.2,45.8,-126.4,0,49.6,-139,54]],
      [1.2,9.2,[0,45.9,-117.5,0,48.4,-136,54],[0,45.6,-123.4,0,47.6,-136,52],lin],
      [10.4,7.8,[-2.5,45.5,-129.2,.1,45.5,-133.4,44],[-1.7,45.35,-129.9,0,45.35,-133.4,40],lin],
      [18.2,11.8,[-6.2,1.25,84.2,-4.6,5.0,62,58],[-5.7,1.0,83.0,-4.5,7.0,62,58],lin]],
     tk:(t,dt)=>{if(cd.visible){p.rig.world(2,0,p.id==='du'?.34:.2,0,A0);cd.position.copy(A0);const f=.92+.08*Math.sin(G.time*13)*Math.sin(G.time*7.1);G.light(A0.x,A0.y+.4,A0.z+.5,[2.2,1.25,.5],8,0,1.1*f);if(R()<dt*5)G.spark(A0.x,A0.y+.42,A0.z,(R()-.5)*.15,.6,0,1.2,.045,GOLD,0,{dr:.3})}
       if(who){who.mx=who.mz=0;who.faceT=null}if(t>17)Q.sw=Math.max(Q.sw,.35)},
     ev:[[.9,()=>{G.setDawn(0,1);bellOnly(a,1);p.reset(0,Y0,-133.2,0);p.state='act';p.t=0;p.aT=99;p.aP=KEEP;cd.visible=true}],
       [4,()=>say('他走的时候，很轻')],[7.6,()=>say('钟比看上去重得多')],[11.4,()=>say('你闭上眼。天又黑了')],[15.2,()=>say('')],
       [18.3,()=>{cd.visible=false;G.focus={x:Q.x,y:0,z:Q.z};who=new G.Actor(nx,{pal:G.lookOf(G.START_FOR[nx]),x:-5.6,y:0,z:77.4,yaw:PI});who.curse=null;who.state='act';who.t=0;who.aT=6.2;who.aP=G.PRAY;who.emerge=1;who.own.uDis.value=1;Q.sw=1;G.sfx&&G.sfx.bell(Q);G.ringFx(Q.x,0,Q.z,.6,6,1.6,[1.2,.95,.5],.6)}],
       [20.6,()=>say('很多年以后，雾堤的钟又响了一声')],[25,()=>say('有人醒了，抬头看山顶')],[28.2,()=>say('')]]})}
  else if(k==='chu'){const L=homes();G.seven.film(M,a,over,n=>rise(L,n))}
  else{let fly=0,fog=0,spl=0;const FA=[0,56.4,-136.6],FB=[3.4,-5,96],FT=4.1;
    p.reset(-1.4,Y0,-131.6,PI);
    play({T:32,skip:1,fc:[.93,.9,.84],fade:[[0,.8,1,0],[30,31.8,0,1]],end:over,shots:[
      [0,2.6,[-6.4,45.6,-123.4,.2,47.6,-137,54],[-6,45.7,-123.8,.2,47.8,-137,52],lin],
      [2.6,4.6,[-4.4,45.9,-119,0,51.4,-139,66],[-3.6,46.2,-117.6,0,54.4,-139,68]],
      [7.2,14.2,[-2,11.5,118,-1,22,-20,56],[-2,13,109,-2,21,-20,56]],
      [21.4,10.4,[-3.0,1.5,65.6,-3.6,2.3,84,50],[-3.2,2.6,60.6,-3.7,3.1,84,52],lin]],
     tk:(t,dt)=>{if(fly){fly+=dt;const u=Math.min(1.02,fly/FT),q=[lerp(FA[0],FB[0],u),lerp(FA[1],FB[1],u)+4*27*u*(1-u),lerp(FA[2],FB[2],u)];r.bell=[q[0]-X0,q[1]-Y0-6.1,q[2]-Z0-3.55,-fly*1.1];r.bellT=[...r.bell];if(!spl)for(let i=0;i<2;i++)G.spark(q[0]+(R()-.5)*3,q[1]-3+(R()-.5)*3,q[2]+(R()-.5)*3,(R()-.5)*2,(R()-.5)*2,-3,1.6+R(),.7+R()*.6,GOLD,0,{dr:.6});
         if(u>=1&&!spl){spl=1;bellOnly(a,0);r.sc[13]=[0,0,0];const x=FB[0],z=FB[2];for(let i=0;i<4;i++)G.ringFx(x,-1.1,z,1+i,12+i*8,2.6+i*.7,[.95,.85,.75],1);for(let i=0;i<90;i++){const g=R()*TAU,s=1+R()*6;G.spark(x+Math.cos(g)*2.4,-1,z+Math.sin(g)*2.4,Math.cos(g)*s,4+R()*13,Math.sin(g)*s,2.2+R(),2.4,[.62,.52,.46],1,{a:.55,dr:.7,g:7,gs:1.4})}G.shake(.5);G.sfx&&G.sfx.boom(p,8)}}
       if(fog){fog=Math.min(1,fog+dt/8.4);U.uFogY.value=lerp(-1.4,-9,EASE.io(fog))}
       if(t>21.5){p.mx=0;p.mz=t<28?.36:0}},
     ev:[[.5,()=>say('他不肯松手。你一根一根掰开他的手指')],[1.0,()=>{for(let i=0;i<2;i++)r.H[i].ct=.12}],[2.2,()=>{for(let i=0;i<2;i++){r.H[i].ct=.5}}],
       [3.0,()=>{say('');r.bk=1.7;r.bellT=[0,6.4,2.2,0];r.leanT=[-.1,0,0];r.lk=1.6;r.hdT=[-.12,0,0];for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*3.35,9.8,7.3,2.4,{d:[-q*.8,-.2,.6],f:[q*.6,.1,.75],c:.5})}}],
       [5.3,()=>{r.leanT=[-.24,0,0];r.lk=3;r.bellT=[0,7.4,.4,.2]}],
       [6.3,()=>{r.leanT=[.42,0,0];r.lk=9;r.hdT=[.1,0,0];fly=.001;for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*3.0,11.6,12.5,.35,{d:[-q*.2,.5,.9],f:[0,1,-.3],c:.1,e:out})}G.shake(.35);G.sfx&&G.sfx.boom(a,6)}],
       [11.0,()=>{fog=.001;for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*4.6,1.9,6.6,.1,{d:[q*.12,-.1,1],f:[0,-1,.1],c:.35})}r.leanT=[.16,0,0];r.lk=1.4;r.hdT=[.3,0,0]}],[11.8,()=>say('钟沉下去的时候。没有水声')],[15.6,()=>say('雾退了。山下有人推开了窗')],[19.4,()=>say('')],
       [21.2,()=>{p.reset(-3.4,0,70.4,0);G.focus=p}],[22.2,()=>say('他们活着。只是想不起自己叫什么')],[26,()=>say('也没有人记得。谁来过')],[29.6,()=>say('')]]})}};
// ---------- the last page
const tm=s=>{const h=s/3600|0,m=(s/60|0)%60;return h?h+' 时 '+m+' 分':m?m+' 分':(s|0)+' 秒'};
const LAST={xia:'钟碎了，城睡了，你也睡了',jie:'钟还在响，只是换了一双手',chen:'海面很平，像从来没有过这座城的钟',chu:'城空了。钟里还剩一个名字'};
ui.endPage=k=>{const M=G.run,R0=M.R,s=G.sv.ends;G.paused=true;const a=M.bs.bell.a;const gap=k!=='chu'&&!s.chu,lack=!G.seven.full(R0);const back=()=>{calm(a);noShards();G.setDawn(1,1);U.uFogY.value=-1.4;const p=G.P;p.own.uDis.value=0;p.reset(-1.7,Y0,-127.6,PI);p.safe={x:p.x,y:p.y,z:p.z};M.save();G.focus=p;G.snapCam()};back();
  open(`<div class="pg box see fin"><div class="wrap duo"><div><p class="lab">结局</p><h2>${WAY[k][0]}</h2><p class="ln">${LAST[k]}</p><p>${k==='chu'?'<u class="nn"></u>':G.FIGHTERS[M.id].n}，${G.roadLv(R0)} 级</p><p class="lab">走了 ${tm((R0.time||0)+M.time)}，倒下 ${R0.deaths} 次，放倒 ${R0.kills} 个${R0.cyc?`，第 ${R0.cyc+1} 轮`:''}</p><div class="wl r">${Object.keys(WAY).map(q=>`<p class="${s[q]?'':'x'}"><i>${s[q]?'走过':'还没'}</i><b>${WAY[q][0]}</b><span></span></p>`).join('')}</div></div><div class="acts"><button class="btn${gap?'':' m'}" data-n>再走一轮<small>等级和东西都带着，死人更狠，诅咒从头算</small></button><button class="btn${gap?' m':''}" data-s>留在山顶<small>${gap&&lack?'人手还没齐，这一轮还补得上':'还可以再碰一次钟，看别的结局'}</small></button><button class="btn" data-q>回到标题</button></div></div></div>`);
  on('[data-n]',()=>{M.again2();ui.start(M.id)});on('[data-s]',()=>{ui.close();G.audio.section('hunt')});on('[data-q]',()=>{G.audio.section('title');ui.title()})};
// a new night over the same road
G.Run.prototype.again2=function(){const R0=this.R;R0.cyc++;R0.boss={};R0.bt={};R0.doors={};R0.gate=false;R0.bells={quay:1};R0.bell='quay';R0.at=null;R0.down=[];R0.drop=null;R0.curses=[];R0.sealed=[];R0.curse=null;R0.ended=null;delete R0.got.elite;if(R0.guide&&R0.guide.s)delete R0.guide.s.seven,delete R0.guide.s.three;const p=this.p;p.dead=true;G.save();this.gone=1};
G.Run.prototype.still=function(){const B=this.mkBoss('bell');G.restBao(B.a);G.setDawn(1,1)};
}
