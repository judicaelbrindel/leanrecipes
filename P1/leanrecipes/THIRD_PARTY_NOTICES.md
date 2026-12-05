# Third-party notices and provenance

LeanRecipes source, UI text, guide prose and the supplied small proof templates are provided under the MIT license in `LICENSE`.

## Lean and Mathlib

The guides use Lean 4 and Mathlib APIs; neither the Lean runtime nor Mathlib source/binaries are included in the VSIX. Lean 4 and Mathlib are distributed under Apache-2.0 licenses and have their own author/copyright notices. Consult their repositories and the exact Mathlib revision specified in `data/compatibility.json`.

The Lucas recipe uses the `primality (cert := .witnesses [...])` API documented in Mathlib's `Mathlib/Tactic/Primality.lean`, authored by Rao Xiaojia (2026, Apache-2.0). The lower-level Lucas theorem is in `Mathlib/NumberTheory/LucasPrimality.lean`. The supplied 65537/root-3 example and its explanatory text were prepared for this extension; the Mathlib implementation and its longer documentation examples are not copied into the extension. Each guide records relevant source/reference links.

The analytic guide uses `Real.add_one_le_exp`, an existing Mathlib theorem; it does not claim a new analytic result. The other mathematical methods are standard. No mathematical novelty is claimed for the examples.

## Development dependencies

Development uses TypeScript, esbuild, VS Code API types, Node.js types, @vscode/vsce and Playwright. Their licenses and transitive dependency notices are available with the packages installed for development. They are not runtime dependencies of the extension. The packaged bundles contain LeanRecipes code and no bundled third-party runtime library. VS Code itself is a separate product.

The original Activity Bar icon is included as source SVG under the project MIT license.
