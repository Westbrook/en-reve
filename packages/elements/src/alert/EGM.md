# Alert

## Overview
Implements `EnAlert` (`en-alert`), a contextual status message with configurable ARIA live-region announcement policy, optional icon slot presence recovery, and cancelable dismissal via `en-change`.

## Interface
- `[index.ts:EnAlert]` Re-exports `EnAlert`.
- `[element.ts:EnAlert]` Custom element class (`en-alert`, extends `EnElement`) with properties `variant` (`'info' | 'success' | 'warning' | 'danger'`, reflected, default `'info'`), `announcement` (`'none' | 'polite' | 'assertive'`, reflected, default `'polite'`), `dismissible` (`boolean`, reflected, default `false`), `dismissLabel` (`string`, attr `'dismiss-label'`, default `'Dismiss notification'`), and `open` (`boolean`, reflected, `noAccessor`, default `true`).
- `[element.ts:EnAlert.dismiss]` Public method proposing dismissal (`open -> false`) via cancelable `en-change`.
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-alert': EnAlert`.
- `[template.ts:AlertView]` View interface for `alertTemplate`.
- `[template.ts:alertTemplate]` Renders `<div part="base">`, optional `<span part="icon">`, `<div part="content">` with live-region role/`aria-atomic`, and conditional dismiss `<button part="close">`.

## Invariants
- `[element.ts:EnAlert.open]` Author writes coerce via `Boolean(value)`, increment `revision`, and do not emit `en-change`.
- `[element.ts:EnAlert.dismiss]` No-op if `!this.open`; exposes tentative `false` on `this.open` during dispatch and rolls back on cancellation unless superseded by a revision change.
- `[element.ts:EnAlert.render]` Falls back to `'Dismiss notification'` when `dismissLabel` is empty.
- `[template.ts:alertTemplate]` `announcement === 'none'` omits `role` and `aria-atomic`; `'assertive'` sets `role="alert"`; otherwise sets `role="status"` and `aria-atomic="true"`.

## Side Effects
- `[element.ts:EnAlert.dismiss]` Dispatches cancelable `en-change` (`reason: 'dismiss'`) via `dispatchChange` and schedules an update in `finally`.
- `[element.ts:EnAlert.firstUpdated]` Removes `OPTIONAL_SLOT_PRESENCE_ATTRIBUTE` from the host element and syncs `hasIcon` from flattened assigned nodes of `slot[name="icon"]`.

## Verification
- Run: `npm run test:fast`
