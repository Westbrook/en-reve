# Token Editor (`en-token-editor`)

> Optional multiline text and atomic-token editor. No triggers or token types are installed by default.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/token-editor/](/en-reve/components/token-editor/)
- **Explicit registration**: `import '@en-reve/elements/define/token-editor.js';`
- **Class import (pure, registers nothing)**: `import { EnTokenEditor } from '@en-reve/elements/token-editor.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/token-editor.js';
```

```html
<en-token-editor id="demo-target" label="Filter query" value="status:ready" style="inline-size:min(100%,24rem)"></en-token-editor>
```

## When to Use

- Delivering optional multiline text and atomic-token editor. No triggers or token types are installed by default. with built-in theme token inheritance and SSR/DSD hydration parity.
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
| `Enter / Blur` | Commits tentative edits via synchronous cancelable en-change. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `description` | `string` | `''` | Property: description | Plain supporting text; slot=description takes precedence. |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `'Message'` | Property: label | — |
| `readonly` | `boolean` | `false` | Property: readOnly | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Property: value | Plain-text projection of document, excluding unaccepted native drafts. Setting resets structured content and history. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `composing` | `boolean` | — | JavaScript property; Read only | Whether a native IME composition is active. |
| `description` | `string` | `''` | Attribute: description | Plain supporting text; slot=description takes precedence. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | — |
| `document` | `DocumentValue` | — | JavaScript property | Versioned, immutable document; tokens preserve arbitrary JSON-compatible application data. |
| `draftValue` | `string` | — | JavaScript property; Read only | Live native text, including an unfinished composition; falls back to value before rendering. |
| `label` | `string` | `'Message'` | Attribute: label | — |
| `messages` | `EditorMessages \| undefined` | — | JavaScript property | Partial translations; replace the object to update. Missing/nullish entries use English defaults. |
| `readOnly` | `boolean` | `false` | Attribute: readonly; Reflects to attribute | — |
| `revision` | `number` | — | JavaScript property; Read only | — |
| `selection` | `Selection\|undefined` | — | JavaScript property; Read only | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `value` | `string` | — | Attribute: value | Plain-text projection of document, excluding unaccepted native drafts. Setting resets structured content and history. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `EditorActionEvent` | Application-defined extension command with data; never executes transport itself. |
| `en-change` | `TokenEditorChangeEvent` | One cancelable document commit; previous/proposed are versioned documents. |
| `en-input` | `EditorInputEvent` | Native draft input, including composition state. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting content; replaces the description attribute/property fallback. |
| `label` | Visible label; label supplies the textbox accessible name. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(control)` | Multiline editing surface. |
| `::part(description)` | Supporting content below the editing surface. |
| `::part(label)` | Visible editor label. |
| `::part(option)` | Default suggestion option. |
| `::part(popup)` | Extension popup surface. |
| `::part(token)` | All atomic inline token wrappers. |
| `::part(token-content)` | Noninteractive token contents, including custom renderer output. |
| `::part(token-interactive)` | Token wrappers configured with an edit extension; disabled while unavailable. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-editor-max-size` | — | Maximum editing surface block size. |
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
| `--en-input-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the editing surface frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Editing foreground; refines shared control color. |
| `--en-input-hover-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the editing surface frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Editing inset; refines shared control inline padding. |
| `--en-input-invalid-border-color` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-invalid-border-width` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
| `--en-input-radius` | — | Optional theme presentation; see the customization registry for state, fallback and reachability. |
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
| `captureBookmark` | Capture an opaque selection for external controls. Invalid after document changes. |
| `editToken` | Convert a token to editable trigger/query text and open its picker as one undoable edit. |
| `focus` | Focus the native textbox; no-op before its first render. |
| `openExtension` | Open from a toolbar, or edit an existing occurrence with tokenId. Restore editor focus/selection. |
| `redo` | — |
| `registerExtension` | Register an optional trigger. Removing it aborts outstanding provider work. |
| `registerToken` | Add a type renderer; optional extension makes the atomic wrapper an accessible edit button. |
| `replaceBookmark` | — |
| `replaceSelection` | Replace a logical selection as one cancelable undoable edit; stale revisions are rejected. |
| `restoreBookmark` | — |
| `undo` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
