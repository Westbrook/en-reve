# Link (`en-link`)

> A standalone native link. Consumers own destination validation and routing.
Use light-DOM native anchors in navigation, sidebar and breadcrumbs; this
component's private shadow anchor does not participate in those composites.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/link/](/en-reve/components/link/)
- **Explicit registration**: `import '@en-reve/elements/define/link.js';`
- **Class import (pure, registers nothing)**: `import { EnLink } from '@en-reve/elements/link.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/link.js';
```

```html
<en-link id="demo-target" href="#api-reference">Inspect accessibility contract</en-link>
```

## When to Use

- Navigating between documents, routes, or in-page #fragment landmarks with full browser link affordances.

## When Not to Use

- Triggering stateful mutations or opening modals without a real href — use <en-button> instead of <a href="#">.

## Lighter Native CSS Option (`@en-reve/styles/links.css`)

Inside ordinary prose or server-rendered navigation lists where Shadow DOM encapsulation is unnecessary, apply the portable link stylesheet to native <a> elements.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/links.css';

// <a class="en-link" href="/guides/">Read the handbook</a>
```

## Anatomy & Child Registration

- **Semantic owner**: Native <a> anchor inside open ShadowRoot preserving browser middle-click, context-menu, drag, and visited-link semantics.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Moves focus to the anchor. |
| `Enter` | Follows the resolved href target (Shift/Cmd/Ctrl modifiers open new window/tab natively). |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `download` | `string \| undefined` | `undefined` | Property: download | Optional download filename; an empty string requests browser naming. |
| `href` | `string \| undefined` | `undefined` | Property: href | Navigation destination. Without href the anchor is not interactive. |
| `rel` | `string` | `''` | Property: rel | Native link relationship; _blank defaults to noopener. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `target` | `string \| undefined` | `undefined` | Property: target | Native browsing-context target, for example _blank. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `download` | `string \| undefined` | `undefined` | Attribute: download | Optional download filename; an empty string requests browser naming. |
| `href` | `string \| undefined` | `undefined` | Attribute: href | Navigation destination. Without href the anchor is not interactive. |
| `rel` | `string` | `''` | Attribute: rel | Native link relationship; _blank defaults to noopener. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `target` | `string \| undefined` | `undefined` | Attribute: target | Native browsing-context target, for example _blank. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Descriptive link text. |
| `prefix` | Decorative leading content. |
| `suffix` | Decorative trailing content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | The native anchor. |

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
