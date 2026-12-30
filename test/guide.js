// node guide.js: 阿应的全部台词、五个角色、老存档、升级花费
const S=require('./n');(async()=>{const r=await S.start({w:390,h:844});const er=[];r.p.on('pageerror',e=>er.push(e.message));let bad=0;const ck=(n,v)=>{if(!v){bad++;console.log('FAIL',n)}};
const stand=()=>r.ev(()=>{const[x,y,z,w]=G.HUB.guide,p=G.P;p.reset(x+Math.sin(w)*1.9,y,z+Math.cos(w)*1.9,w+Math.PI);G.snapCam()});
const B=['hounds','heng','mu','shades','xiao','robe','bell'];
for(const id of['xun','shi','jiang','du','zhu']){await r.go(id,{souls:5000,deaths:12,boss:{hounds:1},bells:{quay:1},guide:undefined});await r.run(.5);await stand();await r.run(.3);
 const o=await r.ev(()=>{const M=G.run,R=M.R,a={rig:G.YING.rig},out=[];const say=()=>{const t=G.YING.talk(M,a);t.forEach(l=>l.on&&l.on(a));out.push(t.filter(l=>l.t).map(l=>l.t));return t[t.length-1].ask};let m=say();
  for(const b of ['heng','mu','shades','xiao','robe','bell']){R.boss[b]=1;R.curse=b==='mu'?'hunger':R.curse;say();say()}for(let i=0;i<9;i++){const w=m[1][1]();out.push(w.filter(l=>l.t).map(l=>l.t));const t=m[2][1]();out.push(t.filter(l=>l.t).map(l=>l.t))}return out});if(id==='xun')console.log(o.map(l=>l.join('/')).join('\n'));ck('empty '+id,o.every(l=>l.length&&l.every(t=>t&&!/undefined|NaN/.test(t))));
 const q=await r.ev(()=>{const M=G.run,R=M.R;G.ui.level();const s0=R.souls,l0=G.roadLv(R);for(let i=0;i<12;i++)document.querySelector('[data-buy]').click();return[s0-R.souls,G.roadLv(R)-l0,Array.from({length:12},(_,i)=>G.lvCost(l0-1+i)).reduce((a,b)=>a+b,0)]});ck('cost '+id+q,q[0]===q[2]&&q[1]===12);await r.run(.3);
 // closed while he is still stepping closer
 await r.ev('G.ui.close()');await r.run(.5);ck('pose '+id,await r.ev('!Object.hasOwn(G.P,"pose")&&!G.paused&&!!G.ground(G.P.x,G.P.z,G.P.y,1,1)!==null'));
 await stand();await r.ev('G.ui.level(()=>{window.bk=1;G.ui.close()})');await r.run(1.2);await r.p.keyboard.press('2');await r.p.keyboard.press('Enter');await r.p.keyboard.press('Escape');await r.run(.3);ck('keys '+id,await r.ev('window.bk===1&&!G.paused&&!Object.hasOwn(G.P,"pose")'));
 const up=await r.ev(()=>{let m=0;const g=G.YING.rig;for(const c of g.ch)for(let i=1;i<=c.n;i++)if(c.N[i].p.y>c.N[i-1].p.y)m++;return m});ck('chain up '+up,!up);
 ck('saved '+id,await r.ev(id=>JSON.parse(localStorage.getItem('chenyin.save.v2')).road[id].guide.n>=12,id))}
 if(process.env.PIC){
   await stand();await r.run(.55);await r.ev(()=>{G.keyIn.press('e');G.keyIn.rel('e')});await r.run(1.2,60);
   ck('closeup',await r.ev('!!G.talking'));await r.shot('guide-close');
   await r.p.setViewportSize({width:844,height:390});await r.ev(()=>{G.ui.fit();G.resize()});await r.run(.6);
   await r.shot('guide-wide')
 }
 // walks through the city still finds her out of the way: far off nothing is drawn or broken
 console.log('bad',bad,'errors',er.slice(0,4));if(bad||er.length)process.exitCode=1;await r.b.close()})().catch(e=>{console.log(e);process.exit(1)});
