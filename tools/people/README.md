# 人物是怎么做出来的

`docs/body.js`（身体和头）和 `docs/faces.js`（画上去的脸）都是这里的脚本生成的，不要手改。衣服、头发、盔甲不在这里，在 `docs/cast_*.js`，直接改代码。

| 想改什么 | 改哪里 | 之后跑什么 |
|---|---|---|
| 高矮胖瘦、头大小、手长、五官的骨相 | `cast.py` 里那个人的一行 | `python3 bake.py`（约两分钟） |
| 只修脸上的颜色、眼影、伤疤 | 用 `sheets.py` 拆出来，直接画 | `python3 sheets.py pack faces 目录` |
| 按一张新的正脸图重做脸 | 准备一张正脸 | `python3 facebake.py 代号 图片`，再 `python3 facepack.py` |
| 阿应的布料、头发、脸 | 用 `sheets.py` 拆出来，直接画 | `python3 sheets.py pack aying 目录` |
| 手握兵器的姿势 | `hand.py` 的 `GRIP`、`REST` | `python3 bake.py` |

代号就是 `docs/cast_*.js` 和 `G.FIGHTERS`、`G.MONSTERS` 里用的名字。

## 只修贴图，不用下载任何东西

```sh
pip install pillow
cd tools/people
python3 sheets.py unpack faces work/f      # 20 张 384×512 的脸，<代号>.jpg
python3 sheets.py pack faces work/f        # 画完放回去。没动过的一张都不会变
python3 sheets.py unpack aying work/y      # colour.webp 布和头发，normal.webp 起伏，face.webp 五官
python3 sheets.py pack aying work/y
```

- 画完存成同名的 `.png` 也行，会优先用 `.png`。尺寸不能变。
- `faces.js` 里的颜色已经按游戏里的灯光调暗、调暖过，照拆出来的样子画就好，不要再调一次。
- 脸外面那一圈要和 `body.js` 里的皮肤接得上。改了整张脸的底色，要把 `faces.js` 里那个人的 `"s":[r,g,b]` 改成同一个颜色，不然脖子和脸会是两种颜色。
- 阿应的贴图分块位置写在 `guide_art.js` 开头的 `R` 里。`normal.webp` 是颜色图的一半大，红绿是起伏，蓝是明暗。
- `guide_art.js`、`guide.js`、`gfx.js` 是一起的：`guide.js` 靠匹配 `gfx.js` 里的字符串打补丁，改完一定要看一眼她的脸。

## 重做身体和脸

1. `pip install numpy scipy pillow meshoptimizer`，做脸还要 `opencv-contrib-python mediapipe`。
   上次用的版本：numpy 2.5.3，scipy 1.18.1，meshoptimizer 0.2.30a0，mediapipe 1.5.0，opencv 5.1.0。
2. 在 `tools/people/work/` 里放好：
   - `makehuman-master/`：MakeHuman 的源码包，约 45 MB，解压即可。https://github.com/makehumancommunity/makehuman ，点 Code，下载 ZIP。只用到 `makehuman/data/` 里的 `3dobjs/base.obj`、`targets/`、`rigs/default.mhskel`、`rigs/default_weights.mhw`。这些网格和变形目标是 **CC0**，见它的 `LICENSE.md` C 节。它的程序代码是 AGPL，这里一行都没有用。
   - 做脸才要：`face_landmarker.task`，约 3.6 MB。https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task （MediaPipe，Apache 2.0）
3. `python3 bake.py` 重写 `docs/body.js`。第一次会多花一点时间算遮挡，存在 `work/ao.npy`。

`work/` 不要提交。换目录用环境变量 `PEOPLE_WORK` 和 `GAME_SRC`。

2026-12-26 用这一份脚本重新跑过 `bake.py`、`facepack.py`，以及 `sheets.py` 拆开再装回，得到的 `body.js`、`faces.js`、`guide_art.js` 和游戏里的完全一样。

## 每个脚本

| 文件 | 做什么 |
|---|---|
| `mh.py` | 读网格和变形目标，按年龄、性别、胖瘦、人种混出一个人 |
| `cast.py` | 每个人的数值；`HEADS` 是头的大小 |
| `whole.py` | 混好的人缩到身高 1，头缩放到设定的大小 |
| `arms.py`、`hand.py` | 手臂从张开放到垂下；手指握成拳 |
| `bake.py` | 减面、算遮挡、写骨骼权重和涂色遮罩，左右只存一半 |
| `facebake.py`、`lm.py` | 在图和模型上各找 478 个点，把画的脸贴到模型上，擦掉纸底和头发 |
| `facepack.py` | 把 `work/face/` 里的脸打进 `faces.js`，顺带调色。**它只认 `work/face/` 里有的人**，少一个就会从游戏里少一个 |
| `sheets.py` | 拆开和装回贴图 |

`facebake.py` 常用参数：`brow=.4` 眉毛变淡，`body=thin` 借用别人的身体，`-raw` 不调色（戴面具的衡和烛用这个），`mx=1.05` 横向放宽。

改完头大小要按接手说明里的比例表重新量一遍。头大小已经反复调过，没有必要不要动。
