# Menu

## Overview
Slot-first native top-layer popover menu (`EnMenu`, tag `en-menu`) supporting external triggers, nested submenus (side-by-side hover with safe-triangle geometry and touch/narrow replacement mode with Back button), roving focus, typeahead, Tab exit, and viewport-clamped positioning.

## Interface
- `[index.ts:EnMenu]` Re-exports `EnMenu` from `./element.js`.
- `[element.ts:EnMenu]` `FloatingSurface` subclass with properties `label` and `backLabel` (attr `back-label`), styles `[foundationStyles, menuStyles]`, protected `positionAnchor`, `managesOwnPosition`, `triggerAttributes`, lifecycle/trigger/focus/open overrides, and `HTMLElementTagNameMap` entry for `'en-menu'`.
- `[interaction-controller.ts:MenuInteractionOptions]` Interface `{ open(), presented(), items(), focus(item), closeForTab(event) }`.
- `[interaction-controller.ts:MenuInteractionController]` `ReactiveController` implementing 700ms single-character typeahead and Tab exit for `en-menu` and `en-context-menu`.
- `[position-controller.ts:PopupPresentation]` Type alias `'pending' | 'visible' | 'suspended'`.
- `[position-controller.ts:SuspensionReason]` Type alias `'no-room' | 'offscreen' | 'unmeasured'`.
- `[position-controller.ts:PositionOptions]` Interface for menu positioning callbacks (`anchor`, `row`, `unfit`, `popup`, `open`, `submenu`, `replacement`, `adaptPresentation`, `resized`, `presented`).
- `[position-controller.ts:MenuPositionController]` `ReactiveController` with `sync()` managing `PopupMeasurement`, origin calibration, RTL/LTR placement, replacement geometry, and visibility/fit gating.
- `[template.ts:MenuView]` Interface `{ label, backLabel, replacement, replaced, back(), nativeToggle(event), childrenChanged() }`.
- `[template.ts:menuTemplate]` Lit template rendering `<div class="en-menu" part="surface" popover="manual" inert>`, conditional `<button class="en-menu-back" part="back" role="menuitem">`, and default `<slot>`.

## Invariants
- `[element.ts:EnMenu.requestOpen]` Submenus cannot open unless `parentMenu` is both open and shown; closing a menu sets `open = false` on all `childMenus`, and opening a submenu closes open sibling submenus.
- `[element.ts:EnMenu.owner]` `ready()` requires `open && shown && !changingOpen`; `capture()`/`accepted()` only hides the root menu with reason `'action'` if every menu in the captured ancestor chain remains connected, open, and unchanged in `openRevision`, `parentMenu`, `trigger`, and `for`.
- `[element.ts:EnMenu.placementController]` Issues at most one `hide('layout')` per `openRevision` (tracked via `layoutVetoRevision`); a consumer veto retains the constrained surface.
- `[element.ts:EnMenu.syncTriggerAttributes]` Guards against unupgraded `en-menu-item` triggers (`'updateComplete' in item`) and defers writing `menuHasPopup`/`menuExpanded` until `item.hasUpdated` to preserve SSR hydration.
- `[element.ts:EnMenu.returnsFocus]` Suppresses focus return for close reasons `'outside'`, `'tab'`, and `'hover'`.
- `[element.ts:EnMenu.adaptPresentation]` Selects `replacementMode` for submenus when `touchPresentation` is true or `viewportWidth + 0.5 < parentWidth * 2 + gap`; `[element.ts:EnMenu.activateHover]` never hover-opens a submenu in `replacementMode`.
- `[element.ts:EnMenu.inSafeTriangle]` Uses cross-product triangle containment between `pointerOrigin` and the open child surface's nearest vertical edge (`+/-8px`) to delay hover switching by 350ms.
- `[interaction-controller.ts:MenuInteractionController.keyDown]` Ignores events owned by nested `en-menu`/`en-context-menu` hosts, modifier keys, Space, and multi-char keys; excludes elements with a `slot` attribute from the typeahead label.
- `[position-controller.ts:MenuPositionController.sync]` Sets `--_en-menu-visibility: hidden` only on initial measurement; rebinding an already visible menu preserves visibility so active focus is not hidden.
- `[template.ts:menuTemplate]` Switches surface `role` from `'menu'` to `'presentation'` and omits `aria-label` while `view.replaced` is true.

## Side Effects
- `[element.ts:EnMenu.connectedCallback]` Attaches `keydown`, `pointermove`, `pointerover`, `pointerdown`, and `pointerout` listeners on `this` and starts a `MutationObserver` on `this` (`subtree`, `childList`, `attributes: ['slot','hidden','inert','disabled','action','type','name','checked','for','id']`), cleaned up in `disconnectedCallback()`.
- `[element.ts:EnMenu.connectTrigger]` Attaches `keydown` listener on `trigger` and mutates `menuHasPopup`/`menuExpanded` on `en-menu-item` triggers (restored in `disconnectTrigger()` if unchanged).
- `[element.ts:EnMenu.readChildren]` Registers/releases slotted `en-menu-item` ownership via `ownMenuItem()`, deselects peer radios when a checked radio is added, closes child submenus whose trigger is disconnected/unavailable/disabled, and toggles `data-replaced` on `surface`.
- `[element.ts:EnMenu.revealCurrent]` Mutates `surface.scrollTop` to keep the current roving item visible after geometry changes.
- `[element.ts:EnMenu.pointerOver]` Schedules a 350ms `setTimeout` (`hoverTimer`), cleared in `clearHover()`/`disconnectedCallback()`.
- `[element.ts:EnMenu.closeForTab]` Synchronously calls `hide('tab')`, `syncPopover()`, and `restoreFocus(trigger)`, calling `event.preventDefault()` on `Shift+Tab` when focus lands on `trigger`.
- `[interaction-controller.ts:MenuInteractionController.hostConnected]` Attaches a `keydown` listener on `host` backed by an `AbortController` aborted in `hostDisconnected()`.
- `[position-controller.ts:MenuPositionController.position]` Writes CSS custom properties (`--_en-menu-replacement-width`, `--_en-menu-x`, `--_en-menu-y`, `--_en-menu-viewport-width`, `--_en-menu-max-height`, `--_en-menu-visibility`) on `popup.style` and starts/stops `PopupMeasurement` observers.

## Verification
- Run: `npm run test:fast`
