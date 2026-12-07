# 润美调味品商行 — B2B 批发展示官网

拉萨堆龙市场餐饮调味品、米面粮油、干杂香料及肉类罐头整箱批发展示官网，采用 **Astro（静态生成 SSG）+ Tailwind CSS v4** 构建，遵循 Swiss Editorial Grid 工业目录排版规范。

## 线上预览地址

- GitHub Pages：`https://morangse.github.io/tibet-business/`

## 本地开发与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run check    # TypeScript 与 Astro 诊断检查
npm run build    # 构建纯静态产物至 dist/
```

## 内容与配置集中修改位置

- 商行信息、联系方式、小程序码、商品规格目录、配送规则与 FAQ 集中配置在 `src/data/site.ts`。
- 图片资源位于 `public/images/`，替换同名文件或修改 `src/data/site.ts` 中的对应路径后重新构建即可。
- 站点域名与子路径配置在 `astro.config.mjs`（`site` 与 `base`）及 `public/robots.txt`。
