# tooling/visual-review

## Overview
Visual-review planning, Playwright capture, pixel comparison, evidence verification, portable bundling/partitioning, human assessment ledger, and declarative interactive state catalogues for comparing baseline and candidate theme review builds.

## Interface
- `[action-contract.mjs:validateActions]` — Validates declarative state action arrays (`click`, `focus`, `hover`, `fill`, `press`, `select`, `files`, `drag`) and their parameters.
- `[action-contract.mjs:actionApplies]` — Evaluates an action's optional `whenViewport` `minWidth`/`maxWidth` bounds against a viewport.
- `[assessment.mjs:MAX_ASSESSMENT_BYTES]` — Constant `1_000_000` byte limit for serialized local visual assessments.
- `[assessment.mjs:createAssessment]` — Creates a sealed `en-reve/local-visual-assessment` v1 document bound to `evidenceReference(evidence)`.
- `[assessment.mjs:validateAssessment]` — Verifies assessment schema, integrity, evidence binding, timestamps, and entry rules, returning a detached sealed copy.
- `[assessment.mjs:updateAssessment]` — Applies `category`/`feedback`/`note` changes to one case entry with a monotonic timestamp and re-seals.
- `[assessment.mjs:exportAssessment]` — Validates and serializes an assessment to pretty JSON within `MAX_ASSESSMENT_BYTES`.
- `[assessment.mjs:importAssessment]` — Validates byte size, parses JSON, and validates an imported assessment against evidence.
- `[assessment.mjs:assessmentSummary]` — Aggregates `unassessed`, `intentional`, `regression`, and `openFeedback` counts across `evidence.outcomes`.
- `[cache-batch.mjs:CaptureCacheBatch]` — Class with `stage(entry)` and async `commit()` that buffers `EvidenceCache` writes and detects nondeterministic rendering outputs.
- `[capture.mjs:createBuildContext]` — Creates a Playwright `BrowserContext` serving only verified immutable build assets and the synthetic `__visual-review` iframe scaffold.
- `[capture.mjs:captureReview]` — Reusable producer running Playwright captures and pixel comparisons for baseline vs candidate envelopes and writing `evidence.json` plus artifacts.
- `[capture.mjs:process.argv]` — CLI entrypoint: `node tooling/visual-review/capture.mjs <original-build> <baseline.json> <candidate.json> <fresh-output> [config.json]`.
- `[catalogue.mjs:authoredStates]` — Exported array of declarative visual-review state objects combining `workflowStates`, `specimenStates`, `scopeStates`, and inline specimen/workflow states.
- `[catalogue.mjs:catalogue]` — Exported function `catalogue(build)` validating and merging `authoredStates` onto `defaultCases(build)` and returning `[...initial, ...states]`.
- `[environment.mjs:fontInventory]` — Scans OS system/user font directories and hashes font files into `{digest, files, complete}`.
- `[environment.mjs:environmentIdentity]` — Builds the browser, Playwright, OS, CPU, Node, runtime, and font identity record.
- `[package.mjs:packageVisualEvidence]` — Reads `evidence.json` and artifacts from a directory, verifies them, and returns an encoded portable visual bundle string.
- `[package.mjs:process.argv]` — CLI entrypoint: `node tooling/visual-review/package.mjs <evidence-directory> <review-build.json> <new-bundle.json>`.
- `[package-parts.mjs:partitionVisualEvidence]` — Async generator partitioning a verified visual evidence report and files by authored case under `maxBytes`.
- `[package-parts.mjs:packageVisualEvidenceParts]` — Writes partitioned bundles (`part-NNNN.json`), `parent-evidence.json`, and sealed `index.json` into a fresh directory.
- `[package-parts.mjs:verifyVisualEvidenceParts]` — Verifies a parts directory for index/parent/part integrity, exact case/row/artifact coverage, and no unindexed files.
- `[package-parts.mjs:process.argv]` — CLI entrypoint: `node tooling/visual-review/package-parts.mjs create <capture-directory> <review-build.json> <new-parts-directory> | verify <parts-directory> <review-build.json>`.
- `[pixels.mjs:comparePixels]` — Browser-executed PNG pixel comparator using `Image` and 2D canvas returning dimensions, diff stats, match flag, and base64 diff PNG.
- `[plan.mjs:readEnvelope]` — Parses and validates an `en-reve/local-theme-review` v1/v2 candidate envelope against a build snapshot.
- `[plan.mjs:defaultCases]` — Generates default initial-state capture cases from `build.pages`.
- `[plan.mjs:createPlan]` — Constructs the `engines x viewports x appearances x cases` capture matrix and validates all options, cases, actions, and checks.
- `[plan.mjs:comparisonSettings]` — Validates and defaults pixel comparison settings (`{channelThreshold: 0, maxDifferentPixels: 0}`).
- `[plan.mjs:captureExitCode]` — Returns `1` if `report.status === 'failed'` or any result row is `'failed'`, otherwise `0`.
- `[plan.mjs:validateChecks]` — Validates declarative state check specs (`visible`, `hidden`, `focused`, `checked`, `text`, `value`, `attribute`, `count`, `css`, `css-relationship`).
- `[reader.mjs:MAX_VISUAL_BUNDLE_BYTES]` — Constant `128 * 1024 * 1024` (128 MiB) limit for portable visual review bundles.
- `[reader.mjs:bytesDigest]` — Computes `'sha256:<hex>'` digest of bytes via `crypto.subtle.digest`.
- `[reader.mjs:verifyVisualEvidence]` — Verifies `en-reve/candidate-visual-evidence` v1 manifest, artifacts, PNG dimensions, envelopes, plan rows, identities, state checks, and comparison stats.
- `[reader.mjs:encodeVisualBundle]` — Base64-encodes artifact files and serializes an `en-reve/visual-review-bundle` v1 JSON string.
- `[reader.mjs:readVisualBundle]` — Decodes and verifies an `en-reve/visual-review-bundle` v1 JSON string against a build.
- `[reader.mjs:evidenceReference]` — Extracts the canonical `{schemaVersion: 1, integrity, candidate, baseline, buildFingerprint, run}` reference.
- `[reader.mjs:validateEvidenceReference]` — Validates an optional visual evidence reference and its SHA-256 digests.
- `[readiness.mjs:waitForRenderedElements]` — Browser-executed tree walker awaiting `:defined`, removal of `defer-hydration`, and `updateComplete` for painting custom elements.
- `[scope-catalogue.mjs:scopeStates]` — Exported array of declarative state definitions for `multi-step`, `theme-scopes`, `local-override`, `family-geometry`, `native-navigation`, and `breadcrumbs`.
- `[specimen-catalogue.mjs:specimenStates]` — Exported array of 31 specimen state definitions (`{id, state, actions, checks, capture?}`) covering 21 docs specimen IDs.
- `[state-actions.mjs:performActions]` — Executes validated declarative actions on a Playwright page/frame through public native browser interactions.
- `[state-checks.mjs:verifyState]` — Evaluates declarative state assertions on a Playwright frame and returns checks annotated with `status: 'passed'`.
- `[target-capture.mjs:captureTarget]` — Captures a target locator directly or via scroll-tiled canvas stitching while avoiding external fixed/sticky chrome.
- `[test-fixture.mjs:fixture]` — Factory returning a deterministic synthetic visual-review evidence fixture `{report, files, build, image}`.
- `[workflow-catalogue.mjs:workflowStates]` — Exported array of 24 workflow state definitions (`{id, page, state, actions, checks, capture?}`) covering 9 workflow pages with `workflow:<page>` IDs.

