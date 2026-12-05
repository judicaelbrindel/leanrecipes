"use strict";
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
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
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

// ../../../tmp/leanrecipes-v020/src/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate,
  deactivate: () => deactivate,
  viewHtml: () => viewHtml
});
module.exports = __toCommonJS(extension_exports);
var vscode = __toESM(require("vscode"));
var import_node_fs = require("node:fs");
var import_node_crypto = require("node:crypto");

// ../../../tmp/leanrecipes-v020/src/core.ts
function normalize(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
var stop = /* @__PURE__ */ new Set(["a", "an", "the", "i", "to", "of", "in", "on", "for", "how", "do", "can", "my", "want", "please"]);
function terms(text) {
  return normalize(text).split(" ").filter((w) => w && !stop.has(w));
}
function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = old;
    }
  }
  return row[b.length];
}
function search(guides, query, domain = "") {
  const q = terms(query).slice(0, 24);
  return guides.filter((g) => !domain || g.domain === domain).map((guide) => {
    if (!q.length) return { guide, score: 1 };
    const fields = [
      [guide.title, 8],
      [guide.goals.join(" "), 6],
      [guide.keywords.join(" "), 7],
      [guide.domain, 3],
      [guide.summary, 3],
      [guide.strategy + " " + guide.steps.join(" "), 1]
    ];
    let score = 0, matches = 0;
    for (const token of q) {
      let best = 0;
      for (const [field, weight] of fields) {
        const words = terms(field);
        for (const word of words) {
          if (word === token) best = Math.max(best, weight);
          else if (token.length >= 3 && word.startsWith(token)) best = Math.max(best, weight * 0.75);
          else if (token.length >= 5 && Math.abs(word.length - token.length) <= 2 && distance(word, token) <= (token.length >= 8 ? 2 : 1)) best = Math.max(best, weight * 0.55);
        }
      }
      if (best) matches++;
      score += best;
    }
    if (matches / q.length < 0.5) score = 0;
    return { guide, score };
  }).filter((h) => h.score > 0).sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title));
}
function expandTemplate(template) {
  const defaults = /* @__PURE__ */ new Map();
  for (const m of template.matchAll(/\$\{([1-9]\d*):([^{}$\\\n]*)\}/g)) {
    if (defaults.has(m[1]) && defaults.get(m[1]) !== m[2]) throw new Error("Conflicting snippet defaults");
    defaults.set(m[1], m[2]);
  }
  const expanded = template.replace(/\$\{([1-9]\d*):([^{}$\\\n]*)\}|\$(\d+)/g, (_all, id, value, mirror) => {
    if (id) return value;
    if (mirror === "0") return "";
    if (!defaults.has(mirror)) throw new Error("Undefined snippet mirror $" + mirror);
    return defaults.get(mirror);
  });
  if (expanded.includes("$") || expanded.includes("\\")) throw new Error("Unsupported snippet syntax");
  return expanded;
}
function validateCatalog(value) {
  const c = value;
  if (!c || c.schemaVersion !== 1 || !Array.isArray(c.guides) || c.guides.length === 0) throw new Error("Invalid catalog");
  if (!c.compatibility || typeof c.compatibility.compiled !== "boolean" || typeof c.compatibility.lean !== "string" || !/^[0-9a-f]{40}$/.test(c.compatibility.mathlib) || typeof c.compatibility.note !== "string") throw new Error("Missing pinned compatibility");
  const ids = /* @__PURE__ */ new Set(), prefixes = /* @__PURE__ */ new Set();
  const arrays = ["goals", "keywords", "prefixes", "prerequisites", "steps", "imports", "limitations", "related"];
  for (const g of c.guides) {
    if (!g || typeof g.id !== "string" || !/^[a-z][a-z0-9-]+$/.test(g.id) || ids.has(g.id)) throw new Error("Invalid or duplicate guide ID");
    ids.add(g.id);
    if (!["Workflow", "Building block"].includes(g.level)) throw new Error(g.id + ": invalid recipe level");
    for (const key of ["title", "domain", "summary", "strategy", "example", "template"])
      if (typeof g[key] !== "string" || !g[key].trim()) throw new Error(g.id + ": missing " + key);
    for (const key of arrays)
      if (!Array.isArray(g[key]) || g[key].some((x) => typeof x !== "string" || !x.trim()) || key !== "related" && !g[key].length) throw new Error(g.id + ": invalid " + key);
    if (!Array.isArray(g.tactics) || !g.tactics.length || g.tactics.some((t) => !t || typeof t.name !== "string" || typeof t.why !== "string")) throw new Error(g.id + ": invalid tactics");
    if (!Array.isArray(g.adaptations) || !g.adaptations.length || g.adaptations.some((a) => !a || typeof a.parameter !== "string" || typeof a.instruction !== "string")) throw new Error(g.id + ": invalid adaptation guide");
    if (!Array.isArray(g.references) || g.references.some((r) => !r || typeof r.label !== "string" || typeof r.url !== "string" || !r.url.startsWith("https://"))) throw new Error(g.id + ": invalid references");
    for (const p of g.prefixes) {
      if (!/^lean-[a-z0-9-]+$/.test(p) || prefixes.has(p)) throw new Error("Invalid or duplicate prefix " + p);
      prefixes.add(p);
    }
    if (g.imports.some((i) => !/^Mathlib(?:\.[A-Za-z0-9_]+)*$/.test(i))) throw new Error(g.id + ": invalid import");
    if (/\b(sorry|admit|axiom|unsafe|native_decide)\b/.test(g.example.replace(/--[^\n]*/g, ""))) throw new Error(g.id + ": disallowed proof shortcut");
    if (expandTemplate(g.template) !== g.example) throw new Error(g.id + ": template defaults differ from example");
  }
  for (const g of c.guides) for (const r of g.related) if (!ids.has(r)) throw new Error("Unknown related guide " + r);
  if (!Array.isArray(c.paths) || !c.paths.length) throw new Error("Missing objective paths");
  const pathIds = /* @__PURE__ */ new Set();
  for (const p of c.paths) {
    if (!p || typeof p.id !== "string" || pathIds.has(p.id) || typeof p.title !== "string" || typeof p.question !== "string" || !Array.isArray(p.choices) || !p.choices.length) throw new Error("Invalid objective path");
    pathIds.add(p.id);
    for (const ch of p.choices) {
      if (!ch || typeof ch.label !== "string" || typeof ch.description !== "string" || !Array.isArray(ch.guideIds) || !ch.guideIds.length || ch.guideIds.some((id) => !ids.has(id))) throw new Error("Invalid path choice");
    }
  }
}

