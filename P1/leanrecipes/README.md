# LeanRecipes

**100 curated proof recipes for Lean 4 — from mathematical intent to a structured formal proof.**

LeanRecipes is an English-language, MIT-licensed VS Code extension. Describe an objective, follow a local methodological guide, and insert a documented template into your Lean project. No AI account, paid API, cloud database, telemetry or runtime server is involved.

## The problem

Turning a mathematical argument into Lean code requires finding library results, choosing tactics, handling numerical types and assembling the right proof structure. Documentation and theorem search help, but knowing a lemma name does not always show how to build the surrounding formal argument.

LeanRecipes brings together a strategy, prerequisites, tested imports, a working example and an adaptation contract for each supported objective. It complements Mathlib and theorem-search tools rather than copying, renaming or replacing them.

## Version 0.2.0: the curated-100 edition

- **100 recipes in 11 domains**, with 100 native snippets.
- **11 objective paths** with local clarification questions and editorially selected methods.
- Fuzzy natural-language retrieval, domain filtering and related recipes.
- Four-section guide view with commented code, syntax highlighting and snippet preview.
- Native VS Code insertion with linked tabstops, target tracking and explicit selection replacement consent.
- Complete example opening and separate import copying.
- A generated readable inventory in `CATALOG.md`.

The 100 default examples have been compiled against the pinned Lean/Mathlib environment. TypeScript checks, local search/catalog tests, mocked VS Code action tests and Chromium webview tests are supplied. **A real VS Code desktop extension-host smoke test and public GitHub/Marketplace publication have not been performed.** The publisher `leanrecipes-local` remains a local placeholder.

### What “100 recipes” means

This is a curated editorial selection, not a measured ranking of the most common proofs. It contains **17 Workflow recipes and 83 Building block recipes**: the former expose a multi-stage certificate or proof architecture; the latter cover supporting operations such as casting a subtraction safely or transporting a finite count. They are not 100 complete solutions to advanced research theorems.

| Domain | Recipes |
|---|---:|
| Arithmetic | 12 |
| Inequalities | 15 |
| Numeric types | 8 |
| Induction | 10 |
| Finite sums | 10 |
| Finite sets | 8 |
| Certification | 7 |
| Limits & continuity | 8 |
| Derivatives | 8 |
| Integrals & series | 8 |
| Proof architecture | 6 |
| **Total** | **100** |

## Install

1. In VS Code, open Extensions → `…` → **Install from VSIX…**.
2. Select `leanrecipes-0.2.0.vsix`; reload if prompted.
3. Open a `.lean` file inside your project. The official Lean 4 extension supplies the **Lean 4** language mode (`lean4`) and proof checking.
4. Click the LeanRecipes Activity Bar icon, or run **LeanRecipes: Open Methodological Assistant**.

The guide browser is local and does not require Mathlib. Checking examples needs your project's Lean toolchain and dependencies installed already; these are not bundled in the VSIX. Initial development/dependency setup may require internet; extension use does not.

## A concrete workflow

Search **“verify a primality certificate”**, or expand **Not sure which method? Choose a goal**:

1. Select **Certify primality or arithmetic facts**.
2. Choose **An explicit Lucas witness**.
3. Read the prerequisites: the concrete candidate, root, complete prime-factor coverage of n − 1, and recursive witnesses where needed.
4. Read the explanation of witness discovery versus formal verification.
5. Copy the imports, then insert the template at a top-level cursor position.
6. Press Tab through the parameters and adapt the certificate data.
7. Let Lean check the result in your actual project.

For inequalities, the path distinguishes real linear constraints, natural subtraction, polynomial sign certificates, positive-denominator fractions, absolute values and analytic library estimates. The questions and routes are stored in local JSON; they do not infer the mathematical truth of your answers.

## Every guide has four sections

1. **Goal & prerequisites** — exact scope and required input facts.
2. **How it works in Lean** — proof architecture, steps, imports and why each proof step is used.
3. **Documented code template** — a complete commented example plus a snippet-tabstop preview.
4. **Adapt it to your project** — parameters, mathematical edits, limits, related guides and insertion.

All current templates are **top-level declarations**, not tactic fragments. Insert outside an existing proof and use fresh declaration names. Many tabstops rename variables only; changing a mathematical statement is not an automatic generalization. The original certificate templates also expose numerical data. The adaptation section says what still needs a new proof.

Imports are deliberately copied separately, not silently inserted into your file. Some guides use the broad `Mathlib.Tactic` import for reliability; import minimality is not claimed. **Open complete example** opens an unsaved document with imports; save it within the intended project if its context is not resolved while untitled.

