# Table (`en-table`)

> An encapsulated scroll region around an authored native table.
Include tableStyles or table.css in the authored table's root for cell presentation.
Captions, headers, row order, sorting and native child interactions remain author-owned.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/table/](/en-reve/components/table/)
- **Explicit registration**: `import '@en-reve/elements/define/table.js';`
- **Class import (pure, registers nothing)**: `import { EnTable } from '@en-reve/elements/table.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/table.js';
```

```html
<en-table id="demo-target" label="Theme token summary" sticky style="inline-size:min(100%,30rem)">
  <table class="en-table">
    <thead>
      <tr><th scope="col">Role</th><th scope="col">Token</th><th scope="col">Contrast</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Primary action</th><td><code>--en-color-action</code></td><td>WCAG AA</td></tr>
      <tr><th scope="row">Control border</th><td><code>--en-color-boundary</code></td><td>3.0:1+</td></tr>
    </tbody>
  </table>
</en-table>
```

## When to Use

- Authored HTML tables needing sticky headers, scrollport containment, and token-consistent borders.

## When Not to Use

- Two-column key/value metadata summaries or card grids — use semantic <dl> lists or CSS Grid.

## Lighter Native CSS Option (`@en-reve/styles/table.css`)

When rendering small static tables without sticky scrollports, virtual windowing, or interactive sort/selection state, style a native <table> directly with @en-reve/styles/table.css.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/table.css';

// <table class="en-table"><caption>Tokens</caption>...</table>
```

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
| `label` | `string` | `'Table'` | Property: label | Accessible name of the scrolling region. Supply a contextual, localized name. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `sticky` | `'header' \| 'footer' \| 'both' \| 'none'` | `'header'` | Property: sticky | Sticky table regions. Headers remain visible by default; footers are opt-in. |
| `sticky-caption` | `boolean` | `false` | Property: stickyCaption | Keep a top caption visible while scrolling. Defaults to false. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | `'Table'` | Attribute: label | Accessible name of the scrolling region. Supply a contextual, localized name. |
| `scrollElement` | `HTMLElement \| null` | — | JavaScript property; Read only | The native scrolling element for scroll controllers and virtualized content. Available after updateComplete in the browser; null before rendering or during SSR. Use this reference for scrolling/measurement, and the viewport CSS part for styling. |
| `scrollInsets` | `Readonly<{ blockStart: number; blockEnd: number }>` | — | JavaScript property; Read only | Measured space reserved for sticky regions, for scroll and virtualization controllers. Values are CSS pixels, stable through scrolling, and zero before browser measurement. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `sticky` | `'header' \| 'footer' \| 'both' \| 'none'` | `'header'` | Attribute: sticky; Reflects to attribute | Sticky table regions. Headers remain visible by default; footers are opt-in. |
| `stickyCaption` | `boolean` | `false` | Attribute: sticky-caption; Reflects to attribute | Keep a top caption visible while scrolling. Defaults to false. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | One complete native table with authored caption, row groups, headers and cells. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | The bordered table surface. |
| `::part(viewport)` | The native overflow scroll region; focusable when content overflows. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-table-background` | — | Table surface fill. |
| `--en-table-border-color` | — | Surface border and cell divider color. |
| `--en-table-cell-block-padding` | — | Block cell inset; defaults to sized row spacing. |
| `--en-table-cell-inline-padding` | — | Inline cell inset; defaults to sized control spacing. |
| `--en-table-color` | — | Table text color. |
| `--en-table-footer-background` | — | Sticky footer fill; defaults to the table surface. |
| `--en-table-footer-color` | — | Sticky footer text color; defaults to table text. |
| `--en-table-header-background` | — | Column header fill. |
| `--en-table-header-color` | — | Column header text color. |
| `--en-table-radius` | — | Scroll surface corner radius. |
| `--en-table-row-hover-background` | — | Hovered data row fill. |
| `--en-table-row-selected-background` | — | Persistent selected row fill. |
| `--en-table-row-selected-color` | — | Selected row text. |
| `--en-table-row-selected-indicator-color` | — | Logical-start selected row marker. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
