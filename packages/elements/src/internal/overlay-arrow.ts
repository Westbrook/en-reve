import {html, nothing} from 'lit';
/** Decorative only: excluded from pointer hit testing and accessible descriptions. */
export function overlayArrowTemplate(arrow: boolean, path = 'M0 0 L8 8 L16 0') {
  return arrow ? html`<svg class="en-overlay-arrow" part="arrow" viewBox="0 0 16 8" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect class="en-overlay-arrow-bridge" x="0" y="0" width="16" height="0" stroke="none"></rect><path part="arrow-shape" d=${path} vector-effect="non-scaling-stroke"></path></svg>` : nothing;
}
export function arrowExtent(surface: HTMLElement): number {
  const arrow = surface.querySelector<SVGElement>('.en-overlay-arrow');
  return arrow ? parseFloat(surface.ownerDocument.defaultView!.getComputedStyle(arrow).height) || 0 : 0;
}
/** Aim at the trigger after flip/shift, keeping the base clear of rounded corners.
 * Hide when no edge can point at the trigger without falsely indicating a target. */
export function positionOverlayArrow(surface: HTMLElement, trigger: HTMLElement): void {
  const arrow = surface.querySelector<SVGElement>('.en-overlay-arrow');
  if (!arrow) return;
  const view = surface.ownerDocument.defaultView!;
  const box = surface.getBoundingClientRect(), target = trigger.getBoundingClientRect();
  const style = view.getComputedStyle(surface), arrowStyle = view.getComputedStyle(arrow);
  const size = parseFloat(arrowStyle.height) || 0, half = (parseFloat(arrowStyle.width) || size * 2) / 2;
  const bt = parseFloat(style.borderTopWidth) || 0, br = parseFloat(style.borderRightWidth) || 0;
  const bb = parseFloat(style.borderBottomWidth) || 0, bl = parseFloat(style.borderLeftWidth) || 0;
  const side = box.bottom <= target.top + 1 ? 'bottom' : box.top >= target.bottom - 1 ? 'top'
    : box.right <= target.left + 1 ? 'right' : box.left >= target.right - 1 ? 'left' : '';
  arrow.style.visibility = 'hidden';
  if (!side || !size) return;
  const border = side === 'top' ? bt : side === 'bottom' ? bb : side === 'left' ? bl : br;
  const horizontal = side === 'top' || side === 'bottom';
  const radius = Math.max(...[style.borderTopLeftRadius,style.borderTopRightRadius,style.borderBottomLeftRadius,style.borderBottomRightRadius].map(v => parseFloat(v) || 0));
  const length = horizontal ? box.width : box.height;
  const clearance = radius + half + border;
  if (length < clearance * 2) return;
  const start = horizontal ? box.left : box.top;
  const targetStart = horizontal ? target.left : target.top, targetEnd = horizontal ? target.right : target.bottom;
  const center = Math.max(clearance, Math.min((targetStart + targetEnd) / 2 - start, length - clearance));
  if (center + start < targetStart || center + start > targetEnd) return;
  arrow.dataset.side = side;
  // Cover the inner half of the surface border (plus 0.5px subpixel overlap into
  // the surface interior) so no border seam divides the container and tip.
  const bridge = arrow.querySelector<SVGRectElement>('.en-overlay-arrow-bridge');
  if (bridge) {
    const depth = border > 0 ? (border / 2 + 0.5) * (8 / size) : 0;
    const overlap = border > 0 ? 0.05 : 0;
    bridge.setAttribute('y', `${-depth}`);
    bridge.setAttribute('height', `${depth + overlap}`);
  }
  // Center the SVG's base on the surface border, then rotate around that base.
  const x = horizontal ? center - bl : side === 'left' ? -bl / 2 : box.width - bl - br / 2;
  const y = horizontal ? side === 'top' ? -bt / 2 : box.height - bt - bb / 2 : center - bt;
  arrow.style.left = `${x}px`; arrow.style.top = `${y}px`;
  arrow.style.transform = `translateX(-50%) rotate(${side === 'top' ? 180 : side === 'left' ? 90 : side === 'right' ? -90 : 0}deg)`;
  arrow.style.visibility = 'visible';
}