// ../../../tmp/leanrecipes-v020/src/extension.ts
function viewHtml(webview, extensionUri) {
  const nonce = (0, import_node_crypto.randomBytes)(18).toString("base64");
  const script = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, "dist", "webview.js"));
  const style = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, "media", "styles.css"));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}'; font-src 'none'; img-src 'none'; connect-src 'none'; base-uri 'none'; form-action 'none';">
<link rel="stylesheet" href="${style}"><title>LeanRecipes</title></head>
<body><main id="app" aria-label="LeanRecipes methodological assistant"><p>Loading local proof guides\u2026</p></main>
<script nonce="${nonce}" src="${script}"></script></body></html>`;
}
function activate(context) {
  const catalog = JSON.parse((0, import_node_fs.readFileSync)(vscode.Uri.joinPath(context.extensionUri, "generated", "catalog.json").fsPath, "utf8"));
  validateCatalog(catalog);
  const output = vscode.window.createOutputChannel("LeanRecipes");
  context.subscriptions.push(output);
  const provider = new GuidesProvider(context, catalog, output);
  context.subscriptions.push(vscode.window.registerWebviewViewProvider("leanrecipes.guides", provider));
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor((e) => provider.remember(e)));
  context.subscriptions.push(vscode.workspace.onDidCloseTextDocument(() => provider.refreshTarget()));
  provider.remember(vscode.window.activeTextEditor);
  context.subscriptions.push(vscode.commands.registerCommand("leanrecipes.open", () => provider.reveal()));
  context.subscriptions.push(vscode.commands.registerCommand("leanrecipes.search", async () => {
    const picker = vscode.window.createQuickPick();
    picker.title = "LeanRecipes \u2014 Find a proof guide";
    picker.placeholder = "Describe your goal, e.g. verify a primality certificate";
    picker.matchOnDescription = true;
    const update = (query) => {
      picker.items = search(catalog.guides, query).map(({ guide }) => ({
        label: guide.title,
        description: guide.domain,
        detail: guide.summary,
        guide,
        alwaysShow: true
      }));
    };
    update("");
    picker.onDidChangeValue(update);
    picker.onDidAccept(() => {
      const selected = picker.selectedItems[0];
      if (selected) {
        void provider.reveal(selected.guide.id);
        picker.hide();
      }
    });
    picker.onDidHide(() => picker.dispose());
    picker.show();
  }));
}
var GuidesProvider = class {
  constructor(context, catalog, output) {
    this.context = context;
    this.catalog = catalog;
    this.output = output;
  }
  context;
  catalog;
  output;
  view;
  lastEditor;
  pendingGuide;
  ready = false;
  remember(editor) {
    if (editor && this.isLean(editor)) this.lastEditor = editor;
    this.refreshTarget();
  }
  isLean(editor) {
    return !editor.document.isClosed && editor.document.languageId === "lean4";
  }
  target() {
    const active = vscode.window.activeTextEditor;
    if (active && this.isLean(active)) return active;
    return this.lastEditor && this.isLean(this.lastEditor) ? this.lastEditor : void 0;
  }
  refreshTarget() {
    const editor = this.target();
    void this.view?.webview.postMessage({ type: "target", name: editor ? vscode.workspace.asRelativePath(editor.document.uri) : null });
  }
  async reveal(guideId) {
    if (guideId) this.pendingGuide = guideId;
    await vscode.commands.executeCommand("workbench.view.extension.leanrecipes");
    await vscode.commands.executeCommand("leanrecipes.guides.focus");
    this.sendInit();
  }
  resolveWebviewView(view) {
    this.view = view;
    this.ready = false;
    view.webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, "dist"), vscode.Uri.joinPath(this.context.extensionUri, "media")]
    };
    view.webview.html = viewHtml(view.webview, this.context.extensionUri);
    this.context.subscriptions.push(view.webview.onDidReceiveMessage((message) => {
      void this.onMessage(message).catch((error) => {
        const detail = error instanceof Error ? error.message : "Unknown local error";
        this.output.appendLine(detail);
        void vscode.window.showErrorMessage("LeanRecipes: " + detail);
        void view.webview.postMessage({ type: "feedback", text: detail, error: true });
      });
    }));
    this.context.subscriptions.push(view.onDidDispose(() => {
      if (this.view === view) {
        this.view = void 0;
        this.ready = false;
      }
    }));
  }
  sendInit() {
    if (!this.ready) return;
    void this.view?.webview.postMessage({ type: "init", catalog: this.catalog, selected: this.pendingGuide });
    this.pendingGuide = void 0;
    this.refreshTarget();
  }
  async onMessage(value) {
    if (!value || typeof value !== "object") return;
    const m = value;
    if (m.type === "ready") {
      this.ready = true;
      this.sendInit();
      return;
    }
    if (!["insert", "copyImports", "openExample"].includes(String(m.type))) return;
    if (typeof m.guideId !== "string") return;
    const guide = this.catalog.guides.find((g) => g.id === m.guideId);
    if (!guide) throw new Error("Unknown guide. Reload the extension.");
    if (m.type === "copyImports") {
      await vscode.env.clipboard.writeText(guide.imports.map((i) => "import " + i).join("\n"));
      this.feedback("Required imports copied. Paste them at the top of the file.");
    } else if (m.type === "openExample") {
      const document = await vscode.workspace.openTextDocument({ language: "lean4", content: guide.imports.map((i) => "import " + i).join("\n") + "\n\n" + guide.example });
      const editor = await vscode.window.showTextDocument(document, { preview: false });
      this.remember(editor);
      this.feedback("Complete example opened with imports. Lean checks it in your project environment.");
    } else {
      const target = this.target();
      if (!target) {
        throw new Error("Open and focus a Lean 4 (.lean) editor first. The official Lean extension supplies the lean4 language mode.");
      }
      const document = target.document, version = document.version, selection = target.selection;
      if (!selection.isEmpty) {
        const choice = await vscode.window.showWarningMessage("Replace the selected text with the LeanRecipes template?", { modal: true }, "Replace selection");
        if (choice !== "Replace selection") return;
      }
      const editor = await vscode.window.showTextDocument(document, { viewColumn: target.viewColumn, preserveFocus: false });
      if (document.isClosed || document.version !== version) throw new Error("The target changed. Place your cursor again and retry.");
      const ok = await editor.insertSnippet(new vscode.SnippetString(guide.template), selection, { undoStopBefore: true, undoStopAfter: true });
      if (!ok) throw new Error("VS Code could not insert into this document. Check that it is writable.");
      this.remember(editor);
      this.feedback("Template inserted. Press Tab to edit parameters. Imports are not added automatically; Lean must check your adaptation.");
    }
  }
  feedback(text) {
    void this.view?.webview.postMessage({ type: "feedback", text, error: false });
  }
};
function deactivate() {
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  activate,
  deactivate,
  viewHtml
});
