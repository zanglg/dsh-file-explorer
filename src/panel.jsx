import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
} from 'react'
import { createPortal } from 'react-dom'
import {
  PanelRight,
  PanelRightClose,
  FolderTree,
  Folder,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  FilePlus2,
  FolderPlus,
  RefreshCw,
  FileText,
  FileCode2,
  FileJson,
  Image,
  MoreHorizontal,
  Eye,
  EyeOff,
  Trash2,
  Copy,
  Clipboard,
  Scissors,
  Pencil,
  Link2,
} from 'lucide-react'

export const inject = [
  'slots',
  'uiSession',
  'sessions',
  'sidebarRight',
  'remote',
  'remote.workspaceFiles',
]
const nameOf = (p) => p.split('/').pop()
const parent = (p) => p.split('/').slice(0, -1).join('/')
const join = (dir, name) => (dir ? dir + '/' + name : name)
const key = 'dsh-file-explorer.'
const cn = () =>
  document.documentElement.lang?.startsWith('zh') ||
  (!document.documentElement.lang && navigator.language.startsWith('zh'))
const tr = (a, b) => (cn() ? a : b)
const clamp = (w) => Math.max(210, Math.min(460, w))
function Button({ label, icon: Icon, ...props }) {
  return (
    <button type="button" title={label} aria-label={label} {...props}>
      <Icon size={16} strokeWidth={1.7} />
    </button>
  )
}

function Level({ dir = '', depth = 0, state }) {
  const {
    ctx,
    session,
    root,
    expanded,
    refresh,
    hidden,
    selected,
    open,
    menu,
  } = state
  const [data, set] = useState(null)
  const path = dir ? root.replace(/[\\/]$/, '') + '/' + dir : root
  const [revision, bump] = useState(0)
  useEffect(() => {
    const stream = ctx.remote.$stream({
      name: 'Explorer ' + path,
      open: (signal) =>
        ctx.remote.workspaceFiles.changes(session, path, signal),
      ended: () => Error('Watch ended'),
    })
    let closed = false,
      timer
    async function watch() {
      for await (const event of stream) {
        if (closed) return
        if (event.value.kind === 'ready') event.accept()
        clearTimeout(timer)
        timer = setTimeout(() => bump((n) => n + 1), 120)
      }
    }
    // Manual refresh remains available if the host cannot watch this directory.
    watch().catch(() => {
      if (!closed) console.warn('Explorer watch unavailable')
    })
    return () => {
      closed = true
      clearTimeout(timer)
      void stream.dispose()
    }
  }, [session, path])
  useEffect(() => {
    const abort = new AbortController()
    const done = (result) => {
      if (!abort.signal.aborted) set(result)
    }
    ctx.remote.workspaceFiles
      .list(session, path, abort.signal)
      .then((r) => done(r.ok ? r.value : { error: r.error.message }))
      .catch((e) => done({ error: e.message }))
    return () => abort.abort()
  }, [session, path, refresh, revision])
  if (!data || data.error) return <p>{data?.error || '…'}</p>
  const items = data.entries
    .filter(
      (e) =>
        e.name !== '.dsh-explorer-trash' && (hidden || !e.name.startsWith('.')),
    )
    .sort(
      (a, b) =>
        Number(b.type === 'directory') - Number(a.type === 'directory') ||
        a.name.localeCompare(b.name, undefined, { numeric: true }),
    )
  return (
    <>
      {items.map(({ name, type }) => {
        const path = join(dir, name),
          folder = type === 'directory',
          isOpen = expanded.has(path),
          Arrow = isOpen ? ChevronDown : ChevronRight
        const Icon = folder
          ? isOpen
            ? FolderOpen
            : Folder
          : /\.json$/i.test(name)
            ? FileJson
            : /\.(js|jsx|ts|tsx|css|py|rs|go|html|vue)$/i.test(name)
              ? FileCode2
              : /\.(png|jpg|svg|webp)$/i.test(name)
                ? Image
                : FileText
        const entry = { path, folder }
        return (
          <React.Fragment key={path}>
            <div
              className="df-row"
              data-selected={selected === path}
              onContextMenu={(e) => menu(e, entry)}
            >
              <button
                className="df-entry"
                title={path}
                aria-expanded={folder ? isOpen : undefined}
                style={{ paddingLeft: 8 + depth * 15 }}
                onClick={() => open(entry)}
              >
                {folder ? <Arrow size={13} /> : <i />}
                <Icon
                  className={
                    folder ? 'df-folder' : Icon === FileCode2 ? 'df-code' : ''
                  }
                  size={16}
                  strokeWidth={1.65}
                />
                <span>{name}</span>
              </button>
              <Button
                label={tr('操作', 'Actions')}
                icon={MoreHorizontal}
                onClick={(e) => menu(e, entry)}
              />
            </div>
            {folder && isOpen && (
              <Level dir={path} depth={depth + 1} state={state} />
            )}
          </React.Fragment>
        )
      })}
      {!items.length && (
        <p style={{ paddingLeft: 20 + depth * 15 }}>
          {tr('空文件夹', 'Empty folder')}
        </p>
      )}
      {data.truncated && <p>{tr('列表已截断', 'Listing truncated')}</p>}
    </>
  )
}

