# probes/editor-collaboration-recipes

## Overview
Packed-tarball consumer probe exercising editor, chat, rich-text, and collaboration primitives and styles (without `@en-reve/elements`) across Lit style adapters and portable CSS delivery modes.

## Interface
- Defines custom elements `recipe-editor` (`RecipeEditor`), `recipe-composer` (`RecipeComposer`), `recipe-rich` (`RecipeRich`), and `recipe-presence` (`RecipePresence`), plus `window.editorContracts` bridge `[recipes.ts:RecipeEditor]`
- Supports `?delivery=css` query parameter to load `/chat.css` and `/collaboration.css` instead of Lit style adapters `[recipes.ts:portable]`
- Preparation script packing `@en-reve/{primitives,styles,tokens}`, type-checking `recipes.ts`, bundling `recipes.js`, assembling `chat.css` and `collaboration.css`, and writing `metafile.json`, `type-files.txt`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Static HTTP server serving `EN_EDITOR_COLLABORATION_RECIPES_OUT/site` (default `artifacts/editor-collaboration-recipes/site`) on `127.0.0.1:${EN_EDITOR_COLLABORATION_RECIPES_PORT ?? 4411}` `[server.mjs:createServer]`
- Playwright config matching `recipes.spec.ts` across `chromium`, `firefox`, `webkit` on port 4411 `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` creates output directory with `recursive: false` so existing run outputs are never overwritten `[prepare.mjs:mkdir]`
- `prepare.mjs` asserts all `@en-reve` declarations and bundle inputs resolve via `realpath` inside `stage/node_modules/@en-reve/` and forbids workspace `/packages/*/src/` or `/@en-reve/elements/` `[prepare.mjs:ownTypes]`
- `server.mjs` enforces path containment within `root + sep` and sets `Cache-Control: no-store` `[server.mjs:startsWith]`
- `playwright.config.ts` enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` extracts tarballs, symlinks `node_modules`, runs `tsc` and `esbuild`, and writes `type-files.txt`, site JS/HTML/CSS, `metafile.json`, and `packed.json` `[prepare.mjs:writeFile]`
- `recipes.ts` registers `recipe-editor`, `recipe-composer`, `recipe-rich`, `recipe-presence`, assigns `window.editorContracts`, and `RecipeEditor` registers/disposes a `ChatEditorAdapter` `[recipes.ts:customElements.define]`
- `server.mjs` binds an HTTP server on `127.0.0.1:${EN_EDITOR_COLLABORATION_RECIPES_PORT ?? 4411}` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
