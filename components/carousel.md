# Carousel (`en-carousel`)

> Finite, slot-first horizontal carousel. No media fetching or slide cloning.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/carousel/](/en-reve/components/carousel/)
- **Explicit registration**: `import '@en-reve/elements/define/carousel.js';`, `import '@en-reve/elements/define/carousel-slide.js';`
- **Class import (pure, registers nothing)**: `import { EnCarousel } from '@en-reve/elements/carousel.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/carousel.js';
import '@en-reve/elements/define/carousel-slide.js';
```

```html
<en-carousel id="demo-target" label="Theme previews" style="inline-size:min(100%,28rem)">
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 1</strong> — Default Editorial</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 2</strong> — Observatory Glass</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 3</strong> — Sleeve Print</div></en-carousel-slide>
</en-carousel>
```

## When to Use

- Delivering finite, slot-first horizontal carousel. No media fetching or slide cloning. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.
- **Child registration**: Requires explicit registration of authored child descriptors (@en-reve/elements/define/carousel-slide.js). Internal generated sub-elements register automatically.
- **Required authored child definitions**: `@en-reve/elements/define/carousel-slide.js`

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autoplay` | `boolean` | `false` | Property: autoplay | Opt-in rotation, always controllable with the first button. |
| `boundary-controls` | `boolean` | `false` | Property: boundaryControls | Include First/Last in an enabled controls row; never enables the row itself. |
| `carousel-label` | `string` | `'carousel'` | Property: carouselLabel | Localized role descriptions and scrolling-surface name. |
| `controls` | `'none' \| 'auto' \| 'always'` | `'none'` | Property: controls | Optional main navigation row. none (default) omits it; auto requires multiple windows; always preserves disabled controls. |
| `empty-label` | `string` | `'No slides'` | Property: emptyLabel | Localized empty text. |
| `first-label` | `string` | `'First'` | Property: firstLabel | Localized visible collection boundary shortcuts. |
| `index` | `number` | — | Property: index | Zero-based leading slide; writes are silent and clamped to the last full window. |
| `interval` | `number` | `7000` | Property: interval | Rotation delay in milliseconds; minimum 5000, default 7000. |
| `label` | `string` | `'Slides'` | Property: label | Accessible group name. |
| `last-label` | `string` | `'Last'` | Property: lastLabel | — |
| `list-label` | `string` | `'Slides as a paginated list'` | Property: listLabel | — |
| `loop` | `boolean` | `false` | Property: loop | Wrap button/API navigation at boundaries; native scrolling remains finite. |
| `navigation` | `'none' \| 'positions' \| 'thumbnails'` | `'none'` | Property: navigation | Optional leading-window picker. Missing thumbnails fall back to position numbers. |
| `next-label` | `string` | `'Next slide'` | Property: nextLabel | — |
| `next-page-label` | `string` | `'Next page'` | Property: nextPageLabel | — |
| `overscan` | `number` | `2` | Property: overscan | Additional slides mounted on each side of the visible window. |
| `page-size` | `number` | `10` | Property: pageSize | Maximum entries per page in list mode. |
| `pick-label` | `string` | `'Show {position}: {label}'` | Property: pickLabel | Localized button name; {position} contains the visible range and {label} the leading slide label. |
| `picker-label` | `string` | `'Choose slides'` | Property: pickerLabel | Localized picker group name. |
| `picker-range-label` | `string` | `'Showing choices {start}–{end} of {total}'` | Property: pickerRangeLabel | Localized visible picker range; {start}, {end}, {total} are leading-window positions. |
| `position-label` | `string` | `'{current} of {total}'` | Property: positionLabel | Localized visible position; {current}, {end}, {total} placeholders. |
| `previous-label` | `string` | `'Previous slide'` | Property: previousLabel | Localized navigation/control labels. |
| `previous-page-label` | `string` | `'Previous page'` | Property: previousPageLabel | — |
| `range-label` | `string` | `'{current}–{end} of {total}'` | Property: rangeLabel | Localized multiple-visible-slide range, with {current}, {end}, {total}. |
| `reading-mode` | `'carousel' \| 'list'` | `'carousel'` | Property: readingMode | Paginated, ordinary list reading alternative for data collections. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `slide-label` | `string` | `'slide'` | Property: slideLabel | — |
| `slides-per-view` | `number` | `1` | Property: slidesPerView | Number of equal-width slides shown; CSS may override this responsively. |
| `start-label` | `string` | `'Start slide rotation'` | Property: startLabel | — |
| `stop-label` | `string` | `'Stop slide rotation'` | Property: stopLabel | — |
| `viewport-label` | `string` | `'Slides. Use Left and Right arrows to browse.'` | Property: viewportLabel | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `autoplay` | `boolean` | `false` | Attribute: autoplay | Opt-in rotation, always controllable with the first button. |
| `boundaryControls` | `boolean` | `false` | Attribute: boundary-controls | Include First/Last in an enabled controls row; never enables the row itself. |
| `carouselLabel` | `string` | `'carousel'` | Attribute: carousel-label | Localized role descriptions and scrolling-surface name. |
| `controls` | `'none' \| 'auto' \| 'always'` | `'none'` | Attribute: controls | Optional main navigation row. none (default) omits it; auto requires multiple windows; always preserves disabled controls. |
| `currentKey` | `string \| undefined` | — | JavaScript property; Read only | Stable key of the leading item. undefined in authored mode or an empty collection. |
| `emptyLabel` | `string` | `'No slides'` | Attribute: empty-label | Localized empty text. |
| `firstLabel` | `string` | `'First'` | Attribute: first-label | Localized visible collection boundary shortcuts. |
| `index` | `number` | — | Attribute: index; Reflects to attribute | Zero-based leading slide; writes are silent and clamped to the last full window. |
| `interval` | `number` | `7000` | Attribute: interval | Rotation delay in milliseconds; minimum 5000, default 7000. |
| `items` | `readonly CarouselItem[] \| undefined` | — | JavaScript property | Optional keyed collection. undefined uses authored slides; null is a legacy input alias; an empty array is an empty collection. Assign a new array after changes. |
| `label` | `string` | `'Slides'` | Attribute: label | Accessible group name. |
| `lastLabel` | `string` | `'Last'` | Attribute: last-label | — |
| `listLabel` | `string` | `'Slides as a paginated list'` | Attribute: list-label | — |
| `loop` | `boolean` | `false` | Attribute: loop | Wrap button/API navigation at boundaries; native scrolling remains finite. |
| `navigation` | `'none' \| 'positions' \| 'thumbnails'` | `'none'` | Attribute: navigation | Optional leading-window picker. Missing thumbnails fall back to position numbers. |
| `nextLabel` | `string` | `'Next slide'` | Attribute: next-label | — |
| `nextPageLabel` | `string` | `'Next page'` | Attribute: next-page-label | — |
| `overscan` | `number` | `2` | Attribute: overscan | Additional slides mounted on each side of the visible window. |
| `pageSize` | `number` | `10` | Attribute: page-size | Maximum entries per page in list mode. |
| `pickerLabel` | `string` | `'Choose slides'` | Attribute: picker-label | Localized picker group name. |
| `pickerRangeLabel` | `string` | `'Showing choices {start}–{end} of {total}'` | Attribute: picker-range-label | Localized visible picker range; {start}, {end}, {total} are leading-window positions. |
| `pickLabel` | `string` | `'Show {position}: {label}'` | Attribute: pick-label | Localized button name; {position} contains the visible range and {label} the leading slide label. |
| `positionLabel` | `string` | `'{current} of {total}'` | Attribute: position-label | Localized visible position; {current}, {end}, {total} placeholders. |
| `previousLabel` | `string` | `'Previous slide'` | Attribute: previous-label | Localized navigation/control labels. |
| `previousPageLabel` | `string` | `'Previous page'` | Attribute: previous-page-label | — |
| `rangeLabel` | `string` | `'{current}–{end} of {total}'` | Attribute: range-label | Localized multiple-visible-slide range, with {current}, {end}, {total}. |
| `readingMode` | `'carousel' \| 'list'` | `'carousel'` | Attribute: reading-mode; Reflects to attribute | Paginated, ordinary list reading alternative for data collections. |
| `renderItem` | `((item: CarouselItem, index: number) => unknown) \| undefined` | — | JavaScript property | Application-owned content inside the managed en-carousel-slide (or li in list reading mode). Invoked only for mounted items; never return the slide/list-item wrapper. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `slideLabel` | `string` | `'slide'` | Attribute: slide-label | — |
| `slidesPerView` | `number` | `1` | Attribute: slides-per-view | Number of equal-width slides shown; CSS may override this responsively. |
| `startLabel` | `string` | `'Start slide rotation'` | Attribute: start-label | — |
| `stopLabel` | `string` | `'Stop slide rotation'` | Attribute: stop-label | — |
| `viewportLabel` | `string` | `'Slides. Use Left and Right arrows to browse.'` | Attribute: viewport-label | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('./events.js').CarouselChangeEvent` | Cancelable zero-based leading-index change with previous, proposed and reason. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Direct en-carousel-slide children in reading order. |
| `next` | Noninteractive next-control icon/content. |
| `previous` | Noninteractive previous-control icon/content. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(announcement)` | Polite manual-navigation status. |
| `::part(base)` | Named carousel group. |
| `::part(controls)` | Navigation and position layout. |
| `::part(first)` | Optional first-window shortcut in controls. |
| `::part(last)` | Optional last-window shortcut in controls. |
| `::part(next)` | Next en-button host. |
| `::part(picker)` | Scrollable slide-position navigation group. |
| `::part(picker-button)` | Native position/thumbnail button. |
| `::part(picker-current)` | Current leading-window button. |
| `::part(picker-number)` | Visible thumbnail position. |
| `::part(picker-range)` | Visible contiguous picker range. |
| `::part(picker-tooltip-surface)` | Thumbnail hover/focus tooltip surface. |
| `::part(position)` | Visible position. |
| `::part(previous)` | Previous en-button host. |
| `::part(reading-item)` | List entry. |
| `::part(reading-list)` | Paginated list alternative. |
| `::part(rotation)` | Start/stop en-button host. |
| `::part(slide)` | Mounted keyed slide host. |
| `::part(thumbnail)` | Decorative thumbnail image. |
| `::part(track)` | Native horizontal extent for a keyed collection. |
| `::part(viewport)` | Focusable native scrolling surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-carousel-background` | — | Slide surface. |
| `--en-carousel-border-color` | — | Slide boundary. |
| `--en-carousel-gap` | — | Slide/control spacing. |
| `--en-carousel-radius` | — | Viewport and slide corners. |
| `--en-carousel-slides-per-view` | — | Positive integer visible-slide count; overrides slides-per-view. |
| `--en-carousel-viewport-size` | — | Stable keyed collection frame height; defaults to 22rem. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `goTo` | Navigate to a leading slide and emit a cancellable change. |
| `goToKey` | Legacy key-found result: true even if navigation is canceled. Use requestGoToKey for the semantic outcome. |
| `next` | Advance one slide, keeping focus on the activating control. |
| `pause` | Stop rotation until an explicit play request. |
| `play` | Explicitly restart optional rotation; reduced motion still prevents rotation. |
| `previous` | Move back one slide. |
| `requestGoToKey` | Request semantic navigation by collection key. A commit does not imply scroll/animation completion. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
