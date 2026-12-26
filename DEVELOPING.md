# 往《沉音》里加东西

大多数内容可以写成一个新文件，用下面的接口接进去，不动老文件，冲突也少。先读 [AGENTS.md](AGENTS.md)。

新文件要在 `docs/index.html` 里加一行 `<script>`，位置有讲究：

- 带地面的文件（`*_map.js`）放在 `kit.js` 后、`world.js` 前。
- 头目放在 `su.js` 后、`audio.js` 前。
- 用到界面、对话的放在 `chest.js` 后、`main.js` 前。
- `mural.js`、`lock.js` 在 `intro.js` 前，`intro.js` 在 `trap.js` 前。

同一时间只有一座城立着（`G.city`，阕城是 `que`，悬关是 `xuan`）。在 `xuan_map.js` 之后注册的钩子默认只在阕城跑，`G.hook` 的第三个参数写 `'xuan'` 只在悬关跑，写 `'*'` 两边都跑。换城时 `props` 钩子会重来一遍，里面用到的列表要自己先清空。

## 接口

### 加地面和建筑，不用改 world.js

```js
G.ext.floors.push(({F,rect,circ,seg,AREAS})=>{AREAS.yard={n:'地名',fl:12,wall:0x8d8a8c,pave:0x8a8172,c:0};rect('yard',x,y,z,w,d)});
G.ext.build.push(({k,R,post,column,tree,candles,rubble,terr})=>{ k.box(...); G.addOb(x,y,z,r); });
```

`rect`、`circ`、`seg` 的参数看 `world.js` 开头的定义。坡道必须在平地的边上结束，不要伸进平地里面，否则上得去下不来。门、风幕、归钟、敌人、拾取直接往 `G.doors`、`G.winds`、`G.bells`、`G.FOES`、`G.LOOT` 里加。`G.FOES` 和 `G.LOOT` 在 `run.js` 之后才有。

### 挂钩

`G.hook(名字, 函数)`。标“答”的会依次询问，遇到第一个返回真值的函数就停。

| 名字 | 参数 | 什么时候 |
| --- | --- | --- |
| `props` | scene | 会动的东西建好以后，往场景里加模型 |
| `run` | M | 一段路开始，头目和敌人都摆好了 |
| `place`（答） | M, 归钟 | 决定人站在哪，返回 `{x,y,z,yaw}` |
| `look`（答） | M, p, act, nr | 金色按钮此刻做什么，返回 `{k,n:'按钮上的字',f}`。`act(做什么,姿势,秒数,面向谁)` 和 `nr(点,半径)` 直接用 |
| `tick` | M, dt | 每一步，人死了也会来 |
| `prop` | M, dt | 每一帧，标题画面时 M 为空 |
| `rest` | M, 归钟, 是否头一次 | 歇息之后 |
| `bell`（答） | M, 归钟 | 打开归钟页面之前，返回真值就不开原来的页面 |
| `fall`（答） | M, 死者, 凶手 | 有人死了，返回真值就不走原来的结算。新手关用它接管“输了也往前走” |
| `down` | M, 头目 id | 头目倒下之后 |
| `respawn` | M | 被归钟喊回来之后 |

### 枢纽

- `G.HUB={n,bell,guide:[x,y,z,yaw]}`：枢纽是义庄，写在 `util.js`，`world.js` 里还有同样的一行，要一起改。`bell` 是枢纽那口归钟的 id，`guide` 是阿应站的地方。
- `G.toHub(M,{intro:1})`：不管人在哪，什么都不丢，直接到枢纽醒来。新手关赢了输了，最后都到这里。
- `G.introDone(R)`：这段路过没过新手关。老存档一律算过了。

### 升级

升级只在阿应那里，页面是 `guide.js` 里的 `G.ui.level(back)`。归钟的页面只有歇息、换诅咒、再打一次和回义庄。

### 能说话的人（`folk.js`）

```js
G.folk({id:'guide',n:'名字',k:'模型 id',at:()=>G.HUB.guide,r:2.4,verb:'说话',
  when:M=>true,            // 此刻在不在
  tick(a,M,dt){},          // 可选，走动和小动作
  talk:(M,a)=>[            // 一段话，可以按进度返回不同的
    '一句话。',
    {t:'又一句。',pose:'BOW'},
    {ask:[['变强',()=>{G.ui.level();return null}],['问问路',()=>['往上走。']],['走了',null]]}]});
G.say([...],{a,done(){}}); // 不靠近也能触发的一段话
G.talking                  // 正在说话时为真
```

