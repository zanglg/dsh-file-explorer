---
status: draft
---

# Workspace explorer specification

## Objective

Let a DeepSeek Harness Web user browse and manage local project files while keeping the conversation and native tools accessible.

## Scope

### In Scope

The following candidate requirements describe the prototype in a trusted local workspace. They await owner adoption.

## Requirements

- **REQ-001** Launch the explorer for a single Web server launch without permanently enabling it for ordinary launches. Users can browse without a model key.
- **REQ-002** Toggle the tree independently of the native dock, including with Ctrl+Shift+E (Cmd on macOS). Persist tree visibility and width per browser origin. Support resizing and reset to 280 px. Overlay the tree at widths up to 1100 px.
- **REQ-003** Follow the active workspace and clear pending cut or copy state when switching sessions. Expand and collapse folders, hide dotfiles by default, always omit explorer trash, flag truncated listings and allow manual refresh even when automatic updates are unavailable.
- **REQ-004** Open files in native preview without replacing the tree. Copy the absolute path on request.
- **REQ-005** Create files and directories, rename, copy or cut and paste into folders or the root. Reflect successful changes and surface failures. Never intentionally replace existing entries or place a folder inside itself.
- **REQ-006** Require confirmation for deletion. Move each confirmed item to a unique recovery directory under .dsh-explorer-trash with its basename intact.
- **REQ-007** Restrict mutations to authenticated, same-origin loopback requests for the session's registered local workspace. Reject filesystem roots, operations on the workspace root, traversal, links, special files and protected paths including .git and explorer trash.

## Acceptance Criteria

Use a disposable project and a second workspace with a distinct session.

- **REQ-001** Start with the launcher, skip key setup and browse. A subsequent plain dsh web launch has no injected explorer.
- **REQ-002** Toggle each panel separately, use the shortcut, drag and reload, then double-click the divider to reset. Compare overlay at 1100 px with a separate column at 1101 px.
- **REQ-003** Stage a cut, switch sessions and verify the second workspace has its own tree and no pending paste. Expand and collapse a nested directory. Toggle dotfiles and check trash stays hidden. Observe an external change with watching available, refresh manually without watching and verify a truncated fixture shows a warning.
- **REQ-004** Open a text file and verify native preview and the tree coexist. Paste its copied path into a text field and compare with the disk path.
- **REQ-005** Create and rename entries, copy a nested folder and move a file back to root. Check disk contents and tree selection. Repeat with an occupied destination and a descendant target. Verify visible errors and intact originals.
- **REQ-006** Cancel once and verify no change. Delete two same-named items in different folders and manually recover both from separate removed-* directories.
- **REQ-007** Verify through the running host that unauthenticated callers cannot mutate files. With disposable fixtures, verify rejected requests leave both workspaces unchanged for a mismatched session/root, nonlocal or cross-origin caller, invalid path, protected target, symbolic link or special file. Verify a valid local create succeeds.

## Dependencies

The reference host is @deepseek-ai/dsh 0.3.0-rc.1 on Web. Desktop, Windows paths, remote workspaces and other host versions have no established compatibility.

## Open Decisions

Should the first release include writes or start with browsing and preview? The demo uses process permissions independently of agent approvals. Concurrent changes can race with checks, failed copies can leave partial output and trash lacks original parent paths. These limitations need a decision before adopting write behavior.

## Sources and Decisions

The [prototype snapshot](https://github.com/zanglg/dsh-file-explorer/tree/d9c39496b6bca0ffe29ca19dba7b920b440b8220) supplies the evidence. See cli.js and README.md for launch, src/panel.jsx and src/panel.css for interaction, and index.js, files.js and test/ for mutation boundaries. These checks describe proposed acceptance, without claiming a fresh runtime test.
