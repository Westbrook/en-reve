# probes/reference-target

## Overview
Cross-browser probe evaluating native and polyfilled `ShadowRoot` `referenceTarget` behavior for labels, ARIA relations, component-owned label bridging (`OwnedLabels`), SSR declarative shadow root serialization, and scoped hydration islands.

## Interface
- `fixture.js` reads `?mode=native|automatic|forced`, registers `probe-isolated-face` and `en-text-field`, and exposes `window.referenceProbe` (`mode`, `capabilities`, `diagnostics`, `handle`, `lateInstall`, `refresh`, `dispose`) `[fixture.js:referenceProbe]`
- `aria-fixture.js` reads `?mode` (default `'forced'`), builds shadow-root ARIA/label/combobox/DSD fixtures, and exposes `window.ariaReferenceProbe` (`mode`, `capabilities`, `diagnostics`, `hintLeaf`, `fieldLeaf`, `optionRoot`, `handle`, `lateInstall`, `refresh`, `dispose`) `[aria-fixture.js:ariaReferenceProbe]`
- `owned-field.js` exports `ProbeOwnedField` extending `EnTextField` with `shadowRootOptions.referenceTarget = 'control'` and `force-label-bridge` attribute override `[owned-field.js:ProbeOwnedField]`
- `owned-labels.js` exports `OwnedLabels` Lit reactive controller (`hostConnected`, `hostUpdated`, `owns`, `release`, `sync`, `hostDisconnected`) `[owned-labels.js:OwnedLabels]`
- `owned-ssr.mjs` CLI renders SSR HTML for `probe-owned-field` with a `#hydrate` button to stdout `[owned-ssr.mjs:renderToString]`
- `island-fields.mjs` exports `version` (`'reference-fields'`), `definitions` (5 field definitions), `template(snapshot)`, and `ready(root)` `[island-fields.mjs:definitions]` `[island-fields.mjs:template]` `[island-fields.mjs:ready]`
- `island-ssr.mjs` CLI renders shadow, global, and template hydration island HTML pages (attaching `window.fieldIsland`) as JSON to stdout `[island-ssr.mjs:createScopedRenderer]`
- `server.mjs` serves Vite dev middleware at `http://127.0.0.1:47853` with routes `/probes/reference-target/owned-ssr.html` and `/probes/reference-target/island-{shadow,global,template}.html` `[server.mjs:createServer]`
- `playwright.config.ts` default export configures `chromium`, `firefox`, and `webkit` projects against `http://127.0.0.1:47853` `[playwright.config.ts:defineConfig]`

## Invariants
- `owned-field.js` has no custom-element registry side effects on import `[owned-field.js:ProbeOwnedField]`
- `owned-ssr.mjs` asserts exactly one `<template shadowrootmode="open">` root containing `shadowrootreferencetarget="control"` `[owned-ssr.mjs:roots]`
- `OwnedLabels` skips bridging when native `shadowRoot.referenceTarget === 'control'`, filters stale labels where `label.control !== this.host`, ignores clicks inside interactive descendants, defers focus via `setTimeout` checking generation and `event.defaultPrevented`, and preserves author `aria-label`/`aria-labelledby` `[owned-labels.js:OwnedLabels]`
- `island-ssr.mjs` always disposes the scoped renderer in a `finally` block `[island-ssr.mjs:renderer]`
- `server.mjs` disables Vite dependency discovery (`noDiscovery: true`, `include: []`) and enforces `strictPort: true` `[server.mjs:createServer]`

## Side Effects
- `fixture.js` conditionally installs the reference-target polyfill, registers `probe-isolated-face` and `en-text-field`, attaches a shadow root to `#plain`, sets `window.referenceProbe`, and sets `document.body.dataset.ready = 'true'` `[fixture.js:customElements]`
- `aria-fixture.js` installs the polyfill in `'forced'` mode, populates `#fixture` with shadow roots and `Document.parseHTMLUnsafe` declarative shadow DOM, sets `window.ariaReferenceProbe`, and sets `document.body.dataset.ready = 'true'` `[aria-fixture.js:install]`
- `owned-labels.js` installs `MutationObserver`s on host root and shadow root, attaches/removes click listeners on external labels, mutates `input.ariaLabelledByElements` and `aria-labelledby`, and focuses the control on a task boundary `[owned-labels.js:sync]`
- `owned-ssr.mjs` installs the SSR DOM shim (`@en-reve/ssr/install.js`), defines `probe-owned-field`, and writes HTML to `process.stdout` `[owned-ssr.mjs:process.stdout]`
- `island-ssr.mjs` renders scoped island markup and writes JSON to `process.stdout` `[island-ssr.mjs:process.stdout]`
- `server.mjs` runs `owned-ssr.mjs` and `island-ssr.mjs` via `execFileSync` at startup and starts a Vite server on `127.0.0.1:47853` `[server.mjs:execFileSync]`

## Verification
- Run: `npm run test:probes`
