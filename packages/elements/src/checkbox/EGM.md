# Checkbox

## Overview
Implements the form-associated `EnCheckbox` custom element, its shared abstract `ChoiceBase` toggle base class (used by checkbox, switch, and radio), its Lit template `choiceTemplate`, and Playwright/Vite browser test fixture configuration.

## Interface
- `[index.ts:EnCheckbox]` Form-associated custom element class extending `ChoiceBase` (`@tagname en-checkbox`), adding `indeterminate` boolean property/accessor, overriding `kind`, `mixed`, `didCommit()`, and `formResetCallback()`, and augmenting `HTMLElementTagNameMap['en-checkbox']`.
- `[choice-base.ts:ChoiceBase]` Abstract form-associated base class extending `EnElement` (`static formAssociated = true`, `shadowRootOptions.referenceTarget = 'control'`); exposes reactive properties/accessors `error`, `validationText`, `checked`, `defaultChecked`, `disabled`, `required`, `name`, `value` (default `'on'`), `label`, `description`, and form/focus APIs (`focus()`, `form`, `labels`, `willValidate`, `validity`, `validationMessage`, `checkValidity()`, `reportValidity()`, `formDisabledCallback()`, `formResetCallback()`, `formStateRestoreCallback()`).
- `[template.ts:ChoiceView]` Readonly view model interface (`kind: 'checkbox' | 'switch' | 'radio'`, `checked`, `indeterminate?`, `disabled`, `required`, `value`, `label`, `description`, `error?`, `tabIndex`).
- `[template.ts:choiceTemplate]` Lit template rendering the field wrapper, `<label>`, native `<input>` (`id="control"`), label slots, description template, and error container.
- `[choice-fixture.mjs:customElements.define]` Test fixture entrypoint registering `en-checkbox`, `en-switch`, `en-radio`, `en-radio-group`, `en-slider`, `en-rating`, and `en-segmented-control` and populating `en-segmented-control` items.
- `[playwright.config.mjs:default]` Playwright test configuration targeting `choice.spec.ts` across `chromium`, `firefox`, and `webkit` against Vite on `http://127.0.0.1:4181`.
- `[vite.config.mjs:default]` Vite dev-server configuration for the checkbox fixture (`server: { hmr: false, watch: null }`).

## Invariants
- `[choice-base.ts:ChoiceBase.attributeChangedCallback]` Routes `'checked'` attribute changes directly to `checkedDefaults.attributeChanged()` so default-attribute updates never invoke the live `checked` setter as an author edit.
- `[choice-base.ts:ChoiceBase.checked]` Author writes mark `checkedDefaults` dirty and increment `authorRevision`; internal updates via `[choice-base.ts:ChoiceBase.setChecked]` update `checkedModel` without incrementing `authorRevision`.
- `[choice-base.ts:ChoiceBase.handleChange]` Ignores changes while `effectiveDisabled`; uses transactional `dispatchChange` guarded by `getRevision: () => this.authorRevision` and `canCommit`, and calls `syncControl()` so canceled or superseded events restore the native `<input>` state.
- `[choice-base.ts:ChoiceBase.formValidation]` Marks `valueMissing: true` only when `required && !checked && !effectiveDisabled`, layered with `applicationValidation(..., this.error)`.
- `[index.ts:EnCheckbox.didCommit]` Accepted user changes clear `indeterminate` via `setIndeterminate(false)`; `[index.ts:EnCheckbox.formResetCallback]` resets `indeterminate = false` before delegating to `super.formResetCallback()`.
- `[index.ts:EnCheckbox.indeterminate]` Author writes to `indeterminate` increment `authorRevision`.
- `[template.ts:choiceTemplate]` Applies `type="radio"` only for `kind === 'radio'` (otherwise `'checkbox'`), `role="switch"` only for `kind === 'switch'`, and `aria-checked="mixed"` only when `kind === 'checkbox' && view.indeterminate`.
- `[vite.config.mjs:server]` Disables `hmr` and `watch` so concurrent package builds do not reload in-progress interaction scenarios.
- `[playwright.config.mjs:forbidOnly]` Enforces `forbidOnly: true`, `webServer.reuseExistingServer: false`, and `--strictPort` for isolated browser test runs.

## Side Effects
- `[choice-base.ts:ChoiceBase.handleChange]` Dispatches cancelable `en-change` event via `dispatchChange` with `reason: 'toggle'`.
- `[choice-base.ts:ChoiceBase.syncControl]` Directly mutates native `<input>` DOM properties `.checked` and `.indeterminate`.
- `[choice-base.ts:ChoiceBase.focus]` Moves DOM focus to `nativeControl`.
- `[choice-base.ts:ChoiceBase.internals]` Calls `this.attachInternals()` and attaches `FieldLabels`, `DefaultState`, `ValidationFeedback`, `SignalController`, and `FormController` to the host.
- `[choice-fixture.mjs:customElements.define]` Registers 7 custom elements in the global `customElements` registry and assigns `.items` on `document.querySelector('en-segmented-control')`.
- `[playwright.config.mjs:webServer]` Launches a Vite server on `127.0.0.1:4181` and writes Playwright artifacts and JSON summary reports to `./test-results` / `pipelineOutput`.

## Verification
- Run: `npm run test:fast`
