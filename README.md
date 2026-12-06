# LeanRecipes

### Know what you want to prove. Find a way to express it in Lean.

**100 explained proof recipes. Adaptable Lean 4 templates. Desktop and browser-host builds.**

[Recipe catalog](CATALOG.md) · [Releases](https://github.com/judicaelbrindel/leanrecipes/releases) · [Contribute](CONTRIBUTING.md) · [Publication guide](PUBLISHING.md)

LeanRecipes connects a mathematical objective to a method, its prerequisites, commented code, and instructions for adapting it. It is a free, MIT-licensed VS Code extension for researchers and Lean users—not an automatic theorem prover.

> **Find a method → Understand the steps → Insert a template → Adapt the argument → Let Lean check it.**

## See the workflow

![LeanRecipes searching for a Lucas certificate guide and inserting its native template with automatic imports](media/demo.gif)

*Actual capture from automated tests in Microsoft's VS Code web workbench: guide search, opening an example, and native snippet insertion. This is not an in-browser Lean proof checker.*

## What it does

- **Find a relevant method:** local fuzzy search, domain filters, and 11 guided objective paths.
- **Explain the approach:** prerequisites, imports, proof steps, and limitations.
- **Provide checked starting examples:** 100 default examples compiled in a pinned Lean/Mathlib environment.
- **Insert adaptable code:** native snippets and Tab navigation, or open a complete example with imports.
- **Add imports if you choose:** the optional checkbox adds missing explicit imports without reordering existing ones. It is **off by default**.
- **Keep the workflow local:** no AI account, paid API, telemetry, runtime server, or runtime npm dependencies.

Initial downloads and setup of VS Code, Lean, Mathlib, or developer tools are separate from local extension operation. Browser hosts such as `vscode.dev` themselves require their hosting infrastructure.

## Start with your objective

| You want to… | The guide helps you organize… |
|---|---|
| Verify a primality certificate | Lucas witness data and factor coverage |
| Prove a bound involving a fraction | Denominator positivity and algebraic reduction |
| Use a finite computation in a proof | The finite check and the reduction justifying its scope |
| Prove a lower bound by induction | The invariant, base case, and induction step |
| Change numeric types | Coercions and the conditions needed for subtraction |
| Work with derivatives, limits, or series | Library results and their hypotheses |

Each recipe has four sections: **Goal & prerequisites**, **How it works in Lean**, **Documented code template**, and **Adapt it to your project**.

The collection includes **17 multi-stage workflows and 83 supporting building blocks**, across 11 domains. It is not a claim to cover all research mathematics.

## Install and use

Version **0.3.0** packages are prepared for distribution. Marketplace and Open VSX publication are still pending; the older 0.2.0 download does not contain these updates.

### Desktop VS Code

1. Obtain `leanrecipes-0.3.0.vsix` from the maintainer or its release asset once published.
2. Open **Extensions → … → Install from VSIX…** and select the file.
3. Run **LeanRecipes: Open Methodological Assistant** from the Command Palette.
4. Search for an objective and open a guide.

### Browser hosts

The package now contains a dedicated `browser` entry point, bundles its JSON knowledge base, and does not use Node.js APIs at runtime. The browser build was tested in a **real VS Code 1.149.0 web workbench and web-worker extension host**, not only in a mocked webview.

This does **not** mean there is already a public hosted demo or a Marketplace listing. Normal discovery/installation from `vscode.dev` requires making the extension available through its supported distribution mechanisms. Developers can run the included browser-host test harness without desktop VS Code.

### Working with Lean files

LeanRecipes registers the `.lean` / `lean4` language identity so examples and templates can be edited without an unknown-language warning. **The official Lean extension and a configured Lean/Mathlib environment are still needed for proof checking.** Registering a language identity does not install a prover, language server, or syntax grammar.

Use **Open complete example** for code including imports. Templates insert top-level declarations, outside an existing proof. Use fresh declaration names.

## Optional automatic imports

Enable **Add missing imports when inserting** in the panel, or set `leanrecipes.autoImports` in VS Code settings. The panel stores the choice in the open workspace when available, otherwise in user settings.

The planner recognizes explicit import lines, public/meta imports, ordinary initial comments, and `module`/`prelude` headers. It avoids exact duplicates and preserves the declaration body. It does not infer transitive import coverage or claim minimal imports. Ambiguous headers are refused rather than silently rewritten.

Place the cursor after the existing header/imports. Successful import addition and snippet insertion share one Undo operation. If insertion fails after imports were added, the error explicitly explains how to undo them.

## Verification

| Layer | Recorded result |
|---|---|
| Catalog/search/generated examples | 330 checks passed |
| Desktop API logic, mocked host | 30 checks passed |
| Browser bundle API logic, mocked host | 30 checks passed; no Node imports permitted |
| Import planner | 26 checks passed |
| Standalone Chromium webview | 20 checks passed |
| Real Microsoft VS Code web host | 13 checks passed |
| Development dependency audit | No known vulnerabilities reported at preparation time |

The real-host tests cover activation, all 100 recipes, fuzzy search, example opening, Lean language mode, native snippet tabstops, optional imports, duplicate avoidance, and a single Undo for imports plus snippet.

**Proof evidence:** all 100 recipe/import digests still match the successful full audit from 0.2.0 under Lean **4.36.0** and Mathlib **`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`**, including six rejected invalid adaptations. The mathematical examples have not changed. The actual Lucas document inserted by the 0.3.0 real browser-host test was additionally compiled successfully by the separate reference Lean CLI.

No in-browser Lean engine is included. The new 0.3.0 package has not yet received a full Windows desktop walkthrough; the earlier 0.2.0 installation/search/example-opening walkthrough is separate evidence. CI workflows are provided but are not claimed to have run on the public repository. See [TESTING.md](TESTING.md) and the source archive's `verification/` records.

## Boundaries

LeanRecipes retrieves authored methods; it does not synthesize arbitrary proofs, read the current Lean goal, discover certificate witnesses, or automatically fix compiler errors. A checked default example does not certify arbitrary edits or compatibility with every Mathlib version.

**You supply and adapt the argument. LeanRecipes supplies a documented starting structure. Lean checks the result.**

## Community contributions and governance

A structured Issue Form, data-only Issue → PR converter, isolated verification, optional reviewed auto-merge, weekly stable Lean/Mathlib update proposals and citation/Zenodo metadata are prepared in this source tree. These features require owner-side GitHub settings and deployment; they are not claimed to be active on the public repository. Human mathematical/editorial review remains mandatory. See [GOVERNANCE.md](GOVERNANCE.md).

## Develop and contribute

The source archive now has a unified project-root layout: `src/`, `web/`, `data/`, `generated/`, `scripts/`, `.github/`, and the other project folders are together. It contains no `P1`/`P2`/`P3` upload folders. This archive does not automatically reorganize an existing GitHub repository.

With Node.js 22+ and Python 3 for the governance regression tests:

```sh
npm ci
npm run verify
npx playwright install chromium
npm run test:ui
npm run test:web
```

`test:web` downloads a pinned Microsoft web workbench and runs headless Chromium tests. Its harness may log requests made by built-in Microsoft extensions; those are distinct from LeanRecipes' network-free runtime. For Lean audit and packaging instructions, see [TESTING.md](TESTING.md).

The lockfile pins transitive development dependencies. A narrowly scoped packaging-tool override updates its glob matcher; packaging is tested with that dependency tree.

A useful new recipe should explain **when the method applies, why it works, what must change, and where it fails**. See [CONTRIBUTING.md](CONTRIBUTING.md), [ARCHITECTURE.md](ARCHITECTURE.md), and [CHANGELOG.md](CHANGELOG.md).

## Author and license

Created by **Judicael Brindel** · [MIT License](LICENSE)

Lean and Mathlib are separate dependencies with their own licenses. No mathematical novelty is claimed for the standard methods. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
