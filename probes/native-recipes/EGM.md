# probes/native-recipes

## Overview
Isolated packed-consumer probe that stages `@en-reve/{primitives,styles,tokens,elements}`, type-checks and bundles content and navigation fixtures with `esbuild`, pre-renders Lit and portable-CSS SSR HTML variants, and serves them for cross-browser Playwright tests.

## Interface
- Env var `EN_NATIVE_RECIPES_OUT` (default `'artifacts/native-recipes'`) sets the build output and served site directory `[prepare.mjs:EN_NATIVE_RECIPES_OUT]` `[server.mjs:EN_NATIVE_RECIPES_OUT]`
- Env var `EN_NATIVE_RECIPES_PORT` (default `4399`) configures the HTTP server and Playwright `baseURL` port `[playwright.config.ts:EN_NATIVE_RECIPES_PORT]` `[server.mjs:EN_NATIVE_RECIPES_PORT]`
- CLI `node render-pages.mjs <site>` reads the target site directory from `process.argv[2]` `[render-pages.mjs:process.argv]`
- HTTP server routes `/(content-lit|content-css)/fixture` (`?loading`), `/navigation-(lit|css)/fixture` (`?mode=single|nested|two&dir=ltr|rtl`), `/packages/tokens/dist/index.js` (`302 -> /assets/tokens.js`), `/` (defaults to `/navigation-css-single-ltr.html`), and static site assets `[server.mjs:createServer]`
- Playwright config default export defines 12 projects across `chromium`, `firefox`, and `webkit` for content and navigation in `lit` and `css` delivery modes `[playwright.config.ts:defineConfig]`

## Invariants
- Output directory must not pre-exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- TypeScript `@en-reve` declarations and `esbuild` `@en-reve` inputs must resolve via `realpath` inside `consumer/node_modules/@en-reve/` and must not include `/packages/*/src/` or `elements/dist/(index|catalog|lazy).js` `[prepare.mjs:ownTypes]` `[prepare.mjs:inputs]`
- Only `skeleton.js` may be imported from `elements/dist/define/`; navigation entry closure must exclude `/@en-reve/elements/` while content entry closure must include `/elements/dist/define/skeleton.js` `[prepare.mjs:entryInputs]`
- SSR environment (`@lit-labs/ssr`) is imported before explicitly importing `@en-reve/elements/define/skeleton.js` `[render-pages.mjs:render]`
- HTTP server rejects any resolved file outside `root + sep` (`'Outside fixture'`) and sets `Cache-Control: no-store` `[server.mjs:createServer]`

## Side Effects
- Unpacks `primitives`, `styles`, `tokens`, and `elements` tarballs via `tar`, symlinks non-`@en-reve` `node_modules`, runs `tsc`, `esbuild`, and `render-pages.mjs`, and writes `content.css`, `navigation.css`, `type-files.txt`, `metafile.json`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Registers `en-skeleton` via side-effect import of `@en-reve/elements/define/skeleton.js` and writes 16 SSR HTML files plus `site/pages.json` SHA-256 manifest `[render-pages.mjs:writeFile]`
- Starts an HTTP server listening on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
