# API Example Host (`apps/docs/src/api-example`)

## Overview
Implements the standalone and iframe-embedded API example host application (`en-api-example-app`), its same-origin `postMessage` configuration protocol, build-derived scalar control validation/readback helpers, and client entry scripts.

## Interface
- `[app.ts:createAPIExampleApp]` — `(caseId: string, exampleSource?: string) => typeof APIExampleApp` factory returning a `LitElement` subclass with `activate()`, `connectedCallback()`, `disconnectedCallback()`, and `render()`.
- `[controls.ts:APIControlValue]` — Scalar control value union `string | number | boolean`.
- `[controls.ts:APIControlDescriptor]` — Scalar control metadata contract (`property`, `attribute`, `kind`, optional `options`, `optional`, `description`).
- `[controls.ts:APIControlTarget]` — Authored specimen control target contract (`id`, `caseId`, `tagName`, `selector`, `title`).
- `[controls.ts:APIElementControls]` — Grouped control definition (`target`, `controls`, `excluded`).
- `[controls.ts:APIControlOperation]` — Control write request (`revision`, `property`, `value`).
- `[controls.ts:APIControlReadback]` — Discriminated union `{ defined: false } | { defined: true; value: APIControlValue }`.
- `[controls.ts:APIControlsSnapshot]` — Control state snapshot (`targetId`, `available`, `values`, `message`).
- `[controls.ts:isControlValue]` — Type guard validating strings, booleans, and finite numbers.
- `[controls.ts:acceptsControlValue]` — Type guard validating a value against an `APIControlDescriptor`.
- `[controls.ts:isControlOperation]` — Type guard validating `APIControlOperation` payloads.
- `[controls.ts:readControls]` — `(element, controls) => Record<string, APIControlReadback>` allowlisted property reader.
- `[protocol.ts:API_EXAMPLE_VERSION]` — Protocol version constant (`1`).
- `[protocol.ts:ExampleMode]` — Mode union `'auto' | 'light' | 'dark'`.
- `[protocol.ts:ExampleDensity]` — Density union `'compact' | 'comfortable' | 'spacious'`.
- `[protocol.ts:ExampleConfiguration]` — `'en-api-example-configure'` `postMessage` payload contract.
- `[protocol.ts:isRecord]` — Type guard for non-null, non-array objects.
- `[protocol.ts:isConfiguration]` — Type guard validating `ExampleConfiguration` payloads.

## Invariants
- `[app.ts:createAPIExampleApp]` — Throws `Error` if `caseId` is absent from `specimens`; HTML-escapes `&`, `<`, and `>` in `exampleSource` before `staticHtml`/`unsafeStatic` interpolation.
- `[app.ts:APIExampleApp.paintTheme]` `[app.ts:APIExampleApp.applyTheme]` — Monotonically increments `themeRequest` and discards stale async theme paints if `themeRequest`, `themeWorkspace`, `isConnected`, or `ownerDocument` changed.
- `[app.ts:APIExampleApp.connect]` `[app.ts:APIExampleApp.configure]` — Accepts window `message` events only from `view.parent` with matching `view.location.origin`, `API_EXAMPLE_VERSION`, and `caseId`; configuration messages must also pass `isConfiguration` and match `documentId`; serializes `configure()` in arrival order via `configurationQueue`, ignores `requestId <= latestRequest` or mismatched `componentTag`/`caseId`/`targetId`, and applies `message.control` only when `control.revision > appliedControlRevision` and `acceptsControlValue` passes without synthesizing `en-change`.
- `[app.ts:APIExampleApp.target]` — Resolves `controlTarget` only when `querySelectorAll(definition.target.selector)` inside `[data-specimen]` matches exactly one element with `localName === definition.target.tagName`; retains the captured node until reset.
- `[app.ts:APIExampleApp.reviewAppearanceChanged]` `[app.ts:APIExampleApp.reviewDensityChanged]` `[app.ts:APIExampleApp.resetReview]` — Guarded by `standalone`, `isConnected`, and enum/non-defaultPrevented checks.
- `[controls.ts:isControlValue]` `[controls.ts:isControlOperation]` `[protocol.ts:isConfiguration]` — Reject `NaN`/non-finite numbers, require positive safe-integer `revision`/`requestId` and non-negative safe-integer `resetRevision`, and enforce `version === 1` and valid `mode`/`density` enums.
- `[index.ts:flagged]` `[main.ts:exampleDefinitions]` — Propagates `?progress-report` only to same-origin anchor links; `main.ts` throws if `exampleDefinitions[caseId]` or `en-api-example-app` host is missing.

## Side Effects
- `[app.ts:APIExampleApp.createRenderRoot]` `[app.ts:APIExampleApp.activate]` — Hydrates light-DOM SSR output via `hydrate()`, removes `data-ssr`, and toggles `data-example-standalone` and `data-example-progress-report` on `document.documentElement`.
- `[app.ts:APIExampleApp.paintTheme]` `[app.ts:APIExampleApp.applyTheme]` `[app.ts:APIExampleApp.highlightCode]` `[app.ts:APIExampleApp.copyCode]` — Dynamically imports `document-theme.js`, `presets.js`, and `microlighter`, attaches `DocumentTheme` stylesheets, runs `highlightAll()`, and writes `exampleSource` to `navigator.clipboard`.
- `[app.ts:APIExampleApp.connect]` `[app.ts:APIExampleApp.disconnectedCallback]` `[app.ts:APIExampleApp.configure]` `[app.ts:APIExampleApp.post]` — Writes `dataset.enApiExampleDocument` (`crypto.randomUUID()`), registers/aborts `window` `'message'` and host `'en-change'` listeners, mutates `documentElement.dataset` and target element properties, sets `dataset.exampleReady = 'true'`, and posts `postMessage` frames to `view.parent`.
- `[index.ts:progress-report]` `[main.ts:startup]` — Unhides `.progress-return` and rewrites same-origin links when `?progress-report` is set; `main.ts` prepends `.api-example-navigation` when top-level, dynamically imports definitions, registers `en-api-example-app`, activates it, and reports errors to `document.body`, `view.parent`, and `console.error`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
