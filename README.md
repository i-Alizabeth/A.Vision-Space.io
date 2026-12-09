# A. Vision Space

这是为 Alizabeth Cristina 制作的静态个人网站。网站品牌名为 A. Vision Space。无需安装构建工具，使用 GitHub Pages 即可发布。

## 文件结构

```text
my-digital-space/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── favicon.svg
    │   └── vision-mark.svg
    └── music/
        └── （把你有权使用的音乐文件放在这里）
```

## 本地预览

最简单的方法：在电脑上解压后，双击 `index.html`，用浏览器打开即可。
也可以使用 VS Code 的 Live Server 扩展预览。

## 发布到 GitHub Pages（免费）

1. 登录 https://github.com/ 并创建一个**公开仓库**。
2. 如果希望网址是 `https://你的用户名.github.io/`，仓库名称必须是 `你的用户名.github.io`。
   如果仓库名称使用 `my-digital-space`，网址通常会是 `https://你的用户名.github.io/my-digital-space/`。
3. 解压本项目，把 `index.html`、`styles.css`、`script.js`、`README.md` 和 `assets` 文件夹中的内容上传到仓库根目录。
4. 在仓库打开 **Settings → Pages**。
5. 在 **Build and deployment** 中选择 **Deploy from a branch**。
6. Branch 选择 `main`，文件夹选择 `/(root)`，点击 **Save**。
7. 等待 GitHub Pages 部署完成，页面会显示网站网址。

每次更新文件并推送到 `main` 分支，网站都会自动重新部署。

## 添加音乐

当前播放器已实现播放、暂停、上一首、下一首、进度条和播放列表，但初始播放列表为空。

1. 将你拥有版权或获得授权的音频文件（例如 `my-track.mp3`）放到 `assets/music/`。
2. 打开 `script.js`，找到 `const playlist = [`。
3. 在数组中添加一项：

```js
const playlist = [
  {
    title: '歌曲名称',
    artist: '艺术家',
    src: 'assets/music/my-track.mp3'
  },
];
```

4. 多首歌曲用逗号分隔。保存并上传修改后的文件即可。

## 替换个人资料

打开 `index.html`，搜索以下文字并替换：
- `My Digital Space`：网站标题 / 品牌名
- `Alizabeth Cristina`：显示昵称
- 个人介绍文字：位于 `id="about"` 的区块

## 添加工具

在 `index.html` 中找到 `id="toolsGrid"`，复制一个 `<a class="tool-card">...</a>` 卡片并修改：
- `href`：工具网址
- `data-category`：`ai`、`dev`、`design` 或 `learn`
- `data-search`：搜索关键词
- 卡片内的名称和说明

## 替换图片 / 视频

图片展示目前使用 CSS 绘制的抽象占位视觉。你可以把图片放入 `assets/images/`，然后在 `index.html` 中把对应的 `.gallery-art` 内容替换为 `<img src="assets/images/your-image.jpg" alt="图片说明">`，并在 `styles.css` 中为图片设置 `width:100%;height:100%;object-fit:cover;`。

视频可以使用 HTML5 `<video controls>`，例如：

```html
<video controls playsinline width="100%">
  <source src="assets/videos/demo.mp4" type="video/mp4">
</video>
```

注意：GitHub Pages 是静态托管，不提供后台、数据库或文件上传管理面板。修改内容需要更新仓库文件。请勿上传私人敏感信息或未经授权的音乐、图片和视频。

## 注意

- 主题偏好保存在访客自己的浏览器中。
- Google Fonts 用于加载字体；如果访问者无法连接 Google Fonts，页面会回退到系统字体。
- 所有外部工具链接会在新标签页打开。


## 主题、语言与动效

- 右上角主题菜单支持「青涩模式」「浅色模式」「深色模式」，选择会保存在访客浏览器中。
- 语言菜单目前提供中文、English、日本語；可在 `script.js` 的 `translations` 中继续添加语言和翻译。
- 桌面端鼠标移动时会留下短暂淡出的像素粒子轨迹；触屏设备不会显示。
- Logo 与 Favicon 使用 `assets/images/vision-mark.svg` / `favicon.svg`，可替换为自己的 SVG 图形。
