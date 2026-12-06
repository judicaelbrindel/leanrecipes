# Publication checklist — LeanRecipes 0.3.0

## Prepared in this delivery

- Unified source tree, desktop/browser bundles and installable VSIX.
- Optional automatic imports, default off.
- Reproducible development lockfile and dependency audit.
- Real browser-host insertion/Tab/import/Undo checks, plus existing unit and webview tests.
- Actual demo GIF and updated README.
- Read-only compilation/test jobs, separate trusted status/review jobs and an explicit manual release workflow.
- Citation/Zenodo metadata and community governance configuration; account-side activation remains pending. See `GOVERNANCE.md`.

## Not performed on your accounts

This package does not push to your GitHub repository, create a release, change repository metadata, register a publisher, or publish on either extension registry. These require authenticated owner access. No access tokens should be pasted into chat or committed to the repository.

## 1. Apply the unified source tree

The new source ZIP contains `package.json`, `src/`, `web/`, `data/`, `.github/`, etc. directly at its root, without a `leanrecipes/` wrapper or upload-batch folders. Apply this complete tree to the repository. Remove obsolete `P1`, `P2`, `P3` and misplaced loose copies only after confirming the unified tree is present. Do not manually flatten the archive's internal paths.

This is a repository update, not something accomplished by uploading the ZIP as an opaque download. If no authenticated write method is available, the prepared archive can still be distributed, but the repository itself remains unchanged.

Suggested GitHub About text:

> Explained Lean 4 proof methods and adaptable templates: 100 local recipes for researchers, with desktop and web extension builds.

Suggested topics: `lean4`, `mathlib`, `vscode-extension`, `theorem-proving`, `formal-verification`.

## 2. Let CI run

Check `.github/workflows/ci.yml` in the Actions tab after applying the tree. It uses `npm ci`, strict TypeScript, regression tests, a real Microsoft browser workbench and a separate full Lean audit. The archive's local evidence is not a green GitHub Actions run. Documentation-only changes do not trigger the expensive jobs.

## 3. Create a GitHub prerelease

The workflow **Prepare or publish a release** can build, verify and attach a VSIX, root-layout source ZIP and checksums. With only **github_release** selected, it needs the repository's normal Actions write permission but no Marketplace/Open VSX credentials. Keep registry options off until those accounts are ready.

It creates a prerelease rather than silently marking this early version stable. If `v0.3.0` already exists, the release command stops instead of overwriting it.

The release workflow does a fresh full Lean audit before packaging. Existing local delivery evidence reuses the unchanged 0.2.0 examples and additionally checks the newly inserted browser document; these are explicitly distinguished.

Once the release assets are verified, update any older direct-download links. Only then remove obsolete VSIX/ZIP binaries from the main branch. Old installation links must not be broken silently.

## 4. Register the publishers

### VS Code Marketplace

Create/choose a publisher you control and configure its publishing authorization according to Microsoft's current requirements. The package currently uses **`leanrecipes-local`**, a development placeholder, not a claimed registered publisher.

Create the repository Actions secret **`VSCE_PAT`** using the required Marketplace publishing scope and publisher authorization. In the release workflow, enter the real publisher ID and explicitly enable **marketplace**. The workflow refuses placeholder publication or missing credentials.

Changing publisher changes the extension's full ID. Users with `leanrecipes-local.leanrecipes` may need to uninstall that local version when adopting the published publisher's extension. Do not promise automatic migration between different IDs.

### Open VSX

Create the account and matching namespace, satisfy its publication requirements and authorize the publisher. Store its token as the repository Actions secret **`OVSX_PAT`**. Use the matching publisher/namespace and explicitly enable **open_vsx** in the workflow.

The workflow uses pinned `ovsx@1.4.0` only when that publication option is selected. This registry command has been prepared, not executed or authenticated in this environment. If the two registries use different namespace IDs, prepare separate packages with the corresponding manifest publisher instead of publishing an incorrectly named package.

Registry approvals, permissions and installation policies are controlled by those services, not by a README or a package build.

## 5. Browser availability

The extension has a browser entry point and passed actual browser-worker host tests. This is distinct from being listed on the Marketplace or instantly installable on the production `vscode.dev` service. Verify the published browser install path after registry publication. No Lean proof engine is bundled in the browser extension.

## 6. Remaining desktop check

Run the 0.3.0 Windows desktop checklist from `TESTING.md`, including coexistence with the official Lean extension. The earlier 0.2.0 desktop walkthrough and current real browser tests do not constitute that check.

## Communication

The README demo is based on actual recorded browser-host actions. Zulip announcement is intentionally deferred. Do not claim benchmarked time savings, independent certification, a working public hosted application or published registry availability before these exist.
