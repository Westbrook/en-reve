# Popover

## Overview
Implements the unregistered `FloatingSurface` base class (`floating-surface.ts`) for top-layer manual-popover overlays anchored by ID reference, and the `en-popover` nonmodal dialog element (`EnPopover`, `popover.ts`, `template.ts`).

## Interface
- `[floating-surface.ts:OverlayTrigger]` Trigger element type `HTMLElement & { disabled?: boolean; loading?: boolean }`.
- `[floating-surface.ts:FloatingSurface]` Unregistered base class extending `EnElement<OverlayEventMap>` with reactive properties `open` (getter/setter, reflected) and `for` (reflected), public methods `show(reason?)` and `hide(reason?)` returning `ChangeOutcome`, and protected extension points (`requestOpen`, `surface`, `trigger`, `movesFocus`, `openRevision`, `changingOpen`, `presentedOpen`, `managesOwnPosition`, `focusSurface`, `returnsFocus`, `openerFor`, `activeElement`, `hasOpenPopoverForTrigger`, `triggerChanged`, `triggerAttributes`, `triggerClick`, `connectTrigger`, `disconnectTrigger`, `observeTrigger`, `acceptsTrigger`, `acceptTrigger`, `detachTrigger`, `syncTriggerAttributes`, `syncPopover`, `nativeToggle`, `position`, `startListening`, `stopListening`).
- `[popover.ts:EnPopover]` Custom element class (`HTMLElementTagNameMap['en-popover']`) extending `FloatingSurface` with properties `arrow` (reflected), `arrowPath` (`arrow-path`, default `'M0 0 L8 8 L16 0'`), `label` (default `''`), and `closeLabel` (`close-label`, default `'Close'`).
- `[template.ts:PopoverView]` View model interface for `popoverTemplate`.
- `[template.ts:popoverTemplate]` Lit template rendering `<div popover="manual" role="dialog" aria-labelledby="en-popover-heading" tabindex="-1" inert>` with default and `label` slots and CSS parts `surface`, `content`, `heading`, `body`, `close` (plus `arrow`/`arrow-shape` via `overlayArrowTemplate`).
- `[index.ts:EnPopover]` Re-exports `EnPopover`.

## Invariants
- `[floating-surface.ts:FloatingSurface.requestOpen]` Returns `'unchanged'` when `proposed === open`; uses `dispatchChange` with `#revision`, staging/rollback, and `canCommit` verifying `eligibleOverlayTrigger` for `'trigger'` reason; tracks `#changeDepth` so focus moves and top-layer `showPopover()`/`hidePopover()` never run while tentative.
- `[floating-surface.ts:FloatingSurface.acceptsTrigger]` Accepts only XHTML `<button>` or `<en-button>` elements.
- `[floating-surface.ts:FloatingSurface.syncPopover]` Defers initial `showPopover()` unless `this.open && !shown && this.trigger?.isConnected`; reconciles unexpected external native hides via `reconcileNativeHide()` setting `open = false`; restores focus on hide only when `movesFocus && focusInside && returnsFocus(#closeReason)` (`returnsFocus` is `false` for `'outside'`).
- `[floating-surface.ts:FloatingSurface.#keyDown]` Ignores `Escape` when `defaultPrevented`, `!open`, or `(!movesFocus && hasOpenPopoverForTrigger)` so a tooltip sharing a trigger does not consume `Escape` before an open interactive popover.
- `[floating-surface.ts:FloatingSurface.detachTrigger]` Restores each original trigger attribute only if the trigger's current attribute value still matches `#triggerWritten[name]`.
- `[template.ts:popoverTemplate]` Uses `popover="manual"` and initial `inert` so cancelable dismissal requests precede state changes and native surface visibility is gated by `setNativeSurfaceOpen`.

## Side Effects
- `[floating-surface.ts:triggerSurfaces]` Module-level `WeakMap<OverlayTrigger, Set<FloatingSurface>>` mutated in `acceptTrigger` and `detachTrigger` to track overlays sharing a trigger.
- `[floating-surface.ts:FloatingSurface.observeTrigger]` Subscribes to ID-reference changes via `observeIdReference`; `acceptTrigger`, `detachTrigger`, and `syncTriggerAttributes` attach/remove `'click'` listeners and mutate `aria-haspopup`/`aria-expanded` attributes on the external trigger element.
- `[floating-surface.ts:FloatingSurface.syncPopover]` Calls `showPopover()`, `hidePopover()`, `setNativeSurfaceOpen(...)`, `focusSurface()`, and `restoreFocus(...)`; `disconnectedCallback` also calls `hidePopover()` and cleans up references/listeners.
- `[floating-surface.ts:FloatingSurface.position]` Mutates inline `style.left`, `style.top`, `style.right`, `style.bottom` on `surface` and calls `positionOverlayArrow(surface, trigger)`.
- `[floating-surface.ts:FloatingSurface.startListening]` Registers/aborts `AbortController`-managed `'keydown'`, `'pointerdown'`, `'scroll'`, and `'resize'` listeners across `this`, `trigger`, `referenceRoot`, `ownerDocument`, `defaultView`, and `visualViewport`, attaches/disconnects a `ResizeObserver`, and schedules/cancels `requestAnimationFrame`.
- `[floating-surface.ts:FloatingSurface.requestOpen]` Dispatches cancelable `'en-change'` on `this`.

## Verification
- Run: `npm run test:fast`
