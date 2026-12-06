import { Catalog, Guide, search } from '../src/core';
declare function acquireVsCodeApi(): { postMessage(value: unknown): void; getState(): unknown; setState(value: unknown): void };
const api = acquireVsCodeApi();
const saved = (api.getState() || {}) as { query?: string; domain?: string; selected?: string; pathId?: string; choiceIndex?: number };
let catalog: Catalog | undefined;
let query = typeof saved.query === 'string' ? saved.query.slice(0, 300) : '';
let domain = typeof saved.domain === 'string' ? saved.domain : '';
let selected = typeof saved.selected === 'string' ? saved.selected : '';
let showSnippet = false;
let pathId = typeof saved.pathId === 'string' ? saved.pathId : '';
let choiceIndex = Number.isInteger(saved.choiceIndex) ? saved.choiceIndex! : -1;
const app = document.getElementById('app')!;
app.replaceChildren();
function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag); e.textContent = text;
  if (className) e.className = className;
  return e;
}
function list(items: string[], ordered = false): HTMLElement {
  const out = el(ordered ? 'ol' : 'ul'); items.forEach(t => out.append(el('li', t))); return out;
}
function button(text: string, action: () => void, secondary = false): HTMLButtonElement {
  const b = el('button', text, secondary ? 'secondary' : ''); b.type = 'button'; b.addEventListener('click', action); return b;
}
function persist(): void { api.setState({ query, domain, selected, pathId, choiceIndex }); }
function send(type: string): void { api.postMessage({ type, guideId: selected }); }
const header = el('header');
header.append(el('p', 'LOCAL · OPEN SOURCE · NO AI SERVICE', 'eyebrow'), el('h1', 'LeanRecipes'), el('p', 'From mathematical intent to a structured Lean proof.', 'intro'));
const label = el('label', 'What do you want to prove or certify?'); label.htmlFor = 'search';
const input = el('input'); input.id = 'search'; input.type = 'search'; input.maxLength = 300; input.value = query;
input.placeholder = 'e.g. verify a primality certificate'; input.autocomplete = 'off'; input.spellcheck = false;
const filter = el('select'); filter.setAttribute('aria-label', 'Filter by mathematical domain');
const orientation = el('details', '', 'orientation');
orientation.append(el('summary', 'Not sure which method? Choose a goal'));
const pathLabel = el('label', 'Research objective'); pathLabel.htmlFor = 'objective-path';
const pathSelect = el('select'); pathSelect.id = 'objective-path';
const question = el('div', '', 'path-question');
orientation.append(pathLabel, pathSelect, question);
const count = el('p', '', 'muted'); count.setAttribute('role', 'status');
const results = el('nav'); results.setAttribute('aria-label', 'Matching proof guides');
const detail = el('article'); detail.id = 'guide';
const target = el('p', 'Target: no Lean editor focused yet.', 'target');
const feedback = el('p', '', 'feedback'); feedback.setAttribute('role', 'status');
const searchBox = el('section', '', 'search-box'); searchBox.setAttribute('aria-label', 'Search guides');
searchBox.append(label, input, filter, count, results);
const importOptions = el('label', '', 'import-option');
const autoImports = el('input'); autoImports.type = 'checkbox'; autoImports.id = 'auto-imports';
importOptions.htmlFor = autoImports.id;
importOptions.append(autoImports, document.createTextNode(' Add missing imports when inserting (optional)'));
autoImports.addEventListener('change', () => api.postMessage({ type: 'setAutoImports', enabled: autoImports.checked }));
app.append(header, orientation, searchBox, importOptions, target, feedback, detail);
function clearPath(): void { pathId = ''; choiceIndex = -1; pathSelect.value = ''; renderOrientation(); }
function renderOrientation(): void {
  question.replaceChildren();
  const p = catalog?.paths.find(p => p.id === pathId);
  if (!p) { pathId = ''; choiceIndex = -1; return; }
  question.append(el('h4', p.question));
  p.choices.forEach((ch, index) => {
    const b = button('', () => {
      choiceIndex = index; query = ''; input.value = ''; domain = ''; filter.value = '';
      renderOrientation(); renderResults(); persist();
    }, true);
    b.className = 'path-choice' + (choiceIndex === index ? ' selected' : '');
    b.setAttribute('aria-pressed', String(choiceIndex === index));
    b.append(el('strong', ch.label), el('span', ch.description)); question.append(b);
  });
  question.append(button('Clear guided selection', () => { clearPath(); renderResults(); persist(); }, true));
}
pathSelect.addEventListener('change', () => {
  pathId = pathSelect.value; choiceIndex = -1; query = ''; input.value = ''; domain = ''; filter.value = '';
  renderOrientation(); renderResults(); persist();
});
input.addEventListener('input', () => { query = input.value; clearPath(); renderResults(); persist(); });
filter.addEventListener('change', () => { domain = filter.value; clearPath(); renderResults(); persist(); });
function renderResults(): void {
  if (!catalog) return;
  const choice = catalog.paths.find(p => p.id === pathId)?.choices[choiceIndex];
  const pool = choice ? catalog.guides.filter(g => choice.guideIds.includes(g.id)) : catalog.guides;
  const hits = search(pool, query, domain);
  count.textContent = `${hits.length} matching recipe${hits.length === 1 ? '' : 's'} · ${catalog.guides.length} in the local library${choice ? ' · guided selection' : ''}`;
  results.replaceChildren();
  if (!hits.length) {
    results.append(el('p', 'No matching guide in this local library. Try a more specific method, a synonym, or a different domain. The assistant does not generate missing proofs.', 'empty'));
    detail.replaceChildren(); return;
  }
  if (!hits.some(h => h.guide.id === selected)) selected = hits[0].guide.id;
  for (const { guide } of hits) {
    const b = button('', () => { selected = guide.id; showSnippet = false; persist(); renderResults(); });
    b.className = 'result' + (selected === guide.id ? ' selected' : '');
    b.setAttribute('aria-current', selected === guide.id ? 'true' : 'false');
    b.append(el('span', guide.domain, 'domain'), el('strong', guide.title), el('span', guide.summary, 'result-summary'));
    results.append(b);
  }
  renderGuide(catalog.guides.find(g => g.id === selected)!);
}
function section(title: string): HTMLElement { const s = el('section', '', 'guide-section'); s.append(el('h3', title)); detail.append(s); return s; }
function renderGuide(g: Guide): void {
  if (!catalog) return;
  detail.replaceChildren();
  detail.append(el('p', g.domain + ' · ' + g.level, 'eyebrow'), el('h2', g.title));
  const status = catalog.compatibility.compiled ? 'Example compiled in the reference environment' : 'Example compilation not yet recorded';
  detail.append(el('p', status, 'verification'), el('p', `Lean ${catalog.compatibility.lean} · Mathlib ${catalog.compatibility.mathlib.slice(0, 12)}`, 'muted'));
  const a = section('1. Goal & prerequisites');
  a.append(el('p', g.summary), list(g.prerequisites));
  const b = section('2. How it works in Lean');
  b.append(el('p', g.strategy), list(g.steps, true), el('h4', 'Required imports'));
  const imports = el('pre'); imports.append(el('code', g.imports.map(i => 'import ' + i).join('\n'))); b.append(imports);
  b.append(button('Copy required imports', () => send('copyImports'), true), el('h4', 'Key tactics & proof steps'));
  const dl = el('dl');
  for (const t of g.tactics) dl.append(el('dt', t.name), el('dd', t.why)); b.append(dl);
  const c = section('3. Documented code template');
  const switcher = button(showSnippet ? 'Show example defaults' : 'Show snippet tabstops', () => { showSnippet = !showSnippet; renderGuide(g); }, true);
  switcher.setAttribute('aria-pressed', String(showSnippet));
  const pre = el('pre', '', 'lean-code'); const code = el('code');
  highlight(code, showSnippet ? g.template : g.example); pre.append(code);
  c.append(el('p', 'Defaults form a complete example. This is a top-level declaration template: insert outside an existing proof.', 'muted'), switcher, pre, button('Open complete example', () => send('openExample'), true));
  const d = section('4. Adapt it to your project');
  const ad = el('dl'); for (const x of g.adaptations) ad.append(el('dt', x.parameter), el('dd', x.instruction));
  d.append(ad, el('h4', 'Limits & remaining proof obligations'), list(g.limitations));
  const actions = el('div', '', 'actions'); actions.append(button('Insert template into .lean', () => send('insert'))); d.append(actions);
  d.append(el('p', 'Tab edits the parameters. Automatic imports are optional and off by default. Your adapted proof must be checked by Lean in your own project.', 'muted'));
  const related = el('div', '', 'related');
  for (const id of g.related) {
    const other = catalog.guides.find(x => x.id === id);
    if (other) related.append(button('Related: ' + other.title, () => { selected = id; query = ''; input.value = ''; domain = ''; filter.value = ''; clearPath(); persist(); renderResults(); detail.scrollIntoView({ block: 'start' }); }, true));
  }
  d.append(related);
  const refs = el('details'); refs.append(el('summary', 'Sources & compatibility'));
  refs.append(el('p', catalog.compatibility.note));
  for (const ref of g.references) {
    refs.append(el('p', ref.label), el('p', ref.url, 'source-url'));
  }
  refs.append(el('p', 'Reference URLs are displayed as text. The extension does not fetch them.'));
  d.append(refs);
}
function highlight(code: HTMLElement, text: string): void {
  // Every token is inserted as text, never interpreted as HTML.
  const pattern = /--[^\n]*|\b(?:theorem|lemma|by|have|exact|apply|induction|with|zero|succ|def|import|fun|let|in)\b|\b(?:primality|nlinarith|linarith|decide|simp|norm_num)\b|\b\d+\b/g;
  let cursor = 0;
  for (const m of text.matchAll(pattern)) {
    code.append(document.createTextNode(text.slice(cursor, m.index)));
    const value = m[0];
    code.append(el('span', value, value.startsWith('--') ? 'token-comment' : /^\d+$/.test(value) ? 'token-number' : /^(primality|nlinarith|linarith|decide|simp|norm_num)$/.test(value) ? 'token-tactic' : 'token-keyword'));
    cursor = m.index! + value.length;
  }
  code.append(document.createTextNode(text.slice(cursor)));
}
window.addEventListener('message', event => {
  const m = event.data;
  if (!m || typeof m !== 'object') return;
  if (m.type === 'init' && m.catalog) {
    catalog = m.catalog as Catalog;
    if (typeof m.selected === 'string') { selected = m.selected; query = ''; input.value = ''; domain = ''; pathId = ''; choiceIndex = -1; }
    pathSelect.replaceChildren(new Option('Select an objective', ''));
    catalog.paths.forEach(p => pathSelect.append(new Option(p.title, p.id)));
    if (!catalog.paths.some(p => p.id === pathId)) { pathId = ''; choiceIndex = -1; }
    pathSelect.value = pathId; renderOrientation();
    filter.replaceChildren(new Option('All domains', ''));
    [...new Set(catalog.guides.map(g => g.domain))].sort().forEach(d => filter.append(new Option(d, d)));
    if (![...filter.options].some(o => o.value === domain)) domain = '';
    filter.value = domain; renderResults(); persist();
  } else if (m.type === 'settings' && typeof m.autoImports === 'boolean') {
    autoImports.checked = m.autoImports;
  } else if (m.type === 'target') {
    target.textContent = m.name ? 'Insertion target: ' + m.name : 'Insertion target: focus a Lean 4 (.lean) editor first.';
  } else if (m.type === 'feedback' && typeof m.text === 'string') {
    feedback.textContent = m.text; feedback.className = 'feedback' + (m.error ? ' error' : '');
  }
});
api.postMessage({ type: 'ready' });
