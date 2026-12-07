# tibet-business

## 部署说明（GitHub Pages）

本项目通过 GitHub Actions 自动部署静态内容至 GitHub Pages。

- **工作流文件**：`.github/workflows/deploy-pages.yml`
- **访问地址**：https://morangse.github.io/tibet-business/
- **触发条件**：
  - 推送代码到 `main` 分支时自动触发
  - 在 GitHub 仓库 **Actions** 页面选择 **Deploy static content to Pages** 手动触发（`workflow_dispatch`）
- **静态资源说明**：仓库根目录包含 `.nojekyll`，用于直接发布原始静态文件而不经过 Jekyll 处理。

## 后续接入前端构建工具

如果后续引入 Vite、React、Next.js 等需要编译打包的框架，可按如下方式调整 `.github/workflows/deploy-pages.yml` 中的 `build` job：

1. 在 `actions/checkout@v7` 之后增加 Node.js 环境安装与构建步骤，例如：
   ```yaml
   - name: Setup Node
     uses: actions/setup-node@v4
     with:
       node-version: "22"
       cache: "npm"
   - name: Install and Build
     run: |
       npm ci
       npm run build
   ```
2. 将 `actions/upload-pages-artifact@v5` 的 `with.path` 从 `.` 修改为构建输出目录（如 `./dist` 或 `./out`）。