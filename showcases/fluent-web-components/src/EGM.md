# Fluent 2 Web Components Showcase Source (`showcases/fluent-web-components/src`)

## Overview
Entry point and `@fluentui/web-components` adapter implementing the shared web-component showcase contract (`../../shared/web-showcase.js`) with HTML template helpers and DOM wiring.

## Interface
- `[ui.js:libraryName]` — Exported string constant `"Fluent 2 Web Components"`.
- `[ui.js:provider]`, `[ui.js:card]`, `[ui.js:button]`, `[ui.js:input]`, `[ui.js:check]`, `[ui.js:toggle]`, `[ui.js:badge]`, `[ui.js:avatar]`, `[ui.js:select]`, `[ui.js:combo]`, `[ui.js:segments]`, `[ui.js:tabs]`, `[ui.js:disclosure]`, `[ui.js:radio]`, `[ui.js:slider]`, `[ui.js:number]`, `[ui.js:color]`, `[ui.js:progress]`, `[ui.js:dialog]`, `[ui.js:drawer]`, `[ui.js:menu]`, `[ui.js:popover]`, `[ui.js:link]` — HTML template helpers emitting `<fluent-*>` elements and native popover/color wrappers.
- `[ui.js:open]`, `[ui.js:close]`, `[ui.js:value]`, `[ui.js:setValue]`, `[ui.js:checked]`, `[ui.js:setProgress]`, `[ui.js:connect]` — Imperative DOM state and event-wiring helpers consumed by `web-showcase.js`.

## Invariants
- `[ui.js:tabs]` Hardcodes `id="brief-tabs"`, tab ids `"tab-${x.id}"`, panel ids `"panel-${x.id}"`, selects index 0, and hides panels with `i > 0`; `[ui.js:connect]` relies on `id="brief-tabs"`, `activetab`, `aria-controls`, and `[id^="panel-"]`.
- `[ui.js:popover]` Generates sequential ids `"help-" + ++pop` to pair trigger `data-popover`/`aria-controls` with `<div popover>`.
- `[ui.js:dialog]` and `[ui.js:drawer]` Assign `id="${id}-dialog"` and close button `data-action="close:${id}"`.
- `[ui.js:select]` Defaults `value` to `options[0]` and `type` to `"dropdown"`.
- `[ui.js:value]` Coerces nullish `e.value` to `""`.

## Side Effects
- `[main.js:define.js]` 28 side-effect imports registering `@fluentui/web-components` custom elements.
- `[main.js:web-showcase.js]` Side-effect import executing `../../shared/web-showcase.js`.
- `[ui.js:setTheme]` Calls `setTheme(webLightTheme)` at module evaluation time; `[ui.js:style.css]` loads `./style.css`.
- `[ui.js:popover]` Increments module-scoped counter `pop`.
- `[ui.js:open]`, `[ui.js:close]`, `[ui.js:setValue]`, `[ui.js:setProgress]` Mutate DOM element state (`show()`, `hide()`, `value`, `max`).
- `[ui.js:connect]` Attaches global `document` listeners (`toggle` capture, `click`, `change`) toggling popovers, `aria-expanded`, and panel `hidden` state.

## Verification
- Run: `npm run build` (from `showcases/fluent-web-components`)