function Tree({ ctx, session, root, close, opened }) {
  const [expanded, expand] = useState(new Set()),
    [selected, select] = useState(''),
    [refresh, reload] = useState(0),
    [hidden, show] = useState(false)
  const [popup, setMenu] = useState(),
    [clip, setClip] = useState(),
    [dialog, ask] = useState(),
    [error, report] = useState(''),
    [busy, setBusy] = useState(false)
  useEffect(() => {
    if (!opened) {
      setMenu()
      ask()
      report('')
    }
  }, [opened])
  const rootEntry = { path: '', folder: true }
  const labels = {
    file: tr('新建文件', 'New file'),
    folder: tr('新建文件夹', 'New folder'),
    rename: tr('重命名', 'Rename'),
    delete: tr('移到回收目录', 'Move to trash'),
    copy: tr('复制', 'Copy'),
    move: tr('剪切', 'Cut'),
    paste: tr('粘贴', 'Paste'),
    path: tr('复制路径', 'Copy path'),
  }
  function open({ path, folder }) {
    select(path)
    report('')
    if (folder) {
      const next = new Set(expanded)
      if (!next.delete(path)) next.add(path)
      expand(next)
      return
    }
    try {
      ctx.sidebarRight.openResource(
        'dsh-resource://file/session/' +
          [session, ...path.split('/')].map(encodeURIComponent).join('/'),
      )
    } catch (e) {
      report(e.message)
    }
  }
  function menu(e, entry) {
    e.preventDefault()
    e.stopPropagation()
    setMenu({
      entry,
      x: Math.min(
        e.clientX || e.currentTarget.getBoundingClientRect().left,
        innerWidth - 192,
      ),
      y: Math.max(4, Math.min(e.clientY || 50, innerHeight - 310)),
    })
  }
  function act(action, entry) {
    setMenu()
    report('')
    const { path, folder } = entry,
      dir = folder ? path : parent(path)
    if (action === 'path')
      return navigator.clipboard
        .writeText(path ? root.replace(/[\\/]$/, '') + '/' + path : root)
        .catch((e) => report(e.message))
    if (action === 'copy' || action === 'move') return setClip({ path, action })
    if (action === 'paste')
      return submit({ ...clip, to: join(dir, nameOf(clip.path)) })
    ask({ action, path, dir })
  }
  async function submit(input) {
    setBusy(true)
    report('')
    try {
      const response = await fetch('/api/dsh-file-explorer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, session, root }),
      })
      const result = await response.json()
      if (!response.ok) throw Error(result.error || response.statusText)
      if (input.action === 'move' || input.action === 'delete') setClip()
      const path = input.to || input.path
      expand((prev) => {
        const next = new Set(prev)
        if (parent(path)) next.add(parent(path))
        return next
      })
      select(input.action === 'delete' ? '' : path)
      ask()
      reload((n) => n + 1)
    } catch (e) {
      report(e.message)
    } finally {
      setBusy(false)
    }
  }
  function confirm(e) {
    e.preventDefault()
    const { action, path, dir } = dialog
    const name = e.target.elements.filename?.value
    if (action === 'delete') return submit({ action, path })
    if (!name || /[\\/]/.test(name))
      return report(tr('请输入单个名称', 'Enter a single name'))
    submit(
      action === 'rename'
        ? { action: 'move', path, to: join(parent(path), name) }
        : { action, path: join(dir, name) },
    )
  }
  const title = root?.split(/[\\/]/).filter(Boolean).pop() || root
  return (
    <>
      <header>
        <FolderTree size={17} />
        <strong>{tr('文件资源管理器', 'Explorer')}</strong>
        <Button
          icon={PanelRightClose}
          label={tr('收起文件树', 'Collapse explorer')}
          onClick={close}
        />
      </header>
      {root ? (
        <>
          <section onContextMenu={(e) => menu(e, rootEntry)}>
            <strong title={root}>{title}</strong>
            <Button
              label={labels.file}
              icon={FilePlus2}
              onClick={() => act('file', rootEntry)}
            />
            <Button
              label={labels.folder}
              icon={FolderPlus}
              onClick={() => act('folder', rootEntry)}
            />
            <Button
              label={tr('刷新', 'Refresh')}
              icon={RefreshCw}
              onClick={() => reload((n) => n + 1)}
            />
            <Button
              label={tr('隐藏文件选项', 'Toggle hidden files')}
              icon={hidden ? Eye : EyeOff}
              onClick={() => show(!hidden)}
            />
          </section>
          <div className="df-list" onContextMenu={(e) => menu(e, rootEntry)}>
            <Level
              state={{
                ctx,
                root,
                session,
                selected,
                refresh,
                expanded,
                hidden,
                open,
                menu,
              }}
            />
          </div>
        </>
      ) : (
        <p>{tr('请先选择工作区', 'Select a workspace first')}</p>
      )}
      {clip && (
        <button className="df-note" onClick={() => setClip()}>
          {labels[clip.action]} · {nameOf(clip.path)} ×
        </button>
      )}
      {error && !dialog && (
        <button className="df-note" role="alert" onClick={() => report('')}>
          {error} ×
        </button>
      )}
      {popup && (
        <div
          className="df-shade"
          onPointerDown={() => setMenu()}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="df-menu"
            style={{ left: popup.x, top: popup.y }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            {Object.entries({
              file: FilePlus2,
              folder: FolderPlus,
              ...(popup.entry.path
                ? { rename: Pencil, copy: Copy, move: Scissors }
                : {}),
              ...(clip ? { paste: Clipboard } : {}),
              path: Link2,
              ...(popup.entry.path ? { delete: Trash2 } : {}),
            }).map(([id, Icon]) => (
              <button
                key={id}
                disabled={busy}
                onClick={() => act(id, popup.entry)}
              >
                <Icon size={15} />
                {labels[id]}
              </button>
            ))}
          </div>
        </div>
      )}
      {dialog && (
        <div className="df-shade">
          <form
            role="dialog"
            aria-label={labels[dialog.action]}
            onSubmit={confirm}
          >
            <strong>{labels[dialog.action]}</strong>
            <p>
              {dialog.action === 'delete'
                ? dialog.path + ' → .dsh-explorer-trash/'
                : dialog.action === 'rename'
                  ? dialog.path
                  : dialog.dir || title}
            </p>
            {dialog.action !== 'delete' && (
              <input
                name="filename"
                required
                autoFocus
                onFocus={(e) => e.target.select()}
                defaultValue={
                  dialog.action === 'rename' ? nameOf(dialog.path) : ''
                }
              />
            )}
            {error && <p role="alert">{error}</p>}
            <footer>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  ask()
                  report('')
                }}
              >
                {tr('取消', 'Cancel')}
              </button>
              <button disabled={busy}>{tr('确认', 'Confirm')}</button>
            </footer>
          </form>
        </div>
      )}
      <Escape
        dismiss={() => {
          if (!busy) {
            ask()
            setMenu()
            report('')
          }
        }}
        active={!!dialog || !!popup}
      />
    </>
  )
}
function Escape({ active, dismiss }) {
  useEffect(() => {
    if (!active) return
    const handler = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        dismiss()
      }
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [active, dismiss])
  return null
}

