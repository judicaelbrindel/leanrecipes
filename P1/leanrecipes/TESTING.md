# Testing and release gates

## Automated checks supplied

- `npm run verify`: generation, bundle build, strict TypeScript checking, 330 catalog/search/snippet/path checks and 18 mocked extension-host checks.
- `npm run test:ui`: 18 Playwright Chromium checks against the real built webview with mocked VS Code messaging. It checks rendering, all action messages, typo-tolerant search, empty results, filters, state storage, target display, plain-text safety and narrow/wide layout.
- `npm run test:lean`: 100 positive Lean compilation checks and six negative rejection checks in the pinned environment. It prints theorem axioms and rejects everything outside the standard allowlist.

The exact executed outputs and version data are included under `verification/` in the source archive. Counts refer to the 0.2.0 delivery and should be updated when tests change.

For the existing-checkout Lean path, set `LEAN_BIN` and `MATHLIB_DIR`. Otherwise, invoke the script inside `lake -d lean-tests env` after resolving/building the pinned Lean project. Initial dependency setup needs internet; extension use does not.

## Desktop smoke test — not yet executed in this delivery

This sandbox has no VS Code desktop application. Mocked API checks and browser tests are not a substitute for this checklist.

1. Install the actual VSIX in a clean VS Code profile with the official Lean 4 extension and a project using the pinned Lean/Mathlib versions.
2. Open `Proof.lean`, click the LeanRecipes Activity Bar icon and check all four guide sections. Open the objective chooser, select a path and an answer, then verify the narrowed recipe list and reset behavior.
3. Search `primalty certficate`; the Lucas certificate guide should rank first.
4. Copy imports and paste them at the top. Insert the template at a top-level cursor position.
5. Press Tab through name, candidate, root and factor placeholders; check linked occurrences in another guide.
6. Leave defaults unchanged and verify the saved file with Lean. For the Lucas example, Lean should accept `Nat.Prime 65537`.
7. Change the candidate to 65535 without replacing its witness; check that Lean rejects it.
8. Insert a native snippet by prefix and Ctrl+Space. Check Tab navigation and undo/redo.
9. Keep two Lean files open, focus one, click the sidebar and verify the displayed insertion target and actual target agree.
10. Select text before insertion; test cancel and confirm. Close the target file; insertion should report no suitable editor instead of editing a different file silently.
11. Open a non-Lean editor; confirm the documented last-Lean-editor behavior. With no prior open Lean editor, expect an error, not insertion into a text file.
12. Use **Open complete example**, save the untitled document inside the project, and confirm imports resolve there.
13. Test command-palette search and opening a guide before the sidebar has ever been created.
14. Reload VS Code and verify search/filter/selection restoration; test light, dark and high-contrast themes.
15. Disconnect networking after dependencies are installed. Repeat browsing, search, insertion and Lean checking.
16. Test Windows/macOS/Linux where available; confirm Unicode and clipboard behavior.

## Before a public release

- Pass the desktop test above and record actual platform/version results.
- Run and inspect the included CI workflow on the real repository; it has not been executed on GitHub in this delivery.
- Replace the local publisher ID and add real repository/issue-tracker information.
- Generate and review a transitive npm lockfile; pin/review GitHub Action revisions under your supply-chain policy.
- Review all guide claims, third-party provenance, axiom output and supported-version policy.
- Expand the knowledge base only with fully tested, useful workflows.
- Build and inspect the final VSIX contents and checksum before publishing.
