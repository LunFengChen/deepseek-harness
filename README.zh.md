# DeepSeek Harness（xfdsh fork）

[English](README.md) | 中文

本仓库是 **xfdsh**，是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（`dsh`，由 [DeepSeek AI](https://deepseek.com) 开发）的 fork，跟随上游 `0.3.0-rc.1`。

- harness 包使用 `@x1a0f3n9/dsh-*` scope；vendor 和 native 包保持 `@deepseek-ai/*`。
- CLI 命令为 `xfdsh`；Web UI 默认监听 `http://127.0.0.1:7777`。

它构建于**一切皆插件**的架构之上，由 [Cordis](https://github.com/cordiverse/cordis) 驱动，其设计参见论文 [_A Programming Paradigm for Spatiotemporal Composability_](https://arxiv.org/abs/2608.25512)。

## 安装

安装 Node.js，然后在 `http://127.0.0.1:7777` 打开 Web UI。

### npm

```sh
npm install --global @x1a0f3n9/dsh
xfdsh web
```

`dev-x1a0f3n9` 开发线发布 `@x1a0f3n9/dsh`；`master` 发布线把同一套包发布为 `@xfcodeai/dsh`。两者命令相同。

该命令默认会在 `http://127.0.0.1:7777` 启动 Web UI，本机启动时还会用默认浏览器打开页面。通过 SSH 启动时只打印宿主机 URL，因为本地转发地址由 SSH 客户端或编辑器持有。传入 `--no-open` 可仅运行服务器而不打开浏览器。详见 [Web UI 指南](docs/user/guide/index.zh.md)。

不装全局包的一次性运行：

```sh
npx --package @x1a0f3n9/dsh xfdsh web
```

### 源码

```sh
git clone -b dev-x1a0f3n9 https://github.com/LunFengChen/deepseek-harness.git
cd deepseek-harness
pnpm install
pnpm run build
pnpm start:web
```

GitHub 默认分支是 `dev-x1a0f3n9`，不带 `-b` 克隆也会落到这里。`pnpm run build` 会准备仓库产物；`pnpm start:web` 会在 `http://127.0.0.1:7777` 启动 Web UI，并打印带令牌的地址供打开。`pnpm dev:web` 会在源码修改时构建、启动并重建 client bundle。克隆后、拉取大改动后，或通过 `pnpm exec` 使用编好的 `xfdsh` bin 时需要重新编译。

## 当前状态

本 fork 已在上游 `0.3.0-rc.1` 上重建：harness scope 已改名，CLI 二进制名为 `xfdsh`，Web 默认端口为 7777。

旧 fork 的额外功能（better-sidebar、failover-queue 等预置插件，以及 `~/.xfdsh` 配置目录拆分）正在新基线上逐步接回，**当前这棵代码树里还未生效**。

## 数据目录

当前代码树使用单一 harness home：`DSH_HOME`（默认 `~/.dsh`），外加独立的 agents home：`DSH_AGENTS_HOME`（默认 `~/.agents`）。要隔离一次运行：

```sh
DSH_HOME=/path/to/home pnpm start:web
```

旧 fork 的拆分方式——配置和插件放 `~/.xfdsh`、会话放 `~/.dsh`——在这次重建中尚未生效。

## 分支

- `dev-x1a0f3n9` —— fork 主线，已在上游 `0.3.0-rc.1` 上重建；发布 `@x1a0f3n9/dsh`。
- `master` —— 发布线；重建合并后把同一棵树发布为 `@xfcodeai/dsh`。
- `sync/upstream-0.3.0` —— 同一棵重建后的树，保留作同步分支。
- `backup/dev-x1a0f3n9-pre-0.3.0` —— 重建前 `dev-x1a0f3n9` 的备份 tag。
- `backup/wip-cleanup-20261213` —— 重建前未提交清理改动的备份分支。

## 开发者预览

DeepSeek Harness 处于 _开发者预览_ 阶段，正在快速迭代。**未来将出现破坏兼容性的变更。**

运行本项目前，请阅读[安全说明](SAFETY.zh.md)。

## 社区与支持

- 通过 [GitHub Discussions](https://github.com/LunFengChen/deepseek-harness/discussions) 提交反馈或 bug 报告。
- 上游项目：[deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)。

## 参与贡献

参见 [CONTRIBUTING.md](CONTRIBUTING.zh.md)。

## 开发

请先阅读[开发指南](docs/development.zh.md)与[架构文档](docs/architecture.zh.md)。

`pnpm run dev:web` 会在一个终端里完成构建、启动，并在源码修改时重建 client bundle；`make help` 列出 Web 与 Desktop 对应的 Make target。完整表格见开发指南的「应用命令」一节。

面向 agent：请遵循 [AGENTS.md](AGENTS.md)。

## 许可证

[MIT](LICENSE)

第三方依赖及其许可证见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
