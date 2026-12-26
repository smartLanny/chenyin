// What a finishing blow does to the great ones: each goes down his own way. poses while the guard is open, under the blows, and getting up
'use strict';
{
const P=o=>Object.assign({},G.POSE0,o),R=()=>Math.random(),V=V3();
// how hard the last blow that landed still shakes him, and which one it was. s: how fast it leaves him
const jolt=(t,H,s=.22)=>{let i=-1;for(let q=0;q<H.length;q++)if(t>=H[q][0])i=q;return i<0?[0,-1,0]:[Math.max(0,1-(t-H[i][0])/(i===H.length-1?s*2.2:s)),i,t-H[i][0]]};
const add=(p,o)=>{const r={...p};for(const n in o)r[n]=p[n].length?p[n].map((v,i)=>v+o[n][i]):o[n];return r};
const at=(x,b,y,z)=>x.rig.world(b,0,y,z,V);
const VIC=G.VIC={};
// ---- 守闸二郎: fired clay. he does not bend, he tilts, and pieces come off him. his hand goes to the brow at the last
const E0=P({h:[0,-.44,.02],hr:[.1,0,0],c:[.30,.10,0],hd:[.34,0,0],w:[-.06,-.16,.46],d:[-.04,.99,.1],lh:[.10,.04,.46],fw:1.5}),E1=P({h:[0,-.46,-.10],hr:[-.10,0,0],c:[-.12,.18,.12],hd:[-.16,.2,.1],w:[-.30,-.26,.34],d:[-.30,.92,.2],lh:[.03,.36,.24],fw:1.6});
const CLAY=[[.62,.47,.34],[.35,.44,.40],[.55,.24,.18]];
VIC.er={open:(t)=>[E0,11],
 ex(t,H){const[j,i]=jolt(t,H,.3),L=H.length-1;if(i<0)return[E0,14];if(i<L)return[add(E0,{hr:[-.16*j,0,.10*j*(i%2?1:-1)],c:[-.10*j,0,0],h:[0,.02*j,-.10*j]}),j>.7?60:16];return[E1,j>.8?60:9]},
 rise:u=>[u<.45?E0:P({h:[0,-.2,0],c:[.16,0,0],w:[-.12,-.1,.42],d:[-.04,.99,.1],lh:[.05,.06,.42],fw:1.4}),7],
 on(x,a,i,fin){at(x,1,.1,.2);const n=fin?34:12;for(let q=0;q<n;q++){const c=CLAY[q%3],h=R()*TAU,v=1.5+R()*(fin?4:2.4);G.spark(V.x,V.y+(R()-.5)*.6,V.z,Math.sin(h)*v,1+R()*3.2,Math.cos(h)*v,.7+R()*.5,.10+R()*.14,c,1,{g:11,a:.95,dr:.9})}G.dust(x.x,x.y,x.z,fin?14:4,2,.8);if(fin){at(x,2,.24,.16);for(let q=0;q<16;q++)G.spark(V.x,V.y,V.z,(R()-.5)*3,1+R()*3,(R()-.5)*3,.7,.14,[2.4,1.7,.6],3);G.light(V.x,V.y,V.z,[2.6,1.8,.7],9,.4,1.8)}},
 tick(x,t,H,dt){if(t>H[H.length-1][0]){at(x,2,.24,.17);if(R()<dt*46)G.spark(V.x,V.y,V.z,(R()-.5)*.5,-.4-R(),(R()-.5)*.5,.6,.12,[2.2,1.5,.5],0,{g:3})}}};
// ---- 执礼·衡: he takes it kneeling properly, back straight. only the last one makes him bow, all the way to the stone
const H0=P({h:[0,-.50,0],hr:[0,0,0],c:[.04,0,0],hd:[.06,0,0],w:[-.32,-.46,.12],d:[-.86,-.28,.40],lh:[.24,-.46,.24],fw:.5}),H1=P({h:[0,-.50,-.06],hr:[.34,0,0],c:[.98,0,0],hd:[.42,0,0],w:[-.30,-.30,.60],d:[-.45,-.06,.9],lh:[.24,-.34,.62],fw:.5});
VIC.heng={open:t=>[H0,10],
 ex(t,H){const[j,i]=jolt(t,H,.2),L=H.length-1;if(i<0)return[H0,14];if(i<L)return[add(H0,{h:[0,.01*j,-.05*j],c:[-.16*j,.05*j*(i%2?1:-1),0],hd:[-.08*j,0,0]}),j>.6?60:22];if(j>.55)return[add(H0,{h:[0,.02,-.1],c:[-.34,0,0],hd:[-.42,0,0]}),46];return[H1,10]},
 rise:u=>[u<.5?H1:H0,9],
 on(x,a,i,fin){if(!fin)return;at(x,1,.2,.1);for(let q=0;q<26;q++)G.spark(V.x+(R()-.5)*.5,V.y+(R()-.3)*.7,V.z+(R()-.5)*.5,(R()-.5)*1.6,.7+R()*1.4,(R()-.5)*1.6,1.6+R()*.8,.12+R()*.08,[.86,.84,.78],1,{a:.9,g:1.1,dr:.35})}};
// ---- 吞风者: everything he has swallowed wants out. he holds it in with both arms, then cannot
const M0=P({h:[0,-.36,-.06],hr:[.22,0,0],c:[.62,0,.06],hd:[.46,.1,.1],w:[-.52,-.44,-.02],d:[-.72,-.46,.18],lh:[.06,-.36,.36],fw:1.6}),M1=P({h:[0,-.30,-.08],hr:[-.18,0,0],c:[-.56,.05,0],hd:[-.78,.05,.05],w:[-.58,-.36,-.10],d:[-.80,-.50,-.1],lh:[.54,-.30,-.02],fw:1.8});
VIC.mu={open:t=>[add(M0,{c:[.04*Math.sin(t*6),0,0]}),9],
 ex(t,H,x){const[j,i,e]=jolt(t,H,.24),L=H.length-1;if(i<0)return[M0,14];if(i<L){x.rig.puff=j*.8;return[add(M0,{h:[0,.04*j,-.12*j],c:[-.46*j,0,.1*j],hd:[-.6*j,0,0]}),j>.6?60:16]}x.rig.puff=Math.max(0,1.2-e*1.6);return[add(M1,{hd:[0,Math.sin(e*31)*.05*j,0],c:[Math.sin(e*37)*.03*j,0,0]}),j>.8?60:12]},
 rise:(u,x)=>{x.rig.puff=0;return[M0,7]},
 on(x,a,i,fin){if(fin&&G.sfx&&G.sfx.gust)G.sfx.gust(x)},
 tick(x,t,H,dt){const[j,i,e]=jolt(t,H,.24),fin=i===H.length-1;if(i<0||e>(fin?.75:.14))return;x.rig.world(2,0,.10,.24,V);const ux=Math.sin(x.yaw),uz=Math.cos(x.yaw),n=dt*(fin?230:100);for(let q=0;q<n;q++){const v=fin?6+R()*6:3+R()*2,s=(R()-.5)*(fin?2.6:1.6);G.spark(V.x,V.y,V.z,ux*v*.42+uz*s,v*(fin?.86:.5),uz*v*.42-ux*s,.4+R()*.4,.12+R()*.34,[.56,.60,.58],1,{a:.22,gs:1.1,dr:.4})}if(fin&&R()<dt*50)G.spark(V.x,V.y,V.z,ux*3+(R()-.5)*3,6+R()*5,uz*3+(R()-.5)*3,.8,.12,[2.4,1.1,.4],3)}};
// ---- 五影: somebody else's body, held together by habit. it comes apart like smoke and is slow to remember itself
const S0=P({h:[0,-.10,.02],hr:[.06,0,0],c:[.34,.14,.10],hd:[.62,.1,.2],w:[-.28,-.58,.08],d:[-.10,-.72,.66],lh:[.26,-.60,.10],fw:.8}),S1=P({h:[0,-.04,-.18],hr:[-.24,.1,0],c:[-.66,.24,.12],hd:[-.52,.2,.16],w:[-.52,-.04,-.20],d:[-.75,.30,-.5],lh:[.54,.02,-.18],fw:1.0});
VIC.shade={open:t=>[add(S0,{hr:[0,0,.05*Math.sin(t*3.1)],c:[0,.06*Math.sin(t*2.3),0]}),7],
 ex(t,H,x){const[j,i]=jolt(t,H,.26),L=H.length-1;if(i<0)return[S0,14];if(i<L)return[add(S0,{c:[-.5*j,.4*j*(i%2?1:-1),0],hd:[-.6*j,0,0],w:[-.1*j,.3*j,-.1*j],lh:[.1*j,.3*j,-.1*j]}),j>.6?60:13];return[j>.42?S1:S0,j>.8?60:7]},
 rise:u=>[S0,8],
 tick(x,t,H,dt){const[j,i,e]=jolt(t,H,.3);if(i<0)return;const fin=i===H.length-1,k=fin?smooth(0,.10,e)*(1-smooth(.28,.8,e))*.62:j*.24;x.thin=k;if(R()<dt*(fin&&e<.4?190:40)){const h=R()*TAU;G.spark(x.x+(R()-.5)*.5,x.y+.4+R()*1.2,x.z+(R()-.5)*.5,-Math.sin(x.yaw)*(1+R()*2)+Math.sin(h),.4+R(),-Math.cos(x.yaw)*(1+R()*2)+Math.cos(h),.9,.3+R()*.3,[.045,.04,.06],1,{a:.7,dr:.4})}},
 end(x){x.thin=0}};
// ---- 守陵将·骁: up on the horse he is thrown back across its rump; on foot he hangs on to his own blade
const L0=P({c:[.52,-.05,.10],hd:[.5,.1,.2],w:[-.36,-.44,.16],d:[-.25,-.30,.92],lh:[.16,-.32,.36]}),L1=P({c:[-.82,.12,.10],hd:[-.62,.2,.1],w:[-.56,.02,-.24],d:[-.70,.45,-.55],lh:[.52,.10,-.10]}),L2=P({h:[0,-.42,.03],hr:[.16,0,0],c:[.46,.06,0],hd:[.36,0,0],w:[-.04,-.12,.44],d:[-.03,.99,.12],lh:[.08,-.02,.44],fw:1.6}),L3=P({h:[0,-.36,-.16],hr:[-.22,.1,0],c:[-.42,.42,.12],hd:[-.36,.4,.1],w:[-.44,-.20,.20],d:[-.55,.80,.1],lh:[.52,-.10,.0],fw:1.9});
VIC.ling={open:(t,x)=>[x.mtd?L0:L2,9],
 ex(t,H,x){const[j,i]=jolt(t,H,.26),L=H.length-1,A=x.mtd?L0:L2;if(i<0)return[A,12];if(i<L)return[add(A,{c:[-.42*j,.2*j*(i%2?1:-1),0],hd:[-.5*j,0,0],h:x.mtd?[0,0,0]:[0,.03*j,-.1*j]}),j>.6?60:15];return j>.36?[x.mtd?L1:L3,j>.8?60:8]:[A,8]},
 rise:(u,x)=>[x.mtd?L0:L2,8],
 on(x,a,i,fin){if(x.mtd){x.shy=fin?.55:.2;if(fin&&G.sfx&&G.sfx.neigh)G.sfx.neigh(x)}at(x,2,.3,0);for(let q=0;q<(fin?22:7);q++)G.spark(V.x+(R()-.5)*.3,V.y,V.z+(R()-.5)*.3,(R()-.5)*2.6,1+R()*3,(R()-.5)*2.6,.5+R()*.4,.12+R()*.12,[2.4,.8,.2],0,{dr:.4})}};
// ---- 素: like something hung on threads. every blow cuts one, the last cuts them all
const N0=P({h:[0,-.47,.0],hr:[.06,0,0],c:[.22,.10,.06],hd:[.34,-.1,.12],w:[-.30,-.50,.16],d:[-.84,-.40,.36],lh:[.10,.02,.30],fw:.6}),N1=P({h:[0,-.40,-.12],hr:[-.20,.05,0],c:[-.52,.1,.06],hd:[-.66,.1,0],w:[-.58,.14,-.02],d:[-.5,.8,.2],lh:[.58,.18,-.02],fw:.8}),N2=P({h:[0,-.50,.02],hr:[.2,0,0],c:[.86,.06,.10],hd:[.72,.1,.24],w:[-.24,-.62,.22],d:[-.3,-.5,.8],lh:[.22,-.64,.24],fw:.6});
VIC.su={open:t=>[N0,10],
 ex(t,H){const[j,i]=jolt(t,H,.22),L=H.length-1;if(i<0)return[N0,14];if(i<L)return[add(N0,i%2?{c:[-.2*j,-.4*j,-.2*j],lh:[.24*j,.3*j,-.2*j],hd:[-.4*j,0,0]}:{c:[-.24*j,.4*j,.2*j],w:[-.24*j,.56*j,-.16*j],hd:[-.4*j,0,0]}),j>.6?60:15];return j>.55?[N1,j>.85?60:20]:[N2,j>.3?22:9]},
 rise:u=>[u<.4?N2:N0,8],
 on(x,a,i,fin){G.sfx&&G.sfx.twang&&G.sfx.twang(x,fin?.7:1.2);for(const b of fin?[5,8,2]:[i%2?5:8]){x.rig.world(b,0,0,0,V);for(let q=0;q<16;q++)G.spark(V.x,V.y+q*.16,V.z,(R()-.5)*1.4,-.3-R()*.6,(R()-.5)*1.4,.4+R()*.5,.07,[2.2,.35,.16],0,{g:2.4})}}};
// what he looks like right now, if he is one of them
G.vicOf=x=>x.boss&&!x.def.titan&&!x.wr?VIC[x.def.base?'shade':x.id]:null;
G.vicPose=(V,x)=>{const a=x.xb;if(x.ex&&a&&a.E&&a.xt===x){x.vU=0;return V.ex(a.t,a.E.hits,x)}if(x.ex)return V.rise(x.vU=(x.vU||0)+(G.dt||1/60),x);const h=x.opn?.42:.2;return x.t<h?null:V.open(x.t,x)};
}
