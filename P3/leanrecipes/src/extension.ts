import * as vscode from 'vscode';
import { readFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { Catalog, Guide, search, validateCatalog } from './core';

export function viewHtml(webview: vscode.Webview, extensionUri: vscode.Uri): string {
  const nonce = randomBytes(18).toString('base64');
  const script = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'dist', 'webview.js'));
  const style = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'media', 'styles.css'));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}'; font-src 'none'; img-src 'none'; connect-src 'none'; base-uri 'none'; form-action 'none';">
<link rel="stylesheet" href="${style}"><title>LeanRecipes</title></head>
<body><main id="app" aria-label="LeanRecipes methodological assistant"><p>Loading local proof guides…</p></main>
<script nonce="${nonce}" src="${script}"></script></body></html>`;
}
export function activate(context: vscode.ExtensionContext): void {
  const catalog: unknown = JSON.parse(readFileSync(vscode.Uri.joinPath(context.extensionUri, 'generated', 'catalog.json').fsPath, 'utf8'));
  validateCatalog(catalog);
  const output = vscode.window.createOutputChannel('LeanRecipes');
  context.subscriptions.push(output);
  const provider = new GuidesProvider(context, catalog, output);
  context.subscriptions.push(vscode.window.registerWebviewViewProvider('leanrecipes.guides', provider));
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(e => provider.remember(e)));
  context.subscriptions.push(vscode.workspace.onDidCloseTextDocument(() => provider.refreshTarget()));
  provider.remember(vscode.window.activeTextEditor);
  context.subscriptions.push(vscode.commands.registerCommand('leanrecipes.open', () => provider.reveal()));
  context.subscriptions.push(vscode.commands.registerCommand('leanrecipes.search', async () => {
    const picker = vscode.window.createQuickPick<vscode.QuickPickItem & { guide: Guide }>();
    picker.title = 'LeanRecipes — Find a proof guide';
    picker.placeholder = 'Describe your goal, e.g. verify a primality certificate';
    picker.matchOnDescription = true;
    const update = (query: string) => {
      picker.items = search(catalog.guides, query).map(({ guide }) => ({
        label: guide.title, description: guide.domain, detail: guide.summary, guide, alwaysShow: true
      }));
    };
    update('');
    picker.onDidChangeValue(update);
    picker.onDidAccept(() => {
      const selected = picker.selectedItems[0];
      if (selected) { void provider.reveal(selected.guide.id); picker.hide(); }
    });
    picker.onDidHide(() => picker.dispose());
    picker.show();
  }));
}

class GuidesProvider implements vscode.WebviewViewProvider {
  private view?: vscode.WebviewView;
  private lastEditor?: vscode.TextEditor;
  private pendingGuide?: string;
  private ready = false;
  constructor(private context: vscode.ExtensionContext, private catalog: Catalog, private output: vscode.OutputChannel) {}
  remember(editor?: vscode.TextEditor): void {
    if (editor && this.isLean(editor)) this.lastEditor = editor;
    this.refreshTarget();
  }
  private isLean(editor: vscode.TextEditor): boolean {
    return !editor.document.isClosed && editor.document.languageId === 'lean4';
  }
  private target(): vscode.TextEditor | undefined {
    const active = vscode.window.activeTextEditor;
    if (active && this.isLean(active)) return active;
    return this.lastEditor && this.isLean(this.lastEditor) ? this.lastEditor : undefined;
  }
  refreshTarget(): void {
    const editor = this.target();
    void this.view?.webview.postMessage({ type: 'target', name: editor ? vscode.workspace.asRelativePath(editor.document.uri) : null });
  }
  async reveal(guideId?: string): Promise<void> {
    if (guideId) this.pendingGuide = guideId;
    await vscode.commands.executeCommand('workbench.view.extension.leanrecipes');
    await vscode.commands.executeCommand('leanrecipes.guides.focus');
    this.sendInit();
  }
  resolveWebviewView(view: vscode.WebviewView): void {
    this.view = view;
    this.ready = false;
    view.webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, 'dist'), vscode.Uri.joinPath(this.context.extensionUri, 'media')]
    };
    view.webview.html = viewHtml(view.webview, this.context.extensionUri);
    this.context.subscriptions.push(view.webview.onDidReceiveMessage((message: unknown) => {
      void this.onMessage(message).catch((error: unknown) => {
        const detail = error instanceof Error ? error.message : 'Unknown local error';
        this.output.appendLine(detail);
        void vscode.window.showErrorMessage('LeanRecipes: ' + detail);
        void view.webview.postMessage({ type: 'feedback', text: detail, error: true });
      });
    }));
    this.context.subscriptions.push(view.onDidDispose(() => { if (this.view === view) { this.view = undefined; this.ready = false; } }));
  }
  private sendInit(): void {
    if (!this.ready) return;
    void this.view?.webview.postMessage({ type: 'init', catalog: this.catalog, selected: this.pendingGuide });
    this.pendingGuide = undefined;
    this.refreshTarget();
  }
  private async onMessage(value: unknown): Promise<void> {
    if (!value || typeof value !== 'object') return;
    const m = value as { type?: unknown; guideId?: unknown };
    if (m.type === 'ready') { this.ready = true; this.sendInit(); return; }
    if (!['insert', 'copyImports', 'openExample'].includes(String(m.type))) return;
    if (typeof m.guideId !== 'string') return;
    const guide = this.catalog.guides.find(g => g.id === m.guideId);
    if (!guide) throw new Error('Unknown guide. Reload the extension.');
    if (m.type === 'copyImports') {
      await vscode.env.clipboard.writeText(guide.imports.map(i => 'import ' + i).join('\n'));
      this.feedback('Required imports copied. Paste them at the top of the file.');
    } else if (m.type === 'openExample') {
      const document = await vscode.workspace.openTextDocument({ language: 'lean4', content: guide.imports.map(i => 'import ' + i).join('\n') + '\n\n' + guide.example });
      const editor = await vscode.window.showTextDocument(document, { preview: false });
      this.remember(editor);
      this.feedback('Complete example opened with imports. Lean checks it in your project environment.');
    } else {
      const target = this.target();
      if (!target) {
        throw new Error('Open and focus a Lean 4 (.lean) editor first. The official Lean extension supplies the lean4 language mode.');
      }
      const document = target.document, version = document.version, selection = target.selection;
      if (!selection.isEmpty) {
        const choice = await vscode.window.showWarningMessage('Replace the selected text with the LeanRecipes template?', { modal: true }, 'Replace selection');
        if (choice !== 'Replace selection') return;
      }
      const editor = await vscode.window.showTextDocument(document, { viewColumn: target.viewColumn, preserveFocus: false });
      if (document.isClosed || document.version !== version) throw new Error('The target changed. Place your cursor again and retry.');
      const ok = await editor.insertSnippet(new vscode.SnippetString(guide.template), selection, { undoStopBefore: true, undoStopAfter: true });
      if (!ok) throw new Error('VS Code could not insert into this document. Check that it is writable.');
      this.remember(editor);
      this.feedback('Template inserted. Press Tab to edit parameters. Imports are not added automatically; Lean must check your adaptation.');
    }
  }
  private feedback(text: string): void { void this.view?.webview.postMessage({ type: 'feedback', text, error: false }); }
}
export function deactivate(): void { /* No processes, servers or resources beyond VS Code disposables. */ }
