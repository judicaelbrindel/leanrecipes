export interface Guide {
  id: string;
  title: string;
  domain: string;
  level: 'Workflow' | 'Building block';
  summary: string;
  goals: string[];
  keywords: string[];
  prefixes: string[];
  prerequisites: string[];
  strategy: string;
  steps: string[];
  imports: string[];
  tactics: { name: string; why: string }[];
  example: string;
  template: string;
  adaptations: { parameter: string; instruction: string }[];
  limitations: string[];
  related: string[];
  references: { label: string; url: string }[];
}
export interface Compatibility {
  lean: string;
  mathlib: string;
  compiled: boolean;
  note: string;
}
export interface IntentPath { id: string; title: string; question: string; choices: { label: string; description: string; guideIds: string[] }[] }
export interface Catalog { schemaVersion: number; compatibility: Compatibility; guides: Guide[]; paths: IntentPath[] }
export interface SearchHit { guide: Guide; score: number }

export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}
const stop = new Set(['a', 'an', 'the', 'i', 'to', 'of', 'in', 'on', 'for', 'how', 'do', 'can', 'my', 'want', 'please']);
export function terms(text: string): string[] {
  return normalize(text).split(' ').filter(w => w && !stop.has(w));
}
export function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = old;
    }
  }
  return row[b.length];
}
export function search(guides: Guide[], query: string, domain = ''): SearchHit[] {
  const q = terms(query).slice(0, 24);
  return guides.filter(g => !domain || g.domain === domain).map(guide => {
    if (!q.length) return { guide, score: 1 };
    const fields: [string, number][] = [
      [guide.title, 8], [guide.goals.join(' '), 6], [guide.keywords.join(' '), 7],
      [guide.domain, 3], [guide.summary, 3], [guide.strategy + ' ' + guide.steps.join(' '), 1]
    ];
    let score = 0, matches = 0;
    for (const token of q) {
      let best = 0;
      for (const [field, weight] of fields) {
        const words = terms(field);
        for (const word of words) {
          if (word === token) best = Math.max(best, weight);
          else if (token.length >= 3 && word.startsWith(token)) best = Math.max(best, weight * 0.75);
          else if (token.length >= 5 && Math.abs(word.length - token.length) <= 2 &&
            distance(word, token) <= (token.length >= 8 ? 2 : 1)) best = Math.max(best, weight * 0.55);
        }
      }
      if (best) matches++;
      score += best;
    }
    if (matches / q.length < 0.5) score = 0;
    return { guide, score };
  }).filter(h => h.score > 0).sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title));
}

// Intentionally small snippet grammar: numeric tabstops, defaults and mirrors only.
// Transformations, VS Code variables, choices, nested placeholders and escapes are rejected.
// This makes the executable example exactly reproducible from the displayed template.
export function expandTemplate(template: string): string {
  const defaults = new Map<string, string>();
  for (const m of template.matchAll(/\$\{([1-9]\d*):([^{}$\\\n]*)\}/g)) {
    if (defaults.has(m[1]) && defaults.get(m[1]) !== m[2]) throw new Error('Conflicting snippet defaults');
    defaults.set(m[1], m[2]);
  }
  const expanded = template.replace(/\$\{([1-9]\d*):([^{}$\\\n]*)\}|\$(\d+)/g, (_all, id, value, mirror) => {
    if (id) return value;
    if (mirror === '0') return '';
    if (!defaults.has(mirror)) throw new Error('Undefined snippet mirror $' + mirror);
    return defaults.get(mirror)!;
  });
  if (expanded.includes('$') || expanded.includes('\\')) throw new Error('Unsupported snippet syntax');
  return expanded;
}
export function validateCatalog(value: unknown): asserts value is Catalog {
  const c = value as Catalog;
  if (!c || c.schemaVersion !== 1 || !Array.isArray(c.guides) || c.guides.length === 0) throw new Error('Invalid catalog');
  if (!c.compatibility || typeof c.compatibility.compiled !== 'boolean' ||
      typeof c.compatibility.lean !== 'string' || !/^[0-9a-f]{40}$/.test(c.compatibility.mathlib) ||
      typeof c.compatibility.note !== 'string') throw new Error('Missing pinned compatibility');
  const ids = new Set<string>(), prefixes = new Set<string>();
  const arrays = ['goals', 'keywords', 'prefixes', 'prerequisites', 'steps', 'imports', 'limitations', 'related'] as const;
  for (const g of c.guides) {
    if (!g || typeof g.id !== 'string' || !/^[a-z][a-z0-9-]+$/.test(g.id) || ids.has(g.id)) throw new Error('Invalid or duplicate guide ID');
    ids.add(g.id);
    if (!['Workflow', 'Building block'].includes(g.level)) throw new Error(g.id + ': invalid recipe level');
    for (const key of ['title', 'domain', 'summary', 'strategy', 'example', 'template'] as const)
      if (typeof g[key] !== 'string' || !g[key].trim()) throw new Error(g.id + ': missing ' + key);
    for (const key of arrays)
      if (!Array.isArray(g[key]) || g[key].some(x => typeof x !== 'string' || !x.trim()) ||
          (key !== 'related' && !g[key].length)) throw new Error(g.id + ': invalid ' + key);
    if (!Array.isArray(g.tactics) || !g.tactics.length || g.tactics.some(t => !t || typeof t.name !== 'string' || typeof t.why !== 'string')) throw new Error(g.id + ': invalid tactics');
    if (!Array.isArray(g.adaptations) || !g.adaptations.length || g.adaptations.some(a => !a || typeof a.parameter !== 'string' || typeof a.instruction !== 'string')) throw new Error(g.id + ': invalid adaptation guide');
    if (!Array.isArray(g.references) || g.references.some(r => !r || typeof r.label !== 'string' || typeof r.url !== 'string' || !r.url.startsWith('https://'))) throw new Error(g.id + ': invalid references');
    for (const p of g.prefixes) {
      if (!/^lean-[a-z0-9-]+$/.test(p) || prefixes.has(p)) throw new Error('Invalid or duplicate prefix ' + p);
      prefixes.add(p);
    }
    if (g.imports.some(i => !/^Mathlib(?:\.[A-Za-z0-9_]+)*$/.test(i))) throw new Error(g.id + ': invalid import');
    if (/\b(sorry|admit|axiom|unsafe|native_decide)\b/.test(g.example.replace(/--[^\n]*/g, ''))) throw new Error(g.id + ': disallowed proof shortcut');
    if (expandTemplate(g.template) !== g.example) throw new Error(g.id + ': template defaults differ from example');
  }
  for (const g of c.guides) for (const r of g.related) if (!ids.has(r)) throw new Error('Unknown related guide ' + r);
  if (!Array.isArray(c.paths) || !c.paths.length) throw new Error('Missing objective paths');
  const pathIds = new Set<string>();
  for (const p of c.paths) {
    if (!p || typeof p.id !== 'string' || pathIds.has(p.id) || typeof p.title !== 'string' || typeof p.question !== 'string' || !Array.isArray(p.choices) || !p.choices.length) throw new Error('Invalid objective path');
    pathIds.add(p.id);
    for (const ch of p.choices) {
      if (!ch || typeof ch.label !== 'string' || typeof ch.description !== 'string' || !Array.isArray(ch.guideIds) || !ch.guideIds.length || ch.guideIds.some(id => !ids.has(id))) throw new Error('Invalid path choice');
    }
  }
}
