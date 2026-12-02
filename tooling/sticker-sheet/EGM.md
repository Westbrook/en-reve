# tooling/sticker-sheet

## Overview
Playwright multi-engine (Chromium, Firefox, WebKit) verification scripts for the sticker sheet preview app covering swatch/color-field consumption, theme/density/rhythm/direction controls, interactive components, source code disclosures, Axe WCAG checks, WebMCP preview tools, sticky navigation, and screenshots.

## Interface
- `[swatch-consumption.mjs:EN_REVE_PREVIEW_URL]` — Env var selecting target preview URL (defaults to `http://127.0.0.1:4196/`).
- `[verify.mjs:EN_REVE_PREVIEW_URL]` — Env var selecting target preview URL (defaults to `http://127.0.0.1:4180/`).
- `[verify.mjs:EN_STICKER_TEST_OUTPUT_DIR]` — Env var selecting evidence output directory for `verification.json` and screenshots (defaults to `./evidence/`).

## Invariants
- `[swatch-consumption.mjs:geometry]` — `en-swatch` host bounding-box height and width must equal its shadow button dimensions across Chromium, Firefox, and WebKit.
- `[swatch-consumption.mjs:nativeCopies]` — Pointer, Enter, and Space activations on the Action color swatch must invoke `navigator.clipboard.writeText('var(--en-color-action)')` with active user activation; ancestor `en-action` `preventDefault()` must veto copying; concurrent copy attempts while `aria-busy='true'` must coalesce to one pending promise and clear cleanly on specimen reset or token mutation.
- `[swatch-consumption.mjs:colorSpecimen]` — Color-field trigger activations (pointer, Enter, Space) must invoke `showPicker` with active user activation; `en-change` `preventDefault()` must block output updates; `en-swatch` color and output must stay synchronized and reset to `#2457d6`.
- `[swatch-consumption.mjs:violations]` — Zero `pageerror` events, zero Axe WCAG (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) violations in Light/Dark modes on `#foundations` and `[data-specimen="color-field"]`, and no horizontal overflow at `390x844` in RTL; exits with `process.exitCode = 1` if any engine fails.
- `[verify.mjs:specimenCount]` — Every `[data-specimen]` must have a `details.code-disclosure > summary` with accessible name `'View code for <h3 text>'`, escaped plain-text `pre > code` (0 child elements), `CSS.highlights` ranges, and tab indentation adjustable via `--en-docs-code-tab-size` (2 to 4) without changing copied selection text.
- `[verify.mjs:toolsResult]` — Injected `document.modelContext` tools `read_theme_preview` and `configure_theme_preview` must start at mode `'auto'`, apply valid theme/density/rhythm/direction/accent changes, and reject invalid rhythm `0`.
- `[verify.mjs:viewportChecks]` — Across `390x844`, `844x390`, `768x1024`, `1024x768`, and `1440x1000` viewports, sticky navigation stays at top (`Math.abs(nav.y) < 2`), `#feedback` and direct `#fields` hash entries clear the nav bar, user wheel scrolling cancels anchor lock, `?progress-report` conditionally renders the Progress Report link to `http://127.0.0.1:4177`, and zero horizontal overflow, `pageerror` events, or Axe WCAG violations occur (`process.exitCode = 1` on failure or violations).

## Side Effects
- `[swatch-consumption.mjs:results]` — Launches headless Chromium, Firefox, and WebKit browsers, prints per-engine JSON to stdout, creates `./evidence/`, writes `./evidence/swatch-consumption.json`, and sets `process.exitCode = 1` on failure.
- `[verify.mjs:report]` — Launches headless Chromium, Firefox, and WebKit browsers, creates `evidenceDir`, writes `<engine>-desktop.png`, `<engine>-mobile.png`, `<engine>-failure.png` (on failure), and `verification.json`, prints per-engine JSON to stdout, and sets `process.exitCode = 1` on failure or Axe violations.

## Verification
- Run: `npm run test:tooling`
