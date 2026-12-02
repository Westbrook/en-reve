# probes/production-registry/phase4-closeout

## Overview
Phase 4 closeout verification suite covering integration site staging, AST-walked build parity checks, final dismissal-patch delta verification, cross-browser dismissal ordering traces, WebKit native preload retry diagnostics, and 20-case deterministic request-hold/failure functional checks.

## Interface
- `nativeRetryProbe(browser, serverURL, optional)` plus direct CLI execution against WebKit `[native-retry.mjs:nativeRetryProbe]`
- `prepare-site.mjs` CLI taking optional positional source directory argument (default `'dist'`) `[prepare-site.mjs:source]`
- `trace-dismissal.mjs` CLI reading `DISMISSAL_FIXTURE_URL`, `DISMISSAL_TRACE_OUTPUT`, and `EXPECT_CLOSE_FIRST` environment variables `[trace-dismissal.mjs:fixtureURL]` `[trace-dismissal.mjs:output]` `[trace-dismissal.mjs:EXPECT_CLOSE_FIRST]`
- `verify-functional.mjs` CLI reading optional `ENGINE` and `SCENARIO` filter environment variables `[verify-functional.mjs:ENGINE]` `[verify-functional.mjs:SCENARIO]`
- Standalone CLI verification scripts `verify-build.mjs` and `verify-final-build.py` `[verify-build.mjs:imports]` `[verify-final-build.py:report]`

## Invariants
- `prepare-site.mjs` refuses to overwrite existing `artifacts/scoped-registry-phase-4-closeout/integrated` and asserts `workflows/settings.html` exists in source `[prepare-site.mjs:output]`
- `verify-build.mjs` asserts every runtime `.js` file across `packages/{elements,primitives,styles,tokens,ssr}/dist` is byte-identical to `phase-4-followup/route` except `packages/elements/dist/activation.js` (whose `.ts` source must match `phase-4/source-snapshot.json`), parses all static/dynamic local JS imports with `acorn` (throwing on unresolved dynamic `ImportExpression`) asserting byte-identity, and asserts `workflows/settings.html` is identical after normalizing the `en-review-build` meta tag and `lit$<digits>$` nonce `[verify-build.mjs:imports]` `[verify-build.mjs:normalize]`
- `verify-final-build.py` asserts the only runtime `.js` difference vs `phase-4-followup/route` (excluding new `activation.js`) is `packages/elements/dist/command-palette/element.js` and its `.ts` source SHA-256 matches `dismissal-candidate.json` `[verify-final-build.py:diff]`
- `trace-dismissal.mjs` when `EXPECT_CLOSE_FIRST === '1'` asserts `triggerFocused && !dialogVisible`, `aria-expanded` mutation occurs after `dialog.close:after`, and no `aria-*` mutation occurs while `en-command-search` is active `[trace-dismissal.mjs:EXPECT_CLOSE_FIRST]`
- `verify-functional.mjs` enforces across `pending-dedup`, `escape`, `move-focus`, `disconnect`, `navigate`, `failed-preparation-retry`, and `touch-pending` (Chromium/WebKit) that preparation and activation share 1 import request (`requests === 1`), speculative failures remain quiet, explicit retry re-executes the production importer, and zero `pageerror`s occur `[verify-functional.mjs:report]`

## Side Effects
- `prepare-site.mjs` copies source to `artifacts/scoped-registry-phase-4-closeout/integrated/site` and writes `receipt.json` `[prepare-site.mjs:writeFile]`
- `verify-build.mjs` writes `artifacts/scoped-registry-phase-4-closeout/build-parity.json` `[verify-build.mjs:writeFile]`
- `verify-final-build.py` backs up `integrated/receipt.json` to `integrated/receipt-before-dismissal.json`, overwrites `integrated/receipt.json`, and writes `final-build-verification.json` `[verify-final-build.py:report]`
- `trace-dismissal.mjs` launches Chromium, Firefox, and WebKit under `exclusiveBrowserWork`, patches `Element.prototype.setAttribute`/`removeAttribute` and `HTMLDialogElement.prototype.close` in page context, and writes `DISMISSAL_TRACE_OUTPUT` `[trace-dismissal.mjs:writeFile]`
- `native-retry.mjs` launches WebKit under `exclusiveBrowserWork`, intercepts routes via `page.route`, and writes `artifacts/scoped-registry-phase-4-closeout/native-webkit-retry.json` `[native-retry.mjs:writeFile]`
- `verify-functional.mjs` serves integrated site, launches Chromium/Firefox/WebKit under `exclusiveBrowserWork`, intercepts optional chunk requests, and writes `artifacts/scoped-registry-phase-4-closeout/functional.json` `[verify-functional.mjs:writeFile]`

## Verification
- Run: `npm run test:probes`
