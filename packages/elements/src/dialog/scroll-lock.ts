interface DocumentScrollLockState {
  readonly owners: Set<HTMLDialogElement>;
  readonly prevOverflow: string;
  readonly prevPaddingInlineEnd: string;
  readonly onTouchMove: (event: TouchEvent) => void;
}

const locks = new WeakMap<Document, DocumentScrollLockState>();

function isBackdropOrOutside(owners: Set<HTMLDialogElement>, event: TouchEvent): boolean {
  const path = event.composedPath();
  const innermost = path[0];
  if (owners.has(innermost as HTMLDialogElement)) return true;
  for (const dialog of owners) {
    if (path.includes(dialog)) return false;
  }
  return true;
}

/**
 * Ref-counted per-Document background scroll lock for open modal dialogs/drawers.
 * Prevents desktop wheel scrolling over `dialog::backdrop` (and non-scrollable
 * modal surfaces) with `overflow: hidden` + scrollbar-width compensation (skipped
 * when `scrollbar-gutter: stable` is active), and blocks iOS Safari touch-drag
 * scrolling on `::backdrop` or outside active modals without interfering with
 * inner scrollable bodies, sliders, or touch gestures inside dialog content.
 */
export function retainModalScrollLock(dialog: HTMLDialogElement): void {
  const doc = dialog.ownerDocument;
  if (!doc) return;
  const html = doc.documentElement;
  if (!html) return;

  let state = locks.get(doc);
  if (!state) {
    const win = doc.defaultView;
    const prevOverflow = html.style.overflow;
    const prevPaddingInlineEnd = html.style.paddingInlineEnd;
    if (win) {
      const computed = win.getComputedStyle(html);
      const gutter = (computed as CSSStyleDeclaration & { scrollbarGutter?: string }).scrollbarGutter ?? '';
      const scrollbarWidth = gutter.includes('stable') ? 0 : Math.max(0, win.innerWidth - html.clientWidth);
      if (scrollbarWidth > 0) {
        const currentPadding = parseFloat(computed.paddingInlineEnd) || 0;
        html.style.paddingInlineEnd = `${currentPadding + scrollbarWidth}px`;
      }
    }
    html.style.overflow = 'hidden';

    const owners = new Set<HTMLDialogElement>();
    const onTouchMove = (event: TouchEvent): void => {
      if (event.cancelable && isBackdropOrOutside(owners, event)) {
        event.preventDefault();
      }
    };
    doc.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });

    state = { owners, prevOverflow, prevPaddingInlineEnd, onTouchMove };
    locks.set(doc, state);
  }
  state.owners.add(dialog);
}

/** Releases a modal dialog's scroll lock lease and restores prior inline styles when the last modal closes. */
export function releaseModalScrollLock(dialog: HTMLDialogElement): void {
  const doc = dialog.ownerDocument;
  if (!doc) return;
  const state = locks.get(doc);
  if (!state || !state.owners.delete(dialog)) return;
  if (state.owners.size > 0) return;

  doc.removeEventListener('touchmove', state.onTouchMove, { capture: true });
  const html = doc.documentElement;
  if (html) {
    if (state.prevOverflow) html.style.overflow = state.prevOverflow;
    else html.style.removeProperty('overflow');
    if (state.prevPaddingInlineEnd) html.style.paddingInlineEnd = state.prevPaddingInlineEnd;
    else html.style.removeProperty('padding-inline-end');
  }
  locks.delete(doc);
}