模型和头目一样写在 `G.MONSTERS['模型 id']={n,npc:1,mk(s){…},cape:[…],dim:{…},wp:'none',scale}`。可以照着 `su.js`（素）写：`heroes.js` 的 `head`、`torso`、`arms`、`coat`、`legs` 都在 `G.sculpt` 里。框架会让她站着呼吸、转头看人，不参加战斗，打不到。竖屏时说话的镜头对着她的上半身，所以脸和头饰要经得起近看。

补充：台词对象里的 `on(a)` 在那一句出现时调用；`ask` 前面那句话会和选项一起显示；`ask` 的回调返回一段话，最后一项可以又是 `ask`；返回空就结束。站在旁边的人不在 `G.actors` 里，用 `G.folkAt(id)` 取。测试看 `test/folk.js`。

### 写一个头目

可以照着这几个文件写：`dang.js`（模型、招式和 AI 都在一个文件里）、`ling.js`（骑马，两个阶段）、`su.js`（两场连着打）。

```js
G.MONSTERS.xx={n:'名字',hp,notes,mk,wp,scale,dim,cape,…};  // 模型和身板
G.MOVES.xx={…,L:[招式…]};                                    // 每招 nm 名字、tp 给死者的提示、hits 出手时刻
G.MINDS.xx=class{constructor(a){} reset(){} start(){} intro(){} tick(dt){}};
G.BOSSES.xx={id,ord,k:'xx',x,y,z,yaw,c:[x,z],in:[x,y,z,yaw],back:[x,y,z],curse,line:'开场一句',word:'第二阶段一句',down:'倒下一句',rem:[x,y,z],
  sr,qr,open:1,lazy:1,due:(M,p)=>…,view,cut:[x,z,R]};
```

- `sr` 走进这个半径就开打，`qr` 走出这个半径就算脱战。`open` 是没有关死的门。`lazy` 加 `due` 是等条件到了才出现。`cut` 是镜头这边的墙变淡的范围。
- 血量写最难那一档的数。难度由 `mkBoss` 统一乘（简单 0.5，中等 2/3），脑子里换阶段请用 `a.hp/a.hpM` 的比例，不要写死数字。自己另设血量时乘上 `(this.hpK||1)`。
- 弹反两次就跪下是通用的，会自动算；招式里弹反不了的那几招自己标明。头目被处决的样子写在 `G.VIC.xx`（看 `vic.js`），不写就用通用的一套。
- 远程打没开打的头目，不掉血。开打以后够不着你，他会回去，战斗重来。
- 要进连战，把 id 加进 `rush.js` 的名单。

### 陷阱和埋伏

埋伏的敌人写在 `G.FOES` 里，第六项加 `ph:'corner'` 之类的标记，由 `trap.js` 用 `tick` 钩子控制。每个埋伏都要有一处看得见的预兆，死过一次就能记住。

## 坐标

单位是米，y 向上。阕城在 x −46 到 46、z −92 到 84、y −7 到 50，义庄在它南边的码头，空冢在 z 130 到 230，隔着海互相看不见。

## 战斗规则

- 滚还是闪只看负重：轻装闪步，中装翻滚，重装沉滚。
- 狗被弹反或打空黄条，只倒在地上一会儿，不能处决。
- 头目被弹反两次就跪下，黄条打空也一样。血条下面两颗钉表示次数。
- 远程打中敌人，他和附近的同伴会追过来；绕不过来就找掩护、离开、回血。`node test/aggro.js` 会找出能白打的位置。
- 难度只改头目血量，存在 `G.sv.diff`，用 `G.diff()`、`G.setDiff(d)`。

## 画面和文字

- 画风是立体的墓室壁画：亮处墨线，暗处金线，矿物颜料色，墙皮剥落。朱红只给会伤到玩家的东西，别的地方不要用。
- 新区域尽量少于 12 万个三角形。现在阕城一帧已经画 38 万到 78 万个，用 `node test/perf.js` 看总数。
- 新写的材质、改过着色器的人物，要让载入时先画一遍，不然第一次出现会顿一下：`G.hook('warm',w=>{…},'*')`。`w.show(网格)` 用在藏着的特效，`w.skin('代号',改着色器的函数)` 用在人物，`w.cloth(材质)` 用在布，`w.stone(材质)` 用在石头。最后的 `'*'` 不能少。写完跑 `node test/warm.js`，它会列出漏掉的。
- 远处、不在画面里、闲着的人不摆姿势也不画，需要判断时用 `G.seen(x,y,z,r)`。
- 游戏里的字用简体，短句。加完新字重做字体。标题字体有几个字画错了，加新字前先对照两种字体看一眼，有问题的写进 `tools/build_fonts.py` 的 `TITLE_SKIP`。
