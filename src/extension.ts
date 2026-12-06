import * as vscode from 'vscode';
import bundled from '../generated/catalog.json';
import { Catalog, Guide, search, validateCatalog } from './core';
import { planImports } from './imports';

export function viewHtml(webview: vscode.Webview, extensionUri: vscode.Uri): string {
  const nonce = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(18)), n => n.toString(16).padStart(2, '0')).join('');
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
  const catalog: unknown = bundled;
  validateCatalog(catalog);
  const output = vscode.window.createOutputChannel('LeanRecipes');
  context.subscriptions.push(output);
  const provider = new GuidesProvider(context, catalog, output);
  context.subscriptions.push(vscode.window.registerWebviewViewProvider('leanrecipes.guides', provider));
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(e => provider.remember(e)));
  context.subscriptions.push(vscode.workspace.onDidCloseTextDocument(() => provider.refreshTarget()));
  context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(e => { if (e.affectsConfiguration('leanrecipes.autoImports')) provider.refreshSettings(); }));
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
    update(''); picker.onDidChangeValue(update);
    picker.onDidAccept(() => { const selected = picker.selectedItems[0]; if (selected) { void provider.reveal(selected.guide.id); picker.hide(); } });
    picker.onDidHide(() => picker.dispose()); picker.show();
  }));
}
class GuidesProvider implements vscode.WebviewViewProvider {
  private view?: vscode.WebviewView;
  private lastEditor?: vscode.TextEditor;
  private pendingGuide?: string;
  private ready = false;
  private inserting = false;
  constructor(private context: vscode.ExtensionContext, private catalog: Catalog, private output: vscode.OutputChannel) {}
  remember(editor?: vscode.TextEditor): void { if (editor && this.isLean(editor)) this.lastEditor = editor; this.refreshTarget(); }
  private isLean(editor: vscode.TextEditor): boolean { return !editor.document.isClosed && editor.document.languageId === 'lean4'; }
  private target(): vscode.TextEditor | undefined {
    const active = vscode.window.activeTextEditor;
    if (active && this.isLean(active)) return active;
    return this.lastEditor && this.isLean(this.lastEditor) ? this.lastEditor : undefined;
  }
  refreshTarget(): void {
    const editor = this.target();
    void this.view?.webview.postMessage({ type: 'target', name: editor ? vscode.workspace.asRelativePath(editor.document.uri) : null });
  }
  refreshSettings(): void {
    void this.view?.webview.postMessage({ type: 'settings', autoImports: vscode.workspace.getConfiguration('leanrecipes').get<boolean>('autoImports', false) });
  }
  async reveal(guideId?: string): Promise<void> {
    if (guideId) this.pendingGuide = guideId;
    await vscode.commands.executeCommand('workbench.view.extension.leanrecipes');
    await vscode.commands.executeCommand('leanrecipes.guides.focus'); this.sendInit();
  }
  resolveWebviewView(view: vscode.WebviewView): void {
    this.view = view; this.ready = false;
    view.webview.options = { enableScripts: true, localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, 'dist'), vscode.Uri.joinPath(this.context.extensionUri, 'media')] };
    view.webview.html = viewHtml(view.webview, this.context.extensionUri);
    this.context.subscriptions.push(view.webview.onDidReceiveMessage((message: unknown) => {
      void this.onMessage(message).catch((error: unknown) => {
        const detail = error instanceof Error ? error.message : 'Unknown local error';
        this.output.appendLine(detail); void vscode.window.showErrorMessage('LeanRecipes: ' + detail);
        void view.webview.postMessage({ type: 'feedback', text: detail, error: true });
      });
    }));
    this.context.subscriptions.push(view.onDidDispose(() => { if (this.view === view) { this.view = undefined; this.ready = false; } }));
  }
  private sendInit(): void {
    if (!this.ready) return;
    void this.view?.webview.postMessage({ type: 'init', catalog: this.catalog, selected: this.pendingGuide });
    this.pendingGuide = undefined; this.refreshTarget(); this.refreshSettings();
  }
  private async onMessage(value: unknown): Promise<void> {
    if (!value || typeof value !== 'object') return;
    const m = value as { type?: unknown; guideId?: unknown; enabled?: unknown };
    if (m.type === 'ready') { this.ready = true; this.sendInit(); return; }
    if (m.type === 'setAutoImports') {
      if (typeof m.enabled !== 'boolean') return;
      const scope = vscode.workspace.workspaceFolders?.length ? vscode.ConfigurationTarget.Workspace : vscode.ConfigurationTarget.Global;
      await vscode.workspace.getConfiguration('leanrecipes').update('autoImports', m.enabled, scope);
      this.refreshSettings(); this.feedback('Automatic imports ' + (m.enabled ? 'enabled.' : 'disabled.')); return;
    }
    if (!['insert', 'copyImports', 'openExample'].includes(String(m.type)) || typeof m.guideId !== 'string') return;
    const guide = this.catalog.guides.find(g => g.id === m.guideId);
    if (!guide) throw new Error('Unknown guide. Reload the extension.');
    if (m.type === 'copyImports') {
      await vscode.env.clipboard.writeText(guide.imports.map(i => 'import ' + i).join('\n'));
      this.feedback('Required imports copied. Paste them at the top of the file.');
    } else if (m.type === 'openExample') {
      const document = await vscode.workspace.openTextDocument({ language: 'lean4', content: guide.imports.map(i => 'import ' + i).join('\n') + '\n\n' + guide.example });
      this.remember(await vscode.window.showTextDocument(document, { preview: false }));
      this.feedback('Complete example opened with imports. This does not run Lean; proof checking needs your project environment.');
    } else {
      if (this.inserting) throw new Error('An insertion is already in progress.');
      this.inserting = true;
      try { await this.insert(guide); } finally { this.inserting = false; }
    }
  }
  private async insert(guide: Guide): Promise<void> {
    const target = this.target();
    if (!target) throw new Error('Open and focus a Lean (.lean) editor first.');
    const document = target.document, version = document.version, selection = target.selection;
    const auto = vscode.workspace.getConfiguration('leanrecipes').get<boolean>('autoImports', false);
    const plan = auto ? planImports(document.getText(), guide.imports) : { offset: 0, text: '', added: [] };
    const start = document.offsetAt(selection.start), end = document.offsetAt(selection.end);
    if (plan.text && start < plan.offset) throw new Error('Place the insertion cursor after the existing file header and imports, then retry.');
    if (!selection.isEmpty) {
      const choice = await vscode.window.showWarningMessage('Replace the selected text with the LeanRecipes template?', { modal: true }, 'Replace selection');
      if (choice !== 'Replace selection') return;
    }
    const editor = await vscode.window.showTextDocument(document, { viewColumn: target.viewColumn, preserveFocus: false });
    if (document.isClosed || document.version !== version) throw new Error('The target changed. Place your cursor again and retry.');
    let range: vscode.Range = selection;
    if (plan.text) {
      const ok = await editor.edit(edit => edit.insert(document.positionAt(plan.offset), plan.text), { undoStopBefore: true, undoStopAfter: false });
      if (!ok) throw new Error('Could not add imports. Check that the document is writable.');
      if (document.isClosed || document.version !== version + 1) throw new Error('The document changed during import insertion. Check the imports, then retry.');
      range = new vscode.Range(document.positionAt(start + plan.text.length), document.positionAt(end + plan.text.length));
    }
    const ok = await editor.insertSnippet(new vscode.SnippetString(guide.template), range, { undoStopBefore: !plan.text, undoStopAfter: true });
    if (!ok) throw new Error(plan.text ? 'Snippet insertion failed after imports were added. Undo to revert the imports, then check the document.' : 'VS Code could not insert into this document. Check that it is writable.');
    this.remember(editor);
    this.feedback('Template inserted. Press Tab to edit parameters. ' + (auto ? `${plan.added.length} missing import(s) added. ` : 'Imports were not added automatically. ') + 'Lean must check your adaptation.');
  }
  private feedback(text: string): void { void this.view?.webview.postMessage({ type: 'feedback', text, error: false }); }
}
export function deactivate(): void { /* VS Code disposables own all runtime resources. */ }
