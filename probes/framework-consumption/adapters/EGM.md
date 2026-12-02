# probes/framework-consumption/adapters

## Overview
SSR and client hydration adapters for plain HTML, React, Svelte 4/5, and Vue 2/3 that embed an opaque Lit SSR `#component-island` alongside framework-owned `en-checkbox`, `en-text-field`, and `en-tree` controls.

## Interface
- `render({ islandHtml })` returning `{ html, clientSource }` where `clientSource` exports `start()` `[html.mjs:render]`
- `render({ environment, islandHtml })` returning `{ html, clientSource }` where `clientSource` exports `start()` `[react.mjs:render]` `[svelte.mjs:render]` `[vue.mjs:render]`

## Invariants
- React memoizes `{ __html: islandHtml }` via `React.useMemo` so React 19.2 does not reapply `innerHTML` and destroy the hydrated Lit SSR island `[react.mjs:App]`
- Vue 2 omits `domProps.innerHTML` on the client vnode (`server = false`) so client hydration does not replace parsed shadow-root hosts inside `#component-island` `[vue.mjs:componentSource]`
- All adapters honor `window.fixture.getMode()` (`'accept'`, `'reject'`, `'supersede'`) on `en-checkbox` `en-change` events, calling `event.preventDefault()` on `'reject'`/`'supersede'` and restoring `event.detail.previous` on `'supersede'` `[html.mjs:render]` `[react.mjs:App]` `[svelte.mjs:render]` `[vue.mjs:componentSource]`
- Svelte switches between legacy v4 compilation (`ssr`/`dom` + `hydratable: true` + `new Component`) and v5 compilation (`server`/`client` + `svelte/server` `render` + `hydrate`) via `version.startsWith('4.')` `[svelte.mjs:render]`
- Vue switches between Vue 2 (`vue-server-renderer`, `$mount(..., true)`, `domProps`/`on`) and Vue 3 (`@vue/server-renderer`, `createSSRApp`, `.prop`/`onEn-change`) via `Number(Vue.version.split('.')[0])` `[vue.mjs:render]`

## Side Effects
- Svelte adapter compiles `Consumer.svelte`, bundles server output with `esbuild` to `${environment}/consumer-server.mjs`, dynamically imports it, and writes compiled client output to `${environment}/consumer-client.mjs` `[svelte.mjs:render]`
- Generated client `start()` functions hydrate or mount into `#framework-root` / `#client-consumer`, attach DOM event listeners, and push `en-tree` selection keys to `window.fixture.clientEvents` `[html.mjs:render]` `[react.mjs:render]` `[svelte.mjs:render]` `[vue.mjs:render]`

## Verification
- Run: `npm run test:probes`
