# Docs Build & Preparation Scripts (`apps/docs/scripts`)

## Overview
Build-time documentation preparation, code generation, validation, and SSR assembly pipeline for `@en-reve/docs`. Covers Custom Elements Manifest control derivation, composable-chat registration ownership verification, specimen source extraction, isolated API example/reference/guide/scenario generation, cached lockfile-guarded docs preparation, deployment base-path rewriting, stylesheet inlining, PWA head injection, and the full Vite+SSR static build with sealed `review-build.json` fingerprints.

## Interface
- `[api-control-metadata.mjs:scalarControlType]` — `(text) => descriptor | null` parsing literal CEM type strings into scalar/enum control descriptors.
- `[api-control-metadata.mjs:createSourceControlTypeResolver]` — `({ ts, manifest, packageRoot, compilerOptions }) => resolver` TypeScript `Program`/`TypeChecker` resolver for class field scalar/enum types.
- `[api-control-metadata.mjs:deriveAPIControls]` — `({ manifest, resolveType })` deriving per-tag `{ controls, unsupported }` metadata for public writable non-static fields.
- `[api-control-metadata.mjs:buildAPIElementControls]` — `({ reference, manifest, targets, resolveType })` joining derived CEM controls with authored targets and exclusions per component.
- `[api-control-targets.mjs:apiControlTargets]` — Map of 69 `en-*` custom element tag names to authored fixture target descriptors (`id`, `caseId`, `selector`, `title`, `excludedProperties`).
- `[api-example-ownership.mjs:validateComposableChatOwnership]` — Validates composable-chat ownership metadata, tag partitioning, and TypeScript AST of the delivery helper, returning `{ eagerTags, delivery }`.
- `[api-example-ownership.mjs:readComposableChatOwnership]` — Async loader reading `composable-chat-color-ownership.mjs`, `composable-chat-color-delivery.ts`, and canonical element definitions.
- `[authored-specimen-sources.mjs:readAuthoredSpecimens]` — Async reader loading 13 authored specimen `.ts` files and 4 helper `.ts` files from `docsRoot/src`.
- `[build-ssr.mjs:cli]` — Top-level CLI orchestrating `prepareDocs`, client and SSR Vite builds, SSR rendering, stylesheet inlining, impact/performance generation, deployment path binding, and `review-build.json` fingerprinting.
- `[deployment-paths.mjs:deploymentBase]` — Validates and normalizes an absolute trailing-slash base path.
- `[deployment-paths.mjs:deploymentURL]` — Prefixes known documentation routes or root query/hash paths with `base`.
- `[deployment-paths.mjs:deploymentMarkup]` — Rewrites root-relative `href`, `src`, `action`, and `poster` attributes in HTML/template strings.
- `[deployment-paths.mjs:deploymentSource]` — AST-rewrites documentation URLs in TS/JS literals with `MagicString`.
- `[deployment-paths.mjs:deploymentPaths]` — Vite pre-plugin (`en-docs-deployment-paths`) for `apps/docs/src` modules and index HTML.
- `[deployment-paths.mjs:deploymentDocument]` — Rewrites HTML document URLs/fragments via `parse5` and injects `<base href="https://westbrook.github.io${base}">` into `<head>`.
- `[document-styles.mjs:createDocumentStylesInliner]` — `({ outputRoot, base }) => inlineDocumentStyles` validating and inlining `<head>` `<link rel="stylesheet">` tags as `<style>` elements.
- `[document.mjs:injectStickerSheet]` / `[document.mjs:injectWorkflows]` / `[document.mjs:injectThemeReview]` / `[document.mjs:injectAPIReference]` / `[document.mjs:injectAPIExample]` / `[document.mjs:injectShowcase]` / `[document.mjs:injectConversation]` — Offset-based injectors inserting SSR markup and theme CSS into application host tags.
- `[document.mjs:injectReviewBuild]` — Inserts `<meta name="en-review-build" content="...">` before `</head>`.
- `[generate-api-examples.mjs:generateAPIExamples]` — Generates isolated API example HTML pages, index page, selective definition loaders, source modules, and density/inverse theme CSS.
- `[generate-api-reference.mjs:exportsClass]` / `[generate-api-reference.mjs:resolvePublicImport]` — CEM barrel/alias export and `package.json` ESM export target resolvers.
- `[generate-api-reference.mjs:generateAPIReference]` / `[generate-api-reference.mjs:generateCandidateAPIReference]` — Verifies `packages/elements` public graph/metadata and emits API reference/control modules and public JSON assets (or external candidate outputs).
- `[generate-app-icons.mjs:sharp]` — CLI rasterizing SVG app icons into `public/` PNGs via `sharp`.
- `[performance-results.mjs:buildPerformanceResults]` — Builds `showcases/performance-results` into `<outputRoot>/performance` when `base === '/en-reve/'`.
- `[prepare-docs-producer.mjs:stylesheetAssets]` / `[prepare-docs-producer.mjs:prepareDocs]` — Package CSS asset map and full docs artifact producer.
- `[prepare-docs.mjs:stylesheetAssets]` / `[prepare-docs.mjs:preparationInputs]` / `[prepare-docs.mjs:prepareDocs]` / `[prepare-docs.mjs:prepareDocsPlugin]` — Content-hashed, lockfile-guarded cached `prepareDocs` entry point and Vite dev/build plugin (`en-reve-prepare-docs`).
- `[prepare-guides.mjs:prepareGuides]` — Hashes public contract artifacts, copies curated `SKILL.md` guides from `skills/catalog.json`, and writes `public/guides/contract-index.json`.
- `[render-entry.ts:workflowPages]` / `[render-entry.ts:reviewCaseIds]` / `[render-entry.ts:renderShowcase]` / `[render-entry.ts:renderConversation]` / `[render-entry.ts:renderStickerSheet]` / `[render-entry.ts:renderWorkflows]` / `[render-entry.ts:renderThemeReview]` / `[render-entry.ts:renderAPIReference]` / `[render-entry.ts:renderAPIExample]` — SSR rendering entry points for all docs applications.
- `[settings-scenario-pages.mjs:settingsScenarioPages]` / `[settings-scenario-pages.mjs:prepareSettingsScenarios]` — Emits standalone HTML pages for non-`'explore'` settings scenarios.
- `[specimen-sources.mjs:usedImports]` / `[specimen-sources.mjs:inlineSpecimenModules]` / `[specimen-sources.mjs:specimenSources]` — Extracts `// example-start:<id>` blocks, inlines helper modules, and prunes unused TypeScript imports.
- `[web-app.mjs:installableDocument]` / `[web-app.mjs:webAppPlugin]` — Injects PWA manifest, icon, meta, `installed-app.css`, and `viewport-fit=cover` into `<head>`.

