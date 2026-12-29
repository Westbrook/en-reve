# Data Table (`en-data-table`)

> Optional records-and-columns facade over the same native table helpers used by en-table.
Supply JavaScript items, columns and stable getKey; no HTML strings are evaluated.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/data-table/](/en-reve/components/data-table/)
- **Explicit registration**: `import '@en-reve/elements/define/data-table.js';`
- **Class import (pure, registers nothing)**: `import { EnDataTable } from '@en-reve/elements/data-table.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/data-table.js';

const el = document.querySelector('#demo-target');
if (el && 'columns' in el) {
  el.getKey = row => row.id;
  el.columns = [
    { key: 'pkg', label: 'Package', rowHeader: true, renderCell: row => row.pkg },
    { key: 'layer', label: 'Responsibility', renderCell: row => row.layer },
    { key: 'status', label: 'Status', renderCell: row => row.status },
  ];
  el.items = [
    { id: 'tokens', pkg: '@en-reve/tokens', layer: 'Theme & token compiler', status: 'Verified' },
    { id: 'styles', pkg: '@en-reve/styles', layer: 'Portable CSS & adapters', status: 'Verified' },
    { id: 'elements', pkg: '@en-reve/elements', layer: '98 custom elements', status: 'Verified' },
    { id: 'ssr', pkg: '@en-reve/ssr', layer: 'Declarative Shadow DOM', status: 'Verified' },
  ];
}
```

```html
<en-data-table id="demo-target" label="Design system packages" caption="Verified workspace packages" page-size="4" style="inline-size:min(100%,32rem)"></en-data-table>
```

## When to Use

- Structured record collections needing sorting, pagination, virtual windowing, or keyed row selection.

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
| `caption` | `string` | `''` | Property: caption | — |
| `disabled` | `boolean` | `false` | Property: disabled | Disables generated selection, sorting and page actions, not custom cell content. |
| `empty-label` | `string` | `'No records.'` | Property: emptyLabel | — |
| `label` | `string` | `'Data table'` | Property: label | — |
| `mode` | `TableMode` | `'paginated'` | Property: mode | Paginated by default. virtual (legacy: windowed) omits records; keep a full-content reading alternative. |
| `page` | `number` | — | Property: page | — |
| `page-label` | `string` | `'Table pages'` | Property: pageLabel | — |
| `page-size` | `number` | `20` | Property: pageSize | — |
| `selection` | `'none'\|'multiple'` | `'none'` | Property: selection | — |
| `selection-column-label` | `string` | `'Selection'` | Property: selectionColumnLabel | Localized, visually hidden selection-column heading. |
| `selection-label` | `string` | `'Select {row}'` | Property: selectionLabel | Localized template; {row} is replaced with rowLabel(item). |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `sticky` | `'header'\|'footer'\|'both'\|'none'` | `'header'` | Property: sticky | — |
| `sticky-selection` | `'start'\|'none'` | `'start'` | Property: stickySelection | Keep selection at logical inline-start while scrolling; use none to opt out. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `caption` | `string` | `''` | Attribute: caption | — |
| `columns` | `readonly TableColumn<T>[]` | `[]` | JavaScript property | Native cell renderers, labels, widths and optional local sort comparators. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disables generated selection, sorting and page actions, not custom cell content. |
| `emptyLabel` | `string` | `'No records.'` | Attribute: empty-label | — |
| `filter` | `((item:T)=>boolean)\|undefined` | — | JavaScript property | Optional local filter; filtering precedes sorting and windowing. |
| `getKey` | `(item:T)=>string` | `item=>(item as {id:string}).id` | JavaScript property | Defaults to item.id. Stable keys must not derive from row position. |
| `items` | `readonly T[]` | `[]` | JavaScript property | Replace the array to update records; duplicate or blank string keys are rejected. |
| `label` | `string` | `'Data table'` | Attribute: label | — |
| `mode` | `TableMode` | `'paginated'` | Attribute: mode; Reflects to attribute | Paginated by default. virtual (legacy: windowed) omits records; keep a full-content reading alternative. |
| `page` | `number` | — | Attribute: page | — |
| `pageLabel` | `string` | `'Table pages'` | Attribute: page-label | — |
| `pageSize` | `number` | `20` | Attribute: page-size | — |
| `rowLabel` | `(item:T)=>string` | `item=>this.getKey(item)` | JavaScript property | Localized record name for the checkbox; defaults to the stable key. |
| `scrollElement` | `HTMLElement\|null` | — | JavaScript property; Read only | Browser-only scrolling element, null before rendering. |
| `selectedKeys` | `readonly string[]` | — | JavaScript property | — |
| `selection` | `'none'\|'multiple'` | `'none'` | Attribute: selection | — |
| `selectionColumnLabel` | `string` | `'Selection'` | Attribute: selection-column-label | Localized, visually hidden selection-column heading. |
| `selectionLabel` | `string` | `'Select {row}'` | Attribute: selection-label | Localized template; {row} is replaced with rowLabel(item). |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `sort` | `TableSort\|undefined` | — | JavaScript property | — |
| `sortLabel` | `((label:string,direction:TableSort['direction'])=>string)\|undefined` | — | JavaScript property | — |
| `sticky` | `'header'\|'footer'\|'both'\|'none'` | `'header'` | Attribute: sticky | — |
| `stickySelection` | `'start'\|'none'` | `'start'` | Attribute: sticky-selection | Keep selection at logical inline-start while scrolling; use none to opt out. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-page-change` | `DataTablePageChangeEvent` | Cancelable one-based page transaction; reason is pagination. |
| `en-selection-change` | `DataTableSelectionChangeEvent` | Cancelable selected-key array transaction; reason is checkbox. |
| `en-sort` | `DataTableSortEvent` | Cancelable sort transaction; reason is sort. |

## Slots

| Slot | Description |
| --- | --- |
| `after` | Application-owned content after the pager. |
| `before` | Application-owned content before the table. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(body)` | Native tbody. |
| `::part(caption)` | Table caption. |
| `::part(empty)` | Empty message cell. |
| `::part(header)` | Native thead. |
| `::part(pagination)` | en-pagination host. |
| `::part(pagination-control)` | Forwarded pagination button controls. |
| `::part(pagination-next)` | Forwarded next-page control. |
| `::part(pagination-page)` | Forwarded numbered page controls. |
| `::part(pagination-previous)` | Forwarded previous-page control. |
| `::part(surface)` | Inner en-table host. |
| `::part(table)` | Native table. |
| `::part(table-surface)` | Forwarded bordered table box; surface remains the host. |
| `::part(viewport)` | Exported table scrollport. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-data-table-min-inline-size` | — | Minimum native table width; defaults to 32rem. |
| `--en-data-table-selection-width` | — | Checkbox column width; defaults to 3.25rem, with a theme hit-target minimum. |
| `--en-data-table-viewport-size` | — | Maximum scrollport block size; defaults to 24rem. |
| `--en-table-row-selected-background` | — | Persistent selected row fill. |
| `--en-table-row-selected-color` | — | Selected row text. |
| `--en-table-row-selected-indicator-color` | — | Logical-start selected row marker. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `invalidateMeasurements` | Call after CSSOM/adopted stylesheet changes that can affect unseen rows. |
| `pin` | Retain a row while an application-owned overlay is open. Holds are counted. |
| `scrollToKey` | Request a keyed reveal without changing selection or focus. In paginated mode, opens the containing page. |
| `unpin` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
