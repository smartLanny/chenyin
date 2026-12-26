// 千管廊: the three pipes in the middle that do not sound, and the lamp behind them. The room itself is in pair_map.js.
// There is no prompt and no word on the screen. Struck, six of the nine ring and these three knock like a box; then they go down into the floor, the way they have gone down before
'use strict';
{
const V=G.PAIR,Y=V.y,LAMP=V.lamp,E={},ORD=[1,0,2],cell=[];
let t=-1,sw=null,ring=0,kn=0;
V.open=()=>t>=0;
const mid={x:0,y:Y+1,z:-50.4,s:1.2};
// ---- the stone between the hall and the room, as the lens and the darts know it
const each=f=>{const g=G.VX;for(let j=69;j<77;j++)for(let k=240;k<245;k++)for(let i=149;i<155;i++){const q=(j*g.nz+k)*g.nx+i;f(q>>3,1<<(q&7))}};
const stone=on=>{const d=G.VX.d;if(!cell.length)return;let n=0;each((b,m)=>{if(on&&cell[n++])d[b]|=m;else if(!on)d[b]&=~m})};
G.hook('props',()=>{cell.length=0;const d=G.VX.d;each((b,m)=>cell.push(d[b]&m?1:0));
  E.pipe=V.pipes.map(([x,z,h],i)=>{const m=G.SET.kit(k=>{const R=RNG(77+i),c=i===1?0xb89252:0x5f8f80,r=.4,foot=1.28;k.pipe(0,0,0,r,h,c,{seg:14});
      // a board let into the mouth, pegged, and the top closed the same way. the others stand open
      k.box(0,foot+.02,r*.87,.52,.56,.2,0x5f4636,4,{vox:false,j:.05});for(const s of[-1,1])k.lathe(s*.17,foot+.3,r*.87+.1,[[.03,0],[.03,.03],[.001,.035]],6,0x2f2722,4,{});k.lathe(0,h-.02,0,[[.33,0],[.30,.07],[.001,.08]],12,0x5f4636,4,{});
      // bright lines up and down where it has rubbed on the stone
      for(let n=0;n<11;n++){const a=(R()-.5)*2.1,y0=.35+R()*.7,L=1.2+R()*2.6,w=.010+R()*.018,q=.4,p=(b,y)=>{const e=y<foot?lerp(q*.28,q*.98,y/foot):q;return[Math.sin(b)*(e+.006),y,Math.cos(b)*(e+.006)]},cc=hex(i===1?0xf0cf86:0xb4d3bd);const[y1,y2]=Math.abs(a)<.62&&y0+L>foot-.1?[2.45+R()*.4,3.3+R()*1.2]:[y0,y0+L];
        const S=5;for(let s=0;s<S;s++){const u=lerp(y1,y2,s/S),v=lerp(y1,y2,(s+1)/S),f=e=>w/q*(1-.8*Math.abs(e*2-1));k.quad(p(a-f(s/S),u),p(a+f(s/S),u),p(a+f((s+1)/S),v),p(a-f((s+1)/S),v),cc,6)}}});
    m.position.set(x,Y,z);m.castShadow=true;return m});
  // what is left to see of them afterwards: three rims in the floor, as there were before anybody trod on them
  E.rim=G.SET.kit(k=>{for(const[x,z]of V.pipes){k.lathe(x,Y+.004,z,[[.47,0],[.47,.022],[.40,.022]],18,0x4a4038,6,{cap:false,j:0})}});
  E.ob=V.obs=V.pipes.map(([x,z])=>G.addOb(x,Y-.4,z,.62,4))});
const lay=()=>{V.pipes.forEach(([x,z,h],i)=>{const n=ORD.indexOf(i),u=t<0?0:clamp((t-.18-n*.52)/1.35),e=u*u*(3-2*u);if(E.pipe){E.pipe[i].position.set(x+(u>0&&u<1?(Math.random()-.5)*.02:0),Y-e*(h-.008),z);E.ob[i].r=u>.45?-9:.62}})};
const set=(on,now)=>{t=on?(now?99:0):-1;stone(!on);lay()};
G.hook('run',M=>set(!!(M&&!M.rush&&M.R.doors.pair),1));
const open=(M,i)=>{ORD.length=0;ORD.push(i,...(i===1?[0,2]:i===0?[1,2]:[1,0]));set(1,0);M.R.doors.pair=1;M.save()};

// ---- what a pipe answers when it is struck. i counts all nine from the left
const say=(i,x,z,y=21.6)=>{if(G.time-ring<.12)return;ring=G.time;const s={x,y,z,s:1};if(i>2&&i<6){G.sfx&&G.sfx.wood(s,1.2);G.dust(x,Y,z+.45,5,.8,.4)}else{G.sfx&&G.sfx.tinkle(s,1.5);G.burst(x,y,z+.42,6,2.4,[1.6,1.2,.6],{life:.25,size:.06})}};
const P9=Array.from({length:9},(_,i)=>[i-4,-50.6-.12*Math.abs(i-4)]);
G.hook('tick',(M,dt)=>{const p=M.p;if(!p)return;if(M.rush){if(t>=0)set(0);return}
  if(t>=0){if(t<9){const a=t;t+=dt;lay();ORD.forEach((i,n)=>{const s=.18+n*.52,q=V.pipes[i],o={x:q[0],y:Y,z:q[1],s:1.1};if(a<=s&&t>s){G.sfx&&G.sfx.slide(o,1.35);G.shakeAt(mid,.16)}if(t>s&&t<s+1.35&&Math.random()<dt*16)G.dust(o.x,Y,o.z+.3,2,1.1,.55);if(a<=s+1.33&&t>s+1.33){G.sfx&&G.sfx.thump(o,1);G.shakeAt(mid,.22)}});
      if(a<1.4&&t>=1.4){stone(false);G.sfx&&G.sfx.draft(mid)}}return}
  if(p.dead||Math.abs(p.y-20)>1.6)return;
  // some of them can step through things. whoever stands behind the pipes has opened them. (the side stairs begin at 4.9)
  if(p.z<-50&&p.z>-56.5&&Math.abs(p.x)<4.2){const i=clamp(Math.round(p.x)+1,0,2);say(3+i,i-1,-50.6);return open(M,i)}
  if(Math.abs(p.x)<6&&p.z<-46&&p.z>-50.4){
    const m=p.mv;if(p.state==='atk'&&m&&p.t>=p.wt&&p.t<=p.wt+m.ac/p.sp+dt&&p.hit!==sw){const R=m.re>0?m.re*p.s+.15:1.5/* a dart let go right in front of it is gone before anybody sees it */;let b=-1,bs=1e9;P9.forEach(([x,z],i)=>{const dx=x-p.x,dz=z-p.z,d=hyp(dx,dz)-.4,a=Math.abs(angDiff(p.yaw,Math.atan2(dx,dz)));if(d<R&&a<.75&&d+a*1.6<bs){bs=d+a*1.6;b=i}});
      if(b>=0){sw=p.hit;say(b,...P9[b]);/* whoever is busy with somebody else hears the difference and no more */if(b>2&&b<6&&!p.lock)return open(M,b-3)}}
    // rolled into: the same rule. one knock for one roll
    const go=p.state==='evade'||p.state==='blink'||p.state==='flash';if(!go)kn=0;else if(p.z<-49.5&&Math.abs(p.x)<1.5){const i=clamp(Math.round(p.x)+1,0,2);if(!kn)say(3+i,i-1,-50.6);kn=1;if(!p.lock)return open(M,i)}}
  for(const s of G.shots)if(s&&s.by&&s.by.isP&&s.z<-49.3&&s.z>-50.9&&Math.abs(s.x)<4.4&&s.y>20&&s.y<25){const i=clamp(Math.round(s.x)+4,0,8);if(s.pr9)continue;s.pr9=1;say(i,i-4,-50.6,s.y);if(i>2&&i<6&&!p.lock)return open(M,i-3)}});

// ---- the flame. it has burned all this time, and it leans when somebody opens
G.hook('prop',(M,dt)=>{if(!E.pipe)return;const p=G.P,d=p?hyp(p.x,p.z+52):99,near=G.city==='que'&&d<70;for(const m of E.pipe)m.visible=near;E.rim.visible=near&&d<40;if(!near||d>24||!p||p.y<13)return;
  const w=t>=0&&t<4?Math.sin(t*9)*.5*(1-t/4):0,[x,y,z]=LAMP,k=(t<0?.42:.42+.68*smooth(.4,3.2,t))*(.9+.08*Math.sin(G.time*7.3)+.06*Math.sin(G.time*11.9+2));
  G.spark(x+.06+w*.1,y+1.33,z,w,.5,0,.09,.34,[2.2,1.25,.42],0);if(Math.random()<dt*2)G.spark(x+.06,y+1.45,z,(Math.random()-.5)*.2,.8,0,1,.05,[1.8,1,.3],0);
  G.light(x+.55,y+1.75,z+.5,[1.9,1.15,.5],6.8,0,1.2*k)});
}