## Invariants
- `[api-control-metadata.mjs:deriveAPIControls]` `[api-control-metadata.mjs:buildAPIElementControls]` — Excludes readonly, static, private/protected, `#`-prefixed, and forbidden (`__proto__`, `prototype`, `constructor`) fields; throws on missing example/CEM metadata or unknown `excludedProperties`.
- `[api-example-ownership.mjs:validateComposableChatOwnership]` — Enforces exact schema/profile/feature identity, exact 5 optional color tags (`en-color-picker`, `en-swatch`, `en-tab`, `en-tab-panel`, `en-tabs`), disjoint tag partitioning against canonical definitions, zero TS parse diagnostics, no eager `@en-reve/elements/(define|definitions)/` imports, `Object.freeze` loader export, and exactly one valid `createDeliveryProfile` call.
- `[build-ssr.mjs:cli]` — Installs `@lit-labs/ssr/lib/install-global-dom-shim.js` before importing `render-entry.mjs`, applies `minifyLitTemplates` consistently to SSR and client `@en-reve/*` packages, applies deployment rewriting before computing the `review-build.json` fingerprint, injects `en-review-build` meta tags, and recomputes final transport SHA-256 hashes.
- `[deployment-paths.mjs:deploymentBase]` `[deployment-paths.mjs:deploymentSource]` `[deployment-paths.mjs:deploymentDocument]` — Requires `base` matching `/^\/(?:[a-zA-Z0-9_-]+\/)*$/`, zero TS parse diagnostics, explicit `<head>` start tag, and no pre-existing `<base>` tag.
- `[document-styles.mjs:assertWithin]` `[document-styles.mjs:createDocumentStylesInliner]` `[document.mjs:injectApplication]` — Prevents path escape outside `outputRoot`, rejects `<base href>`, disallowed `<link>` attributes, remote/non-CSS hrefs, `</style` in CSS, and `@import`/`url()` outside `/fonts/theme-references/*.woff2`; `injectApplication` uses offset-based edits to preserve Declarative Shadow DOM bytes.
- `[generate-api-examples.mjs:generateAPIExamples]` `[generate-api-reference.mjs:generateAPIReference]` `[generate-api-reference.mjs:renderAPIReference]` — Stages all API example writes before touching disk, validates `en-*` tags against verified definitions, and requires fresh `packages/elements` metadata, valid type snapshots, and existing built class/define targets.
- `[prepare-docs.mjs:EN_SETUP_CACHE]` `[prepare-docs.mjs:ensure]` `[prepare-docs.mjs:prepareDocsPlugin]` — Disables cache when `EN_SETUP_CACHE='off'`, verifies `schemaVersion === 2` receipt integrity and input/output digests, guards concurrent runs with an exclusive `'wx'` `producer.lock`, aborts with `EN_DOCS_INPUT_CHANGED` on mid-run drift (retrying at most twice in Vite), and enforces `FSWatcher` readiness within 30s.
- `[prepare-guides.mjs:prepareGuides]` `[performance-results.mjs:buildPerformanceResults]` `[specimen-sources.mjs:specimenSources]` `[render-entry.ts:renderWorkflows]` — Validates `skills/catalog.json` (`schemaVersion === 1`, unique `/^en-reve-[a-z-]+$/` names) and clears `public/guides` before regeneration; builds performance results only when `base === '/en-reve/'` with `PERF_REPORT_SOURCE` deleted; enforces paired unique `// example-start:<id>`/`// example-end:<id>` markers and conflict-free named imports; `renderWorkflows` always calls `app.disposeWorkflows()` in `finally`.

