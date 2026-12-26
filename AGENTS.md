# 给修改这个仓库的人和 AI 助手

> **要帮忙改的人和 AI 助手，从这里开始：**
>
> 1. 不要从 `main` 开工。`git switch next`，第三版在 [`next` 分支](https://github.com/smartLanny/chenyin/tree/next)上，几乎每个人物文件都换过。
> 2. 先读那边的 [HANDOFF.md](https://github.com/smartLanny/chenyin/blob/next/HANDOFF.md)（做到哪了、底线、哪些地方一改就坏、怎么发布），再读 [TASKS.md](https://github.com/smartLanny/chenyin/blob/next/TASKS.md)。
> 3. 先做 TASKS 第一部分，按顺序：键盘和鼠标，电脑大屏和横屏的界面，头目血条压住脸，把没审过的画面看一遍，寻路图断的一处，然后上线。
> 4. PR 提到 `next`，不要提到 `main`。`main` 就是网页上正在玩的版本，合进去几分钟就更新。
> 5. 改人物之前先看设定图和审阅记录，在 [`design` 分支](https://github.com/smartLanny/chenyin/tree/design)。

《沉音》是手机浏览器里的单机魂类动作游戏。three.js 加普通脚本，**没有编译步骤**，`docs/` 就是线上的样子，GitHub Pages 直接发布它。

| 目录 | 内容 |
|---|---|
| `docs/` | 游戏本身。`index.html` 里 `<script>` 的先后就是加载顺序，不能随便换 |
| `test/` | 用真的 Chrome 跑的测试和出图脚本 |
| `tools/` | 静态检查，打包字体和音效 |
| `sfx/` | 单个的音效文件。打包进 `docs/sfx.js` |
| `media/` | README 的截图 |

不要手改打包出来的文件：`docs/three.js`、`docs/fonts.css`、`docs/sfx.js`、`docs/guide_art.js`。

想加地图、头目、人物、埋伏，先看 [DEVELOPING.md](DEVELOPING.md)，大多数情况不用动老文件。

## 不能破坏的几件事

1. **存档。** 键名是 `chenyin.save.v2`，不要改名，不要清空。老存档里没有的字段要当作可能不存在，删掉的归钟和物品 id 还会在老存档里出现，读到时不能报错。`FOES`、`LOOT` 的顺序变了，把 `run.js` 里的 `fv` 加一，一共三处，要一起改。改了结构，就把一份改之前的存档放进 `test/saves/`，再跑 `node test/saves.js`。
2. **相对路径。** 游戏发布在 `/chenyin/` 子路径下。不写 `/xxx.js`，不从外站载入任何东西。
3. **字体。** 只收了游戏里用到的字。改了任何文字（注释也算）就重做：`python3 tools/build_fonts.py`。漏了的话，`npm run check` 会列出缺哪些字。第一次先装依赖：
   `python3 -m venv .venv && . .venv/bin/activate && pip install -r tools/requirements.txt`
4. **别人的东西不进仓库。** 不放参考原图，不放来路不明的图、声音、字体，不描摹。不出现真实产品的名字和标志，也不出现别的游戏里的人名、地名、界面。新加的素材要在 `RIGHTS.md` 或 `THIRD_PARTY.md` 写清来源。
5. **不留私人信息。** 本机路径、邮箱、密钥、聊天或会话链接都不要写进文件和提交说明。提交邮箱用 GitHub 的 noreply 地址。

## 怎么跑

需要 Node 20 以上和 Chrome。把几张截图拼成一张的测试还要 `ffmpeg`。

```
npm ci
npm start                 # http://localhost:8123/chenyin/ ，手机连同一个 Wi-Fi 也能开
npm run check             # 静态检查，几秒
npm run smoke             # 竖屏、横屏各打开一次，点进游戏，截图在 tmp/
```

测试自己会开服务器和 Chrome，用软件渲染，不需要显卡。想用已经开着的服务器，加 `PORT=8123`。找不到 Chrome 时用 `CHROME=/路径`。`DPR=2` 出更清楚的图。

测试会停掉游戏自己的时钟，用 `G.frame(dt)` 一帧一帧往前走，所以结果和机器快慢无关。**画面的改动一定要看截图**，测试通过不代表好看。

## 源码地图

全部挂在一个全局对象 `G` 上。

| 想改什么 | 看哪里 |
|---|---|
| 启动、镜头、锁定、主循环 | `main.js` |
| 画风：墨线、金线、颜料色、墙皮、雾、天空 | `gfx.js` |
| 抗锯齿：借前几帧的画面抹平，再放大 | `taa.js`，开关存在 `sv.aa`。会动的东西要给出自己的位移，否则身后会拖碎点 |
| 地面、建筑、寻路 | `world.js`，各区域的 `*_map.js`，拼几何体的工具 `kit.js` |
| 一段路的进度、门、归钟、敌人和拾取放在哪、难度 | `run.js` |
| 走、躲、挨打、韧性、出招的规则 | `actors.js` |
| 每件兵器的招式 | `moves.js`，渡 `du.js`，烛 `magic.js` |
| 属性、装备、负重、诅咒 | `gear.js`，图标 `icons.js` |
| 普通敌人的 AI | `ai.js` |
| 头目的 AI | `minds.js`（衡、二郎、执伞人、抬棺人），`ling.js` 骁，`su.js` 百衣和素，`shades.js` 五影，`feng.js` 皋，`bao.js` 抱钟人（巨人的骨架在 `titan.js`），`dang.js` 当圹，`wuding.js` 五丁·末，`bandit.js` 掘冢客·伍 |
| 人物模型 | 骨架和布料 `rig.js`，五个主角 `heroes.js`，敌人 `chars.js`、`bosses.js`，纸马和骁 `horse.js`、`rider.js`，飞廉和皋 `feng_beast.js`、`feng_man.js`，路上的人 `roadmen.js` |
| 公用的小函数、枢纽的位置 | `util.js` |
| 头目被处决的样子 | `vic.js` |
| 枢纽、阿应、路上的人 | `hub_map.js`、`guide.js`（贴图在 `guide_art.js`，两个文件要一起换，不然五官会错位）、`folk.js`、`road*.js` |
| 新手关空冢 | `intro_map.js`、`intro.js`、`mural.js`，船和钥匙 `lock.js` |
| 第二城悬关、换城 | `xuan*.js` |
| 界面、触屏、存档读写 | `ui.js`、`style.css` |
| 声音 | `audio.js` 合成和配乐，`sfx.js` 录好的音效 |
| 连战、宝箱、埋伏、结局 | `rush.js`、`chest.js`、`trap.js`、`end.js` |

main.js 末尾的 `window.claude.hot` 是另一个预览环境用的，在普通网页里不起作用，留着就行。

## 测试

单项测试用 `node test/名字.js` 跑，参数写在各文件第一行。默认是最难、跳过新手关；`DIFF=0/1/2` 换难度，`WIDE=1` 换横屏（部分测试支持）。

| 改了什么 | 跑什么 |
|---|---|
| 任何东西 | `npm test`、`saves` |
| 画质、抗锯齿 | `aa`（开和关各一张），`adapt`（用假想的手机看档位怎么变，不要加 `DPR`） |
| 阿应 | `guide`（台词、老存档、升级花费），`folk` |
| 触屏、按键 | `touch` |
| 界面 | `ui 390 844 u`、`ui 844 390 u`、`pages`，再看 `tmp/u.jpg`、`tmp/pages.jpg` |
| 地形、门、捷径 | `reach`（输出末尾是 `[]` 才对）、`map_open`、`doors`、`road2`、`xuan_walk` |
| 战斗规则、敌人 | `foe guard xun`、`aggro`、`feng_chk`、`fb mu xun .7 6 3` |
| 某个头目的动作 | `bmv heng heng 0,1,2`，逐帧拼成 `tmp/bmv.jpg` |
| 死亡、诅咒、重打、读档 | `flow`、`map_save` |
| 宝箱、埋伏、对话、新手关、船 | `chest`、`map_trap`、`folk`、`iwall`、`iback`、`kt` |
| 换城 | `city`、`xuan_fight` |
| 连战、结局 | `rush`、`rush_bell`、`ending pick xun e` |
| 三角形数量 | `perf` |

`fb` 是电脑模拟的玩家打头目：`node test/fb.js <头目> <角色> <水平 0 到 1> <等级> <场数>`。头目代号：`hounds` 二郎，`mu` 穆，`heng` 衡，`shades` 五影，`xiao` 骁，`feng` 皋，`robe` 百衣，`bell` 抱钟人，`bandit` 掘冢客·伍。悬关的五丁·末用 `node test/xuan_boss.js ding xun .7 9 3`。同一套设定每次的胜负会有出入，看几场的平均。

有些早期写的测试只打印结果，不会自己判断对错，返回成功不等于没问题，要读输出。`flow` 里以 `??` 开头的行是把数值列出来给人看，不一定是错。

## 提 PR

1. 从最新的 `main` 开分支，一个 PR 只做一件事。
2. 源码是压得很紧的长行，两个人改同一行就会冲突。只改需要的几处，不要整文件重新排版。
3. 跑 `npm test`，再跑和改动有关的测试。画面变了就在 PR 里贴改前改后的截图。
4. 按模板写清楚：改了什么，怎么试的，什么没试。没试过的直接说。
5. `docs/fonts.css`、`docs/sfx.js` 冲突了不用手工合，随便取一边，再用对应的脚本重做一次。
6. 检查没过不要合。Pages 直接发布 `main`，合进去的错误马上就会到玩家手里。
7. 合进 `main` 以后，GitHub Pages 会自动更新，一般几分钟。浏览器会缓存十分钟左右，没看到变化就等一下再刷新。

维护者有时会把工作区里的新版本整批合进来，改动会比较多。准备大改之前，先看最近的提交，或者开一个 issue 说一声。
