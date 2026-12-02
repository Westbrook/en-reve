# Theme Review Workbench (`apps/docs/src/theme-review`)

## Overview
Implements the interactive Theme Review workbench (`<en-theme-review-app>`) for `@en-reve/docs`, combining single and light/dark paired workspace state/history, managed token editing, document-level theme CSS application, build-verified candidate bundle export/reopen, drag-and-drop file intake, trusted preset companion compilation, same-origin iframe preview synchronization, source-impact analysis, and visual evidence/assessment review.

## Interface
- `[app.ts:ThemeReviewApp]` — Light-DOM `LitElement` workbench (`<en-theme-review-app>`) coordinating token editing, undo/redo across reopen boundaries, candidate bundle export/reopen, baseline/candidate iframe previews, source-impact review, visual evidence/assessments, and document theme application; exposes `previewCSS`.
- `[bundle.ts:ReviewBuild]` — Build manifest contract (`schemaVersion: 1`, `fingerprint`, `assets`, `caseIds`, `pages`).
- `[bundle.ts:PreviewReceipt]` — Preview coverage receipt contract (`sourceHash`, `buildFingerprint`, `caseIds`, `direction`, optional `page`, `appearance`, `effectiveMode`).
- `[bundle.ts:ReviewPairDraft]` — Type alias for `ThemeReviewPairDraft`.
- `[bundle.ts:reviewPages]` — Constant array of 7 previewable documentation page descriptors (`sheet`, `sso`, `settings`, `chat`, `selection`, `assets`, `multi-step`).
- `[bundle.ts:loadReviewBuild]` — Async function fetching and validating `/review-build.json` against `meta[name="en-review-build"]`.
- `[bundle.ts:exportReviewBundle]` — Serializes a single (v1) or paired (v2) `en-reve/local-theme-review` JSON bundle with integrity hash, resolved tokens, receipts, and optional impact/companion/visual evidence reference.
- `[bundle.ts:reopenReviewBundle]` — Validates and reopens an exported v1 or v2 review bundle against the active `ReviewBuild`.
- `[candidate-file-intake.ts:MAX_CANDIDATE_FILE_BYTES]` — File size limit constant (`8_000_000` bytes).
- `[candidate-file-intake.ts:createCandidateFileIntake]` — Generic factory returning file input and drag-and-drop transport handlers (`open`, `invalidate`, `clearDrag`, `change`, `dragenter`, `dragover`, `dragleave`, `drop`, `dragend`).
- `[companion.d.ts:PresetCompanion]` — Interface `{ schemaVersion, recipe, css, identity }`.
- `[companion.js:presetCompanion]` — `(theme) => PresetCompanion | undefined` looking up and compiling a preset's trusted companion recipe from `showcase-catalogue.js` by `theme.name`.
- `[companion.js:compilePresetCompanion]` — `(theme, recipe) => PresetCompanion` compiling a `ThemeCompanionRecipe` for single or paired themes.
- `[document-theme.ts:DocumentThemeOptions]` — Configuration contract (`root`, optional `selector`, `styleAttribute`, `manageAppearance`).
- `[document-theme.ts:DocumentTheme]` — Controller contract (`apply(theme, options?)`, `refresh()`, `reset()`, `disconnect()`).
- `[document-theme.ts:attachDocumentTheme]` — Attaches or returns the single `DocumentTheme` controller for `root.ownerDocument` (or a no-op controller without `defaultView`).
- `[editor.ts:ManagedTokenEditorOptions]` — Options contract for rendering a managed token editor (`token`, `descriptor`, optional `pin`, `error`, `onApply`, `onRestore`, `canRestore`, `idPrefix`, `resetRevision`).
- `[editor.ts:managedTokenEditorTemplate]` — Lit template for editing a resolved token via alias reference or typed literal controls (color, duration, bezier, or managed choices).
- `[impact.ts:ImpactManifest]` — Re-exported type from `tooling/evidence/impact-client.mjs`.
- `[impact.ts:loadCandidateImpact]` — Async function fetching `/impact.json`, verifying its SHA-256 digest against `build.assets`, and validating the manifest.
- `[impact.ts:candidateImpact]` — Computes potentially affected components/cases for a `ReviewWorkspace` against an `ImpactManifest`.
- `[impact-view.ts:impactTemplate]` — Lit template rendering affected patterns, case buttons, source-impact evidence details, and coverage gaps.
- `[preview.ts:ThemePreviewRequest]` — Parent-to-iframe `postMessage` preview payload (`type: 'en-theme-preview'`, `draftJSON`, `direction`, `requestId`, `buildFingerprint`, optional `appearance`).
- `[preview.ts:isThemePreviewFrame]` — Returns true when `root.ownerDocument.defaultView` exists and `view.parent !== view`.
- `[preview.ts:attachThemePreview]` — Installs the iframe `postMessage` preview bridge and media-query listener on `root`.
- `[preview.ts:refreshThemePreview]` — Reasserts the active preview theme and hidden controls for an attached root.
- `[preview.ts:disconnectThemePreview]` — Disconnects the preview bridge and restores root/document state.
- `[visual-evidence-view.ts:VisualEvidence]` — Type alias `Awaited<ReturnType<typeof readVisualBundle>>`.
- `[visual-evidence-view.ts:visualEvidenceTemplate]` — Lit template for visual evidence bundle import/export, provenance, local assessments, and per-outcome image comparisons.
- `[workspace.ts:ReviewPairDraft]` — Named light/dark `ThemeReviewDraft` pair (`{ name, light, dark }`).
- `[workspace.ts:PreviewPreference]` — Union `'editing' | 'auto' | ThemeMode`.
- `[workspace.ts:PreviewAppearance]` — Union `'auto' | ThemeMode`.
- `[workspace.ts:ReviewWorkspace]` — Frozen workspace state and actions (`draft`, `pair`, `presentation`, `identity`, `editingAppearance`, `previewPreference`, `previewAppearance`, `canUndo`, `canRedo`, `edit`, `setAppearance`, `setPreviewPreference`, `setDensity`, `undo`, `redo`, `reset`, `exportJSON`).
- `[workspace.ts:createReviewWorkspace]` — Constructs a frozen `ReviewWorkspace` over a single `ThemeReviewDraft` or paired `ReviewPairDraft`.

