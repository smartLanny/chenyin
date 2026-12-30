# 给修改这个仓库的人和 AI 助手

第一次来先读 [HANDOFF.md](HANDOFF.md)：做到哪了、画风底线、哪些地方一改就坏、怎么发布。要做的事在 [TASKS.md](TASKS.md)。**从 `next` 分支开工，PR 也提到 `next`。**

《沉音》是浏览器里的单机魂类动作游戏，先照顾手机，电脑也能玩。three.js 加普通脚本，**没有编译步骤**，`docs/` 就是线上的样子，GitHub Pages 直接发布它。

| 目录 | 内容 |
|---|---|
| `docs/` | 游戏本身。`index.html` 里 `<script>` 的先后就是加载顺序，不能随便换。文件名后面的 `?v=` 是指纹，用 `node tools/stamp.js` 更新 |
| `test/` | 用真的 Chrome 跑的测试和出图脚本 |
| `tools/` | 静态检查，打包字体和音效，文件指纹。`tools/people/` 生成人物的身体和脸 |
| `sfx/` | 单个的音效文件。打包进 `docs/sfx.js` |
| `media/` | README 的截图 |

不要手改打包出来的文件：`docs/three.js`、`docs/fonts.css`、`docs/sfx.js`、`docs/guide_art.js`、`docs/body.js`、`docs/faces.js`、`docs/stone.js`。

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

测试自己会开服务器和 Chrome，默认用软件渲染。加 `GPU=1` 可用本机图形驱动。想用已经开着的服务器，加 `PORT=8123`。找不到 Chrome 时用 `CHROME=/路径`。`DPR=2` 出更清楚的图。

除 `smoke` 等实时时钟测试外，多数测试会停掉游戏自己的时钟，用 `G.frame(dt)` 一帧一帧往前走，所以结果和机器快慢无关。**画面的改动一定要看截图**，测试通过不代表好看。

## 源码地图

全部挂在一个全局对象 `G` 上。

| 想改什么 | 看哪里 |
|---|---|
| 启动、镜头、锁定、主循环 | `main.js` |
| 画风：墨线、金线、颜料色、墙皮、雾、天空 | `gfx.js`，水面 `water.js` |
| 抗锯齿：借前几帧的画面抹平，再放大 | `taa.js`，开关存在 `sv.aa`。会动的东西要给出自己的位移，否则身后会拖碎点 |
| 画质的五档、自动升降 | `main.js` 里的 `DPR`、`OUT`、`PX`、`OPX` 和 `G.adapt`，用到哪一档记在 `sv.ql`。屏幕上的帧数 `meter.js`，开关存在 `sv.fps` |
| 载入时提前准备着色器、贴图、人物的形状 | `warm.js`。新写的材质要在 `G.hook('warm',…,'*')` 里报上来，见 DEVELOPING.md。网址后面加 `?cold` 就跳过，用来对比 |
| 地面、建筑、寻路 | `world.js`，各区域的 `*_map.js`（登钟路、二郎庙、乱葬岗在 `far_map.js`，招魂台在 `zhao_map.js`），拼几何体的工具 `kit.js`。悬关的山壁和松树 `xuan_rock.js`，堵住墙和柱子的圆 `stone.js` |
| 一段路的进度、门、归钟、敌人和拾取放在哪、难度 | `run.js` |
| 走、躲、挨打、韧性、出招的规则 | `actors.js`。每一招弹不弹得开、打不打得断，在 `blow.js` 的表里 |
| 每件兵器的招式 | `moves.js`，渡 `du.js`，烛 `magic.js` |
| 属性、装备、负重、诅咒 | `gear.js`，图标 `icons.js` |
| 普通敌人的 AI | `ai.js` |
| 头目的 AI | `minds.js`（衡、二郎、执伞人、抬棺人），`ling.js` 骁和他的火圈，`su.js` 百衣和素，`shades.js` 五影，`feng.js` 皋，`feng_wild.js` 飞廉自己的四招，`bao.js` 抱钟人（巨人的骨架在 `titan.js`），`dang.js` 当圹，`wuding.js` 五丁·末，`xie.js` 悬棺匠·楔（会荡的四口棺材也在这里），`bandit.js` 掘冢客·伍 |
| 人物的身体、脸、衣服 | 每人一个 `cast_<代号>.js`，公用的做法在 `human.js`，身体和脸的数据在 `body.js`、`faces.js`（脚本生成，见 `tools/people/README.md`）。长裙的骨头在 `cast_husk.js` 的 `G.hemRig` |
| 骨架、布料、旧的人物模型 | `rig.js`，`heroes.js`、`chars.js`、`bosses.js`（`cast_*.js` 会盖过它们，抱钟人和当圹仍用旧的），纸马和骁 `horse.js`、`rider.js`，飞廉和皋 `feng_beast.js`、`feng_man.js`，路上的人 `roadmen.js`，纤夫和背棺人的新招 `tow.js` |
| 公用的小函数、枢纽的位置 | `util.js` |
| 头目被处决的样子 | `vic.js` |
| 枢纽、阿应、路上的人 | `hub_map.js`、`guide.js`（贴图在 `guide_art.js`，两个文件要一起换，不然五官会错位）、`folk.js`、`road*.js` |
| 新手关空冢 | `intro_map.js`、`intro.js`、`mural.js`，船和钥匙 `lock.js` |
| 第二城悬关、换城 | `xuan*.js`。电梯半中腰的石室和跳进去的窗口 `xuan_den.js` |
| 界面、触屏、键盘、存档读写 | `ui.js`、`style.css` |
| 鼠标、大屏排版、提示里的按键名 | `desk.js`。`body` 上的 `kb` 是正在用键盘鼠标，`big` 是大屏，`--u` 是放大几倍。提示照手机的说法写，经过 `G.words` 换成按键；新的说法要在它的表 `W` 里加一行 |
| 声音 | `audio.js` 合成和配乐，`sfx.js` 录好的音效 |
| 连战、宝箱、埋伏、结局 | `rush.js`、`chest.js`、`trap.js`、`end.js` |
| 七个诅咒凑没凑齐、归钟的七格、拆封、「出殡」 | `seven.js`。数的是写死的七个 id，不要用 `R.curses.length`，悬关的不撒手不算 |
| 穆倒下以后指路的灯，管子后面的合葬室 | `nine.js`；`pair_map.js` 是房间，`pair.js` 是门 |

