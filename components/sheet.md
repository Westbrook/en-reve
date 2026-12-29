# Sheet (`en-sheet`)

> Bottom modal sheet with discrete viewport-fraction snap points. Only the handle
captures dragging, so scrolling and selection in content retain native behavior.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/sheet/](/en-reve/components/sheet/)
- **Explicit registration**: `import '@en-reve/elements/define/sheet.js';`, `import '@en-reve/elements/define/button.js';`, `import '@en-reve/elements/define/checkbox.js';`
- **Class import (pure, registers nothing)**: `import { EnSheet } from '@en-reve/elements/sheet.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/sheet.js';
import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/checkbox.js';
```

```html
<div>
  <en-button id="demo-sheet-opener" variant="secondary">Open bottom sheet</en-button>
  <en-sheet id="demo-target" for="demo-sheet-opener" label="Export presets" placement="bottom">
    <p style="margin:0 0 0.75rem">Resizable sheet with keyboard-accessible snap points and top-layer dismissal.</p>
    <en-checkbox label="Embed ICC color profile" checked></en-checkbox>
  </en-sheet>
</div>
```

## When to Use

- Focused tasks, confirmations, or side-panel inspectors that require top-layer promotion, Escape dismissal, and deterministic focus return.
- Flows where cancelable en-change lets you guard unsaved edits before allowing the overlay to close.

## When Not to Use

- Never nest a modal <en-dialog> inside another modal dialog — step within one surface or complete the parent task first.
- Non-blocking contextual hints or lightweight menus — prefer <en-popover>, <en-menu>, or <en-tooltip>.

## Anatomy & Child Registration

