# Tab Panel (`en-tab-panel`)

> A persistent tab panel owned by en-tabs. Inactive content stays mounted and is hidden.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/tab-panel/](/en-reve/components/tab-panel/)
- **Explicit registration**: `import '@en-reve/elements/define/tab-panel.js';`, `import '@en-reve/elements/define/tabs.js';`, `import '@en-reve/elements/define/tab.js';`
- **Class import (pure, registers nothing)**: `import { EnTabPanel } from '@en-reve/elements/tab-panel.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import '@en-reve/elements/define/tab.js';
```

```html
<en-tabs label="Inspector" value="details" style="inline-size:min(100%,24rem)">
  <en-tab id="pg-tab-details" slot="tab" value="details">Details</en-tab>
  <en-tab id="pg-tab-history" slot="tab" value="history">History</en-tab>
  <en-tab-panel id="demo-target" slot="panel" value="details"><p style="margin:0.75rem 0 0">Active tab panel associated via ARIA controls.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-history" slot="panel" value="history"><p style="margin:0.75rem 0 0">3 revisions recorded.</p></en-tab-panel>
</en-tabs>
```

## When to Use

- Switching between peer views of the same context (such as Preview, Code, and Events) while preserving inactive panel state.

## When Not to Use

- Sequential multi-step wizard flows — use <en-progress-steps> or <en-questionnaire>.
- Primary site-wide URL navigation — use <en-navigation> with real <a> links.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab` | Enters the tablist on the currently active tab (single Tab stop), then moves into the active tabpanel. |
| `ArrowRight / ArrowLeft` | Moves focus across horizontal tabs (ArrowDown / ArrowUp when orientation="vertical"). |
| `Home / End` | Moves focus to the first or last enabled tab. |
| `Enter / Space` | Activates the focused tab when activation="manual" (automatic mode activates on focus). |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Property: value | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | `''` | Attribute: value; Reflects to attribute | — |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Panel content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Content wrapper. |

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
