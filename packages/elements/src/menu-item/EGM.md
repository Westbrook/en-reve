# Menu Item

## Overview
Command, checkbox, and radio menu item custom element (`EnMenuItem`, tag `en-menu-item`) participating in `EnMenu` ownership, roving focus, transactional `en-change` checked/radio state, and cancelable `en-action` command intent.

## Interface
- `[index.ts:EnMenuItem]` Re-exports `EnMenuItem` from `./element.js`.
- `[element.ts:EnMenuItem]` `EnElement` subclass with properties `action`, `type` (`'command' | 'checkbox' | 'radio'`, reflected), `name`, `checked` (reflected, custom getter/setter), `menuHasPopup` (attr `aria-haspopup`), `menuExpanded` (attr `aria-expanded`), `disabled` (reflected); styles `[foundationStyles, blockHostStyles, menuItemStyles]`; `focus(options?)` delegating to shadow `<button>`; and `HTMLElementTagNameMap` entry for `'en-menu-item'`.
- `[template.ts:MenuItemView]` Interface `{ disabled, type, checked, hasPopup?, expanded?, tabStop, activate(event) }`.
- `[template.ts:menuItemTemplate]` Lit template rendering `<button class="en-menu-item" type="button">` with parts `control`, `option`, `option-disabled`, `checkmark`, `label`, `submenu-indicator`, `shortcut` and slots `prefix`, default, `suffix`, `shortcut`.

## Invariants
- `[element.ts:EnMenuItem.activate]` Ignores clicks when `event.defaultPrevented`, `disabled`, disconnected, `menuHasPopup === 'menu'` (owned by bound submenu), or when an owning menu is not `ready()` or does not `owns(this)`.
- `[element.ts:EnMenuItem.activate]` Clicking an already-checked radio is a no-op (`previous === proposed`); `dispatchChange` stages `#checked` and unchecks radio peers coherently, committing only if `disabled`, connection, `type`, `name`, `parentElement`, `owner`, peer revisions, and the exact radio peer set remain unchanged; on `superseded` outcome, unmodified staged peers are restored.
- `[element.ts:EnMenuItem.activate]` Command activation requires non-empty `action` and only invokes `owner.accepted(revision)` if `dispatchAction` is uncanceled and `disabled`, `action`, `owner`, `parentElement`, and `isConnected` remain unchanged.
- `[element.ts:EnMenuItem.render]` Treats command items without `action` or `menuHasPopup === 'menu'` as disabled, and `[template.ts:menuItemTemplate]` uses `aria-disabled` rather than native `disabled` so disabled items remain keyboard-discoverable.
- `[element.ts:EnMenuItem.checked]` Author writes increment `#revision` and `#stateRevision` and call `menuItemOwner(this)?.radioSelected(this)` when setting a radio item to true (also enforced in `updated()` on `type`/`name` changes).
- `[template.ts:menuItemTemplate]` Maps `type` to role `menuitemcheckbox`/`menuitemradio`/`menuitem`, omits `aria-checked` for command items, omits `aria-expanded` when `hasPopup` is undefined, and renders the submenu chevron only when `hasPopup === 'menu'`.

## Side Effects
- `[element.ts:EnMenuItem.constructor]` Registers with module-level registries via `registerMenuCheckState()` and `registerFocusParticipant()` (mutating shadow `<button>.tabIndex` and calling `requestUpdate()` on `tabStop` changes).
- `[element.ts:EnMenuItem.activate]` Dispatches synchronous cancelable `'en-change'` (via `dispatchChange`) or `'en-action'` (via `dispatchAction`), calls `event.preventDefault()` if canceled, and invokes `owner.radioSelected(this)` or `owner.accepted(revision)`.
- `[element.ts:EnMenuItem.focus]` Delegates DOM focus to the shadow root's `<button>` element.

## Verification
- Run: `npm run test:fast`
