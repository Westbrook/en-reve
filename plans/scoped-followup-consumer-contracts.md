# Scoped registry follow-up: public-consumer contracts and Item #6 readiness

This document records the Task #10 public-consumer conformance audit (from [`plans/scoped-registry-followup-kickoffs.md`](scoped-registry-followup-kickoffs.md)) and an actionable readiness assessment for the remaining open Item #6 follow-up tasks (`#1`, `#3`, `#4`, `#5`, `#6`, `#7`, `#8`, `#9`; noting `#2` and `#11` are already closed).

## 1. Base commit and Phase 6 ancestor check

- **Base commit (`git rev-parse HEAD`)**: `f6f7586f9407be986b7b9350babc12d44683b999` (`Prep for easier consumption in external pojects`)
- **Commit depth**: 55 commits in this checkout's git history.
- **Phase 6 seal ancestor check (`220d2dd3`)**: `git merge-base --is-ancestor 220d2dd3 HEAD` returned `fatal: Not a valid object name 220d2dd3`. The historical local `220d2dd3` commit object is not present in this published/squashed GitHub history, though the Phase 6 deliverables (`plans/scoped-registry-phase-6.md`, `plans/scoped-registry-phase-6-results.md`, `packages/elements/src/date-picker-shell.ts`, `packages/elements/src/delivery*.ts`, `probes/consumer-contracts/`) are all present in the working tree at `HEAD`.
- **Frozen archives & boundaries preserved**: No edits to `tooling/metadata/`, `tooling/testing/semantic-types-*-baseline.json`, `showcases/performance/reports/`, `plans/lazy-delivery/evidence/`, `plans/scoped-registry-phase-*.md`, or package versions (`0.1.0`). No runtime behavior was altered, so no 30-sample performance campaign is required.

---

## 2. Exported API conformance matrix

Every public scoped-registry, lazy-loader, activation, delivery-profile, and scoped-SSR symbol was audited against its real TypeScript declaration in source, central documentation ([`packages/elements/SCOPED-REGISTRIES.md`](../packages/elements/SCOPED-REGISTRIES.md) and [`packages/ssr/README.md`](../packages/ssr/README.md)), and packed-consumer type/runtime coverage ([`probes/consumer-contracts/public.types.ts`](../probes/consumer-contracts/public.types.ts), [`probes/consumer-contracts/contracts.spec.ts`](../probes/consumer-contracts/contracts.spec.ts), and [`probes/lazy-delivery/consumer.types.ts`](../probes/lazy-delivery/consumer.types.ts)).

### `@en-reve/elements/element-scope.js` (also re-exported from `@en-reve/elements` main barrel)

| Symbol | Real exported signature / type | Documented | Packed-consumer coverage | Status / gap closed |
| --- | --- | --- | --- | --- |
| `createElementScope` | `(options: ElementScopeOptions) => ElementScope` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `recipes.ts`, `contracts.spec.ts` | Covered. Added subpath-vs-main-barrel import warning and `registry: null` rejection note. |
| `elementScopeCapabilities` | `(document: Document) => ElementScopeCapabilities` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `recipes.ts`, `contracts.spec.ts` | Covered. Documented all three fields (`native`, `importMode`, `dormant`). |
| `ElementScope` | Interface (`document`, `registry`, `mode`, `creationScope`, `register`, `createElement`, `attachShadow`, `initialize`, `get`, `whenDefined`, `upgrade`) | `SCOPED-REGISTRIES.md` | `public.types.ts`, `recipes.ts` | Covered. |
| `ElementScopeOptions` | `{ readonly document: Document; readonly registry?: 'auto' \| 'global' \| CustomElementRegistry }` | `SCOPED-REGISTRIES.md` | `public.types.ts` (added) | Gap closed: now explicitly typed in `public.types.ts` and shown in `SCOPED-REGISTRIES.md`. |
| `ElementScopeCapabilities` | `{ readonly native: boolean; readonly importMode: 'options' \| 'document' \| 'global'; readonly dormant: boolean }` | `SCOPED-REGISTRIES.md` (updated) | `public.types.ts` (fields added) | Gap closed: `.native`, `.importMode`, and `.dormant` documented and type-asserted. |
| `registryCreationScope` | `@internal` `(document: Document, registry: CustomElementRegistry \| null) => Document` | Noted as internal in `SCOPED-REGISTRIES.md` | Intentionally excluded from public consumer tests | Non-public internal helper; consumers must use `scope.creationScope`. |

