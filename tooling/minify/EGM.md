# tooling/minify

## Overview
Provides an HTML document minifier (whitespace compaction inside tag syntax and embedded CSS minification via LightningCSS) and a Vite/Rollup build plugin for minifying Lit `html`/`svg`/`css` tagged template literals.

## Interface
- `[document.mjs:createDocumentMinifier]` — Exports `createDocumentMinifier()`, returning `minifyDocument(source, { filename = 'document.html' } = {}) -> { html, report }`.
- `[literals.mjs:minifyLitTemplates]` — Exports `minifyLitTemplates({ include, exclude = [] } = {})`, returning a Vite/Rollup plugin (`{ name: 'en-reve-minify-lit-templates', apply: 'build', enforce: 'pre', transform(source, id) }`).

## Invariants
- `[document.mjs:createDocumentMinifier]` — Keeps one stylesheet `Map` cache per minifier instance, never collapses HTML text nodes, throws if minified CSS contains `</style`, throws on overlapping edits (`edit.start < cursor`), and asserts structural equivalence via `deepStrictEqual(structure(parse(html)), structure(document))`.
- `[document.mjs:createDocumentMinifier]` — Retains a single space when non-empty CSS minifies to empty and falls back to original CSS if `Buffer.byteLength(compact) > Buffer.byteLength(css)`.
- `[literals.mjs:minifyLitTemplates]` — Throws if `include` is empty or contains falsy rules; skips IDs with `?`, `\0`, or non-JS/TS extensions (`/\.[cm]?[jt]sx?$/`); throws if template expression count changes (`replacement.length !== parts.length`).
- `[literals.mjs:sourceTemplates]` — Only minifies non-type-only `html`/`svg` tags imported from `lit`, `lit-html`, `lit-html/lit-html.js`, `lit-element`, or `lit-element/lit-element.js`, and `css` tags from `lit`, `lit-element`, `lit-element/lit-element.js`, `@lit/reactive-element`, or `@lit/reactive-element/css-tag.js`, skipping templates preceded by `/* en-preserve-whitespace */`.
- `[literals.mjs:compactCSS]` — Throws on unclosed CSS comments while preserving strings, comments, and escapes (including hex escape terminators).
- `[literals.mjs:strategy]` — `minifyHTML` wraps table-fragment root tags (`col`, `tr`, `td`, `th`, `caption`, `colgroup`, `thead`, `tbody`, `tfoot`) in parent table context and throws if wrappers are altered; `splitHTMLByPlaceholder` throws if expression placeholder order changes.

## Side Effects
- `[document.mjs:createDocumentMinifier]` — Mutates the instance-local `stylesheets` `Map` cache during `minifyDocument` calls.
- `[literals.mjs:matches]` — Resets `rule.lastIndex = 0` on `RegExp` include/exclude rules.

## Verification
- Run: `npm run test:tooling`
