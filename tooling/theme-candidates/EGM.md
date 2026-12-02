# tooling/theme-candidates

## Overview
Node and Playwright tooling that defines the canonical 11-theme candidate catalogue, validates authoring provenance/fonts/round-trips, prepares build-bound v2 review bundles and CSS artifacts, and verifies real imported candidate files in local built docs previews across Chromium, Firefox, and WebKit.

## Interface
- `[asset-selection.mjs:assetAppearances]` — Exported array `['light', 'dark']`.
- `[asset-selection.mjs:selectAssetCandidates]` — Exported function `(prepared, catalogue, filter)` validating prepared catalogue order and returning selected candidates.
- `[asset-selection.mjs:assertAssetCases]` — Exported function `(cases, candidates)` asserting complete, passing candidate/appearance execution.
- `[capture.mjs:positionFramedTarget]` — Exported async function `(page, iframe, target)` scrolling an iframe and target below sticky navigation and returning `{navigationHeight, desiredTop}`.
- `[capture.mjs:captureVisibleFramed]` — Exported async function `(page, iframe, target, path, { padding = 0 } = {})` capturing a cropped viewport screenshot after geometry stability and occlusion checks.
- `[catalogue.mjs:candidateRecipes]` — Exported frozen map of 11 canonical candidate IDs to relative recipe stems under `inspired/` and `originals/`.
- `[catalogue.mjs:candidateIds]` — Exported frozen array of the 11 canonical candidate IDs in catalogue order.
- `[catalogue.mjs:validateCandidateDefinitions]` — Exported function `(definitions)` validating and returning candidate definitions.
- `[catalogue-cases.mjs:catalogueCaseNames]` — Exported frozen array of all registered catalogue verification test names.
- `[catalogue-cases.mjs:registerCatalogueCases]` — Exported function `(group = 0, groups = 1)` registering a modulo-partitioned subset of test cases with `node:test`.
- `[prepare.mjs:--build-fingerprint]` — Required CLI flag (`sha256:<64 hex>`) matching `dist/review-build.json`.
- `[prepare.mjs:--output]` — Required CLI flag specifying the output directory for prepared artifacts.
- `[prepare.mjs:--help]` — Optional boolean CLI flag printing usage and exiting 0.
- `[verify-authoring.mjs:definitions]` — Standalone CLI script (no CLI flags or exports) verifying role provenance, unknown component hooks, companion identities, font/license hashes, and reference source hashes.
- `[verify-focus.mjs:verifyCandidateFocus]` — Exported async function `({ page, iframe, frame, item, expect, resolvedTokens })` verifying keyboard focus contour, reduced-motion accent settlement, and native input identity.
- `[verify-assets.mjs:--repo]` — Optional CLI flag (env fallback `[verify-assets.mjs:EN_CANDIDATE_REPO]`) setting repository root.
- `[verify-assets.mjs:--candidates]` — Optional CLI flag (env fallback `[verify-assets.mjs:EN_CANDIDATES]`) setting prepared candidates directory.
- `[verify-assets.mjs:--output]` — Optional CLI flag (env fallbacks `[verify-assets.mjs:EN_THEME_ASSETS_OUTPUT]`, `[verify-assets.mjs:EN_CANDIDATE_OUTPUT]`) setting verification output directory.
- `[verify-assets.mjs:--origin]` — Optional CLI flag (env fallback `[verify-assets.mjs:EN_CANDIDATE_ORIGIN]`) setting local docs server origin (default `http://127.0.0.1:4431`).
- `[verify-assets.mjs:--ids]` — Optional CLI flag (env fallback `[verify-assets.mjs:EN_CANDIDATE_IDS]`) filtering comma-separated candidate IDs.
- `[verify-assets.mjs:EN_CANDIDATE_CHROMIUM_EXECUTABLE]` — Optional env var overriding Chromium executable path.
- `[verify.mjs:--candidates]` — Optional CLI flag (env fallback `[verify.mjs:EN_CANDIDATES]`) setting prepared candidates directory.
- `[verify.mjs:--output]` — Optional CLI flag (env fallback `[verify.mjs:EN_CANDIDATE_OUTPUT]`) setting verification output directory.
- `[verify.mjs:EN_CANDIDATE_REPO]` — Optional env var setting repository root.
- `[verify.mjs:EN_CANDIDATE_ORIGIN]` — Optional env var setting local built server origin (default `http://127.0.0.1:4391`).
- `[verify.mjs:EN_CANDIDATE_CHROMIUM_EXECUTABLE]` — Optional per-engine env vars (also `[verify.mjs:EN_CANDIDATE_FIREFOX_EXECUTABLE]`, `[verify.mjs:EN_CANDIDATE_WEBKIT_EXECUTABLE]`) overriding Playwright browser executables.
- [./originals/EGM.md](./originals/EGM.md) — Original theme candidates (`vellum`, `signal`, `kinetic`) compiler diagnostics and WCAG contrast verifier.

