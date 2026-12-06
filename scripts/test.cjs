const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { search, normalize, distance, expandTemplate, validateCatalog } = require(path.join(root, 'dist/core.cjs'));
const c = require(path.join(root, 'generated/catalog.json'));
let passed = 0;
function check(name, fn) { fn(); passed++; console.log('PASS ' + name); }
check('catalog validation', () => validateCatalog(c));
for (const [query, id, rank = 1] of [
  ['verify a primality certificate', 'lucas-primality-certificate'],
  ['primalty certficate', 'lucas-primality-certificate'],
  ['nombre premier', 'lucas-primality-certificate'],
  ['primalité', 'lucas-primality-certificate'],
  ['positive denominator', 'rational-bound-positive-denominator'],
  ['rational inequality', 'rational-bound-positive-denominator'],
  ['induction recurrence', 'inductive-lower-invariant', 3],
  ['récurrence', 'inductive-lower-invariant', 3],
  ['exponential estimate', 'analytic-bound-library-transfer'],
  ['finite exhaustive computation', 'finite-computation-certificate']
]) check('search: ' + query, () => assert(search(c.guides, query).slice(0, rank).some(h => h.guide.id === id)));
check('unknown objective has no fabricated answer', () => assert.equal(search(c.guides, 'zzyyxx homotopical elliptic cohomology').length, 0));
check('domain filter', () => {
  const hits = search(c.guides, '', 'Derivatives');
  assert.equal(hits.length, c.guides.filter(g => g.domain === 'Derivatives').length); assert(hits.every(h => h.guide.domain === 'Derivatives'));
});
check('reference collection retained and community growth allowed', () => { const ids = new Set(c.guides.map(g => g.id)); assert(require(path.join(root, 'verification/reference-guide-ids.json')).every(id => ids.has(id))); });
check('reference objective paths retained and growth allowed', () => assert(c.paths.length >= 11));
check('workflow routes refer to existing recipes', () => {
  const ids = new Set(c.guides.map(g => g.id));
  const reachable = new Set();
  for (const p of c.paths) for (const ch of p.choices) {
    assert(ch.guideIds.every(id => ids.has(id))); ch.guideIds.forEach(id => reachable.add(id));
  }
  assert.equal(reachable.size, c.guides.length);
});
check('unknown workflow target is rejected', () => {
  const copy = structuredClone(c); copy.paths[0].choices[0].guideIds = ['missing'];
  assert.throws(() => validateCatalog(copy));
});
check('empty query lists all guides', () => assert.equal(search(c.guides, '').length, c.guides.length));
check('normalization', () => assert.equal(normalize('RÉCURRENCE!'), 'recurrence'));
check('edit distance', () => assert.equal(distance('prime', 'prme'), 1));
check('snippet defaults and mirrors', () => assert.equal(expandTemplate('${1:x} $1 ${2:4}$0'), 'x x 4'));
check('unbound mirror rejected', () => assert.throws(() => expandTemplate('$2')));
check('unsupported variable rejected', () => assert.throws(() => expandTemplate('${TM_SELECTED_TEXT}')));
check('unsupported transform rejected', () => assert.throws(() => expandTemplate('${1/x/y/}')));
check('conflicting defaults rejected', () => assert.throws(() => expandTemplate('${1:x} ${1:y}')));
check('duplicate IDs rejected', () => assert.throws(() => validateCatalog({ ...c, guides: [...c.guides, c.guides[0]] })));
check('unknown related guide rejected', () => {
  const copy = structuredClone(c); copy.guides[0].related = ['missing']; assert.throws(() => validateCatalog(copy));
});
check('proof holes rejected', () => {
  const copy = structuredClone(c); copy.guides[0].example += '\nexample : False := by sorry'; assert.throws(() => validateCatalog(copy));
});
const snippets = JSON.parse(fs.readFileSync(path.join(root, 'generated/lean.code-snippets'), 'utf8'));
for (const g of c.guides) {
  check('defaults reproduce example: ' + g.id, () => assert.equal(expandTemplate(g.template), g.example));
  check('generated snippet matches guide: ' + g.id, () => assert.equal(snippets[g.title].body.join('\n') + '\n', g.template));
  const name = g.id.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join('');
  check('executable example matches guide: ' + g.id, () => assert(fs.readFileSync(path.join(root, 'lean-tests/LeanRecipes', name + '.lean'), 'utf8').endsWith(g.example)));
}
check('no runtime network calls', () => {
  for (const file of ['src/extension.ts', 'web/main.ts', 'src/core.ts']) {
    const s = fs.readFileSync(path.join(root, file), 'utf8');
    assert(!/\b(fetch|XMLHttpRequest|WebSocket|eval)\s*\(|node:https?\b|child_process/.test(s), file);
  }
});
check('manifest contributes real Lean 4 language ID', () => {
  const m = require(path.join(root, 'package.json')); assert.equal(m.contributes.snippets[0].language, 'lean4');
});
console.log(`\n${passed} catalog/search/generation checks passed.`);
require('./test-extension.cjs');
