# Toast Region

## Overview
Slotted notification region (`en-toast-region`) managing toast visibility windowing/queuing, imperative `notify()` creation, serialized polite/assertive live-region announcements, optional plain-text waiting/recent history disclosure, `visualViewport` keyboard inset tracking, and focus recovery (`[element.ts:EnToastRegion]`).

## Interface
- `[element.ts:EnToastRegion]` Class extending `EnElement` and registered in `HTMLElementTagNameMap` as `'en-toast-region'`.
- `[element.ts:ToastOptions]` / `[element.ts:ToastHistoryEntry]` Exported interfaces.
- `[element.ts:EnToastRegion.properties]` / `[element.ts:EnToastRegion.max]` / `[element.ts:EnToastRegion.constructor]` Reactive properties: `label`, `placement` (reflected, `'inline'` or logical edge positions), `max` (`Number`, reflected, `noAccessor: true`), `stackLabel` (`stack-label`), `history` (`Boolean`), `historyLimit` (`history-limit`, `Number`, default `20`), `historyLabel` (`history-label`), `waitingLabel` (`waiting-label`), `recentLabel` (`recent-label`), `clearHistoryLabel` (`clear-history-label`).
- `[element.ts:EnToastRegion.historyItems]` / `[element.ts:EnToastRegion.queuedCount]` / `[element.ts:EnToastRegion.clearHistory]` / `[element.ts:EnToastRegion.notify]` / `[element.ts:EnToastRegion.dismissAll]` / `[element.ts:EnToastRegion.focus]` Public getters and methods.

## Invariants
- `[element.ts:EnToastRegion.max]` / `[element.ts:EnToastRegion.retention]` `max` is normalized via `normalizeToastMax()`; history retention clamps `historyLimit` to `[0, 1000]` floored (default `20` if non-finite).
- `[element.ts:EnToastRegion.historyItems]` / `[element.ts:EnToastRegion.clearHistory]` / `[element.ts:EnToastRegion.sync]` `historyItems` returns shallow-copied snapshots newest dismissal first; `clearHistory()` clears retained snapshots without dismissing active/waiting toasts or replaying announcements.
- `[element.ts:EnToastRegion.sync]` / `[element.ts:EnToastRegion.firstUpdated]` Toasts already displayed before `firstUpdated()` sets `ready=true` are marked announced without queuing live-region announcements; newly displayed toasts with `priority !== 'off'` announce once per open lifecycle.
- `[element.ts:EnToastRegion.notify]` / `[element.ts:EnToastRegion.disconnectedCallback]` `notify()` returns the created `en-toast` immediately, defers insertion until `updateComplete`, prepends interruptions (else appends), and cancels insertion if disconnected (`epoch` mismatch).
- `[element.ts:EnToastRegion.dismissAll]` Proposes dismissal on all slotted toasts and pending additions, allowing each to independently veto.
- `[element.ts:EnToastRegion.pump]` / `[element.ts:EnToastRegion.displayable]` Announces only while connected and `!ownerDocument.hidden`, re-checking `displayable(toast)` before writing to live regions.

## Side Effects
- `[element.ts:EnToastRegion.notify]` Creates and appends/prepends `en-toast` light-DOM children via `createOwnedElement(this, 'en-toast')`.
- `[element.ts:EnToastRegion.sync]` / `[element.ts:EnToastRegion.disconnectedCallback]` Mutates managed toast queued/count presentation via `presentToast()` and `releaseToast()`.
- `[element.ts:EnToastRegion.connectedCallback]` / `[element.ts:EnToastRegion.observe]` / `[element.ts:EnToastRegion.sync]` / `[element.ts:EnToastRegion.disconnectedCallback]` Attaches `MutationObserver` on `this` and slotted toasts, `ChildUpgrades` watcher, and listeners on `this` (`en-change`, `focusout`, `en-internal-toast-focus-return`), `ownerDocument` (`visibilitychange`), and `visualViewport` (`resize`, `scroll`); cleans up on disconnect.
- `[element.ts:EnToastRegion.viewport]` Mutates inline CSS custom property `--_en-toast-keyboard-inset` on `this.style` from `visualViewport` metrics.
- `[element.ts:EnToastRegion.pump]` / `[element.ts:EnToastRegion.changed]` Schedules `setTimeout` (`80ms` and `1800ms`) for announcement pacing and `queueMicrotask` in `changed()`.
- `[element.ts:EnToastRegion.recover]` Moves focus (`preventScroll: true`) to the next visible toast or region base on `en-internal-toast-focus-return`.

## Verification
- Run: `npm run test:fast`
