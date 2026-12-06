const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const cp = require('node:child_process');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'generated/catalog.json'), 'utf8'));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'leanrecipes-check-'));
const lean = process.env.LEAN_BIN || 'lean';
let env = { ...process.env };
if (process.env.MATHLIB_DIR) {
  const m = path.resolve(process.env.MATHLIB_DIR);
  const dirs = [path.join(m, '.lake/build/lib/lean')];
  const packages = path.join(m, '.lake/packages');
  if (fs.existsSync(packages)) for (const p of fs.readdirSync(packages)) {
    const d = path.join(packages, p, '.lake/build/lib/lean');
    if (fs.existsSync(d)) dirs.push(d);
  }
  env.LEAN_PATH = dirs.join(path.delimiter);
}
const versionResult = cp.spawnSync(lean, ['--version'], { env, encoding: 'utf8' });
if (versionResult.error || versionResult.status !== 0) {
  console.error('Lean is unavailable. Install the pinned toolchain and run from lake env, or set LEAN_BIN and MATHLIB_DIR.');
  process.exit(1);
}
const version = versionResult.stdout.trim();
if (!version.includes('version ' + catalog.compatibility.lean + ',')) throw new Error('Unexpected Lean version: ' + version);
let revision;
if (process.env.MATHLIB_DIR) {
  const m = path.resolve(process.env.MATHLIB_DIR);
  const r = cp.spawnSync('git', ['-c', 'safe.directory=' + m, '-C', m, 'rev-parse', 'HEAD'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('Cannot verify Mathlib revision');
  revision = r.stdout.trim();
} else {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'lean-tests/lake-manifest.json'), 'utf8'));
  revision = manifest.packages.find(p => p.name === 'mathlib')?.rev;
}
if (revision !== catalog.compatibility.mathlib) throw new Error('Unexpected Mathlib revision: ' + revision);
const checks = [];
function run(id, content, expectedSuccess, digest = null) {
  const file = path.join(temp, id + '.lean'); fs.writeFileSync(file, content);
  const started = Date.now();
  const p = cp.spawnSync(lean, [file], { env, encoding: 'utf8', timeout: 180000, maxBuffer: 4 * 1024 * 1024 });
  const log = (p.stdout || '') + (p.stderr || '');
  const infrastructureError = p.error || /object file .* does not exist|unknown module prefix|unknown package|failed to open/.test(log);
  const axioms = [...new Set([...log.matchAll(/depends on axioms:\s*\[([^\]]*)\]/g)].flatMap(m => m[1].split(',').map(x => x.trim()).filter(Boolean)))];
  const allowed = new Set(['propext', 'Classical.choice', 'Quot.sound']);
  const unexpectedAxioms = axioms.filter(a => !allowed.has(a));
  const ok = !infrastructureError && (expectedSuccess ? p.status === 0 && !/sorryAx/.test(log) && unexpectedAxioms.length === 0 : p.status !== 0 && /error:/.test(log));
  const result = { id, expectedSuccess, ok, digest, axioms, unexpectedAxioms, exitCode: p.status, milliseconds: Date.now() - started, log };
  checks.push(result);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id} (${result.milliseconds} ms)`);
  if (!ok) console.error(p.error || log);
}
for (const g of catalog.guides) {
  const names = [...g.example.matchAll(/^theorem\s+([A-Za-z_][A-Za-z_0-9]*)/gm)].map(m => m[1]);
  const content = g.imports.map(i => 'import ' + i).join('\n') + '\n\n' + g.example + '\n' + names.map(n => '#print axioms ' + n).join('\n') + '\n';
  const digest = createHash('sha256').update(JSON.stringify({ imports: g.imports, example: g.example })).digest('hex');
  run(g.id, content, true, digest);
}
run('reject-composite-certificate', 'import Mathlib.Tactic.Primality\nexample : Nat.Prime 65535 := by\n  primality (cert := .witnesses [.lucas { root := 3, primeFactors := [2] }])\n', false);
run('reject-false-rational-bound', 'import Mathlib.Basic.Real.Basic\nimport Mathlib.Tactic.Linarith\nexample (x : ℝ) (hx : 0 ≤ x) : 1 / (1 + x) ≤ 0 := by\n  have hd : 0 < 1 + x := by linarith\n  apply (div_le_iff₀ hd).2\n  nlinarith [mul_nonneg hx (sq_nonneg x)]\n', false);
run('reject-invalid-natural-cast', 'import Mathlib.Basic.Real.Basic\nimport Mathlib.Tactic\nexample : ((1 - 2 : ℕ) : ℝ) = (1 : ℝ) - 2 := by\n  norm_num\n', false);
run('reject-outside-finite-range', 'import Mathlib.Tactic\nexample : (32 : ℕ) ^ 2 < 1024 := by\n  norm_num\n', false);
run('reject-reciprocal-sign', 'import Mathlib.Basic.Real.Basic\nimport Mathlib.Tactic\nexample : (0 : ℝ) < 1 / (-1) := by\n  norm_num\n', false);
run('reject-false-polynomial-bound', 'import Mathlib.Basic.Real.Basic\nimport Mathlib.Tactic\nexample (x : ℝ) : x ^ 2 < 0 := by\n  nlinarith [sq_nonneg x]\n', false);
const report = { testedAt: new Date().toISOString(), lean: version, mathlib: revision, checks, passed: checks.every(c => c.ok) };
fs.mkdirSync(path.join(root, 'verification'), { recursive: true });
fs.writeFileSync(path.join(root, 'verification/lean-results.json'), JSON.stringify(report, null, 2) + '\n');
fs.rmSync(temp, { recursive: true, force: true });
if (!report.passed) process.exit(1);
console.log('All examples compiled; six invalid adaptations were rejected. Audited theorem axioms are within the standard allowlist.');
