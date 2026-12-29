# Pagination (`en-pagination`)

> Native page actions with bounded direct access; data retrieval belongs to the application.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/pagination/](/en-reve/components/pagination/)
- **Explicit registration**: `import '@en-reve/elements/define/pagination.js';`
- **Class import (pure, registers nothing)**: `import { EnPagination } from '@en-reve/elements/pagination.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/pagination.js';
```

```html
<en-pagination id="demo-target" label="Results pages" page="2" count="8"></en-pagination>
```

## When to Use

- Delivering native page actions with bounded direct access; data retrieval belongs to the application. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `cancel-label` | `string` | `"Cancel"` | Property: cancelLabel | Direct-page dismissal text. |
| `direct-label` | `string` | `"Choose a page"` | Property: directLabel | Accessible inline ellipsis action and direct-page popover name. |
| `disabled` | `boolean` | `false` | Property: disabled | Disables all page actions. |
| `go-label` | `string` | `"Go to page"` | Property: goLabel | Direct-page action text. |
| `has-next` | `boolean` | `false` | Property: hasNext | Enables Next when page-count is zero; ignored for known totals. |
| `label` | `string` | `"Pagination"` | Property: label | Accessible navigation label. |
| `next-label` | `string` | `"Next page"` | Property: nextLabel | Localized Next action accessible name; retain visible words when slotting text. |
| `page` | `number` | `1` | Property: page | One-based current page. Finite values are floored and bounded by known totals. |
| `page-count` | `number` | `1` | Property: pageCount | Number of available pages; zero explicitly means unknown. |
| `page-label` | `string` | `"Page {page}"` | Property: pageLabel | Numbered action name; substitutes {page} and {pages}. |
| `page-number-label` | `string` | `"Page number"` | Property: pageNumberLabel | Direct-page numeric field label. |
| `previous-label` | `string` | `"Previous page"` | Property: previousLabel | Localized Previous action accessible name; retain visible words when slotting text. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `status-label` | `string` | `"Page {page} of {pages}"` | Property: statusLabel | Known-total status; substitutes {page} and {pages}. |
| `unknown-status-label` | `string` | `"Page {page}"` | Property: unknownStatusLabel | Unknown-total status; substitutes {page}. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `cancelLabel` | `string` | `"Cancel"` | Attribute: cancel-label | Direct-page dismissal text. |
| `directLabel` | `string` | `"Choose a page"` | Attribute: direct-label | Accessible inline ellipsis action and direct-page popover name. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disables all page actions. |
| `goLabel` | `string` | `"Go to page"` | Attribute: go-label | Direct-page action text. |
| `hasNext` | `boolean` | `false` | Attribute: has-next | Enables Next when page-count is zero; ignored for known totals. |
| `label` | `string` | `"Pagination"` | Attribute: label | Accessible navigation label. |
| `nextLabel` | `string` | `"Next page"` | Attribute: next-label | Localized Next action accessible name; retain visible words when slotting text. |
| `page` | `number` | `1` | Attribute: page | One-based current page. Finite values are floored and bounded by known totals. |
| `pageCount` | `number` | `1` | Attribute: page-count | Number of available pages; zero explicitly means unknown. |
| `pageLabel` | `string` | `"Page {page}"` | Attribute: page-label | Numbered action name; substitutes {page} and {pages}. |
| `pageNumberLabel` | `string` | `"Page number"` | Attribute: page-number-label | Direct-page numeric field label. |
| `previousLabel` | `string` | `"Previous page"` | Attribute: previous-label | Localized Previous action accessible name; retain visible words when slotting text. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `statusLabel` | `string` | `"Page {page} of {pages}"` | Attribute: status-label | Known-total status; substitutes {page} and {pages}. |
| `unknownStatusLabel` | `string` | `"Page {page}"` | Attribute: unknown-status-label | Unknown-total status; substitutes {page}. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('../events.js').PaginationChangeEvent` | Single cancelable tentative page change; detail is {previous, proposed, reason}. |

## Slots

| Slot | Description |
| --- | --- |
| `next` | Noninteractive Next button content; defaults to a directional icon. |
| `previous` | Noninteractive Previous button content; defaults to a directional icon. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(actions)` | Full-width action layout and scrollport; flex when expanded, grid when compact. |
| `::part(base)` | Labelled navigation. |
| `::part(cancel)` | Dismisses direct-page entry without changing the page. |
| `::part(compact-status)` | Current-page text inside the compact middle group. |
| `::part(control)` | Every native page action button. |
| `::part(direct)` | Direct-page popover. |
| `::part(direct-summary)` | Inline ellipsis action opening direct-page entry. |
| `::part(expanded-status)` | Current-page text below expanded controls. |
| `::part(gap)` | Decorative omitted-page indicator. |
| `::part(go)` | Direct-page action button. |
| `::part(jump)` | Direct-page numeric field and action. |
| `::part(middle)` | Compact status and direct-page chooser group. |
| `::part(next)` | Next page button. |
| `::part(page)` | Individual numbered page button; current page has aria-current=page. |
| `::part(page-input)` | Native direct-page number input. |
| `::part(pages)` | Bounded numbered page actions. |
| `::part(previous)` | Previous page button. |
| `::part(status)` | Current page text; intentionally not a live region. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-button-background` | — | Shared action surface override. |
| `--en-button-border-color` | — | Shared action border override. |
| `--en-button-color` | — | Shared action text override. |
| `--en-button-radius` | — | Shared action corner radius. |
| `--en-control-min-size` | — | Shared minimum button block size. |
| `--en-pagination-align` | — | Logical expanded group/status alignment: start, center (default), or end. Compact layout retains edge controls. |
| `--en-pagination-gap` | — | Action/cell gap; defaults to --en-space-actions. |
| `--en-pagination-page-min-inline-size` | — | Numbered cell minimum; defaults to shared control and target size. |
| `--en-pagination-status-gap` | — | Status/disclosure separation; defaults to --en-space-1. |
| `--en-space-actions` | — | Shared fallback for action spacing. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
