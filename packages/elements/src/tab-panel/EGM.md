# Tab Panel

## Overview
Persistent tab panel element (`en-tab-panel`) owned by `en-tabs` that keeps inactive content mounted while hidden.

## Interface
- `[index.ts:EnTabPanel]` Re-exports `EnTabPanel`.
- `[tab-panel.ts:EnTabPanel]` Custom element (`en-tab-panel` in `HTMLElementTagNameMap`) extending `EnElement` with reflected property `value` (String, default `''`), default slot, and CSS part `base`.
- `[template.ts:tabPanelTemplate]` Lit template rendering `<div class="en-tab-panel" part="base"><slot></slot></div>`.

## Invariants
- `[tab-panel.ts:EnTabPanel.connectedCallback]` Guarantees `role="tabpanel"` on connect and defaults `tabIndex` to `0` when no `tabindex` attribute is present.
- `[tab-panel.ts:EnTabPanel.styles]` Enforces `:host([hidden]) { display: none !important; }`.

## Side Effects
- `[tab-panel.ts:EnTabPanel.connectedCallback]` Mutates host `role` attribute and conditionally sets `tabIndex = 0`.

## Verification
- Run: `npm run test:fast`
