# Verification record — LeanRecipes 0.3.0

## Repository governance update

The governance source update adds 26 Python converter/metadata checks, 33 GitHub policy/API mock checks and 11 integration simulations: **70 targeted checks**. It validates a 101-recipe structural fixture, but does not claim to have compiled 101 recipes. The existing 330 core, 26 import, 30-per-host mocked and 20 Chromium webview regressions pass. The 13 real-host checks below are retained from the unchanged 0.3.0 runtime delivery, not described as a newly executed host run.

The CFF passed the official CFF 1.2.0 JSON schema. Workflow YAML and form/converter agreement were checked locally; action references are pinned to verified upstream commit IDs. Actual GitHub event dispatch, review rules, merging, Zenodo ingestion and registry publishing require owner-side deployment and remain untested remotely. See the `governance-*` reports and `action-pins.json`.

Runtime bundles, generated catalog/snippets, reference proof text and imports are byte-identical to the prior 0.3.0 delivery. No new VSIX or full Lean audit was needed for the governance changes. The runtime/proof evidence below is explicitly reused.

## Current extension checks

- Strict TypeScript check of desktop/browser shared code.
- 330 catalog/search/generation checks.
- 30 desktop mocked-host and 30 browser mocked-host checks.
- 26 pure import-planner checks.
- 20 standalone Chromium webview checks.
- 13 checks in Microsoft's real VS Code 1.149.0 browser workbench and web-worker extension host, commit `fd90a6deb021003d28f232fd2199a70348aa3d28`.
- An actual native-snippet-inserted Lucas document captured from that browser host and compiled successfully using the separate reference Lean CLI.
- A transitive npm lockfile, a zero-known-vulnerability audit at preparation time, and packaging validation using that dependency tree.

The actual test outputs and JSON reports are authoritative. The browser-host demo frames are actual UI captures, assembled into `media/demo.gif`. No in-browser Lean checker is claimed.

## Mathematical evidence retained explicitly

The 100 examples and imports are unchanged from 0.2.0. `lean-results.json` and `lean-test-output.txt` retain that full successful audit and its original timestamp: 100 positive compilations, six rejected invalid adaptations, axiom allowlist `propext`, `Classical.choice`, `Quot.sound`. `proof-evidence-reuse.json` records that every example/import SHA-256 digest still matches. Do not call this a newly executed full 100-example audit.

`web-inserted.lean` is the actual single-insertion document from the 0.3.0 real browser test. `web-inserted-compile.json` records its fresh separate Lean 4.36.0 CLI compilation under the pinned Mathlib environment. This validates the generated default document, not arbitrary edits or an inline browser prover.

## Remaining boundaries

- A full new Windows desktop walkthrough for 0.3.0 remains unperformed. The user-observed Windows 0.2.0 installation/search/guide/example-opening walkthrough is separate, partial evidence.
- The production `vscode.dev` registry-install path and publication under an authenticated publisher remain untested.
- CI and release workflows are supplied and syntax-checked locally; no successful run on the public repository is claimed.
- No write access to the public repository was available. Its existing upload-batch directories and metadata are not claimed to be changed by preparing this unified archive.
- No Marketplace/Open VSX account registration, GitHub release or registry publication was performed. No Zulip announcement was made.

See `TESTING.md` and `PUBLISHING.md` for scope and next steps. The source ZIP includes its complete root-level source tree and per-file integrity manifest, but does not vendor Lean, Mathlib or Node development dependencies.
