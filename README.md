# templ 站点

为 Go 的 HTML 模板语言 [templ](https://github.com/a-h/templ) 构建的介绍页：解释它为什么是编译型模板，并收录上游 README 中的全部 21 条工程任务与命令。

线上地址：https://templ.ndjp.net

## 技术栈

- 构建：[vite-plus](https://vite.plus)（Vite + Rolldown），配置集中在 `vite.config.ts`
- 包管理：pnpm，版本写在 `packageManager` 字段
- 运行时要求：Node 26（`.nvmrc` 固定当前发行版）
- 源码：TypeScript，无运行时第三方依赖
- 样式：按 `tokens / base / layout / sections / ui` 拆分为模块，由入口统一引入
- 任务索引：`src/data/tasks.ts` 是唯一数据源，构建时由 Vite 插件注入静态 HTML

## 本地开发

```sh
pnpm install
pnpm dev
```

构建与预览：

```sh
pnpm build
pnpm preview
```

检查格式、lint 与类型：

```sh
pnpm check
pnpm check:fix
```

## 目录

```text
index.html            页面结构，<!-- tasks --> 由构建注入任务列表
src/data/tasks.ts     21 条任务、分类与命令
src/modules/          高亮、复制、主题、标签页、筛选、命令面板、编译动效
src/styles/           设计令牌与分模块样式
public/               CNAME、favicon、自托管字体子集
vite.config.ts        构建配置与任务注入插件
```

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 发布：`build` job 安装依赖、构建 `dist`、配置并上传 Pages artifact；`deploy` job 在 `github-pages` 环境中执行发布。自定义域名通过 `public/CNAME` 保留在产物里。

## 内容来源

任务、命令与版本信息对齐上游 [a-h/templ](https://github.com/a-h/templ) 的 README 与 go.mod（v0.3.1118，Go 1.26）。页面在运行时只请求自身资源，不加载任何第三方脚本、字体或统计代码。
