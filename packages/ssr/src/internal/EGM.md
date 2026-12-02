# SSR Internal

## Overview
Internal SSR helpers for cloning Lit SSR `RenderInfo` stacks, restoring element property snapshots, traversing `parse5` AST nodes, and applying non-overlapping byte-offset attribute edits to buffered HTML markup.

## Interface
- `[buffered-projection.ts:TreeNode]` / `[buffered-projection.ts:TreeElement]` / `[buffered-projection.ts:Edit]` Type aliases for `parse5` AST nodes/elements and byte-offset edit records `{ start, end, replacement }`.
- `[buffered-projection.ts:restore]` Restores properties from `snapshot` onto `element` when current values differ by `Object.is`.
- `[buffered-projection.ts:copyContext]` Shallow-copies a Lit SSR `RenderInfo` object and its five stack/renderer arrays.
- `[buffered-projection.ts:isElement]` Type guard checking `'tagName' in node`.
- `[buffered-projection.ts:attribute]` Returns the value of an un-namespaced attribute on a `TreeElement`.
- `[buffered-projection.ts:walk]` Depth-first traversal over `node`, `childNodes`, and `template` content.
- `[buffered-projection.ts:textContent]` Extracts concatenated `#text` values from `childNodes` without descending into `template` content.
- `[buffered-projection.ts:projectionEdits]` Factory returning `{ insertAttribute, applyEdits }` labeled for error reporting.

## Invariants
- `[buffered-projection.ts:attribute]` Matches only attributes where `!attr.namespace`.
- `[buffered-projection.ts:textContent]` Excludes HTML template content (including declarative shadow DOM) from text extraction.
- `[buffered-projection.ts:projectionEdits]` `insertAttribute()` throws `Error` if `element` lacks `sourceCodeLocation.startTag` ending in `'>'` and escapes `'&'`, `'"'`, `'<'` in attribute values; `applyEdits()` throws `Error` if any edit has `start < 0`, `end < start`, or overlaps another edit.

## Side Effects
- `[buffered-projection.ts:restore]` Mutates properties on `element` via `Reflect.set`.
- `[buffered-projection.ts:projectionEdits]` `applyEdits()` sorts the caller-supplied `edits` array in place by descending `start` offset.

## Verification
- Run: `npm test -w @en-reve/ssr`
