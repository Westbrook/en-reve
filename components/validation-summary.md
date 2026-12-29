# Validation Summary (`en-validation-summary`)

> Application-owned errors with native links and explicit focus. Does not validate or submit forms.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/validation-summary/](/en-reve/components/validation-summary/)
- **Explicit registration**: `import '@en-reve/elements/define/validation-summary.js';`
- **Class import (pure, registers nothing)**: `import { EnValidationSummary } from '@en-reve/elements/validation-summary.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/validation-summary.js';

const el = document.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { target: 'demo-target', message: 'Enter a project title.' },
    { target: 'demo-target', message: 'Select a release date.' },
  ];
}
```

```html
<en-validation-summary id="demo-target" heading="Two fields need attention" style="inline-size:min(100%,26rem)"></en-validation-summary>
```

## When to Use

- Delivering application-owned errors with native links and explicit focus. Does not validate or submit forms. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `description` | `string` | `''` | Property: description | Plain-text guidance fallback; assigned description slot content takes precedence. |
| `heading` | `string` | `'There is a problem'` | Property: heading | Visible heading fallback; supply localized wording. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `description` | `string` | `''` | Attribute: description | Plain-text guidance fallback; assigned description slot content takes precedence. |
| `heading` | `string` | `'There is a problem'` | Attribute: heading | Visible heading fallback; supply localized wording. |
| `items` | `readonly ValidationIssue[]` | `[]` | JavaScript property | Ordered errors using same-root field IDs and the same wording as field errors. Replace the array to update. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<'focus', ValidationIssue>>` | Cancelable focus command with action=focus and data={target,message}. Cancel when the app must reveal a different panel or resolve a target across roots. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct native anchors with same-document fragment hrefs; children take precedence over items. |
| `description` | Guidance before the error list; assigned content overrides the description attribute/property. |
| `heading` | Visible heading, falling back to heading attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Focusable, named summary region. |
| `::part(description)` | Slot-owned guidance; inherited text styling, with layout owned by its content. |
| `::part(error)` | Invalid child-authoring feedback. |
| `::part(heading)` | Summary heading. |
| `::part(item)` | Individual issue. |
| `::part(link)` | Error's field link. |
| `::part(list)` | Error list. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-validation-summary-padding` | — | Summary padding; falls back to panel spacing. |
| `--en-validation-summary-radius` | — | Summary corners; falls back to panel radius. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Move focus to the summary after failed validation and updateComplete. Never called automatically. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
