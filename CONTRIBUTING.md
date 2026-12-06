# Contributing methodological guides

The unit of contribution is a **goal → method → documented template → adaptation contract**, not an isolated tactic example.

## Submit without Git or TypeScript

Use the **Propose a Lean 4 recipe** Issue Form. Explain the proof and adaptation obligations in English and include complete Lean code. A maintainer can triage the issue into a testable PR; no arbitrary issue is merged or executed automatically. See `GOVERNANCE.md` for supported layouts, provenance and review requirements.

## Add a guide

1. Add an array containing one or more guides to `data/guides/<topic>.json`. Files can be grouped by domain or split by objective; the loader merges them in filename order.
2. Follow `schemas/guides.schema.json`. Use stable unique IDs and globally unique `lean-...` prefixes.
3. State the precise mathematical scope and prerequisites. Do not label an unsupported objective as solved.
4. Explain the proof architecture, including the difficult obligations the user still has to discharge. List only imports actually used and tested; minimality of imports is not automatically proven.
5. Write a complete, commented example with no `sorry`, `admit`, new axioms, `unsafe` or `native_decide`.
6. Write the VS Code template with defaults that expand exactly to the example, including whitespace and final newline.
7. Document each editable parameter and warn about substitutions that invalidate the proof. Renaming placeholders is not a claim of mathematical generality.
8. Add related guides and version-pinned reference links where appropriate. Explain provenance; do not copy third-party text without a compatible license and attribution.
9. Add a route to the relevant objective path in `data/paths.json` and choose an honest `Workflow` or `Building block` level.
10. Run `npm run verify`, Lean verification and browser tests; include evidence in the PR.

## Supported snippet syntax

- `${1:default}` introduces an editable parameter.
- `$1` repeats that parameter and stays linked in VS Code.
- `$0` optionally marks the final cursor position.

The initial catalog deliberately rejects nested placeholders, choices, transformations, snippet variables, backslash escapes and literal dollar signs. Defaults must be single-line. This restricted grammar allows us to derive and compare executable examples without pretending to implement the whole VS Code snippet language.

## Verification workflow

```sh
npm ci
npm run build
lake -d lean-tests update
lake -d lean-tests exe cache get
lake -d lean-tests build
lake -d lean-tests env node scripts/test-lean.cjs
npm run build
npm run check
npm test
npm run test:ui
npm run test:web
```

Keep `verification/lean-results.json` and generated files in the PR. The compilation badge is recalculated from the report and exact example/import digests. A stale report cannot confer a matching badge after proof text changes. The badge is evidence recorded by the project, not an independent signed certificate.

The Lean script compares the toolchain and Mathlib revision, compiles each default example, prints its theorem axioms, enforces the allowlist `propext`, `Classical.choice`, `Quot.sound`, and tests six deliberately invalid proofs. Human review must still inspect mathematical scope, custom declarations, pedagogical accuracy and the full axiom output. Static keyword checks alone are not a security proof.

## Editorial review

- Write in English, for mathematically mature users.
- State why a method applies and where it fails.
- Distinguish witness discovery, certificate validation and the final mathematical theorem.
- Do not imply that finite checks prove an infinite statement without a proved reduction.
- Do not describe polynomial automation as solving analytic problems without analytic input.
- Prefer one useful, tested research workflow to many shallow tactic demonstrations.

## Feature contributions

Runtime must remain local: no telemetry, remote knowledge fetches, paid APIs or automatic command execution. New webview actions must be explicitly whitelisted and tested. Both runtime bundles must stay browser-compatible through VS Code APIs; do not introduce Node dependencies into the shared entry point. Automatic imports are implemented as an explicit default-off feature: preserve the conservative header checks, selection/version protections and real-host Undo test. User-controlled guide directories, arbitrary certificate parsing, tactic-fragment templates and project compatibility detection remain unimplemented; propose their trust and UX contracts before adding them.
