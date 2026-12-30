/**
 * Idle-time warm-up for the first modal open in a document.
 *
 * Opening any modal dialog makes the rest of the document inert, which forces a
 * full-document style recalculation. The very first time this happens in a page
 * Chromium also builds the inert style data and caches for every element, which
 * roughly doubles the cost of the first real open (the most visible interaction).
 *
 * While the page is idle and nothing has focus, we show and close an empty,
 * hidden, detached-from-layout <dialog> synchronously within one task. No frame
 * is painted and no accessibility update is delivered in between, so the only
 * effect is warmed caches. It runs at most once per document and never while
 * the user is focused on something (opening a modal would move focus).
 */
const warmed = new WeakSet<Document>();

export function warmFirstModal(doc: Document): void {
  if (warmed.has(doc)) return;
  const body = doc.body;
  const active = doc.activeElement;
  if (!body || (active && active !== body) || doc.visibilityState !== 'visible') return;
  const probe = doc.createElement('dialog');
  if (typeof probe.showModal !== 'function') return;
  warmed.add(doc);
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'visibility:hidden;position:fixed;inset:0;margin:0;padding:0;border:0;inline-size:0;block-size:0';
  body.append(probe);
  try {
    probe.showModal();
    void probe.offsetWidth;
    probe.close();
    void body.offsetWidth;
  } catch {
    // Another modal or a non-connected document: leave caches cold.
  } finally {
    probe.remove();
  }
}
