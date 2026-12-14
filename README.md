# DSH File Explorer

[![CI](https://github.com/zanglg/dsh-file-explorer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zanglg/dsh-file-explorer/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A workspace file tree for DeepSeek Harness Web. Browse folders beside a conversation, open files in the native preview and keep the tools panel available.

**Project status** — The main branch contains the engineering setup and [EngFlow index](specs/README.md). The runnable demo and its four original commits live on [prototype](https://github.com/zanglg/dsh-file-explorer/tree/prototype). No formal release has shipped.

![Prototype showing the file tree beside native preview](https://raw.githubusercontent.com/zanglg/dsh-file-explorer/d9c39496b6bca0ffe29ca19dba7b920b440b8220/docs/four-columns.png)

## Try the prototype

Use a trusted, local, disposable workspace. File actions use your process permissions independently of agent approvals. Avoid shared servers, proxies and concurrent writes. See [security guidance](SECURITY.md).

The demo pins DeepSeek Harness 0.3.0-rc.1. Use npm with Node.js 24.22.3 or newer in the 24.x line, or 26.13.1 or newer.

```sh
git clone --branch prototype --single-branch https://github.com/zanglg/dsh-file-explorer.git dsh-demo
cd dsh-demo
npm ci
npm test
npm start
```

Select a workspace. You can skip model key setup for browsing. Use `npm start -- --port 3180` if the default port is busy. The launcher loads a temporary patch and reuses your dsh settings.

- Press **Ctrl+Shift+E** (Cmd+Shift+E on macOS) to toggle the tree. Select a file to preview it.
- Drag the divider to resize or double-click to reset. Narrow windows use an overlay.
- Use the toolbar to create entries or refresh. Open a row menu to rename, copy, cut or delete. Recover deleted items manually from `.dsh-explorer-trash/removed-*/`. Original parent paths are lost.

The launcher lives in `cli.js`, the host integration in `index.js`, file operations in `files.js` and the tree in `src/panel.jsx`. Run `npm run build` after changing the demo client.

## Development on main

Start with the [specifications](specs/README.md) and [contributor guide](CONTRIBUTING.md). Run `python3 scripts/check.py` from the repository root.

See the [changelog](CHANGELOG.md), [MIT license](LICENSE) and [Lucide attribution](NOTICE).
