# Spectrum Web Components Showcase Source (`showcases/spectrum-web-components/src`)

## Overview
Entry point and Spectrum Web Components (Gen2 `@adobe/spectrum-wc` + Gen1 `@spectrum-web-components`) adapter implementing the shared web-component showcase contract (`../../shared/web-showcase.js`).

## Interface
- `[ui.js:libraryName]` — Exported string constant `"Spectrum WC Gen2 + Gen1 controls"`.
- `[ui.js:provider]`, `[ui.js:card]`, `[ui.js:button]`, `[ui.js:input]`, `[ui.js:check]`, `[ui.js:toggle]`, `[ui.js:badge]`, `[ui.js:avatar]`, `[ui.js:select]`, `[ui.js:combo]`, `[ui.js:segments]`, `[ui.js:tabs]`, `[ui.js:disclosure]`, `[ui.js:radio]`, `[ui.js:slider]`, `[ui.js:number]`, `[ui.js:color]`, `[ui.js:progress]`, `[ui.js:dialog]`, `[ui.js:drawer]`, `[ui.js:menu]`, `[ui.js:popover]`, `[ui.js:link]` — HTML template helpers emitting `<sp-*>` and `<swc-*>` elements (with `drawer` aliasing `dialog`).
- `[ui.js:open]`, `[ui.js:close]`, `[ui.js:value]`, `[ui.js:setValue]`, `[ui.js:checked]`, `[ui.js:setProgress]` — Imperative DOM state helpers consumed by `web-showcase.js`.

## Invariants
- `[ui.js:tabs]` Hardcodes `selected="idea"` on `<swc-tabs>`.
- `[ui.js:progress]` and `[ui.js:setProgress]` Normalize progress to percentage `(value / max) * 100`.
- `[ui.js:value]` Branches on `e.localName === "sp-radio-group"` to read `e.selected` instead of `e.value ?? ""`.
- `[ui.js:popover]` Generates sequential ids `"spectrum-help-${++popoverId}"` pairing `<swc-action-button>` and `<swc-popover for>`.
- `[ui.js:dialog]` Assigns `id="${id}-dialog"` and close button `data-action="close:${id}"`.
- `[ui.js:input]` Uses native `<input type="date">` when `type === "date"`, otherwise `<sp-textfield>`.

## Side Effects
- `[main.js:web-showcase.js]` Side-effect imports loading `@adobe/spectrum-wc/link.css`, registering `@adobe/spectrum-wc` and `@spectrum-web-components` custom elements, and executing `../../shared/web-showcase.js`.
- `[ui.js:sp-theme.js]` Side-effect imports registering `sp-theme`, loading `spectrum-two` `theme-light` and `scale-medium`, `@adobe/spectrum-wc/swc.css`, and `./style.css`.
- `[ui.js:popover]` Increments module-scoped counter `popoverId`.
- `[ui.js:open]`, `[ui.js:close]`, `[ui.js:setValue]`, `[ui.js:setProgress]` Mutate element `open` and `value` properties.

## Verification
- Run: `npm run build` (from `showcases/spectrum-web-components`)