// The native corner is a single-owner slot. Keep its opener in place and
// render beside it, following the header when dsh replaces a session.
function HeaderControls({ ctx, opened, toggle, session }) {
  const [corner, setCorner] = useState(null)
  useLayoutEffect(() => {
    const selector = '[data-conversation-header-corner]'
    let host
    const sync = () => {
      if (host?.isConnected && !host.closest('[hidden]')) return
      host = Array.from(document.querySelectorAll(selector)).find(
        (node) => !node.closest('[hidden]'),
      )
      setCorner(host)
    }
    const observer = new MutationObserver(sync)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ['hidden'],
    })
    sync()
    return () => observer.disconnect()
  }, [session])
  if (!corner) return null
  return createPortal(
    <>
      {session && (
        <Button
          className="df-toggle df-native-close"
          icon={PanelRight}
          label={tr('收起预览与工具栏', 'Collapse preview and tools')}
          aria-pressed="true"
          onClick={() => ctx.sidebarRight.toggleExpanded()}
        />
      )}
      <Button
        className="df-toggle df-tree-toggle"
        icon={FolderTree}
        label={
          opened
            ? tr('收起文件树', 'Collapse explorer')
            : tr('打开文件树', 'Open explorer')
        }
        aria-pressed={opened}
        aria-controls="df-explorer"
        aria-keyshortcuts="Control+Shift+E Meta+Shift+E"
        onClick={toggle}
      />
    </>,
    corner,
  )
}

