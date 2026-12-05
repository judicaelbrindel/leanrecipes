# Architecture

## Runtime

```text
Bundled JSON guides
    ↓ build-time validation + generation
catalog.json + lean.code-snippets + Lean test modules
    ↓
TypeScript extension host ── whitelisted messages ── Vanilla DOM webview
    │                                                 │
    ├─ VS Code QuickPick                              ├─ local intent search
    ├─ clipboard imports                              ├─ four-section guide
    ├─ untitled full example                          └─ text-based highlighting
    └─ TextEditor.insertSnippet
```

There is no runtime database, AI, server, terminal invocation, network access or npm dependency. The extension delegates proof checking to the user's Lean environment; it neither implements a prover nor queries the Lean language server.

## Files

- `src/core.ts`: data types, validation, Unicode/accent normalization, ranked search and restricted snippet expansion.
- `src/extension.ts`: VS Code commands, secure WebviewView, target tracking and native snippet insertion.
- `web/main.ts`: accessible search/guide UI, state restoration and fixed action messages.
- `media/`: local styles and Activity Bar icon.
- `data/guides/`: 100 source-of-truth recipes grouped in 11 domain JSON files.
- `data/paths.json`: 11 local objective paths, questions and answer-to-guide routes.
- `data/compatibility.json`: Lean version and exact Mathlib revision.
- `scripts/generate.cjs`: validation and generation; derives compilation status from a matching report.
- `generated/`: packaged catalog and native snippets.
- `lean-tests/`: reproducible Lean project; examples generated from catalog defaults.
- `verification/`: raw evidence, included in the source archive but not needed at runtime.

## Search

The search is a small dependency-free fuzzy matcher. It weights exact tokens in titles, goals and keywords more strongly than explanation text, supports prefix matches and bounded Levenshtein distance for sufficiently long words, drops common English stopwords, and rejects queries with fewer than half their tokens matched. Domain filtering is exact. Search length and token count are bounded.

This retrieves editorially authored guides. It does not parse mathematical notation, infer theorem hypotheses, generate new proofs or provide calibrated relevance probabilities. A broad query can return several methods; an uncovered objective receives an explicit empty result. The objective chooser implements explicit local clarification paths. Each answer selects a curated subset of guide IDs; manual search exits guided mode. These are editorial routes, not inferred mathematical diagnoses.

## Insertion contract

Only a bundled guide ID is accepted from the webview. The host looks up the template; it never accepts arbitrary proof code in an action message. The current Lean editor, or the last remembered open Lean editor, is the target. The filename is shown in the view. VS Code receives the original SnippetString with linked tabstops, selection and undo boundaries. A changed document version aborts insertion; a nonempty selection requires explicit confirmation. No import or other file is silently modified.

The initial templates insert top-level declarations only. Context-sensitive proof-fragment insertion and automatic import placement are intentionally out of scope.

## Verification boundary

All 100 default examples plus imports are compiled, and theorem axioms are checked against the explicit standard allowlist. Six invalid adaptations must fail. Their SHA-256 digests connect the saved report to the generated catalog badge. This protects against stale evidence during ordinary edits, not an adversary forging a JSON report. Changed substitutions, old Mathlib versions and different project options are outside that guarantee.

TypeScript checks validate types; mock-host tests validate message/action logic; browser tests exercise the built webview. None replaces the remaining real VS Code desktop smoke test. The build/test scripts can use subprocesses and a loopback server during development; they are excluded from the VSIX.

## Expansion path

Add deeper, independently tested workflows first: explicit certificates with documented input formats, function-specific analytic estimates with side conditions, and reusable proof architectures. Keep each guide's mathematical contract explicit. Avoid growing a large unreviewed tactic dump or claiming universal natural-language understanding.
