# probes/presentation-recipes

## Overview
Isolated packed-consumer probe verifying presentation pattern templates, bar chart models, and native recipe styles from `@en-reve/{primitives,styles,tokens}` without `@en-reve/elements` in Lit adopted-style and portable CSS delivery modes.

## Interface
- Env var `EN_PRESENTATION_RECIPES_OUT` (default `'artifacts/presentation-recipes'`) sets the output and served site directory `[prepare.mjs:EN_PRESENTATION_RECIPES_OUT]` `[server.mjs:EN_PRESENTATION_RECIPES_OUT]`
- Env var `EN_PRESENTATION_RECIPES_PORT` (default `4405`) configures the HTTP server and Playwright `baseURL` port `[playwright.config.ts:EN_PRESENTATION_RECIPES_PORT]` `[server.mjs:EN_PRESENTATION_RECIPES_PORT]`
- Query parameter `?delivery=css` switches from Lit static styles to a `/presentation.css` `<link>` stylesheet `[recipes.ts:portable]`
- Custom element `consumer-presentation` exposing a `data` setter (`readonly ChartDatum[]`) and reading the `embedded` host attribute `[recipes.ts:ConsumerPresentation]`
- HTTP static server maps `/` to `/index.html` and serves `.js`, `.css`, `.svg`, `.txt`, and `.html` files from `site` `[server.mjs:createServer]`
- Playwright config default export defines `chromium`, `firefox`, and `webkit` projects running `recipes.spec.ts` `[playwright.config.ts:defineConfig]`

## Invariants
- Output directory must not pre-exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- TypeScript `@en-reve` declarations and `esbuild` `@en-reve` inputs must resolve via `realpath` inside `consumer/node_modules/@en-reve/` and must not include `/packages/*/src/` or `/@en-reve/elements/` `[prepare.mjs:ownTypes]` `[prepare.mjs:inputs]`
- HTTP server rejects paths resolving outside `root + sep` (`'Outside fixture'`) and sets `Cache-Control: no-store` `[server.mjs:createServer]`

## Side Effects
- Unpacks `primitives`, `styles`, and `tokens` tarballs via `tar`, symlinks non-`@en-reve` `node_modules`, runs `tsc` and `esbuild`, copies `recipes.html`, `cover.svg`, and `brief.txt`, concatenates 8 style sheets into `presentation.css`, and writes `type-files.txt`, `metafile.json`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Defines `consumer-presentation` in global `customElements`, awaits updates and stylesheet loads, and sets `document.body.dataset.ready = 'true'` `[recipes.ts:customElements]`
- Starts an HTTP server listening on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
