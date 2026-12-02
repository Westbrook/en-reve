# Performance Scenarios (`showcases/performance/scenarios`)

## Overview
Playwright browser-automation scenarios driving calendar, interactive showcase journey, registry workflow, and startup interaction benchmarks across comparison showcase implementations.

## Interface
- `[calendar.mjs:calendarDOM]` — Async helper `calendarDOM(page)` returning `{total, date, withoutDate}` node and element counts across connected document and open shadow roots.
- `[calendar.mjs:calendarJourney]` — Async helper `calendarJourney(page, {preparation='none', cycles=0}={})` running native date editing, optional `el.preparePicker()`, keyboard calendar cycles, and project form submission.
- `[journey.mjs:version]` — Exported scenario version constant (`4`).
- `[journey.mjs:adapter]` — Returns `{card, role, dialog, dialogScope, click}` locator helpers with vendor-specific branches for `fluent-web-components` and `web-awesome`.
- `[journey.mjs:qualify]` — Async helper validating 16 cards, excluded doc/theme selectors, and Landscape/Portrait layout toggling.
- `[journey.mjs:measuredAction]` — Async helper arming `window.__perf.arm(name, spec)` and awaiting completion.
- `[journey.mjs:journey]` — Async helper running repeated canvas layout, library add/reset, dialog open/close, review submit, and Studio commands dialog interactions.
- `[journey.mjs:scrollFrames]` — Async helper driving a 1500ms rAF scroll sweep and returning `{label, intervals}`.
- `[registry-workflows.mjs:registryScenarioVersion]` — Exported version constant (`'2'`).
- `[registry-workflows.mjs:workflowAction]` — Async helper executing `'settings'`, `'sso'`, or chat workflow interactions on `[data-island="${id}"]`.
- `[registry-workflows.mjs:runRegistryScenario]` — Async helper executing `'activation'`, `'containment'`, `'lifecycle'`, `'ssr'`, or scaling cohort scenarios via `window.registryBench`.
- `[startup.mjs:installStartupProbe]` — Installs an rAF polling loop on `window.__startupProbe` to detect the visible, in-viewport Landscape button inside `#showcase-actions`.
- `[startup.mjs:startupInteraction]` — Awaits `window.__startupProbe?.found`, arms `window.__perf.arm('startup-landscape', ...)`, clicks at observed geometry, and returns timing/geometry metrics.

## Invariants
- `[calendar.mjs:calendarJourney]` Asserts `#project-date` visibility, native `input[type=date]` value `'2026-09-18'` before picker activation, keyboard-selected value `'2026-09-19'`, hidden dialog after selection/Escape, and confirmation text `'Calendar benchmark created locally. Review: 2026-09-19.'`.
- `[journey.mjs:qualify]` Asserts exactly 16 `.showcase-card` elements, 0 `.site-header,.showcase-theme,#scope-gaps` elements, and `[data-layout]` transitions between `'landscape'` and `'portrait'`.
- `[journey.mjs:measuredAction]` Requires `window.__perf.state.actions.at(-1).completed` within 5000ms.
- `[journey.mjs:journey]` Asserts `dialog:modal` count is 0 after closing dialogs; for `spectrum-web-components`, waits until all `sp-overlay` elements have `!overlay.open && overlay.state === 'closed'` plus two rAFs; awaits all finite running `document.getAnimations()`.
- `[registry-workflows.mjs:runRegistryScenario]` Enforces strict activation, island containment, zero post-dispose updates/rows in lifecycle, non-disruptive SSR hydration focus/control preservation, and full active/upgraded row coverage in scaling cohorts.
- `[startup.mjs:startupInteraction]` Requires `window.__startupProbe?.found` within 12000ms, target stability in viewport prior to dispatch, trusted `pointerdown` `composedPath` hit (`window.__startupProbe.targetHit`), and `window.__perf.state.actions.at(-1)?.completed` within 3000ms.

## Side Effects
- `[calendar.mjs:calendarJourney]` Mutates `window.__calendarPreparation` and `window.__calendarTiming`, attaches capturing `keydown` listener on `#project-date`, invokes `el.preparePicker()`, and interacts with DOM controls.
- `[journey.mjs:measuredAction]`, `[journey.mjs:journey]`, `[journey.mjs:scrollFrames]` Arms `window.__perf.arm`, interacts with DOM controls, and mutates window scroll position via `scrollTo`.
- `[registry-workflows.mjs:workflowAction]`, `[registry-workflows.mjs:runRegistryScenario]` Mutates `window.__registryAction`, attaches capturing document `input` listener, records `performance.mark` entries, invokes `window.registryBench` lifecycle methods, and temporarily sets/deletes `window.__registrySSRNodes`, `window.__registrySSRControls`, and `window.__registrySSRFocus`.
- `[startup.mjs:installStartupProbe]`, `[startup.mjs:startupInteraction]` Mutates `window.__startupProbe` and `window.__startupProbeTarget`, schedules `requestAnimationFrame` polling, attaches a one-shot capturing `pointerdown` listener, arms `window.__perf.arm`, and dispatches `page.mouse.click`.

## Verification
- Run: `npm test` (from `showcases/performance`)
