# Link

## Overview
Standalone native link custom element (`EnLink`, tag `en-link`) rendering a shadow anchor with prefix, default, and suffix slots and automatic `rel="noopener"` fallback for `target="_blank"`.

## Interface
- `[index.ts:EnLink]` Re-exports `EnLink` from `./element.js`.
- `[element.ts:EnLink]` `EnElement` subclass with properties `href`, `target`, `rel`, `download`, styles `[foundationStyles, inlineHostStyles, linkStyles]`, `focus(options?)` forwarding to shadow `<a>`, and `HTMLElementTagNameMap` entry for `'en-link'`.
- `[template.ts:LinkView]` Interface `{ href: string | undefined; target: string | undefined; rel: string; download: string | undefined }`.
- `[template.ts:linkTemplate]` Lit template rendering `<a class="en-link" part="control">` with prefix, default, and suffix slots.

## Invariants
- `[template.ts:linkTemplate]` Defaults `rel` to `'noopener'` when `view.rel` is empty and `view.target === '_blank'`; omits undefined `href`, `target`, `rel`, and `download` attributes via `ifDefined`.

## Side Effects
- `[element.ts:EnLink.focus]` Delegates DOM focus to the shadow root's `<a>` element.

## Verification
- Run: `npm run test:fast`