## Invariants
- `[bundle.ts:loadReviewBuild]` `[bundle.ts:exportReviewBundle]` `[bundle.ts:reopenReviewBundle]` — Validates `/review-build.json` (`schemaVersion === 1`, SHA-256 `fingerprint`, exact match with `meta[name="en-review-build"]`); seals exports with `integrity: hashValue(payload)` and filters receipts by `sourceHash`/`buildFingerprint`; `reopenReviewBundle` enforces `<= 8_000_000` chars, exact integrity and build equality, resolves authoritative `baseOptions` strictly from `catalogue` (never from imported CSS/envelopes), and verifies companion identity.
- `[companion.js:compilePresetCompanion]` — Compiles companion CSS strictly from code-owned `catalogue` recipes and resolved tokens (never installing imported CSS), appending `@media (prefers-color-scheme: light|dark)` auto rules for paired themes.
- `[impact.ts:loadCandidateImpact]` — Requires an `impact.json` SHA-256 entry in `build.assets`, verifies raw response bytes via SHA-256, and validates with `verifyImpact`.
- `[candidate-file-intake.ts:createCandidateFileIntake]` — Enforces `files.length === 1` and `file.size <= MAX_CANDIDATE_FILE_BYTES`, discarding stale async `file.text()` results when `generation` advances or `options.isCurrent(context)` is false.
- `[document-theme.ts:attachDocumentTheme]` `[document-theme.ts:apply]` `[document-theme.ts:reset]` — Enforces one presentation owner per `Document` via `attachments` `WeakMap` (throwing `TypeError` on conflicting root or options); emits CSS before mutating `<style>` or `<html>` attributes; `reset()` restores `data-en-theme`, `dir`, `data-en-appearance`, and `color-scheme` only when DOM values still match what this controller wrote.
- `[workspace.ts:createReviewWorkspace]` `[workspace.ts:edit]` `[workspace.ts:commit]` — Returns a frozen workspace; in paired mode forks the active branch via `reopenReviewDraft` before running `action`, validates with `createThemePair` before publishing, ignores no-op commits, caps paired history at 100 entries, and validates `setAppearance` (`'light' | 'dark'`) and `setPreviewPreference` (`'editing' | 'auto' | 'light' | 'dark'`).
- `[editor.ts:numericValue]` `[editor.ts:readLiteral]` `[editor.ts:managedTokenEditorTemplate]` — Preserves exact initial numeric/color/duration values; validates edited numbers against `[min, max]` and step tolerance `1e-7`, choice indices against `descriptor.choices.length`, and source selection against `'literal'` or `sourceItems`.
- `[preview.ts:attachThemePreview]` `[preview.ts:addEventListener]` `[preview.ts:generation]` `[preview.ts:readBuildFingerprint]` — Accepts `en-theme-preview` messages only from `parent` with matching `origin`, non-empty `requestId`, `draftJSON <= 8_000_000` chars, valid `direction`/`appearance`, and matching `/review-build.json` fingerprint (`'development'` fallback only in `import.meta.env.DEV`); drops superseded or disconnected async requests via monotonic `generation`.
- `[app.ts:ThemeReviewApp.receivePreview]` `[app.ts:ThemeReviewApp.importVisual]` `[app.ts:ThemeReviewApp.openAssessment]` `[app.ts:ThemeReviewApp.saveAssessment]` `[app.ts:ThemeReviewApp.undo]` — Validates same-origin preview replies against `iframe[data-variant]`, `frameContext`, `pendingRequests`, and `build.pages` `caseIds`; replays visual evidence bundles via `reopenReviewBundle` and decodes PNGs via `Image.decode()` with stale-generation URL revocation; gates assessment writes on `sourceHash === workspace.identity`; preserves reopen undo boundary in `importedPrevious`.

