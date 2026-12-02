# Tab

## Overview
Tab label element (`en-tab`) owned by `en-tabs`, carrying host ARIA tab semantics and rendering a slotted label surface.

## Interface
- `[index.ts:EnTab]` Re-exports `EnTab`.
- `[tab.ts:EnTab]` Custom element (`en-tab` in `HTMLElementTagNameMap`) extending `EnElement` with reflected properties `value` (String, default `''`) and `disabled` (Boolean, default `false`), default slot, and CSS part `base`.
- `[template.ts:tabTemplate]` Lit template rendering `<span class="en-tab" part="base"><slot></slot></span>`.

## Invariants
- `[tab.ts:EnTab.connectedCallback]` Guarantees `role="tab"` on connect and defaults `tabIndex` to `-1` when no `tabindex` attribute is present.
- `[tab.ts:EnTab.updated]` Forces `tabIndex = -1` whenever `disabled` updates to `true`.

## Side Effects
- `[tab.ts:EnTab.connectedCallback]` Mutates host `role` attribute and conditionally sets `tabIndex = -1`.
- `[tab.ts:EnTab.updated]` Mutates host `aria-disabled` attribute and (when disabled) `tabIndex = -1`.

## Verification
- Run: `npm run test:fast`