## Invariants
- `[asset-selection.mjs:selectAssetCandidates]` — Prepared candidate IDs must deep-equal the canonical catalogue in order; any comma-separated filter must be nonempty, duplicate-free, and contain only known catalogue IDs.
- `[asset-selection.mjs:assertAssetCases]` — Expected `candidate:appearance` pairs must be nonempty, execute exactly once each, and all have `status === 'passed'`.
- `[capture.mjs:captureVisibleFramed]` — Padding must be finite and `>= 0`; target bounding box must settle within `0.1px` in `<= 8` attempts; padded clip must fit inside both visible iframe client bounds and viewport (`0.1px` tolerance); top/center/bottom hit points must hit the iframe in the parent document and land inside target (traversing up to 20 shadow roots and slots) in the child document.
- `[catalogue.mjs:validateCandidateDefinitions]` — Definitions must match `candidateIds` in order; each requires nonempty `title`/`rationale`, `density` in `['compact', 'comfortable', 'spacious']`, light/dark inputs matching `` `${candidateRecipes[id]}.${mode}.json` ``, optional light/dark `baseOptions` objects, and optional companion with `schemaVersion === 1`, `id === `${id}-variants``, and button variant rules in order `['primary', 'secondary', 'ghost', 'danger']`.
- `[catalogue-cases.mjs:registerCatalogueCases]` — Partition arguments must satisfy integer `groups >= 1` and integer `0 <= group < groups`.
- `[catalogue-cases.mjs:cases]` — Enforces 11 canonical pairs (22 branches), parity between `definitions.json` and generated `showcase-catalogue.js`, `>= 3:1` focus/boundary and `>= 4.5:1` button contrast on `web-awesome-inspired` and `chakra-inspired`, byte-identical edit/undo/v2 export/reopen round-trips for all pairs, stale-base rejection of altered baselines (known and unregistered custom pairs), companion tamper rejection and unpinned finite hooks on `radix-inspired`, and inset `>= 2px` / `>= 3:1` option focus contour on `fluent-inspired` and `radix-inspired`.
- `[prepare.mjs:--output]` — Output path must be explicit and must not resolve inside `dist/` before or after `mkdir`/`realpath`.
- `[prepare.mjs:verifyDistribution]` — `dist/review-build.json` must be `schemaVersion` 1 with matching `--build-fingerprint`, unique page IDs with `'/'`-prefixed paths, and unique normalized relative asset paths inside `dist` whose SHA-256 hashes match before and after candidate compilation.
- `[prepare.mjs:replay]` — Recipe paths must be unique normalized relative paths inside `tooling/theme-candidates`; edits must compile cleanly to expected mode/density with empty diagnostics and survive v2 `en-reve/local-theme-review` export, `reopenReviewBundle`, and byte-identical re-export with matching `emitThemePairCSS` output.
- `[verify-authoring.mjs:branches]` — Every candidate branch must pass `validateRoleProvenance` and have empty `unknownComponentHooks`; font assets and licenses in `font-delivery.json`/`sources.json` and provenance role `sourceUrls`/`sourceHashes` in `reference-sources.json` (plus optional local raw captures if present) must match their SHA-256 digests.
- `[verify-focus.mjs:verifyCandidateFocus]` — Keyboard focus onto Contact email control must trigger `:focus-visible` with solid `>= 2px` non-transparent outline, unchanged value/geometry/radius and DOM identity, settled reduced-motion `::after` accent width matching `component.input.focus-accent-width` in px (scale 1, 0 running transform transitions, scale 0 on blur), and `3px` `--en-input-focus-halo-color` box-shadow for `shadcn-inspired`.
- `[verify-assets.mjs:origin]` — Origin hostname must be `127.0.0.1`, `localhost`, or `[::1]`; served `/review-build.json` bytes and fingerprint must match `manifest.json` and register page `'assets'`; candidate files must stay inside directory and match manifest hashes and schemas.
- `[verify-assets.mjs:brandPaint]` — Exported `color.brand` and `color.action-text` must be sRGB colors matching computed root CSS and `.wordmark` mark/text RGBA within `+/-1` per channel.
- `[verify-assets.mjs:assetJourney]` — Asset workflow reset must expose 9 visible native radios; List/Grid toggles must retain native DOM node identity; preview opens and restores focus to opener; insertion updates candidate receipt/status while baseline iframe remains unselected with no insertion; no horizontal overflow (`scrollWidth <= clientWidth + 1`) and zero `pageerror` events.
- `[verify.mjs:origin]` — Origin hostname must be `127.0.0.1`, `localhost`, or `[::1]`; `manifest.candidates` must match `candidateIds` with valid hashes/schemas and served `/review-build.json` fingerprint.
- `[verify.mjs:renderedContrast]` — Flattened sRGB canvas contrast marks gradients, `opacity !== 1`, filters/blends, hidden nodes, non-opaque backgrounds, missing outlines, or non-inset outlines as unmeasured; requires `>= 3:1` for outlines or large/bold text and `>= 4.5:1` otherwise.
- `[verify.mjs:verifyCommandFamily]` — Toolbar actions change preview geometry with visible focus outline; `aria-disabled` menu item click neither executes nor dismisses; command palette empty state, Escape focus return, `aria-activedescendant`, Enter invocation, and `>= 24px` row target floor hold.
- `[verify.mjs:receipt]` — Icon-only button stays square (`+/-0.15px`), matches Medium button height (`+/-0.15px`), is `>= 24px` wide, and preserves dimensions/name/DOM identity across `loading=true/false`; re-exported download matches `schemaVersion` 2, `activeAppearance`, `draft`, and rendered coverage; all `candidates.length * 2 * 3` cases and all 3 engines (`chromium`, `firefox`, `webkit`) must pass with zero `pageerror`s.

