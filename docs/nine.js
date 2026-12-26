// Nine lamps on the outside of the hall on the ridge, one for every day a body is watched. While 穆 breathed, no flame in this city stood up.
// Once the wind has dropped they come on one after another, and stop at the eighth: he up there has not finished counting. That is all the pointing there is: no arrow, no words
'use strict';
{
const T=THREE,H=[-34,22,-8],RO=11.72,A0=.34,ST=.116,N=9,LAST=N-1,WARM=0xa88455,INK=0x241d1c,OLD=0x4a3a30,ROPE=0x7d6c54,o={vox:false};
// where lamp i hangs: angle round the hall, height of its middle
const an=i=>A0+(LAST/2-i)*ST,ly=i=>19.35-.45*(1-((i-4)/4)**2),at=(i,r=RO)=>[H[0]+Math.cos(an(i))*r,ly(i),H[2]+Math.sin(an(i))*r];
const S=G.NINE={n:0,at,on:M=>!!(M&&!M.rush&&!M.again&&G.city==='que'&&M.R.boss.mu&&!M.R.boss.heng)};
const PR=[[.10,-.46],[.30,-.40],[.385,-.16],[.385,.16],[.30,.40],[.10,.46]];
let D={},t=0;
// they take their time while he has his back to them, and get on with it once he has turned round to see what that sound was
const V=new T.Vector3(),looks=()=>{V.set(...at(Math.min(S.n,LAST-1))).project(G.cam);return Math.abs(V.x)<.95&&Math.abs(V.y)<.9&&V.z<1};
G.hook('props',()=>{const kit=G.SET.kit;
  D.frame=kit(k=>{const R=RNG(909);for(let i=0;i<N;i++){const[x,y,z]=at(i),a=an(i),c=Math.cos(a),s=Math.sin(a),p=(r,h)=>[H[0]+c*r,h,H[2]+s*r];
    // an arm of old wood wedged under the rail, a cord, the lamp, and a strip of white paper under it
    k.tube([p(10.6,21.72),p(11.3,22.02),p(RO+.12,22.2)],.075,6,OLD,4,{cap:1});k.tube([p(11.05,21.2),p(11.42,22.0)],.05,5,OLD,4);k.tube([p(RO,22.16),p(RO+(R()-.5)*.03,y+.5)],.022,4,ROPE,4);
    k.lathe(x,y,z,PR,14,0x8f8169,7,{cap:false,j:.05});for(const[h,r]of[[-.27,.35],[0,.402],[.27,.35]])k.lathe(x,y+h,z,[[r,-.014],[r+.022,0],[r,.014]],14,0x5a4634,4,{cap:false,j:0});for(const[h,r]of[[-.50,.17],[.42,.17]])k.lathe(x,y+h,z,[[r*.7,0],[r,.02],[r,.09],[r*.6,.12]],12,INK,4,{j:0});
    const w=.11,l=.62+R()*.4,q=[c*.012,s*.012],e=(u,h)=>[x-s*u,y-.5-h,z+c*u];k.quad([...e(w,l)],[...e(-w,l)],e(-w,0),e(w,0),k.col(0xb9ad93,.06),7,(a1,b1)=>(1-b1)*.5);k.quad(e(-w,l),e(w,l),e(w,0),e(-w,0),k.col(0xb9ad93,.06),7,(a1,b1)=>(1-b1)*.5)}});
  // the same lamps once more with a flame in them. how many of them are drawn says how far the count has come
  D.lit=kit(k=>{for(let i=0;i<LAST;i++){const[x,y,z]=at(i),n0=k.single.ix.length;k.lathe(x,y,z,PR.map(([r,h])=>[r*1.035,h*1.01]),14,WARM,8,{cap:false,j:0});D.per=k.single.ix.length-n0}});
  D.lit.castShadow=false});
G.hook('run',M=>{S.n=S.on(M)?LAST:0;t=S.n?0:2.2});
G.hook('down',(M,id)=>{if(id==='mu'&&!M.rush){S.n=0;t=1.5}});
// whoever wakes under the bell wakes with his face to them
G.hook('place',(M,B)=>{if(B.id!=='hub'||!S.on(M))return null;const yaw=Math.atan2(H[0]-B.x,H[2]-B.z),x=B.x-Math.sin(yaw)*2.3,z=B.z-Math.cos(yaw)*2.3;return{x,y:B.y,z,yaw}});
G.hook('prop',(M,dt)=>{if(!D.lit)return;const p=G.P,dist=M&&p&&G.city==='que'?hyp(p.x-H[0],p.z-H[2]):999,near=dist<95,seen=dist<130;/* 义庄 and its bell are a hundred and six away, with the hall in plain view */D.frame.visible=seen;
  if(M&&S.on(M)){if(S.n<LAST&&!(M.after>0)&&!G.cine()&&!G.paused&&(t-=dt*(!S.n||looks()?1:.27))<0){t=.66;const[x,y,z]=at(S.n++);
      // the stroke comes from that side, close enough to be heard down in the court
      const d=hyp(x-p.x,z-p.z)||1,q=Math.min(1,9/d),s={x:lerp(p.x,x,q),y:p.y+1,z:lerp(p.z,z,q)};if(near&&G.sfx){G.sfx.ui&&G.sfx.ui(74);G.sfx.flare&&G.sfx.flare(s,.28)}
      if(near)G.burst(x,y+.1,z,9,1.1,[1.6,1.1,.5],{life:.7,size:.16,up:.8})}}
  else if(S.n>0&&!(M&&M.after>0)&&(t-=dt)<0){t=.3;S.n--;const[x,y,z]=at(S.n);if(near)for(let i=0;i<4;i++)G.spark(x,y+.4,z,(Math.random()-.5)*.3,.7,(Math.random()-.5)*.3,1.6,.4,[.2,.2,.22],1,{a:.35,gs:.8,dr:.4})}
  const n=S.n;D.lit.visible=seen&&n>0;if(!D.lit.visible)return;D.lit.geometry.setDrawRange(0,D.per*n);
  // what falls on the wall behind them. two lights stand for all eight
  const fl=1+.05*Math.sin(G.time*5.1)+.04*Math.sin(G.time*8.3+1),k=n/LAST;for(const i of[1.6,5.4]){const c=clamp((n-i+2.6)/3.2);if(c>0){const[x,y,z]=at(i,RO+.95);G.light(x,y-.2,z,[1.9,1.28,.62],8.2,0,1.15*c*fl)}}});
}
