// The boat to the grave is chained up. Its key hangs on the tower of names, on the last of six pegs
'use strict';
{
const T=THREE,ui=G.ui,SET=G.SET,PEGS=6,NIGHT=0x26282e,IRON=0x4a4e55,BRONZE=0x8f7440,BRONZE2=0x6c5630,WOOD=0x5a3b2e,o={vox:false},IDK='zhong';
G.KEYS[IDK]={id:IDK,n:'冢钥',d:'能开义庄码头那把船锁。牌子上写着你的名字，旁边五个钉子都空着'};
G.ICOND[IDK]=[['s','#41628e',2.6,'M24 12C14 8 10 20 17 24C22 27 27 20 25 14'],['f','#b9ab8a','M8 22L20 20L23 40L11 42Z'],['k',1.7,'M12.500 26L18 25M13.500 30L18.500 29M15.500 25.500L17 37'],['f','#9a7032','M27 9L37 7L39 16L36 18L42 47L52 45L53.500 51L44 53L45 57L38 58.500L30 19L28 18Z'],['f','#cf9f4a','M27 9L32 8L40 58L38 58.500L30 19L28 18Z'],['f','#1a141a','M31 11.500L34.500 10.800L35 14L31.500 14.700Z'],['g',1.4,'M35 24L40 48']];
// R.inq keeps two marks: k, this road has been looked at by this file; o, the lock is off
const keys=R=>{const f=R.folk||(R.folk={});return f.k||(f.k={})},mark=R=>R.inq||(R.inq={});
const has=M=>!!(M.R.folk&&M.R.folk.k&&M.R.folk.k[IDK]),isOpen=M=>!!(M.R.inq&&M.R.inq.o);
// roads begun before there was a lock: whoever has beaten him, or has been up the tower already, holds the key
G.hook('run',M=>{const R=M.R;D.fall=null;if(M.rush||R.intro===1)return;const q=mark(R);if(q.k)return;q.k=1;if(R.boss.dang){keys(R)[IDK]=1;q.o=1}else if(R.got.paper)keys(R)[IDK]=1});

// ---------------------------------------------------------------- iron. a chain is links, each turned a quarter from the last
const links=(k,pts,c=IRON,s=1)=>{const P=[];let L=0;for(let i=1;i<pts.length;i++)L+=hyp(...pts[i].map((v,q)=>v-pts[i-1][q]));const n=Math.max(2,Math.round(L/(.125*s))),st=L/n;let i=1,u=0,a=pts[0];for(let q=0;q<=n;q++){let need=q?st:0;while(i<pts.length){const b=pts[i],d=hyp(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(d>=need){const t=d?need/d:0;a=a.map((v,w)=>lerp(v,b[w],t));break}need-=d;a=b;i++}P.push(a)}
  const t=V3(),x=V3(),y=V3();for(let q=0;q<n;q++){const a=P[q],b=P[q+1];t.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();x.set(0,1,0);if(Math.abs(t.y)>.9)x.set(1,0,0);x.crossVectors(t,x).normalize();y.crossVectors(x,t);const v=q%2?x:y,h=st*.72,w=.04*s,R=[];for(let j=0;j<=8;j++){const g=j/8*TAU,e=Math.sin(g)*h,f=Math.cos(g)*w;R.push([0,1,2].map(m=>(a[m]+b[m])/2+t.getComponent(m)*e+v.getComponent(m)*f))}k.tube(R,.0165*s,5,q%5===2?0x6a5344:c,6)}};
const PX=-3.1,PY=.4,PZ=111.2,D={fall:null};
// six pegs under a little eave. five have only the end of a cord left
const RK=[34.5,21,-28.7,1.45],pegX=i=>(i-2.5)*.27;
G.ext.build.push(({k,R})=>{
  // the bollard at the end of the landing
  k.lathe(PX,PY,PZ,[[.42,0],[.43,.09],[.36,.13],[.25,.18],[.225,.6],[.235,.98],[.33,1.05],[.35,1.16],[.27,1.25],[.02,1.29]],18,0x8c8674,3,{});G.addOb(PX,PY,PZ,.42,1.2);
  const[X,Y,Z,A]=RK;k.at(X,Y,Z,A,()=>{for(const s of[-1,1]){k.box(s*.94,0,0,.1,2.42,.1,WOOD,4,o);k.box(s*.94,0,0,.2,.1,.44,0x4a3629,4,o)}
    k.box(0,2.02,0,2.1,.09,.08,WOOD,4,o);k.box(0,1.56,-.01,1.8,.44,.035,0x4e4038,4,{j:.04,vox:false});k.box(0,.62,0,1.8,.06,.06,WOOD,4,o);
    // the eave: two slopes of old board, tips lifted
    for(const s of[-1,1]){const c=k.col(0x3b4a58,.04),e=(x,z,y)=>[x,2.4+y+.05*Math.pow(Math.abs(x)/1.2,3),z];for(let i=0;i<8;i++){const x0=-1.2+i*.3,x1=x0+.3,p=[e(x0,0,.2),e(x1,0,.2),e(x1,s*.3,0),e(x0,s*.3,0)];s>0?k.quad(p[3],p[2],p[1],p[0],c,5):k.quad(p[0],p[1],p[2],p[3],c,5);s>0?k.quad(p[0],p[1],p[2],p[3],hex(0x2c2420),4):k.quad(p[3],p[2],p[1],p[0],hex(0x2c2420),4)}}k.tube([[-1.24,2.67,0],[-.6,2.61,0],[.6,2.61,0],[1.24,2.67,0]],.035,6,0x2f3b47,5,{cap:1});
    k.at(0,.4,0,0,()=>{for(let i=0;i<PEGS;i++){const x=pegX(i);k.tube([[x,1.5,0],[x,1.5,.08],[x,1.53,.1]],.014,6,BRONZE,6,{cap:1});if(i===PEGS-1)continue;
      // a cut end of cord, and on the board the shape of what hung there
      const l=.07+hash2(i,4)*.12;k.tube([[x-.012,1.515,.085],[x-.03,1.5-l*.5,.095],[x-.022+hash2(i,9)*.02,1.5-l,.09]],.0085,5,0x4a6a8a,7);k.tube([[x+.012,1.515,.085],[x+.026,1.5-l*.35,.094],[x+.03,1.5-l*.62,.09]],.0085,5,0x4a6a8a,7);const c=hex(0x8a7a62);k.quad([x-.022,1.2,.01],[x+.022,1.2,.01],[x+.022,1.43,.01],[x-.022,1.43,.01],c,4);k.quad([x+.02,1.2,.01],[x+.065,1.2,.01],[x+.065,1.235,.01],[x+.02,1.235,.01],c,4)}})});
  for(const s of[-1,0,1])G.addOb(X+Math.cos(A)*s*.75,Y,Z-Math.sin(A)*s*.75,.24,2)});
G.hook('props',()=>{
  const keyOf=()=>SET.kit(k=>{const B=0xb58f45,BRONZE2=0x7d6030;k.tube([[0,0,0],[-.02,-.06,.004],[-.012,-.12,0]],.008,5,0x4a6a8a,7);k.tube([[0,0,0],[.022,-.06,.004],[.012,-.12,0]],.008,5,0x4a6a8a,7);
    k.lathe(0,-.17,0,[[.001,0]],3,B,0);k.box(0,-.2,0,.072,.09,.018,B,0,o);k.box(0,-.47,0,.032,.28,.016,B,0,o);k.box(.038,-.47,0,.075,.03,.016,BRONZE2,0,o);k.box(.066,-.44,0,.018,.03,.016,BRONZE2,0,o);k.box(.028,-.405,0,.05,.02,.016,BRONZE2,0,o);
    // the tag, with somebody's name on it
    k.at(-.055,-.13,.02,0,()=>{k.box(0,-.2,0,.06,.2,.012,0xc9b78c,4,o);for(const[y,w]of[[-.05,.032],[-.08,.04],[-.115,.03],[-.15,.036]])k.quad([-w/2,y-.006,.0075],[w/2,y-.006,.0075],[w/2,y+.006,.0075],[-w/2,y+.006,.0075],hex(0x1a141a),4);k.quad([-.005,-.175,.0076],[.005,-.175,.0076],[.005,-.035,.0076],[-.005,-.035,.0076],hex(0x1a141a),4)})});
  D.key=keyOf();D.key.scale.setScalar(1.25);
  // two turns round the post, a run over the edge and down to her side
  D.coil=SET.kit(k=>{const H=[];for(let i=0;i<=44;i++){const a=i/44*TAU*2.4+.6;H.push([Math.cos(a)*.29,.56+i/44*.36,Math.sin(a)*.29])}links(k,H,IRON,1.75);/* two links that the bar goes through */for(const x of[-.13,.13]){const R=[];for(let j=0;j<=10;j++){const g=j/10*TAU;R.push([x,.785+Math.sin(g)*.085,-.36+Math.cos(g)*.12])}k.tube(R,.028,5,IRON,6)}});
  D.run=SET.kit(k=>links(k,[[.0,.8,.3],[.02,.7,.6],[.03,.62,.95],[.03,.62,1.3],[.03,.58,1.62],[.03,.3,1.76],[.03,-1.2,1.86],[.03,-1.95,2.1]],IRON,1.75));
  // a bar lock, the old long kind, big as a forearm
  D.lock=SET.kit(k=>{k.at(0,0,0,0,()=>{const B=BRONZE,L=.25;const S=[[-.055,-.075],[.055,-.075],[.062,0],[.03,.07],[-.03,.07],[-.062,0]];for(let i=0;i<6;i++){const a=S[i],b=S[(i+1)%6];k.quad([-L,a[1],a[0]],[-L,b[1],b[0]],[L,b[1],b[0]],[L,a[1],a[0]],k.col(B,.05),6);k.quad([L,a[1],a[0]],[L,b[1],b[0]],[-L,b[1],b[0]],[-L,a[1],a[0]],k.col(B,.05),6)}for(const s of[-1,1]){for(let i=1;i<5;i++){const p=q=>[s*L,S[q][1],S[q][0]];k.quad(p(0),p(i),p((i+1)%6),p(0),hex(BRONZE2),6);k.quad(p(0),p((i+1)%6),p(i),p(0),hex(BRONZE2),6)}k.box(s*.17,-.08,0,.03,.165,.135,BRONZE2,6,o)}
    k.tube([[-.22,.03,0],[-.22,.17,0],[-.19,.2,0],[.19,.2,0],[.22,.17,0],[.22,.03,0]],.021,7,IRON,6);
    // your name, cut into the face that looks at you
    for(const f of[1,-1])for(const[x,y,w,h]of[[0,.03,.07,.01],[0,.005,.09,.01],[0,-.02,.06,.01],[-.0,-.005,.01,.1],[-.034,-.045,.03,.009],[.034,-.045,.03,.009]])f>0?k.quad([x-w/2,y-h/2,.0635],[x+w/2,y-h/2,.0635],[x+w/2,y+h/2,.0635],[x-w/2,y+h/2,.0635],hex(0x1a141a),4):k.quad([x+w/2,y-h/2,-.0635],[x-w/2,y-h/2,-.0635],[x-w/2,y+h/2,-.0635],[x+w/2,y+h/2,-.0635],hex(0x1a141a),4)})});
  D.kin=keyOf();D.lock.add(D.kin);D.kin.scale.setScalar(.95)});
const KP=(()=>{const x=pegX(PEGS-1),a=RK[3];return[RK[0]+Math.cos(a)*x+Math.sin(a)*.09,RK[1]+1.9,RK[2]-Math.sin(a)*x+Math.cos(a)*.09]})();
G.hook('prop',(M,dt)=>{if(!D.key)return;const p=M&&M.p;if(!M||M.rush||!p){D.key.visible=D.coil.visible=D.run.visible=D.lock.visible=false;return}
  D.kin.visible=!!D.fall;
  const kn=!has(M)&&hyp(p.x-KP[0],p.z-KP[2])<46;D.key.visible=kn;if(kn){D.key.position.set(...KP);D.key.rotation.set(0,RK[3]+Math.sin(G.time*.7)*.12,Math.sin(G.time*1.3)*.05);if(!G.cine()&&Math.abs(p.y-21)<7){const q=.75+.25*Math.sin(G.time*3);G.spark(KP[0]+Math.sin(RK[3])*.12,KP[1]-.35,KP[2]+Math.cos(RK[3])*.12,0,0,0,.05,.42*q,[1.5,1.15,.5],2);G.light(KP[0]+Math.sin(RK[3])*.7,KP[1]-.2,KP[2]+Math.cos(RK[3])*.7,[1.4,1,.45],3.2,0,.55)}}
  if(D.fall){const t=D.fall.t,u=EASE.io(clamp((t+.95)/.4)),w=EASE.io(clamp((t+.45)/.4));D.kin.position.set(lerp(-.92,-.66,u),0,0);D.kin.rotation.set(w*PI*.5,0,PI/2)}
  const near=p.z>76&&p.z<121,op=isOpen(M),F=D.fall;D.coil.visible=D.lock.visible=near;D.run.visible=near&&(!op||!!F&&F.t<1.5);if(!near)return;
  let c=op?1:0,r=0,l=op?1:0;if(F){F.t+=dt;const t=F.t;l=clamp((t-.25)/.3);r=clamp((t-.45)/.95);c=clamp((t-.5)/.8);if(!F.a&&t>.25){F.a=1;G.sfx&&G.sfx.lock&&G.sfx.lock();G.sfx&&G.sfx.chain(p,1)}if(!F.b&&t>.55){F.b=1;G.sfx&&G.sfx.thump({x:PX,y:PY,z:PZ},1);G.sfx&&G.sfx.chain(p,1);G.dust(PX+.05,PY,PZ-.55,5,.6,.4)}if(!F.c&&t>.95){F.c=1;G.sfx&&G.sfx.chain(p,1)}if(!F.d&&t>1.35){F.d=1;G.sfx&&G.sfx.splash({x:PX,y:-2,z:113.4})}if(t>2)D.fall=null}
  // the turns drop round the foot of the post; the free end is dragged over the edge
  const u=c*c;D.coil.position.set(PX,PY+lerp(0,-.22,u),PZ);D.coil.rotation.y=c*2.6;D.coil.scale.set(1+u*.72,1-u*.6,1+u*.72);
  D.run.position.set(PX,PY-r*r*2.6,PZ+r*.9+r*r*.25);D.lock.scale.setScalar(1.6);
  const sw=Math.sin(G.time*1.1)*.03;D.lock.position.set(PX+l*.34,PY+lerp(.46,.12,l*l),PZ-.40-l*.36);D.lock.rotation.set(lerp(sw,-PI/2,l),lerp(0,.6,l),lerp(sw*.6,0,l))});

// ---------------------------------------------------------------- what the round button offers
const TURN=Object.assign({},G.REACH);
G.boatLock={has,open:isOpen,mark:R=>{mark(R).k=1},
 // null once the way is free
 look(M,act){if(isOpen(M))return null;if(!has(M)){const f=M.R.folk||(M.R.folk={});f.lkT=1;return{k:'boat',n:'船锁着，锁上刻着你的名字',f:null}}return{k:'boat',n:'开锁',f:()=>{const p=M.p;mark(M.R).o=1;M.save();G.setLock(null);D.fall={t:-1.15};
  G.film({T:4.6,skip:1,fade:[[0,.25,1,0],[4.25,4.55,0,1]],end:()=>{D.fall=null;p.state='free';ui.black&&ui.black();ui.toast('去空冢的船能走了')},shots:[[0,2.45,[PX+.3,PY+1.65,PZ-3.1,PX-.36,PY+.66,PZ-.2,50],[PX+.25,PY+1.5,PZ-2.85,PX-.3,PY+.5,PZ-.25,48],EASE.io,.95],[2.45,2.15,[1.3,3.2,112.9,-4.6,-1.5,114.2,54],[1.7,3.0,113.4,-4.7,-1.35,114.2,53],EASE.io,.95]],
   ev:[[.02,()=>{p.reset(PX-1.0,PY,PZ-.62,1.15);p.state='act';p.t=0;p.aT=2.3;p.aP=TURN;p.aF=null}]]})}}}};
G.hook('look',(M,p,act,nr)=>{if(M.rush||M.R.intro===1||has(M)||!nr({x:KP[0]+Math.sin(RK[3])*.5,y:RK[1],z:KP[2]+Math.cos(RK[3])*.5},1.6))return null;
  return{k:'loot',n:'取下钥匙',f:act(()=>{keys(M.R)[IDK]=1;G.sfx&&G.sfx.pick();G.sfx&&G.sfx.chain(p,.4);G.burst(KP[0],KP[1]-.3,KP[2]+.1,14,2,[1.4,1.1,.5],{life:.7,size:.1,up:1.2});ui.item(G.KEYS[IDK]);M.save();G.after(4.2,()=>{if(G.run===M&&!M.p.dead&&!M.fight)ui.toast('这把钥匙，开的是回空冢的船')})},G.REACH,.5,{x:KP[0],z:KP[2]})}});
}
