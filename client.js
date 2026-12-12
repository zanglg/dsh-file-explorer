window.__ModuleLoader__.load({id:"dsh-file-explorer", factory(require){const module={exports:{}};
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/panel.jsx
var panel_exports = {};
__export(panel_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(panel_exports);
var import_react3 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var import_react2 = require("react");

// node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// node_modules/lucide-react/dist/esm/Icon.js
var import_react = require("react");

// node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// node_modules/lucide-react/dist/esm/Icon.js
var Icon = (0, import_react.forwardRef)(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => {
    return (0, import_react.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component = (0, import_react2.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
      ref,
      iconNode,
      className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
      ...props
    })
  );
  Component.displayName = `${iconName}`;
  return Component;
};

// node_modules/lucide-react/dist/esm/icons/chevron-down.js
var ChevronDown = createLucideIcon("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);

// node_modules/lucide-react/dist/esm/icons/chevron-right.js
var ChevronRight = createLucideIcon("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);

// node_modules/lucide-react/dist/esm/icons/clipboard.js
var Clipboard = createLucideIcon("Clipboard", [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/copy.js
var Copy = createLucideIcon("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);

// node_modules/lucide-react/dist/esm/icons/ellipsis.js
var Ellipsis = createLucideIcon("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);

// node_modules/lucide-react/dist/esm/icons/eye-off.js
var EyeOff = createLucideIcon("EyeOff", [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);

// node_modules/lucide-react/dist/esm/icons/eye.js
var Eye = createLucideIcon("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);

// node_modules/lucide-react/dist/esm/icons/file-code-2.js
var FileCode2 = createLucideIcon("FileCode2", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m5 12-3 3 3 3", key: "oke12k" }],
  ["path", { d: "m9 18 3-3-3-3", key: "112psh" }]
]);

// node_modules/lucide-react/dist/esm/icons/file-json.js
var FileJson = createLucideIcon("FileJson", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
  ],
  [
    "path",
    { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/file-plus-2.js
var FilePlus2 = createLucideIcon("FilePlus2", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M3 15h6", key: "4e2qda" }],
  ["path", { d: "M6 12v6", key: "1u72j0" }]
]);

// node_modules/lucide-react/dist/esm/icons/file-text.js
var FileText = createLucideIcon("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);

// node_modules/lucide-react/dist/esm/icons/folder-open.js
var FolderOpen = createLucideIcon("FolderOpen", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/folder-plus.js
var FolderPlus = createLucideIcon("FolderPlus", [
  ["path", { d: "M12 10v6", key: "1bos4e" }],
  ["path", { d: "M9 13h6", key: "1uhe8q" }],
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/folder-tree.js
var FolderTree = createLucideIcon("FolderTree", [
  [
    "path",
    {
      d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
      key: "hod4my"
    }
  ],
  [
    "path",
    {
      d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
      key: "w4yl2u"
    }
  ],
  ["path", { d: "M3 5a2 2 0 0 0 2 2h3", key: "f2jnh7" }],
  ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3", key: "k8epm1" }]
]);

// node_modules/lucide-react/dist/esm/icons/folder.js
var Folder = createLucideIcon("Folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/image.js
var Image = createLucideIcon("Image", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);

// node_modules/lucide-react/dist/esm/icons/link-2.js
var Link2 = createLucideIcon("Link2", [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
]);

// node_modules/lucide-react/dist/esm/icons/panel-right-close.js
var PanelRightClose = createLucideIcon("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);

// node_modules/lucide-react/dist/esm/icons/panel-right.js
var PanelRight = createLucideIcon("PanelRight", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);

// node_modules/lucide-react/dist/esm/icons/pencil.js
var Pencil = createLucideIcon("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);

// node_modules/lucide-react/dist/esm/icons/refresh-cw.js
var RefreshCw = createLucideIcon("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);

// node_modules/lucide-react/dist/esm/icons/scissors.js
var Scissors = createLucideIcon("Scissors", [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
]);

// node_modules/lucide-react/dist/esm/icons/trash-2.js
var Trash2 = createLucideIcon("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);

// src/panel.jsx
var inject = [
  "slots",
  "uiSession",
  "sessions",
  "sidebarRight",
  "remote",
  "remote.workspaceFiles"
];
var nameOf = (p) => p.split("/").pop();
var parent = (p) => p.split("/").slice(0, -1).join("/");
var join = (dir, name) => dir ? dir + "/" + name : name;
var key = "dsh-file-explorer.";
var cn = () => document.documentElement.lang?.startsWith("zh") || !document.documentElement.lang && navigator.language.startsWith("zh");
var tr = (a, b) => cn() ? a : b;
var clamp = (w) => Math.max(210, Math.min(460, w));
function Button({ label, icon: Icon2, ...props }) {
  return /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", title: label, "aria-label": label, ...props }, /* @__PURE__ */ import_react3.default.createElement(Icon2, { size: 16, strokeWidth: 1.7 }));
}
function Level({ dir = "", depth = 0, state }) {
  const {
    ctx,
    session,
    root,
    expanded,
    refresh,
    hidden,
    selected,
    open,
    menu
  } = state;
  const [data, set] = (0, import_react3.useState)(null);
  const path = dir ? root.replace(/[\\/]$/, "") + "/" + dir : root;
  const [revision, bump] = (0, import_react3.useState)(0);
  (0, import_react3.useEffect)(() => {
    const stream = ctx.remote.$stream({
      name: "Explorer " + path,
      open: (signal) => ctx.remote.workspaceFiles.changes(session, path, signal),
      ended: () => Error("Watch ended")
    });
    let closed = false, timer;
    async function watch() {
      for await (const event of stream) {
        if (closed) return;
        if (event.value.kind === "ready") event.accept();
        clearTimeout(timer);
        timer = setTimeout(() => bump((n) => n + 1), 120);
      }
    }
    watch().catch(() => {
      if (!closed) console.warn("Explorer watch unavailable");
    });
    return () => {
      closed = true;
      clearTimeout(timer);
      void stream.dispose();
    };
  }, [session, path]);
  (0, import_react3.useEffect)(() => {
    const abort = new AbortController();
    const done = (result) => {
      if (!abort.signal.aborted) set(result);
    };
    ctx.remote.workspaceFiles.list(session, path, abort.signal).then((r) => done(r.ok ? r.value : { error: r.error.message })).catch((e) => done({ error: e.message }));
    return () => abort.abort();
  }, [session, path, refresh, revision]);
  if (!data || data.error) return /* @__PURE__ */ import_react3.default.createElement("p", null, data?.error || "\u2026");
  const items = data.entries.filter(
    (e) => e.name !== ".dsh-explorer-trash" && (hidden || !e.name.startsWith("."))
  ).sort(
    (a, b) => Number(b.type === "directory") - Number(a.type === "directory") || a.name.localeCompare(b.name, void 0, { numeric: true })
  );
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, items.map(({ name, type }) => {
    const path2 = join(dir, name), folder = type === "directory", isOpen = expanded.has(path2), Arrow = isOpen ? ChevronDown : ChevronRight;
    const Icon2 = folder ? isOpen ? FolderOpen : Folder : /\.json$/i.test(name) ? FileJson : /\.(js|jsx|ts|tsx|css|py|rs|go|html|vue)$/i.test(name) ? FileCode2 : /\.(png|jpg|svg|webp)$/i.test(name) ? Image : FileText;
    const entry = { path: path2, folder };
    return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, { key: path2 }, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: "df-row",
        "data-selected": selected === path2,
        onContextMenu: (e) => menu(e, entry)
      },
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          className: "df-entry",
          title: path2,
          "aria-expanded": folder ? isOpen : void 0,
          style: { paddingLeft: 8 + depth * 15 },
          onClick: () => open(entry)
        },
        folder ? /* @__PURE__ */ import_react3.default.createElement(Arrow, { size: 13 }) : /* @__PURE__ */ import_react3.default.createElement("i", null),
        /* @__PURE__ */ import_react3.default.createElement(
          Icon2,
          {
            className: folder ? "df-folder" : Icon2 === FileCode2 ? "df-code" : "",
            size: 16,
            strokeWidth: 1.65
          }
        ),
        /* @__PURE__ */ import_react3.default.createElement("span", null, name)
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        Button,
        {
          label: tr("\u64CD\u4F5C", "Actions"),
          icon: Ellipsis,
          onClick: (e) => menu(e, entry)
        }
      )
    ), folder && isOpen && /* @__PURE__ */ import_react3.default.createElement(Level, { dir: path2, depth: depth + 1, state }));
  }), !items.length && /* @__PURE__ */ import_react3.default.createElement("p", { style: { paddingLeft: 20 + depth * 15 } }, tr("\u7A7A\u6587\u4EF6\u5939", "Empty folder")), data.truncated && /* @__PURE__ */ import_react3.default.createElement("p", null, tr("\u5217\u8868\u5DF2\u622A\u65AD", "Listing truncated")));
}
function Tree({ ctx, session, root, close, opened }) {
  const [expanded, expand] = (0, import_react3.useState)(/* @__PURE__ */ new Set()), [selected, select] = (0, import_react3.useState)(""), [refresh, reload] = (0, import_react3.useState)(0), [hidden, show] = (0, import_react3.useState)(false);
  const [popup, setMenu] = (0, import_react3.useState)(), [clip, setClip] = (0, import_react3.useState)(), [dialog, ask] = (0, import_react3.useState)(), [error, report] = (0, import_react3.useState)(""), [busy, setBusy] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    if (!opened) {
      setMenu();
      ask();
      report("");
    }
  }, [opened]);
  const rootEntry = { path: "", folder: true };
  const labels = {
    file: tr("\u65B0\u5EFA\u6587\u4EF6", "New file"),
    folder: tr("\u65B0\u5EFA\u6587\u4EF6\u5939", "New folder"),
    rename: tr("\u91CD\u547D\u540D", "Rename"),
    delete: tr("\u79FB\u5230\u56DE\u6536\u76EE\u5F55", "Move to trash"),
    copy: tr("\u590D\u5236", "Copy"),
    move: tr("\u526A\u5207", "Cut"),
    paste: tr("\u7C98\u8D34", "Paste"),
    path: tr("\u590D\u5236\u8DEF\u5F84", "Copy path")
  };
  function open({ path, folder }) {
    select(path);
    report("");
    if (folder) {
      const next = new Set(expanded);
      if (!next.delete(path)) next.add(path);
      expand(next);
      return;
    }
    try {
      ctx.sidebarRight.openResource(
        "dsh-resource://file/session/" + [session, ...path.split("/")].map(encodeURIComponent).join("/")
      );
    } catch (e) {
      report(e.message);
    }
  }
  function menu(e, entry) {
    e.preventDefault();
    e.stopPropagation();
    setMenu({
      entry,
      x: Math.min(
        e.clientX || e.currentTarget.getBoundingClientRect().left,
        innerWidth - 192
      ),
      y: Math.max(4, Math.min(e.clientY || 50, innerHeight - 310))
    });
  }
  function act(action, entry) {
    setMenu();
    report("");
    const { path, folder } = entry, dir = folder ? path : parent(path);
    if (action === "path")
      return navigator.clipboard.writeText(path ? root.replace(/[\\/]$/, "") + "/" + path : root).catch((e) => report(e.message));
    if (action === "copy" || action === "move") return setClip({ path, action });
    if (action === "paste")
      return submit({ ...clip, to: join(dir, nameOf(clip.path)) });
    ask({ action, path, dir });
  }
  async function submit(input) {
    setBusy(true);
    report("");
    try {
      const response = await fetch("/api/dsh-file-explorer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, session, root })
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error || response.statusText);
      if (input.action === "move" || input.action === "delete") setClip();
      const path = input.to || input.path;
      expand((prev) => {
        const next = new Set(prev);
        if (parent(path)) next.add(parent(path));
        return next;
      });
      select(input.action === "delete" ? "" : path);
      ask();
      reload((n) => n + 1);
    } catch (e) {
      report(e.message);
    } finally {
      setBusy(false);
    }
  }
  function confirm(e) {
    e.preventDefault();
    const { action, path, dir } = dialog;
    const name = e.target.elements.filename?.value;
    if (action === "delete") return submit({ action, path });
    if (!name || /[\\/]/.test(name))
      return report(tr("\u8BF7\u8F93\u5165\u5355\u4E2A\u540D\u79F0", "Enter a single name"));
    submit(
      action === "rename" ? { action: "move", path, to: join(parent(path), name) } : { action, path: join(dir, name) }
    );
  }
  const title = root?.split(/[\\/]/).filter(Boolean).pop() || root;
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("header", null, /* @__PURE__ */ import_react3.default.createElement(FolderTree, { size: 17 }), /* @__PURE__ */ import_react3.default.createElement("strong", null, tr("\u6587\u4EF6\u8D44\u6E90\u7BA1\u7406\u5668", "Explorer")), /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      icon: PanelRightClose,
      label: tr("\u6536\u8D77\u6587\u4EF6\u6811", "Collapse explorer"),
      onClick: close
    }
  )), root ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("section", { onContextMenu: (e) => menu(e, rootEntry) }, /* @__PURE__ */ import_react3.default.createElement("strong", { title: root }, title), /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      label: labels.file,
      icon: FilePlus2,
      onClick: () => act("file", rootEntry)
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      label: labels.folder,
      icon: FolderPlus,
      onClick: () => act("folder", rootEntry)
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      label: tr("\u5237\u65B0", "Refresh"),
      icon: RefreshCw,
      onClick: () => reload((n) => n + 1)
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      label: tr("\u9690\u85CF\u6587\u4EF6\u9009\u9879", "Toggle hidden files"),
      icon: hidden ? Eye : EyeOff,
      onClick: () => show(!hidden)
    }
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "df-list", onContextMenu: (e) => menu(e, rootEntry) }, /* @__PURE__ */ import_react3.default.createElement(
    Level,
    {
      state: {
        ctx,
        root,
        session,
        selected,
        refresh,
        expanded,
        hidden,
        open,
        menu
      }
    }
  ))) : /* @__PURE__ */ import_react3.default.createElement("p", null, tr("\u8BF7\u5148\u9009\u62E9\u5DE5\u4F5C\u533A", "Select a workspace first")), clip && /* @__PURE__ */ import_react3.default.createElement("button", { className: "df-note", onClick: () => setClip() }, labels[clip.action], " \xB7 ", nameOf(clip.path), " \xD7"), error && !dialog && /* @__PURE__ */ import_react3.default.createElement("button", { className: "df-note", role: "alert", onClick: () => report("") }, error, " \xD7"), popup && /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "df-shade",
      onPointerDown: () => setMenu(),
      onContextMenu: (e) => e.preventDefault()
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: "df-menu",
        style: { left: popup.x, top: popup.y },
        onPointerDown: (e) => e.stopPropagation()
      },
      Object.entries({
        file: FilePlus2,
        folder: FolderPlus,
        ...popup.entry.path ? { rename: Pencil, copy: Copy, move: Scissors } : {},
        ...clip ? { paste: Clipboard } : {},
        path: Link2,
        ...popup.entry.path ? { delete: Trash2 } : {}
      }).map(([id, Icon2]) => /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: id,
          disabled: busy,
          onClick: () => act(id, popup.entry)
        },
        /* @__PURE__ */ import_react3.default.createElement(Icon2, { size: 15 }),
        labels[id]
      ))
    )
  ), dialog && /* @__PURE__ */ import_react3.default.createElement("div", { className: "df-shade" }, /* @__PURE__ */ import_react3.default.createElement(
    "form",
    {
      role: "dialog",
      "aria-label": labels[dialog.action],
      onSubmit: confirm
    },
    /* @__PURE__ */ import_react3.default.createElement("strong", null, labels[dialog.action]),
    /* @__PURE__ */ import_react3.default.createElement("p", null, dialog.action === "delete" ? dialog.path + " \u2192 .dsh-explorer-trash/" : dialog.action === "rename" ? dialog.path : dialog.dir || title),
    dialog.action !== "delete" && /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        name: "filename",
        required: true,
        autoFocus: true,
        onFocus: (e) => e.target.select(),
        defaultValue: dialog.action === "rename" ? nameOf(dialog.path) : ""
      }
    ),
    error && /* @__PURE__ */ import_react3.default.createElement("p", { role: "alert" }, error),
    /* @__PURE__ */ import_react3.default.createElement("footer", null, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        disabled: busy,
        onClick: () => {
          ask();
          report("");
        }
      },
      tr("\u53D6\u6D88", "Cancel")
    ), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy }, tr("\u786E\u8BA4", "Confirm")))
  )), /* @__PURE__ */ import_react3.default.createElement(
    Escape,
    {
      dismiss: () => {
        if (!busy) {
          ask();
          setMenu();
          report("");
        }
      },
      active: !!dialog || !!popup
    }
  ));
}
function Escape({ active, dismiss }) {
  (0, import_react3.useEffect)(() => {
    if (!active) return;
    const handler = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        dismiss();
      }
    };
    window.addEventListener("keydown", handler, true);
    return () => window.removeEventListener("keydown", handler, true);
  }, [active, dismiss]);
  return null;
}
function HeaderControls({ ctx, opened, toggle, session }) {
  const [corner, setCorner] = (0, import_react3.useState)(null);
  (0, import_react3.useLayoutEffect)(() => {
    const selector = "[data-conversation-header-corner]";
    let host;
    const sync = () => {
      if (host?.isConnected && !host.closest("[hidden]")) return;
      host = Array.from(document.querySelectorAll(selector)).find(
        (node) => !node.closest("[hidden]")
      );
      setCorner(host);
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ["hidden"]
    });
    sync();
    return () => observer.disconnect();
  }, [session]);
  if (!corner) return null;
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, session && /* @__PURE__ */ import_react3.default.createElement(
      Button,
      {
        className: "df-toggle df-native-close",
        icon: PanelRight,
        label: tr("\u6536\u8D77\u9884\u89C8\u4E0E\u5DE5\u5177\u680F", "Collapse preview and tools"),
        "aria-pressed": "true",
        onClick: () => ctx.sidebarRight.toggleExpanded()
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      Button,
      {
        className: "df-toggle df-tree-toggle",
        icon: FolderTree,
        label: opened ? tr("\u6536\u8D77\u6587\u4EF6\u6811", "Collapse explorer") : tr("\u6253\u5F00\u6587\u4EF6\u6811", "Open explorer"),
        "aria-pressed": opened,
        "aria-controls": "df-explorer",
        "aria-keyshortcuts": "Control+Shift+E Meta+Shift+E",
        onClick: toggle
      }
    )),
    corner
  );
}
function Panel({ ctx, useSessions }) {
  const current = ctx.uiSession.adapter.current;
  const session = (0, import_react3.useSyncExternalStore)(
    (fn) => current.subscribe(fn),
    () => current.getSnapshot().key
  );
  const root = useSessions((s) => s.byId[session]?.cwd);
  const [opened, setOpen] = (0, import_react3.useState)(
    () => (localStorage.getItem(key + "open") ?? (innerWidth > 1100 ? "1" : "0")) === "1"
  );
  const [width, resize] = (0, import_react3.useState)(
    () => clamp(Number(localStorage.getItem(key + "width")) || 280)
  );
  const [drag, dragging] = (0, import_react3.useState)(false);
  (0, import_react3.useLayoutEffect)(() => {
    const html = document.documentElement;
    html.dataset.dfOpen = opened ? "yes" : "no";
    html.toggleAttribute("data-df-drag", drag);
    html.style.setProperty("--df-width", width + "px");
    return () => {
      delete html.dataset.dfOpen;
      html.removeAttribute("data-df-drag");
      html.style.removeProperty("--df-width");
    };
  }, [opened, width, drag]);
  (0, import_react3.useEffect)(() => {
    localStorage.setItem(key + "open", opened ? "1" : "0");
    if (!drag) localStorage.setItem(key + "width", width);
  }, [opened, width, drag]);
  (0, import_react3.useEffect)(() => {
    function toggle(e) {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code === "KeyE") {
        e.preventDefault();
        e.stopPropagation();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", toggle, true);
    return () => window.removeEventListener("keydown", toggle, true);
  }, []);
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(
    HeaderControls,
    {
      ctx,
      session,
      opened,
      toggle: () => setOpen((v) => !v)
    }
  ), (0, import_react_dom.createPortal)(
    /* @__PURE__ */ import_react3.default.createElement("aside", { id: "df-explorer", className: "df-panel", "data-open": opened }, opened && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: "df-grip",
        role: "separator",
        "aria-orientation": "vertical",
        tabIndex: 0,
        "aria-valuemin": 210,
        "aria-valuemax": 460,
        "aria-valuenow": width,
        onKeyDown: (e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key))
            resize(clamp(width + (e.key === "ArrowLeft" ? 10 : -10)));
        },
        onPointerDown: (e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging(true);
        },
        onPointerMove: (e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            resize(clamp(innerWidth - e.clientX));
        },
        onLostPointerCapture: () => dragging(false),
        onDoubleClick: () => resize(280)
      }
    )), /* @__PURE__ */ import_react3.default.createElement(
      Tree,
      {
        opened,
        key: session + ":" + root,
        ctx,
        session,
        root,
        close: () => setOpen(false)
      }
    )),
    document.body
  ));
}
function apply(ctx) {
  ctx.effect(
    () => ctx.slots.inject(
      "shell.overlay",
      () => ctx.slots.register(
        { name: "shell.overlay", id: "dsh-file-explorer" },
        (props) => /* @__PURE__ */ import_react3.default.createElement(Panel, { ctx, ...props })
      )
    ),
    "File explorer"
  );
}
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/clipboard.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/ellipsis.js:
lucide-react/dist/esm/icons/eye-off.js:
lucide-react/dist/esm/icons/eye.js:
lucide-react/dist/esm/icons/file-code-2.js:
lucide-react/dist/esm/icons/file-json.js:
lucide-react/dist/esm/icons/file-plus-2.js:
lucide-react/dist/esm/icons/file-text.js:
lucide-react/dist/esm/icons/folder-open.js:
lucide-react/dist/esm/icons/folder-plus.js:
lucide-react/dist/esm/icons/folder-tree.js:
lucide-react/dist/esm/icons/folder.js:
lucide-react/dist/esm/icons/image.js:
lucide-react/dist/esm/icons/link-2.js:
lucide-react/dist/esm/icons/panel-right-close.js:
lucide-react/dist/esm/icons/panel-right.js:
lucide-react/dist/esm/icons/pencil.js:
lucide-react/dist/esm/icons/refresh-cw.js:
lucide-react/dist/esm/icons/scissors.js:
lucide-react/dist/esm/icons/trash-2.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
return module.exports;}});
