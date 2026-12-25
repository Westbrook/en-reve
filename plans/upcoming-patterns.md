# Planned component follow-up work

Current queue, accepted 2026-09-16: [component follow-up backlog](component-follow-up-backlog.md).
All 11 component-family extension passes below have been implemented in `packages/elements`, `packages/primitives`, `packages/styles`, and `packages/ssr`, with automated unit/SSR/browser tests and runnable docs demos. Existing manual review, `TABLE-3` (real macOS VoiceOver traversal investigation), and physical-device/assistive-technology acceptance remain outstanding.

| Order | Family pass | Implemented slices | Remaining non-code / manual scope |
| --- | --- | --- | --- |
| 1 | Tree View | `TREE-1` multiple selection; `TREE-2` lazy branches; `TREE-3` reordering | Manual AT & touch review |
| 2 | File upload | `UPLOAD-1` external `for`/`dropTarget` drop surfaces; `UPLOAD-2` transfer simulation demo | Manual OS drag/drop review |
| 3 | Navigation / sidebar | `NAV-1` nested disclosure groups; `NAV-2` responsive inline-disclosure & drawer composition | Manual desktop/mobile review |
| 4 | Split view / splitter | `SPLIT-1` collapse/restore, remembered bounds, focus recovery | Environment-specific acceptance |
| 5 | Tables / virtual collections | `TABLE-1` `en-data-table` facade; `TABLE-2` contextual minification & CSSOM/scroll-padding hardening | `TABLE-3` real macOS VoiceOver investigation |
| 6 | Composer / editors | `EDIT-1` structured clipboard interoperability; `EDIT-2` long-draft caret-relative & modal geometry | Manual OS clipboard, mobile/IME & VoiceOver |
| 7 | Toasts | `TOAST-1` expandable history; `TOAST-2` swipe dismissal; `TOAST-3` logical placements | Manual touch/keyboard & spoken announcements |
| 8 | Color picker | `COLOR-1` sRGB / Display-P3 value contract; `COLOR-2` 2D HSV `en-color-plane` | Physical wide-gamut & AT review |
| 9 | Calendar / date picker | `DATE-1` ranges; `DATE-2` local `en-time-field`; `DATE-3` Buddhist alternate calendar | Competent Thai & AT review |
| 10 | Carousel | `CAROUSEL-1` thumbnail/position picker; `CAROUSEL-2` keyed virtualized collections & list mode | Manual VoiceOver & physical touch review |
| 11 | Activity feed | `ACTIVITY-1` keyed grouped history, async paging, buffering, virtual & paginated modes | Manual VoiceOver & touch review |

Cross-family review, documentation, framework/package consumption, theme adoption,
release tooling and performance evidence remain real work in existing workstreams.
Source presence is not acceptance. Older family plans retain their baseline history;
this index reflects current implementation status as verified on 2026-12-24.

Of the original uncommitted discussion candidates, charts (`en-chart`), OTP/PIN entry (`en-otp-field`), hover-preview cards (`en-hover-card`), and QR-code display/generation (`en-qr-code` + `@en-reve/primitives/state/qr-code.js`) are now implemented, and token-driven native scrollbar styling is available via `@en-reve/styles/scroll-area.css` (`.en-scroll-area`). Only a JS-driven custom overlay scrollbar element remains an optional future discussion candidate.
