# Editor Trigger

## Overview
Implements the renderless `EnEditorTrigger` (`en-editor-trigger`) custom element for declaratively registering an `EditorExtension` onto an associated `EditorExtensionHost` via IDREF, explicit property, or Lit context.

## Interface
- `[element.ts:EnEditorTrigger]` Class extending `EnElement` for tag `'en-editor-trigger'` (`HTMLElementTagNameMap['en-editor-trigger']`) with properties: `for` (reflected `string`), `editor` (`EditorExtensionHost | undefined`, non-attribute), `extension` (`EditorExtension | undefined`, non-attribute), `disabled` (reflected `boolean`).

## Invariants
- `[element.ts:EnEditorTrigger.bind]` Only registers when `!this.disabled && target && this.extension`; avoids redundant re-registration when `bound === target`, `configured === this.extension`, and disposal state already matches.
- `[element.ts:EnEditorTrigger.render]` Always renders an empty Lit template (`html`` `).

## Side Effects
- `[element.ts:EnEditorTrigger.bind]` Calls `target.registerExtension(this.extension)` and invokes any prior `dispose()` callback when target, extension, or disabled state changes.
- `[element.ts:EnEditorTrigger.disconnectedCallback]` Invokes `this.dispose?.()` and clears `dispose` and `bound` references.
- `[element.ts:EnEditorTrigger.association]` Uses `EditorAssociation` controller with `editorExtensionContext` and `isEditorExtensionHost`, refreshing association in `updated()`.

## Verification
- Run: `npm run test:fast`
