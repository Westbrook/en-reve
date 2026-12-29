# Editor Trigger (`en-editor-trigger`)

> Optional declarative extension registration. Picker behavior is supplied through extension.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/editor-trigger/](/en-reve/components/editor-trigger/)
- **Explicit registration**: `import '@en-reve/elements/define/editor-trigger.js';`, `import '@en-reve/elements/define/token-editor.js';`
- **Class import (pure, registers nothing)**: `import { EnEditorTrigger } from '@en-reve/elements/editor-trigger.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/editor-trigger.js';
import '@en-reve/elements/define/token-editor.js';

const trigger = document.querySelector('#demo-target');
const editor = document.querySelector('#demo-token-host');
if (trigger && editor) {
  const ext = {
    id: 'mentions',
    trigger: '@',
    label: 'Insert reviewer mention',
    items: () => [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }],
  };
  if ('extensions' in editor) editor.extensions = [ext];
  if ('extension' in trigger) trigger.extension = ext;
}
```

```html
<div style="display:grid;gap:0.5rem;inline-size:min(100%,26rem)">
  <div style="display:flex;justify-content:flex-end">
    <en-editor-trigger id="demo-target" for="demo-token-host"></en-editor-trigger>
  </div>
  <en-token-editor id="demo-token-host" label="Command tokens" value=" assign:ada "></en-token-editor>
</div>
```

## When to Use

- Delivering optional declarative extension registration. Picker behavior is supplied through extension. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `for` | `string` | `''` | Property: for | Same-tree editor ID. Use editor for an explicit cross-root reference. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `editor` | `EditorExtensionHost\|undefined` | — | JavaScript property | Optional explicit editor element. |
| `extension` | `EditorExtension\|undefined` | — | JavaScript property | Application-defined trigger, data provider and/or picker renderer. |
| `for` | `string` | `''` | Attribute: for; Reflects to attribute | Same-tree editor ID. Use editor for an explicit cross-root reference. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

_None._

## Slots

_None._

## CSS Parts

_None._

## CSS Custom Properties

_None._

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
