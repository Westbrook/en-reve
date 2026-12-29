# Button (`en-button`)

> An action button with native keyboard and disabled behavior.
This initial button is type="button"; form submission belongs to its consumer.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/button/](/en-reve/components/button/)
- **Explicit registration**: `import '@en-reve/elements/define/button.js';`
- **Class import (pure, registers nothing)**: `import { EnButton } from '@en-reve/elements/button.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/button.js';
```

```html
<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">
  <en-button id="demo-target" variant="primary">Publish release</en-button>
  <en-button variant="secondary">Save draft</en-button>
  <en-button variant="ghost">Cancel</en-button>
</div>
```

## When to Use

- Triggering immediate in-page actions, dialog openers, or native <form> submission/reset.
- Surfaces needing coordinated primary, secondary, ghost, or danger emphasis across all 18 compiled themes.

## When Not to Use

- Navigating to a URL or route — use <en-link> or a native <a> so middle-click, copy-link, and SEO crawlability work.
- Binary on/off state that persists while pressed — use <en-toggle-button> (aria-pressed) or <en-switch>.

## Lighter Native CSS Option (`@en-reve/styles/buttons.css`)

For static server-rendered triggers that do not need Shadow DOM slot composition, icon-only label enforcement, or custom element press state, style a native <button> directly with the shared token-backed helper.

```html
import '@en-reve/tokens/default.css';
import '@en-reve/styles/buttons.css';

// <button type="button" class="en-button" data-variant="primary">Publish</button>
```

## Anatomy & Child Registration

- **Semantic owner**: Native <button> inside open ShadowRoot with tactile press-state tokens, aria-pressed state (toggle), and optional form submit/reset delegation.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Moves keyboard focus into and out of the button with a :focus-visible contour. |
| `Enter / Space` | Activates the button (and submits/resets an owning <form> when configured). |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | Prevents activation using native button semantics. |
| `icon-only` | `boolean` | `false` | Property: iconOnly | Square icon action with a visually hidden label. Place the visible icon in `slot="prefix"` or `slot="suffix"` (the default slot is visually hidden). |
| `loading` | `boolean` | `false` | Property: loading | Marks the action busy and prevents repeated activation. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Property: variant | Visual emphasis. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Prevents activation using native button semantics. |
| `iconOnly` | `boolean` | `false` | Attribute: icon-only; Reflects to attribute | Square icon action with a visually hidden label. Place the visible icon in `slot="prefix"` or `slot="suffix"` (the default slot is visually hidden). |
| `loading` | `boolean` | `false` | Attribute: loading; Reflects to attribute | Marks the action busy and prevents repeated activation. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Attribute: variant; Reflects to attribute | Visual emphasis. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Default label content, used when no named label is supplied. Visually hidden in `icon-only` mode; place visual icons in `slot="prefix"` or `slot="suffix"`. |
| `label` | Full accessible action label. Icon-only mode visually hides it (and default-slot text) without removing its name; no external `.sr-only` CSS is needed. Keep it present while loading. |
| `prefix` | Decorative content before the label (required for the visible icon in `icon-only` mode when `suffix` is unused; pass `size="inherit"` on `<en-icon>` to match button sizes). |
| `suffix` | Decorative content after the label (may hold the visible icon in `icon-only` mode when `prefix` is unused). |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | The button surface. |
| `::part(indicator)` | Decorative busy indicator, shown while loading. |
| `::part(label)` | The label container. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-button-background` | — | Action surface fill. |
| `--en-button-border-color` | — | Action border color. |
| `--en-button-color` | — | Action label color. |
| `--en-button-focus-color` | — | Immediate primary focus contour color. |
| `--en-button-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-button-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-button-focus-offset` | — | Signed primary focus contour offset. |
| `--en-button-focus-width` | — | Immediate primary focus contour width. |
| `--en-button-hover-background` | — | Enabled hover background refinement; precedes broad button paint across variants. |
| `--en-button-hover-color` | — | Enabled hover color refinement; precedes broad button paint across variants. |
| `--en-button-inline-padding` | — | Text-button inline padding; takes precedence over shared control-inline-padding. Icon buttons retain their own geometry. |
| `--en-button-inline-size` | — | Inline size of the button outside an en-button-group (defaults to auto). |
| `--en-button-popup-pressed-offset` | — | Held popup-trigger translation; inherits ordinary button motion unless refined. |
| `--en-button-popup-pressed-scale` | — | Held popup-trigger scale; inherits ordinary button motion unless refined. |
| `--en-button-press-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-button-pressed-background` | — | Enabled pressed background refinement; precedes broad button paint across variants. |
| `--en-button-pressed-color` | — | Enabled pressed color refinement; precedes broad button paint across variants. |
| `--en-button-pressed-offset` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-button-pressed-scale` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-button-pressed-shadow` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-button-radius` | — | Action corner radius; falls back to shared control-radius. |
| `--en-button-release-duration` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-button-rest-background` | — | Enabled rest background refinement; precedes broad button paint across variants. |
| `--en-button-rest-color` | — | Enabled rest color refinement; precedes broad button paint across variants. |
| `--en-button-shadow` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-control-inline-padding` | — | Shared horizontal control padding. |
| `--en-control-min-size` | — | Minimum control block size; also the inline floor in icon-only mode. |
| `--en-control-radius` | — | Shared corner radius when button-radius is unset. |
| `--en-duration-focus-enter` | — | Supplemental halo and field-accent entry duration. |
| `--en-duration-focus-exit` | — | Supplemental halo and field-accent exit duration. |
| `--en-ease-focus-enter` | — | Supplemental focus entry timing function. |
| `--en-ease-focus-exit` | — | Supplemental focus exit timing function. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Moves focus to the native control. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
