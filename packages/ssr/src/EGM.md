# SSR Source

## Overview
Server-side rendering and client hydration runtime for `@en-reve/ssr`, providing per-request Declarative Shadow DOM rendering (`renderToString`, `renderRequest`), static-style and `<textarea>` renderers, buffered DSD projection adapters (breadcrumbs, form children, selection children, optional slots, toast stacks, trees, and `referenceTarget`), worker-isolated scoped SSR (`createScopedRenderer`), hydration manifest/island markup helpers, explicit Node DOM-shim installation, and single-owner client hydration (`createHydrationIsland`).

## Interface
- `[index.ts:renderToString]` / `[index.ts:renderRequest]` / `[index.ts:RenderOptions]` Async Lit SSR entrypoints with per-request DSD adapters.
- `[client.ts:createHydrationIsland]` `HydrationManifest`, `HydrationModule`, `HydrationState`, `HydrationIsland`, and `createHydrationIsland` for single-owner client hydration.
- `[scoped.ts:createScopedRenderer]` `ScopedRenderModule`, `ScopedRenderEntry`, `ScopedRenderRequest`, `ScopedRenderResult`, `ScopedRenderer`, and `createScopedRenderer` for queued, worker-isolated SSR (`[scoped-worker.ts:parentPort]`).
- `[hydration-manifest.ts:validateHydrationManifest]` / `[hydration-manifest.ts:serializeHydrationManifest]` Manifest validation and `<script type="application/json">`-safe serialization.
- `[island-markup.ts:renderIslandMarkup]` Wraps `ScopedRenderResult` for `'shadow'`, `'global'`, or `'template'` delivery.
- `[delivery-identity.ts:snapshotDeliveryIdentity]` Validates and freezes `DeliveryIdentity`.
- `[en-element-renderer.ts:EnElementRenderer]` / `[textarea-renderer.ts:TextareaRenderer]` Lit SSR element renderers for static-style marking and initial `<textarea>` value serialization.
- `[breadcrumbs-adapter.ts:createBreadcrumbsSsrAdapter]` / `[form-children-adapter.ts:createFormChildrenSsrAdapter]` / `[selection-children-adapter.ts:createSelectionChildrenSsrAdapter]` / `[optional-slots-adapter.ts:createOptionalSlotsSsrAdapter]` / `[reference-target-adapter.ts:referenceTargetAdapter]` / `[toast-stack-adapter.ts:createToastStackSsrAdapter]` / `[tree-adapter.ts:createTreeSsrAdapter]` Per-response buffered DSD projection and finalization adapters.
- `[slot-presence-reader.ts:createSlotAssignmentReader]` / `[slot-presence-reader.ts:createSlotPresenceReader]` Flattened DSD slot assignment and presence analysis on `parse5` fragments.
- `[install.ts:@lit-labs/ssr/lib/install-global-dom-shim.js]` Explicit side-effect-only Node DOM-shim installer (no exports).
- Subdirectories:
  - `internal`: [./internal/EGM.md](./internal/EGM.md) - Lit SSR `RenderInfo` cloning, element property restoration, `parse5` AST traversal, and non-overlapping byte-offset edit helpers.

## Invariants
- `[index.ts:renderToString]` Instantiates fresh per-call adapters (no cross-request shared state), sets `deferHydration: false`, and applies element renderers and finalizers in deterministic order (`breadcrumbs -> selection -> forms -> tree -> optionalSlots -> toasts -> references`).
- `[breadcrumbs-adapter.ts:requireRendering]` / `[form-children-adapter.ts:requireRendering]` / `[selection-children-adapter.ts:createSelectionChildrenSsrAdapter]` / `[optional-slots-adapter.ts:createOptionalSlotsSsrAdapter]` / `[reference-target-adapter.ts:referenceTargetAdapter]` / `[toast-stack-adapter.ts:createToastStackSsrAdapter]` / `[tree-adapter.ts:createTreeSsrAdapter]` All adapters are single-use per response, require unique 1-to-1 placeholder marker consumption, forbid pre-authored private hydration attributes, and reject overlapping byte-offset edits.
- `[client.ts:createHydrationIsland]` Enforces validated manifest, single root ownership (`ownedRoots`), `manifest.id` match, matching `ownerDocument`, absence of conflicting registries or pre-upgraded `:defined` descendants, and matching `DeliveryIdentity` / `version` / `tags` on the loaded module.
- `[hydration-manifest.ts:validateHydrationManifest]` / `[hydration-manifest.ts:serializeHydrationManifest]` Validates `id`, `key`, `version`, unique hyphenated `tags`, and optional `delivery`, escaping `<`, U+2028, and U+2029.
- `[island-markup.ts:renderIslandMarkup]` Injects `shadowrootcustomelementregistry` into `<template shadowrootmode>` in descending byte-offset order in `'shadow'` mode to preserve Lit marker bytes.
- `[scoped.ts:createScopedRenderer]` Enforces positive safe-integer `concurrency`, `maxPending`, and `timeoutMs`, `file:` module URLs, structured-cloneable snapshots, and holds the concurrency slot until `worker.terminate()` settles.
- `[slot-presence-reader.ts:createSlotAssignmentReader]` Recognizes only the first `<template shadowrootmode="open|closed">` per host; inert `<template>` contents do not inherit shadow scope.
- `[textarea-renderer.ts:TextareaRenderer.renderShadow]` Escapes `&`, `<`, `>` and prepends `\n` so leading newlines survive HTML parsing.

## Side Effects
- `[install.ts:@lit-labs/ssr/lib/install-global-dom-shim.js]` Installs Lit's Node DOM shim onto `globalThis` at module evaluation time.
- `[client.ts:hydrationSupport]` / `[client.ts:activate]` Dynamically imports `@lit-labs/ssr-client/lit-element-hydrate-support.js`, tracks roots in module-level `ownedRoots` `WeakSet`, clones/replaces DOM, attaches shadow roots, hydrates, registers/upgrades elements, and invokes `module.ready`.
- `[scoped.ts:createScopedRenderer]` / `[scoped-worker.ts:parentPort]` Spawns and terminates Node `Worker` threads (which install SSR DOM shims, register definitions into `customElements`, and render templates), manages timers and `AbortSignal` listeners.
- `[breadcrumbs-adapter.ts:BreadcrumbsRenderer.renderShadow]` / `[form-children-adapter.ts:FormChildrenRenderer.renderShadow]` / `[selection-children-adapter.ts:SelectionChildrenRenderer.renderShadow]` / `[optional-slots-adapter.ts:OptionalSlotsRenderer.renderShadow]` / `[reference-target-adapter.ts:referenceTargetAdapter]` / `[toast-stack-adapter.ts:createToastStackSsrAdapter]` / `[tree-adapter.ts:TreeRenderer.renderShadow]` Generate per-adapter nonces via `globalThis.crypto.randomUUID()` and mutate closure-local state / SSR element instances during deferred finalization.

## Verification
- Run: `npm test -w @en-reve/ssr`
