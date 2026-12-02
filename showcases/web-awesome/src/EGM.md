# Web Awesome Showcase Source (`showcases/web-awesome/src`)

## Overview
Entry point and `@awesome.me/webawesome` adapter implementing the shared web-component showcase contract (`../../shared/web-showcase.js`).

## Interface
- `[ui.js:libraryName]` — Exported string constant `"Web Awesome"`.
- `[ui.js:provider]`, `[ui.js:card]`, `[ui.js:button]`, `[ui.js:input]`, `[ui.js:check]`, `[ui.js:toggle]`, `[ui.js:badge]`, `[ui.js:avatar]`, `[ui.js:select]`, `[ui.js:combo]`, `[ui.js:segments]`, `[ui.js:tabs]`, `[ui.js:disclosure]`, `[ui.js:radio]`, `[ui.js:slider]`, `[ui.js:number]`, `[ui.js:color]`, `[ui.js:progress]`, `[ui.js:dialog]`, `[ui.js:drawer]`, `[ui.js:menu]`, `[ui.js:popover]`, `[ui.js:link]` — HTML template helpers emitting `<wa-*>` elements and native `<a>` links.
- `[ui.js:open]`, `[ui.js:close]`, `[ui.js:value]`, `[ui.js:setValue]`, `[ui.js:checked]`, `[ui.js:setProgress]`, `[ui.js:connect]` — Imperative DOM state helpers (`connect` is a no-op).

## Invariants
- `[ui.js:optionValue]` Encodes option values with `esc(encodeURIComponent(value))` because Web Awesome option values cannot contain spaces; `[ui.js:value]` reverses this via `decodeURIComponent(element.value ?? "")` for `wa-select` and `wa-radio-group`.
- `[ui.js:esc]` Escapes HTML special characters (`&`, `<`, `>`, `"`, `'`) in interpolated strings.
- `[ui.js:provider]` Replaces `/<nav aria-label="Current study path">.*?<\/nav>/` with static `<wa-breadcrumb>` markup prior to DOM insertion.
- `[ui.js:select]` Branches on `id === "rating"` to render `<wa-rating max="5">` instead of `<wa-select>`.
- `[ui.js:progress]` and `[ui.js:setProgress]` Normalize progress to percentage `value / max * 100`.
- `[ui.js:tabs]` Sets `active="${items[0].id}"` (requires non-empty `items`).
- `[ui.js:popover]` Generates sequential ids `"help-${++popoverCount}"` pairing `<wa-button>` and `<wa-popover for>`.
- `[ui.js:dialog]` and `[ui.js:drawer]` Assign `id="${id}-dialog"` and close button `data-action="close:${id}"`.

## Side Effects
- `[main.js:web-showcase.js]` Side-effect imports loading `@awesome.me/webawesome/dist/styles/themes/default.css`, registering 28 Web Awesome custom elements, loading `./style.css`, and executing `../../shared/web-showcase.js`.
- `[ui.js:popover]` Increments module-scoped counter `popoverCount`.
- `[ui.js:open]`, `[ui.js:close]`, `[ui.js:setValue]`, `[ui.js:setProgress]` Mutate element `open` and `value` properties.

## Verification
- Run: `npm run build` (from `showcases/web-awesome`)
