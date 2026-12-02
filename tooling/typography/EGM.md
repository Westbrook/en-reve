# tooling/typography

## Overview
Cross-browser Playwright verification scripts for typography styles in both the production docs preview (pre-hydration SSR parity, density invariance, overlay headings) and isolated light/shadow DOM fixtures (outside-element isolation, `rem` scaling, user spacing overrides, forced-colors adaptation).

## Interface
- `[verify-production.mjs:EN_REVE_PREVIEW_URL]` — Env var selecting target preview URL (defaults to `http://127.0.0.1:4196/`); uses `evidenceDirectory` (`EN_TEST_PIPELINE_OUTPUT` or fallback `./results/`).
- `[verify.mjs:--screenshots]` — Optional CLI flag enabling `<engine>-preferences.png` and `<engine>-forced-colors.png` screenshots; uses `evidenceDirectory` (`EN_TEST_PIPELINE_OUTPUT` or fallback `./results/`).

## Invariants
- `[verify-production.mjs:ssr]` — Typography metrics (`['32px', '18px', '16px', '13px']`, `marginBlockStart === '0px'`) must be observed before `en-sticker-app` hydration (`**/assets/**/*.js` held via route gate), stay identical after hydration and across compact/spacious/comfortable densities, highlight source disclosures via `CSS.highlights`, avoid horizontal overflow at `390x844`, preserve dialog heading `18px` size, and emit zero `pageerror`s (`process.exitCode = 1` on failure).
- `[verify.mjs:visual]` — Standalone `typography.css` must leave outside elements' metrics and ARIA roles intact; `.en-heading-large`, `.en-body`, and `.en-metadata` must override host inherited font/margin styles with zero block margins while preserving native heading semantics; Shadow DOM adopted `typographyStyles.cssText` must match standalone CSS metrics and semantics.
- `[verify.mjs:knownLimitations]` — Doubling root `html{font-size:200%}` must double light-DOM typography sizes (tolerance `< 0.1px`) and shadow-DOM sizes except when WebKit reproduces the exact native-rem shadow invalidation condition (`engine === 'webkit'`, `rootSize === '32px'`, `nativeBefore === '32px'`, `nativeAfter === nativeBefore`, shadow sizes unchanged), recorded as `known-platform-limitation`.
- `[verify.mjs:layout]` — At `320px` viewport with WCAG spacing overrides (`line-height 1.5`, `letter-spacing 0.12em`, `word-spacing 0.16em`, `p margin-block-end 2em`), text must fit within `260px` without clipping or block overlap; when `CSS.supports('forced-color-adjust', 'auto')` is true, forced-colors emulation must preserve `forcedColorAdjust === 'auto'` and `color === CanvasText`; sets `process.exitCode = 1` if any engine fails.

## Side Effects
- `[verify-production.mjs:reports]` — Launches headless Chromium, Firefox, and WebKit browsers, creates `evidenceDir`, writes `<engine>-typography.png`, `<engine>-mobile.png`, and `production.json`, prints per-engine JSON to stdout, and sets `process.exitCode = 1` on failure.
- `[verify.mjs:report]` — Launches headless Chromium, Firefox, and WebKit browsers, creates output directory, optionally writes `<engine>-preferences.png` and `<engine>-forced-colors.png`, writes `report.json`, prints summary JSON to stdout, and sets `process.exitCode = 1` on failure.

## Verification
- Run: `npm run test:tooling`
