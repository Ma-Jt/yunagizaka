# 构建与素材

[回到项目首页](README.md) · [下载独立 HTML](https://github.com/Ma-Jt/yunagizaka/releases/latest/download/Yunagizaka.html)

## 本地开发

仓库根目录的 `index.html` 与 v1.0.0 发布页的 `Yunagizaka.html` 内容一致，浏览器可以直接打开。需要修改源文件时，在已安装 Node.js 和 npm 的环境中运行以下命令。

```sh
npm install
npm run build
```

输出文件为根目录的 `index.html`。脚本把场景、图像、音频、物理引擎和依赖许可一起打包。站名和招牌由浏览器绘制，设备上的中日文字体会影响字形。

安装 Google Chrome 后可在本机运行离线测试。第一条命令检查移动、转向、碰撞、触屏模拟和音频，第二条命令用约一分钟观察连续列车、飞鸟、声音循环和静止视角。

```sh
npm test
npm run test:loop
```

| 内容 | 位置 |
| --- | --- |
| 镜头、输入、步行与碰撞 | [roam.js](src/roam.js) · [details.js](src/details.js) |
| 车站、海报、售货机与街区 | [platform.js](src/platform.js) · [print.js](src/print.js) · [shop.js](src/shop.js) · [street.js](src/street.js) |
| 列车、飞鸟、风铃与声音 | [train.js](src/train.js) · [motion.js](src/motion.js) · [audio.js](src/audio.js) |
| 场景渲染和画面后期 | [core.js](src/core.js) · [post.js](src/post.js) |

## 制作与致谢

- 场景的视觉参考来自 [Bysea 的抖音作品《夕凪坂》](https://www.douyin.com/video/7719161795500148361)。网页内的几何、材质和动画为本项目重新制作。天空使用 OpenAI ImageGen 生成的[云层图](assets/clouds.png)。
- 日本树莺录音由 Fg2 在日本奈良县录制，作者将 [SND 4458a](https://commons.wikimedia.org/wiki/File:SND_4458a.ogg) 释为公有领域。
- 乌鸫录音包括 Oona Räisänen（Mysid）的 [Turdus merula 2](https://commons.wikimedia.org/wiki/File:Turdus_merula_2.ogg)（公有领域）和 tinga 的 [Common blackbird singing denoised](https://commons.wikimedia.org/wiki/File:Common_blackbird_singing_denoised.flac)（CC0）。
- 鸟鸣录音经剪辑、滤波和变速后与合成风声混合。两列车的轮轨声和风铃声由程序合成，单独控制音量和声像。
- Three.js 0.179.1 使用 [MIT 许可](licenses/THREE-LICENSE.txt)。Rapier 3D 0.12.0 使用 [Apache 2.0 许可](licenses/RAPIER-LICENSE.txt)。
