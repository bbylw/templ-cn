# Design System

<!-- impeccable:design-schema 1 -->

## World Thesis
为 Go 模板语言 `templ` 打造的高性能工程师工作台与中文全景指南。拒绝通俗套壳的泛泛宣传，以严谨、深邃、高密度的现代开发者体验 (Developer Experience) 为基石，将 README 中的所有工程命令和开发流转转化为触手可及的交互控制台。

## Color Palette
- Theme: **Dark only**（2026-09-04 明确：全站固定暗色，无浅色主题与切换按钮）
- `--bg-app`: `#08090A` (Deep navy void)
- `--bg-surface`: `#101116` (Subtle elevated surface)
- `--bg-surface-hover`: `#1C1E2B`
- `--border-subtle`: `rgba(255, 255, 255, 0.06)`
- `--border-strong`: `rgba(255, 255, 255, 0.18)`
- `--text-primary`: `#F8FAFC` (High contrast >= 12:1)
- `--text-secondary`: `#8A8F98`
- `--text-muted`: `#62666D`
- `--brand-blue`: `#00ADD8` (Official Go Cyan)
- `--brand-ink`: `#062B33` (墨色，实心青底上的文字，保证 AA 对比)
- `--accent-green`: `#30D158` (Success / compiled / tests passed)
- `--accent-amber`: `#FF9F0A` (Flags / watch mode / warnings)
- `--code-bg`: `#07080B`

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
- 品牌色一致性：全站仅 Go Cyan `#00add8` 一个强调色；绿/琥珀仅作运行状态语义色
- 实心品牌底（按钮/执行键）必须用 `--brand-ink` 墨色文字保证 WCAG AA（`#062b33` 墨字）
- 禁止装饰性序号与编号徽章（01/02、T-XX、FEATURE 01）：标题即导航
- 装饰性状态点一律不用；仅 DAG 节点与任务表保留真实执行状态指示
- 动效尊重 `prefers-reduced-motion`；玻璃导航尊重 `prefers-reduced-transparency`
- 标题与副文案启用 `text-wrap: balance` 防孤字
