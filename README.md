# 夕凪坂 · 自由漫游

**[下载单文件，离线游玩 ↓](https://github.com/Ma-Jt/yunagizaka/releases/latest/download/Yunagizaka.html)**　·　[在线试玩](https://ma-jt.github.io/yunagizaka/)　·　[查看 Releases](https://github.com/Ma-Jt/yunagizaka/releases/latest)

点上面的下载链接，只需保存 **Yunagizaka.html**（约 8.3 MiB）。双击文件，用支持 WebGL 2 的浏览器打开，无需解压或安装。第一次移动、拖动画面或点击「开启鸟鸣」后就能听见环境音。

[![黄昏时分，绿线列车从风铃旁驶过，露出对街唱片店和落日](preview/train.webp)](https://ma-jt.github.io/yunagizaka/)

### 17:24，在四号站台等一班车

沿着黄线往前走，经过两台饮料机和一排橙色长椅。走到楼梯口右侧，抬头找一找风铃。街对面的唱片店顶着一张巨大的黑胶唱片，偶尔有飞鸟从上空掠过。

这是一个可以停下来慢慢看的第一人称 3D 场景。橙线和绿线列车交替经过，转身时能听到车声从一侧移到另一侧。站台长约 91 米，走到护栏前可以看列车驶入隧道。楼梯、轨道和街区仅作远景。

| [站牌下的第一眼](preview/platform.jpg) | [猫咪守着的售货机](preview/soda.jpg) |
| :---: | :---: |
| [![站名牌和两侧的屏蔽门](preview/platform.jpg)](preview/platform.jpg) | [![戴耳机的小猫和两台售货机](preview/soda.jpg)](preview/soda.jpg) |
| **三号站台 · 橙线** | **四号站台 · 绿线** |
| [![橙色列车驶过对面站台](preview/orange.jpg)](preview/orange.jpg) | [![绿线列车从街景前驶过](preview/arrival.jpg)](preview/arrival.jpg) |
| **落在长椅上的耳机** | **风铃、飞鸟和唱片店** |
| [![长椅上的耳机与夏日海报](preview/bench.jpg)](preview/bench.jpg) | [![风铃后方的晚霞和音波唱片店](preview/dusk.jpg)](preview/dusk.jpg) |

## 怎么逛

| 操作 | 电脑 |
| --- | --- |
| 走动 · 快走 | W A S D · 按住 Shift |
| 环顾 · 缩放 | 拖动鼠标 · 滚轮 |
| 前进后退 · 左右转身 | ↑ ↓ · ← → |
| 跟随鼠标转头 · 退出 | L · Esc |
| 回到起点 · 显示帮助 | R · H |
| 开关声音 · 暂停 · 全屏 | M · 空格 · F |

**手机**建议横屏。左手拖动摇杆，右手划动画面转头。把摇杆推到外圈可以快走。若文件管理器只显示预览，直接用浏览器[在线打开](https://ma-jt.github.io/yunagizaka/)。

## 开发和素材

使用 OpenAI Codex（GPT-6 系列）制作。Three.js 渲染场景，Rapier 处理行走碰撞，Web Audio 根据你与列车、风铃的相对位置控制声音。画面参考了 [Bysea 的《夕凪坂》](https://www.douyin.com/video/7719161795500148361)，车站与街景在代码中重新搭建。预览取自漫游版，未嵌入参考短片的画面或配乐。

[构建、测试及素材出处](CREDITS.md)　·　[Three.js 许可](licenses/THREE-LICENSE.txt)　·　[Rapier 许可](licenses/RAPIER-LICENSE.txt)
