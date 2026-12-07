# 润美调味品商行 — B2B 批发展示官网

拉萨堆龙润美调味品商行（12年实体经营，东嘎农贸批发市场 7-101/102 门面 + 柳东路三彪门窗 15 号 1200㎡ 独立大仓）多页 B2B 官网，采用 **Astro（静态生成 SSG）+ Tailwind CSS v4** 构建，遵循 Swiss Editorial Grid 工业目录排版规范。

## 线上预览地址

- GitHub Pages：`https://morangse.github.io/tibet-business/`

## 页面结构（共 9 个静态页面）

- `/`：大仓概览、六大主营品类与示意图、区域特色爆品、四类餐饮服务场景、十二年介绍、精选实景、自提与物流摘要、采购指南与 FAQ
- `/categories/`：六大主营品类详览、八大流通品牌名录与高原特色专场
- `/about/`：十二年经营介绍、东嘎门面与 1200㎡ 大仓实景对照、孙老板与王老板实名分工、6 组实景画廊
- `/delivery/`：双点自提、市场周边近距离配送与拉萨各大物流发运西藏各地市对照表及完整 FAQ
- `/guides/` 与 `/guides/<slug>/`：4 篇餐饮配货、降本平替、物流指南与核价说明短文

## 本地开发与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run check    # TypeScript 与 Astro 诊断检查
npm run build    # 构建纯静态产物至 dist/
```

## 内容与配置集中修改位置

- 商行信息、双址、联系人电话与微信号、六大品类与 FAQ 集中配置在 `src/data/site.ts`。
- 采购指南文章集中配置在 `src/data/guides.ts`。
- 图片资源位于 `public/images/`，说明见 `public/images/README.md`。
