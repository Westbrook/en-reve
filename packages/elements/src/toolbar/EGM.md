# Toolbar

## Overview
Named action group (`en-toolbar`) that uses roving button navigation for direct buttons or automatically falls back to ordinary Tab order and group semantics when arbitrary interactive or unknown custom children are present or `keyboard-navigation="tab"` is set (`[element.ts:EnToolbar]`, `[template.ts:toolbarTemplate]`).

## Interface
- `[element.ts:EnToolbar]` / `[index.ts:EnToolbar]` Class extending `EnElement` and registered in `HTMLElementTagNameMap` as `'en-toolbar'`.
- `[element.ts:EnToolbar.properties]` / `[element.ts:EnToolbar.constructor]` Reactive properties: `label` (`'Actions'`), `orientation` (`'horizontal'|'vertical'`, reflected, default `'horizontal'`), `keyboardNavigation` (`keyboard-navigation`, `'auto'|'tab'`, reflected, default `'auto'`).
- `[template.ts:toolbarTemplate]` / `[template.ts:ToolbarView]` Template helper and view type.

## Invariants
- `[element.ts:EnToolbar.usesNativeNavigation]` / `[element.ts:EnToolbar.items]` / `[template.ts:toolbarTemplate]` In `tab` mode or when any unslotted child outside `button`/`en-button`/`en-toggle-button` contains an interactive element or unknown custom element (`localName` containing `'-'`), `usesNativeNavigation()` returns `true`, switching `role` to `'group'`, omitting `aria-orientation`, and returning `[]` from `items()` to release roving leases.
- `[element.ts:EnToolbar.usesNativeNavigation]` During SSR (`!this.children`), returns `false` unless `keyboardNavigation === 'tab'`.
- `[element.ts:EnToolbar.items]` Defers initial roving membership until all unslotted `en-button` and `en-toggle-button` children have upgraded (`'updateComplete' in child`) so an earlier custom button is not bypassed by a native button.
- `[element.ts:EnToolbar.constructor]` Roving focus skips items matching `:disabled`, `[disabled]`, `[loading]`, `[aria-disabled='true']`, `[hidden]`, `[inert]`, zero client rects, or computed `visibility === 'hidden'`.

## Side Effects
- `[element.ts:EnToolbar.constructor]` / `[element.ts:EnToolbar.observeButtonUpgrade]` Attaches `RovingFocusController` (with `claimFocusParticipant`, `keydownCapture: true`, `recoverFocus: true`) and `ChildUpgrades` watcher for `en-button`/`en-toggle-button` upgrades.
- `[element.ts:EnToolbar.connectedCallback]` / `[element.ts:EnToolbar.disconnectedCallback]` Registers a `MutationObserver` on `this` (`childList`, `subtree`, and 14 state/interactivity attributes) and disconnects it on disconnect.

## Verification
- Run: `npm run test:fast`
