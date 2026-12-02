# tooling/theme-candidates/originals

## Overview
Verifies compiler diagnostics and WCAG contrast ratios for the three original theme candidates (`vellum`, `signal`, `kinetic`) in light and dark modes, optionally writing a contrast review JSON artifact.

## Interface
- `[verify.mjs:--write-artifact]` — Optional CLI flag that writes `tooling/theme-candidates/originals/contrast-review.json`.
- `[verify.mjs:defs]` — Script entry reading `../definitions.json` (filtered to `vellum`, `signal`, `kinetic`) and each definition's light/dark inputs files.

## Invariants
- `[verify.mjs:defs]` — Requires exactly 3 original theme definitions (`vellum`, `signal`, `kinetic`); throws otherwise.
- `[verify.mjs:draft]` — Counts any non-empty `draft.theme.diagnostics` as a failure.
- `[verify.mjs:check]` — Skips translucent color pairs where `alpha !== 1`; requires `contrastRatio >= 4.5` for text/surface/option/editor-token/toast/presence/activity pairs and `>= 3` for toast icon variants, focus, option focus, and boundary pairs.
- `[verify.mjs:process.exitCode]` — Sets `process.exitCode` to `1` when `failures > 0`, else `0`.

## Side Effects
- `[verify.mjs:readFile]` — Reads `../definitions.json` and each theme mode's inputs JSON file.
- `[verify.mjs:--write-artifact]` — Writes `../originals/contrast-review.json` when `--write-artifact` is passed.
- `[verify.mjs:console.log]` — Logs failing pairs and a final JSON summary `{branches, checks, failures}` to stdout, and diagnostics to stderr via `console.error`.
- `[verify.mjs:process.exitCode]` — Mutates `process.exitCode`.

## Verification
- Run: `npm run test:tooling`
