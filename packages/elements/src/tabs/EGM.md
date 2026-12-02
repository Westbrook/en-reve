# Tabs

## Overview
Tabs coordinator (`en-tabs`) managing slotted `en-tab` and `en-tab-panel` children with roving tabindex, automatic or manual activation, ARIA ID linkage, and cancelable `en-change` transactions.

## Interface
- `[index.ts:EnTabs]` Re-exports `EnTabs`.
- `[tabs.ts:EnTabs]` Custom element (`en-tabs` in `HTMLElementTagNameMap`) extending `EnElement` with properties `value` (String, reflected, `noAccessor: true`, getter/setter), `label` (default `''`), `orientation` (`'horizontal' | 'vertical'`, reflected, default `'horizontal'`), `activation` (`'automatic' | 'manual'`, reflected, default `'automatic'`), slots `tab` and `panel`, CSS parts `base`, `tab-list`, `panels`, and cancelable `en-change` event.
- `[template.ts:TabsView]` View interface (`label`, `orientation`).
- `[template.ts:tabsTemplate]` Lit template rendering `.en-tabs` (`part="base"`, `data-orientation`), `.en-tab-list` (`part="tab-list"`, `role="tablist"`, `aria-label`, `aria-orientation`) with `slot[name="tab"]`, and `part="panels"` with `slot[name="panel"]`.

## Invariants
- `[tabs.ts:EnTabs.value]` Public writes increment `authorRevision`, coerce `null`/`undefined` to `''`, and suppress the silent initial fallback.
- `[tabs.ts:EnTabs.readChildren]` Filters slotted children to defined `en-tab` (`'disabled' in element && 'value' in element`) and `en-tab-panel` (`'value' in element`) elements; silently defaults `value` to the first available tab with a non-empty `value` only when `!this.value && this.authorRevision === 0`.
- `[tabs.ts:EnTabs.available]` A tab is available iff `!tab.disabled && interactionAvailable(tab)`.
- `[tabs.ts:EnTabs.activate]` No-ops if tab is unavailable, has empty `value`, or `tab.value === this.value`; `canCommit` requires `this.owns(tab) && this.available(tab) && tab.value === next`.
- `[tabs.ts:EnTabs.onKeyDown]` Ignores events with `defaultPrevented`, `altKey`, `ctrlKey`, or `metaKey`; wraps arrow navigation across enabled tabs; reverses `ArrowLeft`/`ArrowRight` in RTL for horizontal orientation; auto-activates on arrow move only when `activation !== 'manual'`.

## Side Effects
- `[tabs.ts:EnTabs.connectedCallback]` Attaches `keydown` and `click` listeners on the host and starts a `MutationObserver` on `this` (`childList`, `subtree`, `attributes: ['value', 'disabled', 'id', 'hidden', 'inert', 'style', 'class', 'slot']`); `[tabs.ts:EnTabs.disconnectedCallback]` removes listeners and disconnects the observer.
- `[tabs.ts:EnTabs.readChildren]` Registers children with `ChildUpgrades` and assigns generated `id` values to child `en-tab` and `en-tab-panel` elements lacking an `id`.
- `[tabs.ts:EnTabs.syncChildren]` Mutates child `en-tab` attributes (`role`, `aria-selected`, `aria-disabled`, `aria-controls`, `tabIndex`) and child `en-tab-panel` attributes (`role`, `aria-labelledby`, `hidden`); calls `selected?.focus()` if focus was inside a panel being hidden.
- `[tabs.ts:EnTabs.onClick]` / `[tabs.ts:EnTabs.onKeyDown]` Calls `focus()` on the target tab, calls `event.preventDefault()` on handled keys, and invokes `activate`.
- `[tabs.ts:EnTabs.activate]` Dispatches cancelable `en-change` via `dispatchChange`.

## Verification
- Run: `npm run test:fast`
