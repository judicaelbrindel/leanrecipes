# Changelog

## 0.3.1 — Extension icon

- Declare the existing 128 × 128 PNG icon in the extension manifest so registries and extension lists can display the LeanRecipes logo.
- Set the default publisher to the approved `judicael-brindel` namespace, matching the published Open VSX extension identity.
- Synchronize package, lockfile and citation version metadata.
- Retain the existing presentation logo and demonstration GIF; no new illustrative content is fabricated.
- No changes to extension behavior, proof recipes, imports, snippets or mathematical examples.

## Repository preparation — community governance (no new runtime version)

- Add CFF/Zenodo citation metadata, a structured recipe Issue Form and a data-only converter with provenance.
- Add restricted bot PR verification dispatch, isolated read-only test jobs, trusted status publication and optional human-approved, commit-bound recipe merging (off by default).
- Add stable Mathlib/Lean proposal monitoring, technical Dependabot updates, CODEOWNERS and governance guidance.
- Retain the 100 reference recipes while allowing catalog growth in tests; validate a 101-recipe structural fixture.
- Pin workflow actions to verified upstream commits and target GitHub release tags at the tested workflow commit.
- Add 70 local governance/converter/API-simulation checks. No remote workflow, merge, DOI deposit or publication is claimed.
- Leave the installed 0.3.0 runtime, catalog and proof examples unchanged; no full Lean recompilation is performed for this repository-only update.

## 0.3.0 — Browser host and optional imports

- Add a browser entry point and bundled runtime catalog without Node filesystem/crypto dependencies.
- Register the Lean language identity for editing; proof checking remains separate.
- Add default-off automatic imports with conservative header parsing, exact duplicate avoidance, shifted snippet ranges and one normal Undo group.
- Pass 13 real VS Code browser-host checks, including native snippet tabstops and Undo; compile the actual inserted Lucas document using the separate reference Lean CLI.
- Add 26 import-planner checks, expand each mocked host to 30 checks and standalone webview tests to 20.
- Keep all 100 mathematical examples unchanged and verify their saved full-audit digests.
- Add a pinned transitive lockfile, packaging dependency fix, actual demo GIF, unified root-layout source ZIP and CI/manual publication workflows.
- Defer Zulip communication; account-level publication and a full new Windows walkthrough remain pending.

## 0.2.0 — Curated-100 edition

- Expand the local knowledge base from 5 to exactly 100 recipes in 11 domains.
- Label multi-stage workflows separately from supporting building blocks.
- Add 11 objective paths with local questions, curated answer routes and a reset action.
- Persist objective selection; manual search or domain filtering exits guided mode.
- Generate a readable 100-recipe inventory alongside catalog, snippets and executable Lean modules.
- Extend TypeScript validation to recipe levels and path references.
- Expand catalog/search/generation checks to 330, retain 18 mocked-host checks, and expand Chromium checks to 18.
- Compile all 100 default examples and require rejection of six invalid adaptations.
- Enforce an axiom allowlist (`propext`, `Classical.choice`, `Quot.sound`) in proof checks.
- Keep the existing offline, native insertion and no-runtime-dependency design.

Still not performed: real VS Code desktop smoke testing, cross-platform desktop validation, public GitHub/Marketplace publication. No automatic goal inspection, proof synthesis, arbitrary certificate import, contextual tactic-fragment insertion or general error diagnosis is claimed.

## 0.1.0 — Initial MVP

Five methodological guides, local search, secure webview, native snippets and a packaged installer. Original artifacts remain available separately.
