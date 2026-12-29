# Command Palette (`en-command-palette`)

> A modal search surface for a finite catalog of application-owned commands.
Candidate selection is temporary and never a form value or executed command.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/command-palette/](/en-reve/components/command-palette/)
- **Explicit registration**: `import '@en-reve/elements/define/command-palette.js';`, `import '@en-reve/elements/define/button.js';`
- **Class import (pure, registers nothing)**: `import { EnCommandPalette } from '@en-reve/elements/command-palette.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/command-palette.js';
import '@en-reve/elements/define/button.js';

const el = document.querySelector('#demo-target');
if (el && 'commands' in el) {
  el.commands = [
    { action: 'canvas.grid', label: 'Toggle 4px baseline grid', shortcut: '⌘G', keywords: ['snap', 'align'] },
    { action: 'theme.export', label: 'Export compiled theme CSS', shortcut: '⇧⌘E', keywords: ['tokens', 'css'] },
    { action: 'doc.archive', label: 'Archive current study', keywords: ['snapshot'] },
  ];
}
```

```html
<div>
  <en-button id="demo-palette-opener" variant="secondary">Open command palette</en-button>
  <en-command-palette
    id="demo-target"
    for="demo-palette-opener"
    label="Workspace commands"
    search-label="Filter commands"
    placeholder="Try export, grid, or theme…"
  ></en-command-palette>
</div>
```

## When to Use

- Keyboard-first Cmd/Ctrl+K action launchers and searchable command catalogs with instant combobox filtering.

## When Not to Use

- Small fixed 3–6 item action lists anchored to a toolbar button — use <en-menu> for lower cognitive overhead.

## Anatomy & Child Registration

