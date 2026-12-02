# probes/scoped-hydration/form-review

## Overview
Manual and automated form-hydration review fixture testing pre-hydration editing, focus/selection preservation, `FormData` parity, delayed activation, and browser Back/BFCache history restoration for `en-text-field` islands in shadow and global delivery modes.

## Interface
- Exported module contract: `version='phase5-form-review-v1'`, `definitions` (`[textFieldDefinition]`), `template` (5 `en-text-field` inputs in `#managed-form`), and `ready` (awaits `updateComplete` on all `en-text-field` elements) `[form.mjs:version]` `[form.mjs:definitions]` `[form.mjs:template]` `[form.mjs:ready]`
- Browser entry script attaching `window.formReview` (`{island, root, fields, hydrate, lastPreservation}`) and wiring `#hydrate`, `#delay`, `#native-form`, `#managed-form`, `review-pageshow`, and `pagehide` handlers `[boot.mjs:formReview]`
- CLI build script reading `process.env.REVIEW_ESBUILD` and `process.env.REVIEW_OUT`, rendering `shadow.html` and `global.html` via `createScopedRenderer`/`renderIslandMarkup`, and bundling `boot.mjs` with `esbuild` `[build.mjs:REVIEW_OUT]`
- CLI script extracting the 5 frozen Phase 5 `.tgz` packages into a temp stage and invoking `build.mjs` `[prepare.py:REVIEW_OUT]`
- Exported HTTP server `serve(port=4233)` (also CLI entry) serving `/`, `/shadow.html`, `/global.html`, `/away`, and static `.js` assets from `artifacts/scoped-registry-phase-5-form-review/site` `[server.mjs:serve]`
- CLI Playwright verification script testing shadow and global deliveries across Chromium, Firefox, and WebKit `[verify.mjs:results]`

## Invariants
- Asserts exactly 5 frozen Phase 5 `.tgz` packages are extracted (`assert len(packages) == 5`) `[prepare.py:packages]`
- Rejects non-GET/HEAD requests with HTTP 405 without parsing, persisting, logging, or reflecting submitted values; enforces `cache-control: private, no-cache` and path-traversal check (`!file.startsWith(root+'/')`) `[server.mjs:req.method]`
- Refuses managed `FormData` inspection until `island.state === 'ready'`; observations never assign field values; `pagehide` cancels only the optional delay timer without disposing BFCache-preserved islands `[boot.mjs:inspect]`
- Asserts `cache-control: private, no-cache`, `POST /blocked-submit` returns 405, initial state `dormant`, identical `<input>` DOM node/value/selection and focus preservation across immediate and 5-second delayed hydration, `FormData` matching visible input values (including synthetic eventless assignment), Back-navigation restoration without errors, mobile `scrollWidth <= innerWidth`, and zero `pageerror`s `[verify.mjs:lastPreservation]`

## Side Effects
- Creates temp dir `phase5-form-review-*`, extracts frozen packages, runs `build.mjs`, and writes `artifacts/scoped-registry-phase-5-form-review/build.json` `[prepare.py:mkdtemp]`
- Creates `REVIEW_OUT`, writes `shadow.html`, `global.html`, and esbuild-bundled JS chunks, and disposes scoped renderer in `finally` `[build.mjs:writeFile]`
- Mutates DOM status/preservation/result/navigation elements, schedules/clears `setTimeout` for delayed hydration, registers window/form/button listeners, and assigns `window.formReview` `[boot.mjs:window.formReview]`
- Binds HTTP server on `127.0.0.1` (default port 4233) `[server.mjs:createServer]`
- Acquires browser lock, starts HTTP server on port 0, launches Chromium/Firefox/WebKit, saves mobile/desktop PNG screenshots for shadow delivery, and writes `artifacts/scoped-registry-phase-5-form-review/verification.json` `[verify.mjs:exclusiveBrowserWork]`

## Verification
- Run: `npm run test:probes`