### `@en-reve/elements/lazy-loader.js` & `@en-reve/elements/lazy.js` (re-exporting `@en-reve/primitives/interactions/registration.js`)

| Symbol | Real exported signature / type | Documented | Packed-consumer coverage | Status / gap closed |
| --- | --- | --- | --- | --- |
| `createDefinitionLoader` | `(registry: ElementRegistry, loaders: DefinitionLoaders) => DefinitionLoader` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `recipes.ts`, `contracts.spec.ts` | Covered. |
| `createDefinitionPreparation` | `(loaders: DefinitionLoaders) => DefinitionPreparation` | `SCOPED-REGISTRIES.md` (added), `plans/lazy-delivery/recipes.md` | `public.types.ts` (added), `probes/lazy-delivery/consumer.types.ts` | Gap closed: documented in `SCOPED-REGISTRIES.md` and covered in `public.types.ts`. |
| `createElementLoader` (`lazy.js`) | `(registry: ElementRegistry) => DefinitionLoader` | `SCOPED-REGISTRIES.md` | `public.types.ts` | Covered. |
| `elementLoaders` (`lazy.js` / `lazy-manifest.js`) | Frozen `Record<LazyElementTag, () => Promise<ElementDefinition>>` | `SCOPED-REGISTRIES.md` (added) | `public.types.ts` (added) | Gap closed: explicitly named in `SCOPED-REGISTRIES.md` and exercised in `public.types.ts`. |
| `LazyElementTag` (`lazy.js` / `lazy-manifest.js`) | `keyof typeof elementLoaders` | `SCOPED-REGISTRIES.md` (added) | `public.types.ts` (added) | Gap closed. |
| `DefinitionLoadError` | `class extends Error { readonly stage: DefinitionLoadStage; readonly tags: readonly string[] }` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `contracts.spec.ts` | Covered. |
| `DefinitionLoadStage` | `'lookup' \| 'load' \| 'registration'` | `SCOPED-REGISTRIES.md` (updated) | `public.types.ts` (added) | Gap closed. |
| `DefinitionLoadOptions` | `{ retry?: boolean }` (no `signal` option) | `SCOPED-REGISTRIES.md` (updated) | `public.types.ts` (added + `@ts-expect-error` for `signal`) | Gap closed. |
| `DefinitionLoaders`, `DefinitionLoader`, `DefinitionPreparation` | Interfaces/types for allowlist manifest, loader, and registry-free preparation | `SCOPED-REGISTRIES.md` (updated) | `public.types.ts` (updated) | Gap closed. |

### `@en-reve/elements/activation.js`

| Symbol | Real exported signature / type | Documented | Packed-consumer coverage | Status / gap closed |
| --- | --- | --- | --- | --- |
| `createElementActivation` | `(options: ElementActivationOptions) => ElementActivation` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `recipes.ts`, `contracts.spec.ts` | Covered. |
| `ElementActivationOptions` | `{ scope, loaders, tags, root, policy: 'group' \| 'dormant', shadowRoots?, template?, ready }` | `SCOPED-REGISTRIES.md` (updated for `shadowRoots`) | `public.types.ts` (updated), `recipes.ts` | Gap closed: `shadowRoots` option explicitly documented and typed. |
| `ElementActivation` | `{ readonly state, readonly error, load, activate, cancel, dispose }` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `contracts.spec.ts` | Covered. |
| `ElementActivationState` | `'dormant' \| 'loading' \| 'activating' \| 'ready' \| 'canceled' \| 'error' \| 'disposed'` | `SCOPED-REGISTRIES.md` | `public.types.ts`, `contracts.spec.ts` | Covered. |