- **Semantic owner**: Native <dialog> promoted to the browser top layer via showModal(), with inert background isolation, Escape/backdrop close negotiation, and automatic opener focus restoration.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `ArrowDown / ArrowUp` | Moves active command highlight through filtered results while keeping focus in the search combobox. |
| `Enter` | Dispatches cancelable en-action for the highlighted command and closes the palette. |
| `Escape` | Dismisses the command palette and restores focus to the opener. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `backdrop-dismiss` | `boolean` | `false` | Property: backdropDismiss | Legacy alias for closedBy='any'; setting false selects 'closerequest'. |
| `close-label` | `string` | `'Close'` | Property: closeLabel | Localized name for the native dismiss button. |
| `closedby` | `DialogClosedBy` | `"closerequest"` | Property: closedBy | Native dismissal policy. `any` includes outside clicks; `none` retains explicit close actions. |
| `description` | `string` | `''` | Property: description | Short confirmation description, associated with the native dialog. |
| `dismissible` | `boolean` | `true` | Property: dismissible | Legacy overall dismissal switch. False also hides the visible close action. |
| `empty-text` | `string` | `'No matching commands.'` | Property: emptyText | Localized text when filtering leaves no matching commands. |
| `for` | `string` | `''` | Property: for | Literal ID of an external native button or en-button in the same Document or ShadowRoot. |
| `initial-focus` | `string` | `''` | Property: initialFocus | ID of a focusable descendant to focus on opening; omit to use native autofocus. |
| `kind` | `'dialog' \| 'alertdialog'` | `'dialog'` | Property: kind | Semantic role of the actual native surface. |
| `label` | `string` | `'Commands'` | Property: label | Required, visible dialog title and accessible name. |
| `open` | `boolean` | — | Property: open | Open state, including a tentative value during en-change. Author writes are silent. |
| `placeholder` | `string` | `''` | Property: placeholder | Optional search hint; the visible search label remains the accessible name. |
| `presentation` | `'dialog' \| 'responsive'` | `'dialog'` | Property: presentation | Opt in to a bottom drawer at the responsive query; the same modal instance remains open. |
| `responsive-query` | `string` | `overlayResponsiveQuery` | Property: responsiveQuery | CSS media query for responsive presentation. Default derives from the layout dialog-collapse token. |
| `search-label` | `string` | `'Search commands'` | Property: searchLabel | Visible accessible label for the search input. |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `backdropDismiss` | `boolean` | `false` | Attribute: backdrop-dismiss | Legacy alias for closedBy='any'; setting false selects 'closerequest'. |
| `closedBy` | `DialogClosedBy` | `"closerequest"` | Attribute: closedby; Reflects to attribute | Native dismissal policy. `any` includes outside clicks; `none` retains explicit close actions. |
| `closeLabel` | `string` | `'Close'` | Attribute: close-label | Localized name for the native dismiss button. |
| `commands` | `readonly CommandPaletteCommand[]` | — | JavaScript property | Unique action IDs and plain searchable labels. Assign a new array to replace the catalog. |
| `description` | `string` | `''` | Attribute: description | Short confirmation description, associated with the native dialog. |
| `dismissible` | `boolean` | `true` | Attribute: dismissible | Legacy overall dismissal switch. False also hides the visible close action. |
| `emptyText` | `string` | `'No matching commands.'` | Attribute: empty-text | Localized text when filtering leaves no matching commands. |
| `for` | `string` | `''` | Attribute: for; Reflects to attribute | Literal ID of an external native button or en-button in the same Document or ShadowRoot. |
| `initialFocus` | `string` | `''` | Attribute: initial-focus | ID of a focusable descendant to focus on opening; omit to use native autofocus. |
| `kind` | `'dialog' \| 'alertdialog'` | `'dialog'` | Attribute: kind; Reflects to attribute | Semantic role of the actual native surface. |
| `label` | `string` | `'Commands'` | Attribute: label | Required, visible dialog title and accessible name. |
| `open` | `boolean` | — | Attribute: open; Reflects to attribute | Open state, including a tentative value during en-change. Author writes are silent. |
| `placeholder` | `string` | `''` | Attribute: placeholder | Optional search hint; the visible search label remains the accessible name. |
| `presentation` | `'dialog' \| 'responsive'` | `'dialog'` | Attribute: presentation; Reflects to attribute | Opt in to a bottom drawer at the responsive query; the same modal instance remains open. |
| `responsiveQuery` | `string` | `overlayResponsiveQuery` | Attribute: responsive-query | CSS media query for responsive presentation. Default derives from the layout dialog-collapse token. |
| `searchLabel` | `string` | `'Search commands'` | Attribute: search-label | Visible accessible label for the search input. |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `import('../events.js').CommandActionEvent` | Cancelable command intent: {action, data: undefined}; not completion. |
| `en-change` | `import('../dialog/types.js').OverlayChangeEvent` | Cancelable tentative boolean open state: {previous, proposed, reason}. |

## Slots

| Slot | Description |
| --- | --- |
| (default) | Optional supporting flow content after the search results; not result templates. |
| `description` | Short supporting summary; replaces the description attribute/property fallback. |
| `footer` | Optional authored actions after the body, in reading order. |
| `label` | Noninteractive dialog heading; falls back to label. |

## CSS Parts

