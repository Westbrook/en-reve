# Toggle Button (`en-toggle-button`)

> A persistent toggle action. Native click covers pointer, Enter and Space.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/toggle-button/](/en-reve/components/toggle-button/)
- **Explicit registration**: `import '@en-reve/elements/define/toggle-button.js';`
- **Class import (pure, registers nothing)**: `import { EnToggleButton } from '@en-reve/elements/toggle-button.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/toggle-button.js';
```

```html
<en-toggle-button id="demo-target" variant="secondary" pressed>Grid snap</en-toggle-button>
```

## When to Use

- Binary pressed/unpressed controls (such as formatting toggles or pin actions) exposing aria-pressed and cancelable en-change.
- Pairing with <en-tooltip> for supplemental labels or shortcuts — tooltips accept toggle-button triggers directly, including under scoped registries.

## When Not to Use

- Opening a popover, dialog, menu, or color picker — those surfaces intentionally exclude toggle-button triggers so aria-pressed never mixes with aria-haspopup/aria-expanded.
- Form field yes/no settings with persistent helper descriptions — use <en-switch> or <en-checkbox>.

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
| `Enter / Space` | Toggles pressed state and dispatches cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | Prevents activation using native button semantics. |
| `icon-only` | `boolean` | `false` | Property: iconOnly | Square icon action with a visually hidden label. Place the visible icon in `slot="prefix"` or `slot="suffix"` (the default slot is visually hidden). |
| `loading` | `boolean` | `false` | Property: loading | Marks the action busy and prevents repeated activation. |
| `pressed` | `boolean \| 'mixed'` | — | Property: pressed | Persistent state. Mixed activates to true. Author assignments are silent. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'secondary'` | Property: variant | Visual emphasis. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Prevents activation using native button semantics. |
| `iconOnly` | `boolean` | `false` | Attribute: icon-only; Reflects to attribute | Square icon action with a visually hidden label. Place the visible icon in `slot="prefix"` or `slot="suffix"` (the default slot is visually hidden). |
| `loading` | `boolean` | `false` | Attribute: loading; Reflects to attribute | Marks the action busy and prevents repeated activation. |
| `pressed` | `boolean \| 'mixed'` | — | Attribute: pressed; Reflects to attribute | Persistent state. Mixed activates to true. Author assignments are silent. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'secondary'` | Attribute: variant; Reflects to attribute | Visual emphasis. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<boolean \| 'mixed'>` | Tentative pressed state; cancel to restore, author writes win. |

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