### `@en-reve/elements/delivery*.js` & `@en-reve/elements/date-picker-shell.js`

| Symbol | Real exported signature / type | Documented | Packed-consumer coverage | Status / gap closed |
| --- | --- | --- | --- | --- |
| `createDeliveryProfile`, `prepareDelivery`, `validateDeliveryIdentity`, `assertDeliveryIdentity`, `DeliveryError`, `Delivery*` types | `packages/elements/src/delivery.ts` | `SCOPED-REGISTRIES.md` (summary added), `plans/lazy-delivery/recipes.md` | `probes/lazy-delivery/consumer.types.ts`, `probes/lazy-delivery/contract.test.mjs` | Gap closed in central docs: cross-referenced in `SCOPED-REGISTRIES.md`. |
| `selectDeliveryProfile`, `ElementDeliveryProfileId` | `(id?: 'en-reve/eager' \| 'en-reve/date-picker-single-deferred') => DeliveryProfile` | `SCOPED-REGISTRIES.md` (added), `plans/lazy-delivery/recipes.md` | `probes/lazy-delivery/consumer.types.ts` | Gap closed in central docs. |
| `datePickerSingleDeferredProfile` | Selective `DeliveryProfile` for `en-date-picker` | `SCOPED-REGISTRIES.md` (added), `plans/lazy-delivery/recipes.md` | `probes/lazy-delivery/consumer.types.ts` | Gap closed in central docs. |
| `datePickerShellDefinition` | `ElementDefinition` (`en-date-picker`, same constructor, deps: dialog/button/icon) | `SCOPED-REGISTRIES.md` (added), `date-picker/README.md` | `probes/lazy-delivery/` | Gap closed in central docs. |
| `deliveryCatalog` | Inert `DeliveryCatalog` assessment metadata | `SCOPED-REGISTRIES.md` (added), `plans/lazy-delivery/recipes.md` | `probes/lazy-delivery/consumer.types.ts` | Gap closed in central docs. |

### `@en-reve/ssr/scoped.js` & `@en-reve/ssr/client.js`

| Symbol | Real exported signature / type | Documented | Packed-consumer coverage | Status / gap closed |
| --- | --- | --- | --- | --- |
| `createScopedRenderer` | `(entries, options?) => ScopedRenderer` | `packages/ssr/README.md`, `SCOPED-REGISTRIES.md` (summary added) | `public.types.ts`, `prepare.mjs` | Covered. |
| `renderIslandMarkup` | `(result: ScopedRenderResult, id: string, delivery?: 'shadow' \| 'global' \| 'template') => { html; manifest }` | `packages/ssr/README.md`, `SCOPED-REGISTRIES.md` | `public.types.ts`, `prepare.mjs` | Covered. |
| `serializeHydrationManifest` | `(manifest: HydrationManifest) => string` | `packages/ssr/README.md` | `public.types.ts`, `prepare.mjs` | Covered. |
| `ScopedRenderer`, `ScopedRenderModule`, `ScopedRenderEntry`, `ScopedRenderRequest`, `ScopedRenderResult`, `HydrationManifest` | `packages/ssr/src/scoped.ts`, `hydration-manifest.ts` | `packages/ssr/README.md` | `public.types.ts` (added `ScopedRenderEntry`, `ScopedRenderRequest`, `ScopedRenderResult`), `probes/lazy-delivery/consumer.types.ts` | Gap closed: all 6 types now explicitly exercised in `public.types.ts`. |
| `createHydrationIsland`, `HydrationIsland`, `HydrationModule`, `HydrationState` | `packages/ssr/src/client.ts` | `packages/ssr/README.md`, `SCOPED-REGISTRIES.md` (summary added) | `public.types.ts` (including `@ts-expect-error` for `island.cancel()`), `ssr-entry.ts`, `contracts.spec.ts` | Covered. |

---

