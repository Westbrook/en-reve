# probes/scoped-hydration/manual-followup

## Overview
Diagnostic manual-review overlay and Playwright verification harness wrapping frozen Phase 5 `cold/site` assets to test cache-header history restoration, a two-animation-frame post-hydration settling variant (`?opening=settle`), simulated load failure/retry, and a native `<dialog>` control.

## Interface
- HTTP server listening on `127.0.0.1:4232` serving frozen `cold/site` assets (injecting `import '/review.js'` into `/` and `/index.html`), `/review.js`, `/away`, and `/native`, supporting `?cache=no-store`, `?progress-report`, `?delay`, `?opening=settle`, and `?fail` query parameters `[server.mjs:server]`
- Browser diagnostic module reading `?opening=settle`, `?cache=no-store`, and `?progress-report`, wrapping `record.island.activate`, and exposing `window.manualReview` (`{variant, cache, pageshows, stages, userAgent}`) `[review.mjs:manualReview]`
- CLI Playwright script verifying history restoration (`no-store` vs revalidate), dialog opening (`baseline` vs `settle`, `fail` false vs true), and `/native` dialog control across Chromium, Firefox, and WebKit against `http://127.0.0.1:4232` `[verify.mjs:results]`

## Invariants
- Enforces path-traversal guard (`!file.startsWith(root+'/')`), requires production `<script type="module" src="...">` entry in `index.html` without modifying frozen files on disk, and sets `cache-control` to `no-store` only when `?cache=no-store` else `private, no-cache` `[server.mjs:Invalid path]`
- Throws if `window.study` did not initialize; when `settle` is active, awaits two `requestAnimationFrame`s and throws if `!record.host.isConnected || record.island.state !== 'ready'` `[review.mjs:study]`
- Asserts optional hydration preserves restored draft value after Back navigation; asserts `#en-command-search` receives focus on open, draft text is preserved during delayed/failed loads, Escape closes dialog and restores trigger focus, `settled-before-opening` stage is recorded iff `opening==='settle'`, native dialog control focuses input and restores button focus on Escape, and zero `pageerror`s occur `[verify.mjs:results]`

## Side Effects
- Binds HTTP server to `127.0.0.1:4232` and logs startup URL `[server.mjs:listen]`
- Monkey-patches `record.island.activate` on all `study.records`, attaches `pageshow` listener, assigns `window.manualReview`, and inserts `#review-variant` paragraph and `#history-away` link into the DOM `[review.mjs:manualReview]`
- Acquires browser lock, launches Chromium/Firefox/WebKit against `http://127.0.0.1:4232`, and writes `artifacts/scoped-registry-phase-5-manual-followup/browser.json` `[verify.mjs:exclusiveBrowserWork]`

## Verification
- Run: `npm run test:probes`
