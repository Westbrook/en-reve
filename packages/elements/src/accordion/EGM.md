# Accordion

## Overview
Implements `EnAccordion` (`en-accordion`), a disclosure group that coordinates slotted `en-accordion-item` children with a shared value array, optional multiple expansion, and cancelable transactional `en-change` events.

## Interface
- `[index.ts:EnAccordion]` Re-exports `EnAccordion`.
- `[accordion.ts:EnAccordion]` Custom element class (`en-accordion`, extends `EnElement`, implements `AccordionOwner`) with property-only `value` (`readonly string[]`, `noAccessor`) and reflected boolean `multiple` (default `false`).
- `[accordion.ts:EnAccordion.toggleItem]` Internal method routing a contained item's toggle action through `requestItemOpen` with reason `'toggle'`.
- `[accordion.ts:EnAccordion.requestItemOpen]` Internal method proposing an open/close transition for a contained `EnAccordionItem` via `dispatchChange` and returning `ChangeOutcome`.
- `[accordion.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-accordion': EnAccordion`.
- `[template.ts:accordionTemplate]` Renders `<div class="en-accordion" part="base"><slot @slotchange=...></slot></div>`.

## Invariants
- `[accordion.ts:EnAccordion.value]` Author writes increment `authorRevision`, filter non-string entries (non-arrays become `[]`), update the selection model silently without emitting `en-change`, and supersede in-flight proposals.
- `[accordion.ts:EnAccordion.requestItemOpen]` Returns `'canceled'` if item is not tracked in `items`, is disabled, or has an empty value; returns `'unchanged'` if `previous.includes(key) === open`; freezes proposed array; in single mode (`!multiple`) opening replaces the array with `[key]`.
- `[accordion.ts:EnAccordion.requestItemOpen]` `canCommit` requires `this.isConnected`, `!item.disabled`, unchanged `item.value === key`, unchanged `this.multiple === multiple`, and item still present in flattened slot `assignedElements`.
- `[accordion.ts:EnAccordion.readItems]` Tracks only flattened assigned elements with `localName === 'en-accordion-item'`, matching `':defined'`, `typeof setOwner === 'function'`, and `'open' in item`.

## Side Effects
- `[accordion.ts:EnAccordion.connectedCallback]` Sets owner on tracked items via `item.setOwner(this)` and starts a `MutationObserver` on `this` (`subtree`, `childList`, `attributes: ['value', 'slot']`).
- `[accordion.ts:EnAccordion.disconnectedCallback]` Disconnects the `MutationObserver` and clears owner via `item.setOwner(undefined)` on tracked items.
- `[accordion.ts:EnAccordion.requestItemOpen]` Dispatches cancelable `en-change` event via `dispatchChange`, staging/rolling back model state and syncing child `item.open` on commit.
- `[accordion.ts:EnAccordion.readItems]` Watches assigned elements via `ChildUpgrades.watch`, reassigns item owner references, and mutates child `item.open` via `syncItems`.
- `[accordion.ts:EnAccordion.updated]` Synchronizes child `item.open` whenever `value` or `multiple` changes.

## Verification
- Run: `npm run test:fast`