## 3. Platform, SSR, framework, manual-AT boundaries, and eager rollback

1. **Node association is immutable on move**: Moving an already-created global node into a scoped container or shadow root does **not** reassign its `customElementRegistry`. Always construct through `scope.createElement()`, `scope.creationScope`, or explicit `{customElementRegistry}` options from the start.
2. **No global lookup fallback inside native scopes**: A tag registered only in `window.customElements` never resolves inside a native scoped registry. Hard dependency closures must be registered in the target scope before calling synchronous methods (e.g., `en-toast-region.notify()`).
3. **`define()` upgrades all matching associated nodes**: Calling `scope.register()` or `ensure()` upgrades every connected node associated with that registry. In global fallback (`scope.mode === 'global'`), defining a tag upgrades every matching global node across the document.
4. **Native-only vs. global fallback guarantees**: Incompatible-version coexistence (two constructors for the same tag) and independently dormant connected trees (`{customElementRegistry: null}`) are **native-only**. Fallback browsers must keep optional markup inside inert `<template>` elements until activation.
5. **Definition availability ≠ interaction readiness**: `whenDefined()` and `ensure()` resolve when definitions are registered, not when components have rendered, laid out, or become focusable. Always await `updateComplete` and the application's `ready(root, signal)` contract before moving focus.
6. **SSR build-time vs. request-time & pre-upgrade input identity**:
   - Ordinary `renderToString()` / `renderRequest()` runs process-global (suitable for static build-time SSR or single-definition servers). `createScopedRenderer()` spawns isolated Node workers per request (real server startup cost; not a pooled throughput claim).
   - Load `@en-reve/ssr/client.js` (or `@lit-labs/ssr-client/lit-element-hydrate-support.js`) **before** evaluating any `LitElement` subclass.
   - Pre-upgrade shadow-tree native inputs preserve node identity, user draft, focus, and selection through hydration, but do **not** submit to an outer form until `ElementInternals` attaches on upgrade. Do not claim no-JS form submission for shadow-tree custom controls.
7. **Framework mount caveats**: Mounting React, Vue, or Svelte under a scoped container does **not** establish scoped registry ownership because ordinary `document.createElement()` creates globally associated nodes. Use a renderer's documented creation-scope/factory hook, pass already-created scoped nodes, or opt into `registry: 'global'`.
8. **Eager rollback route**: Because custom element definitions cannot be unregistered in place and browsers may cache failed module fetches, every deferred consumer must maintain an explicit fresh-page eager rollback path (canonical `scope.register([canonicalDefinition])`, `@en-reve/elements/define/<name>.js`, or a query/flag such as `?eager` in `probes/consumer-contracts/entry.ts`). Essential native controls and status live regions stay outside deferred boundaries.
9. **Automated engine runs vs. retail/manual AT coverage**: Passing Chromium/Firefox/WebKit Playwright suites (such as `probes/consumer-contracts/contracts.spec.ts`) is automated desktop implementation evidence only. It does **not** certify retail Safari/mobile behavior, physical IME/autofill/BFCache, or manual VoiceOver/TalkBack/NVDA screen-reader acceptance.

---

## 4. Verification run for Task #10

- `tooling/test-pipeline/with-toolchain.sh node tooling/test-pipeline/consumer-types.mjs` — **PASSED** (exit 0, zero TypeScript errors across `probes/*/consumer.types.ts` and `tooling/css-authoring/consumer.types.ts`).
- `tooling/test-pipeline/with-toolchain.sh node node_modules/typescript/bin/tsc --ignoreConfig --strict --noEmit --target ES2022 --module NodeNext --moduleResolution NodeNext --skipLibCheck probes/consumer-contracts/public.types.ts` — **PASSED** (exit 0, zero TypeScript errors including all `@ts-expect-error` negative assertions).
- **Files updated**:
  - [`packages/elements/SCOPED-REGISTRIES.md`](../packages/elements/SCOPED-REGISTRIES.md)
  - [`probes/consumer-contracts/public.types.ts`](../probes/consumer-contracts/public.types.ts)
  - [`plans/scoped-followup-consumer-contracts.md`](scoped-followup-consumer-contracts.md) (this file)

