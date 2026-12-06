'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const bot = require('./community-github.cjs');
const repo = 'judicaelbrindel/leanrecipes', sha = 'a'.repeat(40);
const base = { number: 12, state: 'open', changed_files: 3, draft: false, node_id: 'PR_test', user: { login: 'github-actions[bot]' }, base: { ref: 'main' }, head: { ref: 'recipe/issue-123', sha, repo: { full_name: repo } } };
const files = [ { filename: 'data/guides/community-issue-123.json', status: 'added' }, { filename: 'data/paths.json', status: 'modified' }, { filename: 'contributions/issue-123.json', status: 'added' } ];
let passed = 0;
const checks = [];
function check(name, f) { f(); passed++; checks.push(name); console.log('PASS governance: ' + name); }
const clone = x => JSON.parse(JSON.stringify(x));
const review = (state = 'APPROVED', commit_id = sha, login = 'maintainer', type = 'User') => ({ state, commit_id, user: { login, type } });
check('restricted recipe diff accepted', () => assert(bot.allowedChanges(base, files, repo)));
check('workflow injection rejected', () => { const f = clone(files); f[2].filename = '.github/workflows/steal.yml'; assert(!bot.allowedChanges(base, f, repo)); });
check('foreign head rejected', () => { const p = clone(base); p.head.repo.full_name = 'outsider/fork'; assert(!bot.allowedChanges(p, files, repo)); });
check('renames rejected', () => { const f = clone(files); f[0].previous_filename = 'src/extension.ts'; assert(!bot.allowedChanges(base, f, repo)); });
check('deletions rejected', () => { const f = clone(files); f[0].status = 'removed'; assert(!bot.allowedChanges(base, f, repo)); });
check('missing file pagination detected', () => assert(!bot.allowedChanges({ ...base, changed_files: 103 }, files, repo)));
check('existing guide overwrite rejected', () => { const f = clone(files); f[0].status = 'modified'; assert(!bot.allowedChanges(base, f, repo)); });
check('unrestricted branch rejected', () => { const p = clone(base); p.head.ref = 'main'; assert(!bot.allowedChanges(p, files, repo)); });
check('restricted maintenance diff accepted', () => { const p = clone(base); p.head.ref = 'maintenance/mathlib-v4.37.0'; p.changed_files = 2; assert(bot.allowedChanges(p, [{ filename: 'data/compatibility.json', status: 'modified' }, { filename: 'lean-tests/lakefile.toml', status: 'modified' }], repo)); });
check('same-head human approval accepted', () => assert(bot.hasCurrentApproval([review()], sha, 'author', new Set(['maintainer']))));
check('outdated approval rejected', () => assert(!bot.hasCurrentApproval([review('APPROVED', 'b'.repeat(40))], sha, 'author', new Set(['maintainer']))));
check('outsider approval rejected', () => assert(!bot.hasCurrentApproval([review()], sha, 'author', new Set())));
check('self approval rejected', () => assert(!bot.hasCurrentApproval([review()], sha, 'maintainer', new Set(['maintainer']))));
check('bot approval rejected', () => assert(!bot.hasCurrentApproval([review('APPROVED', sha, 'bot', 'Bot')], sha, 'author', new Set(['bot']))));
check('changes requested blocks approval', () => assert(!bot.hasCurrentApproval([review(), review('CHANGES_REQUESTED', sha, 'other')], sha, 'author', new Set(['maintainer', 'other']))));
check('dismissal removes approval', () => assert(!bot.hasCurrentApproval([review(), review('DISMISSED')], sha, 'author', new Set(['maintainer']))));
check('newer stable toolchain accepted', () => assert(bot.stableUpgrade('4.36.0', '4.37.0')));
check('same toolchain allowed for revision comparison', () => assert(bot.stableUpgrade('4.36.0', '4.36.0')));
check('older toolchain rejected', () => assert(!bot.stableUpgrade('4.36.0', '4.35.9')));
check('prerelease toolchain rejected', () => assert(!bot.stableUpgrade('4.36.0', '4.37.0-rc1')));