## Side Effects
- `[main.ts:top-level]` — Loads Lit SSR hydration support, registers 10 `@en-reve/elements/define/*.js` elements, and defines `en-theme-review-app`.
- `[app.ts:ThemeReviewApp.createRenderRoot]` `[app.ts:ThemeReviewApp.connect]` `[app.ts:ThemeReviewApp.updated]` `[app.ts:ThemeReviewApp.disconnectedCallback]` — Hydrates light-DOM SSR markup (`data-ssr`), attaches/disconnects `DocumentTheme`, registers/aborts `matchMedia` and `window` `'message'` listeners, fetches `/review-build.json` and `/impact.json`, creates/revokes PNG and download `Blob` object URLs (10s `setTimeout`), and posts `en-theme-preview` messages to preview iframes.
- `[document-theme.ts:attachDocumentTheme]` `[document-theme.ts:refresh]` — Mutates module-level `attachments` `WeakMap`, appends/removes `<style>` nodes, and updates `documentElement` attributes and inline `color-scheme`.
- `[preview.ts:attachThemePreview]` `[preview.ts:refresh]` `[preview.ts:readBuildFingerprint]` — Mutates module-level `attachments` `WeakMap`, listens to `window` `'message'` and `matchMedia`, fetches `/review-build.json`, dynamically imports `./document-theme.js`, appends `<style data-en-theme-review-controls>`, hides/inerts preview chrome, and posts `postMessage` status frames to `parent`.
- `[editor.ts:managedTokenEditorTemplate]` `[candidate-file-intake.ts:createCandidateFileIntake]` `[visual-evidence-view.ts:visualEvidenceTemplate]` — Mutates form field `.value`/`.error`/`disabled`, calls `reportValidity()`, `.focus()`, `requestSubmit()`, clears file inputs, reads `getBoundingClientRect()`, and reads `location.href`.
- `[bundle.ts:loadReviewBuild]` `[impact.ts:loadCandidateImpact]` `[workspace.ts:createReviewWorkspace]` — Performs `fetch()` requests, computes SHA-256 via `crypto.subtle.digest`, and mutates workspace history/draft closure state.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
