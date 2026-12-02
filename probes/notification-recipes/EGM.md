# probes/notification-recipes

## Overview
Isolated packed-consumer probe for notification, toast stack, alert, badge, progress, swatch, and loading/skeleton recipes built from `@en-reve/{primitives,styles,tokens}` without `@en-reve/elements`, supporting Lit adopted styles and portable CSS delivery.

## Interface
- Env var `EN_NOTIFICATION_RECIPES_OUT` (default `'artifacts/notification-recipes'`) sets the output and served site directory `[prepare.mjs:EN_NOTIFICATION_RECIPES_OUT]` `[server.mjs:EN_NOTIFICATION_RECIPES_OUT]`
- Env var `EN_NOTIFICATION_RECIPES_PORT` (default `4408`) configures the HTTP server and Playwright `baseURL` port `[playwright.config.ts:EN_NOTIFICATION_RECIPES_PORT]` `[server.mjs:EN_NOTIFICATION_RECIPES_PORT]`
- Query parameter `?delivery=css` selects portable stylesheet link delivery instead of Lit static styles `[recipes.ts:portable]`
- Custom elements `consumer-notice` (`notice` property; dispatches `notice-action`, `notice-dismiss`), `consumer-loading` (`loading` boolean property), and `consumer-notification` (`enqueue`, `configure`, `dismiss` methods; dispatches cancelable `before-notice-dismiss`) `[recipes.ts:ConsumerNotice]` `[recipes.ts:ConsumerLoading]` `[recipes.ts:ConsumerNotification]`
- HTTP static server maps `/` to `/index.html` and serves `.js`, `.css`, `.svg`, `.txt`, and `.html` files from `site` `[server.mjs:createServer]`
- Playwright config default export defines `chromium`, `firefox`, and `webkit` projects running `recipes.spec.ts` `[playwright.config.ts:defineConfig]`

## Invariants
- Output directory must not pre-exist (`mkdir` with `recursive: false`) `[prepare.mjs:mkdir]`
- TypeScript `@en-reve` declarations and `esbuild` `@en-reve` inputs must resolve via `realpath` inside `consumer/node_modules/@en-reve/` and must not include `/packages/*/src/` or `/@en-reve/elements/` `[prepare.mjs:ownTypes]` `[prepare.mjs:inputs]`
- `ConsumerNotification` pauses auto-dismiss budgets while focused, hovered, or `document.hidden`, disables timers for actionable or non-positive duration notices, and aborts dismissal when `before-notice-dismiss` is `defaultPrevented` `[recipes.ts:ConsumerNotification]`
- HTTP server rejects paths resolving outside `root + sep` (`'Outside fixture'`) and sets `Cache-Control: no-store` `[server.mjs:createServer]`

## Side Effects
- Unpacks `primitives`, `styles`, and `tokens` tarballs via `tar`, symlinks non-`@en-reve` `node_modules`, runs `tsc` and `esbuild`, writes `site/index.html`, `notification.css`, `activity.css`, `type-files.txt`, `metafile.json`, and `packed.json` `[prepare.mjs:preparedPackages]`
- Defines `consumer-notice`, `consumer-loading`, and `consumer-notification` in global `customElements`, attaches a document `visibilitychange` listener and auto-dismiss timers, and sets `document.body.dataset.ready = 'true'` `[recipes.ts:customElements]`
- Starts an HTTP server listening on `127.0.0.1` `[server.mjs:createServer]`

## Verification
- Run: `npm run test:probes`
