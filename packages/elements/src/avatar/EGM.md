# Avatar

## Overview
Implements `EnAvatar` (`en-avatar`), an inline identity image with grapheme-aware initials fallback and accessible/decorative ARIA switching based on `name`.

## Interface
- `[index.ts:EnAvatar]` Re-exports `EnAvatar`.
- `[element.ts:EnAvatar]` Custom element class (`en-avatar`, extends `EnElement`) with properties `name` (`string`), `src` (`string`), `initials` (`string`), and reactive state `failed` (`boolean`).
- `[element.ts:HTMLElementTagNameMap]` Declares global tag mapping `'en-avatar': EnAvatar`.
- `[template.ts:AvatarView]` View interface (`{ name, src, initials, size, failed, onError }`).
- `[template.ts:avatarTemplate]` Renders `<span part="base">` with either `<img part="image" alt="">` or `<span part="fallback" aria-hidden="true">`.

## Invariants
- `[element.ts:EnAvatar.willUpdate]` Resets `failed = false` whenever `src` changes.
- `[element.ts:EnAvatar.fallbackInitials]` Prefers explicit `initials` when non-empty; otherwise extracts first grapheme cluster of the first and (if multiple) last whitespace-delimited words via `Intl.Segmenter`.
- `[template.ts:avatarTemplate]` Non-empty `name` sets `role="img"` and `aria-label`; empty `name` omits both and sets `aria-hidden="true"`. Image renders only when `view.src && !view.failed`.

## Side Effects
- None

## Verification
- Run: `npm run test:fast`
