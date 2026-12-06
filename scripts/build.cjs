const esbuild = require('esbuild');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
esbuild.buildSync({ entryPoints: [path.join(root, 'src/extension.ts')], outfile: path.join(root, 'dist/extension.js'), bundle: true, platform: 'node', format: 'cjs', target: 'node20', external: ['vscode'], sourcemap: false });
esbuild.buildSync({ entryPoints: [path.join(root, 'src/extension.ts')], outfile: path.join(root, 'dist/web-extension.js'), bundle: true, platform: 'browser', format: 'cjs', target: 'es2022', external: ['vscode'], sourcemap: false });
esbuild.buildSync({ entryPoints: [path.join(root, 'src/imports.ts')], outfile: path.join(root, 'dist/imports.cjs'), bundle: true, platform: 'node', format: 'cjs', target: 'node20' });
esbuild.buildSync({ entryPoints: [path.join(root, 'web/main.ts')], outfile: path.join(root, 'dist/webview.js'), bundle: true, platform: 'browser', format: 'iife', target: 'es2022', sourcemap: false });
console.log('Built desktop, browser extension host, shared import planner and webview bundles.');