## Side Effects
- `[build-ssr.mjs:cli]` — Installs Lit SSR global DOM shim, reads `EN_DOCS_BASE_PATH`/`EN_DOCS_OUTPUT`, runs `prepareDocs()` and Vite client+SSR builds, overwrites rendered HTML in `outputRoot`, writes `evidence/`, SSR receipts, `impact.json`, `review-build.json`, and logs to stdout.
- `[prepare-docs.mjs:ensure]` `[prepare-docs.mjs:prepareDocsPlugin]` `[prepare-docs-producer.mjs:prepareDocs]` — Reads workspace/package files, manages `producer.lock` and `receipt.json` in cache dir, spawns fresh Node child processes for `prepare-docs-producer.mjs`, watches workspace roots via `FSWatcher`, and writes generated `.js`/`.d.ts` modules, minified CSS, review docs, guides, scenarios, and API artifacts.
- `[generate-api-examples.mjs:generateAPIExamples]` `[generate-api-reference.mjs:renderAPIReference]` `[prepare-guides.mjs:prepareGuides]` `[settings-scenario-pages.mjs:prepareSettingsScenarios]` `[generate-app-icons.mjs:sharp]` — Read source/manifest/SVG files, remove/create directories, and write generated HTML, JS, `.d.ts`, JSON, CSS, Markdown, and PNG files.
- `[performance-results.mjs:buildPerformanceResults]` — Spawns `npm run build` in `showcases/performance-results` with inherited stdio.
- `[render-entry.ts:module]` `[render-entry.ts:renderAPIExample]` — Registers all elements via `registerAll()`, conditionally defines `en-virtual-collection-demo`, and dynamically imports generated `*-source.js` modules.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
