# 美禾视觉官网：Cloudflare Pages 部署说明

## 推荐配置（GitHub 自动部署）

在 Cloudflare Pages 项目中填写：

- Framework preset：`None`
- Build command：`npm run build`
- Build output directory：`dist`
- Root directory：留空
- Node.js：18 或更高

本项目已经包含 `package.json` 和构建脚本，因此不会再出现“找不到 package.json”的错误。

## 部署步骤

1. 将本文件夹中的全部文件上传到 GitHub 仓库根目录。
2. 在 Cloudflare 中进入 Workers & Pages。
3. 创建 Pages 项目并连接该 GitHub 仓库。
4. 按上面的推荐配置填写构建设置。
5. 保存并部署。

## 说明

- 网站入口是 `index.html`。
- 页面当前使用 Tailwind CSS CDN 和 Unsplash 在线图片，因此访问网站时需要能够加载这些外部资源。
- 当前支付、上传、订单和后台功能属于前端交互演示，刷新页面后新订单不会永久保存；正式商用需接入数据库、对象存储和支付接口。
