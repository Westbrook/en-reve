# probes/projection-recipes

## Overview
Isolated packed-consumer probe for manual and named breadcrumbs projection, slotted navigation, and transactional selection children controllers/templates from `@en-reve/{primitives,styles,tokens}` without `@en-reve/elements`.

## Interface
- Env var `EN_PROJECTION_RECIPES_OUT` (default `'artifacts/projection-recipes'`) sets the output and served site directory `[prepare.mjs:EN_PROJECTION_RECIPES_OUT]` `[server.mjs:EN_PROJECTION_RECIPES_OUT]`
- Env var `EN_PROJECTION_RECIPES_PORT` (default `4399`) configures the HTTP server and Playwright `baseURL` port `[playwright.config.ts:EN_PROJECTION_RECIPES_PORT]` `[server.mjs:EN_PROJECTION_RECIPES_PORT]`
- Custom elements `consumer-path` (manual `slotAssignment` with `BreadcrumbsProjectionController`), `consumer-named-path` (named `slotAssignment`), `consumer-navigation` (`slottedNavigationTemplate`), and `consumer-output-options` (`SelectionChildrenController`, `value` getter/setter, `dispatchChange`) `[recipes.ts:ConsumerPath]` `[recipes.ts:ConsumerNamedPath]` `[recipes.ts:ConsumerNavigation]` `[recipes.ts:ConsumerOutputOptions]`
- HTTP static server maps `/` to `/index.html` and serves `.js` and `.html` files from `site` `[server.mjs:createServer]`
- Playwright config default export defines `chromium`, `firefox`, and `webkit` projects running `recipes.spec.ts` `[playwright.config.ts:defineConfig]`

## Invariants
- Output directory must not pre-exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- TypeScript `@en-reve` declarations and `esbuild` `@en-reve` inputs must resolve via `realpath` inside `consumer/node_modules/@en-reve/` and must not include `/packages/*/src/` or `/@en-reve/elements/` `[prepare.mjs:ownTypes]` `[prepare.mjs:inputs]`
- `ConsumerOutputOptions.choose` commits via `dispatchChange` only when `choices.current()` has no error and contains a matching non-hidden, non-disabled item `[recipes.ts:ConsumerOutputOptions]`
- HTTP server rejects paths resolving outside `root + sep` (`'Outside fixture'`) and sets `Cache-Control: no-store` `[server.mjs:createServer]`

## Side Effects
- Unpacks `primitives`, `styles`, and `tokens` tarballs via `tar`, symlinks non-`@en-reve` `node_modules`, runs `tsc` and `esbuild`, copies `recipes.html` to `site/index.html`, and writes `type-files.txt`, `metafile.json`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Defines `consumer-path`, `consumer-named-path`, `consumer-navigation`, and `consumer-output-options` in global `customElements`, attaches click counters to `[data-count-link]` anchors, and sets `document.body.dataset.ready = 'true'` `[recipes.ts:customElements]`
- Starts an HTTP server listening on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
