// The seven curses of this city, counted as what they once were: seven hands at one burial. who has which, how to take back a sealed one, and the way out when nobody is missing
'use strict';
{
const ui=G.ui,{on}=ui.x,R=Math.random,P=o=>Object.assign({},G.POSE0,o);
// [curse, whose it was, the work], in the order the work is done. counted by this list and never by length: another city has its own
const LIST=[['thunder','feng','呼名'],['thread','robe','穿衣'],['hunger','mu','供饭'],['eye','hounds','守门'],['rite','heng','行礼'],['ember','xiao','开路'],['shade','shades','跟着走']],IDS=LIST.map(q=>q[0]);
const NUM='零一两三四五六七',PALE=[1.1,.35,2],hue=c=>G.CURSES[c].c||PALE;
// lit: carried, now or once. shut: sealed. left: he is down and it still lies there. none: not met
const state=(Q,c)=>Q.curses.includes(c)?'lit':Q.sealed.includes(c)?'shut':Q.boss[(LIST.find(q=>q[0]===c)||[])[1]]?'left':'none';
const many=(Q,s)=>IDS.filter(c=>state(Q,c)===s).length,full=Q=>many(Q,'lit')===7;
const why=Q=>{const L=[['shut','封着'],['left','留在原地'],['none','没遇到']].map(([s,t])=>[many(Q,s),t]).filter(q=>q[0]),n=7-many(Q,'lit');return`人手不齐，还缺${NUM[n]}样${L.length>1?'。'+L.map(([k,t])=>NUM[k]+'样'+t).join('，'):`，${n>1?'都':'还'}${L[0][1]}`}`};
const S7=G.seven={LIST,IDS,state,many,full,why,num:n=>NUM[n],seen:()=>!!(G.sv.ends&&G.sv.ends.chu)};
const ALL='七样都齐了。身后像跟着一队人';
{const c0=G.Run.prototype.curseTake;G.Run.prototype.curseTake=function(id,wear){const was=full(this.R);c0.call(this,id,wear);if(!was&&full(this.R))G.after(2.7,()=>{if(G.run===this)ui.toast(ALL)})}}
// ---------------------------------------------------------------- at the bell: seven tablets, and under them the one that was touched
let sel=null,ask=0;G.hook('rest',()=>{sel=null;ask=0},'*');
const css=c=>{const q=hue(c),m=Math.max(...q);return`rgb(${q.map(v=>Math.round(90+165*v/m)).join(' ')})`},WORD={lit:'放下了',shut:'封着',left:'还留在原地',none:'还没遇到'};
S7.html=Q=>{const more=[...Q.curses,...Q.sealed].filter(c=>!IDS.includes(c));if(!more.length&&many(Q,'none')===7)return'';
  if(!sel||!IDS.includes(sel)&&!more.includes(sel))sel=Q.curse||Q.curses[0]||Q.sealed[0]||IDS.find(c=>state(Q,c)==='left');
  const s=state(Q,sel),C=G.CURSES[sel],w=Q.curse===sel,job=(LIST.find(q=>q[0]===sel)||[])[2],held=s==='lit'||s==='shut';
  return`<p class="lab">诅咒，一次只能背一个</p><div class="sv7">${[...LIST,...more.map(c=>[c,,G.CURSES[c].n])].map(([c,,n])=>{const q=state(Q,c);return`<button data-k="${c}" aria-label="${q==='none'?'':n+'，'}${Q.curse===c?'背着':WORD[q]}" class="${q}${Q.curse===c?' on':''}${c===sel?' at':''}${more.includes(c)?' xt':''}" style="--c:${css(c)}"><b>${q==='none'?'':n}</b></button>`}).join('')}</div>
  <div class="sd7"><p><b>${held?C.n:s==='left'?job:'　'}</b><i>${w?'背着':WORD[s]}</i></p><span>${held?ask?G.run.R.boss.bell||Object.keys(G.sv.ends||{}).length?'拆开就算背过，「沉钟」这一轮就推不动了。':'拆开就算背过。往后，钟会认得你。':C.up+'。'+C.down:s==='left'?C.from+'倒下的地方。回去碰它，才算接过来':'不知道在谁手里'}</span>${s==='lit'?`<button class="btn" data-w>${w?'放下':'背起来'}</button>`:s==='shut'?`<button class="btn" data-u>${ask?'还是拆开':'拆封'}<small>还掉那口息，不能再封</small></button>`:''}</div>`};
S7.wire=(M,draw)=>{const Q=M.R,p=M.p,fit=()=>{M.refit();p.hp=p.hpM;p.heals=p.healM;M.save();draw()};
  on('[data-k]',b=>{sel=b.dataset.k;ask=0;draw()});on('[data-w]',()=>{Q.curse=Q.curse===sel?null:sel;fit()});
  on('[data-u]',()=>{if(!ask&&!Q.curses.length){ask=1;draw();return}ask=0;const was=full(Q);Q.sealed=Q.sealed.filter(c=>c!==sel);if(!Q.curses.includes(sel))Q.curses.push(sel);G.sfx&&G.sfx.curse(p);fit();ui.toast(!was&&full(Q)?ALL:G.CURSES[sel].n+'拆开了，息少了一口')})};
// ---------------------------------------------------------------- nobody is missing
const lin=u=>u,GOLD=[2.3,1.45,.55],A0=V3(),ABOARD=P({w:[-.2,-.62,.12],d:[.08,-.9,.3],lh:[.2,-.62,.1],c:[.04,0,0],hd:[-.06,0,0],fw:.4});
const hire=()=>{const L=G.actors,n=L.length,a=new G.Actor('lao',{x:0,y:0,z:0,yaw:0});L.length=n;a.mon=a.act=true;a.npc=1;a.up=a.hy=a.hp_=a.lk=0;a.state='free';a.posK=()=>[G.IDLE.pole2,7];return a};
// the mist lies on the water and would hide their feet, as it would the boat's side
const haze=(a,u)=>{for(const g of[a.mesh,a.cape&&a.cape.mesh])if(g)g.traverse(m=>{for(const q of[].concat(m.material||[]))if(q.uniforms&&q.uniforms.uFogY)q.uniforms.uFogY=u})};
const fire=a=>{G.scene.remove(a.mesh);if(a.ghost)G.scene.remove(a.ghost);if(a.cape)G.scene.remove(a.cape.mesh);if(a.trail)G.scene.remove(a.trail.m)};
// whoever leaves in the middle of it must find the old man back on his pier
let undo=null;{const o0=G.cineOff;G.cineOff=()=>{if(undo)undo();o0()}}
S7.film=(M,a,over,crowd)=>{const p=G.P,r=a.rig,[X0,Y0,Z0]=G.TITAN.SEAT,LS=innerWidth>innerHeight,say=G.cap,AT=LIST.map(q=>G.BOSSES[q[1]].rem),C=IDS.map(c=>{const q=hue(c),m=Math.max(...q);return q.map(v=>v/m*1.25)});
  const LAND=[.9,1.45,2,2.55,3.1,3.65,4.2],HIT=[8.7,13.4,15.5,18.6,21.8,24,27.2],EV=[];let lao=null;const boat=G.quayBoat,old=G.folks.find(f=>f.id==='lao'),w0=old&&old.when;
  // the shots on the summit are measured from his seat, so that they move with it
  const by=q=>q.map((v,i)=>i<6?v+G.TITAN.SEAT[i%3]:v);
  p.reset(X0+.2,Y0,Z0+14,0);p.state='act';p.t=0;p.aT=99;p.aP=ABOARD;
  // he has no hand free, so it is the forehead
  HIT.forEach((t,i)=>EV.push([t-.8,()=>{r.lk=r.hk=4;r.head(0,.7,-.3,.6);r.leanT=[.02,0,0];r.hdT=[.12,0,0]}],[t-.17,()=>{r.lk=r.hk=12;r.head(0,-1.5,2.5,.17,u=>u*u);r.leanT=[.3,0,0];r.hdT=[.95,0,0]}],
    [t,()=>{const b={x:p.x,y:p.y,z:p.z};r.j=.09;G.sfx&&(G.sfx.bell(b),G.sfx.knock(b));G.shake(i?.08:.22);r.world(2,0,2.2,1.6,A0);G.ringFx(X0,Y0,Z0+3.5,2,i?15:11,1.6,[1.2,.95,.5],.7);G.light(A0.x,A0.y,A0.z+1.5,GOLD,16,.9,1.6);if(!i)G.burst(A0.x,A0.y,A0.z+.4,18,3,GOLD,{life:.7,size:.1});const q=AT[i];G.ringFx(q[0],Math.max(q[1],-1.2),q[2],1,16,2,C[i],1)}],
    [t+.5,()=>{r.lk=r.hk=3;r.head(0,0,0,1.1);r.leanT=[.14,0,0];r.hdT=[.4,0,0]}]));
  undo=()=>{undo=null;if(old)old.when=w0;if(lao){fire(lao);lao=null}haze(p,G.U.uFogY);p.posK=null;p.walkThru=0};const clean=()=>{undo();p.state='free';G.focus=p;M.R.curse=null;M.refit()};
  G.film({T:49,skip:1,boat:1,fc:[.93,.88,.78],fade:[[0,.8,1,0],[36.2,37,0,1],[37.2,38.4,1,0],[47,48.8,0,1]],end:()=>{clean();over()},shots:[
    [0,7,by([1.5,1.1,20.2,.1,LS?1.7:2.2,10.4,56]),by([1.1,1.2,18.8,.1,LS?1.9:2.5,10.4,54]),lin],
    [7,3.8,by([-4.6,2.6,17,.1,6,4.4,58]),by([-4.2,2.4,16.2,.1,5.8,4.4,56]),lin],
    [10.8,20.2,LS?[-6,30,142,-4,12,-10,52]:[0,56,138,-4,8,-10,56],LS?[-5,27,133,-5,12,-10,51]:[-5,69,172,-7,4,0,60],LS?EASE.io:lin],
    [31,6,by(LS?[4.6,1.6,26,0,5.2,3.4,62]:[3.4,1.5,21,0,4.6,3.4,60]),by(LS?[4,1.6,24.6,0,4.8,3.4,60]:[2.8,1.5,19.6,0,4.2,3.4,58]),lin],
    [37,5.4,[-10.4,.5,122.6,-5.4,LS?-.2:.6,113,50],[-11.2,.5,121.8,-6.6,LS?-.2:.6,113,50],lin],
    [42.4,6.4,LS?[-7,3.3,84.6,-11.2,1.5,105,48]:[-7,3.5,84.8,-12,1.2,105,56],LS?[-7,3.5,84.4,-11.4,1.6,105,46]:[-6.9,3.7,84.6,-12,1.4,105,54],lin]],
   tk:(t,dt)=>{
     // up from the seven places in the city, one after another, on to one back
     LAND.forEach((T0,i)=>{const u=(t-T0+.85)/.85;if(u<0||u>1)return;const q=AT[i],l=hyp(q[0]-p.x,q[2]-p.z)||1,e=u*u,k=(1-e)*13,x=p.x+(q[0]-p.x)/l*k+Math.sin(u*7+i)*(1-u),y=lerp(p.y+6.5,p.y+1.2,e),z=p.z+(q[2]-p.z)/l*k;for(let n=0;n<3;n++)G.spark(x+(R()-.5)*.1,y+(R()-.5)*.1,z+(R()-.5)*.1,(R()-.5)*.5,(R()-.5)*.5,(R()-.5)*.5,.55,.2+.12*R(),C[i],0,{dr:2});G.light(x,y,z,C[i],6,0,1.2)});
     if(t<10.8)for(let i=0;i<7;i++)if(t>LAND[i]&&R()<dt*9){const g=R()*TAU;G.spark(p.x+Math.cos(g)*.5,p.y+.2+R()*1.3,p.z+Math.sin(g)*.5,0,.6,0,1.1,.09,C[i],0)}
     // a lamp where each of them fell, and from every lamp a few lights walking to the ground that has been dug
     if(t>8&&t<37)for(let i=0;i<7;i++){const a=t-HIT[i];if(a<0)continue;const q=AT[i],y=Math.max(q[1],0),f=Math.min(1,a*2);G.light(q[0],y+3,q[2],C[i],20,0,1.3*f);if(t<10.8||t>31)continue;if(R()<dt*15)G.spark(q[0]+(R()-.5)*1.1,y+1+R()*2,q[2]+(R()-.5)*1.1,(R()-.5)*.12,3.2+R()*2.6,(R()-.5)*.12,2.6+R()*1.8,(.55+R()*.6)*(LS?1.5:1.75),C[i],0,{dr:.02});
       if(i!==5&&a>1&&R()<dt*2){const e=AT[5],T1=7;G.spark(q[0]+(R()-.5)*2,y+1.6,q[2]+(R()-.5)*2,(e[0]-q[0])/T1,(e[1]+1.5-y-1.6)/T1,(e[2]-q[2])/T1,T1,LS?1:1.15,GOLD,0,{dr:0})}}
     if(t>28&&t<31&&R()<dt*20)crowd(1);
     if(t>32.6&&t<37&&R()<dt*26)G.spark((R()-.5)*9,Y0+1+R()*8,Z0+3+(R()-.5)*5,(R()-.5)*.3,1+R()*1.4,.3,2.6,.12+R()*.12,GOLD,0,{dr:.2});
     if(lao){const u=clamp((t-38.6)/9.4),e=u*u*(1.4-.4*u),x=-4.6-e*10,y=-2.12+Math.sin(G.time*1.1)*.05,z=113.6+e*10,w=2.27,s=Math.sin(w),c=Math.cos(w);boat.visible=true;boat.position.set(x,y,z);boat.rotation.set(Math.sin(G.time*.8)*.018,w,Math.sin(G.time*.63)*.03,'YXZ');G.light(x-s*3.7,y+2.45,z-c*3.7,[1.7,1.05,.42],8,0,1.3);
       p.hp=p.hpM;p.state='leap';p.walkThru=1;p.t=0;p.x=x-s*.8;p.y=p.ly=y+.42;p.z=z-c*.8;p.lp={x0:p.x,y0:p.y,z0:p.z,x1:p.x,y1:p.y,z1:p.z,T:9};p.yaw=p.faceT=w+PI;lao.x=x+s*1.35;lao.y=y+.42;lao.z=z+c*1.35;lao.yaw=lao.homeYaw=w+PI;lao.t+=dt;lao.pose(dt);
       if(u>0&&R()<.4)G.spark(x+s*3.3+(R()-.5),y+.1,z+c*3.3+(R()-.5),s*.4,.05,c*.4,2.2,.5,[.5,.46,.42],1,{a:.22,gs:1})}},
   ev:[...EV,...LAND.map((t,i)=>[t,()=>{G.ringFx(p.x,p.y,p.z,.3,3.4,.9,C[i],.7);G.light(p.x,p.y+1.2,p.z,C[i],8,.7,1.6);G.sfx&&G.sfx.curse(p);G.shake(.06)}]),
     [1.2,()=>say('你没有接')],[4.3,()=>say('人手齐了')],[6.7,()=>say('')],
     [11.2,()=>say('喊到第四声。山下有人答了：在')],[14.6,()=>say('衣裳穿好了。饭也供上了')],[18.8,()=>say('灯点上了。狗也喂过了')],[23.2,()=>say('九日到了。坟也挖好了')],[27.4,()=>say('后头跟着五个人。有一个走路像你')],[30.6,()=>say('')],
     [31,()=>{r.nw=null;r.head(0,0,0,.1);r.lk=r.hk=.8;r.hdT=[.5,0,0];r.leanT=[.16,0,0];p.reset(X0-.6,Y0,Z0+13.8,PI)}],[31.6,()=>say('轮到他，没有名字可喊。他松开了手')],[33.2,()=>{r.bk=1.4;r.bellT=[0,-.5,1.1,0];r.hdT=[.72,0,0];r.leanT=[.24,0,0];for(let i=0;i<2;i++){const q=i?-1:1;r.go(i,q*4.8,1.9,6.4,2.8,{d:[q*.12,-.1,1],f:[0,-1,.1],c:.12})}}],[36,()=>say('')],
     [37,()=>{if(!boat)return;if(old)old.when=()=>false;lao=hire();haze(lao,{value:-4.6});haze(p,{value:-4.6});p.posK=()=>[ABOARD,9];p.reset(-4,-1.6,112.8,0);G.cine().open=1}],[38.2,()=>say('绳上第六个结，他没有打')],[42.1,()=>say('')],[43,()=>say('他问你叫什么。你答不上来')],[47.4,()=>say('')]]})};
}