---

## 5. Actionable readiness audit for remaining open Item #6 tasks

*(Tasks **#2** [`scoped-followup-date-cost.md`](scoped-followup-date-cost.md) and **#11** [`scoped-followup-integration-gates.md`](scoped-followup-integration-gates.md) are already closed. Task **#10** is closed by this document and the updates above.)*

| Task | Current Repo State | Readiness | Concrete Next Steps & Coordination Notes |
| --- | --- | --- | --- |
| **#1. Real-consumer adoption** (`scoped-followup-consumer`) | No `plans/scoped-followup-consumer.md` yet. Existing `en-date-picker` routes in `apps/docs/src/` include `showcase/template.ts`, `multi-step-demo.ts`, `theme-proof-demo.ts`, and `calendar-demo.ts`. | **Ready to start** | 1. Audit one real single-date route (e.g., `multi-step-demo.ts` or `showcase/template.ts`) for present imports, registry ownership, SSR/hydration, and optionality of the calendar popup. 2. Implement the minimal opt-in pilot comparing eager vs. `calendar-loading="deferred"` (eager code) vs. `datePickerShellDefinition`, keeping essential native editing eager and adding local timestamp/count-only instrumentation. 3. Coordinate fixture selection with Task #7; deliver `plans/scoped-followup-consumer.md` + 30-sample timing & retention evidence if promoting runtime changes. |
| **#3. Date retention policies** (`scoped-followup-date-retention`) | No `plans/scoped-followup-date-retention.md` yet. Task #2 (`scoped-followup-date-cost.md`) closed with "retain current runtime", so Task #3 is unblocked from Task #2 runtime churn. | **Ready to start** | 1. Build an isolated fixture comparing connected-after-first-use vs. detached-after-close vs. recreated-after-close calendars on 1-field and many-field workloads. 2. Predeclare acceptance thresholds before running; measure connected/inert/detached nodes separately plus heap/listeners and repeat-open latency. 3. Keep range eager and never evict focused/editing/active-gesture state; conclude with retain-current or one opt-in proposal in `plans/scoped-followup-date-retention.md`. |
| **#4. Optional color tools** (`scoped-followup-color-tools`) | **Substantially investigated under lazy-delivery**: [`plans/lazy-delivery/color-popup.md`](lazy-delivery/color-popup.md) + [`measured-rejections.md`](lazy-delivery/measured-rejections.md) already rejected the composable-chat application color popup (saved 9.61% < 10% startup gate). `probes/lazy-delivery-color/` exists. `en-color-field` remains native-picker with user activation; `en-color-picker` retains hard `en-color-plane` dep. | **Ready for bounded closeout / audit** | 1. Audit whether any component-internal plane/wheel boundary inside `en-color-picker` (`definitions/color-picker.ts`) justifies a separate opt-in beyond the already-rejected application color-popup candidate. 2. If no worthwhile boundary exists without breaking sRGB/Display-P3/hue/transaction contracts, write `plans/scoped-followup-color-tools.md` recording the audited no-go and linking the preserved `plans/lazy-delivery/measured-rejections.md` evidence (no new 30-sample campaign needed for a no-change conclusion). |
| **#5. Editor / media auxiliary UI** (`scoped-followup-auxiliary-ui`) | **Substantially investigated under lazy-delivery**: [`plans/lazy-delivery/editor.md`](lazy-delivery/editor.md) + [`measured-rejections.md`](lazy-delivery/measured-rejections.md) rejected both media gallery body (+804/+875 B > +512 B ceiling) and contextual toolbar (+6,642 B > +4,096 B ceiling; +1 entry request). `probes/lazy-delivery-editor/` exists. | **Ready for bounded closeout / audit** | 1. Inventory any remaining unexamined editor/media auxiliary surface (e.g., optional editor extensions/popups not covered by contextual toolbar or media gallery). 2. Given both primary candidates already failed predeclared byte/request gates, either document a justified no-go in `plans/scoped-followup-auxiliary-ui.md` referencing `plans/lazy-delivery/measured-rejections.md`, or isolate one genuinely disjoint optional surface with predeclared budgets. |
| **#6. Inactive panels / collections** (`scoped-followup-panels-collections`) | **Substantially investigated under lazy-delivery**: [`plans/lazy-delivery/range-content.md`](lazy-delivery/range-content.md), [`measured-rejections.md`](lazy-delivery/measured-rejections.md), and `delivery-catalog.ts` already rejected authored-body omission, pagination chooser (+1 entry / +2 settled requests), and `en-data-table` inactive pager. `probes/lazy-delivery-families/` and `probes/lazy-delivery-pagination/` exist. | **Ready for bounded closeout / audit** | 1. Consolidate the feasibility matrix for `en-tabs`, `en-accordion`, `en-table`/`en-data-table`, `en-tree`, `en-carousel`, and `en-activity-feed` covering find-in-page, hash navigation, printing, a11y tree, no-JS/SSR, and existing virtual-table AT feedback as an explicit constraint. 2. Record the documented no-go (or single bounded generated-control pilot if any remains) in `plans/scoped-followup-panels-collections.md`. |
| **#7. Physical-device & date-input coverage** (`scoped-followup-date-input-coverage`) | No `plans/scoped-followup-date-input-coverage.md` yet. Requires physical mobile/OS/AT manual verification that cannot be inferred from Playwright. | **Ready for fixture prep; manual execution requires human + physical devices** | 1. Build reproducible fixtures comparing native `<input type="date">`, eager `en-date-picker`, and deferred single-date `en-date-picker` across pre-hydration editing, autofill, BFCache vs. reload vs. Back navigation, and failed-load recovery (with visible build IDs and local-only receipts). 2. Run automated supporting checks in Playwright, then publish a one-at-a-time manual checklist for physical iOS/Android + VoiceOver/TalkBack review, leaving unperformed cells explicitly labeled unreported. |
| **#8. Deferred range feasibility** (`scoped-followup-range-feasibility`) | **Stage D decision already recorded**: [`plans/lazy-delivery/range-content.md`](lazy-delivery/range-content.md) explicitly concludes range remains **essential-eager** under current markup/API because endpoint inputs and draft state live inside the modal calendar, and specifies the full 11-concern ownership contract required to reopen range. | **Ready for closeout (no-go) or separate new-API design** | 1. Either formalize the no-go closeout in `plans/scoped-followup-range-feasibility.md` citing `plans/lazy-delivery/range-content.md` and `packages/elements/src/date-picker/element.ts`, OR (if reopening) design a separate explicit endpoint-composition shell that owns accepted pair `A`, draft pair `D`, reset baseline `B`, and `EditingController` endpoints outside the calendar. Do not flip `calendar-loading="deferred"` on range mode. |
| **#9. Registry & activation diagnostics** (`scoped-followup-registry-diagnostics`) | **Implementation already exists in `probes/registry-diagnostics/`**: pull-based `createRegistryDiagnostic` observer (`WeakRef`-backed, bounded inputs, redacted errors), `build.mjs` tree-shake exclusion proof (`disabled.ts`), `qualify.mjs`, and multi-browser `check.mjs`/`review-check.mjs` runners are already in place. Missing only the formal `plans/scoped-followup-registry-diagnostics.md` plan/handoff document. | **Nearly complete — needs qualification run & plan write-up** | 1. Run `probes/registry-diagnostics/qualify.mjs` (or `npm run test:probes` scoped to `registry-diagnostics`) with a fresh `EN_DIAGNOSTICS_OUT` to confirm clean-tree build proof, disabled-bundle exclusion, and Chromium/Firefox/WebKit conformance on current `HEAD`. 2. Record API choices, exact versions, build/static-import proof, overhead/disposal checks, and privacy boundaries in `plans/scoped-followup-registry-diagnostics.md`. |
