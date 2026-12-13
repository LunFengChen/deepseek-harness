# DeepSeek Harness (xfdsh fork)

English | [中文](README.zh.md)

This repository is **xfdsh**, a fork of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) by [DeepSeek AI](https://deepseek.com). It tracks upstream `0.3.0-rc.1`.

- Harness packages use the `@x1a0f3n9/dsh-*` scope. Vendor and native packages keep `@deepseek-ai/*`.
- The CLI command is `xfdsh`; the Web UI defaults to `http://127.0.0.1:7777`.

It is built on an **everything-is-a-plugin** architecture and powered by [Cordis](https://github.com/cordiverse/cordis), whose design is described in [_A Programming Paradigm for Spatiotemporal Composability_](https://arxiv.org/abs/2608.25512).

## Install

Install Node.js, then start the Web UI at `http://127.0.0.1:7777`.

### npm

```sh
npm install --global @x1a0f3n9/dsh
xfdsh web
```

The `dev-x1a0f3n9` line publishes `@x1a0f3n9/dsh`; the `master` line publishes the same packages as `@xfcodeai/dsh`. Both use the same commands.

The command starts the Web UI at `http://127.0.0.1:7777` by default and opens it in the default browser for a local launch. An SSH launch only prints the host URL because the SSH client or editor owns the local forwarded address. Pass `--no-open` to run the server without opening a browser. See the [Web UI guide](docs/user/guide/index.md).

One-off without a global install:

```sh
npx --package @x1a0f3n9/dsh xfdsh web
```

### Source

```sh
git clone -b dev-x1a0f3n9 https://github.com/LunFengChen/deepseek-harness.git
cd deepseek-harness
pnpm install
pnpm run build
pnpm start:web
```

GitHub's default branch is `dev-x1a0f3n9`, so a clone without `-b` also lands here. `pnpm run build` prepares the repository artifacts; `pnpm start:web` serves the Web UI at `http://127.0.0.1:7777` and prints a tokenized URL to open. `pnpm dev:web` builds, serves, and rebuilds client bundles on source edits. Rebuild after a fresh clone, after pulling large changes, or when using the built `xfdsh` bin through `pnpm exec`.

## Status

This fork was rebuilt on upstream `0.3.0-rc.1`: the harness scope is renamed, the CLI bin is `xfdsh`, and the default Web port is 7777.

The previous fork's extra features (preset plugins such as better-sidebar and failover-queue, and the split `~/.xfdsh` config home) are being re-applied on top of the new base. They are **not active in this tree yet**.

## Data

This tree uses a single harness home, `DSH_HOME` (default `~/.dsh`), plus a separate agents home, `DSH_AGENTS_HOME` (default `~/.agents`). To isolate a run:

```sh
DSH_HOME=/path/to/home pnpm start:web
```

The fork's earlier split — configuration and plugins in `~/.xfdsh`, sessions in `~/.dsh` — is not active in this rebuild yet.

## Branches

- `dev-x1a0f3n9` — the fork line, rebuilt on upstream `0.3.0-rc.1`; publishes `@x1a0f3n9/dsh`.
- `master` — the release line; publishes the same tree as `@xfcodeai/dsh` after the rebuild is merged.
- `sync/upstream-0.3.0` — the same rebuilt tree, kept as the sync branch.
- `backup/dev-x1a0f3n9-pre-0.3.0` — tag of the pre-rebuild `dev-x1a0f3n9`.
- `backup/wip-cleanup-20261213` — branch with the pre-rebuild uncommitted cleanup.

## Developer preview

DeepSeek Harness is in _developer preview_ and iterating rapidly. **THERE WILL BE COMPATIBILITY-BREAKING CHANGES.**

Review the [safety notice](SAFETY.md) before running the project.

## Community and support

- Submit feedback or bug reports through [GitHub Discussions](https://github.com/LunFengChen/deepseek-harness/discussions).
- Upstream project: [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

Start with the [development guide](docs/development.md) and [architecture documentation](docs/architecture.md).

For agents, follow [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)

Third-party dependencies and their licenses are disclosed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
