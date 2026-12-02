# Card

## Overview
Implements `EnCard` (`en-card`), a composable content surface with optional header and footer slots whose visibility is reconciled across SSR hydration and `slotchange` events.

## Interface
- `[index.ts:EnCard]` Re-exports `EnCard`.
- `[element.ts:EnCard]` Custom element class (`en-card`, extends `EnElement`) with reactive state `hasHeader` and `hasFooter` (initialized `true`).
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-card': EnCard`.
- `[template.ts:CardView]` View interface (`{ hasHeader, hasFooter, onSlotChange }`).
- `[template.ts:cardTemplate]` Renders `<div part="base">` with `<div part="header" ?hidden>`, `<div part="content"><slot></slot></div>`, and `<div part="footer" ?hidden>`.

## Invariants
- `[element.ts:EnCard.constructor]` Initializes `hasHeader` and `hasFooter` to `true` so ordinary Lit rendering conservatively keeps supplied content visible until reconciled.
- `[element.ts:EnCard.willUpdate]` Recovers SSR optional slot presence only before first update (`!this.hasUpdated`).
- `[element.ts:EnCard.syncSlotPresence]` Marks header/footer present only when flattened `assignedNodes` contain an element node (`nodeType === 1`) or non-whitespace text.

## Side Effects
- `[element.ts:EnCard.firstUpdated]` Removes `OPTIONAL_SLOT_PRESENCE_ATTRIBUTE` from the host element and syncs `hasHeader`/`hasFooter` against rendered `slot[name]` elements.

## Verification
- Run: `npm run test:fast`