main.js 末尾的 `window.claude.hot` 是另一个预览环境用的，在普通网页里不起作用，留着就行。

## 测试

单项测试用 `node test/名字.js` 跑，参数写在各文件第一行。默认是最难、跳过新手关；`DIFF=0/1/2` 换难度，`WIDE=1` 换横屏（部分测试支持）。

| 改了什么 | 跑什么 |
|---|---|
| 任何东西 | `npm test`、`saves` |
| 浏览器启动与保存 | `engines chromium webkit firefox` 进游戏、出招、横屏打开地图，重载接着走。另两种引擎可用 `npx playwright-core install webkit firefox` 安装 |
| 画质、抗锯齿 | `aa`（开和关各一张），`adapt`（用假想的手机看档位怎么变，不要加 `DPR`） |
| 新的材质、特效、人物 | `warm`（路上有没有临时编译的着色器，约三分钟，可以分段跑：`warm road`、`boss`、`city`、`first`、`back`） |
| 阿应 | `guide`（台词、老存档、升级花费），`folk` |
| 触屏、按键 | `touch` |
| 键盘、鼠标 | `desk`（逐个键，`NOLOCK=1` 和 `2` 各再跑一遍），`desk_road`（只用键盘鼠标从标题打赢穆，`SHOT=1` 出图。敌人的血和受的伤都调低了，只验证按键走得通） |
| 界面 | `ui 390 844 u`、`ui 844 390 u`、`pages`、`sell`，`scr s 390x844,844x390`（十六个页面一次拍完，电脑尺寸加 `DESK=1`），再看 `tmp/u.jpg`、`tmp/pages.jpg` |
| 地形、门、捷径 | `reach`（输出末尾是 `[]` 才对）、`nav`（寻路图有没有断）、`map_open`、`doors`、`road2`、`xuan_walk`、`yard`、`bars`（朝没开的门和风幕里闪，一次也不能穿过去）。动过墙和楼梯重跑 `stone`（会改写 `docs/stone.js`） |
| 战斗规则、敌人 | `foe guard xun`、`aggro`、`feng_chk`、`fb mu xun .7 6 3` |
| 主角挨打会不会断 | `poise`（五个人，三种甲，站着、连点、重招、收招、蓄力、喝息，各挨一下真的） |
| 哪些招弹得开、打得断 | `blow`（每一招都试弹、吞、挡、开铳，再在四个时候打空黄条；只试一个写 `blow mu`） |
| 骁的火圈，飞廉自己的招 | `ling_ring`，`feng_wild`（躲法和提示说的要一样） |
| 头目的位置，或者他们之间的路 | `far`（走路至少隔 50 米） |
| 敌人或者能说话的人站在哪 | `apart`（走到每个人身边，不能有敌人追来） |
| 抱钟人的双手 | `bao_hand`（六组近景，`PLAY=1` 实战镜头，横屏另加 `WIDE=1`） |
| 人物的衣服和头 | `hem2 h husk`（长裙走路和前两刀），`side jiang s -1 0`（主角横着跑），`head shan h`（路人的头） |
| 物品放在哪、贾的铺子 | `shop`（每件都要有地方拿，看 `tmp/shop.jpg`） |
| 小约定：狗会倒地、弹开计数、船钥匙的提示、连战十二场、细柱子绕得过去 | `small`、`dog`、`tow qian t` |
| 难度、退出、动作有没有单帧跳 | `diff`、`quit`、`heft` |
| 某个头目的动作 | `bmv heng heng 0,1,2`，逐帧拼成 `tmp/bmv.jpg` |
| 落点的红圈、出招时往前走多远 | `ring`（每一招都量，圈和震开的地方差多少），只量一个写 `ring mu` |
| 死亡、诅咒、重打、读档 | `flow`、`map_save` |
| 指路的灯、合葬室 | `nine`（`PIC=1` 出图），`pair` |
| 宝箱、埋伏、对话、新手关、船 | `chest`、`map_trap`、`folk`、`iwall`、`iback`、`kt` |
| 换城 | `city`、`xuan_travel`、`xuan_death`、`xuan_fight` |
| 坐吊篮、索道、棺材电梯、船 | `ride`（人站稳，没有脚步声；穿过风幕时仍然是走） |
| 悬关的电梯、半中腰的石室 | `den`（上下行都跳一次，输一次，打赢，再开第三站；加 `1` 出图），`xuan_walk` |
| 路上的故事 | `story1`、`story2` |
| 连战、结局 | `rush`、`rush_bell`、`ending pick xun e` |
| 诅咒、归钟那一页、「出殡」 | `seven`（会自己判断对错，截图在 `tmp/sv_*.jpg`，`WIDE=1` 换横屏），`ending chu xun e 0 3 16` |
| 衣料计算和脸部取样 | `weave`、`drape`、`backmap`、`face_query` |
| 披风、蓑衣和宽袖 | `cloth shi,du,zhu cloth run,L0`（四个方向各十二帧。`ANG=140,40,-140,-40` 看斜面）、`sleeve`（四档帧率下宽袖从肩到肘的宽度和折弯） |
| 素的后跳与越身 | `su_hop`（入口封住前后都试，一直到下一击） |
| 交谈近景和路上的人物 | `road_close`、`seated`、`foe_cast shang,lao portrait idle,head` |
| 二郎与纸犬 | `hounds_entry`（一级开门，先中迎门再横闪）、`hounds_recover`（直刺倒地后闪出）、`hounds_timing`（横扫回刀）、`hounds_cross`（人与犬先后命中，另测体力空、停顿、够不到） |
| 空冢勾拽 | `first_hook`（绛钩中、空钩、拉错人、边缘和重试，再加 `TOUCH=1`） |
| 分块和城景数据 | `city_buffers`（索引位宽、分块交界、回退和打包回读）、`stone`、`den`、`city` |
| 初始画面与重试 | `loading`（延迟字体、启动脚本与样式断线、短屏重试和旧档） |
| 断角与报晓翎 | `xuan_rings`（两城归钟、两处佩戴位置、致命一击、重读和复生） |
| 悬关归渡 | `xuan_home`（保留绝技能量、回义庄和刷新） |
| 声绝时重载 | `death_reload`（分别在悬关和 `CITY=que` 的阕城核对复生、饰物、落魂和纸人） |
| 地名与阿应问候 | `PIC=1 captions`（五种屏幕，先到义庄、先收到提示、拾取和再次出发） |
| 百衣的衣架与处决 | `robe_resources` |
| 换装与人物的显存占用 | `resources`（二十七种搭配和再入场）、`PIC=1 refit`（绛换盔和五影） |
| 锁定百衣和骁 | `PIC=1 camera`（两处场地分别贴边绕一圈，四种横竖尺寸） |
| 烛的囚灯杖 | `zhu_staff`（杖尾、蓄满力、发射及弹道） |
| 处决当圹 | `dang_exec`（五个人各从五个位置接近，检查整场处决中的头颈和舌头） |
| 步态、落脚与动作衔接 | `motion`、`boot_turn`、`boot_stride`、`footing`、`footfalls xun,shi,jiang,du,zhu`、`jiang_cut` |
| 烛的贴身反击 | `zhu_close`。改手臂之前用 `TRACE=save` 留下握点、杖路和测距，之后用 `TRACE=load` 逐步对照 |
| 十二场连战 | `rush_route`（老记录和跨城）、`night_touch`（小屏滑动）、`night_save`（暂停、三选一和刷新）、`rush`、`rush_bell` |
| 打开菜单的第一帧 | `mouse_menu`（反复锁定鼠标，选择出现时立刻点击，最后一次封住诅咒） |
| 锁定圈和犬的血条 | `reticle`。跑过二郎身边再划向犬，逐帧读取屏幕上的位置 |
| 跑动时的金边 | `edges`（市集跑动转镜头三十帧，`PIC=1` 出图）、`edge_lines`（连线、孤点与相邻两点） |
| 渡开铳 | `salt`（击中时的白光、打断、触发反击） |
| 木纹、铺石、吊篮与窗格 | `PIC=1 map_detail`（木纹方向、石缝、绳索遮挡和窗格）、`PIC=1 guide`（横竖屏看脸） |
| 苇桥两块棺盖 | `reed`（五人直行和借掩护） |
| 三件佩印 | `rings`（坐名印的取舍，压舌钱与替死纸人的两次死亡） |
| 远处的影子 | `far_light`（可加 `PIC=1`、`SWEEP=1`，另用 `NOAA=1` 查看关闭抗锯齿时的结果） |
| 回城缓存 | `perf_travel`（损坏的缓存、过期版本、断网返回，可加 `GC=1` 追踪旧的几何体） |
| 火星与遗声 | `particles`（跟踪顶点上传、空帧和留给遗声的容量） |
| 出招、闪避和中断 | `combo`、`fast_branch`、`response`、`shield_release`、`direction`、`direction_field`、`recover_input` |
| 墙、门、风幕和锁定 | `cover`、`gate_shots`、`targets` |
| 侧移射向 | `aim`、`aim_touch`、`aim_bounds` |
| 城景视角和头目场地 | `perf_city`（可设 `WIDE=1`、`NOAA=1` 或 `SWEEP=1`）、`arena_draw` 和 `pace`（独占本机跑整帧） |
| 纹理和阴影缓冲 | `gpu_targets`、`shadow_filter chromium webkit firefox` |
| 消散、残影和影子 | `shadow_track`、`velocity_cut`、`ghost`（可另开 `NOAA=1`、`SWEEP=1` 或 `WIDE=1`） |
| 鞋底和地面 | `contact xun`（可用其他主角，`PIC=1` 看开关对照） |
| 水渠和脚步 | `wake`，`NOAA=1 WIDE=1 wake`、`footfalls xun,shi,jiang,du,zhu` |
| 倒影里挑灯和木桩 | `water_rank`（逐帧和完整排序对照） |
| 刀锋轨迹 | `trail`、`jiang_cut` |
| 梯口和桥面 | `quay_steps`、`market_steps`、`bridge_deck`，另跑 `stone` 确认碰撞面没有变化 |
| 空冢天井 | `arch_seam`、`iwall`、`iback` |
| 纤夫、背棺人、鼓甲和五丁 | `road_armor` |
| 离屏衣料 | `cloth_frame`，两个视角都看不到时才停 |
| 远处的路人 | `arrival` 和五段 `warm`，可加 `EMPTY=1` 检查水面 |
| 两城纸灯 | `lamps`，`AA=0` 和 `Q=2` 关抗锯齿并切流畅档 |
| 高处挂布 | `curtain`，市集一路锁定跑到风箱口，检查头肩遮挡 |
| 载入时先做人物 | `costumes`、`costume_cache`、`boot_cast`、`perf_start`，也试 `FALLBACK=1` |
| 五影下水前的准备 | `shades_ready`，另试 `HERO=jiang` |
| 悬关中途退出 | `xuan_quit`，索道、升降棺都试 |
| 沉渠雾面 | `ebb_save`，退雾存读、回涨与低地旧档 |
| 头目胜利与遗声 | `reward`，画面、账本、重载、练习与周目 |
| 固定掉落 | `loot_save`，击倒时重读、处决、两座城和重复奖励 |
| 塔脊残页 | `pages_walk`，五人从西阶出发取第三页 |
| 天亮和阿满的两份赠礼 | `dawn_gifts`、`road_pages`、`story1`、`story2` 和 `saves` |
| 两侧的旧门和问路 | `gate_hint`，先走东边、西边各一次 |
| 战斗的界面 | `hud` 与 `reticle`，加 `PIC=1` 查看起手与处决 |
| 触屏布局 | `thumb`、`short_touch`，左右手、换位、滑闪和短屏浏览器 |
| 声音与后台 | `sound`、`feng_chk`，检查静音、积压、后台和恢复。混合听感需真人试听 |
| 离线文件 | `offline`，可用 `ENGINE=webkit` 或 `ENGINE=firefox` 换浏览器引擎 |
| 碎陶 | `clay`、`city_buffers`，攻击、翻滚、法术与换城 |
| 飞散的纸钱 | `paperwind`、`aa` 和 `ghost` |
| 问答时中断 | `dialog_interrupt`、`context`，对话第一句和问答都试，另测横竖屏 |
| 腾空中的遗声 | `air_save`，阵亡走回、刷新、两城退出再继续 |
| 吹箭与管打 | `piper_silence` 核对阵亡页的死因、遗声和提示 |
| 选人与看装束 | `CITIES=1 node test/stage.js`，两城查看五个人的背面和演示 |
| 试招、化解与接九招 | `drill`、`practice`、`bout`、`counter`、`movebook`，另试 `TOUCH=1`、`FPS=30` |
| 画外攻击提示 | `cues`、`cue_space` 与 `targets`。`incoming_dart` 和 `raft_cues` 确认吹箭人没有方向标记 |
| 窗口可见但失焦 | `focus_loss`、`multimenu` 与 `dialog_interrupt` |
| 喝息到一半时重载 | `drink_restore`、`saves`，继续、被打断和最后一口 |
| 地图、转角与遗声 | `map_sheet`、`atlas`、`route`、`route_boss`、`route_turn`，两城同坐标不能跨城收回 |
| 石犁腾空的旧档 | `air_legacy`，另跑 `air_save`、`map_save` 和 `xuan_death` |
| 行记与路上的人 | `journal`、`visits`、`guide`、`folk` 和 `dialog_interrupt` |
| 留影和对焦 | `photo`、`focus`、`aa`，试开关抗锯齿和横竖屏 |
| 空冢遮挡 | `crypt_occlusion`，横屏 `WIDE=1`，抗锯齿 `AA=0` |
| 空冢镜头 | `arch_camera`、`crypt_occlusion` |
| 收起离开的旧识 | `folk_life`、`story1`、`story2`、`dialog_interrupt` |
| 片尾与周目 | `end_cycle`、`ending pick xun e`、`seven` |
| 自动画质和暂停 | `pacing`、`adapt`、`idle`、`presentation` |
| 拆招、一招和回看 | `study`、`single`、`single_play`、`replay`，前两个可加 `ALL=1` |
| 一招在低帧率下练满五人 | `FPS=30 ALL=1 node test/single.js`，石犁见到五丁举柱按提示后撤。也可用 `FPS=90` |
| 三角形数量 | `perf` |

