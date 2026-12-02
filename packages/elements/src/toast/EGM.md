# Toast

## Overview
Persistent-by-default notification element (`en-toast`) supporting cancelable dismissal, reading-time-floored auto-dismissal paused on hover/focus/hidden/queued/actions/swipe, opt-in horizontal pointer swipe dismissal, and focus-return signaling to an owning `en-toast-region` (`[element.ts:EnToast]`).

## Interface
- `[element.ts:EnToast]` Class extending `EnElement` and registered in `HTMLElementTagNameMap` as `'en-toast'`.
- `[element.ts:EnToast.properties]` / `[element.ts:EnToast.open]` / `[element.ts:EnToast.constructor]` Reactive properties: `open` (`Boolean`, reflected, `noAccessor: true`), `variant` (`'info'|'success'|'warning'|'danger'`, reflected), `duration` (`Number`, default `0`), `dismissLabel` (`dismiss-label`), `announcement`, `priority` (`'polite'|'assertive'|'off'`), `interrupt` (`Boolean`, reflected), `swipe` (`Boolean`, reflected).
- `[element.ts:EnToast.messageText]` / `[element.ts:EnToast.effectiveDuration]` / `[element.ts:EnToast.dismiss]` / `[element.ts:EnToast.focus]` Public getters and methods (`dismiss(reason?: 'dismiss'|'escape'|'timeout'|'swipe')`, `focus(options?)`).
- `[element.ts:EnToast.dismiss]` Dispatched events: cancelable `en-change` (`ChangeEvent<boolean>` via `dispatchChange`) and internal bubbling composed `en-internal-toast-focus-return`.

## Invariants
- `[element.ts:EnToast.open]` / `[element.ts:EnToast.dismiss]` Explicit `open` property writes are silent and increment `revision`; `dismiss()` proposes a cancelable `en-change` with stage/rollback and revision precedence.
- `[element.ts:EnToast.effectiveDuration]` Returns `0` for non-finite or `<= 0` duration; positive values clamp to `[max(duration, 5000, 2000 + max(words*350, characters*60)), 2147483647]`.
- `[element.ts:EnToast.resume]` / `[element.ts:EnToast.actionsChanged]` / `[element.ts:EnToast.enter]` Auto-dismiss timer cannot run while disconnected, closed, hidden, `data-en-toast-queued`, swiping, non-touch hovered, focused, containing assigned actions slot content, or when `ownerDocument.hidden` is true.
- `[element.ts:EnToast.swipeStart]` / `[element.ts:EnToast.swipeMove]` / `[element.ts:EnToast.swipeEnd]` Swipe requires `swipe=true`, primary button `0`, no `:focus-within`, and target path excluding interactive controls or actions slot; vertical scroll (`|dy| > 10 && |dy| >= |dx|`) cancels swipe; dismissal requires horizontal lock and `|dx| >= max(64, min(120, width * 0.25))` without `:focus-within`.
- `[element.ts:EnToast.messageText]` Prefers trimmed `announcement`, otherwise concatenates default-slot child nodes excluding elements with a `slot` attribute.

## Side Effects
- `[element.ts:EnToast.connectedCallback]` / `[element.ts:EnToast.disconnectedCallback]` Attaches `MutationObserver` on `this` (`hidden`, `data-en-toast-queued`, `childList`, `characterData`, `subtree`) and listeners on `ownerDocument` (`visibilitychange`) and `this` (`pointerenter`, `pointerleave`, `focusin`, `focusout`), tearing down on disconnect.
- `[element.ts:EnToast.resume]` / `[element.ts:EnToast.pause]` Schedules and clears `setTimeout` timers.
- `[element.ts:EnToast.swipeStart]` / `[element.ts:EnToast.swipeMove]` / `[element.ts:EnToast.swipeCancel]` Sets/releases pointer capture and mutates CSS custom property `--_en-toast-swipe-offset` on the toast article during swipe.
- `[element.ts:EnToast.dismiss]` Dispatches `en-change` and, when dismissing a focused toast leaves focus stranded, dispatches `en-internal-toast-focus-return` after `updateComplete`.
- `[element.ts:EnToast.render]` Escape keydown calls `preventDefault()`, `stopPropagation()`, and `dismiss('escape')`.

## Verification
- Run: `npm run test:fast`
