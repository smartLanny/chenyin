// Fighters' base stats, equipment, load and poise, levels, curses
'use strict';
{
// ---- base stats per fighter. cap = how much weight they can carry
G.BASE={
 xun:{hp:98,st:112,cap:40,po:8,w:4,ap:4,hs:.8,vk:.55,wn:'长短刃',ease:'最快'},
 shi:{hp:112,st:104,cap:66,po:26,w:16,ap:42,hs:1.55,wn:'钟舌锤',shield:9,ease:'最稳'},
 jiang:{hp:90,st:108,cap:36,po:10,w:10,ap:12,hs:1.1,vk:.35,wn:'大镰',ease:'要会走位'},
 zhu:{hp:82,st:112,cap:32,po:6,w:5,ap:0,hs:.9,wn:'囚灯杖',ease:'打得远'},
 du:{hp:104,st:108,cap:42,po:11,w:5,ap:18,hs:1.2,wn:'缆锚',ease:'招式最多'}};
G.KIT={ // the button skill and the ultimate, in the words the player reads
 xun:{s:'拨开',sd:'敌人快打到时点一下，弹开，他会跪倒。套圈的他不停，紫光弹不开。按住就闪到他背后',u:'替身',ud:'八秒里多一个影子，你的每一招它都再打一遍'},
 shi:{s:'举钟',sd:'按住举盾挡正面，抓人挡不住。硬挡费体力，也掉点血。快打到时举盾能巧挡，紫光除外。挡完马上出招反击',u:'山崩',ud:'跃起砸地。之后八秒，挨打也不会停手，受伤少三成'},
 jiang:{s:'牵丝',sd:'甩出线钩。小的敌人被拽过来，大的把你拽过去。他正打下来时甩，能缠住兵器，紫光缠不住',u:'千针',ud:'在敌人之间连闪六次，最后一刀最重，途中打不到你'},
 zhu:{s:'吞咒',sd:'敌人快打到时按下，除了抓人的手都能吞。最多存三口，存着的能让下一次重击立刻蓄满、更狠',u:'黑日',ud:'升起一轮黑日，把小的敌人全吸过来，然后炸开'},
 du:{s:'盐铳',sd:'敌人快打下来时开枪，能打断他，套圈的和紫光不行。打断了，或者砍中人，装填更快',u:'涨潮',ud:'唤来一条雾里的旧船，从身边冲过去，把路上的敌人全撞开'}};
// ---- the page of moves. t tap, h hold, f hold to the flash, words for what has to come first
G.MLIST={
 xun:[['ttttt','五连','四刀一刺，全场最快'],['th','叉斩','长短两刃交叉剪过去'],['tth','双旋','连转两圈，被围时用'],['h','长刺','滑出一大步的一刺'],['f','穿身','从敌人身上穿过去，连刺三下'],['闪开,t','旋斩','闪完转身一圈'],['跑动,t','冲刺','跑着刺，又快又远'],['弹开,t','反刺','弹开以后的一刺，又快又狠'],['技,h','绕影','按住技能键，闪到敌人背后'],['背后,t','背刺','短刃先进，长刃再穿过去']],
 shi:[['ttt','三连','左右两锤，第三下砸地'],['th','钟撞','用钟盾撞过去，黄条掉得多'],['tth','挑锤','从下往上，把人挑飞'],['h','砸地','震开一圈，出手时不怕打断'],['f','裂地','震波沿着地面往前跑，远处也打得到'],['滚开,t','起锤','起身顺势一锤'],['跑动,t','冲撞','顶着盾冲过去'],['挡住,t','反震','挡下攻击后马上还一下'],['背后,t','背砸','先用盾撞开，再一锤砸趴']],
 jiang:[['ttt','三连','左右两镰，第三下转一圈'],['th','退身斩','一边砍一边退，留出距离'],['tth','跃斩','跳过去，从上往下劈'],['h','血月','往上一撩，放出一道刃风'],['f','满月','转身放出三道刃风，前面全罩住'],['闪开,t','割踝','贴地横割，够得远'],['跑动,t','拖刀','跑着横扫'],['缠住,t','回刺','线钩缠住兵器后马上刺'],['背后,t','背割','镰刃绕到他身前，再往回拉']],
 zhu:[['ttt','追魂火','一颗一颗会拐弯，第三下三颗'],['贴近,ttt','杖打','敌人太近时改用杖打，第三下震开'],['th','地火','从敌人脚下接连冒出来'],['tth','吐焰','灯里喷出一片火，扫前面一片'],['h','魂枪','一道直直的长枪'],['f','大魂枪','穿过所有人，飞得最远'],['闪开,t','急火','闪完马上还一颗'],['跑动,t','扫杖','跑着扫过去'],['吞下,t','吐咒','把吞下的原样吐回去，近身最狠'],['背后,t','夺魂','杖尾刺进去，把魂从胸口打出来']],
 du:[['tttt','短钩四连','两扫，一挑，一砸'],['th','放链','缆锚甩出去，变成长链'],['tth','抛锚','举过头顶砸向远处，变成长链'],['长链,ttt','链扫三连','够得很远，出手慢'],['长链,th','收链','把人拽过来，变回短钩'],['长链,tth','借力','拉着链子飞过去，变回短钩'],['f','飞锚','短钩时跳起来砸，长链时砸得更远'],['打断,t','处决','钩起来摔。大的就钩住，再补一枪'],['背后,t','背锚','锚砸进背里，再补一枪']]};
// ---- items. slot: arm (weapon form), head, body, ring
const I=G.ITEMS={
 arm0:{slot:'arm',n:'旧兵器',w:0,d:'送葬的人一人一件，从不借人'},
 lead:{slot:'arm',n:'灌铅',w:6,dmg:.1,pk:.6,spd:-.08,d:'压棺用的铅，灌进了兵器里。伤害多一成，出手慢一点，把敌人打跪要快六成'},
 thin:{slot:'arm',n:'磨薄',w:-2,dmg:-.07,spd:.09,bleed:1,d:'厚给狗割肉的刀，磨得只剩一半。又快又轻，砍中六刀，伤口会裂开'},
 nail:{slot:'arm',n:'棺钉',w:1,xd:.28,dmg:-.04,d:'从没用上的棺材上拔下来的。背刺和处决重近三成，平时的一下轻一点'},
 head0:{slot:'head',n:'旧物',w:1,dr:.01,po:1,d:'一路戴过来的，汗都浸透了'},
 mask:{slot:'head',n:'铜面',w:4,dr:.04,po:6,look:1,d:'盖在死人脸上的，这张脸至今没人认领'},
 paper:{slot:'head',n:'纸扎面',w:0,res:.18,look:1,d:'烧给死人的假脸，轻得像没戴。绝技攒得快近两成'},
 helm:{slot:'head',n:'铸钟盔',w:8,dr:.07,po:12,look:2,d:'小钟改的头盔。戴久了，会听见别人的名字'},
 body0:{slot:'body',n:'行衣',w:4,dr:.03,po:4,d:'走夜路的旧布衣，跑得快'},
 hemp:{slot:'body',n:'孝衣',w:5,dr:.06,po:6,dodge:.15,d:'全城没死过人，这件从来没人穿过。躲闪少费一成半体力'},
 brig:{slot:'body',n:'铜钉甲',w:11,dr:.12,po:16,look:1,d:'抬棺人的护身衣，布里缝着棺材钉'},
 plate:{slot:'body',n:'钟铁重甲',w:24,dr:.24,po:38,look:2,heavy:1,d:'熔了三口钟打成的，三口钟里都有名字。谁穿上都只能沉滚'},
 rope:{slot:'ring',n:'挑夫绳',w:1,cap:7,d:'抬棺用的绳，断过又接上。负重多七'},
 tendon:{slot:'ring',n:'兽筋护腕',w:1,dodge:.3,d:'守灵熬夜的人缠在手上提神。闪步和翻滚少费三成体力'},
 shard:{slot:'ring',n:'裂钟片',w:3,po:10,d:'城里裂的第一口钟，只剩这一片。韧性多十'},
 string:{slot:'ring',n:'缠指线',w:0,res:.4,d:'入殓时缠住手指，免得魂走散。绝技攒得快四成'},
 rust:{slot:'ring',n:'血锈扣',w:1,low:.25,d:'寿衣上掉下来的扣子，沾过血。生命不到四成时，伤害多两成半'},
 wick:{slot:'ring',n:'蓝烛头',w:0,heals:1,d:'灵前点剩的一截。多带一口息'},
 coin:{slot:'ring',n:'压舌钱',w:0,keep:.7,d:'含在死人嘴里，免得他多话。你死的时候，遗声只掉三成，死几回都管用'},
 thread:{slot:'ring',n:'缝衣线',w:0,xh:.12,d:'百衣堂的线，缝什么都合得上。处决以后，回一成二的生命'},
 salt:{slot:'ring',n:'守灵盐',w:1,sl:.2,d:'撒在门槛上，死人的话就留在屋里。遗声多得两成'},
 burner:{slot:'ring',n:'香炉坠',w:2,rg:.35,d:'三炷香插在里面，从来没有灭过。体力恢复快三成半'},
 pair:{slot:'ring',n:'合葬环',w:1,hpk:.12,stk:.12,cap:7,frag:1,d:'两个人合葬，一人戴一只，这只等了三百年。生命、体力各多一成二，负重多七。戴上就别摘，摘了会碎'},
 doll:{slot:'ring',n:'替死纸人',w:0,doll:1,d:'背后写着你的名字。你死的时候它替你烧掉，身上的遗声一份不少'},
 tear:{slot:'ring',n:'青泪',w:1,tear:.4,d:'哭丧的人哭到最后，眼泪是青的。生命不到三成时，受伤少四成'},
 tally:{slot:'ring',n:'连签',w:1,tl:.05,d:'一刀一签。接连打中，每一下多加半成伤害，最多两成半，停手三秒就散'},
 ram:{slot:'ring',n:'夯锤坠',w:3,ram:.2,d:'夯坟土的石锤，一下是一下。蓄满的重击，伤害多两成'},
 back:{slot:'ring',n:'回礼扣',w:1,gv:16,d:'来而不往非礼也。弹开、挡住、吞下、险避一招，体力立刻回来十六'},
 hoof:{slot:'ring',n:'纸马蹄',w:0,iv:.3,d:'纸马过火不留脚印。闪避时，打不到你的时间长三成'},
 brand:{slot:'ring',n:'坐名印',w:0,lvl:3,hurt:.25,d:'烧红了，烙在名册上的那枚印。命、力、耐各高三级，挨打多疼两成半'},
 first:{slot:'ring',n:'头香',w:0,full:.12,d:'天没亮就来抢的那一炷。身上一点伤也没有的时候，伤害多一成二'},
 hush:{slot:'ring',n:'掩口布',w:0,hush:.45,d:'入殓的人蒙在嘴上，免得惊动谁。敌人发现你的距离近四成半'}};
for(const id in I)I[id].id=id;
G.SLOTS=[['arm','兵器'],['head','头'],['body','身'],['ring','饰一'],['ring2','饰二']];
G.START={arm:'arm0',head:'head0',body:'body0',ring:null,ring2:null};
G.START_FOR={xun:{...G.START},shi:{...G.START,body:'brig'},jiang:{...G.START},du:{...G.START},zhu:{...G.START}};
// ---- load classes decide how the fighter gets out of the way
G.LOADS=[
 {n:'轻',d:'闪步',long:'闪步，快，能接连闪',sp:1.05,rg:1.08},
 {n:'中',d:'翻滚',long:'翻滚，起身利落',sp:1,rg:1},
 {n:'重',d:'沉滚',long:'只能沉滚，起身慢，无敌时间短',sp:.9,rg:.88}];
G.loadOf=r=>r<=.36?0:r<=.72?1:2;
// ---- curses. a fallen boss leaves one behind; it can be worn or sealed at a pillar
G.CURSES={
 eye:{n:'天眼',c:[2,1.5,.6],from:'守闸二郎',up:'弹开、挡住、吞下、闪避的时机都放宽四成',down:'没躲过去的每一下，都多疼两成',line:'他额上那只眼封了三百年，因为看见了就得管。现在你也看得见了。'},
 rite:{n:'守礼',c:[1.2,1.3,1.6],from:'执礼·衡',up:'弹开、挡住、吞下、险避一招以后，下一击重三成',down:'没化解掉的每一招，都多疼三成',line:'他替全城把该行的礼都行了。一礼不到，百身莫赎。'},
 hunger:{n:'饥风',c:[.7,1.1,1],from:'吞风者·穆',up:'打中敌人会回血，处决回一成半',down:'只剩一口息。打起来四秒没打中人，就开始掉血',line:'他吞了一辈子风，从没饱过。现在轮到你了。'}};
// ---- levels bought with 音 at a pillar
G.TRAITS=[['vit','命','生命 +9'],['str','力','伤害 +6%'],['end','耐','体力 +7<br>负重 +3']];
// each fighter's own road: what their skill and ultimate learn on the way up
G.GROW={
 xun:[[3,'拨开','弹开的时机宽了一截'],[6,'绕影','少费一半体力'],[10,'替身','影子多留四秒']],
 shi:[[3,'举钟','挡住攻击，少费两成半体力'],[6,'举钟','一举就挡住，震开身边的敌人'],[10,'山崩','打不断你的时间长到十二秒']],
 jiang:[[3,'牵丝','线钩甩得更远'],[6,'牵丝','被钩中的敌人会流血'],[10,'千针','多闪两次']],
 zhu:[[3,'吞咒','吞的时机宽了一截'],[6,'吞咒','吞下一招，回一点血'],[10,'黑日','悬得更久，炸得更狠']],
 du:[[3,'盐铳','打断的时机宽了一截'],[6,'盐铳','打断时，震倒身边的敌人'],[10,'涨潮','船冲过去，又从前面冲回来']]};
G.tierOf=(id,lv)=>G.GROW[id].filter(g=>lv>=g[0]).length;
G.lvCost=n=>Math.round(14+n*9+n*n*1.2);
// everything the numbers on screen and the fight itself read from
G.sheet=(id,eq,lv={},curse)=>{for(const s in eq){const q=I[eq[s]];if(q&&q.lvl)lv={vit:(lv.vit||0)+q.lvl,str:(lv.str||0)+q.lvl,end:(lv.end||0)+q.lvl}}const B=G.BASE[id],r={hp:B.hp+(lv.vit||0)*9,st:B.st+(lv.end||0)*7,cap:B.cap+(lv.end||0)*3,po:B.po,w:B.w+(B.shield||0),dr:0,dmg:1+(lv.str||0)*.06,pk:1,spd:1,dodge:1,res:1,heals:3,low:0,bleed:0,xd:0,xh:0,sl:0,keep:0,rg:0,tear:0,tl:0,ram:0,gv:0,iv:0,hurt:0,full:0,hush:0,doll:0};let hk=1,sk=1;
 for(const s in eq){const i=I[eq[s]];if(!i)continue;r.w+=i.w||0;r.dr+=i.dr||0;r.po+=i.po||0;r.cap+=i.cap||0;r.dmg*=1+(i.dmg||0);r.pk*=1+(i.pk||0);r.spd*=1+(i.spd||0);r.dodge*=1-(i.dodge||0);r.res*=1+(i.res||0);r.heals+=i.heals||0;if(i.heavy)r.heavy=1;if(i.hh)r.hh=1;r.low+=i.low||0;r.bleed+=i.bleed||0;hk+=i.hpk||0;sk+=i.stk||0;for(const k of['xd','xh','sl','keep','rg','tear','tl','ram','gv','iv','hurt','full','hush','doll'])r[k]+=i[k]||0}
 r.hp=Math.round(r.hp*hk);r.st=Math.round(r.st*sk);
 if(curse==='hunger')r.heals=1;if(curse==='ember')r.rg-=.25;
 r.ratio=r.w/r.cap;r.load=r.heavy?2:G.loadOf(r.ratio);return r};
// which blows a given poise shrugs off, for the equipment screen
G.POISE_REF=[['吹箭',10],['簧犬扑咬',16],['寂民挥棍',20],['寂民下劈',30],['鼓甲横扫',45],['穆的挥击',56]];
G.applySheet=(a,s)=>{const keep=a.hpM?a.hp/a.hpM:1;a.sheet=s;a.hpM=s.hp;a.hp=Math.min(s.hp,Math.max(1,s.hp*keep));a.stM=s.st;a.stam=Math.min(a.stam??s.st,s.st);a.poB=s.po;a.dr=s.dr;a.load=s.load;const b=a.b,L=G.LOADS[s.load];b.dmg=s.dmg;b.pK=s.pk;b.atk=s.spd;b.dodge=s.dodge;b.res=s.res;b.low=s.low;b.bleed=s.bleed;b.sp=L.sp;b.rg=L.rg*(1+(s.rg||0));for(const k of['xd','tear','tl','ram','gv','iv','hurt','full','hush'])b[k]=s[k]||0;a.healM=s.heals;a.heals=Math.min(a.heals??s.heals,s.heals)};
}
