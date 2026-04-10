# Cloudflare Pages 部署指南（推荐）

## 为什么选 Cloudflare Pages？
- ✅ 无需密码，公开访问
- ✅ 国内访问速度快
- ✅ 自动HTTPS
- ✅ 免费且稳定

## 部署步骤（3分钟完成）

### 第1步：注册账号
1. 访问 https://dash.cloudflare.com/sign-up
2. 用邮箱注册（无需信用卡）

### 第2步：创建项目
1. 登录后点击 "Pages" → "Create a project"
2. 选择 "Upload assets"（直接上传）

### 第3步：上传网站
1. 将 `dist` 文件夹压缩成 zip
2. 拖拽上传到 Cloudflare
3. 点击 "Deploy site"

### 第4步：获得域名
- 自动获得 `xxx.pages.dev` 域名
- 可绑定自定义域名

---

## 备选：Surge.sh（最简单命令行部署）

```bash
# 安装 surge
npm install -g surge

# 进入dist目录并部署
cd dist
surge

# 按提示操作，自动获得 xxx.surge.sh 域名
```

---

## 当前网站文件
位置：`c:\Users\94285\WorkBuddy\20260410163705\esc-website\dist\`

此文件夹包含完整网站，可直接上传部署。
