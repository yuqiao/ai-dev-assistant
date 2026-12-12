# AI Dev Assistant

用 TypeScript 构建的个人开发助手。第一个产品目标是从本地 JSONL 日志里找出错误、统计级别并定位坏行。当前版本提供 CLI 帮助和参数错误处理，无需模型或 API Key。

## 本地运行

推荐 Node.js 24（至少 24.12.0），使用 pnpm 10.32.1。已安装 nvm 时可在仓库根目录运行 `nvm use`。

```sh
pnpm install --frozen-lockfile
pnpm dev --help
pnpm check
```

`pnpm dev` 直接运行源码。验证构建产物时执行以下命令。

```sh
pnpm build
pnpm start --help
```

`dev` 是计划使用的可执行文件名。本地开发用 `pnpm dev`，无需全局安装。

## 从哪里开始

- [项目选型与学习方式](docs/README.md) 记录最初的讨论、备选产品和人机分工。
- [产品路线图](docs/roadmap.md) 列出六个阶段的功能与验收目标。
- [第一项实战](docs/first-task.md) 说明如何识别一行日志，配有[样例数据](tests/fixtures/sample.jsonl)。

## 开发约定

| 路径或命令                  | 用途                                                               |
| --------------------------- | ------------------------------------------------------------------ |
| `src/cli.ts`                | 处理参数、标准输出、错误输出和退出码。业务逻辑按功能放在 `src/` 下 |
| `tests/**/*.test.ts`        | 用 `node:test` 测试行为，`tests/fixtures/` 仅存放可公开的合成样例  |
| `pnpm typecheck`            | TypeScript 严格检查源码和测试                                      |
| `pnpm lint` / `pnpm format` | Biome 检查代码和格式，或写入格式化结果                             |
| `pnpm test` / `pnpm check`  | 单独运行测试，或依次运行类型检查、Biome 和测试                     |
| `pnpm build`                | 仅编译 `src/` 到 `dist/`，输出 ESM 和 source map                   |

开发时使用 [Node.js 内置类型擦除](https://nodejs.org/docs/latest-v24.x/api/typescript.html)，运行源码时不会做类型检查。相对导入写完整的 `.ts` 扩展名，类型导入使用 `import type`。构建时由 [TypeScript 改写相对路径扩展名](https://www.typescriptlang.org/tsconfig/rewriteRelativeImportExtensions.html)。

提交依赖变更时保留 `pnpm-lock.yaml`。本地日志放在 `logs/`，密钥保存在本机环境或忽略的 `.env` 中。GitHub Actions 工作流会在 push 和 pull request 时执行检查、构建和 CLI 冒烟测试。
