# Design System

<!-- impeccable:design-schema 1 -->

## World Thesis
为 Go 模板语言 `templ` 打造的高性能工程师工作台与中文全景指南。拒绝通俗套壳的泛泛宣传，以严谨、深邃、高密度的现代开发者体验 (Developer Experience) 为基石，将 README 中的所有工程命令和开发流转转化为触手可及的交互控制台。

## Color Palette
### Dark Theme (Default)
- `--bg-canvas`: `#090D16` (Deep navy void)
- `--bg-surface`: `#101726` (Subtle elevated surface)
- `--bg-surface-hover`: `#172136`
- `--border-subtle`: `rgba(255, 255, 255, 0.08)`
- `--border-strong`: `rgba(255, 255, 255, 0.16)`
- `--text-primary`: `#F8FAFC` (High contrast >= 12:1)
- `--text-secondary`: `#94A3B8` (4.8:1 contrast compliant)
- `--text-muted`: `#64748B`
- `--brand-blue`: `#00ADD8` (Official Go Cyan)
- `--brand-blue-glow`: `rgba(0, 173, 216, 0.18)`
- `--accent-green`: `#10B981` (Success / compiled / tests passed)
- `--accent-amber`: `#F59E0B` (Flags / watch mode / warnings)
- `--code-bg`: `#06090F`

### Light Theme
- `--bg-canvas`: `#F8FAFC` (Clean slate porcelain)
- `--bg-surface`: `#FFFFFF`
- `--bg-surface-hover`: `#F1F5F9`
- `--border-subtle`: `rgba(0, 0, 0, 0.08)`
- `--border-strong`: `rgba(0, 0, 0, 0.16)`
- `--text-primary`: `#0F172A`
- `--text-secondary`: `#475569`
- `--text-muted`: `#64748B`
- `--brand-blue`: `#007D9C` (High-contrast accessible cyan in light mode)
- `--brand-blue-glow`: `rgba(0, 125, 156, 0.12)`
- `--code-bg`: `#0F172A`

## Typography
- Body & Interface: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`
- Code, Terminal & Metrics: `"JetBrains Mono", "SF Mono", "Fira Code", "Cascadia Code", Menlo, Consolas, monospace`
- Numbers in tables & badges: `font-variant-numeric: tabular-nums`
- Scale: `clamp(2.5rem, 5vw, 4rem)` display, `1rem` body (16px, line-height 1.6), `0.875rem` meta/mono.
- Rules: No gradient text (per Craft Floor doctrine: emphasis through weight and scale).

## Elevation & Depth
- Layer 1 (Cards): Soft offset `0 4px 20px -2px rgba(0, 0, 0, 0.35)`, `1px solid var(--border-subtle)`
- Layer 2 (Modals/Popovers): `0 20px 40px -10px rgba(0, 0, 0, 0.6)`
- Focus Ring: `outline: 2px solid var(--brand-blue); outline-offset: 2px;`

## Interaction & Affordances
- One-click copy with instant toast confirmation
- Live category filtering & instant keyword fuzzy search across all 17 tasks
- Keyboard shortcuts: `Ctrl+K` / `⌘K` for Quick Search, `Esc` to close modal, `Ctrl+`` ` for terminal drawer
- Responsive IDE demo player and interactive syntax tabs
- Keyboard accessibility: unified `:focus-visible` ring, skip-to-content link, `scroll-margin` on anchors

## Discipline (Hard Rules)
- 品牌色一致性：全站仅 Go Cyan 一个强调色（亮色 `#007d9c`）；绿/琥珀仅作运行状态语义色
- 实心品牌底（按钮/执行键）必须用 `--brand-ink` 墨色文字保证 WCAG AA（暗色 `#062b33` 墨字，亮色白字）
- 禁止装饰性序号与编号徽章（01/02、T-XX、FEATURE 01）：标题即导航
- 装饰性状态点一律不用；仅 DAG 节点与任务表保留真实执行状态指示
- 动效尊重 `prefers-reduced-motion`；玻璃导航尊重 `prefers-reduced-transparency`
- 标题与副文案启用 `text-wrap: balance` 防孤字