- **Semantic owner**: Native <dialog> promoted to the browser top layer via showModal(), with inert background isolation, Escape/backdrop close negotiation, and automatic opener focus restoration.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Cycles focus strictly within the modal top-layer surface while background content remains inert. |
| `Escape` | Requests close via cancelable en-change; if not vetoed, closes and restores focus to the trigger. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `backdrop-dismiss` | `boolean` | `false` | Property: backdropDismiss | Legacy alias for closedBy='any'; setting false selects 'closerequest'. |
| `close-label` | `string` | `'Close'` | Property: closeLabel | Localized name for the native dismiss button. |
| `closedby` | `DialogClosedBy` | `"closerequest"` | Property: closedBy | Native dismissal policy. `any` includes outside clicks; `none` retains explicit close actions. |
| `description` | `string` | `''` | Property: description | Short confirmation description, associated with the native dialog. |
| `dismissible` | `boolean` | `true` | Property: dismissible | Legacy overall dismissal switch. False also hides the visible close action. |
| `for` | `string` | `''` | Property: for | Literal ID of an external native button or en-button in the same Document or ShadowRoot. |
| `initial-focus` | `string` | `''` | Property: initialFocus | ID of a focusable descendant to focus on opening; omit to use native autofocus. |
| `kind` | `'dialog' \| 'alertdialog'` | `'dialog'` | Property: kind | Semantic role of the actual native surface. |
| `label` | `string` | `''` | Property: label | Required, visible dialog title and accessible name. |
| `open` | `boolean` | — | Property: open | Open state, including a tentative value during en-change. Author writes are silent. |
| `placement` | `'start' \| 'end' \| 'left' \| 'right' \| 'top' \| 'bottom'` | `'bottom'` | Property: placement | Viewport edge. Start/end follow direction; left/right do not swap in RTL. With presentation="responsive", the compact view uses bottom without changing this value. |
| `presentation` | `'dialog' \| 'responsive'` | `'dialog'` | Property: presentation | Opt in to a bottom drawer at the responsive query; the same modal instance remains open. |
| `resize-label` | `string` | `'Sheet height'` | Property: resizeLabel | — |
| `responsive-query` | `string` | `overlayResponsiveQuery` | Property: responsiveQuery | CSS media query for responsive presentation. Default derives from the layout dialog-collapse token. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `snap` | `number` | — | Property: snap | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `backdropDismiss` | `boolean` | `false` | Attribute: backdrop-dismiss | Legacy alias for closedBy='any'; setting false selects 'closerequest'. |
| `closedBy` | `DialogClosedBy` | `"closerequest"` | Attribute: closedby; Reflects to attribute | Native dismissal policy. `any` includes outside clicks; `none` retains explicit close actions. |
| `closeLabel` | `string` | `'Close'` | Attribute: close-label | Localized name for the native dismiss button. |
| `description` | `string` | `''` | Attribute: description | Short confirmation description, associated with the native dialog. |
| `dismissible` | `boolean` | `true` | Attribute: dismissible | Legacy overall dismissal switch. False also hides the visible close action. |
| `for` | `string` | `''` | Attribute: for; Reflects to attribute | Literal ID of an external native button or en-button in the same Document or ShadowRoot. |
| `initialFocus` | `string` | `''` | Attribute: initial-focus | ID of a focusable descendant to focus on opening; omit to use native autofocus. |
| `kind` | `'dialog' \| 'alertdialog'` | `'dialog'` | Attribute: kind; Reflects to attribute | Semantic role of the actual native surface. |
| `label` | `string` | `''` | Attribute: label | Required, visible dialog title and accessible name. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state, including a tentative value during en-change. Author writes are silent. |
| `placement` | `'start' \| 'end' \| 'left' \| 'right' \| 'top' \| 'bottom'` | `'bottom'` | Attribute: placement; Reflects to attribute | Viewport edge. Start/end follow direction; left/right do not swap in RTL. With presentation="responsive", the compact view uses bottom without changing this value. |
| `presentation` | `'dialog' \| 'responsive'` | `'dialog'` | Attribute: presentation; Reflects to attribute | Opt in to a bottom drawer at the responsive query; the same modal instance remains open. |
| `resizeLabel` | `string` | `'Sheet height'` | Attribute: resize-label | — |
| `responsiveQuery` | `string` | `overlayResponsiveQuery` | Attribute: responsive-query | CSS media query for responsive presentation. Default derives from the layout dialog-collapse token. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `snap` | `number` | — | Attribute: snap | — |
| `snapPoints` | `readonly number[]` | `[.35, .65, .9]` | JavaScript property | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<boolean \| number>` | Boolean open change or numeric snap proposal (reason snap). |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Drawer body; flow content and controls. |
| `description` | Short supporting summary; replaces the description attribute/property fallback. |
| `footer` | Optional actions after the body. |
| `label` | Noninteractive title phrasing; falls back to the label attribute. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(body)` | Content container. |
| `::part(close)` | Native control of the internal icon-only en-button, forwarded through exportparts. |
| `::part(description)` | Supporting summary; inherits text styles without adding an empty layout box. |
| `::part(footer)` | Footer container. |
| `::part(handle)` | Keyboard and pointer resize control. |
| `::part(header)` | Heading and dismiss action. |
| `::part(heading)` | Visible drawer heading. |
| `::part(surface)` | Native modal drawer surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-dialog-enter-duration` | — | Optional family presentation; see the customization registry. |
| `--en-dialog-enter-ease` | — | Optional family presentation; see the customization registry. |
| `--en-dialog-exit-duration` | — | Optional family presentation; see the customization registry. |
| `--en-dialog-exit-ease` | — | Optional family presentation; see the customization registry. |
| `--en-duration-enter` | — | Optional native surface entry paint duration (0–500ms). |
| `--en-duration-exit` | — | Optional native surface exit paint duration (0–500ms); never delays state or focus. |
| `--en-duration-focus-enter` | — | Supplemental halo and field-accent entry duration. |
| `--en-duration-focus-exit` | — | Supplemental halo and field-accent exit duration. |
| `--en-ease-enter` | — | Native surface entry easing. |
| `--en-ease-exit` | — | Native surface exit easing. |
| `--en-ease-focus-enter` | — | Supplemental focus entry timing function. |
| `--en-ease-focus-exit` | — | Supplemental focus exit timing function. |
| `--en-motion-surface-offset` | — | Shared dialog/drawer travel (0–8px); attachment sets direction, and zero disables translation. |
| `--en-motion-surface-scale` | — | Optional modal scale, constrained to .95–1. |
| `--en-overlay-background` | — | Surface background. |
| `--en-overlay-border-color` | — | Surface border. |
| `--en-overlay-color` | — | Surface foreground. |
| `--en-overlay-focus-color` | — | Immediate primary focus contour color. |
| `--en-overlay-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-overlay-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-overlay-focus-offset` | — | Signed primary focus contour offset. |
| `--en-overlay-focus-width` | — | Immediate primary focus contour width. |
| `--en-overlay-max-block-size` | — | Maximum surface block size. |
| `--en-overlay-max-inline-size` | — | Maximum surface inline size. |
| `--en-overlay-padding` | — | Surface content spacing. |
| `--en-overlay-radius` | — | Surface corner radius. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `hide` | Propose closing; cancel en-change to keep the dialog open. |
| `requestSnap` | — |
| `show` | Propose opening; en-change exposes tentative open state before native modality changes. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
