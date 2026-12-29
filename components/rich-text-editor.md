# Rich Text Editor (`en-rich-text-editor`)

> Optional block editor with application-owned reference/tool/picker extensions.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/rich-text-editor/](/en-reve/components/rich-text-editor/)
- **Explicit registration**: `import '@en-reve/elements/define/rich-text-editor.js';`
- **Class import (pure, registers nothing)**: `import { EnRichTextEditor } from '@en-reve/elements/rich-text-editor.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/rich-text-editor.js';
```

```html
<en-rich-text-editor id="demo-target" label="Project brief" placeholder="Type / for commands…" style="inline-size:min(100%,28rem)"></en-rich-text-editor>
```

## When to Use

- Delivering optional block editor with application-owned reference/tool/picker extensions. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Standard text & IME keys` | Managed natively via EditingController; active IME composition is never clobbered by reactive updates. |
| `Cmd/Ctrl + B / I / K, "/"` | Applies inline formatting shortcuts or opens registered slash/mention trigger extensions. |
| `Enter / Blur` | Commits tentative edits via synchronous cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `description` | `string` | `''` | Property: description | Plain supporting text; slot=description takes precedence. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `'Document'` | Property: label | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Property: value | Plain-text projection. Setting explicitly replaces all formatting/tokens and history. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `composing` | `boolean` | — | JavaScript property; Read only | Whether a native IME composition is active. |
| `description` | `string` | `''` | Attribute: description | Plain supporting text; slot=description takes precedence. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `document` | `RichDocument` | — | JavaScript property | Detached, immutable, independently versioned block document. Author writes reset history. |
| `draftValue` | `string` | — | JavaScript property; Read only | Live native text, including an unfinished composition; falls back to value before mounting. |
| `extensionOpen` | `boolean` | — | JavaScript property; Read only | — |
| `hasSelection` | `boolean` | — | JavaScript property; Read only | — |
| `label` | `string` | `'Document'` | Attribute: label | — |
| `messages` | `EditorMessages \| undefined` | — | JavaScript property | Partial translations; replace the object to update. Missing/nullish entries use English defaults. |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | — |
| `revision` | `number` | — | JavaScript property; Read only | — |
| `selectionKey` | `string` | — | JavaScript property; Read only | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Attribute: value | Plain-text projection. Setting explicitly replaces all formatting/tokens and history. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `EditorActionEvent` | Cancelable application extension action. |
| `en-change` | `RichTextEditorChangeEvent` | Cancelable rich document transaction with previous/proposed and reason. |
| `en-editor-state` | `CustomEvent<null>` | Document/selection/availability changed; toolbar consumers reread state. |
| `en-input` | `EditorInputEvent` | Native draft input, including composition state. |
| `en-toolbar-request` | `CustomEvent<null>` | Cancelable direct-host toolbar association protocol; does not bubble or cross roots. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting content; replaces the description attribute/property fallback. |
| `label` | Visible label; label supplies the accessible textbox name. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Semantic multiline editing surface. |
| `::part(description)` | Supporting content below the editing surface. |
| `::part(label)` | Visible editor label. |
| `::part(option)` | Extension suggestion. |
| `::part(popup)` | Extension list/picker surface. |
| `::part(range-decoration)` | Revision-bound passage highlight. |
| `::part(token)` | Atomic inline token wrapper, sharing token-editor theme hooks. |
| `::part(token-content)` | Noninteractive token contents, including custom renderer output. |
| `::part(token-interactive)` | Token wrappers configured with an edit extension; disabled while unavailable. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-editor-max-size` | — | Maximum editor block size before scrolling. |
| `--en-editor-token-background` | — | Inline token background. |
| `--en-editor-token-block-padding` | — | Block token padding. |
| `--en-editor-token-border-color` | — | Token boundary color. |
| `--en-editor-token-color` | — | Inline token foreground. |
| `--en-editor-token-gap` | — | Space between adjacent tokens. |
| `--en-editor-token-hover-background` | — | Hover-capable token action background. |
| `--en-editor-token-inline-padding` | — | Inline token padding. |
| `--en-editor-token-min-size` | — | Minimum token size; interactive target floors still apply. |
| `--en-editor-token-press-duration` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-editor-token-pressed-background` | — | Pressed token action background. |
| `--en-editor-token-pressed-border-color` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-editor-token-pressed-color` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-editor-token-pressed-offset` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-editor-token-pressed-scale` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-editor-token-pressed-shadow` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-editor-token-radius` | — | Inline token contour. |
| `--en-editor-token-release-duration` | — | editor-token held-state refinement; geometry is bounded and reduced motion wins. |
| `--en-field-gap` | — | Space between label and editor. |
| `--en-input-background` | — | Editing surface paint; refines shared control background. |
| `--en-input-color` | — | Editing foreground; refines shared control color. |
| `--en-input-inline-padding` | — | Editing inset; refines shared control inline padding. |
| `--en-option-block-padding` | — | Standard suggestion row block padding. |
| `--en-option-inline-padding` | — | Standard suggestion row inline padding. |
| `--en-option-list-color` | — | Suggestion foreground, falling back through overlay color. |
| `--en-option-list-gap` | — | Space between standard suggestion rows. |
| `--en-option-list-max-block-size` | — | Suggestion list ceiling, further constrained by available viewport space. |
| `--en-option-list-padding` | — | Suggestion inset, with focus clearance. |
| `--en-option-list-radius` | — | Suggestion surface radius. |
| `--en-option-radius` | — | Standard suggestion row radius, otherwise concentric with its list. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `captureBookmark` | — |
| `captureRange` | Capture the user's current passage or caret as an explicit validated public range. |
| `clearRangeDecorations` | — |
| `decorateRanges` | Decorations do not focus the editor, change selection, or enter undo history. |
| `editToken` | Convert a token to editable trigger/query text and open its picker as one undoable edit. |
| `execute` | Execute against the current selection or an explicit opaque bookmark. |
| `focus` | Focus the native textbox and restore editor selection; no-op before the asynchronous view mounts. |
| `getCommandState` | — |
| `getSelectionRect` | Viewport selection bounds, or undefined before hydration. No live DOM Range is exposed. |
| `openExtension` | — |
| `redo` | — |
| `registerExtension` | — |
| `registerToken` | — |
| `replaceBookmark` | — |
| `replaceRanges` | Apply accepted nonoverlapping passages in one undoable transaction; selection maps normally. |
| `restoreBookmark` | — |
| `undo` | — |
| `validateRange` | Validate arbitrary text/structured offsets against this exact document revision. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
