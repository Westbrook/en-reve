# Activity Feed (`en-activity-feed`)

> Authored or keyed activity history. The application owns records, ordering and transport.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/activity-feed/](/en-reve/components/activity-feed/)
- **Explicit registration**: `import '@en-reve/elements/define/activity-feed.js';`, `import '@en-reve/elements/define/activity-item.js';`
- **Class import (pure, registers nothing)**: `import { EnActivityFeed } from '@en-reve/elements/activity-feed.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/activity-feed.js';
import '@en-reve/elements/define/activity-item.js';
```

```html
<en-activity-feed id="demo-target" label="Recent project activity" style="inline-size:min(100%,28rem)">
  <strong slot="header">Today</strong>
  <en-activity-item author="Ada Lovelace" label="Tokens compiled" datetime="2026-12-25T10:15:00Z" time-label="10:15 UTC">Promoted dark-mode contrast pairs.</en-activity-item>
  <en-activity-item author="Grace Hopper" label="SSR receipt sealed" datetime="2026-12-25T11:02:00Z" time-label="11:02 UTC">Verified 0.0000 CLS across 180 runs.</en-activity-item>
</en-activity-feed>
```

## When to Use

- Delivering authored or keyed activity history. The application owns records, ordering and transport. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Lighter Native CSS Option (`@en-reve/styles/scroll-area.css`)

When you only need token-themed scrollbars and overscroll containment on an ordinary overflow container (without follow-latest or pagination state), use the CSS scroll-area helper instead of a wrapper custom element.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/scroll-area.css';

