# probes/framework-consumption

## Overview
Multi-framework (HTML, React 18/19, Vue 2/3, Svelte 4/5) packed-tarball consumer build, SSR island hydration client, type-contract checks, static server, and Playwright configuration.

## Interface
- Exports `cohorts` array defining 10 framework cohorts (`html`, `react19`, `react192`, `react18`, `vue3`, `vue34`, `vue2`, `svelte5`, `svelte556`, `svelte4`) `[cohorts.mjs:cohorts]`
- Exports `fixtureTemplate()` rendering `en-checkbox` (`#island-checkbox`), `en-select` (`#island-select`) with options, and `output` (`#island-state`) `[fixture.mjs:fixtureTemplate]`
- Exports `startIsland()` hydrating `#component-island` and exposing `window.fixture` `{events, clientEvents, getMode, setMode, addOption, removeOption}` `[island-client.mjs:startIsland]`
- Builder script packing `@en-reve/{elements,primitives,styles,tokens,ssr}`, performing per-cohort offline `npm ci`, running `tsc` on `public.types.ts`, rendering SSR `islandHtml`, and emitting `<cohort>.js`, `<cohort>-island.js`, `<cohort>.html`, `versions.json`, and `preparation.json` `[build.mjs:cohorts]`
- Installer script installing the matrix-builder root dependencies and writing an atomic install receipt JSON `[install.mjs:install]`
- Type-level checks for `EnCheckbox`, `EnTextField`, `EnTree`, `ChangeEvent`, `TreeChangeEvent`, and `createScopedRenderer` `[public.types.ts:EnTree]`
- Static HTTP server serving `EN_FRAMEWORK_OUT/site` (default `./build/site`) on `127.0.0.1:4467` `[server.mjs:createServer]`
- Playwright config matching `consumption.spec.ts` across `chromium`, `firefox`, `webkit`, and `browserProductProjects()` at `http://127.0.0.1:4467` `[playwright.config.ts:defineConfig]`
- Subdirectory [adapters](./adapters/EGM.md): SSR and client hydration adapters for plain HTML, React, Svelte 4/5, and Vue 2/3 embedding an opaque Lit SSR `#component-island`

## Invariants
- `build.mjs` creates output directory with `recursive: false` to never overwrite retained consumer/lock/result artifacts `[build.mjs:mkdir]`
- `build.mjs` asserts every installed `@en-reve` package `realpath` and every `esbuild` bundle input remains inside its cohort environment directory and includes `/node_modules/@en-reve/elements/` `[build.mjs:inputs]`
- `public.types.ts` asserts `@ts-expect-error` when assigning a string to `tree.items` or `'false'` to `checkbox.checked` `[public.types.ts:checkbox]`
- `server.mjs` only serves paths matching `/^\/[a-z0-9-]+\.(html|js|json)$/` and returns 404 otherwise `[server.mjs:pathname]`
- `playwright.config.ts` enforces `forbidOnly: true`, `workers: 3`, and `reuseExistingServer: false` `[playwright.config.ts:forbidOnly]`

## Side Effects
- `build.mjs` runs `npm install --package-lock-only --offline`, `npm ci --offline`, `tsc`, `esbuild`, and `git rev-parse HEAD`, writing per-cohort directories, site assets, `versions.json`, and `preparation.json` `[build.mjs:run]`
- `install.mjs` spawns `npm ci`/`install` in the probe root and writes `EN_FRAMEWORK_INSTALL_RECEIPT` (default `node_modules/.cache/install-receipt.json`) `[install.mjs:atomicJSON]`
- `island-client.mjs` imports Lit SSR hydrate support, defines `en-checkbox`/`en-select`/`en-tree`/`en-text-field`, attaches `en-change` listener, sets `window.fixture`, and hydrates `#component-island` `[island-client.mjs:startIsland]`
- `server.mjs` binds an HTTP server on `127.0.0.1:4467` and logs startup message `[server.mjs:listen]`

## Verification
- Run: `npm run test:probes`
