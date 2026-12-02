# probes/date-picker-performance/app

## Overview
Browser harness for the date-picker performance probe that mounts an `en-date-picker` under eager, intent, route, or deferred loading policies and exposes DOM, resource, and timing instrumentation on `window.study`.

## Interface
- Re-exports `datePickerDefinition` as `definition` `[eager.mjs:definition]`
- Re-exports `datePickerShellDefinition` as `definition` `[lazy.mjs:definition]`
- Exposes `window.study` with `{picker, records, scope, policy, mode, shellReady, errors, snapshot, settle, action, accepted, preparation, open, close, cycle}` `[boot.mjs:window.study]`
- Reads URL query parameters `?mode=global` and `?progress-report` `[boot.mjs:params]` and build-time policy constant `__POLICY__` (`'eager'`, `'intent'`, `'route'`) `[boot.mjs:__POLICY__]`

## Invariants
- Sets `picker.calendarLoading = 'deferred'` whenever `policy !== 'eager'` `[boot.mjs:mount]`
- Resolves `window.study.action` only when a `focusin` event inside `picker.shadowRoot` has an `en-calendar` element in its `composedPath()`, then measures `nextFrameMs` on `requestAnimationFrame` `[boot.mjs:observe]`
- `settle(el)` executes 3 passes awaiting `updateComplete` across `el` and all nested shadow roots `[boot.mjs:settle]`

## Side Effects
- Registers `definition` on `scope` (global `customElements` or auto scoped registry) and appends `en-date-picker` to `#fields` `[boot.mjs:scope]`
- Installs buffered `PerformanceObserver` instances for `longtask` and `layout-shift` when supported `[boot.mjs:observations]`
- Attaches `click`, `focusin`, `pointerenter`, `en-change`, and `#form` `submit` listeners, invokes `prepare()` eagerly for `policy === 'route'` or on trigger `focusin`/`pointerenter` for `policy === 'intent'`, and unhides `#report-return` when `?progress-report` is present `[boot.mjs:prepare]`

## Verification
- Run: `npm run test:probes`
