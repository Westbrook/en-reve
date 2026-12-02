# Pagination

## Overview
Implements the `en-pagination` custom element (`EnPagination`) with bounded 7-cell page windowing (`state.ts`), Lit template rendering (`template.ts`), focus-preserving window freezing, and a positioned native `popover="auto"` direct-page jump dialog managed via `EditingController`.

## Interface
- `[element.ts:EnPagination]` Custom element class (`HTMLElementTagNameMap['en-pagination']`) with properties `page` (getter/setter, default `1`), `pageCount` (`page-count` getter/setter, default `1`), `hasNext` (`has-next`), `disabled`, `label`, `previousLabel`, `nextLabel`, `pageLabel`, `statusLabel`, `unknownStatusLabel`, `directLabel`, `pageNumberLabel`, `goLabel`, `cancelLabel`.
- `[state.ts:normalizePage]` Pure helper normalizing any value to a safe integer in `[1, Number.MAX_SAFE_INTEGER]`.
- `[state.ts:normalizePageCount]` Pure helper normalizing page count to a safe integer in `[0, Number.MAX_SAFE_INTEGER]` (`0` = unknown, nullish/empty/invalid = `1`).
- `[state.ts:currentPage]` Pure helper clamping normalized page to `count` when `count !== 0`.
- `[state.ts:PaginationItem]` Discriminated union `{ kind: 'page'; page: number; key: string } | { kind: 'gap'; key: string }`.
- `[state.ts:paginationItems]` Pure helper returning up to 7 stable page/gap items for `(page, count)`.
- `[state.ts:paginationText]` Pure helper substituting `{page}` and `{pages}` placeholders.
- `[template.ts:PaginationReason]` Union type `'previous' | 'next' | 'page'`.
- `[template.ts:PaginationView]` View model interface for `paginationTemplate`.
- `[template.ts:paginationTemplate]` Lit template rendering `<nav>`, previous/next/numbered/gap buttons, status text, slots `previous` and `next`, direct-page `popover="auto"` dialog, and CSS parts `base`, `actions`, `middle`, `compact-status`, `expanded-status`, `direct`, `direct-summary`, `jump`, `page-input`, `go`, `cancel`, `control`, `previous`, `next`, `pages`, `page`, `gap`, `status`.
- `[index.ts:EnPagination]` Re-exports `EnPagination`.

## Invariants
- `[state.ts:normalizePage]` Floors finite numbers and clamps to `[1, Number.MAX_SAFE_INTEGER]`; non-finite inputs normalize to `1`.
- `[state.ts:normalizePageCount]` Returns `1` for `null`, `undefined`, `''`, negative, or non-finite values; `0` explicitly denotes an unknown page count.
- `[state.ts:paginationItems]` Returns `[]` when `count === 0`, all pages when `count <= 7`, and exactly 7 items when `count > 7`.
- `[element.ts:EnPagination.requestPage]` Rejects non-safe-integers, `disabled`, active IME composition (`pageModel.isComposing.get()`), out-of-bounds pages, or `'next'` when `!pageCount && !hasNext`; dispatches cancelable `'en-change'` with `authorRevision`, staging/rollback, and `canCommit`.
- `[element.ts:EnPagination.trackFocus]` Freezes `windowPage` while focus rests on a `[data-page]` button so the 7-cell row does not shift underneath focus.
- `[element.ts:EnPagination.willUpdate]` Normalizes `page` against the completed property batch regardless of `page`/`pageCount` assignment order and calls `jumpEditing.sync()` without replacing an active IME draft.
- `[element.ts:EnPagination.performUpdate]` Adopts an already `:popover-open` jump panel on first connected update (hydration) without reopening it.
- `[template.ts:paginationTemplate]` Submits the direct-page input on `Enter` only when `!event.isComposing && event.keyCode !== 229` and `input.reportValidity()` succeeds.

## Side Effects
- `[element.ts:EnPagination.constructor]` Attaches `'focusin'` and `'focusout'` listeners on `this` and instantiates `EditingController` and `SignalController`.
- `[element.ts:EnPagination.observeJump]` Registers/aborts `AbortController`-scoped `'resize'` and `'scroll'` listeners on `window`, ancestor shadow roots, and `visualViewport`; creates/disconnects a `ResizeObserver` on the jump panel and host; sets/removes `data-positioned` and `data-jump-invoker` attributes; and focuses the jump `<input>`.
- `[element.ts:EnPagination.positionJump]` Mutates inline `style.maxWidth`, `style.maxHeight`, `style.left`, and `style.top` on the `[popover]` panel and schedules `requestAnimationFrame` via `scheduleJump`.
- `[element.ts:EnPagination.updated]` Calls `hidePopover()` when `disabled || !pageCount` and restores focus to the current/enabled button or `<nav>` via `.focus({ preventScroll: true })` when a previously focused control disappears or becomes disabled.
- `[element.ts:EnPagination.closeJump]` Calls `hidePopover()` and focuses `currentJumpTrigger()`.
- `[element.ts:EnPagination.disconnectedCallback]` Tears down jump listeners/observers and cancels pending `requestAnimationFrame` handles (`jumpFrame`, `focusFrame`).
- `[element.ts:EnPagination.requestPage]` Dispatches cancelable `'en-change'` on `this`.

## Verification
- Run: `npm run test:fast`
