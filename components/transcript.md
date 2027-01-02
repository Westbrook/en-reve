# Transcript (`en-transcript`)

> Keyed streaming transcript. Following is opt-in, stops when a reader scrolls
away, and resumes only at the end or through the visible Latest action.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/transcript/](/en-reve/components/transcript/)
- **Explicit registration**: `import '@en-reve/elements/define/transcript.js';`
- **Class import (pure, registers nothing)**: `import { EnTranscript } from '@en-reve/elements/transcript.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/transcript.js';

const el = document.querySelector('#demo-target');
if (el && 'messages' in el) {
  el.messages = [
    { id: 'm1', author: 'Ada Lovelace', text: 'Checked forced-colors fallbacks on en-dialog.' },
    { id: 'm2', author: 'Grace Hopper', text: 'Confirmed 0.0000 CLS on build-time DSD.' },
    { id: 'm3', author: 'You', text: 'Ready to tag the milestone snapshot.', outgoing: true },
  ];
}
```

```html
<en-transcript id="demo-target" label="Design review transcript" follow-latest style="inline-size:min(100%,28rem);max-block-size:12rem"></en-transcript>
```

## When to Use

- Delivering keyed streaming transcript. Following is opt-in, stops when a reader scrolls
away, and resumes only at the end or through the visible Latest action. with built-in theme token inheritance and SSR/DSD hydration parity.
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
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `follow-latest` | `boolean` | `false` | Property: followLatest | — |
| `label` | `string` | `'Conversation'` | Property: label | — |
| `latest-label` | `string` | `'Latest messages'` | Property: latestLabel | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `followLatest` | `boolean` | `false` | Attribute: follow-latest | — |
| `label` | `string` | `'Conversation'` | Attribute: label | — |
| `latestLabel` | `string` | `'Latest messages'` | Attribute: latest-label | — |
| `messages` | `readonly TranscriptMessage[]` | `[]` | JavaScript property | — |
| `renderMessage` | `((message: TranscriptMessage, index: number) => unknown) \| undefined` | `undefined` | JavaScript property | Optional renderer for rich message body/slots inside the managed en-chat-message wrapper; do not return another en-chat-message. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

_None._

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(latest)` | Explicit return-to-latest control. |
| `::part(viewport)` | Bounded native scrolling region. |

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `scrollToLatest` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
