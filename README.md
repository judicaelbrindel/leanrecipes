<div align="center">
 
<img src="assets/logo.png" alt="LeanRecipes logo" width="128" />
 
# LeanRecipes
 
### Know what you want to prove. Find a way to express it in Lean.
 
**A methodological assistant that takes you from a mathematical objective to a Lean 4 proof structure: 100 explained recipes, adaptable templates, desktop and browser-host builds. Not an automatic proof generator.**
 
<br>
 
[![Releases](https://img.shields.io/badge/%E2%AC%87%20Get-LeanRecipes%200.3.0-2ea44f?style=for-the-badge)](https://github.com/judicaelbrindel/leanrecipes/releases)
[![Browse the recipes](https://img.shields.io/badge/Browse-the%20recipes-0969da?style=for-the-badge)](CATALOG.md)
[![Contribute](https://img.shields.io/badge/Propose-a%20recipe-6e7781?style=for-the-badge)](CONTRIBUTING.md)
 
![License](https://img.shields.io/badge/license-MIT-2ea44f)
![Version](https://img.shields.io/badge/version-0.3.0-0969da)
![Lean](https://img.shields.io/badge/Lean-4.36.0-5b3cc4)
![VS Code](https://img.shields.io/badge/VS%20Code-desktop%20%2B%20web-007acc)
![Local](https://img.shields.io/badge/runs-locally-lightgrey)
 
A free, open-source **VS Code extension** for researchers and Lean users working with Mathlib.
Local by design: no AI account, paid API, telemetry, or runtime server.
 
<sub>Created by **[Judicael Brindel](https://github.com/judicaelbrindel)** — Independent Researcher, Cotonou, Benin · [ORCID 0009-0007-4590-9874](https://orcid.org/0009-0007-4590-9874)</sub>
 
</div>
 
<br>
 
<table align="center">
  <tr>
    <td align="center"><b>100</b><br><sub>recipes at launch</sub></td>
    <td align="center"><b>11</b><br><sub>guided objective paths</sub></td>
    <td align="center"><b>17</b><br><sub>multi-stage workflows</sub></td>
    <td align="center"><b>83</b><br><sub>building blocks</sub></td>
    <td align="center"><b>100</b><br><sub>examples compiled</sub></td>
  </tr>
</table>
 
---
 
## See the workflow
 
<p align="center">
  <img src="media/demo.gif" alt="LeanRecipes searching for a Lucas certificate guide and inserting its native template with automatic imports" width="860" />
</p>
 
<p align="center"><sub>Actual capture from automated tests in Microsoft's VS Code web workbench: guide search, opening an example, and native snippet insertion. This is not an in-browser Lean proof checker.</sub></p>
 
---
 
## Your argument is mathematical. Getting started in Lean should not be guesswork.
 
Formalization in Lean 4 is a skill of its own: knowing what to prove is not always enough to know how to formalize it. Which imports do you need? Which proof structure fits? What assumptions make the tactic applicable? What changes when you move from natural numbers to real numbers?
 
**You know what you want to prove. LeanRecipes helps you choose a method and start its formalization.**
 
The value is not just code to paste: each recipe brings together *when* to use a method, *why* it works, *which hypotheses* to check, and *how* to adapt the template.
 
> **Find a method → Understand the steps → Insert a template → Adapt the argument → Let Lean check it.**
 
---
 
## Who it is for
 
LeanRecipes is built first for **researchers and Lean users who know their mathematics but have not yet built every formalization reflex**. Teachers and their students are a natural second audience.
 
It is probably not the right tool if you are a complete beginner in mathematics, or an experienced Lean user mainly looking for advanced proof automation.
 
## Where it fits
 
| If you use... | Where LeanRecipes fits |
|---|---|
| Mathlib documentation and search | One entry point per objective and method, rather than only per lemma name. |
| Tutorials and courses | A guide you can open while you work, directly in the editor. |
| AI assistants | Local, explicit templates, checked in a stated environment, with no subscription or API. |
| Tactics and proof tools | A complement that helps organize the argument, not a replacement. |
 
> [!NOTE]
> These are positioning axes, not a superiority shown by a comparative study.
 
---
 
## What it does
 
| | What you get |
|---|---|
| **Find a relevant method** | Local fuzzy search, domain filters, and 11 guided objective paths. |
| **Explain the approach** | Prerequisites, imports, proof steps, and limitations. |
| **Provide checked starting examples** | 100 default examples compiled in a pinned Lean/Mathlib environment. |
| **Insert adaptable code** | Native snippets with Tab navigation, or open a complete example with imports. |
| **Add imports if you choose** | An optional checkbox adds missing explicit imports without reordering existing ones. **Off by default.** |
| **Stay local** | No AI account, paid API, telemetry, runtime server, or runtime npm dependencies. |
 
LeanRecipes complements Mathlib and theorem-search tools: finding a lemma is one task; assembling a proof around it is another.
 
---
 
## Start with the problem you actually have
 
| You want to... | The guide helps you organize... |
|---|---|
| Verify a primality certificate | Lucas witness data and factor coverage |
| Prove a bound involving a fraction | Denominator positivity and algebraic reduction |
| Use a finite computation in a proof | The finite check and the reduction justifying its scope |
| Prove a lower bound by induction | The invariant, base case, and induction step |
| Change numeric types | Coercions and the conditions needed for subtraction |
| Work with derivatives, limits, or series | Library results and their hypotheses |
 
> [!TIP]
> Not sure which approach applies? Open **"Not sure which method? Choose a goal"** to narrow the recipe list with local, predefined questions.
 
---
 
## One recipe, four useful answers
 
| Step | Section | What it tells you |
|:---:|---|---|
| **1** | **Goal & prerequisites** | What the method applies to and what you must supply. |
| **2** | **How it works in Lean** | The strategy, imports, and proof steps. |
| **3** | **Documented code template** | Commented example code and an insertable template. |
| **4** | **Adapt it to your project** | Parameters, limitations, and related methods. |
 
### Example: verify a Lucas primality certificate
 
Search for **"primality"** and open the Lucas certificate guide. It explains the witness data before presenting this default example:
 
```lean
import Mathlib.Tactic.Primality
 
theorem certified_prime : Nat.Prime 65537 := by
  primality (cert := .witnesses [
    .lucas { root := 3, primeFactors := [2] }])
```
 
Here `65537 − 1 = 2^16`, so the distinct prime-factor list is `[2]`, and the witness `3` must satisfy the Lucas modular-order checks. The recipe explains why those inputs matter.
 
> [!NOTE]
> The recipe does not discover a certificate for you: changing the candidate requires suitable new witness data.
 
---
 
## The collection
 
**100 recipes at launch · 100 native snippets · 11 guided objective paths**
 
| Domain | Recipes |
|---|:---:|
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
 
It combines **17 multi-stage workflows** with **83 supporting building blocks**. Some recipes organize a complete method; others help resolve a specific formalization step. This is a curated collection, not a claim to cover all research mathematics. **100 is where the catalog starts, not its limit.**
 
[**Explore all the recipes →**](CATALOG.md)
 
---
 
## Install and use
 
Version **0.3.0** is prepared for distribution. Marketplace and Open VSX publication are still pending; the older 0.2.0 download does not contain the 0.3.0 updates.
 
### Desktop VS Code
 
1. Download `leanrecipes-0.3.0.vsix` from the [Releases](https://github.com/judicaelbrindel/leanrecipes/releases) page once published.
2. In VS Code, choose **Extensions → … → Install from VSIX…** and select the file.
3. Run **LeanRecipes: Open Methodological Assistant** from the Command Palette.
4. Search for an objective and open a guide.
 
### Browser hosts
 
The package contains a dedicated `browser` entry point, bundles its JSON knowledge base, and uses no Node.js APIs at runtime. It was tested in a **real VS Code 1.149.0 web workbench and web-worker extension host**, not only in a mocked webview.
 
This does **not** mean there is already a public hosted demo or a Marketplace listing. Browser hosts such as `vscode.dev` themselves require their hosting infrastructure.
 
### Working with Lean files
 
LeanRecipes registers the `.lean` / `lean4` language identity so examples and templates can be edited without an unknown-language warning.
 
> [!IMPORTANT]
> **The official Lean extension and a configured Lean/Mathlib environment are still needed for proof checking.** You can browse the guides without them. LeanRecipes does not bundle a prover, language server, or the Mathlib library.
 
Use **Open complete example** for code including imports. Templates insert top-level declarations, outside an existing proof. Use fresh declaration names.
 
---
 
## Optional automatic imports
 
Turn on **Add missing imports when inserting** in the panel, or set `leanrecipes.autoImports` in VS Code settings.
 
- It adds missing explicit imports without reordering existing ones, and avoids exact duplicates.
- It recognizes explicit import lines, public/meta imports, ordinary initial comments, and `module`/`prelude` headers. Ambiguous headers are refused rather than silently rewritten.
- It does not infer transitive import coverage or claim minimal imports.
- Imports and snippet insertion share **one Undo operation**.
 
---
 
## What has been checked?
 
| Layer | Recorded result |
|---|---|
| Catalog, search and generated examples | 330 checks passed |
| Desktop API logic, mocked host | 30 checks passed |
| Browser bundle API logic, mocked host | 30 checks passed; no Node imports permitted |
| Import planner | 26 checks passed |
| Standalone Chromium webview | 20 checks passed |
| Real Microsoft VS Code web host | 13 checks passed |
| Development dependency audit | No known vulnerabilities reported at preparation time |
 
The real-host tests cover activation, all 100 recipes, fuzzy search, example opening, Lean language mode, native snippet tabstops, optional imports, duplicate avoidance, and a single Undo for imports plus snippet.
 
**Proof evidence.** All 100 default examples compiled with Lean **4.36.0** and Mathlib [`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`](https://github.com/leanprover-community/mathlib4/tree/fc4f59e577feb1a4956671bc04ac18aaaf8cd842), and six deliberately invalid adaptations were rejected. The examples are unchanged since 0.2.0, and their saved digests still match that audit. The Lucas document inserted during the 0.3.0 browser-host test was additionally compiled by the separate reference Lean CLI.
 
> [!NOTE]
> **A checked example is a starting point, not a guarantee for every edit.** Lean must check the adapted proof in your project's environment. No in-browser Lean engine is included.
 
**Not yet done:** a full Windows desktop walkthrough of 0.3.0 (the earlier 0.2.0 installation, search and example-opening walkthrough is separate evidence), and Marketplace/Open VSX publication. CI workflows are provided but are not claimed to have run on the public repository. See [TESTING.md](TESTING.md) and the `verification/` records in the source archive.
 
---
 
## What it does not do
 
LeanRecipes retrieves authored methods. It does not synthesize arbitrary proofs, read the current Lean goal, discover certificate witnesses, or automatically fix compiler errors.
 
> **You supply and adapt the argument. LeanRecipes supplies a documented starting structure. Lean checks the result.**
 
---
 
## Help the catalog grow
 
**For now it is 100, and it is not meant to stop there.** The catalog is designed to keep evolving with the people who use it, so that formalizing a mathematical argument becomes easier for the whole scientific community, including researchers who are new to Lean.
 
A useful new recipe explains **when the method applies, why it works, what must change, and where it fails**.
 
| Ways to contribute | |
|---|---|
| **Propose a recipe** | A structured Issue Form lets you submit one without Git or TypeScript. |
| **Improve an explanation** | Clarify a step that was unclear, or add a warning that was missing. |
| **Report compatibility** | Tell us how it behaves with other Lean or Mathlib versions, or on other machines. |
| **Review a recipe** | Check it for mathematical accuracy and clarity. |
 
Human mathematical and editorial review stays mandatory. Automation (issue-to-PR conversion, isolated verification, optional reviewed auto-merge, weekly Lean/Mathlib update proposals) is prepared in the source tree but needs owner-side GitHub settings, and is not claimed to be active yet. See [GOVERNANCE.md](GOVERNANCE.md), [CONTRIBUTING.md](CONTRIBUTING.md), [ARCHITECTURE.md](ARCHITECTURE.md) and [CHANGELOG.md](CHANGELOG.md).
 
<details>
<summary><strong>For developers: build and test from source</strong></summary>
 
<br>
 
The source tree has a unified project-root layout: `src/`, `web/`, `data/`, `generated/`, `scripts/` and `.github/` sit together at the root.
 
With Node.js 22+ and Python 3 (for the governance regression tests):
 
```sh
npm ci
npm run verify
npx playwright install chromium
npm run test:ui
npm run test:web
```
 
`test:web` downloads a pinned Microsoft web workbench and runs headless Chromium tests. Its harness may log requests made by built-in Microsoft extensions; those are distinct from LeanRecipes' network-free runtime. For the Lean audit and packaging instructions, see [TESTING.md](TESTING.md) and [PUBLISHING.md](PUBLISHING.md).
 
</details>
 
---
 
## Author, credits, citation and license
 
**Created by Judicael Brindel** — Independent Researcher, Cotonou, Benin.
 
[![ORCID](https://img.shields.io/badge/ORCID-0009--0007--4590--9874-a6ce39?logo=orcid&logoColor=white)](https://orcid.org/0009-0007-4590-9874)
[![GitHub](https://img.shields.io/badge/GitHub-judicaelbrindel-181717?logo=github)](https://github.com/judicaelbrindel)
 
The concept, the idea, the methodological rigor, the scope and the editorial rules of LeanRecipes are the author's, grounded in real needs he met in his own research. The project originated from one of his conjectures about perfect squares and prime numbers, published on Zenodo:
 
> Brindel, J. (2026). *On the Gap Between Perfect Squares and the Nearest Prime Below: A Revised Logarithmic Bound Conjecture*. Zenodo. [https://doi.org/10.5281/zenodo.24507753](https://doi.org/10.5281/zenodo.24507753)
 
**AI assistance**

- **Academia Co-scientist** — TypeScript implementation, Lean examples and methodological guides, automated testing and proof-audit scripts, GitHub CI configuration and troubleshooting, VSIX packaging, source archives, and technical documentation.
- **Claude (Anthropic)** — technical proofreading and formatting.
 
To cite LeanRecipes, see [CITATION.cff](CITATION.cff). Please cite the archived software version you used.
 
Released under the [MIT License](LICENSE). Lean and Mathlib are separate dependencies with their own licenses. The collection packages standard mathematical methods for reuse; it makes no claim of mathematical novelty. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
 
---
 
<div align="center">
<sub>Lean 4 · Lean formalization · Mathlib · theorem proving · formal proofs · proof assistant · interactive theorem prover · VS Code extension · mathematics · tactics</sub>
</div>
 
