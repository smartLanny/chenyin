# 第三方内容

许可全文都在 [docs/LICENSES.txt](docs/LICENSES.txt)，它随游戏一起发布。

| 内容 | 在哪里 | 许可 | 说明 |
|---|---|---|---|
| [three.js](https://github.com/mrdoob/three.js) r170 | `docs/three.js` | MIT，Copyright © 2010-2024 three.js authors | 没有改动，只是打包成一个普通脚本。重做的办法见下 |
| 站酷小薇 ZCOOL XiaoWei | `docs/fonts.css` 里的 `CY`（标题） | SIL OFL 1.1，Copyright 2018 The ZCOOL XiaoWei Project Authors | 改过：重画了 己、庭、怀 三个字，名称改为 Chenyin Title |
| 思源宋体 Noto Serif SC | `docs/fonts.css` 里的 `CYT`（正文） | SIL OFL 1.1，© 2017-2024 Adobe（许可证文件里另有 © 2012 Google） | 固定在 600 字重，只取了用到的字，字形没改 |
| [MakeHuman](https://github.com/makehumancommunity/makehuman) 的基础网格、变形目标和骨骼权重 | `docs/body.js`（人物的身体和头） | CC0 1.0 | 用 `tools/people/` 里的脚本混合、减面、改比例。只用了数据，没有用它的程序代码（AGPL）。`docs/faces.js` 里的脸按这个头展开 |

两种字体都来自 [google/fonts](https://github.com/google/fonts)。OFL 允许修改、取子集和随软件一起分发，要求带上许可全文，并且不能单独拿字体去卖。这两种字体的许可文件都没有声明保留名称，改过的那份仍然换了名字，免得和原版混淆。

音效不是第三方素材，来源见 [RIGHTS.md](RIGHTS.md)。没有用到别人的采样或音乐。除了上面的 MakeHuman 基础网格，没有用到别人的模型。

重做脸的脚本会用到 MediaPipe 的人脸定位模型（Apache 2.0），要自己下载，不在仓库里，也不随游戏发布。

## 重做 three.js

```
npm i three@0.170.0 esbuild
npx esbuild node_modules/three/build/three.module.js --bundle --minify --global-name=THREE --outfile=docs/three.js
```

结果和仓库里的逐字节相同（2026 年 12 月用当时最新的 esbuild 核对过）。
