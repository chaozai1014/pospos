# 部署到 GitHub Pages（纯静态版）

## 已做的适配
- 移除运行时对 Vercel API、PostgreSQL 和账号登录接口的依赖。
- 应用改为本地模式，所有主要数据保存在当前浏览器的 `localStorage`。
- 使用 Hash 路由，避免 GitHub Pages 子路径和刷新时出现 404。
- Vite 使用相对资源路径，构建输出为 `dist/`。
- 添加 GitHub Actions，推送到 `main` 后自动构建并发布。

## 发布步骤
1. 在 GitHub 新建一个仓库，例如 `personal-os`。
2. 将本项目所有文件（包括隐藏的 `.github` 文件夹）上传到仓库根目录。
3. 确认默认分支为 `main`，并进入仓库的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
5. 推送一次代码到 `main`，等待仓库 **Actions** 页面中的部署任务完成。
6. 网站地址通常为 `https://你的用户名.github.io/仓库名/`。

## 数据与限制（请先了解）
- 这是纯静态版本：数据只保存在当前浏览器/设备中，不会跨设备自动同步。
- 清除浏览器网站数据、换浏览器或换设备可能导致数据无法访问。建议定期使用应用内的数据导出功能（如果有）。
- 原有账号注册、登录和 PostgreSQL 云端同步在此版本中不再可用。
- 不要把数据库密码、API Secret 等私密密钥放进前端代码或 GitHub 仓库。

## 本地预览
需要 Node.js 22 或兼容版本：
```bash
npm ci
npm run dev
```

## 重要：原有数据
如果旧站点里已经有数据，它们保存在旧站点域名对应的浏览器存储或原数据库中。GitHub Pages 新域名无法自动读取这些数据；请先从旧站点导出/备份，再在新站点按应用支持的方式导入。
