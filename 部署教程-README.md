# 个人作品集 · GitHub Pages 部署教程（新手版）

## 第一步：把素材放进项目

1. 把你的作品图片放进 `portfolio/images/` 文件夹（没有就新建一个，图片建议命名为 `work1.jpg`、`work2.jpg`……）。
2. 打开 `index.html`，把每个卡片里的占位图地址换成你的图片：

```html
<!-- 原来 -->
<img src="https://via.placeholder.com/800x600/..." alt="作品 1" />

<!-- 换成 -->
<img src="images/work1.jpg" alt="作品 1" />
```

3. 顺手改掉网页里的「你的名字」、联系方式（邮箱/微信/小红书链接）。

## 第二步：在 GitHub 创建仓库

1. 登录 https://github.com ，点右上角 **+** → **New repository**。
2. Repository name 填：`你的用户名.github.io`（例如用户名是 `xiaoming`，就填 `xiaoming.github.io`）——这样以后网址就是 `https://你的用户名.github.io`，最好看。
   - 也可以随便起名（如 `portfolio`），网址会变成 `https://你的用户名.github.io/portfolio`。
3. 勾选 **Public**，不要勾选任何初始化选项，点 **Create repository**。

## 第三步：上传文件（两种方式选一种）

### 方式 A：网页直接上传（最简单，推荐新手）

1. 在刚建好的仓库页面，点 **uploading an existing file**（或 Add file → Upload files）。
2. 把 `portfolio` 文件夹里的 `index.html`、`style.css`（以及 `images` 里的所有图）**全部拖进浏览器**。
3. 点 **Commit changes**，等进度条走完。

> 注意：GitHub 网页不能直接传文件夹，`images` 文件夹里的图需要拖进去时会自动建文件夹，或先在仓库里 Add file → Create new file 输入 `images/.gitkeep` 创建文件夹再上传。

### 方式 B：命令行（会 git 的话更快）

```bash
cd portfolio
git init
git add .
git commit -m "init portfolio"
git branch -M main
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
git push -u origin main
```

## 第四步：开启 GitHub Pages

1. 打开仓库 → **Settings** → 左侧 **Pages**。
2. Source 选 **Deploy from a branch**，Branch 选 **main**，目录选 **/ (root)**，点 Save。
3. 等 1~2 分钟，刷新页面会出现绿色提示，你的网址就是：
   - `https://你的用户名.github.io`（或 `https://你的用户名.github.io/portfolio`）

## 常见问题

| 问题 | 解决 |
| --- | --- |
| 打开是 404 | 等 2~5 分钟再刷新；确认仓库里有 `index.html` 且在根目录 |
| 图片不显示 | 检查图片文件名大小写是否和代码里完全一致（GitHub 区分大小写） |
| 改了内容没更新 | 强制刷新（Ctrl + F5）；Pages 部署有 1~2 分钟延迟 |
| 仓库不可见 | 确认仓库是 Public，免费账号 Private 无法开 Pages |

## 以后更新作品

直接在 GitHub 仓库里 Add file → Upload files，上传新图 → 改 `index.html` 加一个 `<article class="work-card">` 卡片 → Commit changes 即可。
