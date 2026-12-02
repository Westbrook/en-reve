# Lit TypeScript Highlighting (`apps/docs/src/highlighting`)

## Overview
Defines a custom Lit-aware TypeScript syntax grammar extending Microlighter's TypeScript and HTML grammars, together with a Vite plugin that redirects Microlighter's TypeScript grammar loader to it.

## Interface
- `[lit-typescript.ts:default]` — Default-exported grammar object extending `microlighter/grammars/typescript.js` with Lit `html`/`svg` tagged-template, balanced-brace interpolation, raw-text, and HTML tag/attribute rules.
- `[vite.ts:litHighlighting]` — `() => Plugin` returning a Vite plugin (`name: 'en-reve-lit-highlighting'`, `enforce: 'pre'`) resolving Microlighter's TypeScript grammar request to `./lit-typescript.ts`.

## Invariants
- `[lit-typescript.ts:default]` — Replaces only `'source.js#template'` in `typescript.patterns` with `'#lit-template'` and `'#plain-template'`; `'#lit-template'` matches `html` or `svg` tagged templates not preceded by `[\w$.]`; reuses `markup.repository` comments, doctype, and entities without external language includes.
- `[vite.ts:litHighlighting]` — Redirects `resolveId` only when `importer` ends with `'/microlighter/dist/grammar-dependencies.js'` and `source` is `'./grammars/typescript.js'` or ends with `'/microlighter/dist/grammars/typescript.js'`, avoiding recursion when `lit-typescript.ts` imports the base grammar.

## Side Effects
- None

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
