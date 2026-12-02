# Button

## Overview
Implements `EnButton` (`en-button`), a native `type="button"` action control with loading/disabled/icon-only modes, forwarded ARIA semantics, focus-participant tab-stop management, and host `aria-describedby` forwarding, plus a Playwright/Vite browser test fixture and server.

## Interface
- `[index.ts:EnButton]` Re-exports `EnButton`.
- `[element.ts:EnButton]` Generic custom element class `EnButton<Events>` (`en-button`, extends `EnElement<Events>`) with reflected properties `variant` (`'primary' | 'secondary' | 'ghost' | 'danger'`, default `'primary'`), `disabled`, `loading`, `iconOnly` (attr `'icon-only'`), and ARIA-forwarding attributes `aria-haspopup`, `aria-pressed`, `aria-expanded`, `aria-disabled`, `aria-invalid`, `aria-describedby`.
- `[element.ts:EnButton.focus]` Public method forwarding focus to the shadow `<button>`.
- `[element.ts:EnButton.buttonPressed]` Protected getter returning validated `'true' | 'false' | 'mixed' | null` for `aria-pressed`.
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-button': EnButton`.
- `[template.ts:ButtonView]` View interface for `buttonTemplate`.
- `[template.ts:buttonTemplate]` Renders `<button part="control" type="button">` with loading spinner (`part="indicator"`), prefix, label/default, and suffix slots.
- `[playwright.config.mjs:default]` Exports Playwright config targeting `content.browser.spec.ts` across `chromium`, `firefox`, and `webkit`.

## Invariants
- `[element.ts:EnButton.buttonPressed]` Only `'true'`, `'false'`, and `'mixed'` are forwarded as `aria-pressed`; all other values resolve to `null`.
- `[element.ts:EnButton.constructor]` Capture-phase click listener calls `preventDefault()` and `stopImmediatePropagation()` whenever host `aria-disabled === 'true'`.
- `[element.ts:EnButton.updated]` Reconciles shadow `<button>` `disabled` (`this.disabled || this.loading`), `tabIndex` (`this.tabStop`), and forwarded ARIA attributes (`aria-pressed`, `aria-haspopup`, `aria-expanded`, `aria-disabled`, `aria-invalid`) without replacing the element.
- `[template.ts:buttonTemplate]` Native button always uses `type="button"` and is disabled whenever `view.disabled || view.loading`.

## Side Effects
- `[element.ts:EnButton.constructor]` Attaches capture-phase `'click'` listener on `this`, constructs `HostDescriptions`, and calls `registerFocusParticipant(this, ...)`.
- `[element.ts:EnButton.updated]` Directly mutates `control.disabled`, `control.tabIndex`, and ARIA attributes on the shadow `<button>`.
- `[element.ts:EnButton.focus]` Calls `focus(options)` on the shadow `<button>`.
- `[content-fixture.ts:customElements.define]` Globally defines `en-button`, `en-link`, `en-card`, `en-alert`, `en-avatar`, `en-progress-bar`, `en-icon`, and `en-badge` and sets `document.body.dataset.ready = 'true'`.
- `[server.mjs:server.listen]` Starts a Vite HTTP server bound to `127.0.0.1` on `EN_BUTTON_TEST_PORT ?? 4393` with `strictPort: true`.

## Verification
- Run: `npm run test:fast`
