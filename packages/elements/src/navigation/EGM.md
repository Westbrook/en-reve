# Navigation

## Overview
Implements the `en-navigation` custom element (`EnNavigation`) for page or section navigation over authored native anchors, with opt-in responsive `<details>`/`<summary>` compact disclosure (`NavigationDisclosure`) and automatic ancestor `en-navigation-group` expansion when `aria-current` changes.

## Interface
- `[disclosure.ts:DisclosureReason]` Union type `'toggle' | 'escape' | 'api'` for disclosure change reasons.
- `[disclosure.ts:DisclosureChangeEvent]` `ChangeEvent<boolean, DisclosureReason>` for cancelable `'en-change'` proposals.
- `[disclosure.ts:DisclosureToggleEvent]` `CustomEvent<{ readonly open: boolean }>` for noncancelable terminal `'en-toggle'` notifications.
- `[disclosure.ts:DisclosureEventMap]` Event map declaring `'en-change'` and `'en-toggle'`.
- `[disclosure.ts:NavigationDisclosure]` Helper class exposing `value: boolean`, `write(value)`, `propose(value, reason)`, and `notify()`.
- `[element.ts:EnNavigation]` Custom element class (`HTMLElementTagNameMap['en-navigation']`) extending `EnElement<DisclosureEventMap>` with reactive properties `label`, `sticky`, `layout` (`'inline' | 'sidebar'`), `collapseAt` (`collapse-at`), and `open` (getter/setter).
- `[element.ts:EnNavigation.requestOpen]` Method proposing compact open state via `'en-change'` with reason `'api'` and returning `ChangeOutcome`.
- `[element.ts:EnNavigation.revealCurrent]` Method opening enclosing `en-navigation-group` ancestors of the active non-hidden `aria-current` link.
- `[element.ts:EnNavigation.render]` Exposes default slot (via `slottedNavigationTemplate`) and CSS parts `base`, `disclosure`, `control`.
- `[index.ts:EnNavigation]` Re-exports `EnNavigation` and all exported types from `./element.js`.

## Invariants
- `[disclosure.ts:NavigationDisclosure.write]` Authoritative `open` writes increment `revision` and call `host.requestUpdate('open', previous)` silently without emitting `'en-change'` or `'en-toggle'`.
- `[disclosure.ts:NavigationDisclosure.propose]` Uses `dispatchChange` with `getRevision`, staging, and rollback; emits `'en-toggle'` via `notify()` only on commit.
- `[element.ts:EnNavigation.current]` Selects only the first `a[aria-current]:not([aria-current="false"])` whose closest `en-navigation` is `this` and that has no `[hidden]` ancestor.
- `[element.ts:EnNavigation.render]` Renders `<details>` only when `collapseAt` is non-empty and forces `details.open` true whenever `!ready || !compact || open`.
- `[element.ts:EnNavigation.activateSummary]` Intercepts summary clicks only when `ready && compact && !event.defaultPrevented`, prevents native toggle, proposes `!open` with reason `'toggle'`, and syncs `details.open` to `this.open`.
- `[element.ts:EnNavigation.keydown]` Handles `Escape` only when `!event.defaultPrevented && compact && details?.open`, prevents default, stops propagation, proposes `false` with reason `'escape'`, syncs `details.open`, and focuses `summary` if closed.
- `[element.ts:EnNavigation.willUpdate]` Moves focus to `summary` when `open` transitions to `false` in `compact` mode while `ownerDocument.activeElement` is inside `this`.
- `[element.ts:EnNavigation.resize]` Sets `open = true` when transitioning into compact mode with focus inside `this`, and transfers focus from `summary` to the first visible link or group summary when leaving compact mode.

## Side Effects
- `[element.ts:EnNavigation.connectedCallback]` Creates and attaches a `MutationObserver` on `this` (`subtree`, `childList`, `attributes: ['aria-current', 'hidden']`) and registers a `MediaQueryList` `'change'` listener via `configureMedia()`.
- `[element.ts:EnNavigation.disconnectedCallback]` Disconnects `MutationObserver` and removes the `MediaQueryList` `'change'` listener.
- `[element.ts:EnNavigation.revealCurrent]` Mutates ancestor `en-navigation-group` elements by calling `setAttribute('open', '')` and setting `.open = true`.
- `[element.ts:EnNavigation.resize]` Schedules `requestAnimationFrame` after `updateComplete` and calls `.focus()` on a visible link or nested group `summary`; `[element.ts:EnNavigation.willUpdate]` and `[element.ts:EnNavigation.keydown]` call `.focus()` on `summary`.
- `[disclosure.ts:NavigationDisclosure.propose]` Dispatches cancelable `'en-change'` and terminal `'en-toggle'` (`[disclosure.ts:NavigationDisclosure.notify]`) events on the host.

## Verification
- Run: `npm run test:fast`
