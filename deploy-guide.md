# ESC英览在线 - 部署指南

## 方案1：Vercel部署（推荐，最简单）

### 步骤：
1. 访问 https://vercel.com/new
2. 用GitHub账号登录
3. 选择 "Upload" 直接上传 `dist` 文件夹
4. 或选择 "Import Git Repository" 导入代码

### 优点：
- 自动HTTPS
- 全球CDN加速
- 自定义域名免费
- 每次推送自动更新

---

## 方案2：GitHub Pages部署

### 步骤：
1. 在GitHub创建新仓库（如 `esc-website`）
2. 将 `dist` 文件夹内容推送到 `gh-pages` 分支
3. 在仓库设置中启用 GitHub Pages

### 部署命令：
```bash
# 初始化git
git init
git add .
git commit -m "Initial commit"

# 推送到GitHub
git remote add origin https://github.com/你的用户名/esc-website.git
git push -u origin main

# 部署到gh-pages分支
git subtree push --prefix dist origin gh-pages
```

---

## 方案3：Netlify部署

### 步骤：
1. 访问 https://app.netlify.com/drop
2. 直接将 `dist` 文件夹拖拽到页面上
3. 自动获得随机域名（可自定义）

---

## 方案4：腾讯云/阿里云对象存储（国内访问快）

### 步骤：
1. 购买对象存储服务（COS/OSS）
2. 创建存储桶，开启静态网站托管
3. 上传 `dist` 文件夹内容
4. 绑定自定义域名（可选）

---

## 当前网站文件位置

```
c:\Users\94285\WorkBuddy\20260410163705\esc-website\dist\
```

此文件夹包含所有可直接部署的静态文件。
