![templ](https://github.com/a-h/templ/raw/main/templ.png)

## 一门为 Go 量身打造的 HTML 模板语言，拥有出色的开发者工具链。

![templ](https://github.com/a-h/templ/raw/main/ide-demo.gif)


## 文档

用户文档请见 https://templ.guide

<p align="center">
<a href="https://pkg.go.dev/github.com/a-h/templ"><img src="https://pkg.go.dev/badge/github.com/a-h/templ.svg" alt="Go Reference" /></a>
<a href="https://xcfile.dev"><img src="https://xcfile.dev/badge.svg" alt="xc compatible" /></a>
<a href="https://raw.githack.com/wiki/a-h/templ/coverage.html"><img src="https://github.com/a-h/templ/wiki/coverage.svg" alt="Go Coverage" /></a>
<a href="https://goreportcard.com/report/github.com/a-h/templ"><img src="https://goreportcard.com/badge/github.com/a-h/templ" alt="Go Report Card" /></a>
</p>

## 任务

### version-set

将 templ 的版本设置为当前版本。

```sh
version set --template="0.3.%d"
```

### build

构建本地版本。

```sh
version set --template="0.3.%d"
cd cmd/templ
go build
```

### install-snapshot

构建并安装当前版本。

```sh
# 从本命令先前使用的非标准 ~/bin/templ 路径中移除 templ
rm -f ~/bin/templ
# 清理 LSP 日志。
rm -f cmd/templ/lspcmd/*.txt
# 更新版本。
version set --template="0.3.%d"
# 安装到 $GOPATH/bin 或 $HOME/go/bin
cd cmd/templ && go install
```

### build-snapshot

使用 goreleaser 构建命令行二进制文件。

```sh
goreleaser build --snapshot --clean
```

### generate

使用本地版本运行 templ generate。

```sh
go run ./cmd/templ generate -include-version=false
```

### test

运行 Go 测试。

```sh
version set --template="0.3.%d"
go run ./cmd/templ generate -include-version=false
go test ./...
```

### test-short

运行 Go 测试。

```sh
version set --template="0.3.%d"
go run ./cmd/templ generate -include-version=false
go test ./... -short
```

### test-cover

运行 Go 测试。

```sh
# 创建测试覆盖率目录。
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
go tool cover -func coverage.out | grep total
```

### test-cover-watch

interactive: true

```sh
gotestsum --watch -- -coverprofile=coverage.out
```

### test-fuzz

```sh
./parser/v2/fuzz.sh
./parser/v2/goexpression/fuzz.sh
```

### benchmark

运行基准测试。

```sh
go run ./cmd/templ generate -include-version=false && go test ./... -bench=. -benchmem
```

### fmt

格式化所有 Go 与 templ 代码。

```sh
gofmt -s -w .
go run ./cmd/templ fmt .
```

### lint

运行 CI 中所执行的 lint 检查。

```sh
golangci-lint run --verbose
```

### ensure-generated

确保 templ 文件已用本地版本的 templ 生成，并且这些文件已加入 git。

依赖：generate

```sh
git diff --exit-code
```

### push-release-tag

向 GitHub 推送语义化版本号以触发发布流程。

```sh
version push --template="0.3.%d" --prefix="v"
```

### docs-run

运行开发服务器。

目录：docs

```sh
npm run start
```

### docs-build

构建生产环境的文档站点。

目录：docs

```sh
npm run build
```

