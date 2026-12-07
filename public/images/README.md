# 图片资源目录说明

本目录存放润美调味品商行官网所需的静态图片资源。所有引用路径均集中配置在 `src/data/site.ts` 中，替换同名文件或修改对应路径即可生效。

## 1. 大仓实景与首屏主图
- `warehouse-main.jpg`：首屏（Hero）右侧主视觉实拍图，展示堆龙大仓整墙整箱现货堆头。建议比例横向（约 4:3），宽度 ≥ 1000px。
- `warehouse-1.jpg`：大仓实景画廊 `FIG.02`，整托海天味极鲜备货实拍。
- `warehouse-2.jpg`：大仓实景画廊 `FIG.03`，大挂车整车午餐肉罐头直发到仓实拍。
- `warehouse-3.jpg`：大仓实景画廊 `FIG.04`，粮油与糖类整墙高库存实拍。

## 2. 微信小程序码
- `miniprogram-qr.png`：微信小程序「拉萨润美调味品商行 订货小程序」太阳码。切勿裁切或修改码区图案，如需更换请直接覆盖此文件。

## 3. 商品规格目录缩略图（`products/`）
目前以下高频实拍单品已内置真实产品图：
- `products/sherpa-chili.jpg`：夏尔巴辣椒 380g
- `products/hotpot-base.jpg`：重庆老火锅底料 500g
- `products/bintai-luncheon.jpg`：宾太云腿午餐肉罐头 340g
- `products/meining-luncheon.jpg`：美宁午餐肉罐头 198g

其余未配置图片的商品条目在规格表中自动显示极简编号灰纸占位（例如 `RM-201`），不会出现破图。如需补充其余商品实拍图：
1. 将裁切干净的方形或近方形照片放入 `public/images/products/`（例如 `haitian-weijixian.jpg`、`liushi-vermicelli.jpg`）。
2. 在 `src/data/site.ts` 的 `CATALOG_ITEMS` 对应条目中添加 `image: '/images/products/文件名.jpg'` 字段。
3. 重新执行 `npm run build` 即可。
