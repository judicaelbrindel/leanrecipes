# Architecture

## Source tree

- `data/guides/`: 100 source-of-truth recipes in 11 domain files.
- `data/paths.json`: 11 objective paths and explicit answer-to-recipe routes.
- `data/compatibility.json`: pinned proof environment.
- `src/core.ts`: schemas/semantic checks, deterministic fuzzy retrieval and snippet default expansion.
- `src/imports.ts`: pure conservative import planner; no editor or filesystem dependencies.
- `src/extension.ts`: shared desktop/browser extension logic, secure webview, target tracking, settings, clipboard and native insertion through VS Code APIs.
- `web/main.ts`: webview UI, local state and whitelisted messages.
- `generated/`: catalog and native snippets derived from the JSON guides.
- `dist/extension.js`: desktop CommonJS bundle.
- `dist/web-extension.js`: browser-worker CommonJS bundle, externalizing only `vscode`.
- `dist/webview.js`: renderer script.
- `lean-tests/`: generated Lean modules and pinned Lake project.
- `scripts/`: generation, tests, packaging and root-layout source archiving.
- `.github/workflows/`: validation and manual release/publication automation.

No `P1`, `P2`, or `P3` folders belong in a development checkout. An existing repository is not reorganized until its owner applies these files with write access.

## Desktop and web runtime

Both entry points bundle the same catalog JSON at build time. Runtime code uses the VS Code API and Web Crypto, not Node `fs`/`crypto`. The browser entry is actually compiled for the browser and tested in a real web-worker host. Language identity registration allows `.lean` editing without installing a language server, but does not implement Lean checking or syntax highlighting.

No subprocess, network client, server, AI request or workspace scan is part of the extension runtime. Development tests and Microsoft's browser workbench are separate programs with different behavior.

## Safe webview boundary

The webview has nonce-authorized external scripts, limited local resource roots and a CSP disabling runtime connections. Catalog strings are rendered as text, not interpreted as HTML. Actions contain a whitelisted action and bundled recipe ID; the host never accepts arbitrary inserted code from webview payloads. The settings message accepts only a boolean.

## Insertion and optional imports

The host remembers the last open Lean editor. It captures document version, selection and offsets, obtains consent before replacing a selection, and rechecks the version before editing. A per-provider guard prevents overlapping insertion actions.

Automatic imports are disabled by default. The planner operates on the header, masks nested comments, recognizes explicit import lines and refuses ambiguous headers. It never reorders/deletes imports or infers transitive coverage. The user must insert after the header. Added imports shift the saved snippet range explicitly.

On the successful path, an editor edit with no trailing undo stop and a snippet insertion with no leading undo stop form one Undo group; real-host tests verify this. Failure after import insertion is reported explicitly with undo instructions rather than falsely claiming atomic rollback.

The checkbox writes workspace settings when a workspace is open, otherwise user settings. Native snippet tabstops are handled by VS Code.

## Verification boundaries

A compiled badge matches exact example/import digests against the saved Lean audit and pinned versions. It is not a certificate of arbitrary edits or an independent signed attestation. The unchanged 100-example evidence is retained from 0.2.0, with separate 0.3.0 digest checks and a fresh compilation of the actual browser-inserted Lucas document.

See `TESTING.md` for real-vs-mocked host distinctions and remaining desktop checks.

## Community automation (repository only)

`scripts/issue_to_recipe.py` converts a triaged Issue Form into JSON and provenance data without executing Lean. `scripts/community-github.cjs` implements restricted PR preparation, explicit verification dispatch, current-head status/approval gates and stable dependency proposals. Privileged jobs check out trusted default-branch code; candidate execution is isolated in read-only jobs without shared GitHub caches. A separate `workflow_run` handler publishes ordinary PR verification status from GitHub job metadata, not candidate artifacts. Installed extension runtime behavior is unchanged. See `GOVERNANCE.md` for activation requirements, review delegation, DOI boundaries and branch protection.
