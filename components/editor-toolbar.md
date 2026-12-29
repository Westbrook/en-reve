# Editor Toolbar (`en-editor-toolbar`)

> Formatting presentation for a rich editor; commands and history belong to the editor.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/editor-toolbar/](/en-reve/components/editor-toolbar/)
- **Explicit registration**: `import '@en-reve/elements/define/editor-toolbar.js';`, `import '@en-reve/elements/define/rich-text-editor.js';`
- **Class import (pure, registers nothing)**: `import { EnEditorToolbar } from '@en-reve/elements/editor-toolbar.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/editor-toolbar.js';
import '@en-reve/elements/define/rich-text-editor.js';
```

```html
<div style="display:grid;gap:0.5rem;inline-size:min(100%,28rem)">
  <en-editor-toolbar id="demo-target" for="demo-rte-host" label="Brief formatting"></en-editor-toolbar>
  <en-rich-text-editor id="demo-rte-host" label="Brief body" placeholder="Select text to format…"></en-rich-text-editor>
</div>
```

## When to Use

- Delivering formatting presentation for a rich editor; commands and history belong to the editor. with built-in theme token inheritance and SSR/DSD hydration parity.
- Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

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
| `for` | `string` | `''` | Property: for | Same-tree rich editor ID. |
| `label` | `string` | `'Formatting'` | Property: label | Accessible toolbar name. |
| `mode` | `'persistent'\|'contextual'` | `'persistent'` | Property: mode | persistent (default) or contextual selection surface. |
| `placement` | `'auto'\|'floating'\|'docked'` | `'auto'` | Property: placement | auto docks on narrow/touch viewports; floating or docked overrides policy. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `commands` | `readonly RichEditorCommand[]` | `['bold','italic','heading','paragraph','bullet-list','ordered-list','link','unlink','undo','redo']` | JavaScript property | Ordered command subset; custom slot contents can replace it entirely. |
| `editor` | `RichEditorCommandHost\|undefined` | — | JavaScript property | Explicit cross-root association. |
| `for` | `string` | `''` | Attribute: for; Reflects to attribute | Same-tree rich editor ID. |
| `label` | `string` | `'Formatting'` | Attribute: label | Accessible toolbar name. |
| `messages` | `EditorMessages \| undefined` | — | JavaScript property | Partial translations for default commands and link UI; replace the object to update. |
| `mode` | `'persistent'\|'contextual'` | `'persistent'` | Attribute: mode; Reflects to attribute | persistent (default) or contextual selection surface. |
| `placement` | `'auto'\|'floating'\|'docked'` | `'auto'` | Attribute: placement; Reflects to attribute | auto docks on narrow/touch viewports; floating or docked overrides policy. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

| Slot | Description |
| --- | --- |
| (default) | Custom toolbar replacing defaults; compose en-toolbar and editor command/bookmark APIs. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(base)` | Toolbar surface, including contextual placement. |
| `::part(command)` | Default en-button command hosts. |
| `::part(command-icon)` | Decorative en-icon hosts for formatting commands. |
| `::part(link-editor)` | Link field and apply/cancel controls. |
| `::part(toolbar)` | Inner en-toolbar host. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-editor-toolbar-background` | — | Opaque toolbar surface. |
| `--en-editor-toolbar-gap` | — | Space between controls. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `focus` | Focus the first available control after rendering, preserving native focus options. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
