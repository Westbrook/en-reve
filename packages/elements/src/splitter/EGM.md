# Splitter

## Overview
Focusable resize separator custom element (`en-splitter`) supporting keyboard and pointer drag resizing within percentage bounds, optional private split-view owner delegation, and cancelable `en-change` transactions.

## Interface
- `[index.ts:EnSplitter]` Re-exports `EnSplitter`.
- `[splitter.ts:EnSplitter]` Custom element (`en-splitter` in `HTMLElementTagNameMap`) extending `EnElement` with reactive properties `value` (Number, reflected, `noAccessor: true`, getter/setter), `min` (default `10`), `max` (default `90`), `step` (default `1`), `orientation` (`'horizontal' | 'vertical'`, reflected, default `'vertical'`), `label` (default `'Resize panels'`), `disabled` (Boolean, reflected, default `false`), CSS parts `base` and `grip`, and cancelable `en-change` event.
- `[owner.ts:SplitterOwner]` Internal callback type `(proposed: number, reason: 'keyboard' | 'pointer') => void`.
- `[owner.ts:setSplitterOwner]` Internal helper to register or clear a `SplitterOwner` for a splitter element.
- `[owner.ts:getSplitterOwner]` Internal helper to look up the registered `SplitterOwner` for a splitter element.
- `[template.ts:splitterTemplate]` Lit template rendering `.en-split-separator` (`part="base"`, `data-orientation`, `aria-hidden="true"`) containing `.en-split-grip` (`part="grip"`).

## Invariants
- `[splitter.ts:EnSplitter.bounds]` `min` is clamped to `[0, 100]` (default `10` if non-finite) and `max` is clamped to `[min, 100]` (default `90` if non-finite).
- `[splitter.ts:EnSplitter.clamp]` `value` is clamped to `[min, max]` (default `50` if non-finite); `[splitter.ts:EnSplitter.willUpdate]` re-clamps `value` whenever `min` or `max` changes.
- `[splitter.ts:EnSplitter.value]` Public writes increment `authorRevision` so an equal assignment can still supersede an in-flight proposal.
- `[splitter.ts:EnSplitter.propose]` No-ops when clamped `proposed === this.value`; delegates to `getSplitterOwner(this)` when present instead of dispatching standalone `en-change`; `canCommit` requires `!this.disabled && next === this.clamp(next)`.
- `[splitter.ts:EnSplitter.onKeyDown]` Ignores events when `disabled`, `defaultPrevented`, or with `altKey`/`ctrlKey`/`metaKey`; uses `step` (fallback `1` if non-finite or `<= 0`) times `10` when `shiftKey` is held; reverses `ArrowLeft`/`ArrowRight` in RTL for vertical orientation.
- `[splitter.ts:EnSplitter.onPointerDown]` Starts drag only when not `disabled`, no active `drag`, `event.isPrimary`, `event.button === 0`, not `event.defaultPrevented`, `parentElement` exists, and container-minus-handle `extent > 0`.
- `[splitter.ts:EnSplitter.updated]` Ends any active drag when `disabled` becomes `true` or `orientation` changes.

## Side Effects
- `[owner.ts:owners]` Module-level `WeakMap<Element, SplitterOwner>` mutated by `[owner.ts:setSplitterOwner]`.
- `[splitter.ts:EnSplitter.connectedCallback]` Attaches `keydown`, `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, and `lostpointercapture` listeners on the host; `[splitter.ts:EnSplitter.disconnectedCallback]` calls `endDrag()` and removes them.
- `[splitter.ts:EnSplitter.onPointerDown]` Calls `setPointerCapture(event.pointerId)`, `focus({ preventScroll: true })`, and `event.preventDefault()`; `[splitter.ts:EnSplitter.endDrag]` calls `releasePointerCapture(pointerId)` when captured.
- `[splitter.ts:EnSplitter.onKeyDown]` Calls `event.preventDefault()` on handled navigation keys.
- `[splitter.ts:EnSplitter.syncSemantics]` Mutates host attributes `role`, `aria-orientation`, `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` (rounded to 2 decimal places), `aria-disabled`, and `tabIndex` (`-1` when disabled, `0` otherwise).
- `[splitter.ts:EnSplitter.propose]` Invokes registered `SplitterOwner` callback or dispatches cancelable `en-change` via `dispatchChange`.

## Verification
- Run: `npm run test:fast`
