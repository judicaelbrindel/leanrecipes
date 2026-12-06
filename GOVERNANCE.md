# LeanRecipes — Community governance and automation

## Purpose and current status

Reduce repetitive maintainer work without substituting compilation for mathematical, pedagogical or security judgment. The founder is Judicael Brindel, independent researcher in Cotonou, Benin, ORCID [0009-0007-4590-9874](https://orcid.org/0009-0007-4590-9874).

This source update **prepares** the configuration below. It does not change GitHub account settings, appoint maintainers, grant permissions, connect Zenodo, assign a DOI or publish on either registry. No Zulip announcement is authorized.

The installed 0.3.0 extension and its 100 reference examples are unchanged. This is a repository-governance update, not a new extension release. A new full Lean run is not claimed for unchanged examples.

## Roles

- **Founder/owner:** project direction, publisher credentials, repository rules and delegation.
- **Recipe maintainers:** mathematical scope, pedagogical accuracy, provenance, safe code and adaptation review. Invite consenting people first; no co-maintainers are appointed by this file.
- **Technical maintainers:** workflows, dependency updates, security-sensitive changes and release engineering.
- **Contributors:** explained proposals, explicit hypotheses, working Lean code, provenance and corrections.

`CODEOWNERS` initially names the existing owner, not invented volunteers. After inviting co-maintainers and granting appropriate access, add their actual handles to recipe paths and `data/paths.json`. Keep technical paths separately owned as appropriate. CODEOWNERS neither grants permissions nor enforces approval without branch protection.

## Submission without Git or TypeScript

1. Open **Propose a Lean 4 recipe** in GitHub Issues.
2. Explain the objective, prerequisites, strategy, proof stages, adaptation obligations and limitations in English; provide Lean code and references.
3. A repository writer triages the proposal and applies `recipe-ready`, or manually dispatches **Prepare a community recipe PR** with the issue number.
4. The converter creates a PR containing the candidate JSON recipe, an objective-route addition and a provenance record. It executes no submitted Lean.
5. Read-only CI checks the candidate. A human reviews the mathematical statement, assumptions, utility, explanation, attribution and possible executable metaprogramming.
6. Merge manually, or optionally enable reviewed auto-merge after the repository protections below are in place.

There is deliberately a triage step: any visitor can submit an issue, but an arbitrary issue must not consume unrestricted CI or write files automatically.

### Initial converter scope

The adapter accepts Mathlib import lines first and exactly one simple, unqualified, column-zero named theorem. It generates a native tabstop for the theorem name only, preserving the exact proof as its default. Mathematical data remain manual edits governed by the contributor's adaptation explanation. A reviewer may enrich the template and promote its initial `Building block` classification when justified.

Namespaces, complex module layouts and advanced snippets should be discussed in the issue and handled in a maintainer PR. Format checks are not a security sandbox. Contributions may contain executable Lean metaprograms even when they prove an innocent-looking theorem.

The provenance record preserves the submitting GitHub account and source issue. Form acknowledgment is not an automatic legal clearance of third-party material. Later edits to the issue do not silently overwrite the PR or reviewers' changes.

## CI and GitHub-token event behavior

PRs opened with the repository's ordinary `GITHUB_TOKEN` generally do not trigger the normal `pull_request` workflow. The bot therefore explicitly dispatches the existing CI workflow on the trusted default branch with the PR number.

A trusted resolver obtains the exact head SHA and checks the entire changed-file list. Candidate branches must belong to this repository and be either:

- `recipe/issue-N`: exactly the new recipe, provenance record and route file; or
- `maintenance/mathlib-vX.Y.Z`: only the compatibility metadata and Lean/Mathlib pins.

Renames, deletions, extra files, foreign repositories and unexpected branches are rejected. A `paths` event filter alone is **not** a security boundary.

Candidate compilation/testing jobs have read-only contents permission, no publisher credentials and no persisted checkout credentials. They do not share GitHub caches with trusted release jobs. Lean code runs only on disposable verification runners, never in the write-enabled converter job.

Ordinary PR runs receive the same aggregate status through a default-branch `workflow_run` handler. It reads GitHub job metadata and current PR SHAs only, never candidate artifacts or executable code. Markdown-only PRs use a lightweight path and do not rerun the 100 Lean examples.

A separate trusted job publishes the aggregate status **`LeanRecipes / community verification`** to the exact checked commit. It refuses to post a stale result if the PR head changed. It does not execute the candidate or consume candidate-supplied executable artifacts.

These controls reduce privilege exposure; they do not claim to be a complete independent security audit of Lean, GitHub Actions or all dependencies.

## Optional reviewed auto-merge — disabled by default

The variable **`LEANRECIPES_REVIEWED_AUTOMERGE`** is absent/off by default. Manual merging works without it.

Before setting it to `true`, configure the default branch to:

- Require pull requests, at least one human approval and code-owner review.
- Dismiss stale approvals and require approval of the latest reviewable push.
- Require the aggregate **`LeanRecipes / community verification`** status. The publisher requires successful extension/Lean jobs for code changes; for Markdown-only PRs it explicitly recognizes intentional skips. Do not separately require those expensive jobs on documentation-only PRs, where they are deliberately skipped.
- Require branches to be up to date; prevent force pushes and unauthorized bypasses.
- Enable GitHub's **Allow auto-merge** setting.

The enabling helper checks the complete restricted recipe diff, a successful status for the exact head and a current-head approval from a human repository writer other than the PR author. A writer's outstanding changes-requested review blocks the request. Bots and outsiders do not count as approving maintainers.

When eligible, the helper requests a squash merge bound to the exact approved and verified head SHA. GitHub branch rules still apply; no force/bypass option is used. A head conflict cancels the attempt. If other repository requirements block the merge, it rechecks the head and can request GitHub's protected auto-merge queue instead. Branch rules remain essential. It never auto-merges Mathlib updates, workflow modifications, dependencies or general technical changes. Without a configured variable, valid protections and successful GitHub API authorization, do not assume auto-merge is operating.

The review workflow and successful-verification job both reconsider eligibility, covering approval-before-CI and CI-before-approval orderings.

## Weekly Lean/Mathlib maintenance

**Propose a stable Lean and Mathlib update** runs weekly or on manual dispatch. It uses the latest published stable Mathlib release and that exact commit's own `lean-toolchain`, rather than combining unrelated latest versions.

It ignores unstable/older Lean targets and backwards/divergent same-toolchain revisions. A new target creates a restricted maintenance PR and explicitly dispatches full CI. Existing PRs are not force-pushed or overwritten.

No pin is adopted silently. Maintenance PRs are never auto-merged by the recipe bot. A failed verification opens a deduplicated `help wanted` issue linking the exact run; its logs identify individual recipe failures or infrastructure errors. A release-monitor API failure is reported separately, not misrepresented as a broken mathematical proof.

Dependabot configuration also proposes weekly npm and GitHub Actions updates, with a small open-PR limit. Those are technical changes and are not eligible for the recipe auto-merge helper.

Before adopting an update, a maintainer reviews actual test evidence and updates compatibility/release documentation. The saved compilation badge is valid only for matching example/import digests and exact toolchain pins.

## Citation and Zenodo

- `CITATION.cff` provides software citation metadata for GitHub, with the actual repository and full ORCID URL.
- `.zenodo.json` supplies corresponding Zenodo metadata.
- Neither invents a release date, DOI, registered publisher or unverified coauthor.
- Metadata versions are checked against `package.json` by the governance tests.

The owner must connect the authorized GitHub account to Zenodo and enable this repository. With both metadata files present, **Zenodo uses `.zenodo.json` and ignores `CITATION.cff` for archive metadata**; keep both consistent. Official guidance: https://help.zenodo.org/docs/vcs/describe-software/ .

A DOI exists only after a successful deposit. It enables citation and version traceability; it does not certify mathematical novelty, copyright ownership or priority. Preserve contributor attribution as the project grows.

Inspect the resulting record and cite the version actually used. Do not assume an automatically archived repository snapshot includes attached VSIX files, source ZIPs or fresh workflow-generated evidence. Verify the archived contents and use an authorized Zenodo upload/update if additional release artifacts must be preserved. Treat published prereleases as potentially archival; use a sandbox or a nonpublishing build for tests rather than assuming a prerelease is harmless.

## Release policy

Use the explicit manual release workflow. Ordinary recipe merges do not automatically publish packages or mint intentional archival releases. Before releasing:

1. Review the accumulated changes and choose a version.
2. Update `package.json`, the lockfile root metadata, `CITATION.cff`, `.zenodo.json`, release notes and compatibility documentation consistently.
3. Let the full extension, browser and Lean checks pass.
4. Authorize GitHub/Marketplace/Open VSX operations using the appropriate account permissions and repository secrets. Never commit tokens.
5. Inspect release assets, production installation and any Zenodo record before announcing availability.

The GitHub tag targets the tested workflow commit rather than whichever default-branch commit happens to be latest when packaging finishes. Registry publication remains opt-in; Zenodo account linking is not performed by these workflows.

## One-time owner setup

Apply the complete unified source tree first, including hidden files, and ensure the workflows are on the default branch. Then:

- Enable Issues and create the `new-recipe` and `recipe-ready` labels.
- In Actions settings, permit GitHub Actions to create pull requests. Organization policies may require separate owner approval.
- Configure branch protection and review delegation. Keep reviewed auto-merge off until these rules are verified.
- Connect Zenodo and verify metadata/archiving on the owner's account when publication is intended.
- Configure real registry publishers and their secrets only when ready to publish.

There is no promise that account administration, publisher approval and repository repair take 15 minutes. All account-side steps remain pending until performed with actual owner access.
