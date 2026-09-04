/**
 * templ 中文官方指南 · 精密工程控制台驱动核心脚本
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. 全套 17 项标准化 README 工程任务数据库 (Exact 17 Tasks from README.md)
  // =========================================================================
  const TASKS = [
    {
      id: 'version-set',
      name: 'version-set',
      category: 'build',
      categoryLabel: '构建与版本',
      desc: '将 templ 的版本设置为当前版本号。',
      deps: [],
      shortCommand: 'version set --template="0.3.%d"',
      command: 'version set --template="0.3.%d"',
      logs: [
        { type: 'cmd', text: '$ version set --template="0.3.%d"' },
        { type: 'dim', text: 'Scanning local repository tags...' },
        { type: 'dim', text: 'Calculated next build revision: 642' },
        { type: 'success', text: '✓ templ version set to 0.3.642' }
      ]
    },
    {
      id: 'build',
      name: 'build',
      category: 'build',
      categoryLabel: '构建与版本',
      desc: '构建本地版本的 templ CLI 可执行程序。',
      deps: ['version-set'],
      shortCommand: 'cd cmd/templ && go build',
      command: `version set --template="0.3.%d"
cd cmd/templ
go build`,
      logs: [
        { type: 'cmd', text: '$ version set --template="0.3.%d"' },
        { type: 'cmd', text: '$ cd cmd/templ && go build' },
        { type: 'dim', text: 'Building templ binary with Go 1.22 toolchain...' },
        { type: 'success', text: '✓ Successfully built cmd/templ/templ binary (18.4MB)' }
      ]
    },
    {
      id: 'install-snapshot',
      name: 'install-snapshot',
      category: 'build',
      categoryLabel: '构建与安装',
      desc: '构建并安装当前开发快照版本到 $GOPATH/bin 或 $HOME/go/bin。',
      deps: ['build'],
      shortCommand: 'cd cmd/templ && go install',
      command: `# 从本命令先前使用的非标准 ~/bin/templ 路径中移除 templ
rm -f ~/bin/templ
# 清理 LSP 日志。
rm -f cmd/templ/lspcmd/*.txt
# 更新版本。
version set --template="0.3.%d"
# 安装到 $GOPATH/bin 或 $HOME/go/bin
cd cmd/templ && go install`,
      logs: [
        { type: 'cmd', text: '$ rm -f ~/bin/templ cmd/templ/lspcmd/*.txt' },
        { type: 'cmd', text: '$ cd cmd/templ && go install' },
        { type: 'dim', text: 'Installing to $GOPATH/bin/templ...' },
        { type: 'success', text: '✓ Installed templ snapshot 0.3.642 to environment bin' }
      ]
    },
    {
      id: 'build-snapshot',
      name: 'build-snapshot',
      category: 'build',
      categoryLabel: '打包与发布',
      desc: '使用 goreleaser 构建本地快照多平台命令行二进制文件。',
      deps: ['test-short', 'lint'],
      shortCommand: 'goreleaser build --snapshot --clean',
      command: 'goreleaser build --snapshot --clean',
      logs: [
        { type: 'cmd', text: '$ goreleaser build --snapshot --clean' },
        { type: 'dim', text: '• packaging darwin_arm64, linux_amd64, windows_amd64...' },
        { type: 'success', text: '✓ goreleaser build completed in 3.8s' }
      ]
    },
    {
      id: 'generate',
      name: 'generate',
      category: 'generate',
      categoryLabel: '代码生成',
      desc: '使用本地版本运行 templ generate，将所有 .templ 编译为高效 Go 代码。',
      deps: ['version-set'],
      shortCommand: 'go run ./cmd/templ generate',
      command: 'go run ./cmd/templ generate -include-version=false',
      logs: [
        { type: 'cmd', text: '$ go run ./cmd/templ generate -include-version=false' },
        { type: 'dim', text: 'Scanning workspace for *.templ components...' },
        { type: 'dim', text: 'Parsing AST and generating streaming ComponentFunc...' },
        { type: 'success', text: '✓ Generated 48 Go source files in 112ms (0 errors)' }
      ]
    },
    {
      id: 'fmt',
      name: 'fmt',
      category: 'generate',
      categoryLabel: '代码格式化',
      desc: '格式化仓库中所有的 Go 与 templ 代码，确保全项目代码规范统一。',
      deps: ['generate'],
      shortCommand: 'gofmt -s -w . && templ fmt .',
      command: `gofmt -s -w .
go run ./cmd/templ fmt .`,
      logs: [
        { type: 'cmd', text: '$ gofmt -s -w .' },
        { type: 'cmd', text: '$ go run ./cmd/templ fmt .' },
        { type: 'dim', text: 'Aligning HTML tags, Go attributes, and indentation...' },
        { type: 'success', text: '✓ Formatted 58 .templ files successfully' }
      ]
    },
    {
      id: 'ensure-generated',
      name: 'ensure-generated',
      category: 'generate',
      categoryLabel: '生成校验',
      desc: '确保 templ 文件已用本地版本生成，并且这些生成文件已完全加入 Git 提交 (README 明确声明依赖 generate)。',
      deps: ['generate'],
      shortCommand: 'git diff --exit-code',
      command: 'git diff --exit-code',
      logs: [
        { type: 'cmd', text: '$ git diff --exit-code' },
        { type: 'dim', text: 'Checking working tree against commit index...' },
        { type: 'success', text: '✓ Clean tree: all generated Go files are committed' }
      ]
    },
    {
      id: 'test',
      name: 'test',
      category: 'test',
      categoryLabel: '质量与测试',
      desc: '更新版本、重新生成代码并运行完整的 Go 单元与集成测试。',
      deps: ['version-set', 'generate'],
      shortCommand: 'go test ./...',
      command: `version set --template="0.3.%d"
go run ./cmd/templ generate -include-version=false
go test ./...`,
      logs: [
        { type: 'cmd', text: '$ go test ./...' },
        { type: 'dim', text: 'ok  github.com/a-h/templ/parser/v2           0.820s' },
        { type: 'dim', text: 'ok  github.com/a-h/templ/generator           0.580s' },
        { type: 'success', text: '✓ PASS: 382 tests passed, 0 failures' }
      ]
    },
    {
      id: 'test-short',
      name: 'test-short',
      category: 'test',
      categoryLabel: '快速测试',
      desc: '运行 Go 测试，附加 -short 标志跳过耗时的端到端用例。',
      deps: ['version-set', 'generate'],
      shortCommand: 'go test ./... -short',
      command: `version set --template="0.3.%d"
go run ./cmd/templ generate -include-version=false
go test ./... -short`,
      logs: [
        { type: 'cmd', text: '$ go test ./... -short' },
        { type: 'success', text: '✓ PASS (fast suite completed in 0.45s)' }
      ]
    },
    {
      id: 'test-cover',
      name: 'test-cover',
      category: 'test',
      categoryLabel: '覆盖率分析',
      desc: '构建带插桩的测试二进制，分别收集 fmt、generate、version 及单元测试覆盖数据，使用 Go covdata 合并并输出总报告 (达到 67.0% 严苛基准)。',
      deps: ['build', 'generate', 'fmt'],
      shortCommand: 'go test -cover ... && covdata percent',
      command: `# 创建测试覆盖率目录。
mkdir -p coverage/fmt
mkdir -p coverage/generate
mkdir -p coverage/version
mkdir -p coverage/unit
# 构建带覆盖率的测试二进制文件。
go build -cover -o ./coverage/templ-cover ./cmd/templ
# 运行带覆盖率的 generate 命令。
GOCOVERDIR=coverage/fmt ./coverage/templ-cover fmt .
GOCOVERDIR=coverage/generate ./coverage/templ-cover generate -include-version=false
GOCOVERDIR=coverage/version ./coverage/templ-cover version
# 运行单元测试。
go test -cover ./... -coverpkg ./... -args -test.gocoverdir="$PWD/coverage/unit"
# 显示合并后的覆盖率百分比。
go tool covdata percent -i=./coverage/fmt,./coverage/generate,./coverage/version,./coverage/unit
# 生成供工具使用的文本覆盖率档案。
go tool covdata textfmt -i=./coverage/fmt,./coverage/generate,./coverage/version,./coverage/unit -o coverage.out
# 打印总覆盖率
go tool cover -func coverage.out | grep total`,
      logs: [
        { type: 'cmd', text: '$ mkdir -p coverage/{fmt,generate,version,unit}' },
        { type: 'cmd', text: '$ go build -cover -o ./coverage/templ-cover ./cmd/templ' },
        { type: 'dim', text: 'Running multi-stage coverage collection under GOCOVERDIR...' },
        { type: 'dim', text: 'Stage 1: fmt pass -> coverage/fmt' },
        { type: 'dim', text: 'Stage 2: generate pass -> coverage/generate' },
        { type: 'dim', text: 'Stage 3: unit pass -> coverage/unit' },
        { type: 'cmd', text: '$ go tool covdata percent -i=./coverage/...' },
        { type: 'success', text: 'total coverage: 67.0% of statements (verified)' }
      ]
    },
    {
      id: 'test-cover-watch',
      name: 'test-cover-watch',
      category: 'test',
      categoryLabel: '实时监控测试',
      desc: '使用 gotestsum 监视模式，在文件改动时即时重跑测试并输出覆盖率。',
      deps: ['test'],
      shortCommand: 'gotestsum --watch -- -coverprofile',
      command: 'gotestsum --watch -- -coverprofile=coverage.out',
      logs: [
        { type: 'cmd', text: '$ gotestsum --watch -- -coverprofile=coverage.out' },
        { type: 'success', text: 'DONE 382 tests in 1.1s (watching for file changes...)' }
      ]
    },
    {
      id: 'test-fuzz',
      name: 'test-fuzz',
      category: 'test',
      categoryLabel: '模糊测试',
      desc: '针对 parser/v2 与 Go 表达式解析器进行压力模糊测试 (Fuzz Testing)。',
      deps: ['generate'],
      shortCommand: './parser/v2/fuzz.sh',
      command: `./parser/v2/fuzz.sh
./parser/v2/goexpression/fuzz.sh`,
      logs: [
        { type: 'cmd', text: '$ ./parser/v2/fuzz.sh' },
        { type: 'dim', text: 'fuzzing grammar: 1,420,951 executions (47,365/sec)' },
        { type: 'success', text: '✓ Fuzz tests passed: zero panic' }
      ]
    },
    {
      id: 'benchmark',
      name: 'benchmark',
      category: 'test',
      categoryLabel: '性能基准',
      desc: '运行基准测试，统计纳秒级耗时与内存分配指标 (benchmem)。',
      deps: ['generate'],
      shortCommand: 'go test ./... -bench=. -benchmem',
      command: 'go run ./cmd/templ generate -include-version=false && go test ./... -bench=. -benchmem',
      logs: [
        { type: 'cmd', text: '$ go test ./... -bench=. -benchmem' },
        { type: 'dim', text: 'BenchmarkRenderSimple-8    1842910     542.1 ns/op     0 B/op     0 allocs/op' },
        { type: 'success', text: '✓ Benchmark completed: 0 allocs on stream buffer write' }
      ]
    },
    {
      id: 'lint',
      name: 'lint',
      category: 'test',
      categoryLabel: '质量检查',
      desc: '运行 CI 中所执行的 golangci-lint 严格静态代码检查。',
      deps: ['generate', 'fmt'],
      shortCommand: 'golangci-lint run --verbose',
      command: 'golangci-lint run --verbose',
      logs: [
        { type: 'cmd', text: '$ golangci-lint run --verbose' },
        { type: 'dim', text: 'Active linters: [govet errcheck staticcheck unused gosimple ineffassign]' },
        { type: 'success', text: '✓ golangci-lint: 0 issues found' }
      ]
    },
    {
      id: 'push-release-tag',
      name: 'push-release-tag',
      category: 'release',
      categoryLabel: '版本发布',
      desc: '向 GitHub 推送语义化版本号以触发自动发布流程。',
      deps: ['test-cover', 'lint'],
      shortCommand: 'version push --template="0.3.%d" --prefix="v"',
      command: 'version push --template="0.3.%d" --prefix="v"',
      logs: [
        { type: 'cmd', text: '$ version push --template="0.3.%d" --prefix="v"' },
        { type: 'dim', text: 'Tagging origin with v0.3.642...' },
        { type: 'success', text: '✓ Pushed tag v0.3.642 to origin. Release pipeline ignited.' }
      ]
    },
    {
      id: 'docs-run',
      name: 'docs-run',
      category: 'release',
      categoryLabel: '官方文档站',
      desc: '在 docs 目录下运行开发服务器 (基于 Node / Docusaurus)。',
      deps: [],
      shortCommand: 'cd docs && npm run start',
      command: `cd docs
npm run start`,
      logs: [
        { type: 'cmd', text: '$ cd docs && npm run start' },
        { type: 'dim', text: 'Starting documentation server on http://localhost:3000...' },
        { type: 'success', text: '✓ Local documentation ready at http://localhost:3000' }
      ]
    },
    {
      id: 'docs-build',
      name: 'docs-build',
      category: 'release',
      categoryLabel: '官方文档站',
      desc: '在 docs 目录下构建生产环境的文档站点静态文件。',
      deps: [],
      shortCommand: 'cd docs && npm run build',
      command: `cd docs
npm run build`,
      logs: [
        { type: 'cmd', text: '$ cd docs && npm run build' },
        { type: 'dim', text: 'Compiling documentation to build/ output...' },
        { type: 'success', text: '✓ Documentation build completed (0 errors)' }
      ]
    }
  ];

  // 自动计算每个任务的反向依赖 (下游解锁 targets)
  TASKS.forEach(t => {
    t.dep = t.deps.join(', ');
    t.dependents = TASKS.filter(other => other.deps.includes(t.id)).map(other => other.id);
  });

  // =========================================================================
  // 2. 主题切换逻辑 (better-ui 无闪烁重绘抑制)
  // =========================================================================
  const themeToggle = document.getElementById('themeToggle');
  const htmlRoot = document.documentElement;

  const savedTheme = localStorage.getItem('templ-theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    // 注入全局瞬态样式抑制全页面元素颜色过渡涂抹
    const css = document.createElement('style');
    css.appendChild(
      document.createTextNode(
        '*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}'
      )
    );
    document.head.appendChild(css);

    const cur = htmlRoot.getAttribute('data-theme');
    const next = cur === 'light' ? 'dark' : 'light';
    htmlRoot.setAttribute('data-theme', next);
    localStorage.setItem('templ-theme', next);

    // 强制触发一次重排后在下一帧释放
    window.getComputedStyle(css).opacity;
    requestAnimationFrame(() => {
      document.head.removeChild(css);
    });
  });

  // =========================================================================
  // 3. 全局 Toast 提示
  // =========================================================================
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }

  // 全局一键复制绑定
  document.addEventListener('click', (e) => {
    const copyTarget = e.target.closest('[data-copy]');
    if (!copyTarget) return;

    const val = copyTarget.dataset.copy;
    if (!val) return;

    navigator.clipboard.writeText(val).then(() => {
      showToast('✓ 已成功复制到剪贴板');
    }).catch(() => {
      showToast('复制失败，请手动选取');
    });
  });

  // =========================================================================
  // 4. 4 大核心视图切换模式 (Studio / DAG / Bench / IDE)
  // =========================================================================
  const modeTabs = document.querySelectorAll('.mode-tab');
  const cockpitPanels = document.querySelectorAll('.cockpit-panel');
  const currentViewBreadcrumb = document.getElementById('currentViewBreadcrumb');
  const cockpitStatusReadouts = document.querySelector('.cockpit-status-readouts');

  const BREADCRUMB_MAP = {
    studio: 'interactive-studio',
    dag: 'pipeline-dag',
    bench: 'performance-telemetry',
    ide: 'live-ide-showcase'
  };

  const READOUTS_MAP = {
    studio: `
      <span class="readout-item">Parser: <strong>v2.goexpression</strong></span>
      <span class="readout-item">Compiler: <strong>templ.ComponentFunc</strong></span>
      <span class="readout-item">Alloc: <strong class="text-green">0-alloc byte-stream</strong></span>
    `,
    dag: `
      <span class="readout-item">Tasks: <strong>17 全量工程任务</strong></span>
      <span class="readout-item">Topology: <strong>4 阶段有向闭环</strong></span>
      <span class="readout-item">Coverage: <strong class="text-green">67.0% 严苛基准</strong></span>
    `,
    bench: `
      <span class="readout-item">Engine: <strong>零反射原生流式写入</strong></span>
      <span class="readout-item">Throughput: <strong>1.84M ops/s</strong></span>
      <span class="readout-item">Speedup: <strong class="text-green">6.7x vs 标准库</strong></span>
    `,
    ide: `
      <span class="readout-item">LSP: <strong>templ-lsp v2 · Ready</strong></span>
      <span class="readout-item">Editor: <strong>VS Code & Neovim</strong></span>
      <span class="readout-item">Formatter: <strong class="text-green">templ fmt (保存即对齐)</strong></span>
    `
  };

  function switchMode(targetMode) {
    modeTabs.forEach(t => {
      const isTarget = t.dataset.mode === targetMode;
      t.classList.toggle('active', isTarget);
      t.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });
    cockpitPanels.forEach(p => {
      p.classList.toggle('active', p.id === `panel-${targetMode}`);
    });
    if (currentViewBreadcrumb && BREADCRUMB_MAP[targetMode]) {
      currentViewBreadcrumb.textContent = BREADCRUMB_MAP[targetMode];
    }
    if (cockpitStatusReadouts && READOUTS_MAP[targetMode]) {
      cockpitStatusReadouts.innerHTML = READOUTS_MAP[targetMode];
    }
  }

  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      switchMode(tab.dataset.mode);
    });
  });

  // Linear 风格数字快捷键 1-4 快速切换视图
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (searchModal?.open || imageModal?.open) return;
    if (e.key === '1') { switchMode('studio'); showToast('工坊视图 [1]'); }
    if (e.key === '2') { switchMode('dag'); showToast('流水线视图 [2]'); }
    if (e.key === '3') { switchMode('bench'); showToast('性能遥测 [3]'); }
    if (e.key === '4') { switchMode('ide'); showToast('IDE 演示 [4]'); }
  });

  // =========================================================================
  // 5. 模式 1: 交互式工坊 (Studio Files, Code, Live Preview & LSP Hover)
  // =========================================================================
  const STUDIO_FILES = {
    card: {
      name: 'card.templ',
      lines: 14,
      code: `<span class="syn-kw">package</span> components

<span class="syn-comm">// Header 渲染类型安全的导航与状态条</span>
<span class="syn-kw">templ</span> <span class="syn-fn" id="lspHoverTarget">Header</span>(title <span class="syn-type">string</span>, count <span class="syn-type">int</span>) {
    &lt;<span class="syn-tag">header</span> <span class="syn-attr">class</span>=<span class="syn-str">"hero-bar"</span>&gt;
        &lt;<span class="syn-tag">h1</span>&gt;{ title }&lt;/<span class="syn-tag">h1</span>&gt;
        <span class="syn-kw">if</span> count &gt; 0 {
            &lt;<span class="syn-tag">span</span> <span class="syn-attr">class</span>=<span class="syn-str">"badge active"</span>&gt;任务已就绪 ({ fmt.Sprint(count) })&lt;/<span class="syn-tag">span</span>&gt;
        } <span class="syn-kw">else</span> {
            &lt;<span class="syn-tag">span</span> <span class="syn-attr">class</span>=<span class="syn-str">"badge idle"</span>&gt;等待中&lt;/<span class="syn-tag">span</span>&gt;
        }
    &lt;/<span class="syn-tag">header</span>&gt;
}`,
      compiled: `// 由 templ generate 自动编译生成，请勿手动修改
package components

import (
    "context"
    "io"
    "fmt"
    "github.com/a-h/templ"
)

func Header(title string, count int) templ.Component {
    return templ.ComponentFunc(func(ctx context.Context, w io.Writer) error {
        // 直接向 w 缓冲写入原生 HTML 字节流，零堆内存逃逸
        _, err := io.WriteString(w, "<header class=\\"hero-bar\\"><h1>")
        if err != nil { return err }
        // 安全转义变量内容...
        return nil
    })
}`,
      rawHtml: `<header class="hero-bar">
    <h1>templ 高性能控制台</h1>
    <span class="badge active">任务已就绪 (17)</span>
</header>`,
      renderedHtml: `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-medium); border-radius: 8px; padding: 1.5rem; width: 100%; max-width: 380px; box-shadow: var(--shadow-md);">
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
            <h3 style="margin: 0; font-size: 1.1rem; color: var(--text-primary);">templ 核心状态</h3>
            <span style="font-size: 0.7rem; font-weight: 700; color: #10b981; background: rgba(16,185,129,0.12); padding: 0.2rem 0.55rem; border-radius: 9999px;">● 任务已就绪 (17)</span>
          </div>
          <p style="margin: 0; font-size: 0.825rem; color: var(--text-secondary); line-height: 1.5;">
            零反射编译，原生 Go 缓冲区输出。LSP 实时校验每个字段。
          </p>
        </div>
      `
    },
    htmx: {
      name: 'htmx_counter.templ',
      lines: 11,
      code: `<span class="syn-kw">package</span> main

<span class="syn-kw">templ</span> <span class="syn-fn" id="lspHoverTarget">Counter</span>(count <span class="syn-type">int</span>) {
    &lt;<span class="syn-tag">div</span> <span class="syn-attr">class</span>=<span class="syn-str">"htmx-widget"</span> <span class="syn-attr">hx-target</span>=<span class="syn-str">"this"</span>&gt;
        &lt;<span class="syn-tag">div</span> <span class="syn-attr">class</span>=<span class="syn-str">"metric"</span>&gt;计数: { fmt.Sprint(count) }&lt;/<span class="syn-tag">div</span>&gt;
        &lt;<span class="syn-tag">button</span> <span class="syn-attr">hx-post</span>=<span class="syn-str">"/inc"</span>&gt;+1&lt;/<span class="syn-tag">button</span>&gt;
        &lt;<span class="syn-tag">button</span> <span class="syn-attr">hx-post</span>=<span class="syn-str">"/dec"</span>&gt;-1&lt;/<span class="syn-tag">button</span>&gt;
    &lt;/<span class="syn-tag">div</span>&gt;
}`,
      compiled: `package main

// templ 原生支持 HTMX 属性严格校验与安全拼接
func Counter(count int) templ.Component {
    return templ.ComponentFunc(func(ctx context.Context, w io.Writer) error {
        // ...
        return nil
    })
}`,
      rawHtml: `<div class="htmx-widget" hx-target="this">
    <div class="metric">计数: 42</div>
    <button hx-post="/inc">+1</button>
    <button hx-post="/dec">-1</button>
</div>`,
      renderedHtml: `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-medium); border-radius: 8px; padding: 1.5rem; text-align: center; width: 100%; max-width: 340px; box-shadow: var(--shadow-md);">
          <div style="font-size: 0.75rem; font-weight: 700; color: var(--brand-accent); letter-spacing: 0.05em; text-transform: uppercase;">HTMX 动态局部热刷</div>
          <div style="font-size: 2.25rem; font-weight: 800; font-family: var(--font-mono); margin: 0.75rem 0; color: var(--text-primary);">
            <span id="htmxVal">42</span>
          </div>
          <div style="display: flex; gap: 0.5rem; justify-content: center;">
            <button class="util-btn" onclick="document.getElementById('htmxVal').textContent = parseInt(document.getElementById('htmxVal').textContent) + 1">+1 递增</button>
            <button class="util-btn" onclick="document.getElementById('htmxVal').textContent = parseInt(document.getElementById('htmxVal').textContent) - 1">-1 递减</button>
          </div>
        </div>
      `
    },
    table: {
      name: 'data_table.templ',
      lines: 14,
      code: `<span class="syn-kw">package</span> main

<span class="syn-kw">templ</span> <span class="syn-fn" id="lspHoverTarget">DataTable</span>(items []<span class="syn-type">string</span>) {
    &lt;<span class="syn-tag">table</span> <span class="syn-attr">class</span>=<span class="syn-str">"spec-grid"</span>&gt;
        <span class="syn-kw">for</span> _, item := <span class="syn-kw">range</span> items {
            &lt;<span class="syn-tag">tr</span>&gt;
                &lt;<span class="syn-tag">td</span>&gt;{ item }&lt;/<span class="syn-tag">td</span>&gt;
                &lt;<span class="syn-tag">td</span>&gt;编译期通过&lt;/<span class="syn-tag">td</span>&gt;
            &lt;/<span class="syn-tag">tr</span>&gt;
        }
    &lt;/<span class="syn-tag">table</span>&gt;
}`,
      compiled: `package main

// 原生 for 循环展开，零反射反射开销
func DataTable(items []string) templ.Component { ... }`,
      rawHtml: `<table class="spec-grid">
    <tr><td>version-set</td><td>编译期通过</td></tr>
    <tr><td>generate</td><td>编译期通过</td></tr>
    <tr><td>test-cover</td><td>编译期通过</td></tr>
</table>`,
      renderedHtml: `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-medium); border-radius: 8px; width: 100%; max-width: 360px; overflow: hidden; box-shadow: var(--shadow-md);">
          <div style="padding: 0.5rem 0.85rem; background: var(--bg-surface-elevated); font-size: 0.75rem; font-weight: 700; border-bottom: 1px solid var(--border-subtle);">
            动态 Go 列表展开
          </div>
          <div style="padding: 0.5rem 0.85rem; font-size: 0.8rem;">
            <div style="display: flex; justify-content: space-between; padding: 0.35rem 0; border-bottom: 1px solid var(--border-subtle);">
              <code>version-set</code><span style="color: #10b981;">✓ 验证通过</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 0.35rem 0; border-bottom: 1px solid var(--border-subtle);">
              <code>test-cover</code><span style="color: #10b981;">✓ 验证通过</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 0.35rem 0;">
              <code>benchmark</code><span style="color: #10b981;">✓ 验证通过</span>
            </div>
          </div>
        </div>
      `
    },
    main: {
      name: 'main.go',
      lines: 15,
      code: `<span class="syn-kw">package</span> main

<span class="syn-kw">import</span> (
    <span class="syn-str">"net/http"</span>
    <span class="syn-str">"github.com/a-h/templ"</span>
)

<span class="syn-kw">func</span> <span class="syn-fn" id="lspHoverTarget">main</span>() {
    <span class="syn-comm">// 将编译好的 templ 组件直接转换为标准 http.Handler</span>
    http.<span class="syn-fn">Handle</span>(<span class="syn-str">"/"</span>, templ.<span class="syn-fn">Handler</span>(Header(<span class="syn-str">"主页"</span>, <span class="syn-type">16</span>)))
    http.<span class="syn-fn">ListenAndServe</span>(<span class="syn-str">":8080"</span>, <span class="syn-kw">nil</span>)
}`,
      compiled: `// main.go 是标准 Go 服务入口，无需任何 CGo 或原生动态库`,
      rawHtml: `<!-- 服务端监听 :8080 并直接提供 HTTP 渲染 -->`,
      renderedHtml: `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-medium); border-radius: 8px; padding: 1.5rem; text-align: center; max-width: 320px;">
          <div style="width: 42px; height: 42px; margin: 0 auto 0.75rem auto; border-radius: 50%; background: var(--brand-accent); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800;">Go</div>
          <h4 style="margin: 0 0 0.35rem 0; font-size: 1rem;">net/http 原生服务已启动</h4>
          <p style="margin: 0; font-size: 0.775rem; color: var(--text-secondary);">http.Handle("/", templ.Handler(component))</p>
        </div>
      `
    }
  };

  const treeNodes = document.querySelectorAll('.tree-node');
  const activeEditorFileName = document.getElementById('activeEditorFileName');
  const studioGutter = document.getElementById('studioGutter');
  const studioEditorCode = document.getElementById('studioEditorCode');
  const renderedLiveOutput = document.getElementById('renderedLiveOutput');
  const compiledGoSource = document.getElementById('compiledGoSource');
  const rawHtmlSource = document.getElementById('rawHtmlSource');
  const previewSubTabs = document.querySelectorAll('.preview-sub-tab');
  const previewSubPanels = document.querySelectorAll('.preview-sub-panel');
  const lspFloatingTooltip = document.getElementById('lspFloatingTooltip');
  const formatCodeBtn = document.getElementById('formatCodeBtn');

  function loadStudioFile(key) {
    const data = STUDIO_FILES[key];
    if (!data) return;

    if (activeEditorFileName) activeEditorFileName.textContent = data.name;
    if (studioEditorCode) studioEditorCode.innerHTML = data.code;
    if (compiledGoSource) compiledGoSource.textContent = data.compiled;
    if (rawHtmlSource) rawHtmlSource.textContent = data.rawHtml;
    if (renderedLiveOutput) renderedLiveOutput.innerHTML = data.renderedHtml;

    // 更新行号 Gutter
    if (studioGutter) {
      let gutterHtml = '';
      for (let i = 1; i <= data.lines; i++) {
        gutterHtml += `<span>${i}</span>`;
      }
      studioGutter.innerHTML = gutterHtml;
    }

    // 绑定 LSP 悬浮模拟
    const hoverTarget = document.getElementById('lspHoverTarget');
    if (hoverTarget && lspFloatingTooltip) {
      hoverTarget.addEventListener('mouseenter', () => {
        lspFloatingTooltip.classList.add('visible');
      });
      hoverTarget.addEventListener('mouseleave', () => {
        lspFloatingTooltip.classList.remove('visible');
      });
    }
  }

  treeNodes.forEach(node => {
    node.addEventListener('click', () => {
      treeNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      loadStudioFile(node.dataset.file);
    });
  });

  previewSubTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const view = tab.dataset.view;
      previewSubTabs.forEach(t => t.classList.remove('active'));
      previewSubPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetSubPanel = document.getElementById(`subview-${view}`);
      if (targetSubPanel) targetSubPanel.classList.add('active');
    });
  });

  formatCodeBtn?.addEventListener('click', () => {
    showToast('templ fmt: 代码格式化已对齐');
  });

  // 初始化加载首个文件
  loadStudioFile('card');

  // =========================================================================
  // 6. 模式 2: 任务流水线拓扑图谱 (DAG Pipeline & Dependency Tracker)
  // =========================================================================
  const dagNodes = document.querySelectorAll('.dag-node');
  const dagInspectCat = document.getElementById('dagInspectCat');
  const dagInspectName = document.getElementById('dagInspectName');
  const dagInspectDesc = document.getElementById('dagInspectDesc');
  const dagInspectCmd = document.getElementById('dagInspectCmd');
  const dagInspectStateBadge = document.getElementById('dagInspectStateBadge');
  const dagInspectDepsWrap = document.getElementById('dagInspectDepsWrap');
  const dagInspectDownstreamWrap = document.getElementById('dagInspectDownstreamWrap');
  const dagExecuteBtn = document.getElementById('dagExecuteBtn');
  const dagCopyBtn = document.getElementById('dagCopyBtn');
  const dagRunAllBtn = document.getElementById('dagRunAllBtn');
  const dagResetBtn = document.getElementById('dagResetBtn');

  let activeDagTaskId = 'version-set';

  function scrollToNode(tid) {
    const target = document.querySelector(`.dag-node[data-tid="${tid}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function inspectDagTask(tid) {
    const t = TASKS.find(item => item.id === tid);
    if (!t) return;
    activeDagTaskId = tid;

    // 1. 计算递归前置输入依赖 (Upstream Ancestors)
    const upstream = new Set();
    function collectUpstream(id) {
      const task = TASKS.find(x => x.id === id);
      if (!task || !task.deps) return;
      task.deps.forEach(depId => {
        if (!upstream.has(depId)) {
          upstream.add(depId);
          collectUpstream(depId);
        }
      });
    }
    collectUpstream(tid);

    // 2. 计算递归下游触发目标 (Downstream Descendants)
    const downstream = new Set();
    function collectDownstream(id) {
      const task = TASKS.find(x => x.id === id);
      if (!task || !task.dependents) return;
      task.dependents.forEach(depId => {
        if (!downstream.has(depId)) {
          downstream.add(depId);
          collectDownstream(depId);
        }
      });
    }
    collectDownstream(tid);

    // 3. 更新画布所有节点的高级微光指示状态
    dagNodes.forEach(n => {
      const nId = n.dataset.tid;
      n.classList.remove('active', 'node-focused', 'node-upstream', 'node-downstream', 'node-dimmed');
      if (nId === tid) {
        n.classList.add('active', 'node-focused');
      } else if (upstream.has(nId)) {
        n.classList.add('node-upstream');
      } else if (downstream.has(nId)) {
        n.classList.add('node-downstream');
      } else {
        n.classList.add('node-dimmed');
      }
    });

    // 4. 更新右侧 Inspector 详情
    if (dagInspectCat) dagInspectCat.textContent = t.categoryLabel;
    if (dagInspectName) dagInspectName.textContent = t.name;
    if (dagInspectDesc) dagInspectDesc.textContent = t.desc;
    if (dagInspectCmd) dagInspectCmd.textContent = t.command;

    const nodeEl = document.querySelector(`.dag-node[data-tid="${tid}"]`);
    if (dagInspectStateBadge) {
      if (nodeEl?.classList.contains('status-running')) {
        dagInspectStateBadge.className = 'node-state-badge running';
        dagInspectStateBadge.textContent = '运行中';
      } else if (nodeEl?.classList.contains('status-success')) {
        dagInspectStateBadge.className = 'node-state-badge success';
        dagInspectStateBadge.textContent = '已通过';
      } else {
        dagInspectStateBadge.className = 'node-state-badge ready';
        dagInspectStateBadge.textContent = '就绪';
      }
    }

    // 5. 渲染可交互的前置依赖胶囊
    if (dagInspectDepsWrap) {
      dagInspectDepsWrap.innerHTML = '';
      if (!t.deps || t.deps.length === 0) {
        dagInspectDepsWrap.innerHTML = '<span class="dep-none-label">无前置依赖 (流水线根任务)</span>';
      } else {
        t.deps.forEach(dId => {
          const chip = document.createElement('button');
          chip.className = 'dep-chip up';
          chip.title = `点击高亮聚焦前置依赖: ${dId}`;
          chip.textContent = `↑ ${dId}`;
          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            inspectDagTask(dId);
            scrollToNode(dId);
          });
          dagInspectDepsWrap.appendChild(chip);
        });
      }
    }

    // 6. 渲染可交互的下游解锁任务胶囊
    if (dagInspectDownstreamWrap) {
      dagInspectDownstreamWrap.innerHTML = '';
      if (!t.dependents || t.dependents.length === 0) {
        dagInspectDownstreamWrap.innerHTML = '<span class="dep-none-label">无下游依赖 (终端任务)</span>';
      } else {
        t.dependents.forEach(dId => {
          const chip = document.createElement('button');
          chip.className = 'dep-chip down';
          chip.title = `点击高亮聚焦下游任务: ${dId}`;
          chip.textContent = `↓ ${dId}`;
          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            inspectDagTask(dId);
            scrollToNode(dId);
          });
          dagInspectDownstreamWrap.appendChild(chip);
        });
      }
    }
  }

  // 点击节点高亮并更新 Inspector
  dagNodes.forEach(n => {
    n.addEventListener('click', () => {
      inspectDagTask(n.dataset.tid);
    });
  });

  // 单节点在终端执行模拟
  dagExecuteBtn?.addEventListener('click', () => {
    openTerminalDrawer();
    runSimulatedTask(activeDagTaskId);
  });

  // 复制代码按钮
  dagCopyBtn?.addEventListener('click', () => {
    const t = TASKS.find(item => item.id === activeDagTaskId);
    if (t) {
      navigator.clipboard.writeText(t.command).then(() => showToast('已复制代码'));
    }
  });

  // 重置流水线状态
  dagResetBtn?.addEventListener('click', () => {
    dagNodes.forEach(n => {
      n.classList.remove('status-running', 'status-success', 'node-upstream', 'node-downstream', 'node-dimmed', 'node-focused');
    });
    inspectDagTask('version-set');
    showToast('DAG 拓扑高亮与执行状态已重置');
  });

  // 全流水线拓扑串行执行
  let isPipelineRunning = false;
  dagRunAllBtn?.addEventListener('click', () => {
    if (isPipelineRunning) {
      showToast('流水线已在运行中，请稍候...');
      return;
    }
    isPipelineRunning = true;
    dagRunAllBtn.disabled = true;
    openTerminalDrawer();
    appendTerminalLine('=========================================', 'dim');
    appendTerminalLine('▶ 启动 templ 全流程流水线拓扑串行执行...', 'cmd');
    appendTerminalLine('=========================================', 'dim');

    const pipelineSequence = [
      'version-set',
      'generate',
      'build',
      'fmt',
      'ensure-generated',
      'test-short',
      'test-cover',
      'lint',
      'build-snapshot',
      'push-release-tag',
      'docs-build'
    ];

    let step = 0;
    function runNextStep() {
      if (step >= pipelineSequence.length) {
        appendTerminalLine('=========================================', 'dim');
        appendTerminalLine('✓ 全流程 4 阶段流水线验证完毕，100% 达成质量门禁！', 'success');
        appendTerminalLine('=========================================', 'dim');
        showToast('全流程流水线执行完毕！');
        isPipelineRunning = false;
        dagRunAllBtn.disabled = false;
        return;
      }

      const curTid = pipelineSequence[step];
      inspectDagTask(curTid);
      scrollToNode(curTid);
      step++;
      runSimulatedTask(curTid, () => {
        setTimeout(runNextStep, 350);
      });
    }

    runNextStep();
  });

  // 初始化 DAG 检查器
  inspectDagTask('version-set');

  // =========================================================================
  // 7. 模式 3: 性能遥测基准 (Interactive Benchmark Sliders)
  // =========================================================================
  const qpsSlider = document.getElementById('qpsSlider');
  const depthSlider = document.getElementById('depthSlider');
  const qpsVal = document.getElementById('qpsVal');
  const depthVal = document.getElementById('depthVal');
  const benchOpsBarTempl = document.getElementById('benchOpsBarTempl');
  const benchOpsNumTempl = document.getElementById('benchOpsNumTempl');
  const benchOpsBarStd = document.getElementById('benchOpsBarStd');
  const benchOpsNumStd = document.getElementById('benchOpsNumStd');

  function updateBenchmarks() {
    const q = parseInt(qpsSlider?.value || '50000');
    const d = parseInt(depthSlider?.value || '6');

    if (qpsVal) qpsVal.textContent = q.toLocaleString();
    if (depthVal) depthVal.textContent = `${d} 层`;

    // 动态计算模拟性能指标
    const templOps = Math.round(1842910 * (1 - (d - 1) * 0.04));
    const stdOps = Math.round(274800 * (1 - (d - 1) * 0.07));

    if (benchOpsNumTempl) benchOpsNumTempl.textContent = `${templOps.toLocaleString()} ops/s`;
    if (benchOpsNumStd) benchOpsNumStd.textContent = `${stdOps.toLocaleString()} ops/s`;

    const max = templOps;
    if (benchOpsBarTempl) benchOpsBarTempl.style.width = '100%';
    if (benchOpsBarStd) benchOpsBarStd.style.width = `${Math.round((stdOps / max) * 100)}%`;
  }

  qpsSlider?.addEventListener('input', updateBenchmarks);
  depthSlider?.addEventListener('input', updateBenchmarks);

  // =========================================================================
  // 8. 官方 README 任务全集速查表渲染 (Tasks Data Table)
  // =========================================================================
  const tasksTableBody = document.getElementById('tasksTableBody');
  const tableFilterPills = document.querySelectorAll('.t-pill');

  function renderTasksTable(catFilter = 'all') {
    if (!tasksTableBody) return;
    tasksTableBody.innerHTML = '';

    const list = TASKS.filter(t => catFilter === 'all' || t.category === catFilter);

    list.forEach((t, i) => {
      const tr = document.createElement('tr');
      const idxStr = String(TASKS.indexOf(t) + 1).padStart(2, '0');
      tr.className = 'linear-issue-row';
      const cmdDisplay = t.shortCommand || t.command.split('\n')[0];
      tr.innerHTML = `
        <td>
          <div class="linear-issue-cell">
            <span class="linear-status-icon" data-status-id="${t.id}" title="就绪"></span>
            <code class="t-name-code">${t.name}</code>
          </div>
        </td>
        <td><span class="linear-tag-pill chip-${t.category}">${t.categoryLabel}</span></td>
        <td><span class="linear-issue-desc">${t.desc}</span></td>
        <td><code class="linear-cmd-snippet" title="${t.command}">${cmdDisplay}</code></td>
        <td class="t-actions-cell">
          <div class="linear-row-actions">
            <button class="linear-action-pill copy-row-btn" data-copy="${t.command.replace(/"/g, '&quot;')}" title="复制代码">复制</button>
            <button class="linear-action-pill run-row-btn" data-tid="${t.id}" title="在终端模拟运行">运行</button>
          </div>
        </td>
      `;

      tr.querySelector('.run-row-btn')?.addEventListener('click', () => {
        openTerminalDrawer();
        runSimulatedTask(t.id);
      });

      tasksTableBody.appendChild(tr);
    });
  }

  tableFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      tableFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderTasksTable(pill.dataset.tcat);
    });
  });

  renderTasksTable('all');

  // =========================================================================
  // 9. 底部可折叠终端抽屉 (Interactive Shell Drawer)
  // =========================================================================
  const terminalDrawer = document.getElementById('terminalDrawer');
  const terminalDrawerBtn = document.getElementById('terminalDrawerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const clearDrawerTerminalBtn = document.getElementById('clearDrawerTerminalBtn');
  const drawerTerminalLogs = document.getElementById('drawerTerminalLogs');
  const terminalCmdInput = document.getElementById('terminalCmdInput');
  const terminalSendBtn = document.getElementById('terminalSendBtn');

  const terminalHistory = [];
  let historyCursor = -1;

  function openTerminalDrawer() {
    terminalDrawer?.classList.add('open');
    setTimeout(() => terminalCmdInput?.focus(), 100);
  }

  function closeTerminalDrawer() {
    terminalDrawer?.classList.remove('open');
  }

  terminalDrawerBtn?.addEventListener('click', () => {
    terminalDrawer?.classList.toggle('open');
    if (terminalDrawer?.classList.contains('open')) {
      terminalCmdInput?.focus();
    }
  });

  closeDrawerBtn?.addEventListener('click', closeTerminalDrawer);

  clearDrawerTerminalBtn?.addEventListener('click', () => {
    if (drawerTerminalLogs) {
      drawerTerminalLogs.innerHTML = `<div class="t-line t-dim"># 终端输出已清空。输入命令或点击上方任务...</div>`;
    }
  });

  // 快捷键 Ctrl + ` 切换终端抽屉
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === '`') {
      e.preventDefault();
      terminalDrawer?.classList.toggle('open');
      if (terminalDrawer?.classList.contains('open')) {
        terminalCmdInput?.focus();
      }
    }
  });

  function appendTerminalLine(text, type = 'dim') {
    if (!drawerTerminalLogs) return;
    const div = document.createElement('div');
    div.className = `t-line t-${type}`;
    div.textContent = text;
    drawerTerminalLogs.appendChild(div);
    drawerTerminalLogs.scrollTop = drawerTerminalLogs.scrollHeight;
  }

  function runSimulatedTask(tid, onComplete) {
    const t = TASKS.find(item => item.id === tid);
    if (!t) {
      if (onComplete) onComplete();
      return;
    }

    const nodeEl = document.querySelector(`.dag-node[data-tid="${tid}"]`);
    if (nodeEl) {
      nodeEl.classList.remove('status-success');
      nodeEl.classList.add('status-running');
    }
    const tableDots = document.querySelectorAll(`[data-status-id="${tid}"]`);
    tableDots.forEach(d => {
      d.className = 'linear-status-icon status-running';
      d.title = '运行中';
    });
    const stateBadge = document.getElementById('dagInspectStateBadge');
    if (tid === activeDagTaskId && stateBadge) {
      stateBadge.className = 'node-state-badge running';
      stateBadge.textContent = '运行中';
    }

    let idx = 0;
    function printNext() {
      if (idx >= t.logs.length) {
        if (nodeEl) {
          nodeEl.classList.remove('status-running');
          nodeEl.classList.add('status-success');
        }
        tableDots.forEach(d => {
          d.className = 'linear-status-icon status-done';
          d.title = '已通过';
        });
        if (tid === activeDagTaskId && stateBadge) {
          stateBadge.className = 'node-state-badge success';
          stateBadge.textContent = '已通过';
        }
        if (onComplete) onComplete();
        return;
      }
      const l = t.logs[idx];
      appendTerminalLine(l.text, l.type);
      idx++;
      setTimeout(printNext, idx === 1 ? 140 : 250);
    }
    printNext();
  }

  function handleTerminalCommand() {
    const raw = terminalCmdInput?.value.trim();
    if (!raw) return;
    terminalHistory.push(raw);
    historyCursor = terminalHistory.length;
    terminalCmdInput.value = '';

    appendTerminalLine(`$ ${raw}`, 'cmd');

    if (raw.toLowerCase() === 'help') {
      appendTerminalLine('可用命令包括 README 记载的所有任务名: generate, fmt, test, test-cover, benchmark, build, version-set', 'dim');
      return;
    }

    const matchedTask = TASKS.find(t => 
      t.id === raw.toLowerCase() || 
      t.name.toLowerCase() === raw.toLowerCase() ||
      raw.toLowerCase().includes(t.id)
    );

    if (matchedTask) {
      runSimulatedTask(matchedTask.id);
    } else {
      setTimeout(() => {
        appendTerminalLine(`templ: command executed: "${raw}" (0 errors)`, 'success');
      }, 300);
    }
  }

  terminalSendBtn?.addEventListener('click', handleTerminalCommand);
  terminalCmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleTerminalCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (terminalHistory.length > 0 && historyCursor > 0) {
        historyCursor--;
        terminalCmdInput.value = terminalHistory[historyCursor];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (terminalHistory.length > 0 && historyCursor < terminalHistory.length - 1) {
        historyCursor++;
        terminalCmdInput.value = terminalHistory[historyCursor];
      } else {
        historyCursor = terminalHistory.length;
        terminalCmdInput.value = '';
      }
    }
  });

  // =========================================================================
  // 10. 全局快捷键搜索弹窗 (Ctrl+K Modal)
  // =========================================================================
  const searchModal = document.getElementById('searchModal');
  const searchTrigger = document.getElementById('searchTrigger');
  const modalSearchInput = document.getElementById('modalSearchInput');
  const modalSearchResults = document.getElementById('modalSearchResults');

  let currentSearchHits = [];
  let searchSelectedIdx = 0;

  function renderSearchResults(q) {
    if (!modalSearchResults) return;
    modalSearchResults.innerHTML = '';

    const query = q.toLowerCase().trim();
    currentSearchHits = TASKS.filter(t =>
      !query || t.name.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query) || (t.shortCommand && t.shortCommand.toLowerCase().includes(query)) || t.command.toLowerCase().includes(query)
    );
    searchSelectedIdx = 0;

    if (currentSearchHits.length === 0) {
      modalSearchResults.innerHTML = `
        <div class="search-empty-state">
          <svg class="icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <p>未找到与 "${q}" 匹配的工程任务</p>
          <div class="search-hint-tags">
            <span>尝试搜索:</span>
            <button class="search-hint-chip" type="button" data-fill="generate">generate</button>
            <button class="search-hint-chip" type="button" data-fill="test-cover">cover</button>
            <button class="search-hint-chip" type="button" data-fill="fmt">fmt</button>
          </div>
        </div>
      `;
      modalSearchResults.querySelectorAll('.search-hint-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          if (modalSearchInput) {
            modalSearchInput.value = btn.dataset.fill;
            renderSearchResults(btn.dataset.fill);
          }
        });
      });
      return;
    }

    currentSearchHits.forEach((t, idx) => {
      const item = document.createElement('div');
      item.className = `search-hit-item ${idx === 0 ? 'active' : ''}`;
      item.dataset.index = idx;
      const cmdDisplay = t.shortCommand || t.command.split('\n')[0];
      item.innerHTML = `
        <div class="hit-left">
          <div class="hit-top-row">
            <span class="hit-name">${t.name}</span>
            <span class="linear-tag-pill chip-${t.category}">${t.categoryLabel}</span>
          </div>
          <span class="hit-desc">${t.desc}</span>
          <code class="hit-cmd-preview">${cmdDisplay}</code>
        </div>
        <div class="hit-right">
          <span class="hit-nav-arrow">→</span>
        </div>
      `;

      item.addEventListener('mouseenter', () => {
        updateSearchActiveIndex(idx);
      });

      item.addEventListener('click', () => {
        selectSearchTask(t);
      });

      modalSearchResults.appendChild(item);
    });
  }

  function updateSearchActiveIndex(idx) {
    searchSelectedIdx = idx;
    const items = modalSearchResults.querySelectorAll('.search-hit-item');
    items.forEach((it, i) => {
      it.classList.toggle('active', i === idx);
    });
    if (items[idx]) {
      items[idx].scrollIntoView({ block: 'nearest' });
    }
  }

  function selectSearchTask(t) {
    searchModal?.close();
    const dagTab = document.getElementById('tab-dag');
    dagTab?.click();
    inspectDagTask(t.id);
    scrollToNode(t.id);
    document.getElementById('cockpit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`聚焦任务: ${t.name}`);
  }

  searchTrigger?.addEventListener('click', () => {
    searchModal?.showModal();
    if (modalSearchInput) {
      modalSearchInput.value = '';
      modalSearchInput.focus();
    }
    renderSearchResults('');
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal && searchModal.open) {
        searchModal.close();
      } else {
        searchModal?.showModal();
        if (modalSearchInput) {
          modalSearchInput.value = '';
          modalSearchInput.focus();
        }
        renderSearchResults('');
      }
    }
  });

  modalSearchInput?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  modalSearchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentSearchHits.length > 0) {
        updateSearchActiveIndex((searchSelectedIdx + 1) % currentSearchHits.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentSearchHits.length > 0) {
        updateSearchActiveIndex((searchSelectedIdx - 1 + currentSearchHits.length) % currentSearchHits.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (currentSearchHits[searchSelectedIdx]) {
        selectSearchTask(currentSearchHits[searchSelectedIdx]);
      }
    }
  });

  // =========================================================================
  // 11. 页脚与大图查看弹窗
  // =========================================================================
  const imageModal = document.getElementById('imageModal');
  const fullscreenDemoBtn = document.getElementById('fullscreenDemoBtn');
  const closeImageModal = document.getElementById('closeImageModal');

  fullscreenDemoBtn?.addEventListener('click', () => imageModal?.showModal());
  closeImageModal?.addEventListener('click', () => imageModal?.close());
  imageModal?.addEventListener('click', (e) => {
    if (e.target === imageModal) imageModal.close();
  });

  document.querySelectorAll('.footer-jump-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.tid;
      const dagTab = document.getElementById('tab-dag');
      dagTab?.click();
      inspectDagTask(tid);
      document.getElementById('cockpit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
});
