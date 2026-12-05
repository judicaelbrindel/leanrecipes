const fs = require('node:fs');
const path = require('node:path');
const vsce = require('@vscode/vsce');
const root = path.resolve(__dirname, '..');
const c = JSON.parse(fs.readFileSync(path.join(root, 'generated/catalog.json'), 'utf8'));
if (!c.compatibility.compiled) throw new Error('Package refused: run Lean verification and regenerate to obtain a matching compiled-example report.');
const manifest = require(path.join(root, 'package.json'));
const output = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, `${manifest.name}-${manifest.version}.vsix`);
vsce.createVSIX({ cwd: root, packagePath: output, dependencies: false, allowMissingRepository: true })
  .catch(error => { console.error(error); process.exitCode = 1; });
