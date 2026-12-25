import { html, svg, css, nothing } from 'lit';
import { EnElement } from './internal/en-element.js';
import { foundationStyles, inlineHostStyles } from '@en-reve/styles/foundations.js';
import { encodeQrCode, type QrErrorCorrection, type QrMatrix } from '@en-reve/primitives/state/qr-code.js';

/**
 * Deterministic, theme-aware ISO/IEC 18004 QR code graphic with accessible labeling and optional caption slot.
 * Renders a single crisp SVG path with zero external runtime dependencies and full SSR parity.
 * @tagname en-qr-code
 * @slot - Optional visible caption or accessible fallback link/text beneath the code.
 * @csspart base - Outer figure wrapper.
 * @csspart svg - Accessible SVG graphic carrying `role="img"` and `aria-label`.
 * @csspart caption - Optional caption container.
 */
export class EnQrCode extends EnElement {
	static override properties = {
		value: { type: String },
		label: { type: String },
		errorCorrection: { type: String, attribute: 'error-correction', reflect: true },
		quietZone: { type: Number, attribute: 'quiet-zone' },
	};

	static override styles = [
		foundationStyles,
		inlineHostStyles,
		css`
			:host {
				display: inline-block;
				inline-size: fit-content;
				vertical-align: top;
			}
			figure {
				margin: 0;
				display: inline-grid;
				gap: var(--en-space-2);
				justify-items: center;
			}
			svg {
				display: block;
				inline-size: 9rem;
				block-size: auto;
				aspect-ratio: 1;
				border-radius: var(--en-radius-control);
				border: var(--en-border-width) solid var(--en-color-line);
				background: var(--en-color-surface);
				color: var(--en-color-text);
			}
			figcaption {
				font: inherit;
				font-size: 0.875rem;
				color: var(--en-color-text-muted);
				text-align: center;
				max-inline-size: 16rem;
				overflow-wrap: anywhere;
			}
			.status {
				margin: 0;
				font-size: 0.875rem;
				color: var(--en-color-text-muted);
			}
			@media (forced-colors: active) {
				svg {
					background: Canvas;
					color: CanvasText;
					border-color: CanvasText;
				}
			}
		`,
	];

	/** UTF-8 string payload to encode (versions 1–10). Empty renders no graphic. */
	declare value: string;
	/** Accessible label for the rendered QR image; defaults to "QR code" when value is non-empty. */
	declare label: string;
	/** Error correction level: L (~7%), M (~15%, default), Q (~25%), or H (~30%). */
	declare errorCorrection: QrErrorCorrection;
	/** Quiet zone margin in modules around the symbol (0–8; default 4 per ISO/IEC 18004). */
	declare quietZone: number;

	constructor() {
		super();
		this.value = '';
		this.label = '';
		this.errorCorrection = 'M';
		this.quietZone = 4;
	}

	private compute(): { matrix: QrMatrix | null; error: string } {
		if (!this.value) return { matrix: null, error: '' };
		const ec: QrErrorCorrection = (['L', 'M', 'Q', 'H'] as const).includes(this.errorCorrection)
			? this.errorCorrection
			: 'M';
		try {
			return { matrix: encodeQrCode(this.value, { errorCorrection: ec }), error: '' };
		} catch (error) {
			return { matrix: null, error: error instanceof Error ? error.message : 'Unable to encode QR payload.' };
		}
	}

	protected override render() {
		const { matrix, error } = this.compute();
		const margin = Number.isFinite(this.quietZone) ? Math.min(8, Math.max(0, Math.round(this.quietZone))) : 4;
		const accessibleLabel = this.label.trim() || 'QR code';
		if (error) {
			return html`<figure part="base"><p class="status" role="status">${error}</p><figcaption part="caption"><slot></slot></figcaption></figure>`;
		}
		if (!matrix) {
			return html`<figure part="base"><figcaption part="caption"><slot></slot></figcaption></figure>`;
		}
		const extent = matrix.size + margin * 2;
		return html`<figure part="base">
			<svg
				part="svg"
				role="img"
				aria-label=${accessibleLabel}
				viewBox=${`0 0 ${extent} ${extent}`}
				shape-rendering="crispEdges"
				xmlns="http://www.w3.org/2000/svg"
			>
				${svg`<rect width="${extent}" height="${extent}" fill="var(--en-color-surface, #ffffff)"/>`}
				${svg`<path d="${matrix.path}" transform="translate(${margin} ${margin})" fill="currentColor"/>`}
			</svg>
			<figcaption part="caption"><slot></slot></figcaption>
		</figure>`;
	}
}

export type { QrErrorCorrection, QrMatrix } from '@en-reve/primitives/state/qr-code.js';

declare global {
	interface HTMLElementTagNameMap {
		'en-qr-code': EnQrCode;
	}
}
