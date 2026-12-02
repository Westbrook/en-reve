/** Availability of a rendered interaction target through slots and shadow hosts. */
export function interactionAvailable(element: HTMLElement): boolean {
  if (!element.isConnected) return false;
  for (let current: Element | null = element; current;) {
    if (current.hasAttribute('hidden') || current.hasAttribute('inert')) return false;
    current = current.assignedSlot || current.parentElement || (current.getRootNode() as ShadowRoot).host || null;
  }
  if (!element.getClientRects().length) return false;
  const visibility = element.ownerDocument.defaultView?.getComputedStyle(element).visibility;
  return visibility !== 'hidden' && visibility !== 'collapse';
}
