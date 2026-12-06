// Real Microsoft VS Code web workbench + web-worker extension host, not mocked messaging.
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs');const path=require('node:path');const http=require('node:http');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), port=Number(process.env.WEB_TEST_PORT||3019);
const commit='fd90a6deb021003d28f232fd2199a70348aa3d28';
const frames=process.env.DEMO_FRAMES_DIR;
const checks=[];const notes=[];
const hostLog=fs.createWriteStream(path.join(root,'verification/web-host-server.txt'));
const server=spawn(process.execPath,['--dns-result-order=ipv4first',require.resolve('@vscode/test-web'),'--quality','stable','--commit',commit,'--browser','none','--host','localhost','--port',String(port),'--extensionDevelopmentPath',root,'--testRunnerDataDir',process.env.WEB_TEST_CACHE||path.join(root,'.vscode-test-web')],{stdio:['ignore','pipe','pipe']});
server.stdout.pipe(hostLog);server.stderr.pipe(hostLog);
async function ready(){const deadline=Date.now()+180000;while(Date.now()<deadline){if(server.exitCode!==null)throw new Error('Browser workbench server exited early.');const ok=await new Promise(resolve=>{const r=http.get(`http://127.0.0.1:${port}/`,s=>{s.resume();resolve(s.statusCode===200);});r.on('error',()=>resolve(false));});if(ok)return;await new Promise(r=>setTimeout(r,300));}throw new Error('Workbench did not become available.');}
(async()=>{
 let browser;const started=new Date().toISOString();
 try{
  await ready();browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  const context=await browser.newContext({viewport:{width:1440,height:1000},permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage();page.setDefaultTimeout(30000);
  page.on('pageerror',e=>notes.push(e.message));
  const check=async(name,fn)=>{await fn();checks.push(name);console.log('PASS real web host: '+name);};
  const snap=async name=>{if(frames){fs.mkdirSync(frames,{recursive:true});await page.screenshot({path:path.join(frames,name+'.png')});}};
  await page.goto(`http://localhost:${port}/`,{waitUntil:'domcontentloaded'});
  await page.getByRole('tab',{name:'Welcome',exact:false}).first().waitFor();
  await page.keyboard.press('Control+Shift+P');
  const input=page.locator('.quick-input-widget input');await input.fill('>LeanRecipes: Open Methodological Assistant');
  await page.getByText('LeanRecipes: Open Methodological Assistant',{exact:true}).waitFor();await page.keyboard.press('Enter');
  let view;
  await check('web-worker extension activates and loads the real webview',async()=>{
   const deadline=Date.now()+45000;
   while(Date.now()<deadline){for(const f of page.frames()){try{if(await f.locator('#search').count()){view=f;return;}}catch{}}await new Promise(r=>setTimeout(r,200));}
   throw new Error('LeanRecipes webview did not load.');
  });
  await check('all catalog recipes visible',async()=>{const count=require(path.join(root,'generated/catalog.json')).guides.length;await view.locator('.result').nth(count-1).waitFor();assert.equal(await view.locator('.result').count(),count);});
  // Host commands cross the webview/extension-host boundary asynchronously.
  // An existing focused editor is not evidence that a requested edit has finished.
  await view.evaluate(()=>{
   window.__leanrecipesTestFeedback=[];
   window.addEventListener('message',event=>{
    const m=event.data;
    if(m?.type==='feedback'&&typeof m.text==='string')window.__leanrecipesTestFeedback.push({text:m.text,error:m.error});
   });
  });
  const performAndWait=async(action,prefix)=>{
   const from=await view.evaluate(()=>window.__leanrecipesTestFeedback.length);
   await action();
   const handle=await view.waitForFunction(({from,prefix})=>window.__leanrecipesTestFeedback.slice(from).find(m=>m.error===true||m.text.startsWith(prefix))||false,{from,prefix},{timeout:30000,polling:25});
   const feedback=await handle.jsonValue();await handle.dispose();
   assert.equal(feedback.error,false,feedback.text);
  };
  // Widen the sidebar using its real workbench sash, without changing app data.
  await page.mouse.move(350,450);await page.mouse.down();await page.mouse.move(650,450,{steps:15});await page.mouse.up();
  await snap('01-library');
  await view.locator('#search').fill('primalty certficate');
  await check('real-host fuzzy search selects Lucas guide',async()=>assert.match(await view.locator('article h2').innerText(),/Lucas/));
  await snap('02-search');
  await performAndWait(()=>view.getByRole('button',{name:'Open complete example',exact:true}).click(),'Complete example opened with imports.');
  const focused=()=>page.locator('.monaco-editor.focused textarea').first();
  await check('complete example opens in a real Lean-mode editor',async()=>{await focused().waitFor();await page.getByRole('button',{name:/Lean 4/}).first().waitFor();});
  const clipboard=()=>page.evaluate(()=>navigator.clipboard.readText());
  const copy=async()=>{await page.evaluate(()=>navigator.clipboard.writeText('__pending__'));await page.keyboard.press('Control+c');await page.waitForFunction(async()=>await navigator.clipboard.readText()!=='__pending__');return clipboard();};
  await page.keyboard.press('Control+a');
  await check('complete example includes exact imports and certificate',async()=>{const text=await copy();assert(text.startsWith('import Mathlib.Tactic.Primality'));assert(text.includes('primeFactors := [2]'));});
  await page.keyboard.press('Backspace');await snap('03-target');
  await check('automatic imports start disabled',async()=>assert.equal(await view.locator('#auto-imports').isChecked(),false));
  await performAndWait(()=>view.locator('#auto-imports').check(),'Automatic imports enabled.');
  await performAndWait(()=>view.getByRole('button',{name:'Insert template into .lean',exact:true}).click(),'Template inserted.');
  await check('native snippet activates first tabstop',async()=>{await focused().waitFor();assert.equal(await copy(),'certified_prime');});
  await snap('04-insert');
  await page.keyboard.press('Tab');
  await check('native Tab navigation reaches candidate number',async()=>assert.equal(await copy(),'65537'));
  await page.keyboard.press('Escape');await page.keyboard.press('Control+a');
  await check('automatic import and proof inserted in the actual document',async()=>{const text=await copy();assert.equal((text.match(/import Mathlib.Tactic.Primality/g)||[]).length,1);assert(text.includes('theorem certified_prime'));fs.writeFileSync(path.join(root,'verification/web-inserted.lean'),text);});
  await page.keyboard.press('ArrowRight');await snap('05-code');
  await page.keyboard.press('Control+z');
  await check('one Undo removes both import and snippet',async()=>{await page.waitForFunction(()=>[...document.querySelectorAll('.monaco-editor.focused .view-lines')].some(e=>!e.textContent.replace(/\s|\u00a0/g,'')));});
  // Insert a second time after undo: catches stale target/selection handling.
  await performAndWait(()=>view.getByRole('button',{name:'Insert template into .lean',exact:true}).click(),'Template inserted.');
  await focused().waitFor();await page.keyboard.press('Escape');await page.keyboard.press('Control+a');
  await check('insertion still works after undo with no duplicate imports',async()=>{const text=await copy();assert.equal((text.match(/import Mathlib.Tactic.Primality/g)||[]).length,1);assert.equal((text.match(/theorem certified_prime/g)||[]).length,1);assert(text.includes('primeFactors := [2]'));});
  await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');
  await performAndWait(()=>view.getByRole('button',{name:'Insert template into .lean',exact:true}).click(),'Template inserted.');
  await focused().waitFor();await page.keyboard.press('Escape');await page.keyboard.press('Control+a');
  await check('repeated insertion does not duplicate an existing import',async()=>{const text=await copy();assert.equal((text.match(/import Mathlib.Tactic.Primality/g)||[]).length,1);assert.equal((text.match(/theorem certified_prime/g)||[]).length,2);});
  await page.keyboard.press('ArrowRight');
  await performAndWait(()=>view.locator('#auto-imports').uncheck(),'Automatic imports disabled.');
  await check('automatic imports can be disabled in the real host',async()=>assert.equal(await view.locator('#auto-imports').isChecked(),false));
  const result={testedAt:started,completedAt:new Date().toISOString(),passed:checks.length,checks,scope:'Real Microsoft VS Code web workbench and browser-worker extension host, Chromium headless. No Lean proof checker executed. The repeated theorem name tests editing only, not validity of the adapted document.',vscodeCommit:commit,notes};
  fs.writeFileSync(path.join(root,'verification/web-host-results.json'),JSON.stringify(result,null,2)+'\n');
  console.log(`\n${checks.length} real VS Code web host checks passed.`);
 }catch(error){if(browser){const p=browser.contexts()[0]?.pages()[0];if(p){await p.screenshot({path:'/tmp/leanrecipes-web-host-failure.png'}).catch(()=>{});console.error((await p.locator('body').innerText()).slice(-3500));}}throw error;}finally{if(browser)await browser.close();server.kill();hostLog.end();}
})().catch(e=>{console.error(e);process.exitCode=1;});
