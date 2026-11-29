# qw-web · 千问办公推广站模板

这是 [千问办公研究院](https://lab.xylos.cn) 对应的完整 Astro 模板。首先阅读 [DESIGN.md](DESIGN.md)，再按用户提供的资料修改现有源文件。保留原有页面、样式、文案与功能，除非用户明确要求调整。

## 修改自己的推广资料

打开根目录的 `site.config.js`。

- `siteName` 是可见站名。默认名称保留原横版标志，改名后导航显示原图标和新名称。
- `siteOrigin` 是正式 HTTPS 域名，部署前替换示例域名，供 canonical、站点地图和分享标签使用。
- `inviteCode` 是自己的任推邦团队邀请码。留空时显示「待填写」，复制按钮不可用。
- `qwenworkH5Url` 填任推邦审核通过的「移动端H5承接页链接」。电脑、手机和所有下载及会员领取入口统一使用这条链接。
- `teamWechat` 是页面展示的团长微信，可以按用户授权调整。

专属链接请保留原始参数和编码。链接待审核时可以先制作网站和本地预览。留空时下载和会员领取按钮不可点击。使用真实通过审核的个人链接并完成渠道报备后再推广。

## 本地预览

使用 Node.js 22.23.4 或更高版本，在仓库根目录运行：

```sh
npm ci
npm run check
npm run build
npm run preview -- --host 127.0.0.1
```

Windows PowerShell 可使用 `npm.cmd`。开发时也可运行 `npm run dev`。提示词及邀请码复制需要 HTTPS 或 localhost。首页为 `/`，收益规则为 `/promotion/#commission`，生成器位于 `/project-guide/#template-generator`。

## 交给千问办公

请它下载并使用本仓库的完整项目，先阅读 AGENTS.md、README.md 和 DESIGN.md。让它修改配置和你明确指定的内容，并用文档中的桌面及手机截图核对布局。开发和验证完成后先给你本地预览。

这个项目使用 Astro、TypeScript、Tailwind CSS 和 MDX。保留原来的提示词生成、复制、教程、收益说明、文章及 SEO 路由。静态构建结果在 `dist/` 中，部署时发布该目录。QwenWork Pages 是否能够公开发布以账号权限为准；使用 Nginx 时可合并 `deploy/nginx-static.conf` 中的静态路由和旧地址跳转规则。