## Invariants
- `[action-contract.mjs:validateActions]` — Only `click`/`focus`/`hover`/`fill`/`press`/`select`/`files`/`drag` with non-empty selector are allowed; `fill`/`press`/`select` require string value; `whenViewport` requires positive integer `minWidth`/`maxWidth` with `minWidth <= maxWidth`; `modifiers` are click-only distinct values from `Alt`/`Control`/`Meta`/`Shift`; `files` require inline basename (no path separators/NUL/`.`/`..`), clean MIME type, and valid base64 (no filesystem paths); `drag` requires `end` in `release`/`escape`/`hold`, normalized `[0,1]` `from`/`to` coordinates, and integer `steps` in `[1,100]`.
- `[action-contract.mjs:actionApplies]` — Conditional actions with `whenViewport` require an authored viewport with positive integer width.
- `[assessment.mjs:validateAssessment]` — Assessment must be `en-reve/local-visual-assessment` v1 with matching `hashValue` integrity, matching `evidenceReference`, strict ISO-8601 UTC millisecond timestamps with `updatedAt >= createdAt`, entry count `<= evidence.outcomes.length`, and entry timestamps within `[createdAt, updatedAt]`.
- `[assessment.mjs:checkedEntry]` — Entry `rowDigest` must match `hashValue(outcome.row)`, `note <= 4000` chars, `category` in `unassessed`/`intentional`/`regression`, `feedback` in `open`/`resolved`; non-`unassessed` categories require `passed`/`different` status with comparison, no missing artifacts, and a non-blank note.
- `[assessment.mjs:updateAssessment]` — Only `category`, `feedback`, and `note` fields may be modified, and `now` must be `>= current.updatedAt`.
- `[assessment.mjs:exportAssessment]` — Serialized assessment UTF-8 size must be `<= MAX_ASSESSMENT_BYTES` (`1_000_000`).
- `[assessment.mjs:importAssessment]` — Input text UTF-8 size must be `<= MAX_ASSESSMENT_BYTES` (`1_000_000`).
- `[cache-batch.mjs:CaptureCacheBatch]` — Identical rendering identity digests that yield different `image/png` artifact digests within a run are marked unstable and downgraded to `outcome: 'failed'`.
- `[capture.mjs:createBuildContext]` — Blocks and records failure on external-origin requests (except `blob:` protocol), malformed URLs, requests escaping `basePath`, unknown build assets, asset SHA-256 mismatches, and `pageerror` events.
- `[capture.mjs:screenshot]` — Uses fixed time `2026-09-15T12:00:00.000Z`, requires `en-theme-preview-ready` reply matching `sourceHash`/`buildFingerprint`/`effectiveMode`, requires exactly 1 target element with area `<= 32_000_000` px, and checks readiness before and after actions.
- `[capture.mjs:captureReview]` — Output directory must not overlap `buildDirectory`; `cacheDirectory` must be outside `buildDirectory`; cache reuse is disabled when `!fonts.complete` or `options.reuse === false`; build assets, font inventory, and browser runtime must remain unchanged through capture before `pendingEvidence.commit()`; rows using unstable rendering identities are marked failed.
- `[catalogue.mjs:catalogue]` — Every entry in `authoredStates` must match a base case from `defaultCases(build)` where `item.id === state.id` and `item.page === (state.page ?? 'sheet')`; otherwise throws `Error('Authored visual state no longer belongs to the build: ' + state.id)`; returned cases preserve all `defaultCases(build)` entries first followed by `{...base, ...state}` overrides.
- `[environment.mjs:fontInventory]` — Deduplicates symlinked font directories via `realpath` and marks `complete: false` on any non-`ENOENT` filesystem error or when zero font files are found.
- `[package.mjs:packageVisualEvidence]` — Artifact paths must match `/^artifacts\/[a-f0-9]{64}\.(png|json)$/` and pass `verifyVisualEvidence` before bundling.
- `[package-parts.mjs:partitionVisualEvidence]` — Enforces `1 <= maxBytes <= MAX_VISUAL_BUNDLE_BYTES`, zero missing artifacts, individual base64 artifact size `<= 48_000_000`, and throws if a single case plus required JSON artifacts exceeds `maxBytes`; preserves parent failed status, keeps all `application/json` artifacts in every part, and keeps unreferenced artifacts in part 0.
- `[package-parts.mjs:packageVisualEvidenceParts]` — Never overwrites an existing output directory, verifies each encoded part via `readVisualBundle`, verifies parent `evidence.json` bytes did not change during packaging, and writes `index.json` last.
- `[package-parts.mjs:verifyVisualEvidenceParts]` — Requires `en-reve/visual-review-parts` v1 integrity, matching `buildFingerprint`, `manualAcceptance === 'not-run'`, `1 <= parts.length <= 5000`, sequential `part-NNNN.json` names/sizes/digests, exact `partitionReport` equivalence, complete non-duplicate case/row/artifact coverage of parent, and no unindexed files.
- `[pixels.mjs:comparePixels]` — Rejects comparisons whose union `width * height` exceeds `32_000_000` pixels; match requires both `dimensionsMatch` and `differentPixels <= settings.maxDifferentPixels`.
- `[plan.mjs:readEnvelope]` — Rejects envelopes `> 8_000_000` bytes, invalid schema/version (only `en-reve/local-theme-review` v1/v2), integrity mismatch, build mismatch (no automatic rebase), invalid `sha256` `sourceHash`, or non-`light`/`dark` appearances.
- `[plan.mjs:createPlan]` — Rejects unknown options, duplicate/unsupported engines, duplicate/out-of-range viewports (integer width/height in `[240, 3840]`), empty/duplicate/unknown cases, invalid capture framing (only `element`/`viewport`), blank unsupported reasons, or selected IDs absent from cases.
- `[plan.mjs:comparisonSettings]` — Rejects unknown keys, `channelThreshold` outside integer `[0, 255]`, or negative/non-integer `maxDifferentPixels`.
- `[plan.mjs:validateChecks]` — Enforces valid check kinds, non-empty selectors, string values for `text`/`value`/`attribute`/`css`, finite nonnegative tolerance only on numeric `value` checks, valid CSS property names (`/^(?:--)?[a-z][a-z0-9-]*$/`), valid `css-relationship` relations (`equal`/`different`/`greater`/`less`), and nonnegative integer `count` values.
- `[reader.mjs:verifyVisualEvidence]` — Enforces `en-reve/candidate-visual-evidence` v1 integrity, matching `buildFingerprint`, `manualAcceptance === 'not-run'`, `<= 5000` artifacts/results, canonical artifact paths with no unlisted files, SHA-256 verification, PNG header and `<= 32_000_000` px limit, embedded baseline/candidate envelopes matching `sourceHash`, exact plan row alignment, identity digest verification for rendering/comparison/review, declared `stateChecks` passed, viewport PNG size match, comparison stat consistency, and aggregate status consistency.
- `[reader.mjs:encodeVisualBundle]` — Enforces total bundle UTF-8 size `<= MAX_VISUAL_BUNDLE_BYTES` (128 MiB).
- `[reader.mjs:readVisualBundle]` — Enforces bundle size `<= MAX_VISUAL_BUNDLE_BYTES`, `<= 5000` unique files, and per-file base64 length `<= 48_000_000`.
- `[readiness.mjs:waitForRenderedElements]` — Waits only for painting custom elements (`checkVisibility()` and positive client rect); non-painting unhydrated elements are reported in `deferredNonpainting`; times out after `timeout` ms (default `20000`).
- `[scope-catalogue.mjs:scopeStates]` — Encodes explicit CSS and `css-relationship` assertions for inverse theme scope backgrounds, `local-override` `0px` `border-top-left-radius`, and `family-geometry` padding relationships.
- `[specimen-catalogue.mjs:specimenStates]` — Pairs public DOM interaction `actions` with observable DOM `checks` without private method calls or state injection.
- `[state-actions.mjs:performActions]` — Validates actions before execution, skips non-matching viewports, requires non-zero source/target bounding boxes and in-viewport drag endpoints, and releases mouse button in `finally` unless `action.end === 'hold'`.
- `[state-checks.mjs:verifyState]` — Rejects unknown check kinds; `css-relationship` requires locator count 1 for target and reference, non-empty resolved styles, and `px` units for `greater`/`less` comparisons.
- `[target-capture.mjs:captureTarget]` — Rejects absent or `> 32_000_000` px targets, obscured viewports (`tileWidth`/`tileHeight <= 0`), target size drift `> 0.5` px while tiling, clipped tiles outside viewport, and bitmap dimension mismatches.
- `[test-fixture.mjs:fixture]` — Produces `hashValue`-sealed envelopes and report with canonical artifact paths, matching rendering/comparison/review identities, and `manualAcceptance: 'not-run'`.
- `[workflow-catalogue.mjs:workflowStates]` — Pairs public DOM interaction `actions` with observable DOM `checks` and binds `id` to `workflow:<page>` without private state injection.

