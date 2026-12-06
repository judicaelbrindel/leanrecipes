const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const esbuild = require('esbuild');
const root = path.resolve(__dirname, '..');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
esbuild.buildSync({ entryPoints: [path.join(root, 'src/core.ts')], outfile: path.join(root, 'dist/core.cjs'), platform: 'node', format: 'cjs', target: 'node20', bundle: true });
const { validateCatalog } = require(path.join(root, 'dist/core.cjs'));
const guides = fs.readdirSync(path.join(root, 'data/guides')).filter(f => f.endsWith('.json')).sort()
  .flatMap(f => JSON.parse(fs.readFileSync(path.join(root, 'data/guides', f), 'utf8')));
const compatibility = JSON.parse(fs.readFileSync(path.join(root, 'data/compatibility.json'), 'utf8'));
// A compilation badge is derived from a matching report, never a hand-written claim.
compatibility.compiled = false;
const reportPath = path.join(root, 'verification/lean-results.json');
if (fs.existsSync(reportPath)) {
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  compatibility.compiled = report.passed === true && report.mathlib === compatibility.mathlib &&
    report.lean.includes('version ' + compatibility.lean + ',') && guides.every(g => {
      const digest = createHash('sha256').update(JSON.stringify({ imports: g.imports, example: g.example })).digest('hex');
      return report.checks.some(check => check.id === g.id && check.ok && check.expectedSuccess && check.digest === digest);
    });
}
const paths = JSON.parse(fs.readFileSync(path.join(root, 'data/paths.json'), 'utf8'));
const catalog = { schemaVersion: 1, compatibility, guides, paths };
validateCatalog(catalog);
fs.mkdirSync(path.join(root, 'generated'), { recursive: true });
fs.mkdirSync(path.join(root, 'lean-tests/LeanRecipes'), { recursive: true });
const snippets = {};
const modules = [];
for (const g of guides) {
  snippets[g.title] = { prefix: g.prefixes, body: g.template.trimEnd().split('\n'), description: `${g.summary} Required: ${g.imports.join(', ')}. Top-level declarations; see the guide for prerequisites.` };
  const name = g.id.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join('');
  modules.push('import LeanRecipes.' + name);
  const content = `-- Generated from data/guides/${g.id}.json. Do not edit.\n` +
    g.imports.map(i => 'import ' + i).join('\n') + '\n\n' + g.example;
  fs.writeFileSync(path.join(root, 'lean-tests/LeanRecipes', name + '.lean'), content);
}
fs.writeFileSync(path.join(root, 'lean-tests/LeanRecipes.lean'), modules.join('\n') + '\n');
fs.writeFileSync(path.join(root, 'generated/catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'generated/lean.code-snippets'), JSON.stringify(snippets, null, 2) + '\n');
const domains = [...new Set(guides.map(g => g.domain))];
let markdown = `# LeanRecipes — ${guides.length} curated proof recipes\n\n` +
  `Version ${require(path.join(root, 'package.json')).version}: ${guides.length} recipes, ${domains.length} domains, ${paths.length} local objective paths.\n\n` +
  `${guides.filter(g => g.level === 'Workflow').length} Workflow recipes expose several proof stages; ${guides.filter(g => g.level === 'Building block').length} Building block recipes cover reusable supporting steps. This is an editorial selection, not a statistical ranking or a claim to cover all research mathematics.\n\n` +
  `Default examples: ${compatibility.compiled ? 'compiled in the pinned reference environment' : 'verification pending or stale'}. Lean ${compatibility.lean}; Mathlib ${compatibility.mathlib}. Adaptations require fresh checking.\n\n`;
let number = 0;
for (const domain of domains) {
  const group = guides.filter(g => g.domain === domain);
  markdown += `## ${domain} (${group.length})\n\n`;
  for (const g of group) {
    markdown += `### ${++number}. ${g.title}\n\n` +
      `**${g.level}** · Prefix: \`${g.prefixes[0]}\` · ID: \`${g.id}\`\n\n${g.summary}\n\n`;
  }
}
fs.writeFileSync(path.join(root, 'CATALOG.md'), markdown);
console.log(`Generated ${guides.length} guides, snippets, Lean examples and ${paths.length} objective paths.`);
