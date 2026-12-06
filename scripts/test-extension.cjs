// API regression tests. A separate test runs the real VS Code browser host.
const assert = require('node:assert/strict');
const Module = require('node:module');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const browser = process.argv[2] === 'browser';
const commands = new Map(), messages = [], insertions = [];
let provider, clipboard, onClose, confirm = 'Replace selection', picker, autoImports = false, configChanged;
const disposable = () => ({ dispose() {} });
const uri = p => ({ fsPath: p, toString: () => p });
class Position { constructor(line, character) { this.line = line; this.character = character; } }
class Range { constructor(start, end) { this.start = start; this.end = end; this.isEmpty = start.line === end.line && start.character === end.character; } }
function document(text = '') { return {
  uri: uri('/project/Proof.lean'), languageId: 'lean4', isClosed: false, version: 1, text,
  getText() { return this.text; },
  offsetAt(p) { const ls = this.text.split('\n'); return ls.slice(0,p.line).reduce((n,s)=>n+s.length+1,0)+p.character; },
  positionAt(n) { const ls=this.text.slice(0,n).split('\n'); return new Position(ls.length-1,ls.at(-1).length); }
}; }
let doc = document();
const selection = new Range(new Position(0,0),new Position(0,0));
const editor = { document: doc, selection, viewColumn: 1,
  async edit(callback, options) { const changes=[]; callback({insert:(p,text)=>changes.push({offset:this.document.offsetAt(p),text})}); for(const c of changes.sort((a,b)=>b.offset-a.offset)) this.document.text=this.document.text.slice(0,c.offset)+c.text+this.document.text.slice(c.offset); this.document.version++; this.lastEditOptions=options; return true; },
  async insertSnippet(snippet, range, options) { insertions.push({snippet,range,options}); return true; }
};
const vscode = {
  Uri: { joinPath: (u,...parts)=>uri(path.join(u.fsPath,...parts)) }, Position, Range,
  ConfigurationTarget: { Global:1, Workspace:2 }, SnippetString:class{constructor(value){this.value=value;}},
  window: {
    activeTextEditor:editor, createOutputChannel:()=>({appendLine(){},...disposable()}),
    registerWebviewViewProvider:(_,p)=>{provider=p;return disposable();},
    onDidChangeActiveTextEditor:()=>disposable(),
    async showTextDocument(document){editor.document=document;return editor;},
    async showWarningMessage(){return confirm;}, async showErrorMessage(){},
    createQuickPick(){picker={...disposable(),onDidChangeValue(fn){this.change=fn;},onDidAccept(fn){this.accept=fn;},onDidHide(fn){this.hidden=fn;},show(){},hide(){this.hidden();}};return picker;}
  },
  workspace:{
    workspaceFolders:undefined,
    onDidCloseTextDocument:fn=>{onClose=fn;return disposable();},
    onDidChangeConfiguration:fn=>{configChanged=fn;return disposable();},
    getConfiguration:()=>({get:()=>autoImports,async update(_,v){autoImports=v;configChanged?.({affectsConfiguration:()=>true});}}),
    asRelativePath:u=>u.fsPath,
    async openTextDocument(options){const d=document(options.content);d.languageId=options.language;return d;}
  },
  env:{clipboard:{async writeText(text){clipboard=text;}}},
  commands:{registerCommand:(name,fn)=>{commands.set(name,fn);return disposable();},async executeCommand(){}}
};
const load=Module._load;
const entry=path.join(root,browser?'dist/web-extension.js':'dist/extension.js');
Module._load=function(id,...rest){if(id==='vscode')return vscode;if(browser&&id!==entry)throw new Error('Browser extension unexpectedly required '+id);return load.call(this,id,...rest);};
let extension;
try{extension=require(entry);}finally{Module._load=load;}
let passed=0;
function check(name,fn){fn();passed++;console.log('PASS '+(browser?'browser':'desktop')+' mocked host: '+name);}
(async()=>{
  extension.activate({extensionUri:uri(root),subscriptions:[]});
  const view={webview:{cspSource:'vscode-webview:',asWebviewUri:u=>u.toString(),async postMessage(m){messages.push(m);},onDidReceiveMessage(){return disposable();}},onDidDispose:()=>disposable()};
  provider.resolveWebviewView(view);
  check('dedicated panel registered',()=>assert(provider));
  check('CSP blocks runtime network connections',()=>assert(view.webview.html.includes("connect-src 'none'")));
  check('no unsafe-inline CSP',()=>assert(!view.webview.html.includes('unsafe-inline')));
  check('webview resource roots limited',()=>assert.equal(view.webview.options.localResourceRoots.length,2));
  await provider.onMessage({type:'ready'});
  check('complete bundled catalog delivered',()=>assert(messages.some(m=>m.type==='init'&&m.catalog.guides.length===require(path.join(root,'generated/catalog.json')).guides.length)));
  check('automatic imports initially off',()=>assert(messages.some(m=>m.type==='settings'&&m.autoImports===false)));
  await provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'});
  check('native snippet keeps tabstops',()=>assert(insertions.at(-1).snippet.value.includes('${2:65537}')));
  check('target range preserved with imports off',()=>assert.equal(insertions.at(-1).range,selection));
  check('normal insertion undo boundaries',()=>assert(insertions.at(-1).options.undoStopBefore&&insertions.at(-1).options.undoStopAfter));
  check('imports not silently inserted',()=>assert.equal(doc.text,''));
  await provider.onMessage({type:'copyImports',guideId:'lucas-primality-certificate'});
  check('clipboard contains imports only',()=>assert.equal(clipboard,'import Mathlib.Tactic.Primality'));
  await assert.rejects(()=>provider.onMessage({type:'insert',guideId:'missing'}),/Unknown guide/);passed++;
  const before=insertions.length;
  await provider.onMessage({type:'runShell',guideId:'lucas-primality-certificate',code:'evil'});
  check('unknown action ignored',()=>assert.equal(insertions.length,before));
  editor.selection=new Range(new Position(0,0),new Position(0,1));confirm=undefined;
  await provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'});
  check('replacement requires consent',()=>assert.equal(insertions.length,before));
  editor.selection=selection;vscode.window.activeTextEditor=undefined;
  await provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'});
  check('last Lean target remembered',()=>assert.equal(insertions.length,before+1));
  doc.isClosed=true;onClose();
  await assert.rejects(()=>provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'}),/Open and focus/);passed++;
  await provider.onMessage({type:'openExample',guideId:'lucas-primality-certificate'});
  check('complete example includes import',()=>assert(editor.document.text.startsWith('import Mathlib.Tactic.Primality\n')));
  check('example opens in Lean mode',()=>assert.equal(editor.document.languageId,'lean4'));
  await commands.get('leanrecipes.search')();picker.change('primalty certficate');
  check('QuickPick fuzzy search',()=>assert.equal(picker.items[0].guide.id,'lucas-primality-certificate'));
  check('commands registered',()=>assert(commands.has('leanrecipes.open')&&commands.has('leanrecipes.search')));
  await provider.onMessage({type:'setAutoImports',enabled:'invalid'});
  check('malformed setting rejected',()=>assert.equal(autoImports,false));
  await provider.onMessage({type:'setAutoImports',enabled:true});
  check('explicit setting enabled',()=>assert.equal(autoImports,true));
  doc=document('-- License\n\n');editor.document=doc;editor.selection=new Range(doc.positionAt(doc.text.length),doc.positionAt(doc.text.length));
  vscode.window.activeTextEditor=editor;provider.remember(editor);
  await provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'});
  check('missing import added',()=>assert(doc.text.includes('import Mathlib.Tactic.Primality')));
  check('license comment remains first',()=>assert(doc.text.startsWith('-- License\n')));
  check('snippet range shifted after import insertion',()=>assert.equal(doc.offsetAt(insertions.at(-1).range.start),doc.text.length));
  check('imports and snippet join undo group',()=>assert(editor.lastEditOptions.undoStopBefore&&!editor.lastEditOptions.undoStopAfter&&!insertions.at(-1).options.undoStopBefore&&insertions.at(-1).options.undoStopAfter));
  const once=doc.text;
  editor.selection=new Range(doc.positionAt(once.length),doc.positionAt(once.length));
  await provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'});
  check('existing import not duplicated',()=>assert.equal(doc.text,once));
  doc=document('import Mathlib.Data.Nat.Basic\n\n');editor.document=doc;editor.selection=selection;provider.remember(editor);
  await assert.rejects(()=>provider.onMessage({type:'insert',guideId:'lucas-primality-certificate'}),/after the existing/);passed++;
  check('invalid insertion location leaves document intact',()=>assert.equal(doc.version,1));
  await provider.onMessage({type:'setAutoImports',enabled:false});
  check('automatic imports can be disabled',()=>assert.equal(autoImports,false));
  console.log(`\n${passed} ${browser?'browser':'desktop'} mocked extension-host checks passed.`);
})().catch(e=>{console.error(e);process.exitCode=1;});