## Side Effects
- `[cache-batch.mjs:CaptureCacheBatch]` — `commit()` writes all staged cache entries to `EvidenceCache` via `cache.writeCompleted(entry)`.
- `[capture.mjs:captureReview]` — Creates `outputDirectory` and `outputDirectory/artifacts`, writes `evidence.json` atomically and copies artifact `.png`/`.json` files, stores artifacts and commits completed entries to `EvidenceCache`, and launches/closes Playwright browsers when not supplied.
- `[capture.mjs:process.argv]` — Acquires machine and execution ownership leases (`withMachineOwner`, `withExecutionOwner`), prints JSON summary to stdout, and sets `process.exitCode`.
- `[environment.mjs:fontInventory]` — Reads OS font directories and font files from the filesystem.
- `[environment.mjs:environmentIdentity]` — Reads `node_modules/playwright-core/package.json` from the filesystem.
- `[package.mjs:packageVisualEvidence]` — Reads `evidence.json` and artifact files from the evidence directory.
- `[package.mjs:process.argv]` — Writes the portable bundle JSON file with exclusive flag `'wx'` and logs to stdout.
- `[package-parts.mjs:packageVisualEvidenceParts]` — Creates the output directory, writes `part-NNNN.json`, `parent-evidence.json`, and `index.json` with flag `'wx'`, and deletes the created output directory recursively on failure.
- `[package-parts.mjs:process.argv]` — Reads input JSON/artifact files and logs create/verify summary to stdout.
- `[pixels.mjs:comparePixels]` — Allocates temporary in-page DOM `Image` and canvas elements for PNG decoding and diff rendering.
- `[readiness.mjs:waitForRenderedElements]` — Schedules `requestAnimationFrame` polling and a `setTimeout` timer (cleared on exit).
- `[state-actions.mjs:performActions]` — Mutates browser page/frame DOM, focus, form values/files, scroll position, and mouse/keyboard state via Playwright.
- `[target-capture.mjs:captureTarget]` — Scrolls the target frame with `scrollTo`, captures Playwright screenshots, and allocates an in-page canvas and `ImageBitmap` instances to stitch tiled PNGs.

## Verification
- Run: `npm run test:tooling`
