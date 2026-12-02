# probes/form-recipes

## Overview
Packed-tarball consumer probe exercising `FormChildrenController`, `dispatchChange`, and `fileRejections` primitives and styles (without `@en-reve/elements`) in Lit and portable CSS modes.

## Interface
- Defines custom elements `consumer-steps` (`ConsumerSteps`), `consumer-errors` (`ConsumerErrors`), and `consumer-upload` (`ConsumerUpload`) supporting `?delivery=css` portable `/forms.css` mode `[recipes.ts:ConsumerSteps]`
- Preparation script packing `@en-reve/{primitives,styles,tokens}`, type-checking `recipes.ts`, bundling `recipes.js`, concatenating `form-navigation.css` and `file-upload.css` into `forms.css`, and writing `metafile.json`, `type-files.txt`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Static HTTP server serving `EN_FORM_RECIPES_OUT/site` (default `artifacts/form-recipes/site`) on `127.0.0.1:${EN_FORM_RECIPES_PORT ?? 4401}` `[server.mjs:createServer]`
- Playwright config matching `recipes.spec.ts` across `chromium`, `firefox`, `webkit` on port 4401 `[playwright.config.ts:defineConfig]`

## Invariants
- `prepare.mjs` creates output directory with `recursive: false` so existing run outputs are never overwritten `[prepare.mjs:mkdir]`
- `prepare.mjs` asserts all `@en-reve` declarations and bundle inputs resolve via `realpath` inside `stage/node_modules/@en-reve/` and forbids workspace `/packages/*/src/` or `/@en-reve/elements/` `[prepare.mjs:ownTypes]`
- `ConsumerUpload` enforces `fileRejections` constraints (`accept`, `multiple`, `maxFileSize: 8`) and ignores file changes when disabled `[recipes.ts:accept]`
- `server.mjs` enforces path containment within `root + sep` and sets `Cache-Control: no-store` `[server.mjs:startsWith]`
- `playwright.config.ts` enforces `forbidOnly: true`, `workers: 1`, `retries: 0`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `prepare.mjs` extracts tarballs, symlinks `node_modules`, runs `tsc` and `esbuild`, and writes `type-files.txt`, site JS/HTML/`forms.css`, `metafile.json`, and `packed.json` `[prepare.mjs:writeFile]`
- `recipes.ts` registers `consumer-steps`, `consumer-errors`, `consumer-upload`, attaches click counters to `consumer-errors` links, awaits `updateComplete` and stylesheet load, and sets `document.body.dataset.ready = 'true'` `[recipes.ts:customElements.define]`
- `server.mjs` binds an HTTP server on `127.0.0.1:${EN_FORM_RECIPES_PORT ?? 4401}` `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
