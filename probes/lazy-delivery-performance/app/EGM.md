# probes/lazy-delivery-performance/app

## Overview
Browser harness modules, performance metrics collector, interactive comparison table script, and variant/comparison definitions for the lazy-delivery performance probe.

## Interface
- Exports `errors`, `census(root)`, `snapshot(component)`, `settle(element)`, and `install(study)` (sets `window.deliveryStudy`) `[metrics.mjs:errors]` `[metrics.mjs:census]` `[metrics.mjs:snapshot]` `[metrics.mjs:settle]` `[metrics.mjs:install]`
- Exports `variants` and `comparisons` arrays across `api`, `date`, `metadata`, and `report` families `[variants.mjs:variants]` `[variants.mjs:comparisons]`
- Exposes `window.deliveryStudy` for `api` family (`{family, policy, requestedMode, actualMode, startup, shellReadyMs, errors, triggerSelector, snapshot, action, preparation, close, cycle}`) `[api.mjs:install]` and `date` family (adds `selection`, `prepare`, `assertPreparationInert`, `abandon`) `[date.mjs:install]`
- Exposes `window.deliveryMetadata = deliveryCatalog` `[metadata.mjs:window.deliveryMetadata]`
- Reads `?mode` (default `'global'`) `[api.mjs:requestedMode]` `[date.mjs:requestedMode]`, `?progress-report` `[metrics.mjs:install]`, and build-time `__POLICY__` `[api.mjs:__POLICY__]` `[date.mjs:__POLICY__]`

## Invariants
- `loader.load(['en-button'])` must not register `en-button` or alter DOM node count, and `loader.ensure(['en-button'])` must register `en-button` `[api.mjs:activate]`
- `prepare()` throws if the shell is already open or `en-calendar` is constructed `[date.mjs:prepare]`
- `assertPreparationInert(phase)` throws if preparation changes registry membership across `scope.registry`/`customElements`/`picker.shadowRoot.customElementRegistry`, alters the active-element focus chain, opens `en-dialog`, or constructs `en-calendar` `[date.mjs:assertPreparationInert]`
- `picker.calendarLoading` is set to `'deferred'` whenever `policy !== 'eager'` `[date.mjs:mount]`
- `report.mjs` sorts empty `data-value` cells after non-empty values and breaks ties by `Number(row.dataset.order)` `[report.mjs:rows]`

## Side Effects
- `metrics.mjs` installs buffered `PerformanceObserver` instances for `longtask` and `layout-shift` on import; `install()` binds `#form` `submit` handler and unhides `#report-return` when `?progress-report` is present `[metrics.mjs:install]`
- `api.mjs` and `date.mjs` create element scopes, mutate `#fields` and `#trigger`, and attach `click`, `focusin`, and `en-change` listeners `[api.mjs:activate]` `[date.mjs:mount]`
- `report.mjs` side-effect imports `@en-reve/elements/define/table.js`, enables `th button` controls, and mutates `tbody` row `hidden` state, DOM ordering, `aria-sort` attributes, and `[role=status]` text `[report.mjs:search]`

## Verification
- Run: `npm run test:probes`
