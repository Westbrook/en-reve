# probes/native-browser-products

## Overview
macOS native browser product qualification probes exercising actual Firefox (over WebDriver BiDi) and Safari (over `safaridriver` WebDriver HTTP) against packed framework consumer fixtures and qualified `dist` workflow routes for SSR first-paint/hydration, no-JS, accessibility, and interactive workflow contracts.

## Interface
- Shared headless Firefox WebDriver BiDi session factory `firefox({bundle, output, metadata, child, until, stop, javaScriptEnabled, captureResponses, captureLogs})` returning `navigate`, `traverseHistory`, `evaluate`, `locateAccessible`, `element`, `actions`, `addPreload`, `setViewport`, `call`, `locateAcrossRoots`, and `close` `[firefox.mjs:firefox]`
- Browser-serializable readiness checker `workflowReadiness()` verifying `en-workflows-app` and authored custom-element children upgrade state and dormant command palette `[workflow-readiness.mjs:workflowReadiness]`
- Standalone Firefox first-paint and hydration probe script configured by `EN_EXECUTION_OUTPUT` and optional `EN_FIREFOX_APP` (default `/Applications/Firefox.app`), running 6 cases across network controls, no-JS SSR documents, and module-held hydration `[first-paint.mjs:cases]`
- Standalone Safari/Firefox consumer probe script taking positional arg `process.argv[2]` (`both`|`safari`|`firefox`, default `both`) and env vars `EN_EXECUTION_OUTPUT`, `EN_FRAMEWORK_OUT`, and optional `EN_FIREFOX_APP`, running 6 scenarios across framework cohorts `[run.mjs:selected]`
- Standalone Firefox workflow probe script configured by `EN_EXECUTION_OUTPUT` and optional `EN_FIREFOX_APP`, running 24 interactive, RTL, history, reconnect, status-owner, and `axe-core` workflow cases `[workflows.mjs:cases]`

## Invariants
- `firefox()` asserts `CFBundleIdentifier === 'org.mozilla.firefox'`, verifies the resolved `Contents/MacOS/firefox` binary stays inside `bundle`, requires boolean flags, and enforces a 20000 ms timeout per BiDi command `[firefox.mjs:firefox]`
- `workflowReadiness()` requires `en-workflows-app.hasUpdated` with no `data-ssr` attribute, every hyphenated descendant upgraded with `hasUpdated`, and `#settings en-command-palette#settings-command-palette` dormant (undefined and lacking `updateComplete`) `[workflow-readiness.mjs:workflowReadiness]`
- All three probe runners require `process.platform === 'darwin'`, fresh absolute `EN_EXECUTION_OUTPUT` (created via `mkdir` without `recursive`), and acquire machine/execution ownership via `withMachineOwner` and `withExecutionOwner` `[first-paint.mjs:output]`
- `first-paint.mjs` and `workflows.mjs` confine static HTTP file serving to `dist/`, verify `browserVersion === CFBundleShortVersionString`, assert zero `probeErrors` and zero BiDi error logs (except `log-journal-controls`), and assert before/after `contentInventory` digest equality across the Firefox bundle and probe/`dist` inputs `[first-paint.mjs:identity]`
- `first-paint.mjs` verifies JS execution state via `/__probe__/script-state.html`, holds `.js` module responses during `early()` SSR inspection, and asserts hydrated accessible targets preserve the exact pre-hydration native DOM `sharedId` `[first-paint.mjs:enhance]`
- `run.mjs` requires absolute `EN_FRAMEWORK_OUT` and absolute `*.app` `EN_FIREFOX_APP`, verifies `preparation.json` consumer IDs match `cohorts`, SHA-256 verifies all packed assets in `<fixture>/site`, restricts HTTP routes to `/^\/[a-z0-9-]+\.(html|js|json)$/`, and asserts product bundle (and `safaridriver`) digests remain unchanged `[run.mjs:identity]`
- `workflows.mjs` enforces zero `axe-core` violations on tags `wcag2a`/`wcag2aa`/`wcag21aa`/`wcag22aa` across `#<scene>` and `.theme-controls`, and verifies exact authored status-owner counts/visibility per scene `[workflows.mjs:scan]`

## Side Effects
- `firefox()` creates `<output>/firefox-profile`, writes `user.js` with flag `'wx'` when `javaScriptEnabled` is false, spawns headless Firefox with `--remote-debugging-port 0`, and opens a WebSocket to `ws://127.0.0.1:<port>/session` `[firefox.mjs:firefox]`
- `first-paint.mjs` runs `git`, `plutil`, and `sw_vers` via `execFileSync`, binds a local `127.0.0.1` HTTP server serving `dist` and `/__probe__/*` routes, spawns/stops Firefox per case, creates per-case output directories, writes `result.json`, `identity-before.json`, `identity-after.json`, and `<caseId>-firefox.log`, and sets `process.exitCode = 1` on error `[first-paint.mjs:save]`
- `run.mjs` runs `git`, `plutil`, and `sw_vers`, binds a local `127.0.0.1` HTTP server serving `<fixture>/site`, spawns `/usr/bin/safaridriver` and/or headless Firefox, writes `result.json`, `<Product>-identity-before.json`, `<Product>-identity-after.json`, and driver/browser logs to `EN_EXECUTION_OUTPUT`, and sets `process.exitCode = 1` on error `[run.mjs:safari]`
- `workflows.mjs` runs `git`, `plutil`, and `sw_vers`, reads `axe-core/axe.min.js`, binds a local `127.0.0.1` HTTP server serving `dist` and `/__probe__/log-*.html`, spawns/stops Firefox per case, writes `result.json`, `identity-before.json`, `identity-after.json`, `<caseId>/axe-<label>.json`, and `<caseId>-firefox.log`, and sets `process.exitCode = 1` on error `[workflows.mjs:scan]`

## Verification
- Run: `npm run test:probes`