| Part | Description |
| --- | --- |
| `::part(body)` | Content container. |
| `::part(close)` | Native control of the internal icon-only en-button, forwarded through exportparts. |
| `::part(control)` | Native search input, with same-root combobox relationships. |
| `::part(description)` | Supporting summary; inherits text styles without adding an empty layout box. |
| `::part(focus-frame)` | Noninteractive search-input frame supporting the supplemental focus accent. |
| `::part(footer)` | Footer container. |
| `::part(header)` | Visible heading and dismiss action. |
| `::part(heading)` | Visible dialog heading. |
| `::part(listbox)` | Scrollable command candidates. |
| `::part(option)` | A plain-text command candidate; aria-selected is temporary navigation state. |
| `::part(status)` | Persistent polite empty-results message, outside the listbox. |
| `::part(surface)` | The native dialog surface. |

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-dialog-enter-duration` | — | Optional family presentation; see the customization registry. |
| `--en-dialog-enter-ease` | — | Optional family presentation; see the customization registry. |
| `--en-dialog-exit-duration` | — | Optional family presentation; see the customization registry. |
| `--en-dialog-exit-ease` | — | Optional family presentation; see the customization registry. |
| `--en-duration-enter` | — | Optional native surface entry paint duration (0–500ms). |
| `--en-duration-exit` | — | Optional native surface exit paint duration (0–500ms); never delays state or focus. |
| `--en-duration-focus-enter` | — | Entry duration for supplemental focus decoration; the focus contour appears immediately. |
| `--en-duration-focus-exit` | — | Exit duration for supplemental focus decoration. |
| `--en-ease-enter` | — | Native surface entry easing. |
| `--en-ease-exit` | — | Native surface exit easing. |
| `--en-ease-focus-enter` | — | Entry easing for supplemental focus decoration. |
| `--en-ease-focus-exit` | — | Exit easing for supplemental focus decoration. |
| `--en-input-background` | — | Search input fill. |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the search input frame; invalid, disabled and forced colors take precedence. |
| `--en-input-color` | — | Search input foreground. |
| `--en-input-focus-accent-color` | — | Color of the optional bottom focus accent on the field frame. |
| `--en-input-focus-accent-width` | — | Thickness of the optional bottom focus accent on the field frame. |
| `--en-input-focus-color` | — | Color of the immediate input-family focus contour. |
| `--en-input-focus-halo-color` | — | Color of the supplemental input-family focus halo. |
| `--en-input-focus-halo-width` | — | Width of the supplemental input-family focus halo. |
| `--en-input-focus-offset` | — | Offset of the immediate input-family focus contour. |
| `--en-input-focus-width` | — | Width of the immediate input-family focus contour. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the search input frame on hover-capable devices. |
| `--en-input-inline-padding` | — | Search input inline inset. |
| `--en-motion-surface-offset` | — | Optional modal travel, constrained to 0–8px. |
| `--en-motion-surface-scale` | — | Optional modal scale, constrained to .95–1. |
| `--en-option-active-background` | — | Current keyboard candidate fill. |
| `--en-option-active-color` | — | Current keyboard candidate text. |
| `--en-option-background` | — | Broad command row fill fallback. |
| `--en-option-block-padding` | — | Command block inset. |
| `--en-option-color` | — | Broad command row foreground fallback. |
| `--en-option-disabled-background` | — | Unavailable row fill. |
| `--en-option-disabled-color` | — | Unavailable row text. |
| `--en-option-focus-color` | — | Immediate primary focus contour color. |
| `--en-option-focus-halo-color` | — | Supplemental focus halo color; alpha is supported. |
| `--en-option-focus-halo-width` | — | Supplemental outer focus halo width. |
| `--en-option-focus-offset` | — | Signed primary focus contour offset. |
| `--en-option-focus-width` | — | Immediate primary focus contour width. |
| `--en-option-font-weight` | — | Command label weight. |
| `--en-option-hover-background` | — | Hovered row fill. |
| `--en-option-hover-color` | — | Hovered row text. |
| `--en-option-inline-padding` | — | Command inline inset. |
| `--en-option-list-background` | — | Result-region fill; independent of the modal shell. |
| `--en-option-list-color` | — | Result-region foreground. |
| `--en-option-list-gap` | — | Space between result rows. |
| `--en-option-list-max-block-size` | — | Results height ceiling, also constrained by the visual viewport. |
| `--en-option-list-padding` | — | Result-region inset. |
| `--en-option-list-radius` | — | Result-region corners. |
| `--en-option-pressed-background` | — | Pressed row fill. |
| `--en-option-pressed-color` | — | Pressed row text. |
| `--en-option-radius` | — | Command row corners. |
| `--en-option-rest-background` | — | Ordinary row fill. |
| `--en-option-rest-color` | — | Ordinary row text. |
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
| `show` | Propose opening; en-change exposes tentative open state before native modality changes. |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