`fb` 是电脑模拟的玩家打头目：`node test/fb.js <头目> <角色> <水平 0 到 1> <等级> <场数>`。头目代号：`hounds` 二郎，`mu` 穆，`heng` 衡，`shades` 五影，`xiao` 骁，`feng` 皋，`robe` 百衣，`bell` 抱钟人，`bandit` 掘冢客·伍。悬关的五丁·末用 `node test/xuan_boss.js ding xun .7 9 3`，悬棺匠·楔把 `ding` 换成 `xie`。同一套设定每次的胜负会有出入，看几场的平均。

有些早期写的测试只打印结果，不会自己判断对错，返回成功不等于没问题，要读输出。`flow` 里以 `??` 开头的行是把数值列出来给人看，不一定是错。

## 提 PR

1. 从最新的 `next` 开分支，PR 也提到 `next`，一个 PR 只做一件事。
2. 源码是压得很紧的长行，两个人改同一行就会冲突。只改需要的几处，不要整文件重新排版。
3. 跑 `npm test`，再跑和改动有关的测试。画面变了就在 PR 里贴改前改后的截图。
4. 按模板写清楚：改了什么，怎么试的，什么没试。没试过的直接说。
5. `docs/fonts.css`、`docs/sfx.js` 冲突了不用手工合，随便取一边，再用对应的脚本重做一次。`index.html` 冲突时先看两边有没有新加的 `<script>`，有就都留下，指纹随便取一边，再跑 `node tools/stamp.js`。漏了的话，`npm run check` 会说哪个文件没有被用到。
6. 检查没过不要合。
7. `next` 合进 `main` 就是发布，步骤在 HANDOFF.md。合进去的错误马上就会到玩家手里。GitHub Pages 会自动更新，一般几分钟。浏览器会缓存十分钟左右，没看到变化就等一下再刷新。

准备大改之前，先看最近的提交和没合的 PR，或者开一个 issue 说一声。
