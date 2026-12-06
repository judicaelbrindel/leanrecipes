// Browser tests of the actual webview bundle. VS Code messaging is mocked.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const catalog = require(path.join(root, 'generated/catalog.json'));
let passed = 0;
const checks = [];
async function main() {
  const server = http.createServer((req, res) => {
    if (req.url === '/webview.js') { res.setHeader('Content-Type', 'text/javascript'); res.end(fs.readFileSync(path.join(root, 'dist/webview.js'))); return; }
    if (req.url === '/styles.css') { res.setHeader('Content-Type', 'text/css'); res.end(fs.readFileSync(path.join(root, 'media/styles.css'))); return; }
    res.setHeader('Content-Type', 'text/html');
    const fixture = `window.__sent=[]; window.__state=null; window.acquireVsCodeApi=()=>({getState:()=>window.__state,setState:s=>window.__state=s,postMessage:m=>{window.__sent.push(m); if(m.type==='ready')setTimeout(()=>window.postMessage({type:'init',catalog:${JSON.stringify(catalog).replace(/</g, '\\u003c')}},'*'),0)}});`;
    res.end(`<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; script-src 'nonce-fixture'; connect-src 'none'; base-uri 'none'; form-action 'none'"><link rel="stylesheet" href="/styles.css"></head><body><main id="app"></main><script nonce="fixture">${fixture}</script><script nonce="fixture" src="/webview.js"></script></body></html>`);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true, args: ['--no-sandbox'], ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
    const page = await browser.newPage({ viewport: { width: 360, height: 900 } });
    const pageErrors = []; page.on('pageerror', e => pageErrors.push(e.message));
    await page.goto('http://127.0.0.1:' + server.address().port);
    await page.getByRole('heading', { name: 'LeanRecipes', exact: true }).waitFor();
    const check = async (name, fn) => { await fn(); passed++; checks.push(name); console.log('PASS browser: ' + name); };
    await check('loads the full catalog', async () => { await page.waitForFunction(n => document.querySelectorAll('.result').length === n, catalog.guides.length); });
    await check('methodological sections rendered', async () => assert.equal(await page.locator('.guide-section').count(), 4));
    await page.locator('#search').fill('primalty certficate');
    await check('typo-tolerant intent search', async () => assert.match(await page.locator('article h2').innerText(), /Lucas/));
    await check('documented certificate code displayed', async () => assert.match(await page.locator('.lean-code').innerText(), /root := 3/));
    await page.getByRole('button', { name: 'Show snippet tabstops', exact: true }).click();
    await check('snippet preview preserves tabstops', async () => assert.match(await page.locator('.lean-code').innerText(), /\$\{2:65537\}/));
    await page.getByRole('button', { name: 'Copy required imports', exact: true }).click();
    await page.getByRole('button', { name: 'Insert template into .lean', exact: true }).click();
    await page.getByRole('button', { name: 'Open complete example', exact: true }).click();
    await check('all action buttons send guide IDs', async () => {
      const sent = await page.evaluate(() => window.__sent);
      for (const type of ['copyImports', 'insert', 'openExample']) assert(sent.some(m => m.type === type && m.guideId === 'lucas-primality-certificate'));
      assert(!sent.some(m => m.code));
    });
    await check('mobile layout has no horizontal page overflow', async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)));
    await page.locator('#search').fill('unknown homotopical cohomology zzzz');
    await check('missing objective explicitly reported', async () => assert.match(await page.locator('.empty').innerText(), /does not generate missing proofs/));
    await page.locator('#search').fill(''); await page.getByLabel('Filter by mathematical domain').selectOption('Derivatives');
    await check('domain filtering', async () => assert.equal(await page.locator('.result').count(), catalog.guides.filter(g => g.domain === 'Derivatives').length));
    await page.getByLabel('Filter by mathematical domain').selectOption('');
    await page.locator('.orientation summary').click();
    await page.getByLabel('Research objective').selectOption('primality');
    await page.getByRole('button', { name: /An explicit Lucas witness/ }).click();
    await check('objective clarification selects the certificate workflow', async () => {
      assert.equal(await page.locator('.result').count(), 1);
      assert.match(await page.locator('article h2').innerText(), /Lucas/);
    });
    await check('guided path is persisted', async () => assert.equal((await page.evaluate(() => window.__state)).pathId, 'primality'));
    await page.getByRole('button', { name: 'Clear guided selection' }).click();
    await check('guided selection clears to the full catalog', async () => assert.equal(await page.locator('.result').count(), catalog.guides.length));
    await page.locator('#search').fill('primality');
    await check('manual search leaves guided mode', async () => assert.equal((await page.evaluate(() => window.__state)).pathId, ''));
    await check('state persisted locally', async () => assert.equal((await page.evaluate(() => window.__state)).query, 'primality'));
    await page.evaluate(() => window.postMessage({ type: 'target', name: 'Research.lean' }, '*'));
    await check('insertion target displayed', async () => { await page.waitForFunction(() => document.querySelector('.target').textContent.includes('Research.lean')); });
    await page.setViewportSize({ width: 1280, height: 900 });
    await check('wide layout remains bounded', async () => assert(await page.evaluate(() => document.querySelector('main').getBoundingClientRect().width <= 760)));
    await page.locator('#auto-imports').check();
    await check('automatic import option sends an explicit boolean', async () => assert((await page.evaluate(() => window.__sent)).some(m => m.type === 'setAutoImports' && m.enabled === true)));
    await page.evaluate(() => window.postMessage({ type: 'settings', autoImports: false }, '*'));
    await check('host setting controls the import checkbox', async () => { await page.waitForFunction(() => !document.getElementById('auto-imports').checked); });
    await check('no browser script errors', async () => assert.deepEqual(pageErrors, []));
    // A hostile metadata string must remain plain text, never an HTML element.
    await page.evaluate(c => { const x = structuredClone(c); x.guides[0].title = '<img src=x onerror=alert(1)>'; window.postMessage({ type: 'init', catalog: x, selected: x.guides[0].id }, '*'); }, catalog);
    await check('catalog text is not interpreted as HTML', async () => {
      await page.waitForFunction(() => document.querySelector('article h2').textContent.startsWith('<img'));
      assert.equal(await page.locator('article img').count(), 0);
    });
    fs.mkdirSync(path.join(root, 'verification'), { recursive: true });
    fs.writeFileSync(path.join(root, 'verification/browser-results.json'), JSON.stringify({ testedAt: new Date().toISOString(), engine: 'Playwright Chromium', passed, checks, scope: 'Real browser bundle; mocked VS Code messaging, not a real extension host' }, null, 2) + '\n');
    console.log(`\n${passed} browser checks passed.`);
  } finally { if (browser) await browser.close(); await new Promise(resolve => server.close(resolve)); }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
