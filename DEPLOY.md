# CJQ Portfolio — 部署方案

## 方案一：GitHub Pages 预览

### 1. 创建 GitHub 仓库
将项目推送到 GitHub 仓库，例如 `https://github.com/你的用户名/cjq-portfolio`

### 2. 配置 GitHub Actions 自动部署

项目已包含 `.github/workflows/deploy.yml`，每次 push 到 `main` 分支会自动构建并部署到 GitHub Pages。

**你需要做的：**
1. 在 GitHub 仓库 → Settings → Pages → Source 选择 `GitHub Actions`
2. Push 代码到 `main` 分支
3. 自动部署完成，访问 `https://你的用户名.github.io/cjq-portfolio/`

### 3. 手动构建预览
```bash
npm run build
# 输出在 out/ 目录，可用任何静态服务器预览
npx serve out
```

---

## 方案二：阿里云服务器部署

### 1. 本地构建
```bash
npm run build
```

### 2. 上传到服务器
将 `out/` 目录下的所有文件上传到阿里云服务器的 Web 目录，例如 `/var/www/html/`

```bash
# 使用 rsync
rsync -avz out/ user@你的服务器IP:/var/www/html/

# 或使用 scp
scp -r out/* user@你的服务器IP:/var/www/html/
```

### 3. Nginx 配置示例
```nginx
server {
    listen 80;
    server_name 你的域名.com;

    root /var/www/html;
    index index.html;

    # SPA 路由支持
    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    # 静态资源缓存
    location /_next/static {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /images {
        expires 30d;
        add_header Cache-Control "public";
    }
}
```

---

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `NEXT_PUBLIC_BASE_PATH` | 子路径前缀（GitHub Pages 用） | 空（阿里云用） |

### GitHub Pages 部署时
在 `.github/workflows/deploy.yml` 中已自动设置为 `/你的仓库名`

### 阿里云部署时
留空或删除该环境变量即可。
