# Testing LeanRecipes 0.3.0

## Reproducible setup

Use Node.js 22+ and the committed lockfile:

```sh
npm ci
npm run verify
npx playwright install chromium
npm run test:ui
npm run test:web
```

`verify` regenerates data, builds desktop and browser entry points plus the webview, type-checks TypeScript, and runs core, import-planner and mocked-host regressions. `test:ui` tests the actual webview bundle with mocked VS Code messaging. `test:web` tests Microsoft's actual VS Code web workbench with a real browser-worker extension host and native editor commands.

On a minimal Linux CI runner, `npx playwright install --with-deps chromium` supplies browser system libraries. The extension itself has no runtime npm dependencies.

## Coverage and evidence

- 330 catalog/search/generation checks, including all 100 template-default/example comparisons.
- 26 import-planner cases: comments, nested comments, explicit/public/meta imports, BOM, CRLF, headers, duplicates, rejection of ambiguous cases, idempotence and declaration preservation.
- 30 mocked desktop API checks and 30 mocked browser API checks. The browser load refuses every runtime module except `vscode`.
- 20 standalone Chromium webview checks, including settings messages and narrow-layout behavior.
- 13 actual VS Code web-host checks, including native Tab navigation, import insertion and Undo grouping.
- Actual browser-inserted proof captured in `verification/web-inserted.lean` and separately compiled with the reference Lean CLI.

The source archive's `verification/` directory contains raw outputs and JSON records. The web host is pinned to Microsoft commit `fd90a6deb021003d28f232fd2199a70348aa3d28` (VS Code 1.149.0). Version 1.95 is the manifest minimum, not an additional tested version.

The web harness downloads the Microsoft workbench (unless cached) and launches Chromium. Built-in Microsoft components can log unrelated external-service/CORS warnings; this is not evidence of network calls by LeanRecipes. The extension's webview CSP blocks connections, and the runtime bundles contain no Node filesystem/crypto imports or network client calls.

## Lean proof audit

The mathematical examples and imports are unchanged from the full 0.2.0 proof audit. All 100 digests were checked against that successful saved report; six deliberately invalid adaptations were rejected in that audit. The 0.3.0 inserted Lucas proof also received a fresh reference-CLI compilation. Do not describe this as a new full 100-example run.

For a fresh full audit:

```sh
lake -d lean-tests update
lake -d lean-tests exe cache get
lake -d lean-tests build
lake -d lean-tests env node scripts/test-lean.cjs
npm run build
```

Alternatively, set `LEAN_BIN` and `MATHLIB_DIR` to the pinned Lean 4.36.0 executable and Mathlib checkout and run `npm run test:lean`. The script checks versions, compiles each default example, prints declared theorem axioms, and rejects axioms outside `propext`, `Classical.choice`, `Quot.sound`. It also requires six invalid proofs to fail. Record exact versions, logs and digests when updating evidence.

## Desktop manual checks still required for 0.3.0

The user previously confirmed installation, search, guide rendering and example opening for **0.2.0 on Windows**. That is not a complete 0.3.0 desktop test.

For the new package, check installation/update, official Lean extension coexistence, existing-project language associations, native insertion and Tab navigation, import setting persistence, selection replacement consent, one-step Undo, closed/read-only targets, CRLF documents and successful checking in a configured Lean project.

The real browser-host tests do not replace this Windows walkthrough. The captured proof's separate CLI compilation does not claim that Lean is running in the browser editor.

## CI

`.github/workflows/ci.yml` runs extension/browser tests and a full Lean audit for code/data/build changes. Documentation-only changes do not trigger those jobs. The manual release workflow reruns the full audit before packaging. Neither workflow is claimed to have executed on the public GitHub repository merely because it is included here.

## Governance regressions

`npm run test:governance` uses Python 3's standard library plus Node.js. It tests form conversion, exact template defaults, provenance, rejected malformed submissions, a 101-recipe structural fixture, restricted file diffs, current-head human approval, commit-bound merging, stale-status rejection, explicit bot-PR CI dispatch and dependency proposal behavior. GitHub API operations are simulated locally; no successful live workflow execution, merge, DOI deposit or registry publication is implied. Compilation/test jobs have read-only permissions; write-enabled status jobs use trusted default-branch code and GitHub metadata only. See `GOVERNANCE.md` and the governance reports in `verification/`.

## Packaging

```sh
npm run package
python3 scripts/archive.py artifacts
```

Python 3 is used only for release source archiving, not by the extension. The package script refuses to package an unmatched/uncompiled catalog. Inspect the VSIX before publication and follow `PUBLISHING.md`.
