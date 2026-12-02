# tooling/customization

## Overview
Inventories authored CSS custom properties and `@cssprop` annotations in production TypeScript/CSS, decorates and cross-checks Custom Elements Manifest metadata against token customization contracts, applies explicit reviewed exceptions, and verifies or writes coverage evidence.

## Interface
- `[browser-parts.ts:exposedParts]` — Exported function `exposedParts(host: Element): string[]` returning sorted externally reachable CSS parts across `exportparts` boundaries.
- `[cem.mjs:decorateCustomizationMetadata]` — Exported function `decorateCustomizationMetadata(manifest, contracts)` attaching `x-en-reve-customization` metadata to authored CEM `cssProperties`.
- `[cem.mjs:cemAssociations]` — Exported function `cemAssociations(manifest)` listing CEM CSS-property associations and co-declared `partsAvailableOnComponent`.
- `[reviewed-exceptions.mjs:reviewedExceptions]` — Exported array of explicit missing-element-annotation exceptions.
- `[reviewed-exceptions.mjs:applyReviewedExceptions]` — Exported function `applyReviewedExceptions(findings, exceptions = reviewedExceptions)` returning `{ findings, staleExceptions }`.
- `[source-inventory.mjs:discoverCustomizationSources]` — Exported async function `discoverCustomizationSources(root)` discovering authored `.ts` and `.css` files in `packages/styles/src` and `packages/elements/src`.
- `[source-inventory.mjs:inspectCustomizationSource]` — Exported function `inspectCustomizationSource(file, code)` extracting `references`, `declarations`, `annotations`, `unresolved`, and `dynamicInputs`.
- `[source-inventory.mjs:inspectCustomizationCSS]` — Exported function `inspectCustomizationCSS(file, code)` parsing authored CSS via PostCSS for `var()`/`--token()` references and custom property declarations.
- `[source-inventory.mjs:collectSourceInventory]` — Exported async function `collectSourceInventory(root)` aggregating source inventory across discovered files.
- `[verify.mjs:inspectCoverage]` — Exported function `inspectCoverage({ inventory, contracts, manifest, theme, resetNames, fullDeclarations, editorDescriptor })` returning `{ findings, associations, names }`.
- `[verify.mjs:createCoverageReport]` — Exported async function `createCoverageReport(root = defaultRoot)` building coverage report from `packages/elements/custom-elements.json`.
- `[verify.mjs:createCandidateCoverageReport]` — Exported async function `createCandidateCoverageReport({ root = defaultRoot, bundleRoot })` verifying candidate bundle artifacts and building coverage report from its in-memory manifest.
- `[verify.mjs:coverageMarkdown]` — Exported function `coverageMarkdown(report)` formatting the markdown coverage report.
- `[verify.mjs:main]` — Exported async function `main(args = process.argv.slice(2))` CLI entry point supporting optional `[verify.mjs:--check]`.

## Invariants
- `[reviewed-exceptions.mjs:applyReviewedExceptions]` — Marks a finding reviewed only when `code:cssName` matches an exception with a non-empty `reason` and matching `finding.sources` entry; unmatched exceptions are reported as `staleExceptions`.
- `[source-inventory.mjs:discoverCustomizationSources]` — Excludes `test`/`tests`/`__tests__`/`fixtures`/`test-results`/`playwright-report`/`results`/`generated` directories, `.d.ts` files, and filenames with `test`/`spec`/`fixture`/`config` segments.
- `[source-inventory.mjs:inspectCustomizationSource]` — Throws on TypeScript `parseDiagnostics`; records unknown dynamic expressions in `unresolved` except explicitly handled helper/API files (`values.ts`, `token-values.ts`, `swatch/model.ts`) recorded in `dynamicInputs`.
- `[verify.mjs:inspectCoverage]` — Enforces unique contract names, classification of all references/declarations/annotations, CEM annotation and metadata consistency, zero unresolved expressions, disconnected-hook detection, reset-list and preserved-hook rules, managed token/descriptor alignment, and non-stale registry consumers.
- `[verify.mjs:main]` — Accepts only `--check` (throws usage error otherwise); under `--check` fails if `tooling/customization/evidence/coverage.json` or `coverage.md` is stale; throws if `report.summary.failures > 0`.

## Side Effects
- `[cem.mjs:decorateCustomizationMetadata]` — Mutates `property['x-en-reve-customization']` in place on `manifest`.
- `[verify.mjs:main]` — Reads manifest, built `@en-reve/tokens` dist modules, and production sources; without `--check` creates `tooling/customization/evidence` and writes `coverage.json` and `coverage.md`; writes summary JSON to stdout; on CLI error writes to stderr and sets `process.exitCode = 1`.

## Verification
- Run: `npm run test:tooling`
