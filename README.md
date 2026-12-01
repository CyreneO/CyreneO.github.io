# wjzenith.me

WJZ 的个人小站。纯静态 HTML / CSS / JS，不依赖任何框架和构建工具，
推到 GitHub 就能上线。

## 目录

```
wjzenith.me/
├─ index.html              首页
├─ 404.html                找不到页面时显示
├─ blog/
│  ├─ index.html           文章列表
│  └─ hello-domain.html    第一篇文章
├─ assets/
│  ├─ css/style.css        全部样式（配色在开头的 :root 里）
│  └─ js/stars.js          星屑动效 + 导航毛玻璃
├─ favicon.svg             站点图标
├─ CNAME                   GitHub Pages 自定义域名（必须保留）
├─ .nojekyll               让 Pages 原样发布，不走 Jekyll
├─ robots.txt
└─ sitemap.xml
```

## 本地预览

直接双击 `index.html` 就能看（所有资源都是相对路径）。
想用本地服务器的话：

```powershell
python -m http.server 4321
# 然后打开 http://localhost:4321
```

## 上线到 GitHub Pages

### 1. 建仓库并推送

在 GitHub 上新建一个仓库，名字随意（推荐 `wjzenith` 或 `wjzenith.me`），
**不要**初始化 README。然后在本目录执行（把 `<你的用户名>` 换成实际值）：

```powershell
git remote add origin https://github.com/<你的用户名>/wjzenith.git
git push -u origin main
```

### 2. 打开 Pages

仓库 → **Settings** → **Pages**：

- **Source** 选 `Deploy from a branch`
- **Branch** 选 `main`，目录选 `/ (root)` → **Save**

等一两分钟，`https://<你的用户名>.github.io/wjzenith/` 就能访问了。

### 3. 绑定自定义域名

同一个页面里的 **Custom domain** 填 `wjzenith.me` → **Save**。
根目录已经有 `CNAME` 文件，提交后 GitHub 会自动读它。

DNS 生效、证书签发完成后，勾上 **Enforce HTTPS**。

### 4. 在阿里云配 DNS

阿里云控制台 → 云解析 DNS → `wjzenith.me` → 解析设置，添加：

| 记录类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<你的用户名>.github.io` |

可选的 IPv6（AAAA，主机记录 `@`）：

```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

验证：

```powershell
nslookup wjzenith.me 8.8.8.8
```

## 几件要留意的事

- **国内访问**：GitHub Pages 在国内时快时慢，属于正常现象。
  备案通过后，可以把整个目录原样传到阿里云 OSS 做静态网站托管
  （自定义域名需要备案），这边一行代码都不用改。
- **改内容**：文字主要在 `index.html`；新文章复制 `blog/hello-domain.html`
  改内容，再去 `blog/index.html` 加一条链接。
- **改配色**：`assets/css/style.css` 顶部的 `:root` 变量。
- **待替换的占位**：首页「找到我」里的 GitHub 用户名和邮箱。

## 许可

内容 © WJZ。代码随意取用。
