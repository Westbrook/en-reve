# Table

## Overview
Encapsulated scroll region (`en-table`) around an authored native `<table>` that measures sticky header/footer/caption budgets, exposes scroll insets and viewport references, and keeps focused body elements uncovered by sticky regions.

## Interface
- `[index.ts:EnTable]` Re-exports `EnTable`.
- `[element.ts:EnTable]` Custom element (`en-table` in `HTMLElementTagNameMap`) extending `EnElement` with properties `label` (default `'Table'`), `sticky` (`'header' | 'footer' | 'both' | 'none'`, reflected, default `'header'`), `stickyCaption` (Boolean, attribute `sticky-caption`, reflected, default `false`), internal state `overflowing` (default `true`), getters `scrollInsets` (`Readonly<{ blockStart: number; blockEnd: number }>`) and `scrollElement` (`HTMLElement | null`), default slot, and CSS parts `base` and `viewport`.
- `[template.ts:TableView]` View interface (`label`, `overflowing`, `onSlotChange`, `onFocusIn`).
- `[template.ts:tableTemplate]` Lit template rendering `.en-table` (`part="base"`) and `.en-table__viewport` (`part="viewport"`, `role="region"`, `aria-label`, `tabindex="0"` when overflowing else `"-1"`).

## Invariants
- `[element.ts:EnTable.constructor]` Initializes `overflowing = true` so SSR output remains keyboard-reachable prior to browser measurement.
- `[element.ts:EnTable.measure]` Caps combined sticky height at `viewport.clientHeight / 2`, progressively dropping `caption`, then `footer`, then `header` to `0` if over budget; excludes captions with computed `captionSide === 'bottom'`.
- `[element.ts:EnTable.measure]` Computes `overflowing` with a `+ 1` px tolerance (`scrollWidth > clientWidth + 1 || scrollHeight > clientHeight + 1`).
- `[element.ts:EnTable.observeContent]` Observes only direct `childList` mutations on the slotted `<table>` (excluding `tbody` row churn) and tracks `viewport`, `table`, `tHead`, `tFoot`, and `caption` via `ResizeObserver` (falling back to `window` `resize`).
- `[element.ts:EnTable.revealFocus]` Ignores focus targets outside `this.table` or inside `thead, tfoot, caption`, and no-ops when `end <= start`.
- `[element.ts:EnTable.scrollInsets]` Returns a frozen `{ blockStart, blockEnd }` object backed by an instance-local `Signal.State`.

## Side Effects
- `[element.ts:EnTable.connectedCallback]` Schedules `observeContent()` after `updateComplete`; `[element.ts:EnTable.disconnectedCallback]` calls `stopObserving()` to disconnect observers and remove the `window` `resize` listener.
- `[element.ts:EnTable.observeContent]` Instantiates `MutationObserver` on the slotted `<table>` and `ResizeObserver` (or attaches `resize` on `ownerDocument.defaultView`).
- `[element.ts:EnTable.measure]` Toggles host attributes `data-en-table-scroll-header`, `data-en-table-scroll-footer`, `data-en-sticky-caption-ready`, writes `--_en-table-sticky-caption-height`, `--_en-table-sticky-start`, `--_en-table-sticky-end` to `this.style`, and updates `insets` and `overflowing`.
- `[element.ts:EnTable.revealFocus]` Mutates `viewport.scrollTop` to reveal focused body elements obscured by sticky insets.

## Verification
- Run: `npm run test:fast`
