// Five people who are still awake: what they say, what they want, and what they do for whoever listens
'use strict';
{
const T=THREE,U=G.U,ui=G.ui,SET=G.SET,RD=Math.random,{open,on,panel}=ui.x,{P}=G.ROADP,WARM=[2.2,1.4,.55];
// what each road remembers of them. k holds the small things carried that are not worn
const F=M=>{const R=M.R,f=R.folk||(R.folk={});f.k||(f.k={});return f},won=(M,b)=>!!M.R.boss[b],dawn=M=>won(M,'bell');
const I=G.ITEMS,add=(id,q)=>{I[id]={id,...q}};
add('luban',{slot:'ring',n:'鲁班尺',w:1,pk:.15,d:'量棺材的尺，哪一寸吉哪一寸凶都刻着。敌人跪得更快'});
add('quilt',{slot:'body',n:'寿褥',w:7,dr:.05,po:14,d:'棺材里垫的褥子，拆了改成的。软，挨一下晃得少'});
add('zhen',{slot:'ring',n:'镇纸',w:1,hh:1,d:'压着纸，也压着手。喝息的时候挨一下，不会断在一半'});
add('lingt',{slot:'arm',n:'铃铛铜',w:0,dmg:.06,spd:.04,pk:.1,d:'铸大钟剩下的一小块。本来要给孩子打个铃铛'});
add('plume',{slot:'ring',n:'报晓翎',w:0,pl:1,d:'鸡没等到天亮，这根尾巴毛等到了。歇息过后，绝技先有一半'});
const KEY=G.KEYS={ban:{n:'梆子',d:'在通往低处的路口敲，寂雾会退下去一阵。敲的时候要喊一声，快天亮了'},lock:{n:'长命锁',d:'小孩戴的银锁。背面刻着一个满字'},p1:{n:'残页 其一',d:'上面全是名字，挨得很紧。墨里掺了米汤'},p2:{n:'残页 其二',d:'第一行只有一个字。写得很慢，墨都洇开了'},p3:{n:'残页 其三',d:'一个名字也没有。只写着，抱钟的人，不许写'},box:{n:'小寿材',d:'柏木的，四尺不到。三百年前就打好了'}};
for(const k in KEY)KEY[k].id=k;
const wear=(M,i)=>M.R.eq.ring===i||M.R.eq.ring2===i;
// things handed over while somebody is speaking are shown once he has finished
const Q=[],later=f=>Q.push(f);
const key=(M,k)=>{const f=F(M);if(f.k[k])return;f.k[k]=1;later(()=>{G.sfx&&G.sfx.pick();ui.item(KEY[k])});M.save()};
const receive=(R,i)=>{
  if(R.inv.includes(i))return false;
  R.inv.push(i);if(!R.fresh?.includes(i))(R.fresh??=[]).push(i);
  return true
};
const gift=(M,i)=>{if(receive(M.R,i))later(()=>{G.sfx&&G.sfx.pick();ui.item(I[i])});M.save()};
// n-th of a handful of things to say, round and round
const turn=(f,k,L)=>{f[k]=(f[k]||0)+1;return L[(f[k]-1)%L.length]};
// who has come up the stair in the last fight, and what is in the air there
const H=G.HELP={who:null,t:0,done:{}};
let J=null,BUR=null,WAS=0;const VR=V3(),VH=V3(); // while he is showing somebody out; while somebody is being buried

// ================================================================= 晌. he beats the hour for a dawn that does not come
const STK=P({w:[-.13,-.12,.33],d:[.3,.92,.1],lh:[.15,-.30,.38],c:[.05,-.1,.03],hd:[-.2,.05,0],h:[.03,-.03,0],hr:[0,-.04,-.05],fw:.35,k:16}),HIT=P({w:[-.02,-.25,.38],d:[.9,.2,.32],lh:[.13,-.29,.39],c:[.12,-.02,.03],hd:[-.12,.05,0],h:[.03,-.04,0],hr:[0,-.02,-.05],fw:.35,k:30}),
 CRY=P({w:[-.17,-.10,.32],d:[.42,.86,.18],lh:[.17,-.20,.36],c:[-.12,-.05,.03],hd:[-.36,.05,0],h:[.02,-.01,0],hr:[-.05,-.04,-.05],fw:.4,k:10}),SUN=P({w:[-.07,-.21,.30],d:[.74,.57,.14],lh:[.24,-.33,.32],c:[-.1,0,.02],hd:[-.2,.05,0],h:[.02,0,0],fw:.3}),DOWN=P({w:[-.16,-.45,.2],d:[.25,-.8,.4],lh:[.15,-.5,.2],c:[.18,0,.02],hd:[.42,.06,0],h:[.03,-.03,0],fw:.3}),
 GUP=P({w:[-.3,.02,.2],d:[-.2,.9,-.3],lh:[.2,-.2,.35],c:[-.1,-.4,0],hd:[-.1,.2,0],h:[0,-.03,0],fw:.7,k:14}),GHT=P({w:[.05,-.25,.45],d:[.4,.1,.9],lh:[.2,-.2,.35],c:[.22,.25,0],hd:[-.1,0,0],h:[0,-.08,.05],fw:.8,k:34});
const SH=[[-7,0,79.6,1.35],[-5.8,12,8.6,1.95],[6.3,26,-61.4,-2.3],[2.4,44,-121.4,.2],[-8.7,44,-123.4,2.3]];
const shS=M=>{const f=F(M);if(H.who==='sh')return 4;if(dawn(M))return f.sh_p===1?3:M.R.got.helm?2:1;return won(M,'heng')&&(won(M,'robe')||!G.BOSSES.robe)&&(M.R.got.helm||f.sh_p)?2:won(M,'mu')?1:0};
const teach=M=>[{t:'我这梆子有个好处。在往低处去的路口敲，底下的雾就退一截。',pose:STK},'退不了多久。够你下去捡样东西，再跑上来。',{t:'我多一副，给你。敲的时候喊一声，快天亮了。不喊不灵。',on:()=>key(M,'ban')}];
const swear=M=>{const f=F(M);f.sh_p=1;M.save();return[...(f.sh_t?['……上回那个人，也是这么说的。']:[]),'行。这回我不睡。我听着。']},stay=M=>{F(M).sh_p=2;M.save();return['好，我在这儿等。','反正等惯了。']};
// Early books could mark a meeting complete on its first line. Let the
// player hear the dawn conversations, preserving a decision already made.
// Two permanent gifts had a separate, later save than their prerequisites.
G.hook('run',M=>{
  const R=M.R,f=R.folk;
  if(!f)return;
  let changed=false;
  if(f.sh_d&&!R.inv.includes('plume')){delete f.sh_d;changed=true}
  if(f.shan_n&&!f.reg){delete f.shan_n;changed=true}
  if(f.zh===5&&receive(R,'lingt'))changed=true;
  if(given(f)===3&&receive(R,'zhen'))changed=true;
  if(changed)G.save()
},'*');
const feather=M=>({t:'这个你拿着。鸡没等到，我替它等到了。',on:()=>{F(M).sh_d=1;gift(M,'plume')}});
G.folk({id:'sh',n:'打更的晌',k:'shang',r:2.15,at:()=>BUR&&BUR.at.sh||SH[shS(G.run)],when:M=>H.who?H.who==='sh':true,
 tick(a,M,dt){if(H.who==='sh'){H.shTick(a,dt);return}a.rig.gT=0;if(a.say)return;const s=shS(M);if(BUR){a.ip=DOWN;return}if(s===3){a.ip=SUN;return}if(dawn(M)){a.ip=DOWN;return}
  // three knocks, and a wait. he has never been late
  a.kt=(a.kt??2)-dt;if(a.kt<=0){a.kt=8.5;a.kn=0}a.ip=null;const u=8.5-a.kt;if(a.kn!=null&&u<1.3){a.ip=u>=.12&&[.28,.62,.78].some(q=>u>=q-.09&&u<q+.07)?HIT:STK;if(a.kn===0&&u>=.24){a.kn=1;G.sfx&&G.sfx.clap(a)}}},
 talk(M,a){const f=F(M),s=shS(M);
  if(s===3){if(!f.sh_d)return[{t:'……亮的。',pose:SUN},{t:'真亮啊。我爹没吹牛。',pose:SUN},'你说我还打什么呢？没更了。',feather(M)];return[{t:turn(f,'sh_n',['睁不开眼。……再看一会儿。','那块亮的，照到我家房顶了。']),pose:SUN}]}
  if(dawn(M)){if(!f.sh_d)return[{t:'……快天亮了。',pose:DOWN},{ask:[['天亮了',()=>[{t:'你别哄我。',pose:DOWN},{t:'……',pose:CRY},{t:'是热的。照在脸上，是热的。',pose:SUN},feather(M)]]]}];return[{t:'天亮了！……头一回喊这句，嗓子都不对了。',pose:CRY}]}
  if(!f.sh){f.sh=1;const lead=s?['快天亮了！']:[{t:'三更啦！快天亮了！',pose:CRY,on:q=>G.sfx&&G.sfx.clap(q)}];return[...lead,'……哟。你走路有声，是外头来的。','我叫晌。晌午的晌。你见过晌午吗？',{ask:[['见过',()=>['我爹也见过。他说，亮得睁不开眼。','我一直当他吹牛。',...teach(M)]],['没见过',()=>['我也没有。我爹说，亮得睁不开眼。',...teach(M)]]]}]}
  if(!f.k.ban)return teach(M);
  if(s===0)return turn(f,'sh_n',[['快天亮了。','这话我喊了三百年，十万九千五百夜。'],['鸡？早就没有鸡了。','鸡没叫，我就替它叫。'],['底下那条渠，夜里有东西在响。','细细的，像小孩身上的锁。']]);
  if(s===1&&!f.sh_1){f.sh_1=1;return[{t:'快天亮了！……是你啊。',pose:CRY,on:q=>G.sfx&&G.sfx.clap(q)},'风停了。梆子声传得真远。','你听那口大钟。它不报时。它一下一下，是在数人。']}
  if(s===2&&!f.sh_p)return['快天亮了。','喊了三百年，头一回觉得像真的。','上头那位，我远远看过一眼。抱着钟，头一直低着，像在听谁说话。',{ask:[['天亮了，我叫你',()=>swear(M)],['你别上来，在这儿等',()=>stay(M)]]}];
  if(!f.sh_l){f.sh_l=1;return['你问我这条腿？','有一年来了个送葬的，跟你一样，怀里揣着信。','他说，你回去，天亮了我叫你。我高兴，跑着回去的，台阶上踩空了。',{t:'他没来叫我。我就自己喊。',pose:DOWN}]}
  if(won(M,'shades')&&!f.sh_t)return['你从渠底下上来的？身上都是水味。',{ask:[['见到他了。他没忘，是没走到',()=>{f.sh_t=1;M.save();return[{t:'……没走到啊。',pose:DOWN},'那就好。我还当他忘了。']}],['什么也没说',()=>['……没事。我就随口问问。']]]}];
  if(s===2)return f.sh_p===1?['去吧。我听着呢。',{ask:[['知道了',()=>null],['还是别上来了',()=>stay(M)]]}]:['我在这儿等。',{ask:[['天亮了，我叫你',()=>swear(M)],['好',()=>null]]}];
  return turn(f,'sh_n',[['快天亮了。'],['大钟数到你的时候，会停一下。你留神听。'],['我喊的是假话，我知道。','可总得有人说。']])}});

// ================================================================= 贾. he has a coffin in your size
const BOW=P({w:[-.16,-.3,.32],d:[.95,.2,.15],lh:[.12,-.28,.34],c:[.5,0,0],hd:[-.2,0,0],h:[0,-.05,-.04],hr:[.12,0,0],fw:.3}),LEAN=P({w:[-.12,-.24,.42],d:[1,.06,.1],lh:[.16,-.22,.42],c:[.62,0,0],hd:[-.12,0,0],h:[0,-.06,-.06],hr:[.18,0,0],fw:.3}),
 BACK=P({w:[-.3,-.3,.1],d:[-.3,.8,-.2],lh:[.32,-.24,.12],c:[-.16,0,0],hd:[-.05,0,0],h:[0,-.02,-.06],hr:[-.06,0,0],fw:.2,kk:.42,k:12}),BOOT=P({w:[-.34,-.26,-.06],d:[-.5,.7,-.3],lh:[.36,-.2,-.02],c:[-.34,.1,0],hd:[.12,0,0],h:[0,-.05,-.1],hr:[-.2,0,0],fw:.1,kk:1,k:30}),WAVE=P({w:[-.18,-.36,.26],d:[.8,.5,.2],lh:[.37,.25,.20],c:[.02,0,-.04],hd:[-.1,.06,0],h:[0,-.02,0],fw:.3,k:13}),
 TAP1=P({w:[-.17,-.20,.34],d:[.62,.74,.1],lh:[.12,-.33,.33],c:[.05,-.1,0],hd:[.12,.14,.04],h:[0,-.02,0],hr:[-.05,-.05,0],fw:.3}),HUSH=P({w:[-.13,-.42,.22],d:[.2,-.9,.3],lh:[.12,-.42,.22],c:[.16,0,0],hd:[.34,0,0],h:[0,-.02,0],fw:.2});
G.ROADP.pose={STK,HIT,CRY,SUN,DOWN,GUP,GHT,BOW,LEAN,BACK,BOOT,WAVE,HUSH};
const PEER=P({w:[-.20,-.46,.22],d:[1,.05,.05],lh:[.18,-.46,.22],c:[.66,0,0],hd:[-.05,0,.08],h:[0,-.06,-.06],hr:[.18,0,0],fw:.3}),SPAN=P({w:[-.30,-.40,.20],d:[1,.10,.10],lh:[.34,-.28,.26],c:[.60,.1,0],hd:[.02,.1,-.10],h:[0,-.05,-.06],hr:[.16,0,0],fw:.4,k:5});
const SX=SET.slip.x,JI0=[SX-1.35,2,50.15,2.52],JIW=[5.6,44,-121.6,-2.75],jiAt=M=>J&&J.at||(H.who==='ji'?JIW:BUR&&BUR.at.ji||(F(M).ji?SET.jiS:JI0));
// what used to lie about the city: he has been round and picked it up. what, how much, and how many great ones must be down before it is on the shelf. 合葬环 is not his to sell
const TAKEN=[['rope',90,0],['salt',150,0],['hush',110,1],['thread',140,1],['hemp',130,1],['coin',150,3],['burner',180,3],['ram',160,3],['tally',220,5],['brand',300,5]],downs=M=>Object.values(M.R.boss).filter(Boolean).length,shelf=M=>TAKEN.filter((q,i)=>q[2]<=downs(M)||i<(F(M).sf||0))/* once shown it stays, also in the next round */,had=(M,i)=>i!=='doll'&&M.R.inv.includes(i),newIn=M=>shelf(M).slice(F(M).sf??2).some(q=>!had(M,q[0]));
// what you already own goes to the bottom
const cut=M=>F(M).ji_a===2?.8:1,goods=M=>{const p=n=>Math.round(n*cut(M)),L=[['doll',60+30*(F(M).dn||0)],['luban',160],['quilt',120],...shelf(M)].map(q=>[q[0],p(q[1])]);return[...L.filter(q=>!had(M,q[0])),...L.filter(q=>had(M,q[0]))]};
// what he has heard. told once each, the nearest thing first
const NEWS=[[M=>!F(M).k.p2&&!F(M).g2,'沉渠拐弯的地方，墙根下贴着一张纸。泡了三百年，字没化开。'],[M=>F(M).zh===1&&!F(M).k.lock,'沉渠最东头的墙角，雾一退，有个小东西反光。'],[M=>!F(M).k.p3&&!F(M).g3,'上山脊的半道有个小台子，石头缝里夹着张纸，风怎么吹也吹不走。'],
 [M=>!M.R.got.mim2,'停灵庭西边的台子上，有口箱子。箱子不喘气，那口喘。'],[M=>won(M,'mu')&&!won(M,'xiao'),'风箱坊南头那块圆地，夜里有马蹄声。马是纸扎的，骑马的不是。'],[M=>!won(M,'shades'),'沉渠东边有个圆池子。五个影子，都朝着一个方向坐。'],[M=>!won(M,'feng')&&won(M,'mu'),'山脊再往北有个高台。上去以后，别答应有人喊你的名字。'],[M=>!M.R.got.plate,'守炉的鼓甲身后，有一身钟铁甲。沉得很，穿上只会滚。']];
const shop=M=>{const f=F(M),R=M.R;f.sf=shelf(M).length;G.paused=true;/* while he looks, nothing changes its place: a second tap must not buy the next thing */const K=goods(M).map(q=>q[0]),draw=()=>{const g=goods(M).sort((a,b)=>K.indexOf(a[0])-K.indexOf(b[0])),nc=Math.round(20*cut(M)),n=NEWS.findIndex((q,i)=>!(f.nw||[]).includes(i)&&q[0](M)),row=(k,ic,nm,d,c,x)=>`<button data-b="${k}" class="${x||R.souls<c?'no':''}">${G.iconImg(ic)}<b>${nm}</b><i>${x||c+' 遗声'}</i><span>${d}</span></button>`;
  ui.x.keep(()=>open(panel('寿材铺',`<div><p class="ln">身上有 ${R.souls} 遗声${f.ji_a===2?'，一律八折':''}</p><p class="nt">他把算盘拨了一下，又拨回去。${f.sf<TAKEN.length?'“还有几样没收来，过阵子再看。”':''}</p></div><div class="its">${g.map(([i,c],j)=>row(i,i,I[i].n,I[i].d,c,had(M,i)?'已经有了':0)+(j===0&&n>=0?row('news','news','买句消息','他耳朵长。这城里哪儿有什么，他都听过一点',nc):'')).join('')}</div>`,`<button class="btn m" data-x>走了</button>`,'pk'),1));
  on('[data-b]',b=>{const k=b.dataset.b;if(b.classList.contains('no')){if(!/已经有了/.test(b.textContent))ui.toast('遗声不够');return}if(k==='news'){R.souls-=nc;f.nw=[...(f.nw||[]),n];M.save();ui.close();G.mkCut=1;G.say([{t:NEWS[n][1]}],{a:G.folkAt('ji'),n:'卖棺材的贾'});return}
   const c=g.find(q=>q[0]===k)[1];R.souls-=c;if(k==='doll')f.dn=(f.dn||0)+1;G.sfx&&G.sfx.pick();const i=I[k];if(i.doll&&R.inv.includes(k))R.more=(R.more||0)+1;else{R.inv.push(k);R.fresh=[...(R.fresh||[]),k]}M.save();ui.toast('买下了 '+i.n);draw()});on('[data-x]',()=>{ui.close();G.mkCut=1;ui.dip()})};draw()};
const menu=(M,t)=>{const f=F(M),L=[[newIn(M)?'看看货，有新到的':'看看货',()=>{shop(M);return null}]];if(f.zh>=2&&f.zh<4&&!f.box)L.push(['要一口小的',()=>small(M)]);if(f.ji_k&&!f.ji_q)L.push(['你踹我',()=>{f.ji_q=1;M.save();return['踹？那是送。寿材都得送一程，老规矩。','再说了，底下的东西，你没捡着吗？',menu(M)]}]);else if(f.ji_k&&!f.ji_a)L.push(['你也躺一次',()=>tryIt(M)]);L.push(['走了',()=>null]);return{ask:L,t}};
const small=M=>[{t:'小的？……多小？',pose:HUSH},{ask:[['四岁的',()=>[{t:'……',pose:HUSH},{t:'那口我早就打好了。三百年，一直没敢问他要不要。',pose:HUSH},{t:'拿去。不要钱。',pose:HUSH,on:()=>{F(M).box=1;key(M,'box')}},{t:'天底下的买卖，就这一桩，我没想做成。',pose:HUSH}]]]}];
// now he is the one inside
const tryIt=M=>{const f=F(M),[x,y,z,a]=SET.try,s=Math.sin(a),c=Math.cos(a),L=innerWidth>innerHeight,d=L?1:1.35,C1=[x-2.6*c*d+1.5*s*d,y+1.5*d,z+2.6*s*d+1.5*c*d,x,y+(L?.25:.0),z],from='棺材里的声音';
 return['我？我卖棺材的，我躺什么。',{t:'行行行，躺就躺。……看好啊，别盖。',on:()=>{J={hide:1}},cam:C1,n:from},{ask:[
  ['合上盖子，踹一脚',()=>[{t:'哎？哎！',n:from,cam:C1,on:()=>{J.to=1;G.sfx&&G.sfx.slide({x,y,z},.5);G.after(.55,()=>{G.sfx&&G.sfx.wood({x,y,z},1.1);G.shake(.12)})}},{t:'……严实。真严实。',n:from,cam:C1,on:()=>{J.kick=1;J.kt=0;G.sfx&&G.sfx.wood({x,y,z},1.3);G.shake(.2)}},{t:'客官？客官！八折！往后都八折！',n:from,cam:C1,on:()=>{J.beat=2.2}},{t:'……这脚力，是跟我学的吧。',on:()=>{J=null;f.ji_a=2;M.save();G.sfx&&G.sfx.wood({x,y,z},.7)}}]],
  ['拉他起来',()=>[{t:'……',on:()=>{J=null;f.ji_a=1;M.save()},pose:HUSH},'三百年，头一个拉我起来的。','行。这个情，我记着。']]]}]};
G.folk({id:'ji',n:'卖棺材的贾',k:'jia',r:2.7,at:()=>jiAt(G.run),when:M=>H.who?H.who==='ji':true,
 tick(a,M,dt){a.hide=J&&J.hide;a.up=F(M).ji&&!J?.42:0;if(J&&J.pose){a.ip=J.pose;return}if(H.who==='ji'){H.jiTick(a,dt);return}if(a.say)return;if(BUR){a.ip=HUSH;return}const d=hyp(M.p.x-a.x,M.p.z-a.z);if(d<7&&!a.bw){a.bw=1;a.bT=1.5}else if(d>14)a.bw=0;if(a.bT>0){a.bT-=dt;a.ip=BOW;return}a.kt=((a.kt||0)+dt)%5.2;a.ip=a.kt<2&&a.kt%.5<.2?TAP1:null},
 talk(M,a){const f=F(M);
  if(!f.ji){const L=[['躺下试试',()=>[{t:'爽快！头朝里，脚朝水。别抬头，量尺寸呢。',pose:BOW},()=>{slide(M);return null}]],['不了',()=>{f.ji_0=(f.ji_0||0)+1;if(f.ji_0>2){later(()=>{f.ji=1;M.save()});return['行，算我看走眼。铺子搬去义庄了，想通了再来。']}return[f.ji_0>1?'真不躺？……你这人，做买卖难。':'怕什么。又不盖盖子。']}]];
   if(!f.ji_m){f.ji_m=1;return[{t:'客官留步！看看寿材？上好的柏木，三百年没裂过一道缝。',pose:BOW},'生意？三百年，卖出去零口。','这城里没人死得成。你说，我上哪儿说理去。','来，躺一躺。不合身，不要钱。',{ask:L}]}return[{t:'客官，又来啦？躺一躺，不要钱。',pose:BOW},{ask:L}]}
  if(dawn(M)&&!f.ji_d){f.ji_d=1;return[{t:'你听。外头有人敲门，要买寿材。',pose:HUSH},'三百年，头一回有人上门。',{t:'……我一口也不想卖。',pose:HUSH}]}
  if(f.zh>=4&&!f.ji_z){f.ji_z=1;return[{t:'埋了？',pose:HUSH},{t:'……好。',pose:HUSH}]}
  if(!f.ji_1){f.ji_1=1;f.sf??=shelf(M).length;return f.ji_k?[{t:'哎呀，客官！头一回来？',pose:BOW},'……瞧着面善。',menu(M)]:['又见面了。铺子搬这儿了，这儿人多。','……都躺着，也算人多。',menu(M)]}
  return[menu(M,turn(f,'ji_n',f.ji_a===1?['来了？自己人，慢慢看。','今天这口，给你留了好位置。……说笑的。']:['客官，看看？','今天有货。昨天也有。前年也有。','买不买都行。站会儿也好。']))]}});
// ---- down the slip
const CZ0=51.45,SLP=(SET.slip.lip[0]-SET.slip.end[0])/(SET.slip.end[1]-SET.slip.lip[1]);
const ride=z=>{const q=z-SET.slip.lip[1],u=smooth(-.5,.7,q);return[3.02-Math.max(0,q)*SLP,Math.atan(SLP)*u]};
const LA=Math.atan(.26*.64/2.25),cofPut=(z,k=1)=>{const[y,a]=ride(z),B=SET.tub,L=SET.top;B.position.set(SX,y,z);B.rotation.set(a,0,0);const h=.62;L.position.set(SX+(1-k)*1.15,y+h*Math.cos(a)+(1-k)*.05,z+h*Math.sin(a));L.rotation.set(a+LA,(1-k)*.16,-(1-k)*.08,'YXZ')};
const slide=M=>{G.prepareShades(M);const p=M.p;G.sfx&&G.sfx.wood({x:SX,y:3,z:51},.6);let v=0,z=CZ0,go=0,wet=0;p.hide=1;cofPut(z,1);SET.tub.visible=true;SET.top.visible=false;const hx=SX,hy=3.37,hz=50.62;
 J={at:[SX-.74,2.72,51.15,PI/2-.2],pose:PEER};
 // seen from the bottom of the box, then from beside him, then from the side of the slip, then from the water it is going to
 G.film({T:11.9,open:1,near:.06,end:()=>{J=null;p.hide=0;land(M)},shots:[
  [0,3.9,[hx+.10,hy,hz,hx-.50,hy+.98,hz+.50,70],[hx+.10,hy,hz,hx-.46,hy+.98,hz+.52,67],EASE.io,.8],
  [3.9,2.2,[hx+.10,hy-.06,hz,hx-.44,hy+.94,hz+.50,68],[hx+.10,hy-.10,hz,hx-.34,hy+.94,hz+.50,64],EASE.io,.8],
  [6.1,1.95,[SX+3.9,3.75,48.3,SX-.05,3.05,49.95,60],[SX+3.7,3.7,48.5,SX-.05,3.05,50.1,58],EASE.io,.72],
  [8.05,.95,[SX+5.6,3.9,54.6,SX-.1,2.75,52.6,62],[SX+5.6,3.5,55.6,SX-.1,1.35,55.2,62],EASE.i,.84],
  [9.0,2.9,[SX+1.25,1.25,61.5,SX-.02,1.5,56.4,64],[SX+1.15,1.1,61.3,SX-.02,.25,57.4,60],EASE.io,.72]],
  fade:[[0,.5,1,0],[5.46,5.52,0,1],[6.1,6.35,1,0],[10.75,11.15,0,1],[11.4,11.9,1,1]],
  ev:[[.7,()=>G.cap('头顶宽一寸，肩正好')],[1.9,()=>{J.pose=SPAN}],[3.7,()=>G.cap('')],[4.0,()=>{SET.top.visible=true;go=.5;J.pose=LEAN;G.sfx&&G.sfx.slide({x:SX,y:3,z:51},1.1)}],[5.35,()=>{G.sfx&&G.sfx.wood({x:SX,y:3,z:51},1.2);G.cap('严实')}],
   [6.05,()=>{G.cap('');cofPut(CZ0,1);go=0;J.at=[SX+.06,2.3,49.62,0];J.pose=BACK}],[7.28,()=>{J.pose=BOOT}],[7.42,()=>{go=1;v=.9;G.sfx&&(G.sfx.wood({x:SX,y:3,z:50},1.5),G.sfx.slide({x:SX,y:2,z:53},2.4));G.shake(.35);G.dust(SX,2.7,50.2,5,1.4,.6)}],[7.72,()=>{J.pose=BACK}],[8.3,()=>{J.pose=WAVE}],[8.75,()=>G.cap('慢走！')],[10.4,()=>G.cap('')]],
  tk:(t,dt)=>{if(t>6.1&&t<9.6)G.light(SX+1.5,3.7,48.6,[1.55,1.05,.62],5.2,0,1);if(go===.5)cofPut(CZ0,EASE.io(clamp((t-4.05)/1.35)));else if(go===1){const s=z>SET.slip.lip[1]?1:0;v+=dt*(s?3.6:1.6);z=Math.min(63,z+v*dt*(s?.82:1));cofPut(z,1);const y=SET.tub.position.y;if(y>-1.9&&RD()<dt*50)G.dust(SX+(RD()-.5)*.9,y-.1,z-.9,1,1.1,.4);
    if(y<-.35&&!wet){wet=1;G.sfx&&G.sfx.splash({x:p.x,y:p.y,z:p.z});G.shake(.5);for(let i=0;i<70;i++){const a=RD()*TAU,q=i<26?.5:1;G.spark(SX+Math.cos(a)*.7,-1.35,z+.9+Math.sin(a)*.8,Math.cos(a)*(1+RD()*2.6)*q,(2.0+RD()*3.2)/q,Math.sin(a)*(1+RD()*2.6)*q,1.3+RD()*1.1,.55+RD()*.6,[.36,.47,.56],1,{a:.42,gs:1.7,dr:1.5})}for(let i=0;i<16;i++){const a=RD()*TAU;G.spark(SX+Math.cos(a)*.6,-1.0,z+.9,Math.cos(a)*(1+RD()*2),3+RD()*2.4,Math.sin(a)*(1+RD()*2),.7+RD()*.5,.05,[.30,.18,.08],3,{g:10,dr:.4})}}SET.tub.visible=SET.top.visible=y>-3.4}}})};
SET.slide=slide;SET.bury=q=>bury(q);SET.rewrite=q=>rewrite(q);
// what he called measuring ends here. the fall has knocked a hole in the Hush
const TUB=[-9.35,-5.93,61.75,.62];
const land=M=>{const p=M.p,f=F(M);f.ji=1;f.ji_k=1;M.ebb=95;U.uFogY.value=-9.4;M.sunk=1;M.wreck=1;p.reset(-8.4,-6,63.2,PI/2-.12);p.safe={x:p.x,y:p.y,z:p.z};p.inv=3;G.snapCam();SET.tub.position.set(TUB[0],TUB[1],TUB[2]);SET.tub.rotation.set(.04,TUB[3],.10,'YXZ');SET.top.position.set(TUB[0]+1.3,-5.96,TUB[2]-.75);SET.top.rotation.set(.03,TUB[3]+.9,0,'YXZ');
 G.dust(TUB[0],-6,TUB[2],14,3,1);for(const q of M.foes){const a=q.a;if(a&&!a.dead&&!a.hid&&Math.abs(a.y+6)<1&&hyp(a.x+9.2,a.z-62)<4.2)a.hurt(400,200,p,0,1,{shock:1})}M.save();G.after(.5,()=>ui.toast('寂雾被砸开了一阵，趁它没回来'))};

// ================================================================= the keeper of names
const WR=G.IDLE.brush,LOOKUP=P({...WR,hd:[-.12,0,0],c:[.1,0,0],w:[-.1,-.34,.38]}),STOP=P({...WR,w:[-.14,-.4,.34],hd:[.34,0,0],c:[.2,0,0]});
const ME={xun:'寻。找东西的人。你要找的那样，不在册子里。',shi:'石犁。笔画重，费墨。',jiang:'绛。是红的。我这里没有红墨，先空着。',du:'渡。三点水，墨老是洇开。',zhu:'烛。写到你的时候，灯跳了一下。'};
const PG=[['p1','给她残页 其一',['这一页，是那年饿死的人。',{t:'没饿死成。都在街上站着呢。',pose:STOP}]],['p2','给她残页 其二',['满。四岁。刻在第一个。',{t:'这一页我写得最慢。他爹就站在旁边，看着我写。',pose:STOP},'他爹是铸钟的。住沉市靠墙那家，门口摆着张小床。']],['p3','给她残页 其三',[{t:'……你看了？',pose:LOOKUP},'是我撕的。扔得最远的一页。','抱钟的人求我，别写他的名字。他说，这城里总得有一个人，是能死的。',{t:'所以你杀得了他。',pose:STOP}]]];
const given=f=>PG.filter(q=>f['g'+q[0][1]]).length,free=f=>given(f)-(f.rw||0);
const page=(M,[k,n,q])=>[n,()=>{const f=F(M);delete f.k[k];f['g'+k[1]]=1;
  // The last page and the paperweight travel together. The notice still waits for the last line.
  const all=given(f)===3;if(all)gift(M,'zhen');else M.save();
  return[...q,...(all?['都齐了。这个给你，压手用的。写了三百年，手没抖过。']:[]),desk(M)]}];
const pages=M=>{const f=F(M);return PG.filter(q=>f.k[q[0]]).map(q=>page(M,q))};
const desk=(M,t)=>{const f=F(M),pg=pages(M),L=pg.slice(0,1);if(f.zh>=2&&!f.struck)L.push(['划掉一个名字',()=>strike(M)]);L.push([free(f)>0?'替我重写一遍':'重写',()=>{rewrite(M);return null}]);if(given(f)+pg.length<3&&L.length<3)L.push(['少的那几页在哪儿',()=>[...(f.k.p1||f.g1?[]:['一页让戴纸脸的撕走了。他就在塔上晃。']),...(f.k.p2||f.g2?[]:['一页掉进了沉渠，在拐弯那儿。']),...(f.k.p3||f.g3?[]:['还有一页，在上山脊的半道上。那儿风大，你自己找。']),desk(M)]]);L.push(['走了',()=>null]);return{ask:L,t}};
const strike=M=>{const f=F(M);if(!f.g2&&f.k.p2)return[{t:'满。那一页在你手里。先给我，我才划得掉。',ask:[page(M,PG[1]),['再等等',()=>null]]}];if(!f.g2)return['满。……他的名字不在我手里。那一页掉进沉渠了。','找回来，我才划得掉。'];return['划掉，他就真的走了。你问过他爹了？',{ask:[['问过了',()=>[{t:'一笔就够。',pose:STOP,on:()=>{f.struck=1;M.save();G.after(.7,()=>G.sfx&&G.sfx.tinkle(G.P,.5))}},{t:'……好了。这一页轻了。',pose:STOP}]],['再等等',()=>null]]}]};
G.folk({id:'shan',n:'补名册的人',k:'shan',r:2.9,at:()=>SET.shan,when:()=>!H.who,
 tick(a,M,dt){a.fill=.46;if(a.say)return;if(dawn(M)){a.ip=STOP;return}const t=G.time,u=t%7;a.ip=u>6.1?{...WR,w:[.12,-.33,.34],c:[.2,-.12,0],hd:[.24,.2,0],k:9}:{...WR,w:[-.09+u*.022+.006*Math.sin(t*23),-.315+.006*Math.sin(t*17.3),.39+.014*Math.sin(t*11.7)],k:22}},
 talk(M,a){const f=F(M),me=f.shan_n?{n:'缮'}:{};
  if(dawn(M)&&!f.shan_n){
    const last=[{t:'我叫缮。修补的缮。',n:'缮'},
      {t:'写了这么多名字，没人问过我的。',n:'缮',pose:STOP,on:()=>{f.shan_n=1;M.save()}}];
    if(f.reg)return last;
    return[{t:'钟不叫了。',pose:STOP},'这些名字，就只是名字了。',{ask:[
      ['烧了吧',()=>{f.reg=1;M.save();return[{t:'好。三百年，手都是黑的。正好点火。',pose:STOP},...last]}],
      ['留着吧',()=>{f.reg=2;M.save();return['嗯。总得有人记得，他们来过。',...last]}]
    ]}]
  }
  if(!f.shan){f.shan=1;return[{t:'别动。你的名字还差一笔。',pose:WR},{t:ME[M.id],pose:LOOKUP},'钟照着名册叫人。叫醒一个，取走一口声。','这册子少了三页。找回来，我替你重写一遍。命、力、耐，都从头写。',desk(M)]}
  // the wall in your own grave, and the ones who were to walk there. said once, some time after the last leaf is back
  if(given(f)===3&&!f.wall&&!G.seven.seen()){f.wall=1;M.save();return[{...me,t:'送的人，来过五个。没有一个走到头。',pose:STOP},{...me,t:'你坟里墙上那队人，都没画脸吧。',pose:LOOKUP},{...me,t:'画的人说，等人手齐了再画。',pose:STOP},{...me,...desk(M)}]}
  return[{...me,...desk(M,f.shan_n?(f.reg===1?'火生得慢。纸潮了三百年。':'今天没有新名字。……真好。'):turn(f,'shan_c',['你又轻了一点。钟多叫了你几回。','墨还没干，别碰。','外头还有人站着吗？……我这儿都记着。',...(f.k.zhong?[]:['架子上那把钥匙，是你坟上的。前头五个人的，都没还回来。'])]))}]}});
// the same number of strokes, laid down differently
{const s=document.createElement('style');s.textContent='.rw{display:grid;grid-template-columns:1fr 52px 44px 52px;align-items:center;gap:6px;padding:9px 0;border-bottom:1px solid #c9a35a33}.rw b{font:400 21px/1.2 CY,CYT,serif;color:#f0c878;text-align:left}.rw b small{display:block;font:400 13px/1.4 CYT,serif;color:#c9bda4;margin-top:2px}.rw i{font-style:normal;font-size:21px;text-align:center;color:#f3ead6}.rw button{height:46px;border-radius:3px;background:#1a2027;box-shadow:inset 0 0 0 1.5px #c9a35a88;color:#f6ecd4;font-size:22px}.rw button.no,.its button.no{opacity:.4}.btn.no{opacity:.4}.kys{display:grid;gap:7px;margin-top:8px}.kys p{display:grid;grid-template-columns:44px 1fr;gap:2px 10px;margin:0;text-align:left;align-items:center}.kys img{width:44px;height:44px;grid-row:1/3}.kys b{font-weight:400;color:#f0c878;font-size:16px;align-self:end}.kys span{font-size:13px;line-height:1.45;color:#c9bda4;align-self:start}@media(orientation:landscape) and (max-height:560px){.rwp .acts{grid-auto-flow:column!important}.rwp .acts .btn{min-height:48px}.rwp .rw{padding:6px 0}.rwp .rw b{font-size:19px}}';document.head.appendChild(s)}
const rewrite=M=>{const f=F(M),R=M.R,lv={...R.lv},sum=lv.vit+lv.str+lv.end,cost=free(f)>0?0:30+8*sum,nm=f.shan_n?'缮':'补名册的人';if(!sum){G.after(.02,()=>G.say(['你身上还一笔都没有。去找阿应补过彩，再来。'],{a:G.folkAt('shan'),n:nm}));return}G.paused=true;
 const draw=()=>{const left=sum-lv.vit-lv.str-lv.end,same=['vit','str','end'].every(k=>lv[k]===R.lv[k]),ok=!left&&!same&&R.souls>=cost;ui.x.keep(()=>open(panel('重写',`<div><p class="ln">${left?'还有 '+left+' 笔没落':'笔数都落完了'}</p><p class="nt">${cost?'要 '+cost+' 遗声，身上有 '+R.souls:'拿残页换的，不要遗声。还能免 '+free(f)+' 回'}</p></div><div>${G.TRAITS.map(([k,n,d])=>`<div class="rw"><b>${n}<small>${d.replace('<br>','，')}</small></b><button data-m="${k}" class="${lv[k]?'':'no'}">−</button><i>${lv[k]}</i><button data-p="${k}" class="${left?'':'no'}">＋</button></div>`).join('')}</div>`,`<button class="btn m ${ok?'':'no'}" data-ok>落笔</button><button class="btn" data-x>算了</button>`,'cz rwp'),1));
  on('[data-m]',b=>{const k=b.dataset.m;if(lv[k]){lv[k]--;draw()}});on('[data-p]',b=>{if(left){lv[b.dataset.p]++;draw()}});const out=()=>{ui.close();G.mkCut=1;ui.dip()};on('[data-x]',out);on('[data-ok]',()=>{if(!ok){ui.toast(left?'还有 '+left+' 笔没落':same?'跟原来一样':'遗声不够');return}if(cost)R.souls-=cost;else f.rw=(f.rw||0)+1;Object.assign(R.lv,lv);M.refit();M.p.hp=Math.min(M.p.hp,M.p.hpM);M.save();G.sfx&&G.sfx.pillar&&G.sfx.pillar(M.p);out();ui.toast('名字重新写过了')})};draw()};

// ================================================================= the bell-founder and the one under the quilt
const SIT=G.IDLE.palmbell,PAT=P({...SIT,c:[.44,.1,0],hd:[.18,.05,0],w:[-.02,-.36,.46],k:4}),HAND=P({...SIT,w:[-.05,-.26,.4],lh:[.07,-.26,.4],hd:[.3,0,0],c:[.24,0,0]}),FACE=P({...SIT,w:[-.10,.06,.40],lh:[.12,.06,.40],d:[.2,.9,.1],hd:[.5,0,0],c:[.30,0,0]}),RISE=P({...SIT,hd:[-.14,0,0],c:[.06,0,0]}),LOW=P({...SIT,hd:[.3,0,0],c:[.4,0,0]});
SET.zhM=[SET.mnd[0]-1.35,1,SET.mnd[2]-.35,1.15];
const zhS=M=>F(M).zh||0,COT=[9.76,3.34,37.0,11.05,2.44,36.76];
G.folk({id:'zh',n:'铸钟匠',k:'zhuz',r:2.7,at:()=>zhS(G.run)>=4?SET.zhM:SET.zh,when:()=>!H.who,
 tick(a,M,dt){a.hide=BUR&&BUR.cl;/* he is the one with the spade: not in the way of the lens */if(BUR){a.ip=LOW;return}if(a.say)return;a.ip=zhS(M)>=4?null:(G.time*.32)%1<.42?PAT:null},
 talk(M,a){const f=F(M),z=f.zh||0;
  if(z>=4){if(z===4)return[{t:'他不烫了。',pose:LOW},{t:'这块铜，本来是要给他打个铃铛的。你拿着。',pose:HAND,on:()=>{f.zh=5;gift(M,'lingt')}}];
   if(dawn(M)&&!f.zh_d){f.zh_d=1;return[{t:'天亮了。',pose:RISE},'大夫说，他熬不过天亮。',{t:'……就差这一个早上。',pose:FACE},{t:'不要紧。照着他了。',pose:RISE}]}
   return[turn(f,'zh_n',['风一吹，它就响。像他在学说话。','我以前总怕吵着他。现在不怕了。','坐一会儿吧。这儿不挤。'])]}
  if(!z){f.zh=1;M.save();return[{t:'小声点。他刚睡着。',pose:PAT},{t:'烧得烫手。大夫说，他熬不过天亮。',pose:PAT,cam:COT},{t:'……后来，天就没亮过。',pose:LOW}]}
  if(dawn(M)&&!f.zh_e){f.zh_e=1;return[{t:'天亮了。',pose:RISE},{t:'他不烫了。',pose:PAT},{t:'……小声点。他刚睡着。',pose:PAT}]}
  if(z===1){if(f.k.lock)return[{t:'小声点。',pose:PAT},{ask:[['给他长命锁',()=>give(M)],['先不说',()=>null]]}];return turn(f,'zh_n',[[{t:'他那把锁掉了。长命锁。',pose:PAT},'那天抱他去看大夫，过渠的时候掉的。'],[{t:'你看，睡得多好。',pose:PAT,cam:COT},'三百年，一声也没哭过。'],['药还得再煎一回。','……方子是三百年前的。大夫也是。']])}
  // it cannot be done until the bell lets go of him and there is something to lay him in
  if(!f.struck||!f.box)return[...(f.struck?[]:['塔上有位先生管着名册。得先划掉他的名字，钟才肯松手。']),f.box?'……我再陪他坐会儿。':(f.struck?'还差':'再找')+'一口小的。别太小，让他能翻个身。'];
  return[{t:'……都妥了？',pose:PAT},{ask:[['都妥了',()=>[{t:'那走吧。',pose:RISE},{t:'这一路，我抱着他。',pose:PAT},()=>{bury(M);return null}]],['再等等',()=>null]]}]}});
const give=M=>{const f=F(M);delete f.k.lock;f.zh=2;M.save();return[{t:'……是这把。',pose:HAND},{t:'阿满，你看。锁找着了。',pose:HAND,cam:COT},{t:'……阿满。',pose:PAT,cam:COT},{t:'他不应我。三百年了，他一声都没应过我。',pose:FACE},{t:'那口钟是我铸的。头一个名字，就是他的。我想着，钟记得他，他就走不了。',pose:LOW},{t:'……他是走不了了。',pose:FACE},{t:'你是送葬的。送他一程吧。',pose:RISE},{t:'塔上有位先生管着名册，得先划掉他的名字。再找一口小的。别太小，让他能翻个身。',pose:LOW}]};
// ---- the first funeral this city has had in three hundred years
const guests=M=>{const f=F(M),q={},[x,,z]=SET.mnd;if(f.sh)q.sh=[x+1.75,1,z-1.1,-.9];if(f.ji)q.ji=[x+2.3,1,z+.25,-1.45];if(f.lao)q.lao=[x+.25,1,z+1.95,PI-.15];return q};
const bury=M=>{const f=F(M),p=M.p,[x,y,z]=SET.mnd;delete f.k.box;f.zh=4;BUR={at:guests(M),cl:1};const DN=1-.44;SET.sml.position.set(x,DN,z);SET.sml.rotation.set(0,.25,0);const all=v=>{SET.sml.visible=SET.pit.visible=SET.hole.visible=v;if(!v)for(const m of SET.clod)m.visible=false};for(const m of[SET.pit,SET.hole]){m.position.set(x,1,z);m.rotation.y=.25}for(const m of SET.clod)m.rotation.y=.25;all(true);const hide=v=>{SET.mound.off=SET.mbell.off=v};hide(1);p.reset(x+.5,1,z-2.5,0);
 const B=[x+.05,y+1.12,z-.55];
 // three spadefuls. each one lands a little softer than the last
 const TH=[2.4,3.1,3.8],FALL=.36,earth=n=>{G.sfx&&G.sfx.thump&&G.sfx.thump({x,y,z},.26-n*.05);for(let i=0;i<16;i++){const a=RD()*TAU;G.spark(x+(RD()-.5)*.3,y+.12,z+(RD()-.5)*.7,Math.cos(a)*(.3+RD()*.7),.5+RD()*.9,Math.sin(a)*(.3+RD()*.7),.4+RD()*.3,.022+RD()*.02,[.15,.10,.06],3,{a:1,dr:.4,g:7})}G.dust(x,y+.15,z,5,.45,.3)};
 const thr=t=>SET.clod.forEach((m,i)=>{const u=(t-TH[i])/FALL;if(u<0||t>5)return;const q=Math.min(1,u),h=1-q*q;m.visible=true;m.position.set(x+h*.42,DN+h*1.25,z-h*.10);m.scale.set(lerp(1,.62,h),1,lerp(1,.5,h));if(u>=1&&!m.hit){m.hit=1;earth(i)}});for(const m of SET.clod)m.hit=0;
 G.film({T:19.5,skip:1,end:()=>{hide(0);all(false);BUR=null;G.setDawn(.2,1);p.reset(x+1.4,1,z-2.2,PI*1.8);p.safe={x:p.x,y:p.y,z:p.z};M.save();G.snapCam();ui.banner('','阿满','入土了')},
  shots:[[0,5,[x-1.25,y+1.5,z-1.55,x,y+.08,z-.05,46],[x-1.0,y+1.36,z-1.45,x,y+.12,z-.05,44],EASE.io,.8],
   [5,5,[x-2.6,y+2.15,z-5.0,x+.45,y+.75,z-.4,54],[x-2.3,y+2.0,z-4.8,x+.45,y+.78,z-.4,52],EASE.io,.8],
   [10,4.4,[B[0]-.75,B[1]+.05,B[2]-.95,B[0]+.03,B[1]-.05,B[2]+.02,36],[B[0]-.62,B[1]+.03,B[2]-.84,B[0]+.03,B[1]-.05,B[2]+.02,35],EASE.io,.8],
   [14.4,5.1,[x+.25,y+1.35,z-5.2,x+.1,y+1.15,z+4,56],[x+.2,y+2.1,z-6.0,x+.05,y+2.6,z+6,58],EASE.io,.86]],
  fade:[[0,.7,1,0],[4.4,5,0,1],[5.1,5.8,1,0],[9.6,10,0,1],[10.05,10.5,1,0],[19,19.5,0,0]],
  ev:[[1.1,()=>G.cap('名册上，划掉了一个名字')],[4.6,()=>G.cap('')],[5.02,()=>{hide(0);BUR.cl=0;all(false);p.reset(x+.15,1,z-2.1,0);p.state='act';p.t=0;p.aT=99;p.aP=G.PRAY}],[6,()=>G.cap('三百年里，阕城头一回有人入土')],[9.5,()=>G.cap('')],[11.2,()=>{SET.mbell.sw=1;G.sfx&&G.sfx.tinkle(p,1)}],[11.6,()=>G.cap('没有风。铃响了一声')],[14.2,()=>G.cap('')],[14.6,()=>{G.setDawn(.2,0,4);p.state='free'}]],tk:thr})};
G.hook('run',M=>{BUR=null;J=null;Q.length=0;M.wreck=0;if(!M.rush&&zhS(M)>=4&&!dawn(M))G.after(.01,()=>{if(G.run===M)G.setDawn(.2,1)})});

// ================================================================= the old boatman. five knots, one for each who did not come back
const POLE=G.IDLE.pole2,KNOT=P({...POLE,lh:[.02,-.40,.2],hd:[.4,.05,0],c:[.3,0,0]}),SEA=P({...POLE,hd:[-.16,.5,0],c:[.16,.2,0]}),LAO=[-1.35,.4,108.3,-2.35],LAOW=[8.9,44,-124.2,-2.2];
G.folk({id:'lao',n:'老船工',k:'lao',r:1.95,at:()=>H.who==='lao'?LAOW:BUR&&BUR.at.lao||LAO,when:M=>H.who?H.who==='lao':true,
 tick(a,M,dt){if(H.who==='lao'){H.laoTick(a,dt);return}if(a.say)return;a.ip=BUR?KNOT:(G.time*.09+.3)%1<.4?SEA:null},
 talk(M,a){const f=F(M);
  if(dawn(M)&&!f.lao_d){f.lao_d=1;return[{t:'总算有人，站着上我的船。',pose:SEA},'不急。天亮了，水路好走。']}
  if(!f.lao){f.lao=1;return['上岸啦。这条船只管来，不管回。',...(M.id==='du'?['……师弟。锚还沉吗？']:[]),{t:'绳上五个结。一个结，是一个我送上岸的。',pose:KNOT},'没有一个回来坐过船。',{t:'你是第六个。结我先不打。',pose:KNOT}]}
  if(f.lkT&&!f.lao_k&&!f.k.zhong&&!won(M,'dang')){f.lao_k=1;return['去空冢的船，我上了锁。底下那东西认坟，不认人。','钥匙在名册塔顶上。先走得到那儿，再说回去。']}
  if(won(M,'shades')&&f.lao<2){f.lao=2;return['五个都见着了？','……到底还是没走远。',{t:'这绳子，我替他们解了吧。一个，两个……',pose:KNOT},{t:'第六个，你自己留着。上头要是站不稳，喊我一声。锚我带着。',pose:KNOT}]}
  if(won(M,'mu')&&!f.lao_x){f.lao_x=1;return['风停了。那条旧船撑得出去了。','往西，是悬关。那边的人不往土里埋，棺材挂在崖上。',{t:'我不去。我那根绳子，有一个结是在那儿打的。',pose:KNOT}]}
  return turn(f,'lao_n',[[{t:'第六个结，我先不打。',pose:KNOT}],won(M,'dang')?['空冢那位，你把它放倒了？','守了三百年空坟。也该歇了。']:!(f.k&&f.k.zhong)?f.lao_k?['塔上风大。钥匙还挂在那儿，没人去拿。']:['去空冢的船，我上了锁。底下那东西认坟，不认人。','钥匙在名册塔顶上。先走得到那儿，再说回去。']:['钥匙拿到了？架子上六个钉子，这下全空了。','船认得路。你坐稳就行。'],['撑船不难。难的是等。'],...(f.lao>1?[['夜里绳子轻了，我反倒睡不着。']]:[])])}});

// ================================================================= small things lying about
const PK=[{k:'lock',x:-2.6,y:-6,z:60.9,when:f=>(f.zh||0)<2},{k:'p2',x:-22.1,y:-6,z:70.4,when:f=>!f.g2},{k:'p3',x:-17.25,y:18,z:-8.45,when:f=>!f.g3}];
const there=(M,l)=>{const f=F(M);return!f.k[l.k]&&l.when(f)};
// the mouths of the low road. a clapper is worth something here
const MOUTH=[[-9.4,0,76],[-30.4,.4,67.4],[15,-5,54.6],[-6.4,2,51.6]];
const BEAT=P({...G.POSE0,w:[-.1,-.2,.36],d:[.8,.4,.2],lh:[.14,-.2,.38],c:[.05,0,0],hd:[-.22,0,0],h:[0,-.03,0],fw:.4});
const ebb=M=>{G.prepareShades(M);const p=M.p;M.ebb=100;G.sfx&&G.sfx.clap(p);G.ringFx(p.x,p.y,p.z,.4,9,1.2,[.9,.8,.5],.5);G.after(.75,()=>{ui.word('快天亮了！');G.sfx&&G.sfx.clap(p,1)});G.after(1.6,()=>ui.toast('寂雾退下去了'))};
G.hook('look',(M,p,act,nr)=>{if(M.R.intro===1)return null;for(const l of PK)if(there(M,l)&&nr(l,1.7))return{k:'loot',n:'拾取',f:act(()=>{G.burst(l.x,l.y+.5,l.z,14,2,[1.4,1.1,.5],{life:.7,size:.1,up:1.2});key(M,l.k)},G.REACH,.42,l)};
 if(F(M).k.ban&&!(M.ebb>14)&&!G.threat())for(const[x,y,z]of MOUTH)if(nr({x,y,z},2.5,2))return{k:'ban',n:'打更',f:act(()=>ebb(M),BEAT,.8)};return null});
const dawnRes=M=>{if(wear(M,'plume'))M.p.res=Math.max(M.p.res,50)};G.hook('rest',dawnRes,'*');G.hook('respawn',dawnRes,'*');
G.hook('respawn',M=>{M.ebb=0});
G.hook('tick',(M,dt)=>{if(M.rush)return;const f=M.R.folk;
 if(Q.length&&!G.talking&&!G.paused&&!G.cine()&&!ui.busy())Q.shift()();
 // the page he had folded inside the mask
 if(M.R.got.paper&&!(f&&(f.k&&f.k.p1||f.g1))&&!G.inFight()&&!ui.busy())key(M,'p1')});
G.hook('prop',(M,dt)=>{const p=G.P,B=SET.tub,L=SET.top;if(!B)return;if(!M||M.rush||!p){B.visible=L.visible=false;return}const f=F(M);
 // the one on the slip waits there open, its lid against the frame
 if(!G.cine()){if(M.wreck)B.visible=L.visible=hyp(p.x-TUB[0],p.z-TUB[2])<60;else if(!f.ji){cofPut(CZ0,1);L.position.set(SX+.95,2.42,51.35);L.rotation.set(0,0,-1.16,'YXZ');B.visible=L.visible=hyp(p.x-SX,p.z-51)<60}else B.visible=L.visible=false}
 for(const l of PK)if(there(M,l)&&hyp(l.x-p.x,l.z-p.z)<34&&Math.abs(l.y-p.y)<9){const q=.75+.25*Math.sin(G.time*3+l.x);G.spark(l.x,l.y+.5,l.z,0,0,0,.05,.7*q,[1.5,1.15,.5],2);G.spark(l.x,l.y+.5,l.z,0,0,0,.05,.3,[1.7,1.5,1],0);G.light(l.x,l.y+.7,l.z,[1.4,1,.45],3.2,0,.5)}
 // his box, shut or shaken
 if(J&&J.hide&&SET.tl){J.v=damp(J.v??0,J.to||0,7,dt);let s=0;if(J.kick){J.kt+=dt;s=Math.exp(-J.kt*5)*Math.sin(J.kt*40)*.06}if(J.beat>0){J.beat-=dt;if((J.bq=(J.bq||0)-dt)<0){J.bq=.27;G.sfx&&G.sfx.wood({x:SET.try[0],y:1,z:SET.try[2]},.7)}s+=Math.sin(G.time*34)*.012}SET.lidPos(J.v);SET.tl.m.rotation.z+=s;SET.tb.m.rotation.z=s*.6;WAS=1}else if(WAS&&SET.tl){WAS=0;SET.lidPos(0);SET.tb.m.rotation.z=0}});
// carried, not worn: listed at the foot of the bag
G.keysHtml=R=>{const k=R.folk&&R.folk.k;if(!k)return'';const L=Object.keys(KEY).filter(q=>k[q]);return L.length?`<p class="lab">随身的东西</p><div class="kys">${L.map(q=>`<p>${G.iconImg(q)}<b>${KEY[q].n}</b><span>${KEY[q].d}</span></p>`).join('')}</div>`:''};

// ================================================================= the last fight. whoever was treated well comes up the stair, one at a time, once
const X0=G.TITAN.SEAT[0],Y0=G.TITAN.SEAT[1],Z0=G.TITAN.SEAT[2],cry=(n,s)=>ui.toast(n+'：'+s);
const off=()=>{H.who=null;G.baoEye=null;if(H.cf)H.cf.visible=false;H.cv=null;if(H.ob)H.ob.r=-9;if(H.an)H.an.visible=H.ch.visible=false;H.pin=null};
G.hook('props',()=>{H.cf=SET.kit(k=>{SET.cof(k,SET.RAW);SET.lidAt(k,SET.RAW)});H.ob=G.addOb(0,44,-128,.6,2.4);H.ob.r=-9;
 // an iron anchor, and the chain it comes on
 H.an=SET.kit(k=>{const C=0x4a4e55;k.tube([[0,0,0],[0,0,-1.5]],.058,8,C,14,{cap:1});k.tube([[0,-.44,-1.36],[0,.44,-1.36]],.05,7,0x5a4634,4,{cap:1});k.tube([[-.74,0,-.52],[-.60,0,-.20],[-.32,0,.02],[0,0,.1],[.32,0,.02],[.60,0,-.20],[.74,0,-.52]],.066,8,C,14,{rf:t=>1-.5*Math.abs(t*2-1)});
   for(const s of[-1,1])for(const f of[1,-1]){const a=[s*.60,f*.03,-.34],b=[s*.72,f*.15,-.40],c=[s*.80,f*.015,-.80];const q=s*f>0;q?k.quad(a,b,c,c,hex(C),14):k.quad(b,a,c,c,hex(C),14);const d=[s*.72,-f*.15,-.40];q?k.quad(d,a,c,c,hex(C),14):k.quad(a,d,c,c,hex(C),14)}
   const L=[];for(let i=0;i<=10;i++){const a=i/10*TAU;L.push([0,Math.cos(a)*.11,-1.58+Math.sin(a)*.11])}k.tube(L,.024,5,C,14)});H.an.scale.setScalar(1.25);
 // six lengths of real links; each shows as many as it needs
 H.ch=new T.Group();for(let n=0;n<6;n++){const m=SET.kit(k=>{for(let i=0;i<NLK;i++){const L=[],z0=i*LKL;for(let j=0;j<=8;j++){const a=j/8*TAU,x=Math.cos(a)*.05,z=z0+LKL*.5+Math.sin(a)*(LKL*.62);L.push(i%2?[x,0,z]:[0,x,z])}k.tube(L,.0175,4,i%3?0x4c5057:0x5a5348,14)}});m.visible=true;H.ch.add(m)}H.ch.visible=false;G.scene.add(H.ch)});
const NLK=16,LKL=.155;
// hung between two points, a little slack in it
const hang=(A,B,sag)=>{const at=t=>[lerp(A[0],B[0],t),lerp(A[1],B[1],t)-sag*4*t*(1-t),lerp(A[2],B[2],t)];H.ch.children.forEach((m,i)=>{const a=at(i/6),b=at((i+1)/6),dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=hyp(dx,dy,dz)||.01,n=Math.min(NLK,Math.max(1,Math.round(l/LKL)));m.position.set(...a);m.rotation.set(-Math.asin(clamp(dy/l,-1,1)),Math.atan2(dx,dz),0,'YXZ');m.scale.set(1,1,l/(n*LKL));m.geometry.setDrawRange(0,m.geometry.index.count/NLK*n)})};
G.hook('run',()=>{off();H.done={}});
H.jiTick=(a,dt)=>{a.ip=H.t<.45?WAVE:H.t<.88?BACK:H.t<1.3?BOOT:WAVE};
const HEAVE=P({c:[-.16,.05,0],w:[-.19,.44,.02],d:[1,.1,.1],lh:[.19,.44,.02],h:[0,-.06,0],hd:[-.1,0,0],fw:.8,k:14}),HURL=P({c:[.42,0,0],w:[-.16,-.02,.5],d:[1,.1,.1],lh:[.16,-.04,.5],h:[0,-.12,.06],hr:[.1,0,0],fw:1,k:24}),HAUL=P({c:[-.12,.12,0],w:[-.10,-.22,.42],d:[1,.1,.1],lh:[.12,-.28,.30],h:[0,-.16,-.12],hr:[-.24,0,0],hd:[.1,0,0],fw:.9});
// both hands are wanted: the pole waits behind him
H.laoTick=(a,dt)=>{a.ip=H.t<.52?HEAVE:H.t<.9?HURL:HAUL;a.rig.sc[15]=[0,0,0];a.nop=1};
H.shTick=(a,dt)=>{a.rig.gT=1;const u=H.t%1.25;a.ip=H.t<.6?CRY:u<.7?GUP:GHT;if(H.t>.6&&u>=.78&&H.gn!==(H.t/1.25|0)){H.gn=H.t/1.25|0;a.rig.gs=1;G.sfx&&G.sfx.gong(a);G.ringFx(a.x,a.y,a.z,.4,7,.8,[1.9,1.3,.5],.4);G.light(a.x,a.y+1.2,a.z,WARM,7,.3,1.1)}};
const lit=(x,y,z)=>G.light(x,y,z,[1.5,1.05,.6],5.5,0,1);
// the first time each of them comes, the lens goes to look. after that they only shout
const JI1=[JIW[0]+Math.sin(JIW[3])*1.3,JIW[2]+Math.cos(JIW[3])*1.3];
const LK={ji:[1.8,[[0,1.8,[2.9,44.7,-124.3,5.35,45.1,-121.9,52],[3.1,44.8,-124,5.35,45.35,-122.2,50],EASE.io,.66]]],
 lao:[2.4,[[0,.8,[4.9,44.75,-121.3,8.6,45.75,-124.1,56],[5.1,44.75,-121.2,8.3,45.9,-124.2,56],EASE.io,.72],[.8,1.6,[.6,46.5,-121.4,4.9,45.3,-128.2,62],[1.0,46.2,-122.1,4.8,45.1,-128.6,56],EASE.o,.7]]],
 sh:[2.3,[[0,2.3,[-6.3,45.75,-125.1,-8.62,45.32,-123.45,52],[-6.6,45.75,-124.95,-8.62,45.36,-123.45,48],EASE.io,.66]]]};
const come=(M,k,n,s)=>{const f=F(M),p=M.p,a=M.boss;H.who=k;H.t=0;H.done[k]=1;H.gn=-1;if(f['hs_'+k]){cry(n,s);return}f['hs_'+k]=1;M.save();const[T,shots]=LK[k],L=p.lock;a.ai.cd=Math.max(a.ai.cd,T+.7);G.film({T,shots,ev:[[.12,()=>G.cap(s)]],fade:[[0,.12,.6,0]],tk:()=>{/* whoever is playing may be standing right in front of the lens */const e=G.cam.matrixWorld.elements,l=hyp(e[8],e[10])||1,dx=p.x-e[12],dz=p.z-e[14],u=-(dx*e[8]+dz*e[10])/l,w=Math.abs(dx*e[10]-dz*e[8])/l;p.hide=hyp(dx,dz)<2.4||u>0&&u<4.4&&w<1.2?1:0},end:()=>{G.cap('');p.hide=0;p.inv=.8;if(L&&!L.dead)G.setLock(L)}})};
G.hook('tick',(M,dt)=>{const a=M.fight&&!M.rush&&M.B&&M.B.id==='bell'?M.boss:null;if(!a||a.dead||M.p.dead){if(H.who||H.cv||H.pin)off();if(!a)H.done={};return}
 const f=M.R.folk||{},q=a.hp/a.hpM,p=M.p,calm=a.state==='free'&&p.state==='free'&&!G.cine();
 if(!H.who&&!H.cv&&!H.pin&&calm&&a.act!==false){if(q<.82&&f.ji_a===1&&!H.done.ji){come(M,'ji','贾','躲后头！这口严实！')}else if(q<.46&&a.ai.two&&f.lao>=2&&!H.done.lao){come(M,'lao','老船工','这只手，我替你按着！')}else if(q<.3&&a.ai.two&&f.sh_p===1&&!H.done.sh){come(M,'sh','晌','我不等人叫了！')}}
 if(H.who){H.t+=dt;if(G.cine()){const q=LK[H.who][1][0][2];lit(q[0],q[1]+.8,q[2])}}
 // a box thrown over his head lands between them
 if(H.who==='ji'){if(!H.cv&&!H.th){H.cf.visible=true;H.cf.position.set(JI1[0],Y0+.02,JI1[1]);H.cf.rotation.set(0,JIW[3]+PI,0,'YXZ')}if(H.t>=1&&!H.cv&&!H.th){H.th=1;const dx=p.x-X0,dz=p.z-(Z0+3),l=hyp(dx,dz)||1;H.cv={x:p.x-dx/l*1.55,z:p.z-dz/l*1.55,ux:dx/l,uz:dz/l,t:0,n:3,T:18,yaw:Math.atan2(dx,dz)};G.sfx&&G.sfx.wood({x:JIW[0],y:Y0,z:JIW[2]},1.4)}if(H.t>4.2){H.who=null;H.th=0}}
 const c=H.cv;if(c){c.t+=dt;const m=H.cf,u=clamp(c.t/.85);m.visible=true;if(u<1){m.position.set(lerp(JI1[0],c.x,u),Y0+Math.sin(u*PI)*4.2+1.1*u,lerp(JI1[1],c.z,u));m.rotation.set(-u*(TAU+PI/2),c.yaw,0,'YXZ')}else{if(!c.dn){c.dn=1;H.ob.x=c.x;H.ob.z=c.z;H.ob.y=Y0;H.ob.r=.5;G.shake(.4);G.dust(c.x,Y0,c.z,12,3,1);G.sfx&&(G.sfx.wood({x:c.x,y:Y0,z:c.z},1.6),G.sfx.boom({x:c.x,y:Y0,z:c.z,mon:1},4));G.ringFx(c.x,Y0,c.z,.3,2.6,.5,[1.6,1.3,.7],.4)}
   const w=c.hit>0?Math.sin(c.hit*40)*.05*c.hit:0;c.hit=Math.max(0,(c.hit||0)-dt);m.position.set(c.x,Y0+1.1,c.z);m.rotation.set(-PI/2-.08+w,c.yaw,0,'YXZ');
   const sx=c.x+c.ux*1.25,sz=c.z+c.uz*1.25,inn=hyp(p.x-sx,p.z-sz)<1.35;if(inn&&!p.dead)p.inv=Math.max(p.inv,.09);if((c.rt=(c.rt||0)-dt)<0){c.rt=.7;G.ringFx(sx,Y0,sz,1.15,1.35,.75,inn?[.8,1.5,1.2]:[.35,.8,.7],.12)}
   for(const s of G.shocks)if(s.by===a&&!s.cv&&s.r>hyp(s.x-c.x,s.z-c.z)){s.cv=1;c.n--;c.hit=.5;G.sfx&&G.sfx.wood({x:c.x,y:Y0,z:c.z},1.3);G.flakes(c.x,Y0+1,c.z,16,c.ux,c.uz,3,1,Y0+.03)}
   if(c.t>c.T||c.n<=0){G.dust(c.x,Y0,c.z,14,3,1.1);G.flakes(c.x,Y0+1,c.z,40,c.ux,c.uz,4,1.2,Y0+.03);G.sfx&&G.sfx.smash({x:c.x,y:Y0,z:c.z});m.visible=false;H.ob.r=-9;H.cv=null}}}
 // the anchor goes through the back of a hand
 if(H.who==='lao'){const s=[LAOW[0],LAOW[2]],ai=a.ai,r=a.rig,L=G.folkAt('lao'),fx=Math.sin(LAOW[3]),fz=Math.cos(LAOW[3]);
  if(!H.pin&&H.t<=.62){H.an.visible=true;const j=H.t<.5?Math.sin(H.t*22)*.02:0,u=clamp((H.t-.46)/.16);H.an.position.set(s[0]-fx*lerp(.15,-.5,u),Y0+2.42+j-u*.1,s[1]-fz*lerp(.15,-.5,u));H.an.rotation.set(-.16+j,LAOW[3]+PI/2*(1-u),PI/2,'YXZ')}
  if(!H.pin){if(H.t>.62&&(a.state==='free'||a.state==='atk'&&ai.act===3)){const i=0;H.pin={i,t:0,T:8.5};ai.pin(i,(i?-1:1)*5.4,11.6,8.5);H.an.visible=H.ch.visible=true;G.sfx&&G.sfx.slide({x:s[0],y:Y0,z:s[1]},.5)}else if(H.t>.62)H.an.visible=false;if(H.t>8)H.who=null}
  const k=H.pin;if(k){k.t+=dt;const h=r.H[k.i].p,hx=X0+h.x,hy=Y0+h.y,hz=Z0+h.z+1.0,yw=Math.atan2(hx-s[0],hz-s[1]),dx=Math.sin(yw),dz=Math.cos(yw),u=clamp(k.t/.5),e=u*(1.25-.25*u),A=[s[0]+fx*.5,Y0+2.3,s[1]+fz*.5],E=[hx+dx*.55,hy+.86,hz+dz*.55];if(u>=1&&!k.hit){k.hit=1;k.ht=0;G.shake(.45);G.sfx&&G.sfx.block(a);G.burst(hx,hy+.3,hz,22,6,[2.1,1.5,.6],{life:.4,size:.1,kind:3});G.dust(hx,Y0,hz,8,2.4,.8);a.po=Math.min(a.poM-1,a.po+a.poM*.12);G.ringFx(hx,Y0,hz,.6,4,.6,[1.6,1.3,.7],.4)}
   if(k.hit)k.ht+=dt;const sh=k.hit?Math.exp(-k.ht*5)*Math.sin(k.ht*46)*.09+Math.sin(k.t*31)*.012:0;
   H.an.position.set(lerp(A[0],E[0],e),lerp(A[1],E[1],e)+Math.sin(u*PI)*1.5,lerp(A[2],E[2],e));H.an.rotation.set(lerp(-.16-TAU,.36,u)+sh,LAOW[3]+angDiff(LAOW[3],yw)*Math.min(1,u*1.6),PI/2,'YXZ');H.an.updateMatrixWorld();
   VR.set(0,0,-1.69).applyMatrix4(H.an.matrixWorld);const hp=L&&L.rig?L.rig.world(15,0,0,0,VH):VH.set(s[0],Y0+1.2,s[1]);hang([hp.x,hp.y,hp.z],[VR.x,VR.y,VR.z],k.hit?.12+.03*Math.sin(k.t*9):.55*u);
   if(k.t>k.T||!(ai.pn[k.i]>0)){H.pin=null;H.an.visible=H.ch.visible=false;H.who=null;G.sfx&&G.sfx.slide({x:hx,y:hy,z:hz},.5)}}}
 else{const L=G.folkAt('lao');if(L&&L.nop){L.nop=0;L.rig.sc[15]=[1,1,1]}}
 // and somebody makes a noise at the other end
 if(H.who==='sh'){if(H.t>.9)G.baoEye={x:SH[4][0]+2.6,z:SH[4][2]-2.6,y:Y0,vx:0,vz:0,r:.35};if(H.t>12.5){H.who=null;G.baoEye=null;cry('晌','……我先回去等着！')}}});
}