## Side Effects
- `[capture.mjs:positionFramedTarget]` — Scrolls iframe via `scrollIntoView` and target document window via `scrollBy`.
- `[capture.mjs:captureVisibleFramed]` — Writes a cropped PNG screenshot to `path` via `page.screenshot`.
- `[catalogue-cases.mjs:definitions]` — Reads `definitions.json` from disk at module import time via top-level `await`.
- `[catalogue-cases.mjs:registerCatalogueCases]` — Registers test cases into `node:test`.
- `[prepare.mjs:output]` — Creates output directory, writes `<id>.json`, `<id>.css`, optional `<id>.companion.css`, and `manifest.json`, prints summary JSON to stdout, and calls `process.exit(0)` on `--help`.
- `[verify-authoring.mjs:output]` — Creates evidence output directory via `evidenceDirectory()`, writes `authoring-corpus.json`, and logs a summary line to stdout.
- `[verify-focus.mjs:verifyCandidateFocus]` — Scrolls target, drives keyboard focus/Tab (or `Alt+Tab` on webkit), temporarily appends/removes a probe `<span>` in `document.body` for `shadcn-inspired`, and mutates `item.focusRecipe`.
- `[verify-assets.mjs:output]` — Launches Playwright Chromium against `<origin>/theme-review?progress-report`, creates output directory, writes `verification.json` and viewport/failure PNG screenshots, logs progress to stdout, and sets `process.exitCode = 1` on failure.
- `[verify.mjs:output]` — Launches Playwright `chromium`, `firefox`, and `webkit` against `<origin>/theme-review?progress-report`, mutates `en-button[icon-only].loading` during geometry checks, triggers file downloads, creates output directory, writes `verification.json` and PNG screenshots, logs results to stdout, and sets `process.exitCode = 1` when `!receipt.passed`.

## Verification
- Run: `npm run test:tooling`
