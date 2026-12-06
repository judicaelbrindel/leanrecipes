'use strict';
// Local API simulations only: no network, repository mutation or proof execution.
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), cp = require('node:child_process');
const bot = require('./community-github.cjs');
const root = path.resolve(__dirname, '..'), sha = 'a'.repeat(40), repository = 'judicaelbrindel/leanrecipes';
let passed = 0; const checks = [];
async function check(name, fn) { await fn(); passed++; checks.push(name); console.log('PASS governance integration: ' + name); }
function args() {
  const events = [], core = { info() {}, setOutput() {} };
  const context = { repo: { owner: 'judicaelbrindel', repo: 'leanrecipes' }, actor: 'maintainer', serverUrl: 'https://github.com', runId: 1,
    payload: { repository: { default_branch: 'main' }, issue: { number: 123 }, workflow_run: { id: 1, workflow_id: 9, event: 'pull_request', status: 'completed', head_sha: sha, html_url: 'https://github.com/example/run/1', pull_requests: [{ number: 12, head: { sha } }] } } };
  const pr = { number: 12, node_id: 'PR_12', state: 'open', draft: false, changed_files: 1, html_url: 'https://github.com/judicaelbrindel/leanrecipes/pull/12', user: { login: 'github-actions[bot]' }, base: { ref: 'main', repo: { full_name: repository } }, head: { sha, ref: 'recipe/issue-123', repo: { full_name: repository } } };
  const changed = [{ filename: 'src/extension.ts', status: 'modified' }], jobs = [{ name: 'candidate', conclusion: 'success' }, { name: 'extension', conclusion: 'success' }, { name: 'lean', conclusion: 'success' }];
  const github = { rest: {
    actions: { getWorkflow: async () => ({ data: { path: '.github/workflows/ci.yml' } }), listJobsForWorkflowRun: 'jobs', createWorkflowDispatch: async data => events.push(['dispatch', data]) },
    pulls: { get: async () => ({ data: pr }), listFiles: 'files', list: async () => ({ data: [] }), create: async data => { events.push(['pr', data]); return { data: pr }; } },
    repos: { getCollaboratorPermissionLevel: async () => ({ data: { permission: 'write' } }), createCommitStatus: async data => events.push(['status', data]) },
    issues: { createComment: async data => events.push(['comment', data]) },
    git: {
      getRef: async () => ({ data: { object: { sha: 'c'.repeat(40) } } }), getCommit: async () => ({ data: { tree: { sha: 'd'.repeat(40) } } }),
      createBlob: async data => { events.push(['blob', data]); return { data: { sha: 'b'.repeat(40) } }; },
      createTree: async data => { events.push(['tree', data]); return { data: { sha: 'e'.repeat(40) } }; },
      createCommit: async () => ({ data: { sha: 'f'.repeat(40) } }), createRef: async data => events.push(['ref', data])
    }
  }, paginate: async type => type === 'jobs' ? jobs : type === 'files' ? changed : [] };
  return { github, context, core, events, pr, changed, jobs };
}
async function temporary(fn) {
  const before = process.cwd(), temp = fs.mkdtempSync(path.join(os.tmpdir(), 'lr-governance-'));
  try { process.chdir(temp); await fn(temp); }
  finally { process.chdir(before); fs.rmSync(temp, { recursive: true, force: true }); }
}
(async () => {
  delete process.env.LEANRECIPES_REVIEWED_AUTOMERGE;
  await check('ordinary PR status uses completed job metadata', async () => { const a = args(); await bot.publishPullRequestRun(a); assert.equal(a.events[0][1].state, 'success'); });
  await check('Markdown-only PR recognizes intentional skips', async () => { const a = args(); a.changed[0].filename = 'README.md'; a.jobs[1].conclusion = a.jobs[2].conclusion = 'skipped'; await bot.publishPullRequestRun(a); assert.equal(a.events[0][1].state, 'success'); assert.match(a.events[0][1].description, /not rerun/); });
  await check('code PR cannot pass with skipped proof jobs', async () => { const a = args(); a.jobs[2].conclusion = 'skipped'; await bot.publishPullRequestRun(a); assert.equal(a.events[0][1].state, 'failure'); });
  await check('stale ordinary PR run is ignored', async () => { const a = args(); a.pr.head.sha = 'b'.repeat(40); await bot.publishPullRequestRun(a); assert.equal(a.events.length, 0); });
  await check('wrong workflow identity is refused', async () => { const a = args(); a.github.rest.actions.getWorkflow = async () => ({ data: { path: '.github/workflows/untrusted.yml' } }); await assert.rejects(bot.publishPullRequestRun(a)); assert.equal(a.events.length, 0); });
  await check('form conversion opens only a data PR and explicitly dispatches CI', () => temporary(async temp => {
    fs.mkdirSync('scripts'); fs.mkdirSync('data');
    fs.copyFileSync(path.join(root, 'scripts/issue_to_recipe.py'), 'scripts/issue_to_recipe.py');
    fs.copyFileSync(path.join(root, 'data/paths.json'), 'data/paths.json');
    const fixture = JSON.parse(cp.execFileSync('python3', ['-c', 'import sys;sys.path.insert(0,sys.argv[1]);import test_community,json;print(json.dumps(test_community.event()))', path.join(root, 'scripts')], { encoding: 'utf8' }));
    const a = args(); a.github.rest.issues.get = async () => ({ data: { ...fixture.issue, state: 'open' } });
    await bot.issueToPr(a);
    const tree = a.events.find(e => e[0] === 'tree')[1].tree;
    assert.deepEqual(tree.map(f => f.path), ['data/guides/community-issue-123.json', 'data/paths.json', 'contributions/issue-123.json']);
    const dispatch = a.events.find(e => e[0] === 'dispatch')[1];
    assert.equal(dispatch.workflow_id, 'ci.yml'); assert.equal(dispatch.ref, 'main'); assert.equal(dispatch.inputs.pr_number, '12');
    assert.equal(a.events.find(e => e[0] === 'pr')[1].head, 'recipe/issue-123');
    assert(!fs.existsSync(path.join(temp, 'generated')));
  }));
  await check('outsider cannot trigger privileged conversion', async () => { const a = args(); a.github.rest.repos.getCollaboratorPermissionLevel = async () => ({ data: { permission: 'read' } }); await assert.rejects(bot.issueToPr(a)); assert.equal(a.events.length, 0); });
  async function maintenanceCase(target, compare, expectPr) {
    await temporary(async () => {
      fs.mkdirSync('data'); fs.mkdirSync('lean-tests');
      for (const name of ['data/compatibility.json', 'lean-tests/lakefile.toml', 'lean-tests/lean-toolchain']) fs.copyFileSync(path.join(root, name), name);
      const old = fs.readFileSync('data/compatibility.json', 'utf8'), a = args();
      a.github.rest.repos.getLatestRelease = async () => ({ data: { tag_name: 'v' + target, draft: false, prerelease: false, html_url: 'https://github.com/leanprover-community/mathlib4/releases/tag/v' + target } });
      a.github.rest.repos.getCommit = async () => ({ data: { sha: '9'.repeat(40) } });
      a.github.rest.repos.getContent = async () => ({ data: { content: Buffer.from('leanprover/lean4:v' + target).toString('base64') } });
      a.github.rest.repos.compareCommitsWithBasehead = async () => ({ data: { status: compare } });
      await bot.updateMathlib(a);
      assert.equal(a.events.some(e => e[0] === 'pr'), expectPr);
      if (expectPr) {
        assert.equal(JSON.parse(fs.readFileSync('data/compatibility.json')).lean, target);
        assert(fs.readFileSync('lean-tests/lakefile.toml', 'utf8').includes('9'.repeat(40)));
        assert(a.events.some(e => e[0] === 'dispatch'));
      } else assert.equal(fs.readFileSync('data/compatibility.json', 'utf8'), old);
    });
  }
  await check('stable Mathlib target and its matching Lean create a test PR', () => maintenanceCase('4.37.0', 'ahead', true));
  await check('older Lean release cannot rewrite pins', () => maintenanceCase('4.35.0', 'ahead', false));
  await check('backwards same-toolchain revision cannot rewrite pins', () => maintenanceCase('4.36.0', 'behind', false));
  await check('maintenance failure issue is deduplicated', async () => {
    const a = args(), existing = [];
    a.github.paginate = async () => existing;
    a.github.rest.issues.listForRepo = 'issues';
    a.github.rest.issues.getLabel = async () => { throw { status: 404 }; };
    a.github.rest.issues.createLabel = async data => a.events.push(['label', data]);
    a.github.rest.issues.create = async data => { existing.push(data); a.events.push(['issue', data]); };
    await bot.failureIssue(a, 'Failure test', 'Local simulation'); await bot.failureIssue(a, 'Failure test', 'Local simulation');
    assert.equal(a.events.filter(e => e[0] === 'issue').length, 1);
  });
  fs.writeFileSync(path.join(root, 'verification/governance-integration-results.json'), JSON.stringify({ passed, checks, scope: 'Local API simulations with disposable filesystem fixtures. No remote operation or submitted proof was executed.' }, null, 2) + '\n');
  console.log(`\n${passed} governance integration checks passed.`);
})().catch(e => { console.error(e); process.exitCode = 1; });
