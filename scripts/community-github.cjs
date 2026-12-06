'use strict';
// Loaded ONLY from a trusted default-branch checkout in write-enabled jobs.
// Contributions are data; no candidate checkout or Lean execution occurs here.
const fs = require('node:fs');
const cp = require('node:child_process');
const STATUS = 'LeanRecipes / community verification';
const MERGE_VARIABLE = 'LEANRECIPES_REVIEWED_AUTOMERGE';
const writers = new Set(['admin', 'maintain', 'write']);

function allowedChanges(pr, files, repository) {
  if (pr.state !== 'open' || pr.head.repo?.full_name !== repository || files.length !== pr.changed_files || files.length > 3 || files.some(f => f.previous_filename || !['added', 'modified'].includes(f.status))) return false;
  const match = /^recipe\/issue-([1-9][0-9]*)$/.exec(pr.head.ref);
  if (match) {
    const n = match[1];
    const required = new Set([`data/guides/community-issue-${n}.json`, 'data/paths.json', `contributions/issue-${n}.json`]);
    return files.length === 3 && files.every(f => required.has(f.filename) && (f.filename === 'data/paths.json' || f.status === 'added'));
  }
  if (/^maintenance\/mathlib-v[0-9]+\.[0-9]+\.[0-9]+$/.test(pr.head.ref)) {
    const names = new Set(files.map(f => f.filename));
    return names.has('data/compatibility.json') && names.has('lean-tests/lakefile.toml') && files.every(f => ['data/compatibility.json', 'lean-tests/lakefile.toml', 'lean-tests/lean-toolchain'].includes(f.filename));
  }
  return false;
}
async function filesFor(github, context, number) {
  return github.paginate(github.rest.pulls.listFiles, { ...context.repo, pull_number: number, per_page: 100 });
}
async function canWrite(github, context, login) {
  try { return writers.has((await github.rest.repos.getCollaboratorPermissionLevel({ ...context.repo, username: login })).data.permission); }
  catch { return false; }
}
async function resolveCandidate({ github, context, core }) {
  const raw = context.payload.inputs?.pr_number || '';
  if (!raw) { core.setOutput('ref', ''); return; }
  if (!/^[1-9][0-9]*$/.test(raw)) throw new Error('Invalid PR number');
  const pr = (await github.rest.pulls.get({ ...context.repo, pull_number: Number(raw) })).data;
  if (pr.base.ref !== context.payload.repository.default_branch || !allowedChanges(pr, await filesFor(github, context, pr.number), `${context.repo.owner}/${context.repo.repo}`)) throw new Error('Candidate diff is outside the restricted community/maintenance policy');
  core.setOutput('run_checks', 'true');
  core.setOutput('ref', pr.head.sha);
  core.setOutput('number', String(pr.number));
  core.setOutput('sha', pr.head.sha);
}
async function openDataPr({ github, context, core }, branch, changed, title, body) {
  const base = context.payload.repository.default_branch;
  const ref = (await github.rest.git.getRef({ ...context.repo, ref: 'heads/' + base })).data.object.sha;
  const existing = await github.rest.pulls.list({ ...context.repo, state: 'open', head: context.repo.owner + ':' + branch, base });
  if (existing.data.length) return existing.data[0]; // never overwrite reviewer edits or stale approvals
  // A pre-existing branch without an open PR fails closed at createRef; do not force-push it.
  const commit = (await github.rest.git.getCommit({ ...context.repo, commit_sha: ref })).data;
  const tree = [];
  for (const file of changed) {
    const blob = await github.rest.git.createBlob({ ...context.repo, content: fs.readFileSync(file, 'utf8'), encoding: 'utf-8' });
    tree.push({ path: file, mode: '100644', type: 'blob', sha: blob.data.sha });
  }
  const nextTree = await github.rest.git.createTree({ ...context.repo, base_tree: commit.tree.sha, tree });
  const next = await github.rest.git.createCommit({ ...context.repo, message: title, tree: nextTree.data.sha, parents: [ref] });
  await github.rest.git.createRef({ ...context.repo, ref: 'refs/heads/' + branch, sha: next.data.sha });
  return (await github.rest.pulls.create({ ...context.repo, head: branch, base, title, body, maintainer_can_modify: true })).data;
}
async function dispatch(github, context, pr) {
  await github.rest.actions.createWorkflowDispatch({ ...context.repo, workflow_id: 'ci.yml', ref: context.payload.repository.default_branch, inputs: { pr_number: String(pr.number) } });
}
async function issueToPr(args) {
  const { github, context, core } = args;
  if (!(await canWrite(github, context, context.actor))) throw new Error('A repository writer must explicitly triage the submission');
  const n = context.payload.issue?.number || Number(context.payload.inputs?.issue_number);
  if (!Number.isSafeInteger(n) || n <= 0) throw new Error('Invalid issue number');
  const issue = (await github.rest.issues.get({ ...context.repo, issue_number: n })).data;
  if (issue.pull_request || issue.state !== 'open') throw new Error('Expected an open issue, not a PR');
  const run = cp.spawnSync('python3', ['scripts/issue_to_recipe.py'], { input: JSON.stringify({ issue }), encoding: 'utf8', maxBuffer: 200000 });
  if (run.status !== 0 || run.error) throw new Error(run.stderr || 'Conversion failed');
  const changed = JSON.parse(run.stdout);
  const pr = await openDataPr(args, `recipe/issue-${n}`, changed, `Add community recipe from issue #${n}`,
    `Closes #${n}\n\nPrepared from a form snapshot; no submitted code was executed by the converter.\n\nCI and mathematical, editorial, provenance and code-safety review are required. The theorem name alone is parameterized automatically. A checked proof is not automatic approval.`);
  // GITHUB_TOKEN-created PRs do not ordinarily trigger pull_request CI. Dispatch explicitly.
  await dispatch(github, context, pr);
  await github.rest.issues.createComment({ ...context.repo, issue_number: n, body: `Recipe proposal prepared: ${pr.html_url}\n\nVerification was requested. This is not approval or publication. Later issue edits do not overwrite the PR.` });
  core.info('Prepared PR #' + pr.number);
}
function hasCurrentApproval(reviews, sha, author, authorized) {
  const latest = new Map();
  for (const r of reviews) if (['APPROVED', 'CHANGES_REQUESTED', 'DISMISSED'].includes(r.state)) latest.set(r.user.login, r);
  const relevant = [...latest.values()].filter(r => r.user.type === 'User' && authorized.has(r.user.login) && r.user.login !== author);
  return !relevant.some(r => r.state === 'CHANGES_REQUESTED') && relevant.some(r => r.state === 'APPROVED' && r.commit_id === sha);
}
async function enableReviewedMerge({ github, context, core }, number) {
  if (process.env[MERGE_VARIABLE] !== 'true') { core.info('Reviewed auto-merge is off; manual merge remains available.'); return; }
  const pr = (await github.rest.pulls.get({ ...context.repo, pull_number: number })).data;
  if (!/^recipe\/issue-[1-9][0-9]*$/.test(pr.head.ref) || pr.draft || pr.base.ref !== context.payload.repository.default_branch || !allowedChanges(pr, await filesFor(github, context, number), `${context.repo.owner}/${context.repo.repo}`)) return;
  const reviews = await github.paginate(github.rest.pulls.listReviews, { ...context.repo, pull_number: number, per_page: 100 });
  const authorized = new Set();
  for (const login of new Set(reviews.filter(r => r.user.type === 'User').map(r => r.user.login))) if (await canWrite(github, context, login)) authorized.add(login);
  if (!hasCurrentApproval(reviews, pr.head.sha, pr.user.login, authorized)) { core.info('Current-head human writer approval is required.'); return; }
  const statuses = await github.paginate(github.rest.repos.listCommitStatusesForRef, { ...context.repo, ref: pr.head.sha, per_page: 100 });
  const status = statuses.find(s => s.context === STATUS);
  if (!status || status.state !== 'success' || status.creator?.login !== 'github-actions[bot]') return;
  // Bind an immediately eligible merge to the exact approved/tested commit.
  // GitHub still enforces branch rules. Never bypass or force a merge.
  try {
    const result = await github.rest.pulls.merge({ ...context.repo, pull_number: number, sha: pr.head.sha, merge_method: 'squash' });
    if (!result.data.merged) throw new Error(result.data.message || 'GitHub did not merge the PR');
    core.info('Merged the exact approved and verified head under repository protections.');
  } catch (error) {
    if (error.status === 409) { core.info('Head changed; fresh verification and approval are required.'); return; }
    if (error.status !== 405) throw error;
    // Other required checks/reviews may still be pending. Queue only if the head is unchanged.
    const current = (await github.rest.pulls.get({ ...context.repo, pull_number: number })).data;
    if (current.head.sha !== pr.head.sha) return;
    await github.graphql(`mutation($id:ID!){enablePullRequestAutoMerge(input:{pullRequestId:$id,mergeMethod:SQUASH}){pullRequest{number}}}`, { id: pr.node_id });
    core.info('Queued protected auto-merge; additional repository requirements remain authoritative.');
  }
}
async function publishStatus(args) {
  const { github, context } = args;
  const number = Number(process.env.CANDIDATE_NUMBER), sha = process.env.CANDIDATE_SHA;
  if (!number || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha || '')) return;
  const pr = (await github.rest.pulls.get({ ...context.repo, pull_number: number })).data;
  if (pr.head.sha !== sha || !allowedChanges(pr, await filesFor(github, context, number), `${context.repo.owner}/${context.repo.repo}`)) throw new Error('Candidate changed; refusing to publish a stale status');
  const ok = process.env.EXTENSION_RESULT === 'success' && process.env.LEAN_RESULT === 'success';
  await github.rest.repos.createCommitStatus({ ...context.repo, sha, state: ok ? 'success' : 'failure', context: STATUS,
    description: ok ? 'Extension tests and full Lean audit passed; human review still required' : 'Verification failed; see the Actions run',
    target_url: `${context.serverUrl}/${context.repo.owner}/${context.repo.repo}/actions/runs/${context.runId}` });
  if (ok) await enableReviewedMerge(args, number);
  else if (/^maintenance\//.test(pr.head.ref)) await failureIssue(args, `Mathlib verification needs review: PR #${number}`, `Verification failed for ${pr.html_url} at commit ${sha}.\n\nInspect the failed Actions jobs for individual recipe IDs or infrastructure errors: ${context.serverUrl}/${context.repo.owner}/${context.repo.repo}/actions/runs/${context.runId}\n\nNo target was adopted, merged or published.`);
}
async function failureIssue({ github, context, core }, title, body) {
  const issues = await github.paginate(github.rest.issues.listForRepo, { ...context.repo, state: 'open', per_page: 100 });
  if (issues.some(i => !i.pull_request && i.title === title)) { core.info('An open maintenance issue already records this failure.'); return; }
  try { await github.rest.issues.getLabel({ ...context.repo, name: 'help wanted' }); }
  catch (e) { if (e.status !== 404) throw e; await github.rest.issues.createLabel({ ...context.repo, name: 'help wanted', color: '008672' }); }
  await github.rest.issues.create({ ...context.repo, title, body, labels: ['help wanted'] });
}
async function publishPullRequestRun(args) {
  const { github, context, core } = args;
  const run = context.payload.workflow_run;
  if (!run || run.event !== 'pull_request' || run.status !== 'completed') return;
  const workflow = (await github.rest.actions.getWorkflow({ ...context.repo, workflow_id: run.workflow_id })).data;
  if (workflow.path !== '.github/workflows/ci.yml') throw new Error('Unexpected workflow identity');
  const jobs = await github.paginate(github.rest.actions.listJobsForWorkflowRun, { ...context.repo, run_id: run.id, filter: 'latest', per_page: 100 });
  const linked = run.pull_requests?.length ? run.pull_requests : await github.paginate(github.rest.repos.listPullRequestsAssociatedWithCommit, { ...context.repo, commit_sha: run.head_sha, per_page: 100 });
  for (const link of linked) {
    const pr = (await github.rest.pulls.get({ ...context.repo, pull_number: link.number })).data;
    const checked = link.head?.sha || run.head_sha;
    if (pr.state !== 'open' || pr.base.repo.full_name !== `${context.repo.owner}/${context.repo.repo}` || pr.head.sha !== checked) { core.info('Ignoring a stale or unrelated PR run.'); continue; }
    const changed = await filesFor(github, context, pr.number);
    const docsOnly = changed.length === pr.changed_files && changed.length > 0 && changed.every(f => /\.md$/i.test(f.filename));
    const ok = jobs.some(j => j.name === 'candidate' && j.conclusion === 'success') && ['extension', 'lean'].every(name => jobs.some(j => j.name === name && (j.conclusion === 'success' || (docsOnly && j.conclusion === 'skipped'))));
    await github.rest.repos.createCommitStatus({ ...context.repo, sha: checked, state: ok ? 'success' : 'failure', context: STATUS,
      description: ok ? (docsOnly ? 'Documentation-only update; proof examples were not rerun' : 'Extension and Lean jobs passed; human review remains required') : 'Required verification jobs failed or were skipped', target_url: run.html_url });
    if (ok) await enableReviewedMerge(args, pr.number);
  }
}
function stableUpgrade(current, next) {
  const parse = v => /^\d+\.\d+\.\d+$/.test(v) ? v.split('.').map(Number) : null;
  const a = parse(current), b = parse(next);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) { if (b[i] > a[i]) return true; if (b[i] < a[i]) return false; }
  return true;
}
async function updateMathlib(args) {
  const { github, context, core } = args;
  const repo = { owner: 'leanprover-community', repo: 'mathlib4' };
  // Only a published stable Mathlib release, not master/nightly or an unrelated Lean tag.
  const release = (await github.rest.repos.getLatestRelease(repo)).data;
  if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) throw new Error('No usable stable Mathlib release');
  const sha = (await github.rest.repos.getCommit({ ...repo, ref: release.tag_name })).data.sha;
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('Invalid Mathlib commit');
  const file = (await github.rest.repos.getContent({ ...repo, path: 'lean-toolchain', ref: sha })).data;
  const toolchain = Buffer.from(file.content, 'base64').toString('utf8').trim();
  const match = /^leanprover\/lean4:v(\d+\.\d+\.\d+)$/.exec(toolchain);
  const compatibility = JSON.parse(fs.readFileSync('data/compatibility.json', 'utf8'));
  if (!match || !stableUpgrade(compatibility.lean, match[1])) { core.info('Ignoring nonstable or older target.'); return; }
  if (compatibility.mathlib === sha) { core.info('Already at the latest published stable target.'); return; }
  if (compatibility.lean === match[1]) {
    const comparison = (await github.rest.repos.compareCommitsWithBasehead({ ...repo, basehead: `${compatibility.mathlib}...${sha}` })).data;
    if (comparison.status !== 'ahead') { core.info('Not proposing a backwards or divergent same-toolchain revision.'); return; }
  }
  const currentLake = fs.readFileSync('lean-tests/lakefile.toml', 'utf8');
  if (!currentLake.includes(`rev = "${compatibility.mathlib}"`)) throw new Error('Current Mathlib pin is inconsistent');
  fs.writeFileSync('lean-tests/lakefile.toml', currentLake.replace(`rev = "${compatibility.mathlib}"`, `rev = "${sha}"`));
  compatibility.lean = match[1]; compatibility.mathlib = sha;
  compatibility.note = 'Candidate target. A compilation badge requires a matching full Lean audit. Arbitrary adaptations still require checking.';
  fs.writeFileSync('data/compatibility.json', JSON.stringify(compatibility, null, 2) + '\n');
  fs.writeFileSync('lean-tests/lean-toolchain', toolchain + '\n');
  const pr = await openDataPr(args, 'maintenance/mathlib-' + release.tag_name,
    ['data/compatibility.json', 'lean-tests/lakefile.toml', 'lean-tests/lean-toolchain'],
    'Test Mathlib ' + release.tag_name + ' with Lean ' + match[1],
    `Candidate dependency update: ${release.html_url}\n\nMathlib commit: ${sha}; its own toolchain: ${toolchain}.\n\nFull extension and Lean verification is requested. This PR is never auto-merged by the community recipe bot. Review failures, compatibility notes, references and release documentation before adopting the target. Failed checks list individual recipe IDs in the Actions log; no failure is silently accepted.`);
  await dispatch(github, context, pr);
  core.info('Prepared maintenance PR #' + pr.number);
}
module.exports = { STATUS, allowedChanges, hasCurrentApproval, stableUpgrade, resolveCandidate, issueToPr, enableReviewedMerge, publishStatus, publishPullRequestRun, updateMathlib, failureIssue };
