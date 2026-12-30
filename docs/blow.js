// what can be done about each blow, and the light that says so before it falls. three kinds, no more, or nobody would remember them.
// 0, everything that is not listed: one arm and one weapon. turn it and he stops.
// 1: the whole of him is behind it. it can be turned, it counts, but he comes on.
// 2: hooves, teeth, shoulders, wind, a hand that wants to hold you. there is nothing to turn: get out of the way.
// a bar of poise beaten empty stops all three
'use strict';
{
const MV=G.MOVES,HOT=[2.3,.42,.13],VIO=[1.5,.3,2.4];
// who, then the numbers of the moves of the first kind, then of the second. the numbers are places in G.MOVES[who].L
const T={
 bearer:[[0],[2]],bei:[[0],[2,3]],drum:[[0],[]],gao:[[4],[]],jiguan:[[],[2,3]],
 mu:[[2,5],[3,4,6]],heng:[[2,10,11],[6]],er:[[0,4,5,9],[]],
 sh_xun:[[5],[]],sh_shi:[[2,4,5,6],[3]],sh_du:[[2,3],[]],sh_zhu:[[],[5]],sh_jiang:[[2,4],[]],
 me_xun:[[7],[]],me_shi:[[2,5],[4]],me_du:[[6],[]],me_zhu:[[],[2]],me_jiang:[[2,5],[]],
 ling:[[5,11,12,13],[0,2,3,15]],feng:[[2,10,14,16,18,20],[3,4,5,6,21,23,24,25]],su:[[8],[]],dang:[[2,6],[3,4,5,7]],bandit:[[2,7],[9]],
 bao:[[1,2,3],[4,5,6,7,8,9]],ding:[[2,3,6,7,10,12],[5,11]],xie:[[2,9,10],[6]]};
for(const k in T)T[k].forEach((L,i)=>{for(const n of L){const m=MV[k]&&MV[k].L[n];if(m)m.gd=i+1;else console.warn('blow.js: no such move',k,n)}});
G.grade=m=>m.grab||m.thr?2:m.gd||0;
// does this one hurt by itself, or does it only send something. what it sends may still be of the kind that nobody turns
const bare=m=>m.d>0||m.shock||m.grab||m.rings||m.gd>1;
const light=G.blowLight=m=>bare(m)?G.grade(m):0;
const A=G.Actor.prototype;
// said once on a road, and never again
const once=(k,t)=>{const R=G.run&&G.run.R;if(R&&R.les&&!R.les[k]&&!G.run.rush){R.les[k]=1;G.ui.toast(t)}};G.blowTold=once;
// what each of them can do about it
const VI={shi:'发紫光的招挡得住，但是费体力。抓人的手除外',zhu:'发紫光的招也吞得下，抓人的手除外',jiang:'发紫光的招缠不住，只能躲',du:'发紫光的招打不断，只能躲'};
// red. red with a ring round it. violet, and a slit like an eye. the shape says it as well as the colour
A.glint=function(p,m,k=1){const g=light(m),s=Math.min(1.9,this.s)*k;
  G.ui.cues.flash(this,m,p,g);
  if(g===2){if(this.boss)once('vi',VI[G.P&&G.P.id]||'发紫光的招弹不开，只能躲');G.spark(p.x,p.y,p.z,0,0,0,.40,s*1.1,[1.5,.28,2.3],0);G.spark(p.x,p.y,p.z,0,0,0,.40,s*1.8,[2.0,.8,2.6],3);G.light(p.x,p.y,p.z,[1.4,.3,2.2],6,.4,1.4);return}
  G.spark(p.x,p.y,p.z,0,0,0,.26,s*1.3,G.HOT,0);if(g)G.spark(p.x,p.y,p.z,0,0,0,.36,s*2.5,G.HOT,2)};
// and all through the wind-up, whatever is going to do it is lit the same way
A.tint=function(m){this.own.uTelC.value.set(...(light(m)===2?VIO:HOT))};
// a man on a beast: when it is the beast that strikes, the light is on the beast. L: the kinds of move that are the beast's, and which bones do them, first and last
G.beastTel=(a,h,L)=>{const m=a.mv,b=a.state==='atk'&&m&&L[m.rd],u=h.own;a.own.uTelM.value=b?4095:0;if(b){u.uTelM.value=64*(b[0]+1)+b[1];u.uTelC.value.copy(a.own.uTelC.value)}u.uTel.value=b?a.own.uTel.value:0};
// the last word to the dead: what sort of blow it was. a hand that holds has said so itself
G.blowSay=m=>{const g=bare(m)&&!m.grab&&!m.thr?G.grade(m):0;return g===2?'弹不开。':g?'弹得开，他不停。':''};
}