// <div class="en-scroll-area" tabindex="0" style="max-block-size:16rem;overflow:auto">...</div>
```

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/activity-item.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/activity-item.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `announcement` | `string` | `''` | Property: announcement | Explicit concise polite announcement; no activity body is automatically announced. |
| `cancel-label` | `string` | `'Cancel loading'` | Property: cancelLabel | — |
| `current-label` | `string` | `'Up to date'` | Property: currentLabel | Localized no-pending-updates label. |
| `cursor` | `string` | `''` | Property: cursor | Opaque application cursor sent to the next en-load-request. |
| `empty` | `boolean` | `false` | Property: empty | Explicit empty state; does not inspect or delete authored content. |
| `empty-label` | `string` | `'No activity yet.'` | Property: emptyLabel | Localized empty fallback. |
| `error` | `string` | `''` | Property: error | Recoverable data load error; loaded history is retained. |
| `has-more` | `boolean` | `false` | Property: hasMore | Display the load-more request button. |
| `label` | `string` | `'Activity'` | Property: label | Accessible list name. |
| `loading` | `boolean` | `false` | Property: loading | Loading indication; retains current items and blocks repeat requests. |
| `loading-label` | `string` | `'Loading activity…'` | Property: loadingLabel | Localized loading fallback. |
| `mode` | `CollectionMode\|'list'\|'paged'` | `'list'` | Property: mode | all mounts every record; virtual windows measured rows; paginated mounts the current page. Legacy list/paged aliases remain accepted. |
| `more-label` | `string` | `'Load older activity'` | Property: moreLabel | Localized load-more label. |
| `next-label` | `string` | `'Older page'` | Property: nextLabel | — |
| `page` | `number` | `1` | Property: page | One-based full-content reading page, clamped to the available data when rendered. |
| `page-label` | `string` | `'Page {page} of {pages}'` | Property: pageLabel | — |
| `page-size` | `number` | `20` | Property: pageSize | Entries per full-content reading page; positive integers, default 20. |
| `pending` | `number` | `0` | Property: pending | Count of buffered incoming items, supplied by the app. |
| `previous-label` | `string` | `'Newer page'` | Property: previousLabel | — |
| `retry-label` | `string` | `'Retry older activity'` | Property: retryLabel | Localized retry, cancellation and paging controls. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `updates` | `boolean` | `false` | Property: updates | Keep the update button present, including its unavailable Up to date state. |
| `updates-label` | `string` | `'Show updates ({count})'` | Property: updatesLabel | Localized show-updates text; {count} becomes the pending count. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `announcement` | `string` | `''` | Attribute: announcement | Explicit concise polite announcement; no activity body is automatically announced. |
| `cancelLabel` | `string` | `'Cancel loading'` | Attribute: cancel-label | — |
| `currentLabel` | `string` | `'Up to date'` | Attribute: current-label | Localized no-pending-updates label. |
| `cursor` | `string` | `''` | Attribute: cursor | Opaque application cursor sent to the next en-load-request. |
| `empty` | `boolean` | `false` | Attribute: empty | Explicit empty state; does not inspect or delete authored content. |
| `emptyLabel` | `string` | `'No activity yet.'` | Attribute: empty-label | Localized empty fallback. |
| `error` | `string` | `''` | Attribute: error | Recoverable data load error; loaded history is retained. |
| `hasMore` | `boolean` | `false` | Attribute: has-more | Display the load-more request button. |
| `items` | `readonly ActivityRecord[]\|undefined` | `undefined` | JavaScript property | Undefined preserves authored slots; an array opts into the keyed data API. Replace arrays for edits. |
| `label` | `string` | `'Activity'` | Attribute: label | Accessible list name. |
| `loading` | `boolean` | `false` | Attribute: loading | Loading indication; retains current items and blocks repeat requests. |
| `loadingLabel` | `string` | `'Loading activity…'` | Attribute: loading-label | Localized loading fallback. |
| `loadState` | `ActivityLoadStateDetail` | — | JavaScript property; Read only | Latest managed request status. Author-owned loading presentation is independent. |
| `mode` | `CollectionMode\|'list'\|'paged'` | `'list'` | Attribute: mode; Reflects to attribute | all mounts every record; virtual windows measured rows; paginated mounts the current page. Legacy list/paged aliases remain accepted. |
| `moreLabel` | `string` | `'Load older activity'` | Attribute: more-label | Localized load-more label. |
| `nextLabel` | `string` | `'Older page'` | Attribute: next-label | — |
| `page` | `number` | `1` | Attribute: page | One-based full-content reading page, clamped to the available data when rendered. |
| `pageLabel` | `string` | `'Page {page} of {pages}'` | Attribute: page-label | — |
| `pageSize` | `number` | `20` | Attribute: page-size | Entries per full-content reading page; positive integers, default 20. |
| `pending` | `number` | `0` | Attribute: pending | Count of buffered incoming items, supplied by the app. |
| `pendingCount` | `number` | — | JavaScript property; Read only | Count of keyed incoming entries waiting for explicit reveal. |
| `previousLabel` | `string` | `'Newer page'` | Attribute: previous-label | — |
| `renderItem` | `((item:ActivityRecord,index:number)=>unknown)\|undefined` | `undefined` | JavaScript property | Optional renderer for the managed en-activity-item's body/author/avatar/metadata/attachments/actions slots. Never return another listitem wrapper. |
| `retryLabel` | `string` | `'Retry older activity'` | Attribute: retry-label | Localized retry, cancellation and paging controls. |
| `scrollElement` | `HTMLElement\|null` | — | JavaScript property; Read only | Internal virtual scroll surface, or null in authored/full-list/paged mode. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `updates` | `boolean` | `false` | Attribute: updates | Keep the update button present, including its unavailable Up to date state. |
| `updatesLabel` | `string` | `'Show updates ({count})'` | Attribute: updates-label | Localized show-updates text; {count} becomes the pending count. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<ActionDetail<'show-updates'\|'load-more'>>` | Cancelable show-updates or load-more request. Authored mode only requests; data mode reveals the buffer or starts en-load-request after acceptance. Focus is not moved. |
| `en-load-request` | `ActivityLoadRequestEvent` | Cancelable older-page request; synchronously claim respondWith, or use complete/fail callbacks. |
| `en-load-state-change` | `ActivityLoadStateChangeEvent` | Noncancelable loading, loaded, empty, error or canceled-to-idle status. |
| `en-page-change` | `ActivityPageChangeEvent` | Cancelable tentative page proposal; previous, proposed and reason. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | en-activity-item entries in authored reading order. |
| `empty` | Empty-state explanation and optional recovery actions. |
| `footer` | Optional pagination or other application-owned controls. |
| `header` | Optional visible grouping heading/context. |
| `loading` | Loading presentation; previously loaded entries remain readable. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(announcement)` | Explicit polite status text, separate from the list. |
| `::part(base)` | Feed layout. |
| `::part(cancel-load)` | Cancel the active data-page request. |
| `::part(empty)` | Empty-state container. |
| `::part(error)` | Failed data-page request explanation. |
| `::part(group-context)` | Current virtual reading group, also provided as each listitem description. |
| `::part(group-heading)` | Explicit date/group boundary heading. |
| `::part(list)` | Named list containing authored items. |
| `::part(load-more)` | Older-activity button host. |
| `::part(loading)` | Loading-state container. |
| `::part(pagination)` | Full-page reading navigation. |
| `::part(row)` | Keyed data record wrapper. |
| `::part(updates)` | Show-updates button host. |
| `::part(viewport)` | Optional bounded virtual scrolling surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-activity-gap` | — | Space between entries and feed sections. |
| `--en-activity-viewport-size` | — | Virtual history block size; defaults to 28rem. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `bufferItems` | Queue newest-first incoming records without changing reading position, mounted rows or focus. |
| `cancelLoad` | Abort the active request, report idle once, and retain entries/cursor. Late responses are ignored. |
| `goToPage` | Propose a loaded reading page. The page is tentative during dispatch; author writes supersede rollback. |
| `invalidateMeasurements` | Call after offscreen theme/font/density changes that alter estimated geometry. |
| `requestGoToPage` | Request a loaded page; unavailable means no data or a nonfinite page. Commit is semantic state, not render completion. |
| `requestOlder` | Ask for older records. Returns request acceptance, not completion. Callback-only consumers must complete, fail or cancel. |
| `scrollToKey` | Reveal a loaded key; paged mode selects its full page. Does not move focus. |
| `showUpdates` | Explicitly reveal the buffer, preserving the virtual viewport's first visible key. Returns false if canceled. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