The panel displays the last focused open Lean editor as insertion target. Nonempty selection replacement requires confirmation; an insertion is grouped for undo. Native snippets are also available through prefixes listed in `CATALOG.md`; use Ctrl+Space if completion does not appear automatically. Command-palette search is available as **LeanRecipes: Find a Proof Guide**.

## Scope and guarantees

The engine retrieves and routes to authored recipes. It does not synthesize arbitrary proofs, parse arbitrary mathematical language, inspect the current Lean goal, discover certificate witnesses, factor numbers, import arbitrary certificate formats or diagnose every compiler error.

Warnings explain important distinctions: a finite table needs a proved reduction to imply an unbounded theorem; natural subtraction/division does not behave like real subtraction/division; `tsum` notation alone does not prove convergence; analytic estimates need analytic lemmas before arithmetic automation.

### What a compiled badge guarantees

Reference environment:

- Lean **4.36.0**.
- Mathlib **`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`**.

The badge concerns the exact default example and its imports, not every substitution or every project version. The generator checks that the saved verification report matches the example/import SHA-256 digests and version pins. Changing proof text makes the badge disappear until it is verified again. This is local provenance evidence, not a signed independent attestation.

Verification compiles all 100 examples, prints their declared theorem axioms and rejects axioms outside `propext`, `Classical.choice`, `Quot.sound`. No `sorry`, `admit` or `native_decide` is used. Six intentionally invalid adaptations must fail. See `verification/` in the source archive for exact logs and timestamps. Compilation is not a substitute for editorial review of applicability and pedagogical quality.

## Build and test from source

Use Node.js 22+ and npm:

```sh
npm install
npm run verify
npx playwright install chromium
npm run test:ui
```

`verify` regenerates the catalog, snippets, inventory and Lean test sources; builds both bundles; type-checks TypeScript; and runs catalog/search/mock-host tests. Browser tests use the actual webview bundle with VS Code messaging mocked.

For Lean verification, install elan, then:

```sh
lake -d lean-tests update
lake -d lean-tests exe cache get
lake -d lean-tests build
lake -d lean-tests env node scripts/test-lean.cjs
npm run build
```

Alternatively, set `LEAN_BIN` to a Lean 4.36.0 executable and `MATHLIB_DIR` to an existing checkout at the pinned revision, then run `npm run test:lean`. A full pass compiles 100 standalone examples, so allow several minutes and adequate memory. After a successful pass, rebuild to refresh the badges.

Press F5 in VS Code for the supplied Extension Development Host launch configuration. Follow `TESTING.md` for the remaining desktop checks. Package with:

```sh
npm run package
```

The package script uses official `@vscode/vsce` and refuses to package a catalog without a matching all-example compilation report. Development dependency versions are pinned directly; a reviewed transitive npm lockfile remains a public-release task. There are no runtime npm dependencies.

## Contribute

- `data/guides/*.json`: source-of-truth guide files, grouped by domain.
- `data/paths.json`: objective questions and routes to recipe IDs.
- `schemas/`: JSON schemas; cross-reference and semantic checks are in `src/core.ts`.
- `generated/`: derived catalog and native snippets.
- `lean-tests/`: pinned Lean project with generated examples.

Keep template default expansion exactly equal to the executable example. Add precise hypotheses, adaptation instructions and honest limits. Do not hand-edit generated files. See `CONTRIBUTING.md`, `ARCHITECTURE.md`, `TESTING.md` and `CHANGELOG.md` in the source archive.

## Privacy and security

The extension reads its own bundled catalog and does not scan workspace files or invoke terminal processes. Code and metadata are rendered as text, not interpreted as HTML. The webview has a nonce-based CSP with network connections disabled; action messages carry a whitelisted action plus a bundled guide ID, never arbitrary code. URLs are reference text and are not fetched.

Development tests can run Lean subprocesses or a loopback test server; those scripts are excluded from the VSIX. Other installed extensions have their own behavior and policies. Review all extension source before installing an untrusted package.

## Before publication

Run the real desktop smoke tests, review the recipe methodology, generate/review the dependency lockfile, run the included workflow on the actual GitHub repository, replace the publisher placeholder and add real repository links. This delivery does not claim a public release or cross-platform desktop validation.

## License

MIT, copyright © 2026 Judicael Brindel. Lean and Mathlib are separate dependencies with their own licenses and are not bundled. No mathematical novelty is claimed for the standard proof methods. See `LICENSE` and `THIRD_PARTY_NOTICES.md`.
