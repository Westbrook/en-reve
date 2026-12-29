# Navigation (`en-navigation`)

> Page or section navigation with authored native anchors in an encapsulated landmark.
The application owns link content, attributes and current state. No router, selection
model or custom activation event is installed; current-link changes reveal ancestor groups.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/navigation/](/en-reve/components/navigation/)
- **Explicit registration**: `import '@en-reve/elements/define/navigation.js';`
- **Class import (pure, registers nothing)**: `import { EnNavigation } from '@en-reve/elements/navigation.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/navigation.js';
```

```html
<en-navigation id="demo-target" label="Document sections">
  <a href="#overview" aria-current="page">Overview</a>
  <a href="#tokens">Tokens</a>
  <a href="#accessibility">Accessibility</a>
</en-navigation>
```

## When to Use

- Delivering page or section navigation with authored native anchors in an encapsulated landmark.
The application owns link content, attributes and current state. No router, selection
model or custom activation event is installed; current-link changes reveal ancestor groups. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/navigation-group.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/navigation-group.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `collapse-at` | `string` | `''` | Property: collapseAt | Opt-in viewport breakpoint, e.g. 48rem. Empty disables responsive disclosure. |
| `label` | `string` | `'Navigation'` | Property: label | Accessible name of the internal navigation landmark. Supply a contextual, localized name. |
| `layout` | `'inline' \| 'sidebar'` | `'inline'` | Property: layout | Flat wrapping links (default), or vertical sidebar links and groups. |
| `open` | `boolean` | `false` | Property: open | Compact expansion; retained independently of the always-expanded wide layout. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `sticky` | `boolean` | `false` | Property: sticky | Allow host-level sticky positioning when measured geometry is supplied by the consumer. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `collapseAt` | `string` | `''` | Attribute: collapse-at | Opt-in viewport breakpoint, e.g. 48rem. Empty disables responsive disclosure. |
| `label` | `string` | `'Navigation'` | Attribute: label | Accessible name of the internal navigation landmark. Supply a contextual, localized name. |
| `layout` | `'inline' \| 'sidebar'` | `'inline'` | Attribute: layout; Reflects to attribute | Flat wrapping links (default), or vertical sidebar links and groups. |
| `open` | `boolean` | `false` | Attribute: open; Reflects to attribute | Compact expansion; retained independently of the always-expanded wide layout. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `sticky` | `boolean` | `false` | Attribute: sticky; Reflects to attribute | Allow host-level sticky positioning when measured geometry is supplied by the consumer. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('./disclosure.js').DisclosureChangeEvent` | Cancelable tentative user or API disclosure proposal. |
| `en-toggle` | `import('./disclosure.js').DisclosureToggleEvent` | Noncancelable terminal state notification: Accepted user or API compact disclosure change, with detail.open. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Native navigation content, ordinarily direct anchors with author-owned attributes and phrasing content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The named native navigation landmark. |
| `::part(control)` | Compact navigation summary, hidden in wide layout. |
| `::part(disclosure)` | Responsive native details container, when collapse-at is set. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-navigation-active-background` | — | Current or hovered link surface. |
| `--en-navigation-active-color` | — | Current or hovered link color. |
| `--en-navigation-background` | — | Navigation surface color. |
| `--en-navigation-border-color` | — | Navigation divider color. |
| `--en-navigation-color` | — | Ordinary link color. |
| `--en-navigation-current-background` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-current-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-current-indicator-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-current-indicator-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-gap` | — | Space between links. |
| `--en-navigation-hover-background` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-hover-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-link-radius` | — | Link corner radius. |
| `--en-navigation-offset` | — | Sticky block-start inset within the consuming scroll context. |
| `--en-navigation-position` | — | Set to sticky after measuring the host; defaults to static. |
| `--en-navigation-press-duration` | — | navigation held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-navigation-pressed-background` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-navigation-pressed-color` | — | navigation held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-navigation-pressed-offset` | — | navigation held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-navigation-pressed-scale` | — | navigation held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-navigation-pressed-shadow` | — | navigation held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-navigation-release-duration` | — | navigation held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-navigation-z-index` | — | Sticky navigation stacking level. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `requestOpen` | Propose expansion with en-change and return its outcome. Property writes remain silent; completion is semantic, not visual. |
| `revealCurrent` | Open enclosing groups of the non-hidden current link without moving focus or changing routes. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
