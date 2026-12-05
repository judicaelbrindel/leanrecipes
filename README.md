<div align="center">

# LeanRecipes

### Know what you want to prove. Find a way to express it in Lean.

**The first 100 curated proof recipes for Lean 4 formalization: mathematical objectives connected to explained, adaptable Lean 4 code. An open catalog that keeps growing.**

<br>

[![Download LeanRecipes 0.2.0](https://img.shields.io/badge/%E2%AC%87%20Download-LeanRecipes%200.2.0-2ea44f?style=for-the-badge)](https://github.com/judicaelbrindel/leanrecipes/raw/refs/heads/main/leanrecipes-0.2.0.vsix)
[![Browse the recipes](https://img.shields.io/badge/Browse-the%20100%20recipes-0969da?style=for-the-badge)](CATALOG.md)
[![Get the source](https://img.shields.io/badge/Get-the%20source-6e7781?style=for-the-badge)](https://github.com/judicaelbrindel/leanrecipes/raw/refs/heads/main/leanrecipes-0.2.0-source.zip)

![License](https://img.shields.io/badge/license-MIT-2ea44f)
![Version](https://img.shields.io/badge/version-0.2.0-0969da)
![Lean](https://img.shields.io/badge/Lean-4.36.0-5b3cc4)
![VS Code](https://img.shields.io/badge/VS%20Code-desktop-007acc)
![Local](https://img.shields.io/badge/runs-locally-lightgrey)

A free, open-source **VS Code desktop extension for Lean 4 formalization**, made for mathematicians, researchers, and Lean users working with Mathlib.
Local by design: no AI account, paid API, telemetry, or runtime server.

<sub>Initiator of the project and the concept: **Judicael Brindel** — Independent Researcher, Cotonou, Benin · [ORCID 0009-0007-4590-9874](https://orcid.org/0009-0007-4590-9874)</sub>

</div>

<br>

<table align="center">
  <tr>
    <td align="center"><b>100</b><br><sub>recipes so far</sub></td>
    <td align="center"><b>11</b><br><sub>guided objective paths</sub></td>
    <td align="center"><b>17</b><br><sub>multi-stage workflows</sub></td>
    <td align="center"><b>83</b><br><sub>building blocks</sub></td>
    <td align="center"><b>100</b><br><sub>examples compiled</sub></td>
  </tr>
</table>

---

## Your argument is mathematical. Getting started in Lean should not be guesswork.

Formalization in Lean 4 is a skill of its own: knowing what to prove is not always enough to know how to formalize it. Which imports do you need? Which proof structure fits? What assumptions make the tactic applicable? What changes when you move from natural numbers to real numbers?

**LeanRecipes gives you a method to follow, not just code to paste.**

Search for a supported objective, understand the approach, and start from a commented template. Each guide makes the prerequisites and remaining proof obligations explicit.

> **Find a method → Understand the steps → Open the example → Adapt the template → Check your proof with Lean.**

---

## What the extension does

| | What you get |
|---|---|
| **Find relevant recipes** | Search by words describing your objective, filter by domain, or follow one of 11 guided objective paths. |
| **Explain the proof structure** | Read the prerequisites, strategy, imports, and purpose of the proof steps. |
| **Show working Lean examples** | Inspect commented code whose default form was compiled in the reference environment. |
| **Bring the code into your workflow** | Open a complete example with imports, copy the required imports, or insert a template into a Lean editor with native tabstops. |
| **Make adaptation explicit** | See which parameters to change, which hypotheses to establish, and where the method stops applying. |

LeanRecipes complements Mathlib and theorem-search tools: finding a lemma is one task; assembling a proof around it is another.

---

## Start with the problem you actually have

| Your objective | What the guide helps you organize |
|---|---|
| Verify a primality certificate | The Lucas witness, factor coverage, and certificate checks |
| Bound a fraction | Denominator positivity and the reduction to an algebraic inequality |
| Use a finite computation in a proof | The finite check and the reduction needed to justify its scope |
| Establish an inductive lower bound | The invariant, base case, and induction step |
| Move between numeric types | Coercions and the conditions needed for subtraction |
| Work with derivatives, limits, or series | Library results and the hypotheses needed to combine them |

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

Search for **"primality"** and open **"Verify a Lucas primality certificate"**. The guide explains the witness data before presenting this default example:

```lean
import Mathlib.Tactic.Primality

theorem certified_prime : Nat.Prime 65537 := by
  primality (cert := .witnesses [
    .lucas { root := 3, primeFactors := [2] }])
```

The example certifies `65537` using root `3` and the distinct prime-factor list `[2]` for `65537 − 1 = 2^16`. The recipe explains why those inputs matter.

> [!NOTE]
> The recipe does not discover a certificate for you: changing the candidate requires suitable new witness data.

---

## Install and open

1. [**Download the `.vsix` file**](https://github.com/judicaelbrindel/leanrecipes/raw/refs/heads/main/leanrecipes-0.2.0.vsix).
2. In VS Code, choose **Extensions → … → Install from VSIX…** and select it.
3. Open the Command Palette and run **LeanRecipes: Open Methodological Assistant**.
4. Search for an objective and open a recipe.

> [!IMPORTANT]
> **You can browse the guides without installing Lean or Mathlib.** To work with Lean-language templates and check proofs, install the official Lean 4 extension and use a configured Lean project with the required Mathlib dependencies. LeanRecipes does not bundle the proof checker or its libraries.

Use **Open complete example** to open the code with its imports. When inserting a template instead, copy the imports separately. Current templates are top-level declarations: insert them outside an existing proof and use fresh declaration names.

**Platform:** version 0.2.0 targets desktop VS Code. Browser-only `vscode.dev` support is not included. The GitHub repository provides downloads and documentation, not a hosted interactive application.

---

## The collection

**100 recipes so far · 100 native snippets · 11 guided objective paths**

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

It combines **17 multi-stage workflows** with **83 supporting building blocks**. Some recipes organize a complete method; others help resolve a specific formalization step. This is a curated collection, not a claim to cover every mathematical objective. **100 is where the catalog stands today, not its limit.** New recipes can be added over time, by the author and by the community.

[**Explore all 100 recipes →**](CATALOG.md)

---

## Local, transparent, and open

The extension searches a bundled JSON knowledge base. It does not send your objectives or code to an AI service, scan your workspace, or require a runtime network connection. There are no runtime npm dependencies.

Initial downloads and setup of VS Code, Lean, Mathlib, or development tools are separate from the extension's local operation.

---

## What has been checked?

**All 100 default examples compiled** with Lean **4.36.0** and Mathlib revision [`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`](https://github.com/leanprover-community/mathlib4/tree/fc4f59e577feb1a4956671bc04ac18aaaf8cd842). Six deliberately invalid adaptations were rejected.

A Windows desktop walkthrough also confirmed installation, opening the guide panel, searching for a recipe, displaying its content, and opening its complete example. Native snippet insertion and end-to-end proof checking have not yet been manually confirmed in that desktop walkthrough.

> [!NOTE]
> **A checked example is a starting point, not a guarantee for every edit.** Lean must check the adapted proof in your project's environment.

<details>
<summary><strong>Automated verification details</strong></summary>

<br>

The 0.2.0 delivery includes:

| Check | Result |
|---|---|
| Catalog, search, generation, and objective-path checks | 330 |
| Mocked VS Code API checks | 18 |
| Chromium webview checks | 18 |
| TypeScript | Strict compilation |
| Default Lean examples | 100 compiled |
| Invalid adaptations | 6 rejected |

Proof checks enforce the axiom allowlist `propext`, `Classical.choice`, and `Quot.sound`. The examples use no `sorry`, `admit`, or `native_decide`. Saved example/import digests connect compilation reports to the catalog's verification status. Raw evidence is in `verification/` inside the source archive.

Automated tests and the desktop walkthrough cover different parts of the workflow; neither establishes compatibility with every machine or Lean/Mathlib version. See [TESTING.md](TESTING.md) for the development test procedures; its original release notes predate the desktop walkthrough described above.

</details>

---

## What it does not do

LeanRecipes does not generate arbitrary proofs, inspect the current Lean goal, discover witnesses, or automatically fix compiler errors. Its search retrieves authored recipes rather than reasoning about the truth of your statement.

> **You supply the mathematical problem and adapt the argument. LeanRecipes supplies a documented starting structure. Lean checks the result.**

---

## Help the catalog grow

LeanRecipes starts with a curated first collection of 100 recipes. **For now it is 100, and it is not meant to stop there.** The catalog is designed to **keep evolving with the people who use it**, so that formalizing a mathematical argument becomes easier for the whole scientific community, including researchers who are new to Lean.

Have a useful formalization pattern? Help make it reusable: explain when it applies, provide a checked example, identify its assumptions, and show what needs to change for another problem.

| Ways to contribute | |
|---|---|
| **Propose a recipe** | Share an objective you met while formalizing your own work. |
| **Improve an explanation** | Clarify a step that was unclear, or add a warning that was missing. |
| **Report compatibility** | Tell us how it behaves with other Lean or Mathlib versions, or on other machines. |
| **Review a recipe** | Check it for mathematical accuracy and clarity. |
| **Open an issue** | Suggest an objective you would like the catalog to cover. |

Every contribution should stay honest about its limits: precise hypotheses, a checked default example, and a clear statement of what must still be proved when the problem changes. See [CONTRIBUTING.md](CONTRIBUTING.md), [ARCHITECTURE.md](ARCHITECTURE.md), and [CHANGELOG.md](CHANGELOG.md).

> [!NOTE]
> The complete development tree is available in the [source archive](https://github.com/judicaelbrindel/leanrecipes/raw/refs/heads/main/leanrecipes-0.2.0-source.zip). Extract it and work inside its `leanrecipes` directory. The repository's `P1`, `P2`, and `P3` folders are upload batches, not a combined build tree. The archive includes the implementation, recipe data, generated assets, Lean examples, test scripts, and build instructions.

---

## Author, credits and license

**Initiator of the project and the concept: Judicael Brindel** — Independent Researcher, Cotonou, Benin.

[![ORCID](https://img.shields.io/badge/ORCID-0009--0007--4590--9874-a6ce39?logo=orcid&logoColor=white)](https://orcid.org/0009-0007-4590-9874)
[![GitHub](https://img.shields.io/badge/GitHub-judicaelbrindel-181717?logo=github)](https://github.com/judicaelbrindel)

Judicael Brindel initiated the project and the concept, and defined its scope and principles. It was developed with the assistance of **Academia's Co-scientist**.

Released under the [MIT License](LICENSE).

Lean and Mathlib are separate dependencies with their own licenses. The collection packages standard mathematical methods for reuse; it makes no claim of mathematical novelty. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

<div align="center">
<sub>Lean 4 · Lean formalization · Mathlib · theorem proving · formal proofs · proof assistant · interactive theorem prover · VS Code extension · mathematics · tactics</sub>
</div>