function Panel({ ctx, useSessions }) {
  const current = ctx.uiSession.adapter.current
  const session = useSyncExternalStore(
    (fn) => current.subscribe(fn),
    () => current.getSnapshot().key,
  )
  const root = useSessions((s) => s.byId[session]?.cwd)
  const [opened, setOpen] = useState(
    () =>
      (localStorage.getItem(key + 'open') ??
        (innerWidth > 1100 ? '1' : '0')) === '1',
  )
  const [width, resize] = useState(() =>
    clamp(Number(localStorage.getItem(key + 'width')) || 280),
  )
  const [drag, dragging] = useState(false)
  useLayoutEffect(() => {
    const html = document.documentElement
    html.dataset.dfOpen = opened ? 'yes' : 'no'
    html.toggleAttribute('data-df-drag', drag)
    html.style.setProperty('--df-width', width + 'px')
    return () => {
      delete html.dataset.dfOpen
      html.removeAttribute('data-df-drag')
      html.style.removeProperty('--df-width')
    }
  }, [opened, width, drag])
  useEffect(() => {
    localStorage.setItem(key + 'open', opened ? '1' : '0')
    if (!drag) localStorage.setItem(key + 'width', width)
  }, [opened, width, drag])
  useEffect(() => {
    function toggle(e) {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code === 'KeyE') {
        e.preventDefault()
        e.stopPropagation()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', toggle, true)
    return () => window.removeEventListener('keydown', toggle, true)
  }, [])
  return (
    <>
      <HeaderControls
        ctx={ctx}
        session={session}
        opened={opened}
        toggle={() => setOpen((v) => !v)}
      />
      {createPortal(
        <aside id="df-explorer" className="df-panel" data-open={opened}>
          {opened && (
            <>
              <div
                className="df-grip"
                role="separator"
                aria-orientation="vertical"
                tabIndex={0}
                aria-valuemin={210}
                aria-valuemax={460}
                aria-valuenow={width}
                onKeyDown={(e) => {
                  if (['ArrowLeft', 'ArrowRight'].includes(e.key))
                    resize(clamp(width + (e.key === 'ArrowLeft' ? 10 : -10)))
                }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId)
                  dragging(true)
                }}
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId))
                    resize(clamp(innerWidth - e.clientX))
                }}
                onLostPointerCapture={() => dragging(false)}
                onDoubleClick={() => resize(280)}
              />
            </>
          )}
          <Tree
            opened={opened}
            key={session + ':' + root}
            ctx={ctx}
            session={session}
            root={root}
            close={() => setOpen(false)}
          />
        </aside>,
        document.body,
      )}
    </>
  )
}
export function apply(ctx) {
  ctx.effect(
    () =>
      ctx.slots.inject('shell.overlay', () =>
        ctx.slots.register(
          { name: 'shell.overlay', id: 'dsh-file-explorer' },
          (props) => <Panel ctx={ctx} {...props} />,
        ),
      ),
    'File explorer',
  )
}
