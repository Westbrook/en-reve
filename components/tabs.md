# Tabs (`en-tabs`)

> Tabs with automatic or manual activation, roving focus and persistent panels.
Give each tab/panel pair the same unique value and, for SSR, stable author-supplied IDs.
Arrow keys move along orientation; Home/End find boundaries; Enter/Space activate.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/tabs/](/en-reve/components/tabs/)
- **Explicit registration**: `import '@en-reve/elements/define/tabs.js';`, `import '@en-reve/elements/define/tab.js';`, `import '@en-reve/elements/define/tab-panel.js';`
- **Class import (pure, registers nothing)**: `import { EnTabs } from '@en-reve/elements/tabs.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tabs.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
```

```html
<en-tabs id="demo-target" label="Asset inspector" value="tokens" style="inline-size:min(100%,28rem)">
  <en-tab id="pg-tab-tokens" slot="tab" value="tokens">Tokens</en-tab>
  <en-tab id="pg-tab-layers" slot="tab" value="layers">Layers</en-tab>
  <en-tab id="pg-tab-export" slot="tab" value="export">Export</en-tab>
  <en-tab-panel id="pg-panel-tokens" slot="panel" value="tokens"><p style="margin:0.75rem 0 0">Semantic accent, radius, and motion pairs resolved cleanly.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-layers" slot="panel" value="layers"><p style="margin:0.75rem 0 0">3 visible artboards aligned to the 4px baseline grid.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-export" slot="panel" value="export"><p style="margin:0.75rem 0 0">Ready to export SVG, PNG, and CSS custom properties.</p></en-tab-panel>
</en-tabs>
```

## When to Use

- Switching between peer views of the same context (such as Preview, Code, and Events) while preserving inactive panel state.

## When Not to Use

- Sequential multi-step wizard flows — use <en-progress-steps> or <en-questionnaire>.
- Primary site-wide URL navigation — use <en-navigation> with real <a> links.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/tab.js, @en-reve/elements/define/tab-panel.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/tab.js`, `@en-reve/elements/define/tab-panel.js`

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
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | Property: activation | — |
| `label` | `string` | `''` | Property: label | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Property: orientation | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Property: value | Selected tab key. An explicit write, including empty, suppresses the silent initial fallback. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | Attribute: activation; Reflects to attribute | — |
| `label` | `string` | `''` | Attribute: label | — |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Attribute: orientation; Reflects to attribute | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Attribute: value; Reflects to attribute | Selected tab key. An explicit write, including empty, suppresses the silent initial fallback. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ChangeDetail<string>>` | Cancelable tentative selected key; cancellation preserves the previous panel unless an author write supersedes it. |

## Slots

| Slot | Description |
| --- | --- |
| `panel` | en-tab-panel content elements. |
| `tab` | en-tab label elements. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Tabs wrapper. |
| `::part(panels)` | Panel group wrapper. |
| `::part(tab-list)` | Labeled tablist wrapper. |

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
