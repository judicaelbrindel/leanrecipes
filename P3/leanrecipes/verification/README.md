# Verification record — LeanRecipes 0.2.0

## Release checks

| Layer | Expected release result | Evidence |
|---|---|---|
| TypeScript | Strict type check succeeds with TypeScript 5.7.3 / VS Code API types 1.95.0 | `typescript-output.txt` |
| Catalog, search, snippets and objective paths | 330 checks pass | `node-test-output.txt` |
| VS Code action logic | 18 mocked-API checks pass | `node-test-output.txt` |
| Actual webview bundle | 18 Chromium checks pass with VS Code messaging mocked | `browser-results.json`, `browser-test-output.txt` |
| Default Lean examples | 100 standalone examples compile | `lean-results.json`, `lean-test-output.txt` |
| Incorrect adaptations | Six negative cases are rejected | `lean-results.json` |
| Packaging | Official @vscode/vsce produces a valid VSIX matching the built bundles/catalog | `vsix-inspection.json`, `packaging-output.txt` |

The scripts and raw outputs, not this summary table, are the authoritative test record. All listed checks are executed before this release archive is generated.

Reference environment: Lean 4.36.0, compiler commit `611c117bfaf7b7ae1cfcf246ce6fba31e8f509e9`; Mathlib `fc4f59e577feb1a4956671bc04ac18aaaf8cd842`. The tracked Mathlib sources were checked for differences against HEAD in the verification environment.

For each positive case the test compiles the exact example body and imports, prints axioms for its declared theorems, and enforces the allowlist `propext`, `Classical.choice`, `Quot.sound`. The saved per-example digest ties compilation evidence to the generated catalog. No `sorry`, `admit` or `native_decide` is used. A matching digest report is local provenance evidence, not an independent signed attestation.

Negative cases cover an incorrect Lucas certificate, a false rational bound, an invalid natural-subtraction cast, extrapolation outside a finite range, an incorrect reciprocal sign, and a false polynomial inequality.

All 100 recipes are reachable through the 11 objective paths. The catalog contains 17 multi-stage workflows and 83 supporting building blocks; it does not claim 100 advanced research-theorem solutions. Template default expansion and generated Lean/snippet consistency are checked for every recipe. Arbitrary substitutions are not certified by default-example compilation.

## Remaining release gates

- Real VS Code desktop extension-host smoke tests, native Tab navigation and undo behavior on a desktop.
- Cross-platform desktop validation.
- Human editorial/domain review beyond the checks supplied here; performance studies on large certificates.
- Running the CI workflow on the actual GitHub repository, reviewing a transitive npm lockfile and public publisher/repository configuration.
- Public GitHub/Marketplace publication.

The source archive contains the complete extension implementation, local knowledge data, generated assets, Lean proof sources, test scripts, documentation, licenses and evidence. It does not vendor Node development packages, the Lean runtime or Mathlib. Initial dependency setup is distinct from the extension's fully local runtime.
