# Switch

## Overview
Immediate on/off setting custom element (`en-switch`) implemented as a `ChoiceBase` subclass with `'switch'` semantics.

## Interface
- `[index.ts:EnSwitch]` Custom element (`en-switch` in `HTMLElementTagNameMap`) extending `ChoiceBase` and overriding `protected get kind(): 'switch'`.

## Invariants
- `[index.ts:EnSwitch.kind]` Always returns `'switch'`.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
