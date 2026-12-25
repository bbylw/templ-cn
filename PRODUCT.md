# Product

## Platform

web

## Stack

vite-plus（Vite + Rolldown）构建，pnpm 管理依赖，Node 26 运行时，TypeScript 源码，零运行时第三方依赖，部署到 GitHub Pages 自定义域名 templ.ndjp.net。

## Users

- 正在评估 Go 服务端渲染方案的开发者
- 已经使用 templ、需要随时查阅上游工程任务与命令的贡献者
- 需要向团队解释 templ 编译模型与工具链的技术负责人

## Product Purpose

把 templ 的核心主张讲清楚：模板在构建时编译成普通 Go 函数，类型检查覆盖模板本身，渲染直接写入 `io.Writer`。同时把上游 README 的 21 条工程任务整理成可搜索、可复制的命令索引。

## Positioning

不是泛化的产品落地页，而是一份写给工程师的语言说明与操作手册：先解释编译模型，再展示语法，最后给出可以直接执行的命令。

## Operating Context

- 桌面与移动端浏览器，支持明暗两套主题，跟随系统偏好并记住手动选择
- 读者可能在通读介绍，也可能带着「某个任务怎么跑」的具体问题直接跳到命令区

## Capabilities and Constraints

- 覆盖上游 v0.3.1118 的全部 21 条任务，命令逐字对齐 README
- 任务支持关键词搜索、分类筛选与整段复制
- 语法示例覆盖组件、属性、控制流与渲染
- 不虚构命令、版本、性能数据或评测结论
- 运行时零第三方请求

## Brand Commitments

- 使用 templ 官方标识语义（大括号与竖线构成的标记）与 Go 官方青色作为强调色
- 文案中「Agent」保持英文；链接不使用箭头字符

## Evidence on Hand

- 上游 README、go.mod 与 releases 信息（v0.3.1118，Go 1.26，MIT）
- templ.guide、pkg.go.dev、VS Code 扩展等公开链接

## Product Principles

1. 准确优先：任何命令都能在本地直接运行
2. 少而密：一屏之内给出判断所需的全部信息
3. 可读性高于装饰：排版、对比度与焦点态先于动效
