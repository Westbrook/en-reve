# Validation Summary

## Overview
Application-owned validation error summary (`en-validation-summary`) rendering either direct slotted anchor children or an `items` list of `ValidationIssue` links, dispatching cancelable `en-action` focus commands and recovering focus if a focused slotted link is removed (`[element.ts:EnValidationSummary]`).

## Interface
- `[element.ts:EnValidationSummary]` / `[index.ts:EnValidationSummary]` Class extending `EnElement` and registered in `HTMLElementTagNameMap` as `'en-validation-summary'`.
- `[element.ts:ValidationIssue]` / `[index.ts:ValidationIssue]` Exported interface `{ readonly target: string; readonly message: string }`.
- `[element.ts:EnValidationSummary.properties]` / `[element.ts:EnValidationSummary.constructor]` Reactive properties: `items` (`attribute: false`, default `[]`), `heading` (`'There is a problem'`), `description` (`''`).
- `[element.ts:EnValidationSummary.focus]` Public method `focus(options?)` focusing `[part='base']`.
- `[element.ts:EnValidationSummary.activate]` Dispatches cancelable `en-action` with `{ action: 'focus', data: ValidationIssue }` via `dispatchAction`.

## Invariants
- `[element.ts:EnValidationSummary.render]` Renders nothing when no errors are active; slotted child errors (`FormChildrenController`) take precedence over `items`.
- `[element.ts:EnValidationSummary.activate]` / `[element.ts:EnValidationSummary.activateChild]` Ignores `defaultPrevented` events, non-primary mouse buttons (`button !== 0`), and modifier clicks; `activateChild()` also ignores non-direct-child anchors, `[download]`, and non-`_self` targets.
- `[element.ts:EnValidationSummary.activate]` Same-root target focusing skips missing targets or targets inside `[hidden]` or `[inert]`.
- `[element.ts:EnValidationSummary.updated]` Focus recovery runs only when a previously focused direct-child link was removed or hidden AND current `root.activeElement` is absent, `this`, or `ownerDocument.body`.

## Side Effects
- `[element.ts:EnValidationSummary.childErrors]` / `[element.ts:EnValidationSummary.connectedCallback]` / `[element.ts:EnValidationSummary.disconnectedCallback]` Attaches `FormChildrenController(this, 'errors')` and registers/removes `focusin` listener on `this`.
- `[element.ts:EnValidationSummary.activate]` Dispatches cancelable `en-action` via `dispatchAction()`; calls `event.preventDefault()` and `target.focus()` on uncanceled same-root activation.
- `[element.ts:EnValidationSummary.updated]` Moves focus (`preventScroll: true`) to an adjacent slotted anchor or `[part='base']` during focus recovery.

## Verification
- Run: `npm run test:fast`
