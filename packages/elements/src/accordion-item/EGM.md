# Accordion Item

## Overview
Implements `EnAccordionItem` (`en-accordion-item`), a standalone or accordion-grouped disclosure section with native button trigger, collapsible panel, clamped ARIA heading level, and cancelable `en-change` events.

## Interface
- `[index.ts:EnAccordionItem]` Re-exports `EnAccordionItem`.
- `[accordion-item.ts:AccordionOwner]` Internal coordination interface exposing `toggleItem` and `requestItemOpen`.
- `[accordion-item.ts:EnAccordionItem]` Custom element class (`en-accordion-item`, extends `EnElement`) with properties `value` (`string`, reflected), `label` (`string`), `open` (`boolean`, reflected, `noAccessor`), `disabled` (`boolean`, reflected), and `headingLevel` (`number`, attr `'heading-level'`, default `3`).
- `[accordion-item.ts:EnAccordionItem.setOwner]` Internal method setting or clearing the owning `AccordionOwner`.
- `[accordion-item.ts:EnAccordionItem.focus]` Delegates focus to the shadow `<button>` trigger.
- `[accordion-item.ts:EnAccordionItem.requestOpen]` Public method proposing open state change with reason `'api'` and returning `ChangeOutcome`.
- `[accordion-item.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-accordion-item': EnAccordionItem`.
- `[template.ts:AccordionItemView]` View interface (`{ open, disabled, label, headingLevel }`).
- `[template.ts:accordionItemTemplate]` Renders disclosure `<section part="base">`, `role="heading"` wrapper, native `<button id="trigger" part="control">` with label/heading slots and indicator (`'−'`/`'+'`), and `<div id="panel" part="panel" ?hidden>`.

## Invariants
- `[accordion-item.ts:EnAccordionItem.open]` Author writes increment `authorRevision`, coerce via `Boolean(value)`, and update model and `presentedOpen` silently without emitting `en-change`.
- `[accordion-item.ts:EnAccordionItem.changeOpen]` Returns `'canceled'` when disabled; delegates to `owner.requestItemOpen` when grouped; standalone `canCommit` requires `this.isConnected`, unchanged `parentNode`, `!this.disabled`, and `!this.owner`.
- `[accordion-item.ts:EnAccordionItem.render]` Clamps `headingLevel` to integer range `1..6` (falling back to `3` when `Math.trunc(headingLevel)` is falsy).
- `[accordion-item.ts:EnAccordionItem.updated]` Collapsing (`!presentedOpen`) must not leave keyboard focus hidden inside `#panel` or non-heading/non-label light-DOM descendants.

## Side Effects
- `[accordion-item.ts:EnAccordionItem.changeOpen]` Dispatches cancelable `en-change` via `dispatchChange` (or delegates to `owner.requestItemOpen`), staging and rolling back disclosure model state.
- `[accordion-item.ts:EnAccordionItem.updated]` Moves focus to the shadow trigger button via `this.focus()` when collapsing while `ownerDocument.activeElement` is inside `#panel` or a non-heading/non-label light-DOM child.
- `[accordion-item.ts:EnAccordionItem.focus]` Calls `focus(options)` on the shadow `<button>`.

## Verification
- Run: `npm run test:fast`
