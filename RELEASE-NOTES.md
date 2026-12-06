# LeanRecipes 0.3.0 — Browser host and optional imports

- Add a browser-worker entry point alongside the desktop bundle; runtime catalog data is bundled, with no Node filesystem or crypto imports.
- Register the Lean language identity for example/template editing. Actual proof checking still requires an appropriate Lean environment.
- Add explicit, default-off automatic imports, with duplicate avoidance, conservative header handling and one Undo group on successful insertion.
- Add real Microsoft VS Code web-host tests for activation, fuzzy search, example opening, native snippet Tab navigation, automatic imports and Undo.
- Compile the actual browser-inserted Lucas document with the separate reference Lean CLI.
- Retain the unchanged 100 recipes and their matching full 0.2.0 Lean-audit evidence.
- Provide a unified source tree, a transitive npm lockfile, updated CI/release workflows, publication instructions and an actual demo GIF.

## Status

Early release. A full 0.3.0 Windows desktop walkthrough and production registry installation checks remain outstanding. Browser-host capability does not include an in-browser Lean prover. GitHub/Marketplace/Open VSX publication requires the maintainer's authenticated accounts and is not implied by this prepared package.

Zulip communication is deferred.
