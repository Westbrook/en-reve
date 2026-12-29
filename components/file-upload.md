# File Upload (`en-file-upload`)

> Native file selection and drop handling. Transfer, persistence and server validation belong to the application.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/file-upload/](/en-reve/components/file-upload/)
- **Explicit registration**: `import '@en-reve/elements/define/file-upload.js';`
- **Class import (pure, registers nothing)**: `import { EnFileUpload } from '@en-reve/elements/file-upload.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/file-upload.js';
```

```html
<en-file-upload id="demo-target" label="Upload theme JSON" accept=".json,application/json" style="inline-size:min(100%,24rem)"></en-file-upload>
```

## When to Use

- Delivering native file selection and drop handling. Transfer, persistence and server validation belong to the application. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `accept` | `string` | `''` | Property: accept | Comma-separated extensions/MIME types. A picker hint plus local UX check, not server validation. |
| `choose-label` | `string` | `'Choose files'` | Property: chooseLabel | Localized visible native-picker action. |
| `constraints-text` | `string` | `'The selected files do not meet the file constraints.'` | Property: constraintsText | Localized validity feedback when application-authored files no longer meet current constraints. |
| `description` | `string` | `''` | Property: description | Supporting text fallback. |
| `disabled` | `boolean` | `false` | Property: disabled | Disable picker, dropping and removal; omit the field from form data. |
| `dragging` | `boolean` | — | Property: dragging | Read-only reflected drag-over state for styling; author attributes do not control it. |
| `drop-label` | `string` | `'or drop files here'` | Property: dropLabel | Localized visible drop hint. Empty string hides the hint. |
| `error` | `string` | — | Property: error | Application-supplied error, independent of rejected-file feedback; sets custom validity until cleared. |
| `for` | `string` | `''` | Property: for | ID of an additional drop surface in the same document or shadow root. Native picker remains available. |
| `label` | `string` | `''` | Property: label | Plain-text label fallback. |
| `max-file-size` | `number \| undefined` | `undefined` | Property: maxFileSize | Maximum bytes per file. Undefined, negative or nonfinite values leave the size unconstrained; zero accepts empty files. |
| `multiple` | `boolean` | `false` | Property: multiple | Allow more than one selected file. New picker/drop batches replace the existing selection. |
| `name` | `string` | `''` | Property: name | Repeated form entry name; each selected file is submitted under this name. |
| `required` | `boolean` | `false` | Property: required | Require a nonempty selection. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validation-text` | `string` | `'Please choose a file.'` | Property: validationText | Localized required-selection validation message. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `accept` | `string` | `''` | Attribute: accept | Comma-separated extensions/MIME types. A picker hint plus local UX check, not server validation. |
| `chooseLabel` | `string` | `'Choose files'` | Attribute: choose-label | Localized visible native-picker action. |
| `constraintsText` | `string` | `'The selected files do not meet the file constraints.'` | Attribute: constraints-text | Localized validity feedback when application-authored files no longer meet current constraints. |
| `description` | `string` | `''` | Attribute: description | Supporting text fallback. |
| `disabled` | `boolean` | `false` | Attribute: disabled; Reflects to attribute | Disable picker, dropping and removal; omit the field from form data. |
| `dragging` | `boolean` | — | Attribute: dragging; Read only; Reflects to attribute | Whether a file drag is over an owned surface. Read-only; reflected for application styling. |
| `dropLabel` | `string` | `'or drop files here'` | Attribute: drop-label | Localized visible drop hint. Empty string hides the hint. |
| `dropTarget` | `HTMLElement \| null` | `null` | JavaScript property | Explicit additional surface, including across open shadow roots; takes precedence over for. |
| `error` | `string` | — | Attribute: error | Application-supplied error, independent of rejected-file feedback; sets custom validity until cleared. |
| `files` | `readonly File[]` | — | JavaScript property | Stable frozen selection snapshot. Silent application writes, including equal-value assignments, override pending user transactions. |
| `for` | `string` | `''` | Attribute: for | ID of an additional drop surface in the same document or shadow root. Native picker remains available. |
| `form` | `HTMLFormElement \| null` | — | JavaScript property; Read only | — |
| `label` | `string` | `''` | Attribute: label | Plain-text label fallback. |
| `labels` | `NodeList \| undefined` | — | JavaScript property; Read only | — |
| `maxFileSize` | `number \| undefined` | `undefined` | Attribute: max-file-size | Maximum bytes per file. Undefined, negative or nonfinite values leave the size unconstrained; zero accepts empty files. |
| `multiple` | `boolean` | `false` | Attribute: multiple | Allow more than one selected file. New picker/drop batches replace the existing selection. |
| `name` | `string` | `''` | Attribute: name; Reflects to attribute | Repeated form entry name; each selected file is submitted under this name. |
| `rejectionText` | `(rejections: readonly FileRejection[]) => string` | `defaultRejectionText` | JavaScript property | Localizes rejected-batch feedback. Include that the previous selection is retained. |
| `removeLabel` | `(file: File) => string` | `(file) => `Remove ${file.name}`` | JavaScript property | Localizes each removal action's accessible name. |
| `required` | `boolean` | `false` | Attribute: required; Reflects to attribute | Require a nonempty selection. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `validationMessage` | `string` | — | JavaScript property; Read only | — |
| `validationText` | `string` | `'Please choose a file.'` | Attribute: validation-text | Localized required-selection validation message. |
| `validity` | `ValidityState \| undefined` | — | JavaScript property; Read only | — |
| `willValidate` | `boolean` | — | JavaScript property; Read only | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly File[], FileSelectionReason>` | Single cancelable selection transaction with provisional files and form data. |
| `en-reject` | `CustomEvent<FileRejectionDetail>` | Noncancelable invalid-batch notification; no partial selection is applied. |

## Slots

| Slot | Description |
| --- | --- |
| `description` | Supporting content with description attribute fallback. |
| `label` | Visible field label with label attribute fallback. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(choose-label)` | Visible picker action wording. |
| `::part(control)` | Native file input owning keyboard and picker activation. |
| `::part(description)` | Supporting content associated with the native input. |
| `::part(drop-label)` | Visible drop hint. |
| `::part(dropzone)` | Themeable picker and drop surface, including focus contour. |
| `::part(error)` | Selection rejection or validity feedback. |
| `::part(field)` | Field layout. |
| `::part(file)` | Each selected file row. |
| `::part(file-name)` | Filename text. |
| `::part(label)` | Associated label; may be visually hidden while retaining accessible naming. |
| `::part(list)` | Selected file list. |
| `::part(remove)` | Forwarded native removal button surface. |
| `::part(remove-button)` | Removal en-button host. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-control-background` | — | Shared default drop surface fill. |
| `--en-control-border-color` | — | Drop surface border. |
| `--en-control-color` | — | Shared default drop surface text. |
| `--en-control-inline-padding` | — | Shared default drop surface horizontal padding. |
| `--en-control-radius` | — | Drop surface radius. |
| `--en-field-gap` | — | Label and supporting content spacing. |
| `--en-input-background` | — | Drop surface fill; takes precedence over the shared control default. |
| `--en-input-color` | — | Drop surface text; takes precedence over the shared control default. |
| `--en-input-focus-color` | — | Immediate focus contour color. |
| `--en-input-focus-width` | — | Immediate focus contour width. |
| `--en-input-inline-padding` | — | Drop surface horizontal padding; takes precedence over the shared control default. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `blur` | — |
| `checkValidity` | — |
| `focus` | Focus the native picker without opening the OS dialog. |
| `reportValidity` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
