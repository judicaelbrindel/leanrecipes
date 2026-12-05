// Mocked VS Code API integration tests, not a real VS Code extension-host session.
const assert = require('node:assert/strict');
const Module = require('node:module');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const commands = new Map();
const messages = [], insertions = [], errors = [];
let provider, receive, clipboard, onEditor, onClose, confirm = 'Replace selection', picker;
const disposable = () => ({ dispose() {} });
const uri = p => ({ fsPath: p, toString: () => p });
const selection = { isEmpty: true };
const doc = { uri: uri('/project/Proof.lean'), languageId: 'lean4', isClosed: false, version: 1 };
const editor = { document: doc, selection, viewColumn: 1,
  async insertSnippet(snippet, range, options) { insertions.push({ snippet, range, options }); return true; } };
const vscode = {
  Uri: { joinPath: (u, ...parts) => uri(path.join(u.fsPath, ...parts)) },
  SnippetString: class { constructor(value) { this.value = value; } },
  window: {
    activeTextEditor: editor,
    createOutputChannel: () => ({ appendLine() {}, dispose() {} }),
    registerWebviewViewProvider: (_, p) => { provider = p; return disposable(); },
    onDidChangeActiveTextEditor: fn => { onEditor = fn; return disposable(); },
    async showTextDocument(document) { editor.document = document; return editor; },
    async showWarningMessage() { return confirm; },
    async showErrorMessage(message) { errors.push(message); },
    createQuickPick() {
      picker = { ...disposable(), onDidChangeValue(fn) { this.change = fn; }, onDidAccept(fn) { this.accept = fn; }, onDidHide(fn) { this.hideCallback = fn; }, show() {}, hide() { this.hideCallback(); } };
      return picker;
    }
  },
  workspace: {
    onDidCloseTextDocument: fn => { onClose = fn; return disposable(); },
    asRelativePath: u => u.fsPath,
    async openTextDocument(options) { return { uri: uri('untitled:Example.lean'), languageId: options.language, isClosed: false, version: 1, content: options.content }; }
  },
  env: { clipboard: { async writeText(text) { clipboard = text; } } },
  commands: { registerCommand: (name, fn) => { commands.set(name, fn); return disposable(); }, async executeCommand() {} }
};
const load = Module._load;
Module._load = function(id, ...rest) { return id === 'vscode' ? vscode : load.call(this, id, ...rest); };
const extension = require(path.join(root, 'dist/extension.js'));
Module._load = load;
const context = { extensionUri: uri(root), subscriptions: [] };
let passed = 0;
function check(name, fn) { fn(); passed++; console.log('PASS mocked host: ' + name); }
(async () => {
  extension.activate(context);
  const view = { webview: {
    cspSource: 'vscode-webview:', asWebviewUri: u => u.toString(),
    async postMessage(m) { messages.push(m); },
    onDidReceiveMessage(fn) { receive = fn; return disposable(); }
  }, onDidDispose() { return disposable(); } };
  provider.resolveWebviewView(view);
  check('dedicated panel registered', () => assert(provider));
  check('CSP blocks runtime connections', () => assert(view.webview.html.includes("connect-src 'none'")));
  check('CSP has no unsafe inline script permission', () => assert(!view.webview.html.includes('unsafe-inline')));
  check('webview resource roots limited', () => assert.equal(view.webview.options.localResourceRoots.length, 2));
  await provider.onMessage({ type: 'ready' });
  check('ready delivers bundled local guides', () => assert(messages.some(m => m.type === 'init' && m.catalog.guides.length === 100)));
  await provider.onMessage({ type: 'insert', guideId: 'lucas-primality-certificate' });
  check('insertion uses native snippet tabstops', () => assert(insertions[0].snippet.value.includes('${2:65537}')));
  check('insertion preserves target range', () => assert.equal(insertions[0].range, selection));
  check('one undo group on insertion', () => assert(insertions[0].options.undoStopBefore && insertions[0].options.undoStopAfter));
  await provider.onMessage({ type: 'copyImports', guideId: 'lucas-primality-certificate' });
  check('imports copied separately', () => assert.equal(clipboard, 'import Mathlib.Tactic.Primality'));
  await assert.rejects(() => provider.onMessage({ type: 'insert', guideId: 'nonexistent' }), /Unknown guide/); passed++;
  const before = insertions.length;
  await provider.onMessage({ type: 'runShell', guideId: 'lucas-primality-certificate', code: 'evil' });
  check('unknown action ignored', () => assert.equal(insertions.length, before));
  editor.selection = { isEmpty: false }; confirm = undefined;
  await provider.onMessage({ type: 'insert', guideId: 'lucas-primality-certificate' });
  check('selection replacement requires consent', () => assert.equal(insertions.length, before));
  editor.selection = selection;
  vscode.window.activeTextEditor = undefined;
  await provider.onMessage({ type: 'insert', guideId: 'lucas-primality-certificate' });
  check('sidebar focus retains last Lean target', () => assert.equal(insertions.length, before + 1));
  doc.isClosed = true; onClose();
  await assert.rejects(() => provider.onMessage({ type: 'insert', guideId: 'lucas-primality-certificate' }), /Open and focus/); passed++;
  await provider.onMessage({ type: 'openExample', guideId: 'lucas-primality-certificate' });
  check('complete example includes imports', () => assert(editor.document.content.startsWith('import Mathlib.Tactic.Primality\n')));
  await commands.get('leanrecipes.search')(); picker.change('primalty certficate');
  check('QuickPick uses local fuzzy search', () => assert.equal(picker.items[0].guide.id, 'lucas-primality-certificate'));
  check('commands registered', () => assert(commands.has('leanrecipes.open') && commands.has('leanrecipes.search')));
  check('disposables tracked', () => assert(context.subscriptions.length >= 6));
  console.log(`\n${passed} mocked extension-host checks passed. Real VS Code host smoke test remains a release gate.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
