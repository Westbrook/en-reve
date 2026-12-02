# Dialog

## Overview
Implements the modal `EnDialog` custom element (`en-dialog`) using native `<dialog>` modality, transactional cancelable `en-change` state transitions, responsive bottom-drawer presentation, same-tree external trigger association (`ModalTriggerController`), and shadow-DOM-aware focus management.

## Interface
- `[dialog.ts:EnDialog]` Class extending `EnElement<Events>` for tag `'en-dialog'` (`HTMLElementTagNameMap['en-dialog']`) with reactive properties: `for`, `kind` (`'dialog' | 'alertdialog'`), `description`, `initialFocus` (attr `'initial-focus'`), `open`, `label`, `closeLabel` (attr `'close-label'`), `closedBy` (attr `'closedby'`), `dismissible`, `backdropDismiss` (attr `'backdrop-dismiss'`), `presentation` (`'dialog' | 'responsive'`), `responsiveQuery` (attr `'responsive-query'`).
- `[dialog.ts:EnDialog.show]` Proposes opening via `requestOpen(true, reason)` with default reason `'programmatic'`, returning `ChangeOutcome`.
- `[dialog.ts:EnDialog.hide]` Proposes closing via `requestOpen(false, reason)` with default reason `'programmatic'`, returning `ChangeOutcome`.
- `[dialog.ts:EnDialog.requestOpen]` Protected transactional state transition method and protected subclass hooks: `triggerToggles`, `openRevision`, `surfaceClass`, `placement`, `dialog`, `effectiveClosedBy`, `supportsNativeClosedBy`, `observePresentation`, `stopObservingPresentation`, `setCompactPresentation`, `syncDialog`, `dialogView`.
- `[index.ts:EnDialog]` Re-exports `EnDialog` class and `DialogClosedBy`, `OverlayReason` types.
- `[template.ts:DialogView]` Interface defining markup inputs and event handlers for the shared modal template.
- `[template.ts:dialogTemplate]` Shared Lit template rendering native `<dialog>` with slots (`default`, `label`, `description`, `footer`), parts (`surface`, `header`, `heading`, `close`, `description`, `body`, `footer`), and internal dismiss `en-button`/`en-icon`.
- `[trigger-controller.ts:ModalTriggerController]` `ReactiveController` managing same-tree IDREF `button`/`en-button` trigger binding and ARIA attribute synchronization.
- `[trigger-controller.ts:TriggerOptions]` Options interface (`{ id(), open(), activate(trigger, valid) }`) for `ModalTriggerController`.
- `[focus.ts:focusedElement]` Traverses `activeElement` through open shadow roots from a `Document` or `ShadowRoot`.
- `[focus.ts:restoreFocus]` Restores focus to a previously focused `HTMLElement` with `preventScroll: true` if still eligible.
- `[focus.ts:composedContains]` Checks node containment across assigned slots and shadow roots.
- `[types.ts:OverlayReason]` Union type of overlay transition reasons: `'programmatic' | 'trigger' | 'close-button' | 'close-request' | 'escape' | 'back' | 'backdrop' | 'outside' | 'native-close' | 'hover' | 'focus' | 'action' | 'tab' | 'layout'`.
- `[types.ts:DialogClosedBy]` Union type of native dismissal policies: `'any' | 'closerequest' | 'none'`.
- `[types.ts:OverlayChangeEvent]` `ChangeEvent<boolean, OverlayReason>` alias for `'en-change'`.
- `[types.ts:OverlayEventMap]` Event map interface declaring `'en-change': OverlayChangeEvent`.

## Invariants
- `[dialog.ts:EnDialog.open]` Authoritative writes increment `#revision` and `#openRevision`, clear `#requestedOpener`, emit no `'en-change'` event, and reset `#nativeOpen` to `false` when opening a closed native dialog.
- `[dialog.ts:EnDialog.closedBy]` Normalizes any value other than `'any'` or `'none'` to `'closerequest'`; `[dialog.ts:EnDialog.backdropDismiss]` aliases `closedBy === 'any'` (setting `false` selects `'closerequest'`); `[dialog.ts:EnDialog.effectiveClosedBy]` forces `'none'` when `dismissible` is `false`.
- `[dialog.ts:EnDialog.requestOpen]` Wraps tentative transitions in `dispatchChange` with staging/rollback and tracks `#changeDepth` so `[dialog.ts:EnDialog.syncDialog]` does not mutate native modality while a transition is in progress.
- `[dialog.ts:EnDialog.connectedCallback]` Defers initial media query observation until after first update (`if (this.hasUpdated) this.observePresentation()`) so SSR wide presentation hydrates before compact media changes apply.
- `[dialog.ts:EnDialog.syncDialog]` Reconciles queued native closes (`#nativeOpen && !dialog.open`) before opening; `initialFocus` only focuses a matching `[id]` descendant not matching/inside `[disabled]`, `[hidden]`, or `[inert]`; closing restores opener focus only when focus is on the host or composed-contained in the dialog.
- `[dialog.ts:EnDialog.reconcileNativeClose]` Treats native `'close'` as terminal (non-cancelable), syncing `open = false` and restoring focus only if `activeElement` is `#nativeOpener`, `ownerDocument.body`, or `this.dialog`.
- `[dialog.ts:EnDialog.#cancel]` Always calls `event.preventDefault()` on native `'cancel'` before proposing `hide(reason)`, ignoring dismissal when `effectiveClosedBy === 'none'` or backdrop when `effectiveClosedBy !== 'any'`.
- `[focus.ts:restoreFocus]` Refuses to focus elements that are disconnected, match `':disabled, [hidden], [aria-disabled="true"]'`, have an inert or hidden ancestor across shadow boundaries, or have no client rects (`getClientRects().length === 0`).
- `[trigger-controller.ts:ModalTriggerController.accept]` Accepts only XHTML `'button'` or `'en-button'` elements within the host's reference root; `[trigger-controller.ts:ModalTriggerController.detach]` restores original `aria-haspopup`/`aria-expanded` only if current attribute values still equal `#written`.

## Side Effects
- `[dialog.ts:EnDialog.syncDialog]` Invokes native `dialog.showModal()`, `dialog.close()`, `setNativeSurfaceOpen()`, `target.focus({ preventScroll: true })`, and `restoreFocus()`.
- `[dialog.ts:EnDialog.observePresentation]` Subscribes and unsubscribes `'change'` listeners on `view.matchMedia(query)`.
- `[dialog.ts:EnDialog.requestOpen]` Dispatches cancelable `'en-change'` events via `dispatchChange`.
- `[dialog.ts:EnDialog.disconnectedCallback]` Closes the native `<dialog>`, clears opener/pointer state, and stops media query observation.
- `[dialog.ts:EnDialog.#pointerUp]` Schedules a microtask via `queueMicrotask` to reset `#nativeReason` to `'close-request'`.
- `[trigger-controller.ts:ModalTriggerController]` Subscribes to DOM ID observation via `observeIdReference`, attaches/removes `'click'` listeners on external triggers, and mutates/restores `'aria-haspopup'` and `'aria-expanded'` attributes on the trigger element.
- `[focus.ts:restoreFocus]` Mutates document focus via `element.focus({ preventScroll: true })`.

## Verification
- Run: `npm run test:fast`
