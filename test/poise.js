// who is stopped by what when it is the player who gets hit: five fighters, three weights of clothes, standing, tapping, a great blow, getting over it, gathering, drinking. each blow is really landed by the one it belongs to
// the words on the pages say the same: cloth and a quick blow are stopped by a dog, armour holds, a great blow of a heavy weapon goes through, nobody is steady once it has landed. node test/poise.js [xun|jiang|zhu|du|shi]
const{start}=require('./n');const only=process.argv[2];
// [clothes, what he is doing, whose blow, stopped?] written out by hand. ids left out of a line are the ones it does not hold for
const LIGHT=['xun','jiang','zhu','du'],ALL=[...LIGHT,'shi'],T=[
 ['布','站','狗',1,LIGHT],['布','点','狗',1,LIGHT],['布','收','狗',1,LIGHT],['布','喝','狗',1,ALL],['布','点','寂民',1,LIGHT],
 ['布','重','狗',1,['xun','zhu']],['布','重','狗',0,['jiang','du','shi']],['布','重','寂民',0,['jiang','du','shi']],['布','蓄','狗',1,['xun','jiang','zhu']],['布','蓄','狗',0,['du','shi']],
 ['布','站','狗',0,['shi']],['布','点','鼓甲',0,['shi']],['布','收','鼓甲',1,ALL],['布','站','箭',0,ALL],['布','点','箭',0,ALL],
 ['钉','站','狗',0,ALL],['钉','点','狗',0,ALL],['钉','点','寂民',0,ALL],['钉','点','鼓甲',1,LIGHT],['钉','点','鼓甲',0,['shi']],
 ['铁','站','鼓甲',0,ALL],['铁','点','鼓甲',0,ALL],['铁','喝','狗',1,ALL]];
const SET={布:{},钉:{head:'mask',body:'brig'},铁:{head:'helm',body:'plate'}},FOE={狗:['hound',0],寂民:['husk',0],鼓甲:['drum',1],箭:['piper',0]};
(async()=>{let bad=0;const ok=(n,v,x='')=>{if(!v){bad++;console.log('BAD ',n,x)}};const r=await start({w:390,h:844});r.p.on('pageerror',e=>{console.log('ERR',e.message);bad++});
for(const id of only?[only]:ALL){await r.go(id,{tut:99,gate:true,bells:{quay:1,market:1}});
 await r.ev(()=>{G.R0=G.R0||G.render;G.render=()=>{};const M=G.run,p=G.P;for(const f of M.foes)if(f.a){f.a.remove();f.a=null}M.foes=[];G.readInput=()=>{p.mx=p.mz=0};
  window.foe=k=>{const a=new G.Actor(k,{x:0,y:12,z:6,yaw:0,seed:1});a.ai={tick(){a.mx=a.mz=0},next(){},reset(){},notice(){},hitBy(){}};a.act=true;return a};
  // what he is doing when it reaches him
  window.busy=w=>{const m=p.M;if(w==='站')p.state='free';else if(w==='蓄'){p.state='charge';p.t=.2;p.cg=.2}else if(w==='喝'){p.state='heal';p.t=.2}else{const h=w==='重';p.begin(h?m.H:(m.N&&p.id==='zhu'?m.N[0]:m.L[0]),h?'H':'L');p.t=w==='收'?p.wt+p.mv.ac/p.sp+.1:p.wt*.8}};
  window.hitBy=(k,i,w)=>{const a=foe(k);p.reset(0,12,8,Math.PI);a.reset(0,12,6.6,0);p.hp=p.hpM;p.poC=p.poB;p.inv=0;a.tg=p;a.aim=0;a.mv=a.M.L[i];busy(w);const s0=p.state,q=a.mv.proj;const m=a.mv,P=q?(q.p??q.d*.9):m.p;a.land(p,q?q.d:m.d,P,0,1,q?null:m,q?{proj:1}:{});const s=p.state;a.remove();return{st:s,s0,p:P,po:p.poB,poC:+p.poC.toFixed(1)}}});
 for(const[c,w,f,stop,who]of T){if(!who.includes(id))continue;const q=await r.ev(([set,k,i,w])=>{const p=G.P;G.applySheet(p,G.sheet(p.id,{...G.START,...set},{}));return hitBy(k,i,w)},[SET[c],...FOE[f],w]);const s=q.st==='hurt'||q.st==='down';ok(`${id} 穿${c} ${w} 被${f}打中${stop?'应该断':'不该断'}`,s===!!stop,JSON.stringify(q))}
 // the whole thing as it is on the road: a dog is let go at someone in his own clothes, who starts to swing a moment before the teeth close
 {const q=await r.ev(()=>{const p=G.P;G.applySheet(p,G.sheet(p.id,G.START_FOR[p.id],{}));let cut=0,n=0,hp=p.hpM;for(let k=0;k<6;k++){const d=foe('hound');p.reset(0,12,9,0);p.hp=p.hpM;p.inv=0;p.poC=p.poB;d.reset(0,12,6.6,0);d.tg=p;d.begin(d.M.L[0],'L');p.lock=null;let was=0,go=0;for(let i=0;i<75;i++){if(!go&&d.wt-d.t<.1){go=1;p.want('attack')}const h=p.hp,w=p.state;G.frame(1/60);if(p.hp<h-1&&!was){was=1;if(w==='atk'){n++;if(p.state==='hurt')cut++}}}d.remove()}return[n,cut]});const L=LIGHT.includes(id);ok(`${id} 刚挥出去，狗从背后咬上来`,q[0]>=4&&(L?q[1]===q[0]:q[1]===0),'咬中、断掉 '+q)}
 // a mouthful of armour is spent: the second bite inside three seconds gets through nails and cloth
 if(LIGHT.includes(id)){const q=await r.ev(set=>{const p=G.P;G.applySheet(p,G.sheet(p.id,{...G.START,...set},{}));const a=foe('hound'),m=a.M.L[0];p.reset(0,12,8,Math.PI);a.reset(0,12,6.6,0);p.hp=p.hpM;p.poC=p.poB;p.inv=0;const o=[];for(let i=0;i<3;i++){p.state='free';a.mv=m;a.land(p,m.d,m.p,0,1,m,{});o.push(p.state)}a.remove();return o},SET.钉);ok(id+' 穿钉甲，连着咬三口',q[0]==='free'&&q.includes('hurt'),q.join())}
 // stopped, he is his own again in less than half a second and can get away
 {const q=await r.ev(()=>{const p=G.P;G.applySheet(p,G.sheet(p.id,{...G.START},{}));const a=foe('husk'),m=a.M.L[1];p.reset(0,12,8,Math.PI);a.reset(0,12,6.6,0);p.hp=p.hpM;p.poC=.1;p.inv=0;p.state='free';a.mv=m;a.land(p,m.d,m.p,0,1,m,{});const s=p.state;p.want('dodge');let t=0;while(p.state==='hurt'&&t<2){G.frame(1/60);t+=1/60}G.frame(1/60);a.remove();return[s,+t.toFixed(2),p.state]});ok(id+' 断了以后多久能躲',q[0]==='hurt'&&q[1]<.55&&q[2]==='evade',q.join())}
 console.log('    ',id,'试过')}
console.log(bad?'不对 '+bad:'都对');await r.b.close();process.exit(bad?1:0)})().catch(e=>{console.log(e);process.exit(1)})