function harness({ pr = base, diff = files, reviews = [review()], status = 'success', creator = 'github-actions[bot]' } = {}) {
  const events = [], outputs = {};
  const api = {
    pulls: { get: async () => ({ data: pr }), listFiles: 'files', listReviews: 'reviews', merge: async value => { events.push(['merge', value]); return { data: { merged: true } }; } },
    repos: { getCollaboratorPermissionLevel: async () => ({ data: { permission: 'write' } }), listCommitStatusesForRef: 'statuses', createCommitStatus: async value => events.push(['status', value]) }
  };
  const github = { rest: api, paginate: async name => name === 'files' ? diff : name === 'reviews' ? reviews : [{ context: bot.STATUS, state: status, creator: { login: creator } }], graphql: async query => events.push(['graphql', query]) };
  const context = { repo: { owner: 'judicaelbrindel', repo: 'leanrecipes' }, payload: { repository: { default_branch: 'main' }, inputs: { pr_number: '12' } }, serverUrl: 'https://github.com', runId: 1 };
  const core = { info() {}, setOutput: (k, v) => outputs[k] = v };
  return { github, context, core, events, outputs };
}
async function asyncCheck(name, f) { await f(); passed++; checks.push(name); console.log('PASS governance: ' + name); }
(async () => {
  const variable = 'LEANRECIPES_REVIEWED_AUTOMERGE';
  delete process.env[variable];
  await asyncCheck('auto-merge off by default', async () => { const h = harness(); await bot.enableReviewedMerge(h, 12); assert.equal(h.events.length, 0); });
  process.env[variable] = 'true';
  await asyncCheck('merge is bound to the exact approved head SHA', async () => { const h = harness(); await bot.enableReviewedMerge(h, 12); assert.equal(h.events[0][0], 'merge'); assert.equal(h.events[0][1].sha, sha); assert.equal(h.events[0][1].merge_method, 'squash'); });
  await asyncCheck('pending repository requirements queue protected auto-merge', async () => { const h = harness(); h.github.rest.pulls.merge = async () => { throw { status: 405 }; }; await bot.enableReviewedMerge(h, 12); assert.equal(h.events[0][0], 'graphql'); assert.match(h.events[0][1], /enablePullRequestAutoMerge/); });
  await asyncCheck('head conflict never merges or queues', async () => { const h = harness(); h.github.rest.pulls.merge = async () => { throw { status: 409 }; }; await bot.enableReviewedMerge(h, 12); assert.equal(h.events.length, 0); });
  for (const [name, options] of [
    ['no approval means no merge', { reviews: [] }],
    ['old approval means no merge', { reviews: [review('APPROVED', 'b'.repeat(40))] }],
    ['failed verification means no merge', { status: 'failure' }],
    ['untrusted status creator rejected', { creator: 'outsider' }],
    ['bot cannot approve itself', { reviews: [review('APPROVED', sha, 'github-actions[bot]', 'Bot')] }]
  ]) await asyncCheck(name, async () => { const h = harness(options); await bot.enableReviewedMerge(h, 12); assert.equal(h.events.length, 0); });
  await asyncCheck('resolver binds the exact head SHA', async () => { const h = harness(); await bot.resolveCandidate(h); assert.equal(h.outputs.sha, sha); assert.equal(h.outputs.ref, sha); });
  await asyncCheck('resolver rejects extra modified files', async () => { const h = harness({ diff: [...files, { filename: 'scripts/test.cjs', status: 'modified' }] }); await assert.rejects(bot.resolveCandidate(h)); });
  process.env.CANDIDATE_NUMBER = '12'; process.env.CANDIDATE_SHA = sha;
  process.env.EXTENSION_RESULT = 'success'; process.env.LEAN_RESULT = 'failure';
  await asyncCheck('failed Lean job cannot post success', async () => { const h = harness(); await bot.publishStatus(h); assert.equal(h.events[0][1].state, 'failure'); assert.equal(h.events.length, 1); });
  process.env.LEAN_RESULT = 'success';
  await asyncCheck('stale verification is never posted', async () => { const p = clone(base); p.head.sha = 'b'.repeat(40); const h = harness({ pr: p }); await assert.rejects(bot.publishStatus(h)); assert.equal(h.events.length, 0); });
  delete process.env[variable];
  const root = path.resolve(__dirname, '..');
  fs.writeFileSync(path.join(root, 'verification/governance-github-results.json'), JSON.stringify({ passed, checks, scope: 'Local mock API and pure policy tests; no GitHub operation was performed.' }, null, 2) + '\n');
  console.log(`\n${passed} governance/API-policy checks passed.`);
})().catch(e => { console.error(e); process.exitCode = 1; });
