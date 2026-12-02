# Progress Step

## Overview
Implements the `en-progress-step` custom element (`EnProgressStep`), a `display: contents` descriptor child for `en-progress-steps` extending `SelectionItemElement` with an explicit `status` property.

## Interface
- `[element.ts:EnProgressStep]` Custom element class (`HTMLElementTagNameMap['en-progress-step']`) extending `SelectionItemElement` with reflected `status: 'pending' | 'complete' | 'error'` getter/setter (default `'pending'`) and a default `<slot>` falling back to `this.label`.

## Invariants
- `[element.ts:EnProgressStep.status]` Defaults to `'pending'` and only changes via explicit writes; navigation does not mutate it automatically.

## Side Effects
- `[element.ts:EnProgressStep.status]` Setter synchronously calls `this.setAttribute('status', value)` whenever the host's `status` attribute differs from `value`.

## Verification
- Run: `npm run test:fast`
