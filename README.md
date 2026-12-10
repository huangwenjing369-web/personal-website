# 黄文静个人网站

依据 Figma「资料库 / Page 3」设计稿一比一实现的个人作品集。

页面采用原始 1920px 设计图作为视觉基准，按浏览器宽度等比缩放，并通过透明语义化热区保留真实交互。这样可以在不重绘手绘装饰的情况下保持与设计稿一致的像素比例。

## 预览

直接打开 `index.html` 即可浏览。若浏览器限制了本地资源，可在本目录启动任意静态文件服务器，例如：

```powershell
npx serve .
```

## 在线访问

- 正式网站：[https://huangwenjing-portfolio-live.surge.sh](https://huangwenjing-portfolio-live.surge.sh)
- GitHub Pages 备用：[https://huangwenjing369-web.github.io/personal-website/](https://huangwenjing369-web.github.io/personal-website/)
- GitHub：[https://github.com/huangwenjing369-web/personal-website](https://github.com/huangwenjing369-web/personal-website)

## 页面

- `index.html`：首页
- `about.html`：关于我
- `works.html`：作品列表，可点击查看完整项目
- `contact.html`：联系方式与复制功能
- `project-*.html`：7 个独立作品详情页

## 首页呈现

- 首页使用完整静态底图，标题和三个导航入口保持固定位置。
- 不包含入场动画、循环动画、眨眼效果或鼠标视差。
- 首页只加载底图、标题和导航资源，减少请求与脚本执行开销。

## 文件

- `styles.css`：视觉样式与响应式布局
- `script.js`：首页视差、联系方式复制、详情页返回顶部与轻提示
- `assets/page-*.jpg`：四个页面的原始设计图
- `assets/*-full.jpg`：作品详情页原始设计图
- `assets/favicon-48097712.png`：全站标签页图标
- `assets/cursor-hand.png`：全站手绘鼠标光标
- `assets/home-*.png/jpg`：首页标题、导航与静态底图
