# Pulumi 中文文档

欢迎来到 Pulumi 中文文档项目（[https://pulumi.isharkfly.com/](https://pulumi.isharkfly.com/)）。本项目从 Pulumi 官方的英文文档和博客 Fork 而来，并在此基础上进行中文翻译。

源代码仓库：[https://src.sharkdat.com/iSharkFly-Docs/Pulumi](https://src.sharkdat.com/iSharkFly-Docs/Pulumi)

## 中文本地化说明

如果您有兴趣参与我们的小组和项目，请使用下面的联系方式和我们联系：

| 联系方式名称  | 联系方式  |
|---|---|
| 电子邮件  | [service@ossez.com](mailto:service@ossez.com)  |
| QQ 或微信  | 103899765  |
| QQ 交流群 | 15186112 |
| 社区论坛 | [https://www.isharkfly.com/](https://www.isharkfly.com/) |

## 如何运行文档

本文档使用 [VitePress](https://vitepress.dev/) 进行编译，使用 pnpm 管理依赖（版本见 `package.json` 中的 `packageManager`，通过 `corepack enable` 启用）。

```bash
corepack enable
pnpm install
pnpm run docs:dev      # 本地预览，默认地址 http://localhost:5173/
pnpm run docs:build    # 编译静态站点，输出到 .vitepress/dist
pnpm run docs:preview  # 预览编译结果
```

## 目录结构

| 路径 | 说明 |
|---|---|
| `docs/` | VitePress 源目录（`srcDir`） |
| `docs/docs/` | Pulumi 文档：入门、概念、指南、教程等 |
| `docs/blog/` | Pulumi 博客文章，每篇文章一个目录，图片放在文章目录中 |
| `docs/public/` | 静态资源（图片、Logo）以及 Cloudflare 重定向规则 `_redirects` |
| `.vitepress/config.mts` | 站点配置 |
| `.vitepress/sidebar.json` | 文档和博客的侧边栏 |
| `.vitepress/theme/` | 主题扩展，包括语言切换组件 `Chooser` / `Choosable` |

## 编写说明

本站最初是 Hugo 站点，已迁移到 VitePress。迁移时 Hugo 的短代码已经转换成下面的写法：

* 按语言（或操作系统、云平台）切换的内容使用 `Chooser` 和 `Choosable` 组件。同一类型的选择在全站共享，并保存在浏览器中：

  ~~~md
  <Chooser type="language" options="typescript,python,go,csharp" />

  <Choosable type="language" values="typescript">

  ```ts
  // TypeScript 代码
  ```

  </Choosable>
  ~~~

* 提示框使用 VitePress 的 `::: info` / `::: warning` 容器。
* 新增页面后，需要在 `.vitepress/sidebar.json` 中加入对应的链接。
* CLI 命令参考和 API 参考（`/docs/reference/cli`、`/docs/reference/pkg`）由 Pulumi 官方从源代码生成，不在本仓库中，链接直接指向 [pulumi.com](https://www.pulumi.com/docs/reference/)。
* 旧地址（Hugo 的 `aliases` 和 `redirect_to`）的跳转规则在 `docs/public/_redirects` 中维护。

## 英文页面（/en/）

英文页面是 Pulumi 官方文档 [pulumi/docs](https://github.com/pulumi/docs) 的英文原文，不做翻译，由脚本同步生成：

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/pulumi/docs.git ../pulumi-docs
git -C ../pulumi-docs sparse-checkout set content/docs content/blog static layouts/shortcodes
python scripts/sync_en_from_upstream.py ../pulumi-docs   # 需要 PyYAML
```

脚本会重新生成下面这些文件，不要手工修改（`docs/en/index.md` 英文首页是手写的，不受影响）：

| 路径 | 说明 |
|---|---|
| `docs/en/docs/`、`docs/en/blog/` | 文档和博客页面，Hugo 短代码已转换成 VitePress 写法 |
| `docs/public/en/` | 页面引用的图片、视频等静态文件 |
| `.vitepress/sidebar.en.json` | 英文侧边栏（按官方文档的目录结构和菜单权重生成） |

站内链接指向本站已有的英文页面；本站没有的页面（Registry、`/up/`、产品页等）指向 [pulumi.com](https://www.pulumi.com/)。

## 开发者文档（/developer/）

[pulumi/pulumi](https://github.com/pulumi/pulumi) 源码仓库 `docs/` 目录下的开发者文档（架构、贡献、调试等），从镜像 [iSharkFly-Open/pulumi](https://src.sharkdat.com/iSharkFly-Open/pulumi) 同步：

```bash
git clone --depth 1 https://src.sharkdat.com/iSharkFly-Open/pulumi.git ../pulumi
node scripts/sync_developer_docs.mjs ../pulumi
```

| 路径 | 说明 |
|---|---|
| `docs/en/developer/` | 英文原文，每次同步都重新生成，不要手工修改 |
| `docs/developer/` | 中文页面（目前是未翻译的英文原文）。脚本只创建缺少的文件，不覆盖已有译文；上游的改动需要手工合并 |
| `.vitepress/sidebar.developer.json` | 中英文侧边栏，标题取自各页面的一级标题 |

## 部署

Jenkins（见 `Jenkinsfile`）使用 corepack + pnpm 编译站点，并通过 wrangler 部署到 Cloudflare Workers 静态资源（见 `wrangler.jsonc`）：

* `main` 分支：部署到线上 Worker；
* Tag：部署到 `production` 环境；
* 其他分支和 PR：创建 Worker Preview，不影响线上。

## 许可证

文档内容来自 [Pulumi](https://github.com/pulumi/pulumi-hugo)，版权归原作者所有。
