# Rating

## Overview
Implements `EnRating` (`<en-rating>`), a discrete numeric score control extending `NumericChoiceBase` using native radio inputs for cleared (`0`) and star (`1..max`) ratings rendered by `ratingTemplate`.

## Interface
- `[index.ts:EnRating]` Custom element class extending `NumericChoiceBase` and augmenting `HTMLElementTagNameMap['en-rating']`.
- `[index.ts:EnRating.properties]` / `[index.ts:EnRating.constructor]` Reactive properties `max` (`Number`, default `5`) and `optionLabel` (non-attribute formatter `(value, max) => string`) merged with `NumericChoiceBase.properties`.
- `[index.ts:EnRating.focus]` Focuses the radio matching current `value`.
- `[template.ts:RatingView]` / `[template.ts:ratingTemplate]` View interface and Lit template.

## Invariants
- `[index.ts:EnRating.maximum]` Constrains `max` to rounded integers in `[1, 10]`, defaulting to `5` when non-finite.
- `[index.ts:EnRating.normalizeValue]` Constrains `value` to rounded integers in `[0, maximum]`, defaulting to `0` when non-finite.
- `[index.ts:EnRating.willUpdate]` Re-normalizes `value` via `valueDefaults.apply(normalized)` whenever `max` changes and the current `value` exceeds the new range.
- `[template.ts:ratingTemplate]` Renders a native `<fieldset>` with radio inputs named `'rating'` for `0` (clear option) and `1..view.max` (star options), marking stars with `value <= view.value` with `part="star star-filled"` and `data-filled`.

## Side Effects
- `[index.ts:EnRating.willUpdate]` Applies normalized value to `valueDefaults` when `max` changes clamp the current score.
- `[index.ts:EnRating.syncControl]` Imperatively sets `input.checked` on every rendered `<input>` in `renderRoot`.
- `[index.ts:EnRating.focus]` Moves DOM focus to the rendered radio `input[value="<value>"]`.
- `[index.ts:EnRating.render]` Native radio change handler invokes `this.propose(Number(target.value), 'select')`.

## Verification
- Run: `npm run test:fast`
