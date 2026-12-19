# Stonefish · 个人作品集

双击 `index.html` 可本地浏览。网站只使用静态 HTML、CSS、JavaScript、WebP 和本地字体，兼容 GitHub Pages 的仓库子路径，无需安装依赖或运行构建命令。

首页只保留一个作品文件夹。将鼠标移入文件夹或轻点打开，选择一叠纸片展开作品。用左上角的蓝色文件夹、Esc 或浏览器后退键返回。点击左上角的小鱼可以看到问候语。系统开启减少动态效果时，会关闭弹跳和持续摆动。

## 内容维护

- 在 `main.js` 的 `projects` 中维护项目标题、简介、详情、预览图和在线地址。`albums` 按顺序保存海报组和图片说明。文件夹按类别生成入口，数量自动统计。
- PPT 作品共用一个文件夹入口。每组放在 `assets/slides/<id>/` 中，按展示顺序保存 `01.webp`、`02.webp` 等大图和对应的 `01-sm.webp`、`02-sm.webp` 等缩略图。在 `main.js` 的 `decks` 中填写 `id`、标题 `title`、主题 `topic`、选页数 `count`。每组首张兼作封面，封面缩略图建议使用 960 像素宽。
- 将海报按原比例导出为 `assets/posters/名称-sm.webp` 和 `assets/posters/名称.webp`，分别用于缩略图和大图。当前两种尺寸的高度分别为 620 和 2400 像素。
- 首页文件夹从左到右是海报设计、互动项目和 PPT 作品。海报首图为《声声不息》系列里的《招新邀请》。
- 鼠标移到封套或点选书名即可展开画册。在封套或书页上滚动翻页，也可以左右滑动书页，或用左右方向键。每本画册分别记住本次浏览的进度。点击书页进入大图查看。
- 海报和 PPT 的大图支持点缩略图跳转、左右方向键或滑动切图。点按大图放大，再次点按还原。按 Esc 关闭。
- 打开「揭阳古城 VR 漫游」即可在站内拖动进贤门全景。也可以用 Tab 聚焦全景，再用方向键转动视角，按 Home 回正。720 云上的完整作品由项目按钮打开。站内全景的四个面仅在打开这个项目时加载。
- 标题、问候语和 GitHub 链接在 `index.html`。视觉样式和小屏布局在 `style.css`。

## 静态发布

发布时保持 `index.html`、`style.css`、`main.js`、`.nojekyll` 和整个 `assets/` 目录同级。在仓库的 Pages 设置中选择对应分支的根目录即可。无需上传工作目录 `.work/`、压缩包、原始设计稿或缓存。

## 素材

- 《广金风云录》封面和校园失物招领工作台截图取自对应项目。揭阳古城封面和站内环景均取自「铎响榕薪」项目的 11904 × 5952 像素原片《进贤门城楼》。`assets/vr/jinxianmen.webp` 为正面取景，`side-0.webp` 至 `side-3.webp` 为依次向右转动 90° 的四个视角。
- PPT 收录六组作品共 38 张选页。《万神殿》使用开场封面、目录和「拱券结构」三张原稿，其余五组沿用原选页。海报和 PPT 保留原排版、署名和二维码。公开发布前请确认活动合照、咨询群和招新二维码及项目素材适合公开展示。
- [DM Sans](assets/fonts/dmsans-LICENSE.txt) 和 [Caveat](assets/fonts/caveat-LICENSE.txt) 遵循 SIL Open Font License。
- 文件夹展开交互灵感来自 [Puploop 的 Yang Mini Portfolio](https://github.com/yufeiyang171/yang-mini-portfolio)，本项目独立编写动效与图形。
