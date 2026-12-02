# Showcase Application (`apps/docs/src/showcase`)

## Overview
Implements the interactive 16-card `@en-reve/docs` showcase application (`<en-showcase-app>`), combining local fixture state and Lit templates with live theme preset loading, JSON theme bundle import/export, CSS download, and SSR light-DOM hydration.

## Interface
- `[app.ts:ShowcaseApp]` — Light-DOM `LitElement` subclass owning showcase fixture state, theme/appearance/direction controls, drag-and-drop JSON theme intake, CSS/JSON download, and card interaction handlers (`resets`, `previewCSS`, `data`, `patch`, `href`, `field`, `value`, `valid`, `change`, `setLayout`, `command`, `open`, `close`, `approve`, `createProject`, `invite`, `sendMessage`, `saveAccess`, `copyLink`, `reset`, `render`).
- `[model.ts:people]` — Array of 3 fixture teammate `{ value, label }` entries.
- `[model.ts:activity]` — Fixture bar-chart series (`week` and `month` arrays of `{ label, value }`).
- `[model.ts:commands]` — Array of 3 canvas layout command definitions (`{ action, label, keywords }`).
- `[model.ts:createShowcaseState]` — Factory returning a fresh initial local showcase state object.
- `[model.ts:ShowcaseState]` — Type alias `ReturnType<typeof createShowcaseState>`.
- `[model.ts:CardId]` — Union type of all 16 showcase card identifiers.
- `[model.ts:cardIds]` — Array listing all 16 `CardId` values.
- `[presets.ts:presetItems]` — Re-exported default preset list from `../generated/showcase-items.js`.
- `[presets.ts:loadPreset]` — Async `(id: string) => Promise<{ workspace, title, rationale }>` dynamically loading `../generated/showcase-presets.js` and replaying light/dark review draft edits over catalogue `baseOptions`.
- `[template.ts:showcaseGrid]` — `(app: ShowcaseApp) => TemplateResult` rendering the 4-column, 16-card showcase grid.
- `[template.ts:scopeTemplate]` — `() => TemplateResult` rendering `#scope-gaps`.

## Invariants
- `[app.ts:ShowcaseApp.createRenderRoot]` — Renders into light DOM (`return this`), hydrating once via `@lit-labs/ssr-client` `hydrate()` and removing `data-ssr` when present.
- `[app.ts:ShowcaseApp.intake]` `[app.ts:ShowcaseApp.connect]` `[app.ts:ShowcaseApp.chooseTheme]` — `intake` accepts parsed files only while `this.isConnected && this.build === build`; `connect` applies `?appearance=` only if `isAppearance()` passes and `?theme=` only if listed in `presetItems`, ignoring `loadReviewBuild()` if disconnected or aborted; `chooseTheme` invalidates `intake`, increments `generation`, and discards stale async completions/errors.
- `[app.ts:ShowcaseApp.setLayout]` `[app.ts:ShowcaseApp.command]` `[app.ts:ShowcaseApp.valid]` `[app.ts:ShowcaseApp.invite]` `[app.ts:ShowcaseApp.sendMessage]` — `setLayout` accepts only `'portrait'`, `'landscape'`, or `'reset-canvas'`; `command` awaits `queueMicrotask` + `surface.updateComplete` and runs only while `!event.defaultPrevented && surface.isConnected && !surface.open`; `valid` focuses the first failing `reportValidity()` field; `invite` requires a known `people` entry and rejects duplicates; `sendMessage` rejects whitespace-only messages.
- `[app.ts:ShowcaseApp.render]` `[app.ts:ShowcaseApp.chooseThemeFile]` `[app.ts:ShowcaseApp.downloadCSS]` `[app.ts:ShowcaseApp.downloadTheme]` — Single-mode themes (`workspace && !workspace.pair`) disable the appearance segmented control; file/JSON actions require `this.build` and CSS download requires `this.workspace`.
- `[presets.ts:loadPreset]` — Throws on unknown preset `id` or any edit `type` outside `'context' | 'token' | 'restore'`.
- `[template.ts:card]` `[template.ts:readiness]` `[template.ts:activityCard]` — Wraps each card in `keyed(app.resets.get(id) ?? 0, ...)`; disables `#showcase-approve-trigger` unless all 4 checklist items are checked and `!approved`; coerces activity range to `'month'` only on exact match (else `'week'`).

## Side Effects
- `[main.ts:top-level]` — Loads Lit SSR hydration support, calls `registerAll()` from `@en-reve/elements/catalog.js`, and defines `'en-showcase-app'`.
- `[app.ts:ShowcaseApp.connect]` `[app.ts:ShowcaseApp.updated]` `[app.ts:ShowcaseApp.disconnectedCallback]` — Attaches/refreshes/disconnects `DocumentTheme`, aborts `lifecycle` `AbortController`, reads `location.search`, and fetches `/review-build.json` via `loadReviewBuild()`.
- `[app.ts:ShowcaseApp.downloadCSS]` `[app.ts:ShowcaseApp.downloadTheme]` `[app.ts:ShowcaseApp.chooseThemeFile]` `[app.ts:ShowcaseApp.copyLink]` — Creates Blob object URLs, clicks temporary `<a download>` elements, schedules 10s `URL.revokeObjectURL` timers, clicks `#showcase-theme-file`, and writes to `navigator.clipboard`.
- `[app.ts:ShowcaseApp.open]` `[app.ts:ShowcaseApp.close]` `[app.ts:ShowcaseApp.approve]` `[app.ts:ShowcaseApp.sendMessage]` `[app.ts:ShowcaseApp.reset]` — Mutates overlay `.open`, `#showcase-heading-readiness` `tabIndex`/focus, `#chat-message.value`/focus, and `resets` Map/Signal state.
- `[presets.ts:loadPreset]` `[template.ts:brand]` `[template.ts:project]` — Dynamically imports `../generated/showcase-presets.js`, copies token references on `@en-action`, and calls `event.preventDefault()` on project form submission.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
