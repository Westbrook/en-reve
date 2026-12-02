# En Reve Showcase Source (`showcases/en-reve/src`)

## Overview
Native En Reve comparison showcase implemented with Lit (`ShowcaseApp`), explicit `@en-reve/elements/define/*.js` element registration, transactional `en-change` consumption helpers, a 16-card fixture model, and guarded token-reference clipboard copying.

## Interface
- `[app.ts:ShowcaseApp]` — Exported `LitElement` subclass exposing `resets`, `data`, `patch()`, `href()`, `createRenderRoot()`, `field()`, `value()`, `valid()`, `change()`, `setLayout()`, `command()`, `open()`, `close()`, `approve()`, `createProject()`, `invite()`, `sendMessage()`, `saveAccess()`, `copyLink()`, `reset()`, and `render()`.
- `[change-consumption.ts:acceptValueChange]` — Exported transactional helper `acceptValueChange<T>(event, decide)` to synchronously cancel and override `host.value`.
- `[change-consumption.ts:afterAcceptedChange]` — Exported helper `afterAcceptedChange<Host, T>(event, read, observe)` to observe accepted `en-change` commits after microtask settlement.
- `[main.js:customElements.define]` — Entrypoint module registering `'en-showcase-app'` and mounting it into `#root`.
- `[model.ts:people]`, `[model.ts:activity]`, `[model.ts:commands]`, `[model.ts:createShowcaseState]`, `[model.ts:ShowcaseState]`, `[model.ts:CardId]`, `[model.ts:cardIds]` — Showcase fixture data, state factory, and 16-card identifier types.
- `[template.ts:showcaseGrid]`, `[template.ts:scopeTemplate]` — Lit templates rendering the 4-column, 16-card showcase grid and `#scope-gaps` audit section.
- `[token-copy.ts:copyTokenReference]` — Exported event handler copying `--en-*` CSS token references with in-flight deduplication and live status announcements.

## Invariants
- `[app.ts:ShowcaseApp.createRenderRoot]` Renders into light DOM (`return this`) so `this.querySelector` targets element IDs directly.
- `[app.ts:ShowcaseApp.setLayout]` Accepts only `'portrait'`, `'landscape'`, or `'reset-canvas'` (mapped to `'portrait'`); other values are ignored.
- `[app.ts:ShowcaseApp.command]` Runs the layout action in a microtask after `surface.updateComplete` only when `!event.defaultPrevented && surface.isConnected && !surface.open`.
- `[app.ts:ShowcaseApp.valid]` Short-circuits on the first field failing `reportValidity()`, focuses it, and returns `false`.
- `[app.ts:ShowcaseApp.invite]` Requires `team-person` to match an entry in `people` and rejects teammates already in `this.data.members`; `[app.ts:ShowcaseApp.sendMessage]` requires non-empty trimmed `chat-message`.
- `[app.ts:ShowcaseApp.reset]` Resets only the state keys mapped to the given `CardId` from a fresh `createShowcaseState()`, increments `this.resets` for keyed remounting (`[template.ts:card]`), and increments `this.revision`.
- `[change-consumption.ts:source]` Accepts only cancelable `'en-change'` events where `composedPath()[0] === event.currentTarget`, ignoring bubbling events from nested controls.
- `[change-consumption.ts:acceptValueChange]` Skips prevented events, calls `event.preventDefault()` synchronously, and writes `host.value = accepted` only when `decide(proposed) !== undefined`.
- `[change-consumption.ts:afterAcceptedChange]` Verifies `!event.defaultPrevented` and `Object.is(read(host), proposed)` both synchronously and in `queueMicrotask` alongside `host.isConnected` before invoking `observe`.
- `[template.ts:readiness]` Disables `#showcase-approve-trigger` unless all 4 checklist items are true (`count === 4`) and `!app.data.approved`; toggling any item resets `approved` to `false`.
- `[token-copy.ts:copyTokenReference]` Rejects prevented events, missing `[data-token-sample]`/`[role="status"]`, disconnected/disabled swatches, and tokens failing `/^--en-[A-Za-z0-9_-]+$/u`; deduplicates in-flight copies per group via `operations` `WeakMap` and commits final state only if the operation remains current and connected.

## Side Effects
- `[main.js:import]` Top-level side-effect imports of 38 `@en-reve/elements/define/*.js` modules, `./theme.css`, `./base.css`, `./styles.css`, and `../../shared/progress.js`.
- `[main.js:customElements.define]` Registers `'en-showcase-app'` in global `customElements` and appends `<en-showcase-app>` to `#root`.
- `[app.ts:ShowcaseApp.open]`, `[app.ts:ShowcaseApp.close]`, `[app.ts:ShowcaseApp.approve]`, `[app.ts:ShowcaseApp.valid]`, `[app.ts:ShowcaseApp.invite]`, `[app.ts:ShowcaseApp.sendMessage]` Mutate overlay `.open`, focus/validity/value on DOM fields, and `#showcase-heading-readiness` `tabIndex`.
- `[app.ts:ShowcaseApp.href]` Reads `location.pathname`; `[app.ts:ShowcaseApp.copyLink]` writes `location.href` to `navigator.clipboard.writeText`.
- `[change-consumption.ts:acceptValueChange]`, `[change-consumption.ts:afterAcceptedChange]` Calls `event.preventDefault()`, mutates `host.value`, and schedules `queueMicrotask`.
- `[token-copy.ts:copyTokenReference]` Mutates module-level `operations` `WeakMap`, calls `navigator.clipboard.writeText`, schedules `requestAnimationFrame`/`setTimeout`, and mutates `status.textContent`, `group.dataset.copyState`, and `aria-busy`.

## Verification
- Run: `npm run build` (from `showcases/en-reve`)
