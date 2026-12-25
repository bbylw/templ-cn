export interface TaskCategory {
  id: string;
  label: string;
  caption: string;
}

export interface Task {
  id: string;
  name: string;
  desc: string;
  cat: string;
  commands: string[];
  meta?: string[];
}

export const categories: TaskCategory[] = [
  { id: 'build', label: '构建', caption: '本地编译、安装与代码生成' },
  { id: 'test', label: '测试', caption: '单元测试、覆盖率、模糊测试与基准' },
  { id: 'quality', label: '质量', caption: '格式化、静态检查与依赖维护' },
  { id: 'release', label: '发布', caption: '打标签并触发发布流水线' },
  { id: 'docs', label: '文档', caption: '开发与构建 templ.guide' },
];

export const tasks: Task[] = [
  {
    id: 'version-set',
    name: 'version-set',
    desc: '把 templ 的版本号更新为当前版本，供后续构建与测试使用。',
    cat: 'build',
    commands: ['version set'],
  },
  {
    id: 'build',
    name: 'build',
    desc: '设置版本号后，在 cmd/templ 下编译本地命令行二进制。',
    cat: 'build',
    commands: ['version set', 'cd cmd/templ', 'go build'],
    meta: ['目录：cmd/templ'],
  },
  {
    id: 'install-snapshot',
    name: 'install-snapshot',
    desc: '构建当前版本并安装到 $GOPATH/bin，同时清理旧的安装路径与 LSP 日志。',
    cat: 'build',
    commands: [
      '# 从旧版本使用的非标准路径中移除 templ',
      'rm -f ~/bin/templ',
      '# 清理 LSP 日志',
      'rm -f cmd/templ/lspcmd/*.txt',
      '# 更新版本号',
      'version set',
      '# 安装到 $GOPATH/bin 或 $HOME/go/bin',
      'cd cmd/templ && go install',
    ],
    meta: ['安装位置：$GOPATH/bin'],
  },
  {
    id: 'build-snapshot',
    name: 'build-snapshot',
    desc: '使用 goreleaser 生成本地快照构建，产物结构与正式发布一致。',
    cat: 'build',
    commands: ['goreleaser build --snapshot --clean'],
  },
  {
    id: 'generate',
    name: 'generate',
    desc: '用仓库内的 templ 运行代码生成，把 .templ 编译为普通 Go 文件。',
    cat: 'build',
    commands: ['go run ./cmd/templ generate -include-version=false'],
  },
  {
    id: 'test',
    name: 'test',
    desc: '生成代码后运行仓库内全部 Go 测试。',
    cat: 'test',
    commands: ['version set', 'go run ./cmd/templ generate -include-version=false', 'go test ./...'],
  },
  {
    id: 'test-short',
    name: 'test-short',
    desc: '与 test 相同，但跳过耗时较长的用例。',
    cat: 'test',
    commands: ['version set', 'go run ./cmd/templ generate -include-version=false', 'go test ./... -short'],
  },
  {
    id: 'test-cover',
    name: 'test-cover',
    desc: '合并命令行与单元测试的覆盖率数据，输出总覆盖率与文本档案。',
    cat: 'test',
    commands: [
      '# 创建覆盖率目录',
      'mkdir -p coverage/fmt',
      'mkdir -p coverage/generate',
      'mkdir -p coverage/version',
      'mkdir -p coverage/unit',
      '# 构建带覆盖率的测试二进制',
      'go build -cover -o ./coverage/templ-cover ./cmd/templ',
      '# 用带覆盖率的二进制运行命令',
      'GOCOVERDIR=coverage/fmt ./coverage/templ-cover fmt .',
      'GOCOVERDIR=coverage/generate ./coverage/templ-cover generate -include-version=false',
      'GOCOVERDIR=coverage/version ./coverage/templ-cover version',
      '# 运行单元测试',
      'go test -cover ./... -coverpkg ./... -args -test.gocoverdir="$PWD/coverage/unit"',
      '# 显示合并后的覆盖率',
      'go tool covdata percent -i=./coverage/fmt,./coverage/generate,./coverage/version,./coverage/unit',
      '# 生成文本覆盖率档案',
      'go tool covdata textfmt -i=./coverage/fmt,./coverage/generate,./coverage/version,./coverage/unit -o coverage.out',
      '# 打印总覆盖率',
      'go tool cover -func coverage.out | grep total',
    ],
  },
  {
    id: 'test-cover-watch',
    name: 'test-cover-watch',
    desc: '以监听模式持续运行测试并刷新覆盖率档案。',
    cat: 'test',
    commands: ['gotestsum --watch -- -coverprofile=coverage.out'],
    meta: ['模式：监听'],
  },
  {
    id: 'test-fuzz',
    name: 'test-fuzz',
    desc: '依次运行各个模糊测试，默认每个用例运行 FUZZTIME 指定的时长。',
    cat: 'test',
    commands: [
      './parser/v2/fuzz.sh',
      './parser/v2/goexpression/fuzz.sh',
      './runtime/fuzzing/fuzz.sh',
      './internal/jstokenizer/fuzzing/fuzz.sh',
    ],
    meta: ['环境变量：FUZZTIME（默认 120 秒）'],
  },
  {
    id: 'test-fuzz-corpus',
    name: 'test-fuzz-corpus',
    desc: '只运行模糊测试的种子与提交语料，不生成新的随机输入。',
    cat: 'test',
    commands: ['(cd runtime/fuzzing && go test ./...) &&', '  (cd internal/jstokenizer/fuzzing && go test ./...)'],
  },
  {
    id: 'benchmark',
    name: 'benchmark',
    desc: '生成代码后运行全部基准测试，并输出内存分配数据。',
    cat: 'test',
    commands: ['go run ./cmd/templ generate -include-version=false && go test ./... -bench=. -benchmem'],
  },
  {
    id: 'benchmark-fmt',
    name: 'benchmark-fmt',
    desc: '运行格式化基准测试，其中包含 prettier 处理模板的耗时。',
    cat: 'test',
    commands: ["go test ./internal/format -run '^$' -bench BenchmarkTempl -benchtime 3x"],
  },
  {
    id: 'fmt',
    name: 'fmt',
    desc: '格式化仓库内全部 Go 与 templ 代码，保持团队风格一致。',
    cat: 'quality',
    commands: ['gofmt -s -w .', 'go run ./cmd/templ fmt .'],
  },
  {
    id: 'lint',
    name: 'lint',
    desc: '运行与 CI 相同的静态检查。',
    cat: 'quality',
    commands: ['golangci-lint run --verbose'],
  },
  {
    id: 'vulncheck',
    name: 'vulncheck',
    desc: '检查依赖中已知的安全漏洞。',
    cat: 'quality',
    commands: ['govulncheck ./...'],
  },
  {
    id: 'bump-deps',
    name: 'bump-deps',
    desc: '升级根模块与两个模糊测试模块的依赖，并更新 flake.nix 中的 vendor 哈希。',
    cat: 'quality',
    commands: [
      'go get -u ./...',
      'go mod tidy',
      '(cd runtime/fuzzing && go get -u ./... && go mod tidy)',
      '(cd internal/jstokenizer/fuzzing && go get -u ./... && go mod tidy)',
      'nix-update --flake --version=skip templ',
    ],
    meta: ['前置工具：nix-update'],
  },
  {
    id: 'ensure-generated',
    name: 'ensure-generated',
    desc: '确认模板已用本地版本生成，并且生成文件已加入 Git。',
    cat: 'quality',
    commands: ['git diff --exit-code'],
    meta: ['依赖：generate'],
  },
  {
    id: 'push-release-tag',
    name: 'push-release-tag',
    desc: '推送带 v 前缀的语义化版本标签，触发发布流程。',
    cat: 'release',
    commands: ['version push --prefix="v"'],
  },
  {
    id: 'docs-run',
    name: 'docs-run',
    desc: '在 docs 目录启动文档站点的开发服务器。',
    cat: 'docs',
    commands: ['npm run start'],
    meta: ['目录：docs'],
  },
  {
    id: 'docs-build',
    name: 'docs-build',
    desc: '构建生产环境的文档站点。',
    cat: 'docs',
    commands: ['npm run build'],
    meta: ['目录：docs'],
  },
];

export const taskCount = tasks.length;
